// Every picture in the game, drawn on canvases as it loads.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';

type Pen = CanvasRenderingContext2D;

function draw(kit: Kit, width: number, height: number, paint: (pen: Pen) => void, colour = true, repeat = false): THREE.CanvasTexture {
  const canvas = kit.canvas2d(width, height);
  const pen = canvas.getContext('2d');
  if (pen) paint(pen);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = colour ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  texture.anisotropy = 8;
  if (repeat) { texture.wrapS = THREE.RepeatWrapping; texture.wrapT = THREE.RepeatWrapping; }
  return texture;
}

function speckle(pen: Pen, width: number, height: number, count: number, low: number, high: number, alpha: number, long = 1): void {
  for (let i = 0; i < count; i += 1) {
    const shade = Math.floor(low + Math.random() * (high - low));
    pen.fillStyle = `rgba(${shade},${shade},${shade},${alpha})`;
    pen.fillRect(Math.random() * width, Math.random() * height, long * (0.5 + Math.random()), 1 + Math.random());
  }
}

/** Two by two floor tiles of inlaid wood, honey and cream, each with four boards and a dark diamond. */
export function parquet(kit: Kit): THREE.CanvasTexture {
  return draw(kit, 512, 512, (pen) => {
    for (let tile = 0; tile < 4; tile += 1) {
      const x = (tile % 2) * 256;
      const y = Math.floor(tile / 2) * 256;
      const pale = tile === 0 || tile === 3;
      for (let board = 0; board < 4; board += 1) {
        const light = (pale ? 62 : 38) + ((board * 7 + tile * 3) % 5) * 1.6;
        pen.fillStyle = `hsl(${pale ? 35 : 22}, ${pale ? 58 : 58}%, ${light}%)`;
        if (pale) pen.fillRect(x + board * 64, y, 64, 256); else pen.fillRect(x, y + board * 64, 256, 64);
        pen.fillStyle = 'rgba(50, 22, 12, .5)';
        if (pale) pen.fillRect(x + board * 64, y, 2, 256); else pen.fillRect(x, y + board * 64, 256, 2);
      }
      for (let i = 0; i < 90; i += 1) {
        pen.fillStyle = `rgba(70, 30, 10, ${0.04 + Math.random() * 0.09})`;
        if (pale) pen.fillRect(x + Math.random() * 254, y + Math.random() * 200, 1.4, 56); else pen.fillRect(x + Math.random() * 200, y + Math.random() * 254, 56, 1.4);
      }
    }
    pen.fillStyle = '#5a2740';
    for (const [x, y] of [[0, 0], [256, 256], [512, 0], [0, 512], [512, 512], [256, 0], [0, 256], [512, 256], [256, 512]]) {
      pen.beginPath();
      pen.moveTo(x, y - 34); pen.lineTo(x + 34, y); pen.lineTo(x, y + 34); pen.lineTo(x - 34, y);
      pen.fill();
    }
  }, true, true);
}

/** Woven threads, as relief: for the rug and for everybody's clothes. */
export function weave(kit: Kit): THREE.CanvasTexture {
  return draw(kit, 128, 128, (pen) => {
    pen.fillStyle = '#777';
    pen.fillRect(0, 0, 128, 128);
    for (let y = 0; y < 16; y += 1) for (let x = 0; x < 16; x += 1) {
      const over = (x + y) % 2 === 0;
      pen.fillStyle = over ? '#d8d8d8' : '#3c3c3c';
      if (over) pen.fillRect(x * 8, y * 8 + 1, 8, 6); else pen.fillRect(x * 8 + 1, y * 8, 6, 8);
    }
  }, false, true);
}

/** Soft mottling, as relief: plaster, wax, leather, paper. */
export function mottle(kit: Kit): THREE.CanvasTexture {
  return draw(kit, 256, 256, (pen) => {
    pen.fillStyle = '#808080';
    pen.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 240; i += 1) {
      const x = Math.random() * 256, y = Math.random() * 256, size = 6 + Math.random() * 26;
      const shade = Math.random() < 0.5 ? 60 : 200;
      const fade = pen.createRadialGradient(x, y, 0, x, y, size);
      fade.addColorStop(0, `rgba(${shade},${shade},${shade},.22)`);
      fade.addColorStop(1, `rgba(${shade},${shade},${shade},0)`);
      pen.fillStyle = fade;
      pen.fillRect(x - size, y - size, size * 2, size * 2);
    }
    speckle(pen, 256, 256, 2600, 40, 220, 0.14);
  }, false, true);
}

