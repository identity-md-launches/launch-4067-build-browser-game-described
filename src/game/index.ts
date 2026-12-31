// Rug Rodeo: ride a living room rug like a bull across a ballroom while Someone tries to pull it out from under you.
//
// This file runs the round: it steps the ride, keeps the score, and moves the camera.
// The balancing is in ride.ts, what comes down the ballroom in course.ts, the numbers and the acts in tuning.ts.
// The rug, the rider, Someone and the crew, the doormats, the hall, the candles and the moons each have a file, and so do the sound
// and what is drawn over the view.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import type { Game, GameDefinition, InputState, Kit } from '../platform/kit/types';
import { Candles } from './candles';
import { Course } from './course';
import { Crew } from './crew';
import { buildHall } from './hall';
import { ballroomShine } from './make';
import { Mats } from './mats';
import { Moons, moonPaper, moonShape } from './moons';
import { Overlay, type Prompt } from './overlay';
import { Pops } from './pops';
import { Ride, type RideEvent } from './ride';
import { buildRider } from './rider';
import { buildRug } from './rug';
import { Scraps } from './scraps';
import { hangSigns } from './sign';
import { buildSomeone, type Mood } from './someone';
import { createSound } from './sound';
import {
  badge, bannerCloth, gingham, glow, moonFace, mottle, nameTag, parquet, rugPattern, wallpaper, weave, welcomeMat,
} from './textures';
import {
  ACTS, CANDLE_X, COMBO_MAX, COMBO_SECONDS, DODGE_POINTS, FALL_SECONDS, GOLD_POINTS, LAST_POINTS, MOON_POINTS, POINTS_PER_SECOND,
  GROW_AT, LIFT, RANKS, ROUND_SECONDS, SAVE_POINTS, STAMPEDE_AT, clamp, ease, growth, mix, rankOf, smooth, stampede,
} from './tuning';

/** show: behind the title. ride: a round. thrown and tamed: the second or so between the round and its end screen. */
type Stage = 'show' | 'ride' | 'thrown' | 'tamed';

const PAPER = [0xfff3c9, 0xffd76a, 0xffffff, 0xff9d7a];
const PARTY = [0xffc53d, 0xff6a55, 0x5ad06a, 0x5a78ff, 0xffffff, 0xff8fc4];
const STEAM = [0xffffff, 0xf4e6ff];
const DUST = [0xd8b98a, 0xf1dcb4, 0xb08a60];
/** How far a mouse may push the lean, and how fast that wears off. */
const MOUSE_REACH = 3.2;
/** What a streak of moons is called. */
const STREAK = ['', '', '', 'MOON HOG!', 'MOONSTRUCK!', 'LUNATIC!'];
/** Who has the rug now, by how far it got. */
const WINNERS = ['Someone', 'Someone and Someone Else', 'Someone and Someone Else', 'Everyone', 'Everyone', 'Everyone, and a candle,'];
const CALM = { sky: new THREE.Color(0x35193f), haze: new THREE.Color(0x4a2350) };
const HEATED = { sky: new THREE.Color(0x6a1836), haze: new THREE.Color(0x9a3040) };

