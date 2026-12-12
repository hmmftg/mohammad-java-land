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
 // A pointer-inert inner paper rim; the existing hit rect and text stay unchanged.
 const hit=card.querySelector('.hit'),left=Number(hit.getAttribute('x'));
 hit.insertAdjacentHTML('afterend','<g data-handmade-rim aria-hidden="true" pointer-events="none"><rect x="'+(left+12)+'" y="74" width="216" height="298" rx="17" fill="none" stroke="#fff9e6" stroke-width="2.5"/><g class="handmade-rim-light" stroke="#a8c9a8" stroke-width="3" stroke-linecap="round" fill="none"><path d="M'+(left+26)+' 92h17m-17 0v17M'+(left+214)+' 92h-17m17 0v17M'+(left+26)+' 354v-13M'+(left+214)+' 354v-13"/></g></g>');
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
 // Tiny textile motifs differ by figure without changing silhouettes.
 const motif=['M-13 30l4-3 4 3-4 3Z','M-14 28h9m-9 5h9','M-13 28l3 5 3-5'][i%3];
 person.querySelector('.family-body').insertAdjacentHTML('afterend','<g data-family-textile aria-hidden="true" pointer-events="none"><path class="handmade-textile" d="'+motif+'" fill="none" stroke="#fff8d9" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" style="animation-delay:'+(-i*420)+'ms"/><path d="M-15 44Q0 50 15 44" fill="none" stroke="#fff5da" stroke-opacity=".62" stroke-width="1.2"/></g>');
 person.insertAdjacentHTML('beforeend','<g class="sea-family-outfit" aria-hidden="true" pointer-events="none"><path d="M7 29H14V36L10.5 39L7 36Z" fill="#fff5d5" fill-opacity=".65" stroke="#fff4dd" stroke-width="1"/><path d="M-14 40L-13 44M14 40L13 44" stroke="#fff9ed" stroke-opacity=".65" stroke-width="1.5" fill="none"/></g>');
}
await import('../../new-version/game.js');
