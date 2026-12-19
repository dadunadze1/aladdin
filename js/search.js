/* Aladdin Toy Shop — search blocks of the home page (admin → რედაქტორი → დამატება → ძებნა): 10 designs,
   suggestions while typing, filters in the results. The search itself is findP() in app.js; the site's search
   settings (where to look, the admin's synonyms, the header window) are LAYOUT.sx. Loaded after cats.js. */
const SQI={s:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
 x:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
 go:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'};
const SQ_EX=['თოჯინა','დისტანციური მანქანა','დათუნია','რობოტი','სკუტერი','თავსატეხი','კარავი','მატარებელი'];
const SQ_SORT={rel:'ყველაზე შესაბამისი',pop:'ახალი პირველად',pa:'ფასი: იაფიდან',pd:'ფასი: ძვირიდან',ds:'ფასდაკლება'};
const sqB=id=>LAYOUT&&LAYOUT.home.find(b=>b.id===id&&b.k==='sq');
const sqX=()=>(LAYOUT&&LAYOUT.sx)||{};
/* what each block shows now: q query · n shown · c category of the field · f category filter · a age · o sort · f0 first new card */
const SQS={};
const sqSt=id=>SQS[id]||(SQS[id]={q:'',n:0,c:'',f:'',a:'',o:'',f0:0});
/* readable text on a colour */
function sqOn(h){const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)),L=.2126*c[0]+.7152*c[1]+.0722*c[2];return L>.36?'#1c1557':'#ffffff'}
/* "რას ეძებ?" with the last word lit */
function sqTitle(t,hl){if(!hl)return esc(t);const m=/^(.*?)(\S+?)([?!.…:]*)$/.exec(t.trim());return m&&m[2]?esc(m[1])+'<em>'+esc(m[2])+'</em>'+esc(m[3]):esc(t)}

function sqDraw(sec){const b=sqB(sec.dataset.sq);if(!b)return;const z=b.sz||{p:1},S=sqSt(b.id),id=b.id;
 sec.className='sec rv in sq sq'+z.p+(z.h?' sqh-'+z.h:'')+(z.al?' sqa-'+z.al:'')+(b.cs?' sq-hc':'')+(b.bm==='no'?' sq-nb':'');
 const v=(z.ac?'--sqa:'+z.ac+';--sqat:'+sqOn(z.ac)+';':'')+(z.pb?'--sqp:'+z.pb+';--sqpt:'+sqOn(z.pb)+';':'')+(z.r!=null?'--sqr:'+z.r+'px;':'');
 if(v)sec.setAttribute('style',v);else sec.removeAttribute('style');sec.classList.toggle('sq-ac',!!z.ac);sec.classList.toggle('sq-pb',!!z.pb);
 const hd=b.t||b.s?`<div class="sq-hd">${b.t?`<h2 data-vtp="t">${sqTitle(b.t,b.hl)}</h2>`:''}${b.s?`<p data-vtp="s">${esc(b.s)}</p>`:''}</div>`:'';
 const bt=esc(b.bt||'ძებნა'),btn=b.bm==='no'?'':b.bm==='ic'?`<button type="submit" class="b b-gold sq-go sq-gi" aria-label="${bt}">${SQI.go}</button>`:`<button type="submit" class="b b-gold sq-go"><span data-vtp="bt">${bt}</span></button>`;
 const cs=b.cs?`<label class="sr" for="${id}-c">რომელ კატეგორიაში</label><select class="sq-cs" id="${id}-c" data-sqc><option value="">ყველგან</option>${catTree().map(c=>`<option value="${esc(c.id)}"${S.c===c.id?' selected':''}>${c.par?'— ':''}${esc(c.name)}</option>`).join('')}</select>`:'';
 const drop=b.rw==='drop',ph=b.ph||(b.rot&&(b.ex||SQ_EX).length?'მაგ. '+(b.ex||SQ_EX)[0]:'მაგ. თოჯინა');
 const tags=b.tg&&(b.tags||[]).length?`<div class="sq-tags">${b.tl?`<span data-vtp="tl">${esc(b.tl)}</span>`:''}${b.tags.map(t=>`<button type="button" class="chip${S.q===t?' on':''}" data-sqt="${esc(t)}">${esc(t)}</button>`).join('')}</div>`:'';
 sec.innerHTML=`<div class="sq-in">${hd}<div class="sq-fw"><form class="sq-f" role="search" autocomplete="off"><span class="sq-ic">${SQI.s}</span>${cs}<label class="sr" for="${id}-q">სათამაშოს ძებნა</label>`+
  `<input id="${id}-q" class="sq-q" type="search" placeholder="${esc(ph)}" enterkeyhint="search" spellcheck="false" autocomplete="off" value="${esc(S.q)}"${drop?` role="combobox" aria-expanded="false" aria-controls="${id}-sg" aria-autocomplete="list"`:''}>`+
  `<button type="button" class="sq-x" aria-label="გასუფთავება"${S.q?'':' hidden'}>${SQI.x}</button>${btn}</form>${drop?`<div class="sq-sg" id="${id}-sg" role="listbox" aria-label="მინიშნებები" hidden></div>`:''}</div>${tags}</div>`+
  `<div class="sq-res" aria-live="polite"${S.q?'':' hidden'}></div>`;
 if(S.q)sqRes(sec,b);if(typeof anim==='function')anim(sec)}
