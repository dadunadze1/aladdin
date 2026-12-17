/* Aladdin Toy Shop — page builder data (admin → რედაქტორი): the home page sections, their elements,
   the free content of banners and the main menu. Loaded after js/data.js and before js/app.js.
   Safety: lyClean() validates everything; texts reach the page escaped, styles only through a fixed list of
   CSS properties with clamped numbers, #rrggbb colours and checked picture paths. No raw HTML or CSS from data. */

const LY_ID=/^[a-z][\w-]{0,23}$/i,LY_CAT=/^[\w-]{1,40}$/,LY_HEX=/^#[0-9a-f]{6}$/i,
 LY_IMG=/^(?:data:image\/(?:png|jpe?g|webp|gif|avif);base64,[A-Za-z0-9+/]+=*|(?:img|uploads)\/[\w/.-]{1,120}\.(?:svg|webp|jpe?g|png|gif|avif))$/,
 LY_LINK=/^(?:#(?:sale|new|cats|contact|top|cat\/[\w-]{1,40}|p\/[su]\d{1,15}|s\/[a-z][\w-]{0,23})|https:\/\/[^\s"'<>\\`]{3,500}|tel:\+?[\d ()-]{3,24}|mailto:[\w.+-]{1,64}@[\w.-]{1,190})$/i;
/* built-in sections of the home page (they keep their own logic: search, carousel, shop…) */
const LY_SYS={hSearch:'ძებნა',hNew:'სიახლეები',bans:'ბანერები',shop:'ყველა სათამაშო',trust:'უპირატესობები'};
const LY_K={h:'სათაური',p:'ტექსტი',btn:'ღილაკი',img:'სურათი',box:'ფიგურა',sp:'სივრცე',line:'ხაზი',prod:'პროდუქტები'};
const LY_FLOW=['h','p','btn','img','sp','line','prod'],LY_CVK=['h','p','btn','img','box'];
const LY_DEV=['d','t','m'];
const LY_AR=['8/3','3/1','21/9','16/9','2/1','3/2','4/3','1/1','3/4','9/16'];
/* style keys: [min,max] → number, 'c' → #rrggbb, 'i' → picture, 'b' → true/false, list of words → one of them */
const LY_SP={c:'c',c2:'c',bg:'c',bga:[0,100],fs:[8,200],fw:[300,900],ff:['d','s'],it:'b',ta:['l','c','r'],lh:[.8,3],ls:[-5,30],
 w:[5,100],h:[0,1600],px:[0,200],py:[0,200],mt:[-200,400],mb:[-200,400],r:[0,300],bw:[0,20],bc:'c',sh:[0,3],op:[0,100],al:['l','c','r'],
 fit:['cover','contain'],rot:[-180,180],pt:[0,400],pb:[0,400],gap:[0,120],jc:['l','c','r'],ai:['t','c','b'],full:'b',
 bgi:'i',bgs:['cover','contain'],ov:'c',ova:[0,100],ar:LY_AR,cols:[1,3],x:[-50,150],y:[-50,150],cw:[1,150],ch:[0,150],z:[0,50],hide:'b'};
let LAYOUT=null,LY_EDIT=false;

/* ---------- validation ---------- */
const lyTx=(v,n,ml)=>typeof v==='string'?(ml?v.replace(/\r\n?/g,'\n'):v.replace(/[\r\n]+/g,' ')).replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g,'').slice(0,n):'';
function lyStClean(s){const o={};if(!s||typeof s!=='object'||Array.isArray(s))return o;
 LY_DEV.forEach(d=>{const v=s[d];if(!v||typeof v!=='object'||Array.isArray(v))return;const r={};
  Object.keys(LY_SP).forEach(k=>{if(!Object.prototype.hasOwnProperty.call(v,k))return;const t=LY_SP[k],x=v[k];
   if(t==='c'){if(typeof x==='string'&&LY_HEX.test(x))r[k]=x.toLowerCase()}
   else if(t==='i'){if(typeof x==='string'&&LY_IMG.test(x))r[k]=x}
   else if(t==='b'){if(typeof x==='boolean')r[k]=x}
   else if(typeof t[0]==='string'){if(t.includes(x))r[k]=x}
   else if((typeof x==='number'||typeof x==='string')&&x!==''){const n=+x;if(Number.isFinite(n))r[k]=Math.round(Math.min(t[1],Math.max(t[0],n))*100)/100}});
  if(Object.keys(r).length)o[d]=r});return o}
