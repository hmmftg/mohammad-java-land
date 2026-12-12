const { test, expect } = require('@playwright/test');
const { mkdir } = require('node:fs/promises');
const { resolve } = require('node:path');

test('painted artwork is present on every existing first-game tool and reused exactly', async ({page}) => {
  await page.goto('./classic/first/');
  const tools=page.locator('[data-tool-id]');
  await expect(tools).toHaveCount(10);
  for(const tool of await tools.all()){
    await expect(tool.locator('.paint-corner-star')).toHaveCount(1);
  }
  const ring=page.locator('[data-tool-id="tool-01"]');
  await ring.click();
  const preview=page.locator('.action-tool-preview');
  await expect(preview.locator('.paint-jewel-turn')).toHaveCSS('animation-name','paint-local-turn');
  expect(await preview.innerHTML()).toBe(await ring.locator('.tool-art').innerHTML());
  await expect(page.locator('[data-action-effect]')).toHaveCSS('animation-name','none');
  await expect(page.locator('[data-game-scene]')).toHaveAttribute('data-action-state','idle');
  await expect(page.locator('[data-action-effect]')).toHaveCount(0);
});

test('second drawing uses layered water, ornament, warm windows and eight detailed faces', async ({page}) => {
  await page.goto('./new-version/');
  await expect(page.locator('.paint-water-bead')).toHaveCount(2);
  await expect(page.locator('.paint-soil-stones path')).toHaveCount(3);
  await expect(page.locator('.paint-shrine-inlay')).toHaveCount(1);
  await expect(page.locator('.paint-ship-windows rect')).toHaveCount(4);
  await expect(page.locator('[data-family] .paint-cheeks')).toHaveCount(8);
  await page.locator('[data-special="water"]').click();
  await expect(page.locator('.paint-water-bead').first()).toHaveCSS('animation-name','paint-bubble-float');
  await expect(page.locator('.paint-ship-windows rect').first()).toHaveCSS('animation-name','paint-soft-light');
  await expect(page.locator('[data-new-game]')).toHaveAttribute('data-action-state','idle');
  await expect(page.locator('.paint-water-bead').first()).toHaveCSS('animation-name','none');
});

test('third drawing local dial and pilot spin around their explicit anchors',async({page})=>{
  await page.goto('./third-version/');
  await expect(page.locator('[data-object]')).toHaveCount(5);
  await expect(page.locator('[data-panel]')).toHaveCount(11);
  await page.locator('[data-object="pilot"]').click();
  await page.locator('[data-panel="round"]').click();
  const dial=page.locator('[data-panel="round"] .paint-dial-turn');
  const prop=page.locator('[data-object="pilot"] .paint-propeller-turn');
  for(const part of [dial,prop]){
    await expect(part).toHaveCSS('animation-name','paint-local-turn');
    const measurements=await part.evaluate(el=>{
      const a=el.getAnimations().find(x=>x.animationName==='paint-local-turn');
      if(!a)throw Error('Missing local animation');
      a.pause();
      const p=()=>{const q=new DOMPoint(0,0).matrixTransform(el.getScreenCTM());return [q.x,q.y]};
      a.currentTime=0;const start=p(),before=getComputedStyle(el).transform;
      a.currentTime=180;const end=p(),after=getComputedStyle(el).transform;
      a.play();
      return {start,end,before,after};
    });
    expect(measurements.after).not.toBe(measurements.before);
    expect(Math.hypot(measurements.end[0]-measurements.start[0],measurements.end[1]-measurements.start[1])).toBeLessThan(.5);
  }
  await expect(page.locator('[data-third-game]')).toHaveAttribute('data-action-state','idle');
  await expect(page.locator('[data-effects] .effect')).toHaveCount(0);
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.locator('[data-panel="round"]').click();
  await expect(dial).toHaveCSS('animation-name','none');
  await expect(prop).toHaveCSS('animation-name','none');
  await expect(page.locator('[data-third-game]')).toHaveAttribute('data-action-state','idle');
});

test('concept-board accents and paper texture override baseline shell styles',async({page})=>{
  for(const [route,color] of [['./classic/first/','#68479a'],['./new-version/','#35784e'],['./third-version/','#a95832']]){
    await page.goto(route);
    expect(await page.locator('body').evaluate(el=>getComputedStyle(el).getPropertyValue('--ui-accent').trim())).toBe(color);
    expect(await page.locator('body').evaluate(el=>getComputedStyle(el).backgroundImage)).toContain('5deg');
  }
});

test('painted notebook details do not introduce new focus stops or overflow',async({page})=>{
  await page.setViewportSize({width:320,height:568});
  for(const [route,first] of [['./classic/first/','[data-tool-id="tool-01"]'],['./new-version/','[data-special="water"]'],['./third-version/','[data-object="ring"]']]){
    await page.goto(route);await page.evaluate(()=>document.fonts.ready);
    for(const link of await page.locator('.game-nav a').all()){await page.keyboard.press('Tab');await expect(link).toBeFocused()}
    await page.keyboard.press('Tab');await expect(page.locator(first)).toBeFocused();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBeTruthy();
  }
});

test('captures painted notebook and all three illustrated games @screenshots',async({page})=>{
  test.setTimeout(60000);
  const out=resolve('docs/screenshots/phase-10');await mkdir(out,{recursive:true});
  for(const [name,width,height] of [['desktop',1280,800],['mobile',390,844]]){
    await page.setViewportSize({width,height});
    for(const [id,route,control,area] of [
      ['collection','./collection/',null,null],
      ['first','./classic/first/','[data-tool-id="tool-01"]','.game-toolbar'],
      ['second','./new-version/','[data-special="water"]','.page.upper'],
      ['third','./third-version/','[data-panel="rotor"]','.lower-page']
    ]){
      await page.goto(route);await page.evaluate(()=>document.fonts.ready);
      await page.screenshot({path:resolve(out,id+'-'+name+'.png'),fullPage:true,animations:'disabled'});
      if(control){await page.locator(control).click();await page.locator(area).screenshot({path:resolve(out,id+'-'+name+'-active.png'),animations:'allow'});}
    }
  }
});
