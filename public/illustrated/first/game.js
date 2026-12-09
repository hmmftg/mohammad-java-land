import { equipmentDefinitions } from '../../js/equipment.js';
import { spriteMarkup } from '../../js/illustrated-art.js';

const skins=['ring','marker','ribbon','flower','vehicle','rocket','square','glider','banner','light'];
if (equipmentDefinitions.length!==skins.length) throw new Error('Illustrated tool mapping requires review');
// The same definition supplies the original toolbar and the original symbolic
// flight preview, so they share exactly the same artwork and destination logic.
equipmentDefinitions.forEach((tool,index)=>{
  tool.art=spriteMarkup(skins[index],{x:3,y:3,width:tool.width-2,height:80});
});
await import('../../js/game.js');

// Purely decorative landscape behind the original drawing. No new markers,
// regions, selectable targets or coordinate systems are introduced.
const upper=document.querySelector('.upper-page-content');
upper.insertAdjacentHTML('afterbegin','<g class="edition-landscape" aria-hidden="true" pointer-events="none">'+
  '<path d="M15 44H985V520H15Z" fill="#b9e6f4"/>'+
  '<path d="M15 181L117 75L187 150L271 65L370 179L450 96L555 188L632 90L735 176L835 63L985 177V263H15Z" fill="#8fa9c8" stroke="#647caa" stroke-width="4"/>'+
  '<path d="M83 112L117 75L148 110L133 104L120 119L105 105ZM235 105L271 65L302 104L279 95L267 112L253 100ZM803 101L835 63L876 113L847 99L834 114L820 101Z" fill="#fffdf3"/>'+
  '<path d="M15 220Q135 177 256 211T481 221T710 205T985 221V520H15Z" fill="#a5ce8b"/>'+
  '<path d="M15 470Q137 429 256 472T495 473T743 457T985 469V520H15Z" fill="#76becd" stroke="#4c91b4" stroke-width="4"/>'+
  '<g fill="none" stroke="#eaf9f6" stroke-width="5" stroke-linecap="round">'+[32,180,328,476,624,772,875].map(x=>'<path d="M'+x+' 491q22-10 44 0t44 0"/>').join('')+'</g>'+
  '<g fill="#4a9860" stroke="#396f50" stroke-width="3">'+[[65,280],[111,245],[934,250],[906,365],[88,397],[580,410],[851,430]].map(([x,y])=>'<path d="M'+x+' '+(y-33)+'l-17 36h10l-18 25h50l-17-25h10Z"/><path d="M'+x+' '+(y+28)+'v12" stroke="#8c6649" stroke-width="6"/>').join('')+'</g></g>');
const character=document.querySelector('[data-source-id="character-lower"]');
if(character){
  character.innerHTML=spriteMarkup('portrait',{x:14,y:44,width:100,height:105,animate:false});
}
