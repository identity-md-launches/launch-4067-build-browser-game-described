// The giant candles, green and red, which light the ballroom and then start to fall across it.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { coat, joint, part } from './make';
import { CANDLE_HEIGHT, CANDLE_RADIUS, CANDLE_X, FALL_SECONDS, smooth } from './tuning';
import { CANDLE_GAP, fallAngle, type CandleSpot } from './course';

const TINT = { green: new THREE.Color(0.42, 1, 0.4), red: new THREE.Color(1, 0.3, 0.2) };

interface Stick { base: THREE.Group; lean: THREE.Group; wax: THREE.Mesh; tip: THREE.Group; flame: THREE.Mesh; halo: THREE.Sprite; haloLook: THREE.SpriteMaterial; seed: number }

function waxShape(): THREE.BufferGeometry {
  const r = CANDLE_RADIUS;
  const pieces: THREE.BufferGeometry[] = [new THREE.CylinderGeometry(r, r * 1.06, CANDLE_HEIGHT, 20).translate(0, CANDLE_HEIGHT / 2, 0)];
  pieces.push(new THREE.TorusGeometry(r * 0.86, 0.15, 8, 20).rotateX(Math.PI / 2).translate(0, CANDLE_HEIGHT, 0));
  for (let i = 0; i < 9; i += 1) {
    const turn = i * 0.7 + Math.sin(i * 9.1) * 0.2;
    const run = 0.5 + 1.7 * Math.abs(Math.sin(i * 3.7));
    pieces.push(new THREE.CapsuleGeometry(0.13, run, 4, 8).translate(Math.cos(turn) * r, CANDLE_HEIGHT - run / 2 - 0.05, Math.sin(turn) * r));
  }
  const joined = mergeGeometries(pieces);
  // The wax glows near the flame: brightness by height, kept in the vertex colours.
  const at = joined.attributes.position;
  const shade = new Float32Array(at.count * 3);
  for (let i = 0; i < at.count; i += 1) {
    const light = 0.5 + 0.9 * Math.pow(Math.max(0, at.getY(i) / CANDLE_HEIGHT), 3);
    shade[i * 3] = light; shade[i * 3 + 1] = light; shade[i * 3 + 2] = light;
  }
  joined.setAttribute('color', new THREE.BufferAttribute(shade, 3));
  return joined;
}

export class Candles {
  private sticks: Stick[] = [];
  private lights: THREE.PointLight[] = [];
  private green: THREE.MeshStandardMaterial;
  private red: THREE.MeshStandardMaterial;
  private clock = 0;
  private spot = new THREE.Vector3();

  constructor(scene: THREE.Scene, count: number, relief: THREE.Texture, glow: THREE.Texture) {
    this.green = coat({ color: 0x1fae4b, rough: 0.35, bump: relief, bumpScale: 0.8, glow: 0x0c5a20, glowBy: 0.8 });
    this.red = coat({ color: 0xe0263a, rough: 0.35, bump: relief, bumpScale: 0.8, glow: 0x7a0d16, glowBy: 0.8 });
    this.green.vertexColors = true;
    this.red.vertexColors = true;
    const brass = coat({ color: 0xffc14d, rough: 0.3, metal: 0.85, bump: relief, bumpScale: 0.4 });
    const black = coat({ color: 0x201010, bump: relief });
    const fire = new THREE.MeshBasicMaterial();
    fire.color.setRGB(4.2, 2.3, 0.6);
    const shape = waxShape();
    const dish = mergeGeometries([new THREE.CylinderGeometry(1.15, 0.85, 0.22, 24).translate(0, 0.11, 0), new THREE.TorusGeometry(1.12, 0.08, 8, 24).rotateX(Math.PI / 2).translate(0, 0.22, 0)]);
    const tear = new THREE.LatheGeometry([0, 0.16, 0.25, 0.27, 0.2, 0.1, 0].map((r, i) => new THREE.Vector2(r, i * 0.19)), 14);
    for (let i = 0; i < count; i += 1) {
      const base = new THREE.Group();
      scene.add(base);
      part(base, dish, brass);
      const lean = joint(base, 0, 0.1, 0);
      const wax = part(lean, shape, this.green);
      const tip = joint(lean, 0, CANDLE_HEIGHT, 0);
      part(tip, new THREE.CylinderGeometry(0.05, 0.06, 0.4, 6), black, 0, 0.12, 0);
      const flame = part(tip, tear, fire, 0, 0.2, 0);
      flame.castShadow = false;
      flame.receiveShadow = false;
      const haloLook = new THREE.SpriteMaterial({ map: glow, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.34 });
      const halo = new THREE.Sprite(haloLook);
      halo.position.y = 0.7;
      halo.scale.setScalar(4.2);
      tip.add(halo);
      this.sticks.push({ base, lean, wax, tip, flame, halo, haloLook, seed: i * 2.3 });
    }
    // Four lights share the candles: each one belongs to every other candle of a side, and is out as it changes hands.
    for (let i = 0; i < 4; i += 1) {
      const light = new THREE.PointLight(0xffffff, 0, 26, 1.7);
      scene.add(light);
      this.lights.push(light);
    }
  }

