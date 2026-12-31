// Small helpers for building things out of plain shapes, and the one environment they all reflect.
import * as THREE from 'three';

export interface Coat {
  color: number;
  rough?: number;
  metal?: number;
  map?: THREE.Texture;
  bump?: THREE.Texture;
  bumpScale?: number;
  glow?: number;
  glowBy?: number;
  double?: boolean;
}

export function coat(look: Coat): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({
    color: look.color,
    roughness: look.rough ?? 0.8,
    metalness: look.metal ?? 0,
    emissive: look.glow ?? 0x000000,
    emissiveIntensity: look.glowBy ?? 1,
    side: look.double ? THREE.DoubleSide : THREE.FrontSide,
  });
  if (look.map) material.map = look.map;
  if (look.bump) { material.bumpMap = look.bump; material.bumpScale = look.bumpScale ?? 1; }
  return material;
}

/** A mesh put straight into a group. */
export function part(
  into: THREE.Object3D, geometry: THREE.BufferGeometry, material: THREE.Material,
  x = 0, y = 0, z = 0, turnX = 0, turnY = 0, turnZ = 0,
): THREE.Mesh {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  mesh.rotation.set(turnX, turnY, turnZ);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  into.add(mesh);
  return mesh;
}

export function joint(into: THREE.Object3D, x = 0, y = 0, z = 0): THREE.Group {
  const group = new THREE.Group();
  group.position.set(x, y, z);
  into.add(group);
  return group;
}

/** Stretches a unit cylinder between two points. */
const along = new THREE.Vector3();
const up = new THREE.Vector3(0, 1, 0);
export function span(mesh: THREE.Mesh, from: THREE.Vector3, to: THREE.Vector3): void {
  along.subVectors(to, from);
  const length = Math.max(0.001, along.length());
  mesh.position.copy(from).addScaledVector(along, 0.5);
  mesh.scale.set(1, length, 1);
  mesh.quaternion.setFromUnitVectors(up, along.divideScalar(length));
}

/** The ballroom as a shine: dim plum all round, a gold ceiling, a red glow one side and a green one the other. */
export function ballroomShine(renderer: THREE.WebGLRenderer): THREE.Texture {
  const scene = new THREE.Scene();
  const blob = (x: number, y: number, z: number, size: number, r: number, g: number, b: number, side: THREE.Side = THREE.FrontSide) => {
    const material = new THREE.MeshBasicMaterial({ side });
    material.color.setRGB(r, g, b);
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(size, 20, 12), material);
    mesh.position.set(x, y, z);
    scene.add(mesh);
  };
  blob(0, 0, 0, 40, 0.3, 0.2, 0.34, THREE.BackSide);
  blob(0, 22, 0, 9, 5, 3.6, 2);
  blob(-22, 6, -6, 5, 1.2, 5, 1.6);
  blob(22, 6, -6, 5, 6, 1.4, 1);
  blob(6, 9, 24, 5, 3, 2.6, 2.2);
  const generator = new THREE.PMREMGenerator(renderer);
  const texture = generator.fromScene(scene, 0.04).texture;
  generator.dispose();
  return texture;
}