/** The rug, front edge at the top: a border of teeth, a medallion, and a pair of cross eyes at the front. */
export function rugPattern(kit: Kit): THREE.CanvasTexture {
  return draw(kit, 512, 800, (pen) => {
    const navy = '#2433a6', cream = '#fff0cf', gold = '#ffb52e', coral = '#ff6a55', dark = '#141a5c';
    pen.fillStyle = dark; pen.fillRect(0, 0, 512, 800);
    pen.fillStyle = cream; pen.fillRect(16, 16, 480, 768);
    pen.fillStyle = coral;
    for (let y = 16; y < 784; y += 32) {
      pen.beginPath(); pen.moveTo(16, y); pen.lineTo(52, y + 16); pen.lineTo(16, y + 32); pen.fill();
      pen.beginPath(); pen.moveTo(496, y); pen.lineTo(460, y + 16); pen.lineTo(496, y + 32); pen.fill();
    }
    for (let x = 16; x < 496; x += 32) {
      pen.beginPath(); pen.moveTo(x, 16); pen.lineTo(x + 16, 48); pen.lineTo(x + 32, 16); pen.fill();
      pen.beginPath(); pen.moveTo(x, 784); pen.lineTo(x + 16, 752); pen.lineTo(x + 32, 784); pen.fill();
    }
    pen.fillStyle = gold; pen.fillRect(58, 56, 396, 688);
    pen.fillStyle = navy; pen.fillRect(68, 66, 376, 668);
    const lozenge = (x: number, y: number, w: number, h: number, fill: string) => {
      pen.fillStyle = fill;
      pen.beginPath(); pen.moveTo(x, y - h); pen.lineTo(x + w, y); pen.lineTo(x, y + h); pen.lineTo(x - w, y); pen.fill();
    };
    lozenge(256, 470, 172, 220, gold); lozenge(256, 470, 152, 196, coral);
    lozenge(256, 470, 116, 150, cream); lozenge(256, 470, 84, 108, navy); lozenge(256, 470, 40, 52, gold);
    for (const x of [112, 400]) for (const y of [316, 610]) { lozenge(x, y, 30, 38, cream); lozenge(x, y, 15, 19, coral); }
    for (const way of [-1, 1]) {
      const x = 256 + way * 92;
      pen.fillStyle = cream; pen.beginPath(); pen.ellipse(x, 176, 66, 58, 0, 0, Math.PI * 2); pen.fill();
      pen.fillStyle = dark; pen.beginPath(); pen.arc(x - way * 20, 188, 26, 0, Math.PI * 2); pen.fill();
      pen.fillStyle = cream; pen.beginPath(); pen.arc(x - way * 26, 178, 8, 0, Math.PI * 2); pen.fill();
      pen.strokeStyle = coral; pen.lineWidth = 26; pen.lineCap = 'round';
      pen.beginPath(); pen.moveTo(x + way * 66, 92); pen.lineTo(x - way * 50, 134); pen.stroke();
    }
    // The game's name, woven into the back edge, where the camera rides.
    pen.fillStyle = gold; pen.fillRect(58, 648, 396, 96);
    pen.textAlign = 'center'; pen.textBaseline = 'middle';
    pen.fillStyle = dark; pen.font = '800 78px Rubik, system-ui, sans-serif'; pen.fillText('RUG RODEO', 256, 700, 378);
    speckle(pen, 512, 800, 9000, 0, 255, 0.07, 4);
  });
}

/** A checked cowboy shirt. */
export function gingham(kit: Kit): THREE.CanvasTexture {
  return draw(kit, 128, 128, (pen) => {
    pen.fillStyle = '#fff6e4'; pen.fillRect(0, 0, 128, 128);
    pen.fillStyle = 'rgba(255, 128, 20, .62)';
    for (let i = 0; i < 4; i += 1) { pen.fillRect(i * 32, 0, 16, 128); pen.fillRect(0, i * 32, 128, 16); }
  }, true, true);
}

/** The name badge. It is the only name they gave. */
export function badge(kit: Kit): THREE.CanvasTexture {
  return draw(kit, 512, 192, (pen) => {
    pen.fillStyle = '#ffffff'; pen.fillRect(0, 0, 512, 192);
    pen.fillStyle = '#d5243c'; pen.fillRect(0, 0, 512, 58);
    pen.textAlign = 'center'; pen.textBaseline = 'middle';
    pen.fillStyle = '#ffffff'; pen.font = '700 34px Rubik, system-ui, sans-serif'; pen.fillText('HELLO I AM', 256, 31);
    pen.fillStyle = '#1c1420'; pen.font = '800 84px Rubik, system-ui, sans-serif'; pen.fillText('SOMEONE', 256, 128, 470);
  });
}

/** A name to float over a head. */
export function nameTag(kit: Kit, name: string): THREE.CanvasTexture {
  return draw(kit, 512, 128, (pen) => {
    pen.textAlign = 'center'; pen.textBaseline = 'middle'; pen.lineJoin = 'round';
    pen.font = '800 84px Rubik, system-ui, sans-serif';
    pen.lineWidth = 22; pen.strokeStyle = '#2a1030'; pen.strokeText(name, 256, 66, 480);
    pen.fillStyle = '#ffffff'; pen.fillText(name, 256, 66, 480);
  });
}

