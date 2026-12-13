// Present the controller's single existing reaction in the visible notebook.
// No new input, gameplay state, timers, or duplicate animation emitters.
export function installTravelingStage(root){
 const effects=root.querySelector('[data-effects]');
 const home=effects.parentElement;
 const upper=root.querySelector('[data-upper]');
 const stage=document.createElement('aside');
 stage.className='workshop-traveling-stage';
 stage.dataset.travelingStage='';
 stage.hidden=true;
 stage.setAttribute('aria-hidden','true'); // existing live status announces actions
 stage.innerHTML='<svg class="travel-object" viewBox="0 0 160 108" focusable="false"><use/></svg><div class="travel-copy"><strong></strong><span></span></div><div class="travel-reaction"></div>';
 root.append(stage);
 const preview=stage.querySelector('use'),name=stage.querySelector('strong'),hint=stage.querySelector('span'),reaction=stage.querySelector('.travel-reaction');
 for(const button of upper.querySelectorAll('[data-object]'))button.querySelector('svg').id='travel-source-'+button.dataset.object;
 let raf=0,away=false;
 const visible=anchor=>{
  const r=anchor.getBoundingClientRect(),h=document.documentElement.clientHeight,w=document.documentElement.clientWidth;
  // The actual reaction needs room around the source's center, not just
  // a one-pixel intersection with a scrolled card.
  const x=r.left+r.width/2,y=r.top+r.height/2;
  const margin=Math.min(48,r.height/2,h/4);
  return x>0&&x<w&&y>=margin&&y<=h-margin;
 };
 function relocate(parent,anchor){
  if(effects.parentElement===parent)return;
  // moveBefore preserves running CSS animations on modern engines.
  // On older engines, retain their current times when reparenting.
  if(typeof parent.moveBefore==='function')parent.moveBefore(effects,null);
  else{
   const times=effects.getAnimations({subtree:true}).map(a=>({target:a.effect?.target,name:a.animationName,time:a.currentTime}));
   parent.append(effects);
   for(const a of effects.getAnimations({subtree:true})){
    const old=times.find(t=>t.target===a.effect?.target&&t.name===a.animationName);
    if(old&&old.time!==null)a.currentTime=old.time;
   }
  }
  if(parent===home&&anchor){
   const effect=effects.querySelector('.effect');
   if(effect){
    const a=anchor.getBoundingClientRect(),b=effects.getBoundingClientRect();
    effect.style.left=Math.max(15,Math.min(85,(a.x+a.width/2-b.x)/b.width*100))+'%';
    effect.style.top=Math.max(19,Math.min(81,(a.y+a.height/2-b.y)/b.height*100))+'%';
   }
  }
 }
 function sync(){
  const active=root.dataset.actionState==='active';
  const selected=upper.querySelector('[aria-pressed="true"]');
  const anchor=selected||(active?upper.querySelector('[data-object="pilot"]'):null);
  const show=Boolean(anchor&&!away&&!document.hidden&&!visible(anchor));
  if(!show){
   relocate(home,anchor);
   stage.hidden=true;
   stage.dataset.reactionState='idle';
   preview.removeAttribute('href');
   return;
  }
  stage.hidden=false;
  stage.dataset.reactionState=active?'active':'idle';
  const target=root.querySelector('[data-panel].is-active')||
    (document.activeElement?.matches('[data-panel]')?document.activeElement:null);
  const bounds=target?.getBoundingClientRect();
  // Keep the stage away from the focused/active control whenever possible.
  stage.dataset.edge=bounds&&bounds.top+bounds.height/2<document.documentElement.clientHeight/2?'bottom':'top';
  const href=location.href.split('#')[0]+'#'+anchor.querySelector('svg').id;
  if(preview.getAttribute('href')!==href)preview.setAttribute('href',href);
  name.textContent=anchor.getAttribute('aria-label');
  const message=active?(target?.getAttribute('aria-label')||'')+' — چه قشنگ شد!':'یک قاب رو امتحان کن';
  if(hint.textContent!==message)hint.textContent=message;
  relocate(reaction,anchor);
 }
 function schedule(){
  if(!raf)raf=requestAnimationFrame(()=>{raf=0;sync()});
 }
 // Bubbling follows the original controller's synchronous click handlers.
 root.addEventListener('click',sync);
 root.addEventListener('focusin',schedule);
 new MutationObserver(sync).observe(root,{attributes:true,attributeFilter:['data-action-state']});
 new MutationObserver(sync).observe(upper,{subtree:true,attributes:true,attributeFilter:['aria-pressed']});
 window.addEventListener('scroll',schedule,{passive:true});
 window.addEventListener('resize',schedule,{passive:true});
 window.visualViewport?.addEventListener('resize',schedule,{passive:true});
 document.addEventListener('visibilitychange',sync);
 window.addEventListener('pagehide',()=>{away=true;if(raf)cancelAnimationFrame(raf);raf=0;sync()});
 window.addEventListener('pageshow',()=>{away=false;sync()});
 sync();
}
