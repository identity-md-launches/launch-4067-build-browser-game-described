// What the game draws over the view: which way to lean, when to hop, and what just happened.
//
// Three places that never meet, all inside the room the kit leaves (hud.layout().free): shouts and points
// along the top, the lean arrow at one side or under the shouts, and the hop sign along the bottom.
import type { HudLayout, InputState, Kit } from '../platform/kit/types';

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
  private clock = 0;
  private drawn = false;

  constructor(private kit: Kit) {}

  shout(text: string, colour: 'cream' | 'gold' | 'hot' = 'cream'): void {
    this.text = text;
    this.colour = colour === 'gold' ? GOLD : colour === 'hot' ? HOT : CREAM;
    this.age = 0;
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
    const shoutSize = Math.max(20, 46 * unit);
    const hopSize = Math.max(38, 62 * unit);
    pen.textAlign = 'center';
    pen.textBaseline = 'middle';
    pen.lineJoin = 'round';

    if (this.age < 1.1) {
      const pop = this.kit.reducedMotion ? 1 : 1 + 0.45 * Math.max(0, 1 - this.age * 7);
      let size = shoutSize;
      pen.font = `800 ${size}px ${FACE}`;
      const room = wide / 1.12;
      const width = pen.measureText(this.text).width;
      if (width > room) { size *= room / width; pen.font = `800 ${size}px ${FACE}`; }
      pen.save();
      pen.globalAlpha = Math.min(1, (1.1 - this.age) * 4);
      pen.translate((left + right) / 2, high + shoutSize * 0.6);
      pen.scale(Math.min(pop, room / Math.max(1, Math.min(width, room))), pop);
      pen.lineWidth = size * 0.24;
      pen.strokeStyle = INK;
      pen.strokeText(this.text, 0, 0);
      pen.fillStyle = this.colour;
      pen.fillText(this.text, 0, 0);
      pen.restore();
    }
    if (!prompt) return;

    const middleTop = high + shoutSize * 1.35;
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
