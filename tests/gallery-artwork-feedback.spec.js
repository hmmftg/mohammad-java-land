const {test,expect}=require('@playwright/test');
const {mkdir}=require('node:fs/promises');
const {resolve}=require('node:path');
for(const width of [320,390,768,1280]){
 test('gallery preview layout and keyboard emphasis at '+width,async({page})=>{
  await page.setViewportSize({width,height:800});
  await page.emulateMedia({reducedMotion:'no-preference'});
  for(const route of ['./','./collection/']){
   await page.goto(route);
   await expect(page.getByRole('link')).toHaveCount(7);
   await expect(page.locator('script')).toHaveCount(0);
   const grid=page.locator('.collection-grid'),card=page.locator('.drawing-card').first();
   const cover=card.locator('.drawing-cover img');
   const columns=await grid.evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length);
   expect(columns).toBe(width<=440?1:width===768?2:3);
   const b=await card.boundingBox(),image=await cover.boundingBox(),layout=await layoutBox(card);
   expect(image.width).toBeGreaterThan(b.width*.9);
   if(width<=440) {
    await expect(card).toHaveCSS('display','grid');
    expect(await card.evaluate(el=>getComputedStyle(el).gridTemplateColumns.trim().split(/\s+/).length)).toBe(1);
    const content=await card.locator('.drawing-card-body').boundingBox();
    expect(content.y).toBeGreaterThanOrEqual(image.y+image.height-1);
   }
   await page.keyboard.press('Tab');
   await expect(card).toBeFocused();
   await expect(card).toHaveCSS('outline-width','3px');
   await expect(cover).not.toHaveCSS('transform','none');
   expect(await layoutBox(card)).toEqual(layout);
   await page.emulateMedia({reducedMotion:'reduce'});
   await expect(cover).toHaveCSS('transform','none');
   await expect(cover).toHaveCSS('transition-duration','0s');
   await expect(card).toBeFocused();
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBeTruthy();
   await page.emulateMedia({reducedMotion:'no-preference'});
  }
 });
}
const layoutBox=el=>el.evaluate(node=>{const r=node.getBoundingClientRect();return {x:r.x+scrollX,y:r.y+scrollY,width:r.width,height:r.height}});
const games=[
 {id:'first',control:'.living-tool'},
 {id:'second',control:'.ship-controls .gun'},
 {id:'third',control:'.upper-layout .object'}
];
test('illustrated control artwork emphasis leaves native controls stationary',async({page})=>{
 await page.setViewportSize({width:1280,height:800});
 await page.emulateMedia({reducedMotion:'no-preference'});
 for(const g of games){
  await page.goto('./illustrated/'+g.id+'/');
  const control=page.locator(g.control).first(),svg=control.locator(':scope > svg');
  await expect(svg).toHaveCSS('pointer-events','none');
  await page.evaluate(()=>document.fonts.ready);
  await page.mouse.move(0,0);
  await expect(svg).toHaveCSS('animation-name','none');
  // The workshop already uses a decorative idle shadow. Preserve it rather
  // than assuming every edition has an unfiltered resting illustration.
  const baseline=await svg.evaluate(el=>getComputedStyle(el).filter);
  const b=await layoutBox(control);
  await control.hover();
  await expect(svg).toHaveCSS('animation-name','notebook-art-emphasis');
  const hoverFilter=await svg.evaluate(el=>getComputedStyle(el).filter);
  expect(hoverFilter).not.toBe(baseline);
  expect(hoverFilter).toContain('drop-shadow(');
  expect(await layoutBox(control)).toEqual(b);
  await page.emulateMedia({reducedMotion:'reduce'});
  await expect(svg).toHaveCSS('animation-name','none');
  await expect(svg).toHaveCSS('filter',hoverFilter);
  await page.mouse.move(0,0);
  await expect(svg).toHaveCSS('filter',baseline);
  await expect(svg).toHaveCSS('animation-name','none');
  await page.emulateMedia({reducedMotion:'no-preference'});
 }
});
test('capture gallery and control feedback @screenshots',async({page})=>{
 test.setTimeout(60000);
 const out=resolve('docs/screenshots/gallery-artwork-feedback');await mkdir(out,{recursive:true});
 await page.emulateMedia({reducedMotion:'reduce'});
 for(const [name,width,height] of [['desktop',1280,800],['tablet',768,1024],['mobile',390,844],['small-mobile',320,568]]){
  await page.setViewportSize({width,height});await page.goto('./');
  await page.evaluate(()=>document.fonts.ready);
  await page.locator('.drawing-cover img').evaluateAll(imgs=>Promise.all(imgs.map(img=>img.decode())));
  await page.screenshot({path:resolve(out,'gallery-'+name+'.png'),fullPage:true,animations:'disabled'});
 }
 await page.setViewportSize({width:1280,height:800});
 for(const g of games){
  await page.goto('./illustrated/'+g.id+'/');
  await page.evaluate(()=>document.fonts.ready);
  const control=page.locator(g.control).first();await control.hover();
  await page.screenshot({path:resolve(out,g.id+'-hover.png'),fullPage:true,animations:'disabled'});
 }
});
