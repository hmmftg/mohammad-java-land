const {test,expect}=require('@playwright/test');
const {mkdir}=require('node:fs/promises');
const {resolve}=require('node:path');

for(const [width,columns] of [[320,3],[390,3],[480,4],[768,5],[1280,5]]){
 test('compact first edition cards have readable labels and touch bounds at '+width,async({page})=>{
  await page.setViewportSize({width,height:800});
  await page.goto('./illustrated/first/');
  const grid=page.locator('.living-tools');
  await expect(grid.locator('button')).toHaveCount(10);
  expect(await grid.evaluate(el=>getComputedStyle(el).gridTemplateColumns.trim().split(/\s+/).length)).toBe(columns);
  for(const button of await grid.locator('button').all()){
   const size=await button.boundingBox();
   expect(size.width).toBeGreaterThanOrEqual(44);expect(size.height).toBeGreaterThanOrEqual(44);
   const fit=await button.locator('span').evaluate(el=>({width:el.clientWidth,scroll:el.scrollWidth,visible:el.getBoundingClientRect().height>0}));
   expect(fit.visible).toBeTruthy();expect(fit.scroll).toBeLessThanOrEqual(fit.width+1);
  }
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBeTruthy();
 });
}
async function independentMotion(part,name){
 await expect(part).toHaveCSS('animation-name',name);
 const motion=await part.evaluate(el=>{
  const animation=el.getAnimations().find(a=>a.animationName===getComputedStyle(el).animationName);
  if(!animation)throw Error('Missing local character animation');
  const outer=el.parentElement;
  const placement=()=>{const m=outer.getScreenCTM();return [m.a,m.b,m.c,m.d,m.e,m.f]};
  animation.pause();
  animation.currentTime=0;
  const before=placement(),start=getComputedStyle(el).transform;
  animation.currentTime=animation.effect.getTiming().duration;
  const after=placement(),end=getComputedStyle(el).transform;
  animation.play();
  return {before,after,start,end};
 });
 expect(motion.end).not.toBe(motion.start);
 for(let i=0;i<6;i++)expect(Math.abs(motion.before[i]-motion.after[i])).toBeLessThan(.01);
}
for(const width of [320,1280]){
 test('all family faces and clothing preserve their original figures at '+width,async({page})=>{
  await page.setViewportSize({width,height:800});
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.goto('./illustrated/second/');
  const row=page.locator('[data-family]');
  await expect(row.locator(':scope > g')).toHaveCount(8);
  await expect(row.locator('.sea-family-face')).toHaveCount(8);
  await expect(row.locator('.sea-family-shadow')).toHaveCount(8);
  await expect(row.locator('.sea-family-outfit')).toHaveCount(8);
  await expect(row.locator('.sea-family-face .family-eye')).toHaveCount(16);
  await expect(row.locator('.sea-family-face .paint-cheeks')).toHaveCount(8);
  await expect(row.locator('.family-arm')).toHaveCount(16);
  await expect(row.locator('.family-leg')).toHaveCount(16);
  await expect(row.locator('image,foreignObject')).toHaveCount(0);
  await independentMotion(row.locator('.sea-family-face').first(),'character-nod');
  const toggle=page.locator('[data-ambient-toggle]');
  await toggle.click();
  await expect(row.locator('.sea-family-face').first()).toHaveCSS('animation-play-state','paused');
  await expect(row.locator('.family-eye').first()).toHaveCSS('animation-play-state','paused');
  await toggle.click();
  await expect(row.locator('.sea-family-face').first()).toHaveCSS('animation-play-state','running');
  await page.emulateMedia({reducedMotion:'reduce'});
  await expect(row.locator('.sea-family-face').first()).toHaveCSS('animation-name','none');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBeTruthy();
 });
 test('workshop character faces and penguin scarf have independent motion at '+width,async({page})=>{
  await page.setViewportSize({width,height:800});
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.goto('./illustrated/third/');
  const scene=page.locator('[data-third-game]');
  await expect(scene.locator('[data-workshop-art]')).toHaveCount(17);
  await expect(scene.locator('.workshop-person-face')).toHaveCount(7);
  await expect(scene.locator('.workshop-person-eyes')).toHaveCount(7);
  await expect(scene.locator('[data-panel="family"] .workshop-person-face')).toHaveCount(4);
  await expect(scene.locator('.penguin .workshop-scarf')).toHaveCount(1);
  await independentMotion(scene.locator('.workshop-person-face').first(),'character-nod');
  await independentMotion(scene.locator('.penguin .workshop-scarf'),'character-scarf');
  await expect(scene.locator('.workshop-person-eyes').first()).toHaveCSS('animation-name','workshop-blink');
  const toggle=page.locator('[data-ambient-toggle]');
  await toggle.click();
  for(const selector of ['.workshop-person-face','.workshop-person-eyes','.workshop-scarf']){
   await expect(scene.locator(selector).first()).toHaveCSS('animation-play-state','paused');
  }
  await toggle.click();
  await expect(scene.locator('.workshop-scarf')).toHaveCSS('animation-play-state','running');
  await page.emulateMedia({reducedMotion:'reduce'});
  for(const selector of ['.workshop-person-face','.workshop-person-eyes','.workshop-scarf']){
   await expect(scene.locator(selector).first()).toHaveCSS('animation-name','none');
  }
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBeTruthy();
 });
}
test('character details remain exclusive to enhanced editions',async({page})=>{
 for(const route of ['./','./collection/','./classic/first/','./new-version/','./third-version/','./illustrated/sea-picture/']){
  await page.goto(route);
  await expect(page.locator('.sea-family-face,.sea-family-outfit,.workshop-person-face,.workshop-scarf')).toHaveCount(0);
 }
});
test('capture character details and compact layout @screenshots',async({page})=>{
 test.setTimeout(60000);
 const out=resolve('docs/screenshots/character-polish');await mkdir(out,{recursive:true});
 await page.emulateMedia({reducedMotion:'reduce'});
 for(const [name,width,height] of [['desktop',1280,800],['mobile',390,844]]){
  await page.setViewportSize({width,height});
  for(const [id,part] of [['first','.living-tools'],['second','[data-family]'],['third','[data-upper]']]){
   await page.goto('./illustrated/'+id+'/');await page.evaluate(()=>document.fonts.ready);
   await page.locator(part).screenshot({path:resolve(out,id+'-'+name+'-detail.png'),animations:'disabled'});
   await page.screenshot({path:resolve(out,id+'-'+name+'-full.png'),fullPage:true,animations:'disabled'});
  }
 }
});
