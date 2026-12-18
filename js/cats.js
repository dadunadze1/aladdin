/* Aladdin Toy Shop — categories: one level of subcategories and the 10 category styles. They are used by the
   categories blocks of the home page (blocks of kind 'ct', made in admin → რედაქტორი, see js/blocks.js) and by the
   categories page. Loaded after js/vitrine.js and before js/app.js; it only defines functions, which run once app.js
   is set up (they use its P, CATS, cpal, cCount, esc…). Everything shown is escaped; links pass through lyHrefAttr. */

/* ---------- the tree: a category may sit under one main category (par = the main one's id) ---------- */
const catOf=id=>CATS.find(c=>c.id===id);
const catTop=()=>CATS.filter(c=>!c.par);
const catKids=id=>CATS.filter(c=>c.par===id);
/* is product p in category id — the category itself or one of its subcategories? */
function inCat(p,id){if(!id||p.cat===id)return true;const c=catOf(p.cat);return !!c&&c.par===id}
/* a category's own picture, else the picture of its most popular toy */
function catImg(c){if(c.img)return c.img;let f=null;for(const p of P)if(inCat(p,c.id)){if(p.pop&&p.img)return p.img;if(!f&&p.img)f=p}return f?f.img:''}
/* "Main › Sub" */
const catPath=c=>{const p=c&&c.par&&catOf(c.par);return p?p.name+' › '+c.name:c?c.name:''};
/* categories in tree order: each main one followed by its subcategories */
const catTree=()=>catTop().flatMap(c=>[c,...catKids(c.id)]);

/* ---------- the 10 styles ---------- */
const KZA='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
/* L = the categories to show, z = the style; the page uses the same markup */
function czHtml(L,z){const p=z.p,x=z.x||[],sh=k=>!x.includes(k),one=z.bg?'--cb:'+z.bg+';--cf:'+(z.fg||'#1c1557'):'';
 const subOk=[1,3,4,6,9].includes(p),arrOk=[3,4,9].includes(p);
 /* what stands for a category: its picture, emoji, number or first letter */
 const vis=(c,i)=>{const lt=`<i class="kz-lt">${esc([...c.name][0]||'')}</i>`;
  if(z.vi==='no')return '';if(z.vi==='num')return `<i class="kz-num">${String(i+1).padStart(2,'0')}</i>`;
  if(z.vi==='ic')return c.ic?`<i class="kz-ic">${esc(c.ic)}</i>`:lt;
  const s=catImg(c);return s?`<img src="${esc(s)}" alt="" loading="lazy">`:lt};
 const it=(c,i)=>{const [b,f]=cpal(c),n=cCount(c.id),kids=catKids(c.id),v=vis(c,i),im=v?`<span class="kz-im">${v}</span>`:'',nm=`<b>${esc(c.name)}</b>`;
  const cn=sh('cnt')?`<small class="kz-c">${n?n+' სათამაშო':'მალე დაემატება'}</small>`:'';
  const sb=subOk&&sh('sub')&&kids.length?`<span class="kz-s">${kids.map(k=>esc(k.name)).join(' · ')}</span>`:'';
  const ar=arrOk&&sh('arr')?`<span class="kz-a">${KZA}</span>`:'';
  const st=` style="${one||'--cb:'+b+';--cf:'+f};--d:${Math.min(i,14)*45}ms"`,href=` href="#cat/${esc(c.id)}"`;
  if(p===10)return `<div class="kz-i ani"${st}><a class="kz-h"${href}>${im}<span class="kz-t">${nm}${cn}</span></a>${kids.length?`<ul class="kz-sl">${kids.map(k=>`<li><a href="#cat/${esc(k.id)}">${esc(k.name)}${sh('cnt')?`<small>${cCount(k.id)}</small>`:''}</a></li>`).join('')}</ul>`:''}</div>`;
  if(p===4)return `<a class="kz-i cl-i ani"${href}${st}>${v?`<span class="cl-n">${v}</span>`:''}<span class="cl-t">${nm}${cn}${sb}</span>${ar?`<span class="cl-a" aria-hidden="true">${KZA}</span>`:''}</a>`;
  if(p===5)return `<a class="kz-i ani"${href}${st}>${im}${nm}${sh('cnt')?`<small class="kz-c">${n}</small>`:''}</a>`;
  if(p===9)return `<a class="kz-i ani"${href}${st}><span class="kz-t">${nm}${cn}${sb}${ar?`<span class="kz-go">ნახვა ${KZA}</span>`:''}</span>${im}</a>`;
  if(p===2||p===8)return `<a class="kz-i ani"${href}${st}>${im}${nm}${p===2?cn:''}</a>`;
  return `<a class="kz-i ani${p===6&&i===0?' kz-big':''}"${href}${st}>${im}<span class="kz-t">${nm}${cn}${sb}</span>${ar}</a>`};
 const vars=(z.r!=null?'--kr:'+z.r+'px;':'')+(z.ar?'--kar:'+z.ar:''),cls='kz kz'+p+(z.hv?' kzh-'+z.hv:'')+(z.vi?' kzv-'+z.vi:'');
 const body=L.map(it).join('');
 return `<div class="${cls}"${vars?` style="${vars}"`:''}>${p===7?`<div class="kz-tr">${body}</div>`:body}</div>`}

/* ---------- categories blocks of the home page ---------- */
const ktB=id=>LAYOUT&&LAYOUT.home.find(b=>b.id===id&&b.k==='ct');
function ktList(b){let L=b.wh==='pick'?(b.ids||[]).map(catOf).filter(Boolean):b.wh==='all'&&b.cz.p!==10?catTree():catTop();
 if(b.he)L=L.filter(c=>cCount(c.id));return L}
function ktDraw(sec){const b=ktB(sec.dataset.kt);if(!b)return;const z=b.cz||{p:1},L=ktList(b);
 const all1=b.al&&b.ah?`<a class="link all"${lyHrefAttr(b.ah)}><span data-vtp="al">${esc(b.al)}</span> <span aria-hidden="true">→</span></a>`:'';
 const arrows=z.p===7?`<div class="arr"><button class="ab" type="button" data-kta="l" aria-label="წინა">${VTI.l}</button><button class="ab" type="button" data-kta="r" aria-label="შემდეგი">${VTI.r}</button></div>`:'';
 const hd=b.t||b.s||all1||arrows?`<div class="sh"><div>${b.t?`<h2 data-vtp="t">${esc(b.t)}</h2>`:''}${b.s?`<p data-vtp="s">${esc(b.s)}</p>`:''}</div><span class="sp"></span>${all1}${arrows}</div>`:'';
 sec.innerHTML=hd+(L.length?czHtml(L,z):`<div class="empty">${b.wh==='pick'?'აირჩიე კატეგორიები სექციის პარამეტრებში':'კატეგორიები ჯერ არ არის'}</div>`);
 if(typeof anim==='function')anim(sec)}
function ktRender(){document.querySelectorAll('.kt[data-kt]').forEach(ktDraw)}
/* carousel arrows */
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-kta]');if(!t)return;const sec=t.closest('.kt'),tr=sec&&sec.querySelector('.kz-tr');
 if(tr)tr.scrollBy({left:(t.dataset.kta==='l'?-1:1)*tr.clientWidth*.9,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})});
