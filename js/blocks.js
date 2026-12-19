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

/* ---------- designs (admin → რედაქტორი → „დიზაინი“) ----------
   A design is a small object of whitelisted values; the page turns it into CSS here (lyBtnCss), never from raw text.
   Buttons: 10 looks (p), colours c1 main · c2 second · c3 text, shape r, size s, hover effect hv, weight fw, capitals up.
   Saved styles ("ჩემი სტილები") are named copies of a design. */
const LY_IC={arr:'M5 12h14M13 6l6 6-6 6',chev:'M9 6l6 6-6 6',bag:'M6 7h12l1 13H5L6 7zM9 7a3 3 0 0 1 6 0',
 phone:'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2',
 wa:'M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.6zM9 8.6c.2 2.9 2.6 5.3 5.4 5.6l1.1-1.3-1.9-1-.9.8a4 4 0 0 1-2-2l.8-.9-.9-1.9z',
 vb:'M12 3c5 0 8 2.4 8 7.4S17 18 12 18l-3 3v-3.4C5.6 16.6 4 14 4 10.4 4 5.4 7 3 12 3zM13 7.2a3 3 0 0 1 2.8 2.8M10 8.4c.2 2.4 2 4.3 4.3 4.6',
 msg:'M12 3c5 0 9 3.6 9 8.2s-4 8.2-9 8.2c-1 0-2-.1-2.9-.4L5 21v-3.6C3.8 16 3 13.7 3 11.2 3 6.6 7 3 12 3zM7.5 13.5l3-3.2 2.6 2 3.4-3.6',
 heart:'M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z',star:'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z',
 gift:'M20 12v8H4v-8M2 7h20v5H2zM12 20V7M12 7C10 3 6 3 6 5.5S10 7 12 7zM12 7c2-4 6-4 6-1.5S14 7 12 7z',spark:'M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6',
 pin:'M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',mail:'M3 6h18v12H3zM3 7l9 6 9-6',
 tag:'M3 12V4h8l10 10-8 8L3 12zM7.5 7.5h.01',play:'M7 4l13 8-13 8z',check:'M5 12l5 5L20 7'};
const LY_ICN={arr:'ისარი',chev:'კუთხე',bag:'კალათა',phone:'ტელეფონი',wa:'WhatsApp',vb:'Viber',msg:'Messenger',heart:'გული',star:'ვარსკვლავი',gift:'საჩუქარი',spark:'ნაპერწკალი',pin:'მისამართი',mail:'ფოსტა',tag:'ფასი',play:'ვიდეო',check:'მონიშვნა'};
const lyIco=k=>LY_IC[k]?'<svg class="bi-s" viewBox="0 0 24 24" aria-hidden="true"><path d="'+LY_IC[k]+'"/></svg>':'';
const LY_BTN=['შევსებული','ჩარჩოიანი','კაფსულა','გრადიენტი','მოცულობითი','მინისებრი','რბილი','ხაზგასმული','ხატულით','მრგვალი ხატულა'];
const LY_HV={no:'არა',lift:'აწევა',grow:'გადიდება',glow:'ნათება',dark:'ფერი',shine:'ბზინვა'},LY_BR=[0,6,12,20,99],LY_BSZ={s:[40,16,14],m:[50,24,15.5],l:[58,32,17]};
const LY_ROLE={gold:'მთავარი (ოქროსფერი)',ghost:'მეორადი (ღია)',ink:'მუქი'},LY_BDEF={gold:'#ffc94d',ghost:'#ffffff',ink:'#1c1557'};
function lyZb(z){if(!z||typeof z!=='object'||Array.isArray(z))return null;const o={p:Math.min(10,Math.max(1,Math.round(+z.p)||1))};
 ['c1','c2','c3'].forEach(k=>{if(typeof z[k]==='string'&&LY_HEX.test(z[k]))o[k]=z[k].toLowerCase()});
 if(LY_BR.includes(z.r))o.r=z.r;if(z.s in LY_BSZ)o.s=z.s;if(z.hv in LY_HV)o.hv=z.hv;if([400,600,800].includes(z.fw))o.fw=z.fw;if(z.up===true)o.up=true;return o}
const lyRgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
const lyA=(c,a)=>'rgba('+lyRgb(c).join(',')+','+a+')';
const lyMix=(a,b,p)=>{const x=lyRgb(a),y=lyRgb(b);return '#'+x.map((v,i)=>Math.round(v+(y[i]-v)*p).toString(16).padStart(2,'0')).join('')};
const lyLum=c=>lyRgb(c).reduce((s,v,i)=>{v/=255;return s+[.2126,.7152,.0722][i]*(v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4))},0);
const lyOn=c=>lyLum(c)>.4?'#1c1557':'#ffffff';
/* one button design → CSS for selector S (a simple selector, no commas). Everything sits in :where() so that the
   settings of a single element (its own colour, size… compiled by lyComp) still win over the design. */
function lyBtnCol(z,role){const p=z.p||1,c1=z.c1||(role==='ghost'&&[2,4,6,7,8].includes(p)?'#2a2650':LY_BDEF[role]||'#ffc94d'),dk=lyLum(c1)>.4;
 return {c1,dk,c2:z.c2||(p===4?lyMix(c1,dk?'#ff7a59':'#8f6bff',.6):p===8?c1:lyMix(c1,'#000000',.28)),
  c3:z.c3||(p===2||p===8?(dk?lyMix(c1,'#000000',.55):c1):p===7?lyMix(c1,'#000000',dk?.6:.15):lyOn(c1))}}
