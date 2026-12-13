const {test,expect}=require('@playwright/test');
const {mkdir}=require('node:fs/promises');
const {resolve}=require('node:path');
const games=[
 {id:'first',toggle:'[data-pause]',detail:'[data-wing-jewels]',part:'.playful-wing-jewels',count:3,extra:[{group:'[data-cottage-dress]',count:4,part:'.storybook-curtain',parts:8,animation:'storybook-curtain-glow',property:'opacity',fraction:1},{group:'[data-butterfly]',count:3,part:'[data-butterfly-dance]',parts:3,animation:'picture-book-butterfly-dance',property:'transform',fraction:.38}]},
 {id:'second',toggle:'[data-ambient-toggle]',detail:'[data-ship-paint]',part:'.playful-hull-beads',count:1,extra:[{group:'[data-smoke-lining]',count:1,part:'.storybook-smoke-light',parts:4,animation:'storybook-curtain-glow',property:'opacity',fraction:1},{group:'[data-painted-wake]',count:1,part:'.storybook-wake-ribbon',parts:4,animation:'storybook-wake-slide',property:'transform',fraction:1}]},
 {id:'third',toggle:'[data-ambient-toggle]',detail:'[data-penguin-scarf-pin]',part:'.playful-pin-light',count:1,extra:[{group:'[data-penguin-head]',count:1,part:'.storybook-head-tilt',parts:1,animation:'storybook-curious-tilt',property:'transform',fraction:.2},{group:'[data-penguin-frost-dust]',count:1,part:'.storybook-frost-mote',parts:6,animation:'storybook-frost-drift',property:'transform',fraction:1},{group:'[data-jar-bubbles]',count:2,part:'.workshop-joy-bubble',parts:6,animation:'workshop-joy-rise',property:'transform',fraction:1},{group:'[data-workshop-window-detail]',count:1,part:'.workshop-window-shimmer',parts:2,animation:'workshop-window-twinkle',property:'transform',fraction:1},{group:'[data-penguin-belly]',count:1,part:'.workshop-penguin-breath',parts:1,animation:'workshop-gentle-breath',property:'transform',fraction:1},{group:'[data-workshop-shirt-detail]',count:7,part:'.workshop-pocket-shine',parts:7,animation:'workshop-pocket-light',property:'opacity',fraction:1},{group:'[data-character-face-model]',count:7,part:'.character-hair-sheen',parts:7,animation:'character-painted-hair',property:'opacity',fraction:1},{group:'[data-character-tailoring]',count:7,part:'.character-cloth-sheen',parts:7,animation:'character-woven-light',property:'opacity',fraction:1},{group:'[data-penguin-face-model]',count:1,part:'.penguin-crest-sheen',parts:1,animation:'penguin-feather-light',property:'opacity',fraction:1},{group:'[data-material-jar]',count:2,part:'.material-liquid-shimmer',parts:2,animation:'material-liquid-light',property:'transform',fraction:1},{group:'[data-material-jar]',count:2,part:'.material-glass-sheen',parts:2,animation:'material-surface-glow',property:'opacity',fraction:1},{group:'[data-material-window-view]',count:1,part:'.material-window-glow',parts:1,animation:'material-surface-glow',property:'opacity',fraction:1},{group:'[data-material-round-face]',count:1,part:'.material-round-sheen',parts:1,animation:'material-surface-glow',property:'opacity',fraction:1},{group:'[data-material-tile-inlay]',count:1,part:'.material-tile-sheen',parts:1,animation:'material-surface-glow',property:'opacity',fraction:1},{group:'[data-winter-snowfall]',count:1,part:'.winter-snowflake',parts:24,animation:'winter-snow-drift',property:'transform',fraction:1},{group:'[data-winter-aurora]',count:1,part:'.winter-aurora',parts:1,animation:'winter-aurora-breathe',property:'opacity',fraction:1},{group:'[data-winter-ice-ripple]',count:1,part:'.winter-ice-ripple',parts:1,animation:'winter-ice-shimmer',property:'transform',fraction:1},{group:'[data-winter-plumage]',count:1,part:'.winter-plumage-light',parts:1,animation:'winter-feather-shine',property:'opacity',fraction:1}]}
];
for(const width of [320,390,768,1280]){
 test('painted character details and workshop feedback at '+width, {tag:width===390?['@fast']:[]}, async ({page})=>{
  test.setTimeout(45000);
  await page.setViewportSize({width,height:800});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  for(const g of games){
   await page.emulateMedia({reducedMotion:'no-preference'});
   await page.goto('./illustrated/'+g.id+'/');
   const groups=page.locator(g.detail),part=page.locator(g.part).first();
   await expect(groups).toHaveCount(g.count);
   await expect(groups.first()).toHaveAttribute('aria-hidden','true');
   await expect(groups.first()).toHaveCSS('pointer-events','none');
   await expect(part).toHaveCSS('animation-name','playful-painted-shine');
   if(g.id!=='third'){
    const wildlife=page.locator('[data-wildlife-blink]');
    await expect(wildlife).toHaveCount(g.id==='first'?6:3);
    await expect(wildlife.first()).toHaveCSS('animation-name','wildlife-glint-blink');
    // A named animation must exist on every eye, never vacuous every([]).
    await expect.poll(()=>wildlife.evaluateAll(nodes=>nodes.every(n=>n.getAnimations().some(a=>a.animationName==='wildlife-glint-blink')))).toBeTruthy();
    const wing=g.id==='first'?'.storybook-butterfly-wings':'.maritime-wing-flap';
    const wingName=g.id==='first'?'storybook-wing-fold':'maritime-bird-flap';
    const plateaus=await page.locator(wing).evaluateAll((nodes,{wingName,first})=>nodes.map(el=>{
     const a=el.getAnimations().find(x=>x.animationName===wingName);
     if(!a)throw Error('Missing '+wingName);
     const time=a.currentTime,timing=a.effect.getTiming();
     const sample=f=>{a.currentTime=timing.delay+timing.duration*f;return getComputedStyle(el).transform};
     const folded=sample(first?0:.35),held=sample(.7),later=sample(.8);
     a.currentTime=time;
     return {folded,held,later};
    }),{wingName,first:g.id==='first'});
    expect(plateaus).toHaveLength(3);
    expect(plateaus.every(p=>p.folded!==p.held&&p.held===p.later)).toBeTruthy();
   }
   if(g.id==='third'){
    const penguin=page.locator('.penguin'),snow=penguin.locator('.winter-snowflake').first();
    await page.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight));
    await expect(penguin).toHaveAttribute('data-winter-outside','');
    await expect(snow).toHaveCSS('animation-play-state','paused');
    await penguin.scrollIntoViewIfNeeded();
    await expect(penguin).not.toHaveAttribute('data-winter-outside','');
    await expect(snow).toHaveCSS('animation-play-state','running');
   }
   for(const e of g.extra){
    const detail=page.locator(e.group),motion=detail.locator(e.part);
    await expect(detail).toHaveCount(e.count);
    await expect(detail.first()).toHaveAttribute('aria-hidden','true');
    await expect(detail.first()).toHaveCSS('pointer-events','none');
    await expect(motion).toHaveCount(e.parts);
    await expect(motion.first()).toHaveCSS('animation-name',e.animation);
    const sample=await motion.first().evaluate((el,e)=>{
     const a=el.getAnimations().find(x=>x.animationName===e.animation);
     const timing=a.effect.getTiming();
     const placement=()=>{const m=el.parentElement.getCTM();return [m.a,m.b,m.c,m.d,m.e,m.f]};
     a.pause();a.currentTime=timing.delay;
     const before=placement(),start=getComputedStyle(el)[e.property];
     a.currentTime=timing.delay+timing.duration*e.fraction;
     const after=placement(),end=getComputedStyle(el)[e.property];
     a.play();return {before,after,start,end};
    },e);
    expect(sample.before).toEqual(sample.after);
    expect(sample.start).not.toBe(sample.end);
   }
   if(g.id==='third'){
    await expect(page.locator('[data-penguin-head] .workshop-eyes')).toHaveCount(1);
    await expect(page.locator('[data-penguin-head] .workshop-scarf,[data-penguin-head] [data-penguin-scarf-pin],[data-penguin-head] .workshop-limb')).toHaveCount(0);
   }
   await page.locator(g.toggle).click();
   await expect(part).toHaveCSS('animation-play-state','paused');
   if(g.id!=='third')await expect.poll(()=>page.locator('[data-wildlife-blink]').evaluateAll(nodes=>nodes.every(n=>{const a=n.getAnimations().find(a=>a.animationName==='wildlife-glint-blink');return !!a&&a.playState==='paused'&&!a.pending}))).toBeTruthy();
   if(g.id==='third')await expect(page.locator('[data-penguin-wave]').first()).toHaveCSS('animation-play-state','paused');
   for(const e of g.extra)await expect(page.locator(e.part).first()).toHaveCSS('animation-play-state','paused');
   await page.locator(g.toggle).click();
   await expect(part).toHaveCSS('animation-play-state','running');
   if(g.id!=='third')await expect.poll(()=>page.locator('[data-wildlife-blink]').evaluateAll(nodes=>nodes.every(n=>{const a=n.getAnimations().find(a=>a.animationName==='wildlife-glint-blink');return !!a&&a.playState==='running'&&!a.pending}))).toBeTruthy();
   if(g.id==='third')await expect(page.locator('[data-penguin-wave]').first()).toHaveCSS('animation-play-state','running');
   if(g.id==='third'){
    await page.locator('.penguin').scrollIntoViewIfNeeded();
    await expect(page.locator('.penguin')).not.toHaveAttribute('data-winter-outside','');
   }
   for(const e of g.extra)await expect(page.locator(e.part).first()).toHaveCSS('animation-play-state','running');
   await page.emulateMedia({reducedMotion:'reduce'});
   for(const e of g.extra){
    await expect(page.locator(e.part).first()).toHaveCSS('animation-name','none');
    await expect(page.locator(e.group).first()).toBeVisible();
   }
   await expect(part).toHaveCSS('animation-name','none');
   if(g.id!=='third')await expect(page.locator('[data-wildlife-blink]').first()).toHaveCSS('animation-name','none');
   await expect(part).toBeVisible();
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBeTruthy();
  }
  await expect(page.locator('.upper-layout [data-workshop-selection-sparks]')).toHaveCount(5);
  await expect(page.locator('.lower-layout [data-workshop-selection-sparks]')).toHaveCount(0);
  await page.emulateMedia({reducedMotion:'no-preference'});
  const ring=page.locator('[data-object="ring"]'),pilot=page.locator('[data-object="pilot"]');
  const sparks=ring.locator('[data-workshop-selection-sparks]');
  await expect(sparks).toBeHidden();
  const result=await ring.evaluate(el=>{
   const geometry=()=>{const r=el.getBoundingClientRect();return [r.x+scrollX,r.y+scrollY,r.width,r.height]};
   const before=geometry();el.click();
   const group=el.querySelector('[data-workshop-selection-sparks]');
   return {before,after:geometry(),visible:getComputedStyle(group).visibility,
     animation:getComputedStyle(group.querySelector('.playful-selection-star')).animationName,
     state:el.closest('[data-third-game]').dataset.actionState};
  });
  expect(result.before).toEqual(result.after);
  expect(result.visible).toBe('visible');
  expect(result.animation).toBe('playful-sticker-pop');
  expect(result.state).toBe('idle');
  await pilot.click();
  await expect(sparks).toBeHidden();
  await expect(pilot.locator('[data-workshop-selection-sparks]')).toBeVisible();
  await page.emulateMedia({reducedMotion:'reduce'});
  await expect(pilot.locator('.playful-selection-star').first()).toHaveCSS('animation-name','none');
  await expect(pilot.locator('[data-workshop-selection-sparks]')).toBeVisible();
  await pilot.click();
  await expect(pilot.locator('[data-workshop-selection-sparks]')).toBeHidden();
  expect(errors).toEqual([]);
 });
}
test('new details stay on illustrated routes and gallery stays static', {tag:'@fast'}, async ({page})=>{
 for(const route of ['./','./collection/','./classic/first/','./new-version/','./third-version/','./illustrated/sea-picture/']){
  await page.goto(route);
  await expect(page.locator('[data-wing-jewels],[data-ship-paint],[data-penguin-scarf-pin],[data-workshop-selection-sparks],[data-cottage-dress],[data-smoke-lining],[data-painted-wake],[data-penguin-head],[data-butterfly-dance],[data-penguin-frost-dust],[data-picture-paper-trail],[data-jar-bubbles],[data-workshop-window-detail],[data-penguin-wave],[data-workshop-eye-glints],[data-workshop-shirt-detail],[data-penguin-belly],[data-penguin-foot-shine],[data-character-profile],[data-penguin-face-model],[data-material-profile],[data-winter-diorama],[data-coastal-bird-body],[data-coastal-sea-foam]')).toHaveCount(0);
  if(route==='./'||route==='./collection/'){
   await expect(page.getByRole('link')).toHaveCount(7);
   await expect(page.locator('.play-label')).toHaveCount(3);
  }
 }
});
test('capture playful character reactions @screenshots',async({page})=>{
 test.setTimeout(60000);
 const out=resolve('docs/screenshots/playful-character-reactions');await mkdir(out,{recursive:true});
 await page.emulateMedia({reducedMotion:'reduce'});
 for(const [name,width,height] of [['desktop',1280,800],['mobile',390,844]]){
  await page.setViewportSize({width,height});
  await page.goto('./collection/');await page.evaluate(()=>document.fonts.ready);
  await page.screenshot({path:resolve(out,'gallery-'+name+'.png'),fullPage:true,animations:'disabled'});
  for(const g of games){
   await page.goto('./illustrated/'+g.id+'/');await page.evaluate(()=>document.fonts.ready);
   await expect(page.locator(g.detail)).toHaveCount(g.count);
   if(g.id==='third')await page.locator('[data-object="ring"]').click();
   await page.screenshot({path:resolve(out,g.id+'-'+name+'.png'),fullPage:true,animations:'disabled'});
  }
 }
});
