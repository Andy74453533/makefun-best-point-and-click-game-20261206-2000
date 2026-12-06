// Shots: stage the real game for a screenshot (?shot=cover|talk|gear|win).
// Each one plays the real rules forward from a fresh state — no fake pixels —
// so the frame is what a short game really looks like.
import { ITEM_GEAR, ITEM_KEY, addItem, freshState } from './state.js';
import { LINES } from './dialogue.js';
import { clickHotspot } from './puzzle.js';

/** The staged states, keyed by the ?shot= name in the URL. */
const SHOTS = {
  // The cover: key and gear already in the satchel, Wren about to wind the box.
  cover(state) {
    state.tookKey = true;
    state.tookGear = true;
    addItem(state, ITEM_KEY);
    addItem(state, ITEM_GEAR);
    hideWorldItem('brassKey');
    return { who: 'Wren', text: 'Gear in hand, key in hand \u2014 the music box is ready to sing again.' };
  },
  // Momo remembers: Wren has the key, and the cat knows what it is for.
  talk(state) {
    state.tookKey = true;
    addItem(state, ITEM_KEY);
    hideWorldItem('brassKey');
    return clickHotspot('momo', state);
  },
  // The drawer gives up its gear.
  gear(state) {
    return clickHotspot('drawer', state);
  },
  // The whole tale in one frame: gear in, key wound, the attic sings.
  win(state) {
    state.tookKey = true;
    state.tookGear = true;
    addItem(state, ITEM_KEY);
    addItem(state, ITEM_GEAR);
    hideWorldItem('brassKey');
    state.selected = ITEM_GEAR;
    clickHotspot('musicbox', state); // the gear clicks home
    state.selected = ITEM_KEY;
    const line = clickHotspot('musicbox', state); // the key winds it: the attic sings
    state.selected = null;
    return line;
  },
};

/** Stage `name` from a fresh state and return the state plus its opening line. */
export function stageShot(name) {
  const state = freshState();
  const stage = SHOTS[name] ?? SHOTS.cover;
  const line = stage(state);
  return { state, line };
}

/** The opening line when no ?shot= is given. */
export function openingLine() {
  return LINES.intro;
}

function hideWorldItem(id) {
  const el = document.getElementById(id);
  if (el) el.style.display = 'none';
}
