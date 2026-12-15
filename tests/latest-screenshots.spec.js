const {test,expect}=require('@playwright/test');
const {mkdir}=require('node:fs/promises');
const {resolve}=require('node:path');

// One maintained set of current game views. Historical captures stay in
// the full suite, but are never regenerated on ordinary pull requests.
const routes=[
 {name:'gallery',url:'./collection/',ready:'.drawing-card'},
 {name:'first',url:'./illustrated/first/',ready:'[data-tool-id]'},
 {name:'second',url:'./illustrated/second/',ready:'[data-sea-vector="ship"]'},
 {name:'third',url:'./illustrated/third/',ready:'[data-object]'},
 {name:'sea-picture',url:'./illustrated/sea-picture/',ready:'.base'}
];
for(const [name,width,height] of [['desktop',1280,800],['tablet',768,1024],['mobile',390,844],['small-mobile',320,568]]){
 test('capture current editions at '+name,{tag:['@screenshots','@latest']},async({page})=>{
  test.setTimeout(60000);
  const out=resolve('docs/screenshots/latest');
  await mkdir(out,{recursive:true});
  await page.setViewportSize({width,height});
  await page.emulateMedia({reducedMotion:'reduce'});
  for(const route of routes){
   const response=await page.goto(route.url);
   expect(response?.ok()).toBeTruthy();
   await expect(page.locator(route.ready).first()).toBeVisible();
   await page.evaluate(()=>document.fonts.ready);
   await page.locator('img').evaluateAll(nodes=>Promise.all(nodes.map(img=>img.decode())));
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBeTruthy();
   // Preserve the single maintained screenshot suite; the picture edition
   // gets a current static view of the new ambient layer, not a phase suite.
   if(route.name==='gallery'){
    await expect(page.locator('.collection-hero-art .hero-paper-star')).toHaveCount(10);
    await expect(page.locator('.cover-mote')).toHaveCount(18);
   }
   if(route.name==='sea-picture'){
    await expect(page.locator('[data-picture-ambient]')).toHaveCount(1);
    await expect(page.locator('.picture-material-glass')).toHaveCount(4);
    await expect(page.locator('.picture-material-ribbon')).toHaveCount(6);
    await expect(page.locator('[data-picture-story-beat]')).toHaveCount(4);
   }
   if(route.name==='first'){
    await expect(page.locator('[data-cottage-dress]')).toHaveCount(4);
    await expect(page.locator('[data-coastal-roof-tiles]')).toHaveCount(4);
    await expect(page.locator('[data-coastal-bird-body]')).toHaveCount(3);
    await expect(page.locator('.coastal-foam-ribbon')).toHaveCount(18);
    await expect(page.locator('[data-nature-butterfly-face]')).toHaveCount(3);
    await expect(page.locator('[data-nature-foliage]')).toHaveCount(21);
    await expect(page.locator('[data-nature-petal-layers]')).toHaveCount(9);
    await expect(page.locator('[data-nature-sun-corona]')).toHaveCount(1);
   }
   if(route.name==='second'){
    const preview=page.locator('[data-maritime-preview]');
    await expect(preview).toHaveAttribute('data-preview-ready','');
    await expect(preview).toBeInViewport({ratio:1});
    await page.screenshot({path:resolve(out,'second-opening-'+name+'.png'),animations:'disabled'});
    await expect(page.locator('[data-painted-wake]')).toHaveCount(1);
    await expect(page.locator('[data-maritime-portrait]')).toHaveCount(8);
    await expect(page.locator('[data-maritime-bird-feathers]')).toHaveCount(3);
    await expect(page.locator('[data-maritime-material-cabin-room]')).toHaveCount(7);
    await expect(page.locator('[data-maritime-material-porthole]')).toHaveCount(6);
    await expect(page.locator('.maritime-material-wave-ribbon')).toHaveCount(13);
    await expect(page.locator('[data-promenade-scene]')).toHaveCount(1);
    await expect(page.locator('[data-promenade-planter]')).toHaveCount(7);
    await expect(page.locator('[data-promenade-embroidery]')).toHaveCount(8);
   }
   if(route.name==='third'){
    await expect(page.locator('[data-penguin-head]')).toHaveCount(1);
    await expect(page.locator('[data-winter-diorama]')).toHaveCount(1);
    await expect(page.locator('.winter-snowflake')).toHaveCount(24);
    await expect(page.locator('[data-workshop-atmosphere]')).toHaveCount(3);
    await expect(page.locator('[data-third-game]')).toHaveAttribute('data-workshop-motion','still');
    await expect(page.locator('[data-penguin-frost-dust] .storybook-frost-mote')).toHaveCount(6);
    await expect(page.locator('[data-jar-bubbles] .workshop-joy-bubble')).toHaveCount(6);
    await expect(page.locator('[data-workshop-window-detail] .workshop-window-shimmer')).toHaveCount(2);
    await expect(page.locator('[data-penguin-feather-texture]')).toHaveCount(1);
    await expect(page.locator('[data-workshop-shirt-detail]')).toHaveCount(7);
    await expect(page.locator('[data-workshop-eye-glints] circle')).toHaveCount(14);
    await expect(page.locator('[data-character-profile]')).toHaveCount(7);
    await expect(page.locator('[data-expression-rig]')).toHaveCount(7);
    await expect(page.locator('[data-expression-pose]')).toHaveCount(42);
    await expect(page.locator('[data-penguin-belly-down] path')).toHaveCount(12);
    await expect(page.locator('[data-material-profile]')).toHaveCount(7);
    await expect(page.locator('[data-material-jar]')).toHaveCount(2);
    await expect(page.locator('[data-material-window-view]')).toHaveCount(1);
   }
   if(route.name!=='gallery'){
    const hud=page.locator('[data-storybook-hud]');
    await expect(hud).toHaveAttribute('data-storybook-hud',route.name);
    await expect(hud.locator('[role="status"]')).toHaveCount(1);
    const surface=hud.locator('[data-hud-surface]:visible').first();
    await expect(surface).toBeVisible();
    await expect(surface).toHaveCSS('color','rgb(49, 86, 107)');
   }
   await page.screenshot({path:resolve(out,route.name+'-'+name+'.png'),fullPage:true,animations:'disabled'});
   if(route.name==='third'&&width<=390){
    await page.locator('[data-object="ring"]').click();
    const frame=page.locator('[data-panel="window"]'),stage=page.locator('[data-traveling-stage]');
    await frame.evaluate(el=>{
     const grid=el.closest('[data-lower]');
     grid.closest('.lower-page').scrollIntoView({block:'end',inline:'nearest',behavior:'instant'});
     grid.scrollTop=0;
    });
    await expect(stage).toBeInViewport({ratio:1});
    await page.screenshot({path:resolve(out,'third-traveling-idle-'+name+'.png'),animations:'disabled'});
    // Freeze only the controller clock for the active capture; reduced
    // motion supplies a deterministic fully painted reaction, not a mock.
    await page.clock.install({time:new Date('2030-01-01T00:00:00Z')});
    await page.clock.pauseAt(new Date('2030-01-01T00:00:01Z'));
    const box=await frame.boundingBox();
    await page.mouse.click(box.x+box.width/2,box.y+box.height/2);
    await expect(stage.locator('[data-effects] .effect')).toBeInViewport({ratio:1});
    await page.screenshot({path:resolve(out,'third-traveling-active-'+name+'.png'),animations:'disabled'});
    await page.clock.runFor(180);
    await expect(page.locator('[data-third-game]')).toHaveAttribute('data-action-state','idle');
    const family=page.locator('[data-panel="family"]');
    await family.evaluate(el=>{
     const grid=el.closest('[data-lower]');
     const g=grid.getBoundingClientRect(),c=el.getBoundingClientRect();
     grid.scrollTop+=c.top-g.top-(g.height-c.height)/2;
    });
    await page.clock.runFor(40);
    await expect(family).toBeInViewport({ratio:1});
    await page.screenshot({path:resolve(out,'third-family-smile-'+name+'.png'),animations:'disabled'});
    const portrait=await family.boundingBox();
    await page.mouse.click(portrait.x+portrait.width/2,portrait.y+portrait.height/2);
    await expect(family).toHaveAttribute('aria-busy','true');
    await expect(family.locator('[data-expression-pose="delighted"]').first()).toHaveCSS('opacity','1');
    await page.screenshot({path:resolve(out,'third-family-delighted-'+name+'.png'),animations:'disabled'});
    await page.clock.runFor(180);
    await expect(page.locator('[data-third-game]')).toHaveAttribute('data-action-state','idle');
    await page.clock.resume();
   }
  }
 });
}