function lyBtnCss(S,z,role){const p=z.p||1,{c1,c2,c3}=lyBtnCol(z,role),
 r=z.r!=null?z.r:[12,12,99,14,16,14,12,0,99,99][p-1],[h,px,fs]=LY_BSZ[z.s||'m'],hv=z.hv||['dark','dark','lift','glow','lift','lift','dark','no','lift','grow'][p-1];
 const b={display:'inline-flex','align-items':'center','justify-content':'center',gap:'10px',height:h+'px','min-height':'0',padding:'0 '+px+'px','font-size':fs+'px',
  'font-weight':String(z.fw||600),'border-radius':(r>=99?'999px':r+'px'),border:'0',background:'none','box-shadow':'none',color:c3,'-webkit-text-fill-color':c3,
  'text-decoration':'none','text-transform':z.up?'uppercase':'none','letter-spacing':z.up?'.05em':'normal',transform:'none',filter:'none','backdrop-filter':'none',
  transition:'transform .2s ease,box-shadow .25s ease,background .2s ease,color .2s ease,filter .2s ease'},H={},X=[],W=x=>':where('+S+x+')';
 if(p===1)Object.assign(b,{background:c1,'box-shadow':'0 6px 16px -8px '+lyA(c2,.6)});
 if(p===2)Object.assign(b,{border:'2px solid '+c1});
 if(p===3)Object.assign(b,{background:c1,'box-shadow':'0 10px 24px -10px '+lyA(c1,.75)});
 if(p===4)Object.assign(b,{background:'linear-gradient(135deg,'+c1+','+c2+')','box-shadow':'0 10px 26px -10px '+lyA(c2,.7)});
 if(p===5)Object.assign(b,{background:'linear-gradient(180deg,'+lyMix(c1,'#ffffff',.28)+','+c1+')','box-shadow':'inset 0 -4px 0 '+c2+',0 8px 20px -10px '+lyA(c2,.8)});
 if(p===6)Object.assign(b,{background:lyA(c1,.24),border:'1px solid rgba(255,255,255,.55)','backdrop-filter':'blur(10px) saturate(1.4)','box-shadow':'0 8px 24px -12px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.5)'});
 if(p===7)Object.assign(b,{background:lyA(c1,.18)});
 if(p===8)Object.assign(b,{padding:'0 2px','text-decoration':'underline','text-decoration-thickness':'2px','text-underline-offset':'7px','text-decoration-color':c2,transition:'text-underline-offset .2s ease,color .2s ease'});
 if(p===9){Object.assign(b,{background:c1,'padding-right':Math.max(5,(h-36)/2+2)+'px','box-shadow':'0 10px 24px -12px '+lyA(c1,.8)});X.push(W(' .bi')+'{width:'+(h-14)+'px;height:'+(h-14)+'px;border-radius:50%;background:'+(z.c2||lyA(c3,.2))+';color:'+c3+'}')}
 if(p===10){Object.assign(b,{width:h+'px','min-width':'0',flex:'none',padding:'0',background:c1,'border-radius':(r>=99?'50%':r+'px'),'box-shadow':'0 8px 20px -10px '+lyA(c2,.8)});X.push(W(' [data-p=t]')+'{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}')}
 if(hv==='lift'){H.transform='translateY(-3px)';if(p!==8&&p!==2)H['box-shadow']='0 16px 30px -12px '+lyA(p===4?c2:c1,.75)+(p===5?',inset 0 -4px 0 '+c2:'')}
 if(hv==='grow')H.transform='scale(1.05)';
 if(hv==='glow')H['box-shadow']='0 0 0 4px '+lyA(c1,.28)+',0 12px 32px -8px '+lyA(c1,.7);
 if(hv==='dark'){if(p===2){H.background=c1;H.color=H['-webkit-text-fill-color']=lyOn(c1)}else if(p===7)H.background=lyA(c1,.32);else if(p===8)H['text-underline-offset']='3px';else H.filter='brightness(.92) saturate(1.15)'}
 if(hv==='shine'){b.position='relative';b.overflow='hidden';X.push(W('')+'::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(110deg,transparent 30%,rgba(255,255,255,.5) 50%,transparent 70%);transform:translateX(-130%);transition:transform .75s ease}');H['--shine']='1'}
 const im=o=>Object.keys(o).map(k=>k+':'+o[k]+'!important').join(';');
 /* hover effects only where there is a mouse: on phones a tap would leave them "stuck" */
 return W('')+'{'+im(b)+'}'+(Object.keys(H).length?'@media(hover:hover){'+W(':hover')+'{'+im(H)+'}'+(hv==='shine'?W(':hover')+'::after{transform:translateX(130%)!important}':'')+'}':'')+W(':active')+'{transform:'+(hv==='lift'?'translateY(0)':'scale(.97)')+'!important}'+X.map(x=>x.replace(/;/g,'!important;').replace(/\}$/,'!important}')).join('')}
/* site-wide designs + saved styles */
function lyDsClean(s){const o={};if(!s||typeof s!=='object'||Array.isArray(s))return o;
 if(s.btn&&typeof s.btn==='object'&&!Array.isArray(s.btn)){const b={};Object.keys(LY_ROLE).forEach(r=>{const z=lyZb(s.btn[r]);if(z){if(z.p>8)z.p=3;b[r]=z}});if(Object.keys(b).length)o.btn=b}
 const cd=lyCd(s.card);if(cd)o.card=cd;const cz=lyCz(s.cat);if(cz)o.cat=cz;['hd','bd','mn','ft'].forEach(k=>{const z=lyZs(k,s[k]);if(z)o[k]=z});
 if(Array.isArray(s.my)){const seen=new Set(),m=[];s.my.slice(0,60).forEach(x=>{if(!x||typeof x.id!=='string'||!LY_ID.test(x.id)||seen.has(x.id)||!['btn','card','cat','sq','gl','hd','bd','mn','ft','dv'].includes(x.k))return;const z=ZS[x.k]?lyZs(x.k,x.z):x.k==='card'?lyCd(x.z):x.k==='cat'?lyCz(x.z):x.k==='sq'?lySz(x.z):x.k==='gl'?lyGz(x.z):lyZb(x.z),n=lyTx(x.n,40).trim();if(z&&n){seen.add(x.id);m.push({id:x.id,k:x.k,n,z})}});if(m.length)o.my=m}
 return o}
/* ---------- product cards: 10 designs (cd) ----------
   A card design = preset p 1–10 + colours bg (card) · tx (text) · ac (accent: price, cart button) · ph (photo background),
   corners r, shadow sh, photo shape ar, hover effect hv, hidden parts x, cart button at, badge bs, text align ta, photo
   colour mode pm. The page gets classes (cd cd<p> …) on each card and CSS variables (--cd-…) on the card's area. */
const CD_N=['კლასიკური','მინიმალური','ჩარჩოიანი','ჩრდილიანი','სრული ფოტო','მრგვალი ფოტო','ჰორიზონტალური','კატეგორიის ფერით','ცენტრირებული','მუქი პრემიუმ'];
const CD_R=[0,8,16,24,32],CD_AR=['1/1','4/5','3/4','4/3'],CD_HV={no:'არა',lift:'აწევა',zoom:'ფოტოს გადიდება',glow:'ნათება'},
 CD_X={tag:'ნიშანი (-30%)',fav:'გული',meta:'ასაკი, კატეგორია',old:'ძველი ფასი',add:'კალათის ღილაკი'};
function lyCd(z){if(!z||typeof z!=='object'||Array.isArray(z))return null;const p=Math.round(+z.p);if(!(p>=1&&p<=10))return null;const o={p};
 ['bg','tx','ac','ph'].forEach(k=>{if(typeof z[k]==='string'&&LY_HEX.test(z[k]))o[k]=z[k].toLowerCase()});
 if(CD_R.includes(z.r))o.r=z.r;if([0,1,2,3].includes(z.sh))o.sh=z.sh;if(CD_AR.includes(z.ar))o.ar=z.ar;if(z.hv in CD_HV)o.hv=z.hv;
 if(Array.isArray(z.x)){const x=Object.keys(CD_X).filter(k=>z.x.includes(k));if(x.length)o.x=x}
 if(z.at==='tx'||z.at==='full')o.at=z.at;if(z.bs==='sq'||z.bs==='rib')o.bs=z.bs;if(z.ta==='c')o.ta='c';if(z.pm==='cat'||z.pm==='none')o.pm=z.pm;return o}
/* classes for one card */
function lyCdCls(z){if(!z)return '';return ' cd cd'+z.p+(z.x||[]).map(k=>' cdx-'+k).join('')+(z.at?' cda-'+z.at:'')+(z.bs?' cdb-'+z.bs:'')+(z.ta==='c'?' cdt-c':'')+(z.hv?' cdh-'+z.hv:'')+(z.pm?' cdp-'+z.pm:'')}
/* CSS variables of a design; reset = also clear what is not set (a vitrine's own design must not take the site's colours) */
function lyCdVars(z,reset){const V=[],S=(k,v)=>{if(v!=null&&v!=='')V.push('--cd-'+k+':'+v);else if(reset)V.push('--cd-'+k+':initial')};z=z||{};
 S('bg',z.bg);S('tx',z.tx);S('ac',z.ac);S('act',z.ac?lyOn(z.ac):'');S('ph',z.ph);S('r',z.r!=null?z.r+'px':'');S('sh',z.sh!=null?LY_SH[z.sh]:'');S('ar',z.ar||'');return V.join(';')}

/* ---------- vitrines (block kind 'vt'): product showcases the admin adds, sets up and removes ----------
   Which products (by), their order (sort), how many (n), one of 10 layouts (lay), filters (fc categories · fsl sale ·
   fs sort · fa age), what is under them (more), title t · subtitle s · "see all" link al/ah, own card design cd. */
