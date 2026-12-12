const {test,expect}=require('@playwright/test');
const {mkdir}=require('node:fs/promises');
const {resolve}=require('node:path');
const games=[
 {id:'first',toggle:'[data-pause]',detail:'[data-wing-jewels]',part:'.playful-wing-jewels',count:3},
 {id:'second',toggle:'[data-ambient-toggle]',detail:'[data-ship-paint]',part:'.playful-hull-beads',count:1},
 {id:'third',toggle:'[data-ambient-toggle]',detail:'[data-penguin-scarf-pin]',part:'.playful-pin-light',count:1}
];
for(const width of [320,390,768,1280]){
 test('painted character details and workshop feedback at '+width, {tag:width===390?['@fast']:[]}, async ({page})=>{
  test.setTimeout(45000);
  await page.setViewportSize({width,height:800});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  for(const g of games){
   await page.emulateMedia({reducedMotion:'no-preference'});
   await page.goto('./illustrated/'+g.id+'/');
   const groups=page.locator(g.detail),part=page.locator(g.part).first();
   await expect(groups).toHaveCount(g.count);
   await expect(groups.first()).toHaveAttribute('aria-hidden','true');
   await expect(groups.first()).toHaveCSS('pointer-events','none');
   await expect(part).toHaveCSS('animation-name','playful-painted-shine');
   await page.locator(g.toggle).click();
   await expect(part).toHaveCSS('animation-play-state','paused');
   await page.locator(g.toggle).click();
   await expect(part).toHaveCSS('animation-play-state','running');
   await page.emulateMedia({reducedMotion:'reduce'});
   await expect(part).toHaveCSS('animation-name','none');
   await expect(part).toBeVisible();
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBeTruthy();
  }
  await expect(page.locator('.upper-layout [data-workshop-selection-sparks]')).toHaveCount(5);
  await expect(page.locator('.lower-layout [data-workshop-selection-sparks]')).toHaveCount(0);
  await page.emulateMedia({reducedMotion:'no-preference'});
  const ring=page.locator('[data-object="ring"]'),pilot=page.locator('[data-object="pilot"]');
  const sparks=ring.locator('[data-workshop-selection-sparks]');
  await expect(sparks).toBeHidden();
  const result=await ring.evaluate(el=>{
   const geometry=()=>{const r=el.getBoundingClientRect();return [r.x+scrollX,r.y+scrollY,r.width,r.height]};
   const before=geometry();el.click();
   const group=el.querySelector('[data-workshop-selection-sparks]');
   return {before,after:geometry(),visible:getComputedStyle(group).visibility,
     animation:getComputedStyle(group.querySelector('.playful-selection-star')).animationName,
     state:el.closest('[data-third-game]').dataset.actionState};
  });
  expect(result.before).toEqual(result.after);
  expect(result.visible).toBe('visible');
  expect(result.animation).toBe('playful-sticker-pop');
  expect(result.state).toBe('idle');
  await pilot.click();
  await expect(sparks).toBeHidden();
  await expect(pilot.locator('[data-workshop-selection-sparks]')).toBeVisible();
  await page.emulateMedia({reducedMotion:'reduce'});
  await expect(pilot.locator('.playful-selection-star').first()).toHaveCSS('animation-name','none');
  await expect(pilot.locator('[data-workshop-selection-sparks]')).toBeVisible();
  await pilot.click();
  await expect(pilot.locator('[data-workshop-selection-sparks]')).toBeHidden();
  expect(errors).toEqual([]);
 });
}
test('new details stay on illustrated routes and gallery stays static', {tag:'@fast'}, async ({page})=>{
 for(const route of ['./','./collection/','./classic/first/','./new-version/','./third-version/','./illustrated/sea-picture/']){
  await page.goto(route);
  await expect(page.locator('[data-wing-jewels],[data-ship-paint],[data-penguin-scarf-pin],[data-workshop-selection-sparks]')).toHaveCount(0);
  if(route==='./'||route==='./collection/'){
   await expect(page.getByRole('link')).toHaveCount(7);
   await expect(page.locator('.play-label')).toHaveCount(3);
  }
 }
});
test('capture playful character reactions @screenshots',async({page})=>{
 test.setTimeout(60000);
 const out=resolve('docs/screenshots/playful-character-reactions');await mkdir(out,{recursive:true});
 await page.emulateMedia({reducedMotion:'reduce'});
 for(const [name,width,height] of [['desktop',1280,800],['mobile',390,844]]){
  await page.setViewportSize({width,height});
  await page.goto('./collection/');await page.evaluate(()=>document.fonts.ready);
  await page.screenshot({path:resolve(out,'gallery-'+name+'.png'),fullPage:true,animations:'disabled'});
  for(const g of games){
   await page.goto('./illustrated/'+g.id+'/');await page.evaluate(()=>document.fonts.ready);
   await expect(page.locator(g.detail)).toHaveCount(g.count);
   if(g.id==='third')await page.locator('[data-object="ring"]').click();
   await page.screenshot({path:resolve(out,g.id+'-'+name+'.png'),fullPage:true,animations:'disabled'});
  }
 }
});
