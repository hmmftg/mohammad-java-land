import { equipmentDefinitions } from '../../js/equipment.js';
import { spriteMarkup } from '../../js/illustrated-art.js';
import { cropMarkup } from '../../js/production-assets.js';
import { decorateNotebook } from '../../js/production-ui.js';

const skins=['ring','marker','ribbon','flower','vehicle','rocket','square','glider','banner','light'];
if (equipmentDefinitions.length!==skins.length) throw new Error('Illustrated tool mapping requires review');
equipmentDefinitions.forEach((tool,index)=>{
  tool.art=spriteMarkup(skins[index],{x:3,y:3,width:tool.width-2,height:80});
});
await import('../../js/game.js');
decorateNotebook();

// Non-interactive source artwork sits behind the original map. The original
// target shapes, flags, selection marker, flight origin and controller remain.
const upper=document.querySelector('.upper-page-content');
const landscape='<g class="edition-landscape" aria-hidden="true" pointer-events="none">'+
  '<defs><linearGradient id="production-sky" x2="0" y2="1"><stop stop-color="#b3ddeb"/><stop offset="1" stop-color="#f8efd2"/></linearGradient><linearGradient id="production-grass" x2="0" y2="1"><stop stop-color="#c5e696"/><stop offset="1" stop-color="#72ae69"/></linearGradient><linearGradient id="production-sea" x2="0" y2="1"><stop stop-color="#6ac3dd"/><stop offset="1" stop-color="#267fae"/></linearGradient></defs>'+
  '<path d="M15 44H985V520H15Z" fill="url(#production-sky)"/>'+
  '<path d="M15 181L117 75L187 150L271 65L370 179L450 96L555 188L632 90L735 176L835 63L985 177V263H15Z" fill="#8fa9c8" stroke="#647caa" stroke-width="4"/>'+
  '<path d="M83 112L117 75L148 110L133 104L120 119L105 105ZM235 105L271 65L302 104L279 95L267 112L253 100ZM803 101L835 63L876 113L847 99L834 114L820 101Z" fill="#fffdf3"/>'+
  '<path d="M15 220Q135 177 256 211T481 221T710 205T985 221V520H15Z" fill="url(#production-grass)"/>'+
  '<path d="M15 466Q137 422 256 466T495 473T743 452T985 463V520H15Z" fill="url(#production-sea)" stroke="#4c91b4" stroke-width="4"/>'+
  '<g fill="none" stroke="#eaf9f6" stroke-width="4" stroke-linecap="round">'+[32,180,328,476,624,772,875].map(x=>'<path d="M'+x+' 491q22-10 44 0t44 0"/>').join('')+'</g>'+
  [
    ['forest-left',28,235,128,126],['forest-center',470,188,115,112],
    ['forest-right',860,183,116,130],['tree-cluster',533,348,110,110],
    ['tree-cluster',854,349,110,110],['lighthouse',79,349,70,126],
    ['harbour',146,444,94,74],['village',553,286,90,74],['boat',815,448,118,78]
  ].map(([name,x,y,width,height])=>cropMarkup('scenery',name,{x,y,width,height})).join('')+'</g>';
upper.insertAdjacentHTML('afterbegin',landscape);
for(const id of ['character-lower','upper-character']){
  const character=document.querySelector('[data-source-id="'+id+'"]');
  if(character)character.innerHTML=spriteMarkup('portrait',{x:14,y:44,width:100,height:105,animate:false});
}
