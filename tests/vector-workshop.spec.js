const {test,expect}=require('@playwright/test');
const {mkdir}=require('node:fs/promises');
const {resolve}=require('node:path');
const route='./illustrated/third/';
const upper=['ring','shrine','block','vials','pilot'],lower=['window','round','figure','boat','wheels','tracked','tile','family','large','wing','rotor'];
for(const width of [320,390,768,1280]){
 test('all seventeen native third-drawing illustrations and original control order at '+width, {tag:width===390?['@fast']:[]}, async ({page})=>{
  test.setTimeout(30000);
  await page.setViewportSize({width,height:800});
  await page.emulateMedia({reducedMotion:'reduce'});
  const errors=[],requests=[];
  page.on('pageerror',err=>errors.push(err.message));
  page.on('request',req=>requests.push(req.url()));
  await page.goto(route);
  const scene=page.locator('[data-third-game]');
  await expect(scene.locator('[data-upper] [data-workshop-art]')).toHaveCount(6);
  await expect(scene.locator('[data-lower] [data-workshop-art]')).toHaveCount(11);
  await expect(scene.locator('[data-upper] [data-object]')).toHaveCount(5);
  await expect(scene.locator('[data-lower] [data-panel]')).toHaveCount(11);
  expect(await scene.locator('[data-object]').evaluateAll(nodes=>nodes.map(n=>n.dataset.object))).toEqual(upper);
  expect(await scene.locator('[data-panel]').evaluateAll(nodes=>nodes.map(n=>n.dataset.panel))).toEqual(lower);
  expect(await scene.locator('[data-workshop-art]').evaluateAll(nodes=>nodes.map(n=>n.dataset.workshopArt))).toEqual([...upper,'penguin',...lower]);
  await expect(scene.locator('[data-upper] image,[data-lower] image,[data-upper] foreignObject,[data-lower] foreignObject')).toHaveCount(0);
  await expect(scene.locator('.penguin')).toHaveAttribute('aria-hidden','true');
  await expect(scene.locator('[data-winter-diorama]')).toHaveCount(1);
  await expect(scene.locator('[data-winter-tree]')).toHaveCount(6);
  await expect(scene.locator('[data-winter-crystal]')).toHaveCount(4);
  await expect(scene.locator('.winter-snowflake')).toHaveCount(24);
  await expect(scene.locator('[data-winter-plumage] path')).toHaveCount(8);
  const diorama=scene.locator('[data-winter-diorama]');
  await expect(diorama).toHaveAttribute('aria-hidden','true');
  await expect(diorama).toHaveCSS('pointer-events','none');
  expect(await diorama.evaluate(el=>el.nextElementSibling.hasAttribute('data-workshop-detail'))).toBeTruthy();
  for(const name of ['.winter-snowflake','.winter-aurora','.winter-ice-ripple','.winter-plumage-light']){
   await expect(scene.locator(name).first()).toHaveCSS('animation-name','none');
   await expect(scene.locator(name).first()).toBeVisible();
  }
  const portrait=await scene.locator('.penguin').boundingBox();
  const firstCard=await scene.locator('[data-object]').first().boundingBox();
  expect(portrait.width).toBeGreaterThan(firstCard.width*1.8);
  expect(portrait.height).toBeGreaterThanOrEqual(width<=760?220:300);
  const targetHeight=width<=760?Math.min(340,Math.max(220,width*.7)):Math.min(380,Math.max(300,width*.32));
  expect(Math.abs(portrait.height-targetHeight),'Full-width penguin height at '+width+'px').toBeLessThanOrEqual(1);
  await expect(scene.locator('.penguin .workshop-eyes')).toHaveCSS('animation-name','none');
  await expect(scene.locator('[data-object="vials"] [data-jar-bubbles]')).toHaveCount(2);
  await expect(scene.locator('[data-object="vials"] .workshop-joy-bubble')).toHaveCount(6);
  await expect(scene.locator('[data-panel="window"] .workshop-window-shimmer')).toHaveCount(2);
  expect(await scene.locator('[data-material-profile]').evaluateAll(nodes=>nodes.map(el=>el.dataset.materialProfile))).toEqual(['ring','block','vials','window','round','figure','tile']);
  for(const [selector,count] of [['[data-material-jar]',2],['[data-material-window-view]',1],['[data-material-window-frame]',1],['[data-material-figure-view]',1],['[data-material-figure-frame]',1],['[data-material-round-face]',1],['[data-material-round-frame]',1],['[data-material-ring-enamel]',1],['[data-material-ring-gem]',1],['[data-material-ring-loop]',1],['[data-material-block-bevel]',1],['[data-material-block-inlay]',1],['[data-material-tile-inlay]',1],['[data-material-tile-gem]',1]]){
   await expect(scene.locator(selector)).toHaveCount(count);
   await expect(scene.locator(selector).first()).toHaveAttribute('aria-hidden','true');
   await expect(scene.locator(selector).first()).toHaveCSS('pointer-events','none');
  }
  for(const selector of ['.material-liquid-shimmer','.material-glass-sheen','.material-window-glow','.material-round-sheen','.material-ring-sheen','.material-block-sheen','.material-tile-sheen']){
   await expect(scene.locator(selector).first()).toHaveCSS('animation-name','none');
   await expect(scene.locator(selector).first()).toBeVisible();
  }
  const materialRefs=await scene.evaluate(el=>{
   const ids=[...el.querySelectorAll('[id^="g3-workshop-material-"]')].map(n=>n.id);
   const attrs=[...el.querySelectorAll('[data-material-profile] [fill^="url(#g3-workshop-material-"]')].map(n=>n.getAttribute('fill').slice(5,-1));
   return {unique:ids.length===new Set(ids).size,count:attrs.length,missing:attrs.filter(id=>!document.getElementById(id)),localIds:el.querySelectorAll('[data-material-profile] [id]').length};
  });
  expect(materialRefs.unique).toBeTruthy();expect(materialRefs.count).toBeGreaterThan(20);expect(materialRefs.missing).toEqual([]);expect(materialRefs.localIds).toBe(0);
  await expect(scene.locator('.penguin [data-penguin-wave]')).toHaveCount(2);
  await expect(scene.locator('.workshop-person-face')).toHaveCount(7);
  await expect(scene.locator('[data-character-notebook-embroidery]')).toHaveCount(7);
  await expect(scene.locator('[data-character-notebook-expression]')).toHaveCount(7);
  await expect(scene.locator('[data-expression-rig]')).toHaveCount(7);
  await expect(scene.locator('[data-expression-pose]')).toHaveCount(42);
  await expect(scene.locator('[data-expression-rig]').first()).toHaveAttribute('aria-hidden','true');
  await expect(scene.locator('[data-expression-rig]').first()).toHaveCSS('pointer-events','none');
  await expect(scene.locator('[data-expression-pose="smile"]').first()).toHaveCSS('opacity','1');
  await expect(scene.locator('[data-expression-pose="smile"]').first()).toHaveCSS('animation-name','none');
  await expect(scene.locator('[data-expression-pose="delighted"]').first()).toHaveCSS('opacity','0');
  await expect(scene.locator('[data-workshop-eye-glints] circle')).toHaveCount(14);
  await expect(scene.locator('[data-workshop-shirt-detail]')).toHaveCount(7);
  await expect(scene.locator('[data-penguin-belly] .workshop-penguin-breath > ellipse')).toHaveCount(1);
  await expect(scene.locator('[data-penguin-feather-texture]')).toHaveCount(1);
  await expect(scene.locator('[data-penguin-foot-shine]')).toHaveCount(1);
  const people=scene.locator('[data-character-profile]');
  await expect(people).toHaveCount(7);
  expect(new Set(await people.evaluateAll(nodes=>nodes.map(el=>el.dataset.characterProfile))).size).toBe(7);
  for(const [selector,count] of [['[data-character-face-model]',7],['[data-character-iris-layers]',7],['[data-character-tailoring]',7],['[data-character-hand-detail]',14],['[data-character-shoe-detail]',7],['[data-penguin-flipper-detail]',2],['[data-penguin-belly-down] path',12],['[data-penguin-mantle-feathers] path',10],['[data-penguin-woven-scarf]',1]]){
   await expect(scene.locator(selector)).toHaveCount(count);
  }
  for(const selector of ['.character-hair-sheen','.character-cloth-sheen','.penguin-crest-sheen']){
   await expect(scene.locator(selector).first()).toHaveCSS('animation-name','none');
   await expect(scene.locator(selector).first()).toBeVisible();
  }
  if(width<=760){
   const family=await scene.locator('[data-panel="family"]').boundingBox();
   const windowCard=await scene.locator('[data-panel="window"]').boundingBox();
   expect(family.width).toBeGreaterThan(windowCard.width*1.8);
   expect(family.height).toBeGreaterThanOrEqual(210);
   await expect(scene.locator('[data-panel="figure"]')).toHaveCSS('grid-column-start','1');
  }
  for(const selector of ['.workshop-penguin-breath','.workshop-pocket-shine']){
   await expect(scene.locator(selector).first()).toHaveCSS('animation-name','none');
   await expect(scene.locator(selector).first()).toBeVisible();
  }
  await expect(scene.locator('[data-penguin-belly]')).toHaveCSS('pointer-events','none');
  await expect(scene.locator('[data-penguin-belly] .workshop-limb,[data-penguin-belly] .workshop-scarf,[data-penguin-belly] [data-penguin-head]')).toHaveCount(0);
  for(const selector of ['.workshop-joy-bubble','.workshop-window-shimmer','[data-penguin-wave]']){
   await expect(scene.locator(selector).first()).toHaveCSS('animation-name','none');
   await expect(scene.locator(selector).first()).toBeVisible();
  }
  for(const item of await scene.locator('[data-workshop-art]').all()){
   await expect(item).toBeVisible();const box=await item.boundingBox();expect(box.width).toBeGreaterThan(5);expect(box.height).toBeGreaterThan(5);
  }
  const refs=await scene.evaluate(el=>{
   const ids=[...el.querySelectorAll('[id^="g3-workshop-"]')].map(e=>e.id);
   const attrs=[...el.querySelectorAll('.workshop-vector [fill],.workshop-vector [stroke]')].flatMap(n=>[n.getAttribute('fill'),n.getAttribute('stroke')]).filter(v=>v?.startsWith('url(#')).map(v=>v.slice(5,-1));
   return {unique:ids.length===new Set(ids).size,count:attrs.length,missing:attrs.filter(id=>!document.getElementById(id))};
  });
  expect(refs.unique).toBeTruthy();expect(refs.count).toBeGreaterThan(40);expect(refs.missing).toEqual([]);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBeTruthy();
  await scene.locator('[data-object="ring"]').click();
  await expect(scene.locator('[data-object="ring"]')).toHaveAttribute('aria-pressed','true');
  await expect(scene.locator('.workshop-turn')).toHaveCSS('animation-name','none');
  for(const id of lower){
   const button=scene.locator('[data-panel="'+id+'"]');
   // Capture the short reduced-motion effect synchronously with activation,
   // so a delayed CI assertion cannot miss its legitimate 180ms lifetime.
   const parity=await button.evaluate(el=>{
    const original=el.querySelector('svg').innerHTML;
    el.click();
    const copied=el.closest('[data-third-game]').querySelector('[data-effects] [data-workshop-art]');
    return {original,copy:copied?.ownerSVGElement.innerHTML,kind:copied?.dataset.workshopArt};
   });
   expect(parity.kind).toBe(id);
   expect(parity.copy).toBe(parity.original);
   await expect(scene).toHaveAttribute('data-action-state','idle');
   await expect(scene.locator('[data-effects] > *')).toHaveCount(0);
   await expect(scene.locator('[data-object="ring"]')).toHaveAttribute('aria-pressed','true');
  }
  expect(requests.filter(url=>/\/assets\/production\/(stickers|objects|parts)\.webp(?:\?|$)/.test(url))).toEqual([]);
  expect(errors).toEqual([]);
 });
}
test('local decorative effects, selection and animation cleanup', {tag:'@fast'}, async ({page})=>{
 await page.goto(route);
 const scene=page.locator('[data-third-game]');
 await expect(scene.locator('.penguin .workshop-eyes')).toHaveCSS('animation-name','workshop-blink');
 const flippers=scene.locator('.penguin [data-penguin-wave]');
 await expect(flippers).toHaveCount(2);
 await expect(flippers.first()).toHaveCSS('animation-name','workshop-friendly-wave');
 expect(await flippers.evaluateAll(els=>els.map(el=>getComputedStyle(el).animationDelay))).toEqual(['0s','-2.4s']);
 const motion=await flippers.first().evaluate(el=>{
  const animation=el.getAnimations().find(a=>a.animationName==='workshop-friendly-wave');
  const matrix=()=>{const m=el.parentElement.getCTM();return [m.a,m.b,m.c,m.d,m.e,m.f]};
  animation.pause();animation.currentTime=0;
  const before=matrix(),start=getComputedStyle(el).transform;
  animation.currentTime=animation.effect.getTiming().duration*.13;
  const after=matrix(),end=getComputedStyle(el).transform;
  animation.play();return {before,after,start,end};
 });
 expect(motion.before).toEqual(motion.after);
 expect(motion.start).not.toBe(motion.end);
 for(const [id,part,name] of [['ring','.workshop-turn','workshop-spin'],['pilot','.workshop-propeller','workshop-spin'],['vials','.workshop-liquid','workshop-ripple']]){
  await scene.locator('[data-object="'+id+'"]').click();
  await expect(scene.locator('[data-object="'+id+'"] '+part).first()).toHaveCSS('animation-name',name);
 }
 const panel=scene.locator('[data-panel="rotor"]');
 await expect(panel.locator('.workshop-rotor')).toHaveCount(4);
 await panel.click();
 await expect(scene.locator('[data-effects] .workshop-rotor')).toHaveCount(4);
 await expect(scene).toHaveAttribute('data-action-state','idle');
 await expect(panel.locator('.workshop-rotor').first()).toHaveCSS('animation-name','none');
 await page.emulateMedia({reducedMotion:'reduce'});
 await expect(scene.locator('.penguin .workshop-eyes')).toHaveCSS('animation-name','none');
});
test('seven workshop faces coordinate six poses with selection, reaction and reduced motion',{tag:'@fast'},async({page})=>{
 test.setTimeout(30000);
 await page.setViewportSize({width:390,height:844});
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.goto(route);
 const scene=page.locator('[data-third-game]'),pilot=scene.locator('[data-object="pilot"]');
 const poses=pilot.locator('[data-expression-pose]');
 await expect(poses).toHaveCount(6);
 await pilot.scrollIntoViewIfNeeded();
 await expect(pilot).not.toHaveAttribute('data-expression-outside','');
 await expect(poses.first()).toHaveCSS('animation-play-state','running');
 const sequence=await poses.evaluateAll(nodes=>{
  const animations=nodes.map(node=>node.getAnimations().find(a=>a.animationName==='workshop-expression-pose'));
  const outer=nodes[0].closest('[data-character-profile]');
  const matrix=()=>{const m=outer.getCTM();return [m.a,m.b,m.c,m.d,m.e,m.f]};
  const before=matrix(),frames=[];
  // Seeking samples synchronously without taking ownership of playback.
  // WAAPI play()/pause() overrides future CSS animation-play-state changes.
  const originalTimes=animations.map(a=>a.currentTime);
  for(let i=0;i<6;i++){
   for(const animation of animations)animation.currentTime=i*3000+1500;
   frames.push(nodes.filter(n=>getComputedStyle(n).opacity==='1').map(n=>n.getAttribute('data-expression-pose')));
  }
  const after=matrix();
  animations.forEach((a,i)=>{a.currentTime=originalTimes[i]});
  return {frames,before,after};
 });
 expect(sequence.frames).toEqual(['smile','curious','delighted','surprised','thoughtful','giggle'].map(v=>[v]));
 expect(sequence.before).toEqual(sequence.after);
 const visiblePoses=locator=>locator.locator('[data-expression-pose]').evaluateAll(nodes=>nodes.filter(n=>getComputedStyle(n).opacity==='1').map(n=>n.getAttribute('data-expression-pose')));
 await pilot.evaluate(el=>{
  const a=el.querySelector('[data-expression-pose="smile"]').getAnimations()[0];
  window.__idleExpression=a;
 });
 await pilot.click();
 expect(await visiblePoses(pilot)).toEqual(['curious']);
 expect(await pilot.evaluate(el=>el.querySelector('[data-expression-pose="smile"]').getAnimations()[0]===window.__idleExpression)).toBeTruthy();
 // Return to idle before checking offscreen pause, without changing the
 // original selection semantics or the original ambient control.
 await pilot.click();
 expect(await pilot.evaluate(el=>el.querySelector('[data-expression-pose="smile"]').getAnimations()[0]===window.__idleExpression)).toBeTruthy();
 const family=scene.locator('[data-panel="family"]');
 await family.evaluate(el=>{
  const grid=el.closest('[data-lower]');
  grid.closest('.lower-page').scrollIntoView({block:'end',inline:'nearest',behavior:'instant'});
  const g=grid.getBoundingClientRect(),c=el.getBoundingClientRect();
  grid.scrollTop+=c.top-g.top-(g.height-c.height)/2;
 });
 await expect(pilot).toHaveAttribute('data-expression-outside','');
 await expect(poses.first()).toHaveCSS('animation-play-state','paused');
 await expect.poll(()=>poses.evaluateAll(nodes=>nodes.every(n=>n.getAnimations().every(a=>a.playState==='paused'&&!a.pending)))).toBeTruthy();
 await expect(family).not.toHaveAttribute('data-expression-outside','');
 // At normal motion, freeze the actual idle timeline with the existing
 // preference and assert exact animation identity and time across action.
 const child=scene.locator('[data-panel="figure"]');
 await child.evaluate(el=>{
  const grid=el.closest('[data-lower]'),g=grid.getBoundingClientRect(),c=el.getBoundingClientRect();
  grid.scrollTop+=c.top-g.top-(g.height-c.height)/2;
 });
 await expect(child).not.toHaveAttribute('data-expression-outside','');
 const gestures=await child.evaluate(el=>{
  const nodes=[...el.querySelectorAll('[data-expression-pose],[data-expression-posture],[data-expression-head-tilt],[data-expression-gaze]')];
  const animations=nodes.map(n=>n.getAnimations()[0]);
  const samples=[];
  const originalTimes=animations.map(a=>a.currentTime);
  for(const t of [4500,7500,13500]){
   for(const a of animations)a.currentTime=t-2000;
   samples.push({pose:nodes.filter(n=>n.hasAttribute('data-expression-pose')&&getComputedStyle(n).opacity==='1').map(n=>n.dataset.expressionPose),
    transforms:nodes.filter(n=>!n.hasAttribute('data-expression-pose')).map(n=>getComputedStyle(n).transform)});
  }
  animations.forEach((a,i)=>{a.currentTime=originalTimes[i]});
  return samples;
 });
 expect(gestures.map(x=>x.pose)).toEqual([['curious'],['delighted'],['thoughtful']]);
 expect(new Set(gestures.map(x=>JSON.stringify(x.transforms))).size).toBe(3);
 // Toggle via the real existing control; no test-only game state.
 const toggle=scene.locator('[data-ambient-toggle]');
 await toggle.evaluate(el=>el.click());
 await expect(toggle).toHaveAttribute('aria-pressed','true');
 const frozen=await child.evaluate(async el=>{
  const nodes=[...el.querySelectorAll('[data-expression-pose],[data-expression-posture],[data-expression-head-tilt],[data-expression-gaze]')];
  const animations=nodes.map(n=>n.getAnimations()[0]);
  // Flush CSS and await the browser's actual pause transition, not just
  // the computed animation-play-state declaration.
  nodes.forEach(n=>getComputedStyle(n).animationPlayState);
  await Promise.all(animations.map(a=>a.ready));
  window.__frozenExpressions=animations;
  window.__frozenSmile=el.querySelector('[data-expression-pose="smile"]').getAnimations()[0];
  return {states:animations.map(a=>a.playState),times:animations.map(a=>a.currentTime),pose:nodes.filter(n=>n.hasAttribute('data-expression-pose')&&getComputedStyle(n).opacity==='1').map(n=>n.dataset.expressionPose),
   transforms:nodes.filter(n=>!n.hasAttribute('data-expression-pose')).map(n=>getComputedStyle(n).transform)};
 });
 expect(frozen.states).toEqual(Array(frozen.times.length).fill('paused'));
 await page.clock.install({time:new Date('2030-01-01T00:00:00Z')});
 await page.clock.pauseAt(new Date('2030-01-01T00:00:01Z'));
 const childBox=await child.boundingBox();
 await page.mouse.click(childBox.x+childBox.width/2,childBox.y+childBox.height/2);
 await expect(child).toHaveAttribute('aria-busy','true');
 expect(await visiblePoses(child)).toEqual(['delighted']);
 await expect(child.locator('[data-expression-posture]')).toHaveCSS('animation-play-state','paused');
 await page.clock.runFor(440);
 await expect(child).toHaveAttribute('aria-busy','true');
 await page.clock.runFor(440);
 await expect(scene).toHaveAttribute('data-action-state','idle');
 const recovered=await child.evaluate(el=>{
  const nodes=[...el.querySelectorAll('[data-expression-pose],[data-expression-posture],[data-expression-head-tilt],[data-expression-gaze]')];
  const animations=nodes.map(n=>n.getAnimations()[0]);
  return {same:animations.every((a,i)=>a===window.__frozenExpressions[i]),states:animations.map(a=>a.playState),times:animations.map(a=>a.currentTime),pose:nodes.filter(n=>n.hasAttribute('data-expression-pose')&&getComputedStyle(n).opacity==='1').map(n=>n.dataset.expressionPose),
   transforms:nodes.filter(n=>!n.hasAttribute('data-expression-pose')).map(n=>getComputedStyle(n).transform)};
 });
 expect(recovered.same).toBeTruthy();
 expect(recovered.states).toEqual(frozen.states);
 expect(recovered.times).toEqual(frozen.times);
 expect(recovered.pose).toEqual(frozen.pose);
 expect(recovered.transforms).toEqual(frozen.transforms);
 await toggle.evaluate(el=>el.click());
 await expect(child.locator('[data-expression-posture]')).toHaveCSS('animation-play-state','running');
 // Pause during a second, normally running reaction and verify that
 // the same idle animations resume after clearing the action and pause.
 const running=await child.evaluate(async el=>{
  const nodes=[...el.querySelectorAll('[data-expression-pose],[data-expression-posture],[data-expression-head-tilt],[data-expression-gaze]')];
  const animations=nodes.map(n=>n.getAnimations()[0]);
  await Promise.all(animations.map(a=>a.ready));
  // Seek the entire rig together, without overriding its CSS playback.
  for(const a of animations)a.currentTime=9200;
  return el.querySelector('[data-expression-pose="smile"]').getAnimations()[0].currentTime;
 });
 const again=await child.boundingBox();
 await page.mouse.click(again.x+again.width/2,again.y+again.height/2);
 await expect(child).toHaveAttribute('aria-busy','true');
 await page.clock.runFor(280);
 // The browser's CSS timeline is independent of Playwright's fake JS
 // timers. Observe genuine idle progression beneath the active mask.
 await expect.poll(()=>child.evaluate(el=>el.querySelector('[data-expression-pose="smile"]').getAnimations()[0].currentTime)).toBeGreaterThan(running);
 await toggle.evaluate(el=>el.click());
 await expect(toggle).toHaveAttribute('aria-pressed','true');
 const mid=await child.evaluate(async el=>{
  const a=el.querySelector('[data-expression-pose="smile"]').getAnimations()[0];
  getComputedStyle(el.querySelector('[data-expression-pose="smile"]')).animationPlayState;
  await a.ready;return {same:a===window.__frozenSmile,time:a.currentTime,state:a.playState};
 });
 expect(mid.same).toBeTruthy();
 expect(mid.state).toBe('paused');
 expect(mid.time).toBeGreaterThan(running);
 await page.clock.runFor(600);
 await expect(scene).toHaveAttribute('data-action-state','idle');
 expect(await child.evaluate(el=>el.querySelector('[data-expression-pose="smile"]').getAnimations()[0].currentTime)).toBe(mid.time);
 await toggle.evaluate(el=>el.click());
 await page.clock.resume();
 await expect.poll(()=>child.evaluate(el=>el.querySelector('[data-expression-pose="smile"]').getAnimations()[0].currentTime)).toBeGreaterThan(mid.time);
 await family.evaluate(el=>{
  const grid=el.closest('[data-lower]'),g=grid.getBoundingClientRect(),c=el.getBoundingClientRect();
  grid.scrollTop+=c.top-g.top-(g.height-c.height)/2;
 });
 // Keep the real action clock deterministic; do not mock the artwork.
 await page.emulateMedia({reducedMotion:'reduce'});
 expect(await visiblePoses(family)).toEqual(Array(4).fill('smile'));
 await page.clock.pauseAt(new Date(await page.evaluate(()=>Date.now())+250));
 const box=await family.boundingBox();
 await page.mouse.click(box.x+box.width/2,box.y+box.height/2);
 await expect(family).toHaveAttribute('aria-busy','true');
 await expect(scene.locator('[data-effects]')).toHaveCount(1);
 expect(await visiblePoses(family)).toEqual(Array(4).fill('delighted'));
 expect(await visiblePoses(scene.locator('[data-effects]'))).toEqual(Array(4).fill('delighted'));
 await expect(scene.locator('[data-effects] [data-expression-pose]').first()).toHaveCSS('animation-name','none');
 await page.clock.runFor(179);
 await expect(scene).toHaveAttribute('data-action-state','active');
 await page.clock.runFor(1);
 await expect(scene).toHaveAttribute('data-action-state','idle');
 await expect(scene.locator('[data-effects] > *')).toHaveCount(0);
 expect(await visiblePoses(family)).toEqual(Array(4).fill('smile'));
 await expect(pilot).toHaveAttribute('aria-pressed','false');
});
test('penguin six-beat story keeps original artwork and actual pause state',{tag:'@fast'},async({page})=>{
 test.setTimeout(30000);
 await page.setViewportSize({width:320,height:568});
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.goto(route);
 const penguin=page.locator('.penguin'),story=penguin.locator('[data-penguin-story]');
 await penguin.scrollIntoViewIfNeeded();
 await expect(penguin).not.toHaveAttribute('data-winter-outside','');
 await expect(story).toHaveCount(1);
 await expect(penguin.locator('[data-penguin-head]')).toHaveCount(1);
 await expect(penguin.locator('[data-penguin-wave]')).toHaveCount(2);
 await expect(penguin.locator('.winter-snowflake')).toHaveCount(24);
 const parts=penguin.locator('[data-penguin-behavior]');
 const samples=await parts.evaluateAll(nodes=>{
  const animations=nodes.map(n=>n.getAnimations().find(a=>a.animationName?.startsWith('penguin-story-')));
  if(animations.some(a=>!a))throw Error('Missing story animation');
  const times=animations.map(a=>a.currentTime),card=nodes[0].closest('.penguin');
  const bounds=()=>{const r=card.getBoundingClientRect();return [r.x,r.y,r.width,r.height]};
  const before=bounds(),poses=[];
  // Synchronous seeking preserves CSS ownership of play/pause.
  for(const time of [2400,7200,12000,17100,22200,27300]){
   for(const a of animations)a.currentTime=time;
   poses.push(nodes.map(n=>[getComputedStyle(n).transform,getComputedStyle(n).opacity]));
  }
  animations.forEach((a,i)=>{a.currentTime=times[i]});
  return {before,after:bounds(),poses,channels:nodes.length};
 });
 expect(samples.channels).toBeGreaterThanOrEqual(7);
 expect(samples.before).toEqual(samples.after);
 expect(new Set(samples.poses.map(x=>JSON.stringify(x))).size).toBe(6);
 // At real 320px layout scale, inspect the actual contact point and
 // planted foot geometry, not only the names of the new keyframes.
 const choreography=await penguin.evaluate(el=>{
  const nodes=[...el.querySelectorAll('[data-penguin-behavior]')];
  const animations=nodes.map(n=>n.getAnimations().find(a=>a.animationName?.startsWith('penguin-story-')));
  if(animations.some(a=>!a))throw Error('Missing catch/waddle channel');
  const times=animations.map(a=>a.currentTime);
  const seek=t=>{for(const a of animations)a.currentTime=t};
  const get=part=>el.querySelector('[data-penguin-behavior="'+part+'"]');
  const matrix=part=>new DOMMatrix(getComputedStyle(get(part)).transform);
  const opacity=part=>Number(getComputedStyle(get(part)).opacity);
  const anchor=el.querySelector('[data-penguin-catch-anchor]');
  const point=node=>new DOMPoint(0,0).matrixTransform(node.getScreenCTM());
  const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
  const card=el.getBoundingClientRect();
  const inside=node=>{const r=node.getBoundingClientRect();return r.left>=card.left-.5&&r.right<=card.right+.5&&r.top>=card.top-.5&&r.bottom<=card.bottom+.5};
  seek(6000);
  const anticipation={gaze:matrix('gaze').e,flake:opacity('catch')};
  seek(7500);
  const approach={distance:distance(point(get('catch')),point(anchor)),visible:opacity('catch'),inside:inside(get('catch'))};
  seek(8700);
  const caught={distance:distance(point(get('catch')),point(anchor)),visible:opacity('catch'),inside:inside(get('catch'))};
  const steps=[];
  for(const time of [22500,22650,22800,22950,23100,23250,23400,23550,23700,23850,24000,24150,24300,24375,24450,24525,24600]){
   seek(time);
   const l=matrix('foot-left'),r=matrix('foot-right'),body=matrix('body'),scarf=matrix('scarf');
   steps.push({left:[l.e,l.f],right:[r.e,r.f],body:body.e,scarf:scarf.b,
    inside:inside(get('body'))&&inside(get('foot-left'))&&inside(get('foot-right'))});
  }
  seek(24720);const trailing=matrix('scarf').b;
  animations.forEach((a,i)=>{a.currentTime=times[i]});
  return {anticipation,approach,caught,steps,trailing};
 });
 expect(choreography.anticipation.gaze).toBeLessThan(-1);
 expect(choreography.anticipation.flake).toBe(0);
 expect(choreography.approach.visible).toBe(1);
 expect(choreography.approach.distance).toBeGreaterThan(10);
 expect(choreography.approach.inside).toBeTruthy();
 expect(choreography.caught.visible).toBe(1);
 expect(choreography.caught.distance).toBeLessThan(.5);
 expect(choreography.caught.inside).toBeTruthy();
 expect(choreography.steps.every(s=>s.inside&&Math.max(s.left[1],s.right[1])>=-.01)).toBeTruthy();
 expect(choreography.steps[1].left).toEqual(choreography.steps[0].left);
 expect(choreography.steps[1].right[1]).toBeLessThan(-2);
 expect(choreography.steps[3].right).toEqual(choreography.steps[2].right);
 expect(choreography.steps[3].left[1]).toBeLessThan(-2);
 expect(choreography.steps[8].body).toBeGreaterThan(7);
 expect(choreography.steps.at(-1).left).toEqual([0,0]);
 expect(choreography.steps.at(-1).right).toEqual([0,0]);
 expect(Math.abs(choreography.trailing)).toBeGreaterThan(.03);
 const state=()=>parts.evaluateAll(async nodes=>{
  const animations=nodes.map(n=>n.getAnimations().find(a=>a.animationName?.startsWith('penguin-story-')));
  await Promise.all(animations.map(a=>a.ready));
  return animations.map(a=>({state:a.playState,time:a.currentTime}));
 });
 const toggle=page.locator('[data-ambient-toggle]');
 await toggle.evaluate(el=>el.click());
 await expect(toggle).toHaveAttribute('aria-pressed','true');
 const frozen=await state();
 expect(frozen.every(a=>a.state==='paused')).toBeTruthy();
 // Allow real browser frames; do not mock the CSS timeline.
 await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 expect(await state()).toEqual(frozen);
 await toggle.evaluate(el=>el.click());
 await expect.poll(async()=> (await state()).every(a=>a.state==='running')).toBeTruthy();
 await expect.poll(async()=> (await state())[0].time).toBeGreaterThan(frozen[0].time);
 await page.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight));
 await expect(penguin).toHaveAttribute('data-winter-outside','');
 const hidden=await state();
 expect(hidden.every(a=>a.state==='paused')).toBeTruthy();
 await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 expect(await state()).toEqual(hidden);
 await penguin.scrollIntoViewIfNeeded();
 await expect(penguin).not.toHaveAttribute('data-winter-outside','');
 await expect.poll(async()=> (await state())[0].time).toBeGreaterThan(hidden[0].time);
 await page.emulateMedia({reducedMotion:'reduce'});
 await expect(story).toHaveCSS('animation-name','none');
 await expect(story).toHaveCSS('transform','none');
 await expect(penguin.locator('[data-penguin-behavior="joy"]')).toHaveCSS('opacity','0');
 await expect(penguin.locator('[data-penguin-behavior="catch"]')).toHaveCSS('opacity','0');
 expect(await parts.evaluateAll(nodes=>nodes.every(n=>n.getAnimations().every(a=>!a.animationName?.startsWith('penguin-story-'))))).toBeTruthy();
 await expect(page.locator('[data-object]')).toHaveCount(5);
 await expect(page.locator('[data-panel]')).toHaveCount(11);
 await expect(page.locator('[data-traveling-stage]')).toHaveCount(1);
});
test('capture third edition vector workshop @screenshots',async({page})=>{
 test.setTimeout(60000);
 const out=resolve('docs/screenshots/vector-workshop');await mkdir(out,{recursive:true});
 await page.emulateMedia({reducedMotion:'reduce'});
 for(const [name,width,height] of [['desktop',1280,800],['mobile',390,844]]){
  await page.setViewportSize({width,height});await page.goto(route);
  await page.evaluate(()=>document.fonts.ready);
  await expect(page.locator('[data-workshop-art]')).toHaveCount(17);
  await page.locator('[data-upper]').screenshot({path:resolve(out,name+'-objects.png'),animations:'disabled'});
  await page.locator('[data-lower]').screenshot({path:resolve(out,name+'-panels.png'),animations:'disabled'});
  await page.screenshot({path:resolve(out,name+'-full.png'),fullPage:true,animations:'disabled'});
 }
});

