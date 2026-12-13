import {toolIds,toolSvgDefs,toolSvgMarkup} from './tool-svg.js';
import {toolCatalog} from './tool-catalog.js';
import {decorateNotebook} from '../../js/production-ui.js';
import {renderLandscape,flagMarkup,regions,sourcePoint} from './scene.js';
import {enrichNature} from './nature-art.js';
import {paintCoastalStory} from './coastal-art.js';

const root=document.querySelector('[data-game-scene]'),q=s=>root.querySelector(s);
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const palette=toolCatalog.map(t=>t.color);
const tools=toolCatalog.map(t=>[t.label,t.id]);
const markup=toolIds.map(toolSvgMarkup);
// Install paint servers exactly once. Reused object instances have no IDs.
const defs=document.createElementNS('http://www.w3.org/2000/svg','svg');
defs.setAttribute('width','0');defs.setAttribute('height','0');defs.setAttribute('aria-hidden','true');
defs.setAttribute('focusable','false');defs.setAttribute('class','vector-definitions');
defs.innerHTML=toolSvgDefs();root.prepend(defs);
q('[data-tool-bar]').innerHTML=tools.map(([name],i)=>'<button type="button" class="living-tool" data-tool-id="tool-'+toolCatalog[i].controlId.slice(5)+'" data-index="'+i+'" aria-pressed="false"><svg viewBox="0 0 80 80" aria-hidden="true"><g class="tool-art">'+markup[i]+'</g></svg><span>'+name+'</span></button>').join('');
q('[data-region-list]').innerHTML=regions.map(({id,name,flag,country},i)=>'<button type="button" class="living-region" data-territory-id="'+id+'" data-index="'+i+'" aria-pressed="false"><svg viewBox="0 0 72 42" aria-hidden="true">'+flagMarkup(flag)+'</svg><span>'+name+'<br>'+country+'</span></button>').join('');
q('[data-living-scene]').innerHTML=renderLandscape();
// Dress the four existing cottages at their own local coordinates.
// The canonical vector gallery and fixed scenery placements are untouched.
for(const [i,house] of [...root.querySelectorAll('[data-vector-house]')].entries()){
 const colors=['#efad9a','#bcb0df','#9acdb1','#efcc79'];
 const color=colors[i];
 house.insertAdjacentHTML('beforeend','<g data-cottage-dress aria-hidden="true" pointer-events="none">'+[-16,8].map(x=>
  '<g transform="translate('+x+' 7)"><g class="ambient storybook-curtain" style="animation-delay:'+(-i*720)+'ms"><path d="M.8 .8H3.9Q3 4 .8 7ZM8.2 .8H5.1Q6 4 8.2 7Z" fill="'+color+'" stroke="#fff4dd" stroke-width=".35"/></g><path d="M-.8 10.8H9.8L8.7 14.2H.3Z" fill="#b8875e" stroke="#906b4b" stroke-width=".6"/><g fill="#7cac65" stroke="#51854f" stroke-width=".35"><path d="M2 11Q-.6 8 2 7Q5 8 3 11ZM5 11Q4 7 6 6Q9 8 7 11Z"/></g><g class="ambient storybook-window-bloom" style="animation-delay:'+(-i*470)+'ms"><circle cx="2" cy="7.5" r="1.45" fill="'+color+'"/><circle cx="6.5" cy="6.8" r="1.5" fill="#fff2b0"/><circle cx="2" cy="7.5" r=".45" fill="#fff9da"/><circle cx="6.5" cy="6.8" r=".45" fill="#ce9860"/></g></g>').join('')+'</g>');
}
// Give the existing meadow butterflies a short, looping, hand-drawn swoop.
// The original placement group is fixed and its wings keep their own pivot.
for(const [i,butterfly] of [...root.querySelectorAll('[data-butterfly]')].entries()){
 const dancer=document.createElementNS('http://www.w3.org/2000/svg','g');
 butterfly.setAttribute('aria-hidden','true');
 butterfly.setAttribute('pointer-events','none');
 dancer.setAttribute('data-butterfly-dance','');
 dancer.setAttribute('class','ambient picture-book-butterfly');
 dancer.setAttribute('aria-hidden','true');
 dancer.setAttribute('pointer-events','none');
 dancer.style.animationDelay=(-i*1600)+'ms';
 const parts=[...butterfly.childNodes];
 butterfly.append(dancer);dancer.append(...parts);
}
// Preserve every existing scenery path. Add highlights to the existing
// moving tree canopies, with their own small local leaf animation.
for(const [i,tree] of [...root.querySelectorAll('[data-vector-tree]')].entries()){
 const canopy=tree.querySelector('.vector-tree-sway');
 const broad=tree.dataset.vectorTree==='broad';
 const marks=broad?[[-13,-37],[10,-43],[19,-23]]:[[-6,-33],[7,-22],[-13,-9]];
 const colors=['#f0f7bd','#fff3b1','#d8f4b9'];
 canopy.insertAdjacentHTML('beforeend','<g data-canopy-lights aria-hidden="true" pointer-events="none">'+marks.map(([x,y],j)=>
  '<g transform="translate('+x+' '+y+')"><g class="ambient landscape-leaf-light" style="animation-delay:'+(-(i*290+j*420))+'ms"><path d="M-3 1Q-2-4 3-4Q4 1-3 1Z" fill="'+colors[j]+'" stroke="#739f5b" stroke-width=".45"/><path d="M-2 0L2-3" stroke="#fff9dc" stroke-width=".65" stroke-linecap="round"/></g></g>').join('')+'</g>');
}
// Add motion to the original two sails and their seam highlights, without
// moving the mast, rigging, cabin, hull or the outer bobbing boat group.
const boat=q('[data-vector-scenery="boat"] .vector-boat-body');
const sailPaths=['M65 11L38 24L65 38Z','M65 11L91 30L65 42Z','M65 17L80 30L65 35M61 17L47 24'].map(d=>boat.querySelector('path[d="'+d+'"]'));
if(sailPaths.some(path=>!path))throw Error('Missing original sail artwork');
const sails=document.createElementNS('http://www.w3.org/2000/svg','g');
sails.setAttribute('data-landscape-sails','');
sails.setAttribute('aria-hidden','true');
sails.setAttribute('pointer-events','none');
const cloth=document.createElementNS('http://www.w3.org/2000/svg','g');
cloth.setAttribute('class','ambient landscape-sail-billow');
sailPaths[0].before(sails);sails.append(cloth);cloth.append(...sailPaths);
cloth.insertAdjacentHTML('beforeend','<g data-sail-stitches fill="none" stroke="#fff7db" stroke-width=".9" stroke-linecap="round"><path d="M63 14L43 24L63 35M67 15L86 30L67 39" stroke-dasharray="2 2"/></g>');
boat.insertAdjacentHTML('beforeend','<g data-boat-glass aria-hidden="true" pointer-events="none">'+[38,58,78].map((x,i)=>'<g transform="translate('+x+' 58)"><path class="ambient landscape-boat-glint" style="animation-delay:'+(-i*550)+'ms" d="M-1.3 0L.2-1.3" stroke="#fffce8" stroke-width=".9" fill="none" stroke-linecap="round"/></g>').join('')+'</g>');
// Tiny brass pin heads on the existing dock planks and expanding water
// highlights around the original buoy. The dock and buoy remain intact.
const dock=q('.vector-scenery-harbour');
dock.insertAdjacentHTML('beforeend','<g data-harbour-polish aria-hidden="true" pointer-events="none"><g fill="#eac88d" stroke="#8c694a" stroke-width=".45">'+[0,1,2,3,4,5,6].map(i=>'<circle cx="'+(23+i*10)+'" cy="'+(28-i*1.46)+'" r="1.25"/>').join('')+'</g><g transform="translate(101 61)"><g class="ambient landscape-buoy-ripples" fill="none" stroke="#d9f9f8" stroke-linecap="round"><ellipse rx="9" ry="3" stroke-width="1"/><ellipse rx="13" ry="4.5" stroke-width=".8" opacity=".65"/></g></g></g>');
enrichNature(q('[data-living-scene]'));
paintCoastalStory(q('[data-living-scene]'));
decorateNotebook();
let selected=0,region=3,last=null,frame=0,serial=0;
const state=()=>root.dataset.actionState;
const status=(a,b)=>{q('[data-status]').textContent=a;q('[data-detail]').textContent=b};
const progress=p=>q('[data-progress]').style.width=p+'%';
const translate=(el,x,y)=>el.setAttribute('transform','translate('+x+' '+y+')');
// The artwork faces upward in its 80 × 80 drawing. Keep its center fixed
// inside the moving group and treat its angle as a separate visual transform.
const centeredArt='translate(-44 -44) scale(1.1)';
const orientArt=(el,angle=0)=>el.setAttribute('transform',(angle?'rotate('+angle+') ':'')+centeredArt);
function setState(s){
 root.dataset.actionState=s;
 root.querySelectorAll('[data-tool-id],[data-territory-id],[data-start],[data-replay]').forEach(b=>b.disabled=s!=='idle');
}
// One completed scene result remains visible until the next display or reset.
function setLandmarkState(landmark,value){
 landmark.dataset.landmarkState=value;
 const intact=value==='intact';
 landmark.querySelector('[data-castle-intact]').setAttribute('visibility',intact?'visible':'hidden');
 landmark.querySelector('[data-castle-collapse]').setAttribute('visibility',intact?'hidden':'visible');
 landmark.querySelector('[data-flag-flames]').setAttribute('visibility',intact?'hidden':'visible');
}
function restoreLandmarks(){
 root.querySelectorAll('[data-landmark]').forEach(landmark=>setLandmarkState(landmark,'intact'));
}
function clear(){
 serial++;cancelAnimationFrame(frame);frame=0;
 q('[data-flight]').setAttribute('visibility','hidden');
 q('[data-flight]').removeAttribute('opacity');
 orientArt(q('[data-flight-art]'));
 q('[data-trail]').replaceChildren();q('[data-trail]').removeAttribute('opacity');
 q('[data-arrival]').replaceChildren();
 q('[data-source-art]').setAttribute('visibility','visible');
 progress(0);setState('idle');
}
function render(){
 root.querySelectorAll('[data-tool-id]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===selected)));
 root.querySelectorAll('[data-territory-id]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===region)));
 q('[data-source-art]').innerHTML=markup[selected];
 const p=regions[region];translate(q('[data-selection]'),p.x,p.y);
 status('آمادهٔ شروع',tools[selected][0]+' — '+p.name);
}
function display(i=selected,r=region){
 if(state()!=='idle')return;
 clear();restoreLandmarks();selected=i;region=r;last={i,r};render();setState('active');
 const run=serial,p=regions[r],flight=q('[data-flight]'),trail=q('[data-trail]'),arrival=q('[data-arrival]');
 const landmark=q('[data-landmark="'+p.id+'"]');
 const [sx,sy]=sourcePoint;
 q('[data-flight-art]').innerHTML=markup[i];
 q('[data-source-art]').setAttribute('visibility','hidden');
 translate(flight,sx,sy);flight.setAttribute('visibility','visible');
 status('در حال نمایش ابزار…',tools[i][0]+' — '+p.name);
 if(root.clientWidth<900)q('[data-results]').scrollIntoView({block:'start',behavior:'instant'});
 // A hand-drawn picture-book curve in SVG coordinates, not a physical
 // simulation. The same decorative bend is used for every tool and region.
 // Fixed original endpoints, duration and game result remain unchanged.
 const cx=(sx+p.x)/2+38,cy=(sy+p.y)/2-140;
 const point=t=>{
  const u=1-t;
  return [u*u*sx+2*u*t*cx+t*t*p.x,u*u*sy+2*u*t*cy+t*t*p.y];
 };
 const directional=['delta','long-wing','twin-boom','flying-wing','cartoon-rocket','space-rocket','jet'].includes(toolCatalog[i].id);
 const flightArt=q('[data-flight-art]');
 function place(t){
  const [x,y]=point(t);
  translate(flight,x,y);
  // Only directional artwork turns with the local curve. Flags and
  // rotor-based illustrations stay upright. Reduced motion stays static.
  if(directional&&!reduced.matches){
   const u=1-t,dx=u*(cx-sx)+t*(p.x-cx),dy=u*(cy-sy)+t*(p.y-cy);
   orientArt(flightArt,Math.atan2(dx,-dy)*180/Math.PI);
  }else orientArt(flightArt);
 }
 place(0);
 const duration=2100,settleMs=850,start=performance.now();
 const stars=Array.from({length:10},()=>{const el=document.createElementNS('http://www.w3.org/2000/svg','circle');el.setAttribute('r','3');el.setAttribute('fill',palette[i]);trail.append(el);return el});
 function finish(){
  if(run!==serial)return;
  setLandmarkState(landmark,'collapsed');
  clear();progress(100);status('آفرین! نمایش کامل شد',tools[i][0]+' — '+p.name+' — قلعه فروریخت');
 }
 function arrive(now){
  if(run!==serial)return;
  place(1);setState('resolving');
  setLandmarkState(landmark,reduced.matches?'collapsed':'collapsing');
  status('فروریختن قلعهٔ کارتونی',p.name);
  const mark=document.createElementNS('http://www.w3.org/2000/svg','g');
  translate(mark,p.x,p.y);
  mark.innerHTML='<circle r="80" fill="url(#living-halo)"/><circle r="44" fill="none" stroke="#fff0a2" stroke-width="3"/><g fill="#fff6bb">'+Array.from({length:10},(_,k)=>'<use href="#living-star" transform="rotate('+k*36+') translate(0 -53) scale(.6)"/>').join('')+'</g>';
  arrival.append(mark);
  if(reduced.matches){frame=requestAnimationFrame(finish);return}
  function settle(time){
   if(run!==serial)return;
   const t=Math.min(1,(time-now)/settleMs);
   flight.setAttribute('opacity',String(1-t));trail.setAttribute('opacity',String(1-t));mark.setAttribute('opacity',String(1-.8*t));
   progress(80+20*t);
   if(t<1)frame=requestAnimationFrame(settle);else finish();
  }
  frame=requestAnimationFrame(settle);
 }
 function step(now){
  if(run!==serial)return;
  const t=reduced.matches?1:Math.min(1,(now-start)/duration);
  place(t);
  stars.forEach((star,k)=>{const a=point(Math.max(0,t-(k+1)*.025));star.setAttribute('cx',a[0]);star.setAttribute('cy',a[1]);star.setAttribute('opacity',String(.9*(1-k/10)))});
  progress(t*80);
  if(t<1)frame=requestAnimationFrame(step);else arrive(now);
 }
 frame=requestAnimationFrame(step);
}
q('[data-tool-bar]').addEventListener('click',e=>{const b=e.target.closest('[data-tool-id]');if(!b||state()!=='idle')return;clear();selected=Number(b.dataset.index);render()});
q('[data-region-list]').addEventListener('click',e=>{const b=e.target.closest('[data-territory-id]');if(!b||state()!=='idle')return;clear();region=Number(b.dataset.index);render()});
q('[data-start]').addEventListener('click',()=>display());
q('[data-replay]').addEventListener('click',()=>last?display(last.i,last.r):display());
q('[data-reset]').addEventListener('click',()=>{clear();restoreLandmarks();selected=0;region=3;last=null;render()});
function cancel(){if(state()!=='idle')restoreLandmarks();clear();render()}
reduced.addEventListener('change',cancel);
document.addEventListener('visibilitychange',()=>{if(document.hidden)cancel()});
window.addEventListener('pagehide',cancel);
render();
