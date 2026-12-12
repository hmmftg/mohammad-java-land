import {scenerySvgDefs,sceneryItemMarkup,boatMarkup} from '../public/illustrated/first/scenery-svg.js';
import {seaDefs,specialMarkup,shipMarkup} from '../public/illustrated/second/maritime-svg.js';
import {workshopDefs,workshopMarkup} from '../public/illustrated/third/workshop-svg.js';

// Static, noninteractive previews of the actual authored artwork. No runtime
// game controller, external resource, or duplicated artwork implementation.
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
 '<g transform="translate(-328 35) scale(.86)">'+shipMarkup()+'</g>'+
 [76,396,718].map((x,i)=>box(10+i*157,8,145,112,'#fffdf4')+'<g transform="translate('+(16+i*157-x*.46)+' -31) scale(.46)">'+specialMarkup(['water','soil','shrine'][i],x)+'</g>').join(''));
 const third=svg(workshopDefs(),'<rect width="480" height="270" fill="#f3e5d6"/>'+
 [['ring',0,0],['vials',1,0],['penguin',2,0],['boat',0,1],['round',1,1],['family',2,1]].map(([id,col,row])=>box(8+col*157,8+row*131,150,123,'#fffdf6')+'<g transform="translate('+(12+col*157)+' '+(18+row*131)+') scale(.88)">'+workshopMarkup(id)+'</g>').join(''));
 return {'first.svg':first,'second.svg':second,'third.svg':third};
}
