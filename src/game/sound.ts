// Everything heard: a barn dance that hurries as the round goes on, the rug on the boards, and each thing that happens.
import type { Kit } from '../platform/kit/types';
import type { ActNoise } from './tuning';

export type Noise = ActNoise | 'moon' | 'gold' | 'windup' | 'pull' | 'dodge' | 'hop' | 'land' | 'edge' | 'crash' | 'creak' | 'thud' | 'fall' | 'splat' | 'win' | 'save' | 'tick' | 'rank' | 'thump';

export interface Sound {
  /** herd: 0 to 1, the stampede. pace: 0 to 1 through the round. band: how loud the music is. rush: how fast the rug is sliding. panic: how near to falling. */
  update(dt: number, pace: number, band: number, rush: number, panic: number, herd: number): void;
  play(noise: Noise, step?: number): void;
}

const NOTE = (n: number): number => 196 * Math.pow(2, n / 12);
// Two bars of a tune of our own, in G: the picked line, and the bass under it. 99 is a rest.
const PICKED = [0, 4, 7, 12, 9, 7, 4, 7, 0, 4, 7, 14, 12, 9, 7, 4, 5, 9, 12, 17, 14, 12, 9, 5, 2, 6, 9, 14, 11, 9, 7, 99];
const BASS = [-24, -17, -24, -17, -19, -12, -22, -15];

