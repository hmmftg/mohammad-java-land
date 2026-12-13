const {expectVectorMaritime}=require('./helpers/vector-maritime');
const {test,expect}=require('@playwright/test');
const {mkdir}=require('node:fs/promises');
const {resolve}=require('node:path');
const route='./illustrated/second/';
for(const width of [320,390,768,1280]){
 test('second edition vector artwork, controls and original family at '+width, {tag:width===390?['@fast']:[]}, async ({page})=>{
  test.setTimeout(30000);
  await page.setViewportSize({width,height:800});
  await page.emulateMedia({reducedMotion:'reduce'});
  const requests=[],errors=[];
  page.on('request',req=>requests.push(req.url()));
  page.on('pageerror',err=>errors.push(err.message));
  await page.goto(route);
  const scene=page.locator('[data-new-game]');
  await expect(scene.locator('.pages [data-sea-vector]')).toHaveCount(5);
  await expectVectorMaritime(page);
  await expect(scene.locator('[data-special]')).toHaveCount(3);
  await expect(scene.locator('[data-gun]')).toHaveCount(3);
  await expect(scene.locator('[data-map] .map-place')).toHaveCount(7);
  await expect(scene.locator('[data-location]')).toHaveCount(4);
  await expect(scene.locator('[data-map] .iran-place:not([data-location])')).toHaveCount(3);
  expect(await scene.locator('[data-location]').evaluateAll(nodes=>nodes.map(node=>node.dataset.location))).toEqual(['usa-1','usa-2','israel-1','israel-2']);
  await expect(scene.locator('[data-family] > g')).toHaveCount(8);
  const promenade=await scene.evaluate(el=>{
   const counts=[['scene',1],['hills',1],['water',1],['paving',1],['railing',1],['lantern',4],['planter',7],['embroidery',8],['hair-accent',8]];
   const failures=counts.flatMap(([name,count])=>{
    const nodes=[...el.querySelectorAll('[data-promenade-'+name+']')];
    return nodes.length!==count||nodes.some(n=>n.getAttribute('aria-hidden')!=='true'||getComputedStyle(n).pointerEvents!=='none')?[name+': '+nodes.length]:[];
   });
   const backdrop=el.querySelector('[data-promenade-scene]'),family=el.querySelector('[data-family]');
   const refs=[...el.querySelectorAll('[data-promenade-scene] [fill^="url(#g2-sea-promenade-"]')].map(n=>n.getAttribute('fill').slice(5,-1));
   const b=backdrop.getBBox();
   return {failures,behind:Boolean(backdrop.compareDocumentPosition(family)&Node.DOCUMENT_POSITION_FOLLOWING),outsideFamily:!family.contains(backdrop),bounds:[b.y,b.y+b.height],missing:refs.filter(id=>!document.getElementById(id)),refs:refs.length,placements:[...family.children].map(n=>n.getAttribute('transform')),motion:[...el.querySelectorAll('.promenade-water-light,.promenade-lantern-glow,.promenade-flower-sway')].map(n=>getComputedStyle(n).animationName)};
  });
  expect(promenade.failures).toEqual([]);expect(promenade.behind).toBeTruthy();expect(promenade.outsideFamily).toBeTruthy();
  expect(promenade.bounds[0],'Promenade top at '+width+'px; bounds '+promenade.bounds.join('–')).toBeGreaterThanOrEqual(286);
  expect(promenade.bounds[1],'Promenade bottom at '+width+'px; bounds '+promenade.bounds.join('–')).toBeLessThan(389);
  expect(promenade.missing).toEqual([]);expect(promenade.refs).toBeGreaterThan(10);
  expect(promenade.placements).toEqual([95,205,315,425,535,645,755,865].map(x=>'translate('+x+' 310)'));
  expect(promenade.motion).toEqual(Array(23).fill('none'));
  await expect(scene.locator('[data-family-idle-wave]')).toHaveCount(8);
  await expect(scene.locator('[data-promenade-glance]')).toHaveCount(2);
  await expect(scene.locator('[data-promenade-gaze]')).toHaveCount(4);
  await expect(scene.locator('[data-promenade-wave]')).toHaveCount(2);
  const portraits=scene.locator('[data-maritime-portrait]');
  await expect(portraits).toHaveCount(8);
  expect(new Set(await portraits.evaluateAll(nodes=>nodes.map(el=>el.dataset.maritimePortrait))).size).toBe(8);
  for(const [selector,count] of [['[data-maritime-eye-paint]',16],['[data-maritime-face-detail]',8],['[data-maritime-tailoring]',8],['[data-maritime-hand]',16],['[data-maritime-shoe]',16],['[data-maritime-bird-body]',3],['[data-maritime-bird-feathers]',3]]){
   await expect(scene.locator(selector)).toHaveCount(count);
   await expect(scene.locator(selector).first()).toHaveCSS('pointer-events','none');
  }
  for(const selector of ['.maritime-eye-paint','.maritime-hair-sheen','.maritime-fabric-light','.maritime-feather-sheen']){
   await expect(scene.locator(selector).first()).toHaveCSS('animation-name','none');
   await expect(scene.locator(selector).first()).toBeVisible();
  }
  expect(await portraits.evaluateAll(nodes=>nodes.every(el=>el.getAttribute('transform').includes('scale(1.12)')))).toBeTruthy();
  expect(await scene.locator('[data-seabird-wings]').evaluateAll(nodes=>nodes.every(el=>el.getAttribute('transform')==='scale(1.25)'&&el.lastElementChild.hasAttribute('data-maritime-bird-body')))).toBeTruthy();
  for(const name of ['body','feathers'])await expect(scene.locator('[data-maritime-bird-'+name+']').first()).toHaveCSS('animation-name','none');
  await expect(scene.locator('[data-cabin-curtain]')).toHaveCount(7);
  for(const [name,count] of [['cabin-room',7],['hull-paneling',1],['deck-grain',1],['porthole',6],['glass-depth',1],['planter',1],['leaf-veins',1],['water-ribbons',1]]){
   const group=scene.locator('[data-maritime-material-'+name+']');
   await expect(group).toHaveCount(count);
   await expect(group.first()).toHaveAttribute('aria-hidden','true');
   await expect(group.first()).toHaveCSS('pointer-events','none');
  }
  await expect(scene.locator('.maritime-material-wave-ribbon')).toHaveCount(13);
  for(const selector of ['.maritime-material-cabin-light','.maritime-material-water-sheen','.maritime-material-wave-ribbon']){
   await expect(scene.locator(selector).first()).toHaveCSS('animation-name','none');
   await expect(scene.locator(selector).first()).toBeVisible();
  }
  const cabinOrder=await scene.locator('.sea-window').evaluateAll(nodes=>nodes.every(el=>el.parentElement.children[1].hasAttribute('data-maritime-material-cabin-room')&&el.nextElementSibling.hasAttribute('data-cabin-curtain')));
  expect(cabinOrder).toBeTruthy();
  await expect(scene.locator('[data-seabird-wings]')).toHaveCount(3);
  for(const selector of ['.maritime-wing-flap','.maritime-curtain-light','[data-family-idle-wave]','.maritime-eye-paint','.maritime-hair-sheen','.maritime-fabric-light','.maritime-feather-sheen','.maritime-material-cabin-light','.maritime-material-water-sheen','.maritime-material-wave-ribbon']){
   await expect(scene.locator(selector).first()).toHaveCSS('animation-name','none');
   await expect(scene.locator(selector).first()).toBeVisible();
  }
  for(const selector of ['[data-cabin-curtain]','[data-seabird-wings]']){
   await expect(scene.locator(selector).first()).toHaveAttribute('aria-hidden','true');
   await expect(scene.locator(selector).first()).toHaveCSS('pointer-events','none');
  }
  const fills=await scene.locator('[data-special] .hit').evaluateAll(nodes=>nodes.map(el=>getComputedStyle(el).fill));
  expect(new Set(fills).size).toBe(3);
  expect(await scene.locator('[data-gun] [data-tool-svg]').evaluateAll(els=>els.map(e=>e.dataset.toolSvg))).toEqual(['quadcopter','delta','cartoon-rocket']);
  const refs=await scene.evaluate(el=>{
   const ids=[...el.querySelectorAll('[id^="g2-sea-"],[id^="g1-tool-"]')].map(e=>e.id);
   const attrs=[...el.querySelectorAll('.sea-vector [fill],.sea-vector [stroke],.sea-control-art [fill],.sea-control-art [stroke]')].flatMap(n=>[n.getAttribute('fill'),n.getAttribute('stroke')]).filter(v=>v?.startsWith('url(#')).map(v=>v.slice(5,-1));
   return {unique:ids.length===new Set(ids).size,count:attrs.length,missing:attrs.filter(id=>!document.getElementById(id))};
  });
  expect(refs.unique).toBeTruthy();expect(refs.count).toBeGreaterThan(25);expect(refs.missing).toEqual([]);
  for(const name of ['water','soil','shrine','ship','shore']){
   const item=scene.locator('[data-sea-vector="'+name+'"]');
   await expect(item).toBeVisible();await expect(item).toHaveCSS('pointer-events','none');
  }
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBeTruthy();
  await expect(scene.locator('.sea-bubble').first()).toHaveCSS('animation-name','none');
  await expect(scene.locator('.sea-sprout')).toHaveCSS('animation-name','none');
  await expect(scene.locator('.sea-pennant')).toHaveCSS('animation-name','none');
  await scene.locator('[data-special="soil"]').click();
  await expect(scene).toHaveAttribute('data-action-state','idle',{timeout:5000});
  await expect(scene.locator('[data-special="soil"]')).not.toHaveAttribute('aria-busy','true');
  expect(requests.filter(url=>/\/assets\/production\/(scenery|stickers|objects|parts)\.webp(?:\?|$)/.test(url))).toEqual([]);
  expect(errors).toEqual([]);
 });
}
test('maritime local decorative animations and controls respond without changing original interactions', {tag:'@fast'}, async ({page})=>{
 test.setTimeout(30000);
 await page.goto(route);
 const scene=page.locator('[data-new-game]');
 for(const [selector,name] of [['.sea-bubble','sea-bubble'],['.sea-sprout','sea-sway'],['.sea-pennant','sea-pennant'],['.sea-wake','sea-ripple'],['.sea-window','sea-glow']]){
  await expect(scene.locator(selector).first()).toHaveCSS('animation-name',name);
 }
 // Sample local decorative motion without waiting out the animation cycles.
 for(const [selector,name,property,fraction] of [
  ['.maritime-wing-flap','maritime-bird-flap','transform',.35],
  ['.maritime-curtain-light','maritime-curtain-glimmer','opacity',1],
  ['[data-family-idle-wave]','maritime-family-wave','transform',.14],
  ['.maritime-hair-sheen','maritime-painted-hair','opacity',1],
  ['.maritime-fabric-light','maritime-woven-light','opacity',1],
  ['.maritime-feather-sheen','maritime-feather-light','opacity',1],
  ['.maritime-material-cabin-light','maritime-material-shine','opacity',1],
  ['.maritime-material-water-sheen','maritime-material-shine','opacity',1],
  ['.maritime-material-wave-ribbon','maritime-material-water-drift','transform',1],
  ['.promenade-water-light','promenade-water-shine','opacity',1],
  ['.promenade-lantern-glow','promenade-lantern-breathe','opacity',1],
  ['.promenade-flower-sway','promenade-flower-breeze','transform',1],
  ['[data-promenade-glance]','promenade-exchange-glance','transform',.25],
  ['[data-promenade-gaze]','promenade-exchange-gaze','transform',.25],
  ['[data-promenade-wave]','promenade-exchange-wave','transform',.28]
 ]){
  const part=scene.locator(selector).first();
  await expect(part).toHaveCSS('animation-name',name);
  const sample=await part.evaluate((el,{name,property,fraction})=>{
   const animation=el.getAnimations().find(a=>a.animationName===name);
   const timing=animation.effect.getTiming();
   const placement=()=>{const m=el.parentElement.getCTM();return [m.a,m.b,m.c,m.d,m.e,m.f]};
   animation.pause();animation.currentTime=timing.delay;
   const before=placement(),start=getComputedStyle(el)[property];
   animation.currentTime=timing.delay+timing.duration*fraction;
   const after=placement(),end=getComputedStyle(el)[property];
   animation.play();return {before,after,start,end};
  },{name,property,fraction});
  expect(sample.before).toEqual(sample.after);
  expect(sample.start).not.toBe(sample.end);
 }
 const toggle=page.locator('[data-ambient-toggle]');
 await toggle.click();
 await expect.poll(()=>scene.evaluate((el,selectors)=>selectors.map(s=>getComputedStyle(el.querySelector(s)).animationPlayState),['.maritime-wing-flap','.maritime-curtain-light','[data-family-idle-wave]','.maritime-eye-paint','.maritime-hair-sheen','.maritime-fabric-light','.maritime-feather-sheen','.maritime-material-cabin-light','.maritime-material-water-sheen','.maritime-material-wave-ribbon','.promenade-water-light','.promenade-lantern-glow','.promenade-flower-sway','[data-promenade-glance]','[data-promenade-gaze]','[data-promenade-wave]'])).toEqual(Array(16).fill('paused'));
 // Verify the CSS contract for the pre-existing walking class separately:
 // ambient pause must never stop the original walking motion.
 const walking=await scene.locator('[data-family]').evaluate(row=>{
  row.classList.add('is-walking');
  try{
   const style=getComputedStyle(row.querySelector('[data-family-idle-wave]'));
   return {name:style.animationName,state:style.animationPlayState};
  }finally{row.classList.remove('is-walking')}
 });
 expect(walking).toEqual({name:'family-step',state:'running'});
 await toggle.click();
 await expect.poll(()=>scene.evaluate((el,selectors)=>selectors.map(s=>getComputedStyle(el.querySelector(s)).animationPlayState),['.maritime-wing-flap','.maritime-curtain-light','[data-family-idle-wave]','.maritime-eye-paint','.maritime-hair-sheen','.maritime-fabric-light','.maritime-feather-sheen','.maritime-material-cabin-light','.maritime-material-water-sheen','.maritime-material-wave-ribbon','.promenade-water-light','.promenade-lantern-glow','.promenade-flower-sway','[data-promenade-glance]','[data-promenade-gaze]','[data-promenade-wave]'])).toEqual(Array(16).fill('running'));
 const first=scene.locator('[data-gun="gun-1"]');
 await expect(first.locator('.vector-rotor')).toHaveCount(4);
 await first.click();
 await expect(first.locator('.vector-rotor').first()).toHaveCSS('animation-name','sea-spin');
 await expect(scene).toHaveAttribute('data-action-state','idle',{timeout:5000});
 await expect(first.locator('.vector-rotor').first()).toHaveCSS('animation-name','none');
 await page.emulateMedia({reducedMotion:'reduce'});
 await expect(scene.locator('.sea-pennant')).toHaveCSS('animation-name','none');
 await expect.poll(()=>scene.evaluate((el,selectors)=>selectors.map(s=>getComputedStyle(el.querySelector(s)).animationName),['.maritime-wing-flap','.maritime-curtain-light','[data-family-idle-wave]','.maritime-eye-paint','.maritime-hair-sheen','.maritime-fabric-light','.maritime-feather-sheen','.maritime-material-cabin-light','.maritime-material-water-sheen','.maritime-material-wave-ribbon','.promenade-water-light','.promenade-lantern-glow','.promenade-flower-sway','[data-promenade-glance]','[data-promenade-gaze]','[data-promenade-wave]'])).toEqual(Array(16).fill('none'));
});
test('maritime opening panorama shows all eight original family figures without scrolling',{tag:'@fast'},async({page})=>{
 test.setTimeout(30000);
 for(const [width,height,halves] of [[320,568,true],[390,844,true],[568,320,false],[768,1024,false],[1280,800,false]]){
  await page.setViewportSize({width,height});
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto(route);
  const scene=page.locator('[data-new-game]'),preview=scene.locator('[data-maritime-preview]');
  await expect(preview).toHaveAttribute('data-preview-ready','');
  await page.evaluate(()=>document.fonts.ready);
  await expect(preview).toBeInViewport({ratio:1});
  await expect(preview).toHaveAttribute('aria-hidden','true');
  await expect(preview).toHaveCSS('pointer-events','none');
  await expect(preview.locator('a,button,[tabindex],[data-location],[data-special],[data-gun]')).toHaveCount(0);
  await expect(scene.locator('[data-family]')).toHaveCount(1);
  await expect(scene.locator('[data-maritime-portrait]')).toHaveCount(8);
  await expect(scene.locator('[data-special]')).toHaveCount(3);
  await expect(scene.locator('[data-gun]')).toHaveCount(3);
  await expect(scene.locator('[data-location]')).toHaveCount(4);
  const layout=await preview.evaluate(el=>{
   const svgs=[...el.querySelectorAll('svg')].filter(s=>getComputedStyle(s).display!=='none');
   const family=document.querySelector('[data-family]');
   // Full projection: figure local -> original source parent's user
   // coordinates -> the actual use instance -> panorama viewBox.
   // getBBox includes nested portrait geometry; the full matrix includes
   // the outer placement, referenced root transform and viewBox mapping.
   const sourceInverse=family.parentElement.getScreenCTM().inverse();
   const views=svgs.map(svg=>{
    const v=svg.viewBox.baseVal;
    const use=svg.querySelector('[data-panorama-source="family"]');
    const sceneUse=svg.querySelector('[data-panorama-source="scene"]');
    const b=use.getBBox(),background=sceneUse.getBBox();
    const viewMatrix=svg.getScreenCTM();
    const sourceToView=viewMatrix.inverse().multiply(use.getScreenCTM()).multiply(sourceInverse);
    const figures=[...family.children].map((node,index)=>{
     const b=node.getBBox(),m=sourceToView.multiply(node.getScreenCTM());
     const corners=[[b.x,b.y],[b.x+b.width,b.y],[b.x,b.y+b.height],[b.x+b.width,b.y+b.height]].map(([x,y])=>new DOMPoint(x,y).matrixTransform(m));
     const xs=corners.map(p=>p.x),ys=corners.map(p=>p.y);
     const left=Math.min(...xs),right=Math.max(...xs),top=Math.min(...ys),bottom=Math.max(...ys);
     const screen=corners.map(p=>p.matrixTransform(viewMatrix));
     const sy=screen.map(p=>p.y);
     return {index,left,right,top,bottom,heightPx:Math.max(...sy)-Math.min(...sy)};
    });
    const contained=figures.filter(f=>f.left>=v.x+3&&f.right<=v.x+v.width-3&&f.top>=v.y+3&&f.bottom<=v.y+v.height-3);
    return {count:contained.length,indices:contained.map(f=>f.index),figures,
     crop:[v.x,v.y,v.width,v.height],minFigurePx:Math.min(...contained.map(f=>f.heightPx)),
     source:use.href.baseVal,rendered:b.width>800&&b.height>50&&background.width>800};
   });
   const choice=document.querySelector('[data-special="water"] .hit');
   const r=choice.getBoundingClientRect();
   const visibleHeight=Math.max(0,Math.min(innerHeight,r.bottom)-Math.max(0,r.top));
   const nav=[...document.querySelectorAll('.game-nav a')].map(a=>a.getBoundingClientRect().height);
   return {views,choice:{top:r.top,bottom:r.bottom,width:r.width,height:r.height,visibleHeight},nav,
    scroll:window.scrollY,overflow:document.documentElement.scrollWidth>document.documentElement.clientWidth};
  });
  expect(layout.scroll).toBe(0);
  expect(layout.overflow).toBeFalsy();
  expect(layout.views.map(v=>v.count),JSON.stringify({viewport:[width,height],views:layout.views})).toEqual(halves?[4,4]:[8]);
  expect(layout.views.map(v=>v.indices)).toEqual(halves?[[0,1,2,3],[4,5,6,7]]:[[0,1,2,3,4,5,6,7]]);
  for(const view of layout.views){
   expect(view.rendered).toBeTruthy();
   expect(view.source.endsWith('#maritime-panorama-family')).toBeTruthy();
   expect(view.minFigurePx).toBeGreaterThan(halves?45:35);
  }
  if(width===320){
   expect(layout.nav.every(h=>h>=44)).toBeTruthy();
   // At least a 44px-tall actionable region, with no scroll or overlap.
   // Keep the entire first choice visible wherever the compact fit allows.
   expect(layout.choice.visibleHeight,JSON.stringify(layout.choice)).toBeGreaterThanOrEqual(44);
   expect(layout.choice.visibleHeight/layout.choice.height).toBeGreaterThanOrEqual(.70);
   const hit=scene.locator('[data-special="water"] .hit');
   expect(await hit.evaluate(el=>{
    const r=el.getBoundingClientRect();
    const x=r.left+r.width/2,y=(Math.max(0,r.top)+Math.min(innerHeight,r.bottom))/2;
    return document.elementFromPoint(x,y)?.closest('[data-special]')?.dataset.special;
   })).toBe('water');
  }
  await expect(scene.locator('[data-promenade-tide-light]')).toHaveCSS('animation-name','none');
 }
 // The classic route is still generated independently and has no preview.
 await page.goto('./new-version/');
 await expect(page.locator('[data-maritime-preview]')).toHaveCount(0);
});
test('promenade tide light leads into the existing family exchange and respects pause',{tag:'@fast'},async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.goto(route);
 const scene=page.locator('[data-new-game]'),tide=scene.locator('[data-promenade-tide-light]');
 const sampled=await scene.evaluate(el=>{
  const light=el.querySelector('[data-promenade-tide-light]'),glance=el.querySelector('[data-promenade-glance]'),wave=el.querySelector('[data-promenade-wave]');
  const names=['promenade-tide-exchange','promenade-exchange-glance','promenade-exchange-wave'];
  const nodes=[light,glance,wave];
  const animations=nodes.map((n,i)=>n.getAnimations().find(a=>a.animationName===names[i]));
  if(animations.some(a=>!a))throw Error('Missing promenade choreography');
  const times=animations.map(a=>a.currentTime);
  const seek=t=>{for(const a of animations)a.currentTime=t};
  seek(0);const start=Number(getComputedStyle(light).opacity);
  seek(1800);const bright=Number(getComputedStyle(light).opacity),beforeWave=getComputedStyle(wave).transform;
  seek(3360);const greeting=getComputedStyle(wave).transform,looking=getComputedStyle(glance).transform;
  animations.forEach((a,i)=>{a.currentTime=times[i]});
  return {start,bright,beforeWave,greeting,looking};
 });
 expect(sampled.bright).toBeGreaterThan(sampled.start);
 expect(sampled.greeting).not.toBe(sampled.beforeWave);
 expect(sampled.looking).not.toBe('none');
 const toggle=page.locator('[data-ambient-toggle]');
 await toggle.evaluate(el=>el.click());
 const snapshot=()=>tide.evaluate(async el=>{
  const a=el.getAnimations().find(a=>a.animationName==='promenade-tide-exchange');
  if(!a)throw Error('Missing tide animation');await a.ready;return {state:a.playState,time:a.currentTime};
 });
 const frozen=await snapshot();expect(frozen.state).toBe('paused');
 await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 expect(await snapshot()).toEqual(frozen);
 await toggle.evaluate(el=>el.click());
 await expect.poll(async()=> (await snapshot()).time).toBeGreaterThan(frozen.time);
 await page.emulateMedia({reducedMotion:'reduce'});
 await expect(tide).toHaveCSS('animation-name','none');
});
test('capture second edition vector close-ups @screenshots',async({page})=>{
 test.setTimeout(60000);
 const out=resolve('docs/screenshots/vector-maritime');await mkdir(out,{recursive:true});
 await page.emulateMedia({reducedMotion:'reduce'});
 for(const [name,width,height] of [['desktop',1280,800],['mobile',390,844]]){
  await page.setViewportSize({width,height});await page.goto(route);
  await page.evaluate(()=>document.fonts.ready);
  await expect(page.locator('[data-sea-vector="ship"]')).toBeVisible();
  await page.locator('[data-page="upper"]').screenshot({path:resolve(out,name+'-specials.png'),animations:'disabled'});
  await page.locator('.ship-controls').screenshot({path:resolve(out,name+'-controls.png'),animations:'disabled'});
  await page.locator('[data-page="lower"]').screenshot({path:resolve(out,name+'-maritime.png'),animations:'disabled'});
  await page.screenshot({path:resolve(out,name+'-full.png'),fullPage:true,animations:'disabled'});
 }
});

test('illustrated second edition reuses the activated control artwork in its existing display',async({page})=>{
 await page.goto(route);
 const scene=page.locator('[data-new-game]');
 await scene.locator('[data-location]').first().click();
 for(const button of await scene.locator('[data-gun]').all()){
  const artwork=await button.locator('.sea-control-art').innerHTML();
  await button.click();
  const copy=scene.locator('.sea-display-art');
  await expect(copy).toHaveCount(1);
  expect(await copy.innerHTML()).toBe(artwork);
  await expect(copy.locator('image,foreignObject')).toHaveCount(0);
  await expect(scene).toHaveAttribute('data-action-state','idle',{timeout:5000});
  await expect(copy).toHaveCount(0);
 }
 await page.goto('./new-version/');
 await expect(page.locator('.sea-control-art,.sea-display-art')).toHaveCount(0);
});