function sqRender(){document.querySelectorAll('.sq[data-sq]').forEach(sqDraw);
 const sb=document.getElementById('srchB');if(sb){const off=!!sqX().hi;sb.hidden=off&&!(typeof LY_EDIT!=='undefined'&&LY_EDIT);sb.classList.toggle('sq-hid',off)}}

/* ---------- results ---------- */
function sqFind(b,q,c){let L=findP(q);if(c)L=L.filter(p=>inCat(p,c));return L}
function sqRes(sec,b){const S=sqSt(b.id),R=sec.querySelector('.sq-res');if(!R)return;
 if(!S.q){R.hidden=true;R.innerHTML='';return}
 const base=sqFind(b,S.q,S.c),fl=b.fl||[],per=b.n||8;let L=base;
 if(S.f)L=L.filter(p=>inCat(p,S.f));if(S.a)L=L.filter(p=>p.age===S.a);if(S.o)L=sortL([...L],S.o);
 if(!S.n)S.n=per;
 let fh='',so='';
 if(base.length>1){
  if(fl.includes('cat')){const C=catTop().filter(c=>base.some(p=>inCat(p,c.id)));if(C.length>1)fh+=`<div class="chips sq-fc" role="group" aria-label="კატეგორია">${[['','ყველა'],...C.map(c=>[c.id,c.name])].map(([v,n])=>`<button type="button" class="chip${S.f===v?' on':''}" data-sqf="${esc(v)}" aria-pressed="${S.f===v}">${esc(n)}</button>`).join('')}</div>`}
  if(fl.includes('age')){const A=[...new Set(base.map(p=>p.age).filter(Boolean))].sort();if(A.length>1)fh+=`<div class="chips sq-fa" role="group" aria-label="ასაკი">${[['','ყველა ასაკი'],...A.map(a=>[a,a+' წ.'])].map(([v,n])=>`<button type="button" class="chip${S.a===v?' on':''}" data-sqa="${esc(v)}" aria-pressed="${S.a===v}">${esc(n)}</button>`).join('')}</div>`}
  if(fl.includes('sort'))so=`<label class="sq-so"><span class="sr">დალაგება</span><select class="sel" data-sqo>${Object.keys(SQ_SORT).map(k=>`<option value="${k}"${(S.o||'rel')===k?' selected':''}>${SQ_SORT[k]}</option>`).join('')}</select></label>`}
 const nf=sqX().nf;R.hidden=false;
 R.innerHTML=(fh?`<div class="sq-fl">${fh}</div>`:'')+(L.length?`<div class="sq-bar${so?'':' sq-bc'}"><p class="cnt sq-n">ნაპოვნია <b>${L.length}</b> სათამაშო</p>${so}</div><div class="grid sq-g">${L.slice(0,S.n).map((p,i)=>card(p,i>=S.f0?i-S.f0:-1)).join('')}</div>${L.length>S.n?'<div class="more"><button type="button" class="b b-ghost sq-more">მეტის ნახვა</button></div>':''}`
  :`<div class="hs-empty"><b>${nf?esc(nf):'„'+esc(S.q)+'“ ვერ ვიპოვეთ'}</b><span>სცადე სხვა სიტყვა ან ნახე კატეგორიები</span><a class="link all" href="#cats">ყველა კატეგორია <span aria-hidden="true">→</span></a></div>`);
 S.f0=0;if(typeof anim==='function')anim(R)}
