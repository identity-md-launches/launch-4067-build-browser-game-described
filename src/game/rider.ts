// The rider: a cowboy in a checked shirt, one hand on the rug and one in the air, who wears every moon they grab.
import * as THREE from 'three';
import { coat, joint, part } from './make';
import { ease } from './tuning';
import type { Ride } from './ride';

const STACK = 26;
/** The tower of moons squashes down rather than grow out of the view. */
const TOWER = 2.1;

export interface RiderLooks {
  shirt: THREE.Texture;
  threads: THREE.Texture;
  hide: THREE.Texture;
  moon: THREE.BufferGeometry;
  paper: THREE.Material;
  gilt: THREE.Material;
}

export interface Rider {
  group: THREE.Group;
  /** Sets the rider back on the rug with a bare hat. */
  sit(): void;
  wear(gold: boolean): void;
  /** Riding. cheer: 0 to 1, for waving at the end. */
  ride(ride: Ride, dt: number, cheer: number): void;
  /** Off the rug: tumbling, then face down. air: 0 on the floor, 1 flying. */
  tumble(dt: number, air: number): void;
}

export function buildRider(looks: RiderLooks): Rider {
  const group = new THREE.Group();
  const skin = coat({ color: 0xf0a878, rough: 0.6, bump: looks.hide, bumpScale: 0.3 });
  const shirt = coat({ color: 0xffffff, map: looks.shirt, bump: looks.threads, rough: 0.85 });
  const denim = coat({ color: 0x3f7fc4, rough: 0.9, bump: looks.threads });
  const leather = coat({ color: 0x7a3b1c, rough: 0.5, bump: looks.hide });
  const felt = coat({ color: 0xf2d6a0, rough: 0.9, bump: looks.threads, bumpScale: 0.6 });
  const dark = coat({ color: 0x3a1a18, rough: 0.8, bump: looks.hide });
  const white = coat({ color: 0xffffff, rough: 0.35, bump: looks.hide, bumpScale: 0.1 });

  part(group, new THREE.SphereGeometry(0.36, 16, 12), denim, 0, 0.14, 0).scale.set(1.1, 0.8, 1);
  const legs = [-1, 1].map((way) => {
    const leg = joint(group, way * 0.26, 0.14, -0.02);
    leg.rotation.z = way * 1.12;
    part(leg, new THREE.CapsuleGeometry(0.16, 0.5, 5, 12), denim, 0, -0.34, 0);
    const shin = joint(leg, 0, -0.66, 0);
    shin.rotation.z = -way * 0.85;
    part(shin, new THREE.CapsuleGeometry(0.15, 0.3, 5, 12), leather, 0, -0.18, 0);
    part(shin, new THREE.CapsuleGeometry(0.13, 0.26, 5, 10), leather, 0, -0.42, -0.14, Math.PI / 2);
    return leg;
  });

  const waist = joint(group, 0, 0.2, 0);
  part(waist, new THREE.CapsuleGeometry(0.33, 0.42, 6, 16), shirt, 0, 0.42, 0);
  part(waist, new THREE.TorusGeometry(0.33, 0.06, 8, 20), leather, 0, 0.12, 0, Math.PI / 2);
  const arm = (way: number): THREE.Group => {
    const shoulder = joint(waist, way * 0.36, 0.72, 0);
    part(shoulder, new THREE.CapsuleGeometry(0.115, 0.4, 5, 12), shirt, 0, -0.24, 0);
    const fore = joint(shoulder, 0, -0.52, 0);
    fore.rotation.x = 0.35;
    part(fore, new THREE.CapsuleGeometry(0.1, 0.26, 5, 12), skin, 0, -0.17, 0);
    part(fore, new THREE.SphereGeometry(0.15, 12, 10), skin, 0, -0.42, 0);
    return shoulder;
  };
  const hold = arm(-1);
  const wave = arm(1);

  const neck = joint(waist, 0, 0.92, 0);
  part(neck, new THREE.SphereGeometry(0.33, 18, 14), skin, 0, 0.24, 0).scale.set(1, 1.08, 0.96);
  part(neck, new THREE.SphereGeometry(0.085, 10, 8), skin, 0, 0.22, -0.34);
  part(neck, new THREE.CapsuleGeometry(0.06, 0.26, 4, 10), dark, 0, 0.1, -0.32, 0, 0, Math.PI / 2);
  for (const way of [-1, 1]) {
    part(neck, new THREE.SphereGeometry(0.1, 12, 10), white, way * 0.13, 0.34, -0.26);
    part(neck, new THREE.SphereGeometry(0.045, 8, 8), dark, way * 0.12, 0.34, -0.35);
    part(neck, new THREE.SphereGeometry(0.09, 8, 8), skin, way * 0.33, 0.22, 0);
  }
  const hat = joint(neck, 0, 0.48, 0);
  const brim = part(hat, new THREE.CylinderGeometry(0.62, 0.58, 0.06, 24), felt);
  brim.scale.z = 0.8;
  part(hat, new THREE.CylinderGeometry(0.25, 0.34, 0.36, 18), felt, 0, 0.2, 0);
  part(hat, new THREE.CylinderGeometry(0.345, 0.35, 0.08, 18), leather, 0, 0.07, 0);

  const stack: THREE.Mesh[] = [];
  for (let i = 0; i < STACK; i += 1) {
    const moon = part(hat, looks.moon, looks.paper, 0, 0.6 + i * 0.3, 0);
    moon.scale.setScalar(0.42 + i * 0.006);
    moon.visible = false;
    stack.push(moon);
  }
  let worn = 0;
  let gap = 0.27;
  let lagX = 0;
  let lagY = 0;
  let clock = 0;
  let pop = 0;
  /** Squashed by a landing, and whether the last step was in the air. */
  let squash = 0;
  let flying = false;
  const sway = () => {
    gap += (Math.min(0.27, TOWER / Math.max(1, worn)) - gap) * 0.15;
    stack.forEach((moon, i) => {
      const high = i * gap / 0.27;
      const bend = (high + 1) * (high + 2) * 0.011;
      moon.position.set(-lagX * bend * 2.4, 0.56 + i * gap + (i === worn - 1 ? pop * 0.5 : 0), lagY * bend * 1.6);
      moon.rotation.set(0, Math.sin(clock * 2 + i) * 0.35, lagX * 0.16 * Math.min(high, 9) + (i % 2 ? 0.3 : -0.3));
    });
  };

  return {
    group,
    sit() {
      worn = 0;
      for (const moon of stack) moon.visible = false;
      group.rotation.set(0, 0, 0);
      group.scale.setScalar(1);
      waist.rotation.set(0, 0, 0);
      neck.rotation.set(0, 0, 0);
    },
    wear(gold) {
      if (worn < STACK) {
        stack[worn].visible = true;
        stack[worn].material = gold ? looks.gilt : looks.paper;
        worn += 1;
      }
      pop = 1;
    },
    ride(ride, dt, cheer) {
      clock += dt;
      pop *= 1 - ease(9, dt);
      const beat = Math.sin(ride.phase + 0.9);
      const air = Math.min(1, ride.hop * 1.6);
      if (flying && ride.hop <= 0) squash = 1;
      flying = ride.hop > 0;
      squash *= 1 - ease(8, dt);
      const tall = 1 + air * 0.2 - squash * 0.34 + pop * 0.1 + ride.jerk * 0.08;
      group.scale.set(1 + squash * 0.24 - air * 0.07, tall, 1 + squash * 0.24 - air * 0.07);
      group.rotation.set(-ride.leanY * 0.75 - ride.jerk * 0.12, 0, -ride.leanX * 0.8);
      waist.rotation.set(-ride.leanY * 0.4 + beat * 0.1 - 0.12, 0, -ride.leanX * 0.42);
      neck.rotation.set(beat * -0.14, -ride.leanX * 0.3, ride.leanX * 0.55);
      hat.position.y = 0.48 + Math.max(0, beat) * 0.07 + air * 0.5;
      const flail = Math.min(1, ride.lean * 1.3);
      hold.rotation.set(0.95 + beat * 0.12, 0, -0.18 - cheer * 0.6);
      hold.rotation.x += cheer * 1.6;
      wave.rotation.set(2.75 + Math.sin(clock * (7 + flail * 9)) * (0.12 + flail * 0.3), 0, 0.25 + ride.leanX * 0.7 + pop * 0.3 + Math.sin(clock * 5) * 0.12);
      legs.forEach((leg, i) => {
        const way = i ? 1 : -1;
        leg.rotation.z = way * (1.12 + air * 0.35 + beat * 0.07) - ride.leanX * 0.35;
      });
      lagX += (ride.leanX * 1.2 - lagX) * ease(4, dt);
      lagY += (ride.leanY + ride.jerk * 0.5 - lagY) * ease(4, dt);
      sway();
    },
    tumble(dt, air) {
      group.scale.setScalar(1);
      clock += dt;
      const spread = 0.4 + 0.6 * air;
      hold.rotation.set(2.6 + Math.sin(clock * 21) * 0.7 * air, 0, -0.7 * spread);
      wave.rotation.set(2.6 + Math.cos(clock * 19) * 0.7 * air, 0, 0.7 * spread);
      legs.forEach((leg, i) => { leg.rotation.z = (i ? 1 : -1) * (0.35 + 0.8 * air) + Math.sin(clock * 17 + i * 2) * 0.4 * air; });
      waist.rotation.set(0, 0, 0);
      lagX = Math.sin(clock * 9) * air;
      sway();
    },
  };
}
