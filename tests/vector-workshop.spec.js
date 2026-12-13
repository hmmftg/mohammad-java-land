const {test,expect}=require('@playwright/test');
const {mkdir}=require('node:fs/promises');
const {resolve}=require('node:path');
const route='./illustrated/third/';
const upper=['ring','shrine','block','vials','pilot'],lower=['window','round','figure','boat','wheels','tracked','tile','family','large','wing','rotor'];
for(const width of [320,390,768,1280]){
 test('all seventeen native third-drawing illustrations and original control order at '+width, {tag:width===390?['@fast']:[]}, async ({page})=>{
  test.setTimeout(30000);
  await page.setViewportSize({width,height:800});
  await page.emulateMedia({reducedMotion:'reduce'});
  const errors=[],requests=[];
  page.on('pageerror',err=>errors.push(err.message));
  page.on('request',req=>requests.push(req.url()));
  await page.goto(route);
  const scene=page.locator('[data-third-game]');
  await expect(scene.locator('[data-upper] [data-workshop-art]')).toHaveCount(6);
  await expect(scene.locator('[data-lower] [data-workshop-art]')).toHaveCount(11);
  await expect(scene.locator('[data-upper] [data-object]')).toHaveCount(5);
  await expect(scene.locator('[data-lower] [data-panel]')).toHaveCount(11);
  expect(await scene.locator('[data-object]').evaluateAll(nodes=>nodes.map(n=>n.dataset.object))).toEqual(upper);
  expect(await scene.locator('[data-panel]').evaluateAll(nodes=>nodes.map(n=>n.dataset.panel))).toEqual(lower);
  expect(await scene.locator('[data-workshop-art]').evaluateAll(nodes=>nodes.map(n=>n.dataset.workshopArt))).toEqual([...upper,'penguin',...lower]);
  await expect(scene.locator('[data-upper] image,[data-lower] image,[data-upper] foreignObject,[data-lower] foreignObject')).toHaveCount(0);
  await expect(scene.locator('.penguin')).toHaveAttribute('aria-hidden','true');
  await expect(scene.locator('[data-winter-diorama]')).toHaveCount(1);
  await expect(scene.locator('[data-winter-tree]')).toHaveCount(6);
  await expect(scene.locator('[data-winter-crystal]')).toHaveCount(4);
  await expect(scene.locator('.winter-snowflake')).toHaveCount(24);
  await expect(scene.locator('[data-winter-plumage] path')).toHaveCount(8);
  const diorama=scene.locator('[data-winter-diorama]');
  await expect(diorama).toHaveAttribute('aria-hidden','true');
  await expect(diorama).toHaveCSS('pointer-events','none');
  expect(await diorama.evaluate(el=>el.nextElementSibling.hasAttribute('data-workshop-detail'))).toBeTruthy();
  for(const name of ['.winter-snowflake','.winter-aurora','.winter-ice-ripple','.winter-plumage-light']){
   await expect(scene.locator(name).first()).toHaveCSS('animation-name','none');
   await expect(scene.locator(name).first()).toBeVisible();
  }
  const portrait=await scene.locator('.penguin').boundingBox();
  const firstCard=await scene.locator('[data-object]').first().boundingBox();
  expect(portrait.width).toBeGreaterThan(firstCard.width*1.8);
  expect(portrait.height).toBeGreaterThanOrEqual(width<=760?220:300);
  const targetHeight=width<=760?Math.min(340,Math.max(220,width*.7)):Math.min(380,Math.max(300,width*.32));
  expect(Math.abs(portrait.height-targetHeight),'Full-width penguin height at '+width+'px').toBeLessThanOrEqual(1);
  await expect(scene.locator('.penguin .workshop-eyes')).toHaveCSS('animation-name','none');
  await expect(scene.locator('[data-object="vials"] [data-jar-bubbles]')).toHaveCount(2);
  await expect(scene.locator('[data-object="vials"] .workshop-joy-bubble')).toHaveCount(6);
  await expect(scene.locator('[data-panel="window"] .workshop-window-shimmer')).toHaveCount(2);
  expect(await scene.locator('[data-material-profile]').evaluateAll(nodes=>nodes.map(el=>el.dataset.materialProfile))).toEqual(['ring','block','vials','window','round','figure','tile']);
  for(const [selector,count] of [['[data-material-jar]',2],['[data-material-window-view]',1],['[data-material-window-frame]',1],['[data-material-figure-view]',1],['[data-material-figure-frame]',1],['[data-material-round-face]',1],['[data-material-round-frame]',1],['[data-material-ring-enamel]',1],['[data-material-ring-gem]',1],['[data-material-ring-loop]',1],['[data-material-block-bevel]',1],['[data-material-block-inlay]',1],['[data-material-tile-inlay]',1],['[data-material-tile-gem]',1]]){
   await expect(scene.locator(selector)).toHaveCount(count);
   await expect(scene.locator(selector).first()).toHaveAttribute('aria-hidden','true');
   await expect(scene.locator(selector).first()).toHaveCSS('pointer-events','none');
  }
  for(const selector of ['.material-liquid-shimmer','.material-glass-sheen','.material-window-glow','.material-round-sheen','.material-ring-sheen','.material-block-sheen','.material-tile-sheen']){
   await expect(scene.locator(selector).first()).toHaveCSS('animation-name','none');
   await expect(scene.locator(selector).first()).toBeVisible();
  }
  const materialRefs=await scene.evaluate(el=>{
   const ids=[...el.querySelectorAll('[id^="g3-workshop-material-"]')].map(n=>n.id);
   const attrs=[...el.querySelectorAll('[data-material-profile] [fill^="url(#g3-workshop-material-"]')].map(n=>n.getAttribute('fill').slice(5,-1));
   return {unique:ids.length===new Set(ids).size,count:attrs.length,missing:attrs.filter(id=>!document.getElementById(id)),localIds:el.querySelectorAll('[data-material-profile] [id]').length};
  });
  expect(materialRefs.unique).toBeTruthy();expect(materialRefs.count).toBeGreaterThan(20);expect(materialRefs.missing).toEqual([]);expect(materialRefs.localIds).toBe(0);
  await expect(scene.locator('.penguin [data-penguin-wave]')).toHaveCount(2);
  await expect(scene.locator('.workshop-person-face')).toHaveCount(7);
  await expect(scene.locator('[data-character-notebook-embroidery]')).toHaveCount(7);
  await expect(scene.locator('[data-character-notebook-expression]')).toHaveCount(7);
  await expect(scene.locator('[data-workshop-eye-glints] circle')).toHaveCount(14);
  await expect(scene.locator('[data-workshop-shirt-detail]')).toHaveCount(7);
  await expect(scene.locator('[data-penguin-belly] .workshop-penguin-breath > ellipse')).toHaveCount(1);
  await expect(scene.locator('[data-penguin-feather-texture]')).toHaveCount(1);
  await expect(scene.locator('[data-penguin-foot-shine]')).toHaveCount(1);
  const people=scene.locator('[data-character-profile]');
  await expect(people).toHaveCount(7);
  expect(new Set(await people.evaluateAll(nodes=>nodes.map(el=>el.dataset.characterProfile))).size).toBe(7);
  for(const [selector,count] of [['[data-character-face-model]',7],['[data-character-iris-layers]',7],['[data-character-tailoring]',7],['[data-character-hand-detail]',14],['[data-character-shoe-detail]',7],['[data-penguin-flipper-detail]',2],['[data-penguin-belly-down] path',12],['[data-penguin-mantle-feathers] path',10],['[data-penguin-woven-scarf]',1]]){
   await expect(scene.locator(selector)).toHaveCount(count);
  }
  for(const selector of ['.character-hair-sheen','.character-cloth-sheen','.penguin-crest-sheen']){
   await expect(scene.locator(selector).first()).toHaveCSS('animation-name','none');
   await expect(scene.locator(selector).first()).toBeVisible();
  }
  if(width<=760){
   const family=await scene.locator('[data-panel="family"]').boundingBox();
   const windowCard=await scene.locator('[data-panel="window"]').boundingBox();
   expect(family.width).toBeGreaterThan(windowCard.width*1.8);
   expect(family.height).toBeGreaterThanOrEqual(210);
   await expect(scene.locator('[data-panel="figure"]')).toHaveCSS('grid-column-start','1');
  }
  for(const selector of ['.workshop-penguin-breath','.workshop-pocket-shine']){
   await expect(scene.locator(selector).first()).toHaveCSS('animation-name','none');
   await expect(scene.locator(selector).first()).toBeVisible();
  }
  await expect(scene.locator('[data-penguin-belly]')).toHaveCSS('pointer-events','none');
  await expect(scene.locator('[data-penguin-belly] .workshop-limb,[data-penguin-belly] .workshop-scarf,[data-penguin-belly] [data-penguin-head]')).toHaveCount(0);
  for(const selector of ['.workshop-joy-bubble','.workshop-window-shimmer','[data-penguin-wave]']){
   await expect(scene.locator(selector).first()).toHaveCSS('animation-name','none');
   await expect(scene.locator(selector).first()).toBeVisible();
  }
  for(const item of await scene.locator('[data-workshop-art]').all()){
   await expect(item).toBeVisible();const box=await item.boundingBox();expect(box.width).toBeGreaterThan(5);expect(box.height).toBeGreaterThan(5);
  }
  const refs=await scene.evaluate(el=>{
   const ids=[...el.querySelectorAll('[id^="g3-workshop-"]')].map(e=>e.id);
   const attrs=[...el.querySelectorAll('.workshop-vector [fill],.workshop-vector [stroke]')].flatMap(n=>[n.getAttribute('fill'),n.getAttribute('stroke')]).filter(v=>v?.startsWith('url(#')).map(v=>v.slice(5,-1));
   return {unique:ids.length===new Set(ids).size,count:attrs.length,missing:attrs.filter(id=>!document.getElementById(id))};
  });
  expect(refs.unique).toBeTruthy();expect(refs.count).toBeGreaterThan(40);expect(refs.missing).toEqual([]);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBeTruthy();
  await scene.locator('[data-object="ring"]').click();
  await expect(scene.locator('[data-object="ring"]')).toHaveAttribute('aria-pressed','true');
  await expect(scene.locator('.workshop-turn')).toHaveCSS('animation-name','none');
  for(const id of lower){
   const button=scene.locator('[data-panel="'+id+'"]');
   // Capture the short reduced-motion effect synchronously with activation,
   // so a delayed CI assertion cannot miss its legitimate 180ms lifetime.
   const parity=await button.evaluate(el=>{
    const original=el.querySelector('svg').innerHTML;
    el.click();
    const copied=el.closest('[data-third-game]').querySelector('[data-effects] [data-workshop-art]');
    return {original,copy:copied?.ownerSVGElement.innerHTML,kind:copied?.dataset.workshopArt};
   });
   expect(parity.kind).toBe(id);
   expect(parity.copy).toBe(parity.original);
   await expect(scene).toHaveAttribute('data-action-state','idle');
   await expect(scene.locator('[data-effects] > *')).toHaveCount(0);
   await expect(scene.locator('[data-object="ring"]')).toHaveAttribute('aria-pressed','true');
  }
  expect(requests.filter(url=>/\/assets\/production\/(stickers|objects|parts)\.webp(?:\?|$)/.test(url))).toEqual([]);
  expect(errors).toEqual([]);
 });
}
test('local decorative effects, selection and animation cleanup', {tag:'@fast'}, async ({page})=>{
 await page.goto(route);
 const scene=page.locator('[data-third-game]');
 await expect(scene.locator('.penguin .workshop-eyes')).toHaveCSS('animation-name','workshop-blink');
 const flippers=scene.locator('.penguin [data-penguin-wave]');
 await expect(flippers).toHaveCount(2);
 await expect(flippers.first()).toHaveCSS('animation-name','workshop-friendly-wave');
 expect(await flippers.evaluateAll(els=>els.map(el=>getComputedStyle(el).animationDelay))).toEqual(['0s','-2.4s']);
 const motion=await flippers.first().evaluate(el=>{
  const animation=el.getAnimations().find(a=>a.animationName==='workshop-friendly-wave');
  const matrix=()=>{const m=el.parentElement.getCTM();return [m.a,m.b,m.c,m.d,m.e,m.f]};
  animation.pause();animation.currentTime=0;
  const before=matrix(),start=getComputedStyle(el).transform;
  animation.currentTime=animation.effect.getTiming().duration*.13;
  const after=matrix(),end=getComputedStyle(el).transform;
  animation.play();return {before,after,start,end};
 });
 expect(motion.before).toEqual(motion.after);
 expect(motion.start).not.toBe(motion.end);
 for(const [id,part,name] of [['ring','.workshop-turn','workshop-spin'],['pilot','.workshop-propeller','workshop-spin'],['vials','.workshop-liquid','workshop-ripple']]){
  await scene.locator('[data-object="'+id+'"]').click();
  await expect(scene.locator('[data-object="'+id+'"] '+part).first()).toHaveCSS('animation-name',name);
 }
 const panel=scene.locator('[data-panel="rotor"]');
 await expect(panel.locator('.workshop-rotor')).toHaveCount(4);
 await panel.click();
 await expect(scene.locator('[data-effects] .workshop-rotor')).toHaveCount(4);
 await expect(scene).toHaveAttribute('data-action-state','idle');
 await expect(panel.locator('.workshop-rotor').first()).toHaveCSS('animation-name','none');
 await page.emulateMedia({reducedMotion:'reduce'});
 await expect(scene.locator('.penguin .workshop-eyes')).toHaveCSS('animation-name','none');
});
test('capture third edition vector workshop @screenshots',async({page})=>{
 test.setTimeout(60000);
 const out=resolve('docs/screenshots/vector-workshop');await mkdir(out,{recursive:true});
 await page.emulateMedia({reducedMotion:'reduce'});
 for(const [name,width,height] of [['desktop',1280,800],['mobile',390,844]]){
  await page.setViewportSize({width,height});await page.goto(route);
  await page.evaluate(()=>document.fonts.ready);
  await expect(page.locator('[data-workshop-art]')).toHaveCount(17);
  await page.locator('[data-upper]').screenshot({path:resolve(out,name+'-objects.png'),animations:'disabled'});
  await page.locator('[data-lower]').screenshot({path:resolve(out,name+'-panels.png'),animations:'disabled'});
  await page.screenshot({path:resolve(out,name+'-full.png'),fullPage:true,animations:'disabled'});
 }
});

