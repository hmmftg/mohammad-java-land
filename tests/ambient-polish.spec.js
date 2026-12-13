const {test,expect}=require('@playwright/test');
const {mkdir}=require('node:fs/promises');
const {resolve}=require('node:path');
const games=[
 {id:'first',scene:'[data-game-scene]',toggle:'[data-pause]',detail:'[data-sky-details]',motion:'.sky-bird',animation:'ambient-bird',count:3},
 {id:'second',scene:'[data-new-game]',toggle:'[data-ambient-toggle]',detail:'[data-shore-details]',motion:'.sea-flower',animation:'sea-sway',count:4},
 {id:'third',scene:'[data-third-game]',toggle:'[data-ambient-toggle]',detail:'[data-workshop-detail]',motion:'.workshop-snow',animation:'ambient-shine',count:4}
];
for(const width of [320,390,768,1280]){
 test('decorative details and accessible motion controls at '+width,async({page})=>{
  test.setTimeout(30000);
  await page.setViewportSize({width,height:800});
  await page.emulateMedia({reducedMotion:'no-preference'});
  const errors=[];page.on('pageerror',err=>errors.push(err.message));
  for(const g of games){
   await page.goto('./illustrated/'+g.id+'/');
   const scene=page.locator(g.scene),toggle=scene.locator(g.toggle),detail=scene.locator(g.detail),parts=detail.locator(g.motion);
   await expect(detail).toHaveCount(1);
   await expect(detail).toHaveAttribute('aria-hidden','true');
   await expect(detail).toHaveCSS('pointer-events','none');
   await expect(parts).toHaveCount(g.count);
   await expect(detail.locator('image,foreignObject')).toHaveCount(0);
   await expect(parts.first()).toHaveCSS('animation-name',g.animation);
   await expect(toggle).toHaveAttribute('aria-pressed','false');
   await expect(toggle).toHaveAccessibleName('توقف حرکت محیط');
   const b=await toggle.boundingBox();
   expect(b.width).toBeGreaterThanOrEqual(44);expect(b.height).toBeGreaterThanOrEqual(44);
   await toggle.focus();await page.keyboard.press('Space');
   await expect(toggle).toHaveAttribute('aria-pressed','true');
   await expect(toggle).toHaveAccessibleName('ادامهٔ حرکت محیط');
   await expect(parts.first()).toHaveCSS('animation-play-state','paused');
   await expect(scene).toHaveAttribute('data-action-state','idle');
   await toggle.click();
   await expect(toggle).toHaveAttribute('aria-pressed','false');
   await expect(parts.first()).toHaveCSS('animation-play-state','running');
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBeTruthy();
   await page.emulateMedia({reducedMotion:'reduce'});
   await expect(parts.first()).toHaveCSS('animation-name','none');
   await page.emulateMedia({reducedMotion:'no-preference'});
  }
  expect(errors).toEqual([]);
 });
}
test('paused background does not block ordinary workshop or special-object interactions', {tag:'@fast'}, async ({page})=>{
 await page.clock.install({time:new Date('2030-01-01T00:00:00Z')});
 await page.goto('./illustrated/third/');
 const toggle=page.locator('[data-ambient-toggle]');
 await expect(toggle).toHaveAttribute('aria-pressed','false');
 await toggle.click();
 await expect(toggle).toHaveAttribute('aria-pressed','true');
 await expect(page.locator('.workshop-snow').first()).toHaveCSS('animation-play-state','paused');
 await page.locator('[data-object="ring"]').click();
 await expect(page.locator('[data-object="ring"]')).toHaveAttribute('aria-pressed','true');
 // A real mouse click, with the controller deadline paused only after
 // Playwright's actionability check. This catches lost pointer activation
 // while avoiding sampling an already-completed 880ms reaction.
 const round=page.locator('[data-panel="round"]');
 await round.scrollIntoViewIfNeeded();
 const point=await round.boundingBox();
 const now=await page.evaluate(()=>Date.now());
 await page.clock.pauseAt(new Date(now+250));
 await page.mouse.click(point.x+point.width/2,point.y+point.height/2);
 await expect(round).toHaveAttribute('aria-busy','true');
 await expect(page.locator('[data-third-game]')).toHaveAttribute('data-action-state','active');
 await expect(page.locator('[data-panel="round"] .workshop-dial')).toHaveCSS('animation-name','workshop-spin');
 await expect(page.locator('[data-panel="round"] .workshop-dial')).toHaveCSS('animation-play-state','running');
 await page.clock.runFor(879);
 await expect(page.locator('[data-third-game]')).toHaveAttribute('data-action-state','active');
 await page.clock.runFor(1);
 await expect(page.locator('[data-third-game]')).toHaveAttribute('data-action-state','idle');
 await page.clock.resume();
 await expect(page.locator('[data-effects] .effect')).toHaveCount(0);
 await expect(page.locator('.workshop-snow').first()).toHaveCSS('animation-play-state','paused');
 await page.goto('./illustrated/second/');
 // Phase 37 carries the paused preference across illustrated editions.
 // Assert the inherited state rather than toggling it back to running.
 await expect(toggle).toHaveAttribute('aria-pressed','true');
 await expect(page.locator('body')).toHaveAttribute('data-decorative-paused','true');
 await expect(page.locator('.sea-flower').first()).toHaveCSS('animation-play-state','paused');
 await page.locator('[data-special="soil"]').click();
 await expect(page.locator('[data-new-game]')).toHaveAttribute('data-action-state','active');
 await expect(page.locator('[data-new-game]')).toHaveAttribute('data-action-state','idle',{timeout:5000});
 await expect(page.locator('.sea-flower').first()).toHaveCSS('animation-play-state','paused');
 await expect(toggle).toHaveAttribute('aria-pressed','true');
 await toggle.click();
 await expect(toggle).toHaveAttribute('aria-pressed','false');
 await expect(page.locator('.sea-flower').first()).toHaveCSS('animation-play-state','running');
});
test('ambient settings remain exclusive to the illustrated editions',async({page})=>{
 for(const route of ['./','./collection/','./classic/first/','./new-version/','./third-version/','./illustrated/sea-picture/']){
  await page.goto(route);
  await expect(page.locator('[data-ambient-toggle],[data-sky-details],[data-shore-details],[data-workshop-detail]')).toHaveCount(0);
 }
});
test('capture ambient artwork and refreshed controls @screenshots',async({page})=>{
 test.setTimeout(60000);
 const out=resolve('docs/screenshots/ambient-polish');await mkdir(out,{recursive:true});
 await page.emulateMedia({reducedMotion:'reduce'});
 for(const [name,width,height] of [['desktop',1280,800],['mobile',390,844]]){
  await page.setViewportSize({width,height});
  for(const g of games){
   await page.goto('./illustrated/'+g.id+'/');
   await page.evaluate(()=>document.fonts.ready);
   await expect(page.locator(g.detail)).toHaveCount(1);
   await page.screenshot({path:resolve(out,g.id+'-'+name+'.png'),fullPage:true,animations:'disabled'});
  }
 }
});