// Actual CSS-pixel card scale, not a cropped or enlarged portrait mockup.
test('capture six workshop expressions and normal-speed reaction',{tag:['@screenshots','@latest']},async({browser},testInfo)=>{
 test.setTimeout(60000);
 const out=resolve('docs/screenshots/latest');await mkdir(out,{recursive:true});
 const context=await browser.newContext({baseURL:testInfo.project.use.baseURL,viewport:{width:320,height:568},deviceScaleFactor:1,reducedMotion:'no-preference',recordVideo:{dir:out,size:{width:320,height:568}}});
 const page=await context.newPage();
 try{
  await page.goto('./illustrated/third/');
  const child=page.locator('[data-panel="figure"]'),scene=page.locator('[data-third-game]');
  await child.evaluate(el=>{
   const grid=el.closest('[data-lower]');
   grid.closest('.lower-page').scrollIntoView({block:'end',inline:'nearest',behavior:'instant'});
   const g=grid.getBoundingClientRect(),c=el.getBoundingClientRect();
   grid.scrollTop+=c.top-g.top-(g.height-c.height)/2;
  });
  await expect(child).toBeInViewport({ratio:1});
  await expect(child).not.toHaveAttribute('data-expression-outside','');
  await page.evaluate(()=>document.fonts.ready);
  await page.waitForTimeout(600);
  await child.click();
  await expect(child).toHaveAttribute('aria-busy','true');
  await expect(scene).toHaveAttribute('data-action-state','idle');
  await page.waitForTimeout(750);
  const clip=page.video();
  await page.close();
  await clip.saveAs(resolve(out,'third-expression-idle-action-idle-320.webm'));
  await clip.delete();
 }finally{await context.close()}
 const still=await browser.newContext({baseURL:testInfo.project.use.baseURL,viewport:{width:320,height:568},deviceScaleFactor:1,reducedMotion:'no-preference'});
 try{
  const page=await still.newPage();await page.goto('./illustrated/third/');
  const child=page.locator('[data-panel="figure"]');
  await child.evaluate(el=>{
   const grid=el.closest('[data-lower]');
   grid.closest('.lower-page').scrollIntoView({block:'end',inline:'nearest',behavior:'instant'});
   const g=grid.getBoundingClientRect(),c=el.getBoundingClientRect();
   grid.scrollTop+=c.top-g.top-(g.height-c.height)/2;
  });
  await expect(child).toBeInViewport({ratio:1});
  await expect(child).not.toHaveAttribute('data-expression-outside','');
  await page.evaluate(()=>document.fonts.ready);
  const names=['smile','curious','delighted','surprised','thoughtful','giggle'];
  for(const [i,name] of names.entries()){
   await child.evaluate((el,t)=>{
    for(const node of el.querySelectorAll('[data-expression-pose],[data-expression-posture],[data-expression-head-tilt],[data-expression-gaze]')){
     const a=node.getAnimations()[0];a.pause();a.currentTime=t;
    }
   },i*3000+1500-2000<0?i*3000+1500-2000+18000:i*3000+1500-2000);
   await expect(child.locator('[data-expression-pose="'+name+'"]')).toHaveCSS('opacity','1');
   await page.screenshot({path:resolve(out,'third-expression-'+name+'-320.png'),animations:'allow'});
  }
 }finally{await still.close()}
});

