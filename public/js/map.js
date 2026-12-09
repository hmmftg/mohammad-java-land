import { equipmentDefinitions } from './equipment.js';

const territoryDefinitions = [
  {
    id: 'territory-west-01', label: 'منطقهٔ غربی یک', markerX: 266, markerY: 577,
    targetId: 'upper-main', transform: 'translate(42 126) scale(0.8 0.8)',
    art: '<path class="territory-fill" d="M235 560C239 540 257 533 278 536C299 538 323 548 326 565C329 582 306 594 282 592C258 591 238 581 235 560Z"/><path class="territory-detail" d="M267 548L270 573M286 550L290 571"/>'
  },
  {
    id: 'territory-west-02', label: 'منطقهٔ غربی دو', markerX: 365, markerY: 626,
    targetId: 'upper-main',
    art: '<path class="territory-fill" d="M333 602C345 590 361 590 372 601C383 611 395 633 388 647C380 663 354 660 343 650C332 639 325 614 333 602Z"/><path class="territory-detail" d="M350 605L364 643M370 607L378 637"/>'
  },
  {
    id: 'territory-center', label: 'منطقهٔ مرکزی', markerX: 520, markerY: 531,
    targetId: 'upper-main', transform: 'translate(0 58) scale(1 0.83)',
    art: '<path class="territory-fill" d="M435 577C426 547 448 513 478 500C510 486 543 491 562 508C582 526 604 554 593 581C583 611 546 649 511 654C478 658 451 629 435 577Z"/><path class="territory-detail" d="M477 526C469 553 470 583 466 614M516 512C513 547 516 587 509 625M551 523C546 550 548 578 538 607"/>'
  },
  {
    id: 'territory-east', label: 'منطقهٔ شرقی', markerX: 760, markerY: 537,
    targetId: 'upper-east', transform: 'translate(0 -38)',
    art: '<path class="territory-fill" d="M700 570C706 548 729 535 753 536C781 537 811 549 821 567C831 586 810 609 781 614C752 620 720 610 707 594C701 587 697 578 700 570Z"/><path class="territory-detail" d="M746 552L746 579M771 550L774 584M795 557L797 584"/>'
  }
];

const shortToolLabels = Object.freeze({
  "tool-01": "حلقه",
  "tool-02": "نشانه",
  "tool-03": "تقاطع",
  "tool-04": "چرخان",
  "tool-05": "خودرو",
  "tool-06": "موشک",
  "tool-07": "روشن",
  "tool-08": "هواپیما",
  "tool-09": "پیوند",
  "tool-10": "نور"
});

function renderTool(tool) {
  return '<button type="button" class="tool" data-source-id="' + tool.id + '" data-tool-id="' + tool.id +
    '" data-animation-id="' + tool.animation + '" data-activating="false" aria-label="' + tool.label + '">' +
    '<svg viewBox="0 0 ' + (tool.width + 8) + ' 90" aria-hidden="true" focusable="false"><g class="tool-art">' +
    tool.art + '</g></svg><span class="ui-control-label" aria-hidden="true">' + shortToolLabels[tool.id] + '</span></button>';
}

export function renderTools() {
  return equipmentDefinitions.map(renderTool).join('');
}

function renderTerritory(territory) {
  return '<g class="territory" data-source-id="' + territory.id + '" data-territory-id="' +
    territory.id + '" data-target-id="' + territory.targetId + '"' +
    (territory.transform ? ' transform="' + territory.transform + '"' : '') +
    ' data-marker-x="' + territory.markerX + '" data-marker-y="' + territory.markerY +
    '" data-name="' + territory.label + '" data-state="ready" role="button" tabindex="0" ' +
    'aria-label="' + territory.label + '، آماده" aria-pressed="false" focusable="true">' +
    territory.art.replace('<path class="territory-fill"', '<path class="territory-hit"').split('/>')[0] + '/>' + territory.art + '</g>';
}

