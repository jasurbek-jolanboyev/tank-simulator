// copytank/apsModule.js
// =========================================================================
// PORTABLE ANTI-DRONE (APS) MODULE — extracted from src/tank.js
// =========================================================================
// This file gives you the "sideModule": the 6-tube countermeasure launcher
// block used on T-14 (and on T-64B). It is self-contained: only `three` is
// required. Drop it into any three.js project.
//
// USAGE:
//   import { sideModule } from './apsModule.js';
//   const mod = sideModule();          // a THREE.Group
//   mod.position.set(x, y, z);
//   mod.rotation.y = ...;
//   parent.add(mod);
//   // mod.cylinders is an array of { meshes, used } — feed it to the drone
//   // system (see drones.js / APS_GUIDE.md).
//
// The module exposes `mod.cylinders`: 6 entries, each { meshes: Mesh[], used: bool }.
// `used` flips to true while firing and resets after CYL_COOLDOWN seconds.
// =========================================================================

import * as THREE from 'three';

/* ---------------- bo'yoq yuzasi (mayda notekislik) ---------------- */
function wearTexture(size = 512, repeat = 4) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  g.fillStyle = '#9a9a9a';
  g.fillRect(0, 0, size, size);

  for (let i = 0; i < 2400; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const r = 2 + Math.random() * 26;
    const v = Math.floor(110 + Math.random() * 90);
    const grd = g.createRadialGradient(x, y, 0, x, y, r);
    grd.addColorStop(0, `rgba(${v},${v},${v},0.45)`);
    grd.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grd;
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
  }

  g.strokeStyle = 'rgba(120,120,120,0.3)';
  g.lineWidth = 1;
  for (let i = 0; i < 160; i++) {
    const y = Math.random() * size;
    g.beginPath();
    g.moveTo(0, y);
    g.lineTo(size, y);
    g.stroke();
  }

  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat, repeat);
  t.anisotropy = 4;
  return t;
}

const wear = wearTexture();

const M = {
  armor: new THREE.MeshStandardMaterial({ color: 0x2e342c, roughness: 0.78, metalness: 0.15, roughnessMap: wear, bumpMap: wear, bumpScale: 0.015 }),
  armorMid: new THREE.MeshStandardMaterial({ color: 0x353f30, roughness: 0.72, metalness: 0.18, roughnessMap: wear, bumpMap: wear, bumpScale: 0.015 }),
  armorDark: new THREE.MeshStandardMaterial({ color: 0x202518, roughness: 0.8, metalness: 0.12, roughnessMap: wear, bumpMap: wear, bumpScale: 0.015 }),
  armorLight: new THREE.MeshStandardMaterial({ color: 0x404a3e, roughness: 0.68, metalness: 0.2, roughnessMap: wear, bumpMap: wear, bumpScale: 0.015 }),
  rubber: new THREE.MeshStandardMaterial({ color: 0x151714, roughness: 0.96, metalness: 0.02 }),
  track: new THREE.MeshStandardMaterial({ color: 0x282b28, roughness: 0.62, metalness: 0.75, roughnessMap: wear }),
  metal: new THREE.MeshStandardMaterial({ color: 0x959ba5, roughness: 0.38, metalness: 0.9 }),
  metalDark: new THREE.MeshStandardMaterial({ color: 0x484c46, roughness: 0.45, metalness: 0.75 }),
  gun: new THREE.MeshStandardMaterial({ color: 0x4a4d41, roughness: 0.45, metalness: 0.65 }),
  dark: new THREE.MeshStandardMaterial({ color: 0x0f1112, roughness: 0.78, metalness: 0.25 }),
  glass: new THREE.MeshStandardMaterial({ color: 0x081015, roughness: 0.08, metalness: 0.88, transmissive: 0.3 }),
  lens: new THREE.MeshStandardMaterial({ color: 0x121a1e, roughness: 0.12, metalness: 0.65 }),
  lamp: new THREE.MeshStandardMaterial({ color: 0xd6e4e0, emissive: 0xfff5c5, emissiveIntensity: 0.25, roughness: 0.12, metalness: 0.2 }),
  amber: new THREE.MeshStandardMaterial({ color: 0xffc857, emissive: 0xffa01a, emissiveIntensity: 1.8, roughness: 0.35, metalness: 0.08 }),
  red: new THREE.MeshStandardMaterial({ color: 0x52150e, emissive: 0xc01f0a, emissiveIntensity: 0.7, roughness: 0.35 }),
  hub: new THREE.MeshStandardMaterial({ color: 0x3d150a, roughness: 0.5, metalness: 0.32 }),
  radar: new THREE.MeshStandardMaterial({ color: 0x181c22, emissive: 0x2a3a50, emissiveIntensity: 0.5, roughness: 0.55, metalness: 0.35 }),
};

