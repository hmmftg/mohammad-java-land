const { test, expect } = require('@playwright/test');
const { mkdir } = require('node:fs/promises');
const { resolve } = require('node:path');
const drawings = [
 {route:'./classic/first/',selection:'[data-territory-id="territory-center"]',control:'[data-tool-id="tool-01"]',labels:10,scene:'[data-game-scene]'},
 {route:'./new-version/',selection:'[data-location="usa-1"]',control:'[data-gun="gun-1"]',labels:3,scene:'[data-new-game]'},
 {route:'./third-version/',selection:'[data-object="ring"]',control:'[data-panel="boat"]',labels:16,scene:'[data-third-game]'}
];

for(const viewport of [{width:320,height:568},{width:390,height:844},{width:1280,height:800}]){
 test('readable controls and stable instructional feedback at '+viewport.width+'x'+viewport.height,async({page})=>{
  test.setTimeout(30000);
  await page.setViewportSize(viewport);
  await page.emulateMedia({reducedMotion:'reduce'});
  for(const d of drawings){
   await page.goto(d.route);
   await page.evaluate(()=>document.fonts.ready);
   const idle=page.locator('.ui-guide-idle'), selected=page.locator('.ui-guide-selected'), guide=page.locator('.ui-guide');
   await expect(idle).toBeVisible();
   await expect(selected).toBeHidden();
   const labels=page.locator('.ui-control-label,.object .label,.panel .label');
   await expect(labels).toHaveCount(d.labels);
   for(const label of await labels.all()){
    await expect(label).toBeVisible();
    const fit=await label.evaluate(el=>{const b=el.getBoundingClientRect(), p=el.closest('button').getBoundingClientRect();return b.width>0&&b.height>0&&b.left>=p.left-1&&b.right<=p.right+1&&b.bottom<=p.bottom+1&&el.scrollWidth<=el.clientWidth+1;});
    expect(fit).toBeTruthy();
   }
   const target=page.locator(d.selection);
   await target.scrollIntoViewIfNeeded();
   const before=await target.boundingBox();
   await target.click();
   await expect(guide).toBeHidden();
   await expect(page.getByRole('status')).toBeVisible();
   const after=await target.boundingBox();
   expect(Math.abs(after.x-before.x)).toBeLessThan(1);
   expect(Math.abs(after.y-before.y)).toBeLessThan(1);
   await expect(selected).toBeVisible({timeout:4000});
   await expect(idle).toBeHidden();
   await page.locator(d.control).click();
   await expect(page.locator(d.scene)).toHaveAttribute('data-action-state','idle');
   await expect(selected).toBeVisible({timeout:4000});
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBeTruthy();
  }
 });
}
test('compact collection cards keep their Persian labels and links accessible',async({page})=>{
 await page.setViewportSize({width:320,height:568});
 await page.goto('./collection/');
 const cards=page.locator('.drawing-card');await expect(cards).toHaveCount(3);
 for(const card of await cards.all()){
  await expect(card.locator('.play-label')).toBeVisible();
  expect((await card.locator('.play-label').boundingBox()).height).toBeGreaterThanOrEqual(44);
  expect(await card.evaluate(el=>getComputedStyle(el).display)).toBe('grid');
 }
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBeTruthy();
});
test('captures Phase 8 guidance and labelled controls @screenshots',async({page})=>{
 test.setTimeout(60000);
 const out=resolve('docs/screenshots/phase-8');await mkdir(out,{recursive:true});
 await page.emulateMedia({reducedMotion:'reduce'});
 for(const [name,width,height] of [['desktop',1280,800],['mobile',390,844],['small-mobile',320,568]]){
  await page.setViewportSize({width,height});
  await page.goto('./collection/');await page.evaluate(()=>document.fonts.ready);
  await page.screenshot({path:resolve(out,'collection-'+name+'.png'),fullPage:true,animations:'disabled'});
  for(const [i,d] of drawings.entries()){
   await page.goto(d.route);await page.evaluate(()=>document.fonts.ready);
   await page.screenshot({path:resolve(out,'drawing-'+(i+1)+'-'+name+'.png'),fullPage:true,animations:'disabled'});
   await page.locator(d.selection).click();
   await expect(page.locator('.ui-guide-selected')).toBeVisible({timeout:4000});
   await page.screenshot({path:resolve(out,'drawing-'+(i+1)+'-'+name+'-selected.png'),fullPage:true,animations:'disabled'});
  }
 }
});
