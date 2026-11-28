export const toolDefinitions = [
  {
    id: 'tool-01',
    x: 8,
    width: 72,
    label: 'ابزار شماره یک',
    art: '<path class="tool-hit-outline" d="M8 8L62 6L65 79L7 82Z"/><path class="ink" d="M19 44C18 29 30 25 39 29C52 34 49 54 39 59C28 64 18 57 19 44Z"/><path class="ink-light" d="M13 71L25 68"/>'
  },
  {
    id: 'tool-02',
    x: 105,
    width: 72,
    label: 'ابزار شماره دو',
    art: '<path class="tool-hit-outline" d="M8 8L63 5L67 80L7 82Z"/><path class="ink" d="M37 25L37 63M19 44L55 44"/>'
  },
  {
    id: 'tool-03',
    x: 202,
    width: 72,
    label: 'ابزار شماره سه',
    art: '<path class="tool-hit-outline" d="M7 17L63 7L53 78L13 73Z"/><path class="ink" d="M12 69L51 15M21 74L57 22M15 33L50 69M25 21L55 54"/>'
  },
  {
    id: 'tool-04',
    x: 299,
    width: 72,
    label: 'ابزار شماره چهار',
    art: '<path class="tool-hit-outline" d="M9 20L59 8L64 59L13 74Z"/><path class="ink" d="M20 49L42 29L55 43L34 59Z"/><path class="ink-light" d="M17 64L55 54"/>'
  },
  {
    id: 'tool-05',
    x: 396,
    width: 72,
    label: 'ابزار شماره پنج',
    art: '<path class="tool-hit-outline" d="M6 9L64 7L65 79L6 82Z"/><path class="ink" d="M15 59L19 37L31 34L37 24L49 29L54 42L60 45L60 60Z"/><path class="ink" d="M15 61L61 61"/><circle class="character-mark" cx="20" cy="69" r="3.5"/><circle class="character-mark" cx="32" cy="69" r="3.5"/><circle class="character-mark" cx="44" cy="69" r="3.5"/><circle class="character-mark" cx="56" cy="69" r="3.5"/>'
  },
  {
    id: 'tool-06',
    x: 493,
    width: 72,
    label: 'ابزار شماره شش',
    art: '<path class="tool-hit-outline" d="M8 8L61 5L67 80L9 82Z"/><path class="ink" d="M35 17L47 38L43 62L30 62L25 38Z"/><path class="ink-light" d="M23 28L17 34M50 25L56 31M25 69L45 69"/><circle class="character-mark" cx="36" cy="45" r="5"/>'
  },
  {
    id: 'tool-07',
    x: 590,
    width: 72,
    label: 'ابزار شماره هفت',
    art: '<path class="tool-hit-outline" d="M7 9L65 8L63 80L7 81Z"/><path class="ink" d="M18 20L43 17L45 43L20 45Z"/><path class="ink-light" d="M24 37L37 24M51 59C55 51 62 54 61 63C61 70 53 72 49 67Z"/>'
  },
  {
    id: 'tool-08',
    x: 687,
    width: 72,
    label: 'ابزار شماره هشت',
    art: '<path class="tool-hit-outline" d="M5 18L65 7L68 62L9 75Z"/><path class="ink" d="M15 47L30 31L55 27L45 38L60 45L42 48L36 60L28 50Z"/><path class="ink-light" d="M21 61L52 57"/>'
  },
  {
    id: 'tool-09',
    x: 784,
    width: 72,
    label: 'ابزار شماره نه',
    art: '<path class="tool-hit-outline" d="M7 8L64 7L66 78L6 82Z"/><path class="ink" d="M15 18L55 69M52 17L15 71M28 14L47 76"/><path class="ink-light" d="M12 45L61 39"/>'
  },
  {
    id: 'tool-10',
    x: 881,
    width: 106,
    label: 'ابزار شماره ده',
    art: '<path class="tool-hit-outline" d="M4 18L101 9L104 63L6 72Z"/><path class="ink" d="M21 27L21 54M9 40L34 39M49 24L66 20L68 50L48 52Z"/><path class="ink-light" d="M76 58L96 51M73 22L94 18"/>'
  }
];

