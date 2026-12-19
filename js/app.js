/* Aladdin Toy Shop — shop logic. Loaded after js/data.js. */

/* ---------- security: everything read from storage or from an imported file is validated before use ---------- */
const CODE_RE=/^[A-Za-z0-9][A-Za-z0-9._\/-]{0,23}$/,codeKey=c=>String(c==null?'':c).trim().toUpperCase();
const ID_RE=/^[\w-]{1,40}$/,
 IMG_RE=/^(?:data:image\/(?:png|jpe?g|webp|gif|avif|svg\+xml);base64,[A-Za-z0-9+/]+=*|(?:img|uploads)\/[\w/.-]{1,120}\.(?:svg|webp|jpe?g|png|gif|avif))$/,
 PIN_RE=/^-?\d{1,3}(?:\.\d+)?\s*,\s*-?\d{1,3}(?:\.\d+)?$/,HEX_RE=/^#[0-9a-f]{6}$/i,TKEY_RE=/^[a-z]+\.[a-z0-9]+$/i,
 LINK_RE=LY_LINK;
/* banners: at most BAN_MAX on the home page; PGD — pages whose top picture the admin may replace */
const BAN_MAX=10,PGD={sale:['pgSale','აქციების გვერდი','#sale'],new:['pgNew','სიახლეების გვერდი','#new'],contact:['pgContact','კონტაქტის გვერდი','#contact']};
const cStr=(v,n)=>(typeof v==='string'||typeof v==='number')?String(v).slice(0,n):'';
const cNum=v=>{v=+v;return Number.isFinite(v)&&v>=0&&v<1e7?Math.round(v*100)/100:0};
function cleanData(d){if(!d||typeof d!=='object'||Array.isArray(d))return null;const o={};
 if(Array.isArray(d.products))o.products=d.products.filter(p=>p&&typeof p==='object'&&ID_RE.test(p.id)).slice(0,5000).map(p=>{
  const q={id:p.id,name:cStr(p.name,200),price:cNum(p.price),old:cNum(p.old),cat:ID_RE.test(p.cat)?p.cat:'',brand:cStr(p.brand,80),age:cStr(p.age,12),desc:cStr(p.desc,4000),pop:!!p.pop,t:cNum(p.t)};
  if(typeof p.k==='string'&&Object.prototype.hasOwnProperty.call(PK,p.k))q.k=p.k;else q.img=IMG_RE.test(p.img||'')?p.img:'';
  const cc=p.code==null?'':String(p.code).trim();if(CODE_RE.test(cc))q.code=cc;return q});
 if(d.contact&&typeof d.contact==='object'){const c=d.contact,r={};
  ['phone','email','cur','orders','address','map','payNote'].forEach(k=>{if(k in c)r[k]=cStr(c[k],400)});
  if('pin' in c){const v=cStr(c.pin,60).trim();r.pin=PIN_RE.test(v)?v:''}
  if(Array.isArray(c.hours))r.hours=c.hours.slice(0,14).filter(Array.isArray).map(h=>[cStr(h[0],80),cStr(h[1],80)]);
  ['delivery','pay'].forEach(k=>{if(Array.isArray(c[k]))r[k]=c[k].slice(0,30).map(x=>cStr(x,400)).filter(Boolean)});
  o.contact=r}
 if(Array.isArray(d.cats)){const seen=new Set();o.cats=[];d.cats.forEach(c=>{if(!c||!ID_RE.test(c.id)||seen.has(c.id))return;const n=cStr(c.name,80).trim();if(!n)return;seen.add(c.id);const q={id:c.id,name:n};
   if(typeof c.par==='string'&&ID_RE.test(c.par))q.par=c.par;if(typeof c.img==='string'&&IMG_RE.test(c.img))q.img=c.img;
   ['bg','fg'].forEach(k=>{if(typeof c[k]==='string'&&/^#[0-9a-f]{6}$/i.test(c[k]))q[k]=c[k].toLowerCase()});if(!q.bg)delete q.fg;
   const ic=[...(typeof c.ic==='string'?c.ic:'')].slice(0,6).join('').trim();if(ic)q.ic=ic;o.cats.push(q)});
  /* one level only: the main category must exist, be another one and not be a subcategory itself */
  const top=new Set(o.cats.filter(c=>!c.par).map(c=>c.id));o.cats.forEach(c=>{if(c.par&&(c.par===c.id||!top.has(c.par)))delete c.par})}
 if(d.texts&&typeof d.texts==='object'&&!Array.isArray(d.texts)){o.texts={};Object.keys(d.texts).slice(0,500).forEach(k=>{const v=d.texts[k];if(!TKEY_RE.test(k)||!v||typeof v!=='object')return;
  const r={};if(typeof v.t==='string')r.t=v.t.slice(0,1000);if(HEX_RE.test(v.c))r.c=v.c;const z=Math.round(+v.k);if(z>=50&&z<=200&&z!==100)r.k=z;if(v.s){const s=lyStClean(v.s);if(Object.keys(s).length)r.s=s}if(Object.keys(r).length)o.texts[k]=r})}
 if(d.theme&&typeof d.theme==='object')o.theme=typeof thClean==='function'?thClean(d.theme):{};
 if(Array.isArray(d.bans)){const seen=new Set();o.bans=[];d.bans.forEach((b,i)=>{if(!b||typeof b!=='object'||o.bans.length>=BAN_MAX)return;const img=typeof b.img==='string'&&IMG_RE.test(b.img)?b.img:'',cv=b.cv?lyCvClean(b.cv):null;if(!img&&!cv)return;
  const id=typeof b.id==='string'&&ID_RE.test(b.id)&&!seen.has(b.id)?b.id:'b'+i+'x'+seen.size;seen.add(id);
  o.bans.push({id,img,title:cStr(b.title,60).trim(),btn:cStr(b.btn,24).trim(),link:typeof b.link==='string'&&LINK_RE.test(b.link)?b.link:'',on:b.on!==false,...(cv?{cv}:{})})})}
 if(d.pgb&&typeof d.pgb==='object'&&!Array.isArray(d.pgb)){o.pgb={};Object.keys(PGD).forEach(k=>{const v=Object.prototype.hasOwnProperty.call(d.pgb,k)?d.pgb[k]:'';if(typeof v==='string'&&IMG_RE.test(v))o.pgb[k]=v})}
 const w=d.pw;if(w&&typeof w==='object'&&/^[0-9a-f]{32}$/.test(w.s)&&/^[0-9a-f]{64}$/.test(w.h)&&Number.isInteger(w.i)&&w.i>=1e5&&w.i<=5e6)o.pw={s:w.s,h:w.h,i:w.i};
 if(d.layout){const L=lyClean(d.layout);if(L)o.layout=L}
 if(typeof d.dirty==='boolean')o.dirty=d.dirty;if(typeof d.rev==='string'&&/^[\w.-]{1,40}$/.test(d.rev))o.rev=d.rev;
 return o}
/* admin password: the code keeps only a salted PBKDF2-SHA-256 fingerprint of it, never the password itself.
   PW0 is the starting password ("0000") — change it in admin → მონაცემები. */
const PW0={s:'572d2853743bcc2c7b8350513a3a8219',h:'b39b73ed29af5a51ec90be5ae5bf833db694adcad29f315f38b6b79ee0dbd601',i:300000};
let PW=null;
let TXO={},BAN=(typeof BANNERS!=='undefined'?BANNERS:[]).map(b=>({on:true,...b})),PGB=typeof PAGE_IMG!=='undefined'?{...PAGE_IMG}:{};
/* js/theme.js paints the colours early from al_thm; the full copy lives in al_data — keep the two in step */
function thSync(){try{const s=JSON.stringify(THL);if(localStorage.getItem('al_thm')!==s)localStorage.setItem('al_thm',s)}catch(e){}thApply()}
/* index.html?edit=1 inside admin → რედაქტორი: the page is shown for editing (no shop actions, no saving) */
const EDM=/[?&]edit=1(&|$)/.test(location.search)&&window.parent!==window&&(()=>{try{return parent.location.origin===location.origin&&!!parent.document.getElementById('edr')}catch(e){return false}})();
const VER=(/[?&]v=(\w+)/.exec((document.currentScript||{}).src||'')||[])[1]||'1';
/* SITE0 = the published site (data/site.js, written by the server on „გამოქვეყნება“). This browser's own copy (al_data)
   wins only while it has unpublished changes (dirty). */
const SITE=typeof SITE0==='object'&&SITE0?cleanData(SITE0):null;let DIRTY=false,REV=SITE&&SITE.rev||'';
(()=>{try{let d=null;try{d=cleanData(JSON.parse(localStorage.getItem('al_data')||'null'))}catch(e){}
 if(d&&d.dirty===false&&SITE)d=null;if(d)DIRTY=d.dirty!==false;d=d||SITE;if(!d)return;if(d.layout)LAYOUT=d.layout;if(d.rev&&!REV)REV=d.rev;if(d.products)P=d.products.map(p=>({...p,img:p.k?(PK[p.k]||''):p.img||''}));if(d.contact)Object.assign(CONTACT,d.contact);if(d.texts)TXO=d.texts;if(d.pw)PW=d.pw;if(d.cats&&d.cats.length){CATS.length=0;d.cats.forEach(c=>CATS.push(c))}if(d.theme){THL=d.theme;thSync()}if(d.bans)BAN=d.bans;if(d.pgb)PGB=d.pgb}catch(e){}})();
/* ---------- editable texts: every [data-t] element can get its own text, colour and size from the admin ---------- */
const TXD={};
const txEls=k=>document.querySelectorAll('[data-t="'+k+'"]');
const tx=k=>{const o=TXO[k];return o&&typeof o.t==='string'?o.t:(TXD[k]??'')};
function txInit(){document.querySelectorAll('[data-t]').forEach(el=>{const k=el.dataset.t;if(k in TXD)return;TXD[k]=el.classList.contains('lg')?'':el.hasAttribute('data-tp')?el.placeholder:el.textContent})}
function txApply(only){document.querySelectorAll(only?'[data-t="'+only+'"]':'[data-t]').forEach(el=>{const k=el.dataset.t,o=TXO[k]||{};
 if(el.classList.contains('lg')){el.style.backgroundColor=o.c||'';if(el.classList.contains('lg-a'))el.parentNode.style.setProperty('--lk',o.k?String(o.k/100):'');return}
 if(!el.hasAttribute('data-tj')){const t=typeof o.t==='string'?o.t:TXD[k];if(el.hasAttribute('data-tp')){if(el.placeholder!==t)el.placeholder=t;return}if(el.textContent!==t)el.textContent=t;if('hq' in el.dataset)el.dataset.hq=t.trim()}
 el.style.color=o.c||'';el.style.webkitTextFillColor=o.c||'';el.style.backgroundImage=o.c&&el.hasAttribute('data-tclip')?'none':'';
 el.style.fontSize='';if(o.k&&o.k!==100){const b=parseFloat(getComputedStyle(el).fontSize)||16;el.style.fontSize=(b*o.k/100).toFixed(2)+'px'}})}
txInit();txApply();
if(EDM){LY_EDIT=true;document.documentElement.classList.add('edm')}
lyRender();lyStyle();
{let rt=0;addEventListener('resize',()=>{if(!Object.values(TXO).some(o=>o&&o.k&&o.k!==100))return;clearTimeout(rt);rt=setTimeout(()=>txApply(),200)})}
/* every product has a unique code (letters, digits, - _ . /, up to 24; case does not matter).
   A code the admin typed is kept; built-in products without one derive a permanent 5-digit code from their id
   (bijective mapping, so every visitor's browser shows the same code); anything else gets a free random code. */
const codeFor=id=>{const m=/^s(\d+)$/.exec(id);return m?String(10000+(+m[1]*7919+31337)%90000):''};
const freeCode=used=>{let c;do c=String(10000+Math.floor(Math.random()*90000));while(used.has(c));return c};
function ensureCodes(){const used=new Set();let n=0;
 P.forEach(p=>{const c=p.code==null?'':String(p.code).trim(),k=codeKey(c);if(c&&CODE_RE.test(c)&&!used.has(k)){p.code=c;used.add(k)}else{if(c)n++;p.code=''}});
 P.forEach(p=>{const c=codeFor(p.id);if(!p.code&&c&&!used.has(c)){p.code=c;used.add(c)}});
 P.forEach(p=>{if(!p.code)used.add(p.code=freeCode(used))});return n}
/* the product form: the typed code must be well-formed and not belong to another product */
function codeChk(){const i=$('aeC');if(!i)return true;const v=i.value.trim(),ok=CODE_RE.test(v),o=ok?P.find(p=>p.id!==AE.id&&codeKey(p.code)===codeKey(v)):null;
 const m=v&&!ok?'კოდში შეიძლება იყოს მხოლოდ ლათინური ასოები, ციფრები და - _ . / (24 სიმბოლომდე, დასაწყისში ასო ან ციფრი)':o?'ეს კოდი უკვე აქვს: ':'';
 i.setCustomValidity(m?(o?m+o.name:m):'');i.setAttribute('aria-invalid',m?'true':'false');
 $('aeCm').innerHTML=o?esc(m)+`<button type="button" class="ae-go" data-ax="aego" data-id="${esc(o.id)}">${esc(o.name)}</button>`:esc(m);
 i.closest('.ae-code').classList.toggle('bad',!!m);const sb=$('aeF').querySelector('.amb-a .pri');if(sb)sb.disabled=!!m;return !m}
ensureCodes();

/* line icons per category (24x24, stroke) */
const CI={"d0": "<rect x=\"8\" y=\"20\" width=\"28\" height=\"28\" rx=\"7\" fill=\"#fff\"/><circle cx=\"16\" cy=\"28\" r=\"2.6\" fill=\"#2a2650\"/><circle cx=\"22\" cy=\"34\" r=\"2.6\" fill=\"#2a2650\"/><circle cx=\"28\" cy=\"40\" r=\"2.6\" fill=\"#2a2650\"/><circle cx=\"47\" cy=\"22\" r=\"6.5\" fill=\"#ff8fab\"/><path d=\"M41 50l3-20h6l3 20z\" fill=\"#ff8fab\"/><rect x=\"38\" y=\"48\" width=\"18\" height=\"7\" rx=\"3.5\" fill=\"#ff8fab\"/>", "d1": "<path d=\"M20 8l13 22H7z\" fill=\"#ffc94d\"/><circle cx=\"45\" cy=\"21\" r=\"11\" fill=\"#6aa8ff\"/><rect x=\"20\" y=\"33\" width=\"24\" height=\"22\" rx=\"5\" fill=\"#ff8fab\"/>", "d2": "<path d=\"M40 10h12M46 10l-5 36\" fill=\"none\"/><rect x=\"10\" y=\"42\" width=\"38\" height=\"8\" rx=\"4\" fill=\"#8c6cf2\"/><circle cx=\"16\" cy=\"53\" r=\"5.5\" fill=\"#ffc94d\"/><circle cx=\"46\" cy=\"53\" r=\"5.5\" fill=\"#ffc94d\"/>", "d3": "<path d=\"M14 8h17v22c8 0 19 3 19 14v4H14z\" fill=\"#ff8fab\"/><path d=\"M14 16h11M14 23h11\" fill=\"none\"/><circle cx=\"20\" cy=\"54\" r=\"4.5\" fill=\"#ffc94d\"/><circle cx=\"32\" cy=\"54\" r=\"4.5\" fill=\"#ffc94d\"/><circle cx=\"44\" cy=\"54\" r=\"4.5\" fill=\"#ffc94d\"/>", "d4": "<path d=\"M38 8a22 22 0 1 0 18 32A18 18 0 0 1 38 8z\" fill=\"#ffc94d\"/><path d=\"M27 34q3 3 6 0M37 38q3 3 6 0\" fill=\"none\"/><path d=\"M12 10l2 5 5 2-5 2-2 5-2-5-5-2 5-2z\" fill=\"#fff\"/>", "d5": "<rect x=\"14\" y=\"22\" width=\"32\" height=\"26\" rx=\"7\" fill=\"#5cc8b8\"/><rect x=\"19\" y=\"28\" width=\"22\" height=\"10\" rx=\"5\" fill=\"#fff\"/><circle cx=\"25\" cy=\"33\" r=\"2\" fill=\"#2a2650\"/><circle cx=\"35\" cy=\"33\" r=\"2\" fill=\"#2a2650\"/><path d=\"M30 22v-8M46 35h7M53 29v12\" fill=\"none\"/><circle cx=\"30\" cy=\"11\" r=\"3.5\" fill=\"#ff8fab\"/><rect x=\"18\" y=\"48\" width=\"8\" height=\"7\" rx=\"2\" fill=\"#5cc8b8\"/><rect x=\"34\" y=\"48\" width=\"8\" height=\"7\" rx=\"2\" fill=\"#5cc8b8\"/>", "d6": "<circle cx=\"18\" cy=\"17\" r=\"7.5\" fill=\"#e3a26f\"/><circle cx=\"46\" cy=\"17\" r=\"7.5\" fill=\"#e3a26f\"/><circle cx=\"32\" cy=\"34\" r=\"19\" fill=\"#e3a26f\"/><ellipse cx=\"32\" cy=\"41\" rx=\"8.5\" ry=\"6.5\" fill=\"#f7cfa8\"/><circle cx=\"25\" cy=\"31\" r=\"2.2\" fill=\"#2a2650\"/><circle cx=\"39\" cy=\"31\" r=\"2.2\" fill=\"#2a2650\"/><ellipse cx=\"32\" cy=\"38.5\" rx=\"2.8\" ry=\"2\" fill=\"#2a2650\"/>", "d7": "<path d=\"M6 42v-7l7-11h24l9 11h8a4 4 0 0 1 4 4v3z\" fill=\"#ff6b6b\"/><path d=\"M17 27l-4 8h14v-8zM31 27v8h11l-6-8z\" fill=\"#d8ecff\"/><circle cx=\"18\" cy=\"45\" r=\"6\" fill=\"#2a2650\"/><circle cx=\"46\" cy=\"45\" r=\"6\" fill=\"#2a2650\"/><path d=\"M40 24l5-13\" fill=\"none\"/><circle cx=\"46\" cy=\"9\" r=\"3\" fill=\"#ffc94d\"/>", "d8": "<rect x=\"21\" y=\"28\" width=\"22\" height=\"13\" rx=\"6.5\" fill=\"#8c6cf2\"/><path d=\"M21 33H11M43 33h10M14 33v-7M50 33v-7M26 41l-3 9M38 41l3 9\" fill=\"none\"/><ellipse cx=\"14\" cy=\"24\" rx=\"9\" ry=\"3\" fill=\"#d8ecff\"/><ellipse cx=\"50\" cy=\"24\" rx=\"9\" ry=\"3\" fill=\"#d8ecff\"/><circle cx=\"32\" cy=\"34.5\" r=\"3\" fill=\"#ffc94d\"/>", "d9": "<path d=\"M16 32c-3-16 6-23 16-23s19 7 16 23c-3 4-29 4-32 0z\" fill=\"#b8734a\"/><circle cx=\"32\" cy=\"27\" r=\"11\" fill=\"#f7d6b8\"/><circle cx=\"28\" cy=\"27\" r=\"1.8\" fill=\"#2a2650\"/><circle cx=\"36\" cy=\"27\" r=\"1.8\" fill=\"#2a2650\"/><path d=\"M29.5 32q2.5 2 5 0\" fill=\"none\"/><path d=\"M20 57l5-19h14l5 19z\" fill=\"#ff8fab\"/>", "d10": "<rect x=\"6\" y=\"26\" width=\"24\" height=\"18\" rx=\"3\" fill=\"#6aa8ff\"/><rect x=\"10\" y=\"15\" width=\"13\" height=\"11\" rx=\"2\" fill=\"#6aa8ff\"/><path d=\"M13 15V9h8\" fill=\"none\"/><rect x=\"31\" y=\"31\" width=\"26\" height=\"13\" rx=\"3\" fill=\"#ffc94d\"/><circle cx=\"13\" cy=\"48\" r=\"4.5\" fill=\"#2a2650\"/><circle cx=\"25\" cy=\"48\" r=\"4.5\" fill=\"#2a2650\"/><circle cx=\"38\" cy=\"48\" r=\"4.5\" fill=\"#2a2650\"/><circle cx=\"50\" cy=\"48\" r=\"4.5\" fill=\"#2a2650\"/>", "d11": "<path d=\"M10 54l4-13 30-30 9 9-30 30z\" fill=\"#ffc94d\"/><path d=\"M14 41l9 9M39 16l9 9\" fill=\"none\"/><path d=\"M10 54l2.5-7 4.5 4.5z\" fill=\"#2a2650\"/><rect x=\"40\" y=\"36\" width=\"10\" height=\"22\" rx=\"3\" fill=\"#ff8fab\"/>", "d13": "<path d=\"M10 22h44l-4 34H14z\" fill=\"#6aa8ff\"/><path d=\"M23 22v-4a9 9 0 0 1 18 0v4\" fill=\"none\"/><path d=\"M32 29l2.6 5.4 6 .8-4.4 4.2 1 6-5.2-2.8-5.2 2.8 1-6-4.4-4.2 6-.8z\" fill=\"#fff\"/>", "d14": "<rect x=\"20\" y=\"34\" width=\"18\" height=\"22\" rx=\"4\" fill=\"#8c6cf2\"/><rect x=\"22.5\" y=\"24\" width=\"13\" height=\"10\" fill=\"#ffc94d\"/><path d=\"M23.5 24V13l11-5v16z\" fill=\"#ff6b8b\"/><path d=\"M48 12l2 5 5 2-5 2-2 5-2-5-5-2 5-2z\" fill=\"#fff\"/>", "d15": "<path d=\"M6 54L32 12l26 42z\" fill=\"#ff9f5a\"/><path d=\"M32 12v42\" fill=\"none\"/><path d=\"M25 54l7-15 7 15z\" fill=\"#2a2650\"/><path d=\"M28 12l-5-6M36 12l5-6\" fill=\"none\"/><path d=\"M14 46l6-10M50 46l-6-10\" fill=\"none\"/>", "d16": "<rect x=\"21\" y=\"23\" width=\"22\" height=\"33\" rx=\"7\" fill=\"#fff\"/><path d=\"M23 23l2.5-7h13l2.5 7z\" fill=\"#5cc8b8\"/><path d=\"M27 16c0-8 10-8 10 0\" fill=\"#ffc94d\"/><path d=\"M21 34h8M21 42h8\" fill=\"none\"/>", "d17": "<circle cx=\"32\" cy=\"32\" r=\"22\" fill=\"#ff6b6b\"/><path d=\"M32 10c-10 12-10 32 0 44V10z\" fill=\"#ffc94d\"/><path d=\"M32 10c10 12 10 32 0 44z\" fill=\"#6aa8ff\"/><circle cx=\"32\" cy=\"32\" r=\"22\" fill=\"none\"/><circle cx=\"32\" cy=\"32\" r=\"4\" fill=\"#fff\"/>"};
const CT=['#ece6ff','#fff0d6','#e2f0ff','#ffe4ec','#dcf6ea','#fff4c4','#ffe6f5','#def6f3'];
const tintOf=i=>['#f3f0fb','#fbf3e4','#eaf3fa','#fbeef1','#ecf6ef','#f5f1fb'][i%6];

/* ---------- state ---------- */
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ld=k=>{try{return JSON.parse(localStorage.getItem('al_'+k))||{}}catch(e){return{}}};
const sv=(k,v)=>{try{localStorage.setItem('al_'+k,JSON.stringify(v))}catch(e){}};
let fav=ld('fav'),crt=ld('crt'),cat='',onlySale=false,sort='pop',shown=12;
/* entrance animation: elements with .ani pop in (staggered) when they first enter the viewport */
const aio=new IntersectionObserver(es=>{let k=0;es.forEach(x=>{if(x.isIntersecting){const el=x.target;el.style.setProperty('--d',(Math.min(k++,10)*55)+'ms');el.classList.add('go');aio.unobserve(el)}})},{rootMargin:'0px 0px -4% 0px',threshold:.01});
function anim(root){(root||document).querySelectorAll('.ani:not(.go)').forEach(el=>aio.observe(el))}
function put(id,html){const el=$(id);el.innerHTML=html;anim(el)}
let age='',from=0,ageN='',ageC='',curCat='',subC='';
/* subcategory chips on a category's page */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-csub]');if(!b)return;subC=b.dataset.csub;renderCatPage(curCat)});
const AGES=[['','ყველა ასაკი'],['2-4','2–4 წელი'],['5-7','5–7 წელი'],['8+','8+ წელი']];
const ageChips=(sel,pg)=>AGES.map(([v,l])=>`<button class="chip ${sel===v?'on':''}" data-age="${v}" data-pg="${pg}">${l}</button>`).join('');
const fmt=n=>(Math.round(n*100)/100)+' '+CONTACT.cur;
const disc=p=>p.old>p.price?Math.round(100-p.price/p.old*100):0;
const catName=id=>(CATS.find(c=>c.id===id)||{}).name||'';
const ix=p=>(+String(p.id).slice(1))%997||0;
const I={
 heart:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20z"/></svg>',
 bag:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8v8M8 12h8"/></svg>',
 check:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg>',
 x:'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
 minus:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 12h14"/></svg>',
 plus:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
 ok:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg>'
};

/* ---------- toast ---------- */
let tT;function toast(t){const e=$('toast');e.querySelector('span').textContent=t;e.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>e.classList.remove('on'),2400)}

/* ---------- cards ---------- */
/* cd = card design (admin → რედაქტორი): a vitrine's own, else the site's (LAYOUT.ds.card), else the original look */
const CDG=()=>LAYOUT&&LAYOUT.ds&&LAYOUT.ds.card||null;
const BDG=()=>LAYOUT&&LAYOUT.ds&&LAYOUT.ds.bd||{};
/* a product without a picture gets a soft gift box instead of a broken image */
const NOIMG='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><g fill="none" stroke="#c4bdf0" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"><rect x="52" y="90" width="96" height="62" rx="10"/><rect x="44" y="70" width="112" height="22" rx="8"/><path d="M100 70v82M100 70c-10-22-38-22-34-4 3 10 34 4 34 4zM100 70c10-22 38-22 34-4-3 10-34 4-34 4z"/></g></svg>'),pim=p=>p&&p.img?p.img:NOIMG;
function card(p,i=-1,cd=CDG()){const d=disc(p),c=CATS.find(x=>x.id===p.cat),[cb,cf]=c?cpal(c):CPAL[0];return `<article class="pc${i>=0?' ani':''}${lyCdCls(cd)}" data-p="${p.id}" style="--tint:${tintOf(ix(p))};--cb:${cb};--cf:${cf}" tabindex="0" aria-label="${esc(p.name)}">
 ${d?`<span class="tag sale">-${d}%</span>`:(p.pop&&ix(p)%3===0&&!BDG().nh?'<span class="tag">'+esc(BDG().hit||'ჰიტი')+'</span>':'')}
 <button class="fav ${fav[p.id]?'on':''}" data-fav="${p.id}" aria-label="რჩეულებში დამატება">${I.heart}</button>
 <div class="pi"><img src="${esc(pim(p))}" alt="" loading="lazy"></div>
 <div class="pb"><span class="meta">${p.age?`<b class="m-a">${esc(p.age)} წ.</b>`:''}<span class="m-c">${esc(catName(p.cat))}</span></span><h3>${esc(p.name)}</h3>
 <div class="pr"><span class="price">${fmt(p.price)}${d?`<s>${fmt(p.old)}</s>`:''}</span><button class="add" data-add="${p.id}" aria-label="კალათაში დამატება">${I.bag}<span class="add-t">კალათაში</span></button></div></div></article>`}