export function renderDrawing() {
  return [
    '<defs><linearGradient id="lower-surface" x2="0" y2="1"><stop stop-color="#fff5ce"/><stop offset="1" stop-color="#d5efdf"/></linearGradient><linearGradient id="lower-map-fill" x2="0" y2="1"><stop stop-color="#99d7d4"/><stop offset="1" stop-color="#57adb6"/></linearGradient><linearGradient id="lower-region-fill" x2="0" y2="1"><stop stop-color="#ffe9af"/><stop offset=".68" stop-color="#eac179"/><stop offset="1" stop-color="#cba364"/></linearGradient><linearGradient id="lower-safe-fill" x2="0" y2="1"><stop stop-color="#d3f0a2"/><stop offset="1" stop-color="#72bd80"/></linearGradient></defs>',
    '<g class="lower-page-content" transform="scale(1 .7894736842)">',
    '<rect class="paper paper-shadow" x="14" y="154" width="972" height="594" rx="30"/>',
    '<g data-source-id="character-lower" class="character" transform="translate(18 128) scale(.65)" aria-hidden="true">',
    '<path class="character-fill" d="M22 135Q20 109 40 100L80 100Q100 110 99 135Q61 153 22 135Z"/><path class="character-clothes" d="M22 135Q28 109 45 102L61 119L80 102Q96 108 99 135Q62 151 22 135Z"/>',
    '<ellipse class="character-fill" cx="60" cy="81" rx="31" ry="27"/><path class="character-hair" d="M30 81Q24 47 60 49Q88 46 91 79Q74 73 60 64Q47 75 30 81Z"/><ellipse class="character-fill" cx="72" cy="124" rx="18" ry="14"/>',
    '<circle class="character-mark" cx="48" cy="82" r="3.5"/><circle class="character-mark" cx="71" cy="82" r="3.5"/><circle class="character-cheek" cx="40" cy="91" r="4"/><circle class="character-cheek" cx="79" cy="91" r="4"/>',
    '<path class="character-smile" d="M46 96C54 101 66 101 74 95M28 118L20 126"/>',
    '</g>',
    
    '<g data-source-id="left-figure" class="left-figure" transform="translate(0 15)" aria-hidden="true">',
    '<path class="figure-frame" d="M29 213L89 209L92 294L28 297Z"/><circle class="figure-head" cx="58" cy="232" r="11"/>',
    '<path class="figure-lines" d="M58 244L57 275M57 256L39 269M57 257L76 266M57 275L43 289M57 275L72 289"/>',
    '<circle class="character-mark" cx="59" cy="232" r="2.5"/>',
    '</g>',
    '<g data-source-id="crosshatched-object" class="crosshatched-object" transform="translate(-35 -30)" aria-hidden="true">',
    '<path class="crosshatched-card" d="M380 222L456 216L470 348L396 355Z"/>',
    '<path class="crosshatch-lines" d="M405 230L450 339M423 225L458 317M386 278L455 303M399 336L446 247M389 300L440 237M408 346L464 280"/>',
    '</g>',
    '<g data-source-id="turn-mark" class="turn-mark" aria-hidden="true">',
    '<path d="M178 377L220 351L198 339L237 330L214 361L237 384"/>',
    '</g>',
    '<g data-source-id="iran-flag" class="map-flag iran-flag" transform="translate(0 -40)" role="img" aria-label="پرچم ایران با نشان الله">',
    '<image class="flag-art flag-waver" data-flag-asset="iran" href="./assets/flags/iran.svg" x="620" y="226" width="270" height="154.286" preserveAspectRatio="none"/>',
    '</g>',
    '<g data-source-id="map-outline" class="map-outline" role="img" aria-label="خط پیرامون نقشه">',
    '<path class="map-boundary" transform="translate(0 -95) scale(1 1.13)" d="M37 445C132 434 230 447 318 438C420 427 509 444 606 438C737 429 846 445 965 437L973 704C899 715 819 699 744 708C663 718 595 699 525 711C450 724 394 704 333 715C249 728 196 704 132 714C90 720 55 698 38 669Z"/>',
    '</g>',
    '<g class="map-content" transform="translate(-50 -20)">',
    '<g data-source-id="map-left-stack" class="map-symbols" transform="translate(35 0)" aria-hidden="true">',
    '<path class="small-object" d="M58 477L75 469L80 492L61 500ZM55 513L73 506L82 527L64 535ZM59 546L79 539L82 560L63 566Z"/>',
    '<circle class="character-mark" cx="69" cy="481" r="3"/><circle class="character-mark" cx="69" cy="519" r="3"/><circle class="character-mark" cx="70" cy="551" r="3"/>',
    '</g>',
    '<g data-source-id="map-west-dots" class="map-symbols" transform="translate(0 -20)" aria-hidden="true">',
    '<path class="map-mark-lines" d="M184 580L196 586L192 599M205 610L215 615L213 626"/>',
    '<circle class="character-mark" cx="184" cy="579" r="4"/><circle class="character-mark" cx="208" cy="616" r="4"/>',
    '</g>',
    territoryDefinitions.map(renderTerritory).join(''),
    '<g data-source-id="flag-west-small" class="map-flag neutral-flag" transform="translate(10 -20)" role="img" aria-label="پرچم نامشخص">',
    '<path class="flagpole" d="M210 551L210 582"/><image class="flag-art flag-waver" data-flag-asset="neutral" href="./assets/flags/neutral.svg" x="210" y="531" width="29" height="16.57" preserveAspectRatio="none"/>',
    '</g>',
    '<g data-source-id="flag-west-oblique" class="map-flag usa-flag" role="img" aria-label="پرچم آمریکا">',
    '<path class="flagpole" d="M271 497L271 533"/><g transform="rotate(-13 299 497)"><image class="flag-art flag-waver" data-flag-asset="united-states" href="./assets/flags/united-states.svg" x="271" y="482" width="57" height="30" preserveAspectRatio="none"/></g>',
    '</g>',
    '<g data-source-id="flag-center" class="map-flag israel-flag" transform="translate(-30 0)" role="img" aria-label="پرچم اسرائیل">',
    '<path class="flagpole" d="M482 449L482 487"/><image class="flag-art flag-waver" data-flag-asset="israel" href="./assets/flags/israel.svg" x="482" y="449" width="55" height="40" preserveAspectRatio="none"/>',
    '</g>',
    '<g data-source-id="flag-east" class="map-flag neutral-flag" transform="translate(-30 0)" role="img" aria-label="پرچم نامشخص">',
    '<path class="flagpole" d="M736 496L736 533"/><image class="flag-art flag-waver" data-flag-asset="neutral" href="./assets/flags/neutral.svg" x="736" y="488" width="47" height="27" preserveAspectRatio="none"/>',
    '</g>',
    '<g data-source-id="crosshair" class="selection-marker" transform="translate(490 590)" data-selected-territory="" aria-hidden="true">',
    '<circle cx="0" cy="0" r="18"/><path d="M0 -28L0 28M-32 0L32 0"/>',
    '</g></g></g>'
  ].join('');
}
