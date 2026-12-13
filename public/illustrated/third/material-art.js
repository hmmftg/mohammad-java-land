// Painted materials for the existing abstract and household workshop objects.
// Original shapes, control semantics and moving pivots remain authoritative.
// Shared paint servers are outside the cloned artwork; no duplicate IDs.
const ref=n=>'url(#g3-workshop-material-'+n+')';
const paints={
 glass:['#efffff','#a0d4e3','#4f8fab'],
 honey:['#fff3b7','#efc66c','#ca8b40'],
 aqua:['#d9fff9','#79d5d4','#398eaa'],
 oak:['#f6dfb1','#d4a36a','#946542'],
 enamel:['#ffddbd','#dc7770','#993b55'],
 silver:['#fffdf2','#b9d1da','#6a899a'],
 brass:['#fff8c7','#e7bb67','#a67b40'],
 ceramic:['#eaf6ed','#bdd9d5','#6a9caa'],
 slate:['#d3e6e9','#85abb6','#4e7485'],
 sky:['#f4fcf5','#c1e8ed','#83bedc'],
 meadow:['#ecf1b1','#a1c988','#659e75']
};
export function materialPaintDefs(){
 return Object.entries(paints).map(([n,c])=>'<linearGradient id="g3-workshop-material-'+n+'" x1="0" y1="0" x2="'+(n==='glass'?'1':'0.85')+'" y2="'+(n==='glass'?'0.2':'1')+'">'+c.map((v,i)=>'<stop offset="'+[0,.45,1][i]+'" stop-color="'+v+'"/>').join('')+'</linearGradient>').join('')+
 '<radialGradient id="g3-workshop-material-gem" cx=".28" cy=".2" r=".85"><stop stop-color="#fff5c9"/><stop offset=".38" stop-color="#e7b5cf"/><stop offset="1" stop-color="#9066a3"/></radialGradient>';
}
const path=(d,fill='none',stroke='none',w=1)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
const ellipse=(x,y,rx,ry,fill,stroke='none',w=.5)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>';
const dot=(x,y,r,fill,stroke='none')=>ellipse(x,y,r,r,fill,stroke);
const rect=(x,y,w,h,r,fill,stroke='none',sw=.7)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>';
const group=(name,body)=>'<g data-material-'+name+' aria-hidden="true" pointer-events="none">'+body+'</g>';
const sheen=(cls,body,delay=0)=>'<g class="material-'+cls+'" style="animation-delay:'+delay+'ms">'+body+'</g>';
function requireShape(root,selector){const el=root.querySelector(selector);if(!el)throw Error('Missing workshop material shape: '+selector);return el}
function paint(root,selector,color){const el=requireShape(root,selector);el.setAttribute('fill',ref(color));return el}
function woodGrain(x,y,w,h){
 return [0,1,2].map(i=>path('M'+(x+i*2)+' '+(y+2)+'Q'+(x+w*.48)+' '+(y+h*.4+i*2)+' '+(x+w-i*2)+' '+(y+h-2),'none',i===1?'#e7c695':'#a97a50',.65)).join('');
}
function rosette(x,y,s,color){
 return '<g transform="translate('+x+' '+y+') scale('+s+')">'+Array.from({length:6},(_,i)=>'<g transform="rotate('+(i*60)+')">'+ellipse(0,-2.8,1.3,2.1,color,'#b99b6d',.35)+'</g>').join('')+dot(0,0,1.1,'#fff2b5','#b48a51')+'</g>';
}
function glassStrip(x,y,h){
 return path('M'+x+' '+y+'Q'+(x-1.6)+' '+(y+h*.42)+' '+x+' '+(y+h),'none','#ffffff',2.1)+
 path('M'+(x+2.7)+' '+(y+2)+'V'+(y+h-4),'none','#c2e8ef',.85);
}
function jars(art){
 for(const [i,bubble] of [...art.querySelectorAll('.workshop-bubble')].entries()){
  const jar=bubble.parentElement;
  paint(jar,'path[d="M-21 17H21V66Q0 79-21 66Z"]','glass');
  paint(jar,'path[d="M-18 47Q0 41 18 47V64Q0 73-18 64Z"]',i?'aqua':'honey');
  paint(jar,'rect[x="-18"][y="5"]','oak');
  // Paint within the original glass and liquid silhouette, above the liquid
  // but below existing bubble art. Cap grain and rim retain their geometry.
  bubble.insertAdjacentHTML('beforebegin',group('jar',
   ellipse(0,48,17.1,3.8,i?'#a6eee9':'#ffe6a3','#e5f7e9',.7)+
   path('M-16 51V63Q0 70 16 63','none',i?'#377d96':'#bc8b45',1.0)+
   path('M-14 66Q0 72 14 66','none','#f8f6df',1.3)+
   sheen('liquid-shimmer',
    path('M-13 53Q-5 50 0 53T13 53M-10 60Q0 57 10 60','none',i?'#d6fffb':'#fff4c5',1.0)+
    [0,1,2,3,4,5].map(j=>dot(-12+j*4.8,55+(j%2)*7,.65,j%2?'#fff9e0':'#d6f5f2')).join(''),-i*780)+
   sheen('glass-sheen',glassStrip(-16,25,34)+path('M16 25V41M13 44V48','none','#e9ffff',1.25)+
    ellipse(-12,23,2.4,.75,'#ffffff')+path('M-16 18Q0 24 16 18','none','#e8fafa',1.2),-i*420)+
   woodGrain(-15,6,30,7)+path('M-15 6H15','none','#fff1c8',.8)+
   path('M-15 13H15','none','#9e754e',.7)));
 }
}
function windowScene(art,figure=false){
 const x=figure?16:53,y=figure?22:13,w=figure?40:54,h=figure?58:71;
 const pane=paint(art,'rect[x="'+x+'"][y="'+y+'"]','sky');
 const sx=w/54,sy=h/71;
 // Interior painting fits the pane. Original mullions, glass reflection,
 // curtains and highlights are rendered later and remain visible.
 pane.insertAdjacentHTML('afterend',group(figure?'figure-view':'window-view',
  '<g transform="translate('+x+' '+y+') scale('+sx+' '+sy+')">'+
  dot(42,14,7,'#ffecac','#e9c579')+
  path('M3 19Q7 11 13 16Q20 9 25 18Q28 22 22 23H6Z','#fdfbf0','#b6d5e0',.7)+
  path('M2 42Q12 27 24 42Q36 27 52 38V61H2Z','#a7c7ae','#83b0a3',.65)+
  path('M2 54Q19 40 33 51Q43 46 52 53V68H2Z',ref('meadow'),'#7ca884',.7)+
  path('M2 63Q18 57 30 63T52 62V69H2Z','#d4dbaa','#a0b787',.6)+
  [9,40].map((px,j)=>path('M'+px+' 58v-12','none','#a27e57',1.2)+
   ellipse(px,44,4.2,6,'#7eb38b','#649a76',.6)+ellipse(px-1.1,42,1.4,2.2,'#b4d69f')).join('')+
  sheen('window-glow',path('M4 5L21 22M4 9L12 17M33 35L49 51','none','#fffef2',1.3)+dot(42,14,2,'#fff8d3'))+
  '</g>'));
 const frame=paint(art,figure?'rect[x="10"][y="16"]':'rect[x="46"][y="6"]','oak');
 const fx=figure?10:46,fy=figure?16:6,fw=figure?52:68,fh=figure?70:85;
 // Thin carved trim outside the glass; never cover the original frame rim.
 frame.insertAdjacentHTML('afterend',group(figure?'figure-frame':'window-frame',
  rect(fx+2,fy+2,fw-4,fh-4,5,'none','#f7ddb3',1)+
  path('M'+(fx+4)+' '+(fy+10)+'V'+(fy+fh-10)+'M'+(fx+fw-4)+' '+(fy+10)+'V'+(fy+fh-10),'none','#9f754d',.8)+
  woodGrain(fx+7,fy+1,fw-14,4)+woodGrain(fx+7,fy+fh-5,fw-14,4)+
  [fx+4,fx+fw-4].map(xx=>[fy+4,fy+fh-4].map(yy=>dot(xx,yy,1.15,'#edc981','#a37849')).join('')).join('')));
}
function round(art){
 paint(art,'rect[x="36"][y="7"]','oak');
 paint(art,'circle[cx="80"][cy="49"][r="32"]','brass');
 const glass=paint(art,'circle[cx="80"][cy="49"][r="26"]','ceramic');
 glass.insertAdjacentHTML('afterend',group('round-face',
  ellipse(80,49,22,22,'none','#eaf7ee',.9)+
  Array.from({length:12},(_,i)=>'<g transform="translate(80 49) rotate('+(i*30)+')">'+
   path('M0-17V-15','none','#698c93',.8)+
   (i%3===0?dot(0,-12,1.15,'#f3d48f','#9d8a64'):'')+'</g>').join('')+
  sheen('round-sheen',path('M61 35A23 23 0 0 1 88 27M60 39L65 32','none','#fffdf0',1.45))));
 const housing=art.querySelector('rect[x="36"][y="7"]');
 housing.insertAdjacentHTML('afterend',group('round-frame',
  rect(39,10,82,78,11,'none','#fff0cf',.9)+
  [44,116].map(x=>[15,83].map(y=>dot(x,y,1.6,'#e0bb78','#a38254')+path('M'+(x-.7)+' '+y+'h1.4','none','#fff2c8',.6)).join('')).join('')));
}
function ring(art){
 const body=paint(art,'polygon[stroke="#963e49"]','enamel');
 body.insertAdjacentHTML('afterend',group('ring-enamel',
  Array.from({length:6},(_,i)=>'<g transform="translate(80 64) rotate('+(i*60)+')">'+
   path('M-7-25L0-28L7-25L0-20Z','#f6c68b','#b46d60',.65)+
   path('M-2-24L0-26L2-24','none','#fff1d2',.7)+'</g>').join('')+
  sheen('ring-sheen',path('M55 47L80 34L100 46','none','#fff1cf',1.5))));
 // Retain original concentric polygons and turning loop; add a small
 // polished center facet after the original center and before outer studs.
 const center=requireShape(art,'polygon[fill="#67414b"]');
 center.insertAdjacentHTML('afterend',group('ring-gem',
  path('M80 60L84 62V66L80 68L76 66V62Z',ref('gem'),'#825c85',.6)+
  path('M77 62L80 61L82 63','none','#fff2e4',.7)));
 const loop=art.querySelector('.workshop-turn');
 loop.insertAdjacentHTML('beforeend',group('ring-loop',
  path('M-8 5A10 10 0 0 0 7 7','none','#b4cbd3',1.1)));
}
function block(art){
 paint(art,'path[d="M33 25H113L126 39V75L47 85 33 73Z"]','slate');
 const face=paint(art,'path[d="M33 25H113V72L33 73Z"]','silver');
 face.insertAdjacentHTML('afterend',group('block-bevel',
  path('M35 28H110V31H39V69H35Z','#f2f6ec','#b4c8cb',.45)+
  path('M113 28L123 40V73L115 74V40Z','#8aa8af','#6f929e',.6)+
  path('M41 76L47 82L122 73','none','#b8ced0',1.2)));
 const panel=requireShape(art,'path[d="M39 31H107V67H39Z"]');
 panel.setAttribute('fill',ref('ceramic'));
 // Existing abstract colored shapes stay in the foreground.
 panel.insertAdjacentHTML('afterend',group('block-inlay',
  rect(41,33,64,32,3,'none','#edf5e6',.8)+
  [45,101].map(x=>[37,61].map(y=>rosette(x,y,.58,'#b1cbc2')).join('')).join('')+
  sheen('block-sheen',path('M44 35H70M81 63H103','none','#ffffff',1.2))));
}
function tile(art){
 paint(art,'rect[x="31"][y="12"]','slate');
 const panel=paint(art,'rect[x="38"][y="19"]','ceramic');
 panel.insertAdjacentHTML('afterend',group('tile-inlay',
  rect(41,22,78,56,4,'none','#eef9ec',1)+
  [[48,29],[112,29],[48,70],[112,70]].map(([x,y])=>rosette(x,y,1.05,'#b5d8d1')).join('')+
  sheen('tile-sheen',path('M45 25H72M88 75H115','none','#fffef2',1.5)+
   path('M43 32V47M117 53V67','none','#d8f6ee',1.2))));
 const gem=paint(art,'circle[cx="80"][cy="50"][r="6"]','gem');
 gem.insertAdjacentHTML('afterend',group('tile-gem',
  path('M76 49L80 46L84 49L80 54Z','none','#ecf6ec',.8)+dot(78.4,47.9,.9,'#fff9df')));
}
const painters={vials:jars,window:art=>windowScene(art),figure:art=>windowScene(art,true),round,ring,block,tile};
export function enrichWorkshopMaterial(art,id){
 const painter=painters[id];if(!painter)return;
 art.dataset.materialProfile=id;
 painter(art);
}