/* ---------- categories ---------- */
/* categories: a numbered list (no icons); each category keeps its colour on every page */
const CPAL=[['#ffe3ec','#c2185b'],['#e3f1ff','#1a5fc0'],['#fff1c9','#8a5800'],['#e4f8ee','#17724a'],['#efe8ff','#5b3fd6'],['#ffe8d9','#a94a0a']];
const cpal=c=>{if(!c)return CPAL[0];const m=c.par&&catOf(c.par)||c,q=c.bg?c:m;if(q.bg)return [q.bg,q.fg||'#1c1557'];return CPAL[Math.max(0,catTop().indexOf(m))%CPAL.length]};
const cnum=c=>String(CATS.indexOf(c)+1).padStart(2,'0');
const cCount=id=>P.filter(p=>inCat(p,id)).length;
const catPill=c=>{const [b,f]=cpal(c);return `<a class="cpill ani" href="#cat/${c.id}" style="--cb:${b};--cf:${f}">${esc(c.name)}<small>${cCount(c.id)}</small></a>`};
function renderCats(){$('chips').innerHTML=`<button class="chip ${!cat&&!onlySale?'on':''}" data-cat="">ყველა</button><button class="chip ${onlySale?'on':''}" data-sale>აქციები</button>`+catTop().filter(c=>P.some(p=>inCat(p,c.id))).map(c=>`<button class="chip ${cat===c.id?'on':''}" data-cat=""${c.id}">${esc(c.name)}</button>`).join('')}

/* ---------- carousel ---------- */
function renderNew(){const L=P.filter(p=>p.pop).slice(0,12);put('newT',L.map((p,i)=>card(p,i)).join(''));updProg()}
function updProg(){const t=$('newT'),max=t.scrollWidth-t.clientWidth,w=Math.max(.15,t.clientWidth/t.scrollWidth);$('newP').style.width=(w*100)+'%';$('newP').style.transform=`translateX(${max>0?(t.scrollLeft/max)*((1-w)/w)*100:0}%)`;$('nL').disabled=t.scrollLeft<4;$('nR').disabled=t.scrollLeft>max-4}
$('newT').addEventListener('scroll',()=>requestAnimationFrame(updProg),{passive:true});

/* ---------- shop grid ---------- */
function list(){let L=P.filter(p=>(!cat||inCat(p,cat))&&(!onlySale||p.old>p.price)&&(!age||p.age===age));
 if(sort==='pa')L.sort((a,b)=>a.price-b.price);else if(sort==='pd')L.sort((a,b)=>b.price-a.price);else if(sort==='ds')L.sort((a,b)=>disc(b)-disc(a));else L.sort((a,b)=>(b.pop-a.pop)||(a.t-b.t));return L}
function renderGrid(){const L=list();put('grid',L.slice(0,shown).map((p,i)=>card(p,i>=from?i-from:-1)).join('')||'<div class="empty">ამ ფილტრით სათამაშო ვერ მოიძებნა</div>');from=0;
 $('moreB').style.display=L.length>shown?'':'none';
 ($('shopT').dataset.dflt=(!onlySale&&!cat)?'1':'',$('shopT').textContent=onlySale?'აქციები':cat?catName(cat):tx('shop.h'));
 $('shopS').textContent=L.length+' სათამაშო';renderCats()}
function setCat(c){cat=c;onlySale=false;shown=12;renderGrid()}
function setSale(){onlySale=true;cat='';shown=12;sort='ds';$('sort').value='ds';renderGrid()}
$('sort').onchange=e=>{sort=e.target.value;renderGrid()};
$('moreB').onclick=()=>{from=shown;shown+=12;renderGrid()};
$('ageS').onchange=e=>{age=e.target.value;shown=12;renderGrid()};

/* ---------- counters ---------- */
let lastF=-1,lastN=-1;
function bump(id){const e=$(id);e.classList.remove('bump');void e.offsetWidth;e.classList.add('bump')}
function counts(){const f=Object.keys(fav).length,n=Object.values(crt).reduce((a,b)=>a+b,0);
 $('favN').textContent=f;$('favN').classList.toggle('on',f>0);$('cartN').textContent=n;$('cartN').classList.toggle('on',n>0);
 if(lastF>=0&&f>lastF)bump('favN');if(lastN>=0&&n>lastN)bump('cartN');lastF=f;lastN=n}

/* ---------- overlays ---------- */
let openEl=null,lastFocus=null;
/* page lock while a window is open. Desktop: hide the scrollbar and pad for it (no jump).
   Phones/tablets: pin the body at the current position (iOS Safari ignores overflow:hidden),
   keep the sticky header in place, restore the exact scroll position on close. */
let lockY=0;const touchUI=matchMedia('(pointer:coarse)');
function lockPage(){const h=document.documentElement,b=document.body;if(h.classList.contains('lock'))return;lockY=scrollY;const gap=innerWidth-h.clientWidth;h.classList.add('lock');
 if(gap>0)b.style.paddingRight=gap+'px';
 if(touchUI.matches){b.classList.add('lock');b.style.top=-lockY+'px';const hd=document.querySelector('.hdr');if(hd)hd.style.transform=`translateY(${lockY}px)`}}
function unlockPage(){const h=document.documentElement,b=document.body;if(!h.classList.contains('lock'))return;h.classList.remove('lock');b.style.paddingRight='';
 if(b.classList.contains('lock')){b.classList.remove('lock');b.style.top='';const hd=document.querySelector('.hdr');if(hd)hd.style.transform='';h.style.scrollBehavior='auto';scrollTo(0,lockY);h.style.scrollBehavior=''}}
/* iPhone Safari: after the keyboard closes over a locked page (an open window or the admin panel) Safari can leave the
   screen shifted, so an empty white area shows instead of the page. Once the keyboard is gone, put the screen back. */
