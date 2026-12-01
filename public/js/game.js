import { renderDrawing, renderTools } from './map.js';
import { renderBattleScene } from './battle-scene.js';
import { attachInteractions } from './interactions.js';

const scene = document.querySelector('[data-game-scene]');
const upperBoard = document.querySelector('[data-panel="upper"]');
const lowerBoard = document.querySelector('[data-panel="lower"]');
const feedback = document.querySelector('[role="status"]');

upperBoard.innerHTML = renderBattleScene();
lowerBoard.innerHTML = renderDrawing();
const toolbar = document.querySelector('[data-tool-bar]');
toolbar.innerHTML = renderTools();
const detach = attachInteractions(lowerBoard, upperBoard, scene, feedback, toolbar);
window.addEventListener('pagehide', () => detach());
