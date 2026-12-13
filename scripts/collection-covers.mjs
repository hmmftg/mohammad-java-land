import {scenerySvgDefs,sceneryItemMarkup,boatMarkup} from '../public/illustrated/first/scenery-svg.js';
import {seaDefs,specialMarkup,shipMarkup} from '../public/illustrated/second/maritime-svg.js';
import {workshopDefs,workshopMarkup} from '../public/illustrated/third/workshop-svg.js';

// Static, noninteractive previews of the actual authored artwork. No runtime
// game controller, external resource, or duplicated artwork implementation.
function paintCover(svg,name){
 const palettes={first:['#d9eef4','#f8e6ab','#8ac3b0'],second:['#e1f3f5','#d8eee4','#8fc6d7'],third:['#f3e5d6','#f9e9d9','#d9c7e9']};
 const [light,warm,edge]=palettes[name],prefix='cover-'+name+'-';
 const grad=(id,a,b)=>'<linearGradient id="'+prefix+id+'" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>';
 const p=(d,stroke,w=1,fill='none')=>'<path d="'+d+'" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" fill="'+fill+'"/>';
 const dot=(x,y,r,fill)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'"/>';
 const g=(tag,body)=>'<g data-cover-paint="'+tag+'">'+body+'</g>';
 const star=(x,y,s,color)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+p('M0-6L1.5-1.5 6 0 1.5 1.5 0 6-1.5 1.5-6 0-1.5-1.5Z','#fff8e2',.6,color)+'</g>';
 const shades=['#f1d3df','#c1e5d6','#c9e6f4','#f4ddb1','#e1d3ef','#f3d4b8'];
 let defs=grad('paper',light,warm)+grad('rim','#fffdf3',edge);
 if(name==='third')defs+=shades.map((s,i)=>grad('card-'+i,'#fffdf4',s)).join('');
 svg=svg.replace('</defs>',defs+'</defs>');
 svg=svg.replace('<rect width="480" height="270" fill="'+light+'"/>','<rect width="480" height="270" fill="url(#'+prefix+'paper)"/>');
 if(name==='first'){
  const sun='<circle cx="420" cy="48" r="25" fill="#ffe4a0"/>';
  const ray=g('sun-rays',Array.from({length:12},(_,i)=>'<g transform="translate(420 48) rotate('+(i*30)+')">'+p('M-3-28Q-4-34 0-38Q4-34 3-28Z','#dfb25d',.65,i%2?'#fff1c6':'#f6cf77')+'</g>').join(''));
  const face=g('sun-face',dot(413,46,3.8,'#fff9e2')+dot(427,46,3.8,'#fff9e2')+dot(413,46,2,'#986d46')+dot(427,46,2,'#986d46')+dot(412.5,45.2,.7,'#fff')+dot(426.5,45.2,.7,'#fff')+p('M408 40Q412 37 416 40M424 40Q428 37 432 40','#af8150',1.25)+p('M414 54Q420 61 426 54','#a97745',1.4)+dot(408,53,2.4,'#efaa93')+dot(432,53,2.4,'#efaa93'));
  svg=svg.replace(sun,ray+sun+face);
  // Paint tiny leaf highlights within the original canopy groups, below
  // foreground art. Original scene shapes and positions are retained.
  svg=svg.replace(/(<g class="ambient vector-tree-sway"[^>]*>)/g,'$1');
  svg=svg.replace('</svg>\n',g('water-light',[[34,235],[107,218],[170,253],[389,241],[442,220]].map(([x,y])=>p('M'+(x-12)+' '+y+'q12-5 24 0','#e8fafa',1.7)+p('M'+(x-6)+' '+(y+5)+'q6-2 12 0','#fff2c6',1)).join(''))+'</svg>\n');
 }else if(name==='second'){
  // Existing window pane geometry is taken from the shared ship module.
  let idx=0;
  svg=svg.replace(/(<g transform="translate\((?:133|166|200|234|268|174|208) (?:46|21)\)"><rect width="(\d+)" height="(\d+)" rx="3"[^>]*\/>)/g,(_,head,w,h)=>{
   const i=idx++;
   return head+g('cabin-'+i,'<g transform="scale('+Number(w)/20+' '+Number(h)/22+')"><rect x="2" y="2" width="16" height="18" rx="1" fill="#f3ddb0"/><rect x="3" y="13" width="14" height="2" rx=".5" fill="#a9855b"/>'+[0,1,2].map(j=>'<rect x="'+(4+j*3)+'" y="'+(7+j%2)+'" width="2.5" height="'+(6-j%2)+'" rx=".4" fill="'+['#d98d83','#8ab8bb','#a8be82'][(i+j)%3]+'"/>').join('')+p('M14 13V8M12 8H16','#b28e56',.7)+p('M12 8L13 5H15L16 8Z','#ae8d56',.5,'#fff0ab')+'</g>');
  });
  if(idx!==7)throw Error('Expected seven original cabin windows, got '+idx);
  svg=svg.replace('</svg>\n',g('sea-light',[[28,245],[92,232],[310,247],[416,233],[451,257]].map(([x,y])=>p('M'+(x-11)+' '+y+'q11-4 22 0','#d9f9f4',1.8)).join(''))+'</svg>\n');
 }else{
  let card=0;
  svg=svg.replace(/(<rect x="(\d+)" y="(\d+)" width="150" height="123" rx="13" )fill="#fffdf6"( stroke="#dcc9a9" stroke-width="1.5"\/>)/g,(_,a,x,y,b)=>{
   const i=card++;
   return a+'fill="url(#'+prefix+'card-'+i+')"'+b+g('display-'+i,'<rect x="'+(Number(x)+4)+'" y="'+(Number(y)+4)+'" width="142" height="115" rx="10" fill="none" stroke="#fff9e8" stroke-width="1.5"/><ellipse cx="'+(Number(x)+75)+'" cy="'+(Number(y)+56)+'" rx="56" ry="43" fill="#ffffff" opacity=".23"/>'+star(Number(x)+15,Number(y)+16,.7,'#f1c678')+star(Number(x)+136,Number(y)+16,.6,'#fff0bd'));
  });
  if(card!==6)throw Error('Expected six workshop display cards, got '+card);
  const belly='<ellipse cx="80" cy="68" rx="22" ry="25" fill="#fff8e6" stroke="none"/>';
  svg=svg.replace(belly,belly+g('penguin-feathers',[[67,66],[77,65],[87,65],[93,71],[70,76],[82,75],[89,81],[77,86]].map(([x,y])=>p('M'+(x-2)+' '+y+'q2 3 4 0','#dac7ac',.95)).join('')));
  const eyes='<g class="workshop-eyes" fill="#293d4d" stroke="none">';
  svg=svg.replace(eyes,g('penguin-irises',[72,88].map(x=>'<ellipse cx="'+x+'" cy="32" rx="4.3" ry="4.8" fill="#fffdf3"/>'+dot(x,32,3.6,'#77adc3')).join(''))+eyes);
  const beak='<path d="M74 40H86L80 49Z" fill="url(#g3-workshop-gold)" stroke="#b69153"/>';
  svg=svg.replace(beak,g('penguin-face',dot(71.3,31.2,.8,'#fff')+dot(87.3,31.2,.8,'#fff')+'<ellipse cx="64" cy="39" rx="3.5" ry="1.8" fill="#efb2a1"/><ellipse cx="96" cy="39" rx="3.5" ry="1.8" fill="#efb2a1"/>')+beak+p('M77 42H83','#fff0ad',1));
  let jars=0;
  svg=svg.replace(/(<path class="workshop-liquid"[^>]*\/>)/g,(_,a)=>{const i=jars++;return a+g('jar-'+i,'<ellipse cy="48" rx="16.5" ry="3" fill="'+(i?'#b8f5ee':'#ffe6a5')+'" opacity=".65"/>'+p('M-13 54Q0 50 13 54M-10 63Q0 66 10 63','#fff9d8',1)+dot(-8,58,1.3,'#f1ffff')+dot(5,63,.9,'#f1ffff'));});
  if(jars!==2)throw Error('Expected two jar liquid shapes, got '+jars);
 }
 return svg.replace('</svg>\n',g('frame','<rect x="3" y="3" width="474" height="264" rx="12" fill="none" stroke="#fff9e7" stroke-width="2.2"/><rect x="6" y="6" width="468" height="258" rx="10" fill="none" stroke="'+edge+'" stroke-width=".8" opacity=".7"/>')+'</svg>\n');
}