function vvFix(){const v=window.visualViewport;if(!document.body.classList.contains('lock')||!v||v.scale>1.01||v.height<innerHeight*.8)return;if(scrollY||v.offsetTop)scrollTo(0,0)}
if(window.visualViewport){visualViewport.addEventListener('resize',vvFix);visualViewport.addEventListener('scroll',vvFix)}
document.addEventListener('focusout',()=>setTimeout(vvFix,400));
function openSheet(el){closeSheet(true);lastFocus=document.activeElement;openEl=el;el.classList.add('on');$('scrim').classList.add('on');lockPage();el.tabIndex=-1;setTimeout(()=>{const f=el.querySelector('input');(f||el).focus({preventScroll:true})},60)}
function closeSheet(silent){if(!openEl)return;openEl.classList.remove('on');$('scrim').classList.remove('on');unlockPage();const was=openEl;openEl=null;if(was===$('pd')&&location.hash.startsWith('#p/'))history.replaceState(null,'',location.pathname+location.search);if(!silent&&lastFocus)lastFocus.focus({preventScroll:true})}
$('scrim').onclick=()=>closeSheet();
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet();if(e.key==='Enter'&&e.target.matches('.pc'))openP(e.target.dataset.p)});

/* ---------- product view ---------- */
let pq=1;
function openP(id,keepHash){const p=P.find(x=>x.id===id);if(!p)return;pq=1;const d=disc(p);
 const rel=P.filter(x=>x.cat===p.cat&&x.id!==p.id).slice(0,4);
 $('pd').style.setProperty('--tint',tintOf(ix(p)));
 $('pd').innerHTML=`<div class="grab"></div><button class="x" data-close aria-label="დახურვა">${I.x}</button><div class="pd-in">
 <div class="pd-g"><button class="pd-code" data-copy="${esc(p.code)}" title="დააჭირე კოდის დასაკოპირებლად" aria-label="პროდუქტის კოდი ${p.code} — დაკოპირება">კოდი <b>${p.code}</b></button><div class="pd-main"><img src="${esc(pim(p))}" alt="${esc(p.name)}"></div></div>
 <div><div class="pd-d"><span class="meta">${esc(catName(p.cat))}${p.brand?' · '+esc(p.brand):''}</span><h2 id="pdT">${esc(p.name)}</h2>
 <div><span class="price">${fmt(p.price)}${d?`<s>${fmt(p.old)}</s>`:''}</span>${d?`<span class="save">დაზოგე ${fmt(p.old-p.price)}</span>`:''}</div>
 <div class="facts"><div>ასაკი<b>${esc(p.age||'—')}${p.age?' წ.':''}</b></div><div>ბრენდი<b>${esc(p.brand||'—')}</b></div><div>მარაგი<b style="color:var(--ok)">მარაგშია</b></div></div>
 <p class="desc">${esc(p.desc)}</p>
 <div class="buy"><div class="qty"><button data-q="-1" aria-label="ნაკლები">${I.minus}</button><span id="pqN">1</span><button data-q="1" aria-label="მეტი">${I.plus}</button></div><button class="b b-gold" data-addq="${p.id}">კალათაში დამატება</button><button class="tb fav-b ${fav[p.id]?'on':''}" data-fav="${p.id}" aria-label="რჩეულები" style="border:1px solid var(--line);width:52px;height:52px;color:${fav[p.id]?'var(--rose)':'var(--ink)'}">${I.heart}</button></div>
 <div class="perks"><div>${I.ok}მიწოდება მთელ საქართველოში</div><div>${I.ok}ბავშვებისთვის უსაფრთხო მასალა</div></div></div>
 ${rel.length?`<div class="rel"><h4>შეიძლება მოეწონოს</h4><div class="row">${rel.map(r=>`<button class="mini" data-open="${r.id}" style="--tint:${tintOf(ix(r))}"><div class="im"><img src="${esc(pim(r))}" alt="" loading="lazy"></div><span>${esc(r.name)}</span><b>${fmt(r.price)}</b></button>`).join('')}</div></div>`:''}
 </div></div>`;
 if(!$('pd').classList.contains('on'))openSheet($('pd'));else $('pd').querySelector('.pd-in').scrollTop=0;
 if(!keepHash)history.replaceState(null,'','#p/'+p.id)}

/* ---------- cart ---------- */
function add(id,n=1){crt[id]=(crt[id]||0)+n;sv('crt',crt);counts();renderCart();toast('დაემატა კალათაში ✨')}
function renderCart(){const items=Object.keys(crt).map(id=>[P.find(p=>p.id===id),crt[id]]).filter(x=>x[0]);
 $('cartF').style.display=items.length?'':'none';
 $('cartL').innerHTML=items.length?items.map(([p,n])=>`<div class="ci"><div class="im" style="--tint:${tintOf(ix(p))}"><img src="${esc(pim(p))}" alt=""></div><div class="t">${esc(p.name)}<b>${fmt(p.price*n)}</b></div><div class="qty"><button data-cq="${p.id}" data-d="-1" aria-label="ნაკლები">${I.minus}</button><span>${n}</span><button data-cq="${p.id}" data-d="1" aria-label="მეტი">${I.plus}</button></div></div>`).join(''):
 `<div class="cart-e"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1.2 10.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8z"/><path d="M9 8V7a3 3 0 0 1 6 0v1"/></svg><b style="color:var(--tx)">კალათა ცარიელია</b>დაამატე სათამაშო და აქ გამოჩნდება<a class="b b-ink" href="#shop" data-close style="margin-top:8px">მაღაზიაში გადასვლა</a></div>`;
 $('cartT').textContent=fmt(items.reduce((a,[p,n])=>a+p.price*n,0));
 if(!items.length){$('ord').hidden=true;$('chk').hidden=false;$('cart').classList.remove('step2')}else updOrd()}
/* order: the customer's messenger opens with a ready message (name, code, price) addressed to the shop's order number */
const ordDigits=()=>{let d=String(CONTACT.orders||CONTACT.phone).replace(/\D/g,'');if(d.length===9)d='995'+d;return d};
function ordText(){const items=Object.keys(crt).map(id=>[P.find(p=>p.id===id),crt[id]]).filter(x=>x[0]),base=location.origin+location.pathname;
 return 'გამარჯობა! მინდა შევუკვეთო Aladdin-ის საიტიდან:\n\n'+items.map(([p,n],i)=>`${i+1}. ${p.name}\nკოდი: ${p.code}\n${n} ც × ${fmt(p.price)} = ${fmt(p.price*n)}\n${base}#p/${p.id}`).join('\n\n')+`\n\nჯამი: ${fmt(items.reduce((a,[p,n])=>a+p.price*n,0))}`}
function updOrd(){if($('ord').hidden)return;const t=ordText(),d=ordDigits(),e=encodeURIComponent(t);
 $('ordNum').textContent=CONTACT.orders||CONTACT.phone;$('ordTx').textContent=t;
 $('oWa').href=`https://wa.me/${d}?text=${e}`;$('oVb').href=`viber://chat?number=%2B${d}&draft=${e}`;$('oSm').href=`sms:+${d}?&body=${e}`}
$('chk').onclick=()=>{$('ord').hidden=false;$('chk').hidden=true;$('cart').classList.add('step2');updOrd();$('cartF').scrollTop=0};
$('ordBack').onclick=()=>{$('ord').hidden=true;$('chk').hidden=false;$('cart').classList.remove('step2');$('chk').focus()};
$('ord').addEventListener('click',e=>{if(!e.target.closest('.ob'))return;const t=ordText();try{navigator.clipboard.writeText(t).catch(()=>{})}catch(x){}toast('შეტყობინება მზადაა — დააჭირე „გაგზავნას"')});
document.addEventListener('click',e=>{const b=e.target.closest('[data-copy]');if(!b)return;e.stopPropagation();const t=b.dataset.copy;
 const ok=()=>toast('კოდი '+t+' დაკოპირდა'),no=()=>toast('პროდუქტის კოდი: '+t);try{navigator.clipboard.writeText(t).then(ok,no)}catch(x){no()}});

/* ---------- search ---------- */
/* findP: Georgian-aware product search. Strips common suffixes (თოჯინები -> თოჯინ),
   treats near letters alike (ტ/თ, ქ/კ/ყ, ფ/პ, წ/ც, ჭ/ჩ, ღ/გ, ჟ/ზ), turns Latin typing into Georgian
   (manqana -> მანქანა) and knows a few everyday synonyms. Name hits rank above category/brand/description. */
const SUF=['ებისთვის','ებით','ების','ებს','ები','ისთვის','ის','ით','ად','ს','ა','ი','ე','ო','უ'];
const stem=w=>{if(w.length<4||!/[ა-ჰ]/.test(w))return w;for(const x of SUF)if(w.endsWith(x)&&w.length-x.length>=3)return w.slice(0,-x.length);return w};
const LZ={'ტ':'თ','ქ':'კ','ყ':'კ','ფ':'პ','წ':'ც','ჭ':'ჩ','ღ':'გ','ჟ':'ზ'};
const lz=s=>s.replace(/[ტქყფწჭღჟ]/g,c=>LZ[c]);
const nrm=s=>String(s??'').toLowerCase().replace(/[„“"'«»().,!?:;\/–—]/g,' ').replace(/\s+/g,' ').trim();
const TL=[['sh','შ'],['ch','ჩ'],['ts','ც'],['dz','ძ'],['kh','ხ'],['gh','ღ'],['zh','ჟ'],['th','თ'],['ph','ფ'],['a','ა'],['b','ბ'],['g','გ'],['d','დ'],['e','ე'],['v','ვ'],['z','ზ'],['t','თ'],['i','ი'],['k','კ'],['l','ლ'],['m','მ'],['n','ნ'],['o','ო'],['p','პ'],['r','რ'],['s','ს'],['u','უ'],['f','ფ'],['q','ქ'],['y','ყ'],['c','ც'],['j','ჯ'],['h','ჰ'],['x','ხ'],['w','წ']];
const tl=w=>{let o='',i=0;while(i<w.length){const m=TL.find(([a])=>w.startsWith(a,i));if(m){o+=m[1];i+=m[0].length}else o+=w[i++]}return o};
const SYN={'პაზლ':'თავსატეხ','ლეგ':'კონსტრუქტორ','ლეგო':'კონსტრუქტორ','მიშკ':'დათუნ','ტედ':'დათუნ','ბარბ':'თოჯინ','ვერტოლიოტ':'ვერტმფრენ','puzzle':'თავსატეხ','lego':'კონსტრუქტორ','doll':'თოჯინ','car':'მანქან','bear':'დათუნ','ball':'ბურთ','train':'მატარებ','robot':'რობოტ'};
/* the admin's search settings (რედაქტორი → ძებნის სისტემა): where to look (n name · c category · b brand · d description · k code) and own synonyms */
const sxOf=()=>(typeof LAYOUT==='object'&&LAYOUT&&LAYOUT.sx)||{},sxIn=k=>{const i=sxOf().in;return !i||i.includes(k)};
function sxSyn(){const M={};(sxOf().syn||[]).forEach(([a,b])=>{const k=nrm(a),w=lz(nrm(b)).split(' ');if(!k||!w[0])return;w[w.length-1]=stem(w[w.length-1]);const v=w.join(' ');
 [k,stem(k),lz(stem(k))].forEach(x=>{(M[x]=M[x]||[]).includes(v)||M[x].push(v)})});return M}
function findP(q){const cq=sxIn('k')&&codeKey(q),ex=cq&&P.find(p=>codeKey(p.code)===cq),R=findT(q);return ex?[ex,...R.filter(p=>p!==ex)]:R}
function findT(q){const SX=sxSyn(),iN=sxIn('n'),iC=sxIn('c'),iB=sxIn('b'),iD=sxIn('d'),iK=sxIn('k');
 const T=nrm(q).split(' ').filter(w=>w.length>1||/\d/.test(w)).map(w=>{const g=/[a-z]/.test(w)?tl(w):w,st=stem(g),v=new Set([w,lz(st)]),y=SYN[w]||SYN[g]||SYN[st];if(y)v.add(lz(y));(SX[w]||SX[g]||SX[st]||SX[lz(st)]||[]).forEach(x=>v.add(x));return[...v]});
 if(!T.length)return[];const R=[];
 P.forEach((p,o)=>{const n=' '+lz(nrm(p.name)),c=lz(nrm(catPath(catOf(p.cat)))),b=nrm(p.brand),d=lz(nrm(String(p.desc||'').split('.')[0]));let sc=0;
  for(const V of T){let best=0;for(const v of V){const h=(iN&&n.includes(v)?4+(n.includes(' '+v)?1:0):0)+(iC&&c.includes(v)?2:0)+(iB&&b.includes(v)?2:0)+(p.age===v?2:0)+(iK&&p.code===v?10:0)+(iD&&d.includes(v)?1:0);if(h>best)best=h}if(!best)return;sc+=best}
  R.push([sc+(p.pop?.5:0),o,p])});
 return R.sort((a,b)=>b[0]-a[0]||a[1]-b[1]).map(x=>x[2])}

/* the header search window: what shows before typing (sx.hp: popular · sale · categories · nothing) and how many results (sx.hn) */
$('q').oninput=()=>{const q=$('q').value.trim(),sx=sxOf(),hp=sx.hp||'pop',it=p=>`<button class="sr-it" data-open="${p.id}"><span class="im" style="--tint:${tintOf(ix(p))}"><img src="${esc(pim(p))}" alt=""></span><span>${esc(p.name)}</span><b>${fmt(p.price)}</b></button>`,hd=t=>`<div class="sr-hd">${t}</div>`;
 if(!q){$('srchR').innerHTML=hp==='no'?'':hp==='cat'?hd('კატეგორიები')+`<div class="sr-cs">${catTop().map(c=>`<a class="chip" href="#cat/${esc(c.id)}" data-close>${esc(c.name)}</a>`).join('')}</div>`
  :hd(hp==='sale'?'ფასდაკლებები':'პოპულარული')+(hp==='sale'?sortL(P.filter(p=>p.old>p.price),'ds'):P.filter(p=>p.pop)).slice(0,5).map(it).join('');return}
 const L=findP(q).slice(0,sx.hn||8);$('srchR').innerHTML=L.map(it).join('')||`<div class="empty" style="padding:30px 0">${esc(sx.nf||'ვერაფერი მოიძებნა')}</div>`};

/* ---------- home search ---------- */
let hsN=8,hsF=0,hsT;
const rmo=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function hsRun(go){const q=$('hq').value.trim();$('hqX').hidden=!q;$('hsRes').hidden=!q;
 document.querySelectorAll('#hsTags [data-hq]').forEach(b=>b.classList.toggle('on',b.dataset.hq===q));
 if(!q){$('hsG').innerHTML='';$('hsN').textContent='';$('hsMore').hidden=true;return}
 const L=findP(q);
 $('hsN').innerHTML=L.length?`ნაპოვნია <b>${L.length}</b> სათამაშო`:'';
 put('hsG',L.length?L.slice(0,hsN).map((p,i)=>card(p,i>=hsF?i-hsF:-1)).join(''):`<div class="hs-empty"><b>„${esc(q)}“ ვერ ვიპოვეთ</b><span>სცადე სხვა სიტყვა ან ნახე კატეგორიები</span><a class="link all" href="#cats">ყველა კატეგორია <span aria-hidden="true">→</span></a></div>`);
 hsF=0;$('hsMore').hidden=L.length<=hsN;
 if(go)$('hSearch').scrollIntoView({behavior:rmo()?'auto':'smooth',block:'start'})}
$('hq').addEventListener('input',()=>{clearTimeout(hsT);hsN=8;hsF=0;hsT=setTimeout(hsRun,140)});
$('hsF').addEventListener('submit',e=>{e.preventDefault();clearTimeout(hsT);hsN=8;hsF=0;hsRun(!!$('hq').value.trim());if(matchMedia('(max-width:900px)').matches)$('hq').blur()});
$('hqX').onclick=()=>{$('hq').value='';hsRun();$('hq').focus()};
$('hsMoreB').onclick=()=>{hsF=hsN;hsN+=8;hsRun()};
$('hsTags').addEventListener('click',e=>{const b=e.target.closest('[data-hq]');if(!b)return;$('hq').value=b.dataset.hq;clearTimeout(hsT);hsN=8;hsF=0;hsRun(true)});
/* rotating example in the empty field */
{const X=['თოჯინა','დისტანციური მანქანა','დათუნია','რობოტი','სკუტერი','თავსატეხი','კარავი','მატარებელი'];let k=0;
 setInterval(()=>{const i=$('hq');if(i.value||document.activeElement===i)return;k=(k+1)%X.length;i.placeholder='მაგ. '+X[k]},2600)}

/* ---------- global clicks ---------- */
document.addEventListener('click',e=>{const t=e.target.closest('[data-fav],[data-add],[data-addq],[data-q],[data-cq],[data-open],[data-close],[data-age],[data-cat],[data-sale],[data-s],.pc');if(!t)return;
 if('age' in t.dataset){if(t.dataset.pg==='n'){ageN=t.dataset.age;renderNewPage()}else if(t.dataset.pg==='c'){ageC=t.dataset.age;renderCatPage(curCat)}return}
 if(t.dataset.fav){e.preventDefault();e.stopPropagation();const id=t.dataset.fav;fav[id]?delete fav[id]:fav[id]=1;sv('fav',fav);counts();document.querySelectorAll(`[data-fav="${id}"]`).forEach(b=>{b.classList.toggle('on',!!fav[id]);if(b.classList.contains('fav-b'))b.style.color=fav[id]?'var(--rose)':'var(--ink)'});if(fav[id])toast('დაემატა რჩეულებში');return}
 if(t.dataset.add){e.stopPropagation();add(t.dataset.add);if(t.classList.contains('done'))return;const h0=t.innerHTML;t.classList.add('done');t.innerHTML=I.check+(t.querySelector('.add-t')?'<span class="add-t">დაემატა</span>':'');setTimeout(()=>{t.classList.remove('done');t.innerHTML=h0},1200);return}
 if(t.dataset.addq){add(t.dataset.addq,pq);closeSheet();return}
 if(t.dataset.q){pq=Math.max(1,pq+ +t.dataset.q);$('pqN').textContent=pq;return}
 if(t.dataset.cq){const id=t.dataset.cq;crt[id]+= +t.dataset.d;if(crt[id]<1)delete crt[id];sv('crt',crt);counts();renderCart();return}
 if(t.dataset.open){openP(t.dataset.open);return}
 if(t.hasAttribute('data-close')){closeSheet();return}
 if(t.dataset.s){const el=$(t.dataset.s);el.scrollBy({left:+t.dataset.d*el.clientWidth*.9,behavior:'smooth'});return}
 if('sale' in t.dataset){e.preventDefault();closeSheet(true);setSale();$('shop').scrollIntoView({behavior:'smooth'});return}
 if('cat' in t.dataset){e.preventDefault();closeSheet(true);setCat(t.dataset.cat);$('shop').scrollIntoView({behavior:'smooth'});return}
 if(t.classList.contains('pc')){openP(t.dataset.p)}
});
$('cartB').onclick=()=>{renderCart();openSheet($('cart'))};
$('srchB').onclick=()=>{openSheet($('srch'));$('q').oninput()};
$('menuB').onclick=()=>openSheet($('mnav'));
$('mnav').addEventListener('click',e=>{if(e.target.closest('a'))closeSheet(true)});
$('favB').onclick=()=>{const L=P.filter(p=>fav[p.id]);if(!L.length)return toast('რჩეულები ჯერ ცარიელია — დააჭირე ♡ სათამაშოზე');$('q').value='';openSheet($('srch'));$('srchR').innerHTML='<div style="padding:8px 10px;font-size:12.5px;color:var(--mut);font-weight:600">რჩეულები</div>'+L.map(p=>`<button class="sr-it" data-open="${p.id}"><span class="im" style="--tint:${tintOf(ix(p))}"><img src="${esc(pim(p))}" alt=""></span><span>${esc(p.name)}</span><b>${fmt(p.price)}</b></button>`).join('')};
$('nl').onsubmit=e=>{e.preventDefault();const m=$('nlE').value.trim();if(!m)return;
 location.href='mailto:'+CONTACT.email+'?subject='+encodeURIComponent('სიახლეების გამოწერა')+'&body='+encodeURIComponent('გამარჯობა! გთხოვთ, ჩამწეროთ Aladdin Toy Shop-ის სიახლეების გამოწერაში.\nჩემი ელფოსტა: '+m);
 e.target.reset();toast('გაიხსნა ელფოსტა — გაგზავნე წერილი და გამოწერაში ჩაგწერთ')};

/* swipe-down to close sheet on mobile */
let sy=null;$('pd').addEventListener('touchstart',e=>{const sc=$('pd').querySelector('.pd-in');sy=(sc&&sc.scrollTop<=0)?e.touches[0].clientY:null},{passive:true});
$('pd').addEventListener('touchend',e=>{if(sy!==null&&e.changedTouches[0].clientY-sy>90)closeSheet();sy=null},{passive:true});

/* ---------- header / reveal / stars ---------- */
addEventListener('scroll',()=>$('hdr').classList.toggle('sc',scrollY>8),{passive:true});
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.08});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
if($('stars'))$('stars').innerHTML=Array.from({length:46},(_,i)=>{const r=(n=>{let x=Math.sin(n*9301+49297)*233280;return x-Math.floor(x)});return `<i style="left:${(r(i)*100).toFixed(1)}%;top:${(r(i+99)*100).toFixed(1)}%;animation-delay:${(r(i+7)*4).toFixed(2)}s;${r(i+3)>.85?'width:3px;height:3px':''}"></i>`}).join('');

