const {test,expect}=require('@playwright/test');
const {mkdir}=require('node:fs/promises');
const {resolve}=require('node:path');
const games=[
 {id:'first',toggle:'[data-pause]',detail:'[data-sun-smile]',part:'.playful-sun-eyes',count:1,animation:'playful-sun-blink',property:'transform',fraction:.46},
 {id:'second',toggle:'[data-ambient-toggle]',detail:'[data-sprout-color]',part:'.playful-leaf-dew',count:1,animation:'playful-dew-glow',property:'opacity',fraction:1},
 {id:'third',toggle:'[data-ambient-toggle]',detail:'[data-snow-crystal]',part:'.playful-snow-twirl',count:4,animation:'playful-snow-spin',property:'transform',fraction:.25}
];
for(const width of [320,390,768,1280]){
 test('playful notebook details respect local pivots at '+width,async({page})=>{
  test.setTimeout(45000);
  await page.setViewportSize({width,height:800});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  for(const g of games){
   await page.emulateMedia({reducedMotion:'no-preference'});
   await page.goto('./illustrated/'+g.id+'/');
   const groups=page.locator(g.detail),parts=page.locator(g.part);
   await expect(groups).toHaveCount(g.count);
   await expect(parts).toHaveCount(g.count);
   await expect(groups.first()).toHaveAttribute('aria-hidden','true');
   await expect(groups.first()).toHaveCSS('pointer-events','none');
   await expect(parts.first()).toHaveCSS('animation-name',g.animation);
   const sample=await parts.first().evaluate((el,{property,fraction,animation})=>{
    const a=el.getAnimations().find(x=>x.animationName===animation);
    const outer=el.parentElement;
    const matrix=()=>{const m=outer.getCTM();return [m.a,m.b,m.c,m.d,m.e,m.f]};
    a.pause();
    const timing=a.effect.getTiming(),delay=timing.delay,duration=timing.duration;
    a.currentTime=delay;
    const before=matrix(),start=getComputedStyle(el)[property];
    a.currentTime=delay+duration*fraction;
    const after=matrix(),end=getComputedStyle(el)[property];
    a.play();return {before,after,start,end};
   },g);
   expect(sample.before).toEqual(sample.after);
   expect(sample.start).not.toBe(sample.end);
   await expect(page.locator(g.toggle)).toHaveCount(1);
   await page.locator(g.toggle).click();
   await expect(parts.first()).toHaveCSS('animation-play-state','paused');
   await page.locator(g.toggle).click();
   await expect(parts.first()).toHaveCSS('animation-play-state','running');
   await page.emulateMedia({reducedMotion:'reduce'});
   await expect(parts.first()).toHaveCSS('animation-name','none');
   await expect(parts.first()).toBeVisible();
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBeTruthy();
   if(g.id==='third'){
    await expect(page.locator('.penguin .workshop-snow')).toHaveCount(4);
    await expect(page.locator('.penguin [data-penguin-eye-shine] circle')).toHaveCount(2);
   }
  }
  expect(errors).toEqual([]);
 });
}
test('scrapbook decorations preserve the original static gallery links',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 for(const route of ['./','./collection/']){
  await page.goto(route);
  await expect(page.getByRole('link')).toHaveCount(7);
  const covers=page.locator('.drawing-cover');
  await expect(covers).toHaveCount(3);
  for(const cover of await covers.all()){
   const paint=await cover.evaluate(el=>{
    const pseudo=getComputedStyle(el,'::before');
    return {content:pseudo.content,events:pseudo.pointerEvents,animation:pseudo.animationName};
   });
   expect(paint).toEqual({content:'""',events:'none',animation:'none'});
  }
 }
 for(const route of ['./classic/first/','./new-version/','./third-version/','./illustrated/sea-picture/']){
  await page.goto(route);
  await expect(page.locator('[data-sun-smile],[data-sprout-color],[data-snow-crystal]')).toHaveCount(0);
 }
});
test('capture playful notebook details @screenshots',async({page})=>{
 test.setTimeout(60000);
 const out=resolve('docs/screenshots/playful-notebook');await mkdir(out,{recursive:true});
 await page.emulateMedia({reducedMotion:'reduce'});
 for(const [name,width,height] of [['desktop',1280,800],['mobile',390,844]]){
  await page.setViewportSize({width,height});
  await page.goto('./collection/');await page.evaluate(()=>document.fonts.ready);
  await page.screenshot({path:resolve(out,'gallery-'+name+'.png'),fullPage:true,animations:'disabled'});
  for(const g of games){
   await page.goto('./illustrated/'+g.id+'/');await page.evaluate(()=>document.fonts.ready);
   await expect(page.locator(g.detail)).toHaveCount(g.count);
   await page.screenshot({path:resolve(out,g.id+'-'+name+'.png'),fullPage:true,animations:'disabled'});
  }
 }
});