const VT_LAY=['ბადე','კარუსელი','სია','მოზაიკა','გამორჩეული','ჩანართები','კატალოგი','მოძრავი ზოლი','კომპაქტური','დღის შეთავაზება'];
const VT_BY={all:'ყველა სათამაშო',cat:'კატეგორიიდან',sale:'ფასდაკლებით',new:'სიახლეები',pick:'ხელით არჩეული',age:'ასაკით',price:'ფასით',brand:'ბრენდით'};
const VT_SORT={pop:'პოპულარული',my:'ჩვეული რიგით',new:'ბოლოს დამატებული',pa:'ფასი: იაფიდან',pd:'ფასი: ძვირიდან',ds:'ფასდაკლება',nm:'სახელით'};
const VT_MORE={more:'„მეტის ნახვა“',pages:'გვერდები',link:'ბმული',none:'არაფერი'},VT_AGE=['2-4','5-7','8+'];
/* columns per screen size by layout [computer, tablet, phone] */
const VT_COL={1:[4,3,2],2:[4,3,2],3:[2,1,1],4:[4,3,2],5:[4,3,2],6:[4,3,2],7:[3,2,2],8:[4,3,2],9:[6,4,3],10:[2,2,2]};
const lyInt=(v,a,b)=>{const n=Math.round(+v);return Number.isFinite(n)&&n>=a&&n<=b?n:undefined};
function lyVtClean(b){const o={id:b.id,k:'vt',st:lyStClean(b.st),lay:lyInt(b.lay,1,10)||1,by:b.by in VT_BY?b.by:'all',sort:b.sort in VT_SORT?b.sort:'pop',n:lyInt(b.n,1,60)||8,more:b.more in VT_MORE?b.more:'more'};
 o.t=lyTx(b.t,120);o.s=lyTx(b.s,240);const al=lyTx(b.al,40).trim(),ah=lyLnk(b.ah);if(al)o.al=al;if(ah)o.ah=ah;const mt=lyTx(b.mt,40).trim();if(mt)o.mt=mt;
 if(o.by==='cat'&&Array.isArray(b.cats)){const c=[...new Set(b.cats.filter(x=>typeof x==='string'&&LY_CAT.test(x)))].slice(0,30);if(c.length)o.cats=c}
 if(o.by==='pick'&&Array.isArray(b.ids)){const c=[...new Set(b.ids.filter(x=>typeof x==='string'&&/^[\w-]{1,40}$/.test(x)))].slice(0,60);if(c.length)o.ids=c}
 if(o.by==='age'&&VT_AGE.includes(b.age))o.age=b.age;
 if(o.by==='price'){const a=+b.pmin,z=+b.pmax;if(b.pmin!==''&&b.pmin!=null&&Number.isFinite(a)&&a>=0)o.pmin=Math.min(1e6,a);if(b.pmax!==''&&b.pmax!=null&&Number.isFinite(z)&&z>=0)o.pmax=Math.min(1e6,z)}
 if(o.by==='brand'){const x=lyTx(b.brand,80).trim();if(x)o.brand=x}
 ['fc','fsl','fs','fa','cnt'].forEach(k=>{if(b[k]===true)o[k]=true});
 const c=lyInt(b.c,1,6),ct=lyInt(b.ct,1,4),cm=lyInt(b.cm,1,3);if(c)o.c=c;if(ct)o.ct=ct;if(cm)o.cm=cm;
 if([3,5,8].includes(b.ap))o.ap=b.ap;if([1,2,3].includes(b.sp))o.sp=b.sp;
 if(typeof b.end==='string'&&/^20\d\d-[01]\d-[0-3]\d$/.test(b.end))o.end=b.end;const dl=lyTx(b.dl,40).trim();if(dl)o.dl=dl;
 const cd=lyCd(b.cd);if(cd)o.cd=cd;return o}

/* ---------- categories: 10 styles (block kind 'ct' on the home page + the categories page) ----------
   A style = preset p 1–10 + what stands for a category vi (photo · ic emoji · num number · no nothing), one colour for
   all instead of each category's own (bg, fg), corners r, hover hv, photo shape ar, hidden parts x. */
const CZ_N=['ფილები','წრეები','ფოტო ბარათები','სია','ღილაკები','მოზაიკა','კარუსელი','ხატულები','ფართო ბანერები','კატალოგი'];
const CZ_X={cnt:'რაოდენობა',sub:'ქვეკატეგორიები',arr:'ისარი'};
/* columns per screen size by style [computer, tablet, phone]; pills (5) just wrap */
const CZ_COL={1:[4,3,2],2:[8,5,4],3:[4,3,2],4:[3,2,1],5:[0,0,0],6:[4,2,2],7:[4,3,2],8:[8,6,4],9:[2,2,1],10:[4,3,2]};
const CT_WH={top:'მთავარი კატეგორიები',all:'ყველა, ქვეკატეგორიებითაც',pick:'ხელით არჩეული'};
function lyCz(z){if(!z||typeof z!=='object'||Array.isArray(z))return null;const p=Math.round(+z.p);if(!(p>=1&&p<=10))return null;const o={p};
 if(['ic','num','no'].includes(z.vi))o.vi=z.vi;['bg','fg'].forEach(k=>{if(typeof z[k]==='string'&&LY_HEX.test(z[k]))o[k]=z[k].toLowerCase()});if(!o.bg)delete o.fg;
 if(CD_R.includes(z.r))o.r=z.r;if(z.hv in CD_HV)o.hv=z.hv;if(CD_AR.includes(z.ar))o.ar=z.ar;
 if(Array.isArray(z.x)){const x=Object.keys(CZ_X).filter(k=>z.x.includes(k));if(x.length)o.x=x}return o}
function lyCtClean(b){const o={id:b.id,k:'ct',st:lyStClean(b.st),cz:lyCz(b.cz)||{p:1},wh:b.wh in CT_WH?b.wh:'top'};
 o.t=lyTx(b.t,120);o.s=lyTx(b.s,240);const al=lyTx(b.al,40).trim(),ah=lyLnk(b.ah);if(al)o.al=al;if(ah)o.ah=ah;
 if(o.wh==='pick'&&Array.isArray(b.ids)){const c=[...new Set(b.ids.filter(x=>typeof x==='string'&&LY_CAT.test(x)))].slice(0,60);if(c.length)o.ids=c}
 if(b.he===true)o.he=true;const c=lyInt(b.c,1,8),ct=lyInt(b.ct,1,6),cm=lyInt(b.cm,1,4);if(c)o.c=c;if(ct)o.ct=ct;if(cm)o.cm=cm;return o}

/* ---------- search: 10 designs (block kind 'sq') + the site's search settings (LAYOUT.sx) ----------
   A design = preset p 1–10 + accent ac (button, focus ring) · panel colour pb · corners r · field size h (s l) · alignment al (l c). */
const SQ_N=['კლასიკური','ფერადი ბანერი','მინიმალური','გვერდითი','ბარათი','მინისებრი','ზოლი','დიდი','სათამაშო','მუქი'];
const SQ_R=[0,8,16,24,99],SQ_FL={cat:'კატეგორიები',age:'ასაკი',sort:'დალაგება'},SQ_IN={n:'სახელში',c:'კატეგორიაში',b:'ბრენდში',d:'აღწერაში',k:'კოდში'};
function lySz(z){if(!z||typeof z!=='object'||Array.isArray(z))return null;const p=Math.round(+z.p);if(!(p>=1&&p<=10))return null;const o={p};
 ['ac','pb'].forEach(k=>{if(typeof z[k]==='string'&&LY_HEX.test(z[k]))o[k]=z[k].toLowerCase()});
 if(SQ_R.includes(z.r))o.r=z.r;if(['s','l'].includes(z.h))o.h=z.h;if(['l','c'].includes(z.al))o.al=z.al;return o}
