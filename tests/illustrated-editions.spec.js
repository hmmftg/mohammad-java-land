const { test, expect } = require('@playwright/test');
const { mkdir } = require('node:fs/promises');
const { resolve } = require('node:path');
// Read the source asset manifest as JSON in the CommonJS Playwright runner.
// The release suite asserts that it matches the browser module's catalogue.
const productionCatalog = require('../docs/production-assets.json');
// Game 1 uses a 2100 ms display and an 850 ms resolution phase.
// A 3000 ms global assertion timeout leaves only 50 ms for frame scheduling.
const livingDisplayTimeout = 6000;
const drawings = [
 {id:'first',title:'نقاشی اول',classic:'./',scene:'[data-game-scene]',control:'[data-tool-id="tool-01"]',art:'[data-tool-id="tool-01"] [data-tool-svg="delta"]',count:'[data-tool-id]',n:10},
 {id:'second',title:'نقاشی دوم',classic:'./new-version/',scene:'[data-new-game]',control:'[data-special="water"]',art:'[data-special="water"] [data-illustration="water"]',count:'[data-special]',n:3},
 {id:'third',title:'نقاشی سوم',classic:'./third-version/',scene:'[data-third-game]',control:'[data-panel="rotor"]',art:'[data-panel="rotor"] [data-illustration="rotor"]',count:'[data-panel]',n:11}
];

test('collection offers classic and new editions with independent links',async({page})=>{
  await page.goto('./collection/');
  await expect(page.locator('.drawing-card')).toHaveCount(3);
  await expect(page.locator('.edition-link')).toHaveCount(4);
  for(const drawing of drawings){
    await page.goto('./collection/');
    const choice=page.getByRole('link',{name:'نسخهٔ جدید '+drawing.title,exact:true});
    await expect(choice).toHaveAttribute('href','../illustrated/'+drawing.id+'/');
    await choice.click();
    await expect(page.locator('body')).toHaveAttribute('data-edition','illustrated');
    await expect(page.locator(drawing.scene)).toBeVisible();
    await expect(page.locator(drawing.art)).toBeVisible();
    await page.getByRole('link',{name:'نسخهٔ قبلی',exact:true}).click();
    await expect(page.locator(drawing.scene)).toBeVisible();
    await expect(page.locator('body')).not.toHaveAttribute('data-edition','illustrated');
    await expect(page.locator('[data-illustration]')).toHaveCount(0);
  }
});

for(const viewport of [{width:320,height:568},{width:1280,height:800}]){
 test('illustrated editions render local assets and preserve interaction counts at '+viewport.width,async({page})=>{
  test.setTimeout(30000);
  await page.setViewportSize(viewport);
  const errors=[],bad=[];
  const origin=new URL(test.info().project.use.baseURL).origin;
  page.on('pageerror',err=>errors.push(err.message));
  page.on('requestfailed',req=>bad.push(req.url()));
  page.on('response',res=>{if(res.status()>=400||new URL(res.url()).origin!==origin)bad.push(res.url())});
  for(const drawing of drawings){
   await page.goto('./illustrated/'+drawing.id+'/');
   await expect(page.locator(drawing.art)).toBeVisible();
   await expect(page.locator(drawing.count)).toHaveCount(drawing.n);
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBeTruthy();
   const assetSelector=drawing.id==='first'?'[data-production-art] image':'.edition-sprite image';
   const decoded=await page.locator(assetSelector).evaluateAll(async images=>{
    const urls=[...new Set(images.map(el=>el.getAttribute('href')))];
    return Promise.all(urls.map(async url=>{const img=new Image();img.src=url;await img.decode();return {url,width:img.naturalWidth,height:img.naturalHeight}}));
   });
   expect(decoded.length).toBeGreaterThan(0);
   if(drawing.id==='first')await expect(page.locator('[data-living-scene] image,[data-living-scene] foreignObject')).toHaveCount(0);
   for(const image of decoded){
     const path=new URL(image.url).pathname;
     expect(path).toContain('/assets/production/');
     const asset=Object.values(productionCatalog.atlases).find(a=>path.endsWith('/'+a.file));
     expect(asset).toBeDefined();
     expect([image.width,image.height]).toEqual([asset.width,asset.height]);
   }
   if(drawing.id==='third')await expect(page.locator('[data-object]')).toHaveCount(5);
   if(drawing.id==='second')await expect(page.locator('[data-family] > g')).toHaveCount(8);
   await page.locator(drawing.control).click();
   if(drawing.id==='first')await page.locator('[data-start]').click();
   await expect(page.locator(drawing.scene)).toHaveAttribute('data-action-state','active');
   if(drawing.id==='first'){
    const preview=page.locator('[data-flight-art]');
    await expect(preview.locator('[data-tool-svg="delta"]')).toHaveCount(1);
    expect(await preview.innerHTML()).toBe(await page.locator(drawing.control+' .tool-art').innerHTML());
    await expect(page.locator('[data-flight]')).toHaveCSS('animation-name','none');
   }
   if(drawing.id==='first'){
    await expect(page.locator(drawing.scene)).toHaveAttribute('data-action-state','idle',{timeout:livingDisplayTimeout});
    await expect(page.locator('[data-flight]')).toHaveAttribute('visibility','hidden');
    await expect(page.locator('[data-source-art]')).toHaveAttribute('visibility','visible');
    await expect(page.locator('[data-arrival] > *,[data-trail] > *')).toHaveCount(0);
    await expect(page.locator('[data-start]')).toBeEnabled();
    await expect(page.locator('[data-replay]')).toBeEnabled();
    await expect(page.locator('[data-status]')).toHaveText('آفرین! نمایش کامل شد');
   }else{
    await expect(page.locator(drawing.scene)).toHaveAttribute('data-action-state','idle');
   }
  }
  expect(errors).toEqual([]);expect(bad).toEqual([]);
 });
}