/* ---------- init ---------- */
$('ftPh').textContent=CONTACT.phone;$('ftPh').href='tel:'+CONTACT.phone.replace(/[^\d+]/g,'');
$('ftEm').textContent=CONTACT.email;$('ftEm').href='mailto:'+CONTACT.email;
if($('stN')){$('stN').textContent=P.length+'+';$('stC').textContent=CATS.length}
renderNew();renderGrid();counts();renderCart();lyProd();
addEventListener('resize',updProg);
const VIEWS={home:'home',sale:'pgSale',contact:'pgContact',new:'pgNew',cats:'pgCats',cat:'pgCat'};
function show(v){const prev=lastView;Object.entries(VIEWS).forEach(([k,id])=>{$(id).hidden=k!==v});
 const nv=v==='cat'?'cats':v;document.querySelectorAll('.nav a,.mnav a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+nv));
 if(prev&&(prev!==v||v==='cat')){const el=$(VIEWS[v]);el.classList.remove('pg-in');void el.offsetWidth;el.classList.add('pg-in')}}
function sortL(L,s){if(s==='pa')L.sort((a,b)=>a.price-b.price);else if(s==='pd')L.sort((a,b)=>b.price-a.price);else if(s==='ds')L.sort((a,b)=>disc(b)-disc(a));else L.sort((a,b)=>(b.pop-a.pop)||(a.t-b.t));return L}
function renderNewPage(){const L=sortL(P.filter(p=>p.pop&&(!ageN||p.age===ageN)),$('newSort').value);
 $('newAge').innerHTML=ageChips(ageN,'n');$('newN').textContent=L.length+' სათამაშო';
 put('newG',L.map((p,i)=>card(p,i)).join('')||'<div class="empty">ამ ასაკისთვის სიახლე ჯერ არ არის</div>')}
function renderCatsPage(){const z=(LAYOUT&&LAYOUT.ds&&LAYOUT.ds.cat)||{p:4,vi:'num'},g=$('catG');g.className='catp';put('catG',czHtml(catTop(),z))}
function renderCatPage(id){if(curCat!==id){curCat=id;ageC='';subC=''}const c=catOf(id);if(!c)return;const all=P.filter(p=>inCat(p,id)),kids=catKids(id);if(subC&&!kids.some(k=>k.id===subC))subC='';
 const L=sortL(all.filter(p=>(!subC||p.cat===subC)&&(!ageC||p.age===ageC)),$('catSort').value);const ns=all.filter(p=>p.old>p.price).length;
 const [cb,cf]=cpal(c),par=c.par&&catOf(c.par),im=catImg(c);
 $('catH').innerHTML=`<div class="cath-t">${par?`<a class="cath-e" href="#cat/${esc(par.id)}" style="--cb:${cb};--cf:${cf}">‹ ${esc(par.name)}</a>`:`<span class="cath-e" style="--cb:${cb};--cf:${cf}">კატეგორია</span>`}<h1>${c.ic?`<span class="cath-ic" aria-hidden="true">${esc(c.ic)}</span> `:''}${esc(c.name)}</h1><p>${all.length?all.length+' სათამაშო'+(ns?' · '+ns+' ფასდაკლებით':''):'სათამაშოები მალე დაემატება'}</p></div>${im?`<span class="cath-im" style="--cb:${cb}"><img src="${esc(im)}" alt=""></span>`:''}`;
 const sb=$('catSub');sb.hidden=!kids.length;sb.innerHTML=kids.length?`<button type="button" class="chip${subC?'':' on'}" data-csub="">ყველა</button>`+kids.map(k=>`<button type="button" class="chip${subC===k.id?' on':''}" data-csub="${esc(k.id)}">${k.ic?esc(k.ic)+' ':''}${esc(k.name)} <small>${cCount(k.id)}</small></button>`).join(''):'';
 $('catAge').innerHTML=ageChips(ageC,'c');$('catN').textContent=L.length+' სათამაშო';
 put('catPG',L.map((p,i)=>card(p,i)).join('')||`<div class="empty">${all.length?'ამ ასაკისთვის სათამაშო ჯერ არ არის':'ამ კატეგორიაში სათამაშოები მალე დაემატება'}</div>`);
 put('catO',catTop().filter(x=>x.id!==id&&x.id!==c.par).map(catPill).join(''));$('catO').scrollLeft=0}
$('newSort').onchange=renderNewPage;$('catSort').onchange=()=>renderCatPage(curCat);
function renderSale(){const s=$('saleSort').value;let L=P.filter(p=>p.old>p.price);
 if(s==='pa')L.sort((a,b)=>a.price-b.price);else if(s==='pd')L.sort((a,b)=>b.price-a.price);else L.sort((a,b)=>disc(b)-disc(a));
 $('saleN').textContent=L.length+' ფასდაკლებული სათამაშო';put('saleG',L.map((p,i)=>card(p,i)).join(''))}
$('saleSort').onchange=renderSale;
/* ---------- shop location: exact pin ---------- */
/* accepts "41.7151, 44.8271" or a Google Maps link (…!3dLAT!4dLNG…, …@LAT,LNG,…, ?q=LAT,LNG) */
function parsePin(s){s=String(s||'');const m=s.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/)||s.match(/[?&](?:q|query|ll|destination)=(-?\d+\.\d+)(?:,|%2C)\s*(-?\d+\.\d+)/i)||s.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/)||s.match(/(-?\d{1,2}\.\d{2,})\s*,\s*(-?\d{1,3}\.\d{2,})/);
 if(!m)return null;const a=+m[1],b=+m[2];return Math.abs(a)<=90&&Math.abs(b)<=180?[+a.toFixed(6),+b.toFixed(6)]:null}
const PIN_SVG='<svg width="36" height="46" viewBox="0 0 36 46"><path d="M18 1.5C9 1.5 1.5 8.6 1.5 17.4 1.5 29.6 18 44.5 18 44.5S34.5 29.6 34.5 17.4C34.5 8.6 27 1.5 18 1.5z" fill="#6b4ee6" stroke="#fff" stroke-width="2.5"/><circle cx="18" cy="17.5" r="6.5" fill="#ffd36b"/></svg>';
let LFp=null,adMap=null,adMk=null;
/* Leaflet + OpenStreetMap only for the admin picker (loaded on demand, pinned with SRI) */
function loadLF(){return LFp||(LFp=new Promise((res,rej)=>{const c=document.createElement('link');c.rel='stylesheet';c.href='https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';c.integrity='sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=';c.crossOrigin='';document.head.appendChild(c);
 const j=document.createElement('script');j.src='https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';j.integrity='sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=';j.crossOrigin='';j.onload=()=>res(window.L);j.onerror=()=>{LFp=null;rej()};document.head.appendChild(j)}))}
function setPin(lat,lng,fly){if($('pinIn'))$('pinIn').value=lat.toFixed(6)+', '+lng.toFixed(6);if(adMk){adMk.setLatLng([lat,lng]).setOpacity(1);if(fly)adMap.setView([lat,lng],17)}}
function initAdMap(){const el=$('adMap');if(!el)return;adMap=adMk=null;
 loadLF().then(L=>{if(!el.isConnected)return;el.innerHTML='';const p=parsePin($('pinIn').value),start=p||[41.7151,44.8271];
  adMap=L.map(el,{scrollWheelZoom:false}).setView(start,p?17:12);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; OpenStreetMap'}).addTo(adMap);
  adMk=L.marker(start,{draggable:true,opacity:p?1:.55,icon:L.divIcon({className:'ad-pin',html:PIN_SVG,iconSize:[36,46],iconAnchor:[18,45]})}).addTo(adMap);
  adMap.on('click',e=>setPin(e.latlng.lat,e.latlng.lng));adMk.on('dragend',()=>{const q=adMk.getLatLng();setPin(q.lat,q.lng)})})
 .catch(()=>{if(el.isConnected)el.innerHTML='<span>რუკა ვერ ჩაიტვირთა — ჩაწერე კოორდინატები ქვემოთ</span>'})}
function renderContact(){const c=CONTACT;
 $('cPh').innerHTML=`<span>${esc(c.phone)}<small>დარეკე ან მოგვწერე</small></span>`;$('cPh').href='tel:'+c.phone.replace(/[^\d+]/g,'');
 $('cEm').innerHTML=`<span>${esc(c.email)}<small>ვპასუხობთ 24 საათში</small></span>`;$('cEm').href='mailto:'+c.email;
 $('cAd').innerHTML=`<span>${esc(c.address)}<small>მაღაზიის მისამართი</small></span>`;
 $('cHr').innerHTML=c.hours.map(([d,h])=>`<div style="justify-content:space-between"><span style="font-weight:500">${esc(d)}</span><span>${esc(h)}</span></div>`).join('');
 {const pin=parsePin(c.pin),src=pin?`https://www.google.com/maps?q=${pin[0]},${pin[1]}&z=17&hl=ka&output=embed`:'https://www.google.com/maps?q='+encodeURIComponent(c.map)+'&hl=ka&output=embed';
  if($('cMap').getAttribute('src')!==src)$('cMap').src=src;
  $('cMapA').textContent=c.address;$('cDir').href='https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(pin?pin.join(','):c.map)}
 $('cDel').innerHTML=c.delivery.map(x=>`<li>${esc(x)}</li>`).join('');
 $('cPay').innerHTML=c.pay.map(x=>`<span>${esc(x)}</span>`).join('');$('cPayN').textContent=c.payNote}
let lastView='';
const top0=()=>scrollTo({top:0,left:0,behavior:'instant'});
function route(){const h=location.hash;const m=/^#p\/([su]\d+)$/.exec(h);if(m){if(!lastView){show('home');lastView='home'}openP(m[1],true);return}
 if(openEl)closeSheet(true);
 const go=(v,fn)=>{fn();show(v);lastView=v;top0()};
 if(h==='#sale')return go('sale',renderSale);
 if(h==='#contact')return go('contact',renderContact);
 if(h==='#new')return go('new',renderNewPage);
 if(h==='#cats')return go('cats',renderCatsPage);
 const cm=/^#cat\/([\w-]+)$/.exec(h);if(cm&&CATS.some(x=>x.id===cm[1]))return go('cat',()=>renderCatPage(cm[1]));
 const was=lastView;show('home');lastView='home';
 const sm=/^#s\/([\w-]+)$/.exec(h);let el=sm?document.querySelector('.lyb[data-b="'+sm[1]+'"]'):h&&h.length>1&&document.getElementById(h.slice(1));
 /* the old shop section was replaced by a vitrine: go to that one */
 if(el&&!sm&&!el.getClientRects().length&&el.closest('#home'))el=document.querySelector('.vt[data-vt="vshop"]')||document.querySelector('.vtw:not([hidden]) .vt')||el;
 if(el){requestAnimationFrame(()=>el.scrollIntoView({behavior:was==='home'?'smooth':'auto'}))}else if(was!=='home')top0()}
renderBans();applyPgb();route();addEventListener('hashchange',route);
/* ================= ADMIN (local) ================= */
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
async function pwHash(p,s,i){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(p),'PBKDF2',false,['deriveBits']);
 return hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:new Uint8Array(s.match(/../g).map(h=>parseInt(h,16))),iterations:i},k,256))}