const lyList=(a,n,m)=>Array.isArray(a)?[...new Set(a.map(x=>lyTx(x,m).trim()).filter(Boolean))].slice(0,n):[];
function lySqClean(b){const o={id:b.id,k:'sq',st:lyStClean(b.st),sz:lySz(b.sz)||{p:1}};
 o.t=lyTx(b.t,120);o.s=lyTx(b.s,240);if(b.hl===true)o.hl=true;
 const ph=lyTx(b.ph,80).trim();if(ph)o.ph=ph;const ex=lyList(b.ex,12,40);if(ex.length)o.ex=ex;if(b.rot===true)o.rot=true;
 o.bm=['ic','no'].includes(b.bm)?b.bm:'txt';const bt=lyTx(b.bt,30).trim();if(bt)o.bt=bt;
 if(b.tg===true)o.tg=true;const tl=lyTx(b.tl,40);if(tl.trim())o.tl=tl;const tags=lyList(b.tags,12,30);if(tags.length)o.tags=tags;
 if(b.cs===true)o.cs=true;o.rw=b.rw==='drop'?'drop':'type';const n=lyInt(b.n,4,24);if(n)o.n=n;
 if(Array.isArray(b.fl)){const f=Object.keys(SQ_FL).filter(k=>b.fl.includes(k));if(f.length)o.fl=f}return o}
/* where to look, the admin's own synonyms, the "nothing found" text, the header search window */
function lySx(x){const o={};if(!x||typeof x!=='object'||Array.isArray(x))return o;
 if(Array.isArray(x.in)){const i=Object.keys(SQ_IN).filter(k=>x.in.includes(k));if(i.length&&i.length<5)o.in=i}
 if(Array.isArray(x.syn)){const sy=[];x.syn.slice(0,60).forEach(q=>{if(!Array.isArray(q))return;const a=lyTx(q[0],40).trim(),b=lyTx(q[1],40).trim();if(a&&b&&!sy.some(r=>r[0].toLowerCase()===a.toLowerCase()))sy.push([a,b])});if(sy.length)o.syn=sy}
 const nf=lyTx(x.nf,120).trim();if(nf)o.nf=nf;if(x.hi===true)o.hi=true;if(['sale','cat','no'].includes(x.hp))o.hp=x.hp;const hn=lyInt(x.hn,3,12);if(hn)o.hn=hn;return o}

/* ---------- galleries: 10 designs (block kind 'gl'), photos and YouTube videos ----------
   A design = preset p 1–10 + accent ac (play button, dots, ring) · panel colour pb · corners r · gap g · picture shape ar ·
   hover effect hv · captions cp. An item = a picture src (this site's or uploaded) or a YouTube video id yt, a caption, a link. */
const GL_N=['ბადე','მოზაიკა','კოლაჟი','კარუსელი','სლაიდშოუ','ფილმის ზოლი','პოლაროიდი','წრეები','ბარათები','კინო'];
const GL_COL={1:[4,3,2],2:[4,3,2],3:[4,3,2],4:[4,3,1],5:[1,1,1],6:[1,1,1],7:[4,3,2],8:[6,4,3],9:[3,2,2],10:[3,2,1]};
const GL_R=[0,6,12,20,28],GL_G=[0,6,12,20,28],GL_AR=['1/1','4/5','3/4','4/3','3/2','16/9'],GL_HV=['zoom','lift','dim','no'],GL_CP=['below','over','hover','no'],LY_YT=/^[\w-]{11}$/,GL_MAX=40;
function lyGz(z){if(!z||typeof z!=='object'||Array.isArray(z))return null;const p=Math.round(+z.p);if(!(p>=1&&p<=10))return null;const o={p};
 ['ac','pb'].forEach(k=>{if(typeof z[k]==='string'&&LY_HEX.test(z[k]))o[k]=z[k].toLowerCase()});
 if(GL_R.includes(z.r))o.r=z.r;if(GL_G.includes(z.g))o.g=z.g;if(GL_AR.includes(z.ar))o.ar=z.ar;if(GL_HV.includes(z.hv))o.hv=z.hv;if(GL_CP.includes(z.cp))o.cp=z.cp;return o}
function lyGlItem(x){if(!x||typeof x!=='object'||Array.isArray(x))return null;const y={};
 if(typeof x.yt==='string'&&LY_YT.test(x.yt))y.yt=x.yt;else if(typeof x.src==='string'&&LY_IMG.test(x.src))y.src=x.src;else return null;
 const c=lyTx(x.cap,120).trim();if(c)y.cap=c;const l=lyLnk(x.lk);if(l)y.lk=l;return y}
function lyGlClean(b){const o={id:b.id,k:'gl',st:lyStClean(b.st),gz:lyGz(b.gz)||{p:1}};
 o.t=lyTx(b.t,120);o.s=lyTx(b.s,240);if(b.hl===true)o.hl=true;
 o.it=(Array.isArray(b.it)?b.it:[]).slice(0,GL_MAX).map(lyGlItem).filter(Boolean);
 if(['lk','no'].includes(b.on))o.on=b.on;const n=lyInt(b.n,4,40);if(n)o.n=n;if([3,5,8].includes(b.ap))o.ap=b.ap;
 const c=lyInt(b.c,1,8),ct=lyInt(b.ct,1,6),cm=lyInt(b.cm,1,4);if(c)o.c=c;if(ct)o.ct=ct;if(cm)o.cm=cm;return o}

/* ---------- headings · badges · menu · footer (site-wide, LAYOUT.ds.hd/bd/mn/ft) and dividers (a block, k:'dv') ----------
   Each is a preset p 1–10 plus a few colours and options. ZS lists what each may hold; lyZs keeps only that. */
const HD_N=['კლასიკური','ხაზი ქვემოთ','მარკერი','გვერდითი ხაზები','ვერტიკალური ზოლი','ეტიკეტი','გრადიენტი','3D ჩრდილი','ჩარჩო','ტალღოვანი ხაზი'];
const BD_N=['კლასიკური','კვადრატი','ლენტი','წრე','ვარსკვლავი','ფასის იარლიყი','კუთხის ზოლი','კონტური','სანიშნე','სტიკერი'];
const MN_N=['კლასიკური','თეთრი, ჩრდილით','მუქი','ფერადი','მცურავი','ხაზგასმული','ცენტრში','ღილაკები','დიდი','გამჭვირვალე'];
const FT_N=['კლასიკური','ღია','მუქი','გრადიენტი','ღრუბლოვანი კიდე','ცენტრში','კომპაქტური','ბარათები','ღია ბარათები','დიდი ლოგო'];
const DV_N=['ხაზი','წყვეტილი','სამი წერტილი','ტალღა','ზიგზაგი','ვარსკვლავი','გრადიენტი','ორმაგი ხაზი','ორნამენტი','ღრუბლები'];
const DV_C=[['#e6e0f4',''],['#cfc6ee',''],['#f2b632','#6b4ee6'],['#b9a8f5','#ffd36b'],['#6b4ee6',''],['#e6e0f4','#f2b632'],['#6b4ee6','#e0529c'],['#e6e0f4',''],['#e6e0f4','#f2b632'],['#e9e3fb','#d6ccf6']];
const DV_FULL=[4,10],DV_TALL=[4,5,10];
const HD_AC=['#f2b632','#f2b632','#ffe08a','#cfc3f3','#f2b632','#1c1557','#e0529c','#ffc94d','#1c1557','#f2b632'];
const MN_BG=['','#ffffff','#1c1557','#6b4ee6','#ffffff','#ffffff','#ffffff','#faf8ff','#ffffff','#ffffff'],FT_BG=['#140f45','#f6f3ff','#14103f','#6b4ee6','#1c1557','#1c1557','#14103f','#140f45','#f4f1fb','#14103f'];
const ZS={hd:{c:['c','ac','sc'],e:{al:['l','c'],fs:[24,38,52]}},
 bd:{c:['sb','st','hb','ht'],e:{sz:['s','l']},b:['nh'],t:{hit:14}},
 mn:{c:['bg','c','ac'],e:{h:[60,72,84,96]},b:['ns']},
 ft:{c:['bg','c','ac'],b:['xn','xc','xl','xi']},
 dv:{c:['c','c2'],e:{h:[16,24,40,60,90,130],th:[1,2,3,4,6],w:[20,40,60,80,100]},b:['fl']}};
