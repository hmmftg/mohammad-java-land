const {test,expect}=require('@playwright/test');
const {mkdir}=require('node:fs/promises');
const {resolve}=require('node:path');
const route='./illustrated/sea-picture/';
const root='[data-picture-game]';
async function idle(page){await expect(page.locator(root)).toHaveAttribute('data-state','idle');await expect(page.locator('.effect')).toHaveCount(0)}
test('collection opens the optional picture edition without replacing earlier versions', {tag:'@fast'}, async ({page})=>{
 await page.goto('./collection/');
 const link=page.getByRole('link',{name:'نسخهٔ تصویری نقاشی دوم',exact:true});
 await expect(link).toHaveAttribute('href','../illustrated/sea-picture/');
 await link.click();
 await expect(page.locator(root)).toBeVisible();
 await expect(page.locator('.base')).toBeVisible();
 expect(await page.locator('.base').evaluate(async img=>{await img.decode();return [img.naturalWidth,img.naturalHeight]})).toEqual([1448,1086]);
 await page.getByRole('link',{name:'نسخهٔ جدید',exact:true}).click();
 await expect(page.locator('[data-new-game]')).toBeVisible();
});
for(const width of [320,390,1280]){
 test('all ten picture controls are aligned and usable at '+width, {tag:width===390?['@fast']:[]}, async ({page})=>{
  test.setTimeout(30000);
  await page.setViewportSize({width,height:width===1280?900:844});
  await page.emulateMedia({reducedMotion:'reduce'});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(route);await page.locator('.base').evaluate(img=>img.decode());
  const controls=page.locator('.hit');
  await expect(controls).toHaveCount(10);
  const ambient=page.locator('[data-picture-ambient]');
  await expect(ambient).toHaveCount(1);
  await expect(ambient).toHaveAttribute('aria-hidden','true');
  await expect(ambient).toHaveAttribute('focusable','false');
  await expect(ambient).toHaveCSS('pointer-events','none');
  await expect(ambient.locator('.picture-glint')).toHaveCount(4);
  await expect(ambient.locator('.picture-wave')).toHaveCount(3);
  await expect(ambient.locator('[data-picture-material-water] .picture-material-glass')).toHaveCount(4);
  await expect(ambient.locator('[data-picture-material-sea] .picture-material-ribbon')).toHaveCount(6);
  await expect(ambient.locator('[data-picture-story-beat]')).toHaveCount(4);
  await expect(ambient.locator('[data-picture-story-beat]').first()).toHaveCSS('animation-name','none');
  await expect(ambient.locator('[data-picture-story-beat]').first()).toHaveCSS('pointer-events','none');
  for(const selector of ['.picture-material-glass','.picture-material-ribbon']){
   await expect(ambient.locator(selector).first()).toHaveCSS('animation-name','none');
   await expect(ambient.locator(selector).first()).toHaveCSS('pointer-events','none');
   await expect(ambient.locator(selector).first()).toBeVisible();
  }
  await expect(ambient.locator('.picture-glint').first()).toHaveCSS('animation-name','none');
  await expect(ambient.locator('.picture-wave').first()).toHaveCSS('animation-name','none');
  await expect(ambient.locator('.picture-wave').first()).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBeTruthy();
  for(const button of await controls.all()){
   await button.scrollIntoViewIfNeeded();
   const b=await button.boundingBox();
   expect(b.width).toBeGreaterThanOrEqual(24);
   expect(b.height).toBeGreaterThanOrEqual(24);
   expect(await button.evaluate(el=>{const r=el.getBoundingClientRect();return document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)===el})).toBeTruthy();
  }
  for(const name of ['water','soil','shrine']){
   const button=page.locator('[data-item="'+name+'"]');
   const result=await button.evaluate(el=>{
    el.click();
    const detail=el.closest('[data-picture-game]').querySelector('[data-picture-detail]');
    return detail?{kind:detail.dataset.pictureDetail,count:detail.querySelectorAll('.picture-detail-piece').length,animation:getComputedStyle(detail.querySelector('.picture-detail-piece')).animationName}:null;
   });
   expect(result).toEqual(name==='shrine'?null:{kind:name,count:3,animation:'none'});
   await expect(button).toHaveAttribute('aria-pressed','true');await idle(page);
  }
  for(const name of ['family','ship','castle']){
   const scene=page.locator('[data-scene="'+name+'"]');
   await scene.click();
   if(name==='family') {
    // Capture the active effect synchronously with a real selection in the
    // normal-motion test below; reduced motion still completes and cleans up.
    await expect(scene).toBeVisible();
   }
   await idle(page);
   await expect(ambient).toHaveCount(1);
  }
  for(const name of ['light','rocket','ring']){
   const button=page.locator('[data-tool="'+name+'"]');
   await button.click();await expect(button).toHaveAttribute('aria-pressed','true');
   if(name==='rocket'){
    // Reduced motion still shows the local toy, with no animated transform.
    const demo=await page.locator('[data-start]').evaluate(el=>{
     el.click();
     const svg=el.closest('[data-picture-game]').querySelector('[data-picture-toy-demo]');
     return {count:svg?1:0,animated:svg?.querySelectorAll('animateMotion').length,
      position:svg?.querySelector('[data-picture-toy-carrier]').getAttribute('transform'),
      pointer:svg?getComputedStyle(svg).pointerEvents:null,
      particles:svg?.querySelectorAll('.picture-paper-particle').length,
      particleAnimation:svg?getComputedStyle(svg.querySelector('.picture-paper-particle')).animationName:null};
    });
    expect(demo).toEqual({count:1,animated:0,position:'translate(495 580)',pointer:'none',particles:6,particleAnimation:'none'});
   }else await page.locator('[data-start]').click();
   await idle(page);
  }
  expect(errors).toEqual([]);
 });
}
test('keyboard focus and action lock work without duplicating effects', {tag:'@fast'}, async ({page})=>{
 await page.goto(route);
 const ambient=page.locator('[data-picture-ambient]');
 const glint=ambient.locator('.picture-glint').first(),wave=ambient.locator('.picture-wave').first();
 await expect(glint).toHaveCSS('animation-name','picture-glint-breathe');
 await expect(wave).toHaveCSS('animation-name','picture-wave-drift');
 await expect(ambient.locator('.picture-material-glass').first()).toHaveCSS('animation-name','picture-material-shine');
 const ribbon=ambient.locator('.picture-material-ribbon').first();
 await expect(ribbon).toHaveCSS('animation-name','picture-material-drift');
 const ribbonMotion=await ribbon.evaluate(el=>{
  const a=el.getAnimations().find(x=>x.animationName==='picture-material-drift'),t=a.effect.getTiming();
  const pivot=()=>{const m=el.parentElement.getCTM();return [m.a,m.b,m.c,m.d,m.e,m.f]};
  a.pause();a.currentTime=t.delay;
  const before=pivot(),start=getComputedStyle(el).transform;
  a.currentTime=t.delay+t.duration;
  const after=pivot(),end=getComputedStyle(el).transform;
  a.play();return {before,after,start,end};
 });
 expect(ribbonMotion.before).toEqual(ribbonMotion.after);
 expect(ribbonMotion.start).not.toBe(ribbonMotion.end);
 const sample=await wave.evaluate(el=>{
  const animation=el.getAnimations().find(a=>a.animationName==='picture-wave-drift');
  const matrix=()=>{const m=el.parentElement.getCTM();return [m.a,m.b,m.c,m.d,m.e,m.f]};
  animation.pause();animation.currentTime=0;
  const before=matrix(),start=getComputedStyle(el).transform;
  animation.currentTime=animation.effect.getTiming().duration;
  const after=matrix(),end=getComputedStyle(el).transform;
  animation.play();return {before,after,start,end};
 });
 expect(sample.before).toEqual(sample.after);
 expect(sample.start).not.toBe(sample.end);
 for(const link of await page.locator('.game-nav a').all()){await page.keyboard.press('Tab');await expect(link).toBeFocused()}
 await page.keyboard.press('Tab');
 const water=page.locator('[data-item="water"]');await expect(water).toBeFocused();
 await page.keyboard.press('Enter');
 await expect(page.locator(root)).toHaveAttribute('data-state','active');
 await expect(page.locator('.bubble')).toHaveCount(6);
 await expect(page.locator('.bubble').first()).toHaveCSS('animation-name','float');
 const waterDetail=page.locator('[data-picture-detail="water"]');
 await expect(waterDetail).toHaveCount(1);
 await expect(waterDetail).toHaveCSS('pointer-events','none');
 await expect(waterDetail).toHaveAttribute('aria-hidden','true');
 await expect(waterDetail.locator('.picture-detail-piece')).toHaveCount(3);
 await expect(waterDetail.locator('.picture-detail-piece').first()).toHaveCSS('animation-name','picture-water-brush');
 await page.keyboard.press('Enter');
 await expect(page.locator('.bubble')).toHaveCount(6);
 await idle(page);await expect(water).toBeFocused();
 await expect(page.locator('[data-picture-detail]')).toHaveCount(0);
 const soil=page.locator('[data-item="soil"]');
 const leafMotion=await soil.evaluate(el=>{
  el.click();
  const svg=el.closest('[data-picture-game]').querySelector('[data-picture-detail="soil"]');
  const part=svg.querySelector('.picture-detail-piece');
  const animation=part.getAnimations().find(a=>a.animationName==='picture-leaf-dance');
  const matrix=()=>{const m=part.parentElement.getCTM();return [m.a,m.b,m.c,m.d,m.e,m.f]};
  animation.pause();animation.currentTime=0;
  const before=matrix(),start=getComputedStyle(part).transform;
  animation.currentTime=700;
  const after=matrix(),end=getComputedStyle(part).transform;
  animation.play();
  return {count:svg.querySelectorAll('.picture-detail-piece').length,before,after,start,end,clip:svg.querySelector('g[clip-path]').getAttribute('clip-path')};
 });
 expect(leafMotion.count).toBe(3);
 expect(leafMotion.before).toEqual(leafMotion.after);
 expect(leafMotion.start).not.toBe(leafMotion.end);
 expect(leafMotion.clip).toBe('url(#picture-detail-soil-clip)');
 await idle(page);
 const family=page.locator('[data-scene="family"]');
 await family.click();
 await expect(page.locator('.effects .heart')).toHaveCount(2);
 await expect(page.locator('.effects .heart').first()).toHaveCSS('animation-name','picture-family-heart');
 await expect(page.locator('[data-picture-detail="family"] .picture-detail-piece')).toHaveCount(3);
 await expect(page.locator('[data-picture-detail="family"] .picture-detail-piece').first()).toHaveCSS('animation-name','picture-heart-dance');
 await idle(page);
 await expect(ambient).toHaveCount(1);
 await page.locator('[data-tool="rocket"]').click();
 const geometry=await page.locator('[data-start]').evaluate(el=>{
  el.click();
  const game=el.closest('[data-picture-game]');
  if(game.querySelector('[data-picture-detail]'))throw Error('Direct picture decorations must not run with a tool action');
  const svg=game.querySelector('[data-picture-toy-demo]');
  const carrier=svg.querySelector('[data-picture-toy-carrier]');
  const animation=svg.querySelector('animateMotion');
  const begin=animation.getStartTime();
  const sample=offset=>{
   svg.setCurrentTime(begin+offset);
   const m=carrier.getCTM();
   const local=m && svg.getCTM().inverse().multiply(m);
   return [local.e,local.f,Math.atan2(local.b,local.a)];
  };
  svg.pauseAnimations();
  const start=sample(.02),mid=sample(.525),end=sample(1.03);
  svg.unpauseAnimations();
  const trail=svg.querySelector('[data-picture-paper-trail]');
  const particles=[...trail.querySelectorAll('.picture-paper-particle')];
  const particle=particles[0],flutter=particle.getAnimations().find(a=>a.animationName==='picture-paper-flutter');
  flutter.pause();flutter.currentTime=0;
  const before=getComputedStyle(particle).transform,opacityBefore=getComputedStyle(particle).opacity;
  flutter.currentTime=flutter.effect.getTiming().duration;
  const after=getComputedStyle(particle).transform,opacityAfter=getComputedStyle(particle).opacity;
  flutter.play();
  return {start,mid,end,pointer:getComputedStyle(svg).pointerEvents,
   trail:{count:particles.length,hidden:trail.getAttribute('aria-hidden'),pointer:getComputedStyle(trail).pointerEvents,
    local:trail.parentElement===carrier,clipped:carrier.parentElement.getAttribute('clip-path'),
    before,after,opacityBefore,opacityAfter}};
 });
 expect(geometry.pointer).toBe('none');
 expect(geometry.trail).toMatchObject({count:6,hidden:'true',pointer:'none',local:true,clipped:'url(#picture-toy-card-clip)'});
 expect(geometry.trail.before).not.toBe(geometry.trail.after);
 expect(geometry.trail.opacityBefore).not.toBe(geometry.trail.opacityAfter);
 expect(geometry.mid[1]).toBeLessThan(geometry.start[1]-15);
 expect(geometry.mid[1]).toBeLessThan(geometry.end[1]-15);
 expect(geometry.start[2]).toBeLessThan(0);
 expect(geometry.end[2]).toBeGreaterThan(0);
 expect(geometry.start[0]).toBeLessThan(geometry.mid[0]);
 expect(geometry.mid[0]).toBeLessThan(geometry.end[0]);
 // All samples remain in the local demonstration card, not on the map.
 for(const p of [geometry.start,geometry.mid,geometry.end]){
  expect(p[0]).toBeGreaterThan(400);expect(p[0]).toBeLessThan(590);
  expect(p[1]).toBeGreaterThan(550);expect(p[1]).toBeLessThan(647);
 }
 await idle(page);
 await expect(page.locator('[data-picture-toy-demo]')).toHaveCount(0);
 await expect(page.locator('[data-picture-paper-trail]')).toHaveCount(0);
 await page.emulateMedia({reducedMotion:'reduce'});
 await expect(glint).toHaveCSS('animation-name','none');
 await expect(wave).toHaveCSS('animation-name','none');
 await water.click();
 expect(await page.locator('.bubble').first().evaluate(el=>getComputedStyle(el).animationName)).toBe('none');
 await idle(page);
});
test('picture story has four coordinated local beats and freezes offscreen',{tag:'@fast'},async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.goto(route);
 const game=page.locator(root),ambient=page.locator('[data-picture-ambient]'),board=game.locator('.board');
 await expect(game).toHaveAttribute('data-picture-ambient-paused','false');
 await expect(ambient.locator('[data-picture-story-beat]')).toHaveCount(4);
 const geometry=await ambient.evaluate(svg=>{
  const beats=[...svg.querySelectorAll('[data-picture-story-beat]')];
  const inv=svg.getScreenCTM().inverse();
  return beats.map((node,i)=>{
   const a=node.getAnimations().find(x=>x.animationName==='picture-story-light');
   if(!a)throw Error('Missing named story animation');
   const b=node.getBBox(),m=inv.multiply(node.getScreenCTM());
   const points=[[b.x,b.y],[b.x+b.width,b.y],[b.x,b.y+b.height],[b.x+b.width,b.y+b.height]].map(([x,y])=>new DOMPoint(x,y).matrixTransform(m));
   const clip=svg.querySelector('#picture-story-'+node.dataset.pictureStoryBeat+'-clip rect');
   const x=+clip.getAttribute('x'),y=+clip.getAttribute('y'),w=+clip.getAttribute('width'),h=+clip.getAttribute('height');
   const old=a.currentTime;a.currentTime=3000*i+1300;
   const bright=Number(getComputedStyle(node).opacity);
   a.currentTime=3000*i+7500;
   const dim=Number(getComputedStyle(node).opacity);a.currentTime=old;
   return {id:node.dataset.pictureStoryBeat,delay:a.effect.getTiming().delay,bright,dim,
    inside:points.every(p=>p.x>=x&&p.x<=x+w&&p.y>=y&&p.y<=y+h)};
  });
 });
 expect(geometry.map(x=>x.id)).toEqual(['water','soil','shrine','sea']);
 expect(geometry.map(x=>x.delay)).toEqual([0,-9000,-6000,-3000]);
 expect(geometry.every(x=>x.inside&&x.bright>x.dim+.3)).toBeTruthy();
 const states=()=>ambient.evaluate(async svg=>{
  const animations=svg.getAnimations({subtree:true});
  await Promise.all(animations.map(a=>a.ready));
  return animations.map(a=>({name:a.animationName,state:a.playState,time:a.currentTime}));
 });
 const running=await states();
 expect(running.filter(a=>a.name==='picture-story-light')).toHaveLength(4);
 expect(running.every(a=>a.state==='running')).toBeTruthy();
 // The short picture fits on phones. Add test-only document space so
 // the real browser intersection observer can observe a fully hidden board.
 await page.evaluate(()=>{const spacer=document.createElement('div');spacer.style.height='150vh';document.body.append(spacer);scrollTo(0,document.documentElement.scrollHeight)});
 await expect(board).not.toBeInViewport();
 await expect(game).toHaveAttribute('data-picture-ambient-paused','true');
 const frozen=await states();
 expect(frozen.every(a=>a.state==='paused')).toBeTruthy();
 await page.waitForTimeout(150);expect(await states()).toEqual(frozen);
 await page.evaluate(()=>scrollTo(0,0));
 await expect(game).toHaveAttribute('data-picture-ambient-paused','false');
 await expect.poll(async()=> (await states()).every((a,i)=>a.state==='running'&&a.time>frozen[i].time)).toBeTruthy();
 await page.evaluate(()=>sessionStorage.setItem('mohammad-java-land:ambient-paused:v1','true'));
 await page.reload();
 await expect(game).toHaveAttribute('data-picture-ambient-paused','true');
 expect((await states()).every(a=>a.state==='paused')).toBeTruthy();
 // Ambient pause must not pause or change existing direct interactions.
 await page.locator('[data-item="water"]').click();
 await expect(game).toHaveAttribute('data-state','active');
 await expect(page.locator('.bubble').first()).toHaveCSS('animation-play-state','running');
 await idle(page);
 await page.evaluate(()=>sessionStorage.removeItem('mohammad-java-land:ambient-paused:v1'));
 await page.reload();
 await page.emulateMedia({reducedMotion:'reduce'});
 await expect(ambient.locator('[data-picture-story-beat]').first()).toHaveCSS('animation-name','none');
 await expect(game.locator('.hit')).toHaveCount(10);
});
test('captures actual picture edition at mobile and desktop @screenshots',async({page})=>{
 const out=resolve('docs/screenshots/sea-picture');await mkdir(out,{recursive:true});
 for(const [name,width,height] of [['desktop',1280,900],['mobile',390,844]]){
  await page.setViewportSize({width,height});await page.goto(route);await page.locator('.base').evaluate(img=>img.decode());
  await page.screenshot({path:resolve(out,name+'.png'),fullPage:true,animations:'disabled'});
  await page.locator('[data-tool="ring"]').click();
  await page.screenshot({path:resolve(out,name+'-selected.png'),fullPage:true,animations:'disabled'});
 }
});
