// What Bob says, and the small ideas he offers. Ideas are only ideas: nothing
// waits on them and nothing is lost by leaving them. All of it is written for
// this game.
import type { Kind } from './painting';
import { pick } from './util';

export interface Tally {
  trees: number; leafy: number; clouds: number; mist: number; mountains: number; cabins: number;
  dips: number; mixed: number; washes: number; found: number; carried: number; fed: number; logs: number;
  /** Trees standing close to another tree. */
  friends: number;
}
export const emptyTally = (): Tally => ({ trees: 0, leafy: 0, clouds: 0, mist: 0, mountains: 0, cabins: 0, dips: 0, mixed: 0, washes: 0, found: 0, carried: 0, fed: 0, logs: 0, friends: 0 });

interface Idea { text: (t: Tally) => string; done: (t: Tally) => boolean; say: string }
export const IDEAS: readonly Idea[] = [
  { text: () => 'Dip the brush in a colour', done: (t) => t.dips > 0, say: 'That is a fine colour. Now touch it to the canvas and see what turns up outside.' },
  { text: () => 'Dab a tree on the canvas', done: (t) => t.trees > 0, say: 'Look out the window. There it stands, as if it had always been there.' },
  { text: () => 'Paint that tree a friend', done: (t) => t.friends > 0, say: 'Now they have someone to talk to when the wind gets up.' },
  { text: () => 'Wash the brush in the jar', done: (t) => t.washes > 0, say: 'A clean brush is a fresh start. A dirty one mixes colours. Both are good.' },
  { text: () => 'Take the cloud brush to the sky', done: (t) => t.clouds > 0, say: 'Clouds are very free. Let that one drift where it likes.' },
  { text: () => 'Dip in two colours to mix them', done: (t) => t.mixed > 0, say: 'You made that colour. Nobody else has quite the same one.' },
  { text: () => 'Raise a mountain with the knife', done: (t) => t.mountains > 0, say: 'A whole mountain, and it took you one breath.' },
  { text: (t) => (t.carried ? 'Give the squirrel an acorn' : 'Find an acorn out on the deck'), done: (t) => t.fed > 0, say: 'You have made a friend for life there.' },
  { text: () => 'Build a little cabin', done: (t) => t.cabins > 0, say: 'Somebody has the kettle on in there already.' },
  { text: () => 'Lay some mist by the lake', done: (t) => t.mist > 0, say: 'Mist is just a cloud that came down to rest.' },
  { text: () => 'Try a tree in autumn colours', done: (t) => t.leafy > 0, say: 'Warm colours grow a different kind of tree. I like that one.' },
  { text: () => 'Put a log on the fire', done: (t) => t.logs > 0, say: 'That is better. A warm room makes a loose wrist.' },
  { text: (t) => `Grow a small wood: ${Math.min(12, t.trees)} of 12 trees`, done: (t) => t.trees >= 12, say: 'Hear that? The birds have found your trees.' },
  { text: (t) => `Fill the sky: ${Math.min(5, t.clouds)} of 5 clouds`, done: (t) => t.clouds >= 5, say: 'That is a sky you could lie on your back under all day.' },
];
export const FREE_TIME = 'Paint what you like until sunset';

export const WELCOME = 'Good morning. Come on in and find a spot. The valley is bare, and it is all yours.';
const QUIET: readonly string[] = [
  'There are no mistakes in here. Only things we did not plan.',
  'Take your time. The mountain has.',
  'If you do not know where a tree goes, ask it. It will lean one way or the other.',
  'I leave the hard edges for the furniture.',
  'You can stand on the deck a while. Looking is half of painting.',
  'Put a little dark in, and the light has somewhere to sit.',
  'That lake has been waiting all morning for something to look at.',
  'Nobody is counting. Paint for the pleasure of it.',
  'My first hundred trees looked like bottle brushes. I was fond of every one.',
  'A bit of white in the blue, and you have a whole summer.',
];
const PAINTED: Record<Kind, readonly string[]> = {
  tree: ['There is a proud one.', 'That one has a story.', 'Good. Let it lean if it wants to.', 'Room there for a bird or two.'],
  cloud: ['Soft as you like.', 'That one looks well rested.', 'Just a whisper. Lovely.'],
  mountain: ['Strong and quiet. That is all a mountain has to be.', 'Snow on the light side, shade on the other. There.'],
  cabin: ['I would live there.', 'Leave the door on the latch for them.'],
};
const HELLO: readonly string[] = [
  'Hello there. How is your painting coming along?',
  'Mine is a slow one today. No hurry on it.',
  'You have a good eye. I can tell by how long you look.',
  'Go and see the squirrel. She worries when it is quiet.',
];
export const GOLDEN = 'Here comes the good light. Everything looks finished in it.';
export const LAST_LIGHT = 'The sun is nearly down. Anything else it needs? No? Then it is done.';
export const HANGING = 'Let us hang it up where we can see it.';
export const DRY = 'The brush has run dry. Dip it in a colour.';
export const EARLY = 'That will do nicely. Let us watch the sun go down.';
export const WANTS_ACORN = 'She is after an acorn. They fall on the deck, through the door there.';

/** Bob's voice: one line at a time, with quiet between, never the same line twice running. */
export class Voice {
  private quiet = 0;
  private last = '';
  constructor(private say: (text: string, seconds: number) => void) {}

  tick(dt: number): void { this.quiet = Math.max(0, this.quiet - dt); }
  /** Say it now, whatever else he was saying, then rest for so many seconds. */
  now(line: string, rest = 14): void {
    this.last = line;
    this.quiet = rest;
    this.say(line, Math.max(4.5, 2 + line.length * 0.055));
  }
  painted(kind: Kind): void { if (this.quiet <= 0 && Math.random() < 0.4) this.choose(PAINTED[kind], 16); }
  idle(): void { if (this.quiet <= 0) this.choose(QUIET, 24); }
  hello(): void { this.choose(HELLO, 10); }

  private choose(lines: readonly string[], rest: number): void {
    let line = pick(lines, Math.random());
    if (line === this.last) line = lines[(lines.indexOf(line) + 1) % lines.length];
    this.now(line, rest);
  }
}
