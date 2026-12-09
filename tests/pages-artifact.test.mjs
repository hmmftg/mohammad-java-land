import { test } from 'node:test';
import assert from 'node:assert/strict';
import { waitForPagesArtifact } from '../scripts/wait-pages-artifact.mjs';

const base = { repository:'owner/repo', runId:'12', artifactId:'34', artifactName:'github-pages-12-2', token:'test-token', pause:async()=>{}, attempts:3 };
const artifact = {id:34,name:base.artifactName,expired:false};
const listing = artifacts => ({ok:true,json:async()=>({artifacts})});

test('Pages readiness retries until the exact name and uploaded ID are listed',async()=>{
 let calls=0, pauses=0;
 const actual=await waitForPagesArtifact({...base,pause:async()=>{pauses++},fetchImpl:async url=>{
  assert.equal(url.searchParams.get('name'),base.artifactName);
  assert.match(url.pathname,/runs\/12\/artifacts$/);
  calls++;
  if(calls===1)return listing([{...artifact,id:33}]);
  if(calls===2)return listing([{...artifact,expired:true}]);
  return listing([artifact]);
 }});
 assert.equal(actual.id,34);assert.equal(calls,3);assert.equal(pauses,2);
});
test('Pages readiness fails closed after bounded missing-artifact checks',async()=>{
 let calls=0;
 await assert.rejects(waitForPagesArtifact({...base,fetchImpl:async()=>{calls++;return listing([])}}),/not ready after 3 checks/);
 assert.equal(calls,3);
});
test('Pages readiness rejects duplicate active names',async()=>{
 await assert.rejects(waitForPagesArtifact({...base,fetchImpl:async()=>listing([artifact,{...artifact,id:35}])}),/Ambiguous/);
});
test('Pages readiness fails fast for insufficient permissions',async()=>{
 let calls=0;
 await assert.rejects(waitForPagesArtifact({...base,fetchImpl:async()=>{calls++;return {ok:false,status:403}}}),/HTTP 403/);
 assert.equal(calls,1);
});
test('Pages readiness tolerates transient transport and service errors',async()=>{
 let calls=0;
 const actual=await waitForPagesArtifact({...base,fetchImpl:async()=>{calls++;if(calls===1)throw new TypeError('network');if(calls===2)return {ok:false,status:503};return listing([artifact])}});
 assert.equal(actual.id,34);
});
