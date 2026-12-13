// An illustrated winter stage for the existing penguin. No new controls,
// game objects, input handlers, timers or changes to the character rig.
const ref=name=>'url(#g3-workshop-winter-'+name+')';
const paints={
 sky:['#d8ecf3','#9bb9d8','#e5c4dd'],
 snow:['#fffff6','#e0f3f5','#9bc8dd'],
 ice:['#e8ffff','#a3e1ec','#649ebd'],
 fir:['#c0dace','#619c9c','#3e7185'],
 crystal:['#f4ffff','#b0dce9','#76afca'],
 aurora:['#fff4c9','#b9e8d8','#a7c7e4']
};
export function winterPaintDefs(){
 return Object.entries(paints).map(([name,colors])=>'<linearGradient id="g3-workshop-winter-'+name+'" x1="0" y1="0" x2=".8" y2="1">'+colors.map((color,i)=>'<stop offset="'+[0,.48,1][i]+'" stop-color="'+color+'"/>').join('')+'</linearGradient>').join('')+
 '<radialGradient id="g3-workshop-winter-moon"><stop stop-color="#fffdf0"/><stop offset=".48" stop-color="#fff2c2"/><stop offset="1" stop-color="#fff1ce" stop-opacity=".08"/></radialGradient>';
}
const path=(d,fill='none',stroke='none',w=1)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
const ellipse=(x,y,rx,ry,fill,stroke='none',w=.5)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>';
const group=(name,body)=>'<g data-winter-'+name+' aria-hidden="true" pointer-events="none">'+body+'</g>';
const at=(x,y,scale,body)=>'<g transform="translate('+x+' '+y+') scale('+scale+')">'+body+'</g>';
function tree(x,y,s){
 return at(x,y,s,group('tree',
  path('M-1 0V-21','none','#9a8d7a',2)+
  path('M0-29L-9-15H-5L-13-6H-7L-15 0H15L7-6H13L5-15H9Z',ref('fir'),'#477b8a',.6)+
  path('M0-29L-9-15Q-3-17 0-19Q4-15 9-15Z','#f6ffff','#a5d2db',.45)+
  path('M-6-13L-13-6Q-6-9 0-9Q6-6 13-6L6-13Q0-10-6-13Z',ref('snow'),'#a5d2db',.45)+
  path('M-7-5L-15 0Q-7-1 0-3Q7 0 15 0L7-5Q0-3-7-5Z','#e7f8f6','#a5d2db',.45)+
  path('M-3-11L-8-7M3-11L8-7M-2-4L-8-1M2-4L8-1','none','#82b2bb',.5)));
}
function crystal(x,y,s){
 return at(x,y,s,group('crystal',
  path('M-7 0L-8-11L-3-20L1-10L4-26L10-16L9-1L3 3Z',ref('crystal'),'#7caec7',.65)+
  path('M-3-20L-2-7L-7 0M4-26L5-10L10-16M5-10L3 3','none','#f8ffff',.8)+
  path('M-2-7L5-10L3 3Z','#92c4dd','#86b7d0',.4)+
  ellipse(0,3,11,2,'#d7eff2')));
}
const flakes=[[8,17],[20,12],[32,24],[44,8],[12,39],[25,43],[39,51],[8,60],[27,68],[42,72],[5,82],[34,89],[152,17],[140,12],[128,24],[116,8],[148,39],[135,43],[121,51],[152,60],[133,68],[118,72],[155,82],[126,89]];
function snowflake(i,x,y){
 const r=1.1+(i%4)*.36;
 return at(x,y,1,'<g class="winter-snowflake" style="animation-delay:'+(-i*370)+'ms">'+
  ellipse(0,0,r,r,i%3===0?'#fff9da':'#f8ffff','#b7d8e6',.4)+
  (i%3===0?path('M0-3V3M-2.6-1.5L2.6 1.5M-2.6 1.5L2.6-1.5','none','#fffdf3',.65):'')+'</g>');
}
export function paintPenguinDiorama(svg){
 const card=svg.closest('.penguin');
 if(card&&'IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
   for(const entry of entries)card.toggleAttribute('data-winter-outside',!entry.isIntersecting);
  });
  observer.observe(card);
 }
 const detail=svg.querySelector('[data-workshop-detail]');
 const penguin=svg.querySelector('[data-workshop-art="penguin"]');
 if(!detail||!penguin)throw Error('Missing original penguin stage');
 // Use the existing 160x108 scene; all earlier ice and snow art stays
 // above the new background. The original penguin remains in front.
 detail.insertAdjacentHTML('beforebegin',group('diorama',
  '<rect x="1" y="1" width="158" height="106" rx="8" fill="'+ref('sky')+'" stroke="#8eb9d1" stroke-width=".8"/>'+
  ellipse(127,19,23,23,ref('moon'))+ellipse(127,19,10,10,'#fff5ce','#e8d9ae',.6)+
  group('aurora','<g class="winter-aurora">'+
   path('M4 28Q40-2 82 20T156 11L156 18Q118 40 77 27T4 36Z',ref('aurora'))+
   path('M5 31Q43 1 82 24T155 14','none','#eef9df',1.2)+'</g>')+
  group('mountains',
   path('M2 62L29 25L54 59L86 32L112 55L137 29L158 58V78H2Z','#a0bdd3','#87a9c5',.7)+
   path('M29 25L18 40L28 36L35 42L40 40ZM86 32L75 43L84 41L91 48L97 42ZM137 29L126 42L136 38L143 46L147 43Z',ref('snow'),'#d5e8ec',.5)+
   path('M2 66L19 48L37 70L59 52L80 70L103 51L122 67L144 49L158 64V82H2Z','#c0d9e3','#a0c3d6',.65))+
  path('M2 78Q32 61 54 77T100 76T158 72V106H2Z',ref('snow'),'#a5c9d9',.65)+
  group('forest',[[12,76,.65],[27,81,.85],[41,76,.58],[119,75,.62],[136,81,.86],[149,76,.65]].map(args=>tree(...args)).join(''))+
  path('M2 89Q26 80 46 89T93 87T158 86V106H2Z',ref('ice'),'#9ccfdd',.6)+
  path('M4 99Q39 87 80 99T156 99V106H4Z',ref('snow'))+
  group('ice-ripple','<g class="winter-ice-ripple">'+
   path('M9 92Q22 88 35 92M125 92Q138 88 151 92M14 101Q28 97 42 100M118 100Q135 96 149 100','none','#efffff',1.05)+'</g>')+
  crystal(11,102,.72)+crystal(40,100,.42)+crystal(120,100,.42)+crystal(149,102,.72)+
  group('snowfall',flakes.map(([x,y],i)=>snowflake(i,x,y)).join(''))));
 // Layer tiny plumage highlights onto the existing dark mantle, without
 // touching the head tilt, eyes, scarf, flippers, or breathing belly.
 const mantle=penguin.querySelector('[data-penguin-mantle-feathers]');
 mantle.insertAdjacentHTML('afterend',group('plumage','<g class="winter-plumage-light">'+
  [[52,60],[50,67],[53,75],[56,82],[108,60],[110,67],[107,75],[104,82]].map(([x,y],i)=>
   path('M'+(x-1.5)+' '+y+'q1.5 2.2 3 0','none',i%2?'#b8d5df':'#8cb0c6',.85)).join('')+'</g>'));
}
