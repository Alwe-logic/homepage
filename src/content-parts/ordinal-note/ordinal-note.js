import { ui } from '../ordinal-en/ui.js';
import { SEP, hit, norm, words } from '../ordinal-search/norm.js';
import { breakText, fit, onLayoutChange } from '../ordinal-math/fit.js';

// 絞り込み、目次の現在地、定義の画面。katex を渡して呼ぶ
export function initOrdinalNote(katex){
const root=document.querySelector('.ordinal-note');if(!root)return;
const $=id=>root.querySelector('#'+id),q=$('q'),n=$('n'),tools=root.querySelector('.tools');
const links=[...tools.querySelectorAll('nav a')].map(a=>({a,h:$(a.hash.slice(1))}));

// 目次に、いま見ている節を示す
const nav=tools.querySelector('nav');let cur,wait=false;
const spot=()=>{wait=false;const y=tools.getBoundingClientRect().bottom+24;let c;
for(const x of links)if(!x.h.hidden&&x.h.getBoundingClientRect().top<=y)c=x;
if(c===cur)return;cur?.a.removeAttribute('aria-current');cur=c;if(!c)return;c.a.setAttribute('aria-current','true');
if(nav.scrollWidth>nav.clientWidth)nav.scrollLeft=c.a.offsetLeft-nav.offsetLeft-(nav.clientWidth-c.a.offsetWidth)/2};
addEventListener('scroll',()=>{if(!wait){wait=true;requestAnimationFrame(spot)}},{passive:true});spot();

// 絞り込み。理論名、順序数、注、著者名、文献の題名を探す。初めて使うときに、行ごとの文字列を作る
const plain=e=>{const w=x=>x.nodeType===3?x.data:x.matches?.('.katex')?' '+(x.querySelector('annotation')?.textContent||'')+' ':[...x.childNodes].map(w).join('');return w(e)};
let rows;const prepare=()=>{const names={};for(const li of root.querySelectorAll('.refs li'))names['#'+li.id]=li.textContent;
rows=[...root.querySelectorAll('.th')].map(r=>{const c=r.cloneNode(true);for(const i of c.querySelectorAll('.info'))i.remove();const v=r.closest('.ord')?.querySelector('.val');
return {r,t:[v?plain(v):'',r.dataset.alt||'',...[...c.children].map(plain),...[...c.querySelectorAll('a')].map(a=>names[a.hash]||'')].map(norm).join(SEP)}})};
q.addEventListener('input',()=>{if(!rows)prepare();const k=words(q.value);let c=0;for(const x of rows){const ok=hit(x.t,k);x.r.hidden=!ok;c+=ok}
for(const b of root.querySelectorAll('.ord'))b.hidden=!b.querySelector('.th:not([hidden])');
for(const b of root.querySelectorAll('.ords')){b.hidden=!b.querySelector('.ord:not([hidden])');for(let e=b.previousElementSibling;e&&!e.matches('.ords,.tools');e=e.previousElementSibling)e.hidden=b.hidden}
for(const x of links)x.a.hidden=x.h.hidden;
n.textContent=k.length?c?ui('{1} 件', c):ui('見つかりません'):'';
// 下の方で絞り込んだときは、最初の結果まで戻す
const top=tools.previousElementSibling.getBoundingClientRect().bottom+parseFloat(getComputedStyle(tools).marginTop);
if(top<0)scrollTo({top:scrollY+top,behavior:'instant'});
spot()});

// 定義の画面。開いた定義は URL に残し、ブラウザーの「戻る」で前の定義か一覧に戻る
const dg=$('dg'),db=$('db'),bk=$('bk'),defs=$('defs').content;let st=[];
const src=d=>d?.previousElementSibling?.textContent===ui('出典');
const full=c=>{for(const l of c.querySelectorAll('dd>a[href^="#ref-"]')){const r=document.getElementById(l.hash.slice(1));if(r&&src(l.closest('dd'))){const s=document.createElement('div');s.append(...r.cloneNode(true).childNodes);l.replaceWith(s)}}};
// 番地は、結果（#r-定義-番号）か定義（#def-定義）。[定義, 一覧の理論名]。一つの結果だけで使う定義は、その結果を出す
const names2=[...root.querySelectorAll('.nl')],uses=d=>names2.filter(x=>[x.dataset.d,...(x.dataset.more||'').split(' ')].includes(d.slice(4)));
const find=id=>{if(!id)return null;const x=$(id);if(x?.matches('.nl'))return ['def-'+x.dataset.d,x];if(!id.startsWith('def-')||!defs.getElementById(id))return null;const u=uses(id);return [id,u.length===1&&'def-'+u[0].dataset.d===id?u[0]:null]};
const show=()=>{const [id,name]=find(st.at(-1)),row=name?.closest('.th'),a=defs.getElementById(id),c=a.cloneNode(true);c.removeAttribute('id');
const same=uses(id).filter(x=>x!==name);
if(row){const i=row.querySelector('.info').cloneNode(true);i.hidden=false;const nt=document.createElement('dt'),nd=document.createElement('dd');nt.textContent=ui('理論');nd.append(...name.cloneNode(true).childNodes);i.prepend(nt,nd);const h=document.createElement('h3');h.textContent=ui('公理と規則');for(const l of c.querySelectorAll('a[href^="#ref-"]'))if(i.querySelector('a[href="'+l.getAttribute('href')+'"]')){const d=l.closest('dd');if(!src(d))continue;l.remove();if(!d.textContent.trim()){d.previousElementSibling.remove();d.remove()}}
c.querySelector('.k').after(i,h)}
// 同じ定義を使う結果を、値と一緒に並べる
if(same.length){const h=document.createElement('h3'),u=document.createElement('ul');h.textContent=name?ui('同じ定義を使う他の理論'):ui('この定義を使う理論');u.className='rl';
for(const x of same){const l=document.createElement('li'),y=x.cloneNode(true),s=document.createElement('span');y.removeAttribute('id');y.className='';const v=x.closest('.th').querySelector('.info dd'),o=x.closest('.oth');s.append(...(o?[document.createTextNode(ui('一覧に値を載せていない'))]:v.cloneNode(true).childNodes));l.append(y,s);u.append(l)}
if(name)c.append(h,u);else{const g=document.createElement('h3');g.textContent=ui('公理と規則');c.querySelector('.k').after(h,u,g)}}
full(c);
if(a.dataset.g){const h=document.createElement('h3'),p=document.createElement('p'),x=c.querySelector('.ng');h.textContent=ui('名前で書いた公理の論理式');p.className='k';p.textContent=ui('上の式に名前で現れる公理、体系、記法の中身です。');c.insertBefore(h,x);c.insertBefore(p,x);
for(const i of a.dataset.g.split(' ')){const g=defs.getElementById('g'+i).cloneNode(true);g.removeAttribute('id');c.insertBefore(g,x)}}
for(const t of c.querySelectorAll('.t'))katex.render(breakText(t.textContent).replace(/\\q?quad(?![A-Za-z])/g,'$&\\allowbreak '),t,{throwOnError:false});
db.replaceChildren(c);bk.style.visibility=st.length>1?'':'hidden';if(!dg.open)dg.showModal();fit(db,katex);dg.scrollTop=0;db.focus({preventScroll:true})};
const has=id=>!!find(id);
const back=()=>{if(history.state?.def===st.length)history.back();else{st.pop();show()}};
root.addEventListener('click',e=>{const l=e.target.closest('a[href^="#def-"],a[href^="#r-"]');if(e.target===dg)return dg.close();
if(!l||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();const id=l.hash.slice(1);if(!has(id))return;
if(!dg.open)st=[];st.push(id);
try{history.pushState({def:st.length,direct:!!history.state?.direct&&st.length>1},'',l.hash)}catch{}
show()});
bk.addEventListener('click',back);$('cl').addEventListener('click',()=>dg.close());
dg.addEventListener('close',()=>{const s=history.state;if(!has(location.hash.slice(1)))return;
if(!s?.def||s.direct)try{history.replaceState(null,'',location.pathname+location.search)}catch{}else history.go(-s.def)});
addEventListener('popstate',()=>{const id=location.hash.slice(1),d=history.state?.def;
if(!has(id)){if(dg.open)dg.close();return}
if(d&&st[d-1]===id)st.length=d;else if(d===st.length+1)st.push(id);else st=[id];
show()});
// はみ出す値と理論名を折り返す
const fitAll=()=>{for(const x of root.querySelectorAll('.ords'))fit(x,katex);if(dg.open)fit(db,katex)};
fitAll();onLayoutChange(fitAll);
// 結果か定義の URL で直接開いたとき
const first=location.hash.slice(1);
if(has(first)){st=[first];try{history.replaceState({def:1,direct:true},'')}catch{}show()}
}
