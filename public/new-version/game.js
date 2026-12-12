const game = document.querySelector('[data-new-game]');
const map = game.querySelector('[data-map]');
const effects = map.querySelector('[data-action-effects]');
const family = game.querySelector('[data-family]');
const bubble = game.querySelector('[data-speech-bubble]');
const phrase = game.querySelector('[data-phrase]');
const feedback = game.querySelector('[role="status"]');

const gunDefinitions = [
  { id: 'gun-1', origin: 'origin-1', name: 'توپ اول', motif: 'quadcopter', originPoint: [641, 484] },
  { id: 'gun-2', origin: 'origin-2', name: 'توپ دوم', motif: 'shahed', originPoint: [779, 519] },
  { id: 'gun-3', origin: 'origin-3', name: 'توپ سوم', motif: 'hypersonic', originPoint: [883, 466] }
];
const flightProfiles = {
  quadcopter: { speed: 620, minDuration: 640, maxDuration: 1250, arcRatio: 0.11, minArc: 30, maxArc: 62 },
  shahed: { speed: 1000, minDuration: 420, maxDuration: 900, arcRatio: 0.065, minArc: 20, maxArc: 46 },
  hypersonic: { speed: 1900, minDuration: 260, maxDuration: 600, arcRatio: 0.035, minArc: 10, maxArc: 26 }
};
const specialDefinitions = {
  water: { phrase: 'الله‌اکبر', message: 'آب تربت کربلا' },
  soil: { phrase: 'یا علی', message: 'خاک تربت کربلا' },
  shrine: { phrase: 'یا حسین', message: 'جعبهٔ حرم' }
};
const selected = new Set();
let busy = false;
let finishTimer = 0;
let messageTimer = 0;
let bubbleTimer = 0;

function notify(message) {
  window.clearTimeout(messageTimer);
  feedback.textContent = message;
  feedback.hidden = false;
  messageTimer = window.setTimeout(() => { feedback.hidden = true; }, 1500);
}

function resolveElement(target) {
  if (!(target instanceof Element)) return null;
  return target.closest('[data-location], [data-gun], [data-special]');
}

function selectLocation(location) {
  if (selected.has(location.dataset.location)) {
    selected.delete(location.dataset.location);
    location.setAttribute('aria-pressed', 'false');
    notify('نشان از انتخاب‌ها برداشته شد');
  } else if (selected.size === 3) {
    notify('حداکثر سه نشان را انتخاب کن');
  } else {
    selected.add(location.dataset.location);
    location.setAttribute('aria-pressed', 'true');
    notify('نشان انتخاب شد');
  }
}

function targetCenters() {
  return [...selected].map((id) => map.querySelector(`[data-location="${id}"]`))
    .map((node) => {
      const matrix = node.transform.baseVal.consolidate().matrix;
      return { id: node.dataset.location, point: [matrix.e, matrix.f] };
    });
}

function flightFor(gun, targetPoint, reduced) {
  const [x, y] = gun.originPoint;
  const [tx, ty] = targetPoint;
  const profile = flightProfiles[gun.motif];
  const dx = tx - x;
  const dy = ty - y;
  const distance = Math.hypot(dx, dy);
  const arc = Math.min(profile.maxArc, Math.max(profile.minArc, distance * profile.arcRatio));
  const point = (value) => Number(value.toFixed(1));
  const path = `M${x} ${y} C${point(x + dx * 0.28)} ${point(y + dy * 0.28 - arc)} ${point(x + dx * 0.72)} ${point(y + dy * 0.72 - arc * 0.8)} ${tx} ${ty}`;
  const duration = reduced
    ? 1
    : Math.round(Math.min(profile.maxDuration, Math.max(profile.minDuration, (distance / profile.speed) * 1000)));
  return { path, duration };
}

