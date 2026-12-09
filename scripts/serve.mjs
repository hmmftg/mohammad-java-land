import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';

const publicRoot = resolve(process.cwd(), 'public');
const argumentsList = process.argv.slice(2);
const basePathIndex = argumentsList.indexOf('--base-path');
const basePathValue = basePathIndex === -1 ? process.env.SITE_BASE_PATH || '/' : argumentsList[basePathIndex + 1];
const port = Number(process.env.PORT || 4173);
const host = process.env.HOST || '127.0.0.1';

function normalizeBasePath(value) {
  const segments = String(value || '/').split('/').filter(Boolean);
  if (segments.some((segment) => segment === '.' || segment === '..')) {
    throw new Error('Base path cannot contain dot segments.');
  }
  return segments.length ? '/' + segments.join('/') + '/' : '/';
}

const basePath = normalizeBasePath(basePathValue);
const contentTypes = new Map([
  ['.css', 'text/css; charset=utf-8'],
  ['.html', 'text/html; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.json', 'application/json; charset=utf-8'],
  ['.woff2', 'font/woff2'],
  ['.txt', 'text/plain; charset=utf-8'],
  ['.png', 'image/png'],
  ['.webp', 'image/webp'],
  ['.svg', 'image/svg+xml; charset=utf-8']
]);

const server = createServer(async (request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url || '/', 'http://localhost').pathname);
  } catch {
    response.writeHead(400).end();
    return;
  }

  if (basePath !== '/' && pathname === basePath.slice(0, -1)) {
    response.writeHead(308, { Location: basePath }).end();
    return;
  }
  if (!pathname.startsWith(basePath)) {
    response.writeHead(404).end();
    return;
  }

  const relativePath = pathname.slice(basePath.length).replace(/^\/+/, '');
  let filePath = resolve(publicRoot, relativePath || 'index.html');
  if (filePath !== publicRoot && !filePath.startsWith(publicRoot + sep)) {
    response.writeHead(404).end();
    return;
  }

  try {
    let fileInfo = await stat(filePath);
    if (fileInfo.isDirectory()) {
      filePath = resolve(filePath, 'index.html');
      fileInfo = await stat(filePath);
    }
    if (!fileInfo.isFile()) {
      response.writeHead(404).end();
      return;
    }

    const contents = await readFile(filePath);
    response.writeHead(200, {
      'Cache-Control': 'no-store',
      'Content-Length': contents.length,
      'Content-Type': contentTypes.get(extname(filePath).toLowerCase()) || 'application/octet-stream',
      'X-Content-Type-Options': 'nosniff'
    });
    response.end(request.method === 'HEAD' ? undefined : contents);
  } catch (error) {
    if (error.code === 'ENOENT' || error.code === 'ENOTDIR') {
      response.writeHead(404).end();
      return;
    }
    response.writeHead(500).end();
  }
});

server.listen(port, host, () => {
  process.stdout.write('Serving public/ at http://' + host + ':' + port + basePath + '\n');
});
