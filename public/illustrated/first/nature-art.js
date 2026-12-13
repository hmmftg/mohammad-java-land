// Illustrated nature, additive local painting in the original scenic groups.
// No game state, new interactive objects, map geometry or control changes.
const ref=name=>'url(#g1-nature-'+name+')';
const radial=(name,colors)=>'<radialGradient id="g1-nature-'+name+'" cx=".3" cy=".25" r=".9">'+colors.map((c,i)=>'<stop offset="'+[0,.54,1][i]+'" stop-color="'+c+'"/>').join('')+'</radialGradient>';
const palettes=[
 {name:'coral',colors:['#fff1c5','#f6a58d','#bf667d'],ink:'#9c5e70',spot:'#fff4bc',rim:'#f9d1ba'},
 {name:'amber',colors:['#fffad3','#edc15c','#c68e47'],ink:'#9e713f',spot:'#fff0c1',rim:'#fce7a4'},
 {name:'violet',colors:['#fcf0ff','#bda1e2','#8565b4'],ink:'#72558d',spot:'#e7f6fb',rim:'#f0d9fa'}
];
const path=(d,fill='none',stroke='none',w=1)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
const ellipse=(x,y,rx,ry,fill,stroke='none',w=.5)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>';
const dot=(x,y,r,fill,stroke='none')=>ellipse(x,y,r,r,fill,stroke);
const group=(name,body)=>'<g data-'+name+' aria-hidden="true" pointer-events="none">'+body+'</g>';
const leaf=(x,y,angle,fill,ink)=>'<g transform="translate('+x+' '+y+') rotate('+angle+')">'+path('M0 4Q-4-1 0-5Q5-1 0 4Z',fill,ink,.55)+path('M0 3V-3M0 0L-2-1','none','#f5f8c7',.5)+'</g>';
export function enrichNature(scene){
 const defs=scene.querySelector('defs');
 defs.insertAdjacentHTML('beforeend',
  palettes.map(p=>radial('wing-'+p.name,p.colors)).join('')+
  radial('sun',['#fffce0','#ffe38a','#f0b653'])+
  radial('leaf',['#e8f4b0','#a0ce78','#538650'])+
  radial('needle',['#c7e59c','#75ab68','#39794d'])+
  radial('petal',['#fff8dd','#f8c6b2','#d78c89'])+
  radial('cloud',['#ffffff','#f2f8f6','#b6d2e3']));
 // Existing halo, sun disk and face remain. Layer curved golden rays behind
 // the disk, and richer eyes, dimples and warm face shading inside it.
 const sun=scene.querySelector('[data-sun-smile]');
 const disk=sun.previousElementSibling;
 disk.setAttribute('fill',ref('sun'));
 disk.insertAdjacentHTML('beforebegin','<g transform="translate(602 50)">'+group('nature-sun-corona',
  '<g class="ambient nature-sun-rays">'+Array.from({length:12},(_,i)=>
   '<g transform="rotate('+(i*30)+')">'+path(i%2?'M-3-29Q-4-35 0-39Q4-35 3-29Z':'M-4-29Q-4-38 0-44Q4-38 4-29Z',i%2?'#ffebac':'#f8ce72','#e7ba62',.65)+path('M0-31V-'+(i%2?36:40),'none','#fff7cb',1)+'</g>').join('')+'</g>')+'</g>');
 const eyes=sun.querySelector('.playful-sun-eyes');
 eyes.insertAdjacentHTML('afterbegin',group('nature-sun-iris',[-8,8].map(x=>
  ellipse(x,-4,4,4.7,'#fff9de')+ellipse(x,-4,3.2,3.8,'#ce9553')+dot(x+1.6,-2.5,.7,'#f8dca0')).join('')));
 sun.insertAdjacentHTML('beforeend',group('nature-sun-face',
  path('M-13-10Q-8-13-4-10M4-10Q8-13 13-10','none','#a97745',1.45)+
  path('M-1 0Q-3 3 1 3','none','#d79d5c',1)+
  path('M-9 5Q-10 7-8 9M9 5Q10 7 8 9','none','#ca8a59',.9)+
  path('M-6 15Q0 17 6 15','none','#dba55e',1)+
  '<g class="ambient nature-sun-blush">'+ellipse(-14,6,2.4,1.3,'#ffd3ac')+ellipse(14,6,2.4,1.3,'#ffd3ac')+'</g>'));
 // All three original butterflies: retain original wings, jewels, pivots,
 // swoop and antennae. Add four colored wing cells and an expressive body.
 for(const [i,butterfly] of [...scene.querySelectorAll('[data-butterfly]')].entries()){
  const p=palettes[i],dancer=butterfly.querySelector('[data-butterfly-dance]');
  butterfly.dataset.natureButterfly=p.name;
  const wings=dancer.querySelector('.storybook-butterfly-wings');
  const outline=wings.firstElementChild;
  outline.setAttribute('fill',ref('wing-'+p.name));
  outline.setAttribute('stroke',p.ink);
  outline.insertAdjacentHTML('afterend',group('nature-wing-cells',[-1,1].map(s=>
   '<g transform="scale('+s+' 1)">'+
   path('M1 0Q9-11 15-12Q20-7 14-1Q9 3 3 3Z',ref('wing-'+p.name),p.ink,.65)+
   path('M2 5Q11 4 14 9Q13 15 8 13Q4 11 2 5Z',p.rim,p.ink,.6)+
   path('M3 1Q8-4 13-8M4 3Q10 1 15-3M4 6Q10 8 10 12','none',p.ink,.65)+
   path('M6-4Q8-8 12-9','none','#fff9de',1.0)+
   '<g class="ambient nature-wing-satin" style="animation-delay:'+(-i*590)+'ms">'+
   ellipse(12,-5,2.8,2.1,p.spot,p.ink,.6)+dot(12,-5,1.05,p.ink)+
   dot(16,-7,.9,'#fffdf3')+dot(9,8,1.5,p.spot)+dot(11,10,.75,p.ink)+
   '</g></g>').join('')));
  dancer.insertAdjacentHTML('beforeend',group('nature-butterfly-face',
   ellipse(0,4,2.3,5.4,p.ink)+
   path('M-1.6 2H1.6M-1.5 4.5H1.5M-1 7H1','none',p.rim,.7)+
   ellipse(0,-2.5,3.6,3.7,'#725b4f','#5b5147',.65)+
   [-1,1].map(side=>'<g data-wildlife-blink style="--wildlife-delay:'+(-i*710)+'ms">'+ellipse(side*1.5,-3.1,1.25,1.6,'#fff8dc')+dot(side*1.5,-3,.65,'#364c54')+dot(side*1.5-.2,-3.45,.3,'#fff')+'</g>'+dot(side*6,-10,1.15,p.spot,p.ink)).join('')+
   path('M-1.25-1Q0 .2 1.25-1','none','#ffd9b2',.7)));
 }
 // Make the foliage of the existing 21 trees layered, not flat. The
 // painted leaf clusters follow the original canopy, while bark stays fixed.
 for(const [i,tree] of [...scene.querySelectorAll('[data-vector-tree]')].entries()){
  const broad=tree.dataset.vectorTree==='broad',canopy=tree.querySelector('.vector-tree-sway');
  const positions=broad?[[-17,-36,-30],[-5,-47,-15],[8,-43,20],[19,-32,45],[-19,-24,-48],[-4,-28,-18],[11,-23,34],[1,-15,8],[23,-20,60]]:
   [[0,-43,0],[-5,-32,-35],[5,-32,35],[-9,-23,-45],[9,-23,45],[0,-19,0],[-14,-10,-55],[0,-10,0],[14,-10,55]];
  const foliage='<g class="ambient nature-canopy-satin" style="animation-delay:'+(-i*240)+'ms">'+positions.map(([x,y,a],j)=>
   leaf(x,y,a,ref(broad?'leaf':'needle'),j%3?'#5c9459':'#477a50')).join('')+'</g>';
  canopy.querySelector('[data-canopy-lights]').insertAdjacentHTML('beforebegin',group('nature-foliage',
   (broad?path('M-13-34Q-3-44 10-35M-20-20Q-5-27 4-20T24-23','none','#6d9d59',1.5):
    path('M-5-36L0-39L5-36M-11-20L0-25L11-20M-16-7L0-13L16-7','none','#4a8554',1.3))+
   foliage));
  canopy.parentElement.insertAdjacentHTML('beforebegin',group('nature-bark',
   path(broad?'M-2 5L-1-12M3-9L5-15':'M-1 5V-10M1 4V-3','none','#e3b17d',.9)+
   path(broad?'M-4 2Q-1-1 2 1':'M-2 1Q0-1 2 1','none','#87613f',.75)));
 }
 // The nine original meadow flowers keep their existing centers and sway.
 // Add painted petal lobes, stamens, leaf veins, and dew.
 for(const [i,bloom] of [...scene.querySelectorAll('[data-meadow-bloom]')].entries()){
  const petals=bloom.querySelector('.handmade-petals'),colors=['#fff2bb','#f6c6d0','#f8d985'];
  petals.firstElementChild.setAttribute('fill',i%3===1?ref('petal'):colors[i%3]);
  petals.insertAdjacentHTML('beforeend',group('nature-petal-layers',
   '<g class="ambient nature-petal-light" style="animation-delay:'+(-i*390)+'ms">'+Array.from({length:5},(_,j)=>
    '<g transform="rotate('+(j*72)+')">'+ellipse(0,-4.8,1.9,3.3,colors[i%3],'#b99b6d',.5)+path('M0-3.5V-6.5','none','#fff9e6',.7)+'</g>').join('')+'</g>'));
  bloom.insertAdjacentHTML('beforeend',group('nature-flower-center',Array.from({length:5},(_,j)=>{
   const a=j*Math.PI*2/5;return dot(1.25*Math.cos(a),1.25*Math.sin(a),.45,'#fff0ad');
  }).join('')+dot(0,0,.7,'#b78345')));
  bloom.parentElement.insertAdjacentHTML('beforeend',group('nature-meadow-leaves',
   leaf(-2,-4,-55,ref('leaf'),'#548545')+leaf(5,-3,50,ref('leaf'),'#548545')+
   '<g class="ambient nature-dew" style="animation-delay:'+(-i*410)+'ms">'+ellipse(4,-6,1.7,1.2,'#d7f4e9','#79b6a3',.5)+dot(3.6,-6.4,.5,'#fff')+'</g>'));
 }
 // Add depth to the original two cloud silhouettes and preserve earlier
 // bright edge marks and their shared drifting group.
 const cloud=scene.querySelector('.ambient-cloud');
 const shapes=[...cloud.children].filter(n=>n.localName==='path');
 for(const shape of shapes)shape.setAttribute('fill',ref('cloud'));
 cloud.querySelector('[data-cloud-detail]').insertAdjacentHTML('beforebegin',group('nature-cloud-depth',
  '<g class="ambient nature-cloud-satin">'+
  path('M22 40Q28 29 40 33Q50 14 64 30Q77 24 87 36','none','#fffef6',3.3)+
  path('M290 33Q301 24 309 30Q319 11 331 26Q343 19 353 32','none','#fffef6',3.3)+
  path('M29 48Q48 51 65 45T98 47M301 43Q320 48 335 42T355 42','none','#a7c7d8',1.8)+'</g>'));
}