const territoryDefinitions = [
  {
    id: 'territory-west-01',
    label: 'منطقه غربی یک',
    markerX: 266,
    markerY: 577,
    transform: 'translate(42 126) scale(0.8 0.8)',
    art: '<path class="territory-fill" d="M235 560C239 540 257 533 278 536C299 538 323 548 326 565C329 582 306 594 282 592C258 591 238 581 235 560Z"/><path class="territory-detail" d="M267 548L270 573M286 550L290 571"/>'
  },
  {
    id: 'territory-west-02',
    label: 'منطقه غربی دو',
    markerX: 365,
    markerY: 626,
    art: '<path class="territory-fill" d="M333 602C345 590 361 590 372 601C383 611 395 633 388 647C380 663 354 660 343 650C332 639 325 614 333 602Z"/><path class="territory-detail" d="M350 605L364 643M370 607L378 637"/>'
  },
  {
    id: 'territory-center',
    label: 'منطقه مرکزی',
    markerX: 520,
    markerY: 531,
    transform: 'translate(0 58) scale(1 0.83)',
    art: '<path class="territory-fill" d="M435 577C426 547 448 513 478 500C510 486 543 491 562 508C582 526 604 554 593 581C583 611 546 649 511 654C478 658 451 629 435 577Z"/><path class="territory-detail" d="M477 526C469 553 470 583 466 614M516 512C513 547 516 587 509 625M551 523C546 550 548 578 538 607"/>'
  },
  {
    id: 'territory-east',
    label: 'منطقه شرقی',
    markerX: 760,
    markerY: 537,
    transform: 'translate(0 -38)',
    art: '<path class="territory-fill" d="M700 570C706 548 729 535 753 536C781 537 811 549 821 567C831 586 810 609 781 614C752 620 720 610 707 594C701 587 697 578 700 570Z"/><path class="territory-detail" d="M746 552L746 579M771 550L774 584M795 557L797 584"/>'
  }
];

function renderTool(tool) {
  return '<g class="tool" data-source-id="' + tool.id + '" data-tool-id="' + tool.id +
    '" role="button" tabindex="0" aria-label="' + tool.label + '" aria-pressed="false" transform="translate(' +
    tool.x + ' 16)" focusable="true"><rect class="selection-outline" x="-5" y="0" width="' +
    (tool.width + 10) + '" height="138" rx="15"/><g class="tool-art" transform="scale(1 1.55)">' + tool.art + '</g></g>';
}

function renderTerritory(territory) {
  return '<g class="territory" data-source-id="' + territory.id + '" data-territory-id="' +
    territory.id + '"' + (territory.transform ? ' transform="' + territory.transform + '"' : '') +
    ' data-name="' + territory.label + '" data-marker-x="' + territory.markerX +
    '" data-marker-y="' + territory.markerY + '" data-state="ready" role="button" tabindex="0" ' +
    'aria-label="' + territory.label + '، آماده" aria-pressed="false" focusable="true">' +
    territory.art + '</g>';
}

