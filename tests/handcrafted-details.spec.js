const {test,expect}=require('@playwright/test');
const {mkdir}=require('node:fs/promises');
const {resolve}=require('node:path');
const games=[
 {id:'first',toggle:'[data-pause]',detail:'[data-meadow-bloom]',part:'.handmade-petals',count:9,animation:'handmade-petal-sway'},
 {id:'second',toggle:'[data-ambient-toggle]',detail:'[data-family-textile]',part:'.handmade-textile',count:8,animation:'handmade-thread-light'},
 {id:'third',toggle:'[data-ambient-toggle]',detail:'[data-scarf-stitch]',part:'.handmade-knit',count:1,animation:'handmade-thread-light'}
];
for(const width of [320,390,768,1280]){
 test('handcrafted details remain optional and pointer-inert at '+width,async({page})=>{
  test.setTimeout(45000);
  await page.setViewportSize({width,height:800});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  for(const g of games){
   await page.emulateMedia({reducedMotion:'no-preference'});
   await page.goto('./illustrated/'+g.id+'/');
   const detail=page.locator(g.detail),parts=detail.locator(g.part);
   await expect(detail).toHaveCount(g.count);
   await expect(detail.first()).toHaveAttribute('aria-hidden','true');
   await expect(detail.first()).toHaveCSS('pointer-events','none');
   await expect(detail.locator('image,foreignObject')).toHaveCount(0);
   await expect(parts).toHaveCount(g.count);
   const part=parts.first();
   await expect(part).toHaveCSS('animation-name',g.animation);
   const sample=await part.evaluate(el=>{
    const a=el.getAnimations().find(x=>x.animationName===getComputedStyle(el).animationName);
    const outer=el.parentElement;
    const placement=()=>outer.getAttribute('transform');
    const paint=()=>[getComputedStyle(el).transform,getComputedStyle(el).opacity];
    a.pause();a.currentTime=0;
    const before=placement(),start=paint();
    a.currentTime=a.effect.getTiming().duration;
    const after=placement(),end=paint();
    a.play();return {before,after,start,end};
   });
   expect(sample.before).toBe(sample.after);
   expect(sample.start).not.toEqual(sample.end);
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
test('maritime paper rims are noninteractive and keep their original hit rectangles',async({page})=>{
 await page.goto('./illustrated/second/');
 await expect(page.locator('[data-handmade-rim]')).toHaveCount(3);
 const cards=page.locator('[data-special]');
 await expect(cards).toHaveCount(3);
 for(const card of await cards.all()){
  const rim=card.locator('[data-handmade-rim]');
  await expect(rim).toHaveAttribute('aria-hidden','true');
  await expect(rim).toHaveCSS('pointer-events','none');
  const geometry=await card.evaluate(el=>{
   const hit=el.querySelector('.hit'),rim=el.querySelector('[data-handmade-rim] rect');
   return {hit:[hit.getAttribute('x'),hit.getAttribute('y'),hit.getAttribute('width'),hit.getAttribute('height')],inset:Number(rim.getAttribute('x'))-Number(hit.getAttribute('x')),width:rim.getAttribute('width')};
  });
  expect(geometry.hit.slice(1)).toEqual(['62','240','322']);
  expect(geometry.inset).toBe(12);expect(geometry.width).toBe('216');
 }
 await page.emulateMedia({reducedMotion:'reduce'});
 await expect(cards.first().locator('.handmade-rim-light')).toHaveCSS('animation-name','none');
});
test('new details do not leak into classic editions or static entrances',async({page})=>{
 for(const route of ['./','./collection/','./classic/first/','./new-version/','./third-version/','./illustrated/sea-picture/']){
  await page.goto(route);
  await expect(page.locator('[data-meadow-bloom],[data-family-textile],[data-scarf-stitch],[data-handmade-rim]')).toHaveCount(0);
 }
});
test('capture handcrafted artwork @screenshots',async({page})=>{
 test.setTimeout(60000);
 const out=resolve('docs/screenshots/handcrafted-details');await mkdir(out,{recursive:true});
 await page.emulateMedia({reducedMotion:'reduce'});
 for(const [name,width,height] of [['desktop',1280,800],['mobile',390,844]]){
  await page.setViewportSize({width,height});
  for(const g of games){
   await page.goto('./illustrated/'+g.id+'/');
   await page.evaluate(()=>document.fonts.ready);
   await expect(page.locator(g.detail)).toHaveCount(g.count);
   await page.screenshot({path:resolve(out,g.id+'-'+name+'.png'),fullPage:true,animations:'disabled'});
  }
 }
});
