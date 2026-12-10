import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { pathToFileURL } from 'node:url';

export const editions = [
  {
    "id": "first",
    "source": "index.html",
    "base": "../../",
    "prefix": "./",
    "title": "نقاشی اول",
    "classic": "./"
  },
  {
    "id": "second",
    "source": "new-version/index.html",
    "base": "../../new-version/",
    "prefix": "../",
    "title": "نقاشی دوم",
    "classic": "./"
  },
  {
    "id": "third",
    "source": "third-version/index.html",
    "base": "../../third-version/",
    "prefix": "../",
    "title": "نقاشی سوم",
    "classic": "./"
  }
];
export function buildIllustratedPage(source, edition) {
 const links=editions.filter(e=>e.id!==edition.id).map(e=>`<a href="${edition.prefix}illustrated/${e.id}/">${e.title}</a>`).join('');
 const navClass=edition.id==="third"?"third-links":"drawing-links";
 const nav=`<div class="${navClass}">${links}<a class="collection-link" href="${edition.prefix}collection/">دفتر نقاشی‌ها</a><a class="classic-link" href="${edition.classic}">نسخهٔ قبلی</a></div>`;
 const heading=`\n      <header class="edition-heading"><span class="edition-flourish" aria-hidden="true">✦</span><div><h1>${edition.title}</h1><p>دفتر رنگارنگ محمد — نسخهٔ جدید</p></div><span class="edition-flourish" aria-hidden="true">✦</span></header>`;
 return source.replace("<head>",`<head>\n    <base href="${edition.base}">`)
 .replace(/<title>[^<]+<\/title>/,`<title>سرزمین محمد — ${edition.title} (نسخهٔ جدید)</title>`)
 .replace("</head>",`<link rel="stylesheet" href="${edition.prefix}css/illustrated.css">\n<link rel="stylesheet" href="${edition.prefix}css/production.css">\n</head>`)
 .replace('class="phase7"','class="phase7 illustrated" data-edition="illustrated"')
 .replace(/<main\b[^>]*>/,m=>m+heading)
 .replace(/<div class="(?:drawing-links|third-links)">[\s\S]*?<\/div>/,nav)
 .replace(/<script type="module" src="[^"]+"><\/script>/,`<script type="module" src="${edition.prefix}illustrated/${edition.id}/game.js"></script>`);
}

export async function syncIllustrated({ root = resolve('public'), check = false } = {}) {
  for (const edition of editions) {
    const source = await readFile(resolve(root, edition.source), 'utf8');
    const target = resolve(root, 'illustrated', edition.id, 'index.html');
    const expected = edition.id === 'first'
      ? await readFile(new URL('./templates/first-illustrated.html', import.meta.url), 'utf8')
      : buildIllustratedPage(source, edition);
    if (check) {
      const actual = await readFile(target, 'utf8');
      if (actual !== expected) throw new Error('Illustrated page is stale: ' + edition.id + '; run npm run sync:illustrated');
    } else {
      await mkdir(dirname(target), { recursive: true });
      await writeFile(target, expected);
    }
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await syncIllustrated({ check: process.argv.includes('--check') });
}