const lyLnk=v=>typeof v==='string'&&LY_LINK.test(v)?v:'';
function lyElClean(e,cv){if(!e||typeof e!=='object'||typeof e.id!=='string'||!LY_ID.test(e.id))return null;const k=e.k;if(!(cv?LY_CVK:LY_FLOW).includes(k))return null;
 const o={id:e.id,k,st:lyStClean(e.st)};
 if(k==='h'){o.t=lyTx(e.t,300);o.t2=lyTx(e.t2,200);o.lvl=[1,2,3].includes(e.lvl)?e.lvl:2}
 if(k==='p'){o.t=lyTx(e.t,3000,1);o.v=['eyebrow','lead'].includes(e.v)?e.v:''}
 if(k==='btn'){o.t=lyTx(e.t,80);o.v=['gold','ghost','ink'].includes(e.v)?e.v:'gold'}
 if(k==='btn'||k==='img')o.link=lyLnk(e.link);
 if(k==='img'){o.src=typeof e.src==='string'&&LY_IMG.test(e.src)?e.src:'';o.alt=lyTx(e.alt,200)}
 if(k==='prod'){o.by=['new','sale','pop','cat'].includes(e.by)?e.by:'new';o.cat=typeof e.cat==='string'&&LY_CAT.test(e.cat)?e.cat:'';o.n=Math.min(24,Math.max(1,Math.round(+e.n)||8))}
 return o}
/* a free canvas (banner or canvas section): its own style + absolutely placed elements */
function lyCvClean(c){if(!c||typeof c!=='object')return null;const o={st:lyStClean(c.st),els:[]},seen=new Set();
 (Array.isArray(c.els)?c.els:[]).slice(0,30).forEach(e=>{const x=lyElClean(e,1);if(x&&!seen.has(x.id)){seen.add(x.id);o.els.push(x)}});return o}
function lyBlkClean(b){if(!b||typeof b!=='object'||typeof b.id!=='string'||!LY_ID.test(b.id))return null;
 if(b.k==='sys')return LY_SYS[b.id]?{id:b.id,k:'sys',st:lyStClean(b.st)}:null;
 if(b.k==='sec'){const els=[];(Array.isArray(b.els)?b.els:[]).slice(0,60).forEach(e=>{const x=lyElClean(e,0);if(x)els.push(x)});
  return {id:b.id,k:'sec',v:b.v==='hero'?'hero':'',st:lyStClean(b.st),els}}
 if(b.k==='cv'){const c=lyCvClean(b);return {id:b.id,k:'cv',st:c.st,els:c.els}}
 return null}
function lyClean(L){if(!L||typeof L!=='object'||!Array.isArray(L.home))return null;const ids=new Set(),eids=new Set(),home=[];
 L.home.slice(0,80).forEach(b=>{const x=lyBlkClean(b);if(!x||ids.has(x.id))return;ids.add(x.id);if(x.els)x.els=x.els.filter(e=>!eids.has(e.id)&&!!eids.add(e.id));home.push(x)});
 Object.keys(LY_SYS).forEach(k=>{if(!ids.has(k))home.push({id:k,k:'sys',st:{}})});
 const o={v:1,home};
 if(Array.isArray(L.nav)){o.nav=[];L.nav.slice(0,12).forEach(n=>{if(!n||typeof n.id!=='string'||!LY_ID.test(n.id)||o.nav.some(m=>m.id===n.id))return;const t=lyTx(n.t,40).trim();if(t)o.nav.push({id:n.id,t,link:lyLnk(n.link)||'#top'})})}
 return o}

/* ---------- styles → CSS ---------- */
const lyRgba=(c,t)=>{if(!t)return c;const n=parseInt(c.slice(1),16);return 'rgba('+(n>>16)+','+(n>>8&255)+','+(n&255)+','+Math.round(100-t)/100+')'};
const LY_SH=['none','0 6px 18px -8px rgba(28,21,87,.35)','0 14px 34px -12px rgba(28,21,87,.45)','0 26px 60px -18px rgba(28,21,87,.55)'];
const LY_FF={d:'var(--display)',s:'var(--sans)'},LY_TA={l:'left',c:'center',r:'right'},LY_JC={l:'flex-start',c:'center',r:'flex-end'},LY_AI={t:'flex-start',c:'center',b:'flex-end'};
const lyHas=(o,ks)=>ks.some(k=>Object.prototype.hasOwnProperty.call(o,k));
function lyBg(v){const col=v.bg?lyRgba(v.bg,v.bga||0):'',ov=v.ov&&v.ova?lyRgba(v.ov,100-v.ova):'';
 if(v.bgi)return 'background:'+(ov?'linear-gradient('+ov+','+ov+'),':'')+'url("'+v.bgi+'") center/'+(v.bgs||'cover')+' no-repeat'+(col?' '+col:'');
 if(col)return 'background:'+(ov?'linear-gradient('+ov+','+ov+'),':'')+col;
 return ''}
