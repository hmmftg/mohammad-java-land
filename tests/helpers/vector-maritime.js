const {expect}=require('@playwright/test');

// The seven original flag references are standalone SVG documents, not
// cropped raster artwork. Permit only these exact, local vector assets.
async function expectVectorMaritime(page){
 const pages=page.locator('[data-new-game] .pages');
 await expect(pages.locator('[data-sea-vector]')).toHaveCount(5);
 await expect(pages.locator('foreignObject,img')).toHaveCount(0);
 await expect(pages.locator('[data-sea-vector] image,.sea-control-art image')).toHaveCount(0);
 const flags=pages.locator('image');
 await expect(flags).toHaveCount(7);
 const actual=await flags.evaluateAll(nodes=>nodes.map(node=>({
  country:node.closest('[data-country]')?.dataset.country,
  inMap:!!node.closest('[data-map] .map-place'),
  href:node.getAttribute('href'),
  url:new URL(node.getAttribute('href'),document.baseURI).href
 })));
 const expected=[
  ['usa','united-states.svg'],['usa','united-states.svg'],
  ['israel','israel.svg'],['israel','israel.svg'],
  ['iran','iran.svg'],['iran','iran.svg'],['iran','iran.svg']
 ];
 expect(actual.map(({country,inMap,href})=>({country,inMap,href}))).toEqual(expected.map(([country,file])=>({country,inMap:true,href:'../assets/flags/'+file})));
 const checks=await page.evaluate(async urls=>Promise.all(urls.map(async url=>{
  const response=await fetch(url);
  const type=response.headers.get('content-type')||'';
  const xml=new DOMParser().parseFromString(await response.text(),'image/svg+xml');
  const img=new Image();img.src=url;await img.decode();
  const root=xml.documentElement;
  return {ok:response.ok,local:new URL(url).origin===location.origin,svg:type.includes('image/svg+xml')&&root.localName==='svg'&&root.namespaceURI==='http://www.w3.org/2000/svg',invalid:!!xml.querySelector('parsererror,image,foreignObject'),geometry:xml.querySelectorAll('path,rect,polygon,circle,ellipse,line,polyline').length,width:img.naturalWidth,height:img.naturalHeight};
 })),[...new Set(actual.map(flag=>flag.url))]);
 expect(checks).toHaveLength(3);
 for(const check of checks){
  expect(check.ok&&check.local&&check.svg&&!check.invalid).toBeTruthy();
  expect(check.geometry).toBeGreaterThan(0);
  expect(check.width).toBeGreaterThan(0);
  expect(check.height).toBeGreaterThan(0);
 }
}
module.exports={expectVectorMaritime};
