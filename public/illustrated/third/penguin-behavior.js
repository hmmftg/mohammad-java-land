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
