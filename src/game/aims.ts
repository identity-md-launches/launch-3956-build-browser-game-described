// Five small aims for the day. None is needed, none runs out, and the day ends
// the same way with none of them met.
import type { Tally } from './ideas';

export interface Aim {
  /** In full, for a wide view, and in a word, for a phone. */
  text: string;
  short: string;
  need: number;
  have: (t: Tally) => number;
  /** The nearest next step, for the objective line once the morning's ideas are done. */
  next: (t: Tally) => string;
  say: string;
}

export const AIMS: readonly Aim[] = [
  { text: 'Grow a wood', short: 'Trees', need: 12, have: (t) => t.trees, next: () => 'Grow your wood a little more', say: 'Twelve trees. That is a proper wood, and it is yours.' },
  { text: 'Mix new colours', short: 'Colours', need: 4, have: (t) => t.mixed, next: () => 'Mix a colour you have not tried', say: 'Four colours that were not here this morning. Well done.' },
  { text: 'Feed the squirrel', short: 'Acorns', need: 3, have: (t) => t.fed, next: (t) => (t.carried ? 'Give the squirrel an acorn' : 'Look for acorns on the deck'), say: 'She will remember you, that one. Three acorns is a feast.' },
  {
    text: 'Make paint from petals', short: 'Petals', need: 2, have: (t) => t.petals,
    next: (t) => (t.open ? 'Pick the open flower' : t.dryBeds ? 'Water the seed in the window box' : t.growing ? 'Paint while the flower opens' : t.seeds ? 'Plant a seed in the window box' : 'Trade an acorn for a seed'),
    say: 'Paint you grew yourself. You cannot get closer to a colour than that.',
  },
  { text: 'Meet the visitors', short: 'Visitors', need: 3, have: (t) => t.seen, next: (t) => (t.guest ? `Look out at ${t.guest}` : 'Paint something new and see who comes'), say: 'Three visitors in one day. Word gets about when a place is kind.' },
];
