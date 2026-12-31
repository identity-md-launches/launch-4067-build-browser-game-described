// Rug Rodeo: ride a living room rug like a bull across a ballroom while Someone tries to pull it out from under you.
//
// This file runs the round: it steps the ride, keeps the score, and moves the camera.
// The balancing is in ride.ts, what comes down the ballroom in course.ts, the numbers in tuning.ts.
// The rug, the rider, Someone, the hall, the candles and the moons each have a file, and so do the sound
// and what is drawn over the view.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import type { Game, GameDefinition, InputState, Kit } from '../platform/kit/types';
import { Candles } from './candles';
import { Course } from './course';
import { buildHall } from './hall';
import { ballroomShine } from './make';
import { Moons, moonPaper, moonShape } from './moons';
import { Overlay, type Prompt } from './overlay';
import { Ride, type RideEvent } from './ride';
import { buildRider } from './rider';
import { buildRug, SEAT_Z } from './rug';
import { Scraps } from './scraps';
import { buildSomeone, type Mood } from './someone';
import { createSound } from './sound';
import { badge, gingham, glow, moonFace, mottle, nameTag, parquet, rugPattern, wallpaper, weave } from './textures';
import {
  COMBO_MAX, COMBO_SECONDS, DODGE_POINTS, FALL_SECONDS, GOLD_POINTS, LAST_POINTS, MOON_POINTS, POINTS_PER_SECOND,
  ROUND_SECONDS, clamp, ease, mix, rankFor, smooth,
} from './tuning';

/** show: behind the title. ride: a round. thrown and tamed: the second or so between the round and its end screen. */
type Stage = 'show' | 'ride' | 'thrown' | 'tamed';

const PAPER = [0xfff3c9, 0xffd76a, 0xffffff, 0xff9d7a];
const PARTY = [0xffc53d, 0xff6a55, 0x5ad06a, 0x5a78ff, 0xffffff, 0xff8fc4];
const DUST = [0xd8b98a, 0xf1dcb4, 0xb08a60];
/** How far a mouse may push the lean, and how fast that wears off. */
const MOUSE_REACH = 3.2;

