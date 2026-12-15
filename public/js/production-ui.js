import { cropMarkup } from './production-assets.js';
import { installWorkshopStage } from './workshop-stage.js';

const themes={first:'purple',second:'green',third:'orange',collection:'collection'};
const ornament=(group,name,className)=>'<span class="production-ornament '+className+'" aria-hidden="true">'+cropMarkup(group,name,{fluid:true})+'</span>';
// A tab-local preference shared by illustrated editions, not a game state.
// Storage may be disabled or inaccessible (e.g. private/sandboxed contexts).
const ambientPreferenceKey='mohammad-java-land:ambient-paused:v1';
function readAmbientPreference(fallback=false) {
  try {
    const value=sessionStorage.getItem(ambientPreferenceKey);
    return value===null?fallback:value==='true';
  } catch {return fallback}
}
function saveAmbientPreference(paused) {
  try {sessionStorage.setItem(ambientPreferenceKey,String(paused))} catch {}
}
// Ambient motion is optional; the control never pauses gameplay or timers.
function installAmbientControl(drawing) {
  const root=drawing==='first'?document.querySelector('[data-game-scene]'):document.body;
  if(!root)return;
  const key=drawing==='first'?'ambientPaused':'decorativePaused';
  let button;
  if(drawing==='first'){
    button=root.querySelector('[data-pause]');
  }else if(['second','third'].includes(drawing)){
    const header=document.querySelector('.game-header,.third-header');
    if(!header||document.querySelector('[data-ambient-toggle]'))return;
    const bar=document.createElement('div');
    bar.className='ambient-options';
    bar.innerHTML='<span class="ambient-caption">حرکت‌های محیطی</span><button type="button" data-ambient-toggle aria-pressed="false">توقف حرکت محیط</button>';
    button=bar.querySelector('button');
    header.insertAdjacentElement('afterend',bar);
  }
  if(!button)return;
  const icon='<span class="notebook-motion-icon" aria-hidden="true"><i></i><i></i><i></i></span>';
  const label=document.createElement('span');
  label.className='notebook-motion-label';
  button.innerHTML=icon;
  button.append(label);
  button.classList.add('notebook-motion-control');
  function apply(paused){
    root.dataset[key]=String(paused);
    if(paused)document.querySelector('[data-notebook-enter]')?.removeAttribute('data-notebook-enter');
    button.setAttribute('aria-pressed',String(paused));
    label.textContent=paused?'ادامهٔ حرکت محیط':'توقف حرکت محیط';
  }
  apply(readAmbientPreference());
  button.addEventListener('click',()=>{
    const paused=root.dataset[key]!=='true';
    apply(paused);
    saveAmbientPreference(paused);
  });
  // Reconcile cached pages when navigating back/forward in the same tab.
  window.addEventListener('pageshow',event=>{
    if(event.persisted)apply(readAmbientPreference(root.dataset[key]==='true'));
  });
}
export function decorateNotebook() {
  const drawing=document.body.dataset.drawing;
  const heading=document.querySelector('.edition-heading');
  if(!heading||heading.dataset.productionReady)return;
  const theme=themes[drawing];
  if(!theme||theme==='collection')return;
  heading.dataset.productionReady='true';
  // Mirror the existing root action state using CSS. Existing live regions
  // announce feedback, so this purely visual companion adds no focus stop
  // or duplicate screen-reader announcement.
  heading.querySelector('div').insertAdjacentHTML('beforeend',
    '<span class="notebook-activity" data-notebook-activity aria-hidden="true"><span class="notebook-activity-dot"></span><span class="notebook-activity-labels"><span data-activity-label="idle">آمادهٔ بازی</span><span data-activity-label="active">در حال نمایش</span><span data-activity-label="resolving">در حال پایان نمایش</span></span></span>');
  heading.insertAdjacentHTML('beforeend',
    ornament('notebook','leaf-'+theme+'-left','production-corner-left')+
    ornament('notebook','leaf-'+theme+'-right','production-corner-right'));
  for(const star of heading.querySelectorAll('.edition-flourish')){
    star.innerHTML=cropMarkup('notebook','star',{fluid:true});
    star.classList.add('production-header-star');
  }
  if(drawing==='third')heading.insertAdjacentHTML('beforeend',
    ornament('notebook','gold-left','production-gold-left')+
    ornament('notebook','gold-right','production-gold-right')+
    ornament('scenery','girl-guide','production-girl-guide'));
  for(const link of document.querySelectorAll('.drawing-links a,.third-links a')){
    const match=link.getAttribute('href')?.match(/illustrated\/(first|second|third)\//);
    if(match)link.dataset.productionTheme=themes[match[1]];
  }
  // Phase 69: opt the existing illustrated feedback surfaces into shared
  // visual state paint. The controllers still own their state and text.
  const scene=heading.closest('[data-game-scene],[data-new-game],[data-third-game]');
  if(scene){
    scene.dataset.storybookHud=drawing;
    for(const surface of scene.querySelectorAll('.living-status,.ui-guide,.game-header>.feedback,.third-status')){
      surface.dataset.hudSurface='';
    }
  }
  installAmbientControl(drawing);
  // One-shot arrival decoration, cancelled rather than restarted on pause
  // or history restoration. Native links and controller input are untouched.
  const entranceMotion=matchMedia('(prefers-reduced-motion: reduce)');
  if(scene&&!readAmbientPreference()&&!entranceMotion.matches&&!document.hidden){
    scene.setAttribute('data-notebook-enter','');
    const cancel=()=>scene.removeAttribute('data-notebook-enter');
    window.addEventListener('pagehide',cancel,{once:true});
    document.addEventListener('visibilitychange',()=>{if(document.hidden)cancel()});
    entranceMotion.addEventListener('change',()=>{if(entranceMotion.matches)cancel()});
  }
  // A small native decorative divider, separate from the existing title and
  // action indicator. It does not participate in layout or accessible names.
  const motif={
    first:'<path d="M-19 0Q-16-9-8-7Q-8 0 0 0Q-8 7-16 5Z" fill="#a5be82"/><path d="M19 0Q16-9 8-7Q8 0 0 0Q8 7 16 5Z" fill="#a5be82"/><path d="M-16 0H16" stroke="#718d59" fill="none"/>',
    second:'<path d="M-20 1Q-15-6-10 1T0 1T10 1T20 1M-15 5Q-10 0-5 5T5 5T15 5" fill="none" stroke="#79aeb9" stroke-width="1.8" stroke-linecap="round"/>',
    third:'<path d="M0-8V8M-7-4L7 4M-7 4L7-4M-3-6L0-3 3-6M-3 6L0 3 3 6" fill="none" stroke="#b48b59" stroke-width="1.4" stroke-linecap="round"/><circle cx="-16" r="2" fill="#dbba7a"/><circle cx="16" r="2" fill="#dbba7a"/>'
  }[drawing];
  heading.insertAdjacentHTML('beforeend','<svg class="notebook-motif" data-notebook-motif aria-hidden="true" focusable="false" viewBox="-24 -10 48 20"><g class="notebook-motif-light">'+motif+'</g></svg>');
  // Detailed miniature painted margins, independent of the existing
  // ornaments and motif. Mirror only the local artwork, never the heading.
  const pageArt={
    first:'<path class="page-arrival-ink" pathLength="1" d="M5 29Q23 27 33 12T54 5" stroke="#638c65" stroke-width="1.7"/><g fill="#a6c58e" stroke="#658c60" stroke-width=".8"><path d="M18 25Q6 24 9 15Q21 15 18 25ZM29 18Q22 6 33 4Q39 13 29 18ZM36 13Q41 3 52 9Q47 17 36 13Z"/></g><g transform="translate(41 24)"><path d="M0-7Q5-10 6-4Q13-3 7 2Q9 9 3 7Q-2 12-5 5Q-13 3-7-2Q-8-9 0-7Z" fill="#eab8cc" stroke="#ad758e" stroke-width=".8"/><circle r="3" fill="#f3cf75" stroke="#b48b55" stroke-width=".6"/><path d="M-1-2L1-2" stroke="#fff9db"/></g>',
    second:'<path class="page-arrival-ink" pathLength="1" d="M3 27Q10 19 18 27T33 27T48 27T61 27" stroke="#7ab5c2" stroke-width="2"/><path d="M7 31Q14 25 21 31T35 31T49 31" fill="none" stroke="#b5dce0" stroke-width="1.3"/><g transform="translate(28 17)"><path d="M-13 5Q-15-9 0-13Q15-9 13 5L0 10Z" fill="#f0c1a6" stroke="#b28474" stroke-width="1.1"/><path d="M0 9L-8-5M0 9V-10M0 9L8-5" fill="none" stroke="#fff0d6" stroke-width="1.2"/><path d="M-7 6Q0 3 7 6" fill="none" stroke="#b28474"/></g><circle cx="49" cy="11" r="3" fill="#dff3ef" stroke="#7caeb9" stroke-width=".8"/>',
    third:'<path class="page-arrival-ink" pathLength="1" d="M3 29L13 23 23 29 33 23 43 29 53 23 61 29" stroke="#b57f60" stroke-width="1.6"/><path d="M5 33H58" stroke="#e4b98e" stroke-width="1.3" stroke-dasharray="2 3"/><g transform="translate(30 13)" fill="none" stroke="#79aabd" stroke-width="1.8" stroke-linecap="round"><path d="M0-11V11M-9.5-5.5L9.5 5.5M-9.5 5.5L9.5-5.5M0-7L-3-9M0-7L3-9M0 7L-3 9M0 7L3 9M-6-3L-9-1M6 3L9 1M-6 3L-9 1M6-3L9-1"/><circle r="3" fill="#e1f4f5" stroke="#fdf9e8" stroke-width="1"/></g><path d="M9 10L13 6 17 10 13 14Z" fill="#e4bd70" stroke="#ae855c" stroke-width=".7"/>'
  }[drawing];
  for(const side of ['left','right']){
    heading.insertAdjacentHTML('beforeend','<svg class="page-arrival-mark" data-page-arrival-mark="'+drawing+'" data-side="'+side+'" viewBox="0 0 64 36" aria-hidden="true" focusable="false"><g transform="'+(side==='right'?'translate(64 0) scale(-1 1)':'translate(0 0)')+'"><g class="page-arrival-fold">'+pageArt+'</g><g class="page-arrival-spark" fill="#f2d18a" stroke="#c89d60" stroke-width=".65"><path d="M56 2L57.2 6.8 62 8 57.2 9.2 56 14 54.8 9.2 50 8 54.8 6.8Z"/><circle cx="6" cy="5" r="1.5" fill="#fff5c9"/></g></g></svg>');
  }
  document.body.dataset.productionUi='true';
  if(drawing==='third')installWorkshopStage(document.querySelector('[data-third-game]'));
}

export function decorateCollection() {
  const intro=document.querySelector('.collection-intro');
  if(!intro||intro.dataset.productionReady)return;
  intro.dataset.productionReady='true';
  intro.insertAdjacentHTML('beforeend',
    ornament('notebook','collection-boy','collection-boy-art')+
    ornament('notebook','rainbow','collection-rainbow-art')+
    ornament('notebook','cloud','collection-cloud-art')+
    ornament('notebook','sun','collection-sun-art')+
    ornament('notebook','pencils','collection-pencils-art')+
    ornament('notebook','leaves','collection-leaves-art')+
    ornament('notebook','crayon-left','collection-crayon-left-art')+
    ornament('notebook','crayon-right','collection-crayon-right-art')+
    ornament('notebook','flower','collection-flower-art'));
  const emblem=intro.querySelector('.notebook-emblem');
  if(emblem)emblem.classList.add('production-old-emblem');
  for(const [drawing,name,theme] of [['first','collection-marker','purple'],['second','collection-ship','green'],['third','collection-plane','orange']]){
    const card=document.querySelector('.card-'+drawing);
    card.dataset.productionTheme=theme;
    card.querySelector('.drawing-cover').innerHTML=cropMarkup('notebook',name,{fluid:true});
    document.querySelector('.edition-'+drawing).dataset.productionTheme=theme;
  }
  document.body.dataset.productionUi='true';
}
if(document.body.dataset.drawing==='collection')decorateCollection();