function lyZs(k,z){const S=ZS[k];if(!S||!z||typeof z!=='object'||Array.isArray(z))return null;const p=Math.round(+z.p);if(!(p>=1&&p<=10))return null;const o={p};
 (S.c||[]).forEach(x=>{if(typeof z[x]==='string'&&LY_HEX.test(z[x]))o[x]=z[x].toLowerCase()});
 Object.keys(S.e||{}).forEach(x=>{if(S.e[x].includes(z[x]))o[x]=z[x]});(S.b||[]).forEach(x=>{if(z[x]===true)o[x]=true});
 Object.keys(S.t||{}).forEach(x=>{const v=lyTx(z[x],S.t[x]).trim();if(v)o[x]=v});return o}
/* is a colour dark enough that text on it should be white? */
const lyDk=c=>typeof thCR==='function'?thCR(c,'#ffffff')>=thCR(c,'#1c1557'):false;
const lyMx=(a,b,p)=>typeof thMix==='function'?thMix(a,b,p):a;
/* write rules as "selector{a:b;c:d}" with !important on each, so they beat the site's own layers */
const lyImp=(o,s,d)=>{if(d)o.push(s+'{'+d.split(';').filter(Boolean).map(x=>x+'!important').join(';')+'}')};
const LY_STAR='polygon(50% 0,61% 26%,85% 15%,74% 39%,100% 50%,74% 61%,85% 85%,61% 74%,50% 100%,39% 74%,15% 85%,26% 61%,0 50%,26% 39%,15% 15%,39% 26%)';
const LY_WAVE='url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 20 8\'%3E%3Cpath d=\'M0 4q5-5 10 0t10 0\' fill=\'none\' stroke=\'black\' stroke-width=\'2.4\'/%3E%3C/svg%3E")';
/* section titles: R is the title box (.sh on the site), T the title, P the line under it */
function lyHdCss(R,z,T,P){if(!z)return '';T=T||'h2';P=P||'p';const p=z.p,o=[],put=(s,d)=>lyImp(o,s,d),h=R+' '+T,A=h+':after',B=h+':before',cen=z.al==='c';
 const ac=z.ac||HD_AC[p-1];
 put(A,'content:none');put(B,'content:none');
 if(z.c)put(h,'color:'+z.c);if(z.sc)put(R+' '+P,'color:'+z.sc);
 if(z.fs)put(h,'font-size:clamp('+Math.round(z.fs*.66)+'px,'+(z.fs/14.4).toFixed(2)+'vw,'+z.fs+'px)');
 if(cen){put(R,'justify-content:center;text-align:center');put(R+'>:first-child','flex:1 1 100%');put(R+'>.sp','display:none')}
 const bar='content:"";position:absolute;bottom:0;margin:0;clip-path:none;animation:none;display:block;'+(cen?'left:50%;transform:translateX(-50%)':'left:0;transform:none');
 if(p===1)put(A,'content:"";display:inline-block;width:.5em;height:.5em;margin-left:.3em;vertical-align:.12em;border-radius:0;background:'+ac+';clip-path:'+LY_STAR);
 if(p===2){put(h,'position:relative;padding-bottom:.36em');put(A,bar+';width:2.2em;height:5px;border-radius:9px;background:'+ac)}
 if(p===3)put(h,'display:inline;padding:0 .12em;background:linear-gradient(transparent 56%,'+ac+' 56%,'+ac+' 92%,transparent 92%);-webkit-box-decoration-break:clone;box-decoration-break:clone');
 if(p===4){put(R+'>:first-child','flex:1 1 auto');put(h,'display:flex;align-items:center;gap:.45em');
  const ln='content:"";display:block;height:2px;margin:0;width:auto;border-radius:2px;clip-path:none;animation:none;background:'+ac+';flex:1 1 0;min-width:.8em';put(A,ln);put(B,cen?ln:ln.replace('flex:1 1 0','flex:0 0 .9em'))}
 if(p===5){put(h,'position:relative;display:inline-block;padding-left:.5em');put(B,'content:"";position:absolute;left:0;top:.14em;bottom:.14em;width:5px;border-radius:9px;background:'+ac)}
 if(p===6)put(h,'display:inline-block;padding:.1em .62em .16em;border-radius:99px;background:'+ac+';color:'+(z.c||(lyDk(ac)?'#ffffff':'#1c1557')));
 if(p===7){const c1=z.c||'#6b4ee6';put(h,'display:inline-block;background:linear-gradient(90deg,'+c1+','+ac+');-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent');put(h+' em','color:transparent;-webkit-text-fill-color:transparent')}
 if(p===8)put(h,'text-shadow:.06em .06em 0 '+ac);
 if(p===9)put(h,'display:inline-block;padding:.06em .55em .14em;border:3px solid '+ac+';border-radius:.4em');
 if(p===10){put(h,'position:relative;display:inline-block;padding-bottom:.42em');put(A,bar+';width:3.2em;height:.32em;border-radius:0;background:'+ac+';-webkit-mask-image:'+LY_WAVE+';mask-image:'+LY_WAVE+';-webkit-mask-size:.8em 100%;mask-size:.8em 100%;-webkit-mask-repeat:repeat-x;mask-repeat:repeat-x')}
 /* the dark gallery keeps its light titles */
 if(R==='.sh'&&z.c&&p!==6&&p!==7)put('.gl10 .sh h2','color:var(--glpt)');if(R==='.sh'&&z.sc)put('.gl10 .sh p','color:var(--glpt)');
 return o.join('\n')}
/* the badges on product cards (-30%, ჰიტი): R is the card (.pc on the site) */
const LY_BURST=(()=>{const a=[];for(let i=0;i<24;i++){const r=i%2?38:50,t=Math.PI*2*i/24-Math.PI/2;a.push((50+r*Math.cos(t)).toFixed(1)+'% '+(50+r*Math.sin(t)).toFixed(1)+'%')}return 'polygon('+a.join(',')+')'})();
function lyBdCss(R,z){if(!z)return '';const p=z.p,o=[],put=(s,d)=>lyImp(o,s,d),T=R+' .tag',S=R+' .tag.sale';
 const sb=z.sb||'#e0306f',hb=z.hb||'#1c1557',out=p===8,st=z.st||(out?sb:'#ffffff'),ht=z.ht||(out?hb:'#ffffff');
 put(T,'left:1.15em;top:1.15em;right:auto;width:auto;height:auto;line-height:1.35;padding:.32em .85em;border:0;border-radius:99px;transform:none;clip-path:none;box-shadow:none;text-align:center;white-space:nowrap;letter-spacing:.02em');
 if(z.sz)put(T,'font-size:'+(z.sz==='s'?'10.5px':'14px'));
 const col=(bg,tx)=>'background:'+bg+';color:'+tx;
 put(T,col(hb,ht));put(S,col(p===1?'linear-gradient(135deg,'+lyMx(sb,'#ffffff',.3)+','+sb+')':sb,st));
 if(p===2)put(T,'border-radius:.32em;letter-spacing:.04em');
 if(p===3)put(T,'left:0;border-radius:0;padding:.34em 1.3em .34em .95em;clip-path:polygon(0 0,100% 0,calc(100% - .6em) 50%,100% 100%,0 100%)');
 if(p===4)put(T,'width:3.7em;height:3.7em;padding:0;line-height:3.7em;border-radius:50%;overflow:hidden;letter-spacing:0;box-shadow:0 6px 14px -8px rgba(28,21,87,.6)');
 if(p===5)put(T,'left:.55em;top:.55em;width:4.7em;height:4.7em;padding:0;line-height:4.7em;border-radius:0;letter-spacing:0;clip-path:'+LY_BURST);
 if(p===6){put(T,'padding:.34em .85em .34em 1.45em;border-radius:.3em;clip-path:polygon(.8em 0,100% 0,100% 100%,.8em 100%,0 50%)');
  put(T,'background:radial-gradient(circle at .85em 50%,#ffffff .17em,transparent .21em),'+hb);put(S,'background:radial-gradient(circle at .85em 50%,#ffffff .17em,transparent .21em),'+sb)}
 if(p===7)put(T,'left:-2.45em;top:.95em;width:8.6em;padding:.34em 0;border-radius:0;transform:rotate(-45deg);box-shadow:0 3px 8px -3px rgba(0,0,0,.35)');
 if(p===8){put(T,'background:#ffffff;border:2px solid '+hb+';padding:.24em .75em');put(S,'background:#ffffff;border-color:'+sb)}
 if(p===9)put(T,'top:0;left:1.05em;border-radius:0;padding:.8em .6em 1.15em;clip-path:polygon(0 0,100% 0,100% 100%,50% calc(100% - .5em),0 100%)');
 if(p===10)put(T,'transform:rotate(-8deg);border:2px solid #ffffff;border-radius:.6em;padding:.3em .8em;box-shadow:0 6px 14px -6px rgba(28,21,87,.5)');
 return o.join('\n')}