// Real mobile scale, sampled six beats, plus a short normal-speed
// segment of the greeting. No test hooks in production.
test('capture penguin story poses, catch, greeting and waddle at 320px',{tag:['@screenshots','@latest']},async({browser},testInfo)=>{
 test.setTimeout(60000);
 const out=resolve('docs/screenshots/latest');await mkdir(out,{recursive:true});
 const context=await browser.newContext({baseURL:testInfo.project.use.baseURL,viewport:{width:320,height:568},deviceScaleFactor:1,reducedMotion:'no-preference',recordVideo:{dir:out,size:{width:320,height:568}}});
 const page=await context.newPage();
 try{
  await page.goto('./illustrated/third/');
  const penguin=page.locator('.penguin');
  await penguin.scrollIntoViewIfNeeded();
  await expect(penguin).toBeInViewport({ratio:1});
  await expect(penguin).not.toHaveAttribute('data-winter-outside','');
  await page.evaluate(()=>document.fonts.ready);
  const names=['calm','curious','greeting','chilly','delight','rest','catch-approach','catch-contact','waddle-step'];
  const times=[2400,6000,12000,17100,22200,27300,7500,8700,23550];
  for(const [i,name] of names.entries()){
   await penguin.evaluate((el,time)=>{
    for(const n of el.querySelectorAll('[data-penguin-behavior]')){
     const a=n.getAnimations().find(a=>a.animationName?.startsWith('penguin-story-'));
     a.pause();a.currentTime=time;
    }
   },times[i]);
   await page.screenshot({path:resolve(out,'third-penguin-'+name+'-320.png'),animations:'allow'});
  }
  // Discard the diagnostic montage recording; record the actual greeting
  // on a fresh page without WAAPI playback ownership.
  const montage=page.video();await page.close();await montage.delete();
  for(const [name,start,duration] of [['greeting',10000,5000],['catch',5400,5000],['waddle',21800,4000]]){
   const live=await context.newPage();
   await live.goto('./illustrated/third/');
   const livePenguin=live.locator('.penguin');
   await livePenguin.scrollIntoViewIfNeeded();
   await expect(livePenguin).toBeInViewport({ratio:1});
   await expect(livePenguin).not.toHaveAttribute('data-winter-outside','');
   await live.evaluate(()=>document.fonts.ready);
   await livePenguin.evaluate((el,start)=>{
    for(const n of el.querySelectorAll('[data-penguin-behavior]')){
     const a=n.getAnimations().find(a=>a.animationName?.startsWith('penguin-story-'));
     if(!a)throw Error('Missing live story animation');
     a.currentTime=start;
    }
   },start);
   await live.waitForTimeout(duration);
   const clip=live.video();await live.close();
   await clip.saveAs(resolve(out,'third-penguin-'+name+'-320.webm'));await clip.delete();
  }
 }finally{await context.close()}
});

