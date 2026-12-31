// What the game draws over the view: which way to lean, when to hop, and what just happened.
//
// Three places that never meet, all inside the room the kit leaves (hud.layout().free): shouts and points
// along the top, the lean arrow at one side or under the shouts, and the hop sign along the bottom.
import type { HudLayout, InputState, Kit } from '../platform/kit/types';
import { clamp } from './tuning';

type Colour = 'cream' | 'gold' | 'hot';
type Device = InputState['device'];

export interface Prompt {
  /** Which way to lean now: -1 left, 1 right. */
  x: number;
  /** 1 to lean forward. */
  y: number;
  /** 0 hides the arrow, 1 is about to fall. */
  urgency: number;
  hop: boolean;
  /** Show the key to press as well: the first seconds of a round. */
  teach: boolean;
  device: Device;
}

const FACE = 'Rubik, ui-sans-serif, system-ui, sans-serif';
const CREAM = '#fff4d6';
const GOLD = '#ffc53d';
const HOT = '#ff5138';
const INK = '#2a1030';

export class Overlay {
  private text = '';
  private colour = CREAM;
  private age = 9;
  private lasts = 1.1;
  /** A caption is big, and holds the row against ordinary shouts until it has been read. */
  private big = false;
  private tilt = 1;
  private clock = 0;
  private drawn = false;

  constructor(private kit: Kit) {}

  shout(text: string, colour: Colour = 'cream'): void {
    if (this.big && this.age < this.lasts - 0.35) return;
    this.set(text, colour, false, 1.1);
  }

  /** One caption gives way to the next only once there has been time to read it. */
  caption(text: string, colour: Colour = 'cream', seconds = 1.7): void {
    if (this.big && this.lasts > 1 && this.age < 0.9) return;
    this.set(text, colour, true, seconds);
  }

  private set(text: string, colour: Colour, big: boolean, seconds: number): void {
    this.text = text;
    this.colour = colour === 'gold' ? GOLD : colour === 'hot' ? HOT : CREAM;
    this.big = big;
    this.lasts = seconds;
    this.age = 0;
    this.tilt = -this.tilt;
  }

  clear(): void {
    this.age = 9;
    const canvas = this.kit.hud.canvas;
    if (this.drawn) canvas.getContext('2d')?.clearRect(0, 0, canvas.width, canvas.height);
    this.drawn = false;
  }

  draw(dt: number, prompt: Prompt | null): void {
    const canvas = this.kit.hud.canvas;
    const pen = canvas.getContext('2d');
    if (!pen) return;
    this.age += dt;
    this.clock += dt;
    pen.clearRect(0, 0, canvas.width, canvas.height);
    this.drawn = true;
    const layout: HudLayout = this.kit.hud.layout();
    const margin = layout.shape === 'wide' ? 20 : 12;
    const left = layout.free.left + margin;
    const right = layout.free.right - margin;
    const high = layout.free.top + margin;
    const low = layout.free.bottom - margin;
    const wide = right - left;
    const tall = low - high;
    if (wide < 80 || tall < 60) return;
    const unit = Math.min(1.25, wide / 420, tall / 330);
    // The three rows. The shouts take the first, the hop sign the last, the arrows what is between.
    const shoutRow = Math.min(150 * unit, tall * 0.34);
    const hopSize = Math.max(38, 62 * unit);
    pen.textAlign = 'center';
    pen.textBaseline = 'middle';
    pen.lineJoin = 'round';

    if (this.age < this.lasts) this.words(pen, (left + right) / 2, high, wide, shoutRow, this.big ? 104 * unit : 68 * unit);
    if (!prompt) return;

    const middleTop = high + shoutRow + 6;
    const middleLow = low - hopSize - 10;
    const ahead = prompt.y > 0 && prompt.x === 0;
    const size = Math.min((ahead ? 62 : 92) * unit, (middleLow - middleTop) * 0.42);
    if (prompt.urgency > 0 && size > 14) {
      const beat = this.kit.reducedMotion ? 0 : Math.sin(this.clock * 18) * 0.5 + 0.5;
      const push = beat * size * 0.16;
      const hot = prompt.urgency > 0.6;
      pen.save();
      if (ahead) pen.translate((left + right) / 2, middleTop + size * 0.75 - push);
      else {
        // Beside the rider, not out at the edge of a wide view.
        const out = Math.min(wide / 2 - size * 0.9, size * 3.1) + push * 0.6;
        pen.translate((left + right) / 2 + prompt.x * out, (middleTop + middleLow) / 2);
      }
      pen.save();
      pen.rotate(prompt.x < 0 ? Math.PI : prompt.x > 0 ? 0 : -Math.PI / 2);
      this.arrow(pen, size, hot ? HOT : GOLD);
      pen.restore();
      if (prompt.teach) {
        const key = prompt.device === 'keyboard' ? (prompt.x < 0 ? 'A' : prompt.x > 0 ? 'D' : 'W') : '';
        if (prompt.x !== 0) pen.translate(0, size * 1.05); else pen.translate(size * 1.25, 0);
        if (key) this.keycap(pen, key, size * 0.62, size * 0.62); else this.stick(pen, size * 0.36, prompt.x, prompt.y);
      }
      pen.restore();
    }
    if (prompt.hop) {
      const label = prompt.device === 'keyboard' ? 'SPACE' : prompt.device === 'gamepad' ? 'A' : 'YEEHAW!';
      pen.save();
      pen.translate((left + right) / 2, low - hopSize / 2);
      this.keycap(pen, label, hopSize * (label.length > 1 ? 2.7 : 1), hopSize * 0.8);
      pen.restore();
    }
  }