function sqGo(sec,b,q,scroll){const S=sqSt(b.id);Object.assign(S,{q,n:0,f:'',a:'',o:'',f0:0});sqSgClose(sec);
 const i=sec.querySelector('.sq-q');if(i&&i.value!==q)i.value=q;const x=sec.querySelector('.sq-x');if(x)x.hidden=!q;
 sec.querySelectorAll('[data-sqt]').forEach(t=>t.classList.toggle('on',t.dataset.sqt===q));sqRes(sec,b);
 if(scroll&&q)sec.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})}

/* ---------- suggestions while typing ---------- */
function sqMark(n,q){const i=n.toLowerCase().indexOf(q.toLowerCase());return i<0||!q?esc(n):esc(n.slice(0,i))+'<mark>'+esc(n.slice(i,i+q.length))+'</mark>'+esc(n.slice(i+q.length))}
function sqSg(sec,b,q){const g=sec.querySelector('.sq-sg');if(!g)return;if(!q){sqSgClose(sec);return}
 const S=sqSt(b.id),L=sqFind(b,q,S.c).slice(0,6),nq=lz(nrm(q)),C=nq.length>1?CATS.filter(c=>lz(nrm(c.name)).includes(nq)).slice(0,3):[],nf=sqX().nf;
 g.innerHTML=C.map(c=>`<a class="sg-c" role="option" href="#cat/${esc(c.id)}"><span>კატეგორია</span>${esc(catPath(c))}</a>`).join('')+
  (L.length?L.map(p=>`<button type="button" class="sr-it" role="option" data-open="${p.id}"><span class="im" style="--tint:${tintOf(ix(p))}"><img src="${esc(pim(p))}" alt=""></span><span>${sqMark(p.name,q)}</span><b>${fmt(p.price)}</b></button>`).join('')+`<button type="button" class="sg-all" role="option" data-sga>ყველა შედეგი: „${esc(q)}“ <span aria-hidden="true">→</span></button>`
  :C.length?'':`<div class="sg-no">${nf?esc(nf):'ვერაფერი მოიძებნა'}</div>`);
 g.hidden=false;sec.classList.add('sg-on');const i=sec.querySelector('.sq-q');if(i)i.setAttribute('aria-expanded','true')}
function sqSgClose(sec){const g=sec&&sec.querySelector('.sq-sg');if(!g||g.hidden)return;g.hidden=true;sec.classList.remove('sg-on');const i=sec.querySelector('.sq-q');if(i)i.setAttribute('aria-expanded','false')}

/* ---------- visitors ---------- */
let sqT;
const sqOf=n=>{const sec=n&&n.closest&&n.closest('.sq[data-sq]'),b=sec&&sqB(sec.dataset.sq);return b?[sec,b]:[]};
document.addEventListener('input',e=>{const q=e.target;if(!q.classList||!q.classList.contains('sq-q'))return;const [sec,b]=sqOf(q);if(!b)return;
 const x=sec.querySelector('.sq-x');if(x)x.hidden=!q.value;clearTimeout(sqT);
 sqT=setTimeout(()=>{const v=q.value.trim();if(b.rw==='drop')sqSg(sec,b,v);else{const S=sqSt(b.id);Object.assign(S,{q:v,n:0,f:'',a:'',o:'',f0:0});sec.querySelectorAll('[data-sqt]').forEach(t=>t.classList.toggle('on',t.dataset.sqt===v));sqRes(sec,b)}},140)});