const pwEq=(a,b)=>{if(a.length!==b.length)return false;let r=0;for(let i=0;i<a.length;i++)r|=a.charCodeAt(i)^b.charCodeAt(i);return r===0};
async function pwCheck(p){const w=PW||PW0;return pwEq(await pwHash(String(p).slice(0,128),w.s,w.i),w.h)}
const pwDefault=()=>!PW||PW.h===PW0.h;
const LK_MAX=5,lkGet=()=>{try{const v=JSON.parse(localStorage.getItem('al_lk'));return v&&typeof v.n==='number'&&typeof v.u==='number'?v:{n:0,u:0}}catch(e){return{n:0,u:0}}};
const lkMsg=u=>'ძალიან ბევრი არასწორი ცდა — შესვლა დაბლოკილია '+Math.max(1,Math.ceil((u-Date.now())/60000))+' წუთით';
function siteObj(){return {products:P.map(p=>{const o={...p};if(o.k)delete o.img;return o}),contact:CONTACT,cats:CATS,texts:TXO,theme:THL,bans:BAN,pgb:PGB,layout:LAYOUT||undefined}}
/* published=true right after „გამოქვეყნება“: this browser's copy then equals what everyone sees */
function saveData(published){if(EDM)return true;if(!published){DIRTY=true;pubMark()}try{localStorage.setItem('al_data',JSON.stringify({...siteObj(),pw:PW||undefined,dirty:DIRTY,rev:REV||undefined}));try{localStorage.setItem('al_thm',JSON.stringify(THL))}catch(x){}return true}catch(e){toast('ბრაუზერის მეხსიერება გადაივსო — წაშალე ზედმეტი სურათი ან ატვირთე უფრო პატარა');return false}}
function refreshAll(){renderBans();if($('hq').value.trim())hsRun();renderNew();renderGrid();counts();renderCart();if(!$('pgSale').hidden)renderSale();if(!$('pgContact').hidden)renderContact();if(!$('pgNew').hidden)renderNewPage();if(!$('pgCats').hidden)renderCatsPage();if(!$('pgCat').hidden)renderCatPage(curCat);$('ftPh').textContent=CONTACT.phone;$('ftEm').textContent=CONTACT.email;lyProd()}
function loginUI(){const st=SRV.on&&!SRV.conf;$('lgH').textContent=st?'ადმინის პაროლის შექმნა':'ადმინის შესვლა';$('lgP2w').hidden=!st;$('lgP2').required=st;$('lgCw').hidden=!st;$('lgC').required=st;$('lgN').hidden=!st;
 $('lgP').autocomplete=st?'new-password':'current-password';$('lgB').textContent=st?'პაროლის შექმნა':'შესვლა'}
$('admB').onclick=async()=>{if(EDM)return;await srvCheck();if(SRV.on?SRV.auth:sessionStorage.getItem('al_adm')==='1')return openAdm();
 $('lgE').textContent='';$('lgP').value='';$('lgP2').value='';$('lgC').value='';loginUI();openSheet($('login'))};
$('lgF').onsubmit=async e=>{e.preventDefault();const btn=$('lgB'),pw=$('lgP').value;
 /* iPhone: close the keyboard first (focus left in the hidden password box keeps it open and Safari shifts the screen
    onto an empty white area), and hand the page lock straight to the admin panel: unlocking in between would
    scroll the page while the keyboard is still closing */
 const done=()=>{try{sessionStorage.setItem('al_adm','1')}catch(x){}const f=$('lgP');f.value='';$('lgP2').value='';f.blur();$('login').classList.remove('on');$('scrim').classList.remove('on');openEl=null;openAdm()};
 if(SRV.on){const setup=!SRV.conf;if(setup&&pw.length<8){$('lgE').textContent='პაროლი მინიმუმ 8 სიმბოლო უნდა იყოს';return}
  if(setup&&pw!==$('lgP2').value){$('lgE').textContent='პაროლები ერთმანეთს არ ემთხვევა';return}
  btn.disabled=true;$('lgE').textContent='';try{await srv('login.php',{password:pw,setup,code:setup?$('lgC').value.trim():''});SRV.auth=true;SRV.conf=true;$('lgC').value='';done()}catch(x){$('lgE').textContent=x.message;if(x.status===409){await srvCheck(true);loginUI()}else $('lgP').select()}finally{btn.disabled=false}return}
 const lk=lkGet();
 if(lk.u>Date.now()){$('lgE').textContent=lkMsg(lk.u);return}
 if(!window.crypto||!crypto.subtle){$('lgE').textContent='შესვლა შესაძლებელია მხოლოდ დაცული (https://) კავშირით';return}
 btn.disabled=true;$('lgE').textContent='';let ok=false;try{ok=await pwCheck(pw)}catch(x){}btn.disabled=false;
 if(ok){try{localStorage.removeItem('al_lk')}catch(x){}done();return}
 lk.n++;if(lk.n>=LK_MAX)lk.u=Date.now()+Math.min(30*60e3,60e3*2**(lk.n-LK_MAX));try{localStorage.setItem('al_lk',JSON.stringify(lk))}catch(x){}
 $('lgE').textContent=lk.n>=LK_MAX?lkMsg(lk.u):'პაროლი არასწორია — დარჩა '+(LK_MAX-lk.n)+' ცდა';$('lgP').select()};
let AT='e',ATr='',AQ='',AE=null,ACAT='';
const AI={e:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>',
 pub:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 18a5 5 0 0 1-.6-9.96A6 6 0 0 1 18 8a4.5 4.5 0 0 1 .5 9"/><path d="M12 12v9M8.5 15.5 12 12l3.5 3.5"/></svg>',
 p:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8M12 13v8"/></svg>',
 k:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M4 12h16M4 18h10"/></svg>',
 b:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="10" r="1.5"/><path d="M21 15l-5-5L5 19"/></svg>',
 t:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 6V4h14v2M12 4v16M9 20h6"/></svg>',
 f:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 0 0 0 18c1 0 1.5-.7 1.5-1.5 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.8.7-1.5 1.5-1.5H16a5 5 0 0 0 5-5c0-4.4-4-7.8-9-7.8z"/><circle cx="7.5" cy="11.5" r="1"/><circle cx="10.5" cy="7.5" r="1"/><circle cx="15.5" cy="8" r="1"/></svg>',
 c:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
 d:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></svg>',
 back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7M5 10v10h5v-6h4v6h5V10"/></svg>',
 out:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 17l-5-5 5-5M5 12h11"/></svg>',
 q:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
 ed:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>'};
function openAdm(){$('adm').hidden=false;document.documentElement.classList.add('adm-on');lyOwnCss();lockPage();renderAdm();vvFix()}
function closeAdm(){$('adm').hidden=true;document.documentElement.classList.remove('adm-on');lyOwnCss();unlockPage();AE=null}
/* if a part of the panel fails on some phone, say so instead of leaving an empty screen */
function renderAdm(){try{renderAdm0()}catch(e){const m=String(e&&e.message||e).slice(0,300);if($('adm').querySelector('.ad-main')){toast('ადმინში შეცდომა: '+m);return}
 $('adm').innerHTML=`<div class="ad-err" role="alert"><h1>ადმინ პანელი ვერ გაიხსნა</h1><p>${esc(m)}</p><button type="button" class="pri" data-ax="close">საიტზე დაბრუნება</button></div>`}}
function renderAdm0(){const tabs=[['e','რედაქტორი','რედაქტორი'],['p','პროდუქტები','პროდუქტი'],['k','კატეგორიები','კატეგორია'],['f','ფერები','ფერები'],['c','კონტაქტი','კონტაქტი'],['d','მონაცემები','მონაცემი']];const sc=$('adm').querySelector('.ad-main');const st=sc&&ATr===AT?sc.scrollTop:0;ATr=AT;
 $('adm').innerHTML=`<div class="adx"><aside class="ad-side"><div class="ad-brand"><span class="logo" aria-hidden="true"><i class="lg lg-a"></i><i class="lg lg-b"></i></span><small>ადმინ პანელი</small></div>
 <nav class="ad-tabs" aria-label="ადმინის განყოფილებები">${tabs.map(([k,l,sl])=>`<button class="${AT===k?'on':''}" data-at="${k}" ${AT===k?'aria-current="page"':''}>${AI[k]}<span class="tl">${l}</span><span class="ts">${sl}</span></button>`).join('')}</nav><span class="sp"></span>
 <div class="ad-foot"><button data-ax="pub" class="ad-pub" aria-label="გამოქვეყნება">${AI.pub}<span>გამოქვეყნება</span><i class="pub-dot"${DIRTY?'':' hidden'}></i></button><button data-ax="close" aria-label="საიტზე დაბრუნება">${AI.back}<span>საიტზე დაბრუნება</span></button><button data-ax="out" aria-label="გასვლა">${AI.out}<span>გასვლა</span></button></div></aside>
 <section class="ad-main"><div class="ad-in">${!SRV.on&&pwDefault()&&AT!=='d'?'<div class="ad-warn-b" role="note">⚠ ადმინის პაროლი ჯერ ისევ საწყისია (0000) — ნებისმიერს შეუძლია გამოიცნოს.<button type="button" data-at="d">შეცვლა</button></div>':''}${AT==='e'?admE():AT==='p'?admP():AT==='k'?admK():AT==='f'?admF():AT==='c'?admC():admD()}</div></section></div>`;
 if(st)$('adm').querySelector('.ad-main').scrollTop=st;if(AT==='c')initAdMap();if(AT==='d'&&SRV.on&&SRV.auth)hisLoad()}
function admP(){const q=AQ.trim().toLowerCase().replace(/^#/,'');const L=P.filter(p=>(!q||p.name.toLowerCase().includes(q)||String(p.code||'').toLowerCase().includes(q))&&(!ACAT||inCat(p,ACAT)));
 const st=[[P.length,'სულ პროდუქტი'],[P.filter(p=>p.old>p.price).length,'ფასდაკლებით'],[P.filter(p=>p.pop).length,'სიახლეებში'],[CATS.length,'კატეგორია']];
 return `<header class="ad-top"><div><h1>პროდუქტები</h1><p>დააჭირე პროდუქტს რედაქტირებისთვის</p></div><span class="sp" style="flex:1"></span><button class="pri" data-ax="new">+ ახალი პროდუქტი</button></header>
 <div class="ad-stats">${st.map(([v,l])=>`<div><b>${v}</b><span>${l}</span></div>`).join('')}</div>
 <div class="ad-bar"><label class="ad-search">${AI.q}<span class="sr">ძებნა</span><input id="aq" placeholder="ძებნა სახელით ან კოდით…" value="${esc(AQ)}" autocomplete="off"></label>
 <label class="sr" for="acat">კატეგორია</label><select class="ad-sel" id="acat"><option value="">ყველა კატეგორია</option>${catTree().map(c=>`<option value="${c.id}" ${ACAT===c.id?'selected':''}>${c.par?'— ':''}${esc(c.name)}</option>`).join('')}</select></div>
 <div class="ad-table"><div class="ad-tr ad-th"><span>პროდუქტი</span><span>კატეგორია</span><span>ასაკი</span><span>ფასი</span><span>სტატუსი</span><span></span></div>
 ${L.slice(0,200).map(p=>`<div class="ad-tr" data-ae="${p.id}" tabindex="0" role="button" aria-label="${esc(p.name)} — რედაქტირება"><span class="ad-p"><span class="im"><img src="${esc(pim(p))}" alt="" loading="lazy"></span><span class="nm">${esc(p.name)}<small><span class="ad-code">${esc(p.code||'')}</span>${esc(p.brand||'')}<span class="mob">${p.brand?' · ':''}${esc(catName(p.cat))}</span></small></span></span><span class="ad-c">${esc(catName(p.cat))}</span><span class="ad-c">${esc(p.age||'—')}</span><span class="ad-pr"><b>${fmt(p.price)}</b>${p.old>p.price?`<s>${fmt(p.old)}</s>`:''}</span><span>${p.pop?'<i class="bdg n">სიახლე</i>':''}${p.old>p.price?`<i class="bdg s">-${disc(p)}%</i>`:''}</span><span class="ad-ed">${AI.ed}</span></div>`).join('')||'<p class="hint" style="padding:24px 16px;margin:0">ვერაფერი მოიძებნა</p>'}
 ${L.length>200?`<div class="ad-more">ნაჩვენებია 200 / ${L.length} — დააზუსტე ძებნა ან აირჩიე კატეგორია</div>`:`<div class="ad-more">${L.length} პროდუქტი</div>`}</div>`}
function edForm(p){return `<div class="amo" id="amo"><form class="amb" id="aeF" aria-labelledby="aeT"><div class="amb-h"><h3 id="aeT">${p.id?'რედაქტირება':'ახალი პროდუქტი'}${p.code?`<span class="ad-code lg">კოდი ${esc(p.code)}</span>`:''}</h3><button type="button" class="amb-x" data-ax="cancel" aria-label="დახურვა">${I.x}</button></div>
 <div class="amb-g"><div class="amb-img"><img id="aeI" src="${esc(p.img||'')}" alt=""><label class="up">სურათის არჩევა<input type="file" accept="image/*" id="aeFile" hidden></label></div><div>
 <div class="ae-code"><label for="aeC">კოდი <small>ლათინური ასოები, ციფრები, - _ . /</small></label><div class="ae-cr"><input id="aeC" name="code" required maxlength="24" autocomplete="off" autocapitalize="characters" spellcheck="false" value="${esc(p.code||'')}" placeholder="მაგ. 10234 ან LEGO-60123" aria-describedby="aeCm"><button type="button" class="ae-auto" data-ax="acode">ავტომატური</button></div><p class="ae-cm" id="aeCm" aria-live="polite"></p></div>
 <label>სახელი<input name="name" required value="${esc(p.name||'')}"></label>
 <div class="g2"><label>ფასი (₾)<input name="price" type="number" step="0.01" min="0" required value="${p.price??''}"></label><label>ძველი ფასი (ფასდაკლებისთვის)<input name="old" type="number" step="0.01" min="0" value="${p.old||''}"></label></div>
 <div class="g2"><label>კატეგორია<select name="cat">${catSelOpts(p.cat)}</select></label><label>ასაკი<select name="age">${['','2-4','5-7','8+'].map(a=>`<option ${p.age===a?'selected':''}>${a}</option>`).join('')}</select></label></div>
 <label>ბრენდი<input name="brand" value="${esc(p.brand||'')}"></label>
 <label>აღწერა<textarea name="desc" rows="4">${esc(p.desc||'')}</textarea></label>
 <label class="ck"><input type="checkbox" name="pop" ${p.pop?'checked':''}> „სიახლეებში" ჩვენება</label>
 </div></div>
 <div class="amb-a"><button class="pri">შენახვა</button><button type="button" data-ax="cancel">გაუქმება</button>${p.id?`<span class="sp"></span><button type="button" class="dg" data-ax="del">წაშლა</button>`:''}</div></form></div>`}
/* shrink a picture in the browser (max side mx px); webp where the browser can write it, else jpeg on white */
function compress(file,mx=600,q=.82){return new Promise((res,rej)=>{const u=URL.createObjectURL(file),im=new Image();
 im.onload=()=>{URL.revokeObjectURL(u);const s=Math.min(1,mx/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.width*s));c.height=Math.max(1,Math.round(im.height*s));c.getContext('2d').drawImage(im,0,0,c.width,c.height);
  let d=c.toDataURL('image/webp',q);if(!d.startsWith('data:image/webp')){const c2=document.createElement('canvas');c2.width=c.width;c2.height=c.height;const x=c2.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c2.width,c2.height);x.drawImage(c,0,0);d=c2.toDataURL('image/jpeg',q)}res(d)};
 im.onerror=()=>{URL.revokeObjectURL(u);rej(new Error('ფაილი ვერ წაიკითხა — სცადე სხვა სურათი (JPG ან PNG)'))};im.src=u})}
/* categories tab: main categories with their subcategories under them, order, picture, emoji, colours */
const KPAL=[['#ffe3ec','#c2185b'],['#e3f1ff','#1a5fc0'],['#fff1c9','#8a5800'],['#e4f8ee','#17724a'],['#efe8ff','#5b3fd6'],['#ffe8d9','#a94a0a'],['#dff6f8','#00727f'],['#fbe6ff','#9c1fb0'],['#eef6d6','#4f6b00'],['#ececf4','#2a2650'],['#1c1557','#ffc94d'],['#ffc94d','#1c1557']];
const KEMO=['🧸','🚗','🧩','🎲','🚂','🤖','🪀','⭐','🌙','🎨','✏️','🛴','🛼','🎁','👶','🪁','⚽','🏰','🦄','🚁'];
const AKU='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>';
let KE=null;
const catSelOpts=v=>catTop().map(c=>{const k=catKids(c.id),o=(x,l)=>`<option value="${x.id}"${v===x.id?' selected':''}>${esc(l||x.name)}</option>`;return k.length?`<optgroup label="${esc(c.name)}">${o(c,c.name+' — ზოგადი')}${k.map(x=>o(x)).join('')}</optgroup>`:o(c)}).join('');
function akRow(c,sub,i,n){const [b,f]=cpal(c),cnt=cCount(c.id),kids=catKids(c.id),busy=cnt||kids.length;
 return `<div class="ak-r${sub?' ak-sub':''}" data-cid="${c.id}"><span class="ak-n" style="--cb:${b};--cf:${f}" aria-hidden="true">${c.img?`<img src="${esc(c.img)}" alt="">`:c.ic?esc(c.ic):sub?'•':String(i+1).padStart(2,'0')}</span><input class="ak-in" data-cid="${c.id}" value="${esc(c.name)}" maxlength="40" aria-label="კატეგორიის სახელი — ჩაასწორე და დააჭირე Enter"><span class="ak-c">${cnt} სათამაშო${kids.length?' · '+kids.length+' ქვეკატ.':''}</span>
 <span class="ak-bs"><button type="button" class="ak-i" data-ax="kup" data-cid="${c.id}"${i?'':' disabled'} aria-label="ზემოთ">${AKU}</button><button type="button" class="ak-i ak-dn" data-ax="kdn" data-cid="${c.id}"${i<n-1?'':' disabled'} aria-label="ქვემოთ">${AKU}</button><button type="button" class="ak-b" data-ax="kedit" data-cid="${c.id}">რედაქტირება</button><button type="button" class="ak-b ak-v" data-ax="kview" data-cid="${c.id}">ნახვა</button><button type="button" class="ak-b ak-d dg" data-ax="kdel" data-cid="${c.id}"${busy?` aria-disabled="true" title="${kids.length?'ჯერ წაშალე ან გადაიტანე ქვეკატეგორიები':'ჯერ გადაიტანე სათამაშოები სხვა კატეგორიაში'}"`:''}>წაშლა</button></span></div>`}
