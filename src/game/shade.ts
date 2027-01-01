// Two kinds of dark: soft bands behind the kit's read-outs, so that they can be read over a bright wall,
// and a patch under whoever stands on the floor when the quality setting leaves shadows out.
import * as THREE from 'three';
import type { HudLayout } from '../platform/kit/types';

const PATCHES = 10;

/** Darkens the top and bottom edges of the picture. It is part of the picture: nothing is drawn on the overlay. */
export class Bands {
  private uniforms = { uTop: { value: 0.1 }, uLow: { value: 0.1 }, uDeep: { value: 0 } };

  constructor(scene: THREE.Scene) {
    const look = new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      transparent: true, depthTest: false, depthWrite: false,
      vertexShader: 'varying float vHigh; void main() { vHigh = position.y * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: `uniform float uTop; uniform float uLow; uniform float uDeep; varying float vHigh;
        void main() {
          float top = smoothstep(1.0 - uTop, 1.0 - uTop * 0.35, vHigh);
          float low = 1.0 - smoothstep(uLow * 0.45, uLow, vHigh);
          gl_FragColor = vec4(0.03, 0.008, 0.04, max(top * 0.62, low * 0.74) * uDeep);
        }`,
    });
    const sheet = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), look);
    sheet.frustumCulled = false;
    sheet.renderOrder = 9;
    scene.add(sheet);
  }

  /** As deep as the kit's pieces stand in from the top and the bottom. on: 0 to 1. */
  draw(layout: HudLayout, on: number): void {
    const { height } = layout;
    let top = 0;
    let low = 0;
    for (const piece of [layout.objective, layout.counters, layout.meters]) {
      if (!piece) continue;
      if (piece.top + piece.bottom < height) top = Math.max(top, piece.bottom + 26); else low = Math.max(low, height - piece.top + 30);
    }
    this.uniforms.uTop.value = Math.max(0.001, top / height);
    this.uniforms.uLow.value = Math.max(0.001, low / height);
    this.uniforms.uDeep.value = on;
  }
}

export class Patches {
  private mesh: THREE.InstancedMesh;
  private next = 0;
  private at = new THREE.Matrix4();

  constructor(scene: THREE.Scene, blot: THREE.Texture) {
    const sheet = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
    const look = new THREE.MeshBasicMaterial({ color: 0x12040f, map: blot, transparent: true, opacity: 0.85, depthWrite: false });
    this.mesh = new THREE.InstancedMesh(sheet, look, PATCHES);
    this.mesh.frustumCulled = false;
    this.mesh.visible = false;
    scene.add(this.mesh);
  }

  /** Call first, then `under` for each thing that stands. */
  begin(on: boolean): boolean {
    this.mesh.visible = on;
    for (let i = 0; i < PATCHES; i += 1) this.mesh.setMatrixAt(i, this.at.makeScale(0, 0, 0));
    this.next = 0;
    this.mesh.instanceMatrix.needsUpdate = true;
    return on;
  }

  /** high: how far off the floor it is. The higher, the smaller its patch. */
  under(x: number, z: number, wide: number, long: number, high: number): void {
    if (this.next >= PATCHES) return;
    const shrink = 1 / (1 + Math.max(0, high) * 0.35);
    this.mesh.setMatrixAt(this.next, this.at.makeScale(wide * shrink, 1, long * shrink).setPosition(x, 0.025 + this.next * 0.002, z));
    this.next += 1;
  }
}