/* v = merged values for this screen size, own = keys set at this size, x = what is styled:
   'e' element in a section, 'c' element on a canvas, 'b' section (outer), 'i' section content, 'v' canvas, 's' built-in section */
function lyDecl(v,own,x,k){const D=[],has=ks=>lyHas(own,ks),n=v,BG=['bg','bga','bgi','bgs','ov','ova'];
 const font=()=>{if(has(['fs']))D.push(x==='c'?'font-size:'+Math.round(n.fs*.62)+'px;font-size:'+(n.fs/10)+'cqw':'font-size:'+n.fs+'px');
  if(has(['fw']))D.push('font-weight:'+n.fw);if(has(['ff']))D.push('font-family:'+LY_FF[n.ff]);if(has(['it']))D.push('font-style:'+(n.it?'italic':'normal'));
  if(has(['ta']))D.push('text-align:'+LY_TA[n.ta]);if(has(['lh']))D.push('line-height:'+n.lh);if(has(['ls']))D.push('letter-spacing:'+n.ls+'px')};
 const box=()=>{if(has(BG))D.push(lyBg(n)||'background:none');
  if(has(['r']))D.push('border-radius:'+n.r+'px');if(has(['bw','bc']))D.push(n.bw?'border:'+n.bw+'px solid '+(n.bc||'#2a2650'):'border:0');
  if(has(['sh']))D.push('box-shadow:'+LY_SH[n.sh|0]);if(has(['op']))D.push('opacity:'+Math.round(100-n.op)/100)};
 const pad=c=>{if(has(['px','py'])){const u=c?'cqw':'px',f=c?.1:1;if(n.py!=null)D.push('padding-top:'+n.py*f+u+';padding-bottom:'+n.py*f+u);if(n.px!=null)D.push('padding-left:'+n.px*f+u+';padding-right:'+n.px*f+u)}};
 if(x==='e'||x==='c'){
  if(k==='line'){if(has(['c']))D.push('border-top-color:'+n.c);if(has(['bw']))D.push('border-top-width:'+(n.bw||1)+'px');if(has(['op']))D.push('opacity:'+Math.round(100-n.op)/100)}
  else{if(has(['c']))D.push('color:'+n.c+';-webkit-text-fill-color:'+n.c);font();box();pad(x==='c')}
  if(x==='e'){if(has(['w']))D.push('width:calc('+n.w+'% - var(--g,16px) * '+Math.round(100-n.w)/100+');max-width:100%;flex:0 0 auto');
   if(has(['h']))D.push('height:'+n.h+'px');if(has(['mt']))D.push('margin-top:'+n.mt+'px');if(has(['mb']))D.push('margin-bottom:'+n.mb+'px');
   if(has(['al']))D.push(n.al==='c'?'margin-left:auto;margin-right:auto':n.al==='r'?'margin-left:auto;margin-right:0':'margin-left:0;margin-right:auto')}
  else{if(has(['x']))D.push('left:'+n.x+'%');if(has(['y']))D.push('top:'+n.y+'%');if(has(['cw']))D.push('width:'+n.cw+'%');
   if(has(['ch']))D.push(n.ch?'height:'+n.ch+'%':'height:auto');if(has(['z']))D.push('z-index:'+(n.z|0))}
  if(has(['rot']))D.push('transform:rotate('+n.rot+'deg)')}
 else if(x==='b'){if(n.full)box();else if(has(BG.concat(['full','r','bw','bc','sh'])))D.push('background:none;border-radius:0;border:0;box-shadow:none');if(has(['mt']))D.push('margin-top:'+n.mt+'px')}
 else if(x==='i'){if(!n.full)box();else if(has(BG.concat(['full','r','bw','bc','sh'])))D.push('background:none;border-radius:0;border:0;box-shadow:none');
  if(has(['pt']))D.push('padding-top:'+n.pt+'px');if(has(['pb']))D.push('padding-bottom:'+n.pb+'px');
  if(has(['gap']))D.push('--g:'+n.gap+'px');if(has(['jc']))D.push('text-align:'+LY_TA[n.jc]+';--jc:'+LY_JC[n.jc]);if(has(['ai']))D.push('--ai:'+LY_AI[n.ai]);
  if(has(['ta']))D.push('text-align:'+LY_TA[n.ta]);if(has(['c']))D.push('color:'+n.c);if(has(['h']))D.push('min-height:'+n.h+'px')}
 else if(x==='s'){box();if(has(['pt']))D.push('padding-top:'+n.pt+'px');if(has(['pb']))D.push('padding-bottom:'+n.pb+'px')}
 else if(x==='v'){if(has(['ar']))D.push('aspect-ratio:'+n.ar);box()}
 return D.join(';')}