function admK(){const T=catTop();
 return `<header class="ad-top"><div><h1>კატეგორიები</h1><p>ქვეკატეგორიები, რიგი, სურათი, ხატულა და ფერი. ახალი კატეგორია მაშინვე ჩანს საიტზე და პროდუქტის ფორმაში</p></div></header>
 <form class="acard" id="akF"><h4>ახალი კატეგორია</h4><div class="arw ak-add" style="margin:0"><label class="sr" for="akN">კატეგორიის სახელი</label><input id="akN" name="name" maxlength="40" placeholder="მაგ. ზაფხულის სათამაშოები" autocomplete="off" required><label class="sr" for="akP">სად დაემატოს</label><select class="ad-sel" id="akP" name="par"><option value="">მთავარი კატეგორია</option>${T.map(c=>`<option value="${c.id}">ქვეკატეგორია: ${esc(c.name)}</option>`).join('')}</select><button class="pri">+ დამატება</button></div></form>
 <div class="ad-table ak-t">${T.map((c,i)=>{const K=catKids(c.id);return akRow(c,0,i,T.length)+K.map((x,j)=>akRow(x,1,j,K.length)).join('')}).join('')}
 <div class="ad-more">${T.length} მთავარი კატეგორია${CATS.length>T.length?' · '+(CATS.length-T.length)+' ქვეკატეგორია':''} · სახელის შესაცვლელად ჩაასწორე ველში და დააჭირე Enter · წაიშლება მხოლოდ ცარიელი კატეგორია</div></div>`}
/* one category: name, where it sits, picture, emoji, colour */
function catForm(c){const kids=catKids(c.id),tops=catTop().filter(x=>x.id!==c.id),[b,f]=cpal(c);
 return `<div class="amo" id="amo"><form class="amb akm" id="kcF" aria-labelledby="kcT"><div class="amb-h"><h3 id="kcT">კატეგორია</h3><button type="button" class="amb-x" data-ax="cancel" aria-label="დახურვა">${I.x}</button></div>
 <div class="amb-g"><div class="akm-l"><div class="akm-pv" id="kcPv" aria-hidden="true"></div><label class="up">სურათის არჩევა<input type="file" accept="image/*" id="kcFile" hidden></label><button type="button" class="akm-x" data-ax="kimgx"${c.img?'':' hidden'}>სურათის წაშლა</button><p class="akm-n">სურათის გარეშე ჩანს ამ კატეგორიის პოპულარული სათამაშოს სურათი.</p></div><div>
 <label>სახელი<input name="name" required maxlength="40" value="${esc(c.name)}"></label>
 <label>სად არის<select name="par"${kids.length?' disabled':''}><option value="">მთავარი კატეგორია</option>${tops.map(t=>`<option value="${t.id}"${c.par===t.id?' selected':''}>ქვეკატეგორია: ${esc(t.name)}</option>`).join('')}</select></label>${kids.length?`<p class="akm-n akm-n2">ამ კატეგორიას ${kids.length} ქვეკატეგორია აქვს, ამიტომ მთავარი რჩება.</p>`:''}
 <div class="akm-f"><span class="akm-t">ხატულა (ემოჯი)</span><div class="akm-ic"><input name="ic" id="kcIc" maxlength="12" value="${esc(c.ic||'')}" placeholder="—" aria-label="ხატულა" autocomplete="off"><div class="akm-em">${KEMO.map(e=>`<button type="button" data-ax="kic" data-v="${e}" aria-label="ხატულა ${e}">${e}</button>`).join('')}<button type="button" class="akm-e0" data-ax="kic" data-v="">არცერთი</button></div></div></div>
 <div class="akm-f"><span class="akm-t">ფერი</span><div class="akm-sw"><button type="button" class="akm-s akm-a${c.bg?'':' on'}" data-ax="kcol" data-i="-1">ავტომატური</button>${KPAL.map(([x,y],i)=>`<button type="button" class="akm-s${c.bg===x&&c.fg===y?' on':''}" data-ax="kcol" data-i="${i}" style="--cb:${x};--cf:${y}" aria-label="ფერი ${i+1}">Aa</button>`).join('')}</div>
 <div class="akm-cc"><label><input type="color" id="kcBg" value="${c.bg||b}"> ფონი</label><label><input type="color" id="kcFg" value="${c.fg||f}"> ტექსტი</label></div></div>
 </div></div><div class="amb-a"><button class="pri">შენახვა</button><button type="button" data-ax="cancel">გაუქმება</button></div></form></div>`}
function kcPrev(){const pv=$('kcPv');if(!pv||!KE)return;const [b,f]=KE.bg?[KE.bg,KE.fg||'#1c1557']:cpal(KE.par?catOf(KE.par):catOf(KE.id));
 pv.innerHTML=czHtml([KE],{p:1,bg:b,fg:f}).replace(/ ani\b/g,'');$('kcF').querySelectorAll('.akm-s').forEach(s=>{const i=+s.dataset.i;s.classList.toggle('on',i<0?!KE.bg:!!KE.bg&&KPAL[i][0]===KE.bg&&KPAL[i][1]===KE.fg)});
 $('kcBg').value=b;$('kcFg').value=f;$('kcF').querySelector('[data-ax=kimgx]').hidden=!KE.img}
function renameCat(inp){const c=CATS.find(x=>x.id===inp.dataset.cid);if(!c)return;const v=inp.value.trim().replace(/\s+/g,' ');
 if(!v){inp.value=c.name;toast('სახელი ცარიელი ვერ იქნება');return}
 if(v===c.name){inp.value=v;return}
 if(CATS.some(x=>x!==c&&(x.par||'')===(c.par||'')&&x.name.toLowerCase()===v.toLowerCase())){inp.value=c.name;toast('ასეთი კატეგორია უკვე არსებობს');return}
 const old=c.name;c.name=v;inp.value=v;if(saveData()){refreshAll();toast('სახელი შეიცვალა ✓')}else{c.name=old;inp.value=old}}
