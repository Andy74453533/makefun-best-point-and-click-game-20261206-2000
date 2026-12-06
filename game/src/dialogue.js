// Dialogue: every line Wren, Momo and the attic itself can say.
// Momo remembers what Wren has done, so her lines change as the story moves.
import { ITEM_GEAR, ITEM_KEY, hasItem } from './state.js';

export const LINES = {
  intro: { who: 'Wren', text: 'The attic is quiet tonight. Grandfather\u2019s music box has not sung in years\u2026' },
  keyTaken: { who: 'Wren', text: 'A brass key, still warm from the lamp. This must wind something.' },
  keyAgain: { who: 'Wren', text: 'The key is already in my satchel.' },
  drawerEmpty: { who: 'Wren', text: 'The drawer is empty now \u2014 only sawdust and one bent nail.' },
  gearTaken: { who: 'Wren', text: 'A wind-up gear! Bright as a new coin. The music box is missing exactly this.' },
  gearInstalled: { who: 'Wren', text: 'The gear clicks home. Now the box only needs winding.' },
  boxLocked: { who: 'Wren', text: 'The lid will not budge. Something rattles inside \u2014 a gear is missing.' },
  boxNeedsKey: { who: 'Wren', text: 'The gear is in, but the box is unwound. It needs its winding key.' },
  boxWrongItem: { who: 'Wren', text: 'That does not fit the music box. It wants a winding key, not this.' },
  boxSings: { who: 'Music Box', text: '\u266A A thin, bright tune rises \u2014 the attic remembers its song at last. \u266A' },
  clockFirst: { who: 'Wren', text: 'Half past nine, as always. Grandfather stopped this clock the night the music stopped.' },
  clockAgain: { who: 'Wren', text: 'Still half past nine. Some clocks keep a moment, not the time.' },
  momoFirst: { who: 'Momo', text: 'Mrrp. (She has slept on this windowsill for nine winters, and remembers every tick.)' },
  momoKey: { who: 'Momo', text: 'Mrrp! (Her tail flicks toward the music box. She knows what the key is for.)' },
  momoGear: { who: 'Momo', text: 'Mrrp. (She bats at the gear in your satchel, then at the silent box. Put it in.)' },
  momoWon: { who: 'Momo', text: 'Prrrr\u2026 (Momo curls up, purring in time with the tune. The attic is warm again.)' },
  needGearFirst: { who: 'Wren', text: 'Winding an empty box would only spin air. It needs its gear first.' },
  useKeyElsewhere: { who: 'Wren', text: 'The key turns nothing here.' },
  useGearElsewhere: { who: 'Wren', text: 'The gear belongs inside something that ticks.' },
};

/** Momo's greeting, chosen from what Wren has already done. */
export function momoLine(state) {
  if (state.won) return LINES.momoWon;
  if (state.gearInstalled) return LINES.momoGear;
  if (hasItem(state, ITEM_KEY)) return LINES.momoKey;
  if (state.metMomo) return { who: 'Momo', text: 'Mrrp. (She watches you the way cats watch clocks: patiently, and all at once.)' };
  return LINES.momoFirst;
}

/** What the grandfather clock says, first visit and after. */
export function clockLine(state) {
  return state.readClock ? LINES.clockAgain : LINES.clockFirst;
}

/** The line for using the selected satchel item on the music box. */
export function boxLine(state, selected) {
  if (state.gearInstalled) {
    if (selected === ITEM_KEY) return LINES.boxSings;
    return selected === ITEM_GEAR ? LINES.boxNeedsKey : LINES.boxWrongItem;
  }
  if (selected === ITEM_GEAR) return LINES.gearInstalled;
  if (selected === ITEM_KEY) return LINES.needGearFirst;
  return LINES.boxLocked;
}
