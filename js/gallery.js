/* Aladdin Toy Shop — photo and video galleries of the home page (admin → რედაქტორი → დამატება → გალერეა):
   10 designs, YouTube videos, a full-screen viewer (arrows, keys, swipes). The data rules are lyGlClean() in
   blocks.js. Loaded after search.js (uses sqOn and sqTitle). */
const GLI={play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.6v12.8a1 1 0 0 0 1.5.86l10.4-6.4a1 1 0 0 0 0-1.72L9.5 4.74A1 1 0 0 0 8 5.6z" fill="currentColor"/></svg>',
 l:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
 r:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
 x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'};
/* each design's own look while the admin hasn't changed it: picture shape, captions, hover effect */
const GL_DEF={1:{ar:'1/1',cp:'hover',hv:'zoom'},2:{ar:'',cp:'hover',hv:'zoom'},3:{ar:'1/1',cp:'over',hv:'zoom'},4:{ar:'4/5',cp:'below',hv:'zoom'},5:{ar:'16/9',cp:'over',hv:'no'},
 6:{ar:'16/9',cp:'over',hv:'no'},7:{ar:'1/1',cp:'below',hv:'lift'},8:{ar:'1/1',cp:'below',hv:'zoom'},9:{ar:'4/3',cp:'below',hv:'lift'},10:{ar:'16/9',cp:'below',hv:'zoom'}};
/* designs with a panel colour: the polaroid frame, the card, the cinema wall */
const GL_PB={7:'#ffffff',9:'#ffffff',10:'#14103f'};
const glB=id=>LAYOUT&&LAYOUT.home.find(b=>b.id===id&&b.k==='gl');
const glThumb=it=>it.yt?'https://i.ytimg.com/vi/'+it.yt+'/hqdefault.jpg':it.src;
const glSvg=it=>!it.yt&&/\.svg$/i.test(it.src||'');
const glSlow=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
/* what each block shows now: n pictures shown (show more) · i current slide */
const GLS={};
const glSt=id=>GLS[id]||(GLS[id]={n:0,i:0});

function glItem(b,it,j,cp,ex){const cap=it.cap||'',on=b.on||'lb',hc=!!cap&&cp!=='no',btn=!!it.yt||on!=='no'&&!(on==='lk'&&it.lk);
 const m=`<span class="gl-m"><img src="${esc(glThumb(it))}" alt="${btn?'':esc(cap)}" loading="lazy" decoding="async">${it.yt?`<span class="gl-pl">${GLI.play}</span>`:''}</span>`+(hc?`<span class="gl-c">${esc(cap)}</span>`:'');
 const c='gl-i'+ex+(glSvg(it)?' gl-sv':'')+(hc?' gl-hc':'')+(it.yt?' gl-vd':''),lab=esc(cap||(it.yt?'ვიდეო ':'ფოტო ')+(j+1));
 if(btn)return `<button type="button" class="${c}" data-glo="${j}" aria-label="${it.yt?'ვიდეოს ნახვა':'გადიდება'}: ${lab}">${m}</button>`;
 if(on==='lk'&&it.lk)return `<a class="${c}"${lyHrefAttr(it.lk)}>${m}</a>`;
 return `<div class="${c}">${m}</div>`}

function glDraw(sec){const b=glB(sec.dataset.gl);if(!b)return;const z=b.gz||{p:1},p=z.p,d=GL_DEF[p],S=glSt(b.id),col=GL_COL[p],L=b.it||[];
 const cp=z.cp||d.cp,ar=p===8?'1/1':z.ar||d.ar,slide=p===5||p===6,car=p===4;
 sec.className='sec rv in gl gl'+p+' glc-'+cp+' glh-'+(z.hv||d.hv)+(ar?'':' gl-nat');
 const c2=x=>p===3?Math.max(2,x):x;let v='--gc:'+c2(b.c||col[0])+';--gct:'+c2(b.ct||col[1])+';--gcm:'+c2(b.cm||col[2]);
 if(ar)v+=';--gar:'+ar;if(z.ac)v+=';--gla:'+z.ac+';--glat:'+sqOn(z.ac);if(z.pb)v+=';--glp:'+z.pb+';--glpt:'+sqOn(z.pb);if(z.r!=null)v+=';--glr:'+z.r+'px';if(z.g!=null)v+=';--glg:'+z.g+'px';
 sec.setAttribute('style',v);
 const arrows=car&&L.length>1?`<div class="arr"><button class="ab" type="button" data-gla="l" aria-label="წინა">${GLI.l}</button><button class="ab" type="button" data-gla="r" aria-label="შემდეგი">${GLI.r}</button></div>`:'';
 const hd=b.t||b.s||arrows?`<div class="sh"><div>${b.t?`<h2 data-vtp="t">${sqTitle(b.t,b.hl)}</h2>`:''}${b.s?`<p data-vtp="s">${esc(b.s)}</p>`:''}</div><span class="sp"></span>${arrows}</div>`:'';
 const ed=typeof LY_EDIT!=='undefined'&&LY_EDIT;sec.hidden=!L.length&&!ed;
 if(!L.length){sec.innerHTML=ed?hd+'<div class="empty gl-e">გალერეა ჯერ ცარიელია. ფოტოები და ვიდეოები ემატება სექციის პარამეტრებში.</div>':'';return}
 let body;
 if(slide){const i=S.i=Math.min(S.i,L.length-1),many=L.length>1;
  body=`<div class="gl-ssw"><div class="gl-ss" tabindex="0" role="group" aria-roledescription="სლაიდშოუ" aria-label="${esc(b.t||'გალერეა')}">${L.map((it,j)=>glItem(b,it,j,cp,' gl-sl')).join('')}</div>`+
   (many?`<button type="button" class="gl-nv gl-nl" data-glsn="-1" aria-label="წინა">${GLI.l}</button><button type="button" class="gl-nv gl-nr" data-glsn="1" aria-label="შემდეგი">${GLI.r}</button>`:'')+'</div>'+
   (!many?'':p===6?`<div class="gl-th">${L.map((it,j)=>`<button type="button" class="gl-tb${j===i?' on':''}" data-gls="${j}" aria-label="${j+1} / ${L.length}"${j===i?' aria-current="true"':''}><img src="${esc(glThumb(it))}" alt="" loading="lazy"${glSvg(it)?' class="sv"':''}>${it.yt?`<span class="gl-tp">${GLI.play}</span>`:''}</button>`).join('')}</div>`
    :`<div class="gl-dots">${L.map((it,j)=>`<button type="button" class="gl-dot${j===i?' on':''}" data-gls="${j}" aria-label="${j+1} / ${L.length}"${j===i?' aria-current="true"':''}></button>`).join('')}</div>`)}
 else{const n=car?L.length:Math.min(L.length,S.n||b.n||L.length);
  body=`<div class="gl-g">${L.slice(0,n).map((it,j)=>glItem(b,it,j,cp,'')).join('')}</div>`+(n<L.length?'<div class="more"><button type="button" class="b b-ghost gl-more">მეტის ნახვა</button></div>':'')}
 sec.innerHTML=hd+body;
 if(slide&&S.i){const ss=sec.querySelector('.gl-ss');ss.scrollLeft=S.i*ss.clientWidth}
 if(typeof anim==='function')anim(sec)}

/* slideshows: go to a slide, mark the dot or the thumbnail, play by themselves */
function glGo(sec,i){const ss=sec.querySelector('.gl-ss');if(!ss)return;const n=ss.children.length;i=((i%n)+n)%n;
 ss.scrollTo({left:i*ss.clientWidth,behavior:glSlow()?'auto':'smooth'});glMark(sec,i)}
function glMark(sec,i){const b=glB(sec.dataset.gl);if(!b)return;glSt(b.id).i=i;
 sec.querySelectorAll('[data-gls]').forEach(x=>{const on=+x.dataset.gls===i;x.classList.toggle('on',on);if(on)x.setAttribute('aria-current','true');else x.removeAttribute('aria-current')});
 const th=sec.querySelector('.gl-th'),tb=th&&th.querySelector('.gl-tb.on');
 if(tb&&(tb.offsetLeft<th.scrollLeft||tb.offsetLeft+tb.offsetWidth>th.scrollLeft+th.clientWidth))th.scrollTo({left:tb.offsetLeft-(th.clientWidth-tb.offsetWidth)/2,behavior:glSlow()?'auto':'smooth'})}
let GLT=[];
function glAuto(){if(typeof LY_EDIT!=='undefined'&&LY_EDIT||glSlow())return;
 document.querySelectorAll('.gl5[data-gl],.gl6[data-gl]').forEach(sec=>{const b=glB(sec.dataset.gl);if(!b||!b.ap||(b.it||[]).length<2)return;
  GLT.push(setInterval(()=>{if(document.hidden||GLX||!sec.isConnected||!sec.getClientRects().length||sec.matches(':hover')||sec.contains(document.activeElement))return;glGo(sec,glSt(b.id).i+1)},b.ap*1000))})}
function glRender(){GLT.forEach(clearInterval);GLT=[];document.querySelectorAll('.gl[data-gl]').forEach(glDraw);glAuto()}

/* ---------- the full-screen viewer ---------- */
let GLX=null;
function glOpen(b,i,from){if(!b||!(b.it||[]).length)return;let el=document.getElementById('glb');
 if(!el){el=document.createElement('div');el.id='glb';el.className='glb';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','გალერეა');el.hidden=true;
  el.innerHTML=`<div class="glb-n" aria-live="polite"></div><button type="button" class="glb-x" data-glbx aria-label="დახურვა">${GLI.x}</button>`+
   `<button type="button" class="glb-p" data-glbn="-1" aria-label="წინა">${GLI.l}</button><button type="button" class="glb-nx" data-glbn="1" aria-label="შემდეგი">${GLI.r}</button><figure class="glb-st"></figure>`;
  document.body.appendChild(el)}
 GLX={id:b.id,i,from};el.hidden=false;requestAnimationFrame(()=>el.classList.add('on'));if(typeof lockPage==='function')lockPage();glShow();el.querySelector('.glb-x').focus({preventScroll:true})}
function glShow(){const el=document.getElementById('glb'),b=GLX&&glB(GLX.id),L=b?b.it:[];if(!L.length){glClose();return}
 const i=GLX.i=((GLX.i%L.length)+L.length)%L.length,it=L[i],many=L.length>1;
 el.querySelector('.glb-n').textContent=many?(i+1)+' / '+L.length:'';el.querySelectorAll('.glb-p,.glb-nx').forEach(x=>{x.hidden=!many});
 el.querySelector('.glb-st').innerHTML=(it.yt?`<div class="glb-v"><iframe src="https://www.youtube-nocookie.com/embed/${it.yt}?autoplay=1&amp;rel=0&amp;playsinline=1" title="${esc(it.cap||'ვიდეო')}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`
  :`<img src="${esc(it.src)}" alt="${esc(it.cap||'')}"${glSvg(it)?' class="sv"':''}>`)+(it.cap?`<figcaption class="glb-cap">${esc(it.cap)}</figcaption>`:'')}
function glClose(){const el=document.getElementById('glb');if(!el||el.hidden)return;el.classList.remove('on');el.hidden=true;el.querySelector('.glb-st').innerHTML='';
 if(typeof unlockPage==='function')unlockPage();const f=GLX&&GLX.from;GLX=null;if(f&&f.isConnected)f.focus({preventScroll:true})}

document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;
 const o=t.closest('[data-glo]');if(o){const sec=o.closest('.gl[data-gl]');if(sec)glOpen(glB(sec.dataset.gl),+o.dataset.glo,o);return}
 const a=t.closest('[data-gla]');if(a){const g=a.closest('.gl')&&a.closest('.gl').querySelector('.gl-g');if(g)g.scrollBy({left:(a.dataset.gla==='l'?-1:1)*g.clientWidth*.9,behavior:glSlow()?'auto':'smooth'});return}
 const sn=t.closest('[data-glsn]');if(sn){const sec=sn.closest('.gl');if(sec)glGo(sec,glSt(sec.dataset.gl).i+ +sn.dataset.glsn);return}
 const s=t.closest('[data-gls]');if(s){const sec=s.closest('.gl');if(sec)glGo(sec,+s.dataset.gls);return}
 const mo=t.closest('.gl-more');if(mo){const sec=mo.closest('.gl[data-gl]'),b=sec&&glB(sec.dataset.gl);if(!b)return;const S=glSt(b.id),k=b.n||8,was=S.n||b.n||k;S.n=was+k;glDraw(sec);
  const nx=sec.querySelectorAll('.gl-i')[was];if(nx)nx.focus({preventScroll:true});return}
 if(t.closest('[data-glbx]')){glClose();return}
 const bn=t.closest('[data-glbn]');if(bn&&GLX){GLX.i+=+bn.dataset.glbn;glShow();return}
 if(GLX&&(t.id==='glb'||t.classList.contains('glb-st'))&&Date.now()-glSw>400)glClose()});
