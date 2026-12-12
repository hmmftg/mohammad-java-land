import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { productionCatalog } from '../public/js/production-assets.js';

test('browser production catalogue matches the independently recorded source manifest', async () => {
  const source = JSON.parse(await readFile('docs/production-assets.json','utf8'));
  const dimensionsAndCells = atlases => Object.fromEntries(Object.entries(atlases).map(([name, asset]) => [
    name, {file:asset.file,width:asset.width,height:asset.height,bytes:asset.bytes,sha256:asset.sha256,cells:asset.cells||{}}
  ]));
  const archived = ['stickers','objects','parts','paper','binding'];
  const active = Object.fromEntries(Object.entries(source.atlases).filter(([key])=>!archived.includes(key)));
  assert.deepEqual(dimensionsAndCells(productionCatalog.atlases),dimensionsAndCells(active));
  assert.deepEqual(productionCatalog.rigs,{});
  const archive = await import('../docs/archive/js/production-assets.js');
  assert.deepEqual(dimensionsAndCells(archive.productionCatalog.atlases),dimensionsAndCells(source.atlases));
  assert.deepEqual(archive.productionCatalog.rigs,source.rigs);
});

function webpDimensions(bytes){
  assert.equal(bytes.toString('ascii',0,4),'RIFF');
  assert.equal(bytes.toString('ascii',8,12),'WEBP');
  assert.equal(bytes.readUInt32LE(4)+8,bytes.length);
  for(let offset=12;offset+8<=bytes.length;){
    const type=bytes.toString('ascii',offset,offset+4),size=bytes.readUInt32LE(offset+4),p=offset+8;
    if(type==='VP8X')return [1+bytes.readUIntLE(p+4,3),1+bytes.readUIntLE(p+7,3)];
    if(type==='VP8 ')return [bytes.readUInt16LE(p+6)&0x3fff,bytes.readUInt16LE(p+8)&0x3fff];
    if(type==='VP8L'){const n=bytes.readUInt32LE(p+1);return [(n&0x3fff)+1,((n>>>14)&0x3fff)+1]}
    offset=p+size+(size&1);
  }
  throw Error('No WebP dimensions');
}
test('production assets are native-size verified WebP files within the artwork budget',async()=>{
  let total=0,cells=0;
  const {productionCatalog:historical}=await import('../docs/archive/js/production-assets.js');
  for(const [key,asset] of Object.entries(historical.atlases)){
    const base=Object.hasOwn(productionCatalog.atlases,key)?'public':'docs/archive';
    const bytes=await readFile(base+'/assets/production/'+asset.file);
    assert.equal(bytes.length,asset.bytes);
    assert.equal(createHash('sha256').update(bytes).digest('hex'),asset.sha256);
    assert.deepEqual(webpDimensions(bytes),[asset.width,asset.height]);
    total+=bytes.length;
    for(const [name,[x,y,w,h]] of Object.entries(asset.cells||{})){
      assert.ok(x>=0&&y>=0&&w>0&&h>0&&x+w<=asset.width&&y+h<=asset.height,name);
      cells++;
    }
  }
  assert.equal(cells,78);
  assert.ok(total<500000);
  assert.ok(historical.atlases.stickers.cells.ring[2]>150);
});
test('archived rig parts retain original isolated cells and explicit stationary pivots',async()=>{
  const {productionCatalog:historical}=await import('../docs/archive/js/production-assets.js');
  let count=0;
  for(const [owner,parts] of Object.entries(historical.rigs)){
    assert.ok(historical.atlases.objects.cells[owner]);
    for(const part of parts){
      const cell=historical.atlases.parts.cells[part.name];
      assert.deepEqual(cell.slice(2),[part.w,part.h]);
      assert.deepEqual([part.x+part.w/2,part.y+part.h/2],part.pivot);
      count++;
    }
  }
  assert.equal(count,13);
});

test('retired art is preserved in the archive and absent from published sources',async()=>{
 const archived=['js/illustrated-art.js',...['stickers','objects','parts','paper','binding'].map(name=>'assets/production/'+name+'.webp'),...Array.from({length:5},(_,i)=>'assets/illustrated/row-'+i+'.webp')];
 for(const path of archived){
  assert.ok((await stat('docs/archive/'+path)).size>0,path);
  await assert.rejects(stat('public/'+path),{code:'ENOENT'});
 }
 async function scan(directory){
  for(const entry of await readdir(directory,{withFileTypes:true})){
   const path=directory+'/'+entry.name;
   if(entry.isDirectory())await scan(path);
   else if(/\.(?:html|css|js)$/.test(path)){
    const content=await readFile(path,'utf8');
    assert.doesNotMatch(content,/illustrated-art\.js|assets\/illustrated\/|(?:stickers|objects|parts|paper|binding)\.webp/,path);
   }
  }
 }
 await scan('public');
});
