const upperTargets = {
  'upper-main': { x: 355, y: 360 },
  'upper-east': { x: 710, y: 210 }
};

const effectMarkupByAnimation = {
  halo: '<circle class="effect-ring" r="45"/>',
  converge: '<g class="effect-converge"><path d="M-72 0H-12M72 0H12M0-62V-12M0 62V12"/><circle r="12"/></g>',
  weave: '<g class="effect-weave"><path d="M-46-42L46 42M46-42L-46 42"/><circle r="10"/></g>',
  'tile-roll': '<rect class="effect-tile" x="-21" y="-21" width="42" height="42" rx="8"/><path class="effect-detail" d="M-11 2L0-11L11 1L0 12Z"/>',
  'tracked-roll': '<g class="effect-tracked"><path d="M-43 10L-34-8L-16-11L-5-26L19-22L30-4L43 2V13H-43Z"/><path class="effect-track" d="M-45 14Q-42 6-34 6H35Q44 7 45 15L41 25H-39Z"/><circle class="effect-wheel" cx="-25" cy="15" r="5"/><circle class="effect-wheel" cx="-8" cy="15" r="5"/><circle class="effect-wheel" cx="10" cy="15" r="5"/><circle class="effect-wheel" cx="29" cy="15" r="5"/></g><circle class="effect-impact" r="12"/>',
  'rocket-rise': '<g class="effect-rocket"><path d="M0-42Q19-25 14 7L6 26H-6L-14 7Q-18-23 0-42Z"/><circle class="effect-window" cy="-13" r="5"/><path class="effect-trail" d="M-4 31Q0 45 4 31"/></g>',
  'dot-pulse': '<circle class="effect-pulse" r="14"/><circle class="effect-pulse effect-pulse-delay" r="34"/><circle class="effect-center" r="7"/>',
  glide: '<g class="effect-glider"><path d="M-50 4L-17-12L36-24L17-4L52 6L13 11L-2 29L-17 12Z"/><path class="effect-detail" d="M-17 5L31-10M-2 13L13 8"/></g>',
  'fold-in': '<g class="effect-fold"><path d="M-46-42L0-4L46-42M-46 42L0 4L46 42"/><circle r="9"/></g>',
  'light-sweep': '<g class="effect-light"><rect x="-56" y="-5" width="112" height="10" rx="5"/><path d="M-34-18V18M34-18V18"/></g>'
};

export function getUpperTarget(targetId) {
  return upperTargets[targetId] || upperTargets['upper-east'];
}

export function renderActionEffect(tool, targetId) {
  const target = getUpperTarget(targetId);
  const shape = effectMarkupByAnimation[tool.animation];
  if (!shape) throw new Error('Unknown equipment animation: ' + tool.animation);

  return '<g class="action-effect effect-' + tool.animation + '" data-action-effect="" data-animation-id="' +
    tool.animation + '" data-target-id="' + targetId + '" aria-hidden="true" transform="translate(' +
    target.x + ' ' + target.y + ')">' + shape + '</g>';
}

export function renderBattleScene() {
  return [
    '<defs>',
    '<filter id="upper-paper-shadow" x="-10%" y="-10%" width="120%" height="125%"><feDropShadow dx="0" dy="5" stdDeviation="8" flood-color="#655b4b" flood-opacity=".13"/></filter>',
    '<clipPath id="upper-panel-clip"><rect x="14" y="12" width="972" height="656" rx="30"/></clipPath>',
    '</defs>',
    '<rect class="paper paper-shadow" x="14" y="12" width="972" height="656" rx="30"/>',
    '<g clip-path="url(#upper-panel-clip)" class="upper-page-content">',
    '<g data-source-id="upper-large-outline" data-action-target="upper-main" data-state="ready" role="img" aria-label="ناحیهٔ بزرگ">',
    '<path class="upper-region" d="M178 395C174 350 205 319 247 285C280 252 320 220 366 225C410 229 450 251 480 283C511 315 540 352 525 395C511 438 470 466 421 480C369 495 318 495 267 483C222 472 188 442 178 395Z"/>',
    '<path class="upper-region-detail" d="M270 306C263 349 270 386 264 432M354 264C348 319 358 378 351 449M437 280C431 327 439 378 430 425"/>',
    '</g>',
    '<g data-source-id="upper-flag" class="upper-neutral-flag flag-waver" role="img" aria-label="پرچم نامشخص">',
    '<path class="flagpole" d="M203 77L206 200L194 251"/>',
    '<image class="flag-art" data-flag-asset="neutral" href="./assets/flags/neutral.svg" x="205" y="68" width="140" height="80" preserveAspectRatio="none"/>',
    '</g>',
    '<g data-source-id="upper-right-oval" data-action-target="upper-east" data-state="ready" role="img" aria-label="ناحیهٔ بیضی">',
    '<path class="upper-region" d="M595 219C602 170 661 135 728 141C783 145 825 172 824 212C823 254 777 282 711 280C648 279 588 260 595 219Z"/>',
    '<path class="upper-region-detail" d="M677 171L682 232M716 158L717 237M753 164L755 229"/>',
    '</g>',
    '<g data-source-id="upper-angled-object" class="upper-angled-object" aria-hidden="true">',
    '<path class="upper-connection" d="M612 123L682 164"/>',
    '<path class="angled-fill" d="M548 120L592 74L626 82L602 122L578 132Z"/>',
    '<path class="angled-detail" d="M557 117L594 82L607 86L584 120Z"/>',
    '<circle class="angled-tip" cx="593" cy="79" r="5"/>',
    '</g>',
    '<g data-source-id="upper-crosshair" class="upper-selection-marker" transform="translate(460 610)" aria-hidden="true">',
    '<circle cx="0" cy="0" r="18"/><path d="M0-30V30M-32 0H32"/>',
    '</g>',
    '<g data-source-id="upper-character" class="upper-character" transform="translate(21 567) scale(.56)" aria-hidden="true">',
    '<path class="character-fill" d="M19 134C20 111 31 100 45 97L56 78L82 81L94 101L99 136C86 149 41 150 19 134Z"/>',
    '<ellipse class="character-fill" cx="60" cy="81" rx="31" ry="27"/>',
    '<ellipse class="character-fill" cx="72" cy="124" rx="24" ry="19"/>',
    '<circle class="character-mark" cx="46" cy="77" r="4"/><circle class="character-mark" cx="59" cy="73" r="4"/><circle class="character-mark" cx="72" cy="77" r="4"/>',
    '<path class="ink-light" d="M46 96C54 101 66 101 74 95M28 118L20 126"/>',
    '</g>',
    '<g data-action-effects="" clip-path="url(#upper-panel-clip)" aria-hidden="true"></g>',
    '</g>'
  ].join('');
}
