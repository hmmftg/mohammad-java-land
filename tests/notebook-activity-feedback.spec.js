const {test,expect}=require('@playwright/test');
const {mkdir}=require('node:fs/promises');
const {resolve}=require('node:path');
const games=[
 {id:'first',root:'[data-game-scene]',start:'[data-start]',toggle:'[data-pause]'},
 {id:'second',root:'[data-new-game]',start:'[data-gun="gun-1"]',toggle:'[data-ambient-toggle]'},
 {id:'third',root:'[data-third-game]',start:'[data-panel="round"]',toggle:'[data-ambient-toggle]'}
];
const geometry=el=>{const r=el.getBoundingClientRect();return [r.x+scrollX,r.y+scrollY,r.width,r.height]};
for(const width of [320,390,768,1280]){
 test('notebook state indicator is readable and optional at '+width,async({page})=>{
  test.setTimeout(45000);
  await page.setViewportSize({width,height:800});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  for(const g of games){
   await page.emulateMedia({reducedMotion:'no-preference'});
   await page.goto('./illustrated/'+g.id+'/');
   await page.evaluate(()=>document.fonts.ready);
   const badge=page.locator('[data-notebook-activity]'),root=page.locator(g.root);
   const leaf=page.locator('.edition-heading .production-corner-left');
   const dot=badge.locator('.notebook-activity-dot');
   await expect(badge).toHaveCount(1);
   await expect(badge).toHaveAttribute('aria-hidden','true');
   await expect(badge).toHaveCSS('pointer-events','none');
   await expect(badge.locator('button,a,[tabindex]')).toHaveCount(0);
   await expect(root.locator('[role="status"]')).toHaveCount(1);
   await expect(badge.locator('[data-activity-label="idle"]')).toBeVisible();
   await expect(badge.locator('[data-activity-label="active"]')).toBeHidden();
   await expect(dot).toHaveCSS('animation-name','none');
   await expect(leaf).toHaveCSS('animation-name','notebook-leaf-light');
   const bounds=await badge.evaluate(geometry);
   expect(bounds[2]).toBeGreaterThan(50);
   expect(bounds[3]).toBeGreaterThan(18);
   expect(bounds[0]).toBeGreaterThanOrEqual(0);
   expect(bounds[0]+bounds[2]).toBeLessThanOrEqual(width+1);
   await page.keyboard.press('Tab');
   await expect(page.locator('.game-nav a').first()).toBeFocused();
   await page.locator(g.toggle).click();
   await expect(leaf).toHaveCSS('animation-play-state','paused');
   // Sample immediately after a real controller click. The short third
   // notebook action must not race with a delayed browser assertion.
   const active=await page.locator(g.start).evaluate(el=>{
    const root=el.closest('[data-action-state]');
    const badge=root.querySelector('[data-notebook-activity]');
    const geometry=node=>{const r=node.getBoundingClientRect();return [r.x+scrollX,r.y+scrollY,r.width,r.height]};
    const before=geometry(badge);
    el.click();
    return {state:root.dataset.actionState,before,after:geometry(badge),
      label:getComputedStyle(badge.querySelector('[data-activity-label="active"]')).visibility,
      animation:getComputedStyle(badge.querySelector('.notebook-activity-dot')).animationName,
      playState:getComputedStyle(badge.querySelector('.notebook-activity-dot')).animationPlayState};
   });
   expect(active.state).toBe('active');
   expect(active.label).toBe('visible');
   expect(active.animation).toBe('notebook-activity-pulse');
   expect(active.playState).toBe('running');
   expect(active.after).toEqual(active.before);
   await expect(root).toHaveAttribute('data-action-state','idle',{timeout:10000});
   await expect(badge.locator('[data-activity-label="idle"]')).toBeVisible();
   await expect(dot).toHaveCSS('animation-name','none');
   await page.locator(g.toggle).click();
   await expect(leaf).toHaveCSS('animation-play-state','running');
   await page.emulateMedia({reducedMotion:'reduce'});
   await expect(leaf).toHaveCSS('animation-name','none');
   for(const label of await badge.locator('[data-activity-label]').all()){
    await expect(label).toHaveCSS('transition-property','none');
   }
   const reduced=await page.locator(g.start).evaluate(el=>{
    const root=el.closest('[data-action-state]');
    el.click();
    const badge=root.querySelector('[data-notebook-activity]');
    const labels=[...badge.querySelectorAll('[data-activity-label]')];
    return {state:root.dataset.actionState,
      visibleLabels:labels.filter(label=>getComputedStyle(label).visibility==='visible').map(label=>label.dataset.activityLabel),
      animation:getComputedStyle(badge.querySelector('.notebook-activity-dot')).animationName};
   });
   expect(reduced,g.id+' reduced-motion state feedback').toEqual({state:'active',visibleLabels:['active'],animation:'none'});
   await expect(root).toHaveAttribute('data-action-state','idle',{timeout:10000});
   await expect(badge.locator('[data-activity-label="idle"]')).toBeVisible();
   await expect(badge.locator('[data-activity-label="active"]')).toBeHidden();
   await expect(badge.locator('[data-activity-label="resolving"]')).toBeHidden();
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBeTruthy();
  }
  expect(errors).toEqual([]);
 });
}
test('first notebook finishing label is driven by its actual resolving state',async({page})=>{
 await page.goto('./illustrated/first/');
 await page.locator('[data-start]').click();
 await expect(page.locator('[data-game-scene]')).toHaveAttribute('data-action-state','resolving',{timeout:5000});
 await expect(page.locator('[data-activity-label="resolving"]')).toBeVisible();
 await expect(page.locator('[data-game-scene]')).toHaveAttribute('data-action-state','idle',{timeout:5000});
 await expect(page.locator('[data-activity-label="idle"]')).toBeVisible();
});
test('activity feedback stays exclusive to the three illustrated notebooks',async({page})=>{
 for(const route of ['./','./collection/','./classic/first/','./new-version/','./third-version/','./illustrated/sea-picture/']){
  await page.goto(route);await expect(page.locator('[data-notebook-activity]')).toHaveCount(0);
 }
});
test('capture notebook activity feedback @screenshots',async({page})=>{
 test.setTimeout(60000);
 const out=resolve('docs/screenshots/notebook-activity-feedback');await mkdir(out,{recursive:true});
 await page.emulateMedia({reducedMotion:'reduce'});
 for(const [name,width,height] of [['desktop',1280,800],['mobile',390,844]]){
  await page.setViewportSize({width,height});
  for(const g of games){
   await page.goto('./illustrated/'+g.id+'/');await page.evaluate(()=>document.fonts.ready);
   await expect(page.locator('[data-activity-label="idle"]')).toBeVisible();
   await page.locator('.edition-heading').screenshot({path:resolve(out,g.id+'-'+name+'.png'),animations:'disabled'});
  }
 }
});