// Record and check the actual visible use instances, not only their source.
// No screenshot animation suppression and no mocked clocks in this test.
test('record opening maritime panorama and verify its visible pause',{tag:['@screenshots','@latest']},async({browser},testInfo)=>{
 test.setTimeout(45000);
 const out=resolve('docs/screenshots/latest');await mkdir(out,{recursive:true});
 const context=await browser.newContext({baseURL:testInfo.project.use.baseURL,viewport:{width:320,height:568},deviceScaleFactor:1,reducedMotion:'no-preference',recordVideo:{dir:out,size:{width:320,height:568}}});
 const page=await context.newPage();
 try{
  await page.goto('./illustrated/second/');
  const preview=page.locator('[data-maritime-preview]'),row=preview.locator('[data-maritime-preview-half="left"]');
  await expect(preview).toHaveAttribute('data-preview-ready','');
  await expect(preview).toBeInViewport({ratio:1});
  await page.evaluate(()=>document.fonts.ready);
  // A small screenshot region includes only the newly painted water ribbon,
  // not the heading, other controls or the original lower scene.
  const clip=await row.evaluate(svg=>{
   const m=svg.getScreenCTM(),a=new DOMPoint(312,344).matrixTransform(m),b=new DOMPoint(434,355).matrixTransform(m);
   return {x:Math.floor(a.x),y:Math.floor(a.y),width:Math.ceil(b.x)-Math.floor(a.x),height:Math.ceil(b.y)-Math.floor(a.y)};
  });
  const first=await page.screenshot({clip,animations:'allow'});
  await expect.poll(async()=>!(await page.screenshot({clip,animations:'allow'})).equals(first),{timeout:6500}).toBeTruthy();
  // Capture a full normal-speed twelve-second exchange (including tide,
  // glance and wave) without seeking or overriding the instance clocks.
  await page.waitForTimeout(12000);
  const toggle=page.locator('[data-ambient-toggle]');
  await expect(toggle).toBeInViewport({ratio:1});
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-pressed','true');
  await expect(preview).toBeInViewport({ratio:1});
  const snapshot=()=>page.evaluate(async()=>{
   const pairs=[['[data-promenade-tide-light]','promenade-tide-exchange'],['[data-promenade-glance]','promenade-exchange-glance'],['[data-promenade-wave]','promenade-exchange-wave']];
   const animations=pairs.flatMap(([selector,name])=>[...document.querySelectorAll(selector)].map(n=>{
    const a=n.getAnimations().find(x=>x.animationName===name);
    if(!a)throw Error('Missing '+name);return a;
   }));
   if(animations.length!==5)throw Error('Incomplete panorama source channels');
   await Promise.all(animations.map(a=>a.ready));
   return animations.map(a=>({state:a.playState,time:a.currentTime}));
  });
  const frozen=await snapshot();
  expect(frozen.every(a=>a.state==='paused')).toBeTruthy();
  await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  const still=await preview.screenshot({animations:'allow'});
  await page.waitForTimeout(600);
  expect(await snapshot()).toEqual(frozen);
  expect((await preview.screenshot({animations:'allow'})).equals(still)).toBeTruthy();
  await page.screenshot({path:resolve(out,'second-opening-paused-320.png'),animations:'allow'});
  await toggle.click();
  await expect.poll(async()=> (await snapshot()).every((a,i)=>a.state==='running'&&a.time>frozen[i].time)).toBeTruthy();
  await expect.poll(async()=>!(await preview.screenshot({animations:'allow'})).equals(still),{timeout:5000}).toBeTruthy();
  await page.waitForTimeout(1200);
  expect(await page.evaluate(()=>scrollY)).toBe(0);
  const video=page.video();await page.close();
  await video.saveAs(resolve(out,'second-opening-panorama-320.webm'));await video.delete();
 }finally{await context.close()}
});

