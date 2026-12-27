// What Bob says, and the small ideas he offers. Ideas are only ideas: nothing
// waits on them, and one that is left alone steps aside for another. All of it
// is written for this game.
import type { Kind } from './painting';
import { pick } from './util';

export interface Tally {
  trees: number; leafy: number; clouds: number; mist: number; mountains: number; cabins: number;
  dips: number; mixed: number; washes: number; found: number; carried: number; fed: number; logs: number;
  /** Trees standing close to another tree. */
  friends: number;
  /** Seeds in the pocket, seeds planted, beds watered by hand, flowers opened, paints made from petals. */
  seeds: number; sown: number; watered: number; bloomed: number; petals: number;
  /** The window box now: beds waiting for water, flowers on the way, flowers open. */
  dryBeds: number; growing: number; open: number;
  /** Visitors met, and the name of one who has come and has not been met, or nothing. */
  seen: number; guest: string;
}
export const emptyTally = (): Tally => ({
  trees: 0, leafy: 0, clouds: 0, mist: 0, mountains: 0, cabins: 0, dips: 0, mixed: 0, washes: 0, found: 0, carried: 0, fed: 0, logs: 0, friends: 0,
  seeds: 0, sown: 0, watered: 0, bloomed: 0, petals: 0, dryBeds: 0, growing: 0, open: 0, seen: 0, guest: '',
});

export interface Idea {
  text: (t: Tally) => string;
  done: (t: Tally) => boolean;
  /** Left out: it can be offered at any time. */
  ready?: (t: Tally) => boolean;
  say: string;
}
const IDEAS: readonly Idea[] = [
  { text: () => 'Dip the brush in a colour', done: (t) => t.dips > 0, say: 'That is a fine colour. Now touch it to the canvas and see what turns up outside.' },
  { text: () => 'Dab a tree on the canvas', done: (t) => t.trees > 0, say: 'Look out the window. There it stands, as if it had always been there.' },
  { text: () => 'Paint that tree a friend', done: (t) => t.friends > 0, say: 'Now they have someone to talk to when the wind gets up.' },
  { text: (t) => `Look out at ${t.guest}`, done: (t) => t.seen > 0, ready: (t) => t.guest !== '', say: 'There is a page for them on the board by the door. Paint something new and see who else comes.' },
  { text: () => 'Pick the flower for its colour', done: (t) => t.petals > 0, ready: (t) => t.open > 0, say: 'That colour is on the palette now, ready mixed. You grew it.' },
  { text: () => 'Water the seed with rinse water', done: (t) => t.watered > 0, ready: (t) => t.dryBeds > 0, say: 'It drinks the colour in. Go and paint a while, and it will open.' },
  { text: () => 'Plant the seed in the window box', done: (t) => t.sown > 0, ready: (t) => t.seeds > 0, say: 'Snug as you like. The water you rinse your brush in is just the thing for it.' },
  { text: () => 'Wash the brush in the jar', done: (t) => t.washes > 0, say: 'A clean brush is a fresh start. Keep that water. Flowers love it.' },
  { text: () => 'Dip in two colours to mix them', done: (t) => t.mixed > 0, say: 'You made that colour. Nobody else has quite the same one.' },
  { text: (t) => (t.carried ? 'Give the squirrel an acorn' : 'Find an acorn, indoors or out'), done: (t) => t.fed > 0, say: 'She has a seed for you. That is a good trade.' },
  { text: () => 'Take the cloud brush to the sky', done: (t) => t.clouds > 0, say: 'Clouds are very free. Let that one drift where it likes.' },
  { text: () => 'Raise a mountain with the knife', done: (t) => t.mountains > 0, say: 'A whole mountain, and it took you one breath.' },
  { text: () => 'Build a little cabin', done: (t) => t.cabins > 0, say: 'Somebody has the kettle on in there already.' },
  { text: () => 'Try a tree in autumn colours', done: (t) => t.leafy > 0, say: 'Warm colours grow a different kind of tree. I like that one.' },
  { text: () => 'Lay some mist by the lake', done: (t) => t.mist > 0, say: 'Mist is just a cloud that came down to rest.' },
  { text: () => 'Put a log on the fire', done: (t) => t.logs > 0, ready: () => true, say: 'That is better. A warm room makes a loose wrist.' },
];
export const FREE_TIME = 'Paint what you like until sunset';

/** Offers one idea at a time. One that has been up a while without being taken makes way, and may come round again. */
export class Muse {
  private left: Idea[] = [...IDEAS];
  private resting = new Map<Idea, number>();
  private now: Idea | null = null;
  private shown = 0;

