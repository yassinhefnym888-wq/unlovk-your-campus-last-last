"""Generates the original supporting SVG illustrations into assets/art/. Run: python3 tools/make_art.py"""
import os,random
O=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','assets','art')+'/';os.makedirs(O,exist_ok=True)
PV,LI,AM,CO,PK,CY,GR,BL,INK='#a79ff7','#c3e11a','#f7b84b','#ff7a59','#ff5fa2','#9de0ee','#4fd1a5','#5b8cff','#1b1636'
def W(n,b,vb='0 0 200 200'):open(O+n+'.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" fill="none" stroke="{INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">{b}</svg>')
def lk(x,y,w,h,c):return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="6" fill="{c}"/><path d="M{x+w*.22} {y+h*.12}h{w*.56}M{x+w*.22} {y+h*.2}h{w*.56}M{x+w*.22} {y+h*.28}h{w*.56}" stroke-width="3"/><circle cx="{x+w*.76}" cy="{y+h*.6}" r="4" fill="{INK}"/>'
def bag(x,y,c,r=0,s=1):return f'<g transform="translate({x} {y}) rotate({r}) scale({s})"><path d="M-34 -30c0-22 68-22 68 0v62c0 10-8 16-16 16h-36c-8 0-16-6-16-16z" fill="{c}"/><path d="M-14 -38c0-14 28-14 28 0"/><rect x="-22" y="4" width="44" height="30" rx="8" fill="#fff" fill-opacity=".4"/><path d="M-22 -8h44" stroke-width="3"/></g>'
def cube(cx,cy,s,a,b,c):h=s*.5;return f'<path d="M{cx} {cy-s}l{s} {h}l0 {s}l-{s} {h}l-{s} -{h}l0 -{s}z" fill="{b}"/><path d="M{cx} {cy-s}l{s} {h}l-{s} {h}l-{s} -{h}z" fill="{a}"/><path d="M{cx} {cy+s*.0+h*1}l0 {s*1.0}" stroke-width="3"/><path d="M{cx+s} {cy+h}l0 {s}l-{s} {h}l0 -{s}z" fill="{c}"/>'
# locker bank
W('locker-bank',lk(14,60,34,110,PV)+lk(52,40,34,130,CY)+lk(90,70,34,100,AM)+lk(128,50,34,120,PK)+'<path d="M8 172h176"/>')
# campus architecture
win=''.join(f'<rect x="{38+c*20}" y="{62+r*22}" width="12" height="12" rx="2" fill="#fff" fill-opacity=".7" stroke-width="3"/>' for r in range(4) for c in range(3))
win2=''.join(f'<rect x="{108+c*18}" y="{92+r*22}" width="10" height="12" rx="2" fill="#fff" fill-opacity=".7" stroke-width="3"/>' for r in range(3) for c in range(3))
W('campus',f'<rect x="30" y="50" width="70" height="112" fill="{PV}"/><rect x="100" y="80" width="72" height="82" fill="{CY}"/><path d="M24 50h82l-8-16H32z" fill="{AM}"/>{win}{win2}<rect x="56" y="140" width="22" height="22" fill="{INK}" stroke="none"/><path d="M14 162h172"/><path d="M148 20l10 18h-20z" fill="{LI}"/>')
# bags
W('bag',bag(100,104,CO,0,1.6))
W('bags-pile',bag(70,120,PV,-12,1.2)+bag(130,118,AM,14,1.2)+bag(100,76,PK,4,1.15))
# research
W('magnifier',f'<circle cx="86" cy="86" r="54" fill="{CY}" fill-opacity=".55" stroke-width="8"/><path d="M62 104v-22M82 104V66M102 104V84" stroke="{PV}" stroke-width="10"/><path d="M126 126l44 44" stroke-width="18"/>')
W('bars',f'<rect x="24" y="110" width="26" height="60" rx="5" fill="{PV}"/><rect x="62" y="80" width="26" height="90" rx="5" fill="{LI}"/><rect x="100" y="96" width="26" height="74" rx="5" fill="{AM}"/><rect x="138" y="44" width="26" height="126" rx="5" fill="{PK}"/><path d="M14 174h172"/>')
W('ring',f'<circle cx="100" cy="100" r="58" stroke="{PV}" stroke-width="26" stroke-dasharray="170 400"/><circle cx="100" cy="100" r="58" stroke="{LI}" stroke-width="26" stroke-dasharray="100 400" stroke-dashoffset="-175"/><circle cx="100" cy="100" r="58" stroke="{AM}" stroke-width="26" stroke-dasharray="70 400" stroke-dashoffset="-280"/>')
W('tangle',f'<path d="M20 130c30-90 60 50 90-20s50-70 70 10" stroke="{CO}" stroke-width="9"/><path d="M24 70c40 40 70-40 100 10s30 60 50 20" stroke="{PK}" stroke-width="9"/><path d="M30 160c20-30 50 10 80-10s40-20 60-5" stroke="{AM}" stroke-width="9"/>')
# design / sketches
W('clipboard',f'<rect x="48" y="30" width="104" height="142" rx="12" fill="#fff" fill-opacity=".85"/><rect x="76" y="20" width="48" height="22" rx="8" fill="{AM}"/><path d="M68 70l8 8 14-16M68 106l8 8 14-16M68 142l8 8 14-16" stroke="{GR}" stroke-width="6"/><path d="M104 72h30M104 108h30M104 144h30"/>')
W('pencil',f'<g transform="rotate(-40 100 100)"><rect x="30" y="86" width="108" height="28" fill="{AM}"/><path d="M138 86l36 14-36 14z" fill="#f4e3c3"/><path d="M164 96l10 4-10 4z" fill="{INK}"/><rect x="30" y="86" width="20" height="28" fill="{PK}"/></g>')
W('ruler','<g transform="rotate(30 100 100)">'+f'<rect x="20" y="78" width="160" height="44" rx="6" fill="{LI}"/>'+''.join(f'<path d="M{34+i*14} 78v{14 if i%2==0 else 8}" stroke-width="3"/>' for i in range(11))+'</g>')
W('grid',''.join(f'<rect x="{20+c*54}" y="{20+r*54}" width="44" height="44" rx="8" fill="{[PV,CY,AM,LI,PK,GR,BL,CO,PV][r*3+c]}" fill-opacity="{.9 if (r+c)%2==0 else .45}"/>' for r in range(3) for c in range(3)))
# scamper / alternatives
W('cubes',cube(70,80,36,PV,CY,AM)+cube(130,110,36,LI,PK,CY)+cube(80,138,30,AM,PV,PK))
W('swap',f'<path d="M40 104a62 62 0 0 1 112-30" stroke="{PV}" stroke-width="12"/><path d="M158 44l-4 34-32-12z" fill="{PV}"/><path d="M160 96a62 62 0 0 1-112 30" stroke="{LI}" stroke-width="12"/><path d="M42 156l4-34 32 12z" fill="{LI}"/>')
# before / after
W('chaos',bag(60,110,CO,-22,1)+bag(120,100,PK,28,.9)+bag(92,60,AM,-8,.8)+'<rect x="130" y="130" width="40" height="26" rx="4" fill="'+CY+'" transform="rotate(16 150 143)"/><path d="M20 170h160"/>')
W('order',''.join(lk(24+c*52,28+r*70,44,62,[PV,CY,LI][c] if r==0 else [AM,PK,GR][c]) for r in range(2) for c in range(3))+'<path d="M14 176h172"/>')
# college
W('columns',''.join(f'<rect x="{26+i*44}" y="54" width="22" height="104" rx="4" fill="{[PV,CY,PV,CY][i]}"/>' for i in range(4))+f'<path d="M14 54h172l-86-34z" fill="{AM}"/><path d="M10 160h180"/>')
# interviews
W('bubble',f'<path d="M26 30h120a14 14 0 0 1 14 14v52a14 14 0 0 1-14 14H80l-30 28v-28H26a14 14 0 0 1-14-14V44a14 14 0 0 1 14-14z" fill="{PV}"/><circle cx="60" cy="70" r="7" fill="{INK}"/><circle cx="86" cy="70" r="7" fill="{INK}"/><circle cx="112" cy="70" r="7" fill="{INK}"/>')
W('wave',''.join(f'<rect x="{14+i*20}" y="{100-h/2}" width="12" height="{h}" rx="6" fill="{[PV,CY,LI,AM,PK][i%5]}"/>' for i,h in enumerate([30,70,110,60,140,90,40,100,50])))
# importance
W('key',f'<circle cx="62" cy="100" r="34" fill="{AM}"/><circle cx="62" cy="100" r="11" fill="{INK}"/><path d="M96 100h78M148 100v22M170 100v18"/>')
W('shield',f'<path d="M100 20l66 22v54c0 40-30 66-66 82-36-16-66-42-66-82V42z" fill="{GR}"/><path d="M70 100l22 22 40-44" stroke="#fff" stroke-width="12"/>')
# team
W('nodes',f'<path d="M100 100L40 50M100 100L162 60M100 100L150 150M100 100L46 148" stroke-width="3"/><circle cx="100" cy="100" r="22" fill="{LI}"/><circle cx="40" cy="50" r="14" fill="{PV}"/><circle cx="162" cy="60" r="16" fill="{PK}"/><circle cx="150" cy="150" r="14" fill="{CY}"/><circle cx="46" cy="148" r="16" fill="{AM}"/>')
W('sparkle',f'<path d="M100 14c6 52 34 80 86 86-52 6-80 34-86 86-6-52-34-80-86-86 52-6 80-34 86-86z" fill="{LI}"/>')
print(len(os.listdir(O)),'svg files, total',sum(os.path.getsize(O+f) for f in os.listdir(O)),'bytes')
