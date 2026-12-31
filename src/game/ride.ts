// The one mechanic: staying on. The rider is a stick balanced on a rug.
//
// Left alone, any lean grows until the rider is off. Holding a direction leans the
// rider that way and holds them there, and the rug slides the way the rider leans,
// so the lean that reaches a moon is the lean that the next pull can finish off.
// Nothing here draws or makes a sound: what happened is left in `events`.
import { ROUND_SECONDS, TRACK, clamp, ease, mix } from './tuning';

export type RideEvent = 'windup' | 'pull' | 'dodge' | 'hop' | 'land' | 'edge' | 'buck' | 'crash';

const GRIP = 14;
const DAMP = 4.2;
const LEAN = 0.5;
const HOP_SPEED = 5.4;
const HOP_GRAVITY = 14;

export class Ride {
  /** Lean, right and forward. The rider is off when its length reaches 1. */
  leanX = 0;
  leanY = 0;
  private spinX = 0;
  private spinY = 0;
  /** Where the rug is across the ballroom, and how fast it is sliding. */
  x = 0;
  slide = 0;
  /** How far the rug has come, and how fast it is going. */
  distance = 0;
  speed = 0;
  hop = 0;
  private hopSpeed = 0;
  private hopRest = 0;
  /** The rug's jump and jerk under the rider, for drawing. */
  jerk = 0;
  bump = 0;
  /** The phase of the bucking, in radians. */
  phase = 0;
  time = 0;
  /** Which way Someone is about to pull: -1 left, 1 right, 0 straight ahead. */
  side = 0;
  /** 0 when Someone is only running, rising to 1 as the pull comes. */
  windup = 0;
  private windupFor = 0.8;
  private windingUp = false;
  private untilWindup = 1.5;
  private quick = false;
  pulls = 0;
  off = false;
  events: RideEvent[] = [];

  reset(): void {
    this.leanX = (Math.random() < 0.5 ? -1 : 1) * 0.08;
    this.leanY = 0;
    this.spinX = 0; this.spinY = 0;
    this.x = 0; this.slide = 0;
    this.speed = 7;
    this.hop = 0; this.hopSpeed = 0; this.hopRest = 0;
    this.jerk = 0; this.bump = 0;
    this.time = 0;
    this.side = 0; this.windup = 0; this.windingUp = false; this.untilWindup = 1.5; this.quick = false;
    this.pulls = 0;
    this.off = false;
    this.events.length = 0;
  }

  get lean(): number { return Math.hypot(this.leanX, this.leanY); }
  get level(): number { return clamp(this.time / ROUND_SECONDS, 0, 1); }

  step(dt: number, moveX: number, moveY: number, hopPressed: boolean): void {
    this.time += dt;
    const level = this.level;

    // The lean.
    // Each way of leaning needs its own hand: pressing forward does little for a tip to the side.
    const hold = GRIP * (this.hop > 0.05 ? 0.45 : 1);
    const gripX = hold * Math.min(1, Math.abs(moveX) + Math.abs(moveY) * 0.12);
    const gripY = hold * Math.min(1, Math.abs(moveY) + Math.abs(moveX) * 0.35);
    const topple = mix(1.9, 4.8, level);
    this.spinX += (topple * this.leanX + gripX * (moveX * LEAN - this.leanX) - DAMP * this.spinX) * dt;
    this.spinY += (topple * 0.7 * this.leanY + gripY * (moveY * LEAN * 0.7 - this.leanY) - DAMP * this.spinY) * dt;
    this.leanX += this.spinX * dt;
    this.leanY += this.spinY * dt;

    // The bucking: a kick each time the wave in the rug comes round.
    const before = Math.floor(this.phase / (Math.PI * 2));
    this.phase += dt * Math.PI * 2 * mix(1.5, 2.5, level);
    if (Math.floor(this.phase / (Math.PI * 2)) !== before && this.hop <= 0) {
      const kick = mix(0.28, 1.1, level);
      this.spinX += (Math.random() < 0.5 ? -1 : 1) * kick * mix(0.5, 1, Math.random());
      this.spinY += (Math.random() - 0.5) * kick;
      this.events.push('buck');
    }

    this.pull(dt, level);

    // The hop.
    this.hopRest -= dt;
    if (hopPressed && this.hop <= 0 && this.hopRest <= 0) {
      this.hopSpeed = HOP_SPEED;
      this.hop = 0.001;
      this.events.push('hop');
    }
    if (this.hop > 0) {
      this.hopSpeed -= HOP_GRAVITY * dt;
      this.hop += this.hopSpeed * dt;
      if (this.hop <= 0) {
        this.hop = 0;
        this.hopRest = 0.22;
        this.spinX += (Math.random() - 0.5) * 1.1;
        this.events.push('land');
      }
    }

    // Leaning steers. Leaning forward hurries the rug along.
    this.speed += (mix(9.5, 13.5, level) + this.leanY * 3 - this.speed) * ease(2, dt);
    this.distance += this.speed * dt;
    this.slide += (this.leanX * 8.5 - this.slide) * ease(6, dt);
    this.x += this.slide * dt;
    if (Math.abs(this.x) > TRACK) {
      const wall = Math.sign(this.x);
      this.x = wall * TRACK;
      if (this.slide * wall > 2.2) { this.spinX += wall * 0.9; this.events.push('edge'); }
      this.slide = 0;
    }

    this.jerk *= 1 - ease(5, dt);
    this.bump *= 1 - ease(6, dt);
    if (this.lean >= 1) this.off = true;
  }

  /** The rug runs over a fallen candle. */
  crash(): void {
    const way = Math.abs(this.leanX) > 0.1 ? Math.sign(this.leanX) : Math.random() < 0.5 ? -1 : 1;
    this.spinX += way * mix(1.9, 2.7, this.level);
    this.spinY += 1.6;
    this.bump = 1;
    this.events.push('crash');
  }

  private pull(dt: number, level: number): void {
    if (!this.windingUp) {
      this.windup = Math.max(0, this.windup - dt * 5);
      this.untilWindup -= dt;
      if (this.untilWindup > 0) return;
      this.windingUp = true;
      this.windupFor = this.quick ? 0.42 : mix(0.85, 0.55, level);
      this.windup = 0;
      const roll = Math.random();
      // The first pull is always to one side. A second straight after the first goes the other way.
      if (this.quick) this.side = this.side === 0 ? (roll < 0.5 ? -1 : 1) : -this.side;
      else this.side = this.pulls > 1 && roll < 0.24 ? 0 : roll < 0.62 ? -1 : 1;
      this.events.push('windup');
      return;
    }
    this.windup = Math.min(1, this.windup + dt / this.windupFor);
    if (this.windup < 1) return;
    this.windingUp = false;
    this.pulls += 1;
    this.jerk = 1;
    this.quick = !this.quick && level > 0.5 && Math.random() < 0.5;
    this.untilWindup = this.quick ? 0.12 : mix(1.5, 0.6, level) * mix(0.8, 1.2, Math.random());
    if (this.hop > 0.2) { this.events.push('dodge'); return; }
    // The rug goes with the pull and the rider stays behind: they tip the other way.
    const force = mix(1.5, 4.7, level) * (this.quick ? 0.9 : 1);
    if (this.side === 0) this.spinY -= force;
    else {
      this.spinX -= this.side * force;
      this.spinY -= force * 0.15;
      this.slide += this.side * 3;
    }
    this.events.push('pull');
  }
}
