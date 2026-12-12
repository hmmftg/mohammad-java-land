import {toolSvgDefs,toolSvgMarkup} from '../first/tool-svg.js';
import {seaDefs,specialMarkup,shipMarkup,shoreMarkup} from './maritime-svg.js';
import {decorateNotebook} from '../../js/production-ui.js';

decorateNotebook();
const root=document.querySelector('[data-new-game]');
// Shared paint servers are installed once, separate from fixed hit regions.
const defs=document.createElementNS('http://www.w3.org/2000/svg','svg');
defs.setAttribute('width','0');defs.setAttribute('height','0');defs.setAttribute('aria-hidden','true');
defs.setAttribute('focusable','false');defs.setAttribute('class','sea-definitions');
defs.innerHTML=toolSvgDefs()+'<defs>'+seaDefs()+'</defs>';root.prepend(defs);
for(const [id,x] of [['water',76],['soil',396],['shrine',718]]){
 const card=root.querySelector('[data-special="'+id+'"]');
 // Retain original hit and Persian label, remove only superseded artwork.
 for(const node of [...card.children])if(!node.matches('.hit,text'))node.remove();
 card.querySelector('text').insertAdjacentHTML('beforebegin',specialMarkup(id,x));
}
const ship=root.querySelector('[data-ship]');
ship.innerHTML=shipMarkup();
ship.insertAdjacentHTML('beforebegin',shoreMarkup());
// Three fictional display illustrations, no changes to the classic controller,
// its timing, existing symbolic effects, origins or selection rules.
// The shared controller reuses the native artwork from each control.
for(const [i,name] of ['quadcopter','delta','cartoon-rocket'].entries()){
 const button=root.querySelector('[data-gun="gun-'+(i+1)+'"]');
 const svg=button.querySelector('svg');
 svg.innerHTML='<g class="sea-control-art" transform="translate(2 1) scale(.9)">'+toolSvgMarkup(name)+'</g>';
}
// Preserve the eight original figures, their scales, and their placement.
// The face and outfit details are independent of the existing limb animation.
for(const [i,person] of [...root.querySelectorAll('[data-family] > g > g')].entries()){
 const face=document.createElementNS('http://www.w3.org/2000/svg','g');
 face.setAttribute('class','sea-family-face');
 face.style.animationDelay=(-i*370)+'ms';
 const parts=[...person.children].filter(el=>el.matches('.family-head,.family-hair,.family-eye,.family-smile,.paint-cheeks,.paint-hair-light'));
 person.insertBefore(face,parts[0]);face.append(...parts);
 person.insertAdjacentHTML('afterbegin','<ellipse class="sea-family-shadow" cx="0" cy="74" rx="24" ry="5" fill="#466973" fill-opacity=".2" stroke="none"/>');
 person.insertAdjacentHTML('beforeend','<g class="sea-family-outfit" aria-hidden="true" pointer-events="none"><path d="M7 29H14V36L10.5 39L7 36Z" fill="#fff5d5" fill-opacity=".65" stroke="#fff4dd" stroke-width="1"/><path d="M-14 40L-13 44M14 40L13 44" stroke="#fff9ed" stroke-opacity=".65" stroke-width="1.5" fill="none"/></g>');
}
await import('../../new-version/game.js');
