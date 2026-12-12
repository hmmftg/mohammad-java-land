// Original maritime illustrations, not raster crops. Geometry uses the
// existing page coordinates; decorations never become interactive hit areas.
const paint=n=>'url(#g2-sea-'+n+')';
const palette={glass:['#f2ffff','#b3e4ed','#6bb5cb'],water:['#b8f5fb','#58c4df','#287fa8'],gold:['#fff1bb','#e5b55c','#a8793d'],soil:['#d9aa76','#a9774f','#80523c'],leaf:['#e0efa0','#91c578','#47884c'],hull:['#b1dce4','#639fb6','#35627e'],cream:['#fff9e4','#efd8ac','#bb9665'],roof:['#f4af89','#cb785d','#974d48'],navy:['#8cb7c9','#507991','#38566e']};
export function seaDefs(){
 return Object.entries(palette).map(([id,c])=>'<linearGradient id="g2-sea-'+id+'" x2=".8" y2="1"><stop stop-color="'+c[0]+'"/><stop offset=".48" stop-color="'+c[1]+'"/><stop offset="1" stop-color="'+c[2]+'"/></linearGradient>').join('')+'<radialGradient id="g2-sea-light"><stop stop-color="#fffad5" stop-opacity=".95"/><stop offset="1" stop-color="#ffd982" stop-opacity="0"/></radialGradient>';
}
const shadow=(x,y,w,h)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="#345b6530"/>';
const wrap=(name,x,y,w,h,vw,vh,art)=>'<svg class="sea-vector" data-sea-vector="'+name+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" viewBox="0 0 '+vw+' '+vh+'" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false" style="overflow:hidden;pointer-events:none">'+art+'</svg>';
const stars=(points)=>points.map(([x,y])=>'<path class="sea-glint" transform="translate('+x+' '+y+')" d="M0-5L1-1 5 0 1 1 0 5-1 1-5 0-1-1Z" fill="#fff3ba" stroke="#d7a651" stroke-width=".6"/>').join('');
function water(){
 return shadow(50,91,36,5)+'<path d="M20 14H80L74 79Q72 89 50 89T26 79Z" fill="'+paint('glass')+'" stroke="#4b8da5" stroke-width="2"/>'+
 '<path d="M24 49Q37 43 50 49T76 49L72 78Q70 85 50 85T28 78Z" fill="'+paint('water')+'" stroke="#338bb0" stroke-width="1.2"/><ellipse cx="50" cy="14" rx="31" ry="7" fill="#e1faff" stroke="#518ca3" stroke-width="2"/><ellipse cx="50" cy="14" rx="26" ry="4" fill="none" stroke="#9bd1db"/>'+
 '<path d="M29 24L33 71M35 27L37 46M71 26L68 66" fill="none" stroke="#f1ffff" stroke-width="2.5"/><g class="sea-ripple" fill="none" stroke="#d8fbff" stroke-width="1.7"><path d="M29 53Q39 49 50 53T71 53M32 77Q43 73 52 77T68 77"/></g>'+
 [[39,69,3],[59,60,2],[50,79,2.4],[66,72,1.8]].map(([x,y,r],i)=>'<circle class="sea-bubble" style="animation-delay:'+(-i*180)+'ms" cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#d7faff" stroke="#5bb5d0" stroke-width=".7"/>').join('')+
 '<path d="M30 81Q50 91 70 81" fill="none" stroke="#e2fbff" stroke-width="1.5"/>'+stars([[86,24],[16,57]]);
}
function soil(){
 return shadow(50,90,42,6)+'<path d="M8 57Q50 35 92 57L83 79Q50 100 17 79Z" fill="'+paint('gold')+'" stroke="#95713e" stroke-width="1.8"/><ellipse cx="50" cy="56" rx="41" ry="17" fill="#f3d09a" stroke="#ab8250" stroke-width="1.5"/><ellipse cx="50" cy="56" rx="36" ry="13" fill="'+paint('soil')+'" stroke="#8f6244" stroke-width="1.2"/>'+
 Array.from({length:22},(_,i)=>'<ellipse cx="'+(23+i*17%55)+'" cy="'+(50+i*7%14)+'" rx="'+(1.3+i%3*.45)+'" ry="1.1" fill="'+['#e6bb86','#926144','#bd8858'][i%3]+'"/>').join('')+
 '<g transform="translate(50 53)"><g class="sea-sprout" style="transform-box:view-box;transform-origin:0 0"><path d="M0 0Q-3-15 0-31" fill="none" stroke="#4b8654" stroke-width="2.2"/><path d="M-1-12Q-21-26-24-15Q-22-4-1-12ZM0-23Q13-40 23-32Q21-20 0-23Z" fill="'+paint('leaf')+'" stroke="#4f8750" stroke-width="1.2"/><path d="M-2-12L-17-15M2-24L17-30" stroke="#d9eea6" stroke-width="1.1"/></g></g>'+
 '<path d="M18 72Q50 92 82 72M22 78Q50 94 78 78" stroke="#fff1b7" fill="none" stroke-width="1.6"/>'+Array.from({length:9},(_,i)=>'<path d="M'+(21+i*7)+' '+(76+Math.sin(i*Math.PI/8)*7)+'l3 3-3 3-3-3Z" fill="#af7f44" opacity=".8"/>').join('');
}
function shrine(){
 const minaret=x=>'<g transform="translate('+x+' 0)"><path d="M-5 64V35H5V64Z" fill="'+paint('gold')+'" stroke="#9a713b"/><path d="M-7 35L0 22L7 35Z" fill="'+paint('gold')+'" stroke="#9a713b"/><path d="M0 22V15M-7 43H7" stroke="#b48b44" stroke-width="1.4"/><path d="M-2 39V61" stroke="#fff4ba"/></g>';
 return shadow(50,93,42,5)+'<path d="M8 26L50 9L92 26V80L50 95L8 80Z" fill="'+paint('gold')+'" stroke="#946c37" stroke-width="1.9"/><path d="M8 26L50 42L92 26V80L50 95L8 80Z" fill="#bc9658" stroke="#946c37"/><path d="M15 35L50 47L85 35V75L50 88L15 75Z" fill="#547d72" stroke="#e9c574" stroke-width="2"/><path d="M50 42V95M8 26L50 42 92 26" fill="none" stroke="#f9de8d" stroke-width="2.5"/>'+
 minaret(29)+minaret(71)+'<path d="M38 65V47Q50 24 62 47V65Z" fill="'+paint('gold')+'" stroke="#a37836" stroke-width="1.2"/><path d="M50 35V25M42 47Q50 33 58 47" fill="none" stroke="#fff2b0" stroke-width="1.6"/><path d="M44 65V56Q50 49 56 56V65Z" fill="#325f61" stroke="#edcd7c"/>'+
 '<path d="M18 71L50 82L82 71M18 40L50 51L82 40" fill="none" stroke="#f4d786" stroke-width="1.3"/>'+stars([[17,49],[83,49],[50,19],[50,85]]);
}
export function specialMarkup(name,x){
 const renderer={water,soil,shrine}[name];if(!renderer)throw Error('Unknown special object: '+name);
 return wrap(name,x,88,204,220,100,100,renderer());
}
function cabinWindow(x,y,w,h){
 return '<g transform="translate('+x+' '+y+')"><rect width="'+w+'" height="'+h+'" rx="3" fill="'+paint('glass')+'" stroke="#42728a" stroke-width="2"/><path d="M'+w/2+' 0V'+h+'M0 '+h/2+'H'+w+'" stroke="#f3f5d9" stroke-width="1.2"/><path d="M3 5L7 2" stroke="#fff" stroke-width="1.4"/><rect class="sea-window" x="2" y="2" width="'+(w-4)+'" height="'+(h-4)+'" rx="2" fill="#ffe4a5" opacity=".25"/></g>';
}
export function shipMarkup(){
 return wrap('ship',420,94,468,196,468,196,
 shadow(234,177,200,12)+
 '<g class="sea-wake" fill="none" stroke="#e0f9f8" stroke-width="3" stroke-linecap="round"><path d="M12 171Q35 162 58 171T104 171T150 171M280 179Q307 171 334 179T388 179T442 179M31 187Q55 181 79 187T127 187"/></g>'+
 '<path d="M0 84H468L424 160Q234 192 43 160Z" fill="'+paint('hull')+'" stroke="#2e5e76" stroke-width="3.6" stroke-linejoin="round"/><path d="M17 104H450M45 145Q234 176 423 145" stroke="#f0d894" stroke-width="3.4" fill="none"/><path d="M38 152Q234 183 430 152" stroke="#315d74" stroke-width="2" fill="none"/>'+
 '<path d="M40 77H428L413 102H55Z" fill="'+paint('gold')+'" stroke="#9b794c" stroke-width="2"/><rect x="123" y="39" width="173" height="44" rx="6" fill="'+paint('cream')+'" stroke="#aa8656" stroke-width="2.3"/><rect x="164" y="16" width="83" height="25" rx="4" fill="'+paint('cream')+'" stroke="#aa8656" stroke-width="2"/><path d="M155 16H257L244 8H167Z" fill="'+paint('navy')+'" stroke="#587486" stroke-width="2"/>'+
 [133,166,200,234,268].map(x=>cabinWindow(x,46,22,25)).join('')+cabinWindow(174,21,28,15)+cabinWindow(208,21,28,15)+
 '<path d="M311 76V30H342V76Z" fill="'+paint('roof')+'" stroke="#925c48" stroke-width="2"/><rect x="306" y="27" width="41" height="8" rx="3" fill="'+paint('navy')+'" stroke="#4e6574"/><path d="M315 43H338M315 50H338" stroke="#f9dcad" stroke-width="3"/>'+
 '<g class="production-ship-smoke" fill="#f8f6e8" stroke="#c5d5d4" stroke-width="1.3"><circle cx="326" cy="20" r="7"/><circle cx="340" cy="15" r="9"/><circle cx="356" cy="12" r="10"/><circle cx="371" cy="10" r="7"/></g>'+
 '<path d="M387 76V22" stroke="#85603d" stroke-width="3"/><g transform="translate(389 23)"><g class="sea-pennant" style="transform-box:view-box;transform-origin:0 0"><path d="M0 0Q15-4 30 0V8Q15 4 0 8Z" fill="#239f40"/><path d="M0 8Q15 4 30 8V16Q15 12 0 16Z" fill="#fff"/><path d="M0 16Q15 12 30 16V24Q15 20 0 24Z" fill="#da0000"/><path d="M15 8V16" stroke="#da0000" stroke-width="1.7"/></g></g>'+
 '<g stroke="#c8a772" stroke-width="2.2"><path d="M52 77V61M83 77V61M113 77V61M352 77V61M381 77V61M412 77V61M52 62H113M352 62H412" fill="none"/></g>'+
 [88,148,208,268,328,388].map(x=>'<g transform="translate('+x+' 128)"><circle r="12" fill="'+paint('gold')+'" stroke="#8e6e42" stroke-width="1.5"/><circle r="8" fill="'+paint('glass')+'" stroke="#376c87" stroke-width="2"/><path d="M-5-3L-2-6" stroke="#fff" stroke-width="1.5"/></g>').join('')+
 [75,393].map(x=>'<g transform="translate('+x+' 88)"><circle r="13" fill="#f9f5e4" stroke="#a46d58" stroke-width="2"/><circle r="7" fill="#6693a5"/><path d="M-9-9L-5-5M9-9L5-5M-9 9L-5 5M9 9L5 5" stroke="#d8795b" stroke-width="5"/></g>').join('')+
 '<g transform="translate(234 151)" stroke="#f4db9f" stroke-width="2.8" fill="none"><circle cy="-11" r="3"/><path d="M0-8V10M-8-4H8M-10 3Q0 17 10 3"/></g>');
}
export function shoreMarkup(){
 const bird=(x,y,s)=>'<g transform="translate('+x+' '+y+') scale('+s+')"><path class="sea-bird" d="M-16 0Q-8-10 0 0Q8-10 16 0" fill="none" stroke="#5e8692" stroke-width="2" stroke-linecap="round"/></g>';
 const tree=(x,y,s)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+shadow(0,4,24,4)+'<path d="M-3-16H3V5H-3Z" fill="#a17a4c" stroke="#795839"/><g class="sea-leaves" style="transform-box:view-box;transform-origin:0 0"><path d="M0-48L-13-28H-7L-21-12H-10L-24 0H24L10-12H21L7-28H13Z" fill="'+paint('leaf')+'" stroke="#548653" stroke-width="1.4"/><path d="M0-44L-8-28H0L-12-12H-3L-15-2H0Z" fill="#e2efaf" opacity=".6"/></g></g>';
 return '<g data-sea-vector="shore" class="sea-vector" pointer-events="none" aria-hidden="true"><path d="M45 238Q105 222 165 236T298 233T377 241L365 268H58Z" fill="#c6d89d" stroke="#8ca780" stroke-width="2"/><path d="M65 241Q145 232 223 243T365 244" fill="none" stroke="#f5e7b6" stroke-width="4"/>'+bird(100,136,.95)+bird(163,120,.72)+bird(215,150,.8)+tree(254,238,.85)+tree(299,239,1)+tree(343,241,.76)+'<g data-water-light="maritime" aria-hidden="true" pointer-events="none">'+Array.from({length:13},(_,i)=>'<g transform="translate('+(408+i*38)+' '+(275+(i%3)*5)+')"><path class="environment-shimmer" style="animation-delay:'+(-i*230)+'ms;transform-box:fill-box;transform-origin:center" d="M-15 0Q0 -3 15 0" stroke="#d8f6f1" stroke-width="2.8" fill="none" stroke-linecap="round"/></g>').join('')+'<path d="M63 266Q145 256 225 269T363 267" stroke="#f4f3d9" stroke-width="3" fill="none" class="environment-foam" style="transform-box:fill-box;transform-origin:center"/></g><g data-shore-details aria-hidden="true">'+[86,125,179,221].map((x,i)=>'<g transform="translate('+x+' '+(251+i%2*4)+')"><g class="sea-flower" style="animation-delay:'+(-i*280)+'ms;transform-box:view-box;transform-origin:0 0"><path d="M0 2V-10M0-3Q-7-9-9-4Q-4 0 0-3M0-5Q6-11 8-7Q5-3 0-5" fill="#91b872" stroke="#60874e" stroke-width="1"/><circle cy="-11" r="4" fill="'+['#f5c96f','#e99b87','#f7e5a5','#c6a9dc'][i]+'" stroke="#b48b66" stroke-width=".8"/><circle cy="-11" r="1.5" fill="#e1a34b"/></g></g>').join('')+[[105,260],[201,264],[320,254]].map(([x,y])=>'<g transform="translate('+x+' '+y+')"><path d="M-5 0Q-6-8 0-7Q6-8 5 0Z" fill="#f3e5c4" stroke="#ad9a79" stroke-width=".8"/><path d="M0-6V0M-3-4L-1 0M3-4L1 0" fill="none" stroke="#c6ad88" stroke-width=".6"/></g>').join('')+'</g><path d="M52 276Q73 270 94 276T136 276M174 269Q196 263 218 269T262 269" class="sea-wake" fill="none" stroke="#bce6ed" stroke-width="2"/></g>';
}
