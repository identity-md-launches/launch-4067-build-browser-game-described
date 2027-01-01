// The numbers of a round: how long it is, how hard and how silly it gets, and what a score is called.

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
/** Points for hopping as Someone pulls, so that the pull gets nothing, and for hopping a fallen candle. */
export const DODGE_POINTS = 75;
/** Points for coming back from the very edge of falling off. */
export const SAVE_POINTS = 50;
export const POINTS_PER_SECOND = 10;
export const LAST_POINTS = 1000;

export type ActNoise = 'start' | 'join' | 'grow' | 'crowd' | 'stampede';
/** A turn for the worse. The one job never changes: stay on. What it is done against does. */
export interface Act { at: number; caption: string; goal: string; noise: ActNoise }

export const JOIN_AT = 6;
export const GROW_AT = 11;
export const CROWD_AT = 16;
export const STAMPEDE_AT = 21;
export const CANDLE_AT = 26;

export const ACTS: Act[] = [
  { at: 0, caption: 'STAY ON!', goal: 'Stay on the rug', noise: 'start' },
  { at: JOIN_AT, caption: 'SOMEONE ELSE JOINS!', goal: 'Stay on. Two of them', noise: 'join' },
  { at: GROW_AT, caption: 'THE RUG GREW!', goal: 'Stay on. It grew', noise: 'grow' },
  { at: CROWD_AT, caption: 'EVERYONE JOINS!', goal: 'Stay on. All of them', noise: 'crowd' },
  { at: STAMPEDE_AT, caption: 'DOORMAT STAMPEDE!', goal: 'Stay on. Stampede', noise: 'stampede' },
  { at: CANDLE_AT, caption: 'ALSO A CANDLE!', goal: 'Stay on. Nearly', noise: 'join' },
];

interface Rank { at: number; title: string }

/** Worst to best. The score alone decides, so more points are never a worse name. */
export const RANKS: Rank[] = [
  { at: 0, title: 'Carpet Burn' },
  { at: 200, title: 'Tassel Hassle' },
  { at: 600, title: 'Doormat Deputy' },
  { at: 1300, title: 'Shag Wrangler' },
  { at: 2500, title: 'Persian Cowpoke' },
  { at: 4200, title: 'Sheriff of Shagpile' },
  { at: 7000, title: 'Rug Whisperer' },
];

export function rankOf(score: number): number {
  let rank = 0;
  for (let i = 0; i < RANKS.length; i += 1) if (score >= RANKS[i].at) rank = i;
  return rank;
}

export const mix = (a: number, b: number, t: number): number => a + (b - a) * t;
export const clamp = (v: number, low: number, high: number): number => Math.min(high, Math.max(low, v));
export const smooth = (v: number): number => { const t = clamp(v, 0, 1); return t * t * (3 - 2 * t); };
/** How much of the way to go this step, for easing that does not depend on the frame rate. */
export const ease = (rate: number, dt: number): number => 1 - Math.exp(-rate * dt);

/** How far the rug has outgrown itself at a moment of the round: 0 as woven, 1 enormous. */
export const growth = (time: number): number => 0.55 * smooth((time - GROW_AT) / 0.7) + 0.45 * smooth((time - STAMPEDE_AT) / 1.2);
/** How far into the stampede, 0 to 1. */
export const stampede = (time: number): number => smooth((time - STAMPEDE_AT) / 1.5);
/** How much higher a grown rug carries its rider. */
export const LIFT = 0.5;