// Real pointer/touch events with a controlled controller clock. CSS animations
// use the browser timeline; freeze the pulse at a known point for handoffs.
async function center(page,selector){
 await page.locator(selector).evaluate(el=>{
  const grid=el.closest('[data-lower]');
  if(grid){
   // Move the document to the whole lower spread, then scroll its cards.
   // scrollIntoView on a nested card alone can center the outer document
   // on a clipped fragment of the spread, especially in landscape.
   grid.closest('.lower-page').scrollIntoView({block:'end',inline:'nearest',behavior:'instant'});
   const g=grid.getBoundingClientRect(),c=el.getBoundingClientRect();
   grid.scrollTop+=c.top-g.top-(g.height-c.height)/2;
  }else el.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'});
 });
 await page.clock.runFor(40);
}
async function tapAt(page,selector){
 const b=await page.locator(selector).boundingBox();
 expect(b).not.toBeNull();
 await page.touchscreen.tap(b.x+b.width/2,b.y+b.height/2);
}
async function stageGeometry(page,id){
 return page.evaluate(id=>{
  const stage=document.querySelector('[data-traveling-stage]'),grid=document.querySelector('[data-lower]');
  const card=grid.querySelector('[data-panel="'+id+'"]'),r=stage.getBoundingClientRect(),c=card.getBoundingClientRect(),g=grid.getBoundingClientRect(),l=card.querySelector('.label').getBoundingClientRect();
  const inside=(a,b)=>a.left>=b.left-1&&a.right<=b.right+1&&a.top>=b.top-1&&a.bottom<=b.bottom+1;
  const intersects=(a,b)=>a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top;
  const viewport={left:0,top:0,right:innerWidth,bottom:innerHeight};
  const clearance={left:c.left-g.left,right:g.right-c.right,top:c.top-g.top,bottom:g.bottom-c.bottom};
  const outlineExtent=parseFloat(getComputedStyle(card).outlineWidth)+Math.max(0,parseFloat(getComputedStyle(card).outlineOffset));
  return {id,clearance,outlineExtent,scrollTop:grid.scrollTop,scrollHeight:grid.scrollHeight,clientHeight:grid.clientHeight,
   scoped:stage.parentElement.matches('.lower-page'),stageVisible:inside(r,viewport),
   cardVisible:inside(c,viewport)&&inside(c,g),labelVisible:inside(l,viewport)&&inside(l,g),
   disjoint:!intersects(r,g),focus:document.activeElement===card,
   focusVisible:card.matches(':focus-visible'),outline:getComputedStyle(card).outlineStyle,
   focusRoom:Object.values(clearance).every(v=>v>=Math.max(3,outlineExtent)-.5),
   noOverlay:[...grid.querySelectorAll('.label')].every(el=>!intersects(r,el.getBoundingClientRect()))||!intersects(r,g),
   noTabStop:stage.inert&&stage.getAttribute('aria-hidden')==='true'&&stage.tabIndex===-1,
   pointerInert:getComputedStyle(stage).pointerEvents==='none',
   side:r.right<=g.left||g.right<=r.left};
 },id);
}
test.describe('reserved traveling workshop HUD',()=>{
 test.use({hasTouch:true});
 for(const [width,height] of [[320,568],[390,844],[568,320]]){
  test('first and last frame remain visible at '+width+'x'+height,{tag:'@fast'},async({page})=>{
   test.setTimeout(30000);
   await page.setViewportSize({width,height});
   await page.clock.install({time:new Date('2030-01-01T00:00:00Z')});
   await page.clock.pauseAt(new Date('2030-01-01T00:00:01Z'));
   await page.goto(route);
   await page.clock.runFor(40);
   const scene=page.locator('[data-third-game]'),stage=scene.locator('[data-traveling-stage]');
   await expect(scene.locator('[data-object]')).toHaveCount(5);
   await expect(scene.locator('[data-panel]')).toHaveCount(11);
   await expect(scene.locator('[data-winter-diorama]')).toHaveCount(1);
   await center(page,'[data-object="ring"]');
   await tapAt(page,'[data-object="ring"]');
   await expect(stage.locator('strong')).toHaveText('حلقهٔ سرخ');
   await expect(stage).toHaveAttribute('data-flow-destination','ring');
   await expect(stage.locator('[data-flow-result]')).toHaveText('مقصد انتخاب‌شده');
   await expect(scene.locator('[data-object="ring"] .workshop-destination-tag')).toHaveText('مقصد انتخاب‌شده');
   for(const id of ['window','rotor']){
    const selector='[data-panel="'+id+'"]';
    await center(page,selector);
    // Real keyboard navigation into the target; no synthetic activation.
    const previous=id==='window'?'[data-object="pilot"]':'[data-panel="wing"]';
    await page.locator(previous).focus();
    await page.keyboard.press('Tab');
    // Let the actual keyboard-focus handler reveal the card. Do not mask
    // a broken focus scroll by centering the target again in the test.
    await page.clock.runFor(64);
    await expect.poll(()=>stageGeometry(page,id)).toMatchObject({scoped:true,stageVisible:true,cardVisible:true,labelVisible:true,disjoint:true,focus:true,focusVisible:true,focusRoom:true,noOverlay:true,noTabStop:true,pointerInert:true,side:width===568});
    expect((await stageGeometry(page,id)).outline).not.toBe('none');
    await tapAt(page,selector);
    await expect(scene).toHaveAttribute('data-action-state','active');
    await expect(stage).toHaveAttribute('data-reaction-state','active');
    await expect(stage).toHaveAttribute('data-flow-state','active');
    await expect(stage).toHaveAttribute('data-flow-source',id);
    await expect(stage.locator('[data-flow-source-name]')).toHaveText(await scene.locator(selector).getAttribute('aria-label'));
    await expect(stage.locator('[data-flow-instruction]')).toHaveText('در حال نمایش');
    await expect(stage.locator('.travel-destination-art [data-effects] .effect')).toBeInViewport({ratio:1});
    await expect(stage.locator('[data-flow-source-art]')).toHaveAttribute('href',new RegExp('#travel-frame-'+id+'
    await expect(scene.locator('[data-effects]')).toHaveCount(1);
    expect(await stageGeometry(page,id)).toMatchObject({cardVisible:true,labelVisible:true,disjoint:true});
    await expect(scene.locator(selector)).toHaveAttribute('aria-busy','true');
    await page.clock.runFor(879);
    await expect(scene).toHaveAttribute('data-action-state','active');
    await page.clock.runFor(1);
    await expect(scene).toHaveAttribute('data-action-state','idle');
    await expect(scene.locator('.upper-page [data-effects]')).toHaveCount(1);
    await expect(scene.locator('[data-effects] > *')).toHaveCount(0);
    await expect(scene.locator('[data-object="ring"]')).toHaveAttribute('aria-pressed','true');
    await expect(stage).toHaveAttribute('data-flow-state','complete');
    await expect(stage.locator('[data-flow-instruction]')).toHaveText('نمایش انجام شد');
    await expect(stage).toHaveAttribute('data-flow-source',id);
    await expect(stage).toHaveAttribute('data-flow-destination','ring');
   }
  });
 }
 for(const fallback of [false,true]){
  test('in-flight handoff and upper resize — '+(fallback?'append fallback':'native moveBefore'),{tag:'@fast'},async({page})=>{
   test.setTimeout(30000);
   await page.setViewportSize({width:390,height:844});
   await page.addInitScript(fallback=>{
    window.__stageMoves=0;
    const native=Element.prototype.moveBefore;
    if(fallback)Object.defineProperty(Element.prototype,'moveBefore',{value:undefined,configurable:true});
    else if(native)Element.prototype.moveBefore=function(node,before){
     if(node.hasAttribute?.('data-effects'))window.__stageMoves++;
     return native.call(this,node,before);
    };
   },fallback);
   await page.clock.install({time:new Date('2030-01-01T00:00:00Z')});
   await page.clock.pauseAt(new Date('2030-01-01T00:00:01Z'));
   await page.goto(route);
   await page.clock.runFor(40);
   const scene=page.locator('[data-third-game]'),stage=scene.locator('[data-traveling-stage]');
   const ring='[data-object="ring"]',frame='[data-panel="window"]';
   expect(await page.evaluate(()=>typeof Element.prototype.moveBefore)).toBe(fallback?'undefined':'function');
   for(const selected of [true,false]){
    if(selected){await center(page,ring);await tapAt(page,ring)}
    const anchor=selected?ring:'[data-object="pilot"]';
    await center(page,frame);
    const start=await page.evaluate(()=>Date.now());
    await tapAt(page,frame);
    await expect(stage.locator('[data-effects] .effect')).toBeInViewport({ratio:1});
    await expect(stage.locator('strong')).toHaveText(selected?'حلقهٔ سرخ':'خلبان کوچک');
    await expect(stage.locator('[data-flow-result]')).toHaveText(selected?'مقصد انتخاب‌شده':'مقصد پیش‌فرض');
    await expect(stage).toHaveAttribute('data-flow-destination',selected?'ring':'pilot');
    await page.evaluate(()=>{
     const effects=document.querySelector('[data-effects]'),pulse=effects.querySelector('.pulse').getAnimations()[0];
     window.__effectNode=effects.firstElementChild;
     window.__pulse=pulse;
     pulse.pause();pulse.currentTime=300;
    });
    const check=async(location)=>{
     // Native scroll/observer callbacks are not driven by Playwright's fake
     // clock. Allow real browser delivery, advancing virtual time in bounded
     // increments while preserving the original controller deadline.
     await expect.poll(async()=>{
      await page.clock.runFor(16);
      return page.locator('[data-effects]').evaluate(el=>!!el.closest('.upper-page'));
     },{timeout:1500,intervals:[50,100,100,100]}).toBe(location==='home');
     const data=await page.evaluate(({anchor,location})=>{
      const effects=document.querySelector('[data-effects]'),pulse=effects.querySelector('.pulse').getAnimations()[0];
      const e=effects.firstElementChild.getBoundingClientRect(),a=document.querySelector(anchor).getBoundingClientRect();
      return {sameEffect:effects.firstElementChild===window.__effectNode,
       sameAnimation:pulse===window.__pulse,time:pulse.currentTime,paused:pulse.playState,
       home:!!effects.closest('.upper-page'),visible:e.top>=-1&&e.bottom<=innerHeight+1&&e.left>=-1&&e.right<=innerWidth+1,
       alignment:Math.max(Math.abs(e.left+e.width/2-a.left-a.width/2),Math.abs(e.top+e.height/2-a.top-a.height/2)),
       moves:window.__stageMoves,containers:document.querySelectorAll('[data-effects]').length};
     },{anchor,location});
     expect(data).toMatchObject({sameEffect:true,paused:'paused',home:location==='home',visible:true,containers:1});
     expect(data.time).toBeCloseTo(300,0);
     if(!fallback)expect(data.sameAnimation).toBeTruthy();
     if(location==='home')expect(data.alignment).toBeLessThan(2);
     return data;
    };
    await center(page,anchor);
    const first=await check('home');
    await page.setViewportSize({width:320,height:568});
    await center(page,anchor);
    const resized=await check('home');
    expect(resized.moves).toBe(first.moves);
    await center(page,frame);
    const second=await check('travel');
    if(!fallback)expect(second.moves).toBeGreaterThan(first.moves);
    await expect(scene.locator(anchor)).toHaveAttribute('aria-pressed',String(selected));
    // Account for actual virtual time spent settling geometry. The original
    // 880ms deadline must still hold regardless of how many moves occurred.
    const elapsed=await page.evaluate(start=>Date.now()-start,start);
    expect(elapsed).toBeLessThan(880);
    await page.clock.runFor(879-elapsed);
    await expect(scene).toHaveAttribute('data-action-state','active');
    await page.clock.runFor(1);
    await expect(scene).toHaveAttribute('data-action-state','idle');
    await expect(scene.locator('.upper-page [data-effects]')).toHaveCount(1);
    await expect(scene.locator('[data-effects] > *')).toHaveCount(0);
    await expect(scene.locator('[aria-busy="true"]')).toHaveCount(0);
    if(selected){await center(page,ring);await tapAt(page,ring)}
   }
   await page.emulateMedia({reducedMotion:'reduce'});
   await center(page,frame);
   await tapAt(page,frame);
   await expect(stage.locator('[data-effects] .pulse')).toHaveCSS('animation-name','none');
   await expect(stage.locator('[data-effects] .effect')).toBeInViewport({ratio:1});
   await page.clock.runFor(179);
   await expect(scene).toHaveAttribute('data-action-state','active');
   await page.clock.runFor(1);
   await expect(scene).toHaveAttribute('data-action-state','idle');
   await expect(scene.locator('.upper-page [data-effects] > *')).toHaveCount(0);
  });
 }
});
));
    expect(await stage.locator('[data-flow-source-art]').evaluate(el=>el.getBBox().width)).toBeGreaterThan(0);
    expect(await scene.locator('svg[id^="travel-frame-"]').count()).toBe(11);
    await expect(scene.locator('[role="status"]')).toHaveCount(1);
    await expect(scene.locator('[data-effects]')).toHaveCount(1);
    expect(await stageGeometry(page,id)).toMatchObject({cardVisible:true,labelVisible:true,disjoint:true});
    await expect(scene.locator(selector)).toHaveAttribute('aria-busy','true');
    await page.clock.runFor(879);
    await expect(scene).toHaveAttribute('data-action-state','active');
    await page.clock.runFor(1);
    await expect(scene).toHaveAttribute('data-action-state','idle');
    await expect(scene.locator('.upper-page [data-effects]')).toHaveCount(1);
    await expect(scene.locator('[data-effects] > *')).toHaveCount(0);
    await expect(scene.locator('[data-object="ring"]')).toHaveAttribute('aria-pressed','true');
    await expect(stage).toHaveAttribute('data-flow-state','complete');
    await expect(stage.locator('[data-flow-instruction]')).toHaveText('نمایش انجام شد');
    await expect(stage).toHaveAttribute('data-flow-source',id);
    await expect(stage).toHaveAttribute('data-flow-destination','ring');
   }
  });
 }
 for(const fallback of [false,true]){
  test('in-flight handoff and upper resize — '+(fallback?'append fallback':'native moveBefore'),{tag:'@fast'},async({page})=>{
   test.setTimeout(30000);
   await page.setViewportSize({width:390,height:844});
   await page.addInitScript(fallback=>{
    window.__stageMoves=0;
    const native=Element.prototype.moveBefore;
    if(fallback)Object.defineProperty(Element.prototype,'moveBefore',{value:undefined,configurable:true});
    else if(native)Element.prototype.moveBefore=function(node,before){
     if(node.hasAttribute?.('data-effects'))window.__stageMoves++;
     return native.call(this,node,before);
    };
   },fallback);
   await page.clock.install({time:new Date('2030-01-01T00:00:00Z')});
   await page.clock.pauseAt(new Date('2030-01-01T00:00:01Z'));
   await page.goto(route);
   await page.clock.runFor(40);
   const scene=page.locator('[data-third-game]'),stage=scene.locator('[data-traveling-stage]');
   const ring='[data-object="ring"]',frame='[data-panel="window"]';
   expect(await page.evaluate(()=>typeof Element.prototype.moveBefore)).toBe(fallback?'undefined':'function');
   for(const selected of [true,false]){
    if(selected){await center(page,ring);await tapAt(page,ring)}
    const anchor=selected?ring:'[data-object="pilot"]';
    await center(page,frame);
    const start=await page.evaluate(()=>Date.now());
    await tapAt(page,frame);
    await expect(stage.locator('[data-effects] .effect')).toBeInViewport({ratio:1});
    await expect(stage.locator('strong')).toHaveText(selected?'حلقهٔ سرخ':'خلبان کوچک');
    await expect(stage.locator('[data-flow-result]')).toHaveText(selected?'مقصد انتخاب‌شده':'مقصد پیش‌فرض');
    await expect(stage).toHaveAttribute('data-flow-destination',selected?'ring':'pilot');
    await page.evaluate(()=>{
     const effects=document.querySelector('[data-effects]'),pulse=effects.querySelector('.pulse').getAnimations()[0];
     window.__effectNode=effects.firstElementChild;
     window.__pulse=pulse;
     pulse.pause();pulse.currentTime=300;
    });
    const check=async(location)=>{
     // Native scroll/observer callbacks are not driven by Playwright's fake
     // clock. Allow real browser delivery, advancing virtual time in bounded
     // increments while preserving the original controller deadline.
     await expect.poll(async()=>{
      await page.clock.runFor(16);
      return page.locator('[data-effects]').evaluate(el=>!!el.closest('.upper-page'));
     },{timeout:1500,intervals:[50,100,100,100]}).toBe(location==='home');
     const data=await page.evaluate(({anchor,location})=>{
      const effects=document.querySelector('[data-effects]'),pulse=effects.querySelector('.pulse').getAnimations()[0];
      const e=effects.firstElementChild.getBoundingClientRect(),a=document.querySelector(anchor).getBoundingClientRect();
      return {sameEffect:effects.firstElementChild===window.__effectNode,
       sameAnimation:pulse===window.__pulse,time:pulse.currentTime,paused:pulse.playState,
       home:!!effects.closest('.upper-page'),visible:e.top>=-1&&e.bottom<=innerHeight+1&&e.left>=-1&&e.right<=innerWidth+1,
       alignment:Math.max(Math.abs(e.left+e.width/2-a.left-a.width/2),Math.abs(e.top+e.height/2-a.top-a.height/2)),
       moves:window.__stageMoves,containers:document.querySelectorAll('[data-effects]').length};
     },{anchor,location});
     expect(data).toMatchObject({sameEffect:true,paused:'paused',home:location==='home',visible:true,containers:1});
     expect(data.time).toBeCloseTo(300,0);
     if(!fallback)expect(data.sameAnimation).toBeTruthy();
     if(location==='home')expect(data.alignment).toBeLessThan(2);
     return data;
    };
    await center(page,anchor);
    const first=await check('home');
    await page.setViewportSize({width:320,height:568});
    await center(page,anchor);
    const resized=await check('home');
    expect(resized.moves).toBe(first.moves);
    await center(page,frame);
    const second=await check('travel');
    if(!fallback)expect(second.moves).toBeGreaterThan(first.moves);
    await expect(scene.locator(anchor)).toHaveAttribute('aria-pressed',String(selected));
    // Account for actual virtual time spent settling geometry. The original
    // 880ms deadline must still hold regardless of how many moves occurred.
    const elapsed=await page.evaluate(start=>Date.now()-start,start);
    expect(elapsed).toBeLessThan(880);
    await page.clock.runFor(879-elapsed);
    await expect(scene).toHaveAttribute('data-action-state','active');
    await page.clock.runFor(1);
    await expect(scene).toHaveAttribute('data-action-state','idle');
    await expect(scene.locator('.upper-page [data-effects]')).toHaveCount(1);
    await expect(scene.locator('[data-effects] > *')).toHaveCount(0);
    await expect(scene.locator('[aria-busy="true"]')).toHaveCount(0);
    if(selected){await center(page,ring);await tapAt(page,ring)}
   }
   await page.emulateMedia({reducedMotion:'reduce'});
   await center(page,frame);
   await tapAt(page,frame);
   await expect(stage.locator('[data-effects] .pulse')).toHaveCSS('animation-name','none');
   await expect(stage.locator('[data-effects] .effect')).toBeInViewport({ratio:1});
   await page.clock.runFor(179);
   await expect(scene).toHaveAttribute('data-action-state','active');
   await page.clock.runFor(1);
   await expect(scene).toHaveAttribute('data-action-state','idle');
   await expect(scene.locator('.upper-page [data-effects] > *')).toHaveCount(0);
  });
 }
});
