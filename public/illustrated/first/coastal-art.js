// Additive natural scenery. Original placements and game controls stay intact.
const ref=n=>'url(#g1-coast-'+n+')';
const path=(d,fill='none',stroke='none',w=1)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
const ellipse=(x,y,rx,ry,fill,stroke='none',w=.5)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>';
const dot=(x,y,r,fill)=>ellipse(x,y,r,r,fill);
const group=(n,body)=>'<g data-coastal-'+n+' aria-hidden="true" pointer-events="none">'+body+'</g>';
const motion=(n,body,i=0)=>'<g class="ambient coastal-'+n+'" style="animation-delay:'+(-i*370)+'ms">'+body+'</g>';
const at=(x,y,body)=>'<g transform="translate('+x+' '+y+')">'+body+'</g>';
const gradient=(n,colors)=>'<linearGradient id="g1-coast-'+n+'" x1="0" y1="0" x2=".8" y2="1">'+colors.map((c,i)=>'<stop offset="'+[0,.48,1][i]+'" stop-color="'+c+'"/>').join('')+'</linearGradient>';
function bird(i){
 const tint=['#91b6c8','#b9a2c2','#9bb9a5'][i];
 return group('bird-wings',motion('bird-feather',[-1,1].map(s=>'<g transform="scale('+s+' 1)">'+
  path('M0 0Q7-12 17-9Q16-5 12-4L15-1L9-2L7 1Z',ref('wing'),'#527486',.7)+
  [0,1,2].map(j=>path('M'+(4+j*3)+' -3Q'+(7+j*3)+' -6 '+(9+j*3)+' -7','none',tint,.65)).join('')+
  path('M4-4Q8-9 12-8','none','#f8fff2',.7)+'</g>').join(''),i));
}
function body(){
 return group('bird-body',
  path('M-3 1L-12 5L-9-1Z','#8aa6b8','#567b8d',.6)+
  ellipse(0,0,7.5,3.8,ref('bird'),'#6a8b99',.65)+
  ellipse(6.6,-2,4.2,4.2,ref('bird'),'#6a8b99',.6)+
  path('M10-3L15-1L10 1Z','#f3cf83','#bc9a58',.55)+
  dot(7.5,-2.8,1.25,'#36515f')+dot(7.2,-3.15,.42,'#fff')+
  path('M-3 2Q1 3.8 5 1','none','#b8d0d9',.7));
}
function cottage(house,i){
 const accent=['#d98d7e','#a6b8d5','#9ebc8d','#d5a878'][i];
 const roof=house.querySelector('path[d="M-24 1L0-23 24 1Z"]');
 roof.insertAdjacentHTML('afterend',group('roof-tiles',
  [-17,-12,-7,-2].map((y,row)=>{
   const edge=(y+23)*.9;
   return path('M'+(-edge)+' '+y+'H'+edge,'none','#a87c66',.55)+
    Array.from({length:row+1},(_,j)=>{
     const x=-edge+(j+1)*2*edge/(row+2);
     return path('M'+x+' '+(y-3.1)+'l1.5 3.1','none','#f8ddbc',.48);
    }).join('');
  }).join('')+
  motion('roof-light',path('M-19-1L0-20L19-1','none','#fff1d2',.95),i)));
 const door=house.querySelector('path[d="M-5 29V15Q0 9 5 15V29Z"]');
 door.insertAdjacentHTML('afterend',group('door-carving',
  path('M-3 27V16Q0 12 3 16V27Z','none','#ecc68d',.65)+
  path('M-2 18H2M-2 23H2','none','#a57b50',.65)+dot(3,21,.75,'#fff1ba')));
 house.insertAdjacentHTML('beforeend',group('cottage-details',
  path('M-19 20H-15M-11 20H-7M8 20H13M15 20H19M-19 24H-14M10 24H15','none','#d2aa78',.6)+
  [-16,8].map(x=>at(x,7,
   path('M.5 1V9M8.5 1V9','none',accent,.85)+
   path('M1.3 2.4L2.6 1.1M5.5 8L7.8 5.7','none','#fffdf0',.7)+
   motion('window-light',ellipse(2,2,1.2,.7,'#fff8dc'),i))).join('')+
  path('M-10 30Q0 31 10 30','none','#f3e5c4',.85)));
}
export function paintCoastalStory(scene){
 scene.querySelector('defs').insertAdjacentHTML('beforeend',
  gradient('bird',['#fffdf2','#e1eef0','#9cb8c9'])+
  gradient('wing',['#f6fff7','#b2cfd9','#7296ae'])+
  gradient('lantern',['#ffffed','#a6d9e3','#638da5']));
 for(const [i,wings] of [...scene.querySelectorAll('.sky-bird')].entries()){
  wings.insertAdjacentHTML('afterbegin',bird(i));
  wings.insertAdjacentHTML('afterend',body());
 }
 for(const [i,house] of [...scene.querySelectorAll('[data-vector-house]')].entries())cottage(house,i);
 const lighthouse=scene.querySelector('.vector-scenery-lighthouse');
 const glass=lighthouse.querySelector('rect[x="14"][y="12"]');
 glass.setAttribute('fill',ref('lantern'));
 glass.insertAdjacentHTML('afterend',group('lantern-glass',
  path('M15.5 14L18 12.8M30 23L32.5 20.5','none','#f8ffed',.85)+
  ellipse(24,18,6.8,4.8,'none','#d4e5e2',.65)+
  motion('lantern-light',path('M20 15Q24 12.5 28 15','none','#fffbd3',1.1))));
 lighthouse.insertAdjacentHTML('beforeend',group('lighthouse-masonry',
  [35,44,65,84].map(y=>path('M19 '+y+'H29M24 '+y+'v3','none','#d5bd98',.65)).join('')+
  path('M21 88V81Q24 77 27 81V88','none','#efc88d',.7)+dot(26,86,.75,'#fce5a9')));
 const dock=scene.querySelector('.vector-scenery-harbour');
 dock.insertAdjacentHTML('beforeend',group('dock-grain',
  [0,1,2,3,4,5,6,7].map(i=>{
   const x=22+i*9,y=28-i*1.35;
   return path('M'+x+' '+y+'q2 3 4 5','none','#f0ce99',.75);
  }).join('')+motion('dock-light',path('M26 44L108 32','none','#f9e3b2',.9))));
 const water=scene.querySelector('.ambient-water');
 water.insertAdjacentHTML('afterend',group('sea-foam',
  Array.from({length:18},(_,i)=>{
   const x=24+(i*109)%676,y=386+(i*13)%70,w=18+i%4*5;
   return at(x,y,motion('foam-ribbon',
    path('M'+(-w/2)+' 0Q-5-3 0 0T'+w/2+' 0','none','#b3e4ed',1.55)+
    path('M-5 3Q0 1 5 3','none','#fff7db',.8)+dot(w/2+3,-2,.75,'#efffff'),i));
  }).join('')));
}
