// The rug: a sheet that ripples from front to back, rears up at the front and hangs on to its tassels.
import * as THREE from 'three';
import { coat, part } from './make';
import { mix, smooth } from './tuning';
import type { Ride } from './ride';

const WIDTH = 2.8;
const LENGTH = 4.4;
const ACROSS = 12;
const DOWN = 26;
const TASSELS = 15;
/** Where the rider sits, along the rug: -1 is the front edge, 1 the back. */
const SEAT = 0.12;

export interface Rug {
  group: THREE.Group;
  /** The height of the seat, and how far back it is. */
  seat: number;
  seatZ: number;
  /** Where the braid is tied, in the world. */
  ring: THREE.Vector3;
  /** wild: 0 lies flat, 1 bucks. grown: 0 as woven, 1 enormous. */
  shape(ride: Ride, wild: number, grown: number, dt: number): void;
}

export function buildRug(pattern: THREE.Texture, threads: THREE.Texture): Rug {
  const group = new THREE.Group();
  const relief = threads.clone();
  relief.repeat.set(7, 11);
  const sheet = new THREE.PlaneGeometry(WIDTH, LENGTH, ACROSS, DOWN);
  sheet.rotateX(-Math.PI / 2);
  const points = sheet.attributes.position as THREE.BufferAttribute;
  points.setUsage(THREE.DynamicDrawUsage);
  const flat = new Float32Array(points.array);
  const cloth = part(group, sheet, coat({ color: 0xffffff, map: pattern, bump: relief, bumpScale: 1.5, rough: 0.95, double: true }));
  cloth.frustumCulled = false;

  const fringe = new THREE.InstancedMesh(new THREE.ConeGeometry(0.06, 0.4, 6), coat({ color: 0xffd98a, rough: 0.9, bump: threads }), TASSELS * 2);
  fringe.castShadow = true;
  fringe.frustumCulled = false;
  group.add(fringe);

  // The front corners are bunched up and bound, and stand like horns.
  const hornLook = coat({ color: 0xffb52e, rough: 0.7, bump: threads });
  const horns = [-1, 1].map(() => {
    const horn = new THREE.Group();
    part(horn, new THREE.ConeGeometry(0.17, 0.75, 9), hornLook, 0, 0.36, 0);
    part(horn, new THREE.SphereGeometry(0.19, 10, 8), hornLook);
    group.add(horn);
    return horn;
  });
  const hoop = part(group, new THREE.TorusGeometry(0.2, 0.05, 8, 18), coat({ color: 0xffd257, metal: 0.9, rough: 0.25 }));

  let waves = 1;
  let phase = 0;
  let tilt = 0;
  let jerk = 0;
  let bump = 0;
  let grown = 0;
  const height = (u: number, v: number): number => {
    const body = 0.17 + 0.2 * waves * (1 + grown * 1.3) * (1 + Math.sin(v * 4.6 - phase));
    const saddle = 0.38 * waves * (1 + grown * 0.6) * Math.exp(-Math.pow((v - SEAT) * 3.4, 2));
    const rear = smooth((-v - 0.5) / 0.5) * waves * (1 + grown * 0.12) * (0.85 + 0.35 * Math.sin(phase + 0.6) + jerk * 0.5) * (1 + 0.25 * u * u);
    const bank = -u * tilt * 0.34 * (0.4 + 0.6 * waves);
    return Math.max(0.04, body * (0.25 + 0.75 * waves) + saddle + rear + bank + bump * 0.7);
  };
  const at = new THREE.Matrix4();
  const place = new THREE.Vector3();
  const turn = new THREE.Quaternion();
  const angle = new THREE.Euler();
  const one = new THREE.Vector3(1, 1, 1);

  const rug: Rug = {
    group,
    seat: 1,
    seatZ: SEAT * LENGTH / 2,
    ring: new THREE.Vector3(),
    shape(ride, wild, grownNow, dt) {
      grown = grownNow;
      const wide = mix(1, 1.2, grown);
      const long = mix(1, 1.45, grown);
      waves += (wild - waves) * Math.min(1, dt * 5);
      phase = ride.phase; tilt = ride.leanX; jerk = ride.jerk; bump = ride.bump;
      for (let i = 0; i < points.count; i += 1) {
        const x = flat[i * 3];
        const z = flat[i * 3 + 2];
        const u = x / (WIDTH / 2);
        const v = z / (LENGTH / 2);
        const curl = smooth((-v - 0.5) / 0.5) * waves;
        points.setXYZ(i, x * wide * (1 - 0.08 * curl), height(u, v), z * long + curl * 0.5);
      }
      points.needsUpdate = true;
      sheet.computeVertexNormals();
      for (let i = 0; i < TASSELS * 2; i += 1) {
        const front = i < TASSELS;
        const u = ((i % TASSELS) / (TASSELS - 1)) * 1.94 - 0.97;
        const v = front ? -1 : 1;
        const flap = Math.sin(phase * 1.7 + i) * 0.35 * waves;
        place.set(u * wide * WIDTH / 2 * (front ? 0.92 : 1), height(u, v) + (front ? 0.12 * waves : 0), front ? -long * LENGTH / 2 + waves * 0.45 : long * LENGTH / 2 + 0.17);
        angle.set(front ? -Math.PI / 2 + waves * 1.1 + flap : Math.PI / 2 - flap * 0.6, 0, 0);
        fringe.setMatrixAt(i, at.compose(place, turn.setFromEuler(angle), one));
      }
      fringe.instanceMatrix.needsUpdate = true;
      horns.forEach((horn, i) => {
        const way = i ? 1 : -1;
        horn.position.set(way * 1.22 * wide, height(way, -0.94), -long * LENGTH / 2 + 0.5 * waves);
        horn.rotation.set(-0.25, 0, -way * (0.55 + 0.15 * Math.sin(phase)));
        horn.scale.setScalar((0.35 + 0.65 * waves) * (1 + grown * 1.3));
      });
      hoop.position.set(0, height(0, -1) - 0.1, -long * LENGTH / 2 + 0.38 * waves - 0.1);
      group.position.set(ride.x, ride.hop, -ride.jerk * 0.5);
      group.rotation.set(ride.hop > 0 ? 0.12 : 0, -ride.slide * 0.045, 0);
      group.updateMatrixWorld();
      rug.ring.copy(hoop.position).applyMatrix4(group.matrixWorld);
      rug.seat = height(0, SEAT);
      rug.seatZ = SEAT * long * LENGTH / 2;
    },
  };
  return rug;
}
