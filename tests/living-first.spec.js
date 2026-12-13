const {test,expect}=require('@playwright/test');
const {mkdir}=require('node:fs/promises');
const {resolve}=require('node:path');
const route='./illustrated/first/',root='[data-game-scene]';
async function expectSceneryCounts(scene,counts){
 await expect.poll(()=>scene.evaluate((el,checks)=>checks.map(([selector])=>el.querySelectorAll(selector).length),counts),{message:'Scenery counts: '+counts.map(([s])=>s).join(', ')}).toEqual(counts.map(([,count])=>count));
}
async function expectDecorativeGroups(scene,selectors){
 const failures=await scene.evaluate((el,checks)=>checks.flatMap(selector=>{
  const nodes=[...el.querySelectorAll(selector)];
  if(!nodes.length)return [selector+': missing'];
  return nodes.flatMap((node,i)=>node.getAttribute('aria-hidden')==='true'&&getComputedStyle(node).pointerEvents==='none'?[]:[selector+'['+i+']: expected aria-hidden and pointer-events none']);
 }),selectors);
 expect(failures,'Decorative SVG groups remain non-interactive').toEqual([]);
}
test('HUD selection does not start a display, flags and ten tools remain visible', {tag:'@fast'}, async ({page})=>{
 await page.goto(route);
 await expect(page.locator('[data-hud]')).toBeVisible();
 await expect(page.locator('[data-results]')).toBeVisible();
 await expect(page.locator('[data-tool-id]')).toHaveCount(10);
 await expect(page.locator('[data-territory-id]')).toHaveCount(4);
 await expect(page.locator('[data-source-platform]')).toHaveAttribute('data-flag','ir');
 await expect(page.locator('[data-landmark][data-flag="us"]')).toHaveCount(2);
 await expect(page.locator('[data-landmark][data-flag="il"]')).toHaveCount(2);
 await page.locator('[data-tool-id="tool-08"]').click();
 await expect(page.locator(root)).toHaveAttribute('data-action-state','idle');
 await expect(page.locator('[data-flight]')).toHaveAttribute('visibility','hidden');
 // Additive scenery: every original tree, cottage, butterfly and boat
 // remains present; only the local decorative parts acquire motion.
 const scene=page.locator('[data-living-scene]');
 await expect(scene.locator('[data-vector-scenery]')).toHaveCount(9);
 await expect(scene.locator('[data-vector-tree]')).toHaveCount(21);
 await expect(scene.locator('[data-vector-house]')).toHaveCount(4);
 const coastal=[['bird-wings',3],['bird-body',3],['roof-tiles',4],['door-carving',4],['cottage-details',4],['lantern-glass',1],['lighthouse-masonry',1],['dock-grain',1],['sea-foam',1]].map(([name,count])=>['[data-coastal-'+name+']',count]);
 await expectSceneryCounts(scene,coastal);
 await expectDecorativeGroups(scene,coastal.map(([selector])=>selector));
 await expect(scene.locator('.coastal-window-light')).toHaveCount(8);
 await expect(scene.locator('.coastal-foam-ribbon')).toHaveCount(18);
 expect(await scene.evaluate(el=>[...el.querySelectorAll('[fill^="url(#g1-coast-"]')].every(n=>document.getElementById(n.getAttribute('fill').slice(5,-1))))).toBeTruthy();
 await expect(scene.locator('[data-butterfly]')).toHaveCount(3);
 await expect(scene.locator('[data-canopy-lights]')).toHaveCount(21);
 await expect(scene.locator('.landscape-leaf-light')).toHaveCount(63);
 await expect(scene.locator('[data-landscape-sails]')).toHaveCount(1);
 await expect(scene.locator('[data-landscape-sails] .landscape-sail-billow > path')).toHaveCount(3);
 await expect(scene.locator('[data-boat-glass] .landscape-boat-glint')).toHaveCount(3);
 await expect(scene.locator('[data-harbour-polish] circle')).toHaveCount(7);
 await expectSceneryCounts(scene,[['[data-nature-butterfly]',3],['[data-nature-wing-cells]',3],['[data-nature-butterfly-face]',3],['.nature-wing-satin',6],['[data-nature-sun-corona]',1],['[data-nature-sun-face]',1],['[data-nature-foliage]',21],['[data-nature-foliage] .nature-canopy-satin > g',189],['[data-nature-bark]',21],['[data-nature-petal-layers]',9],['[data-nature-petal-layers] .nature-petal-light > g',45],['[data-nature-flower-center]',9],['[data-nature-meadow-leaves]',9],['[data-nature-cloud-depth]',1]]);
 expect(new Set(await scene.locator('[data-nature-butterfly]').evaluateAll(nodes=>nodes.map(el=>el.dataset.natureButterfly))).size).toBe(3);
 await expectDecorativeGroups(scene,['[data-nature-butterfly-face]','[data-nature-wing-cells]','[data-nature-sun-corona]','[data-nature-foliage]','[data-nature-bark]','[data-nature-petal-layers]','[data-nature-cloud-depth]']);
 const paint=await scene.evaluate(el=>{
  const ids=[...el.querySelectorAll('[id^="g1-nature-"]')].map(n=>n.id);
  const uses=[...el.querySelectorAll('[fill^="url(#g1-nature-"]')].map(n=>n.getAttribute('fill').slice(5,-1));
  return {unique:ids.length===new Set(ids).size,missing:uses.filter(id=>!document.getElementById(id)),count:uses.length};
 });
 expect(paint.unique).toBeTruthy();expect(paint.missing).toEqual([]);expect(paint.count).toBeGreaterThan(200);
 await expectDecorativeGroups(scene,['[data-canopy-lights]','[data-landscape-sails]','[data-boat-glass]','[data-harbour-polish]']);
 await expect(page.locator(root)).toHaveAttribute('data-action-state','idle');
});

