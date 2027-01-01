// Someone's helpers. First Someone Else, then Everyone, then a candle: they drop in from the ceiling,
// take hold of the braid behind Someone, and pull.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { CANDLE_AT, CROWD_AT, JOIN_AT, ease } from './tuning';
import { coat, joint, part, span } from './make';
import type { Ride } from './ride';
import type { Someone, Mood } from './someone';

interface Look { at: number; robe: number; hair: number; skin: number; wide: number; tall: number; wax?: boolean; tag?: number }
const CAST: Look[] = [
  { at: JOIN_AT, robe: 0x9b6bff, hair: 0x5a2b14, skin: 0xc98455, wide: 0.86, tall: 1.2, tag: 0 },
  { at: CROWD_AT, robe: 0x2fc4b2, hair: 0xf2c14a, skin: 0xffc49a, wide: 1.2, tall: 0.84 },
  { at: CROWD_AT + 0.14, robe: 0xffa13d, hair: 0x2c1626, skin: 0x8d5534, wide: 0.75, tall: 0.62 },
  { at: CROWD_AT + 0.28, robe: 0xf5f0e6, hair: 0xd8432f, skin: 0xffd7b8, wide: 0.82, tall: 1.42, tag: 1 },
  { at: CROWD_AT + 0.42, robe: 0xffdf5a, hair: 0xe8e2f2, skin: 0xe0a070, wide: 1.32, tall: 1 },
  { at: CROWD_AT + 0.56, robe: 0x86d44a, hair: 0x3a2a6a, skin: 0xc98455, wide: 0.72, tall: 0.72 },
  { at: CANDLE_AT, robe: 0x1fae4b, hair: 0x1fae4b, skin: 0x1fae4b, wide: 0.95, tall: 1.1, wax: true, tag: 2 },
];
const GAP = 1.05;
/** They pull in a wedge, each pair wider than the last, so that all of them show past a grown rug. The candle has the middle. */
const beside = (i: number): number => (i === CAST.length - 1 ? 0 : (i % 2 ? 1 : -1) * (1.15 + Math.floor(i / 2) * 0.6));
const DROP = 0.5;
const TAG_SECONDS = 2.6;

interface Helper { look: Look; body: THREE.Mesh; tag: THREE.Sprite | null; x: number; wait: number; down: boolean; hold: THREE.Vector3; rope: THREE.Mesh }

/** A shape in one flat colour, set in place, ready to be joined to others. */
function dyed(geometry: THREE.BufferGeometry, colour: THREE.Color, x: number, y: number, z: number, turnX = 0, turnZ = 0, sx = 1, sy = 1, sz = 1): THREE.BufferGeometry {
  const plain = geometry.index ? geometry.toNonIndexed() : geometry;
  plain.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(turnX, 0, turnZ)), new THREE.Vector3(sx, sy, sz)));
  const count = plain.attributes.position.count;
  const shade = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) colour.toArray(shade, i * 3);
  plain.setAttribute('color', new THREE.BufferAttribute(shade, 3));
  return plain;
}

