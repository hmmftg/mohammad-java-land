// One controller-owned effect, one action deadline, one existing live status.
// The lower notebook owns a reserved, noninteractive presentation slot.
export function installTravelingStage(root){
 const effects=root.querySelector('[data-effects]');
 const home=effects.parentElement;
 const upper=root.querySelector('[data-upper]');
 const lower=root.querySelector('.lower-page');
 const grid=lower.querySelector('[data-lower]');
 const stage=document.createElement('aside');
 stage.className='workshop-traveling-stage';
 stage.dataset.travelingStage='';
 stage.dataset.reactionState='idle';
 stage.setAttribute('aria-hidden','true');
 stage.inert=true;
 stage.innerHTML='<div class="travel-destination"><small>مقصد</small><div class="travel-destination-art"><svg class="travel-object" viewBox="0 0 160 108" focusable="false"><use/></svg><div class="travel-reaction"></div></div><strong></strong></div><div class="travel-copy"><span data-flow-instruction></span><svg class="travel-direction" viewBox="0 0 60 20" focusable="false"><path d="M56 10H7M15 3L7 10L15 17" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle class="travel-bead" cx="48" cy="10" r="4" fill="currentColor"/></svg><span data-flow-result></span></div><div class="travel-source"><small>شکل پایین</small><div class="travel-source-art"><svg viewBox="0 0 160 108" focusable="false"><use data-flow-source-art/></svg></div><span data-flow-source-name></span></div>';
 lower.insertBefore(stage,grid);
 const preview=stage.querySelector('use'),name=stage.querySelector('strong'),hint=stage.querySelector('[data-flow-instruction]'),result=stage.querySelector('[data-flow-result]'),sourceName=stage.querySelector('[data-flow-source-name]'),reaction=stage.querySelector('.travel-reaction');
 const sourceArt=stage.querySelector('[data-flow-source-art]');
 for(const button of grid.querySelectorAll('[data-panel]'))button.querySelector('svg').id='travel-frame-'+button.dataset.panel;
 const guide=root.querySelector('.ui-guide');
 guide.querySelector('.ui-guide-idle').textContent='۱. مقصد بالا را انتخاب کن. ۲. یک شکل پایین را بزن.';
 guide.querySelector('.ui-guide-selected').textContent='۲. یک شکل پایین را بزن تا نمایش کنار مقصد انجام شود.';
 const upperCards=[...upper.querySelectorAll('[data-object]')];
 for(const button of upperCards){
  const badge=document.createElement('span');badge.className='workshop-destination-tag';badge.setAttribute('aria-hidden','true');
  button.append(badge);
 }
 let last=null,previousAnchor=null;
 const setText=(node,value)=>{if(node.textContent!==value)node.textContent=value};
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
  const explicit=anchor.getAttribute('aria-pressed')==='true';
  if(anchor!==previousAnchor){last=null;previousAnchor=anchor}
  if(active&&target)last={id:target.dataset.panel,label:target.getAttribute('aria-label')};
  if(away||document.hidden)last=null;
  const phase=active?'active':last?'complete':'ready';
  if(stage.dataset.flowState!==phase)stage.dataset.flowState=phase;
  if(stage.dataset.flowDestination!==anchor.dataset.object)stage.dataset.flowDestination=anchor.dataset.object;
  if(stage.dataset.flowSource!==(last?.id||''))stage.dataset.flowSource=last?.id||'';
  // The shared controller clones the lower SVG verbatim. Remove only
  // its newly assigned reference ID from the transient clone, so the
  // source use always references the original card, never the reaction.
  const cloned=effects.querySelector('.effect > svg[id]');
  if(cloned)cloned.removeAttribute('id');
  const sourceHref=last?location.href.split('#')[0]+'#travel-frame-'+last.id:null;
  if(sourceHref){if(sourceArt.getAttribute('href')!==sourceHref)sourceArt.setAttribute('href',sourceHref)}
  else if(sourceArt.hasAttribute('href'))sourceArt.removeAttribute('href');
  setText(name,label);
  setText(sourceName,last?.label||'یک شکل را بزن');
  setText(hint,active?'در حال نمایش':last?'نمایش انجام شد':'از پایین به بالا');
  setText(result,explicit?'مقصد انتخاب‌شده':'مقصد پیش‌فرض');
  for(const card of upperCards){
   const current=card===anchor;
   if(current!==card.hasAttribute('data-flow-destination'))card.toggleAttribute('data-flow-destination',current);
   setText(card.querySelector('.workshop-destination-tag'),current?(explicit?'مقصد انتخاب‌شده':'مقصد پیش‌فرض'):'');
  }
  stage.dataset.reactionState=travel?'active':'idle';
  relocate(travel?reaction:home);
  align(anchor);
 }
 function schedule(){
  if(!raf)raf=requestAnimationFrame(()=>{raf=0;sync()});
 }
 // The lower page is a viewport-sized spread. Keyboard entry must reveal
 // the whole spread and scroll only the inner grid to the focused card.
 // Do not steal scroll from an in-flight handoff or synthetic activation.
 function reveal(card){
  const r=lower.getBoundingClientRect(),h=document.documentElement.clientHeight;
  if(r.top<0||r.bottom>h)lower.scrollIntoView({block:'end',inline:'nearest',behavior:'instant'});
  const g=grid.getBoundingClientRect(),c=card.getBoundingClientRect();
  const margin=8;
  if(c.top<g.top+margin)grid.scrollTop+=c.top-g.top-margin;
  else if(c.bottom>g.bottom-margin)grid.scrollTop+=c.bottom-g.bottom+margin;
 }
 // Never scroll a pointer-focused card between pointerdown and click:
 // moving the hitbox at that point can cancel an otherwise valid click.
 let pointerFocus=false;
 root.addEventListener('pointerdown',()=>{pointerFocus=true},true);
 root.addEventListener('keydown',()=>{pointerFocus=false},true);
 root.addEventListener('click',event=>{
  const card=event.target.closest('[data-panel]');
  if(card&&event.isTrusted)reveal(card);
  sync();
 });
 root.addEventListener('focusin',event=>{
  const card=event.target.closest('[data-panel]');
  if(card&&!pointerFocus&&card.matches(':focus-visible')){
   // The default focus scroll may happen after focusin. Adjust only
   // once it has completed, and only if focus has not moved again.
   requestAnimationFrame(()=>{
    if(!pointerFocus&&document.activeElement===card)reveal(card);
    sync();
   });
  }else schedule();
 });
 new MutationObserver(sync).observe(root,{attributes:true,attributeFilter:['data-action-state']});
 new MutationObserver(sync).observe(upper,{subtree:true,attributes:true,attributeFilter:['aria-pressed']});
 const resize=new ResizeObserver(schedule);
 for(const el of [home,upper,lower,...upper.querySelectorAll('[data-object]')])resize.observe(el);
 // Scroll events may be delivered after a queued animation frame, notably
 // during an orientation change. Reconcile directly when the viewport
 // moves and also observe the actual source geometry independently.
 const syncMovingReaction=()=>{if(root.dataset.actionState==='active')sync()};
 window.addEventListener('scroll',syncMovingReaction,{passive:true});
 grid.addEventListener('scroll',syncMovingReaction,{passive:true});
 const visibility=new IntersectionObserver(sync,{threshold:[0,.25,.5,.75,1]});
 for(const card of upper.querySelectorAll('[data-object]'))visibility.observe(card);
 visibility.observe(lower);
 window.addEventListener('resize',schedule,{passive:true});
 window.visualViewport?.addEventListener('resize',schedule,{passive:true});
 document.addEventListener('visibilitychange',sync);
 window.addEventListener('pagehide',()=>{away=true;if(raf)cancelAnimationFrame(raf);raf=0;sync()});
 window.addEventListener('pageshow',()=>{away=false;sync()});
 sync();
}
