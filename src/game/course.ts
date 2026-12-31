// What is coming down the ballroom: the paper moons, and the candles, some of which fall.
// Positions only. moons.ts and candles.ts draw them.
import { CANDLE_HEIGHT, CANDLE_RADIUS, CANDLE_X, FALL_SECONDS, ROUND_SECONDS, clamp, mix } from './tuning';
import type { Ride } from './ride';

export interface MoonSpot {
  x: number; y: number; at: number;
  gold: boolean;
  /** hung: still there. taken: grabbed. */
  hung: boolean;
}

export interface CandleSpot {
  side: -1 | 1; at: number;
  colour: 'green' | 'red';
  height: number;
  /** Seconds since it began to fall, or -1 while it stands. */
  falling: number;
  hit: boolean;
  passed: boolean;
}

export const MOONS = 14;
const PER_SIDE = 11;
export const CANDLE_GAP = 10;
export const LOW_MOON = 2.65;
export const HIGH_MOON = 3.85;

/** How far over a candle is, in radians: 0 standing, a quarter turn lying down, with a small bounce. */
export function fallAngle(candle: CandleSpot): number {
  if (candle.falling < 0) return 0;
  const t = candle.falling / FALL_SECONDS;
  if (t < 1) return Math.PI / 2 * Math.pow(t, 2.4);
  const after = candle.falling - FALL_SECONDS;
  return Math.PI / 2 - Math.max(0, 0.1 * Math.sin(after * 12) * Math.exp(-after * 6));
}

export class Course {
  moons: MoonSpot[] = [];
  candles: CandleSpot[] = [];
  private lastX = 0;
  private lastAt = 0;
  private run = 0;
  private untilFall = 5;
  private fallSide: -1 | 1 = 1;

  constructor() {
    for (let i = 0; i < MOONS; i += 1) this.moons.push({ x: 0, y: LOW_MOON, at: 0, gold: false, hung: false });
    for (let i = 0; i < PER_SIDE * 2; i += 1) {
      this.candles.push({ side: i % 2 ? 1 : -1, at: 0, colour: 'green', height: CANDLE_HEIGHT, falling: -1, hit: false, passed: false });
    }
    this.reset(0);
  }

  reset(distance: number): void {
    this.lastX = 0;
    this.lastAt = distance + 9;
    this.run = 2;
    this.untilFall = 4.5;
    this.fallSide = Math.random() < 0.5 ? -1 : 1;
    for (const moon of this.moons) this.hang(moon, 0);
    this.candles.forEach((candle, i) => this.stand(candle, distance - 12 + Math.floor(i / 2) * CANDLE_GAP + (i % 2 ? CANDLE_GAP / 2 : 0), i));
  }

  private stand(candle: CandleSpot, at: number, seed: number): void {
    candle.at = at;
    candle.colour = (Math.floor(seed / 2) + seed) % 2 ? 'red' : 'green';
    candle.height = CANDLE_HEIGHT * (0.86 + 0.2 * Math.abs(Math.sin(seed * 5.3)));
    candle.falling = -1;
    candle.hit = false;
    candle.passed = false;
  }

  /** Moons come in short straight runs, then a step across, and a gold one hung high now and then. */
  private hang(moon: MoonSpot, level: number): void {
    if (this.run > 0) {
      this.run -= 1;
      this.lastAt += mix(6.5, 7.5, level);
    } else {
      this.run = 1 + Math.floor(Math.random() * 2);
      this.lastAt += mix(11, 13, level);
      const step = mix(1.6, 3.2, Math.random()) * (Math.random() < 0.5 ? -1 : 1);
      this.lastX = Math.abs(this.lastX + step) > 3.6 ? this.lastX - step : this.lastX + step;
      this.lastX = clamp(this.lastX, -3.6, 3.6);
    }
    moon.at = this.lastAt;
    moon.x = this.lastX;
    moon.gold = this.run === 0 && level > 0.08 && Math.random() < 0.5;
    moon.y = moon.gold ? HIGH_MOON : LOW_MOON;
    moon.hung = true;
  }

  /** Keeps the ballroom furnished ahead of the rug. */
  furnish(distance: number, level: number): void {
    for (const moon of this.moons) if (moon.at < distance - 7) this.hang(moon, level);
    this.candles.forEach((candle, i) => { if (candle.at < distance - 14) this.stand(candle, candle.at + PER_SIDE * CANDLE_GAP, i); });
  }

  /** One step of candles falling. Returns the candle that has just begun to fall, if one has. */
  topple(dt: number, ride: Ride): CandleSpot | null {
    for (const candle of this.candles) if (candle.falling >= 0) candle.falling += dt;
    this.untilFall -= dt;
    if (this.untilFall > 0 || ride.time > ROUND_SECONDS - 2) return null;
    const reach = ride.distance + ride.speed * mix(2.6, 2.05, ride.level);
    let next: CandleSpot | null = null;
    for (const candle of this.candles) {
      if (candle.side !== this.fallSide || candle.falling >= 0 || candle.at < reach) continue;
      if (!next || candle.at < next.at) next = candle;
    }
    if (!next) return null;
    next.falling = 0;
    next.height = CANDLE_HEIGHT;
    this.fallSide = Math.random() < 0.65 ? (this.fallSide === 1 ? -1 : 1) : this.fallSide;
    this.untilFall = mix(4.6, 2.1, ride.level);
    return next;
  }

  /** True if a rug at `x` would run into this candle. */
  blocks(candle: CandleSpot, x: number): boolean {
    if (candle.falling < 0) return false;
    const tip = CANDLE_X - candle.height;
    return x * candle.side > tip - 0.95;
  }

  /** The candle the rug has just run into, if it has. */
  struck(ride: Ride): CandleSpot | null {
    for (const candle of this.candles) {
      const ahead = candle.at - ride.distance;
      if (candle.falling < FALL_SECONDS * 0.8 || candle.hit || ahead > 1.5 + CANDLE_RADIUS * 0.5 || ahead < -0.6) continue;
      if (ride.hop < 0.42 && this.blocks(candle, ride.x)) { candle.hit = true; return candle; }
    }
    return null;
  }

  /** The next fallen candle in the rug's way, and the seconds until it. */
  danger(ride: Ride): number {
    let soonest = Infinity;
    for (const candle of this.candles) {
      const seconds = (candle.at - 1.8 - ride.distance) / Math.max(1, ride.speed);
      if (seconds > 0 && seconds < soonest && this.blocks(candle, ride.x)) soonest = seconds;
    }
    return soonest;
  }

  /** The moon in the rider's reach, if there is one. */
  grab(ride: Ride): MoonSpot | null {
    const handX = ride.x + ride.leanX * 1.3;
    const handY = LOW_MOON - 0.05 + ride.hop - ride.lean * 0.3;
    for (const moon of this.moons) {
      if (!moon.hung || Math.abs(moon.at - ride.distance) > 0.8) continue;
      if (Math.abs(moon.x - handX) > 1.05 || Math.abs(moon.y - handY) > 0.85) continue;
      moon.hung = false;
      return moon;
    }
    return null;
  }
}
