const {test,expect}=require('@playwright/test');
const {mkdir}=require('node:fs/promises');
const {resolve}=require('node:path');
const games=[
 {id:'first',toggle:'[data-pause]',detail:'[data-snow-reflections]',part:'.storybook-snowlight',count:3,groups:1},
 {id:'second',toggle:'[data-ambient-toggle]',detail:'[data-cabin-reflections]',part:'.storybook-porthole-light',count:6,groups:1},
 {id:'third',toggle:'[data-ambient-toggle]',detail:'[data-display-platform]',part:'.storybook-platform-light',count:16,groups:16}
];
for(const width of [320,390,768,1280]){
 test('storybook depth is local and optional at '+width,async({page})=>{
  test.setTimeout(45000);
  await page.setViewportSize({width,height:800});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  for(const g of games){
   await page.emulateMedia({reducedMotion:'no-preference'});
   await page.goto('./illustrated/'+g.id+'/');
   const groups=page.locator(g.detail),parts=groups.locator(g.part);
   await expect(groups).toHaveCount(g.groups);
   await expect(parts).toHaveCount(g.count);
   await expect(groups.first()).toHaveAttribute('aria-hidden','true');
   await expect(groups.first()).toHaveCSS('pointer-events','none');
   await expect(groups.locator('image,foreignObject')).toHaveCount(0);
   const part=parts.first();
   await expect(part).toHaveCSS('animation-name','storybook-reflection');
   const sample=await part.evaluate(el=>{
    const a=el.getAnimations().find(x=>x.animationName==='storybook-reflection');
    const matrix=()=>{const m=el.getCTM();return [m.a,m.b,m.c,m.d,m.e,m.f]};
    a.pause();a.currentTime=0;
    const before=matrix(),start=getComputedStyle(el).opacity;
    a.currentTime=a.effect.getTiming().duration;
    const after=matrix(),end=getComputedStyle(el).opacity;
    a.play();return {before,after,start,end};
   });
   expect(sample.before).toEqual(sample.after);
   expect(sample.start).not.toBe(sample.end);
   await page.locator(g.toggle).click();
   await expect(part).toHaveCSS('animation-play-state','paused');
   await page.locator(g.toggle).click();
   await expect(part).toHaveCSS('animation-play-state','running');
   await page.emulateMedia({reducedMotion:'reduce'});
   await expect(part).toHaveCSS('animation-name','none');
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBeTruthy();
  }
  expect(errors).toEqual([]);
 });
}
test('workshop platforms preserve exact panel clone and cleanup',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto('./illustrated/third/');
 await expect(page.locator('.penguin [data-display-platform]')).toHaveCount(0);
 const panel=page.locator('[data-panel="round"]');
 const parity=await panel.evaluate(el=>{
  const original=el.querySelector('svg').innerHTML;
  el.click();
  const copy=el.closest('[data-third-game]').querySelector('[data-effects] [data-display-platform]');
  return {original,clone:copy?.ownerSVGElement.innerHTML};
 });
 expect(parity.clone).toBe(parity.original);
 await expect(page.locator('[data-third-game]')).toHaveAttribute('data-action-state','idle');
 await expect(page.locator('[data-effects] > *')).toHaveCount(0);
 await expect(page.locator('[data-display-platform]')).toHaveCount(16);
});
test('storybook details stay exclusive to illustrated routes',async({page})=>{
 for(const route of ['./','./collection/','./classic/first/','./new-version/','./third-version/','./illustrated/sea-picture/']){
  await page.goto(route);
  await expect(page.locator('[data-mountain-facets],[data-snow-reflections],[data-cabin-reflections],[data-display-platform]')).toHaveCount(0);
 }
});
test('capture storybook depth @screenshots',async({page})=>{
 test.setTimeout(60000);
 const out=resolve('docs/screenshots/storybook-depth');await mkdir(out,{recursive:true});
 await page.emulateMedia({reducedMotion:'reduce'});
 for(const [name,width,height] of [['desktop',1280,800],['mobile',390,844]]){
  await page.setViewportSize({width,height});
  for(const g of games){
   await page.goto('./illustrated/'+g.id+'/');
   await page.evaluate(()=>document.fonts.ready);
   await expect(page.locator(g.detail)).toHaveCount(g.groups);
   await page.screenshot({path:resolve(out,g.id+'-'+name+'.png'),fullPage:true,animations:'disabled'});
  }
 }
});