/* the bar at the top of every page */
function lyMnCss(z){if(!z)return '';const p=z.p,o=[],put=(s,d)=>lyImp(o,s,d),H='.hdr',N='.hdr .nav a';
 const BG=z.bg||MN_BG[p-1];
 const dk=!!BG&&lyDk(BG),ac=z.ac||(dk?'#ffc94d':p===6||p===4?'#6b4ee6':'#ffc94d'),atx=lyDk(ac)?'#ffffff':'#2b1d00',tx=z.c||(dk?'#ffffff':'');
 if(BG&&p!==5&&p!==10)put(H,'background:'+(p===4?'linear-gradient(100deg,'+BG+','+lyMx(BG,'#e0529c',.45)+')':BG));
 if(p===2||p===3||p===4)put(H,'border-color:transparent;-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:0 10px 30px -18px rgba(28,21,87,.45)');
 if(p===5){put(H,'background:transparent;border-color:transparent;-webkit-backdrop-filter:none;backdrop-filter:none;padding-top:10px;pointer-events:none');
  put(H+' .wrap','pointer-events:auto;background:'+(z.bg||'rgba(255,255,255,.9)')+';-webkit-backdrop-filter:saturate(1.4) blur(14px);backdrop-filter:saturate(1.4) blur(14px);border-radius:22px;padding-left:22px;padding-right:22px;box-shadow:0 14px 36px -18px rgba(28,21,87,.5),0 0 0 1px rgba(28,21,87,.06)');
  o.push('@media(max-width:900px){.hdr .wrap{margin-left:10px!important;margin-right:10px!important;padding-left:10px!important;padding-right:12px!important;border-radius:18px!important}}')}
 if(p===10){put(H,'background:transparent;border-color:transparent;-webkit-backdrop-filter:none;backdrop-filter:none');put(H+'.sc','background:'+(z.bg||'rgba(255,255,255,.94)')+';box-shadow:0 10px 30px -20px rgba(28,21,87,.5)')}
 if(tx){put(N,'color:'+tx);put(H+' .brand,'+H+' .tb','color:'+tx);put(H+' .tb:hover,'+N+':hover','background:'+(lyDk(tx)?'#1c15570f':'#ffffff1f')+';color:'+tx)}
 if(dk){put(H+' .lg-a','background-color:#ffffff');put(H+' .lg-b','background-color:#ffd36b');if(!z.c)put(N,'color:#e9e4ff')}
 put(H+' .nav a.on,'+H+' .nav a.on:hover','background:'+ac+';color:'+atx);
 if(p===6){put(N,'border-radius:0;padding:10px 4px;margin:0 10px;background:transparent');put(N+':hover','background:transparent;box-shadow:inset 0 -2px 0 '+(dk?'#ffffff55':'#1c155733'));put(H+' .nav a.on,'+H+' .nav a.on:hover','background:transparent;color:'+(tx||'#1c1557')+';box-shadow:inset 0 -3px 0 '+ac)}
 if(p===7)o.push('@media(min-width:901px){.hdr .sp{display:none!important}.hdr .nav{flex:1!important;justify-content:center!important}}');
 if(p===8){put(N,'background:'+(dk?'#ffffff14':'#f1edfb'));put(H+' .nav','gap:8px')}
 if(p===9){put(N,'font-size:16.5px;font-weight:600;padding:11px 18px')}
 if(p===10)put(N,'font-size:14px;font-weight:600;letter-spacing:.02em');
 const h=z.h||(p===9?96:p===10?62:0);if(h)o.push('@media(min-width:901px){.hdr .wrap{height:'+h+'px!important}.hdr .logo{--lh:'+Math.round(h*.84)+'px!important}}');
 if(z.ns)put(H,'position:relative');return o.join('\n')}
/* the bar at the bottom of every page */
function lyFtCss(z){if(!z)return '';const p=z.p,o=[],put=(s,d)=>lyImp(o,s,d),F='.ft';
 const img=(p===1||p===8)&&!z.xi,BG=z.bg||FT_BG[p-1],dk=lyDk(BG);
 const tx=z.c||(p===4?'#f6f2ff':dk?'#cfcaf0':'#5f5a82'),hd=z.c||(dk?'#ffffff':'#1c1557'),ac=z.ac||(dk?'#ffd36b':'#6b4ee6'),ln=dk?'#ffffff1f':'#1c15571a';
 if(img){if(z.bg)put(F,'background:linear-gradient('+BG+'e0,'+BG+'f2),url(img/footer.jpg) center/cover')}
 else put(F,'background:'+(p===4?'linear-gradient(135deg,'+BG+','+lyMx(BG,'#e0529c',.55)+')':BG));
 if(z.c||!dk||!img){put(F,'color:'+tx);put(F+' a,'+F+' p,'+F+' .ft-l','color:'+tx);put(F+' h4,'+F+' .brand','color:'+hd);put(F+' .ft-bot','color:'+tx+';border-color:'+ln)}
 put(F+' a:hover,'+F+' .ft-l a:hover','color:'+ac);
 if(!dk){put(F+' .lg-a','background-color:#1c1557');put(F+' .lg-b','background-color:#a86f00');put(F+' .nl','background:#ffffff;border-color:#1c15571f');put(F+' .nl input','color:#1c1557');
  put(F+' .adl','color:'+tx+';border-color:#1c155726');put(F+' .ft-l a','text-decoration-color:#1c155740')}
 if(p===2)put(F,'border-top:1px solid #e6e0f4');
 if(p===5){put(F,'overflow:visible;margin-top:130px');put(F+':before','content:"";position:absolute;left:0;right:0;top:-31px;height:32px;background:radial-gradient(circle at 32px 32px,'+BG+' 31px,transparent 32px) 0 0/64px 32px repeat-x,radial-gradient(circle at 32px 32px,'+BG+' 22px,transparent 23px) 32px 12px/64px 32px repeat-x;pointer-events:none')}
 if(p===6)o.push('.ft-top{grid-template-columns:1fr!important;justify-items:center;text-align:center;gap:26px!important}.ft-top>div{display:flex;flex-direction:column;align-items:center}.ft-c2,.ft-c3{flex-direction:row!important;flex-wrap:wrap;justify-content:center;gap:0 22px}.ft-c2 h4,.ft-c3 h4{display:none}.ft p{max-width:32em!important}.ft-bot{justify-content:center!important;text-align:center}.ft-bot .ft-l{justify-content:center}');
 if(p===7){put(F,'margin-top:64px');put(F+' .wrap','padding-top:36px;padding-bottom:18px');put(F+' .ft-bot','margin-top:22px;padding-top:14px');put(F+' .logo','--lh:58px');put(F+' h4','margin-bottom:8px');put(F+' a','padding:3px 0')}
 if(p===8||p===9){put('.ft-top>div','min-width:0;padding:22px 24px;border-radius:22px;background:'+(dk?'#ffffff0d':'#ffffff')+';border:1px solid '+ln+(dk?'':';box-shadow:0 14px 30px -22px rgba(28,21,87,.4)'));put('.ft-top','gap:18px');o.push('@media(max-width:640px){.ft-top>div{padding:18px!important}}')}
 if(p===10){put('.ft-c1','padding-bottom:26px;border-bottom:1px solid '+ln);put('.ft-c1 .logo','--lh:96px');put('.ft-c1 p','font-size:18px;max-width:26em;color:'+hd);
  o.push('@media(min-width:901px){.ft-c1{grid-column:1/-1;display:flex;align-items:center;gap:32px;padding-bottom:30px}.ft-c1 .brand{margin:0!important}.ft-c1 .logo{--lh:110px!important}.ft-c1 p{font-size:21px!important}}')}
 /* hidden columns: the rest share the row */
 const cols=[['ft-c1','1.4fr'],['ft-c2','1fr',z.xn],['ft-c3','1fr',z.xc],['ft-c4','1.3fr',z.xl]];cols.forEach(([c,,x])=>{if(x)put('.'+c,'display:none')});
 const vis=cols.filter(c=>!c[2]);if(p!==6&&vis.length<4||p===10)o.push('@media(min-width:901px){.ft-top{grid-template-columns:'+(p===10?'repeat('+Math.max(1,vis.length-1)+',minmax(0,1fr))':vis.map(c=>c[1]).join(' '))+'!important}}');
 return o.join('\n')}
