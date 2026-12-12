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
 if(id==='soil'){
  // Enhance the existing sprout, inside its original stationary pivot.
  const sprout=card.querySelector('.sea-sprout');
  sprout.insertAdjacentHTML('beforeend','<g data-sprout-color aria-hidden="true" pointer-events="none"><path d="M-20-15Q-11-18-3-12M3-24Q11-33 20-31" fill="none" stroke="#eaf7bd" stroke-width="1.5" stroke-linecap="round"/><g class="playful-leaf-dew"><ellipse cx="-13" cy="-16" rx="3.1" ry="2.2" fill="#bdf1e8" stroke="#5b9e8d" stroke-width=".6"/><ellipse cx="-14" cy="-17" rx=".9" ry=".7" fill="#fff"/><ellipse cx="14" cy="-30" rx="2.5" ry="1.7" fill="#d2f6ec" stroke="#5b9e8d" stroke-width=".6"/><path d="M13-31h1" stroke="#fff" stroke-width="1.2" stroke-linecap="round"/></g></g>');
 }
 if(id==='water'){
  const glass=card.querySelector('[data-sea-vector="water"]');
  glass.insertAdjacentHTML('beforeend','<g data-glass-condensation aria-hidden="true" pointer-events="none">'+[[36,33,1],[63,36,.85],[58,52,.65],[41,62,.7]].map(([x,y,s],i)=>'<g transform="translate('+x+' '+y+') scale('+s+')"><g class="storybook-glass-drop" style="animation-delay:'+(-i*710)+'ms"><path d="M0-4Q-4 1-3 3Q0 6 3 3Q4 1 0-4Z" fill="#eaffff" fill-opacity=".72" stroke="#66a9bd" stroke-width=".65"/><path d="M-1-1L-2 1" stroke="#fff" stroke-width=".9" stroke-linecap="round"/></g></g>').join('')+'</g>');
 }
}
const ship=root.querySelector('[data-ship]');
ship.innerHTML=shipMarkup();
// Add local glass reflections in the already placed ship illustration.
const shipArt=ship.querySelector('[data-sea-vector="ship"]');
shipArt.insertAdjacentHTML('beforeend','<g data-cabin-reflections aria-hidden="true" pointer-events="none" fill="none" stroke="#fff8d8" stroke-linecap="round" stroke-width="1.3">'+[88,148,208,268,328,388].map((x,i)=>'<g transform="translate('+x+' 128)"><path class="storybook-porthole-light" style="animation-delay:'+(-i*480)+'ms" d="M-5 1L1-5M-2 5L5-2"/><path d="M-8 9Q0 14 8 9" stroke="#fae7ad" stroke-opacity=".7"/></g>').join('')+'<path d="M55 81H113M352 81H413" stroke="#fff5c8" stroke-width="1.7" stroke-opacity=".8"/></g>');
// Hand-painted decorative stripes on the existing hull, independent of actions.
shipArt.insertAdjacentHTML('beforeend','<g data-ship-paint aria-hidden="true" pointer-events="none"><path d="M30 112H438" fill="none" stroke="#f4d57d" stroke-width="2" stroke-linecap="round"/><g class="playful-hull-beads">'+[118,178,238,298,358].map((x,i)=>'<g transform="translate('+x+' 112)"><path d="M0-3L3 0L0 3L-3 0Z" fill="'+['#f5c68b','#d4e9bf','#b9e8ef','#f5c8ca','#f5d88b'][i]+'" stroke="#fdf2d2" stroke-width=".8"/></g>').join('')+'</g></g>');
// Small curved pastel reflections on the existing smoke and wake, with
// independent inner opacity motion. No action-dependent reward or effect.
const smoke=shipArt.querySelector('.production-ship-smoke');
smoke.insertAdjacentHTML('beforeend','<g data-smoke-lining aria-hidden="true" pointer-events="none">'+[[326,20,7],[340,15,9],[356,12,10],[371,10,7]].map(([x,y,r],i)=>'<g transform="translate('+x+' '+y+')"><g class="storybook-smoke-light" style="animation-delay:'+(-i*580)+'ms"><path d="M'+(-r*.57)+' '+(-r*.1)+'Q'+(-r*.35)+' '+(-r*.7)+' '+(r*.24)+' '+(-r*.58)+'" fill="none" stroke="#fffefa" stroke-width="2" stroke-linecap="round"/><circle cx="'+(r*.35)+'" cy="'+(r*.2)+'" r="'+(r*.18)+'" fill="#dbeaf2"/></g></g>').join('')+'</g>');
shipArt.insertAdjacentHTML('beforeend','<g data-painted-wake aria-hidden="true" pointer-events="none">'+[[48,176,24],[112,183,28],[319,180,30],[394,185,24]].map(([x,y,w],i)=>'<g transform="translate('+x+' '+y+')"><g class="storybook-wake-ribbon" style="animation-delay:'+(-i*670)+'ms"><path d="M'+(-w/2)+' 0Q0-5 '+w/2+' 0" fill="none" stroke="#c7ecf7" stroke-width="2.2" stroke-linecap="round"/><path d="M-5 4Q0 2 5 4" fill="none" stroke="#fff9d8" stroke-width="1.5" stroke-linecap="round"/></g></g>').join('')+'</g>');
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
 // Keep eye reflections in the existing blink group and face pivot.
 for(const eye of face.querySelectorAll('circle.family-eye')){
  const cx=Number(eye.getAttribute('cx')),cy=Number(eye.getAttribute('cy'));
  if(!Number.isFinite(cx)||!Number.isFinite(cy))continue;
  const glint=document.createElementNS('http://www.w3.org/2000/svg','circle');
  glint.setAttribute('cx',String(cx-.65));glint.setAttribute('cy',String(cy-.75));glint.setAttribute('r','.65');
  glint.setAttribute('fill','#fff9ec');glint.setAttribute('stroke','none');glint.setAttribute('pointer-events','none');
  glint.setAttribute('aria-hidden','true');glint.setAttribute('data-family-eye-shine','');
  eye.after(glint);
 }
 person.insertAdjacentHTML('afterbegin','<ellipse class="sea-family-shadow" cx="0" cy="74" rx="24" ry="5" fill="#466973" fill-opacity=".2" stroke="none"/>');
 // Tiny textile motifs differ by figure without changing silhouettes.
 const motif=['M-13 30l4-3 4 3-4 3Z','M-14 28h9m-9 5h9','M-13 28l3 5 3-5'][i%3];
 person.querySelector('.family-body').insertAdjacentHTML('afterend','<g data-family-textile aria-hidden="true" pointer-events="none"><path class="handmade-textile" d="'+motif+'" fill="none" stroke="#fff8d9" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" style="animation-delay:'+(-i*420)+'ms"/><path d="M-15 44Q0 50 15 44" fill="none" stroke="#fff5da" stroke-opacity=".62" stroke-width="1.2"/></g>');
 person.insertAdjacentHTML('beforeend','<g class="sea-family-outfit" aria-hidden="true" pointer-events="none"><path d="M7 29H14V36L10.5 39L7 36Z" fill="#fff5d5" fill-opacity=".65" stroke="#fff4dd" stroke-width="1"/><path d="M-14 40L-13 44M14 40L13 44" stroke="#fff9ed" stroke-opacity=".65" stroke-width="1.5" fill="none"/></g>');
}
await import('../../new-version/game.js');
