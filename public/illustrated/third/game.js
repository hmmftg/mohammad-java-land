import {workshopDefs,workshopMarkup,workshopIds} from './workshop-svg.js';
import {characterPaintDefs,enrichWorkshopPerson,enrichWorkshopPenguin} from './character-art.js';
import {materialPaintDefs,enrichWorkshopMaterial} from './material-art.js';
import {winterPaintDefs,paintPenguinDiorama} from './penguin-diorama.js';
import {installPenguinBehavior} from './penguin-behavior.js';
import {installTravelingStage} from './traveling-stage.js';
import {decorateNotebook} from '../../js/production-ui.js';
await import('../../third-version/game.js');
decorateNotebook();
const root=document.querySelector('[data-third-game]');
const defs=document.createElementNS('http://www.w3.org/2000/svg','svg');
defs.setAttribute('width','0');defs.setAttribute('height','0');defs.setAttribute('class','workshop-definitions');
defs.setAttribute('aria-hidden','true');defs.setAttribute('focusable','false');defs.innerHTML=workshopDefs().replace('</defs>',characterPaintDefs()+materialPaintDefs()+winterPaintDefs()+'</defs>');root.prepend(defs);
const controls=[...root.querySelectorAll('[data-object],[data-panel]')];
const ids=controls.map(el=>el.dataset.object||el.dataset.panel).concat('penguin');
if(ids.length!==workshopIds.length||ids.some(id=>!workshopIds.includes(id)))throw Error('Third drawing artwork does not match canonical controls');
for(const el of [...controls,root.querySelector('.penguin')]){
 const id=el.dataset.object||el.dataset.panel||'penguin';
 const svg=el.querySelector('svg');
 svg.setAttribute('viewBox','0 0 160 108');
 const displayLight=['window','round','vials','tile','ring','shrine'].includes(id)?'<g data-workshop-light aria-hidden="true" pointer-events="none"><ellipse cx="80" cy="90" rx="58" ry="12" fill="url(#g3-workshop-light)" opacity=".55"/><g class="workshop-light-dots" style="transform-box:fill-box;transform-origin:center">'+[[25,22],[134,17],[138,70]].map(([x,y])=>'<path d="M'+(x-3)+' '+y+'h6M'+x+' '+(y-3)+'v6" stroke="#e6c376" stroke-width="1.5" stroke-linecap="round"/>').join('')+'</g></g>':'';
 // The illustrated objects sit on a subtle printed display platform.
 // The existing controller clones this exact SVG including its decoration.
 const platform=id==='penguin'?'':'<g data-display-platform aria-hidden="true" pointer-events="none"><ellipse cx="80" cy="96" rx="60" ry="6" fill="#c6ad8540"/><path d="M27 92Q80 86 133 92V96Q80 104 27 96Z" fill="#e7d5b5" stroke="#c4aa80" stroke-width="1"/><ellipse cx="80" cy="92" rx="53" ry="5" fill="#f8e9ca" stroke="#d4b992" stroke-width="1"/><g class="storybook-platform-light" fill="none" stroke="#fffaf0" stroke-width="1.4" stroke-linecap="round"><path d="M38 92Q52 89 66 90M94 90Q109 89 122 92"/></g></g>';
 svg.innerHTML=platform+displayLight+(id==='penguin'?'<g data-workshop-detail aria-hidden="true" pointer-events="none"><ellipse cx="80" cy="99" rx="52" ry="5" fill="#c6e8ed"/><path d="M22 84L38 79 46 86 31 90Z M116 90L129 84 141 88 132 95Z" fill="#d9f1f3" stroke="#a9d2db" stroke-width="1"/><g data-ice-polish aria-hidden="true" pointer-events="none"><path d="M26 84L38 81 42 85M119 90L129 86 137 88M36 99Q80 102 124 99" stroke="#fff" stroke-width="1.4" fill="none" stroke-linecap="round"/><g class="notebook-ice-light" fill="none" stroke="#f5ffff" stroke-width="1.7" stroke-linecap="round"><path d="M30 86H36M124 92H131M45 99H57M104 99H116"/><path d="M31 70V76M28 73H34M134 72V78M131 75H137" stroke="#9bd1e0"/></g></g>'+[[26,33],[134,28],[21,61],[140,59]].map(([x,y],i)=>'<g transform="translate('+x+' '+y+')"><path class="workshop-snow" style="animation-delay:'+(-i*300)+'ms" d="M0-5V5M-4-3L4 3M-4 3L4-3" stroke="#85c3d4" stroke-width="1.3" stroke-linecap="round"/></g>').join('')+'</g>':'')+workshopMarkup(id);
 // Tiny painted eye reflections and shirt stitching on the seven existing
 // people. Preserve every original face, blink pivot, garment and limb.
 for(const [i,face] of [...svg.querySelectorAll('.workshop-person-face')].entries()){
  const eyes=face.querySelector('.workshop-person-eyes');
  eyes.insertAdjacentHTML('beforeend','<g data-workshop-eye-glints aria-hidden="true" pointer-events="none" fill="#fffdf3"><circle cx="-5.25" cy="-16.5" r=".55"/><circle cx="4.35" cy="-16.5" r=".55"/></g>');
  const color=['#f8e3ac','#e9f4d0','#f5d0c3','#d8eaf5'][i%4];
  face.parentElement.insertAdjacentHTML('beforeend','<g data-workshop-shirt-detail aria-hidden="true" pointer-events="none"><path d="M-12 15Q-7 18-3 17M3 17Q7 18 12 15" fill="none" stroke="#fff4d5" stroke-width=".85" stroke-linecap="round" stroke-dasharray="1.5 1.7"/><g class="workshop-pocket-shine" style="animation-delay:'+(-i*510)+'ms"><path d="M7.8 7H11.2V10L9.5 11.6L7.8 10Z" fill="'+color+'" stroke="#b49b73" stroke-width=".35"/><path d="M8.2 7.6H10.7" fill="none" stroke="#fffdf3" stroke-width=".65" stroke-linecap="round"/></g></g>');
 }
 // Paint richer faces and clothing after the original local art and Phase 51 details.
 for(const [i,face] of [...svg.querySelectorAll('.workshop-person-face')].entries())enrichWorkshopPerson(face,id,i);
 // Colorful glass bubbles inside the two existing illustrated jars.
 if(id==='vials'){
  for(const [j,bubble] of [...svg.querySelectorAll('.workshop-bubble')].entries()){
   bubble.insertAdjacentHTML('afterend','<g data-jar-bubbles aria-hidden="true" pointer-events="none">'+[[-9,61,2.4],[0,59,1.8],[11,64,2.1]].map(([x,y,r],i)=>
    '<g transform="translate('+x+' '+y+')"><g class="workshop-joy-bubble" style="animation-delay:'+(-(j*3+i)*410)+'ms"><circle r="'+r+'" fill="'+(j?'#d9faff':'#fff0b6')+'" fill-opacity=".72" stroke="#fff9e7" stroke-width=".6"/><circle cx="'+(-r*.3)+'" cy="'+(-r*.4)+'" r=".65" fill="#fff"/></g></g>').join('')+'</g>');
  }
 }
 // Decorate the existing window inside its frame; preserve exact clone parity.
 if(id==='window'){
  const art=svg.querySelector('[data-workshop-art]');
  art.insertAdjacentHTML('beforeend','<g data-workshop-window-detail aria-hidden="true" pointer-events="none"><g fill="#e9b7a3" stroke="#b37c68" stroke-width=".6"><path d="M56 16H76Q73 25 56 34Z"/><path d="M104 16H84Q87 25 104 34Z"/></g><path d="M56 17H104" stroke="#fff0cb" stroke-width="1.3"/>'+[[65,62],[94,72]].map(([x,y],i)=>'<g transform="translate('+x+' '+y+')"><g class="workshop-window-shimmer" style="animation-delay:'+(-i*850)+'ms"><path d="M0-5L1-1 5 0 1 1 0 5-1 1-5 0-1-1Z" fill="#fff6ce" stroke="#9fc6d7" stroke-width=".65"/><circle cx="5" cy="-4" r="1" fill="#fff"/></g></g>').join('')+'</g>');
 }
 enrichWorkshopMaterial(svg.querySelector('[data-workshop-art]'),id);
 if(id!=='penguin'&&el.matches('[data-object]')){
  // The selection cue is part of the five harmless upper workshop objects.
  // Never add it to cloned lower panels or conflict-related controls.
  svg.insertAdjacentHTML('beforeend','<g data-workshop-selection-sparks aria-hidden="true" pointer-events="none">'+[[15,20],[145,20],[20,79],[140,79]].map(([x,y],i)=>'<g transform="translate('+x+' '+y+')"><g class="playful-selection-star" style="animation-delay:'+(i*45)+'ms"><path d="M0-7L2-2 7 0 2 2 0 7-2 2-7 0-2-2Z" fill="'+['#e3af54','#88c0d0','#d3a9d8','#a7c87f'][i]+'" stroke="#fff9dc" stroke-width="1.2"/></g></g>').join('')+'</g>');
 }
 if(id==='penguin'){
  // Work inside the existing scarf pivot, never the character placement.
  // Keep the new expression layer independent of the existing blinking eyes.
  const eyes=svg.querySelector('.workshop-eyes');
  eyes.insertAdjacentHTML('afterend','<g data-penguin-expression aria-hidden="true" pointer-events="none"><g class="storybook-penguin-blush"><ellipse cx="64" cy="39" rx="4" ry="2.2" fill="#f3b3a5" fill-opacity=".75"/><ellipse cx="96" cy="39" rx="4" ry="2.2" fill="#f3b3a5" fill-opacity=".75"/></g><path d="M63 18Q70 12 77 13" fill="none" stroke="#b8d5df" stroke-width="1.6" stroke-linecap="round"/></g>');
  eyes.insertAdjacentHTML('beforeend','<g data-penguin-eye-shine aria-hidden="true" pointer-events="none" fill="#fffaf0"><circle cx="71.2" cy="30.9" r="1"/><circle cx="87.2" cy="30.9" r="1"/></g>');
  // Decorate the four existing snow crystals; spin the inner artwork only.
  for(const [i,snow] of [...svg.querySelectorAll('.workshop-snow')].entries()){
   const spin=document.createElementNS('http://www.w3.org/2000/svg','g');
   spin.setAttribute('class','playful-snow-twirl');
   spin.setAttribute('data-snow-crystal','');
   spin.setAttribute('aria-hidden','true');
   spin.setAttribute('pointer-events','none');
   spin.style.animationDelay=(-i*1100)+'ms';
   snow.before(spin);spin.append(snow);
   spin.insertAdjacentHTML('beforeend','<circle r="2" fill="#e1faff" stroke="#85c3d4" stroke-width=".7"/><path d="M0-3L-2-4M0-3L2-4M0 3L-2 4M0 3L2 4" fill="none" stroke="#85c3d4" stroke-width=".8" stroke-linecap="round"/>');
  }
  // Small floating snow-dust accents around the existing ice and snow art.
  // Never attach them to a selectable object or cloned panel.
  svg.querySelector('[data-workshop-detail]').insertAdjacentHTML('beforeend','<g data-penguin-frost-dust aria-hidden="true" pointer-events="none">'+[[15,46,2.6],[37,22,2],[125,17,2.5],[150,43,2.2],[15,75,1.9],[146,78,2.4]].map(([x,y,r],i)=>'<g transform="translate('+x+' '+y+')"><g class="storybook-frost-mote" style="animation-delay:'+(-i*560)+'ms"><circle r="'+r+'" fill="'+['#d5f5f8','#fff5d8','#e0e0f6'][i%3]+'" stroke="#a3cbd6" stroke-width=".6"/><path d="M-1 0H1M0-1V1" stroke="#fff" stroke-width=".7" stroke-linecap="round"/></g></g>').join('')+'</g>');
  // A soft neutral sticker glow sits on the existing scarf, not on a control.
  eyes.closest('[data-workshop-art]').insertAdjacentHTML('beforeend','<g data-penguin-scarf-pin aria-hidden="true" pointer-events="none" transform="translate(80 58)"><circle r="5.2" fill="#f1ca71" stroke="#b7834b" stroke-width=".8"/><g class="playful-pin-light"><path d="M0-3L.9-.9 3 0 .9.9 0 3-.9.9-3 0-.9-.9Z" fill="#fffbe0"/></g></g>');
  // Tilt just the original head, eye patches, eyes, cheeks and beak.
  // Keep the scarf, pin, flippers, shadow and whole character fixed.
  const character=eyes.parentElement;
  const siblings=[...character.children],index=siblings.indexOf(eyes);
  const headParts=siblings.slice(index-3,index+3);
  const outer=document.createElementNS('http://www.w3.org/2000/svg','g');
  const head=document.createElementNS('http://www.w3.org/2000/svg','g');
  outer.setAttribute('data-penguin-head','');
  outer.setAttribute('aria-hidden','true');
  outer.setAttribute('pointer-events','none');
  head.setAttribute('class','storybook-head-tilt');
  character.insertBefore(outer,headParts[0]);
  outer.append(head);head.append(...headParts);
  // Offset the original flippers so the penguin waves one at a time.
  for(const [i,flipper] of [...character.querySelectorAll('.workshop-limb')].entries()){
   flipper.setAttribute('data-penguin-wave','');
   flipper.style.setProperty('--penguin-wave-delay',i?'-2.4s':'0s');
  }
  // A soft breathing motion is isolated to the original cream belly.
  // Head, feet, flippers, shadow, scarf and body silhouette stay in place.
  const belly=character.querySelector('ellipse[cx="80"][cy="68"][rx="22"][ry="25"]');
  if(!belly)throw Error('Missing original penguin belly');
  const bellyFrame=document.createElementNS('http://www.w3.org/2000/svg','g');
  const breath=document.createElementNS('http://www.w3.org/2000/svg','g');
  bellyFrame.setAttribute('data-penguin-belly','');
  bellyFrame.setAttribute('aria-hidden','true');
  bellyFrame.setAttribute('pointer-events','none');
  breath.setAttribute('class','workshop-penguin-breath');
  belly.before(bellyFrame);bellyFrame.append(breath);breath.append(belly);
  breath.insertAdjacentHTML('beforeend','<g data-penguin-feather-texture fill="none" stroke-linecap="round"><path d="M65 70Q63 80 70 86" stroke="#e9dcc0" stroke-width="1.7"/><path d="M71 74Q74 78 77 74M83 74Q86 78 89 74M77 82Q80 86 83 82" stroke="#e7d8be" stroke-width="1.2"/><path d="M65 65Q65 62 68 60" stroke="#fffdf7" stroke-width="1.7"/></g>');
  // Small reflections on the two original golden feet, no new body parts.
  character.insertAdjacentHTML('beforeend','<g data-penguin-foot-shine aria-hidden="true" pointer-events="none"><path d="M59 91.8H68M88 91.8H97" fill="none" stroke="#fff2b6" stroke-width="1.4" stroke-linecap="round"/></g>');
  const scarf=svg.querySelector('.workshop-scarf');
  scarf.insertAdjacentHTML('beforeend','<g data-scarf-stitch aria-hidden="true" pointer-events="none"><path class="handmade-knit" d="M-2 4l4 2-4 2 4 2-4 2 4 2" fill="none" stroke="#fff1d2" stroke-width="1.25" stroke-linejoin="round" stroke-linecap="round"/><path d="M-5 23v3M-1 24v3M3 24v3" fill="none" stroke="#ca7565" stroke-width="1.1" stroke-linecap="round"/></g>');
  enrichWorkshopPenguin(character,eyes,head,breath,scarf);
  paintPenguinDiorama(svg);
  installPenguinBehavior(svg);
 }
}
// The existing controller clones the panel SVG for its local display effect.
// Reuse exactly the same geometry; keep the original selection and timing.

// Pause only the new idle expression cycle outside the actual viewport
// (including clipping by the lower card scroll area). The attribute lives
// on the original control, never in the cloned SVG artwork.
const expressionVisibility=new IntersectionObserver(entries=>{
 for(const entry of entries)entry.target.toggleAttribute('data-expression-outside',!entry.isIntersecting);
});
for(const card of controls.filter(el=>el.querySelector('[data-expression-rig]'))){
 card.setAttribute('data-expression-outside','');
 expressionVisibility.observe(card);
}
installTravelingStage(root);
