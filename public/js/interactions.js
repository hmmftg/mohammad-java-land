export function attachInteractions(board, feedback) {
  const tools = Array.from(board.querySelectorAll('[data-tool-id]'));
  const territories = Array.from(board.querySelectorAll('[data-territory-id]'));
  const marker = board.querySelector('[data-source-id="crosshair"]');
  let selectedToolId = null;
  let selectedTerritory = null;
  let feedbackTimer = 0;

  function notify(message) {
    window.clearTimeout(feedbackTimer);
    feedback.textContent = message;
    feedback.hidden = false;
    feedbackTimer = window.setTimeout(() => {
      feedback.hidden = true;
      feedback.textContent = '';
    }, 1_800);
  }

  function selectTool(tool) {
    selectedToolId = tool.dataset.toolId;
    for (const candidate of tools) {
      const selected = candidate === tool;
      candidate.classList.toggle('is-selected', selected);
      candidate.setAttribute('aria-pressed', String(selected));
    }
    notify('آماده‌ای؟');
  }

  function showFlash(x, y) {
    const flash = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    flash.setAttribute('class', 'temporary-flash');
    flash.setAttribute('cx', x);
    flash.setAttribute('cy', y);
    flash.setAttribute('r', '18');
    flash.setAttribute('aria-hidden', 'true');
    board.append(flash);
    window.setTimeout(() => flash.remove(), 750);
  }

  function selectTerritory(territory) {
    if (selectedTerritory) {
      selectedTerritory.classList.remove('is-selected');
      selectedTerritory.setAttribute('aria-pressed', 'false');
    }

    selectedTerritory = territory;
    territory.classList.add('is-selected');
    territory.setAttribute('aria-pressed', 'true');

    const markerX = territory.dataset.markerX;
    const markerY = territory.dataset.markerY;
    marker.setAttribute('transform', 'translate(' + markerX + ' ' + markerY + ')');
    marker.setAttribute('data-selected-territory', territory.dataset.territoryId);

    if (!selectedToolId) {
      notify('منطقه انتخاب شد');
      return;
    }

    const isSafe = territory.dataset.state === 'safe';
    territory.dataset.state = isSafe ? 'ready' : 'safe';
    territory.setAttribute('aria-label', territory.dataset.name + (isSafe ? '، آماده' : '، امن'));
    showFlash(markerX, markerY);
    notify(isSafe ? 'منطقه دوباره آماده است' : 'منطقه امن شد');
  }

  function interactiveFromTarget(target) {
    if (!(target instanceof Element)) return null;
    const interactive = target.closest('[data-tool-id], [data-territory-id]');
    return interactive && board.contains(interactive) ? interactive : null;
  }

  board.addEventListener('click', (event) => {
    const interactive = interactiveFromTarget(event.target);
    if (!interactive) return;

    if (interactive.hasAttribute('data-tool-id')) {
      selectTool(interactive);
    } else {
      selectTerritory(interactive);
    }
  });

  board.addEventListener('keydown', (event) => {
    const interactive = interactiveFromTarget(event.target);
    if (!interactive || (event.key !== 'Enter' && event.key !== ' ')) return;
    event.preventDefault();
    interactive.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
  });
}
