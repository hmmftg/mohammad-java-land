// Native-resolution cells derived from the approved illustrated extraction.
// Source crop provenance, masks and original hashes are in docs/production-assets.json.
export const productionCatalog = Object.freeze({
  "atlases": {
    "frame-purple": {
      "file": "frame-purple.webp",
      "width": 54,
      "height": 54,
      "bytes": 1960,
      "sha256": "292eb647c87beeb7093aa5a1a858e977487f3512859db630055703e642bea0d8"
    },
    "frame-green": {
      "file": "frame-green.webp",
      "width": 54,
      "height": 54,
      "bytes": 1884,
      "sha256": "e9f579fdfe1576d7b68904b54a775794ca84f896594829a94bd96e741b5d9f91"
    },
    "frame-orange": {
      "file": "frame-orange.webp",
      "width": 54,
      "height": 54,
      "bytes": 2162,
      "sha256": "d7adb1066a8483d00e6eb49ef2c50ef02c68409eae0eccb7538f28baee079d35"
    },
    "frame-collection": {
      "file": "frame-collection.webp",
      "width": 54,
      "height": 54,
      "bytes": 2188,
      "sha256": "b6667dc93b508d4845d621e3a050fe9714a2c0ab5cdc0f314ecb85b756af6d88"
    },
    "button-purple": {
      "file": "button-purple.webp",
      "width": 36,
      "height": 31,
      "bytes": 1050,
      "sha256": "4a7249ed520cb070cb24ff9c17641200d1f77f46a03c542e66af80226eac7b27"
    },
    "button-green": {
      "file": "button-green.webp",
      "width": 36,
      "height": 32,
      "bytes": 1040,
      "sha256": "cf843b175560c6416124e83f79697d381218b76255ae9fa8d55bb8f597504292"
    },
    "button-orange": {
      "file": "button-orange.webp",
      "width": 36,
      "height": 33,
      "bytes": 1080,
      "sha256": "7b0da82bdfabae1c3922aad764949a7e5e3ab2442013f89dd12fce3dce6ebf1d"
    },
    "notebook": {
      "file": "notebook.webp",
      "width": 768,
      "height": 282,
      "bytes": 35270,
      "sha256": "9f92e73f591ce0508ef0228370379bbf1b8d426305aeb54bb554e6c6bb367c49",
      "cells": {
        "leaf-purple-left": [
          2,
          2,
          95,
          47
        ],
        "leaf-purple-right": [
          101,
          2,
          77,
          52
        ],
        "leaf-green-left": [
          182,
          2,
          100,
          51
        ],
        "leaf-green-right": [
          286,
          2,
          85,
          52
        ],
        "leaf-orange-left": [
          375,
          2,
          94,
          51
        ],
        "leaf-orange-right": [
          473,
          2,
          102,
          52
        ],
        "gold-left": [
          579,
          2,
          80,
          61
        ],
        "gold-right": [
          663,
          2,
          90,
          60
        ],
        "star": [
          2,
          67,
          37,
          35
        ],
        "flower": [
          43,
          67,
          34,
          36
        ],
        "sun": [
          81,
          67,
          67,
          65
        ],
        "pencils": [
          152,
          67,
          49,
          72
        ],
        "collection-marker": [
          205,
          67,
          61,
          56
        ],
        "collection-ship": [
          270,
          67,
          111,
          60
        ],
        "collection-plane": [
          385,
          67,
          83,
          56
        ],
        "collection-boy": [
          472,
          67,
          128,
          123
        ],
        "rainbow": [
          604,
          67,
          79,
          54
        ],
        "cloud": [
          687,
          67,
          77,
          52
        ],
        "crayon-left": [
          2,
          194,
          41,
          86
        ],
        "crayon-right": [
          47,
          194,
          37,
          83
        ],
        "leaves": [
          88,
          194,
          54,
          44
        ]
      }
    },
    "scenery": {
      "file": "scenery.webp",
      "width": 768,
      "height": 266,
      "bytes": 34564,
      "sha256": "15afdc7047aa6ecf027c882347833719955ffd312a6cb182371f097675c710dc",
      "cells": {
        "forest-left": [
          2,
          2,
          59,
          58
        ],
        "forest-center": [
          65,
          2,
          46,
          48
        ],
        "forest-right": [
          115,
          2,
          40,
          45
        ],
        "tree-cluster": [
          159,
          2,
          43,
          43
        ],
        "lighthouse": [
          206,
          2,
          51,
          91
        ],
        "harbour": [
          261,
          2,
          51,
          40
        ],
        "village": [
          316,
          2,
          50,
          41
        ],
        "boat": [
          370,
          2,
          76,
          51
        ],
        "guide": [
          450,
          2,
          114,
          115
        ],
        "birds": [
          568,
          2,
          66,
          57
        ],
        "greenery": [
          638,
          2,
          65,
          41
        ],
        "bubbles": [
          2,
          121,
          73,
          60
        ],
        "sprout": [
          79,
          121,
          59,
          52
        ],
        "shrine-trim": [
          142,
          121,
          126,
          30
        ],
        "girl-guide": [
          272,
          121,
          113,
          143
        ],
        "smoke": [
          389,
          121,
          85,
          64
        ]
      }
    }
  },
  "rigs": {}
});

export function getCell(group,name) {
  const atlas=productionCatalog.atlases[group];
  const cell=atlas?.cells?.[name];
  if(!cell)throw new Error('Unknown production asset '+group+'/'+name);
  const [x,y,w,h]=cell;
  return {x,y,w,h,atlas,href:new URL('../assets/production/'+atlas.file,import.meta.url).href};
}

export function viewportStyle(width,height,overflow='hidden') {
  return 'width:'+width+'px;height:'+height+'px;max-width:none;max-height:none;min-height:0;padding:0;overflow:'+overflow+';pointer-events:none;filter:none';
}

// A bounded foreignObject isolates the atlas from its parent SVG's geometry.
// Overflow clipping on nested SVGs alone does not constrain getBBox() or
// getBoundingClientRect(): Chromium includes the entire underlying atlas,
// which can move the apparent center of an interactive group outside its hit area.
// The inner SVG keeps native pixels, clipping, and image decoding unchanged.
export function cropMarkup(group,name,{x=0,y=0,width,height,className='',fluid=false}={}) {
  const cell=getCell(group,name);
  const w=width??cell.w,h=height??cell.h;
  const outerStyle=fluid?'width:100%;height:auto;max-width:100%;padding:0;overflow:hidden;pointer-events:none':viewportStyle(w,h);
  return '<svg class="production-crop '+className+'" data-production-art="'+group+'/'+name+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" viewBox="0 0 '+cell.w+' '+cell.h+'" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false" style="'+outerStyle+'">'+
    '<foreignObject x="0" y="0" width="'+cell.w+'" height="'+cell.h+'" aria-hidden="true" style="overflow:hidden;pointer-events:none">'+
    '<div xmlns="http://www.w3.org/1999/xhtml" style="width:'+cell.w+'px;height:'+cell.h+'px;overflow:hidden;pointer-events:none;line-height:0">'+
    '<svg xmlns="http://www.w3.org/2000/svg" x="0" y="0" width="'+cell.w+'" height="'+cell.h+'" viewBox="'+cell.x+' '+cell.y+' '+cell.w+' '+cell.h+'" preserveAspectRatio="none" style="display:block;'+viewportStyle(cell.w,cell.h)+'">'+
    '<image href="'+cell.href+'" x="0" y="0" width="'+cell.atlas.width+'" height="'+cell.atlas.height+'" preserveAspectRatio="none"/></svg></div></foreignObject></svg>';
}
