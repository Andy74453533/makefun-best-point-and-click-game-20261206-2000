// GameState: what Wren carries, what she has learned, and whether the song is awake.
// One plain object, so a fresh page (or a staged screenshot) starts from the same place.
export const ITEM_KEY = 'key';
export const ITEM_GEAR = 'gear';

export const ITEMS = {
  [ITEM_KEY]: { id: ITEM_KEY, name: 'Brass Key', glyph: '\u{1F5DD}', blurb: 'A brass winding key, still warm from the lamp.' },
  [ITEM_GEAR]: { id: ITEM_GEAR, name: 'Wind-up Gear', glyph: '\u2699', blurb: 'A small brass gear, bright as a new coin.' },
};

/** A brand-new attic: nothing taken, nothing learned, the box still silent. */
export function freshState() {
  return {
    inventory: [],
    selected: null,
    tookKey: false,
    tookGear: false,
    gearInstalled: false,
    metMomo: false,
    readClock: false,
    won: false,
    moves: 0,
  };
}

/** True once the satchel holds the named item. */
export function hasItem(state, id) {
  return state.inventory.includes(id);
}

/** Put an item in the satchel (at most once) and return whether it was new. */
export function addItem(state, id) {
  if (hasItem(state, id)) return false;
  state.inventory.push(id);
  return true;
}

/** The music box can sing only with its gear inside and the key to wind it. */
export function boxReady(state) {
  return state.gearInstalled && hasItem(state, ITEM_KEY);
}
