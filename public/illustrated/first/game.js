import {spriteMarkup} from '../../js/illustrated-art.js';
import {cropMarkup} from '../../js/production-assets.js';
import {decorateNotebook} from '../../js/production-ui.js';
import {renderLandscape,flagMarkup,regions,sourcePoint} from './scene.js';

const root=document.querySelector('[data-game-scene]'),q=s=>root.querySelector(s);
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const palette=['#e9b64d','#75c8e6','#de8380','#b18bd8','#89bc71','#edb465','#80cbe7','#e8c26a','#d5aa64','#f4c559'];
const tools=[
 ['حلقهٔ طلایی','ring'],['قطب‌نما','marker'],['روبان','ribbon'],['گل چرخان','flower'],['ماشین کوچک','vehicle'],
 ['بادبادک',null],['مربع درخشان','square'],['هواپیمای کاغذی',null],['پرچم ایران',null],['فانوس نور',null]
];
function customArt(i){
 if(i===5)return '<path d="M40 4L73 35L40 64L7 35Z" fill="#edb64d" stroke="#99713a" stroke-width="2"/><path d="M40 4V35H7Z" fill="#df6751"/><path d="M40 4L73 35H40Z" fill="#6acbe6"/><path d="M40 4V64M7 35H73" stroke="#93693c" stroke-width="2"/><path d="M40 64Q20 76 45 77" stroke="#a27940" fill="none" stroke-width="2"/><path d="M27 71l-9-5 2 12 13-4" fill="#df6751"/>';
 if(i===7)return '<path d="M4 29L76 9L60 66L38 50L24 69L22 40Z" fill="#edc775" stroke="#a07a41" stroke-width="2"/><path d="M4 29L76 9L22 40Z" fill="#fff2c2"/><path d="M22 40L76 9L38 50L24 69Z" fill="#d6a64f" stroke="#a07a41"/><path d="M13 29L62 15" stroke="#fff9dc" stroke-width="2"/>';
 if(i===8)return '<ellipse cx="11" cy="72" rx="10" ry="4" fill="#d9aa4d"/><path d="M11 70V8" stroke="#956a38" stroke-width="4"/><circle cx="11" cy="7" r="4" fill="#e8b94f"/><g transform="translate(14 12) scale(.85)">'+flagMarkup('ir')+'</g>';
 return '<circle cx="40" cy="40" r="38" fill="#ffdd6b" opacity=".22"/><path d="M29 19V12Q40-2 51 12V19" fill="none" stroke="#b28a40" stroke-width="4"/><path d="M14 24L26 13H54L66 24ZM14 63H66L73 73H7Z" fill="#e7b647" stroke="#956c31" stroke-width="2"/><path d="M21 25H59L55 63H25Z" fill="#80cde5" stroke="#5d8898" stroke-width="2"/><path d="M29 26V62M51 26V62" stroke="#e5b762" stroke-width="3"/><path d="M40 30Q24 52 40 59Q56 52 40 30Z" fill="#fff0a1"/><path d="M18 29L24 52M56 29L51 52" stroke="#e8fbff" stroke-width="2"/>';
}
const art=i=>tools[i][1]?spriteMarkup(tools[i][1],{width:80,height:80}):customArt(i);
const markup=tools.map((_,i)=>art(i));
q('[data-tool-bar]').innerHTML=tools.map(([name],i)=>'<button type="button" class="living-tool" data-tool-id="tool-'+String(i+1).padStart(2,'0')+'" data-index="'+i+'" aria-pressed="false"><svg viewBox="0 0 80 80" aria-hidden="true"><g class="tool-art">'+markup[i]+'</g></svg><span>'+name+'</span></button>').join('');
q('[data-region-list]').innerHTML=regions.map(({id,name,flag,country},i)=>'<button type="button" class="living-region" data-territory-id="'+id+'" data-index="'+i+'" aria-pressed="false"><svg viewBox="0 0 72 42" aria-hidden="true">'+flagMarkup(flag)+'</svg><span>'+name+'<br>'+country+'</span></button>').join('');
q('[data-living-scene]').innerHTML=renderLandscape();
decorateNotebook();
let selected=0,region=3,last=null,frame=0,serial=0;
const state=()=>root.dataset.actionState;
const status=(a,b)=>{q('[data-status]').textContent=a;q('[data-detail]').textContent=b};
const progress=p=>q('[data-progress]').style.width=p+'%';
const translate=(el,x,y)=>el.setAttribute('transform','translate('+x+' '+y+')');
function setState(s){
 root.dataset.actionState=s;
 root.querySelectorAll('[data-tool-id],[data-territory-id],[data-start],[data-replay]').forEach(b=>b.disabled=s!=='idle');
}
function clear(){
 serial++;cancelAnimationFrame(frame);frame=0;
 q('[data-flight]').setAttribute('visibility','hidden');
 q('[data-flight]').removeAttribute('opacity');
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
 clear();selected=i;region=r;last={i,r};render();setState('active');
 const run=serial,p=regions[r],flight=q('[data-flight]'),trail=q('[data-trail]'),arrival=q('[data-arrival]');
 const [sx,sy]=sourcePoint;
 q('[data-flight-art]').innerHTML=markup[i];
 q('[data-source-art]').setAttribute('visibility','hidden');
 translate(flight,sx,sy);flight.setAttribute('visibility','visible');
 status('در حال نمایش ابزار…',tools[i][0]+' — '+p.name);
 if(root.clientWidth<900)q('[data-results]').scrollIntoView({block:'start',behavior:'instant'});
 // A decorative token travels in the shared scene coordinate space.
 // Placement and inner art transforms never share CSS animation properties.
 const point=t=>[sx+(p.x-sx)*t,sy+(p.y-sy)*t];
 const duration=2100,settleMs=850,start=performance.now();
 const stars=Array.from({length:10},()=>{const el=document.createElementNS('http://www.w3.org/2000/svg','circle');el.setAttribute('r','3');el.setAttribute('fill',palette[i]);trail.append(el);return el});
 function finish(){
  if(run!==serial)return;
  clear();progress(100);status('آفرین! نمایش کامل شد',tools[i][0]+' — '+p.name);
 }
 function arrive(now){
  if(run!==serial)return;
  translate(flight,p.x,p.y);setState('resolving');status('جلوهٔ نور و رنگ',p.name);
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
  const [x,y]=point(t);translate(flight,x,y);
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
q('[data-reset]').addEventListener('click',()=>{clear();selected=0;region=3;last=null;render()});
q('[data-pause]').addEventListener('click',e=>{const paused=root.dataset.ambientPaused!=='true';root.dataset.ambientPaused=String(paused);e.currentTarget.setAttribute('aria-pressed',String(paused));e.currentTarget.textContent=paused?'ادامهٔ حرکت محیط':'توقف حرکت محیط'});
function cancel(){clear();render()}
reduced.addEventListener('change',cancel);
document.addEventListener('visibilitychange',()=>{if(document.hidden)cancel()});
window.addEventListener('pagehide',cancel);
render();
