// Native, hand-authored scenery for the living first drawing.
// Each placed object is a stationary outer group with local vector motion.
// No atlas, image, foreignObject, external URL or raster trace is used.
const paint=n=>'url(#g1-scene-'+n+')';
const palette={
 pine:['#c9e795','#79b75f','#326e47'],leaf:['#e0efa6','#91c569','#4b8a4d'],
 dark:['#a4cf78','#508d52','#285f43'],wood:['#d4ad74','#a77a4a','#795137'],
 wall:['#fff4d5','#edcea0','#bd8b59'],roof:['#f5ad87','#d6795d','#984b48'],
 blue:['#d7f5ff','#83cce7','#467ca9'],slate:['#91b6d2','#678cae','#405e81'],
 white:['#fffbed','#f0e2c7','#c5b29d'],hull:['#f0b575','#bf794b','#805139'],
 gold:['#fff2a7','#e7b550','#a97737'],sail:['#fffdf1','#fff0c8','#d6ba85']
};
export function scenerySvgDefs(){
 return Object.entries(palette).map(([id,c])=>'<linearGradient id="g1-scene-'+id+'" x1="0" y1="0" x2=".82" y2="1"><stop stop-color="'+c[0]+'"/><stop offset=".48" stop-color="'+c[1]+'"/><stop offset="1" stop-color="'+c[2]+'"/></linearGradient>').join('')+
 '<linearGradient id="g1-scene-beam" x1="1" y1=".5" x2="0" y2=".5"><stop stop-color="#fff5a9" stop-opacity=".7"/><stop offset="1" stop-color="#fff6c1" stop-opacity="0"/></linearGradient>'+
 '<radialGradient id="g1-scene-light"><stop stop-color="#fffbd0" stop-opacity=".92"/><stop offset=".48" stop-color="#ffdc7a" stop-opacity=".6"/><stop offset="1" stop-color="#ffd36c" stop-opacity="0"/></radialGradient>';
}
const group=(x,y,s,body)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+body+'</g>';
const motion=(x,y,kind,body,delay=0)=>'<g transform="translate('+x+' '+y+')"><g class="ambient vector-'+kind+'" style="transform-box:view-box;transform-origin:0 0;animation-delay:'+delay+'ms">'+body+'</g></g>';
const shadow=(x,y,rx,ry)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="#365b4630"/>';
function pine(variant=0){
 const color=paint(variant%2?'dark':'pine');
 const foliage='<path d="M0-57L-12-36H-6L-19-20H-12L-24-4Q-13 1 0-3Q13 1 24-4L12-20H19L6-36H12Z" fill="'+color+'" stroke="#396f46" stroke-width="1.25" stroke-linejoin="round"/>'+
 '<path d="M0-57L-7-36H0L-12-20H-3L-15-6Q-8-4 0-6Z" fill="#d2ed99" opacity=".55"/>'+
 '<path d="M-9-33Q0-29 9-33M-14-17Q0-12 14-17M-18-6Q0-1 18-6" fill="none" stroke="#367443" stroke-width="1.1" opacity=".58"/>'+
 '<path d="M0-48V-12M-5-27L0-22 6-27" fill="none" stroke="#f0f9b9" stroke-width=".75" opacity=".65"/>';
 return '<g data-vector-tree="pine">'+shadow(0,6,24,4)+'<path d="M-3-15H3V7H-3Z" fill="'+paint('wood')+'" stroke="#795839"/>'+motion(0,0,'tree-sway',foliage,-variant*390)+'</g>';
}
function broad(variant=0){
 const leaves='<path d="M-22-17Q-33-28-23-40Q-24-52-10-52Q0-65 13-54Q29-55 30-40Q40-24 26-15Q18-6 4-10Q-13-3-22-17Z" fill="'+paint('leaf')+'" stroke="#4c8147" stroke-width="1.4"/>'+
 '<path d="M-22-28Q-12-34-4-25Q7-36 17-28Q24-35 31-31Q34-18 25-15Q12-8 4-10Q-15-5-22-17Z" fill="#427e4c" opacity=".35"/>'+
 '<path d="M-19-41Q-17-48-9-47M1-53Q9-58 15-49M18-38Q24-42 28-35" stroke="#e6f4b4" stroke-width="2.2" fill="none" stroke-linecap="round"/>'+
 '<path d="M-15-20L-9-25M10-18L17-22M-6-38L1-41" stroke="#55854a" stroke-width="1.3"/>'+
 (variant%2?'<g fill="#eab75a" stroke="#ad863a" stroke-width=".65"><circle cx="-16" cy="-26" r="2.7"/><circle cx="11" cy="-34" r="2.5"/><circle cx="19" cy="-19" r="2.2"/></g>':'');
 return '<g data-vector-tree="broad">'+shadow(0,6,29,5)+'<path d="M-5 7L-3-19-14-31-10-34 2-23 13-37 16-33 5-15 5 7Z" fill="'+paint('wood')+'" stroke="#795839" stroke-width="1.3"/><path d="M0 5V-12" stroke="#d7a773" stroke-width="1.2"/>'+motion(0,0,'tree-sway',leaves,-variant*530)+'</g>';
}
const flower=(x,y,c)=>'<g transform="translate('+x+' '+y+')"><path d="M0 4V-2M0 2L-3 0" stroke="#4b8b51" stroke-width="1.1"/><path d="M0-4Q-5-8-5-3Q-6 1-1 0Q3 4 5 0Q7-5 0-4Z" fill="'+c+'" stroke="#c89d50" stroke-width=".5"/><circle r="1.4" fill="#e6b849"/></g>';
const forestVariants={
 'forest-left':[[18,57,.76,'pine'],[50,52,.83,'pine'],[80,58,.68,'pine'],[32,84,.95,'broad'],[70,91,.9,'pine']],
 'forest-center':[[18,60,.72,'pine'],[49,52,.85,'broad'],[80,63,.75,'pine'],[28,88,.87,'pine'],[67,88,.82,'broad']],
 'forest-right':[[20,58,.7,'broad'],[51,51,.88,'pine'],[78,64,.72,'pine'],[28,91,.88,'pine'],[71,89,.8,'broad']],
 'tree-cluster':[[27,67,.83,'pine'],[72,66,.85,'pine'],[48,91,1,'broad']]
};
function forest(name){
 return '<g class="vector-scenery-forest">'+shadow(50,88,45,9)+forestVariants[name].map(([x,y,s,kind],i)=>group(x,y,s,kind==='pine'?pine(i+1):broad(i+1))).join('')+flower(12,89,'#fff6bc')+flower(86,92,'#edc0c6')+flower(54,96,'#fff6bc')+'</g>';
}
function windowArt(x,y,w,h,lit=false){
 return '<g transform="translate('+x+' '+y+')"><rect width="'+w+'" height="'+h+'" rx="1.4" fill="'+paint('blue')+'" stroke="#896a4d" stroke-width="1.1"/>'+
 (lit?'<rect class="ambient vector-window-glow" x=".7" y=".7" width="'+(w-1.4)+'" height="'+(h-1.4)+'" rx="1" fill="#ffe2a0" opacity=".8"/>':'')+
 '<path d="M'+w/2+' 0V'+h+'M0 '+h/2+'H'+w+'" stroke="#f9edce" stroke-width=".9"/><path d="M1 3L3 1" stroke="#effcff" stroke-width=".9"/><path d="M-1 '+(h+1)+'H'+(w+1)+'" stroke="#b48b60" stroke-width="1.3"/></g>';
}
function cottage(roof,lit,smoke=false){
 return '<g data-vector-house="true">'+shadow(0,29,26,4)+'<path d="M-20 1H20V29H-20Z" fill="'+paint('wall')+'" stroke="#97764f" stroke-width="1.4"/><path d="M20 1L27-5V23L20 29Z" fill="#c59b6d" stroke="#97764f" stroke-width="1.2"/>'+
 '<path d="M8-22H14V-5H8Z" fill="#bd8264" stroke="#925e49"/><path d="M7-23H15" stroke="#eed0a6" stroke-width="2"/>'+
 (smoke?'<g class="ambient vector-chimney-smoke" fill="#fffdf2" opacity=".68"><circle cx="12" cy="-27" r="3"/><circle cx="16" cy="-33" r="4"/><circle cx="23" cy="-38" r="5"/></g>':'')+
 '<path d="M-24 1L0-23 24 1Z" fill="'+paint(roof)+'" stroke="#815c50" stroke-width="1.6" stroke-linejoin="round"/><path d="M0-23L7-28 31-4 24 1Z" fill="'+paint(roof)+'" stroke="#815c50" stroke-width="1.3"/>'+
 '<path d="M-15-7H15M-9-13H9M-19-2H19M2-21L26-1" stroke="#fff1cd" opacity=".45" stroke-width="1.1"/>'+
 '<path d="M-5 29V15Q0 9 5 15V29Z" fill="'+paint('wood')+'" stroke="#80583a" stroke-width="1.1"/><circle cx="3" cy="21" r="1" fill="#f3d37e"/>'+
 windowArt(-16,7,9,10,lit)+windowArt(8,7,9,10,!lit)+
 '<path d="M-19 25H-9M9 25H19M-16 3H-10M12 3H18" stroke="#c8a378" stroke-width=".9"/><path d="M-8 30H8" stroke="#a98b63" stroke-width="2"/></g>';
}
function village(){
 return '<g class="vector-scenery-village">'+shadow(61,67,56,8)+
 '<path d="M8 65Q46 56 70 68T113 63" fill="none" stroke="#f0ddb3" stroke-width="5" stroke-linecap="round"/>'+
 group(24,30,.7,cottage('roof',true))+group(78,26,.76,cottage('slate',false,true))+group(48,48,.85,cottage('roof',false))+group(98,53,.57,cottage('slate',true))+
 flower(8,68,'#f5bfcb')+flower(35,76,'#fff5b4')+flower(105,75,'#fff5b4')+'</g>';
}
function lighthouse(){
 return '<g class="vector-scenery-lighthouse">'+shadow(24,96,21,4)+
 '<path d="M6 95L10 87 36 87 43 95Z" fill="#ac9b82" stroke="#887763" stroke-width="1.3"/>'+
 '<path d="M12 91L17 24H31L36 91Z" fill="'+paint('white')+'" stroke="#9b8265" stroke-width="1.4"/>'+
 '<path d="M15 74H33L34 82H14ZM17 50H31L32 60H16ZM18 30H30L31 39H17Z" fill="'+paint('roof')+'"/>'+
 '<path d="M20 29L17 86" stroke="#fff9e8" stroke-width="1.6" opacity=".8"/>'+
 '<path d="M20 91V80Q24 75 28 80V91Z" fill="'+paint('wood')+'" stroke="#896341"/><rect x="22" y="46" width="4" height="9" rx="2" fill="'+paint('blue')+'" stroke="#8b7b68"/>'+
 '<path d="M10 24H38V28H10Z" fill="'+paint('slate')+'" stroke="#526778"/><path d="M10 21V27M17 21V27M24 21V27M31 21V27M38 21V27M9 21H39" stroke="#6b8496" stroke-width="1.4"/>'+
 '<rect x="14" y="12" width="20" height="13" rx="1.6" fill="'+paint('blue')+'" stroke="#4d6c84" stroke-width="1.3"/>'+
 motion(24,18,'lighthouse-beam','<path d="M0-3L-82-23Q-91 0-82 23L0 3Z" fill="'+paint('beam')+'"/>')+
 '<circle class="ambient vector-window-glow" cx="24" cy="18" r="12" fill="'+paint('light')+'"/><circle cx="24" cy="18" r="3.6" fill="#fff8b6" stroke="#d8ae57"/><path d="M19 13V24M29 13V24" stroke="#687e8b" stroke-width="1.2"/>'+
 '<path d="M10 12L24 2L38 12Z" fill="'+paint('roof')+'" stroke="#8d5548" stroke-width="1.5"/><path d="M15 11L24 5" stroke="#ffd0af" stroke-width="1.5"/><circle cx="24" cy="2" r="1.7" fill="'+paint('gold')+'"/></g>';
}
function harbour(){
 return '<g class="vector-scenery-harbour">'+
 '<g class="ambient vector-wake" fill="none" stroke="#d5f7f6" stroke-width="1.8" stroke-linecap="round"><path d="M4 53Q14 49 24 53T44 53M50 61Q65 57 80 61T110 61M9 70Q20 66 31 70T53 70"/></g>'+
 '<g stroke="#795a3f" stroke-width="1.4"><path d="M15 38V61M31 35V60M82 34V54M101 26V50" stroke-width="4"/><path d="M8 25L97 12L113 31L24 45Z" fill="'+paint('wood')+'"/><path d="M24 45L113 31V39L24 53Z" fill="#9a6f47"/>'+
 Array.from({length:10},(_,i)=>'<path d="M'+(15+i*8)+' '+(24-i*1.17)+'l16 19" stroke="#85603e" stroke-width="1"/>').join('')+
 '<path d="M18 29V15M49 24V10M89 18V4M104 34V20" stroke="#9e7952" stroke-width="3"/><path d="M18 17Q33 28 49 12Q70 21 89 6M89 6Q97 22 104 22" fill="none" stroke="#e3d1a2" stroke-width="1.6"/></g>'+
 '<g transform="translate(57 31)"><rect x="-7" y="-7" width="14" height="12" fill="'+paint('wood')+'" stroke="#815e3e"/><path d="M-7-7L7 5M7-7L-7 5" stroke="#e8c996" stroke-width="1"/></g>'+
 motion(101,58,'buoy','<ellipse cy="3" rx="7" ry="3" fill="#b8e4ed"/><path d="M-4 2V-4Q0-8 4-4V2Z" fill="#df755b" stroke="#a75946"/><path d="M-4-1H4" stroke="#fff1d7" stroke-width="1.8"/>')+'</g>';
}
export function boatMarkup({x=0,y=0,width=120,height=80}={}){
 const hull='<g class="vector-boat-body"><path d="M12 48H108L95 65Q60 76 27 65Z" fill="'+paint('hull')+'" stroke="#80543a" stroke-width="1.8" stroke-linejoin="round"/>'+
 '<path d="M17 53H104M23 60Q59 69 99 59" stroke="#f3d095" stroke-width="2" fill="none"/>'+
 '<path d="M25 42H82L96 48H16Z" fill="'+paint('gold')+'" stroke="#a9814d" stroke-width="1.3"/>'+
 '<rect x="30" y="30" width="28" height="17" rx="3" fill="'+paint('wall')+'" stroke="#9f7a4c"/><path d="M27 30H61L56 25H33Z" fill="'+paint('roof')+'" stroke="#94624e"/>'+
 windowArt(34,33,8,7,true)+windowArt(45,33,8,7,false)+
 '<path d="M65 45V8" stroke="#87603e" stroke-width="2.7"/><path d="M65 11L38 24L65 38Z" fill="'+paint('sail')+'" stroke="#b89a6a" stroke-width="1.25"/><path d="M65 11L91 30L65 42Z" fill="'+paint('blue')+'" stroke="#527b91" stroke-width="1.3"/><path d="M65 17L80 30L65 35M61 17L47 24" fill="none" stroke="#fff7d9" stroke-width="1.3"/>'+
 motion(65,7,'sail-flag','<path d="M0 0Q7-4 15 0V7Q8 4 0 8Z" fill="#edb65f" stroke="#a57c45"/>')+
 '<path d="M65 10L18 47M65 10L103 47" stroke="#b39a70" stroke-width=".9"/><g fill="#f2db9f" stroke="#8b694a">'+[38,58,78].map(cx=>'<circle cx="'+cx+'" cy="58" r="3.7"/><circle cx="'+cx+'" cy="58" r="2" fill="#78bfd9"/>').join('')+'</g>'+
 '<circle cx="93" cy="48" r="6" fill="#fff2d6" stroke="#c46b57" stroke-width="3"/><circle cx="93" cy="48" r="2.8" fill="#ba8759"/></g>';
 return '<g data-vector-scenery="boat" class="vector-scenery-item" transform="translate('+x+' '+y+') scale('+width/120+' '+height/80+')" aria-hidden="true">'+
 '<g class="ambient vector-wake" stroke="#e0fbfa" fill="none" stroke-width="2.2" stroke-linecap="round"><path d="M3 70Q16 65 29 70T55 70M61 75Q73 70 85 75T109 75M5 77Q14 74 23 77"/></g>'+
 '<g class="ambient ambient-boat">'+hull+'</g></g>';
}
export function sceneryItemMarkup(name,{x,y,width,height}){
 const sizes=forestVariants[name]?[100,100]:name==='village'?[120,80]:name==='lighthouse'?[48,100]:name==='harbour'?[120,75]:null;
 if(!sizes)throw new Error('Unknown Game 1 scenery: '+name);
 const art=forestVariants[name]?forest(name):name==='village'?village():name==='lighthouse'?lighthouse():harbour();
 const scale=Math.min(width/sizes[0],height/sizes[1]);
 return '<g data-vector-scenery="'+name+'" class="vector-scenery-item" aria-hidden="true" transform="translate('+(x+(width-sizes[0]*scale)/2)+' '+(y+height-sizes[1]*scale)+') scale('+scale+')">'+art+'</g>';
}
