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
