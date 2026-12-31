// The numbers of a round: how long it is, how hard it gets, and what a score is called.

export const ROUND_SECONDS = 30;
/** How far the rug's middle may slide from the middle of the ballroom. */
export const TRACK = 4.2;
/** Where the candles stand, either side. */
export const CANDLE_X = 6.1;
export const CANDLE_HEIGHT = 6.9;
export const CANDLE_RADIUS = 0.62;
/** How long a candle takes to go from standing to lying across the floor. */
export const FALL_SECONDS = 1.05;
export const MOON_POINTS = 50;
export const GOLD_POINTS = 100;
export const COMBO_MAX = 5;
export const COMBO_SECONDS = 3.2;
/** Points for hopping as Someone pulls, so that the pull gets nothing. */
export const DODGE_POINTS = 75;
export const POINTS_PER_SECOND = 10;
export const LAST_POINTS = 300;

interface Rank { at: number; title: string }

const RANKS: Rank[] = [
  { at: 0, title: 'Carpet Burn' },
  { at: 250, title: 'Tassel Hassle' },
  { at: 700, title: 'Doormat Deputy' },
  { at: 1500, title: 'Shag Wrangler' },
  { at: 2600, title: 'Persian Cowpoke' },
  { at: 4200, title: 'Rug Whisperer' },
];

/** The rank for a score. The rug only listens to someone who was still on it at the end. */
export function rankFor(score: number, stayedOn: boolean): string {
  const last = stayedOn ? RANKS.length : RANKS.length - 1;
  let title = RANKS[0].title;
  for (let i = 0; i < last; i += 1) if (score >= RANKS[i].at) title = RANKS[i].title;
  return title;
}

export const mix = (a: number, b: number, t: number): number => a + (b - a) * t;
export const clamp = (v: number, low: number, high: number): number => Math.min(high, Math.max(low, v));
export const smooth = (v: number): number => { const t = clamp(v, 0, 1); return t * t * (3 - 2 * t); };
/** How much of the way to go this step, for easing that does not depend on the frame rate. */
export const ease = (rate: number, dt: number): number => 1 - Math.exp(-rate * dt);
