const { test, expect } = require('@playwright/test');
const { mkdir } = require('node:fs/promises');
const { resolve } = require('node:path');
const drawings = [
 {path:'./classic/first/',label:'نسخهٔ کلاسیک نقاشی اول',scene:'[data-game-scene]',control:'[data-tool-id="tool-01"]',selected:'[data-territory-id="territory-center"]'},
 {path:'./new-version/',label:'نسخهٔ کلاسیک نقاشی دوم',scene:'[data-new-game]',control:'[data-gun="gun-1"]',selected:'[data-location="usa-1"]'},
 {path:'./third-version/',label:'نسخهٔ کلاسیک نقاشی سوم',scene:'[data-third-game]',control:'[data-panel="boat"]',selected:'[data-object="ring"]'}
];
test('collection opens every drawing and each drawing returns to the collection',async({page})=>{
 const errors=[],external=[];const origin=new URL(test.info().project.use.baseURL).origin;
 page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(new URL(r.url()).origin!==origin)external.push(r.url())});
 for(const d of drawings){await page.goto('./collection/');await expect(page.getByRole('link')).toHaveCount(7);await page.getByRole('link',{name:d.label,exact:true}).click();await expect(page.locator(d.scene)).toBeVisible();await expect(page.locator(d.control)).toBeVisible();await page.getByRole('link',{name:'دفتر نقاشی‌ها',exact:true}).click();await expect(page).toHaveURL(/\/collection\/$/)}
 expect(errors).toEqual([]);expect(external).toEqual([]);
});
for(const viewport of [{width:320,height:568},{width:360,height:800},{width:390,height:844},{width:844,height:390},{width:1280,height:800}]){
 test('shared navigation and stable feedback at '+viewport.width+'x'+viewport.height,async({page})=>{
  test.setTimeout(30000);await page.setViewportSize(viewport);await page.emulateMedia({reducedMotion:'reduce'});
  for(const d of drawings){
   await page.goto(d.path);await page.evaluate(()=>document.fonts.ready);
   const links=page.locator('.game-nav a');await expect(links).toHaveCount(d.path.includes('new-version')?7:6);
   for(const link of await links.all()){const b=await link.boundingBox();expect(b.height).toBeGreaterThanOrEqual(44);expect(b.width).toBeGreaterThanOrEqual(44);expect(b.x).toBeGreaterThanOrEqual(0);expect(b.x+b.width).toBeLessThanOrEqual(viewport.width+1)}
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBeTruthy();
   const selected=page.locator(d.selected);await selected.scrollIntoViewIfNeeded();const before=await selected.boundingBox();await selected.click();await expect(selected).toHaveAttribute('aria-pressed','true');const after=await selected.boundingBox();expect(Math.abs(after.x-before.x)).toBeLessThan(1);expect(Math.abs(after.y-before.y)).toBeLessThan(1);
   await page.locator(d.control).click();await expect(page.locator(d.scene)).toHaveAttribute('data-action-state','idle');
  }
  await page.goto('./collection/');expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBeTruthy();await page.keyboard.press('Tab');await expect(page.getByRole('link',{name:'نسخهٔ جدید نقاشی اول'})).toBeFocused();
 });
}
test('captures Phase 7 collection and all three drawings @screenshots',async({page})=>{
 test.setTimeout(60000);const out=resolve('docs/screenshots/phase-7');await mkdir(out,{recursive:true});await page.emulateMedia({reducedMotion:'reduce'});
 for(const [name,width,height] of [['desktop',1280,800],['mobile',390,844],['small-mobile',320,568]]){
  await page.setViewportSize({width,height});await page.goto('./collection/');await page.evaluate(()=>document.fonts.ready);await page.screenshot({path:resolve(out,'collection-'+name+'.png'),fullPage:true,animations:'disabled'});
  for(const [i,d] of drawings.entries()){await page.goto(d.path);await page.evaluate(()=>document.fonts.ready);await page.screenshot({path:resolve(out,'drawing-'+(i+1)+'-'+name+'.png'),fullPage:true,animations:'disabled'});await page.locator(d.selected).click();await page.screenshot({path:resolve(out,'drawing-'+(i+1)+'-'+name+'-selected.png'),fullPage:true,animations:'disabled'})}
 }
});
