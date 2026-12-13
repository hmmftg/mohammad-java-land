// Additive seaside painting, independent of the original character rig.
const ref=n=>'url(#g2-sea-promenade-'+n+')';
const paints={sky:['#eaf9f4','#c0e0e6','#a5c9d5'],hill:['#dce8c5','#b3d2bb','#91b9ae'],paving:['#fff0ce','#e8d2aa','#c9aa87'],wood:['#f5dfb2','#c9a06f','#987759'],leaf:['#e3efaf','#92bb85','#56896b'],glass:['#fff9cf','#f4dd93','#d6ae6e']};
export function promenadeDefs(){
 return Object.entries(paints).map(([n,c])=>'<linearGradient id="g2-sea-promenade-'+n+'" x1="0" y1="0" x2=".8" y2="1">'+c.map((v,i)=>'<stop offset="'+[0,.5,1][i]+'" stop-color="'+v+'"/>').join('')+'</linearGradient>').join('');
}
const path=(d,fill='none',stroke='none',w=1)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
const ellipse=(x,y,rx,ry,fill,stroke='none',w=.5)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>';
const dot=(x,y,r,fill,stroke='none')=>ellipse(x,y,r,r,fill,stroke);
const rect=(x,y,w,h,rx,fill,stroke='none',sw=.7)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>';
const at=(x,y,b)=>'<g transform="translate('+x+' '+y+')">'+b+'</g>';
const group=(n,b)=>'<g data-promenade-'+n+' aria-hidden="true" pointer-events="none">'+b+'</g>';
const motion=(n,b,i=0)=>'<g class="promenade-'+n+'" style="animation-delay:'+(-i*410)+'ms">'+b+'</g>';
function blossom(x,y,color){
 return at(x,y,Array.from({length:5},(_,i)=>'<g transform="rotate('+(72*i)+')">'+ellipse(0,-3,1.9,2.7,color,'#b59a79',.45)+'</g>').join('')+dot(0,0,1.65,'#efca75','#ac8854')+dot(-.4,-.5,.55,'#fff8c7'));
}
function planter(x,i){
 const colors=['#f0b2bd','#ffda86','#d7bee9','#fff1b9'];
 return at(x,370,group('planter',
  ellipse(0,11,15,2.8,'#b09a7940')+
  motion('flower-sway',[-9,0,9].map((px,j)=>at(px,0,
   path('M0 0V-14M0-5Q-6-10-7-6Q-3-3 0-5M0-9Q6-15 7-11Q4-8 0-9',ref('leaf'),'#67936b',.75)+blossom(0,-15,colors[(i+j)%4]))).join(''),i)+
  path('M-13 0H13L10 10Q0 14-10 10Z',ref('wood'),'#987b55',.85)+rect(-14,-1,28,3,1.1,'#e6c591','#a9895e',.65)+path('M-8 4V9M0 4V11M8 4V9','none','#f8e0b1',.9)));
}
function lantern(x,i){
 return at(x,348,group('lantern',ellipse(0,2,7,1.7,'#8e977b45')+path('M0 1V-27','none','#80969b',2.4)+path('M-4 0H4M-5-27H5','none','#9e9a80',1.8)+rect(-5,-38,10,11,2,ref('glass'),'#9b9371',.9)+path('M-7-38L0-44L7-38Z','#79959a','#607f88',.8)+path('M0-37V-28','none','#fdf4d0',.85)+motion('lantern-glow',ellipse(0,-32.5,3.8,4,'#fff8c9')+path('M-3-36L-1-34','none','#fffef2',.7),i)));
}
export function paintFamilyPromenade(root){
 const family=root.querySelector('[data-family]'),shore=root.querySelector('[data-sea-vector="shore"]');
 // Earlier shore, ship, street and family paint remain above the new
 // band. The band ends before the original street and map.
 // Explicit quadratic controls stay inside the band. Shorthand T reflects
 // the preceding control point and can overshoot beyond the sky rectangle.
 shore.insertAdjacentHTML('beforebegin',group('scene',
  rect(38,286,924,101,12,ref('sky'),'#adc9ce',1.4)+
  group('hills',path('M43 327Q95 294 152 310Q207 326 261 306Q322 286 384 318Q443 334 503 309Q564 290 625 319Q686 337 748 306Q809 290 871 315Q914 328 957 303V351H43Z',ref('hill'),'#a3c4b5',.8)+path('M43 338Q110 314 182 333Q253 346 324 328Q395 314 466 336Q538 345 610 325Q681 314 752 335Q823 344 894 327L957 333V352H43Z','#d4e4c4','#b3cfb6',.8)+path('M47 336Q106 327 159 335M254 331Q310 324 366 332M671 331Q720 325 781 333M859 330Q911 321 951 331','none','#f0f3d7',1.2))+
  group('water',path('M43 344Q137 338 231 345Q325 350 419 343Q513 338 607 344Q701 349 795 342Q876 337 957 344V356H43Z','#9dcfd8','#8fbfc9',.7)+Array.from({length:12},(_,i)=>at(70+i*78,348+(i%2)*3,motion('water-light',path('M-10 0Q0-3 10 0M-5 3H5','none','#edf9ed',1.1),i))).join(''))+
  group('paving',path('M43 357H957V382Q957 385 952 385H48Q43 385 43 381Z',ref('paving'),'#c4ab85',.75)+path('M45 361H955M46 375H954M50 384H950','none','#c4a782',1)+Array.from({length:23},(_,i)=>path('M'+(59+i*39)+' 362l-6 13','none','#c8ae8a',.8)).join('')+Array.from({length:22},(_,i)=>path('M'+(77+i*39)+' 376l-4 7','none','#f9e8c7',.8)).join(''))+
  group('railing',path('M45 355H955M45 359H955','none','#a58b6a',1.65)+[52,150,260,370,480,590,700,810,920,948].map(x=>rect(x-1.6,345,3.2,15,1,ref('wood'),'#a68b66',.55)).join(''))+
  [150,370,590,810].map((x,i)=>lantern(x,i)).join('')+[150,260,370,480,590,700,810].map((x,i)=>planter(x,i)).join('')));
 // A small light ribbon on the existing water surface leads into the
 // two-person glance/wave exchange; the horizon and paving stay fixed.
 const water=root.querySelector('[data-promenade-water]');
 water.insertAdjacentHTML('beforeend',group('tide-light',
  path('M317 349Q330 346 342 349M352 352Q370 347 390 351M400 348Q414 345 429 348','none','#fffbe1',1.8)));
 const trims=['#f2ce86','#f7dec5','#dce9ac','#f2d6ee','#f5e1a3','#c5eee4','#f8dfba','#dce6f9'];
 for(const [i,person] of [...family.querySelectorAll('[data-maritime-portrait]')].entries()){
  const trim=trims[i],tailor=person.querySelector('[data-maritime-tailoring]');
  const motif=i%4===0?path('M-7 32l2-2 2 2-2 2Z',trim,'#9b8b72',.4):i%4===1?dot(-5,32,1.8,trim,'#a58c77'):i%4===2?path('M-7 33q2-4 4 0q-2 2-4 0Z',trim,'#a58c77',.4):path('M-7 31h4v2h-4Z',trim,'#a58c77',.4);
  tailor.insertAdjacentHTML('beforeend',group('embroidery',path('M-14 26L-11 28M11 28L14 26M-14 44Q0 49 14 44','none',trim,.75)+motif+path('M-7 35H-3','none','#fff5d8',.6)));
  person.querySelector('.sea-family-face').insertAdjacentHTML('beforeend',group('hair-accent',path(i%2?'M-14-10Q-8-17-2-16':'M3-17Q10-17 14-10','none',trim,.65)+(i%2?dot(-12,-10,.85,trim):path('M10-13l3 2-2 2','none',trim,1.2))));
  if(i===2||i===3)paintExchange(person,i);
 }
 // The opening panorama is a view of the same authored SVG groups, not
 // a second family rig or new controls. Its source IDs stay on the
 // original lower page, preserving all controller selectors and pivots.
 const preview=root.querySelector('[data-maritime-preview]');
 const scene=root.querySelector('[data-promenade-scene]');
 scene.id='maritime-panorama-scene';family.id='maritime-panorama-family';
 // The illustrated page has a <base> pointing to the classic route:
 // use the actual document URL, never a fragment resolved to that base.
 const url=new URL(location.href);url.hash='';
 for(const use of preview.querySelectorAll('[data-panorama-source]')){
  url.hash='maritime-panorama-'+use.dataset.panoramaSource;
  use.setAttribute('href',url.href);
 }
 preview.setAttribute('data-preview-ready','');
}
function paintExchange(person,i){
 const ns='http://www.w3.org/2000/svg';
 const wrap=(nodes,name)=>{
  const g=document.createElementNS(ns,'g');
  g.setAttribute('data-promenade-'+name,'');
  g.setAttribute('aria-hidden','true');g.setAttribute('pointer-events','none');
  nodes[0].before(g);g.append(...nodes);return g;
 };
 person.style.setProperty('--exchange-tilt',i===2?'5deg':'-5deg');
 person.style.setProperty('--exchange-gaze',i===2?'1.1px':'-1.1px');
 person.style.setProperty('--exchange-wave-delay',i===2?'0s':'1.2s');
 const face=person.querySelector('.sea-family-face');
 wrap([face],'glance');
 for(const eye of face.querySelectorAll('[data-maritime-eye-paint]'))wrap([eye],'gaze');
 const arm=person.querySelector('.family-arm.limb-right'),paint=arm.nextElementSibling;
 if(!paint?.hasAttribute('data-maritime-hand'))throw Error('Missing promenade arm paint');
 wrap([arm,paint],'wave');
}
