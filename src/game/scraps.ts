// Scraps of paper, dust and wax: one pool of small squares, thrown and dropped.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';

const COUNT = 260;
interface Scrap { x: number; y: number; z: number; vx: number; vy: number; vz: number; life: number; size: number; spin: number; light: boolean }

export class Scraps {
  private pool: Scrap[] = [];
  private next = 0;
  private mesh: THREE.InstancedMesh;
  private at = new THREE.Matrix4();
  private place = new THREE.Vector3();
  private turn = new THREE.Quaternion();
  private angle = new THREE.Euler();
  private size = new THREE.Vector3();
  private tint = new THREE.Color();

  constructor(scene: THREE.Scene, private kit: Kit, relief: THREE.Texture) {
    const material = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.8, bumpMap: relief });
    this.mesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), material, COUNT);
    this.mesh.frustumCulled = false;
    for (let i = 0; i < COUNT; i += 1) {
      this.pool.push({ x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, life: 0, size: 0, spin: 0, light: false });
      this.mesh.setColorAt(i, this.tint.set(0xffffff));
    }
    scene.add(this.mesh);
  }

  /** light: a scrap that floats, for paper. The rest drop. */
  burst(from: THREE.Vector3, colours: number[], count: number, speed: number, size: number, light: boolean): void {
    const many = this.kit.quality === 'low' ? Math.ceil(count / 3) : count;
    for (let i = 0; i < many; i += 1) {
      const scrap = this.pool[this.next];
      const turn = Math.random() * Math.PI * 2;
      const out = speed * (0.3 + Math.random() * 0.7);
      scrap.x = from.x; scrap.y = from.y; scrap.z = from.z;
      scrap.vx = Math.cos(turn) * out; scrap.vz = Math.sin(turn) * out; scrap.vy = speed * (0.4 + Math.random() * 0.8);
      scrap.life = (light ? 1.5 : 0.7) * (0.6 + Math.random() * 0.6);
      scrap.size = size * (0.6 + Math.random() * 0.8);
      scrap.spin = Math.random() * 6;
      scrap.light = light;
      this.mesh.setColorAt(this.next, this.tint.set(colours[i % colours.length]));
      this.next = (this.next + 1) % COUNT;
    }
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
  }

  /** drift: how fast the ballroom is going by. */
  step(dt: number, drift: number): void {
    this.pool.forEach((scrap, i) => {
      if (scrap.life > 0) {
        scrap.life -= dt;
        const drag = Math.exp(-dt * (scrap.light ? 3.2 : 1));
        scrap.vy = scrap.vy * drag - (scrap.light ? 4 : 11) * dt;
        scrap.vx *= drag; scrap.vz *= drag;
        scrap.x += scrap.vx * dt; scrap.y = Math.max(0.05, scrap.y + scrap.vy * dt); scrap.z += (scrap.vz + drift * 0.6) * dt;
        scrap.spin += dt * 9;
      }
      const size = scrap.life > 0 ? scrap.size * Math.min(1, scrap.life * 4) : 0;
      this.angle.set(scrap.spin, scrap.spin * 0.7 + i, 0);
      this.mesh.setMatrixAt(i, this.at.compose(this.place.set(scrap.x, scrap.y, scrap.z), this.turn.setFromEuler(this.angle), this.size.setScalar(size)));
    });
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}