/* a divider between sections */
function lyDvHtml(b,prev){const z=b.dz,p=z.p,full=DV_FULL.includes(p),c=z.c||DV_C[p-1][0],c2=z.c2||DV_C[p-1][1]||c;
 const v='--dvc:'+c+';--dvc2:'+c2+';--dvt:'+(z.th||2)+'px;--dvw:'+(full?100:z.w||(p===3?100:60))+'%;--dvh:'+(z.h||(p===5?16:60))+'px';
 const L='<i class="dv-l"></i>',sv=(vb,d)=>'<svg viewBox="'+vb+'" aria-hidden="true"><path d="'+d+'"/></svg>';
 const inner=p===3?'<i></i><i></i><i></i>':p===4||p===10?'<i></i><i></i>':p===5?'<i></i>':p===6?L+sv('0 0 24 24','M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z')+L:
  p===9?L+sv('0 0 64 16','M32 0l8 8-8 8-8-8zM14 5.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM50 5.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM4 6l2 2-2 2-2-2zM60 6l2 2-2 2-2-2z')+L:L;
 const d='<div class="dv dv'+p+(z.fl&&DV_TALL.includes(p)?' dv-fl':'')+'" style="'+v+'" role="separator">'+inner+'</div>';
 return prev?d:'<div class="lyb lys dvw'+(full?'':' wrap')+'" data-b="'+b.id+'">'+d+'</div>'}