/** Cut paper with a sleepy face, for the moons. */
export function moonFace(kit: Kit, gold: boolean): THREE.CanvasTexture {
  return draw(kit, 256, 256, (pen) => {
    pen.fillStyle = gold ? '#ffb01f' : '#ffe7a0'; pen.fillRect(0, 0, 256, 256);
    speckle(pen, 256, 256, 1500, 90, 255, 0.12, 5);
    pen.strokeStyle = '#4a2a55'; pen.lineCap = 'round'; pen.lineWidth = 9;
    pen.beginPath(); pen.arc(82, 112, 17, 0.15, Math.PI - 0.15); pen.stroke();
    pen.beginPath(); pen.arc(92, 160, 24, 0.5, Math.PI - 0.9); pen.stroke();
    pen.fillStyle = 'rgba(255, 90, 90, .5)'; pen.beginPath(); pen.arc(54, 150, 15, 0, Math.PI * 2); pen.fill();
  });
}

/** Plum wallpaper with a pale trellis. */
export function wallpaper(kit: Kit): THREE.CanvasTexture {
  return draw(kit, 256, 256, (pen) => {
    pen.fillStyle = '#6a2f63'; pen.fillRect(0, 0, 256, 256);
    pen.strokeStyle = 'rgba(255, 205, 150, .32)'; pen.lineWidth = 5;
    for (let i = -256; i <= 512; i += 128) {
      pen.beginPath(); pen.moveTo(i, 0); pen.lineTo(i + 256, 256); pen.stroke();
      pen.beginPath(); pen.moveTo(i + 256, 0); pen.lineTo(i, 256); pen.stroke();
    }
    pen.fillStyle = 'rgba(255, 205, 150, .5)';
    for (const [x, y] of [[0, 0], [128, 0], [256, 0], [64, 64], [192, 64], [0, 128], [128, 128], [256, 128], [64, 192], [192, 192], [0, 256], [128, 256], [256, 256]]) {
      pen.beginPath(); pen.arc(x, y, 11, 0, Math.PI * 2); pen.fill();
    }
    speckle(pen, 256, 256, 2200, 0, 255, 0.05, 3);
  }, true, true);
}

/** A round patch that fades to nothing, for the glow about a flame. */
export function glow(kit: Kit): THREE.CanvasTexture {
  return draw(kit, 128, 128, (pen) => {
    const fade = pen.createRadialGradient(64, 64, 0, 64, 64, 64);
    fade.addColorStop(0, 'rgba(255,255,255,1)');
    fade.addColorStop(0.25, 'rgba(255,255,255,.4)');
    fade.addColorStop(1, 'rgba(255,255,255,0)');
    pen.fillStyle = fade; pen.fillRect(0, 0, 128, 128);
  });
}

/** The banner over the ballroom: the game's name on a circus cloth. */
export function bannerCloth(kit: Kit): THREE.CanvasTexture {
  return draw(kit, 1024, 288, (pen) => {
    pen.fillStyle = '#d5243c'; pen.fillRect(0, 0, 1024, 288);
    pen.fillStyle = '#ffc53d'; pen.fillRect(14, 14, 996, 260);
    pen.fillStyle = '#fff0cf'; pen.fillRect(26, 26, 972, 236);
    pen.textAlign = 'center'; pen.textBaseline = 'middle'; pen.lineJoin = 'round';
    pen.font = '800 168px Rubik, system-ui, sans-serif';
    pen.lineWidth = 26; pen.strokeStyle = '#2a1030'; pen.strokeText('RUG RODEO', 512, 154, 890);
    pen.fillStyle = '#ff5138'; pen.fillText('RUG RODEO', 512, 154, 890);
    pen.fillStyle = '#2433a6';
    for (const x of [58, 966]) for (const y of [62, 144, 226]) { pen.beginPath(); pen.moveTo(x, y - 20); pen.lineTo(x + 15, y); pen.lineTo(x, y + 20); pen.lineTo(x - 15, y); pen.fill(); }
    speckle(pen, 1024, 288, 5000, 0, 255, 0.05, 4);
  });
}

/** A doormat that says what doormats say. */
export function welcomeMat(kit: Kit): THREE.CanvasTexture {
  return draw(kit, 256, 384, (pen) => {
    pen.fillStyle = '#b5792f'; pen.fillRect(0, 0, 256, 384);
    speckle(pen, 256, 384, 5000, 30, 255, 0.16, 4);
    pen.strokeStyle = '#3a1a18'; pen.lineWidth = 12; pen.strokeRect(16, 16, 224, 352);
    pen.textAlign = 'center'; pen.textBaseline = 'middle';
    pen.fillStyle = '#3a1a18'; pen.font = '800 60px Rubik, system-ui, sans-serif'; pen.fillText('WELCOME', 256 / 2, 290, 196);
    // Two eyes at the front, wide open: it does not know where it is going either.
    for (const x of [84, 172]) {
      pen.fillStyle = '#fff6e4'; pen.beginPath(); pen.arc(x, 104, 36, 0, Math.PI * 2); pen.fill();
      pen.fillStyle = '#3a1a18'; pen.beginPath(); pen.arc(x, 92, 15, 0, Math.PI * 2); pen.fill();
    }
  });
}