  /** One line, or two where that lets the letters be bigger. */
  private words(pen: CanvasRenderingContext2D, x: number, high: number, wide: number, row: number, most: number): void {
    const widthAt100 = (line: string): number => { pen.font = `800 100px ${FACE}`; return pen.measureText(line).width / 100 + 0.24; };
    let lines = [this.text];
    let size = Math.min(most, row * 0.72, (wide * 0.94) / widthAt100(this.text));
    const parts = this.text.split(' ');
    for (let i = 1; i < parts.length; i += 1) {
      const pair = [parts.slice(0, i).join(' '), parts.slice(i).join(' ')];
      const fits = Math.min(most, row * 0.43, (wide * 0.94) / Math.max(widthAt100(pair[0]), widthAt100(pair[1])));
      if (fits > size * 1.1) { size = fits; lines = pair; }
    }
    // It lands hard, a little crooked, and settles. It never grows past the room there is.
    const calm = this.kit.reducedMotion;
    const room = (wide * 0.98) / (Math.max(...lines.map(widthAt100)) * size);
    const slam = calm ? 1 : 1 + 0.55 * Math.max(0, 1 - this.age * 8);
    const lean = calm ? 0 : this.tilt * Math.min(0.045, (row * 0.1) / (wide * 0.5)) * (1 + 0.6 * Math.sin(this.age * 22) * Math.exp(-this.age * 5));
    const step = size * 0.98;
    pen.save();
    pen.globalAlpha = clamp((this.lasts - this.age) * 5, 0, 1);
    pen.translate(x, high + row / 2);
    pen.rotate(lean);
    pen.scale(Math.min(slam, Math.max(1, room)), Math.min(slam, Math.max(1, row / (lines.length * step * 1.3))));
    pen.font = `800 ${size}px ${FACE}`;
    pen.lineWidth = size * 0.22;
    pen.strokeStyle = INK;
    pen.fillStyle = this.colour;
    lines.forEach((line, i) => pen.strokeText(line, 0, (i - (lines.length - 1) / 2) * step));
    lines.forEach((line, i) => pen.fillText(line, 0, (i - (lines.length - 1) / 2) * step));
    pen.restore();
  }

  private arrow(pen: CanvasRenderingContext2D, size: number, fill: string): void {
    pen.beginPath();
    pen.moveTo(size * 0.68, 0);
    pen.lineTo(size * 0.05, -size * 0.6);
    pen.lineTo(size * 0.05, -size * 0.27);
    pen.lineTo(-size * 0.62, -size * 0.27);
    pen.lineTo(-size * 0.62, size * 0.27);
    pen.lineTo(size * 0.05, size * 0.27);
    pen.lineTo(size * 0.05, size * 0.6);
    pen.closePath();
    pen.lineWidth = size * 0.17;
    pen.strokeStyle = INK;
    pen.stroke();
    pen.fillStyle = fill;
    pen.fill();
  }

  private keycap(pen: CanvasRenderingContext2D, label: string, width: number, height: number): void {
    const round = Math.min(12, height * 0.25);
    pen.fillStyle = INK;
    pen.beginPath(); pen.roundRect(-width / 2, -height / 2 + height * 0.12, width, height, round); pen.fill();
    pen.fillStyle = CREAM;
    pen.beginPath(); pen.roundRect(-width / 2, -height / 2, width, height * 0.94, round); pen.fill();
    pen.fillStyle = INK;
    pen.font = `800 ${Math.min(height * 0.6, (width / Math.max(1, label.length)) * 1.15)}px ${FACE}`;
    pen.fillText(label, 0, height * 0.01);
  }

  /** A thumb stick pushed the way to lean. */
  private stick(pen: CanvasRenderingContext2D, size: number, x: number, y: number): void {
    pen.lineWidth = Math.max(3, size * 0.16);
    pen.strokeStyle = CREAM;
    pen.fillStyle = 'rgba(42, 16, 48, .6)';
    pen.beginPath(); pen.arc(0, 0, size, 0, Math.PI * 2); pen.fill(); pen.stroke();
    pen.fillStyle = CREAM;
    pen.beginPath(); pen.arc(x * size * 0.55, -y * size * 0.55, size * 0.45, 0, Math.PI * 2); pen.fill();
  }
}
