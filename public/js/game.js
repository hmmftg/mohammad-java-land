import { renderDrawing } from './map.js';
import { attachInteractions } from './interactions.js';

const board = document.querySelector('[data-board]');
const feedback = document.querySelector('[role="status"]');

board.innerHTML = renderDrawing();
attachInteractions(board, feedback);