/** A helper from the hips up, in one piece, holding on in front. The hips are at the origin. */
function figure(look: Look): THREE.BufferGeometry {
  const robe = new THREE.Color(look.robe);
  const skin = new THREE.Color(look.skin);
  const hair = new THREE.Color(look.hair);
  const white = new THREE.Color(0xffffff);
  const dark = new THREE.Color(0x2c1626);
  const pieces: THREE.BufferGeometry[] = [];
  const face = (y: number, z: number): void => {
    for (const way of [-1, 1]) {
      pieces.push(dyed(new THREE.SphereGeometry(0.16, 10, 8), white, way * 0.18, y + 0.12, z));
      pieces.push(dyed(new THREE.SphereGeometry(0.065, 6, 6), dark, way * 0.17, y + 0.1, z + 0.13));
      pieces.push(dyed(new THREE.CapsuleGeometry(0.05, 0.22, 3, 6), dark, way * 0.19, y + 0.33, z + 0.05, 0, Math.PI / 2 - way * 0.5));
    }
    pieces.push(dyed(new THREE.SphereGeometry(0.17, 10, 8), dark, 0, y - 0.25, z, 0, 0, 1.15, 0.85, 0.6));
  };
  if (look.wax) {
    pieces.push(dyed(new THREE.CylinderGeometry(0.5, 0.54, 2, 18), robe, 0, 0.86, 0));
    pieces.push(dyed(new THREE.TorusGeometry(0.42, 0.12, 6, 18), robe, 0, 1.86, 0, Math.PI / 2));
    for (let i = 0; i < 6; i += 1) pieces.push(dyed(new THREE.CapsuleGeometry(0.1, 0.3 + (i % 3) * 0.2, 3, 6), robe, Math.cos(i * 1.05) * 0.5, 1.6 - (i % 3) * 0.1, Math.sin(i * 1.05) * 0.5));
    pieces.push(dyed(new THREE.SphereGeometry(0.24, 10, 8), new THREE.Color(5, 2.6, 0.6), 0, 2.3, 0, 0, 0, 1, 1.7, 1));
    face(1.2, 0.46);
  } else {
    pieces.push(dyed(new THREE.SphereGeometry(0.62, 16, 12), robe, 0, 0.42, 0, 0, 0, 1, 1.05, 0.9));
    pieces.push(dyed(new THREE.CylinderGeometry(0.48, 0.74, 0.55, 16), robe, 0, 0.02, 0));
    pieces.push(dyed(new THREE.TorusGeometry(0.6, 0.06, 6, 18), white, 0, 0.3, 0, Math.PI / 2));
    pieces.push(dyed(new THREE.SphereGeometry(0.46, 16, 12), skin, 0, 1.36, 0.04));
    pieces.push(dyed(new THREE.SphereGeometry(0.49, 14, 8, 0, Math.PI * 2, 0, 1.3), hair, 0, 1.4, -0.03));
    pieces.push(dyed(new THREE.SphereGeometry(0.2, 10, 8), hair, 0, 1.94, 0));
    pieces.push(dyed(new THREE.SphereGeometry(0.11, 8, 6), new THREE.Color(0xff5a3c), 0, 1.32, 0.5));
    face(1.42, 0.38);
  }
  for (const way of [-1, 1]) {
    pieces.push(dyed(new THREE.CapsuleGeometry(0.15, 0.5, 4, 8), robe, way * 0.38, 0.78, 0.42, 1.35, way * 0.35));
    pieces.push(dyed(new THREE.SphereGeometry(0.17, 8, 8), skin, way * 0.18, 0.72, 0.8));
  }
  return mergeGeometries(pieces);
}

export class Crew {
  group = new THREE.Group();
  /** Where helpers have come down on this step, for the dust. Read and emptied by the round. */
  landed: THREE.Vector3[] = [];
  /** How many have hold of the braid. */
  pulling = 0;
  /** Where each helper stands now, and how high. Only the first `standing` are in use. */
  spots = CAST.map(() => new THREE.Vector3());
  standing = 0;
  private helpers: Helper[] = [];
  private legs: THREE.InstancedMesh;
  private clock = 0;
  private flop = 0;
  private at = new THREE.Matrix4();
  private place = new THREE.Vector3();
  private turn = new THREE.Quaternion();
  private angle = new THREE.Euler();
  private size = new THREE.Vector3();
  private base = new THREE.Matrix4();

  constructor(threads: THREE.Texture, hide: THREE.Texture, tags: THREE.Texture[]) {
    const cloth = coat({ color: 0xffffff, rough: 0.9, bump: threads, bumpScale: 0.8 });
    cloth.vertexColors = true;
    const twine = coat({ color: 0xffb52e, rough: 0.8, bump: threads, bumpScale: 2 });
    const line = new THREE.CylinderGeometry(0.07, 0.07, 1, 8);
    for (const look of CAST) {
      const body = part(this.group, figure(look), cloth);
      let tag: THREE.Sprite | null = null;
      if (look.tag !== undefined) {
        tag = new THREE.Sprite(new THREE.SpriteMaterial({ map: tags[look.tag], transparent: true, depthWrite: false, depthTest: false, toneMapped: false }));
        tag.scale.set(3.6, 0.9, 1);
        this.group.add(tag);
      }
      this.helpers.push({ look, body, tag, x: 0, wait: 0, down: false, hold: new THREE.Vector3(), rope: part(this.group, line, twine) });
    }
    const foot = mergeGeometries([
      dyed(new THREE.CapsuleGeometry(0.13, 0.36, 3, 8), new THREE.Color(0xe0a070), 0, -0.26, 0),
      dyed(new THREE.SphereGeometry(0.24, 10, 8), new THREE.Color(0x7ae0d2), 0, -0.56, 0.1, 0, 0, 0.9, 0.6, 1.35),
    ]);
    const shoe = coat({ color: 0xffffff, rough: 0.9, bump: hide });
    shoe.vertexColors = true;
    this.legs = new THREE.InstancedMesh(foot, shoe, CAST.length * 2);
    this.legs.castShadow = true;
    this.legs.frustumCulled = false;
    joint(this.group).add(this.legs);
    this.home();
  }

