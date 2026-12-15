(() => {
'use strict';
const game=document.querySelector('[data-picture-game]');
const effects=game.querySelector('.effects');
// A lightweight picture-book decoration layer. Percent-based board coordinates
// stay aligned with the original 4:3 image; this layer never receives input,
// enters the transient effects container, or participates in game state.
const ambient=document.createElementNS('http://www.w3.org/2000/svg','svg');
ambient.setAttribute('class','picture-ambient');
ambient.setAttribute('data-picture-ambient','');
ambient.setAttribute('viewBox','0 0 1000 750');
ambient.setAttribute('preserveAspectRatio','none');
ambient.setAttribute('aria-hidden','true');
ambient.setAttribute('focusable','false');
ambient.innerHTML=
 '<g data-picture-glints aria-hidden="true">'+[[190,115,'#fff5b3'],[315,232,'#dcfaff'],[430,114,'#e9f4bd'],[575,232,'#fff2c6']].map(([x,y,color],i)=>
 '<g transform="translate('+x+' '+y+')"><g class="picture-glint" style="animation-delay:'+(-i*850)+'ms"><path d="M0-9L2-2 9 0 2 2 0 9-2 2-9 0-2-2Z" fill="'+color+'" stroke="#fff9e6" stroke-width="1.2"/><circle cx="10" cy="-7" r="2" fill="#fffdf3"/></g></g>').join('')+'</g>'+
 '<g data-picture-waves aria-hidden="true" fill="none" stroke-linecap="round">'+[[110,516,46],[225,527,54],[345,518,45]].map(([x,y,w],i)=>
 '<g transform="translate('+x+' '+y+')"><g class="picture-wave" style="animation-delay:'+(-i*950)+'ms"><path d="M-'+w/2+' 0Q0-8 '+w/2+' 0" stroke="#dcfbff" stroke-width="3"/><path d="M-9 6Q0 3 9 6" stroke="#a9e3ed" stroke-width="2"/></g></g>').join('')+'</g>';
// Phase 57: additive translucent brushstrokes on the original picture.
// Use the same board coordinate system as the existing decorative waves.
ambient.insertAdjacentHTML('afterbegin',
 '<g data-picture-material-water aria-hidden="true" pointer-events="none">'+
 [[177,198],[218,205],[263,212],[307,204]].map(([x,y],i)=>
 '<g transform="translate('+x+' '+y+')"><g class="picture-material-glass" style="animation-delay:'+(-i*590)+'ms"><path d="M-9-5Q-3-9 5-6M-7 0Q0-3 8 0" fill="none" stroke="#e9fcfa" stroke-width="2.1" stroke-linecap="round"/><ellipse cx="9" cy="-6" rx="2.2" ry="1.25" fill="#fffdf3"/></g></g>').join('')+'</g>'+
 '<g data-picture-material-sea aria-hidden="true" pointer-events="none">'+
 [[92,522,24],[137,530,34],[188,518,28],[240,535,32],[294,521,26],[351,530,30]].map(([x,y,w],i)=>
 '<g transform="translate('+x+' '+y+')"><g class="picture-material-ribbon" style="animation-delay:'+(-i*510)+'ms"><path d="M-'+w/2+' 0Q0-4 '+w/2+' 0" fill="none" stroke="#bce9ee" stroke-width="2.5" stroke-linecap="round"/><path d="M-8 5Q0 2 8 5" fill="none" stroke="#fff9db" stroke-width="1.7" stroke-linecap="round"/><ellipse cx="3" cy="-4" rx="3" ry="1" fill="#e7fbf4"/></g></g>').join('')+'</g>');
// Phase 68: a gentle four-beat illustration cycle. Every accent is
// clipped to the existing printed card or water area. No hit region,
// base bitmap, transient effect, or controller deadline is changed.
const cycleRegions=[
 ['water',[155,102,195,150],[[192,186],[251,203],[307,193]],'M-9-3Q0-9 9-3M-6 2Q0-1 6 2',' #e8ffff'],
 ['soil',[407,98.25,196,153.75],[[435,215],[500,226],[572,214]],'M-8 3Q0-8 8-3M-3 5L4-3','#f4f9bd'],
 ['shrine',[674,92.25,180,159.75],[[701,117],[811,123]],'M0-6V6M-6 0H6','#fff0ad'],
 ['sea',[60,450,380,82.5],[[106,514],[219,518],[338,512]],'M-15 0Q0-6 15 0M-8 4Q0 1 8 4','#f4fdf1']
];
ambient.insertAdjacentHTML('beforeend','<defs>'+cycleRegions.map(([id,[x,y,w,h]])=>
 '<clipPath id="picture-story-'+id+'-clip"><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="8"/></clipPath>').join('')+'</defs>'+
 '<g data-picture-story aria-hidden="true" pointer-events="none">'+cycleRegions.map(([id,,points,d,color],i)=>
 '<g clip-path="url(#picture-story-'+id+'-clip)"><g class="picture-story-beat" data-picture-story-beat="'+id+'" style="animation-delay:'+(-((4-i)%4)*3000)+'ms">'+points.map(([x,y])=>
 '<g transform="translate('+x+' '+y+')"><path d="'+d+'" stroke="'+color.trim()+'" stroke-width="2.8" fill="none" stroke-linecap="round"/><circle cx="10" cy="-6" r="1.7" fill="#fffdf3"/></g>').join('')+'</g></g>').join('')+'</g>');
effects.before(ambient);
// Honor the existing tab-local notebook preference without adding a
// toggle to the picture. Stop decorative clocks when the board is not
// visible; leave all transient gameplay effects independent.
const board=game.querySelector('.board');
const ambientMotion=matchMedia('(prefers-reduced-motion: reduce)');
let boardVisible=true,ambientAway=false;
function ambientPreference(){
 try{return sessionStorage.getItem('mohammad-java-land:ambient-paused:v1')==='true'}catch{return false}
}
function syncAmbient(){
 const paused=ambientAway||document.hidden||!boardVisible||ambientMotion.matches||ambientPreference();
 game.dataset.pictureAmbientPaused=String(paused);
 if(paused)game.removeAttribute('data-notebook-enter');
}
const ambientObserver=new IntersectionObserver(entries=>{
 boardVisible=entries[0].isIntersecting;syncAmbient();
});
ambientObserver.observe(board);
document.addEventListener('visibilitychange',syncAmbient);
ambientMotion.addEventListener('change',syncAmbient);
window.addEventListener('pagehide',()=>{ambientAway=true;syncAmbient()});
window.addEventListener('pageshow',()=>{ambientAway=false;syncAmbient()});
syncAmbient();
const status=game.querySelector('[role=status]');
game.dataset.storybookHud='sea-picture';
// Miniature paper-edge marks occupy the blank top corners, not a hit region.
for(const side of ['left','right']){
 board.insertAdjacentHTML('beforeend','<svg class="page-arrival-mark" data-page-arrival-mark="sea-picture" data-side="'+side+'" viewBox="0 0 64 36" aria-hidden="true" focusable="false"><g transform="'+(side==='right'?'translate(64 0) scale(-1 1)':'translate(0 0)')+'"><g class="page-arrival-fold"><path class="page-arrival-ink" pathLength="1" d="M3 27Q10 18 18 27T33 27T48 27T61 27" stroke="#6b9fae" stroke-width="2.4"/><path d="M6 32Q14 26 22 32T38 32T54 32" fill="none" stroke="#d3edea" stroke-width="1.7"/><path d="M8 3H31L22 11 8 17Z" fill="#f5d399" stroke="#b9955d" stroke-width="1"/><path d="M8 3L22 11 31 3" fill="none" stroke="#fff6d8" stroke-width="1.2"/><path d="M40 11Q46 1 54 11Q55 19 47 20Z" fill="#edb7ab" stroke="#b37c73" stroke-width="1"/><path d="M47 19L45 8M47 19L51 8" stroke="#fff0df" stroke-width="1"/></g><g class="page-arrival-spark" fill="#fff2b6" stroke="#bf995d" stroke-width=".8"><path d="M34 1L35.5 5.5 40 7 35.5 8.5 34 13 32.5 8.5 28 7 32.5 5.5Z"/><circle cx="58" cy="5" r="2"/></g></g></svg>');
}
if(game.dataset.pictureAmbientPaused==='false')game.setAttribute('data-notebook-enter','');
status.dataset.hudSurface='';
const items=[...game.querySelectorAll('[data-item]')],tools=[...game.querySelectorAll('[data-tool]')];
const motion=matchMedia('(prefers-reduced-motion: reduce)');
let selectedTool=null,selectedItem=null,timer=0;
const phrase={water:'آب — یا حسین',soil:'خاک — یا علی',shrine:'حرم — الله‌اکبر'};
const names={light:'نور',rocket:'موشک کارتونی',ring:'حلقه'};
function select(buttons,chosen){for(const b of buttons)b.setAttribute('aria-pressed',String(b===chosen))}
function add(kind,x,y,w,h,delay=0){const el=document.createElement('span');el.className='effect '+kind;el.style.cssText=`--x:${x}%;--y:${y}%;--w:${w}%;--h:${h}%;--size:${w}%;--delay:${delay}ms`;if(kind==='heart')el.textContent='♥';effects.append(el)}
function sparkles(x,y){for(let i=0;i<5;i++)add('spark',x+[0,3,-3,1,-1][i],y+[0,-3,2,4,-5][i],2.2,2.2,i*45)}
function reset(){clearTimeout(timer);timer=0;effects.replaceChildren();game.dataset.state='idle';for(const b of game.querySelectorAll('.hit')){b.removeAttribute('aria-disabled');delete b.dataset.active}}
function run(button,label,draw){if(game.dataset.state==='active')return;reset();game.dataset.state='active';button.dataset.active='true';for(const b of game.querySelectorAll('.hit'))b.setAttribute('aria-disabled','true');status.textContent=label;draw();timer=setTimeout(()=>{reset();status.textContent='آفرین! دوباره یکی از اشیا یا ابزارها را انتخاب کن.'},motion.matches?180:1250)}
const itemEffects={water:()=>{add('glow',17,15,16,15);for(let i=0;i<6;i++)add('bubble',20+i*2,22+(i%2)*2,1.5+(i%3)*.65,0,i*60);add('ripple',38,64,26,6)},soil:()=>{add('glow',42,15,17,15);sparkles(50,19)},shrine:()=>{add('glow',68,13,16,17);sparkles(75,21)}};
const sceneEffects={family:()=>{add('heart',8,44,4,4);add('heart',15,47,3,3,90);sparkles(16,54)},ship:()=>{for(let i=0;i<4;i++)add('steam',23-i*1.6,42-i*1.2,4,4,i*70);add('ripple',9,66,33,5)},castle:()=>{add('glow',79,42,16,18);sparkles(88,46)}};
// A paper toy performs a fixed decorative swoop INSIDE its own illustration.
// There is no destination selection, target, impact, physical model or
// relationship to map interactions. The existing effect cleanup removes it.
function rocketPicture(){
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('class','effect picture-toy-demo');
 svg.setAttribute('data-picture-toy-demo','');
 svg.setAttribute('viewBox','0 0 1000 750');
 svg.setAttribute('aria-hidden','true');
 svg.setAttribute('focusable','false');
 const toy='<g data-picture-toy><path d="M-19-7Q-2-12 17 0Q-2 12-19 7Z" fill="#fff3cd" stroke="#8675a2" stroke-width="1.7"/><path d="M-19-7L-26-12-23-3M-19 7L-26 12-23 3" fill="#b4a1db" stroke="#8675a2" stroke-width="1.5" stroke-linejoin="round"/><circle cx="2" r="5" fill="#9dd8ea" stroke="#678ba7" stroke-width="1.5"/><path d="M-11-3H-4" stroke="#fffdf3" stroke-width="2" stroke-linecap="round"/><path d="M-30-4L-35 0-30 4" fill="none" stroke="#e9b86a" stroke-width="2" stroke-linecap="round"/></g>';
 // SVG animateMotion follows an artist-authored local curve and its tangent.
 // Reduced-motion users see the stationary illustration instead.
 // A small fixed set of colorful paper confetti travels with the decorative
 // toy. Each inner star gently fades and flutters; no emitter, simulation,
 // additional timer, or new map-related effect. Clip the entire local demo.
 const confetti=[[-32,-5,4,'#ffd77b'],[-38,6,3,'#efaa82'],[-43,-7,3.8,'#ffe9a4'],[-49,2,2.7,'#f3bbad'],[-55,-4,2.3,'#f1cb83'],[-59,7,2.1,'#e1bcdf']];
 const paperTrail='<g data-picture-paper-trail aria-hidden="true" pointer-events="none">'+confetti.map(([x,y,s,color],i)=>
 '<g transform="translate('+x+' '+y+') scale('+s/4+')"><g class="picture-paper-particle" style="animation-delay:'+(-i*95)+'ms"><path d="M0-4L1-1 4 0 1 1 0 4-1 1-4 0-1-1Z" fill="'+color+'" stroke="#fff9e8" stroke-width=".7"/><circle cx="4.5" cy="-3.5" r=".9" fill="#fffdf3"/></g></g>').join('')+'</g>';
 svg.innerHTML='<defs><clipPath id="picture-toy-card-clip"><rect x="400" y="553.5" width="190" height="94.5" rx="8"/></clipPath></defs><g clip-path="url(#picture-toy-card-clip)"><g data-picture-toy-carrier'+(motion.matches?' transform="translate(495 580)"':'')+'>'+paperTrail+toy+
 (motion.matches?'':'<animateMotion path="M438 625 Q495 545 552 625" dur="1.05s" rotate="auto" fill="freeze" begin="indefinite"/>')+'</g></g>';
 effects.append(svg);
 svg.querySelector('animateMotion')?.beginElement();
}
// Decorative paper illustrations for direct, non-map interactions only.
 // Reuse the board coordinate system and the existing transient cleanup.
 // These details never change selection, action timing or outcomes.
 function pictureDetail(kind){
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('class','effect picture-detail-effect');
  svg.setAttribute('data-picture-detail',kind);
  svg.setAttribute('viewBox','0 0 1000 750');
  svg.setAttribute('preserveAspectRatio','none');
  svg.setAttribute('aria-hidden','true');
  svg.setAttribute('focusable','false');
  const specs={
   water:{clip:[155,102,195,150],pieces:[[181,208,-5],[244,222,2],[325,209,5]],art:i=>'<path d="M-12 0Q-6-5 0 0T12 0M-7 5Q0 1 7 5" fill="none" stroke="'+['#e1fbff','#f9f9e3','#b5edf2'][i]+'" stroke-width="2.6" stroke-linecap="round"/><circle cx="8" cy="-7" r="2" fill="#fffdf3"/>'},
   soil:{clip:[407,98.25,196,153.75],pieces:[[428,219,-8],[500,231,0],[579,216,8]],art:i=>'<path d="M0 6Q-10 2-8-7Q0-8 3 2Q5-5 11-5Q11 3 0 6Z" fill="'+['#c4e7a5','#f2dc9b','#a8d7b4'][i]+'" stroke="#729b65" stroke-width="1.1"/><path d="M0 7L0 0M0 2L-5-4M0 3L7-2" stroke="#f4f9d1" stroke-width="1" fill="none" stroke-linecap="round"/>'},
   family:{clip:[30,320.25,180,129],pieces:[[47,347,-4],[120,340,3],[191,350,5]],art:i=>'<path d="M0 3C-9-5-12-13-5-13Q0-13 0-8Q3-15 9-11C16-5 5 1 0 3Z" fill="'+['#f5b5c3','#f8db94','#d8c6ed'][i]+'" stroke="#fff9ee" stroke-width="1.3"/><path d="M-7-8Q-4-10-2-7" fill="none" stroke="#fff" stroke-width="1.3" stroke-linecap="round"/>'}
  };
  const {clip,pieces,art}=specs[kind];
  const clipId='picture-detail-'+kind+'-clip';
  svg.innerHTML='<defs><clipPath id="'+clipId+'"><rect x="'+clip[0]+'" y="'+clip[1]+'" width="'+clip[2]+'" height="'+clip[3]+'" rx="8"/></clipPath></defs><g clip-path="url(#'+clipId+')">'+pieces.map(([x,y,angle],i)=>'<g transform="translate('+x+' '+y+') rotate('+angle+')"><g class="picture-detail-piece picture-detail-'+kind+'" style="animation-delay:'+(i*100)+'ms">'+art(i)+'</g></g>').join('')+'</g>';
  effects.append(svg);
 }
const toolEffects={light:()=>{add('beam',21,74,17,12);sparkles(34,79)},rocket:()=>{add('glow',41,74,17,12);rocketPicture();sparkles(51,78)},ring:()=>{add('spin',66,75,8,8);sparkles(70,80)}};
game.addEventListener('click',event=>{const b=event.target.closest('.hit');if(!b||game.dataset.state==='active')return;
 if(b.dataset.item){selectedItem=b.dataset.item;select(items,b);run(b,phrase[selectedItem],()=>{itemEffects[selectedItem]();if(selectedItem==='water'||selectedItem==='soil')pictureDetail(selectedItem)});return}
 if(b.dataset.tool){selectedTool=b.dataset.tool;select(tools,b);status.textContent='ابزار '+names[selectedTool]+' انتخاب شد؛ دکمهٔ شروع را بزن.';return}
 if(b.dataset.scene){const scene=b.dataset.scene;run(b,{family:'خانواده همراه شد',ship:'کشتی روی موج‌ها',castle:'قلعهٔ درخشان'}[scene],()=>{sceneEffects[scene]();if(scene==='family')pictureDetail('family')});return}
 if(b.hasAttribute('data-start')){if(!selectedTool){status.textContent='ابتدا یکی از سه ابزار رنگی را انتخاب کن.';tools[0].focus();return}run(b,'نمایش ابزار '+names[selectedTool],()=>{toolEffects[selectedTool]();sceneEffects.ship();if(selectedItem)itemEffects[selectedItem]();sparkles(48,64)})}
});
window.addEventListener('pagehide',reset);document.addEventListener('visibilitychange',()=>{if(document.hidden)reset()});motion.addEventListener('change',reset);
})();

