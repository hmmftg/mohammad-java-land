// One controller-owned effect, one action deadline, one existing live status.
// The lower notebook owns a reserved, noninteractive presentation slot.
export function installTravelingStage(root){
 const effects=root.querySelector('[data-effects]');
 const home=effects.parentElement;
 const upper=root.querySelector('[data-upper]');
 const lower=root.querySelector('.lower-page');
 const stage=document.createElement('aside');
 stage.className='workshop-traveling-stage';
 stage.dataset.travelingStage='';
 stage.dataset.reactionState='idle';
 stage.setAttribute('aria-hidden','true');
 stage.inert=true;
 stage.innerHTML='<svg class="travel-object" viewBox="0 0 160 108" focusable="false"><use/></svg><div class="travel-copy"><strong></strong><span></span></div><div class="travel-reaction"></div>';
 lower.insertBefore(stage,lower.querySelector('[data-lower]'));
 const preview=stage.querySelector('use'),name=stage.querySelector('strong'),hint=stage.querySelector('span'),reaction=stage.querySelector('.travel-reaction');
 for(const button of upper.querySelectorAll('[data-object]'))button.querySelector('svg').id='travel-source-'+button.dataset.object;
 const pilot=upper.querySelector('[data-object="pilot"]');
 let raf=0,away=false;
 const visible=anchor=>{
  const r=anchor.getBoundingClientRect(),h=document.documentElement.clientHeight,w=document.documentElement.clientWidth;
  const x=r.left+r.width/2,y=r.top+r.height/2;
  const margin=Math.min(48,r.height/2,h/4);
  return x>0&&x<w&&y>=margin&&y<=h-margin;
 };
 function relocate(parent){
  if(effects.parentElement===parent)return;
  // Native state-preserving DOM move when available. The fallback snapshots
  // each CSS animation on its original target, including duplicate names.
  if(typeof parent.moveBefore==='function'){parent.moveBefore(effects,null);return}
  const snapshot=effects.getAnimations({subtree:true}).map(a=>({
   target:a.effect?.target,name:a.animationName,time:a.currentTime,start:a.startTime,
   rate:a.playbackRate,state:a.playState,used:false
  }));
  parent.append(effects);
  // Flush the new style context before retrieving replacement animations.
  effects.getBoundingClientRect();
  for(const a of effects.getAnimations({subtree:true})){
   const old=snapshot.find(t=>!t.used&&t.target===a.effect?.target&&t.name===a.animationName);
   if(!old)continue;
   old.used=true;
   a.playbackRate=old.rate;
   if(old.state==='paused'){
    a.pause();if(old.time!==null)a.currentTime=old.time;
   }else if(old.start!==null){
    // Retain the original document-timeline origin, not a new delay.
    a.startTime=old.start;
   }else if(old.time!==null)a.currentTime=old.time;
  }
 }
 function align(anchor){
  const effect=effects.querySelector('.effect');
  if(!effect||effects.parentElement!==home)return;
  const a=anchor.getBoundingClientRect(),b=effects.getBoundingClientRect();
  if(!b.width||!b.height)return;
  // The illustrated cards have their own generous bounds. Center on the
  // actual current anchor, even when no DOM move was needed on resize.
  effect.style.left=((a.left+a.width/2-b.left)/b.width*100)+'%';
  effect.style.top=((a.top+a.height/2-b.top)/b.height*100)+'%';
 }
 function sync(){
  const active=root.dataset.actionState==='active';
  const anchor=upper.querySelector('[aria-pressed="true"]')||pilot;
  const travel=active&&!away&&!document.hidden&&!visible(anchor);
  const target=root.querySelector('[data-panel].is-active');
  const href=location.href.split('#')[0]+'#'+anchor.querySelector('svg').id;
  if(preview.getAttribute('href')!==href)preview.setAttribute('href',href);
  const label=anchor.getAttribute('aria-label');
  if(name.textContent!==label)name.textContent=label;
  const message=travel?(target?.getAttribute('aria-label')||'')+' — چه قشنگ شد!':'یک قاب رو امتحان کن';
  if(hint.textContent!==message)hint.textContent=message;
  stage.dataset.reactionState=travel?'active':'idle';
  relocate(travel?reaction:home);
  align(anchor);
 }
 function schedule(){
  if(!raf)raf=requestAnimationFrame(()=>{raf=0;sync()});
 }
 root.addEventListener('click',sync);
 root.addEventListener('focusin',schedule);
 new MutationObserver(sync).observe(root,{attributes:true,attributeFilter:['data-action-state']});
 new MutationObserver(sync).observe(upper,{subtree:true,attributes:true,attributeFilter:['aria-pressed']});
 const resize=new ResizeObserver(schedule);
 for(const el of [home,upper,lower,...upper.querySelectorAll('[data-object]')])resize.observe(el);
 window.addEventListener('scroll',schedule,{passive:true});
 window.addEventListener('resize',schedule,{passive:true});
 window.visualViewport?.addEventListener('resize',schedule,{passive:true});
 document.addEventListener('visibilitychange',sync);
 window.addEventListener('pagehide',()=>{away=true;if(raf)cancelAnimationFrame(raf);raf=0;sync()});
 window.addEventListener('pageshow',()=>{away=false;sync()});
 sync();
}