/* compile one style set for the three screen sizes (each size inherits the bigger one) */
function lyComp(st,sel,x,k,out,hideSel){const d=st.d||{},t=st.t||{},m=st.m||{},mt={...d,...t},mm={...mt,...m},BG=['bg','bga','bgi','bgs','ov','ova','r','bw','bc','sh'];
 const add=(i,s,css)=>{if(css)out[i].push(s+'{'+css.split(';').filter(Boolean).map(z=>z+'!important').join(';')+'}')};
 const one=(i,v,own,auto)=>{let o={...own};if(auto&&!('fs' in own)){o.fs=1;v={...v,fs:auto}}
  if(x==='b'&&'full' in own)BG.forEach(z=>{o[z]=1});
  if(k==='img'&&lyHas(own,['fit','h','r'])){const z=[];if(lyHas(own,['fit']))z.push('object-fit:'+(v.fit||'cover'));if(x==='e'&&lyHas(own,['h']))z.push('height:100%');if(lyHas(own,['r']))z.push('border-radius:'+(v.r||0)+'px');add(i,sel+' img',z.join(';'))}
  if(k==='h'&&'c2' in own&&v.c2)add(i,sel+' em','background:none;color:'+v.c2+';-webkit-text-fill-color:'+v.c2);
  if(x==='b'){add(i,sel+'>.ub-in',lyDecl(v,o,'i',k));if('jc' in own)add(i,':where('+sel+'>.ub-in>*)',v.jc==='c'?'margin-left:auto;margin-right:auto':v.jc==='r'?'margin-left:auto;margin-right:0':'margin-left:0;margin-right:auto')}
  if(x==='s'){if('mt' in own)add(i,sel+'>*','margin-top:'+v.mt+'px');if('cols' in own)add(i,sel+' .bans-g','grid-template-columns:repeat('+((v.cols|0)||2)+',minmax(0,1fr))')}
  add(i,sel,lyDecl(v,o,x,k))};
 /* text gets smaller on tablets and phones by itself, unless a size was set there */
 const fl=x==='e'&&k!=='img',aT=fl&&d.fs>34&&!('fs' in t)?Math.round(d.fs*.86):0,aM=fl&&mt.fs>24&&!('fs' in m)?Math.max(20,Math.round(mt.fs*.74)):0;
 one(0,d,d,0);one(1,mt,t,aT);one(2,mm,m,aM);
 const h=[!!d.hide,'hide' in t?!!t.hide:!!d.hide];h.push('hide' in m?!!m.hide:h[1]);h.forEach((on,i)=>{if(on)out[3][i].push(hideSel||sel)})}