document.addEventListener('keydown',e=>{
 if(GLX){const el=document.getElementById('glb');
  if(e.key==='Escape'){e.preventDefault();e.stopPropagation();glClose();return}
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();GLX.i+=e.key==='ArrowLeft'?-1:1;glShow();return}
  if(e.key==='Tab'){const f=[...el.querySelectorAll('button:not([hidden]),iframe')];if(!f.length)return;const i=f.indexOf(document.activeElement);
   if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}return}
 const ss=e.target.classList&&e.target.classList.contains('gl-ss')?e.target:null;
 if(ss&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){e.preventDefault();const sec=ss.closest('.gl');glGo(sec,glSt(sec.dataset.gl).i+(e.key==='ArrowLeft'?-1:1))}},true);
/* swipes in the viewer */
let glPx=null,glSw=0;
document.addEventListener('pointerdown',e=>{glPx=GLX&&e.target.closest&&e.target.closest('#glb')&&!e.target.closest('button,iframe')?[e.clientX,e.clientY]:null},{passive:true});
document.addEventListener('pointerup',e=>{if(!glPx||!GLX)return;const dx=e.clientX-glPx[0],dy=e.clientY-glPx[1];glPx=null;
 if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5){glSw=Date.now();GLX.i+=dx<0?1:-1;glShow()}},{passive:true});
/* a slideshow swiped by hand: mark its slide */
document.addEventListener('scroll',e=>{const t=e.target;if(!t.classList||!t.classList.contains('gl-ss'))return;clearTimeout(t._gt);
 t._gt=setTimeout(()=>{const sec=t.closest('.gl[data-gl]');if(sec)glMark(sec,Math.round(t.scrollLeft/Math.max(1,t.clientWidth)))},80)},true);
addEventListener('hashchange',glClose);