/* ---------- banners on the home page + the pictures at the top of pages (edited in admin → რედაქტორი) ---------- */
const goHash=h=>{if(location.hash!==h)location.hash=h;else route()};
function bnHref(l){if(!l)return '';let m=/^#cat\/(.+)$/.exec(l);if(m&&!CATS.some(c=>c.id===m[1]))return '#cats';m=/^#p\/(.+)$/.exec(l);if(m&&!P.some(p=>p.id===m[1]))return '';return l}
function renderBans(){const s=$('bans'),g=$('bansG');if(!s||!g)return;const L=BAN.filter(b=>(b.on||EDM)&&(b.img||b.cv));s.hidden=!L.length&&!EDM;
 g.innerHTML=L.map((b,i)=>{const h=bnHref(b.link),ext=/^https:/.test(h);
  if(b.cv){const tg=h?'a':'div';return '<'+tg+' class="bn bn-cv ani'+(b.on?'':' bn-off')+'" data-bn="'+b.id+'"'+(h?' href="'+esc(h)+'"'+(ext?' target="_blank" rel="noopener noreferrer"':''):'')+'>'+lyCvHtml(b.cv,!!h)+(ext?'<span class="sr"> (იხსნება ახალ ფანჯარაში)</span>':'')+'</'+tg+'>'}
  const
  cap=b.title||b.btn?`<span class="bcap${b.btn?'':' nb'}${b.title?'':' nt'}">${b.title?`<b>${esc(b.title)}</b>`:''}${b.btn?`<i>${esc(b.btn)}</i>`:''}</span>`:'',
  im=`<img src="${esc(b.img)}" alt="${b.title?'':'შეთავაზება'}"${i>3?' loading="lazy"':''} decoding="async">`;
  return h?`<a class="bn ani${b.on?'':' bn-off'}" data-bn="${b.id}" href="${esc(h)}"${ext?' target="_blank" rel="noopener noreferrer"':''}>${im}${cap}${ext?'<span class="sr"> (იხსნება ახალ ფანჯარაში)</span>':''}</a>`:`<div class="bn ani${b.on?'':' bn-off'}" data-bn="${b.id}">${im}${cap}</div>`}).join('');
 anim(g)}
/* product blocks added in the editor */
function lyProd(){document.querySelectorAll('.ue-prod').forEach(g=>{const by=g.dataset.by,n=+g.dataset.n||8;let L=P.slice();
 if(by==='sale')L=L.filter(p=>p.old>p.price).sort((a,b)=>disc(b)-disc(a));else if(by==='cat')L=L.filter(p=>inCat(p,g.dataset.cat));else if(by==='pop')L=sortL(L,'pop');else L=L.filter(p=>p.pop);
 g.innerHTML=L.slice(0,n).map(p=>card(p)).join('')||'<p class="empty">ამ ბლოკში ჯერ სათამაშო არ არის</p>'});if(typeof vtRender==='function')vtRender();if(typeof ktRender==='function')ktRender();if(typeof sqRender==='function')sqRender();if(typeof glRender==='function')glRender()}
function navOn(){const v=lastView==='cat'?'cats':lastView;document.querySelectorAll('.nav a,.mnav a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+v))}
/* every product list again (after the card design changed) */
function cardsAll(){renderNew();renderGrid();if(!$('pgCats').hidden)renderCatsPage();if(!$('pgSale').hidden)renderSale();if(!$('pgNew').hidden)renderNewPage();if(!$('pgCat').hidden&&curCat)renderCatPage(curCat);if($('hq').value.trim())hsRun()}
function lyApply(){lyRender();lyStyle();cardsAll();lyProd();navOn();anim()}
function pgImg(k){const p=$(PGD[k][0]);return p?p.querySelector('.phi img'):null}
function pgDef(k){const im=pgImg(k);return im?im.dataset.src0||im.getAttribute('src'):''}
function applyPgb(){Object.keys(PGD).forEach(k=>{const im=pgImg(k);if(!im)return;if(!im.dataset.src0){im.dataset.src0=im.getAttribute('src');im.dataset.alt0=im.alt}
 const v=PGB[k]||im.dataset.src0;if(im.getAttribute('src')!==v)im.src=v;im.alt=PGB[k]?'':im.dataset.alt0;im.style.objectPosition=PGB[k]?'50% 50%':''})}
/* ---------- admin: რედაქტორი (visual editor) + publishing ---------- */
function admE(){const L=[['#top','მთავარი გვერდი','სექციები, ტექსტები, ღილაკები, სურათები, ბანერები, მენიუ'],['#sale','აქციები','სათაური, ტექსტი, ზედა სურათი'],['#new','სიახლეები','სათაური, ტექსტი, ზედა სურათი'],['#cats','კატეგორიები','სათაური და ტექსტი'],['#contact','კონტაქტი','სათაურები, ტექსტი, ზედა სურათი']];
 return `<header class="ad-top"><div><h1>რედაქტორი</h1><p>საიტის შეცვლა პირდაპირ გვერდზე: დააჭირე, ჩაწერე, გადაიტანე</p></div></header>
 <div class="acard ed-hero"><div><h4>ვიზუალური რედაქტორი</h4><p class="hint">დააჭირე ტექსტს და ჩაწერე ახალი · ჩაავლე და გადაიტანე სექციები და ელემენტები · შეცვალე ფერი, ზომა და ფონი · დაამატე ღილაკი, სურათი, ბანერი · ნახე, როგორ ჩანს კომპიუტერზე, პლანშეტზე და ტელეფონზე.</p></div><button class="pri" data-ax="edopen" data-pg="#top">რედაქტორის გახსნა</button></div>
 <div class="acard"><h4>გვერდები</h4><div class="ed-pl">${L.map(([h,n,d])=>`<button type="button" class="ed-pg" data-ax="edopen" data-pg="${h}"><b>${n}</b><small>${d}</small></button>`).join('')}</div></div>
 ${pubCard()}`}
function pubCard(){return SRV.on?`<div class="acard"><h4>გამოქვეყნება</h4><p class="hint">${DIRTY?'<b class="pub-st">● გაქვს გამოუქვეყნებელი ცვლილებები</b> — ჯერ მხოლოდ შენ ხედავ. „გამოქვეყნებაზე“ დაჭერის შემდეგ მათ ყველა დაინახავს.':'✓ ყველაფერი გამოქვეყნებულია — საიტი ყველასთვის ასე ჩანს.'} თითოეული გამოქვეყნება ინახება „მონაცემების“ ჩანართში, საიდანაც ძველ ვერსიას აღადგენ.</p><div class="arw"><button class="pri" data-ax="pub">გამოქვეყნება</button></div></div>`
 :`<div class="acard"><h4>როგორ გამოჩნდება ცვლილებები ყველასთვის?</h4><p class="hint">საიტი ახლა GitHub-ზეა, სადაც სერვერი არ არის. ამიტომ ცვლილებები ინახება მხოლოდ ამ ბრაუზერში. ყველასთვის რომ გამოჩნდეს, „მონაცემების“ ჩანართიდან ჩამოტვირთე ფაილი და გაუგზავნე დეველოპერს. ჰოსტინგსა და დომენზე გადასვლის შემდეგ „გამოქვეყნება“ ერთი ღილაკით იმუშავებს.</p></div>`}
let EDp=null;
function openEditor(pg){if(!EDp)EDp=new Promise((res,rej)=>{const l=document.createElement('link');l.rel='stylesheet';l.href='css/editor.css?v='+VER;document.head.appendChild(l);
  const s=document.createElement('script');s.src='js/editor.js?v='+VER;s.onload=res;s.onerror=()=>{EDp=null;l.remove();s.remove();rej()};document.head.appendChild(s)});
 return EDp.then(()=>EDR.open(pg)).catch(()=>toast('რედაქტორი ვერ ჩაიტვირთა — შეამოწმე ინტერნეტი და სცადე თავიდან'))}
/* server (hosting with PHP): login, „გამოქვეყნება“, picture files, versions. On GitHub Pages there is none: SRV.on stays false. */
const SRV={on:false,known:false,conf:true,auth:false,csrf:''};
async function srvCheck(force){if(SRV.known&&!force)return SRV.on;SRV.known=true;
 /* GitHub Pages and a file opened from disk have no server */
 if(/\.github\.io$/i.test(location.hostname)||location.protocol==='file:')return false;
 try{const c=new AbortController(),tm=setTimeout(()=>c.abort(),5000);const r=await fetch('api/status.php',{cache:'no-store',credentials:'same-origin',signal:c.signal,headers:{Accept:'application/json'}});clearTimeout(tm);
  const j=r.ok&&/json/.test(r.headers.get('content-type')||'')?await r.json():null;
  if(j&&j.ok===true&&j.app==='aladdin'){SRV.on=true;SRV.conf=!!j.configured;SRV.auth=!!j.auth;if(typeof j.csrf==='string')SRV.csrf=j.csrf}}catch(e){}
 return SRV.on}
async function srv(path,body,form){const h={Accept:'application/json','X-CSRF':SRV.csrf||''};if(!form)h['Content-Type']='application/json';
 const r=await fetch('api/'+path,{method:'POST',credentials:'same-origin',cache:'no-store',headers:h,body:form?body:JSON.stringify(body||{})});
 let j=null;try{j=await r.json()}catch(e){}
 if(r.status===401){SRV.auth=false;try{sessionStorage.removeItem('al_adm')}catch(e){}}
 if(!r.ok||!j||j.ok!==true){const e=new Error(j&&typeof j.error==='string'?j.error:'სერვერთან კავშირი ვერ მოხერხდა ('+r.status+')');e.status=r.status;throw e}
 if(typeof j.csrf==='string')SRV.csrf=j.csrf;return j}
function pubMark(){document.querySelectorAll('.pub-dot').forEach(d=>{d.hidden=!DIRTY})}
async function pubAll(btn){if(!SRV.on){AT='d';renderAdm();toast('სერვერი ჯერ არ არის — ჩამოტვირთე ფაილი და გაუგზავნე დეველოპერს');return false}
 if(btn)btn.disabled=true;
 try{const j=await srv('save.php',{site:siteObj()});REV=typeof j.rev==='string'?j.rev:REV;DIRTY=false;saveData(true);pubMark();if(!$('adm').hidden&&(AT==='e'||AT==='d'))renderAdm();toast('გამოქვეყნდა ✓ — ცვლილებებს ყველა ხედავს');return true}
 catch(e){toast(e.status===401?'სესია ამოიწურა — შედი ადმინში თავიდან':'ვერ გამოქვეყნდა: '+e.message);if(e.status===401){if(window.EDR)EDR.close(true);closeAdm()}return false}
 finally{if(btn)btn.disabled=false}}
async function hisLoad(){const el=$('hisL');if(!el)return;try{const j=await srv('history.php',{action:'list'});const L=Array.isArray(j.items)?j.items:[];
 el.innerHTML=L.length?L.map((v,i)=>`<div class="his-r"><span>${esc(fmtT(v.time*1000))}${i?'':' <small>(ახლანდელი)</small>'}</span><small>${Math.max(1,Math.round(v.size/1024))} KB</small>${i?`<button type="button" class="ak-b" data-ax="hrest" data-id="${esc(v.id)}">აღდგენა</button>`:''}</div>`).join(''):'<p class="hint">ჯერ არცერთი ძველი ვერსია არ არის.</p>'}
 catch(e){el.innerHTML='<p class="hint">'+esc(e.message)+'</p>'}}
function fmtT(t){const d=new Date(t),z=n=>String(n).padStart(2,'0');return z(d.getDate())+'.'+z(d.getMonth()+1)+'.'+d.getFullYear()+', '+z(d.getHours())+':'+z(d.getMinutes())}
/* pictures: on the server they become files (uploads/…); without a server they stay inside the data as a small copy */
function b64Blob(d){const i=d.indexOf(','),bin=atob(d.slice(i+1)),u=new Uint8Array(bin.length);for(let k=0;k<bin.length;k++)u[k]=bin.charCodeAt(k);return new Blob([u],{type:d.slice(5,d.indexOf(';'))})}
async function imgUp(file,mx){const d=await compress(file,mx,.85);if(!(SRV.on&&SRV.auth))return d;
 const fd=new FormData();fd.append('file',b64Blob(d),'img.'+(d.startsWith('data:image/webp')?'webp':'jpg'));return (await srv('upload.php',fd,true)).url}
/* ---------- admin: colours ---------- */
const THN={page:['საიტის ფონი','მთელი საიტის ფონი. გამჭვირვალობის მომატებით ფონზე ჯადოსნური ღამის სურათი გამოჩნდება.'],
 hdr:['ზედა ზოლი (მენიუ)','ლოგო, მენიუ და ძებნა. გამჭვირვალე ზოლის ქვეშ გვერდი ბუნდოვნად ჩანს.'],
 card:['სათამაშოების ბარათები','სათამაშოს ბარათის ფონი ყველა გვერდზე.'],
 trust:['უპირატესობების ზოლი','მთავარ გვერდზე: მიწოდება, უსაფრთხოება, შეფუთვა, მხარდაჭერა.'],
 box:['კონტაქტის გვერდის ბლოკები','ტელეფონი, სამუშაო საათები, მიწოდება და გადახდა.'],
 sheet:['ფანჯრები','კალათა, ძებნა, მობილური მენიუ და სათამაშოს ფანჯარა.'],
 ft:['ქვედა ზოლი','საიტის ბოლო ნაწილი. გამჭვირვალობის მომატებით ჯადოსნური სურათი უფრო მკაფიოდ გამოჩნდება.'],
 btn:['ღილაკები და აქცენტები','ყვითელი ღილაკები, „კალათაში“ ღილაკი და მონიშნული მენიუ. ტექსტის ფერი თავისით შეირჩევა, რომ კარგად იკითხებოდეს.']};
const THP={l:['#ffffff','#fffdf8','#faf8ff','#fff1f6','#effaf5','#eef5ff','#fff8e1','#f4efe6'],d:['#140f45','#1c1557','#2a1f86','#3b2a7a','#0f2a4a','#3d1440','#1f2937','#0b0b14'],a:['#ffc94d','#ff9f43','#ff6f91','#e53950','#6b4ee6','#3fa9f5','#2fb380','#1c1557']};
const thA=k=>THA.find(x=>x[0]===k),thCh=(k,m)=>{const x=thA(k),v=m[k];return v.c!==x[1]||v.t!==x[2]};
function thWarn(k,m){if(k==='btn')return '';const bl=(v,u)=>thMix(u,v.c,(100-v.t)/100),IM='#241c5e',pg=bl(m.page,IM),
 bg=k==='page'?pg:k==='ft'?bl(m.ft,IM):bl(m[k],pg),dark=k!=='ft';
 return thCR(bg,dark?'#1c1557':'#cfcaf0')<4.5?'⚠ ამ ფონზე ტექსტი ცუდად წაიკითხება — აირჩიე '+(dark?'უფრო ღია':'უფრო მუქი')+' ფერი'+(m[k].t?' ან შეამცირე გამჭვირვალობა':''):''}
function thRow(k){const m=thEff(),v=m[k],x=thA(k),[nm,hint]=THN[k],ch=thCh(k,m),pal=k==='ft'?THP.d:k==='btn'?THP.a:THP.l;
 return `<div class="th-r" data-k="${k}"><span class="th-sw${k==='page'||k==='ft'?' im':''}" style="--c:${thCol(v)}" aria-hidden="true"></span>
 <div class="th-m"><div class="th-n"><b>${nm}</b>${ch?'<i>შეცვლილი</i>':''}</div><small>${hint}</small>
 <div class="th-cs"><label class="th-c" title="ნებისმიერი ფერის არჩევა"><span class="sr">${nm} — ფერი</span><input type="color" class="th-ci" data-k="${k}" value="${v.c}"></label>${pal.map(c=>`<button type="button" class="th-p${c===v.c?' on':''}" data-ax="thp" data-k="${k}" data-c="${c}" style="--c:${c}" title="${c}" aria-label="ფერი ${c}"></button>`).join('')}</div>
 ${x[3]?`<label class="th-t"><span>გამჭვირვალობა</span><input type="range" class="th-ti" data-k="${k}" min="0" max="100" step="5" value="${v.t}"><output>${v.t}%</output></label>`:''}
 <p class="th-w">${thWarn(k,m)}</p></div>
 <div class="th-a"><button type="button" class="tx-b" data-ax="thview" data-k="${k}">ნახვა</button><button type="button" class="tx-b tx-x" data-ax="threset" data-k="${k}" title="საწყისზე დაბრუნება" aria-label="${nm} — საწყისზე დაბრუნება"${ch?'':' disabled'}>↺</button></div></div>`}
function admF(){const m=thEff(),n=THA.filter(([k])=>thCh(k,m)).length;
 return `<header class="ad-top"><div><h1>ფერები</h1><p>საიტის ფონების ფერი და გამჭვირვალობა — ცვლილება მაშინვე ჩანს საიტზე</p></div><span class="sp" style="flex:1"></span><button class="dg" data-ax="thall"${n?'':' disabled'}>ყველა ფერის საწყისზე დაბრუნება</button></header>
 <div class="tx-top"><p class="hint th-h">გამჭვირვალობა 0% — მკვრივი ფერი; რაც მეტია, მით მეტად ჩანს მის ქვეშ არსებული. ↺ აბრუნებს საწყის ფერს.</p><span class="tx-st" id="thSt" aria-live="polite">${n?n+' ფერი შეცვლილია':''}</span></div>
 <div class="ad-table th-l">${THA.map(([k])=>thRow(k)).join('')}</div>`}
let thT=0;
function thSave(){clearTimeout(thT);thT=setTimeout(()=>{if(saveData()){const s=$('thSt');if(s)s.textContent='✓ შენახულია'}},400)}
function thUpd(){const m=thEff();$('adm').querySelectorAll('.th-r').forEach(r=>{const k=r.dataset.k,v=m[k],ch=thCh(k,m),n=r.querySelector('.th-n'),i=n.querySelector('i');
 r.querySelector('.th-sw').style.setProperty('--c',thCol(v));r.querySelector('.th-w').textContent=thWarn(k,m);
 if(ch&&!i)n.insertAdjacentHTML('beforeend','<i>შეცვლილი</i>');if(!ch&&i)i.remove();r.querySelector('[data-ax=threset]').disabled=!ch;
 r.querySelectorAll('.th-p').forEach(p=>p.classList.toggle('on',p.dataset.c===v.c))});
 const all=$('adm').querySelector('[data-ax=thall]');if(all){const n=THA.filter(([k])=>thCh(k,m)).length;all.disabled=!n;if(!n&&all.dataset.sure){delete all.dataset.sure;all.textContent='ყველა ფერის საწყისზე დაბრუნება'}}}
function thSet(k,f,v){const o={...thEff()[k]};o[f]=v;THL[k]=o;thApply();thUpd();thSave()}
function thReset(k){const x=thA(k);if(TH0[k])THL[k]={c:x[1],t:x[2]};else delete THL[k]}
function thView(k){closeAdm();if(k==='box')goHash('#contact');else if(['card','btn','trust'].includes(k))goHash('#top');
 setTimeout(()=>{if(k==='sheet'){$('cartB').click();return}if(k==='page'){scrollTo({top:0,behavior:'smooth'});return}
  const el=k==='hdr'?document.querySelector('.hdr'):k==='ft'?document.querySelector('.ft'):k==='trust'?document.querySelector('.trust'):k==='box'?document.querySelector('#pgContact .box'):document.querySelector('#grid .pc');
  if(!el)return;if(k!=='hdr')el.scrollIntoView({block:'center',behavior:'smooth'});el.classList.remove('tx-flash');void el.offsetWidth;el.classList.add('tx-flash');setTimeout(()=>el.classList.remove('tx-flash'),2600)},450)}
function admC(){const c=CONTACT;const f=(k,l,v,ta)=>`<label>${l}${ta?`<textarea name="${k}" rows="4">${esc(v)}</textarea>`:`<input name="${k}" value="${esc(v)}">`}</label>`;
 return `<header class="ad-top"><div><h1>კონტაქტი</h1><p>ეს ინფორმაცია ჩანს კონტაქტის გვერდზე და საიტის ქვედა ნაწილში</p></div></header><form class="acard" id="acF"><h4>საკონტაქტო ინფორმაცია</h4><div class="g2">${f('phone','ტელეფონი',c.phone)}${f('email','ელფოსტა',c.email)}${f('address','მისამართი (ტექსტი)',c.address)}${f('map','მისამართი რუკისთვის (თუ პინი არ არის დასმული)',c.map)}</div>
 <h4>შეკვეთები</h4><p class="hint" style="margin:-6px 0 12px">კალათიდან გაფორმებული შეკვეთა ამ ნომერზე მოვა WhatsApp-ით, Viber-ით ან SMS-ით — სათამაშოს სახელით, კოდით, ფასით და ბმულით.</p><div class="g2">${f('orders','შეკვეთების მიმღები ნომერი',c.orders||c.phone)}</div>
 <h4>მაღაზიის ლოკაცია რუკაზე</h4><p class="hint" style="margin:-6px 0 12px">დააჭირე რუკაზე მაღაზიის ზუსტ ადგილს ან გადაათრიე პინი. შეგიძლია ჩასვა კოორდინატები ან Google Maps-ის ბმულიც (Google Maps-ში ადგილზე მარჯვენა ღილაკით დაჭერისას პირველივე ხაზი კოორდინატებია).</p>
 <div class="ad-map" id="adMap"><span>რუკა იტვირთება…</span></div>
 <div class="pin-row"><label>კოორდინატები ან Google Maps ბმული<input name="pin" id="pinIn" value="${esc(c.pin||'')}" placeholder="მაგ. 41.715100, 44.827100" autocomplete="off"></label><button type="button" data-ax="geo">ჩემი მდებარეობა</button></div>
 <h4>საათები, მიწოდება, გადახდა</h4><div class="g2">${f('hours','სამუშაო საათები (თითო ხაზზე: დღე | საათი)',c.hours.map(h=>h.join(' | ')).join('\n'),1)}${f('pay','გადახდის მეთოდები (თითო ხაზზე ერთი)',c.pay.join('\n'),1)}</div>${f('delivery','მიწოდების წესები (თითო ხაზზე ერთი)',c.delivery.join('\n'),1)}${f('payNote','შენიშვნა გადახდაზე',c.payNote)}
 <div class="arw"><button class="pri">შენახვა</button></div></form>`}
function admD(){return `<header class="ad-top"><div><h1>მონაცემები</h1><p>ცვლილებების შენახვა, გადატანა და აღდგენა</p></div></header>${SRV.on?pubCard()+'<div class="acard"><h4>გამოქვეყნებული ვერსიები</h4><p class="hint">ბოლო 30 გამოქვეყნება. „აღდგენა“ საიტს ყველასთვის ძველ ვერსიაზე დააბრუნებს.</p><div id="hisL" class="his-l"><p class="hint">იტვირთება…</p></div></div>':''}<div class="acard"><h4>${SRV.on?'სარეზერვო ასლი ფაილად':'სად ინახება ცვლილებები?'}</h4><p class="hint">${SRV.on?'ჩამოტვირთე საიტის ყველა მონაცემი ერთ ფაილად შესანახად, ან ატვირთე ადრე შენახული ფაილი. ატვირთული ფაილი ჯერ მხოლოდ შენთან ჩანს — ყველასთვის „გამოქვეყნების“ შემდეგ გამოჩნდება.':'ცვლილებები ინახება <b>მხოლოდ ამ ბრაუზერში</b>. სხვა მომხმარებლები მათ ვერ ნახავენ, სანამ საიტი არ განახლდება. ცვლილებების ყველასთვის გამოსაქვეყნებლად ჩამოტვირთე ფაილი და გაუგზავნე დეველოპერს.'}</p>
 <div class="arw"><button class="pri" data-ax="exp">ფაილის ჩამოტვირთვა (JSON)</button><label class="up">ფაილის ატვირთვა<input type="file" accept="application/json" id="impF" hidden></label><button class="dg" data-ax="reset">საწყისზე დაბრუნება</button></div></div>${pwCard()}`}
function pwCard(){return `<form class="acard" id="pwF"><h4>ადმინის პაროლი</h4>
 ${pwDefault()?'<p class="pw-st bad">⚠ ჯერ ისევ საწყისი პაროლია (0000). შეცვალე ახლავე — მინიმუმ 8 სიმბოლო, სასურველია ასოები და ციფრები ერთად.</p>':'<p class="pw-st ok">✓ პაროლი შეცვლილია. კოდში ინახება მხოლოდ მისი დაშიფრული ანაბეჭდი და არა თავად პაროლი.</p>'}
 <label>ახლანდელი პაროლი<input type="password" name="cur" autocomplete="current-password" required maxlength="128"></label>
 <div class="g2"><label>ახალი პაროლი<input type="password" name="n1" autocomplete="new-password" required minlength="8" maxlength="128"></label><label>გაიმეორე ახალი პაროლი<input type="password" name="n2" autocomplete="new-password" required minlength="8" maxlength="128"></label></div>
 <div class="arw"><button class="pri">პაროლის შეცვლა</button></div>
 <p class="hint">ახალი პაროლი ამ ბრაუზერში მაშინვე იმოქმედებს. ყველა მოწყობილობაზე რომ იმოქმედოს, შეცვლის შემდეგ ჩამოტვირთე ფაილი (JSON) და გაუგზავნე დეველოპერს.</p></form>`}
$('adm').addEventListener('click',async e=>{const b=e.target.closest('[data-at],[data-ax],[data-ae]');if(!b)return;
 if(b.dataset.at){AT=b.dataset.at;renderAdm();return}
 if(b.dataset.ae){AE={...P.find(p=>p.id===b.dataset.ae)};$('adm').insertAdjacentHTML('beforeend',edForm(AE));return}
 const a=b.dataset.ax;
 if(a==='close')closeAdm();
 if(a==='edopen'){openEditor(b.dataset.pg||'#top');return}
 if(a==='pub'){pubAll(b);return}
 if(a==='hrest'){if(!b.dataset.sure){b.dataset.sure=1;b.textContent='დარწმუნებული ხარ?';return}b.disabled=true;
  try{await srv('history.php',{action:'restore',id:b.dataset.id});try{localStorage.removeItem('al_data')}catch(x){}toast('ვერსია აღდგა — საიტი ახლა ასე ჩანს ყველასთვის');setTimeout(()=>location.reload(),900)}catch(x){b.disabled=false;toast(x.message)}return}
 if(a==='geo'){if(!navigator.geolocation){toast('მდებარეობა მიუწვდომელია');return}b.disabled=true;navigator.geolocation.getCurrentPosition(pos=>{b.disabled=false;setPin(pos.coords.latitude,pos.coords.longitude,true);toast('პინი დაისვა შენს მდებარეობაზე — შეამოწმე და შეინახე')},()=>{b.disabled=false;toast('მდებარეობა ვერ განისაზღვრა')},{enableHighAccuracy:true,timeout:10000})}
 if(a==='out'){sessionStorage.removeItem('al_adm');if(SRV.on){srv('logout.php').catch(()=>{});SRV.auth=false}closeAdm();toast('გამოხვედი ადმინიდან')}
 if(a==='new'){AE={id:'',name:'',price:'',old:0,cat:CATS[0].id,age:'',brand:'',desc:'',pop:true,img:''};$('adm').insertAdjacentHTML('beforeend',edForm(AE));if(matchMedia('(hover:hover)').matches)$('aeC').focus()}
 if(a==='acode'){$('aeC').value=freeCode(new Set(P.filter(p=>p.id!==AE.id).map(p=>codeKey(p.code))));codeChk();return}
 if(a==='aego'){const p=P.find(x=>x.id===b.dataset.id);if(!p)return;$('amo').remove();AE={...p};$('adm').insertAdjacentHTML('beforeend',edForm(AE));return}
 if(a==='thp'){const r=b.closest('.th-r');r.querySelector('.th-ci').value=b.dataset.c;thSet(b.dataset.k,'c',b.dataset.c);return}
 if(a==='threset'){const k=b.dataset.k;thReset(k);thApply();b.closest('.th-r').outerHTML=thRow(k);thUpd();thSave();const n=$('adm').querySelector('.th-r[data-k="'+k+'"] .th-ci');if(n)n.focus();return}
 if(a==='thall'){if(b.dataset.sure){THA.forEach(([k])=>thReset(k));thApply();saveData();renderAdm();toast('ყველა ფერი საწყისზე დაბრუნდა')}else{b.dataset.sure=1;b.textContent='დარწმუნებული ხარ? დააჭირე კიდევ ერთხელ'}return}
 if(a==='thview'){thView(b.dataset.k);return}
 if(a==='kview'){closeAdm();location.hash='#cat/'+b.dataset.cid}
 if(a==='kdel'){const id=b.dataset.cid,n=cCount(id);if(catKids(id).length){toast('ჯერ წაშალე ან გადაიტანე ქვეკატეგორიები');return}if(n){toast(`ჯერ ${n} სათამაშო გადაიტანე სხვა კატეგორიაში`);return}if(CATS.length<2)return;
  if(b.dataset.sure){const i=CATS.findIndex(x=>x.id===id);if(i<0)return;const [rm]=CATS.splice(i,1);if(!saveData()){CATS.splice(i,0,rm);return}if(ACAT===id)ACAT='';renderAdm();refreshAll();if(curCat===id&&!$('pgCat').hidden)location.hash='#cats';toast('კატეგორია წაიშალა')}else{b.dataset.sure=1;b.textContent='დარწმუნებული?'}}
 if(a==='kup'||a==='kdn'){const c=catOf(b.dataset.cid);if(!c)return;const sib=CATS.filter(x=>(x.par||'')===(c.par||'')),o=sib[sib.indexOf(c)+(a==='kup'?-1:1)];if(!o)return;
  const ia=CATS.indexOf(c),ib=CATS.indexOf(o);CATS[ia]=o;CATS[ib]=c;if(!saveData()){CATS[ia]=c;CATS[ib]=o;return}renderAdm();refreshAll();
  const n=$('adm').querySelector(`.ak-r[data-cid="${c.id}"] [data-ax="${a}"]`);if(n)(n.disabled?$('adm').querySelector(`.ak-r[data-cid="${c.id}"] .ak-in`):n).focus();return}
 if(a==='kedit'){const c=catOf(b.dataset.cid);if(!c)return;KE={...c};$('adm').insertAdjacentHTML('beforeend',catForm(c));kcPrev();return}
 if(a==='kic'&&KE){$('kcIc').value=b.dataset.v;KE.ic=b.dataset.v;kcPrev();return}
 if(a==='kcol'&&KE){const i=+b.dataset.i;if(i<0){delete KE.bg;delete KE.fg}else[KE.bg,KE.fg]=KPAL[i];kcPrev();return}
 if(a==='kimgx'&&KE){delete KE.img;kcPrev();return}
 if(a==='cancel')$('amo').remove();
 if(a==='del'){if(b.dataset.sure){P=P.filter(p=>p.id!==AE.id);saveData();$('amo').remove();renderAdm();refreshAll();toast('წაიშალა')}else{b.dataset.sure=1;b.textContent='დარწმუნებული ხარ?'}}
 if(a==='exp'){const blob=new Blob([JSON.stringify({...siteObj(),pw:PW||undefined})],{type:'application/json'});const l=document.createElement('a');l.href=URL.createObjectURL(blob);l.download='aladdin-data.json';l.click()}
 if(a==='reset'){if(b.dataset.sure){localStorage.removeItem('al_data');localStorage.removeItem('al_thm');location.reload()}else{b.dataset.sure=1;b.textContent='დარწმუნებული ხარ? ყველა ცვლილება წაიშლება'}}
});
$('adm').addEventListener('input',e=>{if(e.target.id==='aeC')codeChk()});
$('adm').addEventListener('input',e=>{const t=e.target;if(!KE||!$('kcF'))return;if(t.id==='kcBg'||t.id==='kcFg'){KE.bg=$('kcBg').value;KE.fg=$('kcFg').value;kcPrev()}else if(t.id==='kcIc'){KE.ic=t.value;kcPrev()}});
$('adm').addEventListener('input',e=>{if(e.target.id==='aq'){AQ=e.target.value;const pos=e.target.selectionStart;renderAdm();const n=$('aq');n.focus();n.setSelectionRange(pos,pos)}});
$('adm').addEventListener('input',e=>{const t=e.target,k=t.dataset.k;if(!k)return;if(t.classList.contains('th-ci'))thSet(k,'c',t.value.toLowerCase());else if(t.classList.contains('th-ti')){t.nextElementSibling.textContent=t.value+'%';thSet(k,'t',+t.value)}});
$('adm').addEventListener('input',e=>{if(e.target.id!=='pinIn'||!adMk)return;const q=parsePin(e.target.value);if(q){adMk.setLatLng(q).setOpacity(1);adMap.setView(q,17)}});
$('adm').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('[data-ae]'))e.target.click();
 if(e.target.classList.contains('ak-in')){if(e.key==='Enter'){e.preventDefault();renameCat(e.target);e.target.blur()}if(e.key==='Escape'){const c=CATS.find(x=>x.id===e.target.dataset.cid);if(c)e.target.value=c.name;e.target.blur()}}});
