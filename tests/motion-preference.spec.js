const {test,expect}=require('@playwright/test');
const {mkdir}=require('node:fs/promises');
const {resolve}=require('node:path');
const routes=[
 {id:'first',button:'[data-pause]',root:'[data-game-scene]',attr:'data-ambient-paused',start:'[data-start]'},
 {id:'second',button:'[data-ambient-toggle]',root:'body',attr:'data-decorative-paused',start:'[data-gun="gun-1"]'},
 {id:'third',button:'[data-ambient-toggle]',root:'body',attr:'data-decorative-paused',start:'[data-panel="round"]'}
];
async function state(page,g,paused){
 const button=page.locator(g.button);
 await expect(button).toHaveAttribute('aria-pressed',String(paused));
 await expect(page.locator(g.root)).toHaveAttribute(g.attr,String(paused));
 await expect(button).toHaveAccessibleName(paused?'ادامهٔ حرکت محیط':'توقف حرکت محیط');
 await expect(button.locator('.notebook-motion-icon')).toHaveAttribute('aria-hidden','true');
 await expect(button.locator('.notebook-motion-icon i').last()).toHaveCSS('display',paused?'none':'block');
 await expect(page.locator('.notebook-motif-light')).toHaveCSS('animation-play-state',paused?'paused':'running');
}
for(const width of [320,390,768,1280]){
 test('ambient preference follows the illustrated notebooks at '+width, {tag:width===390?['@fast']:[]}, async ({page})=>{
  test.setTimeout(45000);
  await page.setViewportSize({width,height:800});
  await page.emulateMedia({reducedMotion:'no-preference'});
  const [first,second,third]=routes;
  await page.goto('./illustrated/first/');
  await state(page,first,false);
  await expect(page.locator(first.button).locator('i').first()).toHaveCSS('animation-name','notebook-motion-meter');
  await page.locator(first.button).click();
  await state(page,first,true);
  await page.reload();await state(page,first,true);
  await page.goto('./illustrated/second/');await state(page,second,true);
  // Pausing the scenery must not disable actual game actions.
  const action=await page.locator(second.start).evaluate(el=>{
   el.click();return el.closest('[data-new-game]').dataset.actionState;
  });
  expect(action).toBe('active');
  await expect(page.locator('[data-new-game]')).toHaveAttribute('data-action-state','idle',{timeout:10000});
  await page.goto('./illustrated/third/');await state(page,third,true);
  await page.locator(third.button).click();await state(page,third,false);
  await page.goBack();await state(page,second,false);
  await page.goto('./illustrated/first/');await state(page,first,false);
  await page.emulateMedia({reducedMotion:'reduce'});
  await expect(page.locator(first.button).locator('i').first()).toHaveCSS('animation-name','none');
  await expect(page.locator('.notebook-motif-light')).toHaveCSS('animation-name','none');
  await expect(page.locator(first.button)).toHaveAccessibleName('توقف حرکت محیط');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBeTruthy();
 });
}
test('ambient controls work even when session storage is denied', {tag:'@fast'}, async ({page})=>{
 await page.addInitScript(()=>{
  Object.defineProperty(window,'sessionStorage',{get(){throw new DOMException('Denied','SecurityError')}});
 });
 await page.emulateMedia({reducedMotion:'no-preference'});
 for(const g of routes){
  await page.goto('./illustrated/'+g.id+'/');await state(page,g,false);
  await page.locator(g.button).click();await state(page,g,true);
  await page.locator(g.button).click();await state(page,g,false);
 }
});
test('motion accents do not change static entrances or classic editions',async({page})=>{
 for(const route of ['./','./collection/','./classic/first/','./new-version/','./third-version/','./illustrated/sea-picture/']){
  await page.goto(route);
  await expect(page.locator('.notebook-motion-control,[data-notebook-motif]')).toHaveCount(0);
 }
});
test('capture motion control and motif states @screenshots',async({page})=>{
 test.setTimeout(60000);
 const out=resolve('docs/screenshots/motion-preference');await mkdir(out,{recursive:true});
 await page.emulateMedia({reducedMotion:'reduce'});
 for(const [name,width,height] of [['desktop',1280,800],['mobile',390,844]]){
  await page.setViewportSize({width,height});
  for(const g of routes){
   await page.goto('./illustrated/'+g.id+'/');await page.evaluate(()=>document.fonts.ready);
   await expect(page.locator('[data-notebook-motif]')).toHaveCount(1);
   await page.screenshot({path:resolve(out,g.id+'-'+name+'.png'),fullPage:true,animations:'disabled'});
   await page.locator(g.button).click();
   await page.locator(g.button).screenshot({path:resolve(out,g.id+'-'+name+'-paused.png'),animations:'disabled'});
   await page.locator(g.button).click();
  }
 }
});
