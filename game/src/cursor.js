// Cursor: the floating label that says what a click will do, and the hotspot glow
// that answers the mouse at once. No waiting, no guessing.
import { verbFor } from './puzzle.js';

const label = document.getElementById('cursorLabel');
const stage = document.getElementById('stage');

/** Show the verb for `hotspot` beside the mouse; hide it when the mouse leaves. */
export function armCursor(hotspot, state) {
  const ring = document.querySelector(`.hotspot[data-hotspot="${hotspot}"]`);
  if (ring) ring.classList.add('armed');
  label.textContent = verbFor(hotspot, state);
  label.hidden = false;
}

export function disarmCursor(hotspot) {
  const ring = document.querySelector(`.hotspot[data-hotspot="${hotspot}"]`);
  if (ring) ring.classList.remove('armed');
  label.hidden = true;
}

/** Keep the label glued to the mouse while it moves over the stage. */
export function trackMouse() {
  stage.addEventListener('mousemove', (event) => {
    const rect = stage.getBoundingClientRect();
    label.style.left = `${event.clientX - rect.left}px`;
    label.style.top = `${event.clientY - rect.top}px`;
  });
}
