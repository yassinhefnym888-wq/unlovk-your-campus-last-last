/* Floating supporting visuals. Each item: [asset, left%, top%, width(vmin), rotation(deg), parallax depth(px), drift seconds, phase, flags]
   asset: name of an SVG in assets/art (no extension) | 'P1'..'P9' team photographs | 'H:White'..'H:Blue' thinking hats
   flags: 'm' = hide on phones. Edit freely. */
const TEAM_PHOTOS=[1,2,3,4,5,6,7,8,9].map(i=>`assets/img/team-${i}.jpg`);
const FLOATS={
intro:[['campus',60,2,34,-3,36,17,2,'m'],['locker-bank',-6,50,30,5,-30,19,5,''],['sparkle',40,30,6,0,50,9,1,'m'],['cubes',84,60,18,8,44,15,7,'m'],['key',30,70,12,-14,-40,13,3,'m']],
problem:[['bags-pile',66,52,30,-4,34,16,0,''],['bag',2,66,15,-10,-36,12,4,''],['tangle',74,4,20,8,28,18,2,'m'],['bag',48,84,10,16,48,11,6,'m']],
photos:[['bag',1,6,11,-12,-28,13,1,'m'],['bags-pile',88,66,18,6,32,17,4,''],['sparkle',92,8,6,0,44,9,3,'m']],
stats:[['magnifier',2,64,20,-8,-34,15,0,''],['bars',80,58,22,4,38,17,3,''],['ring',88,4,16,0,-26,19,5,'m'],['sparkle',46,86,6,0,50,10,2,'m']],
problems:[['tangle',84,2,18,6,26,17,1,'m'],['chaos',1,68,18,-4,-34,16,3,''],['bag',90,64,11,14,42,12,5,'m']],
importance:[['shield',86,6,15,6,30,16,0,''],['key',1,66,14,-12,-36,14,4,''],['ring',70,74,14,0,34,18,2,'m']],
design:[['ruler',84,56,20,0,36,16,2,''],['clipboard',1,62,15,-6,-32,15,0,''],['pencil',72,2,15,0,28,14,5,'m']],
hats:[['H:White',2,8,10,-14,-30,13,0,''],['H:Red',86,10,10,12,34,15,2,''],['H:Black',1,70,9,10,-36,12,4,'m'],['H:Yellow',88,70,9,-10,40,14,1,''],['H:Green',44,86,8,8,26,16,6,'m'],['H:Blue',70,84,8,-12,-28,11,3,'m']],
sketches:[['pencil',86,4,15,0,32,15,0,''],['grid',1,70,12,-4,-30,17,3,''],['ruler',74,74,16,0,36,14,5,'m']],
alternatives:[['locker-bank',2,66,20,-3,-34,18,1,''],['cubes',84,58,16,6,38,15,4,'m'],['sparkle',90,6,6,0,44,9,2,'m']],
scamper:[['cubes',1,56,16,-6,-34,15,0,''],['swap',86,4,15,0,30,18,3,''],['locker-bank',82,68,17,4,38,17,5,'m'],['sparkle',50,90,6,0,50,9,1,'m']],
transform:[['chaos',1,66,16,-4,-34,16,2,'m'],['order',86,62,14,3,36,16,0,'m'],['swap',88,4,12,0,28,17,4,'m']],
college:[['columns',1,10,13,0,-30,19,0,'m'],['grid',88,12,10,8,34,16,3,'m'],['sparkle',92,50,5,0,44,9,2,'m']],
team:[['P1',-2,24,15,-7,-34,14,0,''],['P2',82,12,13,6,38,16,3,''],['P3',87,40,16,-5,46,18,1,''],['P4',0,44,13,8,-28,15,5,'m'],['P5',5,76,17,-4,-40,17,2,''],['P6',68,78,15,5,34,16,6,'m'],['P7',42,89,12,-8,30,14,4,'m'],['P8',48,1,10,4,24,13,7,'m'],['P9',92,74,11,-6,40,15,1,'m'],['nodes',60,60,12,0,24,19,2,'m'],['sparkle',30,20,5,0,50,9,3,'m']],
end:[['campus',74,52,22,-3,-32,17,0,''],['sparkle',48,84,7,0,44,9,2,''],['key',84,8,12,14,34,13,4,'m']],
msg:[['bubble',8,14,20,-6,-30,17,0,''],['bubble',72,64,17,5,36,15,3,''],['wave',60,6,18,0,28,13,5,'m'],['wave',6,72,14,0,-26,12,2,'m'],['sparkle',90,30,6,0,44,9,1,'m']]};
function floatsHtml(id,cls=''){const L=FLOATS[id];if(!L)return'';
return`<div class="fl ${cls}" aria-hidden="true">${L.map((f,i)=>{const[a,x,y,w,r,d,t,dl,fl]=f,photo=/^P\d/.test(a),hat=a.startsWith('H:');
const inner=photo?`<img src="${TEAM_PHOTOS[+a.slice(1)-1]}" alt="" loading="lazy" decoding="async">`:hat?hatSvg((HATS.find(h=>h.n===a.slice(2))||HATS[0]).c,'rgba(0,0,0,.45)'):`<img src="assets/art/${a}.svg" alt="" loading="lazy" decoding="async">`;
return`<div class="fo${photo?' p':''}${fl.includes('m')?' hm':''}" style="--x:${x}%;--y:${y}%;--w:${w}vmin;--r:${r}deg;--rr:${i%2?7:-7}deg;--d:${d};--t:${t}s;--dl:-${(dl*2.3).toFixed(1)}s;--dx:${(i%3-1)*14}px;--dy:${i%2?18:-18}px;--o:${photo?.92:(d>0?.62:.5)}">${inner}</div>`}).join('')}</div>`}
