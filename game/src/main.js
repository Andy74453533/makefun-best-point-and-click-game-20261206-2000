// Main: boot the attic, wire clicks to the puzzle, and keep the dialogue,
// the satchel and the win banner in step with the state.
import { ITEMS, freshState, hasItem } from './state.js';
import { LINES } from './dialogue.js';
import { clickHotspot, useElsewhere } from './puzzle.js';
import { armCursor, disarmCursor, trackMouse } from './cursor.js';
import { openingLine, stageShot } from './shots.js';

const speakerEl = document.getElementById('speaker');
const lineEl = document.getElementById('line');
const winBanner = document.getElementById('winBanner');
const toastEl = document.getElementById('toast');
const slots = [document.getElementById('slot-0'), document.getElementById('slot-1')];

/** Show a dialogue line: who speaks, and what they say. */
export function say(line) {
  speakerEl.textContent = line.who;
  lineEl.textContent = line.text;
}

/** Draw the satchel: each slot shows its object, or stays an empty pocket. */
export function renderSatchel(state) {
  slots.forEach((slot, index) => {
    const id = state.inventory[index];
    slot.classList.toggle('filled', Boolean(id));
    slot.classList.toggle('selected', Boolean(id) && state.selected === id);
    slot.textContent = id ? ITEMS[id].glyph : '';
    slot.title = id ? ITEMS[id].name : 'Empty pocket';
  });
  document.querySelectorAll('.hotspot').forEach((ring) => {
    const name = ring.getAttribute('data-hotspot');
    ring.classList.toggle('taken', (name === 'key' && state.tookKey) || (name === 'drawer' && state.tookGear));
  });
}

/** A short note at the top of the screen, gone after a breath. */
function toast(text) {
  toastEl.textContent = text;
  toastEl.hidden = false;
  window.setTimeout(() => { toastEl.hidden = true; }, 2200);
}

/** Boot from the URL: ?shot=name stages a screenshot, anything else opens the tale. */
function boot() {
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  const staged = shot ? stageShot(shot) : { state: freshState(), line: openingLine() };
  const state = staged.state;
  say(staged.line);
  renderSatchel(state);
  if (state.won) winBanner.hidden = false;

  document.querySelectorAll('.hotspot').forEach((ring) => {
    const name = ring.getAttribute('data-hotspot');
    ring.addEventListener('mouseenter', () => armCursor(name, state));
    ring.addEventListener('mouseleave', () => disarmCursor(name));
    ring.addEventListener('click', () => {
      const line = state.selected && name !== 'musicbox'
        ? useElsewhere(name, state)
        : clickHotspot(name, state);
      say(line);
      renderSatchel(state);
      if (state.won) winBanner.hidden = false;
    });
  });

  slots.forEach((slot, index) => {
    slot.addEventListener('click', () => {
      const id = state.inventory[index];
      if (!id) return;
      state.selected = state.selected === id ? null : id;
      renderSatchel(state);
      if (state.selected) toast(`${ITEMS[id].name} selected \u2014 click where to use it.`);
    });
  });

  document.getElementById('playAgain').addEventListener('click', () => {
    window.location.search = '';
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      state.selected = null;
      renderSatchel(state);
    }
    if (event.key === '1' || event.key === '2') {
      const id = state.inventory[Number(event.key) - 1];
      if (id) {
        state.selected = state.selected === id ? null : id;
        renderSatchel(state);
      }
    }
  });

  trackMouse();
  window.addEventListener('error', (event) => {
    // A loud failure is better than a silent one while play-testing.
    console.error('attic error:', event.message);
  });
}

boot();
