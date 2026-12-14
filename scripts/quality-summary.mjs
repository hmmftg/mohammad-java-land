import {mkdir,readdir,readFile,writeFile,appendFile} from 'node:fs/promises';
const dir='docs/quality/latest';
await mkdir(dir,{recursive:true});
const files=(await readdir(dir)).filter(n=>n.endsWith('.json')).sort();
const reports=await Promise.all(files.map(async file=>JSON.parse(await readFile(dir+'/'+file,'utf8'))));
const fmt=n=>typeof n==='number'&&Number.isFinite(n)?n.toFixed(2):'n/a';
const rows=reports.flatMap(r=>r.results.map(x=>({device:r.device.name,route:x.route,frame:x.frames,loading:x.loading,heap:x.heap,geometry:x.geometry,input:x.input,paintCoverage:x.paintCoverage})));
const lines=['# Current visual and performance diagnostics','',
 'Chromium viewport/DPR/touch emulation, local HTTP, unthrottled. Not measurements from physical phones. RAF cadence is a scheduling proxy, not presented GPU FPS. Input round trip includes Playwright and assertion overhead, not INP. JS heap excludes GPU/native memory; canvas RGBA is a backing-store estimate. No timing pass/fail budgets are imposed before collecting comparable baselines.','',
 'Completed route/device combinations: '+rows.length+'/20.','',
 '| Device | Route | RAF Hz (est.) | Median ms | P95 ms | P99 ms | >33 ms | LCP ms | CLS | Input ms | JS heap MiB | Canvas MiB | Transfer KiB | Decoded KiB / budget |',
 '|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|',
 ...rows.map(x=>'| '+[x.device,x.route,fmt(x.frame?.estimatedRafHz),fmt(x.frame?.medianMs),fmt(x.frame?.p95Ms),fmt(x.frame?.p99Ms),x.frame?.over33ms??'n/a',fmt(x.loading.lcpMs),fmt(x.loading.cls),fmt(x.input.roundTripMs),fmt(x.heap.jsHeapUsedBytes/1048576),fmt(x.geometry.canvas.reduce((sum,c)=>sum+c.rgbaBytes,0)/1048576),fmt(x.loading.transferBytes/1024),fmt(x.loading.decodedBytes/1024)+' / '+fmt(x.loading.decodedBudgetBytes/1024)].join(' | ')+' |'),
 '',
 'Raw JSON includes individual frame samples, DOM/SVG counts, long tasks, load timing, resource totals and error/network diagnostics. Compare only like-for-like runners and browser versions. Review screenshots separately.'];
// Recorded green Phase 64 increment; same serial 60-interval workload.
const baseline={second:{p95:16.80,p99:16.80,over:0,hz:59.99},third:{p95:33.40,p99:50.00,over:4,hz:50.70}};
lines.push('', '## Tablet tail comparison — PR #65 run 49120110582 (e018413)', '',
 'Same 768×1024, DPR 2, Chromium CI workload; runner load and browser version may vary. Diagnostic only, not a physical-device FPS claim.', '',
 '| Route | P95 baseline → current (ms) | P99 baseline → current (ms) | >33ms baseline → current | RAF Hz baseline → current |',
 '|---|---:|---:|---:|---:|');
for(const row of rows.filter(r=>r.device==='tablet'&&baseline[r.route])){
 const b=baseline[row.route],f=row.frame;
 lines.push('| '+[row.route,fmt(b.p95)+' → '+fmt(f.p95Ms),fmt(b.p99)+' → '+fmt(f.p99Ms),b.over+' → '+f.over33ms,fmt(b.hz)+' → '+fmt(f.estimatedRafHz)].join(' | ')+' |');
}
const workshop=rows.filter(r=>r.route==='third'&&r.paintCoverage);
if(workshop.length){
 lines.push('', '## Phase 70 — workshop paint coverage', '',
  'Coverage counts cleared backing pixels during the same RAF sample, not GPU raster time. Full reference area is the sum of the same canvas backing sizes for each observed paint call. Offscreen surfaces not painted are excluded from both totals.', '',
  '| Device | Paint calls | Partial calls | Cleared pixels / full reference | Cleared area |',
  '|---|---:|---:|---:|---:|');
 for(const row of workshop){
  const c=row.paintCoverage;
  lines.push('| '+[row.device,c.calls,c.partialCalls,Math.round(c.clearedPixels)+' / '+Math.round(c.fullPixels),fmt(100*c.clearedPixels/c.fullPixels)+'%'].join(' | ')+' |');
 }
 const tablet=workshop.find(r=>r.device==='tablet');
 if(tablet)lines.push('', 'Phase 69 tablet baseline (run 49259255563): RAF 45.00 Hz, P95 33.40 ms, P99 49.90 ms, 10 intervals >33ms. Current: '+fmt(tablet.frame.estimatedRafHz)+' Hz, P95 '+fmt(tablet.frame.p95Ms)+' ms, P99 '+fmt(tablet.frame.p99Ms)+' ms, '+tablet.frame.over33ms+' intervals >33ms. Compare only comparable CI workloads.');
}
const output=lines.join('\n')+'\n';
await writeFile(dir+'/summary.md',output);
if(process.env.GITHUB_STEP_SUMMARY)await appendFile(process.env.GITHUB_STEP_SUMMARY,output);
console.log(output);
