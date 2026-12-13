// Layered, hand-painted character artwork in the existing local coordinates.
// The original silhouettes and motion pivots remain authoritative.
const ref=name=>'url(#g3-workshop-character-'+name+')';
const gradient=(name,colors)=>'<radialGradient id="g3-workshop-character-'+name+'" cx=".31" cy=".22" r=".86">'+colors.map((c,i)=>'<stop offset="'+[0,.55,1][i]+'" stop-color="'+c+'"/>').join('')+'</radialGradient>';
export function characterPaintDefs(){
 return gradient('skin',['#fff0d4','#f4cba3','#ce906c'])+
 gradient('belly',['#fffef7','#fff2d6','#dbc8ad'])+
 gradient('feathers',['#a0b7c8','#58768a','#314b64'])+
 gradient('beak',['#fff0a3','#f7bc4c','#d48b35'])+
 gradient('flipper',['#8daec5','#4f718e','#344d69']);
}
const profiles=[
 {name:'pilot',hair:'#49382f',gloss:'#ac8063',cloth:'#557ca3',trim:'#f5d894',iris:'#6e9fa8',pattern:0},
 {name:'figure',hair:'#94603b',gloss:'#d7a170',cloth:'#e3ae51',trim:'#fff3ce',iris:'#9f784e',pattern:1},
 {name:'boat',hair:'#543d40',gloss:'#b88573',cloth:'#ce796c',trim:'#e9f1dc',iris:'#62977b',pattern:2},
 {name:'family-blue',hair:'#392d36',gloss:'#99726b',cloth:'#6d91c4',trim:'#f5c984',iris:'#6497bb',pattern:3},
 {name:'family-rose',hair:'#77503b',gloss:'#c28d64',cloth:'#df958d',trim:'#fff0b8',iris:'#ad875b',pattern:4},
 {name:'family-green',hair:'#503c31',gloss:'#b38b61',cloth:'#82af87',trim:'#e9e9a1',iris:'#649b7a',pattern:5},
 {name:'family-gold',hair:'#a06540',gloss:'#e2b47c',cloth:'#e5b968',trim:'#c5e8eb',iris:'#8e785b',pattern:6}
];
const path=(d,fill,stroke,width=1)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round"/>';
const circle=(x,y,r,fill)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="none"/>';
const decor=(name,body)=>'<g data-'+name+' aria-hidden="true" pointer-events="none">'+body+'</g>';
const ellipse=(x,y,rx,ry,fill)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" stroke="none"/>';
const no='none';
const hairCurves=[
 ['M-11-24Q-7-32 1-29','M-5-26Q3-33 10-25','M0-24Q5-27 11-21'],
 ['M-12-22Q-8-30-2-29','M-5-27Q1-32 7-28','M3-26Q9-26 12-20'],
 ['M-12-23Q-6-32 0-30','M-4-25Q0-29 5-28','M4-24Q10-29 12-21'],
 ['M-12-24Q-7-30-1-29','M-5-26Q0-31 6-29','M3-25Q10-29 12-22'],
 ['M-12-22Q-9-30-2-29','M-7-25Q-1-32 7-28','M1-25Q7-29 12-20'],
 ['M-12-24Q-5-31 0-30','M-4-27Q3-31 10-25','M2-25Q9-27 12-21'],
 ['M-12-22Q-7-29-3-29','M-6-26Q1-32 8-27','M2-24Q9-28 12-20']
];
function fabric(p){
 const kind=p.pattern;
 const points=[[-10,6],[-7,10],[-10,14],[4,7],[5,14]];
 if(kind===1||kind===4)return points.map(([x,y])=>circle(x,y,.9,p.trim)+circle(x+.9,y+.6,.35,'#fff9e7')).join('');
 if(kind===2||kind===5)return [6,10,14].map(y=>path('M-12 '+y+'Q-8 '+(y+1)+' -3 '+y,no,p.trim,.8)).join('');
 return points.map(([x,y])=>path('M'+x+' '+(y-1.3)+'l1.2 1.3-1.2 1.3-1.2-1.3Z',p.trim,'none',0)).join('');
}

