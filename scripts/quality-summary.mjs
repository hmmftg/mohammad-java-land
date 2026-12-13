import {mkdir,readdir,readFile,writeFile,appendFile} from 'node:fs/promises';
const dir='docs/quality/latest';
await mkdir(dir,{recursive:true});
const files=(await readdir(dir)).filter(n=>n.endsWith('.json')).sort();
const reports=await Promise.all(files.map(async file=>JSON.parse(await readFile(dir+'/'+file,'utf8'))));
const fmt=n=>typeof n==='number'&&Number.isFinite(n)?n.toFixed(2):'n/a';
const rows=reports.flatMap(r=>r.results.map(x=>({device:r.device.name,route:x.route,frame:x.frames,loading:x.loading,heap:x.heap,geometry:x.geometry,input:x.input})));
const lines=['# Current visual and performance diagnostics','',
 'Chromium viewport/DPR/touch emulation, local HTTP, unthrottled. Not measurements from physical phones. RAF cadence is a scheduling proxy, not presented GPU FPS. Input round trip includes Playwright and assertion overhead, not INP. JS heap excludes GPU/native memory; canvas RGBA is a backing-store estimate. No timing pass/fail budgets are imposed before collecting comparable baselines.','',
 'Completed route/device combinations: '+rows.length+'/20.','',
 '| Device | Route | RAF Hz (est.) | Median ms | P95 ms | P99 ms | >33 ms | LCP ms | CLS | Input ms | JS heap MiB | Canvas MiB | Transfer KiB | Decoded KiB / budget |',
 '|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|',
 ...rows.map(x=>'| '+[x.device,x.route,fmt(x.frame?.estimatedRafHz),fmt(x.frame?.medianMs),fmt(x.frame?.p95Ms),fmt(x.frame?.p99Ms),x.frame?.over33ms??'n/a',fmt(x.loading.lcpMs),fmt(x.loading.cls),fmt(x.input.roundTripMs),fmt(x.heap.jsHeapUsedBytes/1048576),fmt(x.geometry.canvas.reduce((sum,c)=>sum+c.rgbaBytes,0)/1048576),fmt(x.loading.transferBytes/1024),fmt(x.loading.decodedBytes/1024)+' / '+fmt(x.loading.decodedBudgetBytes/1024)].join(' | ')+' |'),
 '',
 'Raw JSON includes individual frame samples, DOM/SVG counts, long tasks, load timing, resource totals and error/network diagnostics. Compare only like-for-like runners and browser versions. Review screenshots separately.'];
const output=lines.join('\n')+'\n';
await writeFile(dir+'/summary.md',output);
if(process.env.GITHUB_STEP_SUMMARY)await appendFile(process.env.GITHUB_STEP_SUMMARY,output);
console.log(output);