export function collectionCovers(){
 const svg=(defs,body)=>'<svg xmlns="http://www.w3.org/2000/svg" width="480" height="270" viewBox="0 0 480 270">'+defs+body+'</svg>\n';
 const box=(x,y,w,h,fill,stroke='#dcc9a9')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="13" fill="'+fill+'" stroke="'+stroke+'" stroke-width="1.5"/>';
 const clouds='<g fill="#fffdf3" opacity=".92"><path d="M27 51Q21 39 38 35Q44 20 61 28Q76 18 87 36Q108 34 110 51Z"/><path d="M314 45Q311 33 326 32Q336 18 349 29Q365 22 374 38Q388 36 391 45Z"/></g>';
 const hills='<path d="M0 148L95 55 170 131 266 66 367 145 480 81V270H0Z" fill="#b9d1c7"/><path d="M0 154L100 94 187 169 308 102 413 155 480 115V270H0Z" fill="#a2c68d"/>';
 const water='<path d="M0 190Q104 170 215 190T480 180V270H0Z" fill="#89cbd8"/><g stroke="#dff6f1" stroke-width="2.5" fill="none" stroke-linecap="round"><path d="M21 221Q34 215 47 221T73 221M181 244Q196 238 211 244T241 244M331 226Q344 220 357 226T383 226M401 250Q414 244 427 250T453 250"/></g>';
 const first=svg('<defs>'+scenerySvgDefs()+'</defs>',
 '<rect width="480" height="270" fill="#d9eef4"/><circle cx="420" cy="48" r="25" fill="#ffe4a0"/>'+clouds+hills+water+
 sceneryItemMarkup('forest-left',{x:7,y:65,width:150,height:113})+
 sceneryItemMarkup('village',{x:135,y:83,width:193,height:110})+
 sceneryItemMarkup('lighthouse',{x:380,y:88,width:75,height:110})+
 boatMarkup({x:230,y:183,width:140,height:85}));
 const second=svg('<defs>'+seaDefs()+'</defs>',
 '<rect width="480" height="270" fill="#e1f3f5"/><circle cx="427" cy="132" r="24" fill="#ffe3a3"/><path d="M0 167L99 115 190 162 288 125 403 172 480 142V270H0Z" fill="#a7cfb0"/>'+water+
 '<g transform="translate(-218 61) scale(.7)">'+shipMarkup()+'</g>'+
 [76,396,718].map((x,i)=>box(10+i*157,8,145,112,'#fffdf4')+'<g transform="translate('+(36+i*157-x*.46)+' -31) scale(.46)">'+specialMarkup(['water','soil','shrine'][i],x)+'</g>').join(''));
 const third=svg(workshopDefs(),'<rect width="480" height="270" fill="#f3e5d6"/>'+
 [['ring',0,0],['vials',1,0],['penguin',2,0],['boat',0,1],['round',1,1],['family',2,1]].map(([id,col,row])=>box(8+col*157,8+row*131,150,123,'#fffdf6')+'<g transform="translate('+(12+col*157)+' '+(18+row*131)+') scale(.88)">'+workshopMarkup(id)+'</g>').join(''));
 return {'first.svg':paintCover(first,'first'),'second.svg':paintCover(second,'second'),'third.svg':paintCover(third,'third')};
}
