const {test,expect}=require('@playwright/test');
const {mkdir}=require('node:fs/promises');
const {resolve}=require('node:path');
const route='./illustrated/first/',root='[data-game-scene]';
test('HUD selection does not start a display, flags and ten tools remain visible',async({page})=>{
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
});
for(const width of [320,1280]){
 test('all ten tools preserve the selected artwork and complete with reduced motion at '+width,async({page})=>{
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
   const art=await tool.locator('.tool-art').innerHTML();
   await page.locator('[data-start]').click();
   expect(await page.locator('[data-flight-art]').innerHTML()).toBe(art);
   await expect(page.locator(root)).toHaveAttribute('data-action-state','idle');
   await expect(page.locator('[data-flight]')).toHaveAttribute('visibility','hidden');
   await expect(page.locator('[data-arrival] > *,[data-trail] > *')).toHaveCount(0);
  }
 });
}
test('visible object moves, action is locked and reset clears all transient layers',async({page})=>{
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
});
test('living first screenshots @screenshots',async({page})=>{
 const out=resolve('docs/screenshots/living-first');await mkdir(out,{recursive:true});
 for(const [name,width,height] of [['desktop',1280,800],['mobile',390,844]]){
  await page.setViewportSize({width,height});await page.goto(route);
  await page.evaluate(()=>document.fonts.ready);
  await page.locator('[data-production-art] image').evaluateAll(async images=>{for(const url of new Set(images.map(el=>el.getAttribute('href')))){const image=new Image();image.src=url;await image.decode()}});
  await page.screenshot({path:resolve(out,name+'-idle.png'),fullPage:true,animations:'disabled'});
  await page.locator('[data-start]').click();
  // The full-motion scene needs scheduling headroom on shared CI runners.
  await expect(page.locator(root)).toHaveAttribute('data-action-state','resolving',{timeout:6000});
  await page.screenshot({path:resolve(out,name+'-result.png'),fullPage:true,animations:'disabled'});
 }
});
