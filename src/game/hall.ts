// The ballroom: a long hall that is really six short ones, taken from behind and put in front again.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { coat } from './make';

const BAY = 16;
const BAYS = 6;
const HALF = 9.6;
export const CEILING = 13;
const TILE = 4.4;
const FLOOR = 124;

export interface HallLooks { floor: THREE.Texture; paper: THREE.Texture; plaster: THREE.Texture; threads: THREE.Texture }

export function buildHall(scene: THREE.Scene, looks: HallLooks): (distance: number, back: number) => void {
  const floorMap = looks.floor;
  floorMap.repeat.set((HALF * 2) / TILE, FLOOR / TILE);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(HALF * 2, FLOOR), coat({ color: 0xffffff, map: floorMap, rough: 0.34, bump: floorMap, bumpScale: 0.4 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.z = -FLOOR / 2 + 22;
  floor.receiveShadow = true;
  scene.add(floor);

  const paper = looks.paper;
  paper.repeat.set(6, 4);
  const wall = coat({ color: 0xffffff, map: paper, rough: 0.9, bump: looks.plaster });
  const cream = coat({ color: 0xe6cba6, rough: 0.6, bump: looks.plaster });
  const gold = coat({ color: 0xffc14d, rough: 0.3, metal: 0.85, bump: looks.plaster, bumpScale: 0.4 });
  const velvet = coat({ color: 0x8e1f4a, rough: 0.9, bump: looks.threads, bumpScale: 1.4 });
  const night = coat({ color: 0x20306a, rough: 0.25, glow: 0x2f4fd0, glowBy: 0.5, bump: looks.plaster, bumpScale: 0.3 });
  const plum = coat({ color: 0x4a2350, rough: 0.95, bump: looks.plaster });
  const bulb = coat({ color: 0xfff0c0, glow: 0xffd68a, glowBy: 1.7, rough: 0.4, bump: looks.plaster, bumpScale: 0.1 });

  const move = (geometry: THREE.BufferGeometry, x: number, y: number, z: number): THREE.BufferGeometry => {
    const plain = geometry.index ? geometry.toNonIndexed() : geometry;
    plain.translate(x, y, z);
    return plain;
  };
  const box = (w: number, h: number, d: number, x: number, y: number, z: number) => move(new THREE.BoxGeometry(w, h, d), x, y, z);
  const drum = (r1: number, r2: number, h: number, x: number, y: number, z: number, sides = 16) => move(new THREE.CylinderGeometry(r1, r2, h, sides), x, y, z);
  const arch = (w: number, h: number, d: number, x: number, y: number, z: number): THREE.BufferGeometry => {
    const shape = new THREE.Shape();
    shape.moveTo(-w / 2, 0); shape.lineTo(w / 2, 0); shape.lineTo(w / 2, h - w / 2);
    shape.absarc(0, h - w / 2, w / 2, 0, Math.PI, false);
    shape.lineTo(-w / 2, 0);
    const made = new THREE.ExtrudeGeometry(shape, { depth: d, bevelEnabled: false, curveSegments: 12 });
    made.translate(0, 0, -d / 2);
    made.rotateY(Math.PI / 2);
    return move(made, x, y, z);
  };
  const shapes = new Map<THREE.Material, THREE.BufferGeometry[]>();
  const add = (material: THREE.Material, ...made: THREE.BufferGeometry[]) => { shapes.set(material, (shapes.get(material) ?? []).concat(made)); };
  for (const way of [-1, 1]) {
    const x = way * HALF;
    add(wall, box(0.3, CEILING, BAY, x + way * 0.15, CEILING / 2, 0));
    add(cream, box(0.25, 1.9, BAY, x, 0.95, 0), box(0.55, 0.18, BAY, x, 1.95, 0), box(0.7, 0.4, BAY, x, CEILING - 1.4, 0));
    add(gold, box(0.5, 0.12, BAY, x, 0.35, 0), box(0.8, 0.14, BAY, x, CEILING - 1.12, 0));
    // A column between bays, and a tall window with curtains in the middle of each.
    add(cream, drum(0.62, 0.7, CEILING - 2, x - way * 0.45, CEILING / 2, -BAY / 2, 14), box(1.9, 0.7, 1.9, x - way * 0.4, 0.35, -BAY / 2));
    add(gold, drum(0.95, 0.66, 0.8, x - way * 0.45, CEILING - 1.7, -BAY / 2, 14), drum(0.8, 0.86, 0.3, x - way * 0.45, 0.85, -BAY / 2, 14));
    add(cream, arch(5.4, 8.6, 0.3, x - way * 0.1, 2.05, 0));
    add(night, arch(4.6, 8, 0.4, x - way * 0.15, 2.2, 0));
    add(cream, box(0.5, 8, 0.16, x - way * 0.2, 6, 0), box(0.5, 0.16, 4.6, x - way * 0.2, 4.6, 0), box(0.5, 0.16, 4.6, x - way * 0.2, 7.2, 0));
    for (const end of [-1, 1]) for (let fold = 0; fold < 4; fold += 1) add(velvet, drum(0.2, 0.3, 8.6, x - way * (0.45 + (fold % 2) * 0.12), 6.4, end * (2.1 + fold * 0.42), 9));
    add(velvet, box(0.5, 0.9, 7.2, x - way * 0.5, 10.5, 0));
    add(gold, drum(0.09, 0.09, 7.8, 0, 0, 0, 8).rotateX(Math.PI / 2).translate(x - way * 0.55, 11, 0));
  }
  add(plum, box(HALF * 2 + 1, 0.3, BAY, 0, CEILING + 0.15, 0));
  add(cream, box(HALF * 2, 0.5, 0.7, 0, CEILING - 0.25, -BAY / 2), box(0.6, 0.35, BAY, -3.4, CEILING - 0.15, 0), box(0.6, 0.35, BAY, 3.4, CEILING - 0.15, 0));
  add(gold, drum(0.05, 0.05, 2.6, 0, CEILING - 1.3, 0, 8), drum(1.5, 1.2, 0.18, 0, CEILING - 2.6, 0, 20), drum(0.2, 0.5, 0.8, 0, CEILING - 2.4, 0, 12));
  for (let i = 0; i < 8; i += 1) {
    const turn = (i / 8) * Math.PI * 2;
    add(bulb, move(new THREE.SphereGeometry(0.16, 8, 6), Math.cos(turn) * 1.35, CEILING - 2.35, Math.sin(turn) * 1.35));
  }

  const bays: THREE.InstancedMesh[] = [];
  shapes.forEach((made, material) => {
    const joined = mergeGeometries(made);
    const mesh = new THREE.InstancedMesh(joined, material, BAYS);
    mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    scene.add(mesh);
    bays.push(mesh);
  });
  const at = new THREE.Matrix4();
  // back: how far to slide the whole hall behind the rug, for a camera that looks the other way.
  return (distance, back) => {
    floor.position.z = -FLOOR / 2 + 22 + back;
    floorMap.offset.y = (distance / TILE) % 1;
    const slip = distance % BAY;
    for (let i = 0; i < BAYS; i += 1) {
      at.makeTranslation(0, 0, BAY - i * BAY + slip + back);
      for (const mesh of bays) mesh.setMatrixAt(i, at);
    }
    for (const mesh of bays) mesh.instanceMatrix.needsUpdate = true;
  };
}