function lyCss(){const out=[[],[],[],[[],[],[]]];
 const E=els=>els.forEach(e=>lyComp(e.st||{},'[data-e="'+e.id+'"]','e',e.k,out)),C=els=>els.forEach(e=>lyComp(e.st||{},'[data-e="'+e.id+'"]','c',e.k,out));
 if(LAYOUT)LAYOUT.home.forEach(b=>{const s='.lyb[data-b="'+b.id+'"]';
  if(b.k==='sys')lyComp(b.st||{},s,'s','',out);
  else if(b.k==='sec'){lyComp(b.st||{},s,'b','',out);E(b.els)}
  else if(b.k==='cv'){lyComp(b.st||{},s+' .cvs','v','',out,s);C(b.els)}});
 (typeof BAN!=='undefined'?BAN:[]).forEach(b=>{if(b.cv){lyComp(b.cv.st||{},'[data-bn="'+b.id+'"] .cvs','v','',out,'[data-bn="'+b.id+'"]');C(b.cv.els)}});
 if(typeof TXO!=='undefined')Object.keys(TXO).forEach(k=>{const o=TXO[k];if(o&&o.s)lyComp(o.s,'[data-t="'+k+'"]','e','t',out)});
 const H=(LY_EDIT?'opacity:.32;outline:2px dashed #9b8cf0;outline-offset:-2px':'display:none').split(';').map(z=>z+'!important').join(';');
 const hq=['(min-width:901px)','(min-width:641px) and (max-width:900px)','(max-width:640px)'];
 return out[0].join('\n')+(out[1].length?'\n@media(max-width:900px){'+out[1].join('\n')+'}':'')+(out[2].length?'\n@media(max-width:640px){'+out[2].join('\n')+'}':'')
  +out[3].map((L,i)=>L.length?'\n@media'+hq[i]+'{'+L.join(',')+'{'+H+'}}':'').join('')}
function lyStyle(){const css=lyCss();let s=document.getElementById('lyc');
 if(!css){if(s)s.remove();return}
 if(!s){s=document.createElement('style');s.id='lyc';document.head.appendChild(s)}if(s.textContent!==css)s.textContent=css}

/* ---------- HTML ---------- */
const lyE=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function lyHrefAttr(l,noLink){if(!l||noLink)return '';const h=typeof bnHref==='function'?bnHref(l):l;if(!h)return '';const ext=/^https:/i.test(h);
 return ' href="'+lyE(h)+'"'+(ext?' target="_blank" rel="noopener noreferrer"':'')}
function lyElHtml(e,cv,noLink){const c=(cv?'ce ce-':'ue ue-')+e.k,d=' data-e="'+e.id+'"';
 if(e.k==='h'){const L=e.lvl||2;return '<h'+L+' class="'+c+'"'+d+'><span data-p="t">'+lyE(e.t)+'</span>'+(e.t2?' <em data-p="t2">'+lyE(e.t2)+'</em>':'')+'</h'+L+'>'}
 if(e.k==='p')return '<p class="'+c+(e.v==='eyebrow'?' eyebrow':e.v==='lead'?' lead':'')+'"'+d+'><span data-p="t">'+lyE(e.t).replace(/\n/g,'<br>')+'</span></p>';
 if(e.k==='btn'){const a=lyHrefAttr(e.link,noLink),tg=a?'a':'span';return '<'+tg+' class="'+c+' b b-'+(e.v||'gold')+'"'+d+a+'><span data-p="t">'+lyE(e.t)+'</span></'+tg+'>'}
 if(e.k==='img'){const a=lyHrefAttr(e.link,noLink),im=e.src?'<img src="'+lyE(e.src)+'" alt="'+lyE(e.alt)+'" loading="lazy" decoding="async" draggable="false">':'<span class="ue-ph" aria-hidden="true"></span>';
  return '<figure class="'+c+'"'+d+'>'+(a?'<a'+a+'>'+im+'</a>':im)+'</figure>'}
 if(e.k==='box'||e.k==='sp')return '<div class="'+c+'"'+d+' aria-hidden="true"></div>';
 if(e.k==='line')return '<hr class="'+c+'"'+d+'>';
 if(e.k==='prod')return '<div class="'+c+' grid"'+d+' data-by="'+e.by+'" data-cat="'+lyE(e.cat)+'" data-n="'+e.n+'"></div>';
 return ''}
function lyCvHtml(c,noLink){return '<div class="cvs">'+c.els.map(e=>lyElHtml(e,1,noLink)).join('')+'</div>'}
/* in a section, headings, texts, products… stack one under another; buttons, and pictures made narrower than the
   section (width < 100%), line up side by side in rows */
const lyInl=e=>e.k==='btn'||e.k==='img'&&LY_DEV.some(d=>e.st&&e.st[d]&&e.st[d].w!=null&&e.st[d].w<100);
function lyElsHtml(els){let h='',r='';const fl=()=>{if(r){h+='<div class="ub-row ctas">'+r+'</div>';r=''}};
 els.forEach(e=>{const x=lyElHtml(e,0);if(lyInl(e))r+=x;else{fl();h+=x}});fl();return h}
