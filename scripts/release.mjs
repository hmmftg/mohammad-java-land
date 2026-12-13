import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { resolve, join, relative, sep } from 'node:path';
import { pathToFileURL } from 'node:url';
import { setTimeout as sleep } from 'node:timers/promises';

export const manifestName = 'release.json';
export const productionURL = 'https://hmmftg.github.io/mohammad-java-land/';
export const maximumBytes = 1_500_000;
export const requiredFiles = [
  'index.html', 'classic/first/index.html', 'css/navigation.css', 'new-version/index.html', 'js/game.js', 'new-version/game.js',
  'third-version/index.html', 'third-version/game.js', 'css/third-version.css', 'css/third-navigation.css',
  'collection/index.html', 'css/collection.css', 'assets/gallery/first.svg', 'assets/gallery/second.svg', 'assets/gallery/third.svg', 'css/ui-shell.css', 'css/ui-components.css', 'css/ui-motion.css', 'css/ui-playability.css', 'css/ui-art-detail.css', 'css/ui-painted-notebook.css',
  'css/illustrated.css',
  'css/production.css', 'js/production-assets.js', 'js/production-ui.js', 'js/workshop-stage.js',
  'assets/production/frame-purple.webp',
  'assets/production/frame-green.webp',
  'assets/production/frame-orange.webp',
  'assets/production/frame-collection.webp',
  'assets/production/button-purple.webp',
  'assets/production/button-green.webp',
  'assets/production/button-orange.webp',
  'assets/production/notebook.webp',
  'assets/production/scenery.webp',
  'illustrated/first/index.html', 'illustrated/first/game.js', 'illustrated/first/game.css', 'illustrated/first/scene.js', 'illustrated/first/tool-svg.js', 'illustrated/first/scenery-svg.js', 'illustrated/first/nature-art.js', 'illustrated/first/coastal-art.js', 'illustrated/first/tool-catalog.js',
  'illustrated/second/index.html', 'illustrated/second/game.js', 'illustrated/second/maritime-svg.js', 'illustrated/second/character-art.js', 'illustrated/second/material-art.js', 'illustrated/second/family-promenade.js',
  'illustrated/sea-picture/index.html', 'illustrated/sea-picture/game.css', 'illustrated/sea-picture/game.js', 'illustrated/sea-picture/board.webp',
  'illustrated/third/index.html', 'illustrated/third/game.js', 'illustrated/third/workshop-svg.js', 'illustrated/third/character-art.js', 'illustrated/third/material-art.js', 'illustrated/third/penguin-diorama.js', 'illustrated/third/penguin-behavior.js', 'illustrated/third/traveling-stage.js',
  'css/game.css', 'css/new-version.css', 'css/design-tokens.css',
  'assets/fonts/Vazirmatn-Regular.woff2', 'assets/fonts/Vazirmatn-Bold.woff2',
  'assets/fonts/OFL.txt'
];

const allowedExtensions = /\.(html|css|js|svg|woff2|txt|webp)$/;
const digest = bytes => createHash('sha256').update(bytes).digest('hex');

export async function buildManifest(root, revision, version) {
  if (!/^[a-f0-9]{40}$/.test(revision)) throw new Error('Expected a full Git commit SHA');
  if (!/^\d+\.\d+\.\d+$/.test(version)) throw new Error('Expected a package version');
  const files = [];
  async function walk(directory) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      const file = join(directory, entry.name);
      const path = relative(root, file).split(sep).join('/');
      if (path === manifestName && entry.isFile()) continue;
      if (!/^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(entry.name)) {
        throw new Error('Unsafe or unexpected public path: ' + path);
      }
      if (entry.isDirectory()) await walk(file);
      else if (entry.isFile() && allowedExtensions.test(path)) {
        const bytes = await readFile(file);
        files.push({ path, bytes: bytes.length, sha256: digest(bytes) });
      } else throw new Error('Unexpected public entry: ' + path);
    }
  }
  await walk(root);
  files.sort((a, b) => a.path < b.path ? -1 : a.path > b.path ? 1 : 0);
  for (const path of requiredFiles) {
    if (!files.some(file => file.path === path && file.bytes > 0)) throw new Error('Missing or empty release file: ' + path);
  }
  const totalBytes = files.reduce((total, file) => total + file.bytes, 0);
  if (totalBytes > maximumBytes) throw new Error('Public payload exceeds ' + maximumBytes + ' bytes: ' + totalBytes);
  return { schema: 1, revision, version, totalBytes, files };
}

