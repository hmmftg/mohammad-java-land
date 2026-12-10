const { test, expect } = require('@playwright/test');
const { mkdir } = require('node:fs/promises');
const { resolve } = require('node:path');

for (const [route,first] of [
 ['./classic/first/','[data-tool-id="tool-01"]'],
 ['./new-version/','[data-special="water"]'],
 ['./third-version/','[data-object="ring"]']
]) {
 test('static guide is not a Tab stop on '+route,async({page})=>{
  await page.setViewportSize({width:320,height:568});
  await page.goto(route);await page.evaluate(()=>document.fonts.ready);
  await expect(page.locator('.ui-guide')).toHaveAttribute('tabindex','-1');
  await expect(page.getByRole('status',{includeHidden:true})).toHaveAttribute('tabindex','-1');
  const links=page.locator('.game-nav a');
  for(const link of await links.all()){await page.keyboard.press('Tab');await expect(link).toBeFocused()}
  await page.keyboard.press('Tab');
  await expect(page.locator(first)).toBeFocused();
  expect(await page.locator('.ui-guide').evaluate(el=>el.scrollHeight<=el.clientHeight+1)).toBeTruthy();
 });
}
test('first-game decorative moving parts reuse the exact existing art and leave placement stationary',async({page})=>{
 await page.goto('./classic/first/');
 const tool=page.locator('[data-tool-id="tool-05"]');
 await expect(tool.locator('.detail-wheel-spokes')).toHaveCount(4);
 await tool.click();
 const art=page.locator('[data-action-effect] .action-tool-preview');
 await expect(art.locator('.detail-wheel-spokes').first()).toHaveCSS('animation-name','detail-turn');
 expect(await art.innerHTML()).toBe(await tool.locator('.tool-art').innerHTML());
 await expect(page.locator('[data-action-effect]')).toHaveCSS('animation-name','none');
 await expect(page.locator('[data-game-scene]')).toHaveAttribute('data-action-state','idle');
 await expect(page.locator('[data-action-effect]')).toHaveCount(0);
});
test('second-game illustrations contain local details and preserve existing object counts',async({page})=>{
 await page.goto('./new-version/');
 await expect(page.locator('.detail-water-bubbles circle')).toHaveCount(3);
 await expect(page.locator('.detail-portholes circle:not(.detail-porthole-light)')).toHaveCount(6);
 await expect(page.locator('[data-family] > g')).toHaveCount(8);
 await expect(page.locator('.detail-shirt-button')).toHaveCount(16);
 await page.locator('[data-special="water"]').click();
 await expect(page.locator('.detail-water-bubbles')).toHaveCSS('animation-name','detail-bubbles');
 await expect(page.locator('[data-new-game]')).toHaveAttribute('data-action-state','idle');
 await expect(page.locator('.detail-water-bubbles')).toHaveCSS('animation-name','none');
});
test('third-game moving parts animate independently and respect reduced motion',async({page})=>{
 await page.goto('./third-version/');
 const wheels=page.locator('[data-panel="wheels"]');
 await expect(wheels.locator('.detail-wheel-spokes')).toHaveCount(5);
 await wheels.click();
 await expect(wheels.locator('.detail-wheel-spokes').first()).toHaveCSS('animation-name','detail-turn');
 await expect(page.locator('[data-effects] .detail-wheel-spokes')).toHaveCount(5);
 await expect(page.locator('[data-third-game]')).toHaveAttribute('data-action-state','idle');
 await expect(page.locator('[data-effects] .effect')).toHaveCount(0);
 await page.emulateMedia({reducedMotion:'reduce'});
 await wheels.click();
 await expect(wheels.locator('.detail-wheel-spokes').first()).toHaveCSS('animation-name','none');
 await expect(page.locator('[data-third-game]')).toHaveAttribute('data-action-state','idle');
});
test('captures Phase 9 object artwork and local active effects @screenshots',async({page})=>{
 test.setTimeout(60000);
 const out=resolve('docs/screenshots/phase-9');await mkdir(out,{recursive:true});
 for(const [name,width,height] of [['desktop',1280,800],['mobile',390,844]]){
  await page.setViewportSize({width,height});
  for(const [id,route,control,area] of [
   ['first','./classic/first/','[data-tool-id="tool-05"]','.game-toolbar'],
   ['second','./new-version/','[data-special="water"]','.page.upper'],
   ['third','./third-version/','[data-panel="wheels"]','.lower-page']
  ]){
   await page.goto(route);await page.evaluate(()=>document.fonts.ready);
   await page.locator(area).screenshot({path:resolve(out,id+'-'+name+'-details.png'),animations:'disabled'});
   await page.locator(control).click();
   await page.locator(area).screenshot({path:resolve(out,id+'-'+name+'-active.png'),animations:'allow'});
  }
 }
});