test('record readable third drawing source to destination flow',{tag:['@screenshots','@latest']},async({browser},testInfo)=>{
 test.setTimeout(30000);
 const out=resolve('docs/screenshots/latest');await mkdir(out,{recursive:true});
 const context=await browser.newContext({baseURL:testInfo.project.use.baseURL,viewport:{width:320,height:568},deviceScaleFactor:1,reducedMotion:'no-preference',recordVideo:{dir:out,size:{width:320,height:568}},hasTouch:true});
 const page=await context.newPage();
 try{
  await page.goto('./illustrated/third/');
  const stage=page.locator('[data-traveling-stage]'),ring=page.locator('[data-object="ring"]'),frame=page.locator('[data-panel="window"]');
  await expect(stage).toHaveAttribute('data-flow-destination','pilot');
  await ring.scrollIntoViewIfNeeded();await ring.tap();
  await expect(stage).toHaveAttribute('data-flow-destination','ring');
  await frame.evaluate(el=>{el.closest('.lower-page').scrollIntoView({block:'end',behavior:'instant'});el.closest('[data-lower]').scrollTop=0});
  await expect(stage).toBeInViewport({ratio:1});
  await page.screenshot({path:resolve(out,'third-flow-ready-320.png'),animations:'allow'});
  await frame.tap();
  await expect(stage).toHaveAttribute('data-flow-state','active');
  await expect(stage).toHaveAttribute('data-flow-source','window');
  await page.waitForTimeout(1000);
  await expect(stage).toHaveAttribute('data-flow-state','complete');
  await expect(stage).toBeInViewport({ratio:1});
  await page.screenshot({path:resolve(out,'third-flow-complete-320.png'),animations:'allow'});
  await page.waitForTimeout(800);
  const video=page.video();await page.close();
  await video.saveAs(resolve(out,'third-source-to-destination-320.webm'));await video.delete();
 }finally{await context.close()}
});

