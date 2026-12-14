// An atmospheric, non-interactive picture-book stage. No game state, audio,
// input handling, score, action effect or gameplay simulation lives here.
const TAU=Math.PI*2;
const palette=['#d98b86','#d4ab56','#85b6cf','#9e87c5','#8ebfa5','#fff5d5'];
const seeded=(n)=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const profiles=[
 {name:'header',count:32,selector:'.edition-heading'},
 {name:'upper',count:56,selector:'.upper-page'},
 {name:'lower',count:56,selector:'.lower-page'}
];
function makeSprites(){
 return palette.map(color=>{
  const canvas=document.createElement('canvas');canvas.width=canvas.height=48;
  const c=canvas.getContext('2d');if(!c)return null;
  const g=c.createRadialGradient(24,24,0,24,24,23);
  g.addColorStop(0,color);g.addColorStop(.25,color+'b8');g.addColorStop(1,color+'00');
  c.fillStyle=g;c.fillRect(0,0,48,48);
  c.fillStyle='#fff9e8';c.beginPath();c.moveTo(24,12);c.quadraticCurveTo(25,23,36,24);c.quadraticCurveTo(25,25,24,36);c.quadraticCurveTo(23,25,12,24);c.quadraticCurveTo(23,23,24,12);c.fill();
  return canvas;
 });
}
function makeLayer(root,profile,index){
 const host=root.querySelector(profile.selector);if(!host)return null;
 const canvas=document.createElement('canvas');
 canvas.className='workshop-atmosphere';
 canvas.dataset.workshopAtmosphere=profile.name;canvas.dataset.particles=String(profile.count);
 canvas.setAttribute('aria-hidden','true');canvas.setAttribute('role','presentation');
 const ctx=canvas.getContext('2d',{alpha:true});if(!ctx)return null;
 host.prepend(canvas);
 const particles=Array.from({length:profile.count},(_,i)=>{
  const n=index*1000+i*13;
  return {x:seeded(n+1),y:seeded(n+2),phase:seeded(n+3)*TAU,
   size:5+seeded(n+4)*13,rate:.28+seeded(n+5)*.62,color:i%palette.length,
   radius:4+seeded(n+6)*15,kind:i%4};
 });
 return {host,canvas,ctx,particles,w:0,h:0,dpr:1,visible:true,phase:index*.85};
}
function resize(layer){
 const {width:w,height:h}=layer.canvas.getBoundingClientRect();if(!w||!h)return false;
 // Favor sharp modern mobile displays while bounding allocation per surface.
 // This is a pixel budget, not an arbitrary low particle-count preset.
 const dpr=Math.min(window.devicePixelRatio||1,3,Math.sqrt(1500000/(w*h)));
 const bw=Math.max(1,Math.floor(w*dpr)),bh=Math.max(1,Math.floor(h*dpr));
 const changed=layer.w!==w||layer.h!==h||layer.dpr!==dpr||layer.canvas.width!==bw||layer.canvas.height!==bh;
 if(layer.canvas.width!==bw||layer.canvas.height!==bh){layer.canvas.width=bw;layer.canvas.height=bh}
 layer.w=w;layer.h=h;layer.dpr=dpr;return changed;
}
// Align the viewport clip to backing pixels, with a two-pixel guard.
// Scroll only changes this rectangle; no per-frame layout reads.
function updateClip(layer){
 const r=layer.canvas.getBoundingClientRect(),d=layer.dpr;
 const w=document.documentElement.clientWidth,h=document.documentElement.clientHeight;
 const down=n=>Math.floor(n*d)/d-2/d,up=n=>Math.ceil(n*d)/d+2/d;
 const left=Math.max(0,down(-r.left)),top=Math.max(0,down(-r.top));
 const right=Math.min(layer.w,up(w-r.left)),bottom=Math.min(layer.h,up(h-r.top));
 layer.clip=right>left&&bottom>top?{left,top,right,bottom}:null;
}
function paint(layer,t,sprites,clip=null){
 const {ctx:c,w,h,dpr,particles,phase}=layer;
 if(!w||!h)return;
 // A fully visible layer needs no clip stack or culling checks.
 if(clip&&clip.left===0&&clip.top===0&&clip.right===w&&clip.bottom===h)clip=null;
 const r=clip||{left:0,top:0,right:w,bottom:h};
 c.setTransform(dpr,0,0,dpr,0,0);
 if(clip){c.save();c.beginPath();c.rect(r.left,r.top,r.right-r.left,r.bottom-r.top);c.clip()}
 c.clearRect(r.left,r.top,r.right-r.left,r.bottom-r.top);
 // Wide luminous ribbons, soft colored pools, and hand-painted star motes.
 // Only three small surfaces, no per-particle DOM writes.
 for(let i=0;i<3;i++){
  const u=t*.16+phase+i*2.1;
  const x=w*(.18+i*.32)+Math.sin(u)*w*.065;
  const y=h*(.25+(i%2)*.48)+Math.cos(u)*h*.07;
  const radius=Math.max(55,Math.min(w,h)*.54);
  const left=Math.max(r.left,x-radius),top=Math.max(r.top,y-radius);
  const right=Math.min(r.right,x+radius),bottom=Math.min(r.bottom,y+radius);
  if(right<=left||bottom<=top)continue;
  const glow=c.createRadialGradient(x,y,0,x,y,radius);
  glow.addColorStop(0,['#f8cb7560','#9fd9e461','#d9b8ed66'][i]);
  glow.addColorStop(1,['#f8cb7500','#9fd9e400','#d9b8ed00'][i]);
  // Outside the radial gradient radius the source is fully transparent.
  // Limit rasterization to its visible bounding rectangle; same paint.
  c.fillStyle=glow;c.fillRect(left,top,right-left,bottom-top);
 }
 for(let i=0;i<3;i++){
  const y=h*(.16+i*.33),drift=Math.sin(t*.25+i+phase)*12;
  c.beginPath();c.moveTo(-20,y);
  c.bezierCurveTo(w*.25,y-22+drift,w*.68,y+26-drift,w+20,y-12);
  c.strokeStyle=['#fff9d8','#a7d6de','#e7c7b1'][i];c.lineWidth=2.2;c.globalAlpha=.55;c.stroke();
 }
 c.globalAlpha=1;
 for(const p of particles){
  const u=t*p.rate+p.phase;
  const x=p.x*w+Math.sin(u)*p.radius,y=p.y*h+Math.cos(u*.78)*p.radius;
  const pulse=.55+.45*(.5+.5*Math.sin(u*1.3));
  const size=p.size*(.8+.25*pulse);
  // Conservative full sprite bounds also cover both smaller dot types.
  if(clip&&(x+size<r.left||x-size>r.right||y+size<r.top||y-size>r.bottom))continue;
  c.globalAlpha=.32+.55*pulse;
  if(p.kind===0&&sprites[p.color])c.drawImage(sprites[p.color],x-size,y-size,size*2,size*2);
  else{
   c.beginPath();c.arc(x,y,p.kind===1?size*.22:size*.11,0,TAU);
   c.fillStyle=palette[p.color];c.fill();
  }
 }
 c.globalAlpha=1;
 if(clip)c.restore();
}
export function installWorkshopStage(root){
 if(!root||root.dataset.workshopStageReady)return;
 root.dataset.workshopStageReady='true';
 // All sixteen existing interactive cards plus the penguin retain their
 // original markup and SVG. Color families are a presentation property.
 const colors=['rose','mint','honey','sky','lavender','peach'];
 for(const [i,el] of [...root.querySelectorAll('[data-object],[data-panel],.penguin')].entries()){
  el.dataset.workshopPalette=colors[i%colors.length];
 }
 const layers=profiles.map((p,i)=>makeLayer(root,p,i)).filter(Boolean);
 if(!layers.length)return;
 const sprites=makeSprites(),media=matchMedia('(prefers-reduced-motion: reduce)');
 let frame=0,last=0,elapsed=0,away=false,clipDirty=true;
 const active=()=>!away&&!document.hidden&&!media.matches&&document.body.dataset.decorativePaused!=='true'&&layers.some(l=>l.visible);
 function sync(){
  if(frame){cancelAnimationFrame(frame);frame=0}
  last=0;
  const running=active();
  root.dataset.workshopMotion=running?'running':'still';
  // Keep backing buffers sharp even for offscreen surfaces after a resize.
  // Static/reduced-motion full-page views must include every painted layer.
  // Only intersecting layers receive continuous animation.
  if(!away&&!document.hidden)for(const layer of layers){
   const changed=resize(layer);
   updateClip(layer);
   // Full paint on resize and when freezing, including offscreen layers,
   // so reduced-motion and full-page captures retain all original art.
   if(changed||!running)paint(layer,elapsed,sprites);
   else if(layer.visible&&layer.clip)paint(layer,elapsed,sprites,layer.clip);
  }
  clipDirty=false;
  if(running)frame=requestAnimationFrame(tick);
 }
 function tick(now){
  frame=0;if(!active()){root.dataset.workshopMotion='still';last=0;return}
  if(last)elapsed+=Math.min((now-last)/1000,.05);
  last=now;
  if(clipDirty){for(const layer of layers)updateClip(layer);clipDirty=false}
  for(const layer of layers)if(layer.visible&&layer.clip)paint(layer,elapsed,sprites,layer.clip);
  frame=requestAnimationFrame(tick);
 }
 const invalidateClip=()=>{clipDirty=true};
 window.addEventListener('scroll',invalidateClip,{passive:true});
 window.addEventListener('resize',invalidateClip,{passive:true});
 window.visualViewport?.addEventListener('resize',invalidateClip,{passive:true});
 const resizeObserver=new ResizeObserver(()=>sync());
 const intersectionObserver=new IntersectionObserver(entries=>{
  for(const entry of entries){const layer=layers.find(l=>l.host===entry.target);if(layer)layer.visible=entry.isIntersecting}
  sync();
 });
 for(const layer of layers){resizeObserver.observe(layer.host);intersectionObserver.observe(layer.host)}
 const pauseObserver=new MutationObserver(sync);
 pauseObserver.observe(document.body,{attributes:true,attributeFilter:['data-decorative-paused']});
 document.addEventListener('visibilitychange',sync);
 media.addEventListener('change',sync);
 window.addEventListener('pagehide',()=>{away=true;sync()});
 window.addEventListener('pageshow',()=>{away=false;sync()});
 sync();
}
