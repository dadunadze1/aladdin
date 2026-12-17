/* Aladdin Toy Shop — საიტის ფერები (ადმინი → „ფერები“).
   იტვირთება <head>-ში, სტილების შემდეგ, რომ არჩეული ფერები პირველივე კადრიდან ჩანდეს.
   THEME0 — ყველასთვის გამოქვეყნებული ფერები: ადმინიდან ჩამოტვირთული ფაილის "theme" ნაწილი.
   ცარიელი {} = საწყისი დიზაინი. მაგალითი: {"page":{"c":"#fff8e1","t":0},"btn":{"c":"#ff6f91","t":0}}
   c — ფერი (#rrggbb), t — გამჭვირვალობა 0–100%. */
const THEME0=(typeof SITE0==='object'&&SITE0&&SITE0.theme)||{};
/* ზონები: [გასაღები, საწყისი ფერი, საწყისი გამჭვირვალობა %, აქვს თუ არა გამჭვირვალობა] */
const THA=[['page','#ffffff',0,1],['hdr','#ffffff',14,1],['card','#fffdf8',0,1],['trust','#faf8ff',0,1],['box','#ffffff',0,1],['sheet','#ffffff',0,1],['ft','#140f45',5,1],['btn','#ffc94d',0,0]];
const thRgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
const thMix=(a,b,p)=>{const x=thRgb(a),y=thRgb(b);return '#'+x.map((v,i)=>Math.round(v+(y[i]-v)*p).toString(16).padStart(2,'0')).join('')};
const thLum=c=>thRgb(c).reduce((s,v,i)=>{v/=255;return s+[.2126,.7152,.0722][i]*(v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4))},0);
const thCR=(a,b)=>{const x=thLum(a)+.05,y=thLum(b)+.05;return x>y?x/y:y/x};
const thCol=v=>{if(!v.t)return v.c;const [r,g,b]=thRgb(v.c);return 'rgba('+r+','+g+','+b+','+(100-v.t)/100+')'};
/* only known zones, only #rrggbb colours, only whole numbers 0–100: nothing else can reach the stylesheet */
function thClean(m){const o={};if(!m||typeof m!=='object'||Array.isArray(m))return o;
 THA.forEach(([k,,,tr])=>{const v=Object.prototype.hasOwnProperty.call(m,k)?m[k]:null;
  if(v&&typeof v==='object'&&/^#[0-9a-f]{6}$/i.test(v.c)){const t=Math.round(+v.t);o[k]={c:v.c.toLowerCase(),t:tr&&t>=0&&t<=100?t:0}}});return o}
const TH0=thClean(THEME0);
let THL={};try{THL=thClean(JSON.parse(localStorage.getItem('al_thm')||'null'))}catch(e){}
function thEff(){const o={};THA.forEach(([k,c,t])=>{o[k]=THL[k]||TH0[k]||{c,t}});return o}
function thCss(m){const S='html.wbg.thm ',r=[];
 THA.forEach(([k,c0,t0])=>{const v=m[k];if(!v||v.c===c0&&v.t===t0)return;const C=thCol(v),G='linear-gradient('+C+','+C+')';
  if(k==='page')r.push(v.t?S+'.bgfx{background:'+G+',#1c1557 url(img/footer.jpg) center/cover no-repeat!important}@media (orientation:portrait){'+S+'.bgfx{background-image:'+G+',url(img/bg.jpg)!important}}'+S+'body{background:#1c1557}'
   :S+'.bgfx{background:'+C+'!important}'+S+'body{background:'+C+'}');
  if(k==='hdr')r.push(S+'.hdr{background:'+C+'}');
  if(k==='card')r.push(S+'.pc{background:'+C+'}');
  if(k==='trust')r.push(S+'.trust{background:'+C+'}');
  if(k==='box')r.push(S+'.box{background:'+C+'}');
  if(k==='sheet')r.push(S+'.sheet{background:'+C+(v.t?';-webkit-backdrop-filter:blur(18px) saturate(1.3);backdrop-filter:blur(18px) saturate(1.3)':'')+'}');
  if(k==='ft')r.push(S+'.ft{background:'+G+',#140f45 url(img/footer.jpg) center/cover!important}');
  if(k==='btn'){const L=thMix(v.c,'#ffffff',.3),D=thMix(v.c,'#000000',.2),T=thCR(v.c,'#ffffff')>=thCR(v.c,'#2b1d00')?'#ffffff':'#2b1d00';
   r.push('html.wbg.thm{--gold:'+v.c+';--goldd:'+D+';--goldtx:'+T+'}'+S+'.b-gold,'+S+'.pc .add:not(.done){background:linear-gradient(180deg,'+L+','+v.c+');color:'+T+'}'
    +S+'.b-gold{box-shadow:0 10px 24px -10px '+v.c+',inset 0 -3px 0 '+D+'}'+S+'.b-gold:hover{box-shadow:0 14px 28px -10px '+v.c+',inset 0 -3px 0 '+D+'}'
    +S+'.pc .add:not(.done):hover,'+S+'.nav a.on:hover{background:'+L+';color:'+T+'}'+S+'.tb .bd{background:'+v.c+';color:'+T+'}'+S+'.prog i{background:'+v.c+'}')}});
 return r.join('\n')}
function thApply(){const css=thCss(thEff()),h=document.documentElement;let s=document.getElementById('thm');
 if(css){if(!s){s=document.createElement('style');s.id='thm';document.head.appendChild(s)}if(s.textContent!==css)s.textContent=css;h.classList.add('thm')}
 else{if(s)s.remove();h.classList.remove('thm')}
 const m=document.getElementById('thc');if(m)m.setAttribute('content',thEff().hdr.c)}
thApply();
