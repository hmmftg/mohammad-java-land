const {test,expect}=require('@playwright/test');
const {mkdir}=require('node:fs/promises');
const {resolve}=require('node:path');
const route='./illustrated/sea-picture/';
const root='[data-picture-game]';
async function idle(page){await expect(page.locator(root)).toHaveAttribute('data-state','idle');await expect(page.locator('.effect')).toHaveCount(0)}
test('collection opens the optional picture edition without replacing earlier versions', {tag:'@fast'}, async ({page})=>{
 await page.goto('./collection/');
 const link=page.getByRole('link',{name:'نسخهٔ تصویری نقاشی دوم',exact:true});
 await expect(link).toHaveAttribute('href','../illustrated/sea-picture/');
 await link.click();
 await expect(page.locator(root)).toBeVisible();
 await expect(page.locator('.base')).toBeVisible();
 expect(await page.locator('.base').evaluate(async img=>{await img.decode();return [img.naturalWidth,img.naturalHeight]})).toEqual([1448,1086]);
 await page.getByRole('link',{name:'نسخهٔ جدید',exact:true}).click();
 await expect(page.locator('[data-new-game]')).toBeVisible();
});
for(const width of [320,390,1280]){
 test('all ten picture controls are aligned and usable at '+width, {tag:width===390?['@fast']:[]}, async ({page})=>{
  test.setTimeout(30000);
  await page.setViewportSize({width,height:width===1280?900:844});
  await page.emulateMedia({reducedMotion:'reduce'});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(route);await page.locator('.base').evaluate(img=>img.decode());
  const controls=page.locator('.hit');
  await expect(controls).toHaveCount(10);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBeTruthy();
  for(const button of await controls.all()){
   await button.scrollIntoViewIfNeeded();
   const b=await button.boundingBox();
   expect(b.width).toBeGreaterThanOrEqual(24);
   expect(b.height).toBeGreaterThanOrEqual(24);
   expect(await button.evaluate(el=>{const r=el.getBoundingClientRect();return document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)===el})).toBeTruthy();
  }
  for(const name of ['water','soil','shrine']){
   const button=page.locator('[data-item="'+name+'"]');
   await button.click();await expect(button).toHaveAttribute('aria-pressed','true');await idle(page);
  }
  for(const name of ['family','ship','castle']){
   await page.locator('[data-scene="'+name+'"]').click();await idle(page);
  }
  for(const name of ['light','rocket','ring']){
   const button=page.locator('[data-tool="'+name+'"]');
   await button.click();await expect(button).toHaveAttribute('aria-pressed','true');
   await page.locator('[data-start]').click();await idle(page);
  }
  expect(errors).toEqual([]);
 });
}
test('keyboard focus and action lock work without duplicating effects', {tag:'@fast'}, async ({page})=>{
 await page.goto(route);
 for(const link of await page.locator('.game-nav a').all()){await page.keyboard.press('Tab');await expect(link).toBeFocused()}
 await page.keyboard.press('Tab');
 const water=page.locator('[data-item="water"]');await expect(water).toBeFocused();
 await page.keyboard.press('Enter');
 await expect(page.locator(root)).toHaveAttribute('data-state','active');
 await expect(page.locator('.bubble')).toHaveCount(6);
 await expect(page.locator('.bubble').first()).toHaveCSS('animation-name','float');
 await page.keyboard.press('Enter');
 await expect(page.locator('.bubble')).toHaveCount(6);
 await idle(page);await expect(water).toBeFocused();
 await page.emulateMedia({reducedMotion:'reduce'});
 await water.click();
 expect(await page.locator('.bubble').first().evaluate(el=>getComputedStyle(el).animationName)).toBe('none');
 await idle(page);
});
test('captures actual picture edition at mobile and desktop @screenshots',async({page})=>{
 const out=resolve('docs/screenshots/sea-picture');await mkdir(out,{recursive:true});
 for(const [name,width,height] of [['desktop',1280,900],['mobile',390,844]]){
  await page.setViewportSize({width,height});await page.goto(route);await page.locator('.base').evaluate(img=>img.decode());
  await page.screenshot({path:resolve(out,name+'.png'),fullPage:true,animations:'disabled'});
  await page.locator('[data-tool="ring"]').click();
  await page.screenshot({path:resolve(out,name+'-selected.png'),fullPage:true,animations:'disabled'});
 }
});
