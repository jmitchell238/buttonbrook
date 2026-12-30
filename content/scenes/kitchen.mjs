// The cottage kitchen. The room is the approved sample's; furniture and objects are items placed on top.
import { kit } from '../sets/home/art.mjs';

const W = 2600, H = 1200, M = 0;

const stop = l => l.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('');
const patterns = stops => `<pattern id="paper" width="150" height="150" patternUnits="userSpaceOnUse"><rect width="150" height="150" fill="#f6e3c5"/><g fill="none" stroke="#e8c79e" stroke-width="3" stroke-linecap="round"><path d="M38 62V40M38 53l-9-7M38 53l9-7M113 137v-22M113 128l-9-7M113 128l9-7"/></g><g fill="#e8ab98"><circle cx="38" cy="33" r="5"/><circle cx="113" cy="108" r="5"/></g></pattern>
<linearGradient id="vig" x1="0" y1="0" x2="0" y2="1">${stop([[0,'#b4764d',.28],[.3,'#b4764d',0],[.8,'#b4764d',0],[1,'#b4764d',.14]])}</linearGradient>
<linearGradient id="skirt" x1="0" y1="0" x2="0" y2="1">${stop([[0,'#6b3f2c',.3],[1,'#6b3f2c',0]])}</linearGradient>`;