test('traveling workshop reaction stays in the viewport and returns to its source',{tag:'@fast'},async({page})=>{
 await page.setViewportSize({width:320,height:568});
 await page.goto(route);
 const scene=page.locator('[data-third-game]'),stage=scene.locator('[data-traveling-stage]');
 const ring=scene.locator('[data-object="ring"]'),panel=scene.locator('[data-panel="family"]');
 await expect(stage).toHaveCount(1);
 await expect(stage).toBeHidden();
 await ring.click();
 await panel.scrollIntoViewIfNeeded();
 await expect(stage).toBeVisible();
 await expect(stage.locator('strong')).toHaveText('حلقهٔ سرخ');
 await expect(stage).toHaveCSS('pointer-events','none');
 // Sample synchronously after activation so even reduced CI speed cannot
 // mistake a finished short reaction for a missing one.
 const result=await panel.evaluate(el=>{
  el.click();
  const root=el.closest('[data-third-game]'),stage=root.querySelector('[data-traveling-stage]');
  const effect=stage.querySelector('[data-effects] .effect');
  const r=effect?.getBoundingClientRect();
  return {state:root.dataset.actionState,count:root.querySelectorAll('[data-effects] .effect').length,visible:!!r&&r.top>=0&&r.bottom<=innerHeight&&r.left>=0&&r.right<=innerWidth};
 });
 expect(result).toEqual({state:'active',count:1,visible:true});
 await expect(scene).toHaveAttribute('data-action-state','idle');
 await expect(scene.locator('[data-effects] > *')).toHaveCount(0);
 await ring.scrollIntoViewIfNeeded();
 await expect(stage).toBeHidden();
 await expect(scene.locator('.upper-page [data-effects]')).toHaveCount(1);
 await expect(ring).toHaveAttribute('aria-pressed','true');
 await ring.click();
 await panel.scrollIntoViewIfNeeded();
 await expect(stage).toBeHidden();
 // Default pilot source also needs a visible reaction, with no selection.
 await page.emulateMedia({reducedMotion:'reduce'});
 const reduced=await panel.evaluate(el=>{
  el.click();
  const stage=el.closest('[data-third-game]').querySelector('[data-traveling-stage]');
  return {shown:!stage.hidden,effect:!!stage.querySelector('.effect'),animation:getComputedStyle(stage.querySelector('.effect .pulse')).animationName};
 });
 expect(reduced).toEqual({shown:true,effect:true,animation:'none'});
 await expect(scene).toHaveAttribute('data-action-state','idle');
 await expect(stage).toBeHidden();
 await expect(scene.locator('.upper-page [data-effects]')).toHaveCount(1);
});
