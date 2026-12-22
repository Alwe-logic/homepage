// 絞り込みと、定義の画面。katex を渡して呼ぶ
export function initOrdinalNote(katex){
const root=document.querySelector('.ordinal-note');if(!root)return;
const $=id=>root.querySelector('#'+id),q=$('q'),n=$('n');
const names={};for(const li of root.querySelectorAll('.refs li'))names[li.id.slice(4)]=li.textContent;
const norm=s=>s.toLowerCase().replace(/[\s{}\\$_^]|mathsf|text|mathrm/g,'');
const rows=[...root.querySelectorAll('.th')].map(r=>({r,t:norm([...r.querySelectorAll('annotation')].map(a=>a.textContent).join(' ')+' '+r.textContent+' '+[...r.querySelectorAll('a')].map(a=>names[a.textContent]||'').join(' '))}));
q.addEventListener('input',()=>{const k=norm(q.value);let c=0;for(const x of rows){const ok=x.t.includes(k);x.r.hidden=!ok;c+=ok}
for(const b of root.querySelectorAll('.ord'))b.hidden=!b.querySelector('.th:not([hidden])');
for(const b of root.querySelectorAll('.ords')){b.hidden=!b.querySelector('.ord:not([hidden])');for(let e=b.previousElementSibling;e&&!e.matches('.ords,.tools');e=e.previousElementSibling)e.hidden=b.hidden}
n.textContent=k?c?c+' 件':'見つかりません':''});
const dg=$('dg'),db=$('db'),bk=$('bk'),defs=$('defs').content;let st=[];
const full=c=>{for(const l of c.querySelectorAll('a[href^="#ref-"]')){const r=document.getElementById(l.hash.slice(1));if(r){const s=document.createElement('div');s.append(...r.cloneNode(true).childNodes);l.replaceWith(s)}}};
const show=()=>{const [id,row]=st.at(-1),a=defs.getElementById(id);if(!a){st.pop();return}
const c=a.cloneNode(true);c.removeAttribute('id');
if(row){const i=row.querySelector('.info').cloneNode(true);i.hidden=false;const h=document.createElement('h3');h.textContent='公理と規則';for(const l of c.querySelectorAll('a[href^="#ref-"]'))if(i.querySelector('a[href="'+l.getAttribute('href')+'"]')){const d=l.closest('dd');if(!d||d.previousElementSibling?.textContent!=='出典')continue;l.remove();if(!d.textContent.trim()){d.previousElementSibling.remove();d.remove()}}
c.querySelector('.k').after(i,h)}
full(c);
if(a.dataset.g){const h=document.createElement('h3'),p=document.createElement('p'),x=c.querySelector('.ng');h.textContent='名前で書いた公理の論理式';p.className='k';p.textContent='上の式に名前で現れる公理、体系、記法の中身です。';c.insertBefore(h,x);c.insertBefore(p,x);
for(const i of a.dataset.g.split(' ')){const g=defs.getElementById('g'+i).cloneNode(true);g.removeAttribute('id');c.insertBefore(g,x)}}
for(const t of c.querySelectorAll('.t'))katex.render(t.textContent.replace(/\\q?quad(?![A-Za-z])/g,'$&\\allowbreak '),t,{throwOnError:false});
db.replaceChildren(c);bk.style.visibility=st.length>1?'':'hidden';if(!dg.open)dg.showModal();dg.scrollTop=0;db.focus({preventScroll:true})};
root.addEventListener('click',e=>{const l=e.target.closest('a[href^="#def-"]');if(l){e.preventDefault();if(!dg.open)st=[];st.push([l.hash.slice(1),l.closest('.th')]);show()}else if(e.target===dg)dg.close()});
bk.addEventListener('click',()=>{st.pop();show()});$('cl').addEventListener('click',()=>dg.close());
if(location.hash.startsWith('#def-')){st=[[location.hash.slice(1),null]];show()}
}
