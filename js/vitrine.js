/* Aladdin Toy Shop — vitrines: product showcases made in admin → რედაქტორი (blocks of kind 'vt', see js/blocks.js).
   A vitrine picks its products, sorts them and shows them in one of 10 layouts, with filters, "see more" or pages.
   Loaded after js/blocks.js and before js/app.js; it only defines functions, which run once app.js is set up
   (they use its card(), P, CATS, esc, fmt…). Everything shown is escaped; links pass through lyHrefAttr. */

const VTS={},VTT={};  /* state of each vitrine (chosen category, sort, page…) · its autoplay timer */
const vtB=id=>LAYOUT&&LAYOUT.home.find(b=>b.id===id&&b.k==='vt');
const vtNum=p=>(String(p.id)[0]==='u'?1e15:0)+(+String(p.id).slice(1)||0);
const VTI={l:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M15 6l-6 6 6 6"/></svg>',
 r:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M9 6l6 6-6 6"/></svg>',
 f:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M7 12h10M10 18h4"/></svg>'};

/* the products of a vitrine, before the visitor's own filters */
function vtSrc(b){let L=P;
 if(b.by==='cat')L=b.cats?P.filter(p=>b.cats.some(id=>inCat(p,id))):[];
 else if(b.by==='sale')L=P.filter(p=>p.old>p.price);
 else if(b.by==='new')L=P.filter(p=>p.pop);
 else if(b.by==='pick'){const m=new Map(P.map(p=>[p.id,p]));L=(b.ids||[]).map(id=>m.get(id)).filter(Boolean)}
 else if(b.by==='age')L=b.age?P.filter(p=>p.age===b.age):P;
 else if(b.by==='price')L=P.filter(p=>(b.pmin==null||p.price>=b.pmin)&&(b.pmax==null||p.price<=b.pmax));
 else if(b.by==='brand')L=b.brand?P.filter(p=>(p.brand||'').trim().toLowerCase()===b.brand.toLowerCase()):[];
 return L.slice()}
function vtSort(L,s){if(s==='my')return L;if(s==='new')return L.sort((a,b)=>vtNum(b)-vtNum(a));if(s==='nm')return L.sort((a,b)=>String(a.name).localeCompare(String(b.name),'ka'));return sortL(L,s)}
/* state: reset when the admin changes what the vitrine shows */
function vtS(b){const k=JSON.stringify([b.by,b.cats,b.ids,b.age,b.pmin,b.pmax,b.brand,b.sort,b.n,b.lay,b.more]);let S=VTS[b.id];
 if(!S||S.k!==k)S=VTS[b.id]={k,c:'',sale:false,age:'',sort:b.sort,shown:b.n,from:0,pg:0,min:'',max:''};return S}
function vtList(b,S){let L=vtSrc(b);const mn=S.min===''?null:+S.min,mx=S.max===''?null:+S.max;
 L=L.filter(p=>(!S.c||inCat(p,S.c))&&(!S.sale||p.old>p.price)&&(!S.age||p.age===S.age)&&(mn==null||p.price>=mn)&&(mx==null||p.price<=mx));return vtSort(L,S.sort)}
const vtCats=L=>catTop().filter(c=>L.some(p=>inCat(p,c.id)));
const vtOpt=(o,v)=>Object.keys(o).map(k=>`<option value="${k}"${k===v?' selected':''}>${esc(o[k])}</option>`).join('');

function vtRender(){document.querySelectorAll('.vt[data-vt]').forEach(vtDraw);vtTick()}
function vtDraw(sec){const b=vtB(sec.dataset.vt);if(!b)return;const S=vtS(b),all=vtSrc(b),L=vtList(b,S),lay=b.lay,id=b.id,cd=b.cd||undefined;sec.classList.toggle('vt-cd7',((cd||(typeof CDG==='function'?CDG():null))||{}).p===7);
 clearInterval(VTT[id]);
 const C=(p,i)=>card(p,i,cd),cnt=b.cnt?`<p class="vt-cnt">${L.length} სათამაშო${S.c?' · '+esc(catName(S.c)):S.sale?' · აქციები':''}</p>`:'';
 const sorts=vtOpt(b.by==='pick'?VT_SORT:Object.fromEntries(Object.entries(VT_SORT).filter(([k])=>k!=='my'||b.sort==='my')),S.sort);
 const sortSel=`<label class="sr" for="vs-${id}">დალაგება</label><select class="sel" id="vs-${id}" data-vts="sort">${sorts}</select>`;
 const ageSel=`<label class="sr" for="va-${id}">ასაკი</label><select class="sel" id="va-${id}" data-vts="age"><option value="">ყველა ასაკი</option>${VT_AGE.map(a=>`<option value="${a}"${S.age===a?' selected':''}>${a} წელი</option>`).join('')}</select>`;
 const arrows=`<div class="arr"><button class="ab" type="button" data-vta="l" aria-label="წინა">${VTI.l}</button><button class="ab" type="button" data-vta="r" aria-label="შემდეგი">${VTI.r}</button></div>`;
 const all1=b.al&&b.ah?`<a class="link all"${lyHrefAttr(b.ah)}><span data-vtp="al">${esc(b.al)}</span> <span aria-hidden="true">→</span></a>`:'';
 const tools=lay===7?'':(b.fa?ageSel:'')+(b.fs?sortSel:'');
 const hd=b.t||b.s||cnt||all1||tools||lay===2?`<div class="sh"><div>${b.t?`<h2 data-vtp="t">${esc(b.t)}</h2>`:''}${b.s?`<p data-vtp="s">${esc(b.s)}</p>`:''}${cnt}</div><span class="sp"></span>${all1}${tools}${lay===2?arrows:''}</div>`:'';
 const chips=()=>{const cs=vtCats(all);return `<div class="bar"><div class="chips"><button type="button" class="chip${!S.c&&!S.sale?' on':''}" data-vta="c" data-v="">ყველა</button>${b.fsl?`<button type="button" class="chip${S.sale?' on':''}" data-vta="sale">აქციები</button>`:''}${cs.map(c=>`<button type="button" class="chip${S.c===c.id?' on':''}" data-vta="c" data-v="${esc(c.id)}">${esc(c.name)}</button>`).join('')}</div></div>`};
 const empty=`<div class="empty">${all.length?'ამ ფილტრით სათამაშო ვერ მოიძებნა':'ამ ვიტრინაში ჯერ სათამაშო არ არის'}</div>`;
 /* how many to show and what goes under them */
 const paged=b.more==='pages',per=b.n,pages=Math.max(1,Math.ceil(L.length/per));if(S.pg>=pages)S.pg=pages-1;
 const V=paged?L.slice(S.pg*per,S.pg*per+per):L.slice(0,b.more==='more'?S.shown:per);
 const cards=V.map((p,i)=>C(p,paged||i>=S.from?i-(paged?0:S.from):-1)).join('');S.from=0;
 const foot=()=>{if(b.more==='more'&&L.length>V.length)return `<div class="more"><button class="b b-ink" type="button" data-vta="more"><span data-vtp="mt">${esc(b.mt||'მეტის ნახვა')}</span></button></div>`;
  if(paged&&pages>1){const n=[];for(let i=0;i<pages;i++)if(i<1||i>pages-2||Math.abs(i-S.pg)<2)n.push(i);else if(n[n.length-1]!=='…')n.push('…');
   return `<nav class="vt-pg" aria-label="გვერდები"><button type="button" class="chip" data-vta="pg" data-v="${S.pg-1}" aria-label="წინა გვერდი"${S.pg?'':' disabled'}>${VTI.l}</button>${n.map(i=>i==='…'?'<span class="vt-pgd">…</span>':`<button type="button" class="chip${i===S.pg?' on':''}" data-vta="pg" data-v="${i}"${i===S.pg?' aria-current="page"':''}>${i+1}</button>`).join('')}<button type="button" class="chip" data-vta="pg" data-v="${S.pg+1}" aria-label="შემდეგი გვერდი"${S.pg<pages-1?'':' disabled'}>${VTI.r}</button></nav>`}
  if(b.more==='link')return `<div class="more"><a class="b b-ink"${lyHrefAttr(b.ah||'#cats')}><span data-vtp="mt">${esc(b.mt||'ყველას ნახვა')}</span></a></div>`;return ''};
 let body='';
 if(lay===2)body=`<div class="car"><div class="track vt-t">${L.slice(0,per).map((p,i)=>C(p,i)).join('')||''}</div><div class="prog"><i></i></div></div>`+(L.length?'':empty);
 else if(lay===8){const R=L.slice(0,per).map(p=>C(p)).join('');body=L.length?`<div class="vt-rib"><div class="vt-rt" style="--vd:${Math.max(12,Math.min(per,L.length)*[0,5,3.4,2.2][b.sp||2])}s">${R}<div class="vt-dup" inert aria-hidden="true">${R}</div></div></div>`:empty}
 else if(lay===10){const D=L.slice(0,Math.max(1,Math.min(per,5)));body=D.length?`<div class="vt-deal"><div class="vt-dm"><div class="vt-dh"><b class="vt-dl" data-vtp="dl">${esc(b.dl||'დღის შეთავაზება')}</b><span class="vt-cd" data-end="${vtEnd(b)}" role="timer" aria-label="დარჩენილი დრო"><b>00</b><i>:</i><b>00</b><i>:</i><b>00</b></span></div>${C(D[0],0)}</div>${D.length>1?`<div class="vt-ds">${D.slice(1).map((p,i)=>C(p,i+1)).join('')}</div>`:''}</div>`:empty}
 else if(lay===7){const cs=vtCats(all),n=p=>all.filter(x=>inCat(x,p)).length,act=S.c||S.sale||S.age||S.min!==''||S.max!=='';
  body=`<div class="vt-cat"><details class="vt-fd"${matchMedia('(max-width:900px)').matches&&!act?'':' open'}><summary>${VTI.f} ფილტრები${act?' <i class="vt-dot"></i>':''}</summary><div class="vt-side">
   <div class="vt-sg"><b>კატეგორია</b><button type="button" class="vt-ci${!S.c?' on':''}" data-vta="c" data-v=""><span>ყველა</span><small>${all.length}</small></button>${cs.map(c=>{const B=(x,sub)=>`<button type="button" class="vt-ci${sub?' vt-cs':''}${S.c===x.id?' on':''}" data-vta="c" data-v="${esc(x.id)}"><span>${esc(x.name)}</span><small>${n(x.id)}</small></button>`,K=catKids(c.id).filter(k=>all.some(p=>p.cat===k.id));
    return B(c)+(S.c===c.id||K.some(k=>k.id===S.c)?K.map(k=>B(k,1)).join(''):'')}).join('')}</div>
   <div class="vt-sg"><b>ასაკი</b><div class="vt-ac">${VT_AGE.map(a=>`<button type="button" class="chip${S.age===a?' on':''}" data-vta="age" data-v="${a}">${a}</button>`).join('')}</div></div>
   <div class="vt-sg"><b>ფასი (${esc(CONTACT.cur)})</b><div class="vt-pr"><input type="number" min="0" inputmode="decimal" placeholder="დან" value="${esc(S.min)}" data-vti="min" aria-label="ფასი დან"><span>—</span><input type="number" min="0" inputmode="decimal" placeholder="მდე" value="${esc(S.max)}" data-vti="max" aria-label="ფასი მდე"></div></div>
   <label class="vt-ck"><input type="checkbox" data-vts="sale"${S.sale?' checked':''}> მხოლოდ ფასდაკლებით</label>${act?'<button type="button" class="vt-clr" data-vta="clr">ფილტრების გასუფთავება</button>':''}</div></details>
   <div class="vt-main"><div class="vt-tb"><span class="vt-n">${L.length} სათამაშო</span>${sortSel}</div>${L.length?`<div class="grid vt-g">${cards}</div>`:empty}${foot()}</div></div>`}
 else{const tabs=lay===6?`<div class="vt-tabs" role="tablist"><button type="button" role="tab" class="vt-tab${!S.c?' on':''}" aria-selected="${!S.c}" data-vta="c" data-v="">ყველა</button>${vtCats(all).map(c=>`<button type="button" role="tab" class="vt-tab${S.c===c.id?' on':''}" aria-selected="${S.c===c.id}" data-vta="c" data-v="${esc(c.id)}">${esc(c.name)}</button>`).join('')}</div>`:'';
  const cls={1:'grid vt-g',3:'vt-g vt-list',4:'vt-mas',5:'vt-g vt-fe',6:'grid vt-g',9:'grid vt-g vt-cmp'}[lay];
  body=tabs+(b.fc&&lay!==6?chips():'')+(L.length?`<div class="${cls}">${cards}</div>`:empty)+foot()}
 sec.innerHTML=hd+body;
 if(lay===2){const tr=sec.querySelector('.vt-t');if(tr){tr.addEventListener('scroll',()=>requestAnimationFrame(()=>vtProg(sec)),{passive:true});requestAnimationFrame(()=>vtProg(sec));
   if(b.ap&&!LY_EDIT&&!matchMedia('(prefers-reduced-motion:reduce)').matches)VTT[id]=setInterval(()=>{if(document.hidden||sec.matches(':hover,:focus-within')||!sec.isConnected)return;
    const max=tr.scrollWidth-tr.clientWidth;if(max<4)return;const st=(tr.firstElementChild?tr.firstElementChild.offsetWidth:tr.clientWidth)+parseFloat(getComputedStyle(tr).columnGap||20);
    if(tr.scrollLeft>=max-4)tr.scrollTo({left:0,behavior:'smooth'});else tr.scrollBy({left:st,behavior:'smooth'})},b.ap*1000)}}
 if(typeof anim==='function')anim(sec)}
function vtProg(sec){const t=sec.querySelector('.vt-t'),pi=sec.querySelector('.prog i');if(!t||!pi)return;const max=t.scrollWidth-t.clientWidth,w=Math.max(.15,t.clientWidth/Math.max(1,t.scrollWidth));
 pi.style.width=(w*100)+'%';pi.style.transform=`translateX(${max>0?(t.scrollLeft/max)*((1-w)/w)*100:0}%)`;const [l,r]=sec.querySelectorAll('.sh .ab');if(l){l.disabled=t.scrollLeft<4;r.disabled=t.scrollLeft>max-4}
 sec.querySelector('.prog').hidden=max<4}
/* "deal of the day": counts down to the set date (end of that day), or to midnight every day */
function vtEnd(b){const now=new Date();let e=null;if(b.end){const [y,m,d]=b.end.split('-').map(Number);e=new Date(y,m-1,d,23,59,59)}
 if(!e||e<=now)e=new Date(now.getFullYear(),now.getMonth(),now.getDate(),23,59,59);return e.getTime()}
let vtTk=0;
function vtTick(){const cs=document.querySelectorAll('.vt-cd[data-end]');if(!cs.length){clearInterval(vtTk);vtTk=0;return}
 const f=()=>{const now=Date.now();document.querySelectorAll('.vt-cd[data-end]').forEach(c=>{let s=Math.max(0,Math.floor((+c.dataset.end-now)/1000));
  if(!s){const b=vtB((c.closest('[data-vt]')||{dataset:{}}).dataset.vt);if(b){c.dataset.end=vtEnd(b);s=Math.max(0,Math.floor((+c.dataset.end-now)/1000))}}
  const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60,v=[h>99?99:h,m,x].map(n=>String(n).padStart(2,'0')),B=c.querySelectorAll('b');B.forEach((e,i)=>{if(e.textContent!==v[i])e.textContent=v[i]})})};
 f();if(!vtTk)vtTk=setInterval(f,1000)}

/* the visitor's clicks and choices inside a vitrine */
function vtAct(sec,fn){const b=vtB(sec.dataset.vt);if(!b)return;const S=vtS(b);if(fn(S,b)===false)return;vtDraw(sec)}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-vta]');if(!t)return;const sec=t.closest('.vt[data-vt]');if(!sec)return;
 const a=t.dataset.vta,v=t.dataset.v;
 if(a==='l'||a==='r'){const tr=sec.querySelector('.vt-t');if(tr)tr.scrollBy({left:(a==='l'?-1:1)*tr.clientWidth*.9,behavior:'smooth'});return}
 vtAct(sec,(S,b)=>{
  if(a==='c'){S.c=v||'';S.sale=false}else if(a==='sale'){S.sale=!S.sale;S.c=''}else if(a==='age')S.age=S.age===v?'':v;
  else if(a==='clr'){S.c='';S.sale=false;S.age='';S.min='';S.max=''}
  else if(a==='more'){S.from=S.shown;S.shown+=b.n;return}
  else if(a==='pg'){S.pg=Math.max(0,+v||0);requestAnimationFrame(()=>{const r=sec.getBoundingClientRect();if(r.top<0)scrollTo({top:scrollY+r.top-90,behavior:'smooth'})});return}
  S.shown=b.n;S.pg=0})});
document.addEventListener('change',e=>{const t=e.target,k=t.dataset&&(t.dataset.vts||t.dataset.vti);if(!k)return;const sec=t.closest('.vt[data-vt]');if(!sec)return;
 vtAct(sec,(S,b)=>{if(k==='sort')S.sort=t.value in VT_SORT?t.value:b.sort;else if(k==='age')S.age=VT_AGE.includes(t.value)?t.value:'';else if(k==='sale')S.sale=t.checked;
  else if(k==='min'||k==='max'){const n=t.value===''?'':Math.max(0,+t.value);S[k]=Number.isFinite(n)||n===''?n:''}S.shown=b.n;S.pg=0})});