$('adm').addEventListener('change',async e=>{if(e.target.id==='acat'){ACAT=e.target.value;renderAdm();return}
 if(e.target.classList.contains('ak-in')){renameCat(e.target);return}
 if(e.target.id==='kcFile'&&e.target.files[0]&&KE){try{KE.img=await imgUp(e.target.files[0],600);kcPrev()}catch(x){toast('სურათი ვერ წაიკითხა')}e.target.value='';return}
 if(e.target.id==='aeFile'&&e.target.files[0]){try{AE.img=await imgUp(e.target.files[0],600);delete AE.k;$('aeI').src=AE.img}catch(x){toast('სურათი ვერ წაიკითხა')}}
 if(e.target.id==='impF'&&e.target.files[0]){const fl=e.target.files[0];e.target.value='';try{if(fl.size>40e6)throw 0;const d=cleanData(JSON.parse(await fl.text()));if(!d||!d.products)throw 0;const seen=new Set();let dn=0;d.products.forEach(p=>{if(!p.code)return;const k=codeKey(p.code);if(seen.has(k)){dn++;delete p.code}else seen.add(k)});
  localStorage.setItem('al_data',JSON.stringify(d));try{localStorage.setItem('al_thm',JSON.stringify(d.theme||{}))}catch(x){}
  if(dn){toast(dn+' პროდუქტს სხვისი კოდი ჰქონდა — მათ ახალი კოდი მიენიჭა');setTimeout(()=>location.reload(),2600)}else location.reload()}catch(x){toast('ფაილი არასწორია ან ძალიან დიდია')}}});
$('adm').addEventListener('submit',async e=>{if(e.target.id!=='pwF')return;const f=new FormData(e.target),btn=e.target.querySelector('.pri'),cur=f.get('cur'),n1=f.get('n1'),n2=f.get('n2');
 if(SRV.on){if(n1.length<8){toast('ახალი პაროლი მინიმუმ 8 სიმბოლო უნდა იყოს');return}if(n1!==n2){toast('ახალი პაროლები ერთმანეთს არ ემთხვევა');return}
  btn.disabled=true;try{await srv('password.php',{cur,next:n1});e.target.reset();toast('პაროლი შეიცვალა ✓')}catch(x){toast(x.message)}btn.disabled=false;return}
 if(!window.crypto||!crypto.subtle){toast('პაროლის შეცვლა შესაძლებელია მხოლოდ დაცული (https://) კავშირით');return}
 if(n1.length<8){toast('ახალი პაროლი მინიმუმ 8 სიმბოლო უნდა იყოს');return}
 if(n1!==n2){toast('ახალი პაროლები ერთმანეთს არ ემთხვევა');return}
 btn.disabled=true;try{if(!await pwCheck(cur)){toast('ახლანდელი პაროლი არასწორია');btn.disabled=false;return}
  const s=hex(crypto.getRandomValues(new Uint8Array(16))),h=await pwHash(n1,s,PW0.i),old=PW;PW={s,h,i:PW0.i};
  if(!saveData()){PW=old;btn.disabled=false;return}renderAdm();toast('პაროლი შეიცვალა ✓')}catch(x){btn.disabled=false;toast('პაროლი ვერ შეიცვალა')}});
$('adm').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.target);
 if(e.target.id==='aeF'){if(!codeChk()||!$('aeC').value.trim()){toast($('aeC').validationMessage||'შეიყვანე პროდუქტის კოდი');$('aeC').focus();return}
  const o={...AE,code:$('aeC').value.trim(),name:f.get('name').trim(),price:+f.get('price'),old:+f.get('old')||0,cat:f.get('cat'),age:f.get('age'),brand:f.get('brand').trim(),desc:f.get('desc'),pop:!!f.get('pop')};
  if(!o.id){o.id='u'+Date.now();o.t=0;P.unshift(o)}else P=P.map(p=>p.id===o.id?o:p);ensureCodes();
  if(saveData()){$('amo').remove();renderAdm();refreshAll();toast('შენახულია ✓')}}
 if(e.target.id==='kcF'){const c=catOf(KE&&KE.id);if(!c)return;const v=(f.get('name')||'').trim().replace(/\s+/g,' ');if(!v)return;
  const ps=e.target.querySelector('[name=par]'),pc=ps.disabled?null:catOf(f.get('par')||''),par=ps.disabled?(c.par||''):pc&&!pc.par&&pc.id!==c.id?pc.id:'';
  if(CATS.some(x=>x!==c&&(x.par||'')===par&&x.name.toLowerCase()===v.toLowerCase())){toast('ასეთი სახელით კატეგორია იქ უკვე არის');return}
  const old={...c};c.name=v;if(par)c.par=par;else delete c.par;const ic=[...String(f.get('ic')||'')].slice(0,6).join('').trim();if(ic)c.ic=ic;else delete c.ic;
  if(KE.bg){c.bg=KE.bg;c.fg=KE.fg||'#1c1557'}else{delete c.bg;delete c.fg}if(KE.img)c.img=KE.img;else delete c.img;
  if(!saveData()){Object.keys(c).forEach(k=>delete c[k]);Object.assign(c,old);return}$('amo').remove();renderAdm();refreshAll();toast('კატეგორია შენახულია ✓');return}
 if(e.target.id==='akF'){const v=(f.get('name')||'').trim().replace(/\s+/g,' ');if(!v)return;const pc=catOf(f.get('par')||''),par=pc&&!pc.par?pc.id:'';
  if(CATS.some(x=>(x.par||'')===par&&x.name.toLowerCase()===v.toLowerCase())){toast('ასეთი კატეგორია უკვე არსებობს');$('akN').select();return}
  const nid='k'+Date.now().toString(36);CATS.push(par?{id:nid,name:v,par}:{id:nid,name:v});if(!saveData()){CATS.pop();return}
  renderAdm();refreshAll();const r=$('adm').querySelector('.ak-r[data-cid="'+nid+'"]');r.classList.add('ak-new');r.scrollIntoView({block:'nearest'});$('akN').focus({preventScroll:true});toast('კატეგორია დაემატა ✓ — ახლა პროდუქტს შეგიძლია მიანიჭო');return}
 if(e.target.id==='acF'){const pinRaw=(f.get('pin')||'').trim(),pinP=parsePin(pinRaw);if(pinRaw&&!pinP){toast('ლოკაცია ვერ ამოვიცანი — ჩასვი კოორდინატები, მაგ. 41.7151, 44.8271');return}const lines=k=>f.get(k).split('\n').map(s=>s.trim()).filter(Boolean);
  Object.assign(CONTACT,{orders:(f.get('orders')||'').trim()||f.get('phone').trim(),pin:pinP?pinP.join(', '):'',phone:f.get('phone').trim(),email:f.get('email').trim(),address:f.get('address').trim(),map:f.get('map').trim(),payNote:f.get('payNote').trim(),hours:lines('hours').map(l=>{const [d,...h]=l.split('|');return [d.trim(),h.join('|').trim()]}),delivery:lines('delivery'),pay:lines('pay')});
  $('cMap').removeAttribute('src');if(saveData()){refreshAll();toast('შენახულია ✓')}}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('adm').hidden&&!(window.EDR&&EDR.isOpen())){if($('amo'))$('amo').remove();else closeAdm()}});

document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&a.getAttribute('href')===location.hash&&!a.dataset.cat){e.preventDefault();route()}});
/* ================= editor frame: this page inside admin → რედაქტორი (index.html?edit=1) ================= */
if(EDM){document.querySelectorAll('.rv').forEach(e=>e.classList.add('in'));
 window.ED={txd:k=>TXD[k]??'',
  set(J,styleOnly){const D=JSON.parse(J);LAYOUT=lyClean(D.layout);const c=cleanData({bans:D.bans||[],texts:D.texts||{},pgb:D.pgb||{}})||{};BAN=c.bans||[];TXO=c.texts||{};PGB=c.pgb||{};
   if(styleOnly){lyStyle();return}lyRender();renderBans();txApply();applyPgb();lyStyle();cardsAll();lyProd();navOn();anim()},
  go(h){if(location.hash!==h)location.replace(location.pathname+location.search+h);else route()}}}
/* playful floating shapes */
(()=>{const S=['<svg width="22" height="22" viewBox="0 0 24 24"><path d="M12 2l2.6 6.6L21 11l-6.4 2.4L12 20l-2.6-6.6L3 11l6.4-2.4z" fill="#ffc83d"/></svg>','<svg width="18" height="18"><circle cx="9" cy="9" r="8" fill="#ff8fb1"/></svg>','<svg width="26" height="14" viewBox="0 0 26 14"><path d="M2 10c4-8 7 4 11-3s7 4 11-3" fill="none" stroke="#5ec9b6" stroke-width="3" stroke-linecap="round"/></svg>','<svg width="18" height="18"><rect x="2" y="2" width="14" height="14" rx="4" fill="#8f7bff"/></svg>','<svg width="20" height="20"><circle cx="10" cy="10" r="7" fill="none" stroke="#6cb8ff" stroke-width="3"/></svg>'];
 const r=n=>{const x=Math.sin(n*12.9898)*43758.5453;return x-Math.floor(x)};
 $('bgfx').innerHTML+=Array.from({length:22},(_,i)=>`<i style="left:${(r(i+1)*96).toFixed(1)}%;top:${(r(i+50)*96).toFixed(1)}%;animation-delay:${(r(i+9)*-14).toFixed(1)}s;animation-duration:${(10+r(i+3)*10).toFixed(1)}s">${S[i%S.length]}</i>`).join('')})();
/* night sky: twinkling stars and an occasional shooting star */
(()=>{const r=n=>{const x=Math.sin(n*78.233+1.7)*43758.5453;return x-Math.floor(x)};
 $('skyfx').innerHTML=Array.from({length:34},(_,i)=>`<i style="left:${(r(i)*100).toFixed(2)}%;top:${(r(i+40)*92).toFixed(2)}%;--s:${r(i+80)>.82?3:2}px;--tw:${(3.5+r(i+120)*4).toFixed(2)}s;--dl:${(-r(i+160)*7).toFixed(2)}s"></i>`).join('')+
 '<b style="left:82%;top:9%"></b><b style="left:52%;top:5%;animation-delay:-6.5s;animation-duration:17s"></b>'})();
