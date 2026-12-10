// Canonical static route catalogue. Prefix is relative to each page's base URI.
export const games=Object.freeze([
 {id:'first',label:'نقاشی اول',classic:'classic/first/',new:'illustrated/first/'},
 {id:'second',label:'نقاشی دوم',classic:'new-version/',new:'illustrated/second/',picture:'illustrated/sea-picture/'},
 {id:'third',label:'نقاشی سوم',classic:'third-version/',new:'illustrated/third/'}
].map(Object.freeze));
export const editionLabels=Object.freeze({new:'نسخهٔ جدید',classic:'نسخهٔ کلاسیک',picture:'نسخهٔ تصویری'});
export const start='<!-- game-nav:start -->',end='<!-- game-nav:end -->';
export function renderNavigation(id,edition,prefix){
 const game=games.find(g=>g.id===id);
 if(!game||!game[edition])throw Error('Unknown game edition: '+id+'/'+edition);
 const link=(href,label,attrs='')=>'<a href="'+prefix+href+'"'+attrs+'>'+label+'</a>';
 const tabs=games.map(g=>link(g[edition]||g.new,g.label,' data-nav-game="'+g.id+'"'+(id===g.id?' aria-current="true"':''))).join('');
 const editions=Object.keys(editionLabels).filter(key=>game[key]).map(key=>link(game[key],editionLabels[key],' data-nav-edition="'+key+'"'+(edition===key?' aria-current="page"':''))).join('');
 return start+'<nav class="game-nav" aria-label="انتخاب نقاشی و نسخه" data-nav-current="'+id+'" data-nav-current-edition="'+edition+'"><div class="game-nav-games" role="group" aria-label="نقاشی‌ها">'+link('collection/','دفتر نقاشی‌ها',' class="nav-home" data-nav-home')+tabs+'</div><div class="game-nav-editions" role="group" aria-label="نسخه‌های همین نقاشی">'+editions+'</div></nav>'+end;
}
export function replaceNavigation(html,id,edition,prefix){
 const marker=/<!-- game-nav:start -->[\s\S]*?<!-- game-nav:end -->/;
 if(!marker.test(html))throw Error('Missing static navigation marker: '+id+'/'+edition);
 return html.replace(marker,renderNavigation(id,edition,prefix));
}
export function renderEntrance(collection){return collection.replace('<head>','<head>\n<base href="./collection/">')}