  /** dance: 0 to 1, how much the standing ones bounce to the music. far: how far off to draw. flare: 0 as they burn, 1 leaping, for a hit. */
  draw(spots: CandleSpot[], distance: number, dt: number, still: boolean, tidy: number, flare: number, dance: number, far: number): void {
    this.clock += dt;
    for (const light of this.lights) light.intensity = 0;
    spots.forEach((candle, i) => {
      const stick = this.sticks[i];
      const z = distance - candle.at;
      stick.base.position.set(candle.side * CANDLE_X, z > 0.8 ? -tidy * 9 : 0, z);
      stick.base.visible = z > -far;
      stick.wax.material = candle.colour === 'green' ? this.green : this.red;
      // They bounce to the music while they stand, and land with a squash.
      const up = candle.falling < 0 && !still ? dance : 0;
      const bop = Math.sin(this.clock * 13 + (candle.side > 0 ? 0 : Math.PI));
      const flat = candle.falling > FALL_SECONDS && !still ? Math.exp(-(candle.falling - FALL_SECONDS) * 7) * 0.3 : 0;
      const tall = (candle.height / CANDLE_HEIGHT) * (1 + bop * 0.055 * up + flat * 0.25);
      const fat = 1 - bop * 0.05 * up;
      stick.wax.scale.set(fat * (1 - flat), tall, fat * (1 + flat));
      stick.tip.position.y = CANDLE_HEIGHT * tall;
      const angle = fallAngle(candle);
      // Before it goes it shivers.
      const shiver = candle.falling >= 0 && candle.falling < FALL_SECONDS * 0.5 ? Math.sin(this.clock * 40) * (still ? 0.012 : 0.035) : 0;
      stick.lean.rotation.z = candle.side * angle + shiver + Math.sin(this.clock * 6.5 + (candle.side > 0 ? 0 : 1.4)) * 0.035 * up;
      // Lying down it rests on its side, so it comes up by its own radius.
      stick.lean.position.y = 0.1 + Math.sin(angle) * (CANDLE_RADIUS - 0.05);
      const flicker = still ? 1 : 1 + Math.sin(this.clock * 13 + stick.seed) * 0.07 + Math.sin(this.clock * 23 + stick.seed * 3) * 0.05;
      // A flame points up whichever way the candle points.
      stick.flame.rotation.z = -candle.side * angle;
      stick.flame.scale.set(2 - flicker + flare * 0.5, flicker * 1.25 + flare * 0.7, 2 - flicker + flare * 0.5);
      stick.halo.scale.setScalar(4.2 + flare * 2.4);
      stick.haloLook.color.copy(TINT[candle.colour]).lerp(WARM, 0.45);
      if (z < -30 || z > 7) return;
      const light = this.lights[(candle.side > 0 ? 2 : 0) + (Math.floor(i / 2) % 2)];
      const strength = smooth((z + 2 * CANDLE_GAP - 5) / 5) * smooth((5 - z) / 5);
      if (strength <= 0) return;
      stick.base.updateMatrixWorld();
      stick.tip.getWorldPosition(this.spot);
      light.position.set(this.spot.x * 0.82, Math.max(1.4, this.spot.y + 0.4), z);
      light.color.copy(TINT[candle.colour]);
      light.intensity = 46 * strength * flicker * (1 + flare * 0.45);
    });
  }
}
const WARM = new THREE.Color(1, 0.72, 0.35);
