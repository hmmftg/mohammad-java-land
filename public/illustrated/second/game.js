import { spriteMarkup, replaceSvgArt, decorateSpecial } from '../../js/illustrated-art.js';

// Render exact reference-derived stickers inside the existing SVG hit areas.
for(const [id,name,x] of [['water','water',76],['soil','soil',396],['shrine','shrine',718]]){
  decorateSpecial(document.querySelector('[data-special="'+id+'"]'),name,x,73,204,256);
}
const ship=document.querySelector('[data-ship]');
for(const part of [...ship.children])part.classList.add('edition-hidden-art');
// Reuse the full ship illustration isolated from the generated UI mockup.
ship.insertAdjacentHTML('beforeend',spriteMarkup('ship',{x:420,y:101,width:468,height:180}));
for(const [i,name] of ['wheel','lever','horn'].entries()){
  replaceSvgArt(document.querySelector('[data-gun="gun-'+(i+1)+'"] svg'),name);
}
await import('../../new-version/game.js');
