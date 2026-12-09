import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { productionCatalog } from '../public/js/production-assets.js';

test('browser production catalogue matches the independently recorded source manifest', async () => {
  const source = JSON.parse(await readFile('docs/production-assets.json','utf8'));
  const dimensionsAndCells = atlases => Object.fromEntries(Object.entries(atlases).map(([name, asset]) => [
    name, {file:asset.file,width:asset.width,height:asset.height,bytes:asset.bytes,sha256:asset.sha256,cells:asset.cells||{}}
  ]));
  assert.deepEqual(dimensionsAndCells(productionCatalog.atlases),dimensionsAndCells(source.atlases));
  assert.deepEqual(productionCatalog.rigs,source.rigs);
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
  for(const asset of Object.values(productionCatalog.atlases)){
    const bytes=await readFile('public/assets/production/'+asset.file);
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
  assert.ok(productionCatalog.atlases.stickers.cells.ring[2]>150);
});
test('rig parts use actual isolated asset cells and explicit stationary pivots',()=>{
  let count=0;
  for(const [owner,parts] of Object.entries(productionCatalog.rigs)){
    assert.ok(productionCatalog.atlases.objects.cells[owner]);
    for(const part of parts){
      const cell=productionCatalog.atlases.parts.cells[part.name];
      assert.deepEqual(cell.slice(2),[part.w,part.h]);
      assert.deepEqual([part.x+part.w/2,part.y+part.h/2],part.pivot);
      count++;
    }
  }
  assert.equal(count,13);
});
