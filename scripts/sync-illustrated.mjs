import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { pathToFileURL } from 'node:url';
import { replaceNavigation, renderEntrance } from './navigation.mjs';
import { collectionCovers } from './collection-covers.mjs';

export const editions = [
  {
    "id": "first",
    "source": "classic/first/index.html",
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
 const heading=`\n      <header class="edition-heading"><span class="edition-flourish" aria-hidden="true">✦</span><div><h1>${edition.title}</h1><p>دفتر رنگارنگ محمدجواد — نسخهٔ جدید</p></div><span class="edition-flourish" aria-hidden="true">✦</span></header>`;
 return replaceNavigation(source,edition.id,'new',edition.prefix).replace("<head>",`<head>\n    <base href="${edition.base}">`)
 .replace(/<title>[^<]+<\/title>/,`<title>سرزمین محمدجواد — ${edition.title} (نسخهٔ جدید)</title>`)
 .replace(`<link rel="stylesheet" href="${edition.prefix}css/navigation.css">`,`<link rel="stylesheet" href="${edition.prefix}css/illustrated.css">\n<link rel="stylesheet" href="${edition.prefix}css/production.css">\n<link rel="stylesheet" href="${edition.prefix}css/navigation.css">`)
 .replace('class="phase7"','class="phase7 illustrated" data-edition="illustrated"')
 .replace(/<main\b[^>]*>/,m=>m+heading+(edition.id==='second'?"\n      <div class=\"maritime-panorama\" data-maritime-preview aria-hidden=\"true\">\n        <svg data-maritime-preview-wide viewBox=\"30 282 940 118\" focusable=\"false\"><use data-panorama-source=\"scene\"/><use data-panorama-source=\"family\"/></svg>\n        <svg data-maritime-preview-half=\"left\" viewBox=\"30 282 450 118\" focusable=\"false\"><use data-panorama-source=\"scene\"/><use data-panorama-source=\"family\"/></svg>\n        <svg data-maritime-preview-half=\"right\" viewBox=\"480 282 450 118\" focusable=\"false\"><use data-panorama-source=\"scene\"/><use data-panorama-source=\"family\"/></svg>\n      </div>":''))
 .replace(/<script type="module" src="[^"]+"><\/script>/,`<script type="module" src="${edition.prefix}illustrated/${edition.id}/game.js"></script>`);
}

export async function syncIllustrated({ root = resolve('public'), check = false } = {}) {
  const coverDirectory=resolve(root,'assets/gallery');
  if(!check)await mkdir(coverDirectory,{recursive:true});
  for(const [name,expected] of Object.entries(collectionCovers())){
    const path=resolve(coverDirectory,name);
    if(check){if(await readFile(path,'utf8')!==expected)throw Error('Gallery cover is stale: '+name)}
    else await writeFile(path,expected);
  }
  const collection=await readFile(resolve(root,'collection/index.html'),'utf8');
  const entrance=renderEntrance(collection);
  const entry=resolve(root,'index.html');
  if(check){if(await readFile(entry,'utf8')!==entrance)throw Error('Main entrance is stale: run npm run sync:illustrated')}
  else await writeFile(entry,entrance);
  // Refresh canonical static navigation too, not only generated editions.
  const canonical=[
    [resolve(root,'classic/first/index.html'),'first','classic','./'],
    [resolve(root,'new-version/index.html'),'second','classic','../'],
    [resolve(root,'third-version/index.html'),'third','classic','../'],
    [new URL('./templates/first-illustrated.html',import.meta.url),'first','new','../../'],
    [resolve(root,'illustrated/sea-picture/index.html'),'second','picture','../../']
  ];
  for(const [path,id,edition,prefix] of canonical){
    const source=await readFile(path,'utf8');
    const expected=replaceNavigation(source,id,edition,prefix);
    if(check){if(source!==expected)throw Error('Navigation is stale: '+id+'/'+edition)}
    else if(source!==expected)await writeFile(path,expected);
  }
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
