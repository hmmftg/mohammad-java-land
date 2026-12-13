const {test,expect}=require('@playwright/test');
const {mkdir}=require('node:fs/promises');
const {resolve}=require('node:path');
const games=[
 {id:'first',new:'illustrated/first/',classic:'classic/first/'},
 {id:'second',new:'illustrated/second/',classic:'new-version/',picture:'illustrated/sea-picture/'},
 {id:'third',new:'illustrated/third/',classic:'third-version/'}
];
const routes=games.flatMap(game=>['new','classic','picture'].filter(edition=>game[edition]).map(edition=>({game,edition,path:game[edition]})));
test('root and collection offer the same seven edition links, with enhanced cards first', {tag:'@fast'}, async ({page})=>{
 for(const path of ['./','./collection/']){
  await page.goto(path);
  await expect(page).toHaveTitle('سرزمین محمدجواد — دفتر نقاشی‌ها');
  await expect(page.locator('.collection-kicker')).toHaveText('دفتر نقاشی‌های محمدجواد');
  await expect(page.locator('#collection-title')).toHaveText('سرزمین محمدجواد');
  await expect(page.locator('.collection-credit')).toHaveText('طراح اصلی بازی‌ها: محمدجواد');
  const links=page.locator('.collection-grid a');
  await expect(links).toHaveCount(7);
  await expect(page.locator('.drawing-card')).toHaveCount(3);
  const actual=await links.evaluateAll(nodes=>nodes.map(el=>({path:new URL(el.href).pathname,primary:el.classList.contains('drawing-card')})));
  const base=new URL(test.info().project.use.baseURL).pathname;
  const expected=games.flatMap(g=>['new','classic','picture'].filter(e=>g[e]).map(e=>({path:base+g[e],primary:e==='new'})));
  expect(actual).toEqual(expected);
  for(const g of games){
   const card=page.locator('.card-'+g.id);
   await expect(card).toHaveAccessibleName(/نسخهٔ جدید/);
  }
 }
});
for(const width of [320,390,768,1280]){
 test('all playable editions expose consistent navigation and fit at '+width, {tag:'@fast'}, async ({page})=>{
  test.setTimeout(60000);
  await page.setViewportSize({width,height:800});
  const base=new URL(test.info().project.use.baseURL);
  const failed=[];page.on('pageerror',err=>failed.push(err.message));page.on('response',res=>{if(res.status()>=400||new URL(res.url()).origin!==base.origin)failed.push(res.url())});
  for(const {game,edition,path} of routes){
   await page.goto('./'+path);
   await expect(page).toHaveTitle(/سرزمین محمدجواد/);
   expect(await page.locator('body').innerText()).not.toMatch(/محمد(?!جواد)/);
   const nav=page.locator('.game-nav');
   await expect(nav).toHaveAttribute('data-nav-current',game.id);
   await expect(nav).toHaveAttribute('data-nav-current-edition',edition);
   await expect(nav.locator('[aria-current="true"]')).toHaveAttribute('data-nav-game',game.id);
   await expect(nav.locator('[aria-current="page"]')).toHaveAttribute('data-nav-edition',edition);
   await expect(nav.locator('[data-nav-game]')).toHaveCount(3);
   await expect(nav.locator('[data-nav-edition]')).toHaveCount(game.picture?3:2);
   const actual=await nav.locator('a').evaluateAll(nodes=>nodes.map(el=>el.href));
   expect(actual).toEqual(['collection/',...games.map(g=>g[edition]||g.new),...['new','classic','picture'].filter(e=>game[e]).map(e=>game[e])].map(p=>new URL(p,base).href));
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBeTruthy();
   for(const link of await nav.locator('a').all()){
    const b=await link.boundingBox();expect(b.width).toBeGreaterThanOrEqual(44);expect(b.height).toBeGreaterThanOrEqual(44);expect(b.x).toBeGreaterThanOrEqual(0);expect(b.x+b.width).toBeLessThanOrEqual(width+1);
   }
  }
  expect(failed).toEqual([]);
 });
}
test('real static links work without JavaScript, including edition switching and history', {tag:'@fast'}, async ({browser},testInfo)=>{
 test.setTimeout(60000);
 const context=await browser.newContext({baseURL:testInfo.project.use.baseURL,javaScriptEnabled:false,viewport:{width:390,height:844}});
 const page=await context.newPage();
 try{
  await page.goto('./');
  await page.locator('.card-second').click();
  await expect(page.locator('.game-nav')).toHaveAttribute('data-nav-current-edition','new');
  await page.locator('[data-nav-edition="picture"]').click();
  await expect(page.locator('.game-nav')).toHaveAttribute('data-nav-current-edition','picture');
  await page.locator('[data-nav-game="third"]').click();
  await expect(page.locator('.game-nav')).toHaveAttribute('data-nav-current','third');
  await expect(page.locator('.game-nav')).toHaveAttribute('data-nav-current-edition','new');
  await page.locator('[data-nav-edition="classic"]').click();
  await page.locator('[data-nav-game="first"]').click();
  await expect(page).toHaveURL(/\/classic\/first\/$/);
  await expect(page.locator('.game-nav')).toHaveAttribute('data-nav-current-edition','classic');
  await page.goBack();await expect(page.locator('.game-nav')).toHaveAttribute('data-nav-current','third');
  await page.goForward();await expect(page.locator('.game-nav')).toHaveAttribute('data-nav-current','first');
  await page.locator('[data-nav-home]').click();await expect(page).toHaveURL(/\/collection\/$/);
  await expect(page.locator('.drawing-card')).toHaveCount(3);
 }finally{await context.close()}
});
test('capture unified navigation @screenshots',async({page})=>{
 test.setTimeout(60000);
 const out=resolve('docs/screenshots/navigation');await mkdir(out,{recursive:true});
 await page.emulateMedia({reducedMotion:'reduce'});
 for(const [name,width,height] of [['desktop',1280,800],['mobile',390,844]]){
  await page.setViewportSize({width,height});await page.goto('./');
  await page.evaluate(()=>document.fonts.ready);
  await page.screenshot({path:resolve(out,'collection-'+name+'.png'),fullPage:true,animations:'disabled'});
  for(const {game,edition,path} of routes){
   await page.goto('./'+path);await page.evaluate(()=>document.fonts.ready);
   await page.locator('.game-nav').screenshot({path:resolve(out,game.id+'-'+edition+'-'+name+'.png'),animations:'disabled'});
  }
 }
});
