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
 await page.goto('./');
 const report=await page.locator('.drawing-cover img').evaluateAll(async nodes=>Promise.all(nodes.map(async img=>{
  const response=await fetch(img.src);const xml=new DOMParser().parseFromString(await response.text(),'image/svg+xml');
  const ids=[...xml.querySelectorAll('[id]')].map(e=>e.id);
  const refs=[...xml.querySelectorAll('[fill],[stroke]')].flatMap(el=>[el.getAttribute('fill'),el.getAttribute('stroke')]).filter(v=>v?.startsWith('url(#')).map(v=>v.slice(5,-1));
  return {ok:response.ok&&response.headers.get('content-type').includes('image/svg+xml'),valid:xml.documentElement.localName==='svg'&&!xml.querySelector('parsererror,image,foreignObject,script'),ids:ids.length===new Set(ids).size,missing:refs.filter(id=>!ids.includes(id)),geometry:xml.querySelectorAll('path,rect,circle,ellipse,polygon').length};
 })));
 expect(report).toHaveLength(3);
 for(const item of report){expect(item.ok&&item.valid&&item.ids).toBeTruthy();expect(item.missing).toEqual([]);expect(item.geometry).toBeGreaterThan(60)}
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