function lyBlockHtml(b){
 if(b.k==='sec'){const hero=b.v==='hero';return '<section class="lyb ub'+(hero?' ub-hero':' sec')+'" data-b="'+b.id+'"><div class="wrap ub-in'+(hero?' intro':'')+'" data-bx="'+b.id+'">'+lyElsHtml(b.els)+'</div></section>'}
 if(b.k==='cv')return '<section class="lyb ucv sec" data-b="'+b.id+'"><div class="wrap">'+lyCvHtml(b)+'</div></section>';
 return ''}

/* ---------- page ---------- */
const LYN={};
function lyInit(){if(LYN.ok)return;const home=document.getElementById('home');if(!home)return;LYN.ok=1;
 LYN.home=home;LYN.static=[...home.childNodes];LYN.sec={};LYN.par={};Object.keys(LY_SYS).forEach(k=>{const e=document.getElementById(k);LYN.sec[k]=e;LYN.par[k]=e&&e.parentNode});LYN.w={};
 const nv=document.querySelector('.hdr .nav'),mn=document.getElementById('mnav'),fn=document.querySelector('.ft-top>div:nth-child(2)');
 LYN.nav=[[nv,nv&&nv.innerHTML],[mn,mn&&mn.innerHTML],[fn,fn&&fn.innerHTML]]}
/* the starting layout = the page as written in index.html (used the first time the editor opens) */
function lyDefault(){lyInit();const tx=k=>{const el=document.querySelector('[data-t="'+k+'"]');return el?el.textContent.trim():''};
 const nav=[...document.querySelectorAll('.hdr .nav a')].map((a,i)=>({id:'n'+(i+1),t:a.textContent.trim(),link:a.getAttribute('href')}));
 return lyClean({v:1,nav,home:[
  {id:'hero',k:'sec',v:'hero',st:{},els:[{id:'hEy',k:'p',v:'eyebrow',t:tx('hero.eyebrow')},{id:'hH',k:'h',lvl:1,t:tx('hero.h1'),t2:tx('hero.h1em')},
   {id:'hB1',k:'btn',v:'gold',t:tx('hero.cta1'),link:'#cats'},{id:'hB2',k:'btn',v:'ghost',t:tx('hero.cta2'),link:'#sale'}]},
  {id:'hSearch',k:'sys'},{id:'hNew',k:'sys'},{id:'bans',k:'sys'},{id:'shop',k:'sys'},{id:'trust',k:'sys'}]})}
function lyRender(){lyInit();const home=LYN.home;if(!home)return;
 if(!LAYOUT){if(LYN.on){LYN.on=0;while(home.firstChild)home.removeChild(home.firstChild);LYN.static.forEach(n=>home.appendChild(n));
   Object.keys(LY_SYS).forEach(k=>{if(LYN.sec[k]&&LYN.par[k])LYN.par[k].appendChild(LYN.sec[k])});
   LYN.nav.forEach(([el,h])=>{if(el&&h!=null)el.innerHTML=h})}return}
 LYN.on=1;const f=document.createDocumentFragment();
 LAYOUT.home.forEach(b=>{if(b.k==='sys'){const s=LYN.sec[b.id];if(!s)return;let w=LYN.w[b.id];
   if(!w){w=document.createElement('div');w.className='lyb lys wrap';w.dataset.b=b.id;LYN.w[b.id]=w}if(s.parentNode!==w)w.appendChild(s);f.appendChild(w)}
  else{const t=document.createElement('template');t.innerHTML=lyBlockHtml(b);f.appendChild(t.content)}});
 while(home.firstChild)home.removeChild(home.firstChild);home.appendChild(f);lyNav()}
function lyNav(){const L=LAYOUT&&LAYOUT.nav;if(!L)return;const h=L.map(n=>'<a'+(lyHrefAttr(n.link)||' href="#top"')+' data-n="'+n.id+'">'+lyE(n.t)+'</a>').join('');
 const [hn,mn,fn]=LYN.nav.map(x=>x[0]);if(hn)hn.innerHTML=h;
 if(mn){[...mn.querySelectorAll('a')].forEach(a=>{if(!a.classList.contains('brand'))a.remove()});mn.insertAdjacentHTML('beforeend',h)}
 if(fn){[...fn.querySelectorAll('a')].forEach(a=>a.remove());fn.insertAdjacentHTML('beforeend',h)}}
