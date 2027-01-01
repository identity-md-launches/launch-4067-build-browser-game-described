// Points, in the ballroom: they jump out of whatever earned them.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { smooth } from './tuning';

const WIDTH = 512;
const HEIGHT = 144;
interface Pop { pen: CanvasRenderingContext2D | null; map: THREE.CanvasTexture; look: THREE.SpriteMaterial; sprite: THREE.Sprite; age: number; size: number }

export class Pops {
  private pops: Pop[] = [];
  private next = 0;

  constructor(scene: THREE.Scene, private kit: Kit) {
    for (let i = 0; i < 8; i += 1) {
      const canvas = kit.canvas2d(WIDTH, HEIGHT);
      const map = new THREE.CanvasTexture(canvas);
      map.colorSpace = THREE.SRGBColorSpace;
      const look = new THREE.SpriteMaterial({ map, transparent: true, depthTest: false, depthWrite: false, toneMapped: false, fog: false });
      const sprite = new THREE.Sprite(look);
      sprite.renderOrder = 10;
      sprite.visible = false;
      scene.add(sprite);
      this.pops.push({ pen: canvas.getContext('2d'), map, look, sprite, age: 9, size: 1 });
    }
  }

  show(text: string, colour: string, from: THREE.Vector3, size: number): void {
    const pop = this.pops[this.next];
    this.next = (this.next + 1) % this.pops.length;
    const { pen } = pop;
    if (!pen) return;
    pen.clearRect(0, 0, WIDTH, HEIGHT);
    pen.textAlign = 'center'; pen.textBaseline = 'middle'; pen.lineJoin = 'round';
    pen.font = '800 104px Rubik, system-ui, sans-serif';
    pen.lineWidth = 26; pen.strokeStyle = '#2a1030'; pen.strokeText(text, WIDTH / 2, HEIGHT / 2 + 4, WIDTH - 34);
    pen.fillStyle = colour; pen.fillText(text, WIDTH / 2, HEIGHT / 2 + 4, WIDTH - 34);
    pop.map.needsUpdate = true;
    // Older words close by move up out of the way, and are soon gone.
    for (const other of this.pops) {
      if (!other.sprite.visible || Math.abs(other.sprite.position.x - from.x) > 3) continue;
      other.sprite.position.y += size * 0.95;
      other.age = Math.max(other.age, 0.6);
    }
    pop.sprite.position.copy(from);
    pop.sprite.visible = true;
    pop.age = 0;
    pop.size = size;
  }

  clear(): void { for (const pop of this.pops) { pop.age = 9; pop.sprite.visible = false; } }

  step(dt: number): void {
    for (const pop of this.pops) {
      if (!pop.sprite.visible) continue;
      pop.age += dt;
      if (pop.age > 0.8) { pop.sprite.visible = false; continue; }
      pop.sprite.position.y += dt * 1.5;
      const bounce = this.kit.reducedMotion ? 1 : smooth(pop.age * 14) * (1 + 0.5 * Math.max(0, 1 - pop.age * 5));
      const high = pop.size * Math.max(0.01, bounce);
      pop.sprite.scale.set(high * WIDTH / HEIGHT, high, 1);
      pop.look.opacity = Math.min(1, (0.8 - pop.age) * 4);
    }
  }
}
