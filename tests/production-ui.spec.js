const {expectVectorMaritime}=require('./helpers/vector-maritime');
const { test, expect } = require('@playwright/test');
const { mkdir } = require('node:fs/promises');
const { resolve } = require('node:path');
const routes=[['first','[data-game-scene]'],['second','[data-new-game]'],['third','[data-third-game]']];

test('collection uses three native vector previews without adding focus stops',async({page})=>{
  await page.setViewportSize({width:320,height:568});
  await page.goto('./collection/');
  await expect(page.locator('body')).toHaveAttribute('data-gallery','vector');
  await expect(page.locator('.drawing-cover img')).toHaveCount(3);
  await expect(page.locator('.notebook-emblem')).toBeVisible();
  await expect(page.locator('[data-production-art],.production-ornament')).toHaveCount(0);
  await expect(page.getByRole('link')).toHaveCount(7);
  await expect(page.locator('.edition-first')).toHaveCSS('border-image-source','none');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBeTruthy();
});
for(const viewport of [{width:320,height:568},{width:1280,height:800}]){
 test('actual notebook frames, ornaments, native artwork and controls at '+viewport.width,async({page})=>{
   test.setTimeout(30000);
   await page.setViewportSize(viewport);
   const failures=[];page.on('pageerror',e=>failures.push(e.message));page.on('requestfailed',r=>failures.push(r.url()));
   for(const [id,scene] of routes){
     await page.goto('./illustrated/'+id+'/');
     await expect(page.locator('body')).toHaveAttribute('data-production-ui','true');
     await expect(page.locator(scene)).toBeVisible();
     await expect(page.locator('.edition-heading .production-corner-left')).toBeVisible();
     const theme={first:'purple',second:'green',third:'orange'}[id];
     await expect(page.locator('.edition-heading')).toHaveCSS('border-image-source',new RegExp('frame-'+theme+'\\.webp'));
     expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBeTruthy();
     const loaded=await page.locator('[data-production-art] image').evaluateAll(async images=>{
       const urls=[...new Set(images.map(el=>el.getAttribute('href')))];
       await Promise.all(urls.map(async url=>{const img=new Image();img.src=url;await img.decode()}));return urls;
     });
     if(id==='first'){
       // Only the notebook ornaments retain their original image atlas.
       // The entire living landscape is now authored SVG.
       expect(loaded.length).toBe(1);
       expect(loaded[0]).toMatch(/\/notebook\.webp$/);
       await expect(page.locator('[data-living-scene] image,[data-living-scene] foreignObject')).toHaveCount(0);
     }else if(id==='second'){
       expect(loaded.length).toBe(1);
       expect(loaded[0]).toMatch(/\/notebook\.webp$/);
       await expectVectorMaritime(page);
     }else{
       // The header still has notebook/guide ornaments; the actual objects are all vector.
       expect(loaded.length).toBeGreaterThanOrEqual(2);
       await expect(page.locator('[data-upper] image,[data-lower] image,[data-upper] foreignObject,[data-lower] foreignObject')).toHaveCount(0);
     }
     expect(loaded.every(url=>url.includes('/assets/production/'))).toBeTruthy();
   }
   expect(failures).toEqual([]);
 });
}
for(const viewport of [{width:320,height:568},{width:1280,height:800}]){
 test('all three illustrated special cards retain bounded, clickable SVG geometry at '+viewport.width,async({page})=>{
  test.setTimeout(30000);
  await page.setViewportSize(viewport);
  await page.goto('./illustrated/second/');
  for(const name of ['water','soil','shrine']){
   const card=page.locator('[data-special="'+name+'"]');
   await expect(card.locator('[data-sea-vector="'+name+'"]')).toHaveCount(1);
   await expect(card.locator('image,foreignObject')).toHaveCount(0);
   await card.scrollIntoViewIfNeeded();
   const geometry=await card.evaluate(el=>{
    const hit=el.querySelector('.hit').getBoundingClientRect();
    const bounds=el.getBoundingClientRect();
    const center=document.elementFromPoint(bounds.x+bounds.width/2,bounds.y+bounds.height/2);
    return {
     delta:[bounds.left-hit.left,bounds.top-hit.top,bounds.right-hit.right,bounds.bottom-hit.bottom],
     centerHitsCard:!!center&&el.contains(center)
    };
   });
   for(const difference of geometry.delta)expect(Math.abs(difference)).toBeLessThan(2);
   expect(geometry.centerHitsCard).toBeTruthy();
   await card.click();
   await expect(card).toHaveAttribute('aria-busy','true');
   await expect(page.locator('[data-new-game]')).toHaveAttribute('data-action-state','active');
   await expect(page.locator('[data-new-game]')).toHaveAttribute('data-action-state','idle',{timeout:5000});
   await expect(card).not.toHaveAttribute('aria-busy','true');
  }
 });
}
test('maritime illustration retains all original family figures and actual smoke layer',async({page})=>{
 await page.goto('./illustrated/second/');
 await expect(page.locator('[data-ship] [data-sea-vector="ship"]')).toHaveCount(1);
 await expect(page.locator('[data-ship] image,[data-ship] foreignObject')).toHaveCount(0);
 await expect(page.locator('[data-ship] .production-ship-smoke')).toHaveCount(1);
 await expect(page.locator('[data-family] > g')).toHaveCount(8);
 await page.locator('[data-special="water"]').click();
 await expect(page.locator('.production-ship-smoke')).toHaveCSS('animation-name','production-steam');
 await expect(page.locator('[data-new-game]')).toHaveAttribute('data-action-state','idle');
 await expect(page.locator('.production-ship-smoke')).toHaveCSS('animation-name','none');
});
test('third-game native isolated hubs and ornament animate locally and respect reduced motion',async({page})=>{
 await page.goto('./illustrated/third/');
 await expect(page.locator('[data-panel="wheels"] .workshop-wheel')).toHaveCount(4);
 await expect(page.locator('[data-panel="tracked"] .workshop-wheel')).toHaveCount(5);
 await expect(page.locator('[data-object="keyring"]')).toHaveCount(0);
 await expect(page.locator('[data-object="ring"] .workshop-turn')).toHaveCount(1);
 await expect(page.locator('[data-object="pilot"] .workshop-propeller')).toHaveCount(1);
 const wheel=page.locator('[data-panel="wheels"]');
 await wheel.click();
 await expect(wheel.locator('.workshop-wheel').first()).toHaveCSS('animation-name','workshop-spin');
 await expect(page.locator('[data-effects] .workshop-wheel')).toHaveCount(4);
 await expect(page.locator('[data-third-game]')).toHaveAttribute('data-action-state','idle');
 await page.emulateMedia({reducedMotion:'reduce'});await wheel.click();
 await expect(wheel.locator('.workshop-wheel').first()).toHaveCSS('animation-name','none');
 await expect(page.locator('[data-third-game]')).toHaveAttribute('data-action-state','idle');
});
test('captures production illustrated notebook at desktop and mobile @screenshots',async({page})=>{
 test.setTimeout(60000);
 const out=resolve('docs/screenshots/production');await mkdir(out,{recursive:true});
 await page.emulateMedia({reducedMotion:'reduce'});
 for(const [name,width,height] of [['desktop',1280,800],['mobile',390,844]]){
   await page.setViewportSize({width,height});
   for(const [id,route] of [['collection','./collection/'],...routes.map(([id])=>[id,'./illustrated/'+id+'/'])]){
     await page.goto(route);
     if(id==='collection'){
       await expect(page.locator('body')).toHaveAttribute('data-gallery','vector');
       await page.locator('.drawing-cover img').evaluateAll(images=>Promise.all(images.map(img=>img.decode())));
     }else await expect(page.locator('body')).toHaveAttribute('data-production-ui','true');
     await page.evaluate(()=>document.fonts.ready);
     await page.locator('[data-production-art] image').evaluateAll(async images=>{for(const url of new Set(images.map(e=>e.getAttribute('href')))){const image=new Image();image.src=url;await image.decode()}});
     await page.screenshot({path:resolve(out,id+'-'+name+'.png'),fullPage:true,animations:'disabled'});
   }
 }
});

