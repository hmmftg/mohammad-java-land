import {scenerySvgDefs,sceneryItemMarkup,boatMarkup} from './scenery-svg.js';
export const sourcePoint=Object.freeze([118,366]);
export const regions=Object.freeze([
 {id:'territory-west-01',name:'قلعهٔ شمالی',flag:'us',country:'آمریکا',x:130,y:201,scale:.8},
 {id:'territory-west-02',name:'دژ مرکزی',flag:'il',country:'اسرائیل',x:302,y:190,scale:.92},
 {id:'territory-center',name:'شهر جنوبی',flag:'us',country:'آمریکا',x:340,y:300,scale:.68},
 {id:'territory-east',name:'قلعهٔ شرقی',flag:'il',country:'اسرائیل',x:594,y:235,scale:.86}
]);
export function flagMarkup(flag){
 const rect='<rect width="72" height="42" fill="#fff"/>';
 if(flag==='ir')return rect+'<path d="M0 0H72V14H0Z" fill="#239f40"/><path d="M0 28H72V42H0Z" fill="#da0000"/><g transform="translate(36 21)" fill="#da0000"><path d="M0-7L-1-3V5L0 7 1 5V-3ZM-3-5Q-10 0-3 5Q-7 0-3-5M3-5Q10 0 3 5Q7 0 3-5M-2-5Q-6 2 0 6Q6 2 2-5Q4 2 0 3Q-4 2-2-5Z"/></g>';
 if(flag==='il')return rect+'<path d="M0 5H72V10H0ZM0 32H72V37H0Z" fill="#0038b8"/><g transform="translate(36 21)" fill="none" stroke="#0038b8" stroke-width="1.7"><path d="M0-9L7.8 4.5H-7.8ZM0 9L7.8-4.5H-7.8Z"/></g>';
 return rect+Array.from({length:7},(_,i)=>'<rect y="'+i*84/13+'" width="72" height="'+42/13+'" fill="#b31942"/>').join('')+'<rect width="29" height="22.62" fill="#0a3161"/><g fill="#fff">'+Array.from({length:9},(_,r)=>Array.from({length:r%2?5:6},(_,c)=>'<path d="M0-1.05L.25-.3L1.05-.3L.4.17L.65.95L0 .48L-.65.95L-.4.17L-1.05-.3L-.25-.3Z" transform="translate('+ (r%2?4.8+c*4.85:2.4+c*4.85)+' '+(1.25+r*2.5)+')"/>').join('')).join('')+'</g>';
}
// Toy-block result layers are local to a fictional landmark and never change
// its scene coordinates or the selection/flight placement.
function collapseArt(){
 const block=(x,y,angle,w,h,dx,dy)=>'<g transform="translate('+x+' '+y+')"><g class="castle-fallen-block" style="--fall-x:'+dx+'px;--fall-y:'+dy+'px;--fall-angle:'+angle+'deg"><rect x="'+(-w/2)+'" y="'+(-h/2)+'" width="'+w+'" height="'+h+'" rx="2" fill="url(#living-stone)" stroke="#987149" stroke-width="1.5"/><path d="M'+(-w/2+3)+' 0H'+(w/2-3)+'" stroke="#ae8458" stroke-width="1.2"/><path d="M0 '+(-h/2+2)+'V0" stroke="#ae8458" stroke-width="1.2"/></g></g>';
 return '<g data-castle-collapse aria-hidden="true" visibility="hidden" pointer-events="none"><ellipse cx="0" cy="39" rx="61" ry="9" fill="#48673b33"/>'+
 '<path d="M-50 37V21L-37 16-29 28-12 15 0 29 15 17 26 25 40 14 51 24V37Z" fill="url(#living-stone)" stroke="#987149" stroke-width="1.8" stroke-linejoin="round"/>'+
 block(-40,-20,-28,23,29,-8,46)+block(36,-20,32,25,28,12,43)+block(0,-39,18,29,25,1,63)+block(-16,-9,-17,23,15,-9,34)+block(16,3,14,26,17,9,24)+
 '<g transform="translate(0 -66)"><g class="castle-fallen-block" style="--fall-x:24px;--fall-y:83px;--fall-angle:55deg"><path d="M-23 9L0-16L23 9Z" fill="#bd765c" stroke="#987149" stroke-width="1.8"/><path d="M-15 6L0-11L15 6" stroke="#f0c58f" fill="none"/></g></g>'+
 '<g class="castle-dust" fill="#e9d8b8" opacity=".8"><ellipse cx="-33" cy="26" rx="20" ry="11"/><ellipse cx="-6" cy="33" rx="26" ry="11"/><ellipse cx="25" cy="27" rx="23" ry="13"/><ellipse cx="49" cy="34" rx="12" ry="7"/></g></g>';
}
function flagFlames(){
 return '<g data-flag-flames visibility="hidden" aria-hidden="true" pointer-events="none"><g class="ambient castle-flames">'+
 [0,1,2].map((i)=>'<g transform="translate('+(8+i*14)+' 23)"><path d="M-9 4Q-15-5-7-15Q-7-8-3-7Q-5-21 4-28Q2-17 8-14Q15-7 11 4Q8 10 0 10Q-6 10-9 4Z" fill="#e97d3d" stroke="#c86638" stroke-width="1.1"/><path d="M-4 5Q-9-1 0-13Q0-6 4-5Q9 1 4 7Q0 10-4 5Z" fill="#ffeb89"/></g>').join('')+
 '</g><g class="ambient castle-smoke" fill="#9b9ba1" opacity=".65"><circle cx="23" cy="-13" r="5"/><circle cx="30" cy="-22" r="7"/><circle cx="38" cy="-31" r="8"/></g></g>';
}
export function renderLandscape(){
 return '<defs>'+scenerySvgDefs()+
 '<linearGradient id="living-sky" x2="0" y2="1"><stop stop-color="#84caed"/><stop offset="1" stop-color="#fff3cd"/></linearGradient>'+
 '<linearGradient id="living-sea" x2="0" y2="1"><stop stop-color="#5dc8e0"/><stop offset="1" stop-color="#277cac"/></linearGradient>'+
 '<linearGradient id="living-grass" x2=".3" y2="1"><stop stop-color="#c9e795"/><stop offset="1" stop-color="#6ca44e"/></linearGradient>'+
 '<linearGradient id="living-stone" x2="1" y2="1"><stop stop-color="#ffedc3"/><stop offset="1" stop-color="#b7895d"/></linearGradient>'+
 '<radialGradient id="living-halo"><stop stop-color="#fff8b6" stop-opacity=".95"/><stop offset="1" stop-color="#ffdc70" stop-opacity="0"/></radialGradient>'+
 '<g id="living-star"><path d="M0-12L3-3L12 0L3 3L0 12L-3 3L-12 0L-3-3Z" fill="#fff3ac" stroke="#d4a044"/></g>'+
 '<pattern id="living-bricks" width="18" height="12" patternUnits="userSpaceOnUse"><path d="M0 0H18M0 6H18M4 0V6M13 6V12" stroke="#99734d" stroke-width=".8" fill="none" opacity=".3"/></pattern>'+
 '<g id="living-castle" stroke="#987149" stroke-width="1.8" stroke-linejoin="round"><ellipse cy="39" rx="57" ry="9" fill="#48673b33" stroke="none"/><rect x="-47" y="-12" width="94" height="49" fill="url(#living-stone)"/><rect x="-46" y="-11" width="92" height="47" fill="url(#living-bricks)" stroke="none"/><path d="M-54 37V-34H-30V37ZM30 37V-34H54V37Z" fill="url(#living-stone)"/><path d="M-58-34V-46H-49V-39H-42V-46H-34V-39H-26V-34ZM26-34V-46H35V-39H42V-46H50V-39H58V-34Z" fill="#ebc68f"/><rect x="-18" y="-57" width="36" height="94" fill="url(#living-stone)"/><path d="M-23-57L0-82L23-57Z" fill="#bd765c"/><path d="M-11 37V13Q0-5 11 13V37Z" fill="#9e744f"/><path d="M-5 10V37M0 7V37M5 10V37" stroke="#765638"/><g fill="#81c8df"><rect x="-47" y="-24" width="10" height="14" rx="2"/><rect x="37" y="-24" width="10" height="14" rx="2"/><rect x="-6" y="-43" width="12" height="16" rx="3"/><rect x="-28" y="6" width="9" height="13" rx="2"/><rect x="19" y="6" width="9" height="13" rx="2"/></g><path d="M-51 26H-34M34 26H51M-15-16H-5M5-16H15M-15-59L0-77L15-59" stroke="#f0c58f" fill="none"/></g></defs>'+
 '<rect width="720" height="470" fill="url(#living-sky)"/><circle cx="602" cy="50" r="52" fill="url(#living-halo)"/><circle cx="602" cy="50" r="26" fill="#ffed9f" stroke="#eec66d" stroke-width="2"/>'+
 '<g class="ambient ambient-cloud" fill="#fffdf3" stroke="#a5cde0" stroke-width="2"><path d="M18 45Q8 25 30 25Q42 3 61 24Q80 13 95 33Q116 43 99 54H31Z"/><path d="M286 38Q274 22 296 20Q308 1 327 18Q348 9 360 27Q378 45 352 49H297Z"/></g>'+
 '<g data-sky-details aria-hidden="true" pointer-events="none"><g class="ambient sky-rays" style="transform-box:fill-box;transform-origin:center" stroke="#fff5c8" stroke-width="2.2" stroke-linecap="round">'+Array.from({length:12},(_,i)=>'<path d="M602 14V8" transform="rotate('+i*30+' 602 50)"/>').join('')+'</g>'+[[147,62,.9],[181,43,.65],[411,36,.75]].map(([x,y,s],i)=>'<g transform="translate('+x+' '+y+') scale('+s+')"><g class="ambient sky-bird" style="animation-delay:'+(-i*430)+'ms;transform-box:fill-box;transform-origin:center"><path d="M-13 0Q-7-8 0 0Q7-8 13 0" fill="none" stroke="#526f86" stroke-width="2" stroke-linecap="round"/></g></g>').join('')+'</g>'+
 '<path d="M0 165L79 59L145 136L220 46L298 142L374 64L444 139L515 50L589 145L660 83L720 156V220H0Z" fill="#9ba9ca" stroke="#7787ad" stroke-width="2"/><path d="M50 99L79 59L109 99L79 87L65 103ZM186 88L220 46L257 91L222 78L208 93ZM481 91L515 50L550 93L517 80L503 97Z" fill="#fffaf2"/>'+
 '<rect y="173" width="720" height="297" fill="url(#living-sea)"/><g class="ambient ambient-water" stroke="#d3f8f6" stroke-width="3" fill="none" stroke-linecap="round">'+Array.from({length:23},(_,i)=>'<path d="M'+i*91%680+' '+(374+i*19%86)+'q11-6 22 0t22 0" opacity=".65"/>').join('')+'</g>'+
 '<path d="M0 188Q100 163 204 181T411 186T618 174L720 191V339L680 359L617 348L556 376L486 361L420 384L350 369L283 389L208 355L144 374L78 349L0 358Z" fill="#aa9582" stroke="#8b806e" stroke-width="3"/>'+
 '<path d="M0 182Q100 157 204 175T411 180T618 168L720 185V321L680 341L617 330L556 358L486 343L420 366L350 351L283 371L208 337L144 356L78 331L0 340Z" fill="url(#living-grass)" stroke="#4e8d49" stroke-width="3"/>'+
 '<path d="M130 228Q210 250 302 201Q378 190 420 252T594 262M302 201Q334 259 340 311" stroke="#fff1cd" stroke-width="10" stroke-linecap="round" fill="none"/>'+
 [['forest-left',4,170,86,86],['forest-center',185,170,82,80],['forest-right',650,160,68,85],['tree-cluster',425,205,85,90],['tree-cluster',45,265,80,80],['village',455,285,88,68],['lighthouse',655,253,48,100],['harbour',205,335,78,56]].map(([name,x,y,width,height])=>sceneryItemMarkup(name,{x,y,width,height})).join('')+
 regions.map(({id,name,flag,x,y,scale:s})=>'<g data-landmark="'+id+'" data-flag="'+flag+'" data-landmark-state="intact" transform="translate('+x+' '+y+')"><g transform="scale('+s+')"><use data-castle-intact href="#living-castle"/>'+collapseArt()+'</g><g transform="translate(0 '+(-80*s)+')"><g data-landmark-flag style="--flag-drop:'+(80*s+17)+'px"><path d="M0 0V-40" stroke="#805b38" stroke-width="3"/><g transform="translate(2 -38)"><g class="ambient ambient-flag"><g transform="scale(.7)">'+flagMarkup(flag)+'</g></g>'+flagFlames()+'</g></g></g><g transform="translate(0 '+(37*s+15)+')"><rect x="-55" y="-12" width="110" height="24" rx="8" fill="#fff1d3" stroke="#b79763"/><text y="4" text-anchor="middle" fill="#6a4c34" font-size="12" font-weight="bold">'+name+'</text></g></g>').join('')+
 '<g data-selection pointer-events="none"><ellipse rx="66" ry="48" fill="url(#living-halo)" opacity=".55"/><ellipse rx="58" ry="40" fill="none" stroke="#fff7be" stroke-width="3" stroke-dasharray="6 5"/></g>'+
 boatMarkup({x:480,y:375,width:120,height:80})+
 '<g data-source-platform data-flag="ir" transform="translate(118 404)"><ellipse cy="20" rx="84" ry="17" fill="#286d9c55"/><path d="M-78 3Q0-22 78 3L65 22Q0 39-65 22Z" fill="#b58d5d" stroke="#896a45" stroke-width="2"/><ellipse cy="3" rx="78" ry="20" fill="#efc264" stroke="#b2813f" stroke-width="2"/><ellipse cy="3" rx="61" ry="12" fill="#fff3bb" stroke="#cda557" stroke-width="2"/><path d="M-64 4V-84" stroke="#8d6940" stroke-width="4"/><g transform="translate(-61 -80)"><g class="ambient ambient-flag"><g transform="scale(.8)">'+flagMarkup('ir')+'</g></g></g><rect x="-66" y="32" width="132" height="24" rx="9" fill="#eff3db" stroke="#608e4c"/><text y="49" text-anchor="middle" fill="#346a3c" font-size="13" font-weight="bold">پایگاه ایران</text></g>'+
 '<g transform="translate(118 366)"><g data-source-art transform="translate(-36 -36) scale(.9)"></g></g>'+
 '<g data-trail pointer-events="none"></g><g data-arrival pointer-events="none"></g><g data-flight visibility="hidden" pointer-events="none"><ellipse rx="55" ry="48" fill="url(#living-halo)" opacity=".55"/><g data-flight-art transform="translate(-44 -44) scale(1.1)"></g></g>';
}
