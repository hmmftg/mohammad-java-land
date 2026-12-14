const { test, expect } = require('@playwright/test');

test('records mobile browser performance and cleanup diagnostics', async ({ browser }, testInfo) => {
  test.setTimeout(60_000);
  const context = await browser.newContext({ baseURL: testInfo.project.use.baseURL, viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await context.newPage();
  const results = [];
  await page.addInitScript(() => {
    window.uiMetrics = { lcpMs: null, cls: 0 };
    for (const type of ['largest-contentful-paint', 'layout-shift']) {
      if (!PerformanceObserver.supportedEntryTypes.includes(type)) continue;
      new PerformanceObserver(list => {
        for (const entry of list.getEntries()) {
          if (type === 'largest-contentful-paint') window.uiMetrics.lcpMs = entry.startTime;
          else if (!entry.hadRecentInput) window.uiMetrics.cls += entry.value;
        }
      }).observe({ type, buffered: true });
    }
  });
  for (const [url, scene, selector] of [
    ['./classic/first/', '[data-game-scene]', '[data-tool-id="tool-01"]'],
    ['./new-version/', '[data-new-game]', '[data-gun="gun-1"]']
  ]) {
    const remote = [];
    const origin = new URL(testInfo.project.use.baseURL).origin;
    const record = request => { if (new URL(request.url()).origin !== origin) remote.push(request.url()); };
    page.on('request', record);
    await page.goto(url);
    await page.evaluate(() => document.fonts.ready);
    const initial = await page.evaluate(() => ({
      ...window.uiMetrics,
      initialTransferBytes: [...performance.getEntriesByType('navigation'), ...performance.getEntriesByType('resource')].reduce((sum, e) => sum + e.transferSize, 0),
      initialDomCount: document.querySelectorAll('*').length
    }));
    const latency = await page.evaluate(selector => {
      const control = document.querySelector(selector);
      const start = performance.now();
      control.click();
      return performance.now() - start;
    }, selector);
    await expect(page.locator(scene)).toHaveAttribute('data-action-state', 'active');
    const frameIntervals = await page.evaluate(() => new Promise(resolve => {
      const samples = [];
      let previous = performance.now();
      function tick(now) { samples.push(now - previous); previous = now; if (samples.length < 20) requestAnimationFrame(tick); else resolve(samples); }
      requestAnimationFrame(tick);
    }));
    await expect(page.locator(scene)).toHaveAttribute('data-action-state', 'idle');
    for (let i = 0; i < 2; i++) {
      await page.locator(selector).click();
      await expect(page.locator(scene)).toHaveAttribute('data-action-state', 'idle');
    }
    const final = await page.evaluate(() => ({ domCount: document.querySelectorAll('*').length, ...window.uiMetrics }));
    expect(final.domCount).toBe(initial.initialDomCount);
    expect(remote).toEqual([]);
    results.push({ url, ...initial, ...final, synchronousHandlerMs: latency, frameIntervalsMs: frameIntervals, externalRequests: remote.length });
    page.off('request', record);
  }
  await testInfo.attach('phase-4-performance.json', { body: JSON.stringify({ browser: browser.version(), viewport: '390x844', network: 'local HTTP, unthrottled', results }, null, 2), contentType: 'application/json' });
  await context.close();
});

// Phase 59: diagnostic rather than a noisy, uncalibrated FPS pass/fail limit.
// Use one worker for comparable CI measurements; preserve historical tests.
const {mkdir,writeFile}=require('node:fs/promises');
const {resolve}=require('node:path');
const os=require('node:os');
const {performance:hostClock}=require('node:perf_hooks');
// Conservative first-load decoded-byte ceilings; shared files count once per fresh context.
// Tighten against comparable route measurements, rather than removing art to meet a global target.
const routeBudgets={gallery:700000,first:700000,second:700000,third:700000,'sea-picture':1250000};
const qualityRoutes=[
 {name:'gallery',url:'./collection/',ready:'.drawing-card',control:'.card-third',kind:'navigation'},
 {name:'first',url:'./illustrated/first/',ready:'[data-tool-id]',control:'[data-pause]',kind:'ambient'},
 {name:'second',url:'./illustrated/second/',ready:'[data-sea-vector="ship"]',control:'[data-ambient-toggle]',kind:'ambient'},
 {name:'third',url:'./illustrated/third/',ready:'[data-workshop-stage-ready]',control:'[data-ambient-toggle]',kind:'ambient'},
 {name:'sea-picture',url:'./illustrated/sea-picture/',ready:'.base',control:'[data-item="water"]',kind:'water'}
];
function intervals(samples){
 if(!samples.length)return null;
 const sorted=samples.slice().sort((a,b)=>a-b),mean=samples.reduce((a,b)=>a+b,0)/samples.length;
 const round=n=>Math.round(n*100)/100;
 const percentile=p=>round(sorted[Math.max(0,Math.ceil(sorted.length*p)-1)]);
 return {samples:samples.length,meanMs:round(mean),medianMs:percentile(.5),p95Ms:percentile(.95),p99Ms:percentile(.99),maxMs:round(sorted.at(-1)),estimatedRafHz:round(1000/mean),over33ms:samples.filter(x=>x>33.34).length,intervalsMs:samples.map(round)};
}
async function memory(context,page){
 const cdp=await context.newCDPSession(page);
 try{
  const heap=await cdp.send('Runtime.getHeapUsage');
  const dom=await cdp.send('Memory.getDOMCounters');
  return {jsHeapUsedBytes:heap.usedSize,jsHeapAllocatedBytes:heap.totalSize,documents:dom.documents,nodes:dom.nodes,listeners:dom.jsEventListeners};
 }catch(error){return {unavailable:String(error.message)}}finally{await cdp.detach()}
}
for(const device of [
 {name:'small-mobile',width:320,height:568,dpr:3,touch:true},
 {name:'mobile',width:390,height:844,dpr:3,touch:true},
 {name:'tablet',width:768,height:1024,dpr:2,touch:true},
 {name:'desktop',width:1280,height:800,dpr:1,touch:false}
]){
 test('current edition visual performance diagnostics '+device.name,{tag:'@quality'},async({browser},testInfo)=>{
  test.setTimeout(120000);
  const results=[],out=resolve('docs/quality/latest');
  await mkdir(out,{recursive:true});
  for(const route of qualityRoutes){
   const context=await browser.newContext({baseURL:testInfo.project.use.baseURL,viewport:{width:device.width,height:device.height},deviceScaleFactor:device.dpr,isMobile:device.touch,hasTouch:device.touch,reducedMotion:'no-preference'});
   const page=await context.newPage(),errors=[],external=[],failed=[];
   const origin=new URL(testInfo.project.use.baseURL).origin;
   page.on('pageerror',e=>errors.push(String(e.message)));
   page.on('request',req=>{const url=new URL(req.url());if(/^https?:$/.test(url.protocol)&&url.origin!==origin)external.push(req.url())});
   page.on('response',res=>{if(res.status()>=400)failed.push(res.status()+' '+res.url())});
   page.on('requestfailed',req=>{if(!req.failure()?.errorText.includes('ERR_ABORTED'))failed.push(req.url()+' '+req.failure()?.errorText)});
   await page.addInitScript(()=>{
    window.__quality={lcpMs:null,cls:0,longTasks:[]};
    for(const type of ['largest-contentful-paint','layout-shift','longtask']){
     if(!PerformanceObserver.supportedEntryTypes.includes(type))continue;
     new PerformanceObserver(list=>{for(const e of list.getEntries()){
      if(type==='largest-contentful-paint')window.__quality.lcpMs=e.startTime;
      else if(type==='layout-shift'){if(!e.hadRecentInput)window.__quality.cls+=e.value}
      else window.__quality.longTasks.push(e.duration);
     }}).observe({type,buffered:true});
    }
   });
   try{
    const response=await page.goto(route.url);
    expect(response?.ok()).toBeTruthy();
    await expect(page.locator(route.ready).first()).toBeVisible();
    await page.evaluate(()=>document.fonts.ready);
    await page.locator('img').evaluateAll(nodes=>Promise.all(nodes.map(img=>img.decode())));
    const geometry=await page.evaluate(()=>({
     viewportWidth:document.documentElement.clientWidth,scrollWidth:document.documentElement.scrollWidth,
     pageHeight:document.documentElement.scrollHeight,domElements:document.querySelectorAll('*').length,
     svgElements:document.querySelectorAll('svg *').length,
     canvas:[...document.querySelectorAll('canvas')].map(el=>({width:el.width,height:el.height,pixels:el.width*el.height,rgbaBytes:el.width*el.height*4}))
    }));
    expect(geometry.scrollWidth).toBeLessThanOrEqual(geometry.viewportWidth);
    if(route.name==='third'){expect(geometry.canvas).toHaveLength(3);expect(geometry.canvas.every(c=>c.pixels<=1500000)).toBeTruthy()}
    // Instrument only the diagnostic browser, never production. Count
    // actual canvas clear coverage over the same RAF sampling window.
    if(route.name==='third')await page.evaluate(()=>{
     window.__paintCoverage={calls:0,clearedPixels:0,fullPixels:0,partialCalls:0};
     const clear=CanvasRenderingContext2D.prototype.clearRect;
     CanvasRenderingContext2D.prototype.clearRect=function(x,y,w,h){
      if(this.canvas.hasAttribute('data-workshop-atmosphere')){
       const m=this.getTransform(),full=this.canvas.width*this.canvas.height;
       const area=Math.min(full,Math.max(0,w*h*Math.abs(m.a*m.d)));
       const stats=window.__paintCoverage;stats.calls++;stats.clearedPixels+=area;stats.fullPixels+=full;
       if(area<full*.98)stats.partialCalls++;
      }
      return clear.call(this,x,y,w,h);
     };
    });
    const sample=await page.evaluate(()=>new Promise(resolve=>{
     const frames=[];let last=null,count=0,raf=0,finished=false;
     const finish=()=>{if(finished)return;finished=true;cancelAnimationFrame(raf);clearTimeout(timeout);resolve(frames)};
     const timeout=setTimeout(finish,3500);
     function tick(now){
      // Warm up for 8 frames, then record 60 complete intervals.
      if(count++>=8&&last!==null)frames.push(now-last);
      last=now;if(frames.length>=60)finish();else raf=requestAnimationFrame(tick);
     }
     raf=requestAnimationFrame(tick);
    }));
    expect(sample.length).toBeGreaterThan(0);
    const paintCoverage=route.name==='third'?await page.evaluate(()=>window.__paintCoverage):null;
    if(paintCoverage){expect(paintCoverage.calls).toBeGreaterThan(0);expect(paintCoverage.clearedPixels).toBeLessThanOrEqual(paintCoverage.fullPixels)}
    const loading=await page.evaluate(()=>{
     const nav=performance.getEntriesByType('navigation')[0];
     const resources=performance.getEntriesByType('resource');
     const unique=new Map([nav,...resources].filter(Boolean).map(e=>[e.name,e.decodedBodySize]));
     return {decodedBytes:[...unique.values()].reduce((sum,n)=>sum+n,0),lcpMs:window.__quality.lcpMs,cls:window.__quality.cls,domContentLoadedMs:nav?.domContentLoadedEventEnd??null,loadMs:nav?.loadEventEnd??null,transferBytes:[nav,...resources].filter(Boolean).reduce((sum,e)=>sum+e.transferSize,0),resourceCount:resources.length,longTaskCount:window.__quality.longTasks.length,longTaskTotalMs:window.__quality.longTasks.reduce((a,b)=>a+b,0)};
    });
    loading.decodedBudgetBytes=routeBudgets[route.name];
    expect(loading.decodedBytes).toBeGreaterThan(0);
    expect(loading.decodedBytes).toBeLessThanOrEqual(loading.decodedBudgetBytes);
    const heap=await memory(context,page);
    const control=page.locator(route.control).first();
    // Real Playwright input and observed state change; not claimed as INP.
    await control.scrollIntoViewIfNeeded();
    const started=hostClock.now();
    if(route.kind==='navigation'){
     await Promise.all([page.waitForURL('**/illustrated/third/'),device.touch?control.tap():control.click()]);
     await expect(page.locator('[data-object]').first()).toBeVisible();
    }else if(route.kind==='ambient'){
     await expect(control).toHaveAttribute('aria-pressed','false');
     if(device.touch)await control.tap();else await control.click();
     await expect(control).toHaveAttribute('aria-pressed','true');
    }else{
     if(device.touch)await control.tap();else await control.click();
     await expect(page.locator('[data-picture-game]')).toHaveAttribute('data-state','active');
    }
    const inputRoundTripMs=Math.round((hostClock.now()-started)*100)/100;
    if(route.kind==='ambient'){
     if(device.touch)await control.tap();else await control.click();
     await expect(control).toHaveAttribute('aria-pressed','false');
    }else if(route.kind==='water'){
     await expect(page.locator('[data-picture-game]')).toHaveAttribute('data-state','idle');
     await expect(page.locator('.effects > *')).toHaveCount(0);
    }
    expect(errors).toEqual([]);expect(external).toEqual([]);expect(failed).toEqual([]);
    results.push({route:route.name,geometry,loading,heap,frames:intervals(sample),paintCoverage,input:{kind:route.kind,roundTripMs:inputRoundTripMs},errors,external,failed});
   }finally{
    await context.close();
   }
   // Persist partial results in case a later route fails.
   await writeFile(resolve(out,device.name+'.json'),JSON.stringify({schemaVersion:1,device,browser:browser.version(),environment:{os:os.platform(),arch:os.arch(),logicalCpus:os.cpus().length,ci:Boolean(process.env.CI),workers:testInfo.config.workers,network:'local HTTP, unthrottled',realDevice:false},results},null,2));
  }
  await testInfo.attach('quality-'+device.name+'.json',{path:resolve(out,device.name+'.json'),contentType:'application/json'});
 });
}
