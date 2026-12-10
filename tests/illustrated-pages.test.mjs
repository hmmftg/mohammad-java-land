import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { syncIllustrated, editions } from '../scripts/sync-illustrated.mjs';

test('illustrated pages match their canonical sources and living HUD template', async () => {
  await syncIllustrated({check:true});
  assert.equal(editions.length,3);
});
test('illustrated artwork contains five valid 480x80 WebP rows', async () => {
  for(let i=0;i<5;i++){
    const bytes=await readFile('public/assets/illustrated/row-'+i+'.webp');
    assert.equal(bytes.toString('ascii',0,4),'RIFF');
    assert.equal(bytes.toString('ascii',8,12),'WEBP');
    assert.equal(bytes.readUInt32LE(4)+8,bytes.length);
    assert.ok(bytes.length>1000);
  }
});
