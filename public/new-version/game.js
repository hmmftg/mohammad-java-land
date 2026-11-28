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
      return [matrix.e, matrix.f];
    });
}

function effectForGun(gun, targetPoints) {
  const [x, y] = gun.originPoint;
  const effect = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  effect.classList.add('gun-effect');
  effect.setAttribute('data-effect', gun.id);
  effect.setAttribute('data-motif', gun.motif);
  effect.innerHTML = `<circle class="impact" cx="${x}" cy="${y}" r="19"/>` + targetPoints.map(([tx, ty]) => {
    const motif = gun.motif === 'quadcopter'
      ? `<g class="drone" transform="translate(${(tx + x) / 2} ${(ty + y) / 2})"><path d="M-19 0H19M0-12V12"/><circle r="7"/><path d="M-26-8h12m28 0h12m-52 16h12m28 0h12"/></g>`
      : gun.motif === 'shahed'
        ? `<path class="drone" d="M${x} ${y}L${tx} ${ty}l-23-9 16 9-16 9Z"/>`
        : `<path class="missile" d="M${x} ${y}L${tx} ${ty}l-19-4 7 4-7 4Z"/>`;
    return `<path class="shot-line" d="M${x} ${y}Q${(x + tx) / 2} ${Math.min(y, ty) - 34} ${tx} ${ty}"/><circle class="impact" cx="${tx}" cy="${ty}" r="20"/>${motif}`;
  }).join('');
  effects.append(effect);
}

function runAction(guns, special = null) {
  if (busy) return;
  busy = true;
  game.dataset.actionState = 'active';
  game.querySelector('[data-ship]').classList.add('is-active');
  if (special) {
    phrase.textContent = special.phrase;
    bubble.removeAttribute('hidden');
    family.classList.add('is-walking');
    window.clearTimeout(bubbleTimer);
    bubbleTimer = window.setTimeout(() => { bubble.setAttribute('hidden', ''); }, 2300);
  }
  const points = targetCenters();
  for (const gun of guns) {
    const button = game.querySelector(`[data-gun="${gun.id}"]`);
    button.classList.add('is-active');
    game.querySelector(`[data-origin="${gun.origin}"]`).classList.add('is-firing');
    effectForGun(gun, points);
  }
  notify(special ? 'خانواده همراه شد' : 'توپ فعال شد');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  finishTimer = window.setTimeout(() => {
    effects.replaceChildren();
    game.querySelector('[data-ship]').classList.remove('is-active');
    family.classList.remove('is-walking');
    for (const gun of gunDefinitions) {
      game.querySelector(`[data-gun="${gun.id}"]`).classList.remove('is-active');
      game.querySelector(`[data-origin="${gun.origin}"]`).classList.remove('is-firing');
    }
    game.dataset.actionState = 'idle';
    busy = false;
  }, reduced ? 100 : 1000);
}

function activate(element) {
  if (!element) return;
  if (element.hasAttribute('data-location')) selectLocation(element);
  else if (element.hasAttribute('data-gun')) {
    const gun = gunDefinitions.find(({ id }) => id === element.dataset.gun);
    runAction([gun]);
  } else {
    runAction(gunDefinitions, specialDefinitions[element.dataset.special]);
  }
}

game.addEventListener('click', (event) => activate(resolveElement(event.target)));
game.addEventListener('keydown', (event) => {
  const element = resolveElement(event.target);
  if (!element || (event.key !== 'Enter' && event.key !== ' ')) return;
  event.preventDefault();
  activate(element);
});
window.addEventListener('pagehide', () => {
  window.clearTimeout(finishTimer);
  window.clearTimeout(messageTimer);
  window.clearTimeout(bubbleTimer);
});

export { gunDefinitions, specialDefinitions };