  reset(): void { this.left = [...IDEAS]; this.resting.clear(); this.now = null; this.shown = 0; }

  /** Returns what Bob says if the idea on show has just been taken up, and how many ideas were met in all. */
  update(dt: number, t: Tally): { say: string; met: number } {
    const before = this.left.length;
    const taken = this.now && this.now.done(t) ? this.now.say : '';
    this.left = this.left.filter((idea) => !idea.done(t));
    this.resting.forEach((rest, idea) => { if (rest <= dt) this.resting.delete(idea); else this.resting.set(idea, rest - dt); });
    this.shown += dt;
    if (this.now && !this.left.includes(this.now)) this.now = null;
    if (this.now && this.now.ready && !this.now.ready(t)) this.now = null;
    if (this.now && this.shown > 38) { this.resting.set(this.now, 80); this.now = null; }
    if (!this.now) {
      this.now = this.left.find((idea) => !this.resting.has(idea) && (!idea.ready || idea.ready(t))) ?? null;
      this.shown = 0;
    }
    return { say: taken, met: before - this.left.length };
  }

  text(t: Tally): string { return this.now ? this.now.text(t) : ''; }
}

export const WELCOME = 'Good morning. The mist will lift soon. The valley is bare, and it is all yours.';
/** What the hours bring, each said once as it comes. */
export const HOURS_SAY: ReadonlyArray<{ at: number; say: string }> = [
  { at: 0.15, say: 'There goes the mist. Look how far you can see now.' },
  { at: 0.43, say: 'A bit of weather coming over. It will not stay, and we are dry in here.' },
  { at: 0.5, say: 'Listen to that on the roof. The rain will see to anything you have planted.' },
  { at: 0.61, say: 'There it goes. And look what it left us, right over the lake.' },
  { at: 0.785, say: 'Here comes the good light. Everything looks finished in it.' },
  { at: 0.88, say: 'The fireflies are out. They always come for the last hour.' },
  { at: 0.95, say: 'The sun is nearly down. Anything else it needs? No? Then it is done.' },
];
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
  'The more trees you paint, the more acorns come down on the deck.',
  'Hold a look at something far off, and it comes closer. Funny how that works.',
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
  'Go and see the squirrel. She trades seeds for acorns.',
  'Everyone who visits gets a page on the board there. Paint something new and see who comes.',
];
export const HANGING = 'Let us hang it up where we can see it.';
export const DRY = 'The brush has run dry. Dip it in a colour.';
export const EARLY = 'That will do nicely. Let us watch the sun go down.';
export const WANTS_ACORN = 'She is after an acorn. They fall on the deck, through the door there.';
export const FIRST_BLOOM = 'Your flower is open. That colour came off your own brush.';

/** Bob's voice: one line at a time, with quiet between, never the same line twice running. */
export class Voice {
  private quiet = 0;
  private talking = 0;
  private last = '';
  private waiting: string[] = [];
  /** Lines not said yet from each set, so that a whole set is heard before any of it comes round again. */
  private unsaid = new Map<readonly string[], string[]>();
  constructor(private say: (text: string, seconds: number) => void) {}

  reset(): void { this.quiet = 0; this.talking = 0; this.waiting = []; }
  tick(dt: number): void {
    this.quiet = Math.max(0, this.quiet - dt);
    this.talking = Math.max(0, this.talking - dt);
    if (this.talking > 0) return;
    const line = this.waiting.shift();
    if (line) this.now(line, 12);
  }
  /** Say it now, whatever else he was saying, then rest for so many seconds. */
  now(line: string, rest = 14): void {
    const seconds = Math.max(4.5, 2 + line.length * 0.055);
    this.last = line;
    this.quiet = rest;
    this.talking = seconds;
    this.say(line, seconds);
  }
  /** Say it when the line before it has been heard. */
  soon(line: string): void { if (this.waiting.length < 4) this.waiting.push(line); }
  painted(kind: Kind): void { if (this.quiet <= 0 && Math.random() < 0.4) this.choose(PAINTED[kind], 16); }
  idle(): void { if (this.quiet <= 0) this.choose(QUIET, 32); }
  hello(): void { this.choose(HELLO, 10); }

  private choose(lines: readonly string[], rest: number): void {
    let left = this.unsaid.get(lines) ?? [];
    if (!left.length) left = lines.filter((line) => line !== this.last);
    const line = pick(left, Math.random());
    this.unsaid.set(lines, left.filter((other) => other !== line));
    this.now(line, rest);
  }
}