test('record living picture edition at normal speed',{tag:['@screenshots','@latest']},async({browser},testInfo)=>{
 test.setTimeout(30000);
 const out=resolve('docs/screenshots/latest');await mkdir(out,{recursive:true});
 const context=await browser.newContext({baseURL:testInfo.project.use.baseURL,viewport:{width:390,height:844},deviceScaleFactor:1,reducedMotion:'no-preference',recordVideo:{dir:out,size:{width:390,height:844}}});
 const page=await context.newPage();
 try{
  await page.goto('./illustrated/sea-picture/');
  await page.locator('.base').evaluate(img=>img.decode());
  await page.evaluate(()=>document.fonts.ready);
  await expect(page.locator('.board')).toBeInViewport({ratio:1});
  await expect(page.locator('[data-picture-game]')).toHaveAttribute('data-picture-ambient-paused','false');
  await page.waitForTimeout(12000);
  await page.locator('[data-item="water"]').click();
  await expect(page.locator('[data-picture-game]')).toHaveAttribute('data-state','active');
  await page.waitForTimeout(1400);
  await expect(page.locator('[data-picture-game]')).toHaveAttribute('data-state','idle');
  await page.screenshot({path:resolve(out,'sea-picture-living-390.png'),animations:'allow'});
  const video=page.video();await page.close();
  await video.saveAs(resolve(out,'sea-picture-living-390.webm'));await video.delete();
 }finally{await context.close()}
});

test('record real notebook navigation and paper entrances',{tag:['@screenshots','@latest']},async({browser},testInfo)=>{
 test.setTimeout(30000);
 const out=resolve('docs/screenshots/latest');await mkdir(out,{recursive:true});
 const context=await browser.newContext({baseURL:testInfo.project.use.baseURL,viewport:{width:390,height:844},deviceScaleFactor:1,reducedMotion:'no-preference',recordVideo:{dir:out,size:{width:390,height:844}}});
 const page=await context.newPage();
 try{
  await page.goto('./collection/');
  await page.locator('.card-first').click();
  await expect(page.locator('[data-storybook-hud="first"]')).toHaveAttribute('data-notebook-enter','');
  await page.waitForTimeout(900);
  await page.locator('[data-nav-game="second"]').click();
  await expect(page.locator('[data-storybook-hud="second"]')).toHaveAttribute('data-notebook-enter','');
  await page.waitForTimeout(900);
  await page.locator('[data-nav-edition="picture"]').click();
  await expect(page.locator('[data-storybook-hud="sea-picture"]')).toHaveAttribute('data-notebook-enter','');
  await page.waitForTimeout(900);
  await page.locator('[data-nav-game="third"]').click();
  await expect(page.locator('[data-storybook-hud="third"]')).toHaveAttribute('data-notebook-enter','');
  await page.waitForTimeout(900);
  await page.locator('[data-nav-home]').click();
  await expect(page.locator('.drawing-card')).toHaveCount(3);
  await page.waitForTimeout(600);
  const video=page.video();await page.close();
  await video.saveAs(resolve(out,'notebook-navigation-390.webm'));await video.delete();
 }finally{await context.close()}
});