  home(): void {
    this.pulling = 0;
    this.flop = 0;
    this.landed.length = 0;
    this.group.position.set(0, 0, 0);
    for (const helper of this.helpers) { helper.down = false; helper.x = 0; }
  }

  /** over: how high to jump at a place down the ballroom, to clear a fallen candle. */
  act(ride: Ride, mood: Mood, dt: number, lead: Someone, over: (z: number) => number): void {
    this.group.position.set(0, 0, 0);
    this.clock += dt * (0.5 + ride.speed * 0.13);
    this.flop += ((mood === 'flop' ? 1 : 0) - this.flop) * ease(5, dt);
    let aheadX = lead.group.position.x;
    const from = lead.hands;
    let hand = from;
    this.pulling = 0;
    this.standing = 0;
    this.helpers.forEach((helper, i) => {
      const { look, body, tag, rope } = helper;
      const since = ride.time - look.at;
      const here = since > 0;
      body.visible = here;
      rope.visible = here;
      if (tag) tag.visible = here && since < TAG_SECONDS;
      const way = i % 2 ? 1 : -1;
      const side = beside(i);
      if (!here) {
        this.at.makeScale(0, 0, 0);
        this.legs.setMatrixAt(i * 2, this.at);
        this.legs.setMatrixAt(i * 2 + 1, this.at);
        helper.x = aheadX;
        return;
      }
      // Each follows the one in front, a little late, so that a hard pull runs down the line like a whip.
      helper.x += (aheadX - helper.x) * ease(8, dt);
      const drop = Math.min(1, since / DROP);
      const z = lead.group.position.z - GAP * (i + 1);
      const cheer = mood === 'gloat' ? Math.abs(Math.sin(this.clock * 9 + i)) * 0.6 : 0;
      const step = this.clock * 7 + i * 1.3;
      const run = this.flop > 0.4 ? 0 : 1;
      const y = 10 * (1 - drop * drop) + (drop < 1 ? 0 : Math.abs(Math.sin(step)) * 0.18 * run + over(z) + cheer);
      if (drop >= 1) {
        this.pulling += 1;
        if (!helper.down) { helper.down = true; this.landed.push(new THREE.Vector3(helper.x + side, 0.2, z)); }
      }
      this.spots[this.standing].set(helper.x + side, y, z);
      this.standing += 1;
      const squash = 1 + (drop < 1 ? 0.25 : 0.35 * Math.exp(-(since - DROP) * 9) * -1);
      const strain = ride.windup;
      this.place.set(helper.x + side, 0.72 * look.tall + y, z + strain * 0.6 - ride.jerk * 1);
      this.angle.set(-0.16 + strain * 0.32 - ride.jerk * 0.7 - this.flop * 1.3, -way * 0.12, -strain * ride.side * 0.4 + Math.sin(step) * 0.07 * run + way * this.flop * 0.5);
      this.size.set(look.wide, look.tall * squash, look.wide);
      body.position.copy(this.place);
      body.rotation.copy(this.angle);
      body.scale.copy(this.size);
      if (tag) {
        tag.position.set(helper.x + side, y + look.tall * 2.4 + 1.5, z);
        tag.material.opacity = Math.min(1, (TAG_SECONDS - since) * 4);
      }
      this.base.compose(this.place, this.turn.setFromEuler(this.angle), this.size);
      for (const foot of [0, 1]) {
        this.angle.set(Math.sin(step + foot * Math.PI) * 1.05 * run - this.flop * 0.4, 0, 0);
        this.at.compose(this.place.set((foot ? 1 : -1) * 0.26, 0, 0), this.turn.setFromEuler(this.angle), this.size.set(1, 1, 1)).premultiply(this.base);
        this.legs.setMatrixAt(i * 2 + foot, this.at);
      }
      helper.hold.set(0, 0.72, 0.85).applyMatrix4(this.base);
      helper.hold.y += (0.08 - helper.hold.y) * this.flop;
      span(rope, hand, helper.hold);
      hand = helper.hold;
      aheadX = helper.x;
    });
    this.legs.instanceMatrix.needsUpdate = true;
  }
}
