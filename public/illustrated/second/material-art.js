// Painted details for the existing maritime scenery. No game state, new
// hit regions, new interactions or changes to the underlying illustration.
const ref=n=>'url(#g2-sea-material-'+n+')';
const paints={
 glass:['#f5ffff','#a6d9e8','#527e9b'],
 cabin:['#fff4cf','#e0c49c','#ad845d'],
 oak:['#f9e1aa','#cf9b61','#986747'],
 hull:['#c8e8ec','#72a8bd','#355d78'],
 brass:['#fff5b4','#d9ac60','#947046'],
 water:['#d4fcfa','#70cadd','#398cae'],
 clay:['#ffe4b2','#dba367','#a1714c'],
 leaf:['#f0f3bf','#a2c87b','#538758'],
 fabric:['#fff3d4','#dfad99','#b47975']
};
export function maritimeMaterialDefs(){
 return Object.entries(paints).map(([n,c])=>'<linearGradient id="g2-sea-material-'+n+'" x1="0" y1="0" x2=".82" y2="1">'+c.map((v,i)=>'<stop offset="'+[0,.48,1][i]+'" stop-color="'+v+'"/>').join('')+'</linearGradient>').join('')+
 '<radialGradient id="g2-sea-material-pearl"><stop stop-color="#fffef0"/><stop offset=".58" stop-color="#e4f4f3"/><stop offset="1" stop-color="#7eb2c4"/></radialGradient>';
}
const path=(d,fill='none',stroke='none',w=1)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
const ellipse=(x,y,rx,ry,fill,stroke='none',w=.5)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>';
const dot=(x,y,r,fill,stroke='none')=>ellipse(x,y,r,r,fill,stroke);
const rect=(x,y,w,h,r,fill,stroke='none',sw=.6)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>';
const group=(name,body)=>'<g data-maritime-material-'+name+' aria-hidden="true" pointer-events="none">'+body+'</g>';
const motion=(name,body,delay=0)=>'<g class="maritime-material-'+name+'" style="animation-delay:'+delay+'ms">'+body+'</g>';
const paint=(root,selector,name)=>{const el=root.querySelector(selector);if(!el)throw Error('Missing maritime material: '+selector);el.setAttribute('fill',ref(name));return el};
const grain=(x,y,w,h)=>[0,1,2].map(i=>path('M'+x+' '+(y+i*h/3)+'Q'+(x+w*.48)+' '+(y+h/2+i*h/3)+' '+(x+w)+' '+(y+i*h/3),'none',i===1?'#f5d6a0':'#ad8053',.65)).join('');
function cabinFurniture(i){
 // Local 20x22 painting behind the original window crossbars and curtains.
 const colors=['#d18c80','#8bb7bc','#b0c58a','#b49ac7','#e4bc75'];
 const shelf=rect(2,15,16,2,0.6,ref('oak'),'#9c7951',.5);
 const lamp=path('M12 13V18M10 18H14','none','#ac834c',.7)+path('M10 9H14L16 13H8Z','#ffe7a7','#b69a62',.55);
 const plant=path('M5 17V12M5 14Q1 10 2 14M5 13Q9 9 9 12','none','#64975d',.8)+path('M2 16H8L7 20H3Z',ref('clay'),'#ab7850',.55);
 const seat=rect(3,10,9,7,2,colors[i%5],'#aa9078',.5)+rect(2,15,12,4,1.3,ref('fabric'),'#aa9078',.5)+path('M4 19V20M12 19V20','none','#98764f',.75);
 const books=[0,1,2,3].map(j=>rect(3+j*3,11-j%2,2.4,4+j%2,.45,colors[(i+j)%5],'#a78d6a',.4)).join('');
 const ornament=i%3===0?seat+lamp:i%3===1?shelf+books+plant:shelf+plant+lamp;
 return rect(1.5,1.5,17,19,1.1,ref('cabin'))+
 path('M2 18H18V20H2Z','#ad845d')+
 path('M4 2V17M16 2V17','none','#f8e6bf',.65)+
 rect(7,4,6,5,.9,'#a6cad3','#b28e63',.55)+path('M7.5 8L10 6L12.5 8','none','#e7f2ce',.65)+
 ornament;
}
export function paintShipMaterials(art){
 // Cabin windows retain all original panes, crossbars and curtain motion.
 for(const [i,pane] of [...art.querySelectorAll('.sea-window')].entries()){
  const parent=pane.parentElement,frame=parent.firstElementChild;
  const w=Number(frame.getAttribute('width')),h=Number(frame.getAttribute('height'));
  frame.setAttribute('fill',ref('glass'));
  frame.insertAdjacentHTML('afterend',group('cabin-room',
   '<g transform="scale('+w/20+' '+h/22+')">'+
   cabinFurniture(i)+motion('cabin-light',ellipse(10,6,6,4,'#fff2c0','none') .replace('/>',' opacity=".22"/>'),-i*430)+
   '</g>'));
 }
 const hull=paint(art,'path[d="M0 84H468L424 160Q234 192 43 160Z"]','hull');
 hull.insertAdjacentHTML('afterend',group('hull-paneling',
  path('M28 115H440L424 144Q234 174 44 144Z','#5a8da4','#46788f',.7)+
  [0,1,2].map(i=>path('M'+(40+i*3)+' '+(121+i*8)+'Q234 '+(151+i*8)+' '+(428-i*3)+' '+(121+i*8),'none',i===1?'#9cc7d3':'#46768b',1.25)).join('')+
  [58,115,175,234,293,353,411].map(x=>path('M'+x+' 118v5','none','#c2dfe0',.9)).join('')+
  motion('hull-sheen',path('M46 118Q234 133 421 118','none','#cce6e6',2.2)+path('M58 141Q234 165 410 141','none','#9fc5d0',1.3))));
 const deck=paint(art,'path[d="M40 77H428L413 102H55Z"]','oak');
 deck.insertAdjacentHTML('afterend',group('deck-grain',
  [82,88,94,99].map((y,i)=>path('M'+(44+i*4)+' '+y+'H'+(424-i*4),'none',i%2?'#f6d79d':'#ab7a4c',.95)).join('')+
  [65,110,155,200,245,290,335,380].map(x=>path('M'+x+' 89v7','none','#b28758',.7)).join('')+
  grain(58,78,352,4)+
  motion('deck-light',path('M63 98H170M310 98H399','none','#fff1bb',1.4))));
 for(const [i,pane] of [...art.querySelectorAll('circle[r="8"]')].entries()){
  pane.setAttribute('fill',ref('glass'));
  pane.insertAdjacentHTML('afterend',group('porthole',
   ellipse(0,0,6.1,6.1,ref('cabin'),'#f7e9bf',.55)+
   path('M-5 1Q0-3 5 1V4Q0 6-5 4Z','#8db2b7')+
   path('M-5-3L-2-5','none','#fff9de',1.0)+
   motion('porthole-light',path('M-4 3Q0 5 4 3','none','#d8f6f5',1.0),-i*510)+
   Array.from({length:6},(_,j)=>'<g transform="rotate('+(j*60)+')">'+dot(0,-10,0.95,'#f8e3a8','#a77f48')+'</g>').join('')));
 }
}
export function paintMaritimeSpecials(root){
 const glass=root.querySelector('[data-sea-vector="water"]');
 paint(glass,'path[d="M20 14H80L74 79Q72 89 50 89T26 79Z"]','glass');
 const water=paint(glass,'path[d="M24 49Q37 43 50 49T76 49L72 78Q70 85 50 85T28 78Z"]','water');
 water.insertAdjacentHTML('afterend',group('glass-depth',
  ellipse(50,49,23,4,'#a8e3ea','#e6fbf4',.8)+
  path('M30 55L33 76Q50 84 67 76L70 55','none','#338bb0',1.25)+
  motion('water-sheen',path('M33 59Q43 55 51 59T67 59M36 71Q50 67 64 71','none','#e4fcf7',1.3)+
   [0,1,2,3,4,5].map(i=>dot(36+i*5.7,64+i%2*4,.8,'#e1fbf7')).join(''))+
  path('M29 24Q30 46 34 68M72 25L69 43','none','#fff',1.6)));
 const soil=root.querySelector('[data-sea-vector="soil"]');
 const bowl=paint(soil,'path[d="M8 57Q50 35 92 57L83 79Q50 100 17 79Z"]','clay');
 bowl.insertAdjacentHTML('afterend',group('planter',
  path('M18 72Q50 89 82 72','none','#ad754a',1.1)+
  [0,1,2,3,4,5,6].map(i=>{const x=23+i*9,y=75+Math.sin(i*Math.PI/6)*7;
   return path('M'+x+' '+(y-2)+'l2 2-2 2-2-2Z',ref('brass'),'#a7774c',.45);
  }).join('')+
  motion('planter-light',path('M21 68Q50 84 79 68','none','#ffe3aa',1.4))));
 const sprout=soil.querySelector('.sea-sprout');
 sprout.insertAdjacentHTML('beforeend',group('leaf-veins',
  path('M-7-13L-13-19M-11-14L-18-11M-15-16L-20-19M6-25L9-31M11-28L18-26M15-29L19-34','none','#e3efaf',.85)+
  motion('leaf-light',path('M-20-15Q-17-20-12-17M12-32Q17-36 20-31','none','#fff7cc',1.2))));
}
export function paintShoreWater(shore){
 // Fixed original water strip under the ship; no overlap with interactive
 // controls and no attachment to any action or gameplay state.
 const lights=shore.querySelector('[data-water-light="maritime"]');
 lights.insertAdjacentHTML('beforeend',group('water-ribbons',
  Array.from({length:13},(_,i)=>{
   const x=408+i*38,y=275+(i%3)*5;
   return '<g transform="translate('+x+' '+y+')">'+motion('wave-ribbon',
    path('M-16 5Q-7 1 1 5T17 5','none','#a9dce6',1.7)+
    path('M-12 9Q0 6 12 9','none','#edf8e5',1.2)+
    ellipse(4,-3,3.8,.85,'#f7f7d8'),-i*290)+'</g>';
  }).join('')));
}
