import { productionCatalog, getCell, cropMarkup, viewportStyle } from './production-assets.js';

export const artworkNames = Object.freeze([
  'ring','marker','ribbon','banner','square','vehicle',
  'rocket','glider','light','flower','water','soil',
  'shrine','wheel','lever','horn','keyring','box',
  'vials','pilot','wheels','tracked','round','wing',
  'boat','family','rotor','ship','figures','portrait'
]);

const stickerNames=new Set(['ring','marker','ribbon','banner','square','vehicle','rocket','glider','light','flower','wheel','lever','horn']);
const decorativeRotors=new Set(['ring','flower','wheel']);
function artworkSource(name) {
  if(name==='portrait')return ['scenery','guide'];
  if(name==='family')return ['objects','figures'];
  if(stickerNames.has(name))return ['stickers',name];
  return ['objects',name];
}

// The actual extracted part pixels are removed from the base image. Each
// replacement part has a symmetric, transparent canvas around its own pivot.
// Unlike the old arbitrary image circles, no neighboring background rotates.
function partMarkup(part) {
  return '<svg class="edition-part-window" data-production-part="'+part.name+'" x="'+part.x+'" y="'+part.y+'" width="'+part.w+'" height="'+part.h+'" viewBox="0 0 '+part.w+' '+part.h+'" style="'+viewportStyle(part.w,part.h,'visible')+'" aria-hidden="true"><g class="edition-part-turn" data-motion-kind="'+part.kind+'">'+cropMarkup('parts',part.name,{width:part.w,height:part.h})+'</g></svg>';
}
function decoration(name,w,h) {
  const stars='<g class="edition-glints production-light" aria-hidden="true"><path d="M'+(w*.82)+' '+(h*.10)+'l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z"/><path class="edition-glint-delay" d="M'+(w*.15)+' '+(h*.78)+'l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5Z"/></g>';
  const overlay = name==='water' ? ['bubbles','production-bubbles',w*.64,h*.02,w*.34,h*.50]
    : name==='soil' ? ['sprout','production-sprout',w*.35,0,w*.32,h*.50]
    : name==='shrine' ? ['shrine-trim','production-warm-trim',w*.06,h*.77,w*.88,h*.22] : null;
  return stars+(overlay?'<g class="'+overlay[1]+'" aria-hidden="true">'+cropMarkup('scenery',overlay[0],{x:overlay[2],y:overlay[3],width:overlay[4],height:overlay[5]})+'</g>':'');
}
export function spriteMarkup(name,{x=0,y=0,width=80,height=80,animate=true}={}) {
  if(!artworkNames.includes(name))throw new Error('Unknown illustrated object: '+name);
  const [group,asset]=artworkSource(name);
  const cell=getCell(group,asset);
  let base=cropMarkup(group,asset,{width:cell.w,height:cell.h});
  // These are actual whole decorative rotating ornaments (not moving
  // placement groups, selection markers or flight transforms).
  if(animate&&decorativeRotors.has(name))base='<svg class="edition-part-window" data-production-part="'+name+'-ornament" viewBox="0 0 '+cell.w+' '+cell.h+'" width="'+cell.w+'" height="'+cell.h+'" style="'+viewportStyle(cell.w,cell.h,'visible')+'"><g class="edition-part-turn">'+base+'</g></svg>';
  const parts=(productionCatalog.rigs[name]||[]).map(partMarkup).join('');
  return '<svg class="edition-sprite" data-illustration="'+name+'" data-art-resolution="'+cell.w+'x'+cell.h+'" x="'+x+'" y="'+y+'" width="'+width+'" height="'+height+'" viewBox="0 0 '+cell.w+' '+cell.h+'" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false" style="'+viewportStyle(width,height)+'">'+base+parts+(animate?decoration(name,cell.w,cell.h):'')+'</svg>';
}
export function replaceSvgArt(svg,name) {
  const box=svg.viewBox.baseVal;
  if(!box.width||!box.height)throw new Error('Illustrated control has no SVG viewBox');
  svg.innerHTML='<g class="art edition-image-art">'+spriteMarkup(name,{x:box.x,y:box.y,width:box.width,height:box.height})+'</g>';
}
export function decorateSpecial(group,name,x,y,width,height) {
  const art=[...group.children].filter(node=>!node.matches('.hit,text'));
  for(const node of art)node.classList.add('edition-hidden-art');
  // Insert before the real Persian label so artwork cannot cover it.
  const label=group.querySelector('text');
  const markup=spriteMarkup(name,{x,y,width,height});
  if(label&&label.parentElement===group)label.insertAdjacentHTML('beforebegin',markup);
  else group.insertAdjacentHTML('beforeend',markup);
}
