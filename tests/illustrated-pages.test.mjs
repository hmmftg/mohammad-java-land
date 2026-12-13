import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { syncIllustrated, editions } from '../scripts/sync-illustrated.mjs';

test('illustrated pages match their canonical sources and living HUD template', async () => {
  await syncIllustrated({check:true});
  assert.equal(editions.length,3);
});
test('archived illustrated artwork contains five valid 480x80 WebP rows', async () => {
  for(let i=0;i<5;i++){
    const bytes=await readFile('docs/archive/assets/illustrated/row-'+i+'.webp');
    assert.equal(bytes.toString('ascii',0,4),'RIFF');
    assert.equal(bytes.toString('ascii',8,12),'WEBP');
    assert.equal(bytes.readUInt32LE(4)+8,bytes.length);
    assert.ok(bytes.length>1000);
  }
});

test('static navigation matches the shared route catalogue and main entrance',async()=>{
 const {games,renderNavigation,renderEntrance}=await import('../scripts/navigation.mjs');
 const collection=await readFile('public/collection/index.html','utf8');
 assert.equal(await readFile('public/index.html','utf8'),renderEntrance(collection));
 for(const game of games){
  for(const edition of ['classic','new','picture']){
   if(!game[edition])continue;
   const prefix=game.id==='first'&&edition==='classic'?'./':(edition==='picture'||game.id==='first'?'../../':'../');
   const page=await readFile('public/'+game[edition]+'index.html','utf8');
   assert.ok(page.includes(renderNavigation(game.id,edition,prefix)),game[edition]);
   assert.equal((page.match(/class="game-nav"/g)||[]).length,1);
   assert.ok(page.includes('css/navigation.css'),game[edition]);
  }
 }
});

test('gallery covers are reproducible from the actual game vector modules',async()=>{
 const {collectionCovers}=await import('../scripts/collection-covers.mjs');
 const covers=collectionCovers();
 assert.deepEqual(Object.keys(covers),['first.svg','second.svg','third.svg']);
 for(const [name,svg] of Object.entries(covers)){
  assert.equal(await readFile('public/assets/gallery/'+name,'utf8'),svg);
  assert.match(svg,/^<svg xmlns="http:\/\/www.w3.org\/2000\/svg" width="480" height="270"/);
  assert.doesNotMatch(svg,/<(?:image|foreignObject|script)\b/);
 }
 assert.match(covers['first.svg'],/data-vector-scenery="village"/);
 assert.match(covers['second.svg'],/data-sea-vector="ship"/);
 assert.match(covers['third.svg'],/data-workshop-art="penguin"/);
 assert.match(covers['first.svg'],/data-cover-paint="sun-face"/);
 assert.equal((covers['second.svg'].match(/data-cover-paint="cabin-\d+"/g)||[]).length,7);
 assert.match(covers['third.svg'],/data-cover-paint="penguin-feathers"/);
 assert.equal((covers['third.svg'].match(/data-cover-paint="display-\d+"/g)||[]).length,6);
 assert.equal((covers['third.svg'].match(/data-cover-paint="jar-\d+"/g)||[]).length,2);
});