function room(f) {
  const { rect, oval, path, line, tube, dot, shade, lite, dark } = f;
  const { G, BERRY, MOSS, BLUE, HONEY, CREAM, PLUM } = kit(f);
 let tiles='';const tc=['#e4eef0','#f6ecd8'];
 for(let r=0;r<3;r++)for(let c=0;c<14;c++){const x=384+c*59.4,y=420+r*55,f=tc[(r+c)%2];
  tiles+=`<rect x="${x+2}" y="${y+2}" width="55.4" height="51" rx="7" fill="${G(f)}"/>`+((r+c)%2?line(`M${x+30} ${y+17}q8 10 0 20q-8-10 0-20M${x+20} ${y+27}q10-8 20 0q-10 8-20 0`,'#d98d8d',2):`<path d="M${x+30} ${y+12}l15 15-15 15-15-15z" fill="#8dbac6" opacity=".75"/>`+dot(x+30,y+27,4.5,CREAM))}
 let bunting='';for(let i=-1;i<27;i++){const c=[BERRY,HONEY,BLUE,MOSS][(i+4)%4],x=i*104;bunting+=path(`M${x+8} ${22+9}q38 8 76 0q-20 40-38 58q-18-18-38-58z`,c,2)}
 let boards='';for(let i=0,y=866;y<1200;i++){const h=44+i*9;boards+=`<rect x="${-M}" y="${y}" width="${W+2*M}" height="${h}" fill="${['#d3a173','#cc986a','#d6a678','#c99467'][i%4]}"/>`+line(`M${-M} ${y}H${W+M}`,'#b98458',2.5);for(let x=(i*173)%390-M;x<W+M;x+=390)boards+=line(`M${x} ${y+3}v${h-6}`,'#b98458',2.5)+line(`M${x+60} ${y+h*.45}q60-6 130 0`,'#ddb28a',2);y+=h}
 let felt='';let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<900;i++){const x=r()*(W+2*M)-M,y=r()*H,a=r()*6.3;felt+=`M${x.toFixed(0)} ${y.toFixed(0)}l${(Math.cos(a)*7).toFixed(1)} ${(Math.sin(a)*7).toFixed(1)}`}
 const wallShadow=(x,y,w,h,rr)=>`<rect x="${x+14}" y="${y+14}" width="${w}" height="${h}" rx="${rr}" fill="#7a4a3a" opacity=".07"/><rect x="${x+8}" y="${y+8}" width="${w}" height="${h}" rx="${rr}" fill="#7a4a3a" opacity=".09"/>`;
 const frame=(x,y,w,h,art)=>wallShadow(x,y,w,h,14)+line(`M${x+w*.3} ${y}L${x+w/2} ${y-34}L${x+w*.7} ${y}`,'#a9714a',3)+dot(x+w/2,y-34,6,'#8d5c3b')+rect(x,y,w,h,14,'#a9714a')+rect(x+14,y+14,w-28,h-28,6,'#fbf1de')+art;
 const leaf=(x,y,a,c=MOSS,k=1)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">${path('M0 0q-22-22 0-58q22 36 0 58z',c,2)+line('M0-6v-38',lite(c,.3),2)}</g>`;
 const plant=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${shade(0,0,62,13)}${[-58,-32,-8,18,44,62].map((a,i)=>leaf(a*.25,-58,a,i%2?MOSS:'#93ad6b',1.5-Math.abs(a)/160)).join('')}${path('M-38-62h76l-10 62h-56z','#c9704f')}${rect(-44,-72,88,18,8,'#d58060')}</g>`;
 return `<rect x="${-M}" width="${W+2*M}" height="870" fill="url(#paper)"/>
 <rect x="${-M}" width="${W+2*M}" height="870" fill="url(#vig)"/>
 ${line(`M${-M} 20Q${W/2} 34 ${W+M} 20`,'#b98458',4)}${bunting}
 ${wallShadow(384,420,832,165,10)}<rect x="380" y="414" width="840" height="176" rx="12" fill="#e0c9a4"/>${tiles}
 ${frame(1600,330,140,180,oval(1670,450,44,28,MOSS)+dot(1670,396,24,HONEY)+line('M1670 420v36',MOSS,6))}
 
 ${wallShadow(415,135,150,150,75)}${oval(490,210,76,76,'#a9714a')}${oval(490,210,60,60,CREAM)}${[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>dot(490+48*Math.sin(i*.5236),210-48*Math.cos(i*.5236),i%3?2.5:4.5,PLUM)).join('')}${line('M490 210V178M490 210l24 12',PLUM,6)}${dot(490,210,7,BERRY)}
 ${wallShadow(2070,240,330,210,18)}${rect(2070,240,330,210,18,'#c39468')}${[0,1,2].map(i=>line(`M${2105+i*46} 268q-10 60 4 ${120+i*14}q6 20-8 28`,[BERRY,BLUE,HONEY][i],14)+oval(2105+i*46,268,13,13,'#8d5c3b')).join('')}${oval(2295,322,48,48,PLUM)}${oval(2295,322,36,36,CREAM)}${line('M2275 342l40-40M2275 302l40 40',BERRY,4)}${line('M2355 280v100',MOSS,16)}${line('M2355 280v100',CREAM,3,'stroke-dasharray="2 10"')}
 <rect x="${-M}" y="838" width="${W+2*M}" height="32" fill="${G('#fbf1de')}"/>${line(`M${-M} 838H${W+M}`,'#d8bd96',3)}
 ${boards}<rect x="${-M}" y="870" width="${W+2*M}" height="60" fill="url(#skirt)"/>
 <path d="${felt}" stroke="#fff" stroke-opacity=".09" stroke-width="2" stroke-linecap="round" fill="none"/>
 ${oval(1460,1085,340,84,'#c78079')}${oval(1460,1085,286,66,'#e3b98e')}${oval(1460,1085,232,50,'#9dae85')}${oval(1460,1085,160,30,'#e8d5b0')}${line('M1140 1085h40M1740 1085h40M1150 1055l36 10M1770 1055l-36 10M1150 1115l36-10M1770 1115l-36-10','#f4e3c4',6)}
 ${oval(470,1112,176,52,'#80566f')}${oval(470,1106,138,37,'#dc9f8f')}${oval(470,1102,94,23,'#ecc9ab')}
 ${oval(2390,1120,200,58,'#6f9aa6')}${oval(2390,1114,158,41,'#a9cbd1')}${oval(2390,1110,108,26,'#ead9b4')}
 ${plant(2552,940,1)}
 ${line('M1690 0V40','#e8d8b8',7)}`;

}

// The window is drawn after the night wash, so the sky stays bright and only the curtains dim.
function windowArt(f, time) {
  const { rect, oval, path, line, dot, lite, dark } = f;
  const { HONEY, CREAM } = kit(f);
  const t = ['day', 'dusk', 'night'].indexOf(time);
  const dim = c => time === 'day' ? c : f.mix(c, time === 'dusk' ? '#8a3a4a' : '#232a66', time === 'dusk' ? .16 : .42);
  const sky = ['#a9d8e6', '#f0a878', '#2c2f6e'][t];
  let e = '';
  if (t === 0) e = oval(1496, 228, 38, 38, '#f4c64f') + path('M1262 262q8-32 42-22q28-30 52 6q28-2 24 26h-116q-10-2-2-10z', '#ffffff', 1);
  if (t === 1) e = oval(1478, 372, 48, 48, '#e8674e') + path('M1260 250q20-20 50-6q26-12 40 10z', '#f8c9a0', 1);
  if (t === 2) e = f.glow(1488, 238, 90, '#fff0c0', .8) + oval(1488, 238, 36, 36, '#fdf3d6') + oval(1506, 228, 30, 30, sky, { edge: 0, fill: sky }) +
    [[1270, 200], [1330, 262], [1440, 322], [1295, 330], [1545, 352], [1360, 196], [1400, 240]].map(([x, y], i) => dot(x, y, i % 2 ? 3 : 4.5, '#ffe9a8')).join('');
  const hills = [['#8fab6b', '#7e9b5b'], ['#8a8a55', '#76764a'], ['#2b4668', '#1f3458']][t];
  const curtain = (x, s) => `<g transform="translate(${x} 0) scale(${s} 1)">${path('M0 132h132q4 100-42 174q-10 14 2 30q30 60 22 164q-28 16-56 0q-28 16-58 0z', dim('#c8506b'))}${
    ['M22 140q10 100 30 166q-22 90-22 186', 'M60 140q8 90 4 168q-6 90 2 186', 'M98 140q-2 90-30 164q30 90 30 188'].map(d => line(d, dark(dim('#c8506b'), .82), 7, 'opacity=".55"') + line(d, lite(dim('#c8506b'), .25), 4, 'transform="translate(9 0)" opacity=".6"')).join('')}${rect(12, 296, 88, 26, 13, dim(HONEY))}</g>`;
  return `<rect x="1232" y="158" width="336" height="316" fill="${sky}"/>${e}${path('M1232 474v-62q88-66 178-16t158-28v106z', hills[0], 1)}${path('M1232 474v-30q110-30 190-4t146 0v34z', hills[1], 1)}
    ${line('M1400 160v312M1232 316h336', dim(CREAM), 16)}<rect x="1225" y="151" width="350" height="328" rx="10" fill="none" stroke="${dim(CREAM)}" stroke-width="18"/>
    ${rect(1206, 470, 388, 28, 10, dim(CREAM))}${line('M1185 132H1615', dim('#a9714a'), 12)}${dot(1185, 132, 13, dim('#8d5c3b'))}${dot(1615, 132, 13, dim('#8d5c3b'))}${curtain(1182, 1)}${curtain(1618, -1)}`;
}

const LIGHTS = [[1871, 520, 520, '#ffc870'], [1065, 700, 240, '#ff9a5a'], [520, 400, 330, '#ffd998']];

export default {
  id: 'kitchen',
  name: 'Cottage kitchen',
  width: W,
  order: 1,
  sets: ['home'],
  theme: 'day',
  ambient: 'indoor',
  lights: LIGHTS,
  backdrop: (f, time) => `<defs>${patterns()}</defs>` + room(f) + f.wash(W, H, time, LIGHTS) + windowArt(f, time) +
    (time === 'day' ? `<path d="M1240 884H1420L1330 1150H1050zM1440 884H1590L1560 1150H1360z" fill="${f.gradient('beam', [[0, '#fff6d2', .5], [1, '#fff6d2', .08]])}" opacity=".75"/>` : '') +
    (time === 'night' ? `<path d="M1300 500H1500L1360 1150H1040z" fill="${f.gradient('moon', [[0, '#9fb4ff', .2], [1, '#9fb4ff', 0]])}"/>` : ''),
  patch: f => f.rect(6, 6, 208, 208, 34, '#f6e3c5', 1) + f.rect(24, 142, 172, 56, 14, '#d3a173') + f.rect(52, 40, 116, 84, 14, '#fbf1de') + f.rect(64, 52, 92, 60, 8, '#a9d8e6') + f.line('M110 52v60M64 82h92', '#fbf1de', 7) +
    f.path('M52 34q16 46-6 92h24q22-50 8-92zM168 34q-16 46 6 92h-24q-22-50-8-92z', '#c8506b') + f.at(108, 180, kit(f).ITEMS.teapot.art({}), { s: .75 }),
  place: [
    { item: 'fridge', x: 235, y: 864, has: ['milk', 'egg', 'apple', 'cheese', 'dough', 'carrot'] },
    { item: 'sink', x: 650, y: 864 },
    { item: 'stove', x: 1065, y: 864 },
    { item: 'wall_shelf', x: 870, y: 384 },
    { item: 'thread_spool', x: 690, y: 332 }, { item: 'flour', x: 800, y: 332 }, { item: 'jam_jar', x: 900, y: 332 }, { item: 'home_cookie_jar', x: 994, y: 332 }, { item: 'firefly_jar', x: 1090, y: 332 },
    { item: 'soap', x: 425, y: 576 }, { item: 'mixing_bowl', x: 735, y: 576 }, { item: 'home_toaster', x: 852, y: 576 },
    { item: 'home_soup_pot', x: 996, y: 576 }, { item: 'frying_pan', x: 1128, y: 576 },
    { item: 'kitchen_chair', x: 1215, y: 1010 }, { item: 'kitchen_table', x: 1461, y: 1010 }, { item: 'kitchen_chair', x: 1705, y: 1010 },
    { item: 'teapot', x: 1410, y: 758 }, { item: 'cup', x: 1548, y: 758 }, { item: 'plate', x: 1322, y: 758 }, { item: 'home_juice', x: 1612, y: 758 },
    { item: 'floor_lamp', x: 1871, y: 1012, state: 'on' },
    { item: 'sewing_table', x: 2230, y: 1006 },
    { item: 'stool', x: 2462, y: 1000 }, { item: 'flower_pot', x: 2462, y: 844 },
    { item: 'blanket', x: 1905, y: 1125 }, { item: 'teddy', x: 2350, y: 1120 }, { item: 'ball', x: 2458, y: 1140 },
  ],
  dolls: ['marlo', 'wren', 'pip', 'fig'],
};
