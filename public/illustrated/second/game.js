import { spriteMarkup, replaceSvgArt, decorateSpecial } from '../../js/illustrated-art.js';
import { cropMarkup } from '../../js/production-assets.js';
import { decorateNotebook } from '../../js/production-ui.js';

decorateNotebook();
for(const [id,name,x] of [['water','water',76],['soil','soil',396],['shrine','shrine',718]]){
  decorateSpecial(document.querySelector('[data-special="'+id+'"]'),name,x,88,204,220);
}
const ship=document.querySelector('[data-ship]');
for(const part of [...ship.children])part.classList.add('edition-hidden-art');
// Exact masked ship source; separate actual cloud layer and existing state.
// The original family, map, origins and action lifecycle are unchanged.
ship.insertAdjacentHTML('beforeend',
  cropMarkup('scenery','smoke',{x:684,y:94,width:79,height:59,className:'production-ship-smoke'})+
  spriteMarkup('ship',{x:420,y:94,width:468,height:196}));
ship.insertAdjacentHTML('beforebegin','<g aria-hidden="true" class="production-maritime-decoration">'+
  cropMarkup('scenery','birds',{x:58,y:115,width:126,height:109})+
  cropMarkup('scenery','greenery',{x:239,y:211,width:130,height:82})+'</g>');
for(const [i,name] of ['wheel','lever','horn'].entries()){
  replaceSvgArt(document.querySelector('[data-gun="gun-'+(i+1)+'"] svg'),name);
}
await import('../../new-version/game.js');
