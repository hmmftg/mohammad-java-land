const {test,expect}=require('@playwright/test');
const {mkdir}=require('node:fs/promises');
const {resolve}=require('node:path');
const games=[
 {id:'first',toggle:'[data-pause]',detail:'[data-meadow-butterflies]',part:'.storybook-butterfly-wings',count:3,animation:'storybook-wing-fold',property:'transform'},
 {id:'second',toggle:'[data-ambient-toggle]',detail:'[data-glass-condensation]',part:'.storybook-glass-drop',count:4,animation:'storybook-drop-shimmer',property:'opacity'},
 {id:'third',toggle:'[data-ambient-toggle]',detail:'[data-penguin-expression]',part:'.storybook-penguin-blush',count:1,animation:'storybook-blush-light',property:'opacity'}
];
for(const width of [320,390,768,1280]){
 test('living storybook accents preserve placement and motion settings at '+width,async({page})=>{
  test.setTimeout(45000);
  await page.setViewportSize({width,height:800});
  const errors=[];page.on('pageerror',err=>errors.push(err.message));
  for(const g of games){
   await page.emulateMedia({reducedMotion:'no-preference'});
   await page.goto('./illustrated/'+g.id+'/');
   const group=page.locator(g.detail),parts=group.locator(g.part);
   await expect(group).toHaveCount(1);
   await expect(group).toHaveAttribute('aria-hidden','true');
   await expect(group).toHaveCSS('pointer-events','none');
   await expect(group.locator('image,foreignObject')).toHaveCount(0);
   await expect(parts).toHaveCount(g.count);
   const part=parts.first();
   await expect(part).toHaveCSS('animation-name',g.animation);
   const sample=await part.evaluate((el,prop)=>{
    const a=el.getAnimations().find(x=>x.animationName===getComputedStyle(el).animationName);
    const outer=el.parentElement;
    const matrix=()=>{const m=outer.getCTM();return [m.a,m.b,m.c,m.d,m.e,m.f]};
    a.pause();a.currentTime=0;
    const before=matrix(),start=getComputedStyle(el)[prop];
    a.currentTime=a.effect.getTiming().duration;
    const after=matrix(),end=getComputedStyle(el)[prop];
    a.play();return {before,after,start,end};
   },g.property);
   expect(sample.before).toEqual(sample.after);
   expect(sample.start).not.toBe(sample.end);
   await page.locator(g.toggle).click();
   await expect(part).toHaveCSS('animation-play-state','paused');
   await page.locator(g.toggle).click();
   await expect(part).toHaveCSS('animation-play-state','running');
   await page.emulateMedia({reducedMotion:'reduce'});
   await expect(part).toHaveCSS('animation-name','none');
   await expect(part).toBeVisible();
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBeTruthy();
  }
  expect(errors).toEqual([]);
 });
}
test('selected labels have an additional non-color cue',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto('./illustrated/first/');
 const region=page.locator('.living-region').first();
 await region.click();
 await expect(region).toHaveAttribute('aria-pressed','true');
 await expect(region.locator('span')).toHaveCSS('text-decoration-line','underline');
 await page.goto('./illustrated/third/');
 const object=page.locator('[data-object="ring"]');
 await object.click();
 await expect(object).toHaveAttribute('aria-pressed','true');
 await expect(object.locator('.label')).toHaveCSS('text-decoration-line','underline');
});
test('living accents remain exclusive to the illustrated notebooks',async({page})=>{
 for(const route of ['./','./collection/','./classic/first/','./new-version/','./third-version/','./illustrated/sea-picture/']){
  await page.goto(route);
  await expect(page.locator('[data-meadow-butterflies],[data-glass-condensation],[data-penguin-expression]')).toHaveCount(0);
 }
});
test('capture living storybook accents @screenshots',async({page})=>{
 test.setTimeout(60000);
 const out=resolve('docs/screenshots/living-storybook-accents');await mkdir(out,{recursive:true});
 await page.emulateMedia({reducedMotion:'reduce'});
 for(const [name,width,height] of [['desktop',1280,800],['mobile',390,844]]){
  await page.setViewportSize({width,height});
  for(const g of games){
   await page.goto('./illustrated/'+g.id+'/');await page.evaluate(()=>document.fonts.ready);
   await expect(page.locator(g.detail)).toHaveCount(1);
   await page.screenshot({path:resolve(out,g.id+'-'+name+'.png'),fullPage:true,animations:'disabled'});
  }
 }
});
