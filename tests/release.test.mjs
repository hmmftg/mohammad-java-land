import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, dirname, resolve } from 'node:path';
import { buildManifest, serializeManifest, verifyDeployment, requiredFiles, maximumBytes } from '../scripts/release.mjs';

const revision = 'a'.repeat(40);

test('the actual checked-out public tree is a valid release payload', async () => {
  const manifest = await buildManifest(resolve('public'), revision, '1.0.0');
  assert.ok(manifest.files.length >= requiredFiles.length);
  assert.ok(manifest.totalBytes > 0 && manifest.totalBytes <= maximumBytes);
});
async function fixture(t) {
  const root = await mkdtemp(join(tmpdir(), 'mjl-release-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const files = new Map();
  for (const path of requiredFiles) {
    const bytes = Buffer.from('fixture: ' + path);
    await mkdir(dirname(join(root, path)), { recursive: true });
    await writeFile(join(root, path), bytes);
    files.set(path, bytes);
  }
  return { root, files };
}

test('manifest is reproducible and excludes its own generated file', async t => {
  const { root } = await fixture(t);
  const manifest = await buildManifest(root, revision, '1.0.0');
  await writeFile(join(root, 'release.json'), serializeManifest(manifest));
  assert.deepEqual(await buildManifest(root, revision, '1.0.0'), manifest);
  assert.equal(manifest.files.length, requiredFiles.length);
  assert.ok(manifest.files.every(file => /^[a-f0-9]{64}$/.test(file.sha256)));
});

test('manifest rejects missing required assets and unexpected files', async t => {
  const { root } = await fixture(t);
  await writeFile(join(root, 'private.zip'), 'unexpected');
  await assert.rejects(buildManifest(root, revision, '1.0.0'), /Unexpected public entry/);
  await rm(join(root, 'private.zip'));
  await rm(join(root, requiredFiles[0]));
  await assert.rejects(buildManifest(root, revision, '1.0.0'), /Missing or empty release file/);
});

test('manifest enforces the static payload budget', async t => {
  const { root } = await fixture(t);
  await writeFile(join(root, 'large.txt'), Buffer.alloc(maximumBytes));
  await assert.rejects(buildManifest(root, revision, '1.0.0'), /payload exceeds/);
});

test('live verification retries stale metadata and verifies all four routes and all assets', async t => {
  const { root, files } = await fixture(t);
  const manifest = await buildManifest(root, revision, '1.0.0');
  const seen = new Set();
  let requests = 0;
  const fetchImpl = async url => {
    const path = url.pathname.replace('/mohammad-java-land/', '');
    seen.add(path);
    if (path === 'release.json') {
      return new Response(++requests === 1 ? '{}' : serializeManifest(manifest));
    }
    const key = path === '' ? 'index.html' : path === 'new-version/' ? 'new-version/index.html' : path === 'third-version/' ? 'third-version/index.html' : path === 'collection/' ? 'collection/index.html' : path;
    return files.has(key) ? new Response(files.get(key)) : new Response('', { status: 404 });
  };
  await verifyDeployment(manifest, { fetchImpl, attempts: 2, pause: async () => {}, log: () => {} });
  assert.equal(requests, 2);
  assert.ok(seen.has('') && seen.has('new-version/') && seen.has('third-version/') && seen.has('collection/'));
  assert.equal(seen.size, requiredFiles.length + 1);
});

test('live verification rejects corrupt bytes even with the correct manifest', async t => {
  const { root } = await fixture(t);
  const manifest = await buildManifest(root, revision, '1.0.0');
  const fetchImpl = async url => new Response(url.pathname.endsWith('/release.json') ? serializeManifest(manifest) : 'wrong bytes');
  await assert.rejects(verifyDeployment(manifest, { fetchImpl, attempts: 1, log: () => {} }), /Live file differs/);
});

test('live verification rejects missing assets', async t => {
  const { root } = await fixture(t);
  const manifest = await buildManifest(root, revision, '1.0.0');
  const fetchImpl = async url => url.pathname.endsWith('/release.json')
    ? new Response(serializeManifest(manifest)) : new Response('', { status: 404 });
  await assert.rejects(verifyDeployment(manifest, { fetchImpl, attempts: 1, log: () => {} }), /HTTP 404/);
});