document.addEventListener('submit',e=>{const f=e.target;if(!f.classList||!f.classList.contains('sq-f'))return;e.preventDefault();const [sec,b]=sqOf(f);if(!b)return;clearTimeout(sqT);
 const i=f.querySelector('.sq-q');sqGo(sec,b,i.value.trim(),true);if(matchMedia('(max-width:900px)').matches)i.blur()});
document.addEventListener('focusin',e=>{const q=e.target;if(!q.classList||!q.classList.contains('sq-q'))return;const [sec,b]=sqOf(q);if(!b)return;if(sec.dataset.sgx){delete sec.dataset.sgx;return}if(b.rw==='drop'&&q.value.trim())sqSg(sec,b,q.value.trim())});
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-sqt],.sq-x,[data-sqf],[data-sqa],.sq-more,[data-sga],.sq-sg [data-open],.sq-sg a');
 if(!t||!t.closest('.sq')){if(!e.target.closest||!e.target.closest('.sq-fw'))document.querySelectorAll('.sq.sg-on').forEach(sqSgClose);return}
 const [sec,b]=sqOf(t);if(!b)return;const S=sqSt(b.id);
 if(t.dataset.sqt!=null)return sqGo(sec,b,t.dataset.sqt,true);
 if(t.classList.contains('sq-x')){sqGo(sec,b,'',false);sec.querySelector('.sq-q').focus();return}
 if(t.dataset.sqf!=null){S.f=t.dataset.sqf;S.n=0;return sqRes(sec,b)}
 if(t.dataset.sqa!=null){S.a=t.dataset.sqa;S.n=0;return sqRes(sec,b)}
 if(t.classList.contains('sq-more')){S.f0=S.n;S.n+=b.n||8;return sqRes(sec,b)}
 if('sga' in t.dataset)return sqGo(sec,b,sec.querySelector('.sq-q').value.trim(),true);
 sqSgClose(sec)});
document.addEventListener('change',e=>{const t=e.target;if(!t.matches||!t.matches('[data-sqo],[data-sqc]'))return;const [sec,b]=sqOf(t);if(!b)return;const S=sqSt(b.id);
 if(t.matches('[data-sqo]')){S.o=t.value==='rel'?'':t.value;S.n=0;sqRes(sec,b)}else{S.c=t.value;if(b.rw==='drop'&&sec.classList.contains('sg-on'))sqSg(sec,b,sec.querySelector('.sq-q').value.trim());if(S.q){S.n=0;sqRes(sec,b)}}});
/* keyboard in the suggestions: ↓ ↑ move, Esc closes */
document.addEventListener('keydown',e=>{const t=e.target;if(!t.closest)return;const sec=t.closest('.sq.sg-on');if(!sec)return;const O=[...sec.querySelectorAll('.sq-sg [role=option]')],i=O.indexOf(t);
 if(e.key==='Escape'){e.preventDefault();sqSgClose(sec);if(i>=0){sec.dataset.sgx=1;sec.querySelector('.sq-q').focus()}return}
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){if(!O.length)return;e.preventDefault();const d=e.key==='ArrowDown'?1:-1;if(i<0){if(d>0)O[0].focus();return}const j=i+d;if(j<0)sec.querySelector('.sq-q').focus();else O[Math.min(j,O.length-1)].focus()}});
/* changing example in the empty field */
{let k=0;setInterval(()=>{k++;document.querySelectorAll('.sq[data-sq]').forEach(sec=>{const b=sqB(sec.dataset.sq),i=sec.querySelector('.sq-q');if(!b||!b.rot||!i||i.value||document.activeElement===i)return;const X=b.ex||SQ_EX;if(X.length)i.placeholder='მაგ. '+X[k%X.length]})},2600)}
