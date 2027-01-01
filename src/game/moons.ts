// The paper moons, each on a thread from the ceiling.
import * as THREE from 'three';
import { coat, joint, part } from './make';
import { CEILING } from './hall';
import { smooth } from './tuning';
import { MOONS, type MoonSpot } from './course';

/** A fat crescent cut from card. */
export function moonShape(): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  const bite = 0.98;
  shape.absarc(0, 0, 0.62, bite, Math.PI * 2 - bite, false);
  // Back along the bite, a circle through the two horns.
  const hornX = Math.cos(bite) * 0.62;
  const hornY = Math.sin(bite) * 0.62;
  shape.quadraticCurveTo(-0.24, 0, hornX, hornY);
  const cut = new THREE.ExtrudeGeometry(shape, { depth: 0.07, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 1, curveSegments: 20 });
  cut.translate(0, 0, -0.035);
  const at = cut.attributes.position;
  const uv = cut.attributes.uv;
  for (let i = 0; i < at.count; i += 1) uv.setXY(i, at.getX(i) / 1.3 + 0.5, at.getY(i) / 1.3 + 0.5);
  return cut;
}

export function moonPaper(face: THREE.Texture, relief: THREE.Texture, gold: boolean): THREE.MeshStandardMaterial {
  const paper = coat({ color: 0xffffff, map: face, rough: gold ? 0.4 : 0.9, bump: relief, bumpScale: 0.5, glow: 0xffffff, glowBy: 0.42 });
  paper.emissiveMap = face;
  return paper;
}

export class Moons {
  private hung: Array<{ swing: THREE.Group; moon: THREE.Mesh; thread: THREE.Mesh }> = [];
  private clock = 0;

  constructor(scene: THREE.Scene, shape: THREE.BufferGeometry, private paper: THREE.Material, private gilt: THREE.Material, threads: THREE.Texture) {
    const cotton = coat({ color: 0xfff1d0, bump: threads, glow: 0x8a7a60, glowBy: 0.5 });
    const line = new THREE.CylinderGeometry(0.018, 0.018, 1, 5).translate(0, -0.5, 0);
    for (let i = 0; i < MOONS; i += 1) {
      const swing = joint(scene, 0, CEILING, 0);
      const thread = part(swing, line, cotton);
      thread.castShadow = false;
      this.hung.push({ swing, thread, moon: part(swing, shape, paper) });
    }
  }

  /** beat: 0 to 1, how hard they bounce to the music. far: how far off to draw. lift: how much higher everything hangs, to stay in reach of a rider on a grown rug. */
  draw(spots: MoonSpot[], distance: number, dt: number, tidy: number, lift: number, beat: number, far: number): void {
    this.clock += dt;
    // One that got away is whisked up, clear of the camera. Not on the title, where the camera looks back at them.
    const missed = far > 0 && lift < 1.5 ? 1 : 0;
    spots.forEach((spot, i) => {
      const { swing, moon, thread } = this.hung[i];
      const z = distance - spot.at;
      swing.visible = z > -far;
      // A moon that was grabbed leaves its thread, which springs back up.
      moon.visible = spot.hung;
      const size = (spot.gold ? 1.12 : 1) * spot.size;
      const drop = CEILING - spot.y - lift - 0.58 * size;
      thread.scale.y = spot.hung ? drop : Math.max(0.4, thread.scale.y - dt * 16);
      swing.position.set(spot.x, CEILING + (z > -1.5 ? tidy * 8 : 0) + smooth((z - 0.9) / 3.2) * 9 * missed, z);
      swing.rotation.z = Math.sin(this.clock * 1.4 + i * 1.9) * 0.026;
      moon.position.y = -(CEILING - spot.y - lift);
      moon.rotation.y = Math.sin(this.clock * 1.9 + i) * 0.6;
      moon.rotation.z = Math.sin(this.clock * 3.1 + i * 1.3) * 0.16 * beat;
      moon.scale.set(size * (1 + Math.sin(this.clock * 13) * 0.05 * beat), size * (1 - Math.sin(this.clock * 13) * 0.07 * beat), size);
    });
  }
}