test('scenery animations preserve local pivots, pause and reduced-motion visibility', {tag:'@fast'}, async ({page})=>{
 // This independent rendering contract samples 15 animations. Keep the
 // default timeout for the HUD and other fast tests; allow headroom here.
 test.setTimeout(30000);
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.goto(route);
 await expect(page.locator('[data-tool-id]')).toHaveCount(10);
 await page.locator('[data-tool-id="tool-08"]').click();
 const scene=page.locator('[data-living-scene]');
 await expect(scene.locator('[data-coastal-sea-foam]')).toHaveCount(1);
 const motions=[
  ['.landscape-leaf-light','landscape-leaf-glimmer','opacity',1],
  ['.landscape-sail-billow','landscape-cloth-billow','transform',1],
  ['.landscape-boat-glint','landscape-leaf-glimmer','opacity',1],
  ['.landscape-buoy-ripples','landscape-ripples','transform',.6],
  ['.nature-sun-rays','nature-corona-turn','transform',.25],
  ['.nature-wing-satin','nature-material-glow','opacity',1],
  ['.nature-canopy-satin','nature-material-glow','opacity',1],
  ['.nature-petal-light','nature-material-glow','opacity',1],
  ['.nature-cloud-satin','nature-material-glow','opacity',1],
  ['.coastal-bird-feather','coastal-painted-shine','opacity',1],
  ['.coastal-roof-light','coastal-painted-shine','opacity',1],
  ['.coastal-window-light','coastal-painted-shine','opacity',1],
  ['.coastal-lantern-light','coastal-painted-shine','opacity',1],
  ['.coastal-dock-light','coastal-painted-shine','opacity',1],
  ['.coastal-foam-ribbon','coastal-foam-drift','transform',1]
 ];
 const selectors=motions.map(([selector])=>selector);
 async function expectMotionStyles(property,expected){
  await expect.poll(()=>scene.evaluate((el,{selectors,property})=>selectors.map(s=>{
   const part=el.querySelector(s);
   return part?getComputedStyle(part)[property]:null;
  }),{selectors,property}),{message:'Scenery '+property+': '+selectors.join(', ')}).toEqual(expected);
 }
 await test.step('sample all 15 local animation contracts',async()=>{
  await expectMotionStyles('animationName',motions.map(([,name])=>name));
  const samples=await scene.evaluate((el,checks)=>checks.map(([selector,name,property,fraction])=>{
   const part=el.querySelector(selector);
   const animation=part.getAnimations().find(x=>x.animationName===name);
   if(!animation)return {selector,missing:true};
   const timing=animation.effect.getTiming();
   const placement=()=>{const m=part.parentElement.getCTM();return [m.a,m.b,m.c,m.d,m.e,m.f]};
   animation.pause();
   try{
    animation.currentTime=timing.delay;
    const before=placement(),start=getComputedStyle(part)[property];
    animation.currentTime=timing.delay+timing.duration*fraction;
    const after=placement(),end=getComputedStyle(part)[property];
    return {selector,before,after,start,end};
   }finally{animation.play()}
  }),motions);
  for(const sample of samples){
   expect(sample.missing,sample.selector+' animation missing').not.toBe(true);
   expect(sample.before,sample.selector+' stationary parent matrix').toEqual(sample.after);
   expect(sample.start,sample.selector+' animated property changes').not.toBe(sample.end);
  }
 });
 await test.step('ambient pause and resume',async()=>{
  await page.locator('[data-pause]').click();
  await expectMotionStyles('animationPlayState',motions.map(()=> 'paused'));
  await page.locator('[data-pause]').click();
  await expectMotionStyles('animationPlayState',motions.map(()=> 'running'));
 });
 await test.step('reduced motion retains every sampled illustration',async()=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  await expectMotionStyles('animationName',motions.map(()=> 'none'));
  for(const selector of selectors)await expect(scene.locator(selector).first()).toBeVisible();
 });
 await expect(page.locator(root)).toHaveAttribute('data-action-state','idle');
});
for(const width of [320,390,768,1280]){
 test('all ten tools preserve the selected artwork and complete with reduced motion at '+width, {tag:width===390?['@fast']:[]}, async ({page})=>{
  test.setTimeout(30000);await page.setViewportSize({width,height:800});await page.emulateMedia({reducedMotion:'reduce'});await page.goto(route);
  // CSS URL tokens in custom properties resolve in the consuming stylesheet.
  // This route's stylesheet lives two levels below public/, unlike production.css.
  const frame=await page.locator('.edition-heading').evaluate(async el=>{
   const expected=new URL('../../assets/production/frame-purple.webp',document.baseURI).href;
   const source=getComputedStyle(el).borderImageSource;
   const actual=source.match(/^url\(["']?(.*?)["']?\)$/)?.[1];
   const image=new Image();image.src=actual;await image.decode();
   return {actual,expected,width:image.naturalWidth,height:image.naturalHeight};
  });
  expect(frame.actual).toBe(frame.expected);
  expect(frame.width).toBeGreaterThan(0);
  expect(frame.height).toBeGreaterThan(0);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBeTruthy();
  for(const tool of await page.locator('[data-tool-id]').all()){
   await tool.click();
   await expect(tool.locator('[data-tool-svg]')).toHaveCount(1);
   await expect(tool.locator('image,foreignObject')).toHaveCount(0);
   const art=await tool.locator('.tool-art').innerHTML();
   expect(await page.locator('[data-source-art]').innerHTML()).toBe(art);
   await page.locator('[data-start]').click();
   expect(await page.locator('[data-flight-art]').innerHTML()).toBe(art);
   await expect(page.locator('[data-source-art] image,[data-flight-art] image,[data-source-art] foreignObject,[data-flight-art] foreignObject')).toHaveCount(0);
   await expect(page.locator(root)).toHaveAttribute('data-action-state','idle');
   await expect(page.locator('[data-flight]')).toHaveAttribute('visibility','hidden');
   await expect(page.locator('[data-flight-art]')).toHaveAttribute('transform','translate(-44 -44) scale(1.1)');
   await expect(page.locator('[data-arrival] > *,[data-trail] > *')).toHaveCount(0);
  }
 });
}
test('visible object moves, action is locked and reset clears all transient layers', {tag:'@fast'}, async ({page})=>{
 await page.goto(route);
 await page.locator('[data-start]').click();
 await expect(page.locator('[data-flight]')).toHaveAttribute('visibility','visible');
 const flight=page.locator('[data-flight]');
 const a=await flight.getAttribute('transform');
 await expect.poll(()=>flight.getAttribute('transform')).not.toBe(a);
 await expect(page.locator('[data-start]')).toBeDisabled();
 await page.locator('[data-reset]').click();
 await expect(page.locator(root)).toHaveAttribute('data-action-state','idle');
 await expect(flight).toHaveAttribute('visibility','hidden');
 await expect(page.locator('[data-arrival] > *,[data-trail] > *')).toHaveCount(0);
 await expect(page.locator('[data-source-art]')).toHaveAttribute('visibility','visible');
 // Check the existing rocket illustrations in the actual first illustrated
 // edition (not the separate sea-picture demonstration).
 for(const id of ['tool-06','tool-07']){
  await page.locator('[data-tool-id="'+id+'"]').click();
  const selected=await page.locator('[data-tool-id="'+id+'"] .tool-art').innerHTML();
  const samples=await page.locator('[data-start]').evaluate(async el=>{
   const game=el.closest('[data-game-scene]');
   const flight=game.querySelector('[data-flight]'),art=game.querySelector('[data-flight-art]');
   const progress=game.querySelector('[data-progress]');
   const landmark=game.querySelector('[data-selection]');
   const destination=landmark.transform.baseVal.getItem(0).matrix;
   const point=()=>{
    const m=flight.transform.baseVal.getItem(0).matrix;
    const a=art.transform.baseVal.getItem(0).matrix;
    return {x:m.e,y:m.f,angle:Math.atan2(a.b,a.a),t:parseFloat(progress.style.width)/80};
   };
   el.click();
   const start=point(),initial=performance.now();
   const intermediate=await new Promise((resolve,reject)=>{
    function frame(){
     if(game.dataset.actionState!=='active'||performance.now()-initial>4000){
      reject(new Error('Missing intermediate animation sample'));return;
     }
     const p=point();
     if(p.t>=.42&&p.t<=.85){resolve(p);return;}
     requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
   });
   return {start,intermediate,destination:{x:destination.e,y:destination.f}};
  });
  const {start,intermediate,destination}=samples;
  const linearY=start.y+(destination.y-start.y)*intermediate.t;
  expect(intermediate.y).toBeLessThan(linearY-15);
  expect(Math.abs(intermediate.angle-start.angle)).toBeGreaterThan(.1);
  expect(await page.locator('[data-flight-art]').innerHTML()).toBe(selected);
  await expect(page.locator('[data-start]')).toBeDisabled();
  await page.locator('[data-reset]').click();
  await expect(flight).toHaveAttribute('visibility','hidden');
  await expect(page.locator('[data-flight-art]')).toHaveAttribute('transform','translate(-44 -44) scale(1.1)');
  await expect(page.locator('[data-arrival] > *,[data-trail] > *')).toHaveCount(0);
 }
});
test('all vector objects have shared paint definitions and independently animated local parts',async({page})=>{
 await page.goto(route);
 await expect(page.locator('[data-tool-bar] [data-tool-svg]')).toHaveCount(10);
 const check=await page.evaluate(()=>{
  const ids=[...document.querySelectorAll('[id^="g1-tool-"]')].map(e=>e.id);
  const objects=[...document.querySelectorAll('[data-tool-bar] [data-tool-svg]')];
  const refs=objects.flatMap(el=>[...el.querySelectorAll('[fill],[stroke]')].flatMap(n=>[n.getAttribute('fill'),n.getAttribute('stroke')].filter(v=>v?.startsWith('url(#')).map(v=>v.slice(5,-1))));
  return {unique:new Set(ids).size===ids.length,missing:refs.filter(id=>!document.getElementById(id)),count:new Set(objects.map(e=>e.dataset.toolSvg)).size,bitmaps:document.querySelectorAll('[data-tool-bar] image,[data-tool-bar] foreignObject').length};
 });
 expect(check).toEqual({unique:true,missing:[],count:10,bitmaps:0});
 const actual=await page.locator('[data-tool-bar] [data-tool-svg]').evaluateAll(els=>els.map(e=>e.dataset.toolSvg));
 expect(actual).toEqual(['delta','long-wing','twin-boom','quadcopter','flying-wing','cartoon-rocket','space-rocket','jet','iran-flag','helicopter']);
 expect(await page.locator('[data-tool-bar] button span').allTextContents()).toEqual(['پهپاد بال‌دلتا','پهپاد بال‌بلند','پهپاد دوموتوره','پهپاد چهارملخه','پهپاد بال‌پرنده','موشک کارتونی','موشک فضایی','هواپیمای جت','پرچم ایران','بالگرد']);
 await expect(page.locator('[data-tool-id="tool-03"] .vector-propeller')).toHaveCount(2);
 await expect(page.locator('[data-tool-id="tool-04"] .vector-rotor')).toHaveCount(4);
 await expect(page.locator('[data-tool-id="tool-10"] .vector-rotor')).toHaveCount(2);
 await page.locator('[data-tool-id="tool-04"]').click();
 const wheel=page.locator('[data-tool-id="tool-04"] .vector-rotor').first();
 await expect(wheel).toHaveCSS('animation-name','living-spin');
 const pivot=await wheel.evaluate(el=>{
  const animation=el.getAnimations()[0];animation.pause();
  const center=()=>new DOMPoint(0,0).matrixTransform(el.getScreenCTM());
  animation.currentTime=0;const a=center(),first=getComputedStyle(el).transform;
  animation.currentTime=250;const b=center(),second=getComputedStyle(el).transform;
  animation.play();return {distance:Math.hypot(a.x-b.x,a.y-b.y),changed:first!==second};
 });
 expect(pivot.changed).toBeTruthy();expect(pivot.distance).toBeLessThan(.5);
 await page.emulateMedia({reducedMotion:'reduce'});
 await expect(wheel).toHaveCSS('animation-name','none');
});
for(const width of [320,1280]){
 test('all living scenery is visible native SVG with no bitmap requests at '+width,async({page})=>{
  await page.setViewportSize({width,height:800});
  const requests=[];page.on('request',req=>requests.push(req.url()));
  await page.goto(route);
  const scene=page.locator('[data-living-scene]');
  const names=['forest-left','forest-center','forest-right','tree-cluster','tree-cluster','village','lighthouse','harbour','boat'];
  await expect(scene.locator('[data-vector-scenery]')).toHaveCount(names.length);
  expect(await scene.locator('[data-vector-scenery]').evaluateAll(els=>els.map(e=>e.dataset.vectorScenery))).toEqual(names);
  for(const item of await scene.locator('[data-vector-scenery]').all()){
   await expect(item).toBeVisible();
   const box=await item.boundingBox();expect(box.width).toBeGreaterThan(5);expect(box.height).toBeGreaterThan(5);
   await expect(item).toHaveCSS('pointer-events','none');
  }
  await expect(scene.locator('[data-vector-house]')).toHaveCount(4);
  await expect(scene.locator('[data-vector-tree]')).toHaveCount(21);
  await expect(scene.locator('.vector-lighthouse-beam')).toHaveCount(1);
  await expect(scene.locator('.vector-boat-body')).toHaveCount(1);
  await expect(scene.locator('image,foreignObject')).toHaveCount(0);
  expect(requests.filter(url=>/\/assets\/production\/(scenery|stickers|objects|parts)\.webp(?:\?|$)/.test(url))).toEqual([]);
  const references=await scene.evaluate(el=>{
   const ids=[...el.querySelectorAll('[id^="g1-scene-"]')].map(e=>e.id);
   const refs=[...el.querySelectorAll('[data-vector-scenery] [fill],[data-vector-scenery] [stroke]')].flatMap(n=>[n.getAttribute('fill'),n.getAttribute('stroke')].filter(v=>v?.startsWith('url(#g1-scene-')).map(v=>v.slice(5,-1)));
   return {unique:ids.length===new Set(ids).size,count:refs.length,missing:refs.filter(id=>!document.getElementById(id))};
  });
  expect(references.unique).toBeTruthy();expect(references.count).toBeGreaterThan(25);expect(references.missing).toEqual([]);
 });
}
test('scenery effects have fixed pivots and obey pause, resume and reduced motion',async({page})=>{
 await page.goto(route);
 const scene=page.locator('[data-living-scene]');
 const selectors=['.vector-tree-sway','.vector-window-glow','.vector-chimney-smoke','.vector-lighthouse-beam','.vector-wake','.vector-buoy','.vector-sail-flag','.ambient-boat'];
 const parts=selectors.map(s=>scene.locator(s).first());
 for(const part of parts){await expect(part).toBeVisible();await expect(part).not.toHaveCSS('animation-name','none');}
 const beam=scene.locator('.vector-lighthouse-beam');
 const pivot=await beam.evaluate(el=>{
  const animation=el.getAnimations()[0];animation.pause();
  const point=()=>new DOMPoint(0,0).matrixTransform(el.getScreenCTM());
  animation.currentTime=0;const a=point(),first=getComputedStyle(el).transform;
  animation.currentTime=2000;const b=point(),second=getComputedStyle(el).transform;
  animation.play();return {distance:Math.hypot(a.x-b.x,a.y-b.y),changed:first!==second};
 });
 expect(pivot.changed).toBeTruthy();expect(pivot.distance).toBeLessThan(.5);
 await page.locator('[data-pause]').click();
 for(const part of parts)await expect(part).toHaveCSS('animation-play-state','paused');
 await page.locator('[data-pause]').click();
 for(const part of parts)await expect(part).toHaveCSS('animation-play-state','running');
 await page.emulateMedia({reducedMotion:'reduce'});
 for(const part of parts)await expect(part).toHaveCSS('animation-name','none');
 await expect(scene.locator('[data-vector-scenery]')).toHaveCount(9);
});
test('cartoon landmark result begins only on arrival and remains until replay or reset',async({page})=>{
 test.setTimeout(30000);
 await page.goto(route);
 const scene=page.locator('[data-living-scene]');
 const castle=scene.locator('[data-landmark="territory-east"]');
 const intact=castle.locator('[data-castle-intact]'),rubble=castle.locator('[data-castle-collapse]'),flames=castle.locator('[data-flag-flames]');
 await expect(scene.locator('[data-landmark-state="intact"]')).toHaveCount(4);
 await expect(rubble).toBeHidden();await expect(flames).toBeHidden();
 await page.locator('[data-start]').click();
 await expect(page.locator(root)).toHaveAttribute('data-action-state','active');
 await expect(castle).toHaveAttribute('data-landmark-state','intact');
 await expect(flames).toBeHidden();
 await expect(page.locator(root)).toHaveAttribute('data-action-state','resolving',{timeout:6000});
 await expect(castle).toHaveAttribute('data-landmark-state','collapsing');
 await expect(rubble).toBeVisible();await expect(flames).toBeVisible();
 await expect(castle.locator('.castle-fallen-block').first()).toHaveCSS('animation-name','castle-block-tumble');
 await expect(page.locator(root)).toHaveAttribute('data-action-state','idle',{timeout:6000});
 await expect(castle).toHaveAttribute('data-landmark-state','collapsed');
 await expect(intact).toBeHidden();await expect(rubble).toBeVisible();await expect(flames).toBeVisible();
 await expect(scene.locator('[data-landmark-state="intact"]')).toHaveCount(3);
 await expect(scene.locator('[data-source-platform] [data-flag-flames]')).toHaveCount(0);
 await expect(scene.locator('[data-trail] > *,[data-arrival] > *')).toHaveCount(0);
 await expect(page.locator('[data-start]')).toBeEnabled();
 await page.locator('[data-pause]').click();
 await expect(castle.locator('.castle-flames')).toHaveCSS('animation-play-state','paused');
 await page.locator('[data-pause]').click();
 await expect(castle.locator('.castle-flames')).toHaveCSS('animation-play-state','running');
 await page.locator('[data-replay]').click();
 await expect(castle).toHaveAttribute('data-landmark-state','intact');
 await expect(flames).toBeHidden();
 await expect(page.locator(root)).toHaveAttribute('data-action-state','resolving',{timeout:6000});
 await page.locator('[data-reset]').click();
 await expect(page.locator(root)).toHaveAttribute('data-action-state','idle');
 await expect(scene.locator('[data-landmark-state="intact"]')).toHaveCount(4);
 await expect(scene.locator('[data-flag-flames][visibility="visible"]')).toHaveCount(0);
 await expect(scene.locator('[data-castle-collapse][visibility="visible"]')).toHaveCount(0);
 await expect(scene.locator('[data-flight]')).toHaveAttribute('visibility','hidden');
});
test('all four fictional landmarks support static result with reduced motion and clean reset', {tag:'@fast'}, async ({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto(route);
 const scene=page.locator('[data-living-scene]');
 for(const id of ['territory-west-01','territory-west-02','territory-center','territory-east']){
  await page.locator('[data-territory-id="'+id+'"]').click();
  await page.locator('[data-start]').click();
  const castle=scene.locator('[data-landmark="'+id+'"]');
  await expect(page.locator(root)).toHaveAttribute('data-action-state','idle');
  await expect(castle).toHaveAttribute('data-landmark-state','collapsed');
  await expect(scene.locator('[data-landmark-state="collapsed"]')).toHaveCount(1);
  await expect(castle.locator('[data-flag-flames]')).toBeVisible();
  await expect(castle.locator('.castle-flames')).toHaveCSS('animation-name','none');
  await expect(castle.locator('.castle-fallen-block').first()).toHaveCSS('animation-name','none');
  await expect(castle.locator('[data-landmark-flag]')).not.toHaveCSS('transform','none');
 }
 await page.locator('[data-reset]').click();
 await expect(scene.locator('[data-landmark-state="intact"]')).toHaveCount(4);
 await expect(scene.locator('[data-flag-flames][visibility="visible"]')).toHaveCount(0);
});
test('living first screenshots @screenshots',async({page})=>{
 test.setTimeout(60000);
 const out=resolve('docs/screenshots/living-first');await mkdir(out,{recursive:true});
 for(const [name,width,height] of [['desktop',1280,800],['mobile',390,844]]){
  await page.setViewportSize({width,height});await page.goto(route);
  await page.evaluate(()=>document.fonts.ready);
  await page.locator('[data-production-art] image').evaluateAll(async images=>{for(const url of new Set(images.map(el=>el.getAttribute('href')))){const image=new Image();image.src=url;await image.decode()}});
  await page.screenshot({path:resolve(out,name+'-idle.png'),fullPage:true,animations:'disabled'});
  await page.locator('[data-living-scene]').screenshot({path:resolve(out,name+'-vector-scenery.png'),animations:'disabled'});
  await page.locator('[data-tool-bar]').screenshot({path:resolve(out,name+'-aircraft-catalogue.png'),animations:'disabled'});
  await page.locator('[data-start]').click();
  // The full-motion scene needs scheduling headroom on shared CI runners.
  await expect(page.locator(root)).toHaveAttribute('data-action-state','resolving',{timeout:6000});
  await page.screenshot({path:resolve(out,name+'-result.png'),fullPage:true,animations:'disabled'});
  await expect(page.locator(root)).toHaveAttribute('data-action-state','idle',{timeout:6000});
  await page.locator('[data-living-scene]').screenshot({path:resolve(out,name+'-castle-result.png'),animations:'disabled'});
 }
});
