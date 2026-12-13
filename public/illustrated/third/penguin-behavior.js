// Six coordinated beats on a shared CSS timeline. No input, new actor,
// controller timer or movement of the original card or winter scenery.
export function installPenguinBehavior(svg){
 const art=svg.querySelector('[data-workshop-art="penguin"]');
 const head=art.querySelector('[data-penguin-head]');
 const eyes=head.querySelector('.workshop-eyes');
 const wings=[...art.querySelectorAll('[data-penguin-wave]')];
 const ns='http://www.w3.org/2000/svg';
 function wrap(nodes,part){
  if(!nodes.length||nodes.some(n=>!n))throw Error('Missing penguin '+part);
  const g=document.createElementNS(ns,'g');
  g.setAttribute('data-penguin-behavior',part);
  g.setAttribute('aria-hidden','true');g.setAttribute('pointer-events','none');
  nodes[0].before(g);g.append(...nodes);return g;
 }
 // Original shadow remains fixed on the ice. All inner legacy animation
 // groups and paint are retained, including the scarf and feet.
 const body=wrap([...art.children].slice(1),'body');
 body.setAttribute('data-penguin-story','');
 wrap([head],'head');
 wrap([eyes],'eyes');
 for(const [i,wing] of wings.entries())wrap([wing],i?'right':'left');
 // One illustrated flake is carried by the existing left flipper. Its
 // approach ends at the original painted flipper tip, so contact stays
 // aligned even while the older wave animation is moving.
 const anchor=document.createElementNS(ns,'g');
 anchor.setAttribute('transform','translate(-8 24)');
 anchor.setAttribute('data-penguin-catch-anchor','');
 anchor.setAttribute('aria-hidden','true');anchor.setAttribute('pointer-events','none');
 anchor.innerHTML='<g data-penguin-behavior="catch" aria-hidden="true" pointer-events="none"><circle r="4.3" fill="#e7faff" stroke="#719ebc" stroke-width=".7"/><path d="M0-3.5V3.5M-3-1.75L3 1.75M-3 1.75L3-1.75" stroke="#fff" stroke-width="1.25" stroke-linecap="round"/><circle r="1" fill="#fffdf3"/></g>';
 wings[0].append(anchor);
 // Keep the original shadow on the ice. Separate the two original foot
 // subpaths and their paint so one can stay planted while the other lifts.
 // Preserve the original stroke attributes, coordinates and detail groups.
 const foot=body.querySelector('path[d="M58 93H73M87 93H102"]');
 const shine=body.querySelector('[data-penguin-foot-shine]');
 const toes=body.querySelector('[data-penguin-toe-detail]');
 if(!foot||!shine||!toes)throw Error('Missing original penguin foot paint');
 const split=(node,a,b)=>{
  const right=node.cloneNode(true);
  node.setAttribute('d',a);right.setAttribute('d',b);
  node.after(right);return [node,right];
 };
 const mark=(node,side)=>node.setAttribute('data-penguin-behavior','foot-'+side);
 const feet=split(foot,'M58 93H73','M87 93H102');
 const highlights=split(shine.querySelector('path'),'M59 91.8H68','M88 91.8H97');
 for(const [i,side] of ['left','right'].entries()){
  mark(feet[i],side);mark(highlights[i],side);
 }
 for(const [i,toe] of [...toes.children].entries())mark(toe,i<2?'left':'right');
 // The feet use world-local step positions, not the swaying torso's
 // transform. Existing shine and toe groups remain intact for regressions.
 art.append(...feet,shine,toes);
 wrap([body.querySelector('.workshop-scarf')],'scarf');
 // Move the colored iris, pupil and catchlight together, not the sclera.
 // Four local gaze channels rather than one animation per tiny circle.
 const irises=eyes.querySelector('[data-penguin-iris-layers]');
 const irisDots=[...irises.querySelectorAll('circle')];
 wrap(irisDots.slice(0,2),'gaze');
 wrap(irisDots.slice(2),'gaze');
 wrap([...eyes.children].filter(n=>n.localName==='circle'),'gaze');
 wrap([eyes.querySelector('[data-penguin-eye-shine]')],'gaze');
 // A little painted cheek accent responds to the delighted stretch.
 // Original beak, blush and eye artwork remain visible.
 const joy=document.createElementNS(ns,'g');
 joy.setAttribute('data-penguin-behavior','joy');
 joy.setAttribute('aria-hidden','true');joy.setAttribute('pointer-events','none');
 joy.innerHTML='<path d="M61 39l-2 2m4 0-2 2M99 39l2 2m-4 0 2 2" stroke="#f4b39b" stroke-width="1.1" stroke-linecap="round"/>';
 head.append(joy);
}
