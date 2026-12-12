const {test,expect}=require('@playwright/test');
const {mkdir}=require('node:fs/promises');
const {resolve}=require('node:path');
const games=[
 {id:'first',toggle:'[data-pause]',control:'[data-tool-id]',guide:'.living-status'},
 {id:'second',toggle:'[data-ambient-toggle]',control:'[data-gun]',guide:'.ui-guide'},
 {id:'third',toggle:'[data-ambient-toggle]',control:'[data-object]',guide:'.ui-guide'}
];
for(const width of [320,390,768,1280]){
 test('notebook interaction polish at '+width,async({page})=>{
  test.setTimeout(45000);
  await page.setViewportSize({width,height:800});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  for(const g of games){
   await page.emulateMedia({reducedMotion:'no-preference'});
   await page.goto('./illustrated/'+g.id+'/');
   const star=page.locator('.edition-heading .production-header-star').first();
   const toggle=page.locator(g.toggle),control=page.locator(g.control).first();
   await expect(star).toHaveCSS('animation-name','notebook-star-breathe');
   await expect(star).toHaveCSS('pointer-events','none');
   await expect(page.locator(g.guide)).toBeVisible();
   await expect(control).toBeVisible();
   const b=await control.boundingBox();
   expect(b.width).toBeGreaterThanOrEqual(44);expect(b.height).toBeGreaterThanOrEqual(44);
   // Inspect the focus paint without changing the existing Tab-order suite.
   await page.keyboard.press('Tab');
   await expect(page.locator('.game-nav a').first()).toBeFocused();
   await expect(page.locator('.game-nav a').first()).toHaveCSS('outline-width','3px');
   const fixed=await star.evaluate(el=>{
    const a=el.getAnimations()[0];a.pause();
    const bounds=()=>{const r=el.getBoundingClientRect();return [r.x,r.y,r.width,r.height]};
    a.currentTime=0;const before=bounds(),opacity1=getComputedStyle(el).opacity;
    a.currentTime=5000;const after=bounds(),opacity2=getComputedStyle(el).opacity;
    a.play();return {before,after,opacity1,opacity2};
   });
   expect(fixed.before).toEqual(fixed.after);expect(fixed.opacity1).not.toBe(fixed.opacity2);
   await toggle.click();
   await expect(toggle).toHaveAttribute('aria-pressed','true');
   await expect(star).toHaveCSS('animation-play-state','paused');
   await toggle.click();
   await expect(star).toHaveCSS('animation-play-state','running');
   await page.emulateMedia({reducedMotion:'reduce'});
   await expect(star).toHaveCSS('animation-name','none');
   await expect(control).toHaveCSS('transition-duration','0s');
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBeTruthy();
  }
  expect(errors).toEqual([]);
 });
}
test('first notebook selection paint and progress reset remain independent',async({page})=>{
 await page.goto('./illustrated/first/');
 await page.emulateMedia({reducedMotion:'no-preference'});
 const tool=page.locator('[data-tool-id]').nth(1);
 await tool.click();
 await expect(tool).toHaveAttribute('aria-pressed','true');
 await expect(tool.locator('span')).toHaveCSS('text-decoration-line','underline');
 await expect(page.locator('[data-progress]')).toHaveCSS('animation-name','none');
 await expect(page.locator('.living-progress')).toHaveCSS('height','9px');
 await page.locator('[data-reset]').click();
 await expect(tool).toHaveAttribute('aria-pressed','false');
 await expect(page.locator('[data-game-scene]')).toHaveAttribute('data-action-state','idle');
 await expect(page.locator('[data-progress]')).toHaveCSS('width','0px');
});
test('capture notebook interaction polish @screenshots',async({page})=>{
 test.setTimeout(60000);
 const out=resolve('docs/screenshots/interaction-polish');await mkdir(out,{recursive:true});
 await page.emulateMedia({reducedMotion:'reduce'});
 for(const [name,width,height] of [['desktop',1280,800],['mobile',390,844]]){
  await page.setViewportSize({width,height});
  for(const g of games){
   await page.goto('./illustrated/'+g.id+'/');
   await page.evaluate(()=>document.fonts.ready);
   await page.screenshot({path:resolve(out,g.id+'-'+name+'.png'),fullPage:true,animations:'disabled'});
  }
 }
});