// Six local face poses, reusing the original smile and brow paint rather
// than covering the face with a second head. The existing blink and nod
// remain independent. All variants stay within the original face outline.
const expressions=[
 ['smile',null],
 ['curious',{brow:'M-9-22Q-5-25-2-22M2-21Q5-23 9-21',mouth:'M-3.5-9Q0-7.5 3-9',accent:'M-9-12l2-.5'}],
 ['delighted',{brow:'M-9-22Q-5-25-2-22M2-22Q5-25 9-22',mouth:'M-5-10Q0-8 5-10Q4-3-1-4Q-4-5-5-10Z',fill:'#a85953',accent:'M-3-8Q0-7 3-8'}],
 ['surprised',{brow:'M-9-23Q-5-26-2-23M2-23Q5-26 9-23',mouth:'M0-11C4-11 4-5 0-5S-4-11 0-11Z',fill:'#a85953',accent:'M-1.6-6.5Q0-5.8 1.6-6.5'}],
 ['thoughtful',{brow:'M-9-21L-2-22M2-22Q5-23 9-20.5',mouth:'M-3-8Q0-9 3-8',accent:'M6-12l2 .4'}],
 ['giggle',{brow:'M-9-21Q-5-23-2-21M2-21Q5-23 9-21',mouth:'M-4.5-10Q0-6 4.5-10Q3-4 0-4Q-3-4-4.5-10Z',fill:'#b86760',accent:'M-2.6-7.8Q0-6.6 2.6-7.8'}]
];
function paintExpressionRig(face,p){
 const ns='http://www.w3.org/2000/svg';
 const model=face.querySelector('[data-character-face-model]');
 const contour=face.querySelector('[data-character-notebook-expression]');
 const original=[
  face.querySelector(':scope > path[d="M-4-10Q0-5 4-10"]'),
  model.querySelector('path[d^="M-9-21"]'),
  model.querySelector('path[d="M-3.5-9Q0-6.5 3.5-9"]'),
  contour.querySelector('path[d="M-3-7Q0-5.8 3-7"]')
 ];
 if(original.some(node=>!node))throw Error('Missing original workshop expression paint');
 const rig=document.createElementNS(ns,'g');
 rig.setAttribute('data-expression-rig','');
 rig.setAttribute('aria-hidden','true');
 rig.setAttribute('pointer-events','none');
 // Each profile starts at a different point in the same slow cycle.
 // The six mutually exclusive poses never animate card geometry.
 const offset=p.pattern*2;
 for(const [i,[name,pose]] of expressions.entries()){
  const group=document.createElementNS(ns,'g');
  group.setAttribute('data-expression-pose',name);
  group.style.setProperty('--expression-delay',-((18+offset-i*3)%18)+'s');
  if(!pose)group.append(...original);
  else group.innerHTML=path(pose.brow,no,p.hair,1.35)+
   path(pose.mouth,pose.fill||no,'#a26757',1.25)+
   path(pose.accent,no,pose.fill?'#fff5df':'#e3ab91',.8);
  rig.append(group);
 }
 face.append(rig);
}

