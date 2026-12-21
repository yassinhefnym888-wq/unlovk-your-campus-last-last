/* Shell: chapter navigation, swipe/wheel/keys, parallax, menu */
const PAR={tx:0,ty:0,x:0,y:0,tilt:false};

/* ===== Motion (device orientation): one shared, lifecycle-managed sensor engine ===== */
const Motion=(()=>{
const M={status:'idle',active:false,nx:0,ny:0,granted:false,denied:false,n:0,hz:0,rb:0,rg:0};
const subs=new Set(),coarse=()=>matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0;
const iOS=()=>/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const needsReq=()=>!!window.DeviceOrientationEvent&&typeof DeviceOrientationEvent.requestPermission==='function';
let listening=false,timer=0,cs=[],neutral=null,fx=0,fy=0,pdx=0,pdy=0,t0=0,cnt=0;
const set=s=>{if(M.status===s)return;M.status=s;M.active=s==='active';subs.forEach(f=>f(s))};
const wrap=v=>((v+540)%360)-180,clamp=v=>Math.max(-1,Math.min(1,v));
const ang=()=>{const a=(screen.orientation&&typeof screen.orientation.angle==='number')?screen.orientation.angle:(window.orientation||0);return((a%360)+360)%360};
const recenter=()=>{neutral=null;cs=[];fx=fy=0;pdx=pdy=0;M.nx=M.ny=0};
function onOrient(e){const g=e.gamma,b=e.beta;if(g==null||b==null||isNaN(g)||isNaN(b))return;
cnt++;M.n++;M.rb=b;M.rg=g;const now=performance.now();if(!t0)t0=now;if(now-t0>1000){M.hz=Math.round(cnt*1000/(now-t0));cnt=0;t0=now}
if(M.status!=='active'){clearTimeout(timer);PAR.tilt=true;set('active')}
let x,y;switch(ang()){case 90:x=b;y=-g;break;case 180:x=-g;y=-b;break;case 270:x=-b;y=g;break;default:x=g;y=b}
if(!neutral){cs.push([x,y]);if(cs.length>=8){neutral=[cs.reduce((s,v)=>s+v[0],0)/cs.length,cs.reduce((s,v)=>s+v[1],0)/cs.length];cs=[]}return}
const dx=wrap(x-neutral[0]),dy=wrap(y-neutral[1]);
if(Math.abs(dx-pdx)>50||Math.abs(dy-pdy)>50){pdx=dx;pdy=dy;return}
pdx=dx;pdy=dy;const dz=v=>Math.abs(v)<.6?0:v-Math.sign(v)*.6;
fx+=(clamp(dz(dx)/22)-fx)*.22;fy+=(clamp(dz(dy)/16)-fy)*.22;M.nx=fx;M.ny=fy;PAR.tx=fx;PAR.ty=fy}
function attach(){if(listening)return;addEventListener('deviceorientation',onOrient);if(screen.orientation&&screen.orientation.addEventListener)screen.orientation.addEventListener('change',recenter);else addEventListener('orientationchange',recenter);listening=true}
function detach(){if(!listening)return;removeEventListener('deviceorientation',onOrient);if(screen.orientation&&screen.orientation.removeEventListener)screen.orientation.removeEventListener('change',recenter);else removeEventListener('orientationchange',recenter);listening=false}
const arm=ms=>{clearTimeout(timer);timer=setTimeout(()=>{if(M.status!=='active')set(needsReq()&&!M.granted&&!M.denied?'needs-gesture':'unavailable')},ms)};
M.start=()=>{if(!coarse()){set('idle');return}
if(!window.isSecureContext){set('insecure');return}
if(!('DeviceOrientationEvent' in window)){set('unsupported');return}
if(M.denied){set('denied');return}
if(iOS()&&needsReq()&&!M.granted){set('needs-gesture');return}
attach();recenter();set('waiting');arm(4500)};
M.request=()=>{if(!window.DeviceOrientationEvent||M.denied)return;
if(needsReq()){set('waiting');return DeviceOrientationEvent.requestPermission().then(r=>{if(r==='granted'){M.granted=true;attach();recenter();arm(5000)}else{M.denied=true;detach();set('denied')}}).catch(()=>{detach();set('unavailable')})}
attach();recenter();set('waiting');arm(5000)};
M.stop=()=>{detach();clearTimeout(timer);recenter();PAR.tilt=false;PAR.tx=PAR.ty=0;if(!['denied','insecure','unsupported'].includes(M.status))set('idle')};
M.recenter=recenter;M.on=f=>{subs.add(f);return()=>subs.delete(f)};
return M})();
const root=document.documentElement,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const CH=CHAPTERS,trk=$('#track');let cur=-1,lockT=0;
CH.forEach((d,k)=>{const s=document.createElement('section');s.className='chap';s.id='c-'+d.id;s.setAttribute('aria-label',d.t);s.innerHTML=`<div class="scene">${d.id==='college'?'':floatsHtml(d.id)}${d.html()}</div>`;trk.append(s);d.el=s;d.sc=$('.scene',s);
$$('.fc',d.sc).forEach(c=>c.onclick=()=>{c.classList.toggle('on');c.setAttribute('aria-pressed',c.classList.contains('on'));$('.cn',d.sc).textContent=$$('.fc.on',d.sc).length+' of '+$$('.fc',d.sc).length+' revealed'});
const cn=$('.cn',d.sc);if(cn)cn.textContent='0 of '+$$('.fc',d.sc).length+' revealed';
d.init&&d.init(d.sc)});
const prog=$('#prog');CH.forEach((d,k)=>{const b=document.createElement('button');b.setAttribute('aria-label',d.t);b.onclick=()=>go(k);prog.append(b)});
function go(n,noHash){n=Math.max(0,Math.min(CH.length-1,n));if(n===cur)return;const old=cur;cur=n;
CH.forEach((d,k)=>{const o=k-n;d.el.style.transform=`translate3d(${o*100}%,0,0) scale(${o?.92:1})`;d.el.style.opacity=o?0:1;d.el.style.visibility=Math.abs(o)<=1?'visible':'hidden';d.el.classList.toggle('live',!o);d.el.inert=!!o});
if(old>=0&&CH[old].leave)CH[old].leave(CH[old].sc);if(CH[n].enter)CH[n].enter(CH[n].sc);
$$('video').forEach(v=>{if(!CH[n].el.contains(v))v.pause()});CH[n].el.scrollTop=0;document.body.classList.toggle('cine',!!CH[n].cine);
$$('#prog button').forEach((b,k)=>{b.classList.toggle('done',k<n);b.classList.toggle('cur',k===n)});
$('#ct').textContent=(n+1)+' / '+CH.length+'   '+CH[n].t;
if(!noHash)history.replaceState(null,'','#'+CH[n].id);
$('#el').hidden=n===0;$('#er').hidden=n===CH.length-1;$$('#menu button').forEach((b,k)=>b.classList.toggle('on',k===n))}
const step=d=>{const c=CH[cur];if(c.swipe&&c.swipe(d,c.sc))return;go(cur+d)};
const fs=()=>{try{document.fullscreenElement?document.exitFullscreen():root.requestFullscreen()}catch(e){}};
const menu=()=>{const m=$('#menu');m.hidden=!m.hidden};
$('#menu .mg').innerHTML=CH.map((d,k)=>`<button>${String(k+1).padStart(2,'0')}<span>${d.t}</span></button>`).join('');
$$('#menu .mg button').forEach((b,k)=>b.onclick=()=>{$('#menu').hidden=true;go(k)});
$('#menu').onclick=e=>{if(e.target.id==='menu')e.target.hidden=true};
$('#bm').onclick=menu;$('#bf').onclick=fs;$('#bh').onclick=()=>go(0);$('#el').onclick=()=>step(-1);$('#er').onclick=()=>step(1);
$('#lbx').onclick=e=>e.currentTarget.hidden=true;
document.addEventListener('click',e=>{if(e.target.closest('[data-next]'))step(1);else if(e.target.closest('[data-prev]'))step(-1)});
/* swipe */
let sx=null,sy=0,sn=null;
addEventListener('touchstart',e=>{const t=e.touches[0];sx=t.clientX;sy=t.clientY;sn=e.target.closest('[data-noswipe],input,video,textarea,[contenteditable],#lbx,#menu')},{passive:true});
addEventListener('touchend',e=>{if(sn||sx==null)return;const t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;sx=null;if(Math.abs(dx)>55&&Math.abs(dx)>1.5*Math.abs(dy))step(dx<0?1:-1)},{passive:true});
/* wheel: scroll inside a chapter first, then move on */
addEventListener('wheel',e=>{if(!$('#lbx').hidden||!$('#menu').hidden||e.target.closest('video'))return;
const c=CH[cur].el,h=Math.abs(e.deltaX)>Math.abs(e.deltaY),d=h?e.deltaX:e.deltaY;if(Math.abs(d)<24)return;
if(!h){const can=d>0?c.scrollTop+c.clientHeight<c.scrollHeight-3:c.scrollTop>3;if(can)return}
e.preventDefault();const now=Date.now();if(now-lockT<900)return;lockT=now;step(d>0?1:-1)},{passive:false});
/* keys */
addEventListener('keydown',e=>{const t=e.target;if(t.isContentEditable||t.tagName==='INPUT'||t.tagName==='TEXTAREA')return;const k=e.key,lb=$('#lbx'),mn=$('#menu');
if(k==='Escape'){if(!lb.hidden)lb.hidden=true;else if(!mn.hidden)mn.hidden=true;return}
if(!lb.hidden||!mn.hidden)return;const c=CH[cur];if(c.key)c.key(e,c.sc);
if(k==='ArrowRight'||k==='PageDown'){e.preventDefault();step(1)}else if(k==='ArrowLeft'||k==='PageUp'){e.preventDefault();step(-1)}else if(k==='Home')go(0);else if(k==='End')go(CH.length-1);else if(k==='f'||k==='F')fs();else if(k==='m'||k==='M')menu()});
addEventListener('hashchange',()=>{const k=CH.findIndex(d=>d.id===location.hash.slice(1));if(k>=0)go(k,true)});
/* parallax: mouse, touch drag (college chapter) and device tilt all feed PAR */
const cg=$('#cg');
addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;if(!PAR.tilt){PAR.tx=(e.clientX/innerWidth-.5)*2;PAR.ty=(e.clientY/innerHeight-.5)*2}cg.style.transform=`translate3d(${e.clientX-180}px,${e.clientY-180}px,0)`});
(function loop(){PAR.x+=(PAR.tx-PAR.x)*.07;PAR.y+=(PAR.ty-PAR.y)*.07;root.style.setProperty('--px',PAR.x.toFixed(3));root.style.setProperty('--py',PAR.y.toFixed(3));if(!reduce)requestAnimationFrame(loop)})();
document.body.classList.add('nt');
go(Math.max(0,CH.findIndex(d=>d.id===location.hash.slice(1))),true);
requestAnimationFrame(()=>requestAnimationFrame(()=>document.body.classList.remove('nt')));

/* touch parallax for the floating visuals while a finger moves (passive: never blocks swipes) */
addEventListener('touchmove',e=>{if(Motion.active||reduce)return;const t=e.touches[0];PAR.tx=(t.clientX/innerWidth-.5)*1.4;PAR.ty=(t.clientY/innerHeight-.5)},{passive:true});
addEventListener('touchend',()=>{if(!Motion.active){PAR.tx=0;PAR.ty=0}},{passive:true});