/* ---------------- geometriya yordamchilari ---------------- */
function add(parent, geo, mat, pos, rot) {
  const m = new THREE.Mesh(geo, mat);
  if (pos) m.position.set(pos[0], pos[1], pos[2]);
  if (rot) m.rotation.set(rot[0], rot[1], rot[2]);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}
function box(parent, w, h, d, mat, pos, rot) {
  return add(parent, new THREE.BoxGeometry(w, h, d), mat, pos, rot);
}
function tube(parent, radius, length, mat, pos, rot, seg = 16) {
  return add(parent, new THREE.CylinderGeometry(radius, radius, length, seg), mat, pos, rot);
}
function chamferShape(w, h, c) {
  const hw = w / 2, hh = h / 2;
  const s = new THREE.Shape();
  s.moveTo(-hw + c, -hh);
  s.lineTo(hw - c, -hh);
  s.lineTo(hw, -hh + c);
  s.lineTo(hw, hh - c);
  s.lineTo(hw - c, hh);
  s.lineTo(-hw + c, hh);
  s.lineTo(-hw, hh - c);
  s.lineTo(-hw, -hh + c);
  s.closePath();
  return s;
}
function chamferGeo(w, h, d, c = 0.03) {
  const b = Math.min(c * 0.5, 0.015);
  const geo = new THREE.ExtrudeGeometry(chamferShape(w, h, c), {
    depth: d, bevelEnabled: true, bevelSize: b, bevelThickness: b,
    bevelSegments: 1, steps: 1, curveSegments: 1,
  });
  geo.translate(0, 0, -d / 2);
  return geo;
}
function chamferBox(parent, w, h, d, c, mat, pos, rot) {
  return add(parent, chamferGeo(w, h, d, c), mat, pos, rot);
}
function bolt(parent, x, y, z, r = 0.018, h = 0.02) {
  return add(parent, new THREE.CylinderGeometry(r, r, h, 6), M.metalDark, [x, y, z], [Math.PI / 2, 0, 0]);
}

/* ================================================================== *
 *  Yon 6 katakli "Afganit" moduli (3-rasmdagi detall)
 *  Returns a THREE.Group with `.cylinders` = array of { meshes, used }.
 * ================================================================== */
export function sideModule() {
  const g = new THREE.Group();

  chamferBox(g, 0.82, 0.84, 0.28, 0.05, M.armorDark, [0, 0, 0.02]);
  chamferBox(g, 0.74, 0.76, 0.07, 0.03, M.armor, [0, 0, 0.17]);
  chamferBox(g, 0.66, 0.68, 0.03, 0.02, M.armorDark, [0, 0, 0.2]);

  const pitchX = 0.225;
  const pitchY = 0.245;
  const cylinders = [];
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 3; col++) {
      const x = (col - 1) * pitchX;
      const y = (row === 0 ? 1 : -1) * (pitchY / 2);
      const tubeMeshes = [];

      tubeMeshes.push(add(g, new THREE.CylinderGeometry(0.106, 0.112, 0.1, 8), M.metalDark, [x, y, 0.23], [Math.PI / 2, 0, Math.PI / 8]));
      tubeMeshes.push(add(g, new THREE.CylinderGeometry(0.086, 0.078, 0.16, 12), M.dark, [x, y, 0.25], [Math.PI / 2, 0, 0]));
      tubeMeshes.push(add(g, new THREE.CylinderGeometry(0.074, 0.078, 0.045, 12), M.metal, [x, y, 0.31], [Math.PI / 2, 0, 0]));
      tubeMeshes.push(add(g, new THREE.CylinderGeometry(0.048, 0.048, 0.045, 12), M.metalDark, [x, y, 0.336], [Math.PI / 2, 0, 0]));
      tubeMeshes.push(add(g, new THREE.CylinderGeometry(0.022, 0.022, 0.03, 10), M.dark, [x, y, 0.356], [Math.PI / 2, 0, 0]));

      cylinders.push({ meshes: tubeMeshes, used: false });
    }
  }

  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        box(g, 0.032, 0.016, 0.012, M.amber, [sx * (0.285 - i * 0.042), sy * 0.345, 0.202]);
      }
    }
  }

  const xs = -0.415;
  box(g, 0.016, 0.66, 0.075, M.armorDark, [xs, 0, 0.02], [0.62, 0, 0]);
  box(g, 0.016, 0.66, 0.075, M.armorDark, [xs, 0, 0.02], [-0.62, 0, 0]);

  box(g, 0.5, 0.05, 0.16, M.armorDark, [0, 0.435, 0.08]);
  box(g, 0.42, 0.04, 0.05, M.metalDark, [0, 0.46, 0.02]);

  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      bolt(g, sx * 0.34, sy * 0.36, 0.22, 0.016, 0.03);
    }
  }

  g.cylinders = cylinders;
  return g;
}

export default sideModule;