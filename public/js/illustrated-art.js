// Artwork is cropped from the generated concept sticker sheet, not redrawn.
// Each WebP row is 480x80; each cell is an 80x80 illustrated sticker.
export const artworkNames = Object.freeze([
  'ring','marker','ribbon','banner','square','vehicle',
  'rocket','glider','light','flower','water','soil',
  'shrine','wheel','lever','horn','keyring','box',
  'vials','pilot','wheels','tracked','round','wing',
  'boat','family','rotor','ship','figures','portrait'
]);
const cellSize = 80;
const artwork = new Map(artworkNames.map((name,index) => [name,{row:Math.floor(index/6),col:index%6}]));
const parts = Object.freeze({
  ring:[[41,42,32]], marker:[[40,39,31]], flower:[[40,40,31]],
  vehicle:[[30,57,5],[41,56,5],[52,55,5],[63,54,5]],
  wheel:[[40,40,30]], keyring:[[40,14,9]],
  pilot:[[19,50,8]], wheels:[[18,51,5],[35,51,5],[57,51,5],[69,51,5]],
  tracked:[[29,51,5],[40,51,5],[50,51,5],[60,51,5],[69,51,5]],
  round:[[40,31,26]], rotor:[[40,40,29]]
});
const image = (asset,x=0,y=0) => {
  const href = new URL('../assets/illustrated/row-'+asset.row+'.webp', import.meta.url).href;
  return '<image href="'+href+'" x="'+(-asset.col*cellSize+x)+'" y="'+y+'" width="480" height="80" preserveAspectRatio="none" />';
};
function viewportStyle(width,height) {
  // Existing game CSS targets descendant SVG elements. Keep nested SVG crop
  // dimensions explicit, preventing the toolbar/label rules from resizing them.
  return 'width:'+width+'px;height:'+height+'px;max-width:none;max-height:none;min-height:0;padding:0;overflow:hidden;pointer-events:none;filter:none';
}
function localPart(asset,[cx,cy,r]) {
  const size=2*r;
  return '<svg class="edition-part-window" x="'+(cx-r)+'" y="'+(cy-r)+'" width="'+size+'" height="'+size+'" viewBox="0 0 '+size+' '+size+'" style="'+viewportStyle(size,size)+';clip-path:circle(48% at center)" aria-hidden="true"><g class="edition-part-turn">'+image(asset,-cx+r,-cy+r)+'</g></svg>';
}
export function spriteMarkup(name,{x=0,y=0,width=80,height=80,animate=true}={}) {
  const asset=artwork.get(name);
  if(!asset)throw new Error('Unknown illustrated object: '+name);
  const local=animate?(parts[name]||[]).map(part=>localPart(asset,part)).join(''):'';
  const accents=animate?'<g class="edition-glints" aria-hidden="true"><path d="M66 9l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z"/><path class="edition-glint-delay" d="M12 61l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5Z"/></g>':'';
  return '<svg class="edition-sprite" data-illustration="'+name+'" x="'+x+'" y="'+y+'" width="'+width+'" height="'+height+'" viewBox="0 0 80 80" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false" style="'+viewportStyle(width,height)+'">'+image(asset)+local+accents+'</svg>';
}
export function replaceSvgArt(svg,name) {
  const box=svg.viewBox.baseVal;
  if(!box.width||!box.height)throw new Error('Illustrated control has no SVG viewBox');
  svg.innerHTML='<g class="art edition-image-art">'+spriteMarkup(name,{x:box.x,y:box.y,width:box.width,height:box.height})+'</g>';
}
export function decorateSpecial(group,name,x,y,width,height) {
  // Keep the original SVG group, hit area, label, and all existing IDs.
  // Hide only the artwork so the group's geometry and listeners are retained.
  const art=[...group.children].filter(node=>!node.matches('.hit,text'));
  for(const node of art)node.classList.add('edition-hidden-art');
  group.insertAdjacentHTML('beforeend',spriteMarkup(name,{x,y,width,height}));
}