test('shared illustrated HUD paint follows existing states without changing geometry',{tag:'@fast'},async({page})=>{
 test.setTimeout(30000);
 const editions=[
  {id:'first',root:'[data-game-scene]',surface:'.living-status',attr:'data-action-state'},
  {id:'second',root:'[data-new-game]',surface:'.ui-guide',attr:'data-action-state'},
  {id:'third',root:'[data-third-game]',surface:'.ui-guide',attr:'data-action-state'},
  {id:'sea-picture',root:'[data-picture-game]',surface:'.feedback',attr:'data-state'}
 ];
 await page.setViewportSize({width:320,height:568});
 await page.emulateMedia({reducedMotion:'reduce'});
 for(const edition of editions){
  await page.goto('./illustrated/'+edition.id+'/');
  const root=page.locator(edition.root),surface=root.locator(edition.surface);
  await expect(root).toHaveAttribute('data-storybook-hud',edition.id);
  await expect(surface).toHaveAttribute('data-hud-surface','');
  await expect(root.locator('[role="status"]')).toHaveCount(1);
  await page.evaluate(()=>document.fonts.ready);
  // A synchronous, isolated style probe: no game actions or timers.
  // Restore the exact controller attribute before yielding to the browser.
  const samples=await surface.evaluate((el,attr)=>{
   const root=el.closest('[data-storybook-hud]'),original=root.getAttribute(attr);
   const read=()=>{const r=el.getBoundingClientRect(),s=getComputedStyle(el);
    return {phase:s.getPropertyValue('--hud-phase').trim(),color:s.color,
     background:s.backgroundImage,transition:s.transitionProperty,bounds:[r.x,r.y,r.width,r.height]}};
   const ready=read();
   root.setAttribute(attr,'active');const active=read();
   root.setAttribute(attr,'resolving');const resolving=read();
   root.setAttribute(attr,original);const restored=read();
   return {ready,active,resolving,restored};
  },edition.attr);
  const diagnostic=edition.id+' HUD: '+JSON.stringify(samples);
  expect(samples.ready.transition,diagnostic).toBe('none');
  expect(samples.ready.phase,diagnostic).toBe('ready');
  expect(samples.ready.color,diagnostic).toBe('rgb(49, 86, 107)');
  expect(samples.active.phase,diagnostic).toBe('active');
  expect(samples.active.transition,diagnostic).toBe('none');
  expect(samples.active.color,diagnostic).toBe('rgb(118, 80, 31)');
  expect(samples.active.background,diagnostic).not.toBe(samples.ready.background);
  expect(samples.active.bounds,diagnostic).toEqual(samples.ready.bounds);
  if(edition.attr==='data-action-state'){
   expect(samples.resolving.phase,diagnostic).toBe('resolving');
   expect(samples.resolving.color,diagnostic).toBe('rgb(88, 71, 109)');
   expect(samples.resolving.background,diagnostic).not.toBe(samples.active.background);
   expect(samples.resolving.bounds,diagnostic).toEqual(samples.ready.bounds);
  }
  expect(samples.restored,diagnostic).toEqual(samples.ready);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBeTruthy();
 }
 for(const route of ['./classic/first/','./new-version/','./third-version/','./collection/']){
  await page.goto(route);await expect(page.locator('[data-storybook-hud],[data-hud-surface]')).toHaveCount(0);
 }
});