function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  const sky = CALM.sky.clone();
  const haze = new THREE.Fog(0x4a2350, 30, 82);
  scene.background = sky;
  scene.fog = haze;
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

  // One lamp over the rider that answers every hit in its own colour.
  const flash = new THREE.PointLight(0xffffff, 0, 20, 1.5);
  scene.add(flash);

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
  const someone = buildSomeone(cloth, relief, badge(kit), nameTag(kit, 'SOMEONE'));
  const crew = new Crew(cloth, relief, [nameTag(kit, 'SOMEONE ELSE'), nameTag(kit, 'EVERYONE'), nameTag(kit, 'A CANDLE')]);
  const mats = new Mats(scene, welcomeMat(kit), cloth);
  const swing = hangSigns(scene, bannerCloth(kit), cloth);
  const pops = new Pops(scene, kit);
  const scraps = new Scraps(scene, kit, relief);
  scene.add(rug.group, rider.group, someone.group, someone.braid, crew.group);
  const sound = createSound(kit);
  const overlay = new Overlay(kit);

  let stage: Stage = 'show';
  let points = 0;
  let grabbed = 0;
  let combo = 0;
  let bestCombo = 0;
  /** The longest streak of this run of moons that has been called out. */
  let sung = 0;
  let sinceMoon = 9;
  let dodged = 0;
  let after = 0;
  let ended = false;
  let mouseX = 0;
  let mouseY = 0;
  let shake = 0;
  let clock = 0;
  let act = 0;
  let counted = 4;
  let rank = 0;
  let named = false;
  /** Seconds of slow motion left after a hard knock, and how hard the light is flaring. */
  let frozen = 0;
  let flare = 0;
  let thrownBy = 'pull';
  const flight = new THREE.Vector3();
  let landed = false;
  const spot = new THREE.Vector3();
  const aim = new THREE.Vector3();
  const eye = new THREE.Vector3();
  const lookAt = new THREE.Vector3(0, 1.5, -4);
  const prompt: Prompt = { x: 0, y: 0, urgency: 0, hop: false, teach: true, device: 'keyboard' };

  const score = (): number => Math.floor(points + Math.min(ride.time, ROUND_SECONDS) * POINTS_PER_SECOND);

  /** The answer in light: the lamp over the rider, and every candle in the ballroom. */
  const blaze = (colour: number, power: number): void => {
    if (kit.reducedMotion) return;
    flash.color.set(colour);
    flash.intensity = 34 * power;
    flare = Math.max(flare, power);
  };

  const award = (worth: number, words: string, x: number, y: number, size: number): void => {
    points += worth;
    pops.show(words, '#ffc53d', spot.set(x, y, 0.4), size);
  };

  const readouts = (): void => {
    kit.hud.objective(ACTS[act].goal);
    kit.hud.meter('balance', 'Balance', clamp(1 - ride.lean, 0, 1));
    kit.hud.counter('time', 'Seconds', String(Math.max(0, Math.ceil(ROUND_SECONDS - ride.time))).padStart(2, '0'));
    kit.hud.counter('moons', 'Moons', String(grabbed));
    kit.hud.counter('score', 'Score', score().toLocaleString('en-US'));
  };

  const happened = (event: RideEvent): void => {
    if (event === 'pull') {
      sound.play('pull', 1 + crew.pulling);
      overlay.shout(crew.pulling > 1 ? 'HEEEAVE!' : 'HEAVE!', 'hot');
      shake = 0.6 + crew.pulling * 0.12;
      thrownBy = 'pull';
      blaze(0xff7a4a, 0.55 + crew.pulling * 0.06);
      return;
    }
    sound.play(event === 'buck' ? 'land' : event);
    if (event === 'dodge') {
      dodged += 1;
      award(DODGE_POINTS, `+${DODGE_POINTS}`, ride.x - 2.3, 2.2, 0.7);
      overlay.shout('NICE TRY!', 'gold');
      blaze(0x8affb0, 0.7);
    }
    if (event === 'save') {
      award(SAVE_POINTS, `+${SAVE_POINTS}`, ride.x + 2.3, 2.2, 0.7);
      overlay.shout('STILL ON!', 'gold');
      blaze(0xffe08a, 0.5);
    }
    if (event === 'hop') { overlay.shout('YEEHAW!'); blaze(0xfff0c0, 0.35); }
    if (event === 'edge') { shake = Math.max(shake, 0.5); scraps.burst(spot.set(Math.sign(ride.x) * 5.4, 0.4, 0), DUST, 12, 4, 0.16, false); }
    // A grown rug snorts each time it bucks.
    if (event === 'buck' && ride.time > GROW_AT) {
      for (const way of [-1, 1]) scraps.burst(spot.set(ride.x + way * 1.1, 1.7 + ride.hop, -2.5), STEAM, 4, 3, 0.2, true);
    }
    if (event === 'land' || event === 'crash') scraps.burst(spot.set(ride.x, 0.2, 0.4), DUST, event === 'crash' ? 26 : 10, event === 'crash' ? 5 : 3, 0.16, false);
  };

  /** The next turn for the worse, when its time comes, and the count at the end. */
  const escalate = (): void => {
    if (act + 1 < ACTS.length && ride.time >= ACTS[act + 1].at) {
      act += 1;
      const turn = ACTS[act];
      overlay.caption(turn.caption, act % 2 ? 'gold' : 'hot');
      sound.play(turn.noise);
      shake = Math.max(shake, 0.9);
      blaze(0xffd070, 1);
      if (turn.at === GROW_AT) scraps.burst(spot.set(ride.x, 0.6, 0), DUST, 40, 7, 0.24, false);
    }
    for (const at of crew.landed) {
      sound.play('thump');
      shake = Math.max(shake, 0.7);
      scraps.burst(at, DUST, 12, 4, 0.18, false);
    }
    crew.landed.length = 0;
    const left = Math.ceil(ROUND_SECONDS - ride.time);
    if (left < counted && left >= 1) { counted = left; overlay.caption(String(left), 'gold', 0.8); sound.play('tick', left); }
    const now = rankOf(score());
    if (now > rank) { rank = now; kit.hud.say(`You are now: ${RANKS[rank].title}`, 1.8); sound.play('rank'); }
  };

  /** How high something at this place has to jump to clear a candle lying across the ballroom. */
  const over = (z: number): number => {
    let high = 0;
    for (const candle of course.candles) {
      const off = ride.distance - candle.at - z;
      if (candle.falling > FALL_SECONDS * 0.7 && Math.abs(off) < 1.9) high = Math.max(high, Math.cos((off / 1.9) * Math.PI / 2) * 1.7);
    }
    return high;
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
    overlay.caption('AAAAAH!', 'hot', 0.9);
    blaze(0xff5138, 1);
  };

  /** Moves everything that is drawn to where the rules say it is. */
  const pose = (dt: number, wild: number, mood: Mood, cheer: number): void => {
    clock += dt;
    const grown = stage === 'show' ? 0 : growth(ride.time);
    rug.shape(ride, wild, grown, dt);
    if (stage !== 'thrown') {
      rider.group.position.set(0, rug.seat, rug.seatZ);
      rider.ride(ride, dt, cheer);
    }
    someone.act(ride, mood, dt, over(someone.group.position.z), rug.ring);
    crew.act(ride, mood, dt, someone, over);
    mats.draw(dt, stage !== 'show' && ride.time > STAMPEDE_AT);
    swing(ride.distance, clock, stage === 'ride' ? ride.jerk : 0);
    pops.step(dt);
    flare *= 1 - ease(5, dt);
    flash.intensity *= 1 - ease(7, dt);
    flash.position.set(ride.x, 4.6 + ride.hop, 2);
    // The room heats up.
    const heat = stage === 'show' ? 0 : smooth((ride.time - GROW_AT) / 14);
    sky.lerpColors(CALM.sky, HEATED.sky, heat);
    haze.color.lerpColors(CALM.haze, HEATED.haze, heat);
    rollHall(ride.distance);
    // Once the round is over, whatever stands between the camera and the rider gets out of the way.
    const tidy = stage === 'thrown' || stage === 'tamed' ? smooth(after / 0.7) : 0;
    candles.draw(course.candles, ride.distance, dt, kit.reducedMotion, tidy, flare);
    moons.draw(course.moons, ride.distance, dt, tidy, grown * LIFT);
    scraps.step(dt, ride.speed);
  };

  const follow = (dt: number, quick: boolean): void => {
    // On an upright phone the view is narrow: stand further back, look wider, and keep nearer the rug.
    const upright = smooth((1.25 - camera.aspect) / 0.7);
    // A grown rug needs more room in the view.
    const back = stage === 'show' ? 0 : growth(ride.time) * 1.5;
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
      eye.set(ride.x * mix(0.86, 0.92, upright), mix(5, 5.9, upright) + ride.hop * 0.25 + back * 0.95, mix(7.4, 8.8, upright) + ride.windup * 0.3 + back);
      aim.set(ride.x * mix(0.82, 0.92, upright), mix(1.5, 1.2, upright) + ride.hop * 0.2, mix(-4, -3.4, upright));
    }
    const near = quick ? 1 : ease(stage === 'ride' ? 9 : 3.4, dt);
    camera.position.lerp(eye, near);
    lookAt.lerp(aim, near);
    shake *= 1 - ease(7, dt);
    const wide = mix(58, 72, upright);
    const fov = wide + (kit.reducedMotion ? 0 : (stage === 'ride' ? ride.level * 5 + stampede(ride.time) * 5 : 0) + ride.jerk * 3);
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
    if (falling) { sound.play('creak'); overlay.shout(falling > 1 ? 'DOMINOES!' : 'TIMBER!', 'hot'); }
    for (const candle of course.candles) {
      if (candle.falling > FALL_SECONDS && !candle.passed) {
        candle.passed = true;
        sound.play('thud');
        shake = 0.8;
        spot.set(candle.side * CANDLE_X * 0.25, 0.3, ride.distance - candle.at);
        scraps.burst(spot, candle.colour === 'green' ? [0x1fae4b, 0x7fe08a] : [0xe0263a, 0xff8a80], 20, 5, 0.2, false);
      }
    }
    if (course.struck(ride)) {
      ride.crash();
      ride.events.length = 0;
      happened('crash');
      thrownBy = 'candle';
      combo = 0;
      shake = 1.4;
      frozen = 0.09;
      blaze(0xff3020, 1);
      overlay.caption('BONK!', 'hot', 0.8);
    }

    sinceMoon += dt;
    if (sinceMoon > COMBO_SECONDS) combo = 0;
    if (combo === 0) sung = 0;
    const moon = course.grab(ride);
    if (moon) {
      grabbed += 1;
      combo = Math.min(COMBO_MAX, combo + 1);
      bestCombo = Math.max(bestCombo, combo);
      sinceMoon = 0;
      const worth = (moon.gold ? GOLD_POINTS : MOON_POINTS) * combo;
      const high = moon.y + growth(ride.time) * LIFT;
      award(worth, combo > 1 ? `+${worth} x${combo}` : `+${worth}`, moon.x, high + 0.5, 0.75 + combo * 0.12);
      blaze(moon.gold ? 0xffb52e : 0xfff0b0, 0.3 + combo * 0.08);
      rider.wear(moon.gold);
      sound.play(moon.gold ? 'gold' : 'moon', combo);
      scraps.burst(spot.set(moon.x, high, 0), PAPER, 12 + combo * 5, 4, 0.17, true);
      const streak = STREAK[combo];
      if (streak && combo > sung) overlay.shout(streak, 'gold');
      sung = combo;
    }
    escalate();
    course.furnish(ride);

    if (ride.off) { fallOff(); return; }
    if (ride.time >= ROUND_SECONDS) {
      stage = 'tamed';
      after = 0;
      points += LAST_POINTS;
      sound.play('win');
      overlay.caption('GOOD RUG!', 'gold', 0.9);
      blaze(0xffd070, 1);
      scraps.burst(spot.set(ride.x, 3, -1), PARTY, 130, 9, 0.2, true);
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
      title: RANKS[rankOf(total)].title,
      reason: won
        ? 'Thirty seconds on a wild rug. Everyone needs a lie down.'
        : `${thrownBy === 'candle' ? 'You met a candle.' : 'You got the floor.'} ${WINNERS[act]} got the rug.`,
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
    // The rank, in letters nobody can miss, before the end screen says it again.
    if (!named && after > 0.95) {
      named = true;
      overlay.caption(`${RANKS[rankOf(score())].title.toUpperCase()}!`, 'gold', 3);
      sound.play('rank');
    }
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
      crew.group.position.z -= gone;
    }
    sound.update(dt, ride.level, 0.1, 0, 0, 0);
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
    crew.home();
    mats.clear();
    pops.clear();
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
      after = 0; ended = false; mouseX = 0; mouseY = 0; shake = 0; thrownBy = 'pull';
      act = 0; counted = 4; rank = 0; sung = 0; named = false; frozen = 0; flare = 0; flash.intensity = 0;
      overlay.clear();
      readouts();
      pose(0.016, 1, 'haul', 0);
      follow(0, !fromShow || kit.reducedMotion);
      sound.play('start');
      overlay.caption(ACTS[0].caption, 'cream', 1.4);
    },
    update(elapsed, input) {
      const dt = frozen > 0 ? elapsed * 0.12 : elapsed;
      frozen -= elapsed;
      if (stage === 'ride') {
        step(dt, input);
        readouts();
      }
      // `step` may just have ended the round.
      if (stage === 'ride') {
        pose(dt, 1, 'haul', 0);
        sound.update(dt, ride.level, 0.5, clamp(ride.speed / 13, 0, 1), clamp(ride.lean, 0, 1), stampede(ride.time));
        advise(input.device);
        overlay.draw(dt, prompt);
      } else {
        wind(dt);
        overlay.draw(dt, null);
        if (after > (stage === 'tamed' ? 2.5 : 2.2)) finish();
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
        course.furnish(ride);
        pose(dt, 1, 'haul', 0);
        sound.update(dt, 0, 0.22, 0.25, 0, 0);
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
          act,
          pullers: 1 + crew.pulling,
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