export function renderDrawing() {
  return [
    '<defs><filter id="paper-shadow" x="-10%" y="-10%" width="120%" height="125%"><feDropShadow dx="0" dy="5" stdDeviation="8" flood-color="#655b4b" flood-opacity=".13"/></filter></defs>',
    '<rect class="paper paper-shadow" x="14" y="12" width="972" height="736" rx="30"/>',
    '<g data-source-id="character-lower" class="character" transform="translate(0 -28)" aria-hidden="true">',
    '<path class="character-fill" d="M19 134C20 111 31 100 45 97L56 78L82 81L94 101L99 136C86 149 41 150 19 134Z"/>',
    '<ellipse class="character-fill" cx="60" cy="81" rx="31" ry="27"/>',
    '<ellipse class="character-fill" cx="72" cy="124" rx="24" ry="19"/>',
    '<circle class="character-mark" cx="46" cy="77" r="4"/><circle class="character-mark" cx="59" cy="73" r="4"/><circle class="character-mark" cx="72" cy="77" r="4"/>',
    '<path class="ink-light" d="M46 96C54 101 66 101 74 95M28 118L20 126"/>',
    '</g>',
    '<g class="drawn-tools" aria-label="ابزارها">', toolDefinitions.map(renderTool).join(''), '</g>',
    '<g data-source-id="left-figure" class="left-figure" transform="translate(0 15)" aria-hidden="true">',
    '<path class="ink" d="M29 213L89 209L92 294L28 297Z"/><circle class="ink" cx="58" cy="232" r="11"/>',
    '<path class="ink" d="M58 244L57 275M57 256L39 269M57 257L76 266M57 275L43 289M57 275L72 289"/>',
    '<circle class="character-mark" cx="59" cy="232" r="2.5"/>',
    '</g>',
    '<g data-source-id="crosshatched-object" class="crosshatched-object" transform="translate(-35 -30)" aria-hidden="true">',
    '<path class="ink-light" d="M380 222L456 216L470 348L396 355Z"/>',
    '<path class="ink" d="M405 230L450 339M423 225L458 317M386 278L455 303M399 336L446 247M389 300L440 237M408 346L464 280"/>',
    '</g>',
    '<g data-source-id="turn-mark" class="turn-mark" aria-hidden="true">',
    '<path class="ink" d="M178 377L220 351L198 339L237 330L214 361L237 384"/>',
    '</g>',
    '<g data-source-id="iran-flag" class="iran-flag" role="img" aria-label="پرچم ایران با نشان الله"><g transform="translate(0 -40)">',
    '<path d="M621 226Q685 231 746 219Q813 210 889 224L891 380Q820 391 747 382Q682 392 620 380Z" fill="#fffaf0" class="flag-outline"/>',
    '<path d="M622 228Q684 232 746 221Q814 213 888 226L889 276Q815 264 746 276Q681 287 621 276Z" fill="#69ad63"/>',
    '<path d="M621 276Q681 287 746 276Q815 264 889 276L890 329Q818 340 746 329Q682 338 621 329Z" fill="#fffaf0"/>',
    '<path d="M621 329Q682 338 746 329Q818 340 890 329L891 380Q821 390 747 382Q683 391 620 380Z" fill="#d97870"/>',
    '<path class="iran-emblem" d="M752 287C735 275 738 268 750 273C753 261 762 262 760 276C777 269 781 277 765 286C781 285 780 296 762 294C770 307 760 310 756 296C747 311 738 305 751 292C735 298 731 289 752 287ZM756 276L756 316M748 291L767 291"/>',
    '</g></g>',
    '<g data-source-id="map-outline" class="map-outline" role="img" aria-label="خط پیرامون نقشه">',
    '<path class="map-boundary" transform="translate(0 -95) scale(1 1.13)" d="M37 445C132 434 230 447 318 438C420 427 509 444 606 438C737 429 846 445 965 437L973 704C899 715 819 699 744 708C663 718 595 699 525 711C450 724 394 704 333 715C249 728 196 704 132 714C90 720 55 698 38 669Z"/>',
    '</g>',
    '<g class="map-content" transform="translate(-50 -20)">',
    '<g data-source-id="map-left-stack" class="map-symbols" transform="translate(35 0)" aria-hidden="true">',
    '<path class="ink-light" d="M58 477L75 469L80 492L61 500ZM55 513L73 506L82 527L64 535ZM59 546L79 539L82 560L63 566Z"/>',
    '<circle class="character-mark" cx="69" cy="481" r="3"/><circle class="character-mark" cx="69" cy="519" r="3"/><circle class="character-mark" cx="70" cy="551" r="3"/>',
    '</g>',
    '<g data-source-id="map-west-dots" class="map-symbols" transform="translate(0 -20)" aria-hidden="true">',
    '<path class="ink-light" d="M184 580L196 586L192 599M205 610L215 615L213 626"/>',
    '<circle class="character-mark" cx="184" cy="579" r="4"/><circle class="character-mark" cx="208" cy="616" r="4"/>',
    '</g>',
    territoryDefinitions.map(renderTerritory).join(''),
    '<g data-source-id="flag-west-small" class="small-map-flag" transform="translate(10 -20)" aria-hidden="true">',
    '<path class="ink-light" d="M210 551L210 582"/><path d="M210 552L239 548L237 568L210 569Z" fill="#79756b" stroke="#6c675d" stroke-width="2"/>',
    '</g>',
    '<g data-source-id="flag-west-oblique" class="usa-flag" role="img" aria-label="پرچم آمریکا">',
    '<path class="ink-light" d="M271 497L271 533"/><path d="M271 500L325 482L328 508L279 524Z" fill="#fffaf0" class="flag-outline"/>',
    '<path class="usa-stripe" d="M278 505L319 491M280 511L324 497M282 518L326 504"/>',
    '<path class="usa-canton" d="M274 501L294 494L295 504L276 511Z"/><path class="usa-star" d="M283 500L284.5 503L288 503L285.2 505L286.3 508L283 506.2L280 508L281 505L278.5 503L281.5 503Z"/>',
    '</g>',
    '<g data-source-id="flag-center" class="israel-flag" transform="translate(-30 0)" role="img" aria-label="پرچم اسرائیل">',
    '<path class="ink-light" d="M482 449L482 487"/><path d="M482 450L540 446L542 479L483 483Z" fill="#fffaf0" class="flag-outline"/>',
    '<path class="israel-stripe" d="M484 457L540 453M484 476L541 472"/>',
    '<path class="israel-star" d="M512 459L520 473L504 473ZM504 459L520 459L512 473Z"/>',
    '</g>',
    '<g data-source-id="flag-east" class="neutral-flag" transform="translate(-30 0)" aria-hidden="true">',
    '<path class="ink-light" d="M736 496L736 533"/><path d="M736 499L783 490L779 514L744 512L739 523Z" fill="#e7dfcd" class="flag-outline"/>',
    '<path class="ink-light" d="M750 500L750 510M763 498L762 510"/>',
    '</g>',
    '<g data-source-id="crosshair" class="selection-marker" transform="translate(490 590)" data-selected-territory="" aria-hidden="true">',
    '<circle class="ink" cx="0" cy="0" r="18"/><path class="ink" d="M0 -28L0 28M-32 0L32 0"/>',
    '</g></g>'
  ].join('');
}
