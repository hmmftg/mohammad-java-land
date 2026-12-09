import { equipmentDefinitions } from './equipment.js';
import { getUpperTarget, renderActionEffect } from './battle-scene.js';

const ACTION_RESOLUTION_TIME = 360;
const REDUCED_MOTION_ACTIVE_TIME = 100;
const REDUCED_MOTION_RESOLUTION_TIME = 80;
const FEEDBACK_TIME = 1_800;

export function attachInteractions(lowerBoard, upperBoard, scene, feedback, toolbar) {
  const lowerMarker = lowerBoard.querySelector('[data-source-id="crosshair"]');
  const upperMarker = upperBoard.querySelector('[data-source-id="upper-crosshair"]');
  const effects = upperBoard.querySelector('[data-action-effects]');
  let selectedTerritory = null;
  let currentAction = null;
  let actionTimer = 0;
  let resolvingTimer = 0;
  let feedbackTimer = 0;
  let flightFrame = 0;

  function notify(message) {
    window.clearTimeout(feedbackTimer);
    feedback.textContent = message;
    feedback.hidden = false;
    feedbackTimer = window.setTimeout(() => {
      feedback.hidden = true;
      feedback.textContent = '';
      feedbackTimer = 0;
    }, FEEDBACK_TIME);
  }

  function setTerritorySafe(territory) {
    territory.dataset.state = 'safe';
    territory.setAttribute('aria-label', territory.dataset.name + '، امن');
  }

  function selectTerritory(territory) {
    if (currentAction) return;

    if (selectedTerritory) {
      selectedTerritory.classList.remove('is-selected');
      selectedTerritory.setAttribute('aria-pressed', 'false');
    }

    selectedTerritory = territory;
    territory.classList.add('is-selected');
    territory.setAttribute('aria-pressed', 'true');
    lowerMarker.setAttribute(
      'transform',
      'translate(' + territory.dataset.markerX + ' ' + territory.dataset.markerY + ')'
    );
    lowerMarker.setAttribute('data-selected-territory', territory.dataset.territoryId);
    notify('منطقه انتخاب شد');
  }

  // The actual toolbar lies below this clipped SVG. Project its center into
  // the upper scene, using the existing lower-edge entry rather than a new
  // in-game origin or a hard-coded screen pixel coordinate.
  function getFlightEntry(toolElement, destination) {
    const bounds = toolElement.getBoundingClientRect();
    const matrix = effects.getScreenCTM();
    const view = upperBoard.viewBox.baseVal;
    const projected = matrix
      ? new DOMPoint(bounds.left + bounds.width / 2, bounds.top + bounds.height / 2).matrixTransform(matrix.inverse())
      : destination;
    return {
      x: Math.max(view.x + 54, Math.min(view.x + view.width - 54, projected.x)),
      y: view.y + view.height - 52
    };
  }

  function cancelFlight() {
    window.cancelAnimationFrame(flightFrame);
    flightFrame = 0;
  }

  function positionFlight(action, progress) {
    const t = Math.max(0, Math.min(1, progress));
    // Pure UI easing; both endpoints are exact and independent of tool art.
    const eased = t * t * (3 - 2 * t);
    const x = (action.entry.x - action.point.x) * (1 - eased);
    const y = (action.entry.y - action.point.y) * (1 - eased);
    action.flight.setAttribute('transform', 'translate(' + x + ' ' + y + ')');
  }

  function startFlight(action, duration) {
    const started = performance.now();
    function frame(now) {
      if (currentAction !== action || scene.dataset.actionState !== 'active') return;
      positionFlight(action, (now - started) / duration);
      if (now - started < duration) flightFrame = window.requestAnimationFrame(frame);
    }
    flightFrame = window.requestAnimationFrame(frame);
  }

  function finishAction(action) {
    if (currentAction !== action) return;

    cancelFlight();
    action.effect.remove();
    action.tool.classList.remove('is-activating');
    action.tool.setAttribute('data-activating', 'false');
    action.tool.removeAttribute('aria-busy');
    upperMarker.setAttribute('transform', 'translate(460 497)');
    scene.dataset.actionState = 'idle';
    delete scene.dataset.currentAction;
    delete scene.dataset.currentAnimation;
    currentAction = null;
    actionTimer = 0;
    resolvingTimer = 0;
  }

  function resolveAction(action, territory) {
    if (currentAction !== action) return;

    cancelFlight();
    positionFlight(action, 1);
    action.effect.dataset.arrived = 'true';
    scene.dataset.actionState = 'resolving';
    setTerritorySafe(territory);
    action.target.dataset.state = 'safe';
    notify('منطقه امن شد');
    const delay = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? REDUCED_MOTION_RESOLUTION_TIME
      : ACTION_RESOLUTION_TIME;
    resolvingTimer = window.setTimeout(() => finishAction(action), delay);
  }

  function activateTool(toolElement) {
    if (currentAction) return;

    const tool = equipmentDefinitions.find((definition) => definition.id === toolElement.dataset.toolId);
    if (!tool) return;

    const territory = selectedTerritory || lowerBoard.querySelector('[data-territory-id="territory-east"]');
    const targetId = territory.dataset.targetId;
    const target = upperBoard.querySelector('[data-action-target="' + targetId + '"]');
    const point = getUpperTarget(targetId);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const entry = reducedMotion ? point : getFlightEntry(toolElement, point);
    effects.insertAdjacentHTML('beforeend', renderActionEffect(tool, targetId, entry));
    const renderedEffect = effects.lastElementChild;

    const action = { tool: toolElement, effect: renderedEffect, target, territory,
      flight: renderedEffect.querySelector('[data-action-flight]'), entry, point };
    currentAction = action;
    scene.dataset.actionState = 'active';
    scene.dataset.currentAction = tool.id;
    scene.dataset.currentAnimation = tool.animation;
    toolElement.classList.add('is-activating');
    toolElement.setAttribute('data-activating', 'true');
    toolElement.setAttribute('aria-busy', 'true');
    upperMarker.setAttribute('transform', 'translate(' + point.x + ' ' + point.y + ') scale(.72)');
    notify('عملیات آغاز شد');

    const duration = reducedMotion ? REDUCED_MOTION_ACTIVE_TIME : tool.duration - ACTION_RESOLUTION_TIME;
    if (!reducedMotion) startFlight(action, duration);
    actionTimer = window.setTimeout(() => resolveAction(action, territory), duration);
  }

  function interactiveFromTarget(target) {
    if (!(target instanceof Element)) return null;
    const interactive = target.closest('[data-tool-id], [data-territory-id]');
    return interactive && (lowerBoard.contains(interactive) || toolbar.contains(interactive)) ? interactive : null;
  }

  scene.addEventListener('click', (event) => {
    const interactive = interactiveFromTarget(event.target);
    if (!interactive) return;
    if (currentAction) { notify('کمی صبر کن'); return; }

    if (interactive.hasAttribute('data-tool-id')) activateTool(interactive);
    else selectTerritory(interactive);
  });

  lowerBoard.addEventListener('keydown', (event) => {
    const interactive = interactiveFromTarget(event.target);
    if (!interactive || (event.key !== 'Enter' && event.key !== ' ')) return;
    event.preventDefault();
    interactive.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
  });

  return () => {
    window.clearTimeout(actionTimer);
    window.clearTimeout(resolvingTimer);
    window.clearTimeout(feedbackTimer);
    cancelFlight();
    if (currentAction) finishAction(currentAction);
    effects.replaceChildren();
    actionTimer = resolvingTimer = feedbackTimer = 0;
    feedback.hidden = true;
    feedback.textContent = '';
  };
}