for(const width of [320,1280]){
 test('collection and every illustrated edition have clean untiled backgrounds at '+width,async({page})=>{
  test.setTimeout(30000);
  await page.setViewportSize({width,height:800});
  const textureRequests=[];
  page.on('request',req=>{if(/\/(paper|binding)\.webp(?:\?|$)/.test(req.url()))textureRequests.push(req.url())});
  for(const route of ['./','./collection/','./illustrated/first/','./illustrated/second/','./illustrated/third/','./illustrated/sea-picture/']){
   await page.goto(route);
   await expect(page.locator('body')).toHaveCSS('background-image','none');
   await expect(page.locator('body')).toHaveCSS('background-color','rgb(255, 250, 241)');
   const textures=await page.locator('body,.collection-intro,.drawing-card,.drawing-cover,.edition-heading,.binding,.ship-controls,.gun,.notebook,.object,.panel,.living-panel').evaluateAll(nodes=>nodes.map(el=>getComputedStyle(el).backgroundImage).filter(value=>/repeating-linear-gradient|(?:paper|binding)\.webp/.test(value)));
   expect(textures).toEqual([]);
   if(await page.locator('.edition-heading').count()){
    expect(await page.locator('.edition-heading').evaluate(el=>getComputedStyle(el,'::before').backgroundImage)).toBe('none');
   }
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBeTruthy();
  }
  expect(textureRequests).toEqual([]);
 });
}