// Keep the outer placement and foot shadow stationary; nest the new
// gestures around the already-painted face and original limb pivots.
function addChildGestures(person,face,eyes,p){
 const ns='http://www.w3.org/2000/svg';
 const wrap=(nodes,name)=>{
  const g=document.createElementNS(ns,'g');
  g.setAttribute('data-expression-'+name,'');
  g.setAttribute('pointer-events','none');
  nodes[0].before(g);g.append(...nodes);return g;
 };
 const body=wrap([...person.children].filter(n=>n!==person.firstElementChild),'posture');
 body.style.setProperty('--gesture-delay',(-p.pattern*2)+'s');
 wrap([face],'head-tilt');
 // Move the colored iris, pupil and reflection together inside fixed
 // white sclera; the original blink group remains the outer pivot.
 for(const node of eyes.querySelectorAll('circle'))node.setAttribute('data-expression-gaze','');
}
export function enrichWorkshopPerson(face,id,index){
 const p=profiles[id==='family'?3+index:({pilot:0,figure:1,boat:2}[id]??0)];
 const person=face.parentElement,eyes=face.querySelector('.workshop-person-eyes');
 person.dataset.characterProfile=p.name;
 face.querySelector('circle[cy="-17"]').setAttribute('fill',ref('skin'));
 const hair=face.querySelector('path[d^="M-13-17"]');
 hair.setAttribute('fill',p.hair);
 // Wide ivory sclera, colored irises, original dark pupils and original glints.
 eyes.insertAdjacentHTML('afterbegin',decor('character-iris-layers',[-4.8,4.8].map(x=>
  ellipse(x,-16,3.8,3.5,'#fffbed')+circle(x,-16,2.65,p.iris)+
  path('M'+(x-2.2)+' -17.7Q'+x+' -19.5 '+(x+2.2)+' -17.7',no,'#634b43',.65)+
  circle(x+1.15,-15.0,.48,'#d7e8d4')).join('')));
 face.insertAdjacentHTML('beforeend',decor('character-face-model',
  path('M-9-21Q-5-24-2-21.7M2-21.7Q5-24 9-21',no,p.hair,1.3)+
  path('M-13.2-18Q-15-16-13-14M13.2-18Q15-16 13-14',no,'#c68b6f',.7)+
  path('M-.2-15Q-1.4-12.5 .8-12.5',no,'#c78c71',.8)+circle(.7,-13.6,.65,'#fff0d3')+
  path('M-3.5-9Q0-6.5 3.5-9',no,'#fff5df',.8)+
  path('M-2-5.8Q0-5.3 2-5.8',no,'#d49578',.65)+
  ellipse(-9,-12,1.7,.8,'#f8c1ac')+ellipse(9,-12,1.7,.8,'#f8c1ac')+
  path('M-11.8-8Q-9.5-5.5-6.5-5',no,'#e1a98a',.65)+
  path('M6.5-5Q9.5-5.5 11.8-8',no,'#e1a98a',.65)+
  '<g class="character-hair-sheen" style="animation-delay:'+(-p.pattern*430)+'ms">'+hairCurves[p.pattern].map(d=>path(d,no,p.gloss,1.35)).join('')+
  path('M-10-25Q-5-31-1-29',no,'#f2cfa0',.65)+path('M5-29Q10-27 11-24',no,'#e3b58a',.65)+'</g>'));
 // Preserve collar, buttons, pocket, and original Phase 51 stitches.
 // Layer sleeve shapes and rounded mitten hands into the same original pivots.
 for(const [i,arm] of [...person.querySelectorAll('.workshop-limb')].entries()){
  const s=i?1:-1;
  arm.insertAdjacentHTML('beforeend',decor('character-hand-detail',
   path('M0 0L'+(s*4.8)+' 7.5',no,p.cloth,5.1)+
   path('M'+(s*3.1)+' 6L'+(s*6.3)+' 8',no,p.trim,1.5)+
   ellipse(s*8,13,2.55,2.75,'#efbd96')+
   path('M'+(s*6.4)+' 12Q'+(s*7.9)+' 11.1 '+(s*9.1)+' 12.1',no,'#fce5cc',.7)+
   path('M'+(s*8.6)+' 13.6l'+(s*.7)+' 1',no,'#b78366',.55)));
 }
 const pocket=person.querySelector('path[d="M7 6H12V11L9.5 13L7 11Z"]');
 pocket.insertAdjacentHTML('beforebegin',decor('character-tailoring',
  path('M-12 0Q-14 8-13 15L-9 17Q-10 8-8 1Z',p.cloth,'none',0)+
  path('M12 0Q14 8 13 15L9 17Q10 8 8 1Z',p.cloth,'none',0)+
  path('M-13 1Q-9 0-7 3M7 3Q10 0 13 1',no,p.trim,1.25)+
  '<g class="character-cloth-sheen" style="animation-delay:'+(-p.pattern*570)+'ms">'+fabric(p)+'</g>'+
  path('M-12 16Q-8 18-3 17M3 17Q8 18 12 16',no,p.trim,1.0)+
  path('M-7 18Q0 21 7 18',no,'#fff4d5',.7)));
 // Individual painted collar, embroidery and cheek contours on each of
 // the seven existing figures. Keep the same face and limb anchors.
 const motifs=['M-4 5L0 8 4 5','M-4 5Q0 1 4 5Q0 9-4 5','M-4 4L4 8M4 4L-4 8','M-4 5L0 2 4 5 0 8Z','M-4 6Q-2 2 0 6Q2 2 4 6L0 9Z','M-4 8Q0 1 4 8M0 4V10','M-4 5H4M-3 8H3'];
 person.insertAdjacentHTML('beforeend',decor('character-notebook-embroidery',
  path('M-10 1Q-6 4-2 1M2 1Q6 4 10 1',no,p.trim,1.1)+
  path(motifs[p.pattern],no,p.trim,.95)+
  path('M-10 19Q-6 21-2 20M2 20Q6 21 10 19',no,'#fff4d5',.6)));
 face.insertAdjacentHTML('beforeend',decor('character-notebook-expression',
  path('M-11-11Q-9-13-7-11M7-11Q9-13 11-11',no,'#e6a58d',.65)+
  path('M-3-7Q0-5.8 3-7',no,p.hair,.7)));
 paintExpressionRig(face,p);
 person.insertAdjacentHTML('beforeend',decor('character-shoe-detail',[-1,1].map(s=>
  path('M'+(s*9)+' 28Q'+(s*14)+' 27 '+(s*18)+' 29L'+(s*18)+' 31H'+(s*10)+'Z','#456071','#34495d',.7)+
  path('M'+(s*10)+' 31H'+(s*18),no,p.trim,1.1)+
  path('M'+(s*12)+' 28.5l'+(s*3)+' .4',no,'#e3e7d8',.8)).join('')));
 if(id==='figure'||id==='boat')addChildGestures(person,face,eyes,p);
}
export function enrichWorkshopPenguin(character,eyes,head,breath,scarf){
 character.querySelector('ellipse[cx="80"][cy="65"][rx="33"]').setAttribute('fill',ref('feathers'));
 breath.querySelector('ellipse[cx="80"][cy="68"]').setAttribute('fill',ref('belly'));
 head.querySelector('circle[cx="80"][cy="31"]').setAttribute('fill',ref('feathers'));
 const beak=head.querySelector('path[d="M74 40H86L80 49Z"]');
 beak.setAttribute('fill',ref('beak'));
 eyes.insertAdjacentHTML('afterbegin',decor('penguin-iris-layers',[72,88].map(x=>
  ellipse(x,32,4.6,5.1,'#fffdf3')+circle(x,32,3.7,'#77adc3')+
  path('M'+(x-3.2)+' 29.5Q'+x+' 27.1 '+(x+3.2)+' 29.5',no,'#4b6478',.9)+
  circle(x+2,33.8,.65,'#bce3e6')).join('')));
 head.insertAdjacentHTML('beforeend',decor('penguin-face-model',
  path('M65 25Q69 22 73 24M87 24Q91 22 95 25',no,'#7899ae',1.25)+
  path('M69 40Q72 39 74 40M86 40Q88 39 91 40',no,'#e7b0a1',.9)+
  path('M76 41.5Q80 40.3 84 41.5',no,'#fff1a7',1.2)+
  path('M77 46Q80 47.6 83 46',no,'#b77d35',.8)+
  '<g class="penguin-crest-sheen">'+
  ['M62 22Q65 15 73 14','M66 17Q72 10 80 12','M77 14Q84 11 89 15','M88 16Q94 18 97 23','M61 27L58 29','M99 27L102 29'].map(d=>path(d,no,'#b9d1da',1.2)).join('')+'</g>'));
 // Layer feathers below the original breathing belly and above the dark body.
 const bellyFrame=breath.parentElement;
 bellyFrame.insertAdjacentHTML('beforebegin',decor('penguin-mantle-feathers',
  [0,1,2,3,4].map(i=>{
   const y=59+i*5.7,x=54+(i===4?4:0);
   return path('M'+x+' '+y+'q2.5 5.2 5.5 1',no,'#a4bfce',1.2)+
    path('M'+(160-x)+' '+y+'q-2.5 5.2-5.5 1',no,'#7f9eaf',1.2);
  }).join('')));
 breath.querySelector('[data-penguin-feather-texture]').insertAdjacentHTML('beforebegin',decor('penguin-belly-down',
  [[66,65],[76,66],[86,66],[95,65],[66,71],[76,72],[86,72],[95,71],[73,80],[87,80],[76,87],[84,87]].map(([x,y],i)=>
   path('M'+(x-2.2)+' '+y+'q2.2 3.5 4.4 0',no,i%3?'#e1d1b5':'#fffdf4',1.1)).join('')));
 for(const [i,wing] of [...character.querySelectorAll('[data-penguin-wave]')].entries()){
  const s=i?-1:1;
  wing.querySelector('ellipse').setAttribute('fill',ref('flipper'));
  wing.insertAdjacentHTML('beforeend',decor('penguin-flipper-detail',
   '<g transform="rotate('+(s*18)+')">'+
   path('M-3-2Q-4 9-2 17',no,'#aac5d5',1.4)+
   [4,9,14,19].map(y=>path('M-2 '+y+'q2 3 4 0',no,'#7d9eb6',.9)).join('')+
   path('M0 22Q3 23 4 20',no,'#b0c9d6',.8)+'</g>'));
 }
 scarf.insertAdjacentHTML('beforeend',decor('penguin-woven-scarf',
  [5,9,13,17].map(y=>path('M-3 '+y+'l2-1 2 2 2-1',no,'#f7bfa2',.75)).join('')+
  path('M-4 20L5 22',no,'#b96b62',.75)+
  [ -5,-3,-1,1,3].map(x=>path('M'+x+' 24l0 2.4',no,'#f0aa87',.8)).join('')));
 character.insertAdjacentHTML('beforeend',decor('penguin-toe-detail',
  [61,67,91,97].map(x=>path('M'+x+' 93l.7 2',no,'#b3813e',.7)).join('')));
}