/* the admin's own CSS (admin → რედაქტორი → დიზაინი → საკუთარი CSS): no @import, pictures only from this site */
function lyCssClean(s){if(typeof s!=='string')return '';return s.slice(0,20000).replace(/@import[^;]*;?/gi,'').replace(/url\(\s*(['"]?)(?!(?:img|uploads)\/|data:image\/)[^)]*\)/gi,'none').replace(/<\/?style/gi,'').trim()}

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
 if(k==='btn'){o.t=lyTx(e.t,80);o.v=e.v in LY_ROLE?e.v:'gold';if(LY_IC[e.ic])o.ic=e.ic;if(e.ip==='l')o.ip='l';const z=lyZb(e.z);if(z)o.z=z}
 if(k==='btn'||k==='img')o.link=lyLnk(e.link);
 if(k==='img'){o.src=typeof e.src==='string'&&LY_IMG.test(e.src)?e.src:'';o.alt=lyTx(e.alt,200)}
 if(k==='prod'){o.by=['new','sale','pop','cat'].includes(e.by)?e.by:'new';o.cat=typeof e.cat==='string'&&LY_CAT.test(e.cat)?e.cat:'';o.n=Math.min(24,Math.max(1,Math.round(+e.n)||8))}
 return o}
/* a free canvas (banner or canvas section): its own style + absolutely placed elements */
function lyCvClean(c){if(!c||typeof c!=='object')return null;const o={st:lyStClean(c.st),els:[]},seen=new Set();
 (Array.isArray(c.els)?c.els:[]).slice(0,30).forEach(e=>{const x=lyElClean(e,1);if(x&&!seen.has(x.id)){seen.add(x.id);o.els.push(x)}});return o}
function lyBlkClean(b){if(!b||typeof b!=='object'||typeof b.id!=='string'||!LY_ID.test(b.id))return null;
 if(b.k==='sys')return LY_SYS[b.id]?{id:b.id,k:'sys',st:lyStClean(b.st),...(b.off===true?{off:true}:{})}:null;
 if(b.k==='vt')return lyVtClean(b);if(b.k==='ct')return lyCtClean(b);if(b.k==='sq')return lySqClean(b);if(b.k==='gl')return lyGlClean(b);if(b.k==='dv')return {id:b.id,k:'dv',st:lyStClean(b.st),dz:lyZs('dv',b.dz)||{p:6}};
 if(b.k==='sec'){const els=[];(Array.isArray(b.els)?b.els:[]).slice(0,60).forEach(e=>{const x=lyElClean(e,0);if(x)els.push(x)});
  return {id:b.id,k:'sec',v:b.v==='hero'?'hero':'',st:lyStClean(b.st),els}}
 if(b.k==='cv'){const c=lyCvClean(b);return {id:b.id,k:'cv',st:c.st,els:c.els}}
 return null}
function lyClean(L){if(!L||typeof L!=='object'||!Array.isArray(L.home))return null;const ids=new Set(),eids=new Set(),home=[];
 L.home.slice(0,80).forEach(b=>{const x=lyBlkClean(b);if(!x||ids.has(x.id))return;ids.add(x.id);if(x.els)x.els=x.els.filter(e=>!eids.has(e.id)&&!!eids.add(e.id));home.push(x)});
 Object.keys(LY_SYS).forEach(k=>{if(!ids.has(k))home.push({id:k,k:'sys',st:{}})});
 const o={v:1,home};const ds=lyDsClean(L.ds);if(Object.keys(ds).length)o.ds=ds;const sx=lySx(L.sx);if(Object.keys(sx).length)o.sx=sx;const css=lyCssClean(L.css);if(css)o.css=css;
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
function lyZCss(){const Z=[],ds=LAYOUT&&LAYOUT.ds||{};if(ds.btn)Object.keys(ds.btn).forEach(r=>Z.push(lyBtnCss('.b.b-'+r,ds.btn[r],r)));
 if(ds.card){const v=lyCdVars(ds.card,false);if(v)Z.push(':root{'+v+'}');if(ds.card.p===7)Z.push('@media(max-width:640px){.grid:not(.vt-g){grid-template-columns:1fr!important}}')}
 if(ds.hd)Z.push(lyHdCss('.sh',ds.hd));if(ds.bd)Z.push(lyBdCss('.pc',ds.bd));if(ds.mn)Z.push(lyMnCss(ds.mn));if(ds.ft)Z.push(lyFtCss(ds.ft));
 if(LAYOUT)LAYOUT.home.forEach(b=>{if(b.k==='vt'&&b.cd)Z.push('.vt[data-vt="'+b.id+'"]{'+lyCdVars(b.cd,true)+'}')});
 const each=els=>(els||[]).forEach(e=>{if(e.k==='btn'&&e.z)Z.push(lyBtnCss('.b[data-e="'+e.id+'"]',e.z,e.v))});
 if(LAYOUT)LAYOUT.home.forEach(b=>each(b.els));(typeof BAN!=='undefined'?BAN:[]).forEach(b=>{if(b.cv)each(b.cv.els)});return Z.join('\n')}
function lyCss(){const out=[[],[],[],[[],[],[]]];
 const E=els=>els.forEach(e=>lyComp(e.st||{},'[data-e="'+e.id+'"]','e',e.k,out)),C=els=>els.forEach(e=>lyComp(e.st||{},'[data-e="'+e.id+'"]','c',e.k,out));
 if(LAYOUT)LAYOUT.home.forEach(b=>{const s='.lyb[data-b="'+b.id+'"]';
  if(b.k==='sys'||b.k==='vt'||b.k==='ct'||b.k==='sq'||b.k==='gl'||b.k==='dv')lyComp(b.st||{},s,'s','',out);
  else if(b.k==='sec'){lyComp(b.st||{},s,'b','',out);E(b.els)}
  else if(b.k==='cv'){lyComp(b.st||{},s+' .cvs','v','',out,s);C(b.els)}});
 (typeof BAN!=='undefined'?BAN:[]).forEach(b=>{if(b.cv){lyComp(b.cv.st||{},'[data-bn="'+b.id+'"] .cvs','v','',out,'[data-bn="'+b.id+'"]');C(b.cv.els)}});
 if(typeof TXO!=='undefined')Object.keys(TXO).forEach(k=>{const o=TXO[k];if(o&&o.s)lyComp(o.s,'[data-t="'+k+'"]','e','t',out)});
 const H=(LY_EDIT?'opacity:.32;outline:2px dashed #9b8cf0;outline-offset:-2px':'display:none').split(';').map(z=>z+'!important').join(';');
 const hq=['(min-width:901px)','(min-width:641px) and (max-width:900px)','(max-width:640px)'];
 return lyZCss()+'\n'+out[0].join('\n')+(out[1].length?'\n@media(max-width:900px){'+out[1].join('\n')+'}':'')+(out[2].length?'\n@media(max-width:640px){'+out[2].join('\n')+'}':'')
  +out[3].map((L,i)=>L.length?'\n@media'+hq[i]+'{'+L.join(',')+'{'+H+'}}':'').join('')}
function lyStyle(){const css=lyCss().trim();let s=document.getElementById('lyc');
 if(!css){if(s)s.remove()}else{if(!s){s=document.createElement('style');s.id='lyc';document.head.appendChild(s)}if(s.textContent!==css)s.textContent=css}
 const own=LAYOUT&&LAYOUT.css&&!/[?&]safe=1(&|$)/.test(location.search)?LAYOUT.css:'';let u=document.getElementById('lyu');
 if(!own){if(u)u.remove();return}if(!u){u=document.createElement('style');u.id='lyu';document.head.appendChild(u)}if(u.textContent!==own)u.textContent=own;lyOwnCss()}
/* the admin's own CSS never applies to the admin window itself */
function lyOwnCss(){const u=document.getElementById('lyu');if(u)u.disabled=document.documentElement.classList.contains('adm-on')}

/* ---------- HTML ---------- */
const lyE=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function lyHrefAttr(l,noLink){if(!l||noLink)return '';const h=typeof bnHref==='function'?bnHref(l):l;if(!h)return '';const ext=/^https:/i.test(h);
 return ' href="'+lyE(h)+'"'+(ext?' target="_blank" rel="noopener noreferrer"':'')}
function lyElHtml(e,cv,noLink){const c=(cv?'ce ce-':'ue ue-')+e.k,d=' data-e="'+e.id+'"';
 if(e.k==='h'){const L=e.lvl||2;return '<h'+L+' class="'+c+'"'+d+'><span data-p="t">'+lyE(e.t)+'</span>'+(e.t2?' <em data-p="t2">'+lyE(e.t2)+'</em>':'')+'</h'+L+'>'}
 if(e.k==='p')return '<p class="'+c+(e.v==='eyebrow'?' eyebrow':e.v==='lead'?' lead':'')+'"'+d+'><span data-p="t">'+lyE(e.t).replace(/\n/g,'<br>')+'</span></p>';
 if(e.k==='btn'){const a=lyHrefAttr(e.link,noLink),tg=a?'a':'span',z=e.z,ik=e.ic||(z&&z.p>=9?'arr':''),ico=ik?'<span class="bi" aria-hidden="true">'+lyIco(ik)+'</span>':'';
  return '<'+tg+' class="'+c+' b b-'+(e.v||'gold')+(z?' bz bz'+z.p:'')+'"'+d+a+(z&&z.p===10?' aria-label="'+lyE(e.t)+'" title="'+lyE(e.t)+'"':'')+'>'+(e.ip==='l'?ico:'')+'<span data-p="t">'+lyE(e.t)+'</span>'+(e.ip==='l'?'':ico)+'</'+tg+'>'}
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
 /* a vitrine: the frame only; js/vitrine.js fills it with products */
 if(b.k==='vt'){const c=b.c||VT_COL[b.lay][0],ct=b.ct||VT_COL[b.lay][1],cm=b.cm||VT_COL[b.lay][2];
  return '<div class="lyb lys wrap vtw" data-b="'+b.id+'"><section class="sec rv in vt vt-l'+b.lay+'" data-vt="'+b.id+'" style="--vc:'+c+';--vct:'+ct+';--vcm:'+cm+'" aria-label="'+lyE(b.t||'სათამაშოები')+'"></section></div>'}
 /* categories: the frame only; js/cats.js fills it */
 if(b.k==='ct'){const v=[['c','--kc'],['ct','--kct'],['cm','--kcm']].filter(([k])=>b[k]).map(([k,n])=>n+':'+b[k]).join(';');
  return '<div class="lyb lys wrap ktw" data-b="'+b.id+'"><section class="sec rv in kt" data-kt="'+b.id+'"'+(v?' style="'+v+'"':'')+' aria-label="'+lyE(b.t||'კატეგორიები')+'"></section></div>'}
 /* search: the frame only; js/search.js fills it */
 if(b.k==='sq')return '<div class="lyb lys wrap sqw" data-b="'+b.id+'"><section class="sec rv in sq" data-sq="'+b.id+'" aria-label="'+lyE(b.t||'ძებნა')+'"></section></div>';
 /* a gallery: the frame only; js/gallery.js fills it */
 if(b.k==='gl')return '<div class="lyb lys wrap glw" data-b="'+b.id+'"><section class="sec rv in gl" data-gl="'+b.id+'" aria-label="'+lyE(b.t||'გალერეა')+'"></section></div>';
 /* a divider */
 if(b.k==='dv')return lyDvHtml(b);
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
   if(!w){w=document.createElement('div');w.className='lyb lys wrap';w.dataset.b=b.id;LYN.w[b.id]=w}if(s.parentNode!==w)w.appendChild(s);w.hidden=!!b.off;f.appendChild(w)}
  else{const t=document.createElement('template');t.innerHTML=lyBlockHtml(b);f.appendChild(t.content)}});
 while(home.firstChild)home.removeChild(home.firstChild);home.appendChild(f);lyNav()}
function lyNav(){const L=LAYOUT&&LAYOUT.nav;if(!L)return;const h=L.map(n=>'<a'+(lyHrefAttr(n.link)||' href="#top"')+' data-n="'+n.id+'">'+lyE(n.t)+'</a>').join('');
 const [hn,mn,fn]=LYN.nav.map(x=>x[0]);if(hn)hn.innerHTML=h;
 if(mn){[...mn.querySelectorAll('a')].forEach(a=>{if(!a.classList.contains('brand'))a.remove()});mn.insertAdjacentHTML('beforeend',h)}
 if(fn){[...fn.querySelectorAll('a')].forEach(a=>a.remove());fn.insertAdjacentHTML('beforeend',h)}}