test('immersive workshop surfaces are sharp, spacious and lifecycle-aware', {tag:'@fast'},async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.goto('./illustrated/third/');
 const root=page.locator('[data-third-game]'),canvases=root.locator('[data-workshop-atmosphere]');
 await expect(canvases).toHaveCount(3);
 await expect(root).toHaveAttribute('data-workshop-stage-ready','true');
 await expect(root).toHaveAttribute('data-workshop-motion','running');
 await expect(root.locator('[data-workshop-palette]')).toHaveCount(17);
 expect(await canvases.evaluateAll(nodes=>nodes.reduce((sum,n)=>sum+Number(n.dataset.particles),0))).toBe(144);
 for(const canvas of await canvases.all()){
  await expect(canvas).toHaveAttribute('aria-hidden','true');
  await expect(canvas).toHaveCSS('pointer-events','none');
  expect(await canvas.evaluate(el=>el.width*el.height<=1500000)).toBeTruthy();
 }
 const header=canvases.first();
 const initial=await header.evaluate(el=>el.toDataURL());
 await expect.poll(()=>header.evaluate(el=>el.toDataURL())).not.toBe(initial);
 const card=root.locator('[data-object]').first();
 const box=await card.boundingBox();expect(box.height).toBeGreaterThanOrEqual(156);
 expect(await root.locator('.upper-layout').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length)).toBe(2);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBeTruthy();
 await page.locator('[data-ambient-toggle]').click();
 await expect(root).toHaveAttribute('data-workshop-motion','still');
 const frozen=await header.evaluate(el=>el.toDataURL());
 await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
 expect(await header.evaluate(el=>el.toDataURL())).toBe(frozen);
 await page.locator('[data-ambient-toggle]').click();
 await expect(root).toHaveAttribute('data-workshop-motion','running');
 await page.emulateMedia({reducedMotion:'reduce'});
 await expect(root).toHaveAttribute('data-workshop-motion','still');
 await expect(canvases).toHaveCount(3);
 await page.setViewportSize({width:1280,height:800});
 await expect.poll(()=>canvases.evaluateAll(nodes=>nodes.every(el=>{
  const r=el.getBoundingClientRect();
  const scale=Math.min(devicePixelRatio||1,3,Math.sqrt(1500000/(r.width*r.height)));
  return el.width===Math.max(1,Math.floor(r.width*scale))&&el.height===Math.max(1,Math.floor(r.height*scale));
 }))).toBeTruthy();
 // Off-screen reduced-motion canvases also receive a complete static paint.
 const painted=await canvases.evaluateAll(nodes=>nodes.map(el=>{
  const c=el.getContext('2d'),samples=[[.18,.25],[.5,.73],[.82,.25]];
  return samples.some(([x,y])=>c.getImageData(Math.floor(el.width*x),Math.floor(el.height*y),1,1).data[3]>0);
 }));
 expect(painted).toEqual([true,true,true]);
 expect(await root.locator('.upper-layout').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length)).toBe(3);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBeTruthy();
 await expect(root.locator('[data-object]')).toHaveCount(5);
 await expect(root.locator('[data-panel]')).toHaveCount(11);
 await page.goto('./third-version/');
 await expect(page.locator('[data-workshop-atmosphere]')).toHaveCount(0);
});

// A controlled delayed module exposes the initial CSS layout without
// racing real network timing or enforcing a noisy global CLS threshold.
test('workshop reserves card rows before artwork initializes',{tag:'@fast'},async({page})=>{
 test.setTimeout(30000);
 for(const width of [390,1280]){
  await page.setViewportSize({width,height:800});
  let unblock;
  const gate=new Promise(resolve=>{unblock=resolve});
  const pattern='**/illustrated/third/game.js';
  const handler=async route=>{await gate;await route.continue()};
  await page.route(pattern,handler);
  try{
   await page.goto('./illustrated/third/',{waitUntil:'commit'});
   const upper=page.locator('[data-upper]'),lower=page.locator('[data-lower]');
   await expect(upper).toBeVisible();
   await expect.poll(()=>upper.evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length)).toBe(width<=760?2:3);
   await expect.poll(()=>upper.evaluate(el=>el.getBoundingClientRect().height)).toBeGreaterThan(700);
   await expect(upper.locator('[data-object]')).toHaveCount(0);
   const before=[(await upper.boundingBox()).height,(await lower.boundingBox()).height];
   unblock();
   await expect(upper.locator('[data-object]')).toHaveCount(5);
   await expect(lower.locator('[data-panel]')).toHaveCount(11);
   await expect(page.locator('[data-winter-diorama]')).toHaveCount(1);
   const after=[(await upper.boundingBox()).height,(await lower.boundingBox()).height];
   for(let i=0;i<2;i++)expect(Math.abs(after[i]-before[i]),`Viewport ${width}px, ${i===0?'upper':'lower'} grid: reserved ${before[i]}px, initialized ${after[i]}px`).toBeLessThanOrEqual(2);
  }finally{unblock();await page.unroute(pattern,handler)}
 }
});
