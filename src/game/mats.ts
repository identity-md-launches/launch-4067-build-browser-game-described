// The stampede: a herd of doormats that comes up behind and gallops down both sides of the ballroom.
import * as THREE from 'three';
import { coat } from './make';
import { ease } from './tuning';

const HERD = 18;

export class Mats {
  private mesh: THREE.InstancedMesh;
  private clock = 0;
  /** 0 out of sight behind, 1 up with the rug. */
  private near = 0;
  private at = new THREE.Matrix4();
  private place = new THREE.Vector3();
  private turn = new THREE.Quaternion();
  private angle = new THREE.Euler();
  private size = new THREE.Vector3();

  constructor(scene: THREE.Scene, welcome: THREE.Texture, threads: THREE.Texture) {
    // An arch. Squashed and stretched it runs like an inchworm in a hurry.
    const sheet = new THREE.PlaneGeometry(1.6, 2.5, 3, 14);
    sheet.rotateX(-Math.PI / 2);
    const points = sheet.attributes.position;
    for (let i = 0; i < points.count; i += 1) points.setY(i, 0.08 + 1.05 * Math.cos(points.getZ(i) * Math.PI / 2.5));
    sheet.computeVertexNormals();
    this.mesh = new THREE.InstancedMesh(sheet, coat({ color: 0xffffff, map: welcome, bump: threads, bumpScale: 2, rough: 1, double: true }), HERD);
    this.mesh.castShadow = true;
    this.mesh.receiveShadow = true;
    this.mesh.frustumCulled = false;
    this.mesh.visible = false;
    scene.add(this.mesh);
  }

  clear(): void { this.near = 0; this.mesh.visible = false; }

  /** on: whether the herd is running. */
  draw(dt: number, on: boolean): void {
    if (!on) return;
    this.mesh.visible = true;
    this.clock += dt;
    this.near += (1 - this.near) * ease(1.5, dt);
    for (let i = 0; i < HERD; i += 1) {
      const way = i % 2 ? 1 : -1;
      const row = Math.floor(i / 2);
      const beat = this.clock * 15 + i * 1.7;
      const air = Math.max(0, Math.sin(beat));
      const stretch = Math.sin(beat + 1);
      const ahead = -1.5 - row * 3.8 + Math.sin(this.clock * 1.6 + i * 2.1) * 1.8;
      this.place.set(way * (7.3 + Math.sin(this.clock * 3 + i) * 0.35), air * 1.1, ahead + (1 - this.near) * 46);
      this.angle.set(Math.cos(beat) * 0.35, Math.sin(this.clock * 4 + i) * 0.16, 0);
      this.size.set(1, 0.75 - stretch * 0.45, 1.05 + stretch * 0.2);
      this.mesh.setMatrixAt(i, this.at.compose(this.place, this.turn.setFromEuler(this.angle), this.size));
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}