export function createSound(kit: Kit): Sound {
  const { ctx, out } = kit.audio;
  const hiss = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const grains = hiss.getChannelData(0);
  for (let i = 0; i < grains.length; i += 1) grains[i] = Math.random() * 2 - 1;

  const squeeze = ctx.createDynamicsCompressor();
  squeeze.threshold.value = -16;
  squeeze.ratio.value = 5;
  squeeze.connect(out);
  const effects = ctx.createGain();
  effects.gain.value = 0.9;
  effects.connect(squeeze);
  const music = ctx.createGain();
  music.gain.value = 0;
  music.connect(squeeze);

  // The rug dragging over the boards, always there while it moves.
  const drag = ctx.createBufferSource();
  drag.buffer = hiss;
  drag.loop = true;
  const dragTone = ctx.createBiquadFilter();
  dragTone.type = 'bandpass';
  dragTone.frequency.value = 300;
  dragTone.Q.value = 0.8;
  const dragGain = ctx.createGain();
  dragGain.gain.value = 0;
  drag.connect(dragTone).connect(dragGain).connect(squeeze);
  drag.start();

  const tone = (shape: OscillatorType, from: number, to: number, seconds: number, loud: number, into: AudioNode, when = 0): void => {
    const at = Math.max(ctx.currentTime, when || ctx.currentTime);
    const voice = ctx.createOscillator();
    voice.type = shape;
    voice.frequency.setValueAtTime(from, at);
    if (to !== from) voice.frequency.exponentialRampToValueAtTime(Math.max(20, to), at + seconds);
    const level = ctx.createGain();
    level.gain.setValueAtTime(0.0001, at);
    level.gain.exponentialRampToValueAtTime(loud, at + 0.008);
    level.gain.exponentialRampToValueAtTime(0.0001, at + seconds);
    voice.connect(level).connect(into);
    voice.start(at);
    voice.stop(at + seconds + 0.02);
  };
  const puff = (from: number, to: number, seconds: number, loud: number, into: AudioNode, when = 0, sharp = 1): void => {
    const at = Math.max(ctx.currentTime, when || ctx.currentTime);
    const source = ctx.createBufferSource();
    source.buffer = hiss;
    const shape = ctx.createBiquadFilter();
    shape.type = 'bandpass';
    shape.Q.value = sharp;
    shape.frequency.setValueAtTime(from, at);
    shape.frequency.exponentialRampToValueAtTime(to, at + seconds);
    const level = ctx.createGain();
    level.gain.setValueAtTime(loud, at);
    level.gain.exponentialRampToValueAtTime(0.0001, at + seconds);
    source.connect(shape).connect(level).connect(into);
    source.start(at, Math.random() * 0.5);
    source.stop(at + seconds + 0.02);
  };
  /** A shout: a buzz through two mouth shapes, sliding from one vowel to another. */
  const shout = (pitch: number, end: number, seconds: number, loud: number, vowels: [number, number, number, number], when = 0): void => {
    const at = Math.max(ctx.currentTime, when || ctx.currentTime);
    const voice = ctx.createOscillator();
    voice.type = 'sawtooth';
    voice.frequency.setValueAtTime(pitch, at);
    voice.frequency.exponentialRampToValueAtTime(end, at + seconds);
    const level = ctx.createGain();
    level.gain.setValueAtTime(0.0001, at);
    level.gain.exponentialRampToValueAtTime(loud, at + 0.03);
    level.gain.setValueAtTime(loud, at + seconds * 0.6);
    level.gain.exponentialRampToValueAtTime(0.0001, at + seconds);
    for (let i = 0; i < 2; i += 1) {
      const mouth = ctx.createBiquadFilter();
      mouth.type = 'bandpass';
      mouth.Q.value = 7;
      mouth.frequency.setValueAtTime(vowels[i], at);
      mouth.frequency.linearRampToValueAtTime(vowels[i + 2], at + seconds);
      voice.connect(mouth).connect(level);
    }
    level.connect(effects);
    voice.start(at);
    voice.stop(at + seconds + 0.02);
  };

  let beat = 0;
  let stampeding = 0;
  let nextAt = 0;
  const strum = (at: number, gap: number, pace: number): void => {
    const step = beat % 32;
    const pick = PICKED[step];
    if (pick !== 99) {
      tone('triangle', NOTE(pick), NOTE(pick), 0.2, 0.2, music, at);
      tone('sawtooth', NOTE(pick) * 2.005, NOTE(pick) * 2, 0.07, 0.05, music, at);
    }
    if (step % 4 === 0) tone('triangle', NOTE(BASS[step / 4]), NOTE(BASS[step / 4]) * 0.98, gap * 2.6, 0.42, music, at);
    if (step % 4 === 2) puff(1800, 1200, 0.09, 0.32, music, at);
    if (step % 4 === 0) tone('sine', 120, 45, 0.12, 0.4, music, at);
    if (pace > 0.35) puff(7000, 6000, 0.03, 0.12, music, at);
    // The last stretch: a fiddle saws along on top.
    if (pace > 0.66 && pick !== 99) tone('sawtooth', NOTE(pick + 12), NOTE(pick + 12) * 1.01, gap * 0.9, 0.06, music, at);
    // Hooves, if a doormat has hooves.
    if (stampeding > 0.1) {
      tone('sine', 95 + (step % 3) * 18, 42, 0.09, 0.5 * stampeding, music, at);
      tone('sine', 85 + (step % 2) * 22, 40, 0.08, 0.36 * stampeding, music, at + gap * 0.5);
      puff(420, 160, 0.07, 0.3 * stampeding, music, at + gap * 0.25);
    }
    beat += 1;
  };

  return {
    update(dt, pace, band, rush, panic, herd) {
      stampeding = herd;
      const now = ctx.currentTime;
      const near = Math.min(1, dt * 6);
      music.gain.value += (band - music.gain.value) * near;
      dragGain.gain.value += (rush * 0.3 - dragGain.gain.value) * near;
      dragTone.frequency.value += (240 + rush * 420 + panic * 500 - dragTone.frequency.value) * near;
      const gap = 60 / (128 + pace * 62) / 2;
      if (nextAt < now) nextAt = now + 0.04;
      let guard = 0;
      while (nextAt < now + 0.13 && guard < 4) { strum(nextAt, gap, pace); nextAt += gap; guard += 1; }
    },
    play(noise, step = 0) {
      const now = ctx.currentTime;
      switch (noise) {
        case 'moon': case 'gold': {
          const lift = [0, 4, 7, 12, 16][Math.min(4, Math.max(0, step - 1))] + (noise === 'gold' ? 7 : 0);
          puff(3000, 6500, 0.12, 0.5, effects);
          tone('sine', NOTE(24 + lift), NOTE(24 + lift), 0.35, 0.3, effects);
          tone('triangle', NOTE(31 + lift), NOTE(31 + lift), 0.3, 0.16, effects, now + 0.06);
          if (noise === 'gold') tone('sine', NOTE(36 + lift), NOTE(36 + lift), 0.5, 0.2, effects, now + 0.12);
          break;
        }
        case 'windup': shout(150, 270, 0.4, 0.55, [400, 900, 520, 1500]); break;
        case 'pull':
          shout(290, 130, 0.32, 0.9, [800, 1300, 500, 900]);
          // Everybody on the braid joins in the shout.
          for (let i = 1; i < Math.min(4, step); i += 1) shout(290 * (0.62 + i * 0.27), 130 * (0.62 + i * 0.27), 0.34, 0.45, [800, 1300, 500, 900], now + i * 0.03);
          puff(500, 2600, 0.22, 0.8, effects);
          tone('sine', 170, 50, 0.2, 0.6, effects);
          break;
        case 'dodge': tone('square', NOTE(12), NOTE(24), 0.16, 0.12, effects); tone('sine', NOTE(19), NOTE(31), 0.25, 0.25, effects, now + 0.07); break;
        case 'hop':
          tone('sine', 150, 520, 0.24, 0.4, effects);
          // Yee, then haw.
          shout(330, 520, 0.2, 0.55, [300, 2300, 330, 2400]);
          shout(500, 260, 0.34, 0.6, [700, 1150, 620, 950], now + 0.2);
          break;
        case 'land': tone('sine', 130, 50, 0.14, 0.5, effects); puff(500, 200, 0.12, 0.45, effects); break;
        case 'edge': tone('triangle', 240, 90, 0.16, 0.5, effects); break;
        case 'crash':
          puff(900, 160, 0.4, 1.1, effects, 0, 0.6);
          tone('sine', 110, 34, 0.4, 0.9, effects);
          shout(420, 240, 0.35, 0.7, [800, 1200, 500, 900], now + 0.05);
          break;
        case 'creak': tone('sawtooth', 70, 190, 0.55, 0.12, effects); puff(400, 1300, 0.7, 0.3, effects, 0, 6); break;
        case 'thud': tone('sine', 90, 28, 0.55, 1, effects); puff(700, 120, 0.4, 0.8, effects, 0, 0.6); break;
        case 'fall': tone('sine', 1300, 180, 0.75, 0.32, effects); shout(520, 190, 0.7, 0.7, [800, 1300, 700, 1100]); break;
        case 'splat':
          tone('sine', 120, 36, 0.3, 0.9, effects);
          puff(1500, 250, 0.3, 0.9, effects);
          tone('sawtooth', NOTE(-5), NOTE(-6), 0.22, 0.2, effects, now + 0.25);
          tone('sawtooth', NOTE(-9), NOTE(-14), 0.6, 0.22, effects, now + 0.5);
          break;
        case 'win': [0, 4, 7, 12, 16, 19, 24].forEach((n, i) => tone('triangle', NOTE(n + 12), NOTE(n + 12), i === 6 ? 0.9 : 0.24, 0.32, effects, now + i * 0.085)); break;
        case 'join': tone('sine', 1500, 260, 0.45, 0.25, effects); shout(210, 420, 0.4, 0.6, [450, 900, 800, 1400], now + 0.1); break;
        case 'crowd':
          tone('sine', 1700, 220, 0.6, 0.25, effects);
          for (let i = 0; i < 4; i += 1) shout(170 + i * 70, 330 + i * 90, 0.55, 0.42, [450, 900, 850, 1500], now + 0.05 + i * 0.1);
          break;
        case 'grow':
          tone('sawtooth', 46, 170, 0.8, 0.4, effects);
          tone('sine', 60, 240, 0.8, 0.5, effects);
          puff(200, 1500, 0.8, 0.7, effects, 0, 0.7);
          break;
        case 'stampede':
          // A bugle of sorts, and then the floor.
          [0, 5, 9, 12, 9, 12].forEach((n, i) => tone('sawtooth', NOTE(n + 12), NOTE(n + 12), 0.13, 0.2, effects, now + i * 0.1));
          puff(90, 300, 1.2, 1, effects, 0, 0.6);
          break;
        case 'thump': tone('sine', 140, 40, 0.22, 0.7, effects); puff(600, 150, 0.16, 0.5, effects); break;
        case 'save': tone('sine', NOTE(7), NOTE(24), 0.3, 0.3, effects); tone('triangle', NOTE(28), NOTE(28), 0.22, 0.2, effects, now + 0.16); break;
        case 'tick': tone('square', NOTE(step === 1 ? 24 : 12), NOTE(step === 1 ? 24 : 12), 0.14, 0.16, effects); break;
        case 'rank': [12, 16, 19].forEach((n, i) => tone('triangle', NOTE(n + 12), NOTE(n + 12), 0.16, 0.2, effects, now + i * 0.07)); break;
        case 'start': shout(300, 480, 0.24, 0.5, [300, 2300, 330, 2400]); puff(400, 2400, 0.25, 0.6, effects); break;
      }
    },
  };
}
