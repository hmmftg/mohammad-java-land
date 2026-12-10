import {workshopDefs,workshopMarkup,workshopIds} from './workshop-svg.js';
import {decorateNotebook} from '../../js/production-ui.js';
await import('../../third-version/game.js');
decorateNotebook();
const root=document.querySelector('[data-third-game]');
const defs=document.createElementNS('http://www.w3.org/2000/svg','svg');
defs.setAttribute('width','0');defs.setAttribute('height','0');defs.setAttribute('class','workshop-definitions');
defs.setAttribute('aria-hidden','true');defs.setAttribute('focusable','false');defs.innerHTML=workshopDefs();root.prepend(defs);
const controls=[...root.querySelectorAll('[data-object],[data-panel]')];
const ids=controls.map(el=>el.dataset.object||el.dataset.panel).concat('penguin');
if(ids.length!==workshopIds.length||ids.some(id=>!workshopIds.includes(id)))throw Error('Third drawing artwork does not match canonical controls');
for(const el of [...controls,root.querySelector('.penguin')]){
 const id=el.dataset.object||el.dataset.panel||'penguin';
 const svg=el.querySelector('svg');
 svg.setAttribute('viewBox','0 0 160 108');
 svg.innerHTML=workshopMarkup(id);
}
// The existing controller clones the panel SVG for its local display effect.
// Reuse exactly the same geometry; keep the original selection and timing.
