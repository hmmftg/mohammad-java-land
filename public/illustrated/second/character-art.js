// Character painting in the original local coordinate systems.
// The eight figures keep their existing size ratios, limb pivots and identity.
const ns='http://www.w3.org/2000/svg';
const ref=n=>'url(#g2-sea-character-'+n+')';
const gradient=(n,colors)=>'<radialGradient id="g2-sea-character-'+n+'" cx=".3" cy=".2" r=".9">'+colors.map((c,i)=>'<stop offset="'+[0,.55,1][i]+'" stop-color="'+c+'"/>').join('')+'</radialGradient>';
const profiles=[
 ['azure','#4d3540','#b68b73','#549fbd','#e7d4a0','#568eab'],
 ['coral','#79513b','#d4a274','#d98075','#f9e3b2','#8f795c'],
 ['fern','#453830','#b29673','#83b47a','#f7edb0','#709777'],
 ['violet','#674944','#d2a291','#9c84bd','#f2d5a5','#7c8fae'],
 ['amber','#a06d42','#edbd7d','#d5a44d','#d9f1e8','#ab8256'],
 ['teal','#3b3d42','#8d9ba4','#62b2a8','#fbe8b6','#5795a0'],
 ['rose','#70483e','#c89177','#d991a4','#f8eaca','#997561'],
 ['indigo','#4c4054','#a593ba','#728ec2','#f9d5a0','#8291b2']
];
export function maritimeCharacterDefs(){
 return gradient('skin',['#fff0d4','#f4cba3','#ce906c'])+
 gradient('bird-body',['#fffdf2','#e1edf0','#a4bbc8'])+
 gradient('bird-wing',['#f2faf6','#aac6d3','#52788f'])+
 gradient('bird-beak',['#fff0af','#e8b654','#b9823c'])+
 profiles.map(([name,, ,cloth])=>gradient(name,['#fff6df',cloth,cloth])).join('');
}
const path=(d,fill='none',stroke='none',w=1)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
const ellipse=(x,y,rx,ry,fill)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" stroke="none"/>';
const dot=(x,y,r,fill)=>ellipse(x,y,r,r,fill);
const group=(name,body)=>'<g data-'+name+' aria-hidden="true" pointer-events="none">'+body+'</g>';
function wrap(node,name){
 const g=document.createElementNS(ns,'g');g.setAttribute(name,'');g.setAttribute('aria-hidden','true');g.setAttribute('pointer-events','none');
 node.before(g);g.append(node);return g;
}
function pattern(i,trim){
 return Array.from({length:6},(_,j)=>{
  const x=-12+(j%3)*10,y=30+Math.floor(j/3)*10;
  if(i%3===0)return path('M'+x+' '+(y-2)+'l2 2-2 2-2-2Z',trim,'none',0);
  if(i%3===1)return dot(x,y,1.3,trim)+dot(x+1.5,y-1,.55,'#fff9e6');
  return path('M'+(x-2)+' '+y+'q2-3 4 0', 'none',trim,1.1);
 }).join('');
}
export function paintMaritimePerson(person,face,i){
 const [name,hair,gloss,cloth,trim,iris]=profiles[i];
 person.dataset.maritimePortrait=name;
 person.style.setProperty('--family-wave-delay',(-i*730)+'ms');
 // Enlarge about the original foot line: no movement of the outer position.
 const original=person.getAttribute('transform');
 person.setAttribute('transform',original+' translate(0 74) scale(1.12) translate(0 -74)');
 const head=face.querySelector('.family-head'),hairShape=face.querySelector('.family-hair');
 head.style.fill=ref('skin');hairShape.style.fill=hair;hairShape.style.stroke=hair;
 head.insertAdjacentHTML('beforebegin',group('maritime-ears',ellipse(-18,1,3.8,5.3,'#e7b08d')+ellipse(18,1,3.8,5.3,'#e7b08d')+path('M-19-1q-2 2 0 4M19-1q2 2 0 4','none','#bd826a',.9)));
 // Keep each original pupil and reflection in its existing blink timing.
 for(const eye of [...face.querySelectorAll('.family-eye')]){
  const x=Number(eye.getAttribute('cx')),glint=eye.nextElementSibling;
  const g=wrap(eye,'data-maritime-eye-paint');
  g.setAttribute('class','maritime-eye-paint');
  g.style.animationDelay=i%2?'-3s':'0s';
  g.insertAdjacentHTML('afterbegin',ellipse(x,2,4.7,4.4,'#fffdf2')+dot(x,2,3.35,iris)+path('M'+(x-3.4)+' .1Q'+x+' -2.7 '+(x+3.4)+' .1','none','#655046',.9)+dot(x+1.6,3.6,.65,'#d7e9df'));
  // The group performs the same blink; preserve the original pupil animation
  // name and timing but avoid squashing the pupil twice.
  if(glint?.hasAttribute('data-family-eye-shine'))g.append(glint);
 }
 face.insertAdjacentHTML('beforeend',group('maritime-face-detail',
  path('M-12-5Q-7-8-3-5M3-5Q7-8 12-5','none',hair,1.6)+
  path('M-.3 3Q-2 6 1 6','none','#bf856b',1.0)+dot(1.1,4.5,.9,'#fff0d1')+
  path('M-4 9.5Q0 11.6 4 9.5','none','#fff7e7',.85)+
  path('M-3 15Q0 16 3 15','none','#dc9a7f',.75)+
  ellipse(-12,8,2.4,1.1,'#f8c5ae')+ellipse(12,8,2.4,1.1,'#f8c5ae')+
  '<g class="maritime-hair-sheen" style="animation-delay:'+(-i*420)+'ms">'+
  ['M-15-9Q-12-18-5-16','M-10-12Q-5-20 1-17','M-3-14Q4-20 10-13','M5-12Q12-16 15-7'].map((d,j)=>path(d,'none',j%2?gloss:'#d7b898',j%2?1.6:.85)).join('')+'</g>'));
 const body=person.querySelector('.family-body');body.style.fill=ref(name);
 body.insertAdjacentHTML('afterend',group('maritime-tailoring',
  path('M-15 24Q-17 36-16 45L-11 48Q-12 36-10 26Z',cloth)+path('M15 24Q17 36 16 45L11 48Q12 36 10 26Z',cloth)+
  path('M-15 24L-10 27M15 24L10 27','none',trim,1.5)+
  '<g class="maritime-fabric-light" style="animation-delay:'+(-i*530)+'ms">'+pattern(i,trim)+'</g>'+
  path('M-16 46Q0 52 16 46','none',trim,1.4)));
 // Add local painted overlays to the original paths' motion pivots.
 for(const [j,arm] of [...person.querySelectorAll('.family-arm')].entries()){
  const s=j?1:-1,g=document.createElementNS(ns,'g');
  g.setAttribute('data-maritime-hand','');g.setAttribute('aria-hidden','true');g.setAttribute('pointer-events','none');arm.after(g);
  // Keep the original class/pivot on the actual animated path; attached
  // trim uses the same CSS animation and phase on a separate local group.
  g.insertAdjacentHTML('beforeend','<g class="maritime-arm-paint '+(s===1?'right':'left')+'">'+
   path('M'+(s*16)+' 24Q'+(s*21)+' 30 '+(s*23)+' 34','none',cloth,7)+
   path('M'+(s*20)+' 33L'+(s*25)+' 35','none',trim,1.8)+
   ellipse(s*27,43,3.5,4,'#efbd96')+path('M'+(s*24.5)+' 42q'+(s*2)+' -2 '+(s*4)+' 0','none','#ffe8cb',1)+'</g>');
 }
 for(const [j,leg] of [...person.querySelectorAll('.family-leg')].entries()){
  const s=j?1:-1,g=document.createElementNS(ns,'g');
  g.setAttribute('data-maritime-shoe','');g.setAttribute('aria-hidden','true');g.setAttribute('pointer-events','none');leg.after(g);
  g.insertAdjacentHTML('beforeend','<g class="maritime-leg-paint '+(s===1?'right':'left')+'">'+
   path('M'+(s*12)+' 68Q'+(s*17)+' 67 '+(s*22)+' 70L'+(s*22)+' 74H'+(s*12)+'Z','#3e5d73','#344b60',.9)+
   path('M'+(s*13)+' 73H'+(s*21),'none',trim,1.4)+
   path('M'+(s*14)+' 69.5l'+(s*4)+' .5','none','#e3edf0',.85)+'</g>');
 }
}
export function paintMaritimeBird(outer,wings,i){
 // A 25% larger bird silhouette makes the feather painting visible on phones.
 // The original translated shore position is unchanged.
 outer.setAttribute('transform','scale(1.25)');
 // Keep the original line art and existing wing flap. A body stays stable
 // while the two feathered wings flex inside the existing local wing group.
 outer.insertAdjacentHTML('beforeend',group('maritime-bird-body',
  path('M-4 1L-14 5L-9-1Z','#8ba9bd','#5b7d91',.7)+
  ellipse(0,0,9,4.5,ref('bird-body'))+
  ellipse(8,-2,4.8,4.8,ref('bird-body'))+
  path('M12-3L18-1L12 1Z',ref('bird-beak'),'#bd954a',.6)+
  '<g data-wildlife-blink style="--wildlife-delay:'+(-i*930)+'ms">'+dot(9,-3,1.4,'#344e5f')+dot(8.7,-3.4,.45,'#fffdf3')+'</g>'+
  path('M-4 2Q1 4 6 1','none','#adc5d3',.9)));
 wings.insertAdjacentHTML('afterbegin',group('maritime-bird-feathers',
  '<g class="maritime-feather-sheen" style="animation-delay:'+(-i*570)+'ms">'+[-1,1].map(s=>
   path('M0 0Q'+(s*8)+' -15 '+(s*23)+' -10Q'+(s*20)+' -5 '+(s*15)+' -4L'+(s*18)+' -1L'+(s*12)+' -2L'+(s*9)+' 1Z',ref('bird-wing'),'#53798f',.85)+
   [0,1,2,3].map(j=>path('M'+(s*(5+j*3))+' -5Q'+(s*(8+j*3))+' -8 '+(s*(10+j*3))+' -9','none',j%2?'#e4f2f1':'#739aaf',.8)).join('')
  ).join('')+'</g>'));
}
