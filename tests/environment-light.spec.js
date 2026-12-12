const {test,expect}=require('@playwright/test');
const {mkdir}=require('node:fs/promises');
const {resolve}=require('node:path');
const games=[
 {id:'first',toggle:'[data-pause]',detail:'[data-water-light="landscape"]',part:'.environment-shimmer',count:18,animation:'environment-shimmer'},
 {id:'second',toggle:'[data-ambient-toggle]',detail:'[data-water-light="maritime"]',part:'.environment-shimmer',count:13,animation:'environment-shimmer'},
 {id:'third',toggle:'[data-ambient-toggle]',detail:'[data-workshop-light]',part:'.workshop-light-dots',count:6,animation:'ambient-shine'}
];
const retired=/\/(?:assets\/illustrated\/row-\d\.webp|assets\/production\/(?:stickers|objects|parts|paper|binding)\.webp|js\/illustrated-art\.js)(?:\?|$)/;
for(const width of [320,390,768,1280]){
 test('layered lighting is visible, decorative and optional at '+width,async({page})=>{
  test.setTimeout(30000);
  await page.setViewportSize({width,height:800});
  await page.emulateMedia({reducedMotion:'no-preference'});
  const errors=[],bad=[];
  page.on('pageerror',err=>errors.push(err.message));
  page.on('request',req=>{if(retired.test(req.url()))bad.push(req.url())});
  page.on('response',res=>{if(res.status()>=400)bad.push(res.url())});
  for(const g of games){
   await page.goto('./illustrated/'+g.id+'/');
   const parts=page.locator(g.detail+' '+g.part);
   await expect(parts).toHaveCount(g.count);
   await expect(parts.first()).toHaveCSS('animation-name',g.animation);
   const detail=page.locator(g.detail);
   await expect(detail.first()).toHaveAttribute('aria-hidden','true');
   await expect(detail.first()).toHaveCSS('pointer-events','none');
   await expect(detail.locator('image,foreignObject')).toHaveCount(0);
   // Verify that only the inner decorative element animates.
   const result=await parts.first().evaluate(el=>{
    const a=el.getAnimations().find(x=>x.animationName===getComputedStyle(el).animationName);
    const outer=el.parentElement;
    const pos=()=>{const m=outer.getScreenCTM();return [m.a,m.b,m.c,m.d,m.e,m.f]};
    a.pause();a.currentTime=0;
    const before=pos(),v1=getComputedStyle(el).opacity;
    a.currentTime=a.effect.getTiming().duration;
    const after=pos(),v2=getComputedStyle(el).opacity;
    a.play();return {before,after,v1,v2};
   });
   expect(result.v1).not.toBe(result.v2);
   for(let i=0;i<6;i++)expect(Math.abs(result.before[i]-result.after[i])).toBeLessThan(.01);
   if(g.id==='first')await expect(page.locator('[data-meadow-detail] .environment-grass')).toHaveCount(9);
   if(g.id==='second')await expect(page.locator('.environment-foam')).toHaveCount(1);
   await page.locator(g.toggle).click();
   await expect(parts.first()).toHaveCSS('animation-play-state','paused');
   await page.locator(g.toggle).click();
   await expect(parts.first()).toHaveCSS('animation-play-state','running');
   await page.emulateMedia({reducedMotion:'reduce'});
   await expect(parts.first()).toHaveCSS('animation-name','none');
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBeTruthy();
   await page.emulateMedia({reducedMotion:'no-preference'});
  }
  expect(bad).toEqual([]);expect(errors).toEqual([]);
 });
}
test('archived artwork is never requested across the nine public routes',async({page})=>{
 test.setTimeout(60000);
 const bad=[];page.on('request',req=>{if(retired.test(req.url()))bad.push(req.url())});
 page.on('response',res=>{if(res.status()>=400)bad.push(res.url())});
 for(const route of ['./','./collection/','./classic/first/','./new-version/','./third-version/','./illustrated/first/','./illustrated/second/','./illustrated/third/','./illustrated/sea-picture/']){
  await page.goto(route);
  await page.evaluate(()=>document.fonts.ready);
  await page.waitForLoadState('networkidle');
 }
 expect(bad).toEqual([]);
});
test('workshop lighting remains decorative during selection and local effects',async({page})=>{
 await page.goto('./illustrated/third/');
 await page.emulateMedia({reducedMotion:'reduce'});
 const scene=page.locator('[data-third-game]');
 await expect(scene.locator('[data-workshop-light]')).toHaveCount(6);
 await page.locator('[data-object="vials"]').click();
 await expect(page.locator('[data-object="vials"]')).toHaveAttribute('aria-pressed','true');
 const parity=await page.locator('[data-panel="round"]').evaluate(el=>{
  const original=el.querySelector('svg').innerHTML;
  el.click();
  const copy=el.closest('[data-third-game]').querySelector('[data-effects] [data-workshop-art="round"]');
  return {original,copy:copy?.ownerSVGElement.innerHTML};
 });
 expect(parity.copy).toBe(parity.original);
 await expect(scene).toHaveAttribute('data-action-state','idle');
 await expect(scene.locator('[data-effects] .effect')).toHaveCount(0);
 await expect(scene.locator('[data-workshop-light]')).toHaveCount(6);
});
test('capture environmental lighting and refined cards @screenshots',async({page})=>{
 test.setTimeout(60000);
 const out=resolve('docs/screenshots/environment-light');await mkdir(out,{recursive:true});
 await page.emulateMedia({reducedMotion:'reduce'});
 for(const [name,width,height] of [['desktop',1280,800],['mobile',390,844]]){
  await page.setViewportSize({width,height});
  for(const [id,part] of [['first','[data-living-scene]'],['second','[data-page="lower"]'],['third','[data-upper]']]){
   await page.goto('./illustrated/'+id+'/');await page.evaluate(()=>document.fonts.ready);
   await page.locator(part).screenshot({path:resolve(out,id+'-'+name+'-details.png'),animations:'disabled'});
   await page.screenshot({path:resolve(out,id+'-'+name+'-full.png'),fullPage:true,animations:'disabled'});
  }
 }
});
