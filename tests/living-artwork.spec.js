const {test,expect}=require('@playwright/test');
const {mkdir}=require('node:fs/promises');
const {resolve}=require('node:path');
const games=[
 {id:'first',toggle:'[data-pause]',detail:'[data-cloud-detail]',part:'.notebook-cloud-light',count:1},
 {id:'second',toggle:'[data-ambient-toggle]',detail:'[data-shore-polish]',part:'.notebook-shore-light',count:5},
 {id:'third',toggle:'[data-ambient-toggle]',detail:'[data-ice-polish]',part:'.notebook-ice-light',count:1}
];
for(const width of [320,390,768,1280]){
 test('surface details preserve layout and motion preferences at '+width,async({page})=>{
  test.setTimeout(45000);
  await page.setViewportSize({width,height:800});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  for(const g of games){
   await page.emulateMedia({reducedMotion:'no-preference'});
   await page.goto('./illustrated/'+g.id+'/');
   const detail=page.locator(g.detail),parts=detail.locator(g.part);
   await expect(detail).toHaveCount(1);
   await expect(detail).toHaveAttribute('aria-hidden','true');
   await expect(detail).toHaveCSS('pointer-events','none');
   await expect(detail.locator('image,foreignObject')).toHaveCount(0);
   await expect(parts).toHaveCount(g.count);
   const part=parts.first();
   await expect(part).toHaveCSS('animation-name','notebook-surface-light');
   const sample=await part.evaluate(el=>{
    const a=el.getAnimations().find(x=>x.animationName==='notebook-surface-light');
    a.pause();const matrix=()=>{const m=el.getCTM();return [m.a,m.b,m.c,m.d,m.e,m.f]};
    a.currentTime=0;
    const before=matrix(),opacity1=getComputedStyle(el).opacity;
    a.currentTime=a.effect.getTiming().duration;
    const after=matrix(),opacity2=getComputedStyle(el).opacity;
    a.play();return {before,after,opacity1,opacity2};
   });
   // The cloud's preexisting parent motion is deliberately excluded from this
   // check by sampling the same synchronous task; its own highlight only fades.
   expect(sample.before).toEqual(sample.after);
   expect(sample.opacity1).not.toBe(sample.opacity2);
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
test('active workshop feedback is temporary and not blocked by ambient pause',async({page})=>{
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.goto('./illustrated/third/');
 await page.locator('[data-ambient-toggle]').click();
 await page.locator('[data-object="ring"]').click();
 const panel=page.locator('[data-panel="round"]');
 await panel.click();
 await expect(panel).toHaveClass(/is-active/);
 await expect(panel).toHaveCSS('animation-name','notebook-active-paint');
 await expect(panel).toHaveCSS('animation-play-state','running');
 await expect(panel.locator('.label')).toHaveCSS('text-decoration-line','underline');
 await expect(page.locator('[data-third-game]')).toHaveAttribute('data-action-state','idle');
 await expect(panel).not.toHaveClass(/is-active/);
 await expect(panel).toHaveCSS('animation-name','none');
 await expect(page.locator('[data-effects] .effect')).toHaveCount(0);
 await expect(page.locator('.notebook-ice-light')).toHaveCSS('animation-play-state','paused');
});
test('new surface details are exclusive to illustrated drawings',async({page})=>{
 for(const route of ['./','./collection/','./classic/first/','./new-version/','./third-version/','./illustrated/sea-picture/']){
  await page.goto(route);
  await expect(page.locator('[data-cloud-detail],[data-shore-polish],[data-ice-polish]')).toHaveCount(0);
 }
});
test('capture living artwork and controls @screenshots',async({page})=>{
 test.setTimeout(60000);
 const out=resolve('docs/screenshots/living-artwork');await mkdir(out,{recursive:true});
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
