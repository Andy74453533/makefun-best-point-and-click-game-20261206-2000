// Puzzle: what happens when Wren clicks a hotspot, with or without a satchel item selected.
// The story, not brute force, solves the box: gear first, then the winding key.
import { ITEM_GEAR, ITEM_KEY, addItem, boxReady, hasItem } from './state.js';
import { LINES, boxLine, clockLine, momoLine } from './dialogue.js';

/** The verb the cursor shows for a hotspot, given the selected item. */
export function verbFor(hotspot, state) {
  if (state.selected === ITEM_KEY) return 'Wind with key';
  if (state.selected === ITEM_GEAR) return 'Fit the gear';
  switch (hotspot) {
    case 'key': return state.tookKey ? 'Look' : 'Take key';
    case 'drawer': return state.tookGear ? 'Look' : 'Open drawer';
    case 'musicbox': return 'Open box';
    case 'momo': return 'Talk to Momo';
    case 'clock': return 'Read clock';
    default: return 'Look';
  }
}

/**
 * Answer one click on a hotspot. Returns the dialogue line to show, and mutates
 * `state` (taking items, installing the gear, winning) exactly as the story says.
 */
export function clickHotspot(hotspot, state) {
  state.moves += 1;
  const selected = state.selected;

  if (hotspot === 'key') {
    if (state.tookKey) return LINES.keyAgain;
    state.tookKey = true;
    addItem(state, ITEM_KEY);
    hideWorldItem('brassKey');
    return LINES.keyTaken;
  }

  if (hotspot === 'drawer') {
    if (state.tookGear) return LINES.drawerEmpty;
    state.tookGear = true;
    addItem(state, ITEM_GEAR);
    return LINES.gearTaken;
  }

  if (hotspot === 'momo') {
    const line = momoLine(state);
    state.metMomo = true;
    return line;
  }

  if (hotspot === 'clock') {
    const line = clockLine(state);
    state.readClock = true;
    return line;
  }

  if (hotspot === 'musicbox') {
    if (selected === ITEM_GEAR && !state.gearInstalled) {
      state.gearInstalled = true;
      state.inventory = state.inventory.filter((id) => id !== ITEM_GEAR);
      state.selected = null;
      return LINES.gearInstalled;
    }
    if (selected === ITEM_KEY && boxReady(state)) {
      state.won = true;
      state.selected = null;
      showBoxPlaying();
      return LINES.boxSings;
    }
    if (selected === ITEM_KEY) return LINES.needGearFirst;
    if (selected === ITEM_GEAR) return LINES.boxNeedsKey;
    if (selected) return LINES.boxWrongItem;
    return state.gearInstalled ? LINES.boxNeedsKey : LINES.boxLocked;
  }

  return LINES.intro;
}

/** The line for using the selected item on a hotspot that is not the music box. */
export function useElsewhere(hotspot, state) {
  if (state.selected === ITEM_KEY) return LINES.useKeyElsewhere;
  if (state.selected === ITEM_GEAR) return LINES.useGearElsewhere;
  return LINES.intro;
}

/** Hide a world item once Wren has pocketed it (the brass key leaves the bench). */
function hideWorldItem(id) {
  const el = document.getElementById(id);
  if (el) el.style.display = 'none';
}

/** The music box opens and its notes float up when the tune starts. */
function showBoxPlaying() {
  const notes = document.getElementById('boxNotes');
  if (notes) notes.setAttribute('opacity', '1');
  const lid = document.getElementById('boxLid');
  if (lid) lid.setAttribute('transform', 'translate(0 -14) rotate(-18 895 470)');
}
