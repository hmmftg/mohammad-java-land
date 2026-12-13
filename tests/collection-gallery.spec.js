const {test,expect}=require('@playwright/test');
const {mkdir}=require('node:fs/promises');
const {resolve}=require('node:path');
for(const width of [320,390,768,1280]){
 test('vector gallery loads all previews and links without JavaScript at '+width, {tag:[320,1280].includes(width)?['@fast']:[]}, async ({browser},testInfo)=>{
  test.setTimeout(30000);
  const context=await browser.newContext({baseURL:testInfo.project.use.baseURL,javaScriptEnabled:false,viewport:{width,height:800}});
  const page=await context.newPage();
  const requests=[],failures=[];
  page.on('request',req=>requests.push(req.url()));
  page.on('response',res=>{if(res.status()>=400)failures.push(res.url())});
  try{
   for(const route of ['./','./collection/']){
    await page.goto(route);
    await expect(page.locator('body')).toHaveAttribute('data-gallery','vector');
    const cards=page.locator('.drawing-card');
    await expect(cards).toHaveCount(3);
    await expect(page.getByRole('link')).toHaveCount(7);
    await expect(page.locator('script')).toHaveCount(0);
    await expect(page.locator('body')).toHaveCSS('background-image','none');
    await expect(page.locator('[data-notebook-gilding]')).toHaveCount(1);
    await expect(page.locator('[data-chapter-stamp]')).toHaveCount(3);
    await expect(page.locator('.collection-hero-art .hero-paper-star')).toHaveCount(10);
    await expect(page.locator('[data-cover-atmosphere]')).toHaveCount(3);
    await expect(page.locator('.cover-mote')).toHaveCount(18);
    for(const overlay of await page.locator('[data-cover-atmosphere],.collection-hero-art').all()){
     await expect(overlay).toHaveAttribute('aria-hidden','true');
     await expect(overlay).toHaveCSS('pointer-events','none');
    }
    expect(await page.locator('[data-chapter-stamp]').evaluateAll(nodes=>nodes.map(el=>el.dataset.chapterStamp))).toEqual(['first','second','third']);
    for(const stamp of await page.locator('[data-chapter-stamp]').all()){
     await expect(stamp).toHaveAttribute('aria-hidden','true');
     await expect(stamp).toHaveCSS('pointer-events','none');
     await expect(stamp).toBeVisible();
     const bounds=await stamp.evaluate(el=>{
      const r=el.getBoundingClientRect();
      const number=el.parentElement.querySelector('.drawing-number').getBoundingClientRect();
      const title=el.parentElement.querySelector('h2').getBoundingClientRect();
      return {separate:r.right<=number.left||r.left>=number.right,aboveTitle:r.bottom<=title.top+1};
     });
     expect(bounds).toEqual({separate:true,aboveTitle:true});
    }
    const images=await page.locator('.drawing-cover img').evaluateAll(async nodes=>Promise.all(nodes.map(async img=>{
     await img.decode();const r=img.getBoundingClientRect();
     return {src:new URL(img.src).pathname,width:img.naturalWidth,height:img.naturalHeight,renderedWidth:r.width,renderedHeight:r.height};
    })));
    expect(images.map(x=>x.src.split('/').pop())).toEqual(['first.svg','second.svg','third.svg']);
    for(const image of images){expect(image.width).toBe(480);expect(image.height).toBe(270);expect(image.renderedWidth).toBeGreaterThan(80);expect(image.renderedHeight).toBeGreaterThan(45)}
    for(const link of await page.getByRole('link').all()){
     const box=await link.boundingBox();
     expect(box.width).toBeGreaterThanOrEqual(44);expect(box.height).toBeGreaterThanOrEqual(44);expect(box.x).toBeGreaterThanOrEqual(0);expect(box.x+box.width).toBeLessThanOrEqual(width+1);
    }
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBeTruthy();
    await page.keyboard.press('Tab');await expect(cards.first()).toBeFocused();
   }
   expect(failures).toEqual([]);
   expect(requests.filter(url=>/\.(?:js|webp|png|jpe?g)(?:\?|$)/i.test(url))).toEqual([]);
  }finally{await context.close()}
 });
}
test('cover SVGs are genuine vector art with valid paint references', {tag:'@fast'}, async ({page})=>{
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.goto('./');
 // Exercise the new CSS-only focus response, with a deterministic animation
 // sample. Only the inner artwork moves; the stamp and link stay fixed.
 await page.keyboard.press('Tab');
 const first=page.locator('.drawing-card').first();
 await expect(first).toBeFocused();
 const stamp=first.locator('.chapter-stamp-art');
 const sample=await stamp.evaluate(el=>{
  const animation=el.getAnimations().find(a=>a.animationName==='chapter-stamp-pop');
  if(!animation)throw Error('Missing chapter stamp focus animation');
  const bounds=()=>{const r=el.closest('.chapter-stamp').getBoundingClientRect();return [r.x,r.y,r.width,r.height]};
  animation.pause();animation.currentTime=0;
  const before=bounds(),start=getComputedStyle(el).transform;
  animation.currentTime=animation.effect.getTiming().duration*.66;
  const after=bounds(),end=getComputedStyle(el).transform;
  animation.play();
  return {before,after,start,end};
 });
 expect(sample.before).toEqual(sample.after);
 expect(sample.start).not.toBe(sample.end);
 const mote=page.locator('.drawing-card').nth(1).locator('.cover-mote').first();
 await expect(mote).toHaveCSS('animation-name','gallery-cover-mote');
 const drift=await mote.evaluate(el=>{
  const animation=el.getAnimations().find(a=>a.animationName==='gallery-cover-mote');
  const timing=animation.effect.getTiming();
  const bounds=()=>{const r=el.closest('.drawing-cover').getBoundingClientRect();return [r.x,r.y,r.width,r.height]};
  animation.pause();animation.currentTime=timing.delay;
  const before=bounds(),start=getComputedStyle(el).transform;
  animation.currentTime=timing.delay+timing.duration*.65;
  const after=bounds(),end=getComputedStyle(el).transform;
  animation.play();return {before,after,start,end};
 });
 expect(drift.before).toEqual(drift.after);
 expect(drift.start).not.toBe(drift.end);
 await page.emulateMedia({reducedMotion:'reduce'});
 await expect(stamp).toHaveCSS('animation-name','none');
 await expect(first.locator('.cover-mote').first()).toHaveCSS('animation-name','none');
 await expect(page.locator('.hero-paper-star').first()).toHaveCSS('animation-name','none');
 await expect(first.locator('[data-cover-atmosphere]')).toBeVisible();
 await expect(page.locator('.notebook-spark-motion').first()).toHaveCSS('animation-name','none');
 await expect(first.locator('.chapter-stamp')).toBeVisible();
 await expect(page.getByRole('link')).toHaveCount(7);
 const report=await page.locator('.drawing-cover img').evaluateAll(async nodes=>Promise.all(nodes.map(async img=>{
  const response=await fetch(img.src);const xml=new DOMParser().parseFromString(await response.text(),'image/svg+xml');
  const ids=[...xml.querySelectorAll('[id]')].map(e=>e.id);
  const refs=[...xml.querySelectorAll('[fill],[stroke]')].flatMap(el=>[el.getAttribute('fill'),el.getAttribute('stroke')]).filter(v=>v?.startsWith('url(#')).map(v=>v.slice(5,-1));
  return {ok:response.ok&&response.headers.get('content-type').includes('image/svg+xml'),valid:xml.documentElement.localName==='svg'&&!xml.querySelector('parsererror,image,foreignObject,script'),ids:ids.length===new Set(ids).size,missing:refs.filter(id=>!ids.includes(id)),geometry:xml.querySelectorAll('path,rect,circle,ellipse,polygon').length,paint:xml.querySelectorAll('[data-cover-paint]').length};
 })));
 expect(report).toHaveLength(3);
 for(const item of report){expect(item.ok&&item.valid&&item.ids).toBeTruthy();expect(item.missing).toEqual([]);expect(item.geometry).toBeGreaterThan(60);expect(item.paint).toBeGreaterThanOrEqual(4)}
});
test('capture redesigned gallery @screenshots',async({page})=>{
 const out=resolve('docs/screenshots/vector-gallery');await mkdir(out,{recursive:true});
 for(const [name,width,height] of [['desktop',1280,800],['tablet',768,1024],['mobile',390,844],['small-mobile',320,568]]){
  await page.setViewportSize({width,height});await page.goto('./');
  await page.evaluate(()=>document.fonts.ready);
  await page.locator('.drawing-cover img').evaluateAll(images=>Promise.all(images.map(img=>img.decode())));
  await page.screenshot({path:resolve(out,name+'.png'),fullPage:true,animations:'disabled'});
 }
});
