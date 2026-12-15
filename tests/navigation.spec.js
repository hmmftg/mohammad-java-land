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

test('notebook entrances animate only paper paint and respect motion preference',{tag:'@fast'},async({page})=>{
 test.setTimeout(45000);
 await page.setViewportSize({width:320,height:568});
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.addInitScript(()=>{
  window.__paperEvents=[];
  for(const type of ['animationstart','animationend'])document.addEventListener(type,e=>{
   if(['notebook-tab-light','notebook-paper-open','arrival-ink','arrival-fold','arrival-spark','arrival-tab-stitch'].includes(e.animationName))window.__paperEvents.push({type,name:e.animationName,pseudo:e.pseudoElement});
  });
 });
 for(const id of ['first','second','third','sea-picture']){
  await page.goto('./illustrated/'+id+'/');
  const root=page.locator('[data-storybook-hud]'),tab=page.locator('.game-nav [aria-current="page"]');
  await expect(root).toHaveAttribute('data-notebook-enter','');
  await expect(tab).toBeVisible();
  const marks=root.locator('[data-page-arrival-mark]');
  await expect(marks).toHaveCount(2);
  const markPaint=await marks.evaluateAll(nodes=>nodes.map(el=>{
   const r=el.getBoundingClientRect(),p=el.parentElement.getBoundingClientRect();
   const ink=el.querySelector('.page-arrival-ink'),fold=el.querySelector('.page-arrival-fold'),spark=el.querySelector('.page-arrival-spark');
   return {side:el.dataset.side,theme:el.dataset.pageArrivalMark,hidden:el.getAttribute('aria-hidden'),pointer:getComputedStyle(el).pointerEvents,
    ink:getComputedStyle(ink).animationName,fold:getComputedStyle(fold).animationName,spark:getComputedStyle(spark).animationName,
    inkLength:ink.getTotalLength(),contained:r.width>0&&r.height>0&&r.left>=p.left&&r.right<=p.right&&r.top>=p.top&&r.bottom<=p.bottom};
  }));
  expect(markPaint.map(m=>m.side)).toEqual(['left','right']);
  for(const m of markPaint){expect(m,id).toMatchObject({theme:id,hidden:'true',pointer:'none',ink:'arrival-ink',fold:'arrival-fold',spark:'arrival-spark',contained:true});expect(m.inkLength).toBeGreaterThan(30)}
  const probe=await tab.evaluate(el=>{
   const style=getComputedStyle(el,'::after'),r=el.getBoundingClientRect();
   const before=[r.x,r.y,r.width,r.height];
   const root=el.closest('[data-notebook-enter]');
   const hit=el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
   return {name:style.animationName,duration:style.animationDuration,pointer:style.pointerEvents,before,hit,
    state:root.dataset.actionState||root.dataset.state};
  });
  expect(probe,id).toMatchObject({name:'notebook-tab-light',duration:'0.64s',pointer:'none',state:'idle'});
  // The actual current tab may be below the fold on small screens;
  // verify hit testing after scrolling without changing its layout.
  await tab.scrollIntoViewIfNeeded();
  expect(await tab.evaluate(el=>{const r=el.getBoundingClientRect();return el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))})).toBeTruthy();
  await expect.poll(()=>page.evaluate(()=>window.__paperEvents.filter(e=>e.type==='animationend'&&e.name==='notebook-tab-light'&&e.pseudo==='::after').length)).toBe(2);
  if(id!=='sea-picture')await expect.poll(()=>page.evaluate(()=>window.__paperEvents.some(e=>e.type==='animationend'&&e.name==='notebook-paper-open'))).toBeTruthy();
  await expect.poll(()=>page.evaluate(()=>Object.fromEntries(['arrival-ink','arrival-fold','arrival-spark','arrival-tab-stitch'].map(name=>[name,window.__paperEvents.filter(e=>e.type==='animationend'&&e.name===name).length])))).toEqual({'arrival-ink':2,'arrival-fold':2,'arrival-spark':2,'arrival-tab-stitch':2});
  expect(await marks.evaluateAll(nodes=>nodes.every(el=>el.getAnimations({subtree:true}).every(a=>a.playState!=='running')))).toBeTruthy();
  expect(await tab.evaluate(el=>{const r=el.getBoundingClientRect();return [r.width,r.height]})).toEqual(probe.before.slice(2));
  await page.keyboard.press('Tab');
  await expect(page.locator('.game-nav a').first()).toBeFocused();
  // Native navigation must still work while the preference is paused.
  if(id!=='sea-picture'){
   await page.locator(id==='first'?'[data-pause]':'[data-ambient-toggle]').click();
   await expect(root).not.toHaveAttribute('data-notebook-enter','');
   await expect(tab).toHaveCSS('position','static');
   await page.locator(id==='first'?'[data-pause]':'[data-ambient-toggle]').click();
   await expect(root).not.toHaveAttribute('data-notebook-enter','');
  }
 }
 await page.evaluate(()=>sessionStorage.setItem('mohammad-java-land:ambient-paused:v1','true'));
 for(const id of ['first','second','third','sea-picture']){
  await page.goto('./illustrated/'+id+'/');
  await expect(page.locator('[data-storybook-hud]')).not.toHaveAttribute('data-notebook-enter','');
  expect(await page.evaluate(()=>window.__paperEvents)).toEqual([]);
  const marks=page.locator('[data-page-arrival-mark]');
  await expect(marks).toHaveCount(2);
  await expect(marks.first()).toBeVisible();
  await expect(marks.first().locator('.page-arrival-fold')).toHaveCSS('animation-name','none');
 }
 await page.evaluate(()=>sessionStorage.removeItem('mohammad-java-land:ambient-paused:v1'));
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto('./illustrated/second/');
 await expect(page.locator('[data-storybook-hud]')).not.toHaveAttribute('data-notebook-enter','');
 await expect(page.locator('.page-arrival-fold').first()).toHaveCSS('animation-name','none');
 await page.locator('[data-nav-edition="picture"]').click();
 await expect(page.locator('[data-picture-game]')).not.toHaveAttribute('data-notebook-enter','');
 await page.goBack();
 await expect(page.locator('[data-storybook-hud]')).not.toHaveAttribute('data-notebook-enter','');
 await page.locator('[data-nav-edition="classic"]').click();
 await expect(page.locator('[data-notebook-enter]')).toHaveCount(0);
});