function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x35193f);
  scene.fog = new THREE.Fog(0x4a2350, 30, 82);
  scene.environment = ballroomShine(kit.renderer);
  scene.environmentIntensity = 0.26;
  const camera = new THREE.PerspectiveCamera(58, 16 / 9, 0.1, 130);

  scene.add(new THREE.HemisphereLight(0xffd9c0, 0x6a3a66, 0.42));
  const key = new THREE.DirectionalLight(0xffe9cc, 1.25);
  key.position.set(-5, 14, 7);
  key.target.position.set(0, 0, -5);
  key.castShadow = true;
  const sharp = kit.quality === 'high' ? 2048 : 1024;
  key.shadow.mapSize.set(sharp, sharp);
  key.shadow.camera.left = -13; key.shadow.camera.right = 13;
  key.shadow.camera.top = 17; key.shadow.camera.bottom = -13;
  key.shadow.camera.near = 1; key.shadow.camera.far = 42;
  key.shadow.bias = -0.0006;
  key.shadow.normalBias = 0.03;
  scene.add(key, key.target);

  const threads = weave(kit);
  const relief = mottle(kit);
  const cloth = threads.clone();
  cloth.repeat.set(5, 3);
  const rollHall = buildHall(scene, { floor: parquet(kit), paper: wallpaper(kit), plaster: relief, threads });
  const ride = new Ride();
  const course = new Course();
  const candles = new Candles(scene, course.candles.length, relief, glow(kit));
  const crescent = moonShape();
  const paper = moonPaper(moonFace(kit, false), relief, false);
  const gilt = moonPaper(moonFace(kit, true), relief, true);
  const moons = new Moons(scene, crescent, paper, gilt, threads);
  const rug = buildRug(rugPattern(kit), threads);
  const rider = buildRider({ shirt: gingham(kit), threads: cloth, hide: relief, moon: crescent, paper, gilt });
  const someone = buildSomeone(cloth, relief, badge(kit), nameTag(kit));
  const scraps = new Scraps(scene, kit, relief);
  scene.add(rug.group, rider.group, someone.group, someone.braid);
  const sound = createSound(kit);
  const overlay = new Overlay(kit);

  let stage: Stage = 'show';
  let points = 0;
  let grabbed = 0;
  let combo = 0;
  let bestCombo = 0;
  let sinceMoon = 9;
  let dodged = 0;
  let after = 0;
  let ended = false;
  let mouseX = 0;
  let mouseY = 0;
  let shake = 0;
  let clock = 0;
  let calledTen = false;
  let thrownBy = 'pull';
  const flight = new THREE.Vector3();
  let landed = false;
  const spot = new THREE.Vector3();
  const aim = new THREE.Vector3();
  const eye = new THREE.Vector3();
  const lookAt = new THREE.Vector3(0, 1.5, -4);
  const prompt: Prompt = { x: 0, y: 0, urgency: 0, hop: false, teach: true, device: 'keyboard' };

  const score = (): number => Math.floor(points + Math.min(ride.time, ROUND_SECONDS) * POINTS_PER_SECOND);

  const readouts = (): void => {
    kit.hud.meter('balance', 'Balance', clamp(1 - ride.lean, 0, 1));
    kit.hud.counter('time', 'Seconds', String(Math.max(0, Math.ceil(ROUND_SECONDS - ride.time))).padStart(2, '0'));
    kit.hud.counter('moons', 'Moons', String(grabbed));
    kit.hud.counter('score', 'Score', score().toLocaleString('en-US'));
  };

  const happened = (event: RideEvent): void => {
    sound.play(event === 'buck' ? 'land' : event);
    if (event === 'pull') { overlay.shout('HEAVE!', 'hot'); shake = 0.6; thrownBy = 'pull'; }
    if (event === 'dodge') {
      dodged += 1;
      points += DODGE_POINTS;
      overlay.shout(`NICE TRY! +${DODGE_POINTS}`, 'gold');
    }
    if (event === 'hop') overlay.shout('YEEHAW!');
    if (event === 'land' || event === 'crash') scraps.burst(spot.set(ride.x, 0.2, 0.4), DUST, event === 'crash' ? 26 : 10, event === 'crash' ? 5 : 3, 0.16, false);
  };

  const fallOff = (): void => {
    stage = 'thrown';
    after = 0;
    landed = false;
    rider.group.getWorldPosition(spot);
    rug.group.remove(rider.group);
    scene.add(rider.group);
    rider.group.position.copy(spot);
    flight.set(ride.leanX * 4 + ride.slide * 0.4, 5.2, -ride.leanY * 3);
    sound.play('fall');
    overlay.shout('AAAAAH!', 'hot');
  };

  /** Moves everything that is drawn to where the rules say it is. */
  const pose = (dt: number, wild: number, mood: Mood, cheer: number): void => {
    clock += dt;
    rug.shape(ride, wild, dt);
    if (stage !== 'thrown') {
      rider.group.position.set(0, rug.seat, SEAT_Z);
      rider.ride(ride, dt, cheer);
    }
    let over = 0;
    for (const candle of course.candles) {
      const ahead = candle.at - ride.distance;
      if (candle.falling > FALL_SECONDS * 0.7 && ahead > 4.4 && ahead < 8.2) over = Math.max(over, Math.sin(((ahead - 4.4) / 3.8) * Math.PI) * 1.7);
    }
    someone.act(ride, mood, dt, over, rug.ring);
    rollHall(ride.distance);
    // Once the round is over, whatever stands between the camera and the rider gets out of the way.
    const tidy = stage === 'thrown' || stage === 'tamed' ? smooth(after / 0.7) : 0;
    candles.draw(course.candles, ride.distance, dt, kit.reducedMotion, tidy);
    moons.draw(course.moons, ride.distance, dt, tidy);
    scraps.step(dt, ride.speed);
  };

  const follow = (dt: number, quick: boolean): void => {
    // On an upright phone the view is narrow: stand further back, look wider, and keep nearer the rug.
    const upright = smooth((1.25 - camera.aspect) / 0.7);
    if (stage === 'show') {
      // From in front: the rider's face, and Someone's back.
      const sway = kit.reducedMotion ? 0 : Math.sin(clock * 0.35) * 0.7;
      eye.set(mix(3.5, 4.5, upright) + sway, mix(3, 5, upright), mix(-12.4, -16, upright));
      aim.set(mix(2.5, -0.2, upright), mix(1.6, 8, upright), -3);
    } else if (stage === 'thrown') {
      const at = rider.group.position;
      eye.set(clamp(at.x * 0.75, -3.2, 3.2), 3.5, at.z + mix(7.2, 8.8, upright));
      aim.set(at.x * 0.8 - mix(2.4, 0, upright) * smooth(after), mix(0.9, 5.6, upright * smooth(after - 0.7)), at.z - 2.4);
    } else if (stage === 'tamed') {
      // Round to one side, so that the bow is clear of the end screen's card.
      const round = smooth(after / 1.6);
      eye.set(ride.x + mix(0.6, 1.2, upright) * round, mix(4, 5.9, upright), mix(7, 8.8, upright));
      aim.set(ride.x - mix(4.2, 0, upright) * round, mix(1.7, mix(1.2, 5.8, round), upright), mix(-3, -3.4, upright));
    } else {
      eye.set(ride.x * mix(0.86, 0.92, upright), mix(5, 5.9, upright) + ride.hop * 0.25, mix(7.4, 8.8, upright) + ride.windup * 0.3);
      aim.set(ride.x * mix(0.82, 0.92, upright), mix(1.5, 1.2, upright) + ride.hop * 0.2, mix(-4, -3.4, upright));
    }
    const near = quick ? 1 : ease(stage === 'ride' ? 9 : 3.4, dt);
    camera.position.lerp(eye, near);
    lookAt.lerp(aim, near);
    shake *= 1 - ease(7, dt);
    const wide = mix(58, 72, upright);
    const fov = wide + (kit.reducedMotion ? 0 : (stage === 'ride' ? ride.level * 5 : 0) + ride.jerk * 3);
    if (Math.abs(camera.fov - fov) > 0.05) { camera.fov = fov; camera.updateProjectionMatrix(); }
    camera.lookAt(lookAt);
    if (!kit.reducedMotion && stage === 'ride') {
      camera.rotateZ(-ride.leanX * 0.05 + Math.sin(clock * 47) * shake * 0.012);
      camera.rotateX(Math.sin(clock * 53) * shake * 0.01);
    }
  };

  /** What the overlay should be telling the player to do. */
  const advise = (device: InputState['device']): void => {
    prompt.device = device;
    prompt.teach = ride.time < 12;
    prompt.x = 0; prompt.y = 0; prompt.urgency = 0;
    const tipX = Math.abs(ride.leanX);
    if (ride.lean > 0.52) {
      // Tipping: lean back the other way.
      if (tipX > Math.abs(ride.leanY)) { prompt.x = -Math.sign(ride.leanX); prompt.urgency = ride.lean; }
      else if (ride.leanY < 0) { prompt.y = 1; prompt.urgency = ride.lean; }
    } else if (ride.windup > 0.08 && ride.hop <= 0) {
      // A pull is coming: go with it.
      prompt.x = ride.side; prompt.y = ride.side === 0 ? 1 : 0; prompt.urgency = 0.3;
    }
    prompt.hop = ride.hop <= 0 && course.danger(ride) < 0.62;
  };

  const step = (dt: number, input: InputState): void => {
    // A mouse leans too: pushing it is a shove that wears off.
    mouseX = clamp(mouseX + input.look.x * MOUSE_REACH, -1, 1) * Math.exp(-dt * 1.5);
    mouseY = clamp(mouseY + input.look.y * MOUSE_REACH, -1, 1) * Math.exp(-dt * 1.5);
    const moveX = clamp(input.move.x + mouseX, -1, 1);
    const moveY = clamp(input.move.y + mouseY, -1, 1);
    ride.step(dt, moveX, moveY, input.pressed('jump'));
    for (const event of ride.events) happened(event);
    ride.events.length = 0;

    const falling = course.topple(dt, ride);
    if (falling) { sound.play('creak'); overlay.shout('TIMBER!', 'hot'); }
    for (const candle of course.candles) {
      if (candle.falling > FALL_SECONDS && !candle.passed) {
        candle.passed = true;
        sound.play('thud');
        shake = 0.8;
        spot.set(candle.side * 1.5, 0.3, ride.distance - candle.at);
        scraps.burst(spot, candle.colour === 'green' ? [0x1fae4b, 0x7fe08a] : [0xe0263a, 0xff8a80], 20, 5, 0.2, false);
      }
    }
    if (course.struck(ride)) {
      ride.crash();
      ride.events.length = 0;
      happened('crash');
      thrownBy = 'candle';
      combo = 0;
      shake = 1;
      overlay.shout('BONK!', 'hot');
    }

    sinceMoon += dt;
    if (sinceMoon > COMBO_SECONDS) combo = 0;
    const moon = course.grab(ride);
    if (moon) {
      grabbed += 1;
      combo = Math.min(COMBO_MAX, combo + 1);
      bestCombo = Math.max(bestCombo, combo);
      sinceMoon = 0;
      const worth = (moon.gold ? GOLD_POINTS : MOON_POINTS) * combo;
      points += worth;
      rider.wear(moon.gold);
      sound.play(moon.gold ? 'gold' : 'moon', combo);
      scraps.burst(spot.set(moon.x, moon.y, 0), PAPER, 16, 4, 0.17, true);
      overlay.shout(combo > 1 ? `+${worth}  x${combo}` : `+${worth}`, 'gold');
    }
    if (!calledTen && ride.time > ROUND_SECONDS - 10) { calledTen = true; overlay.shout('TEN SECONDS!'); }
    course.furnish(ride.distance, ride.level);

    if (ride.off) { fallOff(); return; }
    if (ride.time >= ROUND_SECONDS) {
      stage = 'tamed';
      after = 0;
      points += LAST_POINTS;
      sound.play('win');
      overlay.shout('GOOD RUG!', 'gold');
      scraps.burst(spot.set(ride.x, 3, -1), PARTY, 90, 8, 0.2, true);
    }
  };

  /** The rider in the air, along the floor, and still. */
  const tumble = (dt: number): void => {
    const body = rider.group;
    flight.y -= 15 * dt;
    body.position.addScaledVector(flight, dt);
    body.position.x = clamp(body.position.x, -4.9, 4.9);
    if (body.position.y < 0.38) {
      body.position.y = 0.38;
      if (!landed) {
        landed = true;
        sound.play('splat');
        shake = 1;
        scraps.burst(spot.copy(body.position), DUST, 34, 5, 0.2, false);
        scraps.burst(spot, PAPER, Math.min(40, grabbed * 5), 5, 0.24, true);
      }
      flight.y = Math.abs(flight.y) > 3 ? -flight.y * 0.32 : 0;
      flight.x *= 1 - ease(5, dt);
      flight.z *= 1 - ease(5, dt);
    }
    const down = landed ? ease(12, dt) : ease(4, dt);
    // Ends face down, feet to the camera.
    body.rotation.x += (-Math.PI / 2 - 0.12 - (landed ? 0 : 1.2) - body.rotation.x) * down;
    body.rotation.z += ((landed ? -Math.sign(ride.leanX) * 0.35 : body.rotation.z) - body.rotation.z) * down;
    if (!landed) body.rotation.y += dt * 7; else body.rotation.y += (Math.round(body.rotation.y / (Math.PI * 2)) * Math.PI * 2 - body.rotation.y) * down;
    rider.tumble(dt, landed ? Math.max(0, 1 - (after - 0.8) * 1.4) : 1);
  };

  const finish = (): void => {
    if (ended) return;
    ended = true;
    overlay.clear();
    const won = stage === 'tamed';
    const total = score();
    const seconds = Math.min(ROUND_SECONDS, ride.time);
    kit.end({
      won,
      title: rankFor(total, won),
      reason: won
        ? 'Thirty seconds on a wild rug. Someone needs a lie down.'
        : thrownBy === 'candle' ? 'You met a candle. Someone got the rug back.' : 'Someone got the rug back. You got the floor.',
      results: [
        { label: 'Time on the rug', value: `${seconds.toFixed(1)} s` },
        { label: 'Paper moons', value: String(grabbed) },
        { label: 'Best moon streak', value: `x${bestCombo}` },
        { label: 'Pulls hopped', value: String(dodged) },
      ],
    });
  };

  /** The second or so after the round: the fall, or the bow. */
  const wind = (dt: number): void => {
    after += dt;
    ride.jerk *= 1 - ease(4, dt);
    ride.windup *= 1 - ease(8, dt);
    ride.bump *= 1 - ease(6, dt);
    ride.hop = Math.max(0, ride.hop - dt * 4);
    ride.speed *= 1 - ease(stage === 'thrown' ? 3.2 : 2.6, dt);
    ride.distance += ride.speed * dt;
    ride.phase += dt * (stage === 'thrown' ? 9 : 5 * Math.exp(-after * 2));
    if (stage === 'tamed') {
      ride.leanX *= 1 - ease(5, dt);
      ride.leanY *= 1 - ease(5, dt);
      ride.slide *= 1 - ease(5, dt);
      pose(dt, Math.max(0.12, 1 - after * 1.6), 'flop', smooth(after * 2));
    } else {
      tumble(dt);
      pose(dt, 0.8, 'gloat', 0);
      // The rug leaves without its rider.
      const gone = Math.min(26, after * after * 3.2);
      rug.group.position.z -= gone;
      someone.group.position.z -= gone;
      someone.braid.position.z -= gone;
    }
    sound.update(dt, ride.level, 0.1, 0, 0);
  };

  let composer: EffectComposer | null = null;
  const sized = new THREE.Vector2();
  let drawnAt = '';
  const draw = (renderer: THREE.WebGLRenderer): void => {
    if (kit.quality === 'low') { renderer.render(scene, camera); return; }
    renderer.getDrawingBufferSize(sized);
    if (!composer) {
      composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(sized.x, sized.y, { type: THREE.HalfFloatType, samples: 4 }));
      composer.setPixelRatio(1);
      composer.addPass(new RenderPass(scene, camera));
      composer.addPass(new UnrealBloomPass(new THREE.Vector2(sized.x / 2, sized.y / 2), 0.32, 0.5, 1.6));
      composer.addPass(new OutputPass());
    }
    const now = `${sized.x}x${sized.y}`;
    if (now !== drawnAt) { drawnAt = now; composer.setSize(sized.x, sized.y); }
    composer.render();
  };

  const mount = (): void => {
    rug.group.add(rider.group);
    rider.sit();
    someone.home();
    ride.reset();
    ride.distance = 0;
    course.reset(0);
  };
  mount();
  ride.speed = 4;
  pose(0.016, 1, 'haul', 0);
  follow(0, true);

  return {
    scene,
    camera,
    start() {
      const fromShow = stage === 'show';
      mount();
      stage = 'ride';
      points = 0; grabbed = 0; combo = 0; bestCombo = 0; sinceMoon = 9; dodged = 0;
      after = 0; ended = false; mouseX = 0; mouseY = 0; shake = 0; calledTen = false; thrownBy = 'pull';
      overlay.clear();
      readouts();
      pose(0.016, 1, 'haul', 0);
      follow(0, !fromShow || kit.reducedMotion);
      sound.play('start');
      overlay.shout('STAY ON!');
    },
    update(dt, input) {
      if (stage === 'ride') {
        step(dt, input);
        readouts();
      }
      // `step` may just have ended the round.
      if (stage === 'ride') {
        pose(dt, 1, 'haul', 0);
        sound.update(dt, ride.level, 0.5, clamp(ride.speed / 13, 0, 1), clamp(ride.lean, 0, 1));
        advise(input.device);
        overlay.draw(dt, prompt);
      } else {
        wind(dt);
        overlay.draw(dt, null);
        if (after > (stage === 'tamed' ? 1.7 : 1.5)) finish();
      }
      follow(dt, false);
    },
    idle(dt) {
      if (stage === 'thrown' || stage === 'tamed') wind(dt);
      else {
        // Behind the title: an easy ride. A round left from the pause menu is cleared away first.
        if (stage === 'ride') { overlay.clear(); mount(); stage = 'show'; }
        ride.phase += dt * 6;
        ride.distance += ride.speed * dt;
        ride.speed = 4;
        ride.leanX = Math.sin(clock * 1.3) * 0.22;
        ride.leanY = Math.sin(clock * 0.9) * 0.1;
        ride.windup = 0; ride.jerk *= 1 - ease(5, dt); ride.hop = 0; ride.bump = 0;
        ride.x *= 1 - ease(2, dt);
        course.furnish(ride.distance, 0);
        pose(dt, 1, 'haul', 0);
        sound.update(dt, 0, 0.22, 0.25, 0);
      }
      follow(dt, false);
    },
    render: draw,
    snapshot() {
      return {
        score: score(),
        progress: clamp(ride.time / ROUND_SECONDS, 0, 1),
        health: stage === 'thrown' ? 0 : clamp(1 - ride.lean, 0, 1),
        stats: {
          speed: Math.round(ride.speed * 10) / 10,
          lean: Math.round(ride.leanX * 100),
          pitch: Math.round(ride.leanY * 100),
          lane: Math.round(ride.x * 100) / 100,
          pull: ride.windup > 0 ? ride.side : 0,
          combo,
          moons: grabbed,
          pulls: ride.pulls,
          hopped: dodged,
        },
      };
    },
  };
}

export const gameDefinition: GameDefinition = {
  title: 'Rug Rodeo',
  tagline: 'Someone wants this rug back',
  briefing: 'Lean to stay on while Someone tries to pull the rug out from under you. Grab paper moons, dodge the falling candles, and last 30 seconds.',
  theme: { accent: '#ffc53d', ink: '#fff4d6', surface: '#2a1030' },
  actions: { jump: 'Yeehaw' },
  setup,
};
