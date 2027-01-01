// The banners across the ballroom with the game's name on them. There is always one ahead.
import * as THREE from 'three';
import { coat, part } from './make';
import { smooth } from './tuning';

const APART = 38;
const SIGNS = 3;
const WIDE = 9.4;
const HIGH = 8.7;

export function hangSigns(scene: THREE.Scene, cloth: THREE.Texture, threads: THREE.Texture): (distance: number, clock: number, thump: number) => void {
  const look = coat({ color: 0xffffff, map: cloth, bump: threads, bumpScale: 0.6, rough: 0.9, glow: 0xffffff, glowBy: 0.3 });
  look.emissiveMap = cloth;
  const rope = coat({ color: 0xffb52e, rough: 0.8, bump: threads });
  const sheet = new THREE.PlaneGeometry(WIDE, 2.65, 18, 1);
  // It sags in the middle and bellies forward.
  const at = sheet.attributes.position;
  for (let i = 0; i < at.count; i += 1) {
    const u = at.getX(i) / (WIDE / 2);
    at.setY(i, at.getY(i) - 0.55 * (1 - u * u));
    at.setZ(i, 0.35 * (1 - u * u));
  }
  sheet.computeVertexNormals();
  const line = new THREE.CylinderGeometry(0.05, 0.05, 1, 6);
  const signs: THREE.Group[] = [];
  for (let i = 0; i < SIGNS; i += 1) {
    const sign = new THREE.Group();
    // Two faces, so that it reads the right way round from in front and from behind.
    for (const way of [0, 1]) {
      const face = part(sign, sheet, look, 0, 0, way ? -0.03 : 0.03, 0, way * Math.PI);
      if (way) face.scale.z = -1;
    }
    for (const way of [-1, 1]) part(sign, line, rope, way * (WIDE / 2 + 2.5), 2.2, 0, 0, 0, way * -1.02).scale.y = 5.8;
    scene.add(sign);
    signs.push(sign);
  }
  return (distance, clock, thump) => {
    signs.forEach((sign, i) => {
      // Each goes by behind the camera and comes round again in front.
      const z = ((distance + i * APART) % (APART * SIGNS)) - APART * (SIGNS - 1) + 16;
      // Close to, it swings up flat against the ceiling, so that it never hangs behind a caption.
      const up = smooth((z + 30) / 15) * (1 - smooth((z - 4) / 6));
      sign.position.set(0, HIGH + thump * 0.35 + up * 3.6, z);
      sign.rotation.x = Math.sin(clock * 2.1 + i) * 0.07 + thump * 0.4 - up * 1.45;
    });
  };
}
