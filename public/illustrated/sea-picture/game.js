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
effects.before(ambient);
const status=game.querySelector('[role=status]');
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
const toolEffects={light:()=>{add('beam',21,74,17,12);sparkles(34,79)},rocket:()=>{add('glow',41,74,17,12);sparkles(51,78)},ring:()=>{add('spin',66,75,8,8);sparkles(70,80)}};
game.addEventListener('click',event=>{const b=event.target.closest('.hit');if(!b||game.dataset.state==='active')return;
 if(b.dataset.item){selectedItem=b.dataset.item;select(items,b);run(b,phrase[selectedItem],itemEffects[selectedItem]);return}
 if(b.dataset.tool){selectedTool=b.dataset.tool;select(tools,b);status.textContent='ابزار '+names[selectedTool]+' انتخاب شد؛ دکمهٔ شروع را بزن.';return}
 if(b.dataset.scene){const scene=b.dataset.scene;run(b,{family:'خانواده همراه شد',ship:'کشتی روی موج‌ها',castle:'قلعهٔ درخشان'}[scene],sceneEffects[scene]);return}
 if(b.hasAttribute('data-start')){if(!selectedTool){status.textContent='ابتدا یکی از سه ابزار رنگی را انتخاب کن.';tools[0].focus();return}run(b,'نمایش ابزار '+names[selectedTool],()=>{toolEffects[selectedTool]();sceneEffects.ship();if(selectedItem)itemEffects[selectedItem]();sparkles(48,64)})}
});
window.addEventListener('pagehide',reset);document.addEventListener('visibilitychange',()=>{if(document.hidden)reset()});motion.addEventListener('change',reset);
})();