test('illustrated local parts rotate without moving the sprite anchor and reduce motion works',async({page})=>{
 await page.goto('./illustrated/third/');
 await page.locator('[data-panel="rotor"]').click();
 const part=page.locator('[data-panel="rotor"] .edition-part-turn');
 await expect(part).toHaveCSS('animation-name','edition-local-turn');
 const measured=await part.evaluate(el=>{
  const animation=el.getAnimations().find(a=>a.animationName==='edition-local-turn');
  animation.pause();
  const view=el.ownerSVGElement.viewBox.baseVal;
  const center=()=>{const p=new DOMPoint(view.width/2,view.height/2).matrixTransform(el.getScreenCTM());return [p.x,p.y]};
  animation.currentTime=0;const before=center(),a=getComputedStyle(el).transform;
  animation.currentTime=180;const after=center(),b=getComputedStyle(el).transform;
  animation.play();return {before,after,a,b};
 });
 expect(measured.a).not.toBe(measured.b);
 expect(Math.hypot(measured.before[0]-measured.after[0],measured.before[1]-measured.after[1])).toBeLessThan(.5);
 await expect(page.locator('[data-third-game]')).toHaveAttribute('data-action-state','idle');
 await expect(page.locator('[data-effects] .effect')).toHaveCount(0);
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.locator('[data-panel="rotor"]').click();
 await expect(part).toHaveCSS('animation-name','none');
 await expect(page.locator('[data-third-game]')).toHaveAttribute('data-action-state','idle');
});

test('illustrated first game keeps the selected artwork and exact destination in the new scene',async({page})=>{
 await page.goto('./illustrated/first/');
 await page.locator('[data-territory-id="territory-east"]').click();
 await page.locator('[data-tool-id="tool-01"]').click();
 await page.locator('[data-start]').click();
 await expect(page.locator('[data-flight]')).toHaveAttribute('visibility','visible');
 await expect(page.locator('[data-game-scene]')).toHaveAttribute('data-action-state','resolving',{timeout:livingDisplayTimeout});
 const actual=await page.locator('[data-flight]').evaluate(el=>{const m=el.transform.baseVal.consolidate().matrix;return [m.e,m.f]});
 expect(actual).toEqual([594,235]);
 await expect(page.locator('[data-game-scene]')).toHaveAttribute('data-action-state','idle',{timeout:livingDisplayTimeout});
 await expect(page.locator('[data-flight]')).toHaveAttribute('visibility','hidden');
 await expect(page.locator('[data-arrival] > *')).toHaveCount(0);
});

test('captures all illustrated editions and collection @screenshots',async({page})=>{
 test.setTimeout(60000);
 const out=resolve('docs/screenshots/illustrated');await mkdir(out,{recursive:true});
 await page.emulateMedia({reducedMotion:'reduce'});
 for(const [name,width,height] of [['desktop',1280,800],['mobile',390,844]]){
  await page.setViewportSize({width,height});
  await page.goto('./collection/');await page.evaluate(()=>document.fonts.ready);
  await page.screenshot({path:resolve(out,'collection-'+name+'.png'),fullPage:true,animations:'disabled'});
  for(const drawing of drawings){
   await page.goto('./illustrated/'+drawing.id+'/');
   await expect(page.locator(drawing.art)).toBeVisible();
   await page.evaluate(()=>document.fonts.ready);
   await page.locator(drawing.id==='first'?'[data-production-art] image':'.edition-sprite image').evaluateAll(async images=>{for(const url of new Set(images.map(el=>el.getAttribute('href')))){const img=new Image();img.src=url;await img.decode()}});
   await page.screenshot({path:resolve(out,drawing.id+'-'+name+'.png'),fullPage:true,animations:'disabled'});
  }
 }
});