function displayArtwork(gun) {
  // The illustrated edition installs its own native SVG thumbnail. Use that
  // same decorative artwork rather than a second unrelated silhouette.
  const artwork = game.querySelector(`[data-gun="${gun.id}"] .sea-control-art`);
  if (!artwork) return projectileShape(gun.motif);
  return '<g class="sea-display-art" transform="rotate(90) scale(.6) translate(-40 -40)" aria-hidden="true">' + artwork.innerHTML + '</g>';
}

function projectileShape(motif) {
  if (motif === 'quadcopter') {
    return '<path d="M-18 0H18M0-11V11"/><rect class="projectile-core" x="-6" y="-4" width="12" height="8" rx="3"/><circle cx="-18" cy="0" r="4"/><circle cx="18" cy="0" r="4"/><circle cx="0" cy="-11" r="4"/><circle cx="0" cy="11" r="4"/>';
  }
  if (motif === 'shahed') {
    return '<path d="M-21 0L-5-4L14-13L10-2L22 0L10 2L14 13L-5 4Z"/><path class="projectile-core" d="M-8 0L9-2L14 0L9 2Z"/>';
  }
  return '<path d="M-22-5L13-5L24 0L13 5L-22 5L-16 0Z"/><path class="projectile-fins" d="M-15-5L-21-11L-8-5M-15 5L-21 11L-8 5Z"/><path class="projectile-flame" d="M-22 0L-34-5L-30 0L-34 5Z"/>';
}

function effectForGun(gun, targets, launchDelay, targetStagger, reduced) {
  const [x, y] = gun.originPoint;
  const effect = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  effect.classList.add('gun-effect');
  effect.setAttribute('data-effect', gun.id);
  effect.setAttribute('data-motif', gun.motif);
  const actualLaunchDelay = reduced ? 0 : launchDelay;
  const flights = targets.map(({ id, point }, index) => {
    const { path, duration } = flightFor(gun, point, reduced);
    const startDelay = reduced ? 0 : launchDelay + (index * targetStagger);
    return {
      id,
      point,
      duration,
      arrival: startDelay + duration,
      markup: `<path class="contrail ${gun.motif}" d="${path}" pathLength="1000" stroke-dashoffset="1000"><animate attributeName="stroke-dashoffset" from="1000" to="0" begin="indefinite" data-animation-delay-ms="${startDelay}" dur="${duration}ms" fill="freeze"/></path><g class="projectile ${gun.motif}" data-projectile="${gun.id}-${id}"><animateMotion path="${path}" begin="indefinite" data-animation-delay-ms="${startDelay}" dur="${duration}ms" rotate="auto" calcMode="paced" fill="freeze"/>${displayArtwork(gun)}</g>`
    };
  });
  effect.innerHTML = `<circle class="launch-flash" cx="${x}" cy="${y}" r="15" style="animation-delay:${actualLaunchDelay}ms"/>` + flights.map(({ markup }) => markup).join('');
  effects.append(effect);
  // Dynamic SMIL animations must start relative to insertion/activation,
  // not the SVG document's original clock. Preserve existing artwork,
  // offsets, durations and geometry.
  for (const animation of effect.querySelectorAll('[data-animation-delay-ms]')) {
    animation.beginElementAt(Number(animation.dataset.animationDelayMs) / 1000);
  }
  return {
    duration: Math.max(actualLaunchDelay + 320, ...flights.map(({ arrival }) => arrival)),
    arrivals: flights.map(({ id, point, arrival }) => ({ id, point, arrival }))
  };
}

function showTargetResponses(targets, arrivals, reduced) {
  if (targets.length === 0) return 0;
  const response = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  response.classList.add('target-responses');
  response.setAttribute('aria-hidden', 'true');
  response.innerHTML = targets.map(({ id, point: [x, y] }) => {
    const delay = reduced ? 0 : arrivals.get(id) || 0;
    return `<circle class="impact" data-target-response="${id}" cx="${x}" cy="${y}" r="18" style="animation-delay:${delay}ms"/>`;
  }).join('');
  effects.append(response);
  return Math.max(...[...arrivals.values()]) + 360;
}

