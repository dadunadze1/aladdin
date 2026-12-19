/* Aladdin Toy Shop — visual editor (admin → რედაქტორი). Loaded on demand by openEditor() in js/app.js.
   The page is shown in a frame (index.html?edit=1). This file draws the editing layer inside that frame (hover and
   selection boxes, resize handles, toolbar, drop marks) and the panels around it. Every change goes into a working
   copy (D): „შენახვა“ hands it to the site (saveData), „გამოქვეყნება“ also sends it to the server.
   All data still passes through lyClean / cleanData (js/blocks.js, js/app.js) before it reaches any page. */
(()=>{'use strict';
const $=id=>document.getElementById(id),H=lyE;
const DEV={d:[1280,'კომპიუტერი','desk'],t:[820,'პლანშეტი','tab'],m:[390,'ტელეფონი','phone']};
const PAGES=[['#top','მთავარი გვერდი'],['#sale','აქციები'],['#new','სიახლეები'],['#cats','კატეგორიები'],['#contact','კონტაქტი']];
const KN={...LY_K,sec:'სექცია',hero:'მთავარი სექცია',cv:'თავისუფალი სექცია',ban:'ბანერი',tx:'ტექსტი',nav:'მენიუ',pg:'გვერდის სურათი',rb:'ღილაკი',vt:'ვიტრინა',rc:'პროდუქტის ბარათები',ct:'კატეგორიები',rk:'კატეგორიების გვერდი',sq:'ძებნა',rs:'ძებნის სისტემა',gl:'გალერეა',rh:'სათაურები',rd:'ნიშნები',rm:'ზედა მენიუ',rf:'ქვედა ზოლი',dv:'გამყოფი'};
const IC={back:'M15 18l-6-6 6-6',x:'M6 6l12 12M18 6L6 18',plus:'M12 5v14M5 12h14',layers:'M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5',menu:'M4 6h16M4 12h16M4 18h16',
 sliders:'M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1M15 4v4M9 10v4M17 16v4',undo:'M9 14L4 9l5-5M4 9h11a5 5 0 0 1 0 10h-3',redo:'M15 14l5-5-5-5M20 9H9a5 5 0 0 0 0 10h3',
 eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',eyeoff:'M3 3l18 18M10.6 6.1A10 10 0 0 1 12 6c6 0 10 6 10 6a17 17 0 0 1-3.3 3.9M6.6 6.6C3.9 8.3 2 12 2 12s4 7 10 7a9.6 9.6 0 0 0 5.4-1.6',
 save:'M5 4h11l3 3v13H5zM8 4v5h7M8 20v-6h8v6',pub:'M7 18a5 5 0 0 1-.6-9.96A6 6 0 0 1 18 8a4.5 4.5 0 0 1 .5 9M12 12v9M8.5 15.5 12 12l3.5 3.5',
 desk:'M3 4h18v12H3zM8 20h8M12 16v4',tab:'M6 3h12v18H6zM11 18h2',phone:'M8 3h8v18H8zM11 18h2',
 mv:'M12 3v18M3 12h18M12 3l-3 3M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3',up:'M12 19V5M6 11l6-6 6 6',dn:'M12 5v14M6 13l6 6 6-6',
 lf:'M15 6l-6 6 6 6',rt:'M9 6l6 6-6 6',ed:'M4 20h4L19 9l-4-4L4 16v4zM14 6l4 4',img:'M4 5h16v14H4zM4 15l4-4 4 4 3-3 5 5M15 9.5h.01',dup:'M8 8h12v12H8zM4 16V4h12',
 del:'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3',par:'M9 14L4 9l5-5M4 9h10a6 6 0 0 1 6 6v5',fwd:'M5 12l7-7 7 7M5 19l7-7 7 7',bwd:'M5 5l7 7 7-7M5 12l7 7 7-7',
 reset:'M4 4v6h6M4.5 15a8 8 0 1 0 2-8.5L4 10',h:'M6 4v16M18 4v16M6 12h12',p:'M5 6h14M5 10h14M5 14h14M5 18h9',btn:'M6 8h12a4 4 0 0 1 0 8H6a4 4 0 0 1 0-8zM9 12h6',
 box:'M4 4h7v7H4zM15.5 13a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7zM17 4l4 7h-8z',sp:'M12 4v16M8 8l4-4 4 4M8 16l4 4 4-4',line:'M3 12h18',prod:'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
 sec:'M3 5h18v14H3z',hero:'M3 5h18v14H3zM7 10h10M9 14h6',cv:'M3 5h18v14H3zM7 9h5M7 12h8M14 15h3',ban:'M3 6h18v12H3zM7 14l3-3 3 3 2-2 3 3',sys:'M3 5h18v14H3zM3 10h18',ct:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM17 14a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',sq:'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM20 20l-4.8-4.8',gl:'M3 4h13v13H3zM7 21h14V8M3 13l3.5-3.5 4 4 2-2 3.5 3.5',dv:'M3 12h6M15 12h6M12 8.5l3.5 3.5-3.5 3.5L8.5 12z',
 on:'M5 12l5 5L20 7',pal:'M12 3a9 9 0 1 0 0 18c1 0 1.6-.7 1.6-1.5 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.8.7-1.5 1.5-1.5H16a5 5 0 0 0 5-5c0-4.4-4-7.8-9-7.8zM7.5 12.5h.01M9.5 8h.01M14.5 8h.01M17 11.5h.01',code:'M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16',star:LY_IC.star,vt:'M3 9l2-5h14l2 5M3 9h18M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0M5 12v8h14v-8M10 20v-5h4v5',link:'M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1'};
const ic=n=>'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="'+IC[n]+'"/></svg>';
const uid=p=>(p||'e')+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const clone=o=>JSON.parse(JSON.stringify(o));
const r1=v=>Math.round(v*10)/10;

let D=null,saved='',hist=[],hi=-1,dev='d',sel=null,hovS=null,pg='#top',prev=false,isOpen=false,F=null,FD=null,FW=null,O=null,
 ed=null,drag=null,tap=null,panel='',inspOpen=true,linkX=false,tbKey='',rq=0,draftT=0,liveT=0,tick=0,rbN=0;

/* ---------- data helpers ---------- */
const blk=id=>D.layout.home.find(b=>b.id===id);
const ban=id=>D.bans.find(b=>b.id===id);
function elOf(s){if(!s)return null;if(s.t==='el'){const b=blk(s.b);return b&&b.els?b.els.find(e=>e.id===s.e):null}
 if(s.t==='bel'){const b=ban(s.b);return b&&b.cv?b.cv.els.find(e=>e.id===s.e):null}return null}
function listOf(s){if(s.t==='el'){const b=blk(s.b);return b&&b.els}if(s.t==='bel'){const b=ban(s.b);return b&&b.cv&&b.cv.els}return null}
const onCv=s=>!!s&&(s.t==='bel'||s.t==='el'&&(blk(s.b)||{}).k==='cv');
const VTP={t:'ვიტრინის სათაური',s:'ვიტრინის ქვესათაური',al:'ვიტრინის ბმული',mt:'ვიტრინის ღილაკი',dl:'შეთავაზების წარწერა'};
const same=(a,b)=>!!a&&!!b&&a.t===b.t&&a.b===b.b&&a.e===b.e&&a.k===b.k&&a.r===b.r&&a.x===b.x;
function blkName(b){if(b.k==='sys')return LY_SYS[b.id]||b.id;if(b.k==='dv')return 'გამყოფი — '+DV_N[b.dz.p-1];if(b.k==='vt')return 'ვიტრინა'+(b.t?': '+b.t.slice(0,32):' — '+VT_LAY[b.lay-1]);if(b.k==='sq')return 'ძებნა'+(b.t?': '+b.t.slice(0,32):'');if(b.k==='gl')return 'გალერეა'+(b.t?': '+b.t.slice(0,32):' — '+GL_N[b.gz.p-1]);if(b.k==='ct')return 'კატეგორიები'+(b.t&&b.t!=='კატეგორიები'?': '+b.t.slice(0,32):' — '+CZ_N[b.cz.p-1]);if(b.k==='cv')return KN.cv;if(b.v==='hero')return KN.hero;
 const h=(b.els||[]).find(e=>e.k==='h'&&e.t);return h?h.t.slice(0,40):KN.sec}
const vis0=()=>D.layout.home.filter(b=>!(b.k==='sys'&&b.off));
/* move a section among the shown ones (removed built-in sections keep their place) */
function blkMove(id,d){const L=D.layout.home,V=vis0(),i=V.findIndex(b=>b.id===id),j=i+d;if(i<0||j<0||j>=V.length)return false;const a=L.indexOf(V[i]),c=L.indexOf(V[j]);[L[a],L[c]]=[L[c],L[a]];return true}
const vtOf=s=>{const b=s&&(s.t==='blk'||s.t==='vtt')?blk(s.b):null;return b&&b.k==='vt'?b:null};
function vtPut(b){const L=D.layout.home,i=L.findIndex(x=>x.id===b.id),c=lyBlkClean(b);if(i>=0&&c)L[i]=c;return c}
/* the old "სიახლეები" and "ყველა სათამაშო" sections become vitrines in the editor (same look, all the vitrine settings);
   the visitors' page changes only when this is saved */
function vtMig(L){const Hm=L.home,txt=k=>{const o=D.texts[k];return o&&typeof o.t==='string'?o.t:(typeof TXD==='object'&&TXD[k])||''};
 [['hNew','vnew'],['shop','vshop']].forEach(([sid,vid])=>{const i=Hm.findIndex(b=>b.id===sid&&b.k==='sys');if(i<0||Hm[i].off)return;const o=Hm[i];
  if(!Hm.some(b=>b.id===vid))Hm.splice(i,0,lyBlkClean(sid==='hNew'?{id:vid,k:'vt',lay:2,by:'new',sort:'my',n:12,t:txt('hnew.h')||'სიახლეები',s:txt('hnew.p'),al:txt('hnew.all')||'ყველა სიახლე',ah:'#new',st:clone(o.st||{})}
   :{id:vid,k:'vt',lay:1,by:'all',sort:'pop',n:12,t:txt('shop.h')||'ყველა სათამაშო',s:'',cnt:true,fc:true,fsl:true,fs:true,fa:true,more:'more',mt:txt('shop.more'),st:clone(o.st||{})}));
  o.off=true;o.st={}});
 {const i=Hm.findIndex(b=>b.id==='hSearch'&&b.k==='sys');if(i>=0&&!Hm[i].off&&!Hm.some(b=>b.id==='vsrch')){const o=Hm[i],em=txt('hs.h1em'),h1=[txt('hs.h1'),em].filter(Boolean).join(' ')+txt('hs.h1q');
  Hm.splice(i,0,lyBlkClean({id:'vsrch',k:'sq',sz:{p:1},t:h1||'რას ეძებ?',hl:!!em,s:txt('hs.p'),ph:'მაგ. თოჯინა',rot:true,bm:'txt',bt:txt('hs.btn')||'ძებნა',tg:true,tl:txt('hs.tags')||'ხშირად ეძებენ:',
   tags:[1,2,3,4,5,6,7,8,9,10,11,12].map(n=>txt('hs.tag'+n)).filter(Boolean),rw:'type',n:8,st:clone(o.st||{})}));o.off=true;o.st={}}}}
function label(s){if(s.t==='el'||s.t==='bel'){const e=elOf(s);return e?KN[e.k]:''}if(s.t==='vtt'){const bk=(blk(s.b)||{}).k;return bk==='ct'||bk==='sq'||bk==='gl'?({t:'სექციის სათაური',s:'სექციის ქვესათაური',al:'სექციის ბმული',bt:'ძებნის ღილაკი',tl:'„ხშირად ეძებენ“ წარწერა'}[s.k]||KN[bk]):VTP[s.k]||KN.vt}if(s.t==='blk'){const b=blk(s.b);return b?(b.k==='sys'?LY_SYS[b.id]:b.k==='vt'?KN.vt:b.k==='ct'?KN.ct:b.k==='sq'?KN.sq:b.k==='gl'?KN.gl:b.k==='dv'?KN.dv:b.k==='cv'?KN.cv:b.v==='hero'?KN.hero:KN.sec):''}return KN[s.t]||''}
/* the style object (per screen size) of what is selected */
function stH(s,make){if(!s)return null;
 if(s.t==='el'||s.t==='bel'){const e=elOf(s);if(!e)return null;if(!e.st&&make)e.st={};return e.st||{}}
 if(s.t==='blk'||s.t==='vtt'){const b=blk(s.b);if(!b)return null;if(!b.st&&make)b.st={};return b.st||{}}
 if(s.t==='ban'){const b=ban(s.b);if(!b||!b.cv)return null;if(!b.cv.st&&make)b.cv.st={};return b.cv.st||{}}
 if(s.t==='tx'){let o=D.texts[s.k];if(!o){if(!make)return {};o=D.texts[s.k]={}}if(!o.s&&make)o.s={};return o.s||{}}
 return null}
const chain=d=>d==='m'?['m','t','d']:d==='t'?['t','d']:['d'];
function mv(st,k,d){for(const x of chain(d||dev)){const v=st&&st[x];if(v&&Object.prototype.hasOwnProperty.call(v,k))return v[k]}}
const own=(st,k)=>!!(st&&st[dev]&&Object.prototype.hasOwnProperty.call(st[dev],k));
function setSt(k,v,s){s=s||sel;const st=stH(s,true);if(!st)return;
 if(s.t==='tx'){const o=D.texts[s.k];if(k==='c')delete o.c;if(k==='fs')delete o.k}
 const up=dev==='m'?'t':dev==='t'?'d':'';const inh=up?mv(st,k,up):undefined;
 if(v===undefined||v===null||v===''||Number.isNaN(v)||(up&&v===inh)||(!up&&v===false&&k==='hide')){if(st[dev]){delete st[dev][k];if(!Object.keys(st[dev]).length)delete st[dev]}}
 else{const sp=LY_SP[k];if(typeof v==='number'&&Array.isArray(sp)&&typeof sp[0]==='number')v=Math.min(sp[1],Math.max(sp[0],v));(st[dev]=st[dev]||{})[k]=v}}

/* ---------- history, frame sync ---------- */
function snap(){const j=JSON.stringify(D);if(hist[hi]===j)return;hist=hist.slice(0,hi+1);hist.push(j);if(hist.length>120)hist.shift();hi=hist.length-1;dirtyUI();draft()}
function push(styleOnly){if(!FW||!FW.ED||ed)return;try{FW.ED.set(JSON.stringify(D),!!styleOnly)}catch(e){console.error(e)}redraw()}
function commit(keepInsp){snap();push();if(!keepInsp)insp();if(panel)panelR();}
function undo(){if(ed)finishEdit(true);if(hi<=0)return;hi--;D=JSON.parse(hist[hi]);after()}
function redo(){if(hi>=hist.length-1)return;hi++;D=JSON.parse(hist[hi]);after()}
function after(){if(sel&&!node(sel)&&!exists(sel))sel=null;push();insp();if(panel)panelR();dirtyUI();draft()}
function exists(s){if(s.t==='el'||s.t==='bel')return !!elOf(s);if(s.t==='vtt')return !!blk(s.b);if(s.t==='blk')return !!blk(s.b);if(s.t==='ban')return !!ban(s.b);return true}
const dirty=()=>hist[hi]!==saved;
function dirtyUI(){const r=$('edr');if(!r)return;r.querySelector('[data-x="undo"]').disabled=hi<=0;r.querySelector('[data-x="redo"]').disabled=hi>=hist.length-1;r.classList.toggle('dirty',dirty())}
function draft(){clearTimeout(draftT);draftT=setTimeout(()=>{try{if(dirty())localStorage.setItem('al_ed',JSON.stringify({t:Date.now(),d:D}));else localStorage.removeItem('al_ed')}catch(e){}},700)}
const dropDraft=()=>{clearTimeout(draftT);try{localStorage.removeItem('al_ed')}catch(e){}};

/* ---------- the shell ---------- */
function shell(){if($('edr'))return;const s=document.createElement('div');s.id='edr';s.className='edr';s.hidden=true;s.setAttribute('role','dialog');s.setAttribute('aria-label','საიტის რედაქტორი');
 s.innerHTML=`<header class="et">
  <button type="button" class="et-b et-x" data-x="exit" title="რედაქტორიდან გასვლა">${ic('back')}<span>გასვლა</span></button>
  <label class="sr" for="edPg">გვერდი</label><select id="edPg" class="et-pg">${PAGES.map(([h,n])=>`<option value="${h}">${n}</option>`).join('')}</select>
  <div class="et-dev" role="group" aria-label="ეკრანის ზომა">${Object.keys(DEV).map(k=>`<button type="button" data-dev="${k}" title="${DEV[k][1]}" aria-label="${DEV[k][1]}">${ic(DEV[k][2])}</button>`).join('')}</div>
  <span class="et-sp"></span>
  <button type="button" class="et-b et-i" data-x="undo" title="უკან (Ctrl+Z)" aria-label="უკან">${ic('undo')}</button>
  <button type="button" class="et-b et-i" data-x="redo" title="წინ (Ctrl+Y)" aria-label="წინ">${ic('redo')}</button>
  <button type="button" class="et-b et-pv" data-x="prev" title="ნახე ისე, როგორც მნახველი">${ic('eye')}<span>ნახვა</span></button>
  <button type="button" class="et-b et-sv" data-x="save" title="შენახვა (Ctrl+S)">${ic('save')}<span>შენახვა</span></button>
  <button type="button" class="et-b et-pub" data-x="pub">${ic('pub')}<span>გამოქვეყნება</span></button></header>
 <div class="eb">
  <nav class="er" aria-label="პანელები">
   <button type="button" data-p="add">${ic('plus')}<span>დამატება</span></button>
   <button type="button" data-p="secs">${ic('layers')}<span>სექციები</span></button>
   <button type="button" data-p="menu">${ic('menu')}<span>მენიუ</span></button>
   <button type="button" data-p="ds">${ic('pal')}<span>დიზაინი</span></button>
   <button type="button" data-p="insp" class="er-i">${ic('sliders')}<span>პარამეტრები</span></button></nav>
  <section class="efl" id="edL" hidden></section>
  <div class="ec" id="edC"><div class="es" id="edS"><iframe id="edF" title="გვერდი რედაქტირებისთვის"></iframe></div><div class="eld" id="edLd">იტვირთება…</div></div>
  <aside class="ei" id="edI" aria-label="პარამეტრები"></aside></div>
 <input type="file" id="edFile" accept="image/*" hidden>
 <div class="emo" id="edM" hidden></div>`;
 document.body.appendChild(s);F=$('edF');
 s.addEventListener('click',shellClick);
 $('edPg').addEventListener('change',e=>goPage(e.target.value));
 const I=$('edI');I.addEventListener('toggle',e=>{const g=e.target.dataset&&e.target.dataset.g;if(g)GO[g]=e.target.open},true);I.addEventListener('input',inInput);I.addEventListener('change',inChange);I.addEventListener('click',inClick);
 const L=$('edL');L.addEventListener('input',inInput);L.addEventListener('change',inChange);L.addEventListener('click',inClick);
 $('edFile').addEventListener('change',fileChosen);
 F.addEventListener('load',frameLoad);
 document.addEventListener('keydown',key,true);
 {const ci=document.createElement('input');ci.type='color';if(ci.type!=='color')$('edr').classList.add('nocol')}
 addEventListener('resize',()=>{if(isOpen){fit();redraw()}});['edC','edS'].forEach(i=>$(i).addEventListener('scroll',e=>{const t=e.currentTarget;if(t.scrollTop||t.scrollLeft){t.scrollTop=0;t.scrollLeft=0}}));}

function shellClick(e){const b=e.target.closest('button');if(!b)return;const x=b.dataset.x;
 if(b.dataset.dev){setDev(b.dataset.dev);return}
 if(b.dataset.p){const p=b.dataset.p;if(p==='insp'){inspOpen=!$('edI').classList.contains('on');showInsp();return}openPanel(panel===p?'':p);return}
 if(x==='exit')close();else if(x==='undo')undo();else if(x==='redo')redo();else if(x==='prev')togglePrev();else if(x==='save')save();else if(x==='pub')publish(b)}

function setDev(d){if(ed)finishEdit(true);dev=d;document.querySelectorAll('#edr [data-dev]').forEach(b=>b.classList.toggle('on',b.dataset.dev===d));
 $('edr').dataset.dev=d;fit();insp();if(panel)panelR();setTimeout(redraw,60)}
function fit(){if(!F)return;const c=$('edC'),w=DEV[dev][0],pad=c.clientWidth>w+40?24:0,aw=c.clientWidth-pad,ah=c.clientHeight-(pad?16:0),k=Math.min(1,aw/w);
 F.style.width=w+'px';F.style.height=Math.round(ah/k)+'px';F.style.transform=k<1?'scale('+k+')':'';
 const S=$('edS');S.style.width=Math.round(w*k)+'px';S.style.height=ah+'px';S.classList.toggle('dev',dev!=='d'||pad>0)}

/* ---------- open / close ---------- */
async function open(p){shell();if(isOpen)return;pg=PAGES.some(x=>x[0]===p)?p:'#top';
 D={layout:clone(LAYOUT||lyDefault()),bans:clone(BAN),texts:clone(TXO),pgb:clone(PGB)};vtMig(D.layout);
 saved=JSON.stringify(D);hist=[saved];hi=0;sel=null;hovS=null;prev=false;ed=null;drag=null;panel='';linkX=false;
 const r=$('edr');r.hidden=false;r.classList.remove('pv');isOpen=true;document.documentElement.classList.add('edr-on');
 $('edPg').value=pg;inspOpen=innerWidth>760;
 let dr=null;try{dr=JSON.parse(localStorage.getItem('al_ed')||'null')}catch(e){}
 if(dr&&dr.d&&dr.d.layout&&JSON.stringify(dr.d)!==saved){const c=await ask('შეუნახავი ცვლილებები','წინა ჯერზე რედაქტორში გაკეთებული ცვლილებები არ შეინახა ('+fmtT(dr.t)+'). აღვადგინო?',[['restore','აღდგენა','pri'],['drop','არა, თავიდან დაწყება']]);
  if(c==='restore'){const L=lyClean(dr.d.layout),c2=cleanData({bans:dr.d.bans||[],texts:dr.d.texts||{},pgb:dr.d.pgb||{}})||{};if(L){D={layout:L,bans:c2.bans||[],texts:c2.texts||{},pgb:c2.pgb||{}};vtMig(D.layout);hist.push(JSON.stringify(D));hi=1}}
  else dropDraft()}
 setDev(innerWidth<700?'m':dev==='m'&&innerWidth>=1100?'d':dev);openPanel('');load();dirtyUI();insp();
 tick=setInterval(()=>{if(isOpen&&!drag)redraw()},400)}
function load(){$('edLd').hidden=false;FW=FD=O=null;F.src='index.html?edit=1&v='+VER+pg}
function frameLoad(){if(!isOpen||!F.contentWindow||F.contentWindow.location.href==='about:blank')return;
 FW=F.contentWindow;FD=F.contentDocument;
 if(!FW.ED){$('edLd').textContent='გვერდი ვერ ჩაიტვირთა რედაქტირებისთვის — დახურე და სცადე თავიდან';return}
 frameSetup();push();$('edLd').hidden=true;redraw()}
async function close(force){if(!isOpen)return;if(ed)finishEdit(true);
 if(!force&&dirty()){const c=await ask('შეინახო ცვლილებები?','რედაქტორში გაკეთებული ცვლილებები ჯერ არ არის შენახული.',[['save','შენახვა და გასვლა','pri'],['drop','გასვლა შენახვის გარეშე','dng'],['','გაუქმება']]);
  if(!c)return;if(c==='save'&&!save())return;if(c==='drop')dropDraft()}
 isOpen=false;clearInterval(tick);$('edr').hidden=true;document.documentElement.classList.remove('edr-on');F.src='about:blank';FW=FD=O=null;sel=null;
 if(typeof renderAdm==='function'&&!$('adm').hidden)renderAdm()}

/* ---------- save / publish ---------- */
function save(){if(ed)finishEdit(true);const c=cleanData({layout:D.layout,bans:D.bans,texts:D.texts,pgb:D.pgb})||{};
 LAYOUT=c.layout||null;BAN=c.bans||[];TXO=c.texts||{};PGB=c.pgb||{};const ok=saveData();
 try{lyApply();renderBans();txApply();applyPgb()}catch(e){console.error(e)}
 if(ok){saved=hist[hi];dropDraft();dirtyUI();toast(SRV.on?'შენახულია ✓ — ყველასთვის რომ გამოჩნდეს, დააჭირე „გამოქვეყნებას“':'შენახულია ✓')}return ok}
async function publish(b){if(dirty()&&!save())return;
 if(!SRV.on){const c=await ask('გამოქვეყნება ჯერ ხელით ხდება','ცვლილებები შენახულია ამ ბრაუზერში. საიტი ახლა GitHub-ზეა, სადაც სერვერი არ არის, ამიტომ ყველასთვის რომ გამოჩნდეს, ჩამოტვირთე ფაილი და გაუგზავნე დეველოპერს. ჰოსტინგზე გადასვლის შემდეგ ეს ღილაკი ერთი დაჭერით გამოაქვეყნებს.',[['dl','ფაილის ჩამოტვირთვა','pri'],['','კარგი']]);
  if(c==='dl'){const blob=new Blob([JSON.stringify({...siteObj(),pw:PW||undefined})],{type:'application/json'}),l=document.createElement('a');l.href=URL.createObjectURL(blob);l.download='aladdin-data.json';l.click();setTimeout(()=>URL.revokeObjectURL(l.href),4000)}return}
 await pubAll(b)}

/* a small question box: resolves with the chosen value ('' = closed) */
function ask(t,msg,btns){return new Promise(res=>{const M=$('edM');M.innerHTML=`<div class="emo-c" role="alertdialog" aria-modal="true" aria-labelledby="edMt"><h3 id="edMt">${H(t)}</h3><p>${H(msg)}</p><div class="emo-b">${btns.map(([v,n,c])=>`<button type="button" class="${c||''}" data-v="${H(v)}">${H(n)}</button>`).join('')}</div></div>`;
 M.hidden=false;const f=M.querySelector('button');if(f)f.focus();
 const done=v=>{M.hidden=true;M.innerHTML='';M.onclick=null;M.onkeydown=null;res(v)};
 M.onclick=e=>{const b=e.target.closest('button');if(b)done(b.dataset.v);else if(e.target===M)done('')};M.onkeydown=e=>{if(e.key==='Escape'){e.stopPropagation();done('')}}})}

/* ---------- preview, pages ---------- */
function togglePrev(){if(ed)finishEdit(true);prev=!prev;$('edr').classList.toggle('pv',prev);const b=$('edr').querySelector('[data-x="prev"]');
 b.innerHTML=prev?ic('ed')+'<span>რედაქტირება</span>':ic('eye')+'<span>ნახვა</span>';if(prev){openPanel('');select(null)}else if(FW&&FW.ED)FW.ED.go(pg);redraw()}
function goPage(h){if(ed)finishEdit(true);pg=h;$('edPg').value=h;select(null);if(FW&&FW.ED){FW.ED.go(h);FW.scrollTo(0,0)}if(panel)panelR();setTimeout(redraw,80)}

/* ---------- inside the frame ---------- */
function frameSetup(){const l=FD.createElement('link');l.rel='stylesheet';l.href='css/editor.css?v='+VER;FD.head.appendChild(l);
 O=FD.createElement('div');O.id='edo';
 O.innerHTML='<div class="eo-hv" hidden></div><div class="eo-sl" hidden><span class="eo-n"></span><b class="eo-hd" data-h="e" title="სიგანე"></b><b class="eo-hd" data-h="s" title="სიმაღლე"></b><b class="eo-hd" data-h="se" title="ზომა"></b></div><div class="eo-tb" role="toolbar" hidden></div><div class="eo-dp" hidden></div><div class="eo-gd"></div>';
 FD.documentElement.appendChild(O);tbKey='';
 const c=(t,f)=>FD.addEventListener(t,f,true);
 c('pointerdown',fDown);c('pointermove',fMove);c('pointerup',fUp);c('pointercancel',fUp);c('click',fClick);c('dblclick',fDbl);
 c('submit',e=>{if(!prev)e.preventDefault()});c('dragstart',e=>{if(!prev)e.preventDefault()});c('keydown',key);c('load',redraw);
 c('pointerover',e=>{if(drag||prev)return;const s=pick(e.target);if(!same(s,hovS)){hovS=s;redraw()}});
 FD.documentElement.addEventListener('pointerleave',()=>{hovS=null;redraw()});
 FW.addEventListener('resize',redraw);FW.addEventListener('scroll',()=>{if(!drag)redraw()},{passive:true});
 try{new FW.ResizeObserver(redraw).observe(FD.body)}catch(e){}}

/* what was clicked in the page → what gets selected */
function pick(t){if(!t||!t.closest||O&&O.contains(t))return null;
 const ce=t.closest('[data-e]');if(ce){const bn=ce.closest('[data-bn]');if(bn)return {t:'bel',b:bn.dataset.bn,e:ce.dataset.e};const b=ce.closest('.lyb[data-b]');if(b)return {t:'el',b:b.dataset.b,e:ce.dataset.e}}
 const bn=t.closest('[data-bn]');if(bn)return {t:'ban',b:bn.dataset.bn};
 if(t.closest('a[data-n]')||t.closest('.hdr .nav'))return {t:'nav'};
 if(pg==='#cats'&&t.closest('#catG'))return {t:'rk'};
 if(t.closest('#srchB'))return {t:'rs'};
 if(t.closest('.pc .tag'))return {t:'rd'};
 const vp=t.closest('[data-vtp]');if(vp){const v=vp.closest('.vt[data-vt],.kt[data-kt],.sq[data-sq],.gl[data-gl]');if(v&&pg==='#top'){const rb=vp.closest('.b'),r=rb&&Object.keys(LY_ROLE).find(x=>rb.classList.contains('b-'+x));return {t:'vtt',b:v.dataset.vt||v.dataset.kt||v.dataset.sq||v.dataset.gl,k:vp.dataset.vtp,...(r?{r}:{})}}}
 const rb=t.closest('.b');if(rb){const r=Object.keys(LY_ROLE).find(x=>rb.classList.contains('b-'+x));if(r){if(!rb.dataset.rbx)rb.dataset.rbx=String(++rbN);
  const tn=rb.matches('[data-t]')?rb:rb.querySelector('[data-t]'),k=tn&&!tn.hasAttribute('data-tj')&&!tn.hasAttribute('data-tp')?tn.dataset.t:'';
  const vs=rb.querySelector('[data-vtp]'),vv=vs&&rb.closest('.vt[data-vt]');return {t:'rb',r,x:rb.dataset.rbx,...(k?{k}:{}),...(vv&&pg==='#top'?{vb:vv.dataset.vt,vk:vs.dataset.vtp}:{})}}}
 const tx=t.closest('[data-t]');if(tx&&!tx.classList.contains('lg')&&!tx.hasAttribute('data-tj')&&!tx.hasAttribute('data-tp')&&(tx.textContent||'').trim())return {t:'tx',k:tx.dataset.t};
 if(t.closest('.hdr'))return {t:'rm'};if(t.closest('.ft'))return {t:'rf'};
 const ph=t.closest('.phi');if(ph){const p=ph.closest('.page'),k=p&&Object.keys(PGD).find(k=>PGD[k][0]===p.id);if(k)return {t:'pg',k}}
 const b=t.closest('.lyb[data-b]');if(b&&pg==='#top')return {t:'blk',b:b.dataset.b};
 return null}
const vis=n=>!!n&&n.getClientRects().length>0;
function node(s){if(!s||!FD)return null;const q=x=>FD.querySelector(x);
 if(s.t==='el')return q('.lyb[data-b="'+s.b+'"] [data-e="'+s.e+'"]');if(s.t==='bel')return q('[data-bn="'+s.b+'"] [data-e="'+s.e+'"]');
 if(s.t==='blk')return q('.lyb[data-b="'+s.b+'"]');if(s.t==='vtt')return q('.lyb[data-b="'+s.b+'"] [data-vtp="'+s.k+'"]');if(s.t==='ban')return q('[data-bn="'+s.b+'"]');
 if(s.t==='tx')return [...FD.querySelectorAll('[data-t="'+s.k+'"]')].find(vis)||null;
 if(s.t==='rk')return q('#catG');if(s.t==='rs')return q('#srchB');if(s.t==='nav')return q('.hdr .nav');if(s.t==='rm')return q('.hdr');if(s.t==='rf')return q('.ft');if(s.t==='rh'||s.t==='rd')return [...FD.querySelectorAll(s.t==='rh'?'.sh h2':'.pc .tag')].find(vis)||null;if(s.t==='rb')return s.x?q('[data-rbx="'+s.x+'"]'):null;if(s.t==='pg')return q('#'+PGD[s.k][0]+' .phi');return null}
function box(n){const r=n.getBoundingClientRect();return {x:r.left+FW.scrollX,y:r.top+FW.scrollY,w:r.width,h:r.height}}
function place(d,b){d.style.transform='translate('+b.x+'px,'+b.y+'px)';d.style.width=b.w+'px';d.style.height=b.h+'px'}
function redraw(){if(rq||!O)return;rq=requestAnimationFrame(()=>{rq=0;draw()})}
function handles(s){const e=elOf(s);
 if(e){const t=['h','p','btn'].includes(e.k);if(onCv(s))return t?'e se':'e s se';return e.k==='img'?'e s':e.k==='sp'?'s':e.k==='line'||e.k==='prod'?'e':'e se'}
 if(s.t==='tx')return 'se';if(s.t==='blk'){const b=blk(s.b);return b&&b.k==='sec'?'s':''}return ''}
function draw(){if(!O||!FD)return;const sl=O.querySelector('.eo-sl'),tb=O.querySelector('.eo-tb'),hv=O.querySelector('.eo-hv');
 const n=sel&&!prev?node(sel):null;sl.hidden=!n;tb.hidden=!n||!!ed||!!(drag&&!drag.armed);
 if(n){const b=box(n);place(sl,b);sl.dataset.hs=drag&&!drag.armed||ed?'':handles(sel);sl.querySelector('.eo-n').textContent=label(sel);
  const k=JSON.stringify(sel)+'|'+dev+'|'+hi;if(tbKey!==k){tb.innerHTML=tools(sel);tbKey=k}
  if(!tb.hidden){const tw=tb.offsetWidth,th=tb.offsetHeight,dw=FD.documentElement.clientWidth,sy=FW.scrollY;let x=Math.max(4,Math.min(b.x,dw-tw-4)),y=b.y-th-28;
   if(y<sy+4)y=b.y+b.h+10>sy+FW.innerHeight-th?Math.max(b.y,sy)+8:b.y+b.h+10;tb.style.transform='translate('+x+'px,'+y+'px)'}}
 const hn=hovS&&!prev&&!(drag&&!drag.armed)&&!ed&&!same(hovS,sel)?node(hovS):null;hv.hidden=!hn;if(hn)place(hv,box(hn))}
function tools(s){const B=(a,i,t,c)=>`<button type="button" data-a="${a}" title="${t}" aria-label="${t}"${c?' class="'+c+'"':''}>${ic(i)}</button>`,e=elOf(s),cv=onCv(s);let h='';
 if(e){h+=B('mv','mv','ჩაავლე და გადაიტანე','mv');if(['h','p','btn'].includes(e.k))h+=B('ed','ed','ტექსტის შეცვლა');if(e.k==='img')h+=B('img','img','სურათის შეცვლა');
  if(cv)h+=B('fwd','fwd','წინა პლანზე')+B('bwd','bwd','უკანა პლანზე');else h+=B('up','up','ზემოთ')+B('dn','dn','ქვემოთ');
  h+=B('set','sliders','პარამეტრები','tb-set')+B('dup','dup','დუბლირება')+B('del','del','წაშლა','dng')+B('par','par',s.t==='bel'?'ბანერის მონიშვნა':'სექციის მონიშვნა')}
 else if(s.t==='blk'){const b=blk(s.b);if(!b)return '';h+=B('mv','mv','ჩაავლე და გადაიტანე','mv')+B('up','up','ზემოთ')+B('dn','dn','ქვემოთ');
  if(b.k==='sec'||b.k==='cv')h+=B('add','plus','ელემენტის დამატება');h+=B('set','sliders','პარამეტრები','tb-set');
  h+=b.k==='sys'?B('hide',mv(b.st,'hide')?'eye':'eyeoff',mv(b.st,'hide')?'გამოჩენა ამ ზომაზე':'დამალვა ამ ზომაზე')+B('del','del','წაშლა','dng'):B('dup','dup','დუბლირება')+B('del','del','წაშლა','dng')}
 else if(s.t==='ban'){const b=ban(s.b);if(!b)return '';h+=B('up','lf','წინ')+B('dn','rt','უკან')+B('add','plus','ტექსტის, ღილაკის ან სურათის დამატება')+B('set','sliders','პარამეტრები','tb-set')+B('on',b.on?'eyeoff':'eye',b.on?'გამორთვა':'ჩართვა')+B('dup','dup','დუბლირება')+B('del','del','წაშლა','dng')}
 else if(s.t==='tx'){const n=node(s);h+=B('ed','ed','ტექსტის შეცვლა')+B('set','sliders','პარამეტრები','tb-set')+(n&&n.matches('.sh h2,.sh h2 *')?B('hds','pal','სათაურების სტილი'):'')}
 else if(s.t==='vtt')h+=B('ed','ed','ტექსტის შეცვლა')+(s.r?B('rbd','pal','ღილაკის დიზაინი'):'')+(s.k==='t'?B('hds','pal','სათაურების სტილი'):'')+B('set','sliders',(blk(s.b)||{}).k!=='vt'?'სექციის პარამეტრები':'ვიტრინის პარამეტრები','tb-set')+B('par','par',(blk(s.b)||{}).k!=='vt'?'სექციის მონიშვნა':'ვიტრინის მონიშვნა');
 else if(s.t==='rb')h+=(s.k?B('ed','ed','ტექსტის შეცვლა'):'')+B('set','pal','დიზაინი','tb-set')+(s.vb?B('vtp','sliders','ვიტრინის პარამეტრები'):'');
 else if(s.t==='nav')h+=B('menu','menu','მენიუს შეცვლა')+B('mnd','pal','მენიუს დიზაინი');
 else if(SZK[s.t])h+=(s.t==='rm'?B('menu','menu','მენიუს პუნქტები'):'')+B('set','pal','დიზაინი','tb-set');
 else if(s.t==='pg')h+=B('img','img','სურათის შეცვლა')+(D.pgb[s.k]?B('rs','reset','საწყისი სურათი'):'');
 return h}

/* pointer: select, drag, resize */
function fDown(e){if(prev||e.button>0)return;const t=e.target;
 if(O.contains(t)){const h=t.closest('[data-h]');if(h){e.preventDefault();e.stopPropagation();startResize(e,h.dataset.h);return}
  const a=t.closest('[data-a="mv"]');if(a){e.preventDefault();e.stopPropagation();startMove(e,false)}return}
 if(ed){if(ed.el.contains(t))return;finishEdit(true)}
 e.stopPropagation();const s=pick(t);
 tap={s,was:same(s,sel),x:e.clientX,y:e.clientY,part:t.closest&&t.closest('[data-p]'),touch:e.pointerType==='touch'};
 /* on touch screens things get selected on release, so scrolling the page does not select what is under the finger */
 if(tap.touch)return;if(!tap.was)select(s);
 if(s&&(s.t==='el'||s.t==='bel')){startMove(e,true);e.preventDefault()}}
function fMove(e){if(!drag)return;if(drag.armed){if(Math.hypot(e.clientX-drag.x0,e.clientY-drag.y0)<6)return;drag.armed=false;tap=null;FD.documentElement.classList.add('eo-drag');try{FD.documentElement.setPointerCapture(e.pointerId)}catch(x){}draw()}
 e.preventDefault();drag.move(e)}
function fUp(e){const d=drag;drag=null;if(d){FD.documentElement.classList.remove('eo-drag');if(!d.armed){d.end(e);O.querySelector('.eo-dp').hidden=true;O.querySelector('.eo-gd').innerHTML='';tap=null;redraw();return}}
 const t=tap;tap=null;if(!t||e.type!=='pointerup'||Math.hypot(e.clientX-t.x,e.clientY-t.y)>=(t.touch?12:6))return;
 if(t.touch&&!t.was){select(t.s);return}if(t.was&&t.s&&editable(t.s))startEdit(t.s,t.part&&t.part.dataset.p)}
function fClick(e){if(prev){const a=e.target.closest&&e.target.closest('a[href^="http"]');if(a)e.preventDefault();return}
 e.preventDefault();e.stopPropagation();const b=e.target.closest&&e.target.closest('#edo [data-a]');if(b)act(b.dataset.a)}
function fDbl(e){if(prev)return;e.preventDefault();const s=pick(e.target);if(s&&editable(s)){if(!same(s,sel))select(s);startEdit(s,e.target.closest('[data-p]')&&e.target.closest('[data-p]').dataset.p)}}

function startMove(e,armed){const s=sel;if(!s)return;const n=node(s);if(!n)return;
 const base={armed,x0:e.clientX,y0:e.clientY};
 if(onCv(s)){const cv=n.closest('.cvs'),st=stH(s,true),cr=cv.getBoundingClientRect(),nr=n.getBoundingClientRect();
  const x0=mv(st,'x')??r1((nr.left-cr.left)/cr.width*100),y0=mv(st,'y')??r1((nr.top-cr.top)/cr.height*100),ew=nr.width/cr.width*100,eh=nr.height/cr.height*100;
  const others=[...cv.querySelectorAll('[data-e]')].filter(o=>o!==n).map(o=>{const r=o.getBoundingClientRect();return [(r.left-cr.left)/cr.width*100,(r.top-cr.top)/cr.height*100,r.width/cr.width*100,r.height/cr.height*100]});
  const tx=[50,4,96],ty=[50,6,94];others.forEach(([l,t,w,h])=>{tx.push(l,l+w/2,l+w);ty.push(t,t+h/2,t+h)});
  drag={...base,move(ev){let x=x0+(ev.clientX-base.x0)/cr.width*100,y=y0+(ev.clientY-base.y0)/cr.height*100;const g=[];
    const sn=(v,sz,T,ax)=>{let best=null;[0,.5,1].forEach(f=>T.forEach(t=>{const d=t-(v+sz*f);if(Math.abs(d)<1.2&&(!best||Math.abs(d)<Math.abs(best[0])))best=[d,t]}));if(best){g.push([ax,best[1]]);return v+best[0]}return v};
    x=sn(x,ew,tx,'x');y=sn(y,eh,ty,'y');setSt('x',r1(Math.max(-50,Math.min(150,x))),s);setSt('y',r1(Math.max(-50,Math.min(150,y))),s);push(true);guides(cv,g)},
   end(){commit(true);insp()}};return}
 if(s.t==='el'||s.t==='blk'){const isB=s.t==='blk';
  const d={...base,to:null,move(ev){n.classList.add('eo-ghost');d.to=isB?dropBlk(ev.clientY,s.b):dropEl(ev.clientX,ev.clientY,s);mark(d.to&&d.to.m)},
   end(){n.classList.remove('eo-ghost');const r=d.to;if(!r)return;
    if(isB){const L=D.layout.home,i=L.findIndex(b=>b.id===s.b);if(i<0)return;const [b]=L.splice(i,1);L.splice(r.i,0,b)}
    else{const src=blk(s.b),dst=blk(r.b);if(!src||!dst)return;const i=src.els.findIndex(x=>x.id===s.e);if(i<0)return;const [x]=src.els.splice(i,1);dst.els.splice(r.i,0,x);sel={t:'el',b:r.b,e:s.e}}
    commit()}};drag=d}}
function mark(m){const dp=O.querySelector('.eo-dp');if(!m){dp.hidden=true;return}dp.hidden=false;place(dp,m)}
function guides(cv,g){const G=O.querySelector('.eo-gd'),b=box(cv);G.innerHTML=g.map(([a,v])=>a==='x'?`<i style="transform:translate(${b.x+b.w*v/100}px,${b.y}px);width:1px;height:${b.h}px"></i>`:`<i style="transform:translate(${b.x}px,${b.y+b.h*v/100}px);height:1px;width:${b.w}px"></i>`).join('')}
/* where a dragged element would land: a section and a position in it */
function dropEl(x,y,s){let sec=null;const all=[...FD.querySelectorAll('.ub-in[data-bx]')];
 for(const c of all){const r=c.getBoundingClientRect();if(y>=r.top-24&&y<=r.bottom+24&&x>=r.left-40&&x<=r.right+40){sec=c;break}}
 if(!sec)return null;const items=[...sec.querySelectorAll('[data-e]')].filter(n=>n.closest('.ub-in')===sec&&n.dataset.e!==s.e);
 const sr=sec.getBoundingClientRect(),sy=FW.scrollY,sx=FW.scrollX;let i=items.length,m=null;
 for(let k=0;k<items.length;k++){const r=items[k].getBoundingClientRect(),inl=items[k].parentNode.classList.contains('ub-row');
  if(inl&&y>=r.top&&y<=r.bottom){if(x<r.left+r.width/2){i=k;m={x:r.left+sx-5,y:r.top+sy,w:4,h:r.height};break}continue}
  if(y<r.top+r.height/2){i=k;m={x:sr.left+sx,y:r.top+sy-6,w:sr.width,h:4};break}}
 if(!m){const l=items[items.length-1],r=l?l.getBoundingClientRect():null;m=r?{x:sr.left+sx,y:r.bottom+sy+3,w:sr.width,h:4}:{x:sr.left+sx,y:sr.top+sy+sr.height/2,w:sr.width,h:4}}
 return {b:sec.dataset.bx,i,m}}
function dropBlk(y,id){const L=[...FD.querySelectorAll('#home>.lyb[data-b]')].filter(n=>!n.hidden&&!n.classList.contains('eo-ghost')),sy=FW.scrollY,ids=D.layout.home.filter(b=>b.id!==id).map(b=>b.id);
 for(let k=0;k<L.length;k++){const r=L[k].getBoundingClientRect();if(y<r.top+r.height/2){const i=ids.indexOf(L[k].dataset.b);return i<0?null:{i,m:{x:r.left,y:r.top+sy-8,w:r.width,h:5}}}}
 const l=L[L.length-1];if(!l)return null;const r=l.getBoundingClientRect();return {i:ids.length,m:{x:r.left,y:r.bottom+sy+3,w:r.width,h:5}}}
function startResize(e,hd){const s=sel,n=node(s);if(!n)return;const cv=onCv(s)?n.closest('.cvs'):null,st=stH(s,true),e0=elOf(s),nr=n.getBoundingClientRect();
 const cr=cv?cv.getBoundingClientRect():null,cs=FW.getComputedStyle(n),px0=parseFloat(cs.fontSize)||16;
 const fs0=mv(st,'fs')??(cv?Math.round(px0*1000/cr.width):Math.round(px0)),x0=e.clientX,y0=e.clientY;
 const par=s.t==='el'&&!cv?n.closest('.ub-in'):null,pw=par?par.clientWidth-parseFloat(FW.getComputedStyle(par).paddingLeft)-parseFloat(FW.getComputedStyle(par).paddingRight):0;
 const inr=s.t==='blk'?n.querySelector('.ub-in'):null;
 drag={armed:false,x0,y0,move(ev){const dx=ev.clientX-x0,dy=ev.clientY-y0;
   if(hd==='se'&&(!e0||['h','p','btn'].includes(e0.k))){setSt('fs',Math.round(Math.max(8,Math.min(200,fs0*(1+(dx+dy)/Math.max(160,nr.width*.8))))),s)}
   else if(cv){if(hd==='e'||hd==='se')setSt('cw',r1(Math.max(1,Math.min(150,(nr.width+dx)/cr.width*100))),s);if(hd==='s'||hd==='se')setSt('ch',r1(Math.max(1,Math.min(150,(nr.height+dy)/cr.height*100))),s)}
   else if(s.t==='blk'&&inr){setSt('h',Math.max(0,Math.round(inr.getBoundingClientRect().height+dy)),s)}
   else if(hd==='e'&&pw){let w=(nr.width+dx)/pw*100;for(const t of [25,33.33,50,66.67,75,100])if(Math.abs(w-t)<2.5)w=t;setSt('w',Math.round(Math.max(5,Math.min(100,w))*100)/100,s)}
   else if(hd==='s')setSt('h',Math.max(e0&&e0.k==='sp'?4:20,Math.round(nr.height+dy)),s);
   push(true)},
  end(){commit()}};
 FD.documentElement.classList.add('eo-drag');try{FD.documentElement.setPointerCapture(e.pointerId)}catch(x){}draw()}

/* ---------- typing straight on the page ---------- */
function editable(s){if(s.t==='tx'||s.t==='vtt'||s.t==='rb'&&s.k)return true;const e=elOf(s);return !!e&&['h','p','btn'].includes(e.k)}
function startEdit(s,part){if(prev)return;const n=node(s);if(!n)return;part=part==='t2'?'t2':'t';
 const el=s.t==='tx'||s.t==='vtt'?n:s.t==='rb'?(n.matches('[data-t]')?n:n.querySelector('[data-t]')):n.querySelector('[data-p="'+part+'"]')||n.querySelector('[data-p="t"]');if(!el)return;
 ed={s,el,part:el.dataset.p||'t',old:el.textContent};try{el.contentEditable='plaintext-only'}catch(x){}if(el.contentEditable!=='plaintext-only')el.contentEditable='true';
 el.spellcheck=false;el.addEventListener('keydown',edKey);el.addEventListener('paste',edPaste);el.addEventListener('blur',edBlur);el.focus();
 try{const r=FD.createRange();r.selectNodeContents(el);const g=FW.getSelection();g.removeAllRanges();g.addRange(r)}catch(x){}draw()}
const multi=()=>ed&&ed.s.t!=='tx'&&(elOf(ed.s)||{}).k==='p';
function edKey(e){e.stopPropagation();if(e.key==='Escape'){e.preventDefault();finishEdit(false)}else if(e.key==='Enter'&&(!multi()||e.ctrlKey||e.metaKey)){e.preventDefault();finishEdit(true)}else redraw()}
function edPaste(e){e.preventDefault();const t=(e.clipboardData&&e.clipboardData.getData('text/plain')||'').replace(/\r\n?/g,'\n');FD.execCommand('insertText',false,multi()?t:t.replace(/\s*\n\s*/g,' '))}
function edBlur(){setTimeout(()=>{if(ed&&FD&&FD.activeElement!==ed.el)finishEdit(true)},0)}
function finishEdit(keep){const x=ed;if(!x)return;ed=null;const el=x.el;el.removeEventListener('keydown',edKey);el.removeEventListener('paste',edPaste);el.removeEventListener('blur',edBlur);el.removeAttribute('contenteditable');
 try{FW.getSelection().removeAllRanges()}catch(e){}
 let t=(el.innerText||el.textContent||'').replace(/ /g,' ');t=x.s.t==='tx'||x.s.t==='rb'||!multi2(x)?t.replace(/\s*\n\s*/g,' ').trim():t.replace(/\n{3,}/g,'\n\n').trim();
 if(keep&&t!==x.old.trim()&&x.s.t==='vtt'){const b=blk(x.s.b);if(b){if(t)b[x.s.k]=t;else if(['t','s','al'].includes(x.s.k))b[x.s.k]='';else delete b[x.s.k];vtPut(b)}commit()}
 else if(keep&&t!==x.old.trim()){if(x.s.t==='tx'||x.s.t==='rb'){const def=FW.ED.txd(x.s.k),o=D.texts[x.s.k]=D.texts[x.s.k]||{};if(!t||t===def)delete o.t;else o.t=t;if(!Object.keys(o).length)delete D.texts[x.s.k]}
  else{const e=elOf(x.s);if(e){if(x.part==='t2')e.t2=t;else if(t)e.t=t}}commit()}
 else push();redraw()}
const multi2=x=>x.s.t!=='tx'&&(elOf(x.s)||{}).k==='p';

/* ---------- selection, toolbar actions ---------- */
function select(s){if(ed)finishEdit(true);sel=s;linkX=false;tbKey='';if(s&&innerWidth>760)inspOpen=true;insp();if(panel==='secs'||panel==='menu')panelR();redraw()}
function scrollTo(s){setTimeout(()=>{const n=node(s);if(n&&FW){const r=n.getBoundingClientRect();FW.scrollTo({top:Math.max(0,FW.scrollY+r.top-Math.max(0,(FW.innerHeight-r.height)/2)),behavior:'smooth'})}setTimeout(redraw,450)},60)}
function act(a){const s=sel;if(!s)return;
 if((a==='delv'||a==='dupv')&&s.t==='vtt'){sel={t:'blk',b:s.b};return act(a.slice(0,3))}if(a==='delv'||a==='dupv')return act(a.slice(0,3));
 if(a==='ed')return startEdit(s);if(a==='set'){inspOpen=true;showInsp();return}if(a==='menu'){openPanel('menu');return}
 if(a==='img')return pickImg(url=>{if(s.t==='pg'){D.pgb[s.k]=url}else{const e=elOf(s);if(e)e.src=url}commit()},s.t==='pg'?1920:1400);
 if(a==='rs'&&s.t==='pg'){delete D.pgb[s.k];commit();return}
 if(a==='par'){select(s.t==='bel'?{t:'ban',b:s.b}:{t:'blk',b:s.b});return}
 if(a==='mnd'||a==='hds'){select({t:a==='mnd'?'rm':'rh'});inspOpen=true;showInsp();return}
 if(a==='rbd'&&s.r){select({t:'rb',r:s.r});inspOpen=true;showInsp();return}
 if(a==='vtp'&&s.vb){select({t:'blk',b:s.vb});inspOpen=true;showInsp();return}
 if(a==='add'){openPanel('add');return}
 if(a==='hide'){setSt('hide',!mv(stH(s),'hide'));commit();return}
 if(a==='on'){const b=ban(s.b);if(b){b.on=!b.on;commit()}return}
 if(a==='fwd'||a==='bwd'){const st=stH(s,true),z=(mv(st,'z')||0)+(a==='fwd'?1:-1);setSt('z',Math.max(0,Math.min(50,z)));commit();return}
 if(a==='up'||a==='dn'){const d=a==='up'?-1:1;let L,i;
  if(s.t==='blk'){if(blkMove(s.b,d)){commit();scrollTo(s)}return}
  if(s.t==='el'){L=listOf(s);i=L.findIndex(e=>e.id===s.e)}else if(s.t==='ban'){L=D.bans;i=L.findIndex(b=>b.id===s.b)}
  if(!L||i<0||i+d<0||i+d>=L.length)return;[L[i],L[i+d]]=[L[i+d],L[i]];commit();scrollTo(s);return}
 if(a==='dup'){if(s.t==='el'||s.t==='bel'){const L=listOf(s),i=L.findIndex(e=>e.id===s.e),c=clone(L[i]);c.id=uid();
   if(onCv(s)){const st=c.st=c.st||{},d=st[dev]=st[dev]||{};d.x=r1((mv(L[i].st,'x')??8)+3);d.y=r1((mv(L[i].st,'y')??10)+5)}
   L.splice(i+1,0,c);sel={...s,e:c.id}}
  else if(s.t==='blk'){const L=D.layout.home,i=L.findIndex(b=>b.id===s.b),b=L[i];if(b.k==='sys')return;const c=clone(b);c.id=uid('s');(c.els||[]).forEach(e=>{e.id=uid()});if(c.v==='hero')c.v='';L.splice(i+1,0,c);sel={t:'blk',b:c.id}}
  else if(s.t==='ban'){if(D.bans.length>=BAN_MAX){toast('ბანერები მაქსიმუმ '+BAN_MAX+' შეიძლება');return}const i=D.bans.findIndex(b=>b.id===s.b),c=clone(D.bans[i]);c.id=uid('b');if(c.cv)c.cv.els.forEach(e=>{e.id=uid()});D.bans.splice(i+1,0,c);sel={t:'ban',b:c.id}}
  commit();scrollTo(sel);return}
 if(a==='del'){if(s.t==='el'||s.t==='bel'){const L=listOf(s),i=L.findIndex(e=>e.id===s.e);if(i>=0)L.splice(i,1);sel=s.t==='bel'?{t:'ban',b:s.b}:{t:'blk',b:s.b}}
  else if(s.t==='blk'){const b=blk(s.b);if(!b)return;if(b.k==='sys')b.off=true;else D.layout.home=D.layout.home.filter(x=>x.id!==s.b);sel=null;if(b.k==='sys'){commit();toast('სექცია წაიშალა. დასაბრუნებლად: „დამატება“ → „ჩაშენებული სექციები“ ან Ctrl+Z');return}}
  else if(s.t==='ban'){D.bans=D.bans.filter(x=>x.id!==s.b);sel=null}else return;
  commit();toast('წაიშალა — დასაბრუნებლად დააჭირე „უკან“ (Ctrl+Z)')}}

/* ---------- pictures ---------- */
let imgCb=null,imgMx=1400;
/* multi: several files at once (galleries); cb then gets a list of addresses, max of them */
let imgMulti=0;
function pickImg(cb,mx,multi){imgCb=cb;imgMx=mx||1400;imgMulti=multi||0;const f=$('edFile');f.multiple=!!multi;f.value='';f.click()}
async function fileChosen(e){const fs=[...(e.target.files||[])],cb=imgCb,multi=imgMulti;imgCb=null;if(!fs.length||!cb)return;
 const ok=fs.filter(f=>/^image\//.test(f.type)).slice(0,multi||1);if(!ok.length){toast('აირჩიე სურათის ფაილი');return}
 if(multi&&fs.length>multi)toast('აქ მხოლოდ '+multi+' სურათი ეტევა');
 const out=[];let bad=0;
 for(let i=0;i<ok.length;i++){toast(ok.length>1?'სურათები მზადდება… '+(i+1)+' / '+ok.length:'სურათი მზადდება…');
  try{const url=await imgUp(ok[i],imgMx);if(typeof url==='string'&&LY_IMG.test(url))out.push(url);else bad++}
  catch(x){bad++;if(!multi){toast('სურათი ვერ აიტვირთა: '+(x&&x.message||x));return}}}
 if(!out.length){toast('სურათი ვერ დამუშავდა — სცადე სხვა ფაილი');return}
 if(bad)toast(bad+' სურათი ვერ დამუშავდა');cb(multi?out:out[0])}

/* ---------- adding things ---------- */
function newEl(k,cv,n){const e={id:uid(),k,st:{}},o=n*4;
 if(k==='h')Object.assign(e,{t:'ახალი სათაური',t2:'',lvl:2});if(k==='p')Object.assign(e,{t:'დაწერე აქ ტექსტი — დააჭირე ორჯერ და შეცვალე.',v:''});
 if(k==='btn')Object.assign(e,{t:'ღილაკი',v:'gold',link:'#cats'});if(k==='img')Object.assign(e,{src:'',alt:''});if(k==='prod')Object.assign(e,{by:'pop',cat:'',n:8});
 if(cv){const P={h:{x:6,y:14+o,cw:62,c:'#ffffff',fs:48},p:{x:6,y:44+o,cw:54,c:'#ffffff',fs:22},btn:{x:6,y:68+o},img:{x:62,y:12+o,cw:30,ch:76,r:18},box:{x:64,y:16+o,cw:26,ch:66,bg:'#ffc94d',r:24}};
  e.st={d:P[k]||{x:10,y:10}};if(k==='h')e.st.m={cw:88,y:12+o};if(k==='p')e.st.m={cw:88,y:44+o};if(k==='img')e.st.m={x:56,cw:38}}
 return e}
function viewBlockIndex(){const L=D.layout.home;if(!FD)return L.length;const y=FW.innerHeight/2,ns=[...FD.querySelectorAll('#home>.lyb[data-b]')];
 for(const n of ns){const r=n.getBoundingClientRect();if(r.bottom>y){const i=L.findIndex(b=>b.id===n.dataset.b);return i<0?L.length:i+1}}return L.length}
function addEl(k){if(pg!=='#top'){goPage('#top')}let L=null,at=-1,cv=false;const s=sel;
 if(s&&(s.t==='ban'||s.t==='bel')&&LY_CVK.includes(k)){const b=ban(s.b);if(b){bnToCv(b);L=b.cv.els;cv=true}}
 else if(s&&(s.t==='el'||s.t==='blk')){const b=blk(s.b);if(b&&b.k==='cv'&&LY_CVK.includes(k)){L=b.els;cv=true}else if(b&&b.k==='sec'&&k!=='box'){L=b.els;at=s.t==='el'?b.els.findIndex(e=>e.id===s.e)+1:b.els.length}}
 let ns=null;
 if(!L){if(k==='box'){ns=secOf('cv');ns.els=[newEl('box',1,0)];}else{ns={id:uid('s'),k:'sec',st:{},els:[newEl(k,0,0)]}}
  D.layout.home.splice(s&&s.t==='blk'?D.layout.home.findIndex(b=>b.id===s.b)+1:viewBlockIndex(),0,ns);L=ns.els}
 let e;if(ns){e=ns.els[ns.els.length-1]}else{e=newEl(k,cv,cv?L.length%4:0);if(at<0)L.push(e);else L.splice(at,0,e)}
 const holder=s&&(s.t==='ban'||s.t==='bel')&&cv?{t:'bel',b:s.b,e:e.id}:{t:'el',b:ns?ns.id:s.b,e:e.id};
 commit();select(holder);scrollTo(holder);openPanel('');
 if(k==='img')pickImg(url=>{const x=elOf(holder);if(x){x.src=url;commit()}},1400)}
function secOf(kind){if(kind==='cv')return {id:uid('s'),k:'cv',st:{d:{ar:'8/3',bg:'#1c1557',r:24},m:{ar:'1/1'}},els:[newEl('h',1,0),newEl('p',1,0),newEl('btn',1,0)]};
 if(kind==='hero')return {id:uid('s'),k:'sec',st:{d:{full:true,bg:'#fff6dc',pt:64,pb:64,jc:'c'}},els:[
  {id:uid(),k:'p',v:'eyebrow',t:'✦ ახალი კოლექცია',st:{}},{id:uid(),k:'h',lvl:2,t:'დიდი სათაური',t2:'გამოკვეთილი სიტყვით',st:{d:{fs:44}}},
  {id:uid(),k:'p',v:'lead',t:'მოკლე აღწერა: რას ნახავს მნახველი ამ სექციაში.',st:{}},{id:uid(),k:'btn',v:'gold',t:'ყიდვა',link:'#cats',st:{}},{id:uid(),k:'btn',v:'ghost',t:'აქციები',link:'#sale',st:{}}]};
 if(kind==='prod')return {id:uid('s'),k:'sec',st:{},els:[{id:uid(),k:'h',lvl:2,t:'რჩეული სათამაშოები',t2:'',st:{}},{id:uid(),k:'prod',by:'pop',cat:'',n:8,st:{}}]};
 if(kind==='sq')return lyBlkClean({id:uid('q'),k:'sq',sz:{p:1},t:'რას ეძებ?',hl:true,s:'ჩაწერე სათამაშოს სახელი, კატეგორია ან ბრენდი',ph:'მაგ. თოჯინა',rot:true,bm:'txt',bt:'ძებნა',tg:true,tl:'ხშირად ეძებენ:',tags:['თოჯინა','დათუნია','მანქანა','რობოტი','სკუტერი'],rw:'drop',n:8,fl:['cat','sort'],st:{}});
 if(kind==='dv')return lyBlkClean({id:uid('d'),k:'dv',st:{},dz:{p:6}});
 if(kind==='gl')return lyBlkClean({id:uid('g'),k:'gl',gz:{p:3},t:'ჩვენი გალერეა',hl:true,s:'ფოტოები და ვიდეოები ალადინის სამყაროდან',it:glStart(),st:{}});
 if(kind==='ct')return lyBlkClean({id:uid('k'),k:'ct',cz:{p:1},wh:'top',t:'კატეგორიები',s:'აირჩიე სამყარო, რომელშიც შენი პატარა გაემგზავრება',al:'ყველა კატეგორია',ah:'#cats',st:{}});
 if(kind==='vt')return lyBlkClean({id:uid('v'),k:'vt',lay:1,by:'all',sort:'pop',n:8,t:'ახალი ვიტრინა',s:'',more:'more',st:{}});
 return {id:uid('s'),k:'sec',st:{},els:[{id:uid(),k:'h',lvl:2,t:'ახალი სექცია',t2:'',st:{}},{id:uid(),k:'p',v:'',t:'დაწერე აქ ტექსტი — დააჭირე ორჯერ და შეცვალე.',st:{}}]}}
function addSec(kind){if(pg!=='#top')goPage('#top');
 if(kind==='ban'){if(D.bans.length>=BAN_MAX){toast('ბანერები მაქსიმუმ '+BAN_MAX+' შეიძლება');return}
  const b={id:uid('b'),img:'',title:'',btn:'',link:'',on:true,cv:{st:{d:{bg:'#ffc94d'}},els:[{id:uid(),k:'h',lvl:2,t:'ახალი შეთავაზება',t2:'',st:{d:{x:6,y:18,cw:64,c:'#2a2650',fs:56}}},{id:uid(),k:'p',t:'მოკლე ტექსტი ბანერზე',v:'',st:{d:{x:6,y:50,cw:56,c:'#2a2650',fs:26}}},{id:uid(),k:'btn',t:'ნახვა',v:'ink',link:'',st:{d:{x:6,y:70}}}]}};
  D.bans.push(b);const sb=blk('bans');if(sb&&sb.st){['d','t','m'].forEach(d=>{if(sb.st[d])delete sb.st[d].hide})}commit();select({t:'ban',b:b.id});scrollTo(sel);openPanel('');return}
 const ns=secOf(kind);D.layout.home.splice(sel&&sel.t==='blk'?D.layout.home.findIndex(b=>b.id===sel.b)+1:viewBlockIndex(),0,ns);commit();select({t:'blk',b:ns.id});scrollTo(sel);openPanel('')}
/* an old picture banner → free content: its picture becomes the background, its title and button become elements */
function bnToCv(b){if(b.cv)return b.cv;const els=[],st={d:{}};
 if(b.img&&LY_IMG.test(b.img))st.d.bgi=b.img;else st.d.bg='#ffc94d';
 if(b.title){els.push({id:uid(),k:'h',lvl:2,t:b.title,t2:'',st:{d:{x:5,y:56,cw:70,c:'#ffffff',fs:46}}});st.d.ov='#1c1557';st.d.ova=28}
 if(b.btn)els.push({id:uid(),k:'btn',t:b.btn,v:'gold',link:'',st:{d:{x:5,y:76}}});
 b.cv={st,els};return b.cv}

/* ---------- panels ---------- */
function openPanel(p){panel=p;const L=$('edL');document.querySelectorAll('#edr .er [data-p]').forEach(b=>b.classList.toggle('on',b.dataset.p===p));
 if(!p){L.hidden=true;L.innerHTML='';return}L.hidden=false;panelR();if(innerWidth<=760){inspOpen=false;showInsp()}}
function panelR(){const L=$('edL');if(!panel)return;const head=t=>`<div class="ep-h"><h3>${t}</h3><button type="button" class="ep-x" data-x2="pclose" aria-label="დახურვა">${ic('x')}</button></div>`;
 if(panel==='add'){const home=pg==='#top';const T=(a,k,i,n)=>`<button type="button" class="et-t" data-${a}="${k}">${ic(i)}<span>${n}</span></button>`;
  const tgt=sel&&(sel.t==='ban'||sel.t==='bel')?'არჩეულ ბანერზე':sel&&(sel.t==='el'||sel.t==='blk')&&['sec','cv'].includes((blk(sel.b)||{}).k)?'არჩეულ სექციაში':'ახალ სექციაში';
  const off=D.layout.home.filter(b=>b.k==='sys'&&b.off);
  L.innerHTML=head('დამატება')+(home?'':`<p class="ep-n">ელემენტები და სექციები ემატება მთავარ გვერდს. ამ გვერდზე შეგიძლია ტექსტების და ზედა სურათის შეცვლა.</p>`)+
  `<h4>ელემენტები <small>→ ${tgt}</small></h4><div class="et-g">${T('add','h','h','სათაური')+T('add','p','p','ტექსტი')+T('add','btn','btn','ღილაკი')+T('add','img','img','სურათი')+T('add','box','box','ფიგურა')+T('add','sp','sp','სივრცე')+T('add','line','line','ხაზი')+T('add','prod','prod','პროდუქტები')}</div>
  <h4>სექციები</h4><div class="et-g et-g2">${T('sec','blank','sec','ცარიელი სექცია')+T('sec','hero','hero','სათაური და ღილაკები')+T('sec','cv','cv','თავისუფალი სექცია')+T('sec','vt','vt','ვიტრინა (პროდუქტები)')+T('sec','ct','ct','კატეგორიები')+T('sec','sq','sq','ძებნა')+T('sec','gl','gl','გალერეა')+T('sec','dv','dv','გამყოფი')+T('sec','ban','ban','ბანერი')}</div>
  ${off.length?`<h4>ჩაშენებული სექციები</h4><p class="ep-n">ეს სექციები წაშლილია. დააჭირე, რომ დაბრუნდეს.</p><div class="et-g et-g2">${off.map(b=>T('sysr',b.id,'sys',H(LY_SYS[b.id]))).join('')}</div>`:''}
  <p class="ep-n">„თავისუფალ სექციაში“ და ბანერზე ელემენტებს ნებისმიერ ადგილას გადაიტან. ჩვეულებრივ სექციაში ისინი ერთმანეთის ქვეშ ლაგდება, ღილაკები კი გვერდიგვერდ.</p>`;return}
 if(panel==='secs'){if(pg!=='#top'){L.innerHTML=head('სექციები')+'<p class="ep-n">სექციების რიგი იცვლება მთავარ გვერდზე.</p><button type="button" class="ep-b" data-x2="gohome">მთავარ გვერდზე გადასვლა</button>';return}
  L.innerHTML=head('სექციები')+'<p class="ep-n">დააჭირე სექციას მის მოსანიშნად. ისრებით შეცვალე რიგი. თვალის ხატულა მალავს სექციას მხოლოდ ამ ეკრანის ზომაზე ('+DEV[dev][1]+').</p><ol class="esl">'+
  vis0().map((b,i,V)=>{const hd=!!mv(b.st,'hide'),on=sel&&sel.t==='blk'&&sel.b===b.id;const sub=b.id==='bans'?`<ul class="esl-s">${D.bans.map((x,j)=>`<li class="${sel&&sel.b===x.id?'on':''}"><button type="button" class="esl-n" data-sban="${x.id}">${ic('ban')}<span>ბანერი ${j+1}${x.on?'':' (გამორთული)'}</span></button><button type="button" class="esl-i" data-bon="${x.id}" title="${x.on?'გამორთვა':'ჩართვა'}">${ic(x.on?'eye':'eyeoff')}</button></li>`).join('')}<li><button type="button" class="esl-n esl-add" data-sec="ban">${ic('plus')}<span>ბანერის დამატება</span></button></li></ul>`:'';
   return `<li class="${on?'on':''}${hd?' hd':''}"><div class="esl-r"><button type="button" class="esl-n" data-sb="${b.id}">${ic(b.k==='sys'?'sys':b.k==='vt'?'vt':b.k==='ct'?'ct':b.k==='sq'?'sq':b.k==='gl'?'gl':b.k==='dv'?'dv':b.k==='cv'?'cv':b.v==='hero'?'hero':'sec')}<span>${H(blkName(b))}</span></button>
   <button type="button" class="esl-i" data-su="${b.id}" ${i?'':'disabled'} aria-label="ზემოთ">${ic('up')}</button><button type="button" class="esl-i" data-sd="${b.id}" ${i<V.length-1?'':'disabled'} aria-label="ქვემოთ">${ic('dn')}</button>
   <button type="button" class="esl-i" data-sh="${b.id}" title="${hd?'გამოჩენა':'დამალვა'} (${DEV[dev][1]})" aria-label="${hd?'გამოჩენა':'დამალვა'}">${ic(hd?'eyeoff':'eye')}</button></div>${sub}</li>`}).join('')+'</ol>'+
  `<button type="button" class="ep-b" data-p2="add">${ic('plus')} სექციის დამატება</button>`;return}
 if(panel==='menu'){L.innerHTML=head('მთავარი მენიუ')+menuHtml();return}
 if(panel==='ds'){L.innerHTML=head('დიზაინი')+dsHtml();return}}
function menuHtml(){const N=D.layout.nav||(D.layout.nav=[]);
 return '<p class="ep-n">მენიუ ჩანს საიტის თავში, ტელეფონის მენიუში და ქვედა ნაწილში.</p><div class="enl">'+N.map((n,i)=>`<div class="enr" data-n="${n.id}"><input type="text" maxlength="40" value="${H(n.t)}" data-nt="${n.id}" aria-label="პუნქტის სახელი"><select data-nl="${n.id}" aria-label="სად გადავიდეს">${linkOpts(n.link,false)}</select>
  <div class="enr-b"><button type="button" class="esl-i" data-nu="${n.id}" ${i?'':'disabled'} aria-label="ზემოთ">${ic('up')}</button><button type="button" class="esl-i" data-nd="${n.id}" ${i<N.length-1?'':'disabled'} aria-label="ქვემოთ">${ic('dn')}</button><button type="button" class="esl-i dng" data-nx="${n.id}" aria-label="წაშლა">${ic('del')}</button></div></div>`).join('')+'</div>'+
  (N.length<12?`<button type="button" class="ep-b" data-x2="navadd">${ic('plus')} პუნქტის დამატება</button>`:'')}
function linkOpts(v,none){const o=[];if(none)o.push(['','— ბმულის გარეშე —']);PAGES.forEach(([h,n])=>o.push([h,n]));
 catTree().forEach(c=>o.push(['#cat/'+c.id,'კატეგორია: '+catPath(c)]));vis0().forEach(b=>o.push(['#s/'+b.id,'სექცია: '+blkName(b)]));
 const ph=(CONTACT.phone||'').replace(/[^\d+]/g,'');if(ph.length>=3)o.push(['tel:'+ph,'დარეკვა: '+CONTACT.phone]);if(CONTACT.email&&/^[\w.+-]{1,64}@[\w.-]{1,190}$/.test(CONTACT.email))o.push(['mailto:'+CONTACT.email,'ელფოსტა: '+CONTACT.email]);
 const has=!v||o.some(x=>x[0]===v);return o.map(([x,n])=>`<option value="${H(x)}"${x===v?' selected':''}>${H(n)}</option>`).join('')+`<option value="*"${has?'':' selected'}>სხვა ბმული (https://…)</option>`}

/* ---------- inspector ---------- */
function showInsp(){const I=$('edI'),was=I.classList.contains('on');I.classList.toggle('on',!!inspOpen);if(was!==!!inspOpen&&innerWidth>760){fit();redraw()}$('edr').classList.toggle('io',!!inspOpen);const b=document.querySelector('#edr .er-i');if(b)b.classList.toggle('on',!!inspOpen);if(inspOpen&&innerWidth<=760&&panel)openPanel('')}
const fld=(lab,inner,k,st,cls)=>`<div class="ef${cls?' '+cls:''}"><label>${lab}${k&&dev!=='d'&&own(st,k)?' <i class="ef-own" title="მხოლოდ ამ ეკრანის ზომისთვის"></i>':''}</label><div class="ef-in">${inner}</div>${k&&own(st,k)?`<button type="button" class="ef-rs" data-rs="${k}" title="დაბრუნება" aria-label="დაბრუნება">${ic('reset')}</button>`:'<span class="ef-rs0"></span>'}</div>`;
function fNum(st,k,lab,unit,ph){const sp=LY_SP[k],v=mv(st,k),step=k==='lh'?.05:1,pv=v??ph;
 return fld(lab,`<input type="range" min="${sp[0]}" max="${sp[1]}" step="${step}" value="${pv??sp[0]}" data-k="${k}"${v==null?' class="ef-0"':''} aria-label="${lab}"><input type="number" min="${sp[0]}" max="${sp[1]}" step="${step}" value="${v??''}" placeholder="${ph??''}" data-k="${k}" class="ef-n" aria-label="${lab}">${unit?'<em>'+unit+'</em>':''}`,k,st)}
function fCol(st,k,lab,ph){const v=mv(st,k);return fld(lab,`<input type="color" value="${v||ph||'#ffffff'}" data-k="${k}" aria-label="${lab}"><span class="ef-cv">${v?v.toUpperCase():'ავტომატური'}</span>`,k,st,'ef-c')}
function fSeg(st,k,lab,opts){const v=mv(st,k);return fld(lab,`<div class="seg">${opts.map(([x,t])=>`<button type="button" data-k="${k}" data-v="${x}" class="${v!=null&&String(v)===String(x)?'on':''}">${t}</button>`).join('')}</div>`,k,st)}
function fTog(st,k,lab){return fld(lab,`<label class="tg"><input type="checkbox" data-k="${k}"${mv(st,k)?' checked':''}><span></span></label>`,k,st,'ef-t')}
function fSel(st,k,lab,opts){const v=mv(st,k);return fld(lab,`<select data-k="${k}"><option value="">ავტომატური</option>${opts.map(([x,t])=>`<option value="${x}"${String(v)===String(x)?' selected':''}>${t}</option>`).join('')}</select>`,k,st)}
function fBgi(st){const v=mv(st,'bgi');return fld('ფონის სურათი',`<div class="ef-im">${v?`<img src="${H(v)}" alt="">`:'<span class="ef-ph">სურათი არ არის</span>'}<button type="button" class="ef-b" data-up="bgi">${v?'შეცვლა':'ატვირთვა'}</button></div>`,'bgi',st)}
const cIn=(f,lab,v,mx)=>`<div class="ef ef-w"><label>${lab}</label><input type="text" data-f="${f}" maxlength="${mx}" value="${H(v||'')}"></div>`;
const cTa=(f,lab,v,mx)=>`<div class="ef ef-w"><label>${lab}</label><textarea data-f="${f}" maxlength="${mx}" rows="4">${H(v||'')}</textarea></div>`;
const cSel=(f,lab,v,opts)=>`<div class="ef ef-w"><label>${lab}</label><select data-f="${f}">${opts.map(([x,t])=>`<option value="${H(x)}"${String(x)===String(v)?' selected':''}>${H(t)}</option>`).join('')}</select></div>`;
const cSeg=(f,lab,v,opts)=>`<div class="ef ef-w"><label>${lab}</label><div class="seg">${opts.map(([x,t])=>`<button type="button" data-f="${f}" data-v="${x}" class="${String(v)===String(x)?'on':''}">${t}</button>`).join('')}</div></div>`;
function cLink(v,lab){const has=!v||linkOpts(v,true).includes('value="'+H(v)+'" selected');
 return `<div class="ef ef-w"><label>${lab||'ბმული — სად გადავიდეს დაჭერისას'}</label><select data-f="link">${linkOpts(v,true)}</select>${!has||linkX?`<input type="url" data-f="linkx" placeholder="https://…" value="${H(has?'':v)}">`:''}</div>`}
const GO={};
const grp=(t,body,open)=>body?`<details class="eg"${(t in GO?GO[t]:open)?' open':''} data-g="${H(t)}"><summary>${t}</summary><div class="eg-b">${body}</div></details>`:'';
function comp(n,p){try{return n?FW.getComputedStyle(n)[p]:''}catch(e){return ''}}
function hex(c){const m=/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/.exec(c||'');return m&&!(m[4]&&+m[4]<.1)?'#'+[m[1],m[2],m[3]].map(x=>(+x).toString(16).padStart(2,'0')).join(''):''}
function insp(){const I=$('edI');if(!I)return;const s=sel;showInsp();
 const head=t=>`<div class="ei-h"><div><b>${t}</b><span class="ei-d">${ic(DEV[dev][2])} ${DEV[dev][1]}</span></div><button type="button" class="ep-x" data-x2="iclose" aria-label="დახურვა">${ic('x')}</button></div>`;
 if(!s){I.innerHTML=head('პარამეტრები')+`<div class="ei-e"><p><b>დააჭირე ნებისმიერ ელემენტს გვერდზე</b> — ტექსტს, ღილაკს, სურათს, სექციას ან ბანერს.</p><ul>
  <li>ტექსტი: დააჭირე ორჯერ და ჩაწერე ახალი</li><li>გადატანა: ჩაავლე ელემენტს ან ${ic('mv')} ხატულას</li><li>ზომა: გასწიე მონიშვნის კუთხეები</li><li>ცალკე დიზაინი ტელეფონისთვის: ზემოთ აირჩიე ${ic('phone')}</li><li>დამატება: მარცხენა „დამატება“</li></ul>
  <p class="ep-n">ცვლილებები ინახება „შენახვაზე“ დაჭერისას. „უკან“ (Ctrl+Z) აბრუნებს ბოლო ნაბიჯს.</p></div>`;return}
 const st=stH(s)||{},n=node(s),e=elOf(s),cv=onCv(s);let c='',t='',bx='',ly='';
 const txtStyle=(isBtn)=>{const cc=hex(comp(n,'color'));return fCol(st,'c','ტექსტის ფერი',cc)+(e&&e.k==='h'?fCol(st,'c2','გამოკვეთილის ფერი',(hex(comp(n&&n.querySelector('em'),'webkitTextFillColor'))||hex(comp(n&&n.querySelector('em'),'color'))||hex(comp(n&&n.querySelector('em'),'backgroundImage')))):'')+
  fNum(st,'fs','ზომა',cv?'':'px',cv?Math.round((parseFloat(comp(n,'fontSize'))||16)*1000/((n&&n.closest('.cvs')||{}).clientWidth||1000)):Math.round(parseFloat(comp(n,'fontSize'))||16))+
  fSeg(st,'fw','სისქე',[[400,'ჩვეულ.'],[600,'საშუალო'],[800,'მსხვილი']])+fSeg(st,'ff','შრიფტი',[['d','სათაურის'],['s','ტექსტის']])+fTog(st,'it','დახრილი')+
  (isBtn?'':fSeg(st,'ta','სწორება',[['l','მარცხნივ'],['c','შუაში'],['r','მარჯვნივ']])+fNum(st,'lh','სტრიქონის სიმაღლე','',''))+fNum(st,'ls','ასოებს შორის','px','')};
 const bgStyle=(bgi)=>fCol(st,'bg','ფონის ფერი','')+(mv(st,'bg')?fNum(st,'bga','ფონის გამჭვირვალობა','%',0):'')+(bgi?fBgi(st)+(mv(st,'bgi')?fSeg(st,'bgs','სურათის მორგება',[['cover','შევსება'],['contain','მთლიანად']])+fCol(st,'ov','ფერადი ფენა სურათზე','#1c1557')+(mv(st,'ov')?fNum(st,'ova','ფენის სიძლიერე','%',0):''):''):'');
 const frame=()=>fNum(st,'r','კუთხეების მომრგვალება','px',0)+fNum(st,'bw','ჩარჩოს სისქე','px',0)+(mv(st,'bw')?fCol(st,'bc','ჩარჩოს ფერი','#2a2650'):'')+fSeg(st,'sh','ჩრდილი',[[0,'არა'],[1,'მსუბუქი'],[2,'საშუალო'],[3,'ძლიერი']])+fNum(st,'op','გამჭვირვალობა','%',0);
 const flowLy=(w,h)=>(w?fNum(st,'w','სიგანე','%',100):'')+(h?fNum(st,'h','სიმაღლე','px',''):'')+fNum(st,'mt','დაშორება ზემოდან','px','')+fNum(st,'mb','დაშორება ქვემოდან','px','')+(w?fSeg(st,'al','განლაგება',[['l','მარცხნივ'],['c','შუაში'],['r','მარჯვნივ']]):'')+fNum(st,'rot','შებრუნება','°',0);
 const cvLy=(h)=>fNum(st,'x','მარცხნიდან','%','')+fNum(st,'y','ზემოდან','%','')+fNum(st,'cw','სიგანე','%','')+(h?fNum(st,'ch','სიმაღლე','%',''):'')+fNum(st,'rot','შებრუნება','°',0)+fNum(st,'z','ფენა (რომელი ზემოთ)','',0);
 const hide=fld('დამალვა ამ ზომაზე',`<label class="tg"><input type="checkbox" data-k="hide"${mv(st,'hide')?' checked':''}><span></span></label>`,'hide',st,'ef-t');
 if(e){const k=e.k;
  if(k==='h'){c=cIn('t','ტექსტი',e.t,300)+cIn('t2','გამოკვეთილი ნაწილი (სხვა ფერით)',e.t2,200)+cSeg('lvl','მნიშვნელობა',e.lvl,[[1,'H1 მთავარი'],[2,'H2'],[3,'H3']]);t=txtStyle();bx=bgStyle()+fNum(st,'px','შიდა დაშორება გვერდებზე','px','')+fNum(st,'py','შიდა დაშორება ზემოთ/ქვემოთ','px','')+frame();ly=cv?cvLy():flowLy(1)}
  if(k==='p'){c=cTa('t','ტექსტი',e.t,3000)+cSeg('v','სახე',e.v,[['','ჩვეულებრივი'],['lead','შესავალი'],['eyebrow','პატარა წარწერა']]);t=txtStyle();bx=bgStyle()+fNum(st,'px','შიდა დაშორება გვერდებზე','px','')+fNum(st,'py','შიდა დაშორება ზემოთ/ქვემოთ','px','')+frame();ly=cv?cvLy():flowLy(1)}
  if(k==='btn'){c=cIn('t','ღილაკის ტექსტი',e.t,80)+cLink(e.link)+cSel('ic','ხატულა',e.ic||'',[['','ხატულის გარეშე'],...Object.keys(LY_ICN).map(x=>[x,LY_ICN[x]])])+(e.ic?cSeg('ip','ხატულის მხარე',e.ip||'r',[['l','მარცხნივ'],['r','მარჯვნივ']]):'');t=txtStyle(1);bx=bgStyle()+fNum(st,'px','შიდა დაშორება გვერდებზე','px','')+fNum(st,'py','შიდა დაშორება ზემოთ/ქვემოთ','px','')+frame();ly=cv?cvLy():flowLy(1)}
  if(k==='img'){c=`<div class="ef ef-w"><label>სურათი</label><div class="ef-im ef-im2">${e.src?`<img src="${H(e.src)}" alt="">`:'<span class="ef-ph">სურათი არ არის</span>'}<button type="button" class="ef-b pri" data-up="src">${e.src?'სურათის შეცვლა':'სურათის ატვირთვა'}</button></div></div>`+cIn('alt','აღწერა (უსინათლოებისთვის და Google-ისთვის)',e.alt,200)+cLink(e.link);
   bx=fSeg(st,'fit','სურათის მორგება',[['cover','შევსება'],['contain','მთლიანად']])+frame();ly=cv?cvLy(1):flowLy(1,1)}
  if(k==='box'){bx=bgStyle(1)+frame();ly=cvLy(1)}
  if(k==='sp'){ly=fNum(st,'h','სიმაღლე','px',40)}
  if(k==='line'){bx=fCol(st,'c','ხაზის ფერი','#e6e0f4')+fNum(st,'bw','სისქე','px',2)+fNum(st,'op','გამჭვირვალობა','%',0);ly=flowLy(1)}
  if(k==='prod'){c=cSeg('by','რომელი სათამაშოები',e.by,[['pop','პოპულარული'],['new','ახალი'],['sale','ფასდაკლებით'],['cat','კატეგორიიდან']])+(e.by==='cat'?`<div class="ef ef-w"><label>კატეგორია</label><select data-f="cat"><option value="">აირჩიე…</option>${catTree().map(x=>`<option value="${H(x.id)}"${x.id===e.cat?' selected':''}>${H(catPath(x))}</option>`).join('')}</select></div>`:'')+
   `<div class="ef ef-w"><label>რამდენი (1–24)</label><input type="number" min="1" max="24" data-f="n" value="${e.n}"></div>`;ly=fNum(st,'mt','დაშორება ზემოდან','px','')+fNum(st,'mb','დაშორება ქვემოდან','px','')}
  I.innerHTML=head(KN[k])+(c?`<div class="ec-c">${c}</div>`:'')+(k==='btn'?grp('დიზაინი',cSeg('v','საიტის სტილი',e.v,Object.keys(LY_ROLE).map(r=>[r,LY_ROLE[r].replace(/ \(.*\)/,'')]))+zUI(e.z||null,e.v,false),1):'')+grp('ტექსტი',t,k!=='btn')+grp(k==='img'?'სურათის სტილი':'ფონი და ჩარჩო',bx,k==='img'||k==='box'||k==='line')+grp(cv?'პოზიცია და ზომა':'განლაგება',ly,k==='sp'||!t&&!bx)+`<div class="ec-c">${hide}</div>`+delBtn();return}
 const qb=sqOfS(s);if(qb){I.innerHTML=head(KN.sq)+sqInsp(qb,st,bgStyle,hide);return}
 const gb=glOfS(s);if(gb){I.innerHTML=head(KN.gl)+glInsp(gb,st,bgStyle,hide);return}
 const db=dvOfS(s);if(db){I.innerHTML=head(KN.dv)+dvInsp(db,st,bgStyle,hide);return}
 if(SZK[s.t]){I.innerHTML=head(KN[s.t])+zsInsp(SZK[s.t]);return}
 if(s.t==='rs'){I.innerHTML=head(KN.rs)+rsInsp();return}
 const kb=ctOf(s);if(kb){I.innerHTML=head(KN.ct)+ktInsp(kb,st,bgStyle,hide);return}
 if(s.t==='rk'){const z=D.layout.ds&&D.layout.ds.cat||null;I.innerHTML=head(KN.rk)+`<div class="ec-c"><p class="ep-n">ეს სტილი ეხება „კატეგორიების“ გვერდს. მთავარ გვერდზე კატეგორიებს დაამატებ მარცხენა „დამატებიდან“ → „კატეგორიები“.</p>${czTiles(z,true)}${czOpts(z)}${czMy(z,true)}</div>`;return}
 const vb=vtOf(s);if(vb){const pk=I.querySelector('.vpk-l'),pkT=pk?pk.scrollTop:0;I.innerHTML=head(KN.vt)+vtInsp(vb,st,bgStyle,hide);const pk2=I.querySelector('.vpk-l');if(pk2)pk2.scrollTop=pkT;return}
 if(s.t==='rc'){I.innerHTML=head(KN.rc)+`<div class="ec-c">${cdUI(D.layout.ds&&D.layout.ds.card||null,true)}</div>`;return}
 if(s.t==='blk'){const b=blk(s.b);if(!b){I.innerHTML=head('');return}
  if(b.k==='sys'){I.innerHTML=head(LY_SYS[b.id])+`<p class="ep-n ei-p">ეს სექცია საიტის ჩაშენებული ნაწილია (${H(LY_SYS[b.id])}). მისი შიგთავსი ავტომატურია, მაგრამ შეგიძლია შეცვალო ფონი, დაშორებები, რიგი, დამალო ან წაშალო. სათაურებს დააჭირე ორჯერ ტექსტის შესაცვლელად.</p>`+
   grp('ფონი',bgStyle(1)+fNum(st,'r','კუთხეების მომრგვალება','px',0),1)+grp('დაშორებები',fNum(st,'mt','დაშორება ზემოდან','px','')+fNum(st,'pt','შიდა დაშორება ზემოთ','px','')+fNum(st,'pb','შიდა დაშორება ქვემოთ','px',''),1)+
   (b.id==='bans'?grp('ბანერების განლაგება',fSeg(st,'cols','სვეტები',[[1,'1'],[2,'2'],[3,'3']])+`<button type="button" class="ep-b" data-sec="ban">${ic('plus')} ბანერის დამატება</button>`,1):'')+`<div class="ec-c">${hide}</div><div class="ec-c ec-d"><button type="button" class="ep-b dng" data-a2="del">${ic('del')} სექციის წაშლა</button></div>`;return}
  if(b.k==='cv'){I.innerHTML=head(KN.cv)+grp('ფონი',fSel(st,'ar','პროპორცია (სიგანე/სიმაღლე)',LY_AR.map(x=>[x,x.replace('/',' : ')]))+bgStyle(1)+fNum(st,'r','კუთხეების მომრგვალება','px',24)+fSeg(st,'sh','ჩრდილი',[[0,'არა'],[1,'მსუბუქი'],[2,'საშუალო'],[3,'ძლიერი']]),1)+
   `<div class="ec-c"><button type="button" class="ep-b" data-p2="add">${ic('plus')} ტექსტის, ღილაკის ან სურათის დამატება</button>${hide}</div>`+delBtn();return}
  I.innerHTML=head(b.v==='hero'?KN.hero:KN.sec)+grp('ფონი',fTog(st,'full','ფონი ეკრანის მთელ სიგანეზე')+bgStyle(1)+fNum(st,'r','კუთხეების მომრგვალება','px',0)+fSeg(st,'sh','ჩრდილი',[[0,'არა'],[1,'მსუბუქი'],[2,'საშუალო'],[3,'ძლიერი']]),1)+
   grp('შიგთავსი',fSeg(st,'jc','სწორება',[['l','მარცხნივ'],['c','შუაში'],['r','მარჯვნივ']])+fCol(st,'c','ტექსტის ფერი','')+fNum(st,'gap','ელემენტებს შორის','px',16)+fSeg(st,'ai','ერთ რიგში მდგომების სწორება',[['t','ზემოთ'],['c','შუაში'],['b','ქვემოთ']]),1)+
   grp('დაშორებები და სიმაღლე',fNum(st,'mt','დაშორება წინა სექციიდან','px','')+fNum(st,'pt','შიდა დაშორება ზემოთ','px','')+fNum(st,'pb','შიდა დაშორება ქვემოთ','px','')+fNum(st,'h','მინიმალური სიმაღლე','px',''),0)+
   `<div class="ec-c"><button type="button" class="ep-b" data-p2="add">${ic('plus')} ელემენტის დამატება</button>${hide}</div>`+delBtn();return}
 if(s.t==='ban'){const b=ban(s.b);if(!b){I.innerHTML=head('');return}
  const top=`<div class="ec-c"><div class="ef ef-t"><label>ჩართულია</label><div class="ef-in"><label class="tg"><input type="checkbox" data-f="on"${b.on?' checked':''}><span></span></label></div><span class="ef-rs0"></span></div>${cLink(b.link,'მთელი ბანერის ბმული')}</div>`;
  if(!b.cv){I.innerHTML=head(KN.ban)+top+`<div class="ec-c"><p class="ep-n">ეს ბანერი ერთი სურათია. გადაიყვანე „თავისუფალ შიგთავსზე“, რომ მასზე ტექსტები, ღილაკები და სურათები დაამატო და გადაადგილო. სურათი ფონად დარჩება.</p><button type="button" class="ep-b pri" data-x2="tocv">თავისუფალ შიგთავსზე გადაყვანა</button></div>`+delBtn();return}
  I.innerHTML=head(KN.ban)+top+grp('ფონი',fSel(st,'ar','პროპორცია (სიგანე/სიმაღლე)',LY_AR.map(x=>[x,x.replace('/',' : ')]))+bgStyle(1)+fNum(st,'r','კუთხეების მომრგვალება','px',0),1)+
   `<div class="ec-c"><button type="button" class="ep-b" data-p2="add">${ic('plus')} ტექსტის, ღილაკის ან სურათის დამატება</button></div>`+delBtn();return}
 if(s.t==='tx'){const o=D.texts[s.k]||{},v=typeof o.t==='string'?o.t:FW&&FW.ED?FW.ED.txd(s.k):'';
  I.innerHTML=head(KN.tx)+`<div class="ec-c">${(v||'').length>60?cTa('tt','ტექსტი',v,1000):cIn('tt','ტექსტი',v,1000)}${typeof o.t==='string'?'<button type="button" class="ep-b" data-x2="txdef">საწყისი ტექსტის დაბრუნება</button>':''}</div>`+
   grp('ტექსტი',txtStyle(),1)+grp('ფონი და ჩარჩო',bgStyle()+fNum(st,'px','შიდა დაშორება გვერდებზე','px','')+fNum(st,'py','შიდა დაშორება ზემოთ/ქვემოთ','px','')+frame(),0)+grp('განლაგება',fNum(st,'mt','დაშორება ზემოდან','px','')+fNum(st,'mb','დაშორება ქვემოდან','px','')+fNum(st,'rot','შებრუნება','°',0),0)+`<div class="ec-c">${hide}</div>`;return}
 if(s.t==='nav'){I.innerHTML=head(KN.nav)+`<div class="ec-c">${menuHtml()}</div>`;return}
 if(s.t==='rb'){const o=s.k?D.texts[s.k]||{}:null,v=s.k?(typeof o.t==='string'?o.t:FW&&FW.ED?FW.ED.txd(s.k):''):'';
  const vb=s.vb?blk(s.vb):null,vv=vb?(typeof vb[s.vk]==='string'&&vb[s.vk]?vb[s.vk]:((FD&&FD.querySelector('.vt[data-vt="'+s.vb+'"] [data-vtp="'+s.vk+'"]')||{}).textContent||'')):'';
  I.innerHTML=head('ღილაკი — '+LY_ROLE[s.r])+(s.k?`<div class="ec-c">${cIn('tt','ტექსტი',v,1000)}</div>`:'')+(vb?`<div class="ec-c">${cIn('vtx','ტექსტი',vv,60)}<p class="ep-n">ეს ღილაკი ვიტრინის ნაწილია. დიზაინი ცვლის საიტის ყველა ამ ტიპის ღილაკს.</p></div>`:'')+`<div class="ec-c">${zUI((D.layout.ds&&D.layout.ds.btn||{})[s.r]||null,s.r,true)}</div>`;return}
 if(s.t==='pg'){const v=D.pgb[s.k];I.innerHTML=head(PGD[s.k][1]+' — ზედა სურათი')+`<div class="ec-c"><div class="ef ef-w"><div class="ef-im ef-im2">${v?`<img src="${H(v)}" alt="">`:'<span class="ef-ph">საწყისი სურათი</span>'}<button type="button" class="ef-b pri" data-a2="img">სურათის შეცვლა</button></div></div>${v?'<button type="button" class="ep-b" data-a2="rs">საწყისი სურათის დაბრუნება</button>':''}</div>`;return}
 I.innerHTML=head('')}
const delBtn=()=>`<div class="ec-c ec-d"><button type="button" class="ep-b dng" data-a2="dup">${ic('dup')} დუბლირება</button><button type="button" class="ep-b dng" data-a2="del">${ic('del')} წაშლა</button></div>`;

/* ---------- designs: 10 looks, colours, saved styles ---------- */
function setPrev(id,css){let t=document.getElementById(id);if(!t){t=document.createElement('style');t.id=id;document.head.appendChild(t)}if(t.textContent!==css)t.textContent=css}
function zPrevCss(cur,role){let css='';for(let p=1;p<=10;p++)css+=lyBtnCss('.zp'+p+' .b',{...(cur||{}),p,s:'s'},role);setPrev('edzs',css)}
function eachBtn(f){D.layout.home.forEach(b=>(b.els||[]).forEach(e=>{if(e.k==='btn')f(e)}));D.bans.forEach(b=>{if(b.cv)b.cv.els.forEach(e=>{if(e.k==='btn')f(e)})})}
const zRole=()=>sel&&sel.t==='rb'?sel.r:(elOf(sel)||{}).v||'gold';
function zGet(make){const s=sel;if(!s)return null;
 if(s.t==='rb'){if(!make)return (D.layout.ds&&D.layout.ds.btn||{})[s.r]||null;const ds=D.layout.ds=D.layout.ds||{},b=ds.btn=ds.btn||{};if(!b[s.r])b[s.r]={p:1};return b[s.r]}
 const e=elOf(s);if(!e||e.k!=='btn')return null;if(!e.z&&make){const rz=(D.layout.ds&&D.layout.ds.btn||{})[e.v];e.z=rz?clone(rz):{p:1}}return e.z||null}
function zSet(z){const s=sel;if(s.t==='rb'){if(z.p>8)z.p=3;const ds=D.layout.ds=D.layout.ds||{};(ds.btn=ds.btn||{})[s.r]=z;return}const e=elOf(s);if(e)e.z=z}
function zDel(){const s=sel;if(s.t==='rb'){const ds=D.layout.ds;if(ds&&ds.btn){delete ds.btn[s.r];if(!Object.keys(ds.btn).length)delete ds.btn}return}const e=elOf(s);if(e)delete e.z}
function zCol(z,k,lab,role){const v=z[k],auto=lyBtnCol(z,role)[k];return `<div class="ef ef-c"><label>${lab}</label><div class="ef-in"><input type="color" value="${v||auto}" data-z="${k}" aria-label="${lab}"><span class="ef-cv">${v?v.toUpperCase():'ავტომატური'}</span></div>${v?`<button type="button" class="ef-rs" data-zr="${k}" title="დაბრუნება" aria-label="დაბრუნება">${ic('reset')}</button>`:'<span class="ef-rs0"></span>'}</div>`}
function zSeg(z,k,lab,opts){return `<div class="ef"><label>${lab}</label><div class="ef-in"><div class="seg">${opts.map(([v,t])=>`<button type="button" data-zk="${k}" data-zv="${v}" class="${z[k]!=null&&String(z[k])===String(v)?'on':''}">${t}</button>`).join('')}</div></div>${z[k]!=null?`<button type="button" class="ef-rs" data-zr="${k}" title="დაბრუნება" aria-label="დაბრუნება">${ic('reset')}</button>`:'<span class="ef-rs0"></span>'}</div>`}
/* the design part of a button's settings: 10 looks + colours/shape/size/hover + saved styles */
function zUI(z,role,forRole){const ds=D.layout.ds||{},cur=z,txt='ღილაკი';zPrevCss(cur,role);
 let h=forRole?`<p class="ep-n">ეს სტილი ეხება საიტის ყველა „${LY_ROLE[role]}“ ღილაკს — „კალათაში დამატებას“, „მეტის ნახვას“ და სხვებს, ასევე რედაქტორის ღილაკებს, რომლებსაც საკუთარი დიზაინი არ აქვთ.</p>`:'';
 h+=`<div class="zl">${forRole?'აირჩიე დიზაინი':'აირჩიე ამ ღილაკის დიზაინი'}</div><div class="zg"><button type="button" class="zt zt0${!cur?' on':''}" data-zp="0"><span class="zt-v">${ic(forRole?'reset':'link')}</span><small>${forRole?'საწყისი':'საიტის სტილით'}</small></button>`;
 for(let p=1;p<=(forRole?8:10);p++)h+=`<button type="button" class="zt${cur&&cur.p===p?' on':''}" data-zp="${p}" title="${LY_BTN[p-1]}"><span class="zt-v zp${p}"><span class="b">${p>=9?'<span class="bi">'+lyIco('arr')+'</span>':''}${p===10?'':'<span>'+txt+'</span>'}</span></span><small>${LY_BTN[p-1]}</small></button>`;
 h+='</div>';
 if(cur){const pp=cur.p;h+=`<div class="zf">`+zCol(cur,'c1','მთავარი ფერი',role)+(pp===2||pp===6||pp===7?'':zCol(cur,'c2',pp===4?'გრადიენტის მეორე ფერი':pp===9?'ხატულის ფონი':pp===8?'ხაზის ფერი':'ჩრდილის ფერი',role))+(pp===10?'':zCol(cur,'c3','ტექსტის ფერი',role))+
  zSeg(cur,'r','ფორმა',[[0,'კუთხე'],[6,'ოდნავ'],[12,'მრგვ.'],[20,'მეტად'],[99,'კაფსულა']])+zSeg(cur,'s','ზომა',[['s','პატარა'],['m','საშუალო'],['l','დიდი']])+
  zSeg(cur,'hv','მაუსის მიტანისას',Object.entries(LY_HV))+(pp===10?'':zSeg(cur,'fw','ასოების სისქე',[[400,'ჩვეულ.'],[600,'საშუალო'],[800,'მსხვილი']])+
  `<div class="ef ef-t"><label>დიდი ასოებით (ლათინურისთვის)</label><div class="ef-in"><label class="tg"><input type="checkbox" data-z="up"${cur.up?' checked':''}><span></span></label></div><span class="ef-rs0"></span></div>`)+'</div>'}
 const my=(ds.my||[]).filter(m=>m.k==='btn');
 h+=`<div class="zm"><div class="zl">${ic('star')} ჩემი სტილები</div>${my.length?`<div class="zm-l">${my.map(m=>`<button type="button" class="zm-c" data-zm="${m.id}" title="გამოყენება">${H(m.n)}</button>`).join('')}</div>`:'<p class="ep-n">აქ გამოჩნდება შენ მიერ შენახული სტილები.</p>'}`+
  (cur?`<div class="zm-s"><input type="text" maxlength="40" placeholder="ახალი სტილის სახელი" data-zn aria-label="სტილის სახელი"><button type="button" class="ef-b" data-zsave="1">შენახვა</button></div>`:'')+'</div>';
 if(!forRole&&cur)h+=`<button type="button" class="ep-b" data-zall="1">${ic('dup')} ეს დიზაინი ყველა „${LY_ROLE[role].replace(/ \(.*\)/,'')}“ ღილაკს</button>`;
 return h}
/* the design panel (left rail → დიზაინი) */
function dsHtml(){const ds=D.layout.ds||{},my=ds.my||[];let css='';Object.keys(LY_ROLE).forEach(r=>{if(ds.btn&&ds.btn[r])css+=lyBtnCss('.zr-'+r+' .b',{...ds.btn[r],s:'s'},r)});setPrev('edzr',css);
 return `<p class="ep-n">აქ იცვლება საიტის საერთო სტილები. ცალკეული ელემენტის დიზაინს შეცვლი მასზე დაჭერით.</p>
 <h4>საიტის ღილაკები</h4><div class="zr">${Object.keys(LY_ROLE).map(r=>`<button type="button" class="zr-i${sel&&sel.t==='rb'&&sel.r===r?' on':''}" data-zrole="${r}"><span class="zt-v zr-${r}"><span class="b b-${r}">ღილაკი</span></span><span class="zr-t"><b>${LY_ROLE[r]}</b><small>${ds.btn&&ds.btn[r]?LY_BTN[ds.btn[r].p-1]:'საწყისი დიზაინი'}</small></span></button>`).join('')}</div>
 <h4>პროდუქტის ბარათები</h4><button type="button" class="zr-i cds${sel&&sel.t==='rc'?' on':''}" data-cdsite="1"><span class="zt-v cdv" style="${lyCdVars(ds.card,true)}"><span class="cdw">${cdPrev(ds.card||null)}</span></span><span class="zr-t"><b>ყველა ბარათი საიტზე</b><small>${ds.card?CD_N[ds.card.p-1]:'საწყისი დიზაინი'}</small></span></button>
 <h4>ძებნა</h4><button type="button" class="zr-i${sel&&sel.t==='rs'?' on':''}" data-rssite="1"><span class="zt-v vl-v">${sqIco(0)}</span><span class="zr-t"><b>ძებნის სისტემა</b><small>სად ეძებს, სინონიმები, ზედა მენიუ</small></span></button>
 <h4>კატეგორიები</h4><button type="button" class="zr-i${sel&&sel.t==='rk'?' on':''}" data-czsite="1"><span class="zt-v vl-v">${czIco(((ds.cat||{}).p||4)-1)}</span><span class="zr-t"><b>„კატეგორიების“ გვერდი</b><small>${ds.cat?CZ_N[ds.cat.p-1]:'საწყისი (სია)'}</small></span></button>
 <h4>საიტის ნაწილები</h4>${zsRows()}
 <h4>${ic('star')} ჩემი სტილები</h4>${my.length?`<div class="zml">${my.map(m=>`<div class="zml-r"><span>${H(m.n)}<small>${m.k==='card'?'ბარათი · '+CD_N[m.z.p-1]:m.k==='cat'?'კატეგორიები · '+CZ_N[m.z.p-1]:m.k==='sq'?'ძებნა · '+SQ_N[m.z.p-1]:m.k==='gl'?'გალერეა · '+GL_N[m.z.p-1]:ZT[m.k]?ZT[m.k]+' · '+ZN[m.k][m.z.p-1]:'ღილაკი · '+LY_BTN[m.z.p-1]}</small></span><button type="button" class="esl-i dng" data-zmd="${m.id}" title="წაშლა" aria-label="წაშლა">${ic('del')}</button></div>`).join('')}</div>`:'<p class="ep-n">ჯერ ცარიელია. მონიშნე ღილაკი, შეცვალე დიზაინი და დააჭირე „შენახვას“ — სტილი აქ გამოჩნდება და სხვა ღილაკებზეც გამოიყენებ.</p>'}
 <h4>${ic('code')} საკუთარი CSS <small>გამოცდილი მომხმარებლისთვის</small></h4><p class="ep-n">CSS მოქმედებს მთელ საიტზე, ადმინის გარდა. თუ რამე გაფუჭდა, გახსენი საიტი ასე: <b>…/index.html?safe=1</b> — საკუთარი CSS გაითიშება და აქ გაასწორებ.</p>
 <textarea class="zcss" data-zcss rows="9" spellcheck="false" placeholder=".pc h3 { letter-spacing: .02em }" aria-label="საკუთარი CSS">${H(D.layout.css||'')}</textarea><button type="button" class="ep-b pri" data-zcssok="1">CSS-ის გამოყენება</button>`}

/* ---------- vitrines: settings ---------- */
let pkQ='';
/* small pictures of the 10 layouts */
function vlIco(i){const R=(x,y,w,h,o)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.4"${o?` opacity="${o}"`:''}/>`,g=(a,b2)=>{let r='';for(let y=0;y<a;y++)for(let x=0;x<b2;x++)r+=R(2+x*(20/b2),3+y*(18/a),20/b2-1.6,18/a-1.6);return r};
 const S=[g(2,2),R(0,6,5,12,.4)+R(6.5,5,11,14)+R(19,6,5,12,.4)+R(9,20.5,6,1.5,.6),R(2,3,6,5)+R(10,4.5,12,2,.55)+R(2,10,6,5)+R(10,11.5,12,2,.55)+R(2,17,6,5)+R(10,18.5,12,2,.55),
  R(2,2,6,10)+R(2,13.5,6,8.5,.6)+R(9,2,6,6,.6)+R(9,9.5,6,12.5)+R(16,2,6,12)+R(16,15.5,6,6.5,.6),R(2,3,11,18)+R(14.5,3,7.5,8.2,.6)+R(14.5,12.8,7.5,8.2,.6),
  R(2,2.5,6,2.5)+R(9.5,2.5,5,2.5,.4)+R(16,2.5,6,2.5,.4)+R(2,7,9.2,6.5)+R(12.8,7,9.2,6.5)+R(2,15.3,9.2,6.5,.6)+R(12.8,15.3,9.2,6.5,.6),R(2,3,6,18,.4)+R(9.5,3,5.6,8.2)+R(16.4,3,5.6,8.2)+R(9.5,12.8,5.6,8.2)+R(16.4,12.8,5.6,8.2),
  R(-2,7,6,10,.4)+R(5,7,6,10)+R(12,7,6,10)+R(19,7,6,10,.4)+'<path d="M4 20.5h16M17 19l3 1.5-3 1.5" fill="none" stroke="currentColor" stroke-width="1.2"/>',g(3,4),
  R(2,3,12,18)+R(15.5,3,6.5,5.2,.6)+R(15.5,9.4,6.5,5.2,.6)+R(15.5,15.8,6.5,5.2,.6)+'<circle cx="8" cy="7" r="2.6" fill="#fff"/>'];
 return '<svg viewBox="0 0 24 24" aria-hidden="true">'+S[i]+'</svg>'}
function setVt(k,v){const b=vtOf(sel);if(!b)return;
 if(['lay','n','c','ct','cm','ap','sp'].includes(k))v=v===''||v==null?undefined:+v;if(k==='pmin'||k==='pmax')v=v===''||v==null?undefined:+v;
 if(v===undefined||v==='')delete b[k];else b[k]=v;
 if(k==='lay'){delete b.c;delete b.ct;delete b.cm}
 if(k==='by'){if(v==='pick'&&!b.ids)b.sort='my';else if(b.sort==='my'&&v!=='pick'&&v!=='new')b.sort='pop';if(v==='cat'&&!(b.cats&&b.cats.length)&&CATS[0])b.cats=[CATS[0].id];if(v==='age'&&!b.age)b.age=VT_AGE[0];
  if(v==='brand'&&!b.brand){const x=P.map(p=>(p.brand||'').trim()).find(Boolean);if(x)b.brand=x}}
 vtPut(b)}
function vtInsp(b,st,bgStyle,hide){const L=b.lay,ck=dev==='m'?'cm':dev==='t'?'ct':'c',cmax=dev==='m'?3:dev==='t'?4:6,cdef=VT_COL[L][dev==='m'?2:dev==='t'?1:0];
 const seg=(k,lab,v,opts)=>`<div class="ef ef-w"><label>${lab}</label><div class="seg">${opts.map(([x,t])=>`<button type="button" data-vf="${k}" data-vv="${x}" class="${String(v)===String(x)?'on':''}">${t}</button>`).join('')}</div></div>`;
 const tog=(k,lab)=>`<div class="ef ef-t"><label>${lab}</label><div class="ef-in"><label class="tg"><input type="checkbox" data-vff="${k}"${b[k]?' checked':''}><span></span></label></div><span class="ef-rs0"></span></div>`;
 const inp=(k,lab,v,mx,ph)=>`<div class="ef ef-w"><label>${lab}</label><input type="text" data-vf="${k}" maxlength="${mx}" value="${H(v||'')}" placeholder="${H(ph||'')}"></div>`;
 let lay=`<div class="zg vlg">${VT_LAY.map((n,i)=>`<button type="button" class="zt${L===i+1?' on':''}" data-vf="lay" data-vv="${i+1}" title="${n}"><span class="zt-v vl-v">${vlIco(i)}</span><small>${n}</small></button>`).join('')}</div>`;
 if(![8,10].includes(L)){const o=[];for(let c=1;c<=cmax;c++)o.push([c,String(c)]);lay+=seg(ck,(L===2?'ერთ ეკრანზე ჩანს':'სვეტები')+' — '+DEV[dev][1],b[ck]||cdef,o)+`<p class="ep-n">სვეტების რაოდენობა ცალკეა კომპიუტერზე, პლანშეტზე და ტელეფონზე — ზემოთ შეცვალე ეკრანი.</p>`}
 if(L===2)lay+=seg('ap','ავტომატური გადაფურცვლა',b.ap||0,[[0,'არა'],[3,'3 წამი'],[5,'5 წამი'],[8,'8 წამი']]);
 if(L===8)lay+=seg('sp','სიჩქარე',b.sp||2,[[1,'ნელა'],[2,'საშუალო'],[3,'სწრაფად']]);
 if(L===10)lay+=inp('dl','წარწერა',b.dl,40,'დღის შეთავაზება')+`<div class="ef ef-w"><label>შეთავაზების ბოლო დღე</label><input type="date" data-vf="end" value="${H(b.end||'')}"></div><p class="ep-n">თარიღის გარეშე ათვლა ყოველდღე შუაღამემდე მიდის. პირველი სათამაშო დიდად ჩანს, შემდეგი ოთხი — გვერდით.</p>`;
 let pr=`<div class="ef ef-w"><label>რომელი სათამაშოები</label><select data-vf="by">${Object.keys(VT_BY).map(k=>`<option value="${k}"${b.by===k?' selected':''}>${VT_BY[k]}</option>`).join('')}</select></div>`;
 if(b.by==='cat')pr+=`<div class="ef ef-w"><label>კატეგორიები (შეიძლება რამდენიმე)</label><div class="vcl">${catTree().map(c=>`<button type="button" class="vc${(b.cats||[]).includes(c.id)?' on':''}" data-vcat="${H(c.id)}">${c.par?'↳ ':''}${H(c.name)}</button>`).join('')}</div></div>`;
 if(b.by==='age')pr+=seg('age','ასაკი',b.age,VT_AGE.map(a=>[a,a+' წელი']));
 if(b.by==='price')pr+=`<div class="ef ef-w"><label>ფასი (${H(CONTACT.cur)})</label><div class="vpr"><input type="number" min="0" data-vf="pmin" value="${b.pmin??''}" placeholder="დან" aria-label="ფასი დან"><span>—</span><input type="number" min="0" data-vf="pmax" value="${b.pmax??''}" placeholder="მდე" aria-label="ფასი მდე"></div></div>`;
 if(b.by==='brand'){const br=[...new Set(P.map(p=>(p.brand||'').trim()).filter(Boolean))].sort((a,c)=>a.localeCompare(c));pr+=`<div class="ef ef-w"><label>ბრენდი</label><select data-vf="brand">${br.map(x=>`<option${x===b.brand?' selected':''}>${H(x)}</option>`).join('')}</select></div>`}
 if(b.by==='pick')pr+=pickUI(b);
 pr+=`<div class="ef ef-w"><label>${L===10?'რამდენი (1 დიდი და 4-მდე პატარა)':L===2||L===8?'რამდენი':b.more==='pages'?'რამდენი ერთ გვერდზე':'რამდენი ჩანს თავიდან'}</label><input type="number" min="1" max="60" data-vf="n" value="${b.n}"></div>`;
 pr+=`<div class="ef ef-w"><label>დალაგება</label><select data-vf="sort">${Object.keys(VT_SORT).map(k=>`<option value="${k}"${b.sort===k?' selected':''}>${k==='my'&&b.by==='pick'?'როგორც ავირჩიე':VT_SORT[k]}</option>`).join('')}</select></div>`;
 const cnt=typeof vtSrc==='function'?vtSrc(b).length:0;pr+=`<p class="ep-n vt-nn">${cnt?'ამ ვიტრინაში ახლა '+cnt+' სათამაშოა.':'ამ არჩევანით სათამაშო არ მოიძებნა.'}</p>`;
 const tx=inp('t','სათაური',b.t,120,'სათაურის გარეშე')+inp('s','ქვესათაური',b.s,240,'')+tog('cnt','რაოდენობის ჩვენება („24 სათამაშო“)')+inp('al','ბმული სათაურის გვერდით',b.al,40,'მაგ. ყველა სიახლე')+(b.al?`<div class="ef ef-w"><label>სად გადავიდეს</label><select data-vf="ah">${linkOpts(b.ah||'',true)}</select></div>`:'')+'<p class="ep-n">ტექსტები გვერდზეც იცვლება — დააჭირე ორჯერ.</p>';
 let fl='';
 if(![2,8,10].includes(L)){
  fl+=L===7?'<p class="ep-n">კატალოგს ფილტრები გვერდით აქვს: კატეგორია, ასაკი, ფასი და ფასდაკლება.</p>':(L===6?'':tog('fc','კატეგორიების ღილაკები')+(b.fc?tog('fsl','„აქციების“ ღილაკი'):''))+tog('fs','დალაგების არჩევა')+tog('fa','ასაკის არჩევა');
  fl+=seg('more','სათამაშოების ქვემოთ',b.more,Object.entries(VT_MORE));
  if(b.more==='more'||b.more==='link')fl+=inp('mt','ღილაკის ტექსტი',b.mt,40,b.more==='more'?'მეტის ნახვა':'ყველას ნახვა');
  if(b.more==='link')fl+=`<div class="ef ef-w"><label>ღილაკის ბმული</label><select data-vf="ah">${linkOpts(b.ah||'',true)}</select></div>`}
 const look=bgStyle(1)+fNum(st,'r','კუთხეების მომრგვალება','px',0)+fNum(st,'mt','დაშორება ზემოდან','px','')+fNum(st,'pt','შიდა დაშორება ზემოთ','px','')+fNum(st,'pb','შიდა დაშორება ქვემოთ','px','');
 return grp('განლაგება',lay,1)+grp('სათამაშოები',pr,1)+grp('სათაური და ბმული',tx,0)+(fl?grp('ფილტრები და ღილაკები',fl,0):'')+grp('ბარათების დიზაინი',cdUI(b.cd||null,false),0)+grp('ფონი და დაშორებები',look,0)+
  `<div class="ec-c">${hide}</div><div class="ec-c ec-d"><button type="button" class="ep-b dng" data-a2="dupv">${ic('dup')} დუბლირება</button><button type="button" class="ep-b dng" data-a2="delv">${ic('del')} წაშლა</button></div>`}
/* hand-picked products: the chosen ones (in order) and a searchable list */
function pickUI(b){const ids=b.ids||[],m=new Map(P.map(p=>[p.id,p])),q=pkQ.trim().toLowerCase();
 return `<div class="ef ef-w"><label>არჩეული (${ids.length} / 60)</label>${ids.length?`<div class="vpk-s">${ids.map((id,i)=>{const p=m.get(id);return p?`<span class="vpk-c"><img src="${H(p.img)}" alt=""><span>${H(p.name)}</span><button type="button" data-vpu="${H(id)}" ${i?'':'disabled'} aria-label="წინ">${ic('up')}</button><button type="button" data-vpk="${H(id)}" aria-label="ამოღება">${ic('x')}</button></span>`:''}).join('')}</div>`:'<p class="ep-n">ჯერ არცერთი — მონიშნე ქვემოთ.</p>'}</div>
 <div class="ef ef-w"><label>დაამატე სიიდან</label><input type="search" data-vps value="${H(pkQ)}" placeholder="მოძებნე სახელით, ბრენდით…" aria-label="სათამაშოს ძებნა"><div class="vpk-l">${P.map(p=>{const n=(p.name+' '+(p.brand||'')+' '+catName(p.cat)+' '+(p.code||'')).toLowerCase();return `<button type="button" class="vpk-i${ids.includes(p.id)?' on':''}" data-vpk="${H(p.id)}" data-n="${H(n)}"${q&&!n.includes(q)?' hidden':''}><img src="${H(p.img)}" alt="" loading="lazy"><span>${H(p.name)}<small>${H(fmt(p.price))}</small></span><i>${ic('on')}</i></button>`}).join('')}</div></div>`}
/* ---------- product cards: design ---------- */
const CD_DEF={bg:'#fffdf8',tx:'#211c4f',ac:'#ffc94d',ph:'#f3f0fb'};
function cdPrev(z){const s=P.find(x=>x.old>x.price&&x.age)||P[0];if(!s)return '';return card(s,-1,z).replace(/<button\b/g,'<span').replace(/<\/button>/g,'</span>').replace(' tabindex="0"','')}
function cdGet(make){const s=sel;if(!s)return null;
 if(s.t==='rc'){const ds=D.layout.ds=D.layout.ds||{};if(!ds.card&&make)ds.card={p:1};return ds.card||null}
 const b=vtOf(s);if(!b)return null;if(!b.cd&&make){const g=D.layout.ds&&D.layout.ds.card;b.cd=g?clone(g):{p:1}}return b.cd||null}
function cdSet(z){const s=sel;if(s.t==='rc'){(D.layout.ds=D.layout.ds||{}).card=z;return}const b=vtOf(s);if(b)b.cd=z}
function cdDel(){const s=sel;if(s.t==='rc'){if(D.layout.ds)delete D.layout.ds.card;return}const b=vtOf(s);if(b)delete b.cd}
function cdCol(z,k,lab){const v=z[k];return `<div class="ef ef-c"><label>${lab}</label><div class="ef-in"><input type="color" value="${v||CD_DEF[k]}" data-cd="${k}" aria-label="${lab}"><span class="ef-cv">${v?v.toUpperCase():'ავტომატური'}</span></div>${v?`<button type="button" class="ef-rs" data-cdr="${k}" title="დაბრუნება" aria-label="დაბრუნება">${ic('reset')}</button>`:'<span class="ef-rs0"></span>'}</div>`}
function cdSeg(z,k,lab,opts){const v=z[k]==null?'':z[k];return `<div class="ef ef-w"><label>${lab}</label><div class="seg">${opts.map(([x,t])=>`<button type="button" data-cdk="${k}" data-cdv="${x}" class="${String(v)===String(x)?'on':''}">${t}</button>`).join('')}</div></div>`}
function cdUI(z,forSite){const ds=D.layout.ds||{},cur=z;
 let h=forSite?'<p class="ep-n">ეს დიზაინი ეხება საიტის ყველა პროდუქტის ბარათს — მთავარ გვერდზე, კატეგორიებში, აქციებში და ძებნაში. ვიტრინა, რომელსაც საკუთარი დიზაინი აქვს, თავისას ინარჩუნებს.</p>':'';
 h+=`<div class="zl">${forSite?'აირჩიე ბარათის დიზაინი':'ამ ვიტრინის ბარათები'}</div><div class="zg cdg" style="${lyCdVars(cur,true)}"><button type="button" class="zt zt0${!cur?' on':''}" data-cdp="0"><span class="zt-v">${ic(forSite?'reset':'link')}</span><small>${forSite?'საწყისი':'საიტის სტილით'}</small></button>`;
 for(let p=1;p<=10;p++)h+=`<button type="button" class="zt${cur&&cur.p===p?' on':''}" data-cdp="${p}" title="${CD_N[p-1]}"><span class="zt-v cdv"><span class="cdw">${cdPrev({...(cur||{}),p})}</span></span><small>${CD_N[p-1]}</small></button>`;
 h+='</div>';
 if(cur){h+='<div class="zf">'+cdCol(cur,'bg','ბარათის ფონი')+cdCol(cur,'tx','ტექსტის ფერი')+cdCol(cur,'ac','აქცენტი (ფასი, ღილაკი)')+cdCol(cur,'ph','ფოტოს ფონი')+
  (cur.ph?'':cdSeg(cur,'pm','ფოტოს ფონი ავტომატურად',[['','პასტელი'],['cat','კატეგორიის ფერი'],['none','გამჭვირვალე']]))+
  cdSeg(cur,'r','კუთხეები',[['','ჩვეული'],[0,'კუთხე'],[8,'ოდნავ'],[16,'მრგვალი'],[32,'ძალიან']])+cdSeg(cur,'sh','ჩრდილი',[['','ჩვეული'],[0,'არა'],[1,'მსუბუქი'],[2,'საშუალო'],[3,'ძლიერი']])+
  cdSeg(cur,'ar',cur.p===5?'ბარათის ფორმა':'ფოტოს ფორმა',[['','ჩვეული'],['1/1','კვადრატი'],['4/5','მაღალი'],['3/4','უფრო მაღალი'],['4/3','განიერი']])+
  cdSeg(cur,'hv','მაუსის მიტანისას',[['','ჩვეული'],...Object.entries(CD_HV)])+cdSeg(cur,'at','კალათის ღილაკი',[['','ხატულა'],['tx','ტექსტით'],['full','მთელ სიგანეზე']])+
  cdSeg(cur,'bs','ნიშნის ფორმა',[['','კაფსულა'],['sq','კვადრატი'],['rib','ლენტი']])+cdSeg(cur,'ta','ტექსტი',[['','მარცხნივ'],['c','შუაში']])+
  `<div class="ef ef-w"><label>რა ჩანს ბარათზე</label><div class="vcl">${Object.keys(CD_X).map(k=>`<button type="button" class="vc${(cur.x||[]).includes(k)?'':' on'}" data-cdx="${k}" aria-pressed="${!(cur.x||[]).includes(k)}">${CD_X[k]}</button>`).join('')}</div></div></div>`}
 const my=(ds.my||[]).filter(m=>m.k==='card');
 h+=`<div class="zm"><div class="zl">${ic('star')} ჩემი სტილები</div>${my.length?`<div class="zm-l">${my.map(m=>`<button type="button" class="zm-c" data-cdm="${m.id}" title="გამოყენება">${H(m.n)}</button>`).join('')}</div>`:'<p class="ep-n">აქ გამოჩნდება შენახული ბარათის სტილები.</p>'}`+
  (cur?`<div class="zm-s"><input type="text" maxlength="40" placeholder="ახალი სტილის სახელი" data-cdn aria-label="სტილის სახელი"><button type="button" class="ef-b" data-cdsave="1">შენახვა</button></div>`:'')+'</div>';
 if(!forSite&&cur)h+=`<button type="button" class="ep-b" data-cdall="1">${ic('dup')} ეს დიზაინი საიტის ყველა ბარათს</button>`;
 return h}

/* ---------- categories: the home-page block and the categories page ---------- */
const ctOf=s=>{const b=s&&(s.t==='blk'||s.t==='vtt')?blk(s.b):null;return b&&b.k==='ct'?b:null};
/* small pictures of the 10 styles */
function czIco(i){const R=(x,y,w,h,o,r)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r==null?1.4:r}"${o?` opacity="${o}"`:''}/>`,W=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1" fill="#fff"/>`,C=(x,y,r,o)=>`<circle cx="${x}" cy="${y}" r="${r}"${o?` opacity="${o}"`:''}/>`;
 let ic8='';[3,13].forEach(y=>[2,7.8,13.6,19.4].forEach(x=>{ic8+=R(x,y,3.6,3.6,0,1.2)+R(x,y+4.8,3.6,1.2,.5,.5)}));
 let dir='';[2,9,16].forEach(x=>{dir+=R(x,3,6,3.6)+R(x,8.6,4.5,1.2,.5,.5)+R(x,11.4,5.2,1.2,.5,.5)+R(x,14.2,3.8,1.2,.5,.5)});
 const S=[R(2,3,9.5,8.5)+R(12.5,3,9.5,8.5)+R(2,12.5,9.5,8.5,.6)+R(12.5,12.5,9.5,8.5,.6),
  C(4.5,9.5,3.2)+C(12,9.5,3.2)+C(19.5,9.5,3.2)+R(2.3,15,4.4,1.4,.55,.7)+R(9.8,15,4.4,1.4,.55,.7)+R(17.3,15,4.4,1.4,.55,.7),
  R(2,3,6,18)+R(9,3,6,18)+R(16,3,6,18)+W(2.8,15.5,4.4,4.5)+W(9.8,15.5,4.4,4.5)+W(16.8,15.5,4.4,4.5),
  R(2,3.5,4.5,4.5)+R(8,4.6,14,2.2,.55)+R(2,10,4.5,4.5)+R(8,11.1,14,2.2,.55)+R(2,16.5,4.5,4.5)+R(8,17.6,14,2.2,.55),
  R(2,4,9,5,0,2.5)+R(12.5,4,9.5,5,.6,2.5)+R(2,10.5,11,5,.6,2.5)+R(14.5,10.5,7.5,5,0,2.5)+R(2,17,7,5,.6,2.5),
  R(2,3,10,10)+R(13.2,3,4,4.4,.6)+R(18.2,3,4,4.4,.6)+R(13.2,8.6,4,4.4,.6)+R(18.2,8.6,4,4.4,.6)+R(2,14.2,6.4,6.8,.6)+R(9.4,14.2,6.4,6.8,.6)+R(16.8,14.2,5.4,6.8,.6),
  R(-2,5,6,13,.4)+R(5,5,6,13)+R(12,5,6,13)+R(19,5,6,13,.4)+'<path d="M4 21h16M17 19.5l3 1.5-3 1.5" fill="none" stroke="currentColor" stroke-width="1.2"/>',
  ic8,R(2,3,20,8)+R(2,13,20,8,.6)+C(17.5,7,2.6)+W(4,8.2,5,1.4),dir];
 return '<svg viewBox="0 0 24 24" aria-hidden="true">'+S[i]+'</svg>'}
const hexL=h=>{const c=[1,3,5].map(i=>{const v=parseInt(h.slice(i,i+2),16)/255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*c[0]+.7152*c[1]+.0722*c[2]},
 hexCr=(a,b)=>{const x=hexL(a),y=hexL(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
/* when the background changes, keep the text readable */
function czFix(z,k){if(k!=='bg'||!z.bg||!z.fg||hexCr(z.bg,z.fg)>=3)return;z.fg=hexCr(z.bg,'#ffffff')>=hexCr(z.bg,'#1c1557')?'#ffffff':'#1c1557';
 const i=$('edI').querySelector('input[data-cz=fg]');if(i){i.value=z.fg;const l=i.parentNode.querySelector('.ef-cv');if(l)l.textContent=z.fg.toUpperCase()}}
function czGet(make){const s=sel;if(!s)return null;if(s.t==='rk'){const ds=D.layout.ds=D.layout.ds||{};if(!ds.cat&&make)ds.cat={p:4,vi:'num'};return ds.cat||null}const b=ctOf(s);return b?b.cz:null}
function czSet(z){const s=sel;if(!s)return;if(s.t==='rk'){const ds=D.layout.ds=D.layout.ds||{};if(z)ds.cat=z;else delete ds.cat;return}const b=ctOf(s);if(b&&z){b.cz=z;vtPut(b)}}
function czTiles(cur,forPage){return `<div class="zg vlg czg">${forPage?`<button type="button" class="zt zt0${!cur?' on':''}" data-czp="0"><span class="zt-v">${ic('reset')}</span><small>საწყისი</small></button>`:''}${CZ_N.map((n,i)=>`<button type="button" class="zt${cur&&cur.p===i+1?' on':''}" data-czp="${i+1}" title="${n}"><span class="zt-v vl-v">${czIco(i)}</span><small>${n}</small></button>`).join('')}</div>`}
function czCol(z,k,lab){const v=z[k]||(k==='bg'?'#efe8ff':'#2a2650');return `<div class="ef ef-c"><label>${lab}</label><div class="ef-in"><input type="color" value="${v}" data-cz="${k}" aria-label="${lab}"><span class="ef-cv">${v.toUpperCase()}</span></div><span class="ef-rs0"></span></div>`}
function czOpts(cur){if(!cur)return '';const p=cur.p,S=(k,lab,opts)=>{const v=cur[k]==null?'':cur[k];return `<div class="ef ef-w"><label>${lab}</label><div class="seg">${opts.map(([x,t])=>`<button type="button" data-czk="${k}" data-czv="${x}" class="${String(v)===String(x)?'on':''}">${t}</button>`).join('')}</div></div>`};
 let h=S('vi','რა ჩანს კატეგორიაზე',[['','სურათი'],['ic','ემოჯი'],['num','ნომერი'],['no','არაფერი']]);
 h+=`<div class="ef ef-w"><label>ფერები</label><div class="seg"><button type="button" data-czone="0" class="${cur.bg?'':'on'}">თითოეულის თავისი</button><button type="button" data-czone="1" class="${cur.bg?'on':''}">ერთი ფერი ყველას</button></div></div>`;
 h+=cur.bg?czCol(cur,'bg','ფონი')+czCol(cur,'fg','ტექსტი და აქცენტი'):'<p class="ep-n">თითოეული კატეგორიის ფერს, სურათს და ხატულას ცვლი ადმინში: „კატეგორიები“ → „რედაქტირება“.</p>';
 h+=S('r','კუთხეები',[['','ჩვეული'],[0,'კუთხე'],[8,'ოდნავ'],[16,'მრგვალი'],[32,'ძალიან']]);
 if([1,3,6,7,9].includes(p))h+=S('ar','სურათის ფორმა',[['','ჩვეული'],['1/1','კვადრატი'],['4/5','მაღალი'],['3/4','უფრო მაღალი'],['4/3','განიერი']]);
 h+=S('hv','მაუსის მიტანისას',[['','ჩვეული'],...Object.entries(CD_HV)]);
 const parts=Object.keys(CZ_X).filter(k=>k==='cnt'?p!==8:k==='sub'?[1,3,4,6,9].includes(p):[3,4,9].includes(p));
 if(parts.length)h+=`<div class="ef ef-w"><label>რა ჩანს კიდევ</label><div class="vcl">${parts.map(k=>`<button type="button" class="vc${(cur.x||[]).includes(k)?'':' on'}" data-czx="${k}" aria-pressed="${!(cur.x||[]).includes(k)}">${CZ_X[k]}</button>`).join('')}</div></div>`;
 return '<div class="zf">'+h+'</div>'}
function czMy(cur,forPage){const my=((D.layout.ds||{}).my||[]).filter(m=>m.k==='cat');
 return `<div class="zm"><div class="zl">${ic('star')} ჩემი სტილები</div>${my.length?`<div class="zm-l">${my.map(m=>`<button type="button" class="zm-c" data-czm="${m.id}" title="გამოყენება">${H(m.n)}</button>`).join('')}</div>`:'<p class="ep-n">აქ გამოჩნდება შენახული კატეგორიების სტილები.</p>'}`+
  (cur?`<div class="zm-s"><input type="text" maxlength="40" placeholder="ახალი სტილის სახელი" data-czn aria-label="სტილის სახელი"><button type="button" class="ef-b" data-czsave="1">შენახვა</button></div>`:'')+'</div>'+
  (!forPage&&cur?`<button type="button" class="ep-b" data-czall="1">${ic('dup')} ეს სტილი „კატეგორიების“ გვერდსაც</button>`:'')}
function setKt(k,v){const b=ctOf(sel);if(!b)return;if(['c','ct','cm'].includes(k))v=v===''||v==null?undefined:+v;
 if(v===undefined||v==='')delete b[k];else b[k]=v;if(k==='al'&&v&&!b.ah)b.ah='#cats';
 if(k==='wh'&&v==='pick'&&!(b.ids&&b.ids.length))b.ids=catTop().slice(0,6).map(c=>c.id);vtPut(b)}
function ktInsp(b,st,bgStyle,hide){const z=b.cz,p=z.p,ck=dev==='m'?'cm':dev==='t'?'ct':'c',cmax=dev==='m'?4:dev==='t'?6:8,cdef=CZ_COL[p][dev==='m'?2:dev==='t'?1:0];
 const seg=(k,lab,v,opts)=>`<div class="ef ef-w"><label>${lab}</label><div class="seg">${opts.map(([x,t])=>`<button type="button" data-kf="${k}" data-kv="${x}" class="${String(v)===String(x)?'on':''}">${t}</button>`).join('')}</div></div>`;
 const tog=(k,lab)=>`<div class="ef ef-t"><label>${lab}</label><div class="ef-in"><label class="tg"><input type="checkbox" data-kff="${k}"${b[k]?' checked':''}><span></span></label></div><span class="ef-rs0"></span></div>`;
 const inp=(k,lab,v,mx,ph)=>`<div class="ef ef-w"><label>${lab}</label><input type="text" data-kf="${k}" maxlength="${mx}" value="${H(v||'')}" placeholder="${H(ph||'')}"></div>`;
 let sty=czTiles(z,false);
 if(p!==5){const o=[];for(let c=1;c<=cmax;c++)o.push([c,String(c)]);sty+=seg(ck,(p===7?'ერთ ეკრანზე ჩანს':'სვეტები')+' — '+DEV[dev][1],b[ck]||cdef,o)+'<p class="ep-n">სვეტების რაოდენობა ცალკეა კომპიუტერზე, პლანშეტზე და ტელეფონზე — ზემოთ შეცვალე ეკრანი.</p>'}
 let wh=`<div class="ef ef-w"><label>რომელი კატეგორიები</label><select data-kf="wh">${Object.keys(CT_WH).map(k=>`<option value="${k}"${b.wh===k?' selected':''}>${CT_WH[k]}</option>`).join('')}</select></div>`;
 if(p===10&&b.wh==='all')wh+='<p class="ep-n">კატალოგის სტილში ქვეკატეგორიები ყოველთვის მთავარის ქვეშ ჩანს.</p>';
 if(b.wh==='pick'){const ids=b.ids||[];wh+=`<div class="ef ef-w"><label>არჩეული, ამ რიგით (${ids.length})</label>${ids.length?`<div class="vpk-s">${ids.map((id,i)=>{const c=catOf(id);return c?`<span class="vpk-c"><span>${H(catPath(c))}</span><button type="button" data-kcu="${H(id)}" ${i?'':'disabled'} aria-label="წინ">${ic('up')}</button><button type="button" data-kcat="${H(id)}" aria-label="ამოღება">${ic('x')}</button></span>`:''}).join('')}</div>`:'<p class="ep-n">ჯერ არცერთი — მონიშნე ქვემოთ.</p>'}</div>
  <div class="ef ef-w"><label>დაამატე</label><div class="vcl">${catTree().map(c=>`<button type="button" class="vc${ids.includes(c.id)?' on':''}" data-kcat="${H(c.id)}">${c.par?'↳ ':''}${H(c.name)}</button>`).join('')}</div></div>`}
 wh+=tog('he','ცარიელი კატეგორიების დამალვა')+`<p class="ep-n vt-nn">ახლა ჩანს ${ktList(b).length} კატეგორია. სახელს, სურათს, ხატულას და ფერს ცვლი ადმინში: „კატეგორიები“.</p>`;
 const tx=inp('t','სათაური',b.t,120,'სათაურის გარეშე')+inp('s','ქვესათაური',b.s,240,'')+inp('al','ბმული სათაურის გვერდით',b.al,40,'მაგ. ყველა კატეგორია')+(b.al?`<div class="ef ef-w"><label>სად გადავიდეს</label><select data-kf="ah">${linkOpts(b.ah||'',true)}</select></div>`:'')+'<p class="ep-n">ტექსტები გვერდზეც იცვლება — დააჭირე ორჯერ.</p>';
 const look=bgStyle(1)+fNum(st,'r','კუთხეების მომრგვალება','px',0)+fNum(st,'mt','დაშორება ზემოდან','px','')+fNum(st,'pt','შიდა დაშორება ზემოთ','px','')+fNum(st,'pb','შიდა დაშორება ქვემოთ','px','');
 return grp('სტილი',sty,1)+grp('კატეგორიები',wh,1)+grp('დიზაინი',czOpts(z)+czMy(z,false),0)+grp('სათაური და ბმული',tx,0)+grp('ფონი და დაშორებები',look,0)+
  `<div class="ec-c">${hide}</div><div class="ec-c ec-d"><button type="button" class="ep-b dng" data-a2="dupv">${ic('dup')} დუბლირება</button><button type="button" class="ep-b dng" data-a2="delv">${ic('del')} წაშლა</button></div>`}

/* ---------- search: the home-page block and the site's search system ---------- */
const sqOfS=s=>{const b=s&&(s.t==='blk'||s.t==='vtt')?blk(s.b):null;return b&&b.k==='sq'?b:null};
const SQ_PB={2:'#6b4ee6',4:'#f6f3ff',5:'#ffffff',6:'#efe9ff',7:'#1c1557',9:'#fff4d6',10:'#14103f'};
/* small pictures of the 10 designs */
function sqIco(i){const R=(x,y,w,h,o,r)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r==null?1.4:r}"${o?` opacity="${o}"`:''}/>`,W=(x,y,w,h,o,r)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r==null?2:r}" fill="#fff"${o?` opacity="${o}"`:''}/>`,C=(x,y,r,o,f)=>`<circle cx="${x}" cy="${y}" r="${r}"${o?` opacity="${o}"`:''}${f?` fill="${f}"`:''}/>`,
  tags=y=>R(5,y,3.6,2,.5,1)+R(10.2,y,3.6,2,.5,1)+R(15.4,y,3.6,2,.5,1);
 const S=[R(7,3.5,10,2.2,0,1)+R(2,8.5,20,6.5,.3,3.25)+C(18.6,11.75,2.1)+tags(17.5),
  R(1,3,22,18,0,3)+W(6,6,12,2,.9,1)+W(3.5,10,17,5,0,2.5)+C(18.2,12.5,1.6,0,'#ffd36b'),
  R(2,4,10,2.4,0,1)+R(2,8,7,1.4,.5,.7)+R(2,15.2,20,1.4,0,.7)+R(2,11.6,8,1.8,.4,.9)+R(17,10.6,5,3.4,0,1.2),
  R(1,4,22,16,.22,3)+R(3,9,6.5,2.2,0,1)+R(3,12.4,5,1.4,.5,.7)+R(11.5,8.5,10,4.5,0,2.2)+R(11.5,15,3,1.6,.5,.8)+R(15,15,3,1.6,.5,.8),
  R(3,3.5,18,17,.18,3)+R(5,6,8,2.2,0,1)+R(5,10.5,14,4.5,.35,1)+R(15,10.5,4,4.5,0,1)+R(5,17,3,1.6,.5,.8)+R(9,17,3,1.6,.5,.8),
  C(6,7,4.5,.3)+C(18,7.5,4.5,.3)+C(12,19,4.5,.3)+R(7,5.5,10,2,0,1)+R(3,10,18,5,.55,2.5)+tags(17.5),
  R(1,7,22,10,0,3)+W(3,10.6,4.5,2,.9,1)+W(9,9.5,12.5,5,0,2.5)+C(19.5,12,1.3,0,'#ffd36b'),
  R(5,3,14,2.6,0,1.3)+R(1,8,22,9,.3,4.5)+C(19,12.5,3)+R(4,11.6,6,1.8,.5,.9),
  R(4,5,17,15,.35,3)+R(2.5,3.5,17,15,0,3)+W(4.5,9.5,13,4,0,1.5)+C(15.2,11.5,1.2,0,'#ffd36b'),
  R(1,3,22,18,0,3)+W(7,6,10,2,.9,1)+W(3.5,10,17,5,.22,2.5)+C(18.2,12.5,1.6,0,'#ffd36b')+C(5.8,12.5,1.1,0,'#ffd36b')];
 return '<svg viewBox="0 0 24 24" aria-hidden="true">'+S[i]+'</svg>'}
function sqCol(z,k,lab,def){const v=z[k];return `<div class="ef ef-c"><label>${lab}</label><div class="ef-in"><input type="color" value="${v||def}" data-qz="${k}" aria-label="${lab}"><span class="ef-cv">${v?v.toUpperCase():'დიზაინის'}</span></div>${v?`<button type="button" class="ef-rs" data-qzr="${k}" aria-label="დიზაინის ფერზე დაბრუნება">${ic('reset')}</button>`:'<span class="ef-rs0"></span>'}</div>`}
function sqLook(z){const p=z.p,S=(k,lab,opts)=>{const v=z[k]==null?'':z[k];return `<div class="ef ef-w"><label>${lab}</label><div class="seg">${opts.map(([x,t])=>`<button type="button" data-qzk="${k}" data-qzv="${x}" class="${String(v)===String(x)?'on':''}">${t}</button>`).join('')}</div></div>`};
 const my=((D.layout.ds||{}).my||[]).filter(m=>m.k==='sq');
 return `<div class="zg vlg sqg">${SQ_N.map((n,i)=>`<button type="button" class="zt${p===i+1?' on':''}" data-qzp="${i+1}" title="${n}"><span class="zt-v vl-v">${sqIco(i)}</span><small>${n}</small></button>`).join('')}</div><div class="zf">`+
  sqCol(z,'ac','ღილაკის ფერი','#f2b632')+(SQ_PB[p]?sqCol(z,'pb','ფონის ფერი',SQ_PB[p]):'')+
  S('h','ველის ზომა',[['s','პატარა'],['','საშუალო'],['l','დიდი']])+S('r','ველის კუთხეები',[['','ჩვეული'],[0,'კუთხე'],[8,'ოდნავ'],[16,'მრგვალი'],[99,'კაფსულა']])+S('al','სწორება',[['','ჩვეული'],['l','მარცხნივ'],['c','შუაში']])+'</div>'+
  `<div class="zm"><div class="zl">${ic('star')} ჩემი სტილები</div>${my.length?`<div class="zm-l">${my.map(m=>`<button type="button" class="zm-c" data-qm="${m.id}" title="გამოყენება">${H(m.n)}</button>`).join('')}</div>`:'<p class="ep-n">აქ გამოჩნდება შენახული ძებნის სტილები.</p>'}<div class="zm-s"><input type="text" maxlength="40" placeholder="ახალი სტილის სახელი" data-qn aria-label="სტილის სახელი"><button type="button" class="ef-b" data-qsave="1">შენახვა</button></div></div>`}
/* an editable list: chips with ↑ and ✕, and a field to add */
function qList(k,items,ph,max,ml){return `<div class="ql" data-ql="${k}">${items.length?`<div class="vpk-s ql-l">${items.map((x,i)=>`<span class="vpk-c"><span>${H(x)}</span><button type="button" data-qlu="${k}" data-i="${i}" ${i?'':'disabled'} aria-label="წინ">${ic('up')}</button><button type="button" data-qlx="${k}" data-i="${i}" aria-label="წაშლა">${ic('x')}</button></span>`).join('')}</div>`:''}`+
 (items.length<max?`<div class="zm-s"><input type="text" maxlength="${ml}" placeholder="${ph}" data-qln="${k}" aria-label="${ph}"><button type="button" class="ef-b" data-qla="${k}">დამატება</button></div>`:'')+'</div>'}
const qItems=(b,k)=>(b[k]||(k==='ex'?SQ_EX:[])).slice();
function setSq(k,v){const b=sqOfS(sel);if(!b)return;if(v===undefined||v===''||v===false)delete b[k];else b[k]=v;vtPut(b)}
function sqInsp(b,st,bgStyle,hide){
 const seg=(k,lab,v,opts)=>`<div class="ef ef-w"><label>${lab}</label><div class="seg">${opts.map(([x,t])=>`<button type="button" data-qf="${k}" data-qv="${x}" class="${String(v)===String(x)?'on':''}">${t}</button>`).join('')}</div></div>`;
 const tog=(k,lab)=>`<div class="ef ef-t"><label>${lab}</label><div class="ef-in"><label class="tg"><input type="checkbox" data-qft="${k}"${b[k]?' checked':''}><span></span></label></div><span class="ef-rs0"></span></div>`;
 const inp=(k,lab,v,mx,ph)=>`<div class="ef ef-w"><label>${lab}</label><input type="text" data-qf="${k}" maxlength="${mx}" value="${H(v||'')}" placeholder="${H(ph||'')}"></div>`;
 const fld=inp('ph','ტექსტი ცარიელ ველში',b.ph,80,'მაგ. თოჯინა')+tog('rot','მაგალითები ველში იცვლება')+(b.rot?qList('ex',qItems(b,'ex'),'ახალი მაგალითი',12,40):'')+
  seg('bm','ძებნის ღილაკი',b.bm,[['txt','ტექსტით'],['ic','ისრით'],['no','არ არის']])+(b.bm==='txt'?inp('bt','ღილაკის ტექსტი',b.bt,30,'ძებნა'):'')+(b.bm==='no'?'<p class="ep-n">ღილაკის გარეშე ძებნა Enter-ით ან წერისას ხდება.</p>':'')+
  tog('cs','კატეგორიის არჩევა ველში');
 const tg=tog('tg','„ხშირად ეძებენ“ ჩანს')+(b.tg?inp('tl','წარწერა',b.tl,40,'მაგ. ხშირად ეძებენ:')+qList('tags',qItems(b,'tags'),'ახალი სიტყვა',12,30):'');
 const res=seg('rw','წერისას ჩანს',b.rw,[['type','შედეგები'],['drop','მინიშნებები']])+`<p class="ep-n">${b.rw==='drop'?'წერისას ველის ქვეშ ჩნდება 6 სათამაშო და კატეგორიები. ყველა შედეგი Enter-ზე ან ღილაკზე ჩანს.':'შედეგები წერისთანავე ჩანს ველის ქვეშ.'}</p>`+
  seg('n','თავიდან ჩანს',b.n||8,[[4,'4'],[8,'8'],[12,'12'],[16,'16'],[24,'24']])+
  `<div class="ef ef-w"><label>ფილტრები შედეგებში</label><div class="vcl">${Object.keys(SQ_FL).map(k=>{const on=(b.fl||[]).includes(k);return `<button type="button" class="vc${on?' on':''}" data-qfl="${k}" aria-pressed="${on}">${SQ_FL[k]}</button>`}).join('')}</div></div>`+
  `<button type="button" class="ep-b" data-rsgo="1">${ic('sliders')} ძებნის სისტემა: სად ეძებს, სინონიმები</button>`;
 const tx=inp('t','სათაური',b.t,120,'სათაურის გარეშე')+tog('hl','ბოლო სიტყვა სხვა ფერით')+inp('s','ქვესათაური',b.s,240,'')+'<p class="ep-n">სათაურს, ქვესათაურს და ღილაკს გვერდზეც შეცვლი — დააჭირე ორჯერ.</p>';
 const look=bgStyle(1)+fNum(st,'r','კუთხეების მომრგვალება','px',0)+fNum(st,'mt','დაშორება ზემოდან','px','')+fNum(st,'pt','შიდა დაშორება ზემოთ','px','')+fNum(st,'pb','შიდა დაშორება ქვემოთ','px','');
 return grp('დიზაინი',sqLook(b.sz),1)+grp('ველი და ღილაკი',fld,1)+grp('ხშირად ეძებენ',tg,0)+grp('შედეგები',res,0)+grp('სათაური',tx,0)+grp('ფონი და დაშორებები',look,0)+
  `<div class="ec-c">${hide}</div><div class="ec-c ec-d"><button type="button" class="ep-b dng" data-a2="dupv">${ic('dup')} დუბლირება</button><button type="button" class="ep-b dng" data-a2="delv">${ic('del')} წაშლა</button></div>`}
/* the site's search system: where to look, synonyms, "nothing found", the header search */
function sxSet(fn){const x=D.layout.sx=clone(D.layout.sx||{});fn(x);const c=lySx(x);if(Object.keys(c).length)D.layout.sx=c;else delete D.layout.sx}
function rsInsp(){const x=D.layout.sx||{},IN=x.in||Object.keys(SQ_IN),syn=x.syn||[];
 const seg=(k,lab,v,opts)=>`<div class="ef ef-w"><label>${lab}</label><div class="seg">${opts.map(([o,t])=>`<button type="button" data-rsk="${k}" data-rsv="${o}" class="${String(v)===String(o)?'on':''}">${t}</button>`).join('')}</div></div>`;
 const sy=`<p class="ep-n">მაგ. „ტაჩკა → მანქანა“: ვინც „ტაჩკას“ ჩაწერს, მანქანებს იპოვის. ჩაშენებულიც მუშაობს: ლეგო → კონსტრუქტორი, პაზლი → თავსატეხი, ბარბი → თოჯინა.</p>`+
  (syn.length?`<div class="rs-sl">${syn.map(([a,b],i)=>`<span class="rs-s"><b>${H(a)}</b><span aria-hidden="true">→</span><span>${H(b)}</span><button type="button" data-rsx="${i}" aria-label="წაშლა: ${H(a)}">${ic('x')}</button></span>`).join('')}</div>`:'')+
  (syn.length<60?`<div class="rs-a"><input type="text" data-rsa1 maxlength="40" placeholder="რასაც წერენ" aria-label="რასაც წერენ"><span aria-hidden="true">→</span><input type="text" data-rsa2 maxlength="40" placeholder="რასაც ნიშნავს" aria-label="რასაც ნიშნავს"><button type="button" class="ef-b" data-rsadd="1">დამატება</button></div>`:'');
 return `<div class="ec-c"><p class="ep-n">ეს პარამეტრები მთელი საიტის ძებნას ეხება: ზედა მენიუს ძებნას და ყველა ძებნის სექციას.</p></div>`+
  grp('სად ეძებს',`<div class="vcl">${Object.keys(SQ_IN).map(k=>`<button type="button" class="vc${IN.includes(k)?' on':''}" data-rsi="${k}" aria-pressed="${IN.includes(k)}">${SQ_IN[k]}</button>`).join('')}</div><p class="ep-n">სახელში ნაპოვნი სათამაშოები ყოველთვის პირველები ჩანს.</p>`,1)+
  grp('სინონიმები',sy,1)+
  grp('როცა ვერაფერი მოიძებნა',`<div class="ef ef-w"><label>წარწერა</label><input type="text" data-rsf="nf" maxlength="120" value="${H(x.nf||'')}" placeholder="„…“ ვერ ვიპოვეთ"></div>`,0)+
  grp('ზედა მენიუს ძებნა',`<div class="ef ef-t"><label>ძებნის ხატულა მენიუში</label><div class="ef-in"><label class="tg"><input type="checkbox" data-rsh${x.hi?'':' checked'}><span></span></label></div><span class="ef-rs0"></span></div>`+
   seg('hp','სანამ წერს, ჩანს',x.hp||'pop',[['pop','პოპულარული'],['sale','ფასდაკლებები'],['cat','კატეგორიები'],['no','არაფერი']])+seg('hn','რამდენი შედეგი',x.hn||8,[[5,'5'],[8,'8'],[12,'12']]),0)+
  grp('სცადე',`<div class="ef ef-w"><label>ჩაწერე სიტყვა</label><input type="search" data-rst maxlength="60" placeholder="მაგ. ტაჩკა"></div><div class="rs-t" aria-live="polite"></div>`,1)}
function rsTry(q){const o=$('edI').querySelector('.rs-t');if(!o)return;q=q.trim();if(!q){o.textContent='';return}
 let L=[];try{L=FW.findP(q)}catch(e){}o.innerHTML=L.length?`ნაპოვნია <b>${L.length}</b>: ${L.slice(0,4).map(p=>H(p.name)).join(', ')}${L.length>4?'…':''}`:'<b>ვერაფერი მოიძებნა</b> — დაამატე სინონიმი ზემოთ'}
/* ---------- galleries: 10 designs, photos (uploaded or from the site), YouTube videos ---------- */
const glOfS=s=>{const b=s&&(s.t==='blk'||s.t==='vtt')?blk(s.b):null;return b&&b.k==='gl'?b:null};
const GL_SITE=[['img/new-page.jpg','ჯადოსნური სამყარო'],['img/sale-page.jpg','აქციები და საჩუქრები'],['img/contact.jpg','აბუ მოგესალმებათ'],['img/footer.jpg','ღამის ქალაქი']];
/* a new gallery starts with the site's own pictures, so it looks right at once */
function glStart(){const it=[{src:'img/new-page.jpg',cap:'ჯადოსნური სამყარო'}];
 P.filter(p=>p.img&&LY_IMG.test(p.img)).slice(0,6).forEach(p=>it.push({src:p.img,cap:p.name.slice(0,120),lk:'#p/'+p.id}));
 it.push({src:'img/sale-page.jpg',cap:'აქციები და საჩუქრები'});return it}
/* a YouTube address (watch, youtu.be, shorts, embed, live) → the video id */
function ytId(v){v=(v||'').trim();if(/^[\w-]{11}$/.test(v))return v;let u;try{u=new URL(/^https?:\/\//i.test(v)?v:'https://'+v)}catch(e){return ''}
 const h=u.hostname.toLowerCase().replace(/^(www|m|music)\./,'');let id='';
 if(h==='youtu.be')id=u.pathname.slice(1).split('/')[0];
 else if(h==='youtube.com'||h==='youtube-nocookie.com'){id=u.searchParams.get('v')||'';const m=!id&&/^\/(?:embed|shorts|live|v)\/([\w-]{11})/.exec(u.pathname);if(m)id=m[1]}
 return /^[\w-]{11}$/.test(id)?id:''}
/* small pictures of the 10 designs */
function glIco(i){const R=(x,y,w,h,o,r)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r==null?1.2:r}"${o?` opacity="${o}"`:''}/>`,W=(x,y,w,h,o,r)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r==null?1:r}" fill="#fff"${o?` opacity="${o}"`:''}/>`,C=(x,y,r,o)=>`<circle cx="${x}" cy="${y}" r="${r}"${o?` opacity="${o}"`:''}/>`;
 const S=[R(2,5,6,6)+R(9,5,6,6,.5)+R(16,5,6,6)+R(2,13,6,6,.5)+R(9,13,6,6)+R(16,13,6,6,.5),
  R(2,3,6,9)+R(2,13.5,6,7.5,.5)+R(9,3,6,6,.5)+R(9,10.5,6,10)+R(16,3,6,11)+R(16,15.5,6,5,.5),
  R(2,4,10,10)+R(13,4,4.5,4.5,.5)+R(18.5,4,4.5,4.5)+R(13,9.5,4.5,4.5)+R(18.5,9.5,4.5,4.5,.5)+R(2,15,4.5,4.5,.5)+R(7.5,15,4.5,4.5)+R(13,15,4.5,4.5,.5)+R(18.5,15,4.5,4.5),
  R(0,6,5,12,.4)+R(6.5,6,11,12)+R(19,6,5,12,.4)+C(9.5,21,1,.5)+C(12,21,1)+C(14.5,21,1,.5),
  R(2,4,20,13,0,2)+W(4,6.5,7,1.6,.9,.8)+R(8,19.5,2.5,1.6,.45,.8)+R(11.5,19.5,4.5,1.6,0,.8)+R(17,19.5,2.5,1.6,.45,.8),
  R(2,3,20,12,0,2)+R(2,16.5,4.5,4,.45)+R(7.5,16.5,4.5,4,0)+R(13,16.5,4.5,4,.45)+R(18.5,16.5,3.5,4,.45),
  `<g transform="rotate(-9 7 12)">${R(2,5,10,12.5,.35,1)+R(3.2,6.2,7.6,7.6,0,.4)}</g><g transform="rotate(8 17 12)">${R(12,5,10,12.5,.35,1)+R(13.2,6.2,7.6,7.6,0,.4)}</g>`,
  C(5,10,3.6)+C(12,10,3.6,.5)+C(19,10,3.6)+R(2.8,16,4.4,1.4,.5,.7)+R(9.8,16,4.4,1.4,.5,.7)+R(16.8,16,4.4,1.4,.5,.7),
  R(1.5,4,9.5,16,.28,2)+R(2.7,5.2,7.1,6.6,0,1.2)+R(2.7,13.4,5,1.5,0,.7)+R(2.7,16,6.2,1.2,.5,.6)+R(13,4,9.5,16,.28,2)+R(14.2,5.2,7.1,6.6,0,1.2)+R(14.2,13.4,5,1.5,0,.7)+R(14.2,16,6.2,1.2,.5,.6),
  R(1,3,22,18,0,3)+W(3.5,6,8,5,.9)+W(12.5,6,8,5,.5)+W(3.5,13,8,5,.5)+W(12.5,13,8,5,.9)+`<path d="M6.8 7.4v2.2l2-1.1z" fill="#ffc94d"/><path d="M15.8 14.4v2.2l2-1.1z" fill="#ffc94d"/>`];
 return '<svg viewBox="0 0 24 24" aria-hidden="true">'+S[i]+'</svg>'}
function glCol(z,k,lab,def){const v=z[k];return `<div class="ef ef-c"><label>${lab}</label><div class="ef-in"><input type="color" value="${v||def}" data-gz="${k}" aria-label="${lab}"><span class="ef-cv">${v?v.toUpperCase():'დიზაინის'}</span></div>${v?`<button type="button" class="ef-rs" data-gzr="${k}" aria-label="დიზაინის ფერზე დაბრუნება">${ic('reset')}</button>`:'<span class="ef-rs0"></span>'}</div>`}
function glLook(z){const p=z.p,S=(k,lab,opts)=>{const v=z[k]==null?'':z[k];return `<div class="ef ef-w"><label>${lab}</label><div class="seg">${opts.map(([x,t])=>`<button type="button" data-gzk="${k}" data-gzv="${x}" class="${String(v)===String(x)?'on':''}">${t}</button>`).join('')}</div></div>`};
 const my=((D.layout.ds||{}).my||[]).filter(m=>m.k==='gl');
 return `<div class="zg vlg">${GL_N.map((n,i)=>`<button type="button" class="zt${p===i+1?' on':''}" data-gzp="${i+1}" title="${n}"><span class="zt-v vl-v">${glIco(i)}</span><small>${n}</small></button>`).join('')}</div><div class="zf">`+
  glCol(z,'ac','აქცენტის ფერი (ღილაკები, წერტილები)',p===10?'#ffc94d':'#6b4ee6')+(GL_PB[p]?glCol(z,'pb',p===10?'ფონის ფერი':p===7?'ჩარჩოს ფერი':'ბარათის ფერი',GL_PB[p]):'')+
  (p===2||p===8?'':S('ar','სურათის ფორმა',[['','ჩვეული'],['1/1','კვადრატი'],['4/5','მაღალი'],['4/3','განიერი'],['16/9','ფართო']]))+
  S('cp','წარწერები',[['','ჩვეული'],['below','ქვემოთ'],['over','სურათზე'],['hover','მიტანისას'],['no','არა']])+
  S('hv','ეფექტი მაუსის მიტანისას',[['','ჩვეული'],['zoom','გადიდება'],['lift','აწევა'],['dim','დაბნელება'],['no','არა']])+
  (p===8?'':S('r','კუთხეები',[['','ჩვეული'],[0,'კუთხე'],[6,'ოდნავ'],[12,'საშუალო'],[20,'მრგვალი'],[28,'ძალიან']]))+
  (p===5||p===6?'':S('g','დაშორება სურათებს შორის',[['','ჩვეული'],[0,'0'],[6,'6'],[12,'12'],[20,'20'],[28,'28']]))+'</div>'+
  `<div class="zm"><div class="zl">${ic('star')} ჩემი სტილები</div>${my.length?`<div class="zm-l">${my.map(m=>`<button type="button" class="zm-c" data-gm="${m.id}" title="გამოყენება">${H(m.n)}</button>`).join('')}</div>`:'<p class="ep-n">აქ გამოჩნდება შენახული გალერეის სტილები.</p>'}<div class="zm-s"><input type="text" maxlength="40" placeholder="ახალი სტილის სახელი" data-gn aria-label="სტილის სახელი"><button type="button" class="ef-b" data-gsave="1">შენახვა</button></div></div>`}
/* the pictures and videos: rows with a caption, a link (link mode), ↑ ↓ ✕ — and ways to add */
let glPk=false,glPkQ='';
const glThumbE=it=>it.yt?'https://i.ytimg.com/vi/'+it.yt+'/default.jpg':it.src;
function glPicker(b){const have=new Set((b.it||[]).map(x=>x.src).filter(Boolean)),q=glPkQ.trim().toLowerCase();
 const pics=GL_SITE.map(([s,n])=>[s,n,'']).concat(P.filter(p=>p.img&&LY_IMG.test(p.img)).map(p=>[p.img,p.name,p.id]));
 return `<div class="glp"><input type="text" data-gps placeholder="მოძებნე სათამაშო…" aria-label="სურათის ძებნა" value="${H(glPkQ)}"><div class="glp-g">${pics.map(([s,n,id])=>{const ln=n.toLowerCase();
  return `<button type="button" class="glp-i${have.has(s)?' on':''}" data-gpa="${H(s)}" data-gpi="${H(id)}" data-n="${H(ln)}" title="${H(n)}"${q&&!ln.includes(q)?' hidden':''}><img src="${H(s)}" alt="" loading="lazy"></button>`}).join('')}</div></div>`}
/* the link list, with the toy's own page when the picture links to one */
function glLinkOpts(v){const m=/^#p\/([su]\d+)$/.exec(v),pr=m&&P.find(p=>p.id===m[1]);
 return pr?`<option value="${H(v)}" selected>სათამაშო: ${H(pr.name)}</option>`+linkOpts('',true).replace('<option value="" selected>','<option value="">'):linkOpts(v,true)}
function glItemsUI(b){const L=b.it||[],lk=b.on==='lk',full=L.length>=GL_MAX;
 const big=L.reduce((a,x)=>a+(x.src&&x.src.startsWith('data:')?x.src.length*.75:0),0);
 const rows=L.map((it,i)=>`<div class="gli-r"><span class="gli-t${!it.yt&&/\.svg$/i.test(it.src||'')?' sv':''}"><img src="${H(glThumbE(it))}" alt="">${it.yt?'<b aria-hidden="true">▶</b>':''}</span>`+
  `<div class="gli-f"><input type="text" maxlength="120" data-gic="${i}" value="${H(it.cap||'')}" placeholder="${it.yt?'ვიდეოს სათაური':'წარწერა'}" aria-label="წარწერა ${i+1}">${lk?`<select data-gik="${i}" aria-label="ბმული ${i+1}">${glLinkOpts(it.lk||'')}</select>`:''}</div>`+
  `<div class="gli-b"><button type="button" data-giu="${i}" ${i?'':'disabled'} aria-label="წინ">${ic('up')}</button><button type="button" data-gid="${i}" ${i<L.length-1?'':'disabled'} aria-label="უკან">${ic('dn')}</button><button type="button" data-gix="${i}" aria-label="წაშლა">${ic('x')}</button></div></div>`).join('');
 return `<p class="ep-n gli-n">${L.length} / ${GL_MAX}${big>3e5&&!(SRV.on&&SRV.auth)?` · ატვირთული ფოტოები ≈ ${(big/1048576).toFixed(1)} MB. ბრაუზერში ყველაფრისთვის დაახლოებით 5 MB-ია — ბევრი ფოტოსთვის საჭიროა სერვერი.`:''}</p>`+
  (rows?`<div class="gli">${rows}</div>`:'<p class="ep-n">გალერეა ცარიელია.</p>')+
  (full?`<p class="ep-n">მაქსიმუმ ${GL_MAX} — ახლის დასამატებლად ზოგი წაშალე.</p>`:
  `<div class="gli-add"><button type="button" class="ep-b" data-giup="1">${ic('img')} ფოტოების ატვირთვა</button><button type="button" class="ep-b${glPk?' on':''}" data-gpk="1" aria-expanded="${glPk}">${ic('prod')} საიტის სურათებიდან</button></div>`+(glPk?glPicker(b):'')+
  `<div class="ef ef-w"><label>YouTube ვიდეო</label><div class="zm-s"><input type="text" inputmode="url" data-gyt placeholder="youtube.com/watch?v=… ან youtu.be/…" aria-label="YouTube ბმული"><button type="button" class="ef-b" data-gyta="1">დამატება</button></div></div>`)}
function setGl(k,v){const b=glOfS(sel);if(!b)return;if(['n','ap','c','ct','cm'].includes(k))v=v===''||v==null||+v===0?undefined:+v;
 if(v===undefined||v===''||v===false)delete b[k];else b[k]=v;vtPut(b)}
function glAdd(id,items){const b=blk(id);if(!b||b.k!=='gl')return 0;const L=b.it=b.it||[],n=Math.min(items.length,GL_MAX-L.length);
 if(n<items.length)toast('გალერეაში მაქსიმუმ '+GL_MAX+' სურათი ეტევა');L.push(...items.slice(0,n));vtPut(b);commit();return n}
function glInsp(b,st,bgStyle,hide){const z=b.gz,p=z.p,slide=p===5||p===6;
 const seg=(k,lab,v,opts)=>`<div class="ef ef-w"><label>${lab}</label><div class="seg">${opts.map(([x,t])=>`<button type="button" data-gf="${k}" data-gv="${x}" class="${String(v)===String(x)?'on':''}">${t}</button>`).join('')}</div></div>`;
 const tog=(k,lab)=>`<div class="ef ef-t"><label>${lab}</label><div class="ef-in"><label class="tg"><input type="checkbox" data-gft="${k}"${b[k]?' checked':''}><span></span></label></div><span class="ef-rs0"></span></div>`;
 const inp=(k,lab,v,mx,ph)=>`<div class="ef ef-w"><label>${lab}</label><input type="text" data-gf="${k}" maxlength="${mx}" value="${H(v||'')}" placeholder="${H(ph||'')}"></div>`;
 let sty=glLook(z);
 if(!slide){const ck=dev==='m'?'cm':dev==='t'?'ct':'c',mx=dev==='m'?4:dev==='t'?6:8,o=[];for(let c=p===3?2:1;c<=mx;c++)o.push([c,String(c)]);
  sty+=seg(ck,(p===4?'ერთ ეკრანზე ჩანს':'სვეტები')+' — '+DEV[dev][1],b[ck]||GL_COL[p][dev==='m'?2:dev==='t'?1:0],o)+'<p class="ep-n">სვეტების რაოდენობა ცალკეა კომპიუტერზე, პლანშეტზე და ტელეფონზე — ზემოთ შეცვალე ეკრანი.</p>'}
 const on=b.on||'lb';
 const act=seg('on','დაჭერისას',on,[['lb','გადიდება'],['lk','ბმულზე გადასვლა'],['no','არაფერი']])+`<p class="ep-n">${on==='lb'?'ფოტო სრულ ეკრანზე იხსნება, ისრებით და გადასმით გადაიფურცლება.':on==='lk'?'თითოეულს ბმული „ფოტოები და ვიდეოები“ ჯგუფში მიუთითე. ბმულის გარეშე ფოტო გადიდდება.':'ფოტოებზე დაჭერა არაფერს აკეთებს.'} ვიდეო ყოველთვის იხსნება და ჩაირთვება.</p>`+
  (slide?seg('ap','თავისით გადაფურცვლა',b.ap||0,[[0,'არა'],[3,'3 წმ'],[5,'5 წმ'],[8,'8 წმ']])+'<p class="ep-n">მაუსის მიტანისას ან შეხებისას ჩერდება.</p>':
   p===4?'':seg('n','თავიდან ჩანს',b.n||'',[['','ყველა'],[4,'4'],[8,'8'],[12,'12'],[16,'16']])+'<p class="ep-n">დანარჩენი „მეტის ნახვა“ ღილაკით ჩანს.</p>');
 const tx=inp('t','სათაური',b.t,120,'სათაურის გარეშე')+tog('hl','ბოლო სიტყვა სხვა ფერით')+inp('s','ქვესათაური',b.s,240,'')+'<p class="ep-n">სათაურს და ქვესათაურს გვერდზეც შეცვლი — დააჭირე ორჯერ.</p>';
 const look=bgStyle(1)+fNum(st,'r','კუთხეების მომრგვალება','px',0)+fNum(st,'mt','დაშორება ზემოდან','px','')+fNum(st,'pt','შიდა დაშორება ზემოთ','px','')+fNum(st,'pb','შიდა დაშორება ქვემოთ','px','');
 return grp('დიზაინი',sty,1)+grp('ფოტოები და ვიდეოები',glItemsUI(b),1)+grp('დაჭერა და ჩვენება',act,0)+grp('სათაური',tx,0)+grp('ფონი და დაშორებები',look,0)+
  `<div class="ec-c">${hide}</div><div class="ec-c ec-d"><button type="button" class="ep-b dng" data-a2="dupv">${ic('dup')} დუბლირება</button><button type="button" class="ep-b dng" data-a2="delv">${ic('del')} წაშლა</button></div>`}
function glYtAdd(){const b=glOfS(sel),i=$('edI').querySelector('[data-gyt]'),v=i&&i.value.trim();if(!b||!v)return;const id=ytId(v);
 if(!id){toast('ეს YouTube-ის ბმული არ არის — ჩასვი ვიდეოს მისამართი');return}if((b.it||[]).some(x=>x.yt===id)){toast('ეს ვიდეო უკვე გალერეაშია');return}
 if(glAdd(b.id,[{yt:id}]))toast('ვიდეო დაემატა — სათაური ჩაუწერე სიაში')}

document.addEventListener('keydown',e=>{const t=e.target;if(e.key!=='Enter'||!t.matches)return;
 if(t.matches('[data-qln]')){e.preventDefault();const b=t.parentNode.querySelector('[data-qla]');if(b)b.click()}
 else if(t.matches('[data-rsa1],[data-rsa2]')){e.preventDefault();const b=$('edI').querySelector('[data-rsadd]');if(b)b.click()}
 else if(t.matches('[data-gyt]')){e.preventDefault();glYtAdd()}else if(t.matches('[data-gps],[data-gic]'))e.preventDefault()});

/* inspector + panel events */
function numOf(t){const v=t.value;return v===''?undefined:+v}
/* ---------- headings · badges · menu · footer (site-wide) and dividers ----------
   One inspector for all five: 10 design tiles, colours, a few options, my styles. */
const SZK={rh:'hd',rd:'bd',rm:'mn',rf:'ft'},ZN={hd:HD_N,bd:BD_N,mn:MN_N,ft:FT_N,dv:DV_N},ZT={hd:'სათაურები',bd:'ნიშნები',mn:'ზედა მენიუ',ft:'ქვედა ზოლი',dv:'გამყოფი'};
const dvOfS=s=>{const b=s&&s.t==='blk'?blk(s.b):null;return b&&b.k==='dv'?b:null};
const zsK=()=>sel?SZK[sel.t]||(dvOfS(sel)?'dv':''):'';
function zsGet(k){if(k==='dv'){const b=dvOfS(sel);return b?b.dz:null}return (D.layout.ds||{})[k]||null}
const zsCur=k=>clone(zsGet(k)||{p:k==='dv'?6:1});
function zsPut(k,z){if(k==='dv'){const b=dvOfS(sel);if(b){b.dz=lyZs('dv',z)||{p:6};vtPut(b)}return}
 const ds=D.layout.ds=D.layout.ds||{},c=z&&lyZs(k,z);if(c)ds[k]=c;else delete ds[k]}
/* small pictures: a top bar, a footer */
function mnIco(i){const R=(x,y,w,h,f,r)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r==null?1.2:r}" fill="${f}"/>`;
 const dk=i===2||i===3,BG=['#f1ecff','#ffffff','#1c1557','#7b5cf0','#ffffff','#ffffff','#ffffff','#faf8ff','#ffffff','none'][i],tx=dk?'#ffffff':'#1c1557',ac=i===5?'#6b4ee6':i===3?'#ffffff':'#ffc94d';
 const t=i===8?1:i===9?6:i===4?4:3,b=i===8?23:i===9?18:i===4?20:21,m=(t+b)/2,L=i===6?[21,30,39]:[18,27,36],lw=i===8?8.5:7,lh=i===8?2.6:2.1;
 let s=i===4?R(0,0,64,24,'#e9e4fb',0)+R(3,t,58,b-t,'#ffffff',5):i===9?R(0,0,64,24,'#f5f3fb',0)+`<rect x="1" y="${t}" width="62" height="${b-t}" rx="2" fill="none" stroke="#c9c0ec" stroke-dasharray="2 2"/>`:
  i===3?`<defs><linearGradient id="mng" x1="0" x2="1"><stop offset="0" stop-color="#6b4ee6"/><stop offset="1" stop-color="#c15ac4"/></linearGradient></defs>`+R(0,t,64,b-t,'url(#mng)',0):R(0,t,64,b-t,BG,0)+(i===1?R(0,b,64,1.8,'#1c155724',0):'');
 s+=R(i===4?7:5,m-3.2,i===8?12:9,6.4,tx,1.6);
 L.forEach((x,j)=>{const on=j===0&&i!==5;if(i===7)s+=R(x-1.6,m-3.3,lw+3.2,6.6,on?ac:'#ebe6fb',3.3);else if(on)s+=R(x-1.6,m-3.3,lw+3.2,6.6,ac,3.3);
  s+=R(x,m-lh/2,lw,lh,on?(ac==='#ffffff'?'#6b4ee6':'#2b1d00'):dk?'#e9e4ff':'#77729a',1)});
 if(i===5)s+=R(L[0],m+4.2,lw,1.6,ac,.8);
 s+=`<circle cx="${i===4?50:52}" cy="${m}" r="2" fill="${tx}"/><circle cx="${i===4?56:58}" cy="${m}" r="2" fill="${tx}"/>`;
 return `<svg viewBox="0 0 64 24" aria-hidden="true">${s}</svg>`}
function ftIco(i){const R=(x,y,w,h,f,r,o)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r==null?1:r}" fill="${f}"${o?` opacity="${o}"`:''}/>`;
 const lt=i===1||i===8,bg=['#1c1557','#f6f3ff','#14103f','url(#ftg)','#1c1557','#1c1557','#14103f','#1c1557','#f1edfb','#14103f'][i],fg=lt?'#1c1557':'#ffffff',mu=lt?'#9b95bd':'#8f88c9',top=i===4?8:i===6?10:2;
 let s=i===3?`<defs><linearGradient id="ftg" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#6b4ee6"/><stop offset="1" stop-color="#d25fa8"/></linearGradient></defs>`:'';
 s+=R(0,top,64,30-top,bg,0);
 if(i===4)for(let x=0;x<64;x+=8)s+=`<circle cx="${x+4}" cy="${top}" r="4" fill="${bg}"/>`;
 if(i===0)s+=R(0,top,64,30-top,'#4a3bb5',0,.35)+`<circle cx="50" cy="7" r=".9" fill="#fff"/><circle cx="13" cy="20" r=".7" fill="#fff"/><circle cx="34" cy="5" r=".6" fill="#fff"/>`;
 const col=(x,y,w,n,card)=>{let r='';if(card)r+=R(x-2.2,y-2.2,w+4.4,n*3.4+3.6,lt?'#ffffff':'#ffffff1f',2.2);r+=R(x,y,w*.75,1.8,fg,.9);for(let j=1;j<n;j++)r+=R(x,y+j*3.4,w*(.5+.15*(j%2)),1.3,mu,.6);return r};
 if(i===5)s+=R(26,top+4,12,4,fg,1.2)+R(17,top+11,30,1.4,mu,.7)+R(20,top+15,24,1.4,mu,.7)+R(24,top+20,16,1.4,mu,.7);
 else if(i===9)s+=R(5,top+3,15,6,fg,1.4)+R(24,top+5,24,1.8,mu,.8)+R(5,top+12,54,.6,mu,0,.6)+[5,24,43].map(x=>col(x,top+15,12,3)).join('');
 else{const card=i===7||i===8,y=top+(i===6?3:5);s+=R(5,y,10,4.5,fg,1.2)+R(5,y+7,11,1.3,mu,.6)+[22,36,50].map(x=>col(x,y,9,i===6?2:3,card)).join('')}
 if(i!==5&&i!==9)s+=R(5,27,54,.6,mu,0,.6);
 return `<svg viewBox="0 0 64 30" aria-hidden="true">${s}</svg>`}
/* the live tiles of headings and badges get their CSS here (each tile is its own scope) */
function zsTilesCss(k){const z=zsGet(k)||{p:1};
 if(k==='hd')setPrev('edhd',HD_N.map((_,i)=>lyHdCss('.hdt-'+(i+1)+' .hds',{...z,p:i+1,fs:undefined},'b','small')).join('\n'));
 if(k==='bd')setPrev('edbd',BD_N.map((_,i)=>lyBdCss('.bdt-'+(i+1)+' .bdc',{...z,p:i+1,sz:undefined})).join('\n'))}
const hdPrev=c=>`<span class="zt-v hdt ${c}"><span class="hds"><span><b>სათაური</b><small>ქვესათაური</small></span></span></span>`;
const bdPrev=c=>`<span class="zt-v bdt ${c}"><span class="bdc"><span class="tag sale">-30%</span></span></span>`;
function zsTile(k,i,v){if(k==='hd')return hdPrev('hdt-'+(i+1));if(k==='bd')return bdPrev('bdt-'+(i+1));
 if(k==='dv')return `<span class="zt-v dvt">${lyDvHtml({dz:{...v,p:i+1,h:24,w:100,fl:false,th:Math.min(v.th||2,3)}},true)}</span>`;
 return `<span class="zt-v vl-v zsi">${k==='mn'?mnIco(i):ftIco(i)}</span>`}
/* the design panel rows */
function zsRows(){const ds=D.layout.ds||{};setPrev('edzs',lyHdCss('.hdt-cur .hds',ds.hd||{p:1},'b','small')+'\n'+lyBdCss('.bdt-cur .bdc',ds.bd||{p:1}));
 return [['rh','hd'],['rd','bd'],['rm','mn'],['rf','ft']].map(([t,k])=>{const z=ds[k],p=z?z.p:1;
  const pv=k==='hd'?hdPrev('hdt-cur'):k==='bd'?bdPrev('bdt-cur'):`<span class="zt-v vl-v zsi">${k==='mn'?mnIco(p-1):ftIco(p-1)}</span>`;
  return `<button type="button" class="zr-i${sel&&sel.t===t?' on':''}" data-zsite="${t}">${pv}<span class="zr-t"><b>${ZT[k]}</b><small>${z?ZN[k][p-1]:'საწყისი დიზაინი'}</small></span></button>`}).join('')}
function zsInsp(k,extra){const z=zsGet(k),v=z||{p:k==='dv'?6:1},p=v.p;zsTilesCss(k);
 const col=(x,lab,def)=>{const c=v[x];return `<div class="ef ef-c"><label>${lab}</label><div class="ef-in"><input type="color" value="${c||def||'#ffffff'}" data-zsc="${x}" aria-label="${lab}"><span class="ef-cv">${c?c.toUpperCase():'დიზაინის'}</span></div>${c?`<button type="button" class="ef-rs" data-zscr="${x}" aria-label="დიზაინის ფერზე დაბრუნება">${ic('reset')}</button>`:'<span class="ef-rs0"></span>'}</div>`};
 const seg=(x,lab,opts,def)=>{const c=v[x]==null?(def==null?'':def):v[x];return `<div class="ef ef-w"><label>${lab}</label><div class="seg">${opts.map(([y,t])=>`<button type="button" data-zsk="${x}" data-zsv="${y}" class="${String(c)===String(y)?'on':''}">${t}</button>`).join('')}</div></div>`};
 const tog=(x,lab)=>`<div class="ef ef-t"><label>${lab}</label><div class="ef-in"><label class="tg"><input type="checkbox" data-zst="${x}"${v[x]?' checked':''}><span></span></label></div><span class="ef-rs0"></span></div>`;
 const txt=(x,lab,mx,ph)=>`<div class="ef ef-w"><label>${lab}</label><input type="text" data-zsx="${x}" maxlength="${mx}" value="${H(v[x]||'')}" placeholder="${H(ph)}" aria-label="${lab}"></div>`;
 const N=t=>`<p class="ep-n">${t}</p>`;let f='',intro='';
 if(k==='hd'){intro=N('ეს სტილი ეხება სექციების სათაურებს მთელ საიტზე: „სიახლეები“, „ყველა სათამაშო“, ვიტრინები, კატეგორიები, გალერეები. სათაურის ტექსტს გვერდზე შეცვლი — დააჭირე ორჯერ.');
  f=col('c','სათაურის ფერი','#1c1557')+col('ac','აქცენტის ფერი',HD_AC[p-1])+col('sc','ქვესათაურის ფერი','#5f5a82')+seg('al','სწორება',[['','მარცხნივ'],['c','შუაში']])+seg('fs','ზომა',[['','ჩვეული'],[24,'პატარა'],[38,'დიდი'],[52,'ძალიან დიდი']])}
 if(k==='bd'){intro=N('ნიშნები ჩანს პროდუქტის ბარათებზე: ფასდაკლება (-30%) და „ჰიტი“ პოპულარულ სათამაშოებზე. ეს დიზაინი ცვლის ბარათის დიზაინში არჩეულ ნიშნის ფორმას.');
  f=col('sb','ფასდაკლების ფონი','#e0306f')+col('st','ფასდაკლების ტექსტი',p===8?'#e0306f':'#ffffff')+col('hb','„ჰიტის“ ფონი','#1c1557')+col('ht','„ჰიტის“ ტექსტი',p===8?'#1c1557':'#ffffff')+
   txt('hit','„ჰიტის“ წარწერა',14,'ჰიტი')+tog('nh','„ჰიტის“ ნიშნის დამალვა')+seg('sz','ზომა',[['','ჩვეული'],['s','პატარა'],['l','დიდი']])}
 if(k==='mn'){intro=N('ზედა მენიუ ყველა გვერდზე ჩანს. აქ იცვლება მისი სახე, პუნქტები კი — ღილაკით „მენიუს პუნქტები“. აქ არჩეული ფონი ცვლის ადმინის „ფერებში“ არჩეულს.')+`<button type="button" class="ep-b" data-zsmenu="1">${ic('menu')} მენიუს პუნქტები</button>`;
  f=col('bg','ფონის ფერი',MN_BG[p-1]||'#ffffff')+col('c','ტექსტის და ხატულების ფერი',p===3||p===4?'#ffffff':'#1c1557')+col('ac','არჩეული პუნქტის ფერი',p===6||p===4?'#6b4ee6':'#ffc94d')+
   seg('h','სიმაღლე კომპიუტერზე',[['','ჩვეული'],[60,'დაბალი'],[72,'საშუალო'],[84,'მაღალი'],[96,'ძალიან მაღალი']])+tog('ns','ჩამოსქროლვისას მენიუ ზემოთ არ დარჩეს')}
 if(k==='ft'){intro=N('ქვედა ზოლი ყველა გვერდის ბოლოში ჩანს. ტექსტებს გვერდზე შეცვლი — დააჭირე ორჯერ. „ნავიგაციის“ ბმულები მენიუდან მოდის.');
  f=col('bg','ფონის ფერი',FT_BG[p-1])+col('c','ტექსტის ფერი',p===2||p===9?'#5f5a82':'#cfcaf0')+col('ac','ბმულის ფერი მიტანისას',p===2||p===9?'#6b4ee6':'#ffd36b')+
   (p===1||p===8?tog('xi','ფონის სურათის გარეშე'):'')+tog('xn','„ნავიგაციის“ დამალვა')+tog('xc','„კონტაქტის“ დამალვა')+tog('xl','„გამოწერის“ დამალვა')}
 if(k==='dv'){const two=[3,4,6,7,9,10].includes(p),tall=DV_TALL.includes(p);
  f=col('c',two?'მთავარი ფერი':'ფერი',DV_C[p-1][0])+(two?col('c2',p===6?'ვარსკვლავის ფერი':p===9?'ორნამენტის ფერი':'მეორე ფერი',DV_C[p-1][1]):'')+
   (tall?seg('h','სიმაღლე',[[16,'16'],[24,'24'],[40,'40'],[60,'60'],[90,'90'],[130,'130']],p===5?16:60)+(p===5?'':tog('fl','ამოტრიალება')):seg('th','სისქე',[[1,'1'],[2,'2'],[3,'3'],[4,'4'],[6,'6']],2))+
   (DV_FULL.includes(p)?'':seg('w','სიგანე',[[20,'20%'],[40,'40%'],[60,'60%'],[80,'80%'],[100,'100%']],p===3?100:60))}
 const tiles=`<div class="zg">${ZN[k].map((n,i)=>`<button type="button" class="zt${p===i+1?' on':''}" data-zsp="${i+1}" title="${n}">${zsTile(k,i,v)}<small>${n}</small></button>`).join('')}</div>`;
 const my=((D.layout.ds||{}).my||[]).filter(m=>m.k===k);
 const mine=`<div class="zm"><div class="zl">${ic('star')} ჩემი სტილები</div>${my.length?`<div class="zm-l">${my.map(m=>`<button type="button" class="zm-c" data-zsm="${m.id}" title="გამოყენება">${H(m.n)}</button>`).join('')}</div>`:N('აქ გამოჩნდება შენახული სტილები.')}<div class="zm-s"><input type="text" maxlength="40" placeholder="ახალი სტილის სახელი" data-zsn aria-label="სტილის სახელი"><button type="button" class="ef-b" data-zss="1">შენახვა</button></div></div>`;
 if(k==='dv')return grp('დიზაინი',tiles+'<div class="zf">'+f+'</div>'+mine,1)+(extra||'');
 return (intro?`<div class="ec-c">${intro}</div>`:'')+grp('დიზაინი',tiles,1)+grp('ფერები და პარამეტრები','<div class="zf">'+f+'</div>',1)+`<div class="ec-c">${mine}${z?`<button type="button" class="ep-b" data-zs0="1">${ic('reset')} საწყის დიზაინზე დაბრუნება</button>`:''}</div>`}
function dvInsp(b,st,bgStyle,hide){
 return zsInsp('dv',grp('ფონი და დაშორებები',bgStyle(0)+fNum(st,'mt','დაშორება ზემოდან','px','')+fNum(st,'pt','შიდა დაშორება ზემოთ','px','')+fNum(st,'pb','შიდა დაშორება ქვემოთ','px',''),0)+
  `<div class="ec-c">${hide}</div><div class="ec-c ec-d"><button type="button" class="ep-b dng" data-a2="dupv">${ic('dup')} დუბლირება</button><button type="button" class="ep-b dng" data-a2="delv">${ic('del')} წაშლა</button></div>`)}
function zsClick(d){const k=zsK();
 if(d.zsite){const t=d.zsite;select({t});inspOpen=true;showInsp();scrollTo({t});if(innerWidth<=760)openPanel('');return true}
 if(d.zsmenu){openPanel('menu');return true}
 if(!k||!(d.zsp||d.zsk||d.zscr||d.zs0||d.zss||d.zsm))return false;
 if(d.zss){const ds=D.layout.ds=D.layout.ds||{},my=ds.my=ds.my||[],inp=$('edI').querySelector('[data-zsn]'),n=(((inp&&inp.value)||'').trim()||ZT[k]+' '+(my.filter(m=>m.k===k).length+1)).slice(0,40);
  if(my.length>=60){toast('მაქსიმუმ 60 სტილი — ზოგი წაშალე „დიზაინის“ პანელში');return true}my.push({id:uid('m'),k,n,z:zsCur(k)});commit();toast('სტილი „'+n+'“ შენახულია');return true}
 if(d.zsm){const m=((D.layout.ds||{}).my||[]).find(y=>y.id===d.zsm);if(!m)return true;zsPut(k,clone(m.z));commit();toast('სტილი „'+m.n+'“ გამოყენებულია');return true}
 if(d.zs0){zsPut(k,null);commit();toast('საწყისი დიზაინი დაბრუნდა');return true}
 const z=zsCur(k);if(d.zsp)z.p=+d.zsp;else if(d.zscr)delete z[d.zscr];else if(d.zsv==='')delete z[d.zsk];else z[d.zsk]=/^\d+$/.test(d.zsv)?+d.zsv:d.zsv;
 zsPut(k,z);commit();return true}
function zsInput(t,done){const x=t.dataset.zsc||t.dataset.zsx||t.dataset.zst;if(!x)return false;const k=zsK();if(!k)return true;const z=zsCur(k);
 if(t.dataset.zsc){if(!LY_HEX.test(t.value))return true;z[x]=t.value.toLowerCase();const l=t.parentNode.querySelector('.ef-cv');if(l)l.textContent=t.value.toUpperCase()}
 else if(t.dataset.zst){if(t.checked)z[x]=true;else delete z[x]}else z[x]=t.value;
 zsPut(k,z);if(done){commit();return true}clearTimeout(liveT);liveT=setTimeout(()=>{push();zsTilesCss(k)},150);return true}
function inInput(e){const t=e.target;
 if(zsInput(t,false))return;
 if(t.dataset.gf&&t.type==='text'){const b=glOfS(sel);if(b){b[t.dataset.gf]=t.value;clearTimeout(liveT);liveT=setTimeout(()=>{vtPut(b);push()},200)}return}
 if(t.dataset.gz){if(!LY_HEX.test(t.value))return;const b=glOfS(sel);if(!b)return;b.gz[t.dataset.gz]=t.value.toLowerCase();const l=t.parentNode.querySelector('.ef-cv');if(l)l.textContent=t.value.toUpperCase();clearTimeout(liveT);liveT=setTimeout(()=>{vtPut(b);push()},120);return}
 if(t.dataset.gic!=null){const b=glOfS(sel),it=b&&(b.it||[])[+t.dataset.gic];if(it){it.cap=t.value;clearTimeout(liveT);liveT=setTimeout(()=>{vtPut(b);push()},200)}return}
 if(t.hasAttribute('data-gps')){glPkQ=t.value;const q=glPkQ.trim().toLowerCase();t.parentNode.querySelectorAll('.glp-i').forEach(r=>{r.hidden=!!q&&!r.dataset.n.includes(q)});return}
 if(t.hasAttribute('data-gyt')||t.hasAttribute('data-gn'))return;
 if(t.dataset.qf&&t.type==='text'){const b=sqOfS(sel);if(b){b[t.dataset.qf]=t.value;clearTimeout(liveT);liveT=setTimeout(()=>{vtPut(b);push()},200)}return}
 if(t.dataset.qz){if(!LY_HEX.test(t.value))return;const b=sqOfS(sel);if(!b)return;b.sz[t.dataset.qz]=t.value.toLowerCase();const l=t.parentNode.querySelector('.ef-cv');if(l)l.textContent=t.value.toUpperCase();clearTimeout(liveT);liveT=setTimeout(()=>{vtPut(b);push()},120);return}
 if(t.dataset.rsf){const v=t.value;clearTimeout(liveT);liveT=setTimeout(()=>{sxSet(x=>{x[t.dataset.rsf]=v});push()},250);return}
 if(t.hasAttribute('data-rst')){rsTry(t.value);return}
 if(t.dataset.kf&&t.type==='text'){const b=ctOf(sel);if(b){b[t.dataset.kf]=t.value;if(t.dataset.kf==='al'&&t.value&&!b.ah)b.ah='#cats';clearTimeout(liveT);liveT=setTimeout(()=>{vtPut(b);push()},200)}return}
 if(t.dataset.cz!=null){if(!LY_HEX.test(t.value))return;const z=czGet(true);if(!z)return;z[t.dataset.cz]=t.value.toLowerCase();czFix(z,t.dataset.cz);const l=t.parentNode.querySelector('.ef-cv');if(l)l.textContent=z[t.dataset.cz].toUpperCase();clearTimeout(liveT);liveT=setTimeout(()=>push(),120);return}
 if(t.dataset.cd!=null){if(!LY_HEX.test(t.value))return;const z=cdGet(true);if(!z)return;z[t.dataset.cd]=t.value.toLowerCase();const l=t.parentNode.querySelector('.ef-cv');if(l)l.textContent=z[t.dataset.cd].toUpperCase();
  const g=$('edI').querySelector('.cdg');if(g)g.setAttribute('style',lyCdVars(z,true));push(true);return}
 if(t.hasAttribute('data-vps')){pkQ=t.value;const q=pkQ.trim().toLowerCase();t.parentNode.querySelectorAll('.vpk-i').forEach(r=>{r.hidden=!!q&&!r.dataset.n.includes(q)});return}
 if(t.dataset.vf&&t.type==='text'){const b=vtOf(sel);if(b){b[t.dataset.vf]=t.value;clearTimeout(liveT);liveT=setTimeout(()=>{vtPut(b);push()},200)}return}
 if(t.dataset.z){if(t.type==='checkbox'||!LY_HEX.test(t.value))return;const z=zGet(true);if(!z)return;z[t.dataset.z]=t.value.toLowerCase();const l=t.parentNode.querySelector('.ef-cv');if(l)l.textContent=z[t.dataset.z].toUpperCase();push(true);zPrevCss(z,zRole());return}
 if(t.dataset.k){const k=t.dataset.k;let v;if(LY_SP[k]==='c'){if(!LY_HEX.test(t.value))return;v=t.value.toLowerCase();const l=t.parentNode.querySelector('.ef-cv');if(l)l.textContent=v.toUpperCase()}
  else if(t.type==='checkbox')return;else{v=numOf(t);const o=t.parentNode.querySelector(t.type==='range'?'input[type=number]':'input[type=range]');if(o&&v!=null)o.value=v;t.classList.remove('ef-0')}
  setSt(k,v);push(true);return}
 if(t.dataset.f&&(t.tagName==='TEXTAREA'||t.type==='text')){setF(t.dataset.f,t.value);clearTimeout(liveT);liveT=setTimeout(()=>push(),160);return}
 if(t.dataset.nt){const n=(D.layout.nav||[]).find(x=>x.id===t.dataset.nt);if(n){n.t=t.value.slice(0,40);clearTimeout(liveT);liveT=setTimeout(()=>push(),160)}}}
function inChange(e){const t=e.target;
 if(zsInput(t,true))return;
 if(t.dataset.gf&&t.type==='text'){setGl(t.dataset.gf,t.value);commit();return}
 if(t.dataset.gft){setGl(t.dataset.gft,t.checked||undefined);commit();return}
 if(t.dataset.gz){const b=glOfS(sel);if(b&&LY_HEX.test(t.value)){b.gz[t.dataset.gz]=t.value.toLowerCase();vtPut(b)}commit();return}
 if(t.dataset.gic!=null){const b=glOfS(sel);if(b)vtPut(b);commit(true);return}
 if(t.dataset.gik!=null){const b=glOfS(sel),it=b&&(b.it||[])[+t.dataset.gik];if(!it)return;let v=t.value;
  if(v==='*'){v=prompt('ბმული (https://…)','https://');v=v&&v.trim();if(!v||!LY_LINK.test(v)){if(v)toast('ბმული უნდა იწყებოდეს https://-ით');insp();return}}
  if(v)it.lk=v;else delete it.lk;vtPut(b);commit();return}
 if(t.hasAttribute('data-gps')||t.hasAttribute('data-gyt')||t.hasAttribute('data-gn'))return;
 if(t.dataset.qf&&t.type==='text'){setSq(t.dataset.qf,t.value);commit();return}
 if(t.dataset.qft){setSq(t.dataset.qft,t.checked||undefined);commit();return}
 if(t.dataset.qz){const b=sqOfS(sel);if(b&&LY_HEX.test(t.value)){b.sz[t.dataset.qz]=t.value.toLowerCase();vtPut(b)}commit();return}
 if(t.dataset.rsf){sxSet(x=>{x[t.dataset.rsf]=t.value});commit();return}
 if(t.hasAttribute('data-rsh')){sxSet(x=>{if(t.checked)delete x.hi;else x.hi=true});commit();return}
 if(t.hasAttribute('data-rst'))return;
 if(t.dataset.kf){const k=t.dataset.kf;if(k==='ah'&&t.value==='*'){const v=prompt('ბმული (https://…)','https://');if(v&&LY_LINK.test(v.trim()))setKt('ah',v.trim());else{if(v)toast('ბმული უნდა იწყებოდეს https://-ით');insp();return}}else setKt(k,t.value);commit();return}
 if(t.dataset.kff){const b=ctOf(sel);if(b){if(t.checked)b[t.dataset.kff]=true;else delete b[t.dataset.kff];vtPut(b);commit()}return}
 if(t.dataset.cz!=null){const z=czGet(true);if(z&&LY_HEX.test(t.value)){z[t.dataset.cz]=t.value.toLowerCase();czFix(z,t.dataset.cz);czSet(lyCz(z))}commit();return}
 if(t.dataset.cd!=null){const z=cdGet(true);if(z&&LY_HEX.test(t.value))z[t.dataset.cd]=t.value.toLowerCase();commit();return}
 if(t.dataset.vff){const b=vtOf(sel);if(b){if(t.checked)b[t.dataset.vff]=true;else delete b[t.dataset.vff];vtPut(b);commit()}return}
 if(t.dataset.vf){const k=t.dataset.vf;if(k==='ah'&&t.value==='*'){const v=prompt('ბმული (https://…)','https://');if(v&&LY_LINK.test(v.trim()))setVt('ah',v.trim());else{if(v)toast('ბმული უნდა იწყებოდეს https://-ით');insp();return}}
  else setVt(k,t.type==='text'?t.value:t.value);commit();return}
 if(t.dataset.z){const z=zGet(true);if(!z)return;const k=t.dataset.z;if(t.type==='checkbox'){if(t.checked)z[k]=true;else delete z[k]}else if(LY_HEX.test(t.value))z[k]=t.value.toLowerCase();commit();return}
 if(t.dataset.k){const k=t.dataset.k;if(t.type==='checkbox')setSt(k,t.checked);else if(t.tagName==='SELECT')setSt(k,t.value||undefined);else if(LY_SP[k]==='c'){if(LY_HEX.test(t.value))setSt(k,t.value.toLowerCase())}else setSt(k,numOf(t));commit();return}
 if(t.dataset.f){const f=t.dataset.f;
  if(f==='link'){if(t.value==='*'){linkX=true;insp();const x=$('edI').querySelector('[data-f="linkx"]');if(x)x.focus();return}linkX=false;setF('link',t.value)}
  else if(f==='linkx'){const v=t.value.trim();if(v&&!LY_LINK.test(v)){toast('ბმული უნდა იწყებოდეს https://-ით');return}setF('link',v)}
  else if(f==='on'){const b=ban(sel.b);if(b)b.on=t.checked}
  else if(f==='vtx'){const b=blk(sel.vb);if(b){const v=t.value.replace(/\s*\n\s*/g,' ').trim();if(v)b[sel.vk]=v;else if(['t','s','al'].includes(sel.vk))b[sel.vk]='';else delete b[sel.vk];vtPut(b)}}
  else if(f==='tt'){const o=D.texts[sel.k]=D.texts[sel.k]||{},def=FW.ED.txd(sel.k),v=t.value.replace(/\s*\n\s*/g,' ').trim();if(!v||v===def)delete o.t;else o.t=v;if(!Object.keys(o).length)delete D.texts[sel.k]}
  else setF(f,t.value);
  commit();return}
 if(t.dataset.nt){commit(true);return}
 if(t.dataset.nl){const n=(D.layout.nav||[]).find(x=>x.id===t.dataset.nl);if(!n)return;if(t.value==='*'){const v=prompt('ბმული (https://…)','https://');if(v&&LY_LINK.test(v.trim()))n.link=v.trim();else{if(v)toast('ბმული უნდა იწყებოდეს https://-ით');panelR();insp();return}}else n.link=t.value;commit()}}
function setF(f,v){const e=elOf(sel),b=sel.t==='ban'?ban(sel.b):null,o=e||b;if(!o)return;
 if(f==='lvl'||f==='n')v=Math.max(1,Math.min(f==='n'?24:3,Math.round(+v)||1));if(f==='t'&&e&&e.k!=='p')v=String(v).replace(/[\r\n]+/g,' ');o[f]=v}
function inClick(e){const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(zsClick(d))return;
 if(d.gf&&d.gv!=null){setGl(d.gf,d.gv);commit();return}
 if(d.gzp){const x=glOfS(sel);if(!x)return;x.gz.p=+d.gzp;if(!GL_PB[x.gz.p])delete x.gz.pb;vtPut(x);commit();return}
 if(d.gzk){const x=glOfS(sel);if(!x)return;if(d.gzv==='')delete x.gz[d.gzk];else x.gz[d.gzk]=['r','g'].includes(d.gzk)?+d.gzv:d.gzv;vtPut(x);commit();return}
 if(d.gzr){const x=glOfS(sel);if(!x)return;delete x.gz[d.gzr];vtPut(x);commit();return}
 if(d.giu||d.gid){const x=glOfS(sel);if(!x)return;const L=x.it,i=+(d.giu||d.gid),j=d.giu?i-1:i+1;if(j<0||j>=L.length)return;[L[i],L[j]]=[L[j],L[i]];vtPut(x);commit();
  setTimeout(()=>{const n=$('edI').querySelector('[data-'+(d.giu?'giu':'gid')+'="'+j+'"]');if(n&&!n.disabled)n.focus()},40);return}
 if(d.gix){const x=glOfS(sel);if(!x)return;x.it.splice(+d.gix,1);vtPut(x);commit();return}
 if(d.giup){const x=glOfS(sel);if(!x)return;const id=x.id,room=GL_MAX-(x.it||[]).length;if(room<1){toast('გალერეაში მაქსიმუმ '+GL_MAX+' სურათი ეტევა');return}
  pickImg(urls=>{const n=glAdd(id,urls.map(src=>({src})));if(n)toast(n===1?'ფოტო დაემატა':n+' ფოტო დაემატა')},1200,room);return}
 if(d.gpk){glPk=!glPk;insp();if(glPk)setTimeout(()=>{const n=$('edI').querySelector('[data-gps]');if(n)n.focus()},40);return}
 if(d.gpa){const x=glOfS(sel);if(!x)return;if((x.it||[]).some(y=>y.src===d.gpa)){toast('ეს სურათი უკვე გალერეაშია');return}
  const pr=d.gpi&&P.find(p=>p.id===d.gpi),site=GL_SITE.find(s=>s[0]===d.gpa),it={src:d.gpa};if(pr){it.cap=pr.name.slice(0,120);it.lk='#p/'+pr.id}else if(site)it.cap=site[1];
  if(glAdd(x.id,[it])){toast('სურათი დაემატა');setTimeout(()=>{const n=$('edI').querySelector('[data-gpa="'+CSS.escape(d.gpa)+'"]');if(n)n.focus()},40)}return}
 if(d.gyta){glYtAdd();return}
 if(d.gsave){const x=glOfS(sel);if(!x)return;const ds=D.layout.ds=D.layout.ds||{},my=ds.my=ds.my||[],inp=$('edI').querySelector('[data-gn]'),n=((inp&&inp.value)||'').trim()||'გალერეა '+(my.filter(m=>m.k==='gl').length+1);
  if(my.length>=60){toast('მაქსიმუმ 60 სტილი — ზოგი წაშალე „დიზაინის“ პანელში');return}my.push({id:uid('m'),k:'gl',n:n.slice(0,40),z:clone(x.gz)});commit();toast('სტილი „'+n.slice(0,40)+'“ შენახულია');return}
 if(d.gm){const m=((D.layout.ds||{}).my||[]).find(y=>y.id===d.gm),x=glOfS(sel);if(!m||!x)return;x.gz=clone(m.z);vtPut(x);commit();toast('სტილი „'+m.n+'“ გამოყენებულია');return}
 if(d.qf&&d.qv!=null){const v=d.qf==='n'?+d.qv:d.qv;setSq(d.qf,v);commit();return}
 if(d.qzp){const x=sqOfS(sel);if(!x)return;x.sz.p=+d.qzp;if(!SQ_PB[x.sz.p])delete x.sz.pb;vtPut(x);commit();return}
 if(d.qzk){const x=sqOfS(sel);if(!x)return;if(d.qzv==='')delete x.sz[d.qzk];else x.sz[d.qzk]=d.qzk==='r'?+d.qzv:d.qzv;vtPut(x);commit();return}
 if(d.qzr){const x=sqOfS(sel);if(!x)return;delete x.sz[d.qzr];vtPut(x);commit();return}
 if(d.qfl){const x=sqOfS(sel);if(!x)return;const f=x.fl||[];x.fl=f.includes(d.qfl)?f.filter(k=>k!==d.qfl):[...f,d.qfl];vtPut(x);commit();return}
 if(d.qla){const x=sqOfS(sel),i=$('edI').querySelector('[data-qln="'+d.qla+'"]'),v=i&&i.value.trim();if(!x||!v)return;const L=qItems(x,d.qla);if(L.some(y=>y.toLowerCase()===v.toLowerCase())){toast('ეს უკვე არის სიაში');return}
  L.push(v);x[d.qla]=L;vtPut(x);commit();setTimeout(()=>{const n=$('edI').querySelector('[data-qln="'+d.qla+'"]');if(n)n.focus()},40);return}
 if(d.qlx){const x=sqOfS(sel);if(!x)return;const L=qItems(x,d.qlx);L.splice(+d.i,1);x[d.qlx]=L;if(!L.length&&d.qlx==='ex')x.rot=false;vtPut(x);commit();return}
 if(d.qlu){const x=sqOfS(sel);if(!x)return;const L=qItems(x,d.qlu),i=+d.i;if(i>0){[L[i-1],L[i]]=[L[i],L[i-1]];x[d.qlu]=L;vtPut(x);commit()}return}
 if(d.qsave){const x=sqOfS(sel);if(!x)return;const ds=D.layout.ds=D.layout.ds||{},my=ds.my=ds.my||[],inp=$('edI').querySelector('[data-qn]'),n=((inp&&inp.value)||'').trim()||'ძებნა '+(my.filter(m=>m.k==='sq').length+1);
  if(my.length>=60){toast('მაქსიმუმ 60 სტილი — ზოგი წაშალე „დიზაინის“ პანელში');return}my.push({id:uid('m'),k:'sq',n:n.slice(0,40),z:clone(x.sz)});commit();toast('„'+n+'“ შენახულია „ჩემ სტილებში“ ✓');return}
 if(d.qm){const m=((D.layout.ds||{}).my||[]).find(y=>y.id===d.qm),x=sqOfS(sel);if(!m||!x)return;x.sz=clone(m.z);vtPut(x);commit();toast('სტილი „'+m.n+'“ გამოყენებულია');return}
 if(d.rsgo||d.rssite){select({t:'rs'});inspOpen=true;showInsp();if(innerWidth<=760)openPanel('');return}
 if(d.rsi){const IN=(D.layout.sx&&D.layout.sx.in)||Object.keys(SQ_IN),on=IN.includes(d.rsi);if(on&&IN.length<2){toast('ერთი ადგილი მაინც უნდა დარჩეს');return}sxSet(x=>{x.in=on?IN.filter(k=>k!==d.rsi):[...IN,d.rsi]});commit();return}
 if(d.rsk){sxSet(x=>{const v=d.rsk==='hn'?+d.rsv:d.rsv;if(d.rsk==='hp'&&v==='pop'||d.rsk==='hn'&&v===8)delete x[d.rsk];else x[d.rsk]=v});commit();return}
 if(d.rsx!=null){sxSet(x=>{(x.syn=x.syn||[]).splice(+d.rsx,1)});commit();return}
 if(d.rsadd){const I=$('edI'),a=I.querySelector('[data-rsa1]').value.trim(),c=I.querySelector('[data-rsa2]').value.trim();if(!a||!c){toast('შეავსე ორივე ველი');return}
  if(((D.layout.sx||{}).syn||[]).some(y=>y[0].toLowerCase()===a.toLowerCase())){toast('„'+a+'“ უკვე არის სინონიმებში');return}
  sxSet(x=>{(x.syn=x.syn||[]).push([a,c])});commit();setTimeout(()=>{const n=$('edI').querySelector('[data-rsa1]');if(n)n.focus()},40);return}
 if(d.kf&&d.kv!=null){const cur=(ctOf(sel)||{})[d.kf],v=d.kv;setKt(d.kf,['c','ct','cm'].includes(d.kf)&&String(cur)===String(v)?undefined:v);commit();return}
 if(d.kcat){const x=ctOf(sel);if(!x)return;const c=x.ids||[];if(!c.includes(d.kcat)&&c.length>=60){toast('მაქსიმუმ 60 კატეგორია');return}x.ids=c.includes(d.kcat)?c.filter(i=>i!==d.kcat):[...c,d.kcat];vtPut(x);commit();return}
 if(d.kcu){const x=ctOf(sel);if(!x||!x.ids)return;const i=x.ids.indexOf(d.kcu);if(i>0){[x.ids[i-1],x.ids[i]]=[x.ids[i],x.ids[i-1]];commit()}return}
 if(d.czp!=null){const p=+d.czp;if(!p)czSet(null);else{const z=czGet(true);if(z){z.p=p;const x=ctOf(sel);if(x){delete x.c;delete x.ct;delete x.cm}czSet(lyCz(z))}}commit();return}
 if(d.czk){const z=czGet(true);if(!z)return;if(d.czv==='')delete z[d.czk];else z[d.czk]=d.czk==='r'?+d.czv:d.czv;czSet(lyCz(z));commit();return}
 if(d.czone!=null){const z=czGet(true);if(!z)return;if(d.czone==='1'){if(!z.bg){z.bg='#efe8ff';z.fg='#2a2650'}}else{delete z.bg;delete z.fg}czSet(lyCz(z));commit();return}
 if(d.czx){const z=czGet(true);if(!z)return;const x=z.x||[];z.x=x.includes(d.czx)?x.filter(k=>k!==d.czx):[...x,d.czx];if(!z.x.length)delete z.x;czSet(lyCz(z));commit();return}
 if(d.czm){const m=((D.layout.ds||{}).my||[]).find(x=>x.id===d.czm);if(!m||!sel)return;const x=ctOf(sel);if(x){delete x.c;delete x.ct;delete x.cm}czSet(clone(m.z));commit();toast('სტილი „'+m.n+'“ გამოყენებულია');return}
 if(d.czsave){const z=czGet(false);if(!z)return;const ds=D.layout.ds=D.layout.ds||{},my=ds.my=ds.my||[],inp=$('edI').querySelector('[data-czn]'),n=((inp&&inp.value)||'').trim()||'კატეგორიები '+(my.filter(m=>m.k==='cat').length+1);
  if(my.length>=60){toast('მაქსიმუმ 60 სტილი — ზოგი წაშალე „დიზაინის“ პანელში');return}my.push({id:uid('m'),k:'cat',n:n.slice(0,40),z:clone(z)});commit();toast('„'+n+'“ შენახულია „ჩემ სტილებში“ ✓');return}
 if(d.czall){const x=ctOf(sel);if(!x)return;(D.layout.ds=D.layout.ds||{}).cat=clone(x.cz);commit();toast('„კატეგორიების“ გვერდი ახლა ამ სტილითაა ✓');return}
 if(d.czsite){if(pg!=='#cats')goPage('#cats');select({t:'rk'});inspOpen=true;showInsp();if(innerWidth<=760)openPanel('');return}
 if(d.vf&&d.vv!=null){const v=d.vv,cur=(vtOf(sel)||{})[d.vf];setVt(d.vf,['c','ct','cm'].includes(d.vf)&&String(cur)===String(v)?undefined:v);commit();return}
 if(d.vcat){const x=vtOf(sel);if(!x)return;const c=x.cats||[];x.cats=c.includes(d.vcat)?c.filter(i=>i!==d.vcat):[...c,d.vcat];vtPut(x);commit();return}
 if(d.vpk){const x=vtOf(sel);if(!x)return;const c=x.ids||[];if(!c.includes(d.vpk)&&c.length>=60){toast('მაქსიმუმ 60 სათამაშო');return}x.ids=c.includes(d.vpk)?c.filter(i=>i!==d.vpk):[...c,d.vpk];vtPut(x);commit();return}
 if(d.vpu){const x=vtOf(sel);if(!x||!x.ids)return;const i=x.ids.indexOf(d.vpu);if(i>0){[x.ids[i-1],x.ids[i]]=[x.ids[i],x.ids[i-1]];commit()}return}
 if(d.cdp!=null){const p=+d.cdp;if(!p)cdDel();else{const z=cdGet(true);if(z)z.p=p}commit();return}
 if(d.cdk){const z=cdGet(true);if(!z)return;const v=d.cdv;if(v==='')delete z[d.cdk];else z[d.cdk]=['r','sh'].includes(d.cdk)?+v:v;cdSet(lyCd(z));commit();return}
 if(d.cdr){const z=cdGet(false);if(z){delete z[d.cdr];commit()}return}
 if(d.cdx){const z=cdGet(true);if(!z)return;const x=z.x||[];z.x=x.includes(d.cdx)?x.filter(k=>k!==d.cdx):[...x,d.cdx];if(!z.x.length)delete z.x;commit();return}
 if(d.cdm){const m=((D.layout.ds||{}).my||[]).find(x=>x.id===d.cdm);if(!m||!sel)return;cdSet(clone(m.z));commit();toast('სტილი „'+m.n+'“ გამოყენებულია');return}
 if(d.cdsave){const z=cdGet(false);if(!z)return;const ds=D.layout.ds=D.layout.ds||{},my=ds.my=ds.my||[],inp=$('edI').querySelector('[data-cdn]'),n=((inp&&inp.value)||'').trim()||'ბარათი '+(my.filter(m=>m.k==='card').length+1);
  if(my.length>=60){toast('მაქსიმუმ 60 სტილი — ზოგი წაშალე „დიზაინის“ პანელში');return}my.push({id:uid('m'),k:'card',n:n.slice(0,40),z:clone(z)});commit();toast('„'+n+'“ შენახულია „ჩემ სტილებში“ ✓');return}
 if(d.cdall){const x=vtOf(sel);if(!x||!x.cd)return;(D.layout.ds=D.layout.ds||{}).card=clone(x.cd);delete x.cd;commit();toast('საიტის ყველა ბარათი შეიცვალა ✓');return}
 if(d.cdsite){select({t:'rc'});inspOpen=true;showInsp();if(innerWidth<=760)openPanel('');return}
 if(d.zp!=null){const p=+d.zp;if(!p)zDel();else{const z=zGet(true);if(z)z.p=p}commit();return}
 if(d.zk){const z=zGet(true);if(!z)return;const v=isNaN(+d.zv)?d.zv:+d.zv;if(String(z[d.zk])===String(v))delete z[d.zk];else z[d.zk]=v;commit();return}
 if(d.zr){const z=zGet(false);if(z){delete z[d.zr];commit()}return}
 if(d.zm){const m=((D.layout.ds||{}).my||[]).find(x=>x.id===d.zm);if(!m||!sel)return;zSet(clone(m.z));commit();toast('სტილი „'+m.n+'“ გამოყენებულია');return}
 if(d.zsave){const z=zGet(false);if(!z)return;const ds=D.layout.ds=D.layout.ds||{},my=ds.my=ds.my||[],inp=$('edI').querySelector('[data-zn]'),n=((inp&&inp.value)||'').trim()||'სტილი '+(my.length+1);
  if(my.length>=60){toast('მაქსიმუმ 60 სტილი — ზოგი წაშალე „დიზაინის“ პანელში');return}my.push({id:uid('m'),k:'btn',n:n.slice(0,40),z:clone(z)});commit();toast('„'+n+'“ შენახულია „ჩემ სტილებში“ ✓');return}
 if(d.zall){const e=elOf(sel);if(!e||!e.z)return;const ds=D.layout.ds=D.layout.ds||{},z=clone(e.z);if(z.p>8)z.p=3;(ds.btn=ds.btn||{})[e.v]=z;eachBtn(x=>{if(x.v===e.v)delete x.z});commit();toast('ყველა „'+LY_ROLE[e.v]+'“ ღილაკი შეიცვალა ✓');return}
 if(d.zmd){const ds=D.layout.ds;if(ds&&ds.my){ds.my=ds.my.filter(x=>x.id!==d.zmd);if(!ds.my.length)delete ds.my}commit();return}
 if(d.zrole){select({t:'rb',r:d.zrole});inspOpen=true;showInsp();if(innerWidth<=760)openPanel('');return}
 if(d.zcssok){const ta=$('edL').querySelector('[data-zcss]');if(!ta)return;const c=lyCssClean(ta.value);if(c)D.layout.css=c;else delete D.layout.css;commit();toast(c?'CSS გამოყენებულია ✓':'საკუთარი CSS წაიშალა');return}
 if(d.k&&d.v!=null){const st=stH(sel),cur=mv(st,d.k),v=isNaN(+d.v)||d.k==='ar'?d.v:+d.v;setSt(d.k,String(cur)===String(v)&&own(st,d.k)?undefined:v);commit();return}
 if(d.rs){setSt(d.rs,undefined);commit();return}
 if(d.f&&d.v!=null){setF(d.f,isNaN(+d.v)||d.v===''?d.v:+d.v);commit();return}
 if(d.up){const k=d.up;pickImg(url=>{if(k==='src'){const x=elOf(sel);if(x)x.src=url}else setSt(k,url);commit()},k==='bgi'?1920:1400);return}
 if(d.a2){act(d.a2);return}
 if(d.add){addEl(d.add);return}if(d.sec){addSec(d.sec);return}
 if(d.p2){openPanel(d.p2);return}
 if(d.sb){select({t:'blk',b:d.sb});scrollTo(sel);if(innerWidth<=760)openPanel('');return}
 if(d.sban){select({t:'ban',b:d.sban});scrollTo(sel);if(innerWidth<=760)openPanel('');return}
 if(d.bon){const x=ban(d.bon);if(x){x.on=!x.on;commit()}return}
 if(d.su||d.sd){const id=d.su||d.sd;if(blkMove(id,d.su?-1:1)){commit();scrollTo({t:'blk',b:id})}return}
 if(d.sysr){const x=blk(d.sysr);if(x){delete x.off;commit();select({t:'blk',b:x.id});scrollTo(sel);if(innerWidth<=760)openPanel('')}return}
 if(d.sh){const x=blk(d.sh);if(x){setSt('hide',!mv(x.st,'hide'),{t:'blk',b:d.sh});commit()}return}
 if(d.nu||d.nd){const N=D.layout.nav,id=d.nu||d.nd,i=N.findIndex(x=>x.id===id),j=i+(d.nu?-1:1);if(i<0||j<0||j>=N.length)return;[N[i],N[j]]=[N[j],N[i]];commit();return}
 if(d.nx){D.layout.nav=D.layout.nav.filter(x=>x.id!==d.nx);commit();return}
 const x=d.x2;if(!x)return;
 if(x==='pclose')openPanel('');else if(x==='iclose'){inspOpen=false;showInsp()}else if(x==='gohome')goPage('#top');
 else if(x==='navadd'){(D.layout.nav=D.layout.nav||[]).push({id:uid('n'),t:'ახალი პუნქტი',link:'#top'});commit()}
 else if(x==='tocv'){const bb=ban(sel.b);if(bb){bnToCv(bb);commit()}}
 else if(x==='txdef'){const o=D.texts[sel.k];if(o){delete o.t;if(!Object.keys(o).length)delete D.texts[sel.k]}commit()}}

/* ---------- keyboard ---------- */
function key(e){if(!isOpen||!$('edM').hidden)return;const tg=e.target,typing=tg&&(tg.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName)),m=e.ctrlKey||e.metaKey,k=(e.key||'').toLowerCase();
 if(m&&k==='s'){e.preventDefault();save();return}
 if(typing||ed)return;
 if(m&&k==='z'){e.preventDefault();e.shiftKey?redo():undo();return}if(m&&k==='y'){e.preventDefault();redo();return}
 if(m&&k==='d'&&sel){e.preventDefault();act('dup');return}
 if((k==='delete'||k==='backspace')&&sel){e.preventDefault();act('del');return}
 if(k==='escape'){e.preventDefault();e.stopPropagation();if(prev)togglePrev();else if(panel)openPanel('');else if(sel)select(null);else close();return}
 if(k==='enter'&&sel&&editable(sel)){e.preventDefault();startEdit(sel);return}
 if(sel&&onCv(sel)&&k.startsWith('arrow')){e.preventDefault();const st=stH(sel,true),n=node(sel),cvs=n&&n.closest('.cvs');if(!cvs)return;const st1=e.shiftKey?5:.5,cr=cvs.getBoundingClientRect(),nr=n.getBoundingClientRect();
  const x=mv(st,'x')??r1((nr.left-cr.left)/cr.width*100),y=mv(st,'y')??r1((nr.top-cr.top)/cr.height*100);
  if(k==='arrowleft')setSt('x',r1(x-st1));if(k==='arrowright')setSt('x',r1(x+st1));if(k==='arrowup')setSt('y',r1(y-st1));if(k==='arrowdown')setSt('y',r1(y+st1));push(true);clearTimeout(liveT);liveT=setTimeout(()=>commit(),500)}}

window.EDR={open,close,isOpen:()=>isOpen};
})();
