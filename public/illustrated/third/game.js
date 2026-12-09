import { replaceSvgArt } from '../../js/illustrated-art.js';
import { decorateNotebook } from '../../js/production-ui.js';
await import('../../third-version/game.js');
decorateNotebook();

// Match the generated artwork only to existing objects. Unmatched/ambiguous
// elements keep their canonical artwork instead of inventing new identities.
const objects={ring:'keyring',shrine:'box',vials:'vials',pilot:'pilot'};
const panels={window:'square',round:'round',boat:'boat',wheels:'wheels',tracked:'tracked',family:'figures',wing:'wing',rotor:'rotor'};
for(const [selector,skins] of [['object',objects],['panel',panels]]){
  for(const [id,name] of Object.entries(skins)){
    const svg=document.querySelector('[data-'+selector+'="'+id+'"] svg');
    if(!svg)throw new Error('Missing illustrated '+selector+': '+id);
    replaceSvgArt(svg,name);
  }
}
// The original controller clones each lower panel SVG for its effect; the
// same sticker and local animated parts are therefore used during actions.