function runAction(guns, special = null, source = null) {
  if (busy) { notify('کمی صبر کن'); return; }
  busy = true;
  game.dataset.actionState = 'active';
  if (source) { source.classList.add('is-active'); source.setAttribute('aria-busy', 'true'); }
  game.querySelector('[data-ship]').classList.add('is-active');
  if (special) {
    phrase.textContent = special.phrase;
    bubble.removeAttribute('hidden');
    family.classList.add('is-walking');
    window.clearTimeout(bubbleTimer);
    bubbleTimer = window.setTimeout(() => { bubble.setAttribute('hidden', ''); }, 2300);
  }
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const targets = targetCenters();
  const arrivals = new Map();
  let actionDuration = reduced ? 0 : 780;
  for (const [index, gun] of guns.entries()) {
    const button = game.querySelector(`[data-gun="${gun.id}"]`);
    button.classList.add('is-active');
    game.querySelector(`[data-origin="${gun.origin}"]`).classList.add('is-firing');
    const result = effectForGun(gun, targets, index * 210, 70, reduced);
    actionDuration = Math.max(actionDuration, result.duration);
    for (const { id, arrival } of result.arrivals) {
      arrivals.set(id, Math.max(arrivals.get(id) || 0, arrival));
    }
  }
  actionDuration = Math.max(actionDuration, showTargetResponses(targets, arrivals, reduced));
  notify(special ? 'خانواده همراه شد' : 'توپ فعال شد');
  finishTimer = window.setTimeout(() => {
    effects.replaceChildren();
    game.querySelector('[data-ship]').classList.remove('is-active');
    family.classList.remove('is-walking');
    for (const gun of gunDefinitions) {
      game.querySelector(`[data-gun="${gun.id}"]`).classList.remove('is-active');
      game.querySelector(`[data-origin="${gun.origin}"]`).classList.remove('is-firing');
    }
    game.querySelectorAll('[aria-busy="true"]').forEach((element) => { element.removeAttribute('aria-busy'); element.classList.remove('is-active'); });
    game.dataset.actionState = 'idle';
    busy = false;
  }, reduced ? 150 : actionDuration + 120);
}

function activate(element) {
  if (!element) return;
  if (element.hasAttribute('data-location')) selectLocation(element);
  else if (element.hasAttribute('data-gun')) {
    const gun = gunDefinitions.find(({ id }) => id === element.dataset.gun);
    runAction([gun], null, element);
  } else {
    runAction(gunDefinitions, specialDefinitions[element.dataset.special], element);
  }
}

game.addEventListener('click', (event) => activate(resolveElement(event.target)));
game.addEventListener('keydown', (event) => {
  const element = resolveElement(event.target);
  if (!element || element instanceof HTMLButtonElement || (event.key !== 'Enter' && event.key !== ' ')) return;
  event.preventDefault();
  activate(element);
});
function resetTransientState() {
  window.clearTimeout(finishTimer);
  window.clearTimeout(messageTimer);
  window.clearTimeout(bubbleTimer);
  effects.replaceChildren();
  game.querySelectorAll('.is-active, .is-firing, .is-walking').forEach(element => element.classList.remove('is-active', 'is-firing', 'is-walking'));
  game.querySelectorAll('[aria-busy="true"]').forEach(element => element.removeAttribute('aria-busy'));
  bubble.setAttribute('hidden', '');
  feedback.hidden = true;
  game.dataset.actionState = 'idle';
  busy = false;
  finishTimer = messageTimer = bubbleTimer = 0;
  feedback.textContent = '';
  phrase.textContent = '';
}
window.addEventListener('pagehide', resetTransientState);
window.addEventListener('pageshow', event => { if (event.persisted) resetTransientState(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) resetTransientState(); });

export { gunDefinitions, specialDefinitions };