export function serializeManifest(manifest) {
  return JSON.stringify(manifest, null, 2) + '\n';
}

export async function verifyDeployment(manifest, {
  fetchImpl = fetch, attempts = 8, delayMs = 15_000, timeoutMs = 15_000,
  pause = sleep, log = console.log
} = {}) {
  async function retrieve(path, attempt) {
    const url = new URL(path, productionURL);
    url.searchParams.set('revision', manifest.revision);
    url.searchParams.set('check', String(attempt));
    const response = await fetchImpl(url, {
      signal: AbortSignal.timeout(timeoutMs), redirect: 'error', cache: 'no-store'
    });
    if (!response.ok) throw new Error(path + ': HTTP ' + response.status);
    return Buffer.from(await response.arrayBuffer());
  }
  let lastError;
  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      const remote = await retrieve(manifestName, attempt);
      if (!remote.equals(Buffer.from(serializeManifest(manifest)))) {
        throw new Error('Live release manifest does not match expected revision ' + manifest.revision);
      }
      // Verify canonical directory routes, then all other published bytes.
      // Limit simultaneous requests to avoid unnecessary load on Pages.
      for (let start = 0; start < manifest.files.length; start += 5) {
        const batch = manifest.files.slice(start, start + 5);
        const checks = await Promise.allSettled(batch.map(async file => {
          const route = file.path === 'index.html' ? './'
            : file.path.endsWith('/index.html') ? file.path.slice(0, -'index.html'.length) : file.path;
          const bytes = await retrieve(route, attempt);
          if (bytes.length !== file.bytes || digest(bytes) !== file.sha256) {
            throw new Error('Live file differs from release manifest: ' + file.path);
          }
        }));
        const failure = checks.find(result => result.status === 'rejected');
        if (failure) throw failure.reason;
      }
      log('Verified live revision ' + manifest.revision + ': ' + manifest.files.length + ' files, ' + manifest.totalBytes + ' bytes');
      return;
    } catch (error) {
      lastError = error;
      log('Live verification attempt ' + attempt + '/' + attempts + ': ' + error.message);
      if (attempt < attempts) await pause(delayMs);
    }
  }
  throw lastError || new Error('Live verification did not execute');
}

async function main() {
  const [command, revision] = process.argv.slice(2);
  if (!['manifest', 'verify'].includes(command)) throw new Error('Usage: node scripts/release.mjs manifest|verify <commit-sha>');
  const root = resolve('public');
  const { version } = JSON.parse(await readFile('package.json', 'utf8'));
  const manifest = await buildManifest(root, revision, version);
  if (command === 'manifest') {
    await writeFile(join(root, manifestName), serializeManifest(manifest));
    const groups = {};
    for (const file of manifest.files) {
      const parts = file.path.split('/');
      const key = parts[0] === 'illustrated' ? parts.slice(0,2).join('/') : parts[0];
      groups[key] = (groups[key] || 0) + file.bytes;
    }
    console.log('Public asset groups (uncompressed bytes): ' + JSON.stringify(groups));
    console.log('Remaining release headroom: ' + (maximumBytes - manifest.totalBytes) + ' bytes');
    console.log('Prepared ' + manifest.files.length + ' public files (' + manifest.totalBytes + ' bytes) for ' + revision);
  } else {
    const prepared = await readFile(join(root, manifestName), 'utf8');
    if (prepared !== serializeManifest(manifest)) throw new Error('Local release manifest differs from public files');
    await verifyDeployment(manifest);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main().catch(error => { console.error(error.message); process.exitCode = 1; });
}
