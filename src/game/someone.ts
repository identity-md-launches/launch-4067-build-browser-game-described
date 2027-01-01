// Someone: whoever owns the rug, in a dressing gown and slippers, running backwards and hauling on it.
import * as THREE from 'three';
import { coat, joint, part, span } from './make';
import { ease, growth } from './tuning';
import type { Ride } from './ride';

export type Mood = 'haul' | 'gloat' | 'flop';

export interface Someone {
  group: THREE.Group;
  braid: THREE.Mesh;
  /** Where the braid is held, in the world. */
  hands: THREE.Vector3;
  /** hopping: how high over a candle they are jumping. */
  act(ride: Ride, mood: Mood, dt: number, hopping: number, ring: THREE.Vector3): void;
  home(): void;
}

const AHEAD = -6.2;

export function buildSomeone(threads: THREE.Texture, hide: THREE.Texture, name: THREE.Texture, tag: THREE.Texture): Someone {
  const group = new THREE.Group();
  const robe = coat({ color: 0xff8fc4, rough: 0.95, bump: threads, bumpScale: 0.8 });
  const trim = coat({ color: 0xfff1f7, rough: 1, bump: threads });
  const skin = coat({ color: 0xffc49a, rough: 0.6, bump: hide, bumpScale: 0.3 });
  const hair = coat({ color: 0xe8e2f2, rough: 0.9, bump: threads });
  const dark = coat({ color: 0x2c1626, rough: 0.7, bump: hide });
  const white = coat({ color: 0xffffff, rough: 0.3, bump: hide, bumpScale: 0.1 });
  const slipper = coat({ color: 0x7ae0d2, rough: 1, bump: threads });
  const anger = coat({ color: 0xff5a3c, rough: 0.6, bump: hide, bumpScale: 0.2 });

  const legs = [-1, 1].map((way) => {
    const leg = joint(group, way * 0.26, 0.72, 0);
    part(leg, new THREE.CapsuleGeometry(0.13, 0.36, 4, 10), skin, 0, -0.26, 0);
    const foot = part(leg, new THREE.SphereGeometry(0.24, 12, 10), slipper, 0, -0.56, 0.1);
    foot.scale.set(0.9, 0.6, 1.35);
    part(leg, new THREE.SphereGeometry(0.11, 8, 8), trim, 0, -0.45, 0.32);
    return leg;
  });
  const body = joint(group, 0, 0.72, 0);
  part(body, new THREE.SphereGeometry(0.66, 20, 16), robe, 0, 0.42, 0).scale.set(1, 1.05, 0.9);
  part(body, new THREE.CylinderGeometry(0.5, 0.78, 0.55, 20), robe, 0, 0.02, 0);
  part(body, new THREE.TorusGeometry(0.75, 0.09, 8, 24), trim, 0, -0.24, 0, Math.PI / 2);
  part(body, new THREE.TorusGeometry(0.62, 0.05, 8, 24), trim, 0, 0.3, 0, Math.PI / 2);
  part(body, new THREE.BoxGeometry(0.86, 0.33, 0.04), coat({ color: 0xffffff, map: name, rough: 0.5 }), 0, 0.62, 0.6, -0.22);

  const head = joint(body, 0, 1.18, 0.04);
  part(head, new THREE.SphereGeometry(0.46, 20, 16), skin, 0, 0.22, 0).scale.set(1.08, 0.98, 0.95);
  part(head, new THREE.SphereGeometry(0.48, 18, 12, 0, Math.PI * 2, 0, 1.35), hair, 0, 0.26, -0.05);
  const curler = new THREE.CylinderGeometry(0.13, 0.13, 0.32, 12);
  for (const [x, y, z] of [[0, 0.76, 0], [-0.32, 0.64, 0], [0.32, 0.64, 0], [-0.44, 0.38, -0.1], [0.44, 0.38, -0.1]]) part(head, curler, slipper, x, y, z, 0, 0, Math.PI / 2);
  part(head, new THREE.SphereGeometry(0.13, 12, 10), anger, 0, 0.18, 0.47);
  const mouth = part(head, new THREE.SphereGeometry(0.17, 14, 10), dark, 0, -0.06, 0.38);
  const eyes = [-1, 1].map((way) => part(head, new THREE.SphereGeometry(0.15, 14, 12), white, way * 0.18, 0.34, 0.36));
  for (const eye of eyes) part(eye, new THREE.SphereGeometry(0.06, 8, 8), dark, 0, -0.02, 0.12);
  const brows = [-1, 1].map((way) => part(head, new THREE.CapsuleGeometry(0.055, 0.24, 4, 8), dark, way * 0.19, 0.55, 0.42, 0, 0, Math.PI / 2 - way * 0.45));

  // The name over their head, for anyone who cannot read the badge from here.
  const over = new THREE.Sprite(new THREE.SpriteMaterial({ map: tag, transparent: true, depthWrite: false, toneMapped: false }));
  over.scale.set(2.2, 0.55, 1);
  over.position.y = 1.18 + 1.35;
  body.add(over);

  const arms = [-1, 1].map((way) => {
    const shoulder = joint(body, way * 0.52, 0.74, 0.15);
    part(shoulder, new THREE.CapsuleGeometry(0.17, 0.4, 5, 12), robe, 0, -0.26, 0);
    part(shoulder, new THREE.TorusGeometry(0.17, 0.06, 8, 14), trim, 0, -0.52, 0, Math.PI / 2);
    part(shoulder, new THREE.SphereGeometry(0.17, 12, 10), skin, 0, -0.64, 0);
    return shoulder;
  });

  const twine = threads.clone();
  twine.repeat.set(1, 14);
  const braid = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 1, 8), coat({ color: 0xffb52e, rough: 0.8, bump: twine, bumpScale: 2 }));
  braid.castShadow = true;

  let clock = 0;
  let strain = 0;
  let flop = 0;
  let away = 0;
  const hands = new THREE.Vector3();
  const loose = new THREE.Vector3();
  return {
    group,
    braid,
    hands,
    home() { flop = 0; away = 0; strain = 0; group.position.set(0, 0, AHEAD); },
    act(ride, mood, dt, hopping, ring) {
      clock += dt * (0.5 + ride.speed * 0.13);
      const run = mood === 'haul' ? 1 : mood === 'gloat' ? 0.6 : 0;
      strain += (ride.windup - strain) * ease(16, dt);
      flop += ((mood === 'flop' ? 1 : 0) - flop) * ease(5, dt);
      away += ((mood === 'gloat' ? 1 : 0) - away) * ease(1.2, dt);
      const lean = strain * ride.side;
      // Well out to the side of the pull that is coming, where they can be seen past the rider. Between pulls they weave.
      const weave = Math.sin(clock * 1.7) * 1.1 * (1 - strain) * run;
      const wantX = ride.x * 0.75 + ride.side * (strain * 2.5 + ride.jerk * 2.4) + weave;
      group.position.x += (wantX - group.position.x) * ease(9, dt);
      // A bigger rug needs a longer braid.
      group.position.z = AHEAD - growth(ride.time) * 1.9 + strain * 0.7 - ride.jerk * 1.5 - away * 3.5;
      const step = clock * 7;
      group.position.y = Math.abs(Math.sin(step)) * 0.16 * run + hopping + flop * 0.12 + (mood === 'gloat' ? Math.abs(Math.sin(clock * 9)) * 0.4 : 0);
      group.rotation.set(-0.12 - ride.jerk * 0.5 + strain * 0.22 - flop * 1.35, 0, -lean * 0.42);
      body.scale.set(1 + strain * 0.18, 1 - strain * 0.28 + ride.jerk * 0.3, 1 + strain * 0.18);
      legs.forEach((leg, i) => { leg.rotation.x = Math.sin(step + i * Math.PI) * 0.95 * run - flop * 0.5; });
      const cheer = mood === 'gloat' ? 1 : 0;
      arms.forEach((shoulder, i) => {
        const way = i ? 1 : -1;
        shoulder.rotation.x = cheer ? -2.9 + Math.sin(clock * 12 + i) * 0.3 : -1.35 + strain * 0.45 - ride.jerk * 0.7 - flop * 1.2;
        shoulder.rotation.z = cheer ? way * 0.35 : -way * (0.42 - flop * 1.6);
      });
      const open = Math.max(strain * 0.8, ride.jerk, cheer, flop * 0.7);
      mouth.scale.set(1 + open * 0.5, 0.35 + open * 1.5, 0.7);
      for (const eye of eyes) eye.scale.setScalar(1 + strain * 0.75 + ride.jerk * 0.3);
      brows.forEach((brow, i) => {
        const way = i ? 1 : -1;
        brow.rotation.z = Math.PI / 2 - way * (0.3 + strain * 0.45 - cheer * 0.6 - flop * 0.8);
        brow.position.y = 0.55 - strain * 0.06 + cheer * 0.1;
      });
      head.rotation.set(ride.jerk * -0.35 + flop * 0.3, 0, Math.sin(clock * 5) * 0.05 + lean * 0.2);
      group.updateMatrixWorld();
      // The braid runs from the ring in the rug to the hands. After a win it is dropped, slack on the floor.
      hands.set(0, 1.12, 0.78).applyMatrix4(group.matrixWorld);
      loose.set(ring.x, 0.08, ring.z - 1.5);
      if (mood === 'flop') hands.lerp(loose, flop);
      span(braid, ring, hands);
    },
  };
}
