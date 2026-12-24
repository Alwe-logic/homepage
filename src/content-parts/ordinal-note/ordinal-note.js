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

// 絞り込み。理論名、注、著者名、文献の題名を探す
const names={};for(const li of root.querySelectorAll('.refs li'))names['#'+li.id]=li.textContent;
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\s{}\\$_^]|mathsf|text|mathrm/g,'');
const rows=[...root.querySelectorAll('.th')].map(r=>({r,t:norm([...r.querySelectorAll('annotation')].map(a=>a.textContent).join(' ')+' '+r.textContent+' '+[...r.querySelectorAll('a')].map(a=>names[a.hash]||'').join(' '))}));
q.addEventListener('input',()=>{const k=norm(q.value);let c=0;for(const x of rows){const ok=x.t.includes(k);x.r.hidden=!ok;c+=ok}
for(const b of root.querySelectorAll('.ord'))b.hidden=!b.querySelector('.th:not([hidden])');
for(const b of root.querySelectorAll('.ords')){b.hidden=!b.querySelector('.ord:not([hidden])');for(let e=b.previousElementSibling;e&&!e.matches('.ords,.tools');e=e.previousElementSibling)e.hidden=b.hidden}
for(const x of links)x.a.hidden=x.h.hidden;
n.textContent=k?c?c+' 件':'見つかりません':'';
// 下の方で絞り込んだときは、最初の結果まで戻す
const top=tools.previousElementSibling.getBoundingClientRect().bottom+parseFloat(getComputedStyle(tools).marginTop);
if(top<0)scrollTo({top:scrollY+top,behavior:'instant'});
spot()});

// 定義の画面。開いた定義は URL に残し、ブラウザーの「戻る」で前の定義か一覧に戻る
const dg=$('dg'),db=$('db'),bk=$('bk'),defs=$('defs').content;let st=[];
const src=d=>d?.previousElementSibling?.textContent==='出典';
const full=c=>{for(const l of c.querySelectorAll('dd>a[href^="#ref-"]')){const r=document.getElementById(l.hash.slice(1));if(r&&src(l.closest('dd'))){const s=document.createElement('div');s.append(...r.cloneNode(true).childNodes);l.replaceWith(s)}}};
const show=()=>{const [id,row]=st.at(-1),a=defs.getElementById(id),c=a.cloneNode(true);c.removeAttribute('id');
if(row){const i=row.querySelector('.info').cloneNode(true);i.hidden=false;const h=document.createElement('h3');h.textContent='公理と規則';for(const l of c.querySelectorAll('a[href^="#ref-"]'))if(i.querySelector('a[href="'+l.getAttribute('href')+'"]')){const d=l.closest('dd');if(!src(d))continue;l.remove();if(!d.textContent.trim()){d.previousElementSibling.remove();d.remove()}}
c.querySelector('.k').after(i,h)}
full(c);
if(a.dataset.g){const h=document.createElement('h3'),p=document.createElement('p'),x=c.querySelector('.ng');h.textContent='名前で書いた公理の論理式';p.className='k';p.textContent='上の式に名前で現れる公理、体系、記法の中身です。';c.insertBefore(h,x);c.insertBefore(p,x);
for(const i of a.dataset.g.split(' ')){const g=defs.getElementById('g'+i).cloneNode(true);g.removeAttribute('id');c.insertBefore(g,x)}}
for(const t of c.querySelectorAll('.t'))katex.render(t.textContent.replace(/\\q?quad(?![A-Za-z])/g,'$&\\allowbreak '),t,{throwOnError:false});
db.replaceChildren(c);bk.style.visibility=st.length>1?'':'hidden';if(!dg.open)dg.showModal();dg.scrollTop=0;db.focus({preventScroll:true})};
const has=id=>id.startsWith('def-')&&defs.getElementById(id);
const back=()=>{if(history.state?.def===st.length)history.back();else{st.pop();show()}};
root.addEventListener('click',e=>{const l=e.target.closest('a[href^="#def-"]');if(e.target===dg)return dg.close();
if(!l||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();const id=l.hash.slice(1);if(!has(id))return;
if(!dg.open)st=[];st.push([id,l.closest('.th')]);
try{history.pushState({def:st.length,direct:!!history.state?.direct&&st.length>1},'',l.hash)}catch{}
show()});
bk.addEventListener('click',back);$('cl').addEventListener('click',()=>dg.close());
dg.addEventListener('close',()=>{const s=history.state;if(!has(location.hash.slice(1)))return;
if(!s?.def||s.direct)try{history.replaceState(null,'',location.pathname+location.search)}catch{}else history.go(-s.def)});
addEventListener('popstate',()=>{const id=location.hash.slice(1),d=history.state?.def;
if(!has(id)){if(dg.open)dg.close();return}
if(d&&st[d-1]?.[0]===id)st.length=d;else if(d===st.length+1)st.push([id,null]);else st=[[id,null]];
show()});
// 定義の URL で直接開いたとき。一覧の行があれば、値と出典も出す
const first=location.hash.slice(1);
if(has(first)){st=[[first,root.querySelector('.nl[href="#'+first+'"]')?.closest('.th')]];try{history.replaceState({def:1,direct:true},'')}catch{}show()}
}
