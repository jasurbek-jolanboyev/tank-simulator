import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

/* ================================================================== *
 *  T-14 "Armata" — batafsil protsedural model
 *  Old tomon +Z, o'lchovlar metrda (korpus ~8 m, kenglik ~3.4 m)
 * ================================================================== */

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
  armor: new THREE.MeshStandardMaterial({
    color: 0x2e342c,
    roughness: 0.78,
    metalness: 0.15,
    roughnessMap: wear,
    bumpMap: wear,
    bumpScale: 0.015,
  }),
  armorMid: new THREE.MeshStandardMaterial({
    color: 0x353f30,
    roughness: 0.72,
    metalness: 0.18,
    roughnessMap: wear,
    bumpMap: wear,
    bumpScale: 0.015,
  }),
  armorDark: new THREE.MeshStandardMaterial({
    color: 0x202518,
    roughness: 0.8, 
    metalness: 0.12,
    roughnessMap: wear,
    bumpMap: wear,
    bumpScale: 0.015,
  }),
  armorLight: new THREE.MeshStandardMaterial({
    color: 0x404a3e,
    roughness: 0.68,
    metalness: 0.2,
    roughnessMap: wear,
    bumpMap: wear,
    bumpScale: 0.015,
  }),
  rubber: new THREE.MeshStandardMaterial({ color: 0x151714, roughness: 0.96, metalness: 0.02 }),
  track: new THREE.MeshStandardMaterial({ color: 0x282b28, roughness: 0.62, metalness: 0.75, roughnessMap: wear }),
  metal: new THREE.MeshStandardMaterial({ color: 0x959ba5, roughness: 0.38, metalness: 0.9 }) ,
  metalDark: new THREE.MeshStandardMaterial({ color: 0x484c46, roughness: 0.45, metalness: 0.75 }),
  gun: new THREE.MeshStandardMaterial({ color: 0x4a4d41, roughness: 0.45, metalness: 0.65 }),
  dark: new THREE.MeshStandardMaterial({ color: 0x0f1112, roughness: 0.78, metalness: 0.25 }),
  glass: new THREE.MeshStandardMaterial({
    color: 0x081015,
    roughness: 0.08,
    metalness: 0.88,
    transmissive: 0.3,
  }),
  lens: new THREE.MeshStandardMaterial({ color: 0x121a1e, roughness: 0.12, metalness: 0.65 }),
  lamp: new THREE.MeshStandardMaterial({
    color: 0xd6e4e0,
    emissive: 0xfff5c5,
    emissiveIntensity: 0.25,
    roughness: 0.12,
    metalness: 0.2,
  }),
  amber: new THREE.MeshStandardMaterial({
    color: 0xffc857,
    emissive: 0xffa01a,
    emissiveIntensity: 1.8,
    roughness: 0.35,
    metalness: 0.08,
  }),
  red: new THREE.MeshStandardMaterial({
    color: 0x52150e,
    emissive: 0xc01f0a,
    emissiveIntensity: 0.7,
    roughness: 0.35,
  }),
  hub: new THREE.MeshStandardMaterial({ color: 0x3d150a, roughness: 0.5, metalness: 0.32 }),
  radar: new THREE.MeshStandardMaterial({
    color: 0x181c22,
    emissive: 0x2a3a50,
    emissiveIntensity: 0.5,
    roughness: 0.55,
    metalness: 0.35,
  }),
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

/** (z,y) kesim bo'yicha qalinligi `width` bo'lgan hajm. */
function profile(points, width, bevel = 0.03) {
  const shape = new THREE.Shape(points.map((p) => new THREE.Vector2(p[0], p[1])));
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: width,
    bevelEnabled: true,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 2,
    steps: 1,
    curveSegments: 2,
  });
  geo.rotateY(-Math.PI / 2);
  geo.translate(width / 2, 0, 0);
  return geo;
}

/** Faseta (qirralari qirqilgan) quti — zirh plitalari uchun. */
function chamferShape(w, h, c) {
  const hw = w / 2;
  const hh = h / 2;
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
    depth: d,
    bevelEnabled: true,
    bevelSize: b,
    bevelThickness: b,
    bevelSegments: 1,
    steps: 1,
    curveSegments: 1,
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

/* tırtıl zvenosi: tovon + ikki tish + o'rta tish + yon quloqlar */
let shoeGeoCache = null;
function trackShoeGeo() {
  if (shoeGeoCache) return shoeGeoCache;
  const parts = [new THREE.BoxGeometry(0.5, 0.07, 0.24)];
  for (const z of [-0.07, 0.07]) {
    const g = new THREE.BoxGeometry(0.36, 0.05, 0.055);
    g.translate(0, -0.058, z);
    parts.push(g);
  }
  const horn = new THREE.BoxGeometry(0.11, 0.09, 0.13);
  horn.translate(0, 0.075, 0);
  parts.push(horn);
  for (const x of [-0.2, 0.2]) {
    const lug = new THREE.BoxGeometry(0.07, 0.13, 0.11);
    lug.translate(x, 0.01, 0.03);
    parts.push(lug);
  }
  shoeGeoCache = mergeGeometries(parts, false);
  return shoeGeoCache;
}

/* perchinlar qatori — yuzani "zavod" ko'rinishiga keltiradi */
function rivetRow(parent, axis, fixed, from, to, step, r = 0.015, mat = M.metalDark) {
  const geo = new THREE.CylinderGeometry(r, r, 0.022, 6);
  for (let t = from; t <= to + 1e-6; t += step) {
    if (axis === 'x') add(parent, geo, mat, [t, fixed[0], fixed[1]], [0, 0, Math.PI / 2]);
    else if (axis === 'y') add(parent, geo, mat, [fixed[0], t, fixed[1]], [0, 0, 0]);
    else add(parent, geo, mat, [fixed[0], fixed[1], t], [Math.PI / 2, 0, 0]);
  }
}

/* tutqich / skoba */
function handle(parent, x, y, z, len = 0.28, axis = 'z') {
  const g = new THREE.TorusGeometry(len / 2, 0.014, 6, 10, Math.PI);
  const m = new THREE.Mesh(g, M.metalDark);
  m.castShadow = true;
  m.position.set(x, y, z);
  if (axis === 'z') m.rotation.set(0, Math.PI / 2, 0);
  else if (axis === 'x') m.rotation.set(Math.PI / 2, 0, 0);
  parent.add(m);
  return m;
}

/* ---------------- tırtıl yo'li (z,y tekisligi) ---------------- */

const TRACK_R = 0.6;
const TRACK_STRAIGHT = 6.2;
const TRACK_LEN = 2 * TRACK_STRAIGHT + 2 * Math.PI * TRACK_R;
const TRACK_LINKS = 96;
const TRACK_Y = 0.62;

function trackPoint(s) {
  const L = TRACK_STRAIGHT;
  const arc = Math.PI * TRACK_R;
  if (s < L) return { z: -L / 2 + s, y: -TRACK_R, ang: 0 };
  if (s < L + arc) {
    const a = -Math.PI / 2 + (s - L) / TRACK_R;
    return {
      z: L / 2 + TRACK_R * Math.cos(a),
      y: TRACK_R * Math.sin(a),
      ang: -Math.atan2(Math.cos(a), -Math.sin(a)),
    };
  }
  if (s < 2 * L + arc) {
    return { z: L / 2 - (s - L - arc), y: TRACK_R, ang: Math.PI };
  }
  const a = Math.PI / 2 + (s - 2 * L - arc) / TRACK_R;
  return {
    z: -L / 2 + TRACK_R * Math.cos(a),
    y: TRACK_R * Math.sin(a),
    ang: -Math.atan2(Math.cos(a), -Math.sin(a)),
  };
}

/* ================================================================== *
 *  Yon 6 katakli "Afganit" moduli (3-rasmdagi detall)
 * ================================================================== */

export function sideModule() {
  const g = new THREE.Group();

  // asosiy korpus
  chamferBox(g, 0.82, 0.84, 0.28, 0.05, M.armorDark, [0, 0, 0.02]);
  // ramka / old panel
  chamferBox(g, 0.74, 0.76, 0.07, 0.03, M.armor, [0, 0, 0.17]);
  // ichki chuqurcha
  chamferBox(g, 0.66, 0.68, 0.03, 0.02, M.armorDark, [0, 0, 0.2]);

  // 6 ta naycha (2 qator x 3 ustun) — har biri alohida kuzatiladi (countermeasure uchun)
  const pitchX = 0.225;
  const pitchY = 0.245;
  const cylinders = [];
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 3; col++) {
      const x = (col - 1) * pitchX;
      const y = (row === 0 ? 1 : -1) * (pitchY / 2);
      const base = M.metalDark;
      const tubeMeshes = [];

      // sakkiz qirrali tashqi halqa
      tubeMeshes.push(add(g, new THREE.CylinderGeometry(0.106, 0.112, 0.1, 8), base, [x, y, 0.23], [Math.PI / 2, 0, Math.PI / 8]));
      // ichki qora konus
      tubeMeshes.push(add(g, new THREE.CylinderGeometry(0.086, 0.078, 0.16, 12), M.dark, [x, y, 0.25], [Math.PI / 2, 0, 0]));
      // yorug' halqa
      tubeMeshes.push(add(g, new THREE.CylinderGeometry(0.074, 0.078, 0.045, 12), M.metal, [x, y, 0.31], [Math.PI / 2, 0, 0]));
      // markaziy qopqoq
      tubeMeshes.push(add(g, new THREE.CylinderGeometry(0.048, 0.048, 0.045, 12), M.metalDark, [x, y, 0.336], [Math.PI / 2, 0, 0]));
      tubeMeshes.push(add(g, new THREE.CylinderGeometry(0.022, 0.022, 0.03, 10), M.dark, [x, y, 0.356], [Math.PI / 2, 0, 0]));

      cylinders.push({ meshes: tubeMeshes, used: false });
    }
  }

  // sariq indikator chiziqlari (4 burchakda 3 donadan)
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        box(
          g,
          0.032,
          0.016,
          0.012,
          M.amber,
          [sx * (0.285 - i * 0.042), sy * 0.345, 0.202]
        );
      }
    }
  }

  // yon tomondagi X mustahkamlovchi panel (orqa chetida)
  const xs = -0.415;
  box(g, 0.016, 0.66, 0.075, M.armorDark, [xs, 0, 0.02], [0.62, 0, 0]);
  box(g, 0.016, 0.66, 0.075, M.armorDark, [xs, 0, 0.02], [-0.62, 0, 0]);

  // yuqori tutqich / qavs
  box(g, 0.5, 0.05, 0.16, M.armorDark, [0, 0.435, 0.08]);
  box(g, 0.42, 0.04, 0.05, M.metalDark, [0, 0.46, 0.02]);

  // burchak boltlari
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      bolt(g, sx * 0.34, sy * 0.36, 0.22, 0.016, 0.03);
    }
  }

  g.cylinders = cylinders;
  return g;
}

/* ---------------- yon tutun granatasi bloki ---------------- */

function smokeBank(parent, count = 4) {
  const g = new THREE.Group();
  for (let i = 0; i < count; i++) {
    tube(g, 0.058, 0.26, M.dark, [0, 0, 0.12 + i * 0.0], [Math.PI / 2, 0, 0], 10);
  }
  parent.add(g);
  return g;
}

/* ================================================================== *
 *  Tank
 * ================================================================== */

export function createTank(options = {}) {
  const wheeled = !!options.wheels; // BTR varianti: tırtıl o'rniga 8 ta balon
  const group = new THREE.Group();
  const hull = new THREE.Group();
  group.add(hull);
  const apsModules = [];

  const spin = [];
  const tracks = [];

  /* ---------------- korpus ---------------- */

  add(
    hull,
    profile(
      [
        [-3.95, 0.56],
        [2.75, 0.56],
        [3.92, 1.0],
        [3.82, 1.44],
        [2.55, 1.86],
        [-1.05, 1.96],
        [-3.5, 1.95],
        [-3.95, 1.76],
        [-3.95, 0.56],
      ],
      2.44,
      0.04
    ),
    M.armor
  );

  // oldingi ustki zirh plitasi (glacis) + ERA bloklari
  const glacisA = Math.atan2(0.44, 1.3);
  box(hull, 2.32, 0.09, 1.36, M.armorMid, [0, 1.512, 3.2], [glacisA, 0, 0]);
  for (let r = 0; r < 2; r++) {
    const t = 0.24 + r * 0.42;
    const z = 3.85 - t * 1.3;
    const y = 1.43 + t * 0.44;
    for (let c = 0; c < 4; c++) {
      const x = -0.87 + c * 0.58;
      chamferBox(hull, 0.52, 0.34, 0.07, 0.02, M.armor, [x, y + 0.045, z], [glacisA, 0, 0]);
    }
  }
  // pastki old plita va bufer
  box(hull, 2.5, 0.24, 0.34, M.armorDark, [0, 0.86, 3.62], [-0.45, 0, 0]);
  box(hull, 2.4, 0.2, 0.3, M.armorDark, [0, 0.66, 3.55]);
  // tortish ilgaklari
  for (const x of [-1.02, 1.02]) {
    box(hull, 0.16, 0.22, 0.5, M.metalDark, [x, 0.8, 3.68], [-0.35, 0, 0]);
    add(hull, new THREE.TorusGeometry(0.09, 0.035, 8, 14), M.metal, [x, 0.72, 3.95], [0, 0, 0]);
  }

  // old faralari (chuqurchaga o'rnatilgan, metall gardish bilan)
  for (const x of [-1.0, 1.0]) {
    chamferBox(hull, 0.44, 0.34, 0.2, 0.04, M.armorDark, [x, 1.3, 3.6], [-0.16, 0, 0]);
    add(hull, new THREE.CylinderGeometry(0.13, 0.14, 0.16, 18), M.metalDark, [x, 1.3, 3.72], [Math.PI / 2, 0, 0]);
    add(hull, new THREE.CylinderGeometry(0.104, 0.104, 0.06, 18), M.lamp, [x, 1.3, 3.8], [Math.PI / 2, 0, 0]);
    // gardish brasketi
    box(hull, 0.5, 0.05, 0.24, M.armorDark, [x, 1.48, 3.6], [-0.2, 0, 0]);
    // kichik marker chiroq
    box(hull, 0.16, 0.07, 0.06, M.amber, [x * 1.16, 1.2, 3.6]);
  }

  // haydovchi periskoplari
  box(hull, 0.9, 0.06, 0.5, M.armorLight, [0, 1.9, 1.5], [0.05, 0, 0]);
  for (let i = 0; i < 3; i++) {
    box(hull, 0.16, 0.1, 0.12, M.glass, [-0.26 + i * 0.26, 1.94, 1.62]);
    box(hull, 0.2, 0.03, 0.16, M.armorDark, [-0.26 + i * 0.26, 2.0, 1.6], [-0.3, 0, 0]);
  }

  // korpus yon tomoni (sponson) plitalari
  for (const side of [-1, 1]) {
    box(hull, 0.1, 0.5, 6.6, M.armorMid, [side * 1.24, 1.62, -0.15]);
    for (let i = 0; i < 5; i++) {
      box(hull, 0.06, 0.4, 1.1, M.armor, [side * 1.3, 1.66, 2.2 - i * 1.3]);
      box(hull, 0.02, 0.26, 0.9, M.armorDark, [side * 1.33, 1.66, 2.2 - i * 1.3]);
    }
  }

  // yon qanotcha + yubka (skirt)
  for (const side of [-1, 1]) {
    box(hull, 0.8, 0.08, 7.3, M.armorDark, [side * 1.2, 1.6, -0.1]);
    box(hull, 0.07, 0.96, 6.9, M.armor, [side * 1.27, 1.08, -0.1]);
    box(hull, 0.12, 0.08, 6.9, M.armorDark, [side * 1.27, 0.62, -0.1]);
    // yubka panellari
    for (let i = 0; i < 4; i++) {
      box(hull, 0.04, 0.86, 1.5, M.armorMid, [side * 1.3, 1.08, 2.4 - i * 1.6]);
    }
    // old / orqa loyqalik to'siqlari
    box(hull, 0.76, 0.42, 0.06, M.armorDark, [side * 1.2, 0.86, 3.62], [0, 0, 0]);
    box(hull, 0.76, 0.5, 0.06, M.armorDark, [side * 1.2, 0.92, -3.62]);
  }

  /* ---------------- yon to'rtburchak ko'p naychali bloklar ---------------- */

  for (const side of [-1, 1]) {
    for (const z of [1.75, -0.95]) {
      const lb = sideModule();
      lb.position.set(side * 1.52, 1.28, z);
      lb.rotation.y = side * (Math.PI / 2);
      hull.add(lb);
      // mahkamlash kronshteyni
      box(hull, 0.16, 0.52, 0.62, M.armorDark, [side * 1.33, 1.28, z]);
      apsModules.push({ group: lb, cylinders: lb.cylinders, side: side < 0 ? 'left' : 'right' });
    }
  }

  // oldingi portlovchi qism (portlovchiqism.png) — 6 naychali, dronlarga qarshi
  {
    const fm = sideModule();
    fm.position.set(0, 1.28, 3.85);
    fm.rotation.y = 0;
    hull.add(fm);
    box(hull, 0.95, 0.1, 0.22, M.armorDark, [0, 0.85, 3.78]);
    apsModules.push({ group: fm, cylinders: fm.cylinders, side: 'front' });
  }

  // orqa portlovchi qismlar — 2 ta (orqaga qaragan)
  for (const side of [-1, 1]) {
    const rb = sideModule();
    rb.position.set(side * 0.95, 1.28, -3.85);
    rb.rotation.y = Math.PI; // +Z -> -Z (orqa)
    hull.add(rb);
    box(hull, 0.62, 0.1, 0.22, M.armorDark, [side * 0.95, 0.85, -3.78]);
    apsModules.push({ group: rb, cylinders: rb.cylinders, side: 'rear' });
  }
  // markaziy tirqish va pastdagi indikator paneli
  box(hull, 0.12, 0.1, 0.06, M.dark, [0, 1.02, 3.92], [-0.1, 0, 0]);
  for (let i = 0; i < 4; i++) box(hull, 0.05, 0.03, 0.03, M.amber, [-0.13 + i * 0.09, 0.92, 3.94], [-0.1, 0, 0]);

  // oq yulduzcha (asterisk) emblema — korpus chap-old yonbag'irida (rasmdagi kabi)
  {
    const W = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.35, metalness: 0.05 });
    const em = new THREE.Group();
    em.position.set(-1.55, 1.32, 2.55);
    em.rotation.x = -0.32;
    // asosiy xoch
    box(em, 0.52, 0.022, 0.055, W, [0, 0, 0]);
    box(em, 0.055, 0.022, 0.52, W, [0, 0, 0]);
    // diagonal qo'shimchalar (asterisk)
    const d1 = new THREE.Group();
    d1.rotation.z = Math.PI / 4;
    box(d1, 0.38, 0.022, 0.045, W, [0, 0, 0]);
    em.add(d1);
    const d2 = new THREE.Group();
    d2.rotation.z = -Math.PI / 4;
    box(d2, 0.38, 0.022, 0.045, W, [0, 0, 0]);
    em.add(d2);
    // kichik o'q uchlari (arrow-like ends)
    for (const [a, sx, sz] of [[0, 0.28, 0], [Math.PI / 2, 0, 0.28], [Math.PI / 4, 0.19, 0.19], [-Math.PI / 4, 0.19, -0.19]]) {
      const g = new THREE.Group();
      g.rotation.z = a;
      box(g, 0.06, 0.022, 0.02, W, [sx, 0, sz]);
      em.add(g);
    }
    hull.add(em);
  }

  // orqa tomonda 2 ta blok (APS)
  for (const x of [-0.95, 0.95]) {
    const m = sideModule();
    m.position.set(x, 1.3, -4.08);
    m.rotation.y = Math.PI;
    hull.add(m);
    box(hull, 0.5, 0.3, 0.1, M.armorDark, [x, 1.3, -3.99]);
    apsModules.push({ group: m, cylinders: m.cylinders, side: x < 0 ? 'left' : 'right' });
  }

  /* ---------------- dvigatel sexi / orqa ---------------- */

  // panjara
  box(hull, 2.2, 0.08, 2.0, M.armorDark, [0, 1.96, -2.5]);
  for (let i = 0; i < 12; i++) {
    box(hull, 0.09, 0.06, 1.86, M.dark, [-1.0 + i * 0.18, 2.01, -2.5]);
  }
  for (const x of [-0.95, 0.95]) {
    chamferBox(hull, 0.6, 0.18, 1.1, 0.03, M.armorLight, [x, 2.06, -3.4]);
  }

  // orqa plita
  chamferBox(hull, 2.3, 1.1, 0.16, 0.03, M.armorDark, [0, 1.2, -3.98]);
  for (let i = 0; i < 6; i++) {
    box(hull, 1.9, 0.05, 0.07, M.dark, [0, 1.0 + i * 0.1, -4.06]);
  }
  // orqa chiroqlar
  for (const x of [-1.22, 1.22]) {
    box(hull, 0.2, 0.16, 0.08, M.red, [x, 1.5, -4.06]);
    box(hull, 0.1, 0.1, 0.06, M.amber, [x - 0.16, 1.5, -4.06]);
  }
  // egzoz
  tube(hull, 0.14, 0.45, M.metalDark, [-1.05, 1.32, -4.08], [Math.PI / 2, 0, 0], 14);
  tube(hull, 0.1, 0.1, M.dark, [-1.05, 1.32, -4.3], [Math.PI / 2, 0, 0], 12);

  /* ---------------- yurish qismi ---------------- */

  if (wheeled) {
    // tankning nusxasi, faqat tırtıl o'rnida 8 ta havo baloni
    for (const side of [-1, 1]) {
      for (const z of [2.5, 0.85, -0.85, -2.5]) {
        const g = new THREE.Group();
        g.position.set(side * 1.34, 0.74, z);
        add(g, new THREE.CylinderGeometry(0.74, 0.74, 0.5, 22), M.rubber, [0, 0, 0], [0, 0, Math.PI / 2]);
        add(g, new THREE.CylinderGeometry(0.4, 0.4, 0.54, 18), M.armorDark, [0, 0, 0], [0, 0, Math.PI / 2]);
        add(g, new THREE.CylinderGeometry(0.16, 0.16, 0.58, 12), M.metalDark, [0, 0, 0], [0, 0, Math.PI / 2]);
        add(g, new THREE.CylinderGeometry(0.06, 0.06, 0.6, 10), M.hub, [0, 0, 0], [0, 0, Math.PI / 2]);
        // tishli protektor (tread lugs)
        for (let b = 0; b < 24; b++) {
          const a = (b / 24) * Math.PI * 2;
          add(
            g,
            new THREE.BoxGeometry(0.12, 0.09, 0.16),
            M.rubber,
            [0, Math.sin(a) * 0.78, Math.cos(a) * 0.78],
            [a, 0, 0]
          );
        }
        for (let b = 0; b < 6; b++) {
          const a = (b / 6) * Math.PI * 2;
          add(
            g,
            new THREE.CylinderGeometry(0.03, 0.03, 0.56, 6),
            M.metalDark,
            [0, Math.sin(a) * 0.32, Math.cos(a) * 0.32],
            [0, 0, Math.PI / 2]
          );
        }
        hull.add(g);
        spin.push({ obj: g, r: 0.74 });
      }
    }
  } else {
  for (const side of [-1, 1]) {
    const tx = side * 1.3;

    // 7 juft yo'l g'ildiragi
    for (let i = 0; i < 7; i++) {
      const g = new THREE.Group();
      g.position.set(tx, 0.45, -2.4 + i * 0.8);
      add(g, new THREE.CylinderGeometry(0.42, 0.42, 0.4, 24), M.rubber, [0, 0, 0], [0, 0, Math.PI / 2]);
      add(g, new THREE.CylinderGeometry(0.33, 0.33, 0.42, 22), M.armorDark, [0, 0, 0], [0, 0, Math.PI / 2]);
      add(g, new THREE.CylinderGeometry(0.26, 0.26, 0.44, 20), M.armorMid, [0, 0, 0], [0, 0, Math.PI / 2]);
      add(g, new THREE.CylinderGeometry(0.12, 0.12, 0.46, 14), M.metalDark, [0, 0, 0], [0, 0, Math.PI / 2]);
      add(g, new THREE.CylinderGeometry(0.042, 0.042, 0.47, 10), M.hub, [0, 0, 0], [0, 0, Math.PI / 2]);
      for (let b = 0; b < 8; b++) {
        const a = (b / 8) * Math.PI * 2;
        add(
          g,
          new THREE.CylinderGeometry(0.022, 0.022, 0.46, 6),
          M.metalDark,
          [0, Math.sin(a) * 0.19, Math.cos(a) * 0.19],
          [0, 0, Math.PI / 2]
        );
      }
      hull.add(g);
      spin.push({ obj: g, r: 0.42 });
    }

    // yetakchi tishli (orqa)
    const sprocket = new THREE.Group();
    sprocket.position.set(tx, 0.62, -3.1);
    add(sprocket, new THREE.CylinderGeometry(0.3, 0.3, 0.4, 20), M.metalDark, [0, 0, 0], [0, 0, Math.PI / 2]);
    add(sprocket, new THREE.CylinderGeometry(0.12, 0.12, 0.44, 12), M.metal, [0, 0, 0], [0, 0, Math.PI / 2]);
    for (let t = 0; t < 14; t++) {
      const a = (t / 14) * Math.PI * 2;
      add(
        sprocket,
        new THREE.BoxGeometry(0.4, 0.1, 0.14),
        M.metalDark,
        [0, Math.sin(a) * 0.34, Math.cos(a) * 0.34],
        [a, 0, 0]
      );
    }
    hull.add(sprocket);
    spin.push({ obj: sprocket, r: 0.34 });

    // yo'naltiruvchi g'ildirak (old)
    const idler = new THREE.Group();
    idler.position.set(tx, 0.62, 3.1);
    add(idler, new THREE.CylinderGeometry(0.36, 0.36, 0.4, 22), M.rubber, [0, 0, 0], [0, 0, Math.PI / 2]);
    add(idler, new THREE.CylinderGeometry(0.24, 0.24, 0.44, 16), M.armorMid, [0, 0, 0], [0, 0, Math.PI / 2]);
    add(idler, new THREE.CylinderGeometry(0.1, 0.1, 0.46, 12), M.metal, [0, 0, 0], [0, 0, Math.PI / 2]);
    hull.add(idler);
    spin.push({ obj: idler, r: 0.36 });

    // tayanch roliklari
    for (let i = 0; i < 3; i++) {
      const roller = new THREE.Group();
      roller.position.set(tx, 1.06, -1.4 + i * 1.4);
      add(roller, new THREE.CylinderGeometry(0.16, 0.16, 0.3, 16), M.rubber, [0, 0, 0], [0, 0, Math.PI / 2]);
      add(roller, new THREE.CylinderGeometry(0.09, 0.09, 0.34, 10), M.metalDark, [0, 0, 0], [0, 0, Math.PI / 2]);
      hull.add(roller);
      spin.push({ obj: roller, r: 0.16 });
    }

    // tırtıl lentasi
    const inst = new THREE.InstancedMesh(trackShoeGeo(), M.track, TRACK_LINKS);
    inst.castShadow = true;
    inst.receiveShadow = true;
    inst.frustumCulled = false;
    const loop = new THREE.Group();
    loop.position.set(tx, TRACK_Y, 0);
    loop.add(inst);
    hull.add(loop);

    const sys = { inst, offset: 0 };
    const dummy = new THREE.Object3D();
    sys.update = (dist) => {
      sys.offset = (sys.offset + dist) % TRACK_LEN;
      for (let i = 0; i < TRACK_LINKS; i++) {
        let s = (i * TRACK_LEN) / TRACK_LINKS + sys.offset;
        if (s < 0) s += TRACK_LEN;
        if (s >= TRACK_LEN) s -= TRACK_LEN;
        const p = trackPoint(s);
        dummy.position.set(0, p.y, p.z);
        dummy.rotation.set(p.ang, 0, 0);
        dummy.updateMatrix();
        inst.setMatrixAt(i, dummy.matrix);
      }
      inst.instanceMatrix.needsUpdate = true;
    };
    sys.update(0);
    tracks.push(sys);
  }
  }

  // korpus usti choklari
  box(hull, 2.05, 0.016, 0.024, M.dark, [0, 1.962, 1.12]);
  box(hull, 2.1, 0.016, 0.024, M.dark, [0, 1.905, -1.07]);
  box(hull, 0.024, 0.016, 1.5, M.dark, [0.72, 1.972, 0.05]);

  /* ---------------- minora ---------------- */

  const turret = new THREE.Group();
  turret.position.set(0, 1.94, -0.12);
  if (wheeled) { turret.scale.set(0.72, 0.72, 0.72); turret.position.y = 1.62; }
  group.add(turret);

  // minora usti portlovchi qismlar — 2 ta (tepaga qaragan)
  for (const side of [-1, 1]) {
    const tb = sideModule();
    tb.position.set(side * 0.55, 0.92, -0.35);
    tb.rotation.x = -Math.PI / 2; // +Z -> +Y (tepaga)
    turret.add(tb);
    apsModules.push({ group: tb, cylinders: tb.cylinders, side: 'top' });
  }

  // aylanish halqasi
  add(turret, new THREE.CylinderGeometry(1.12, 1.18, 0.2, 34), M.armorDark, [0, 0.0, 0]);

  // asosiy minora tanasi
  add(
    turret,
    profile(
      [
        [-2.0, 0.02],
        [1.15, 0.02],
        [1.92, 0.3],
        [1.72, 0.58],
        [0.5, 0.78],
        [-0.8, 0.8],
        [-2.0, 0.64],
      ],
      2.14,
      0.04
    ),
    M.armor
  );

  // payvand choklari va panel bo'g'inlari (minora yonlari)
  for (const side of [-1, 1]) {
    for (const z of [-0.85, -0.2, 0.55]) {
      box(turret, 0.02, 0.42, 0.026, M.dark, [side * 1.145, 0.36, z]);
    }
    // ko'tarish ilmoqlari
    add(turret, new THREE.TorusGeometry(0.05, 0.016, 6, 12), M.metalDark, [side * 0.95, 0.8, 0.4], [0, Math.PI / 2, 0]);
    add(turret, new THREE.TorusGeometry(0.05, 0.016, 6, 12), M.metalDark, [side * 0.95, 0.8, -0.45], [0, Math.PI / 2, 0]);
  }

  // oldingi yonoq plitalari (radar panellari bilan)
  for (const side of [-1, 1]) {
    const cheek = new THREE.Group();
    cheek.position.set(side * 0.62, 0.36, 1.42);
    cheek.rotation.y = side * -0.34;
    chamferBox(cheek, 0.9, 0.62, 0.2, 0.03, M.armorMid, [0, 0, 0]);
    chamferBox(cheek, 0.66, 0.42, 0.06, 0.02, M.armorDark, [0, 0.02, 0.11]);
    box(cheek, 0.56, 0.32, 0.02, M.glass, [0, 0.02, 0.15]);
    // panel ramkasi
    box(cheek, 0.62, 0.04, 0.04, M.metalDark, [0, 0.24, 0.13]);
    box(cheek, 0.62, 0.04, 0.04, M.metalDark, [0, -0.2, 0.13]);
    turret.add(cheek);
  }

  // yon qo'shimcha zirh modullari
  for (const side of [-1, 1]) {
    chamferBox(turret, 0.26, 0.48, 1.55, 0.03, M.armor, [side * 1.0, 0.4, 0.1]);
    chamferBox(turret, 0.09, 0.34, 1.22, 0.02, M.armorDark, [side * 1.13, 0.4, 0.08]);
    // tutqich / ilmoq
    box(turret, 0.05, 0.05, 0.26, M.metalDark, [side * 1.16, 0.63, -0.42]);
    box(turret, 0.03, 0.11, 0.03, M.metalDark, [side * 1.16, 0.575, -0.31]);
    box(turret, 0.03, 0.11, 0.03, M.metalDark, [side * 1.16, 0.575, -0.53]);
    // payvand chok izi
    box(turret, 0.03, 0.03, 1.5, M.metalDark, [side * 1.14, 0.62, 0.1]);
  }

  // orqa savat (bustle)
  chamferBox(turret, 2.02, 0.64, 1.25, 0.05, M.armor, [0, 0.38, -1.62]);
  chamferBox(turret, 1.9, 0.1, 1.1, 0.03, M.armorLight, [0, 0.73, -1.62]);
  // savat yon panellari
  for (const side of [-1, 1]) {
    box(turret, 0.06, 0.5, 1.0, M.armorDark, [side * 1.02, 0.38, -1.62]);
    box(turret, 0.1, 0.12, 0.7, M.armorMid, [side * 1.06, 0.55, -1.55]);
  }
  // orqa eshik / panjara
  chamferBox(turret, 1.8, 0.5, 0.08, 0.02, M.armorDark, [0, 0.38, -2.26]);
  for (let i = 0; i < 5; i++) {
    box(turret, 1.55, 0.03, 0.05, M.dark, [0, 0.2 + i * 0.09, -2.31]);
  }

  // tomdagi 2 ta 6 katakli blok (tubes tepaga qaragan) (APS)
  for (const side of [-1, 1]) {
    const pod = sideModule();
    pod.position.set(side * 0.62, 0.78, -0.52);
    pod.rotation.x = -Math.PI / 2;
    pod.scale.setScalar(0.86);
    turret.add(pod);
    // tayanch ramka
    box(turret, 0.78, 0.12, 0.86, M.armorDark, [side * 0.62, 0.72, -0.52]);
    apsModules.push({ group: pod, cylinders: pod.cylinders, side: side < 0 ? 'left' : 'right' });
  }

  // pulemyot (koaksial) va komandir asboblari
  box(turret, 0.3, 0.22, 0.3, M.armorDark, [-0.72, 0.82, 0.42]);

  // panormali ko'rish asbobi
  const sight = new THREE.Group();
  sight.position.set(-0.45, 0.86, 0.5);
  add(sight, new THREE.CylinderGeometry(0.16, 0.19, 0.18, 16), M.armorDark, [0, 0, 0]);
  chamferBox(sight, 0.36, 0.3, 0.38, 0.03, M.armor, [0, 0.22, 0]);
  box(sight, 0.24, 0.16, 0.04, M.glass, [0, 0.22, 0.2]);
  box(sight, 0.4, 0.03, 0.3, M.armorDark, [0, 0.39, 0.02], [-0.22, 0, 0]);
  tube(sight, 0.014, 0.24, M.metal, [0.1, 0.44, 0], [0, 0, 0], 6);
  turret.add(sight);

  // qo'mondon panoramasi
  const cdr = new THREE.Group();
  cdr.position.set(0.52, 0.82, 0.34);
  add(cdr, new THREE.CylinderGeometry(0.14, 0.16, 0.14, 14), M.armorDark, [0, 0, 0]);
  chamferBox(cdr, 0.34, 0.26, 0.34, 0.03, M.armorMid, [0, 0.19, 0]);
  box(cdr, 0.22, 0.13, 0.04, M.glass, [0, 0.19, 0.18]);
  turret.add(cdr);

  // masofadan boshqariladigan jangovar modul (RCWS) — zenit pulemyoti
  const rcws = new THREE.Group();
  rcws.position.set(0.04, 0.79, 0.12);
  add(rcws, new THREE.CylinderGeometry(0.12, 0.15, 0.1, 14), M.armorDark, [0, 0.05, 0]);
  chamferBox(rcws, 0.3, 0.22, 0.32, 0.02, M.armor, [0, 0.2, 0]);
  box(rcws, 0.19, 0.13, 0.04, M.glass, [0, 0.2, 0.17]);
  box(rcws, 0.14, 0.12, 0.3, M.metalDark, [-0.02, 0.24, 0.24]);
  tube(rcws, 0.026, 0.66, M.dark, [0.03, 0.25, 0.68], [Math.PI / 2, 0, 0], 8);
  turret.add(rcws);

  // tutun granatalari (minora yon tomoni, 2x3 naycha)
  for (const side of [-1, 1]) {
    const outer = new THREE.Group();
    outer.position.set(side * 1.16, 0.44, -0.2);
    outer.rotation.y = side * 1.25;
    const inner = new THREE.Group();
    inner.rotation.x = -0.5;
    chamferBox(inner, 0.4, 0.34, 0.1, 0.02, M.armorDark, [0, 0, -0.02]);
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 3; c++) {
        add(
          inner,
          new THREE.CylinderGeometry(0.052, 0.056, 0.3, 10),
          M.dark,
          [(c - 1) * 0.115, (r === 0 ? 1 : -1) * 0.085, 0.14],
          [Math.PI / 2, 0, 0]
        );
        add(
          inner,
          new THREE.CylinderGeometry(0.04, 0.04, 0.04, 10),
          M.metalDark,
          [(c - 1) * 0.115, (r === 0 ? 1 : -1) * 0.085, 0.29],
          [Math.PI / 2, 0, 0]
        );
      }
    }
    outer.add(inner);
    turret.add(outer);
  }

  // antennalar
  for (const [x, z, len] of [
    [-0.86, -1.15, 1.35],
    [0.9, -1.25, 1.25],
  ]) {
    tube(turret, 0.016, len, M.dark, [x, 0.7 + len / 2, z], [0, 0, 0], 6);
    tube(turret, 0.042, 0.1, M.metalDark, [x, 0.74, z], [0, 0, 0], 8);
  }
  // kichik sensor / kamera
  box(turret, 0.12, 0.12, 0.12, M.armorDark, [-0.95, 0.66, 0.9]);
  box(turret, 0.06, 0.06, 0.02, M.glass, [-0.95, 0.66, 0.97]);

  // lyuklar
  box(turret, 0.5, 0.05, 0.6, M.armorLight, [0.05, 0.8, -0.95]);
  box(turret, 0.34, 0.05, 0.34, M.armorLight, [-0.4, 0.81, -0.9]);

  /* ---------------- detallar: perchinlar, tutqichlar, fara panjaralari ---------------- */

  for (const side of [-1, 1]) {
    // bort bo'ylab perchin qatorlari
    rivetRow(hull, 'z', [side * 1.315, 1.5], -3.3, 3.3, 0.33);
    rivetRow(hull, 'z', [side * 1.315, 0.72], -3.3, 3.3, 0.4);
    // ekipaj tutqichlari
    for (const z of [-2.2, -0.4, 1.5]) handle(hull, side * 1.34, 1.18, z, 0.34, 'z');
    // minora borti
    rivetRow(turret, 'z', [side * 1.18, 0.6], -0.8, 0.8, 0.26);
    rivetRow(turret, 'z', [side * 1.18, 0.2], -0.8, 0.8, 0.26);
    for (const z of [-0.5, 0.45]) handle(turret, side * 1.19, 0.48, z, 0.26, 'z');
  }
  // oldingi ustki plita perchinkari
  rivetRow(hull, 'x', [1.94, 1.2], -1.02, 1.02, 0.29);

  // fara himoya panjaralari (rasmdagi kabi kesishgan simlar)
  for (const x of [-1.0, 1.0]) {
    add(hull, new THREE.TorusGeometry(0.2, 0.016, 6, 16), M.metalDark, [x, 1.3, 3.86], [0, 0, 0]);
    box(hull, 0.4, 0.016, 0.016, M.metalDark, [x, 1.3, 3.87]);
    box(hull, 0.016, 0.4, 0.016, M.metalDark, [x, 1.3, 3.87]);
  }

  /* ---------------- qo'shimcha zirh detallari va mexanik qismlar ---------------- */

  // oldingi zirh plitasi (glacis) - qo'shimcha detallar
  for (let i = 0; i < 3; i++) {
    box(hull, 0.08, 0.06, 2.0, M.armorDark, [0, 1.62, 2.8 + i * 0.15], [0.15, 0, 0]);
  }
  // yon zirh plitalari - qo'shimcha boltlar
  for (const side of [-1, 1]) {
    for (let i = 0; i < 8; i++) {
      bolt(hull, side * 1.28, 1.5, -3.2 + i * 0.85, 0.02, 0.03);
    }
  }
  // korpus yon panellari - qo'shimcha perimetr
  for (const side of [-1, 1]) {
    box(hull, 0.06, 0.04, 6.8, M.metalDark, [side * 1.26, 0.7, -0.1]);
  }
  // korpus osti - qo'shimcha detallar
  box(hull, 2.0, 0.04, 0.5, M.armorDark, [0, 0.58, 3.35]);
  box(hull, 2.0, 0.04, 0.5, M.armorDark, [0, 0.58, -3.35]);

  // minora detallari - qo'shimcha perimetr
  for (const side of [-1, 1]) {
    // periskoplar
    box(turret, 0.12, 0.08, 0.16, M.metalDark, [side * 0.85, 0.86, 1.1]);
    box(turret, 0.08, 0.06, 0.12, M.glass, [side * 0.85, 0.88, 1.18]);
    // qo'shimcha boltlar
    for (let i = 0; i < 4; i++) {
      bolt(turret, side * 1.12, 0.3, -0.6 + i * 0.4, 0.015, 0.025);
    }
  }
  // minora ustidagi qo'shimcha detallar
  box(turret, 0.3, 0.04, 0.3, M.metalDark, [0, 0.82, 0.0]);
  box(turret, 0.2, 0.04, 0.2, M.metalDark, [0.4, 0.82, -0.3]);
  box(turret, 0.2, 0.04, 0.2, M.metalDark, [-0.4, 0.82, -0.3]);
  // antennalar qo'shimcha detallar
  for (const [x, z] of [[-0.86, -1.15], [0.9, -1.25]]) {
    tube(turret, 0.012, 0.15, M.metal, [x, 0.7 + 1.35, z], [0, 0, 0], 6);
    tube(turret, 0.008, 0.1, M.metal, [x, 0.7 + 1.35 + 0.075, z], [0, 0, 0], 6);
  }

  /* ---------------- qurol ---------------- */

  const gunPitch = new THREE.Group();
  gunPitch.position.set(0, 0.36, 1.05);
  turret.add(gunPitch);

  const recoil = new THREE.Group();
  gunPitch.add(recoil);

  const R = wheeled ? 0.38 : 1;
  // mantlet / qurol asosi
  add(recoil, new THREE.CylinderGeometry(0.3 * R, 0.32 * R, 0.5 * R, 8), M.armorDark, [0, 0, 0.28 * R], [Math.PI / 2, 0, Math.PI / 8]);
  chamferBox(recoil, 0.7 * R, 0.5 * R, 0.3 * R, 0.04, M.armorMid, [0, 0, 0.18 * R]);
  // brezent qoplama (mantlet cover) — stvol tubini yopadi
  add(recoil, new THREE.CylinderGeometry(0.34 * R, 0.3 * R, 0.36 * R, 14), M.dark, [0, 0, 0.46 * R], [Math.PI / 2, 0, 0]);
  add(recoil, new THREE.TorusGeometry(0.31 * R, 0.022, 6, 16), M.metalDark, [0, 0, 0.62 * R], [0, 0, 0]);

  // asosiy kolar
  add(recoil, new THREE.CylinderGeometry(0.19 * R, 0.2 * R, 0.9 * R, 20), M.gun, [0, 0, 0.5 * R], [Math.PI / 2, 0, 0]);
  // issiqlik himoyasi
  add(recoil, new THREE.CylinderGeometry(0.145 * R, 0.148 * R, 1.7 * R, 20), M.armorDark, [0, 0, 1.75 * R], [Math.PI / 2, 0, 0]);
  // tutun so'rg'ich (fume extractor)
  add(recoil, new THREE.CylinderGeometry(0.18 * R, 0.18 * R, 0.5 * R, 20), M.gun, [0, 0, 2.85 * R], [Math.PI / 2, 0, 0]);
  add(recoil, new THREE.TorusGeometry(0.18 * R, 0.022, 8, 20), M.metalDark, [0, 0, 3.08 * R], [0, 0, 0]);
  // davomi
  add(recoil, new THREE.CylinderGeometry(0.145 * R, 0.148 * R, 1.3 * R, 20), M.armorDark, [0, 0, 3.75 * R], [Math.PI / 2, 0, 0]);
  // stvol (BTR da ingichka pulemyot stvoli) — ko‘proq ochiq va ko‘riniq
  const barrelR = wheeled ? 0.08 : 0.12;  // Inglab osiyo, ko‘proq ko‘rinadi
  add(recoil, new THREE.CylinderGeometry(barrelR, barrelR * 1.1, wheeled ? 2.6 : 1.2, 24), M.gun, [0, 0, wheeled ? 2.6 : 4.95], [Math.PI / 2, 0, 0]);
  // og'iz qismi — pastga ochiqroq (ko‘p ko‘rinin)
  add(recoil, new THREE.CylinderGeometry(0.15 * R, 0.14 * R, 0.5 * R, 20), M.metal, [0, 0, 5.5 * R], [Math.PI / 2, 0, 0]);
  add(recoil, new THREE.CylinderGeometry(0.112 * R, 0.112 * R, 0.06 * R, 20), M.metal, [0, 0, 5.62 * R], [Math.PI / 2, 0, 0]);
  add(recoil, new THREE.CylinderGeometry(0.072 * R, 0.072 * R, 0.1 * R, 16), M.dark, [0, 0, 5.64 * R], [Math.PI / 2, 0, 0]);

  // kichik panellar / boltlar
  for (let i = 0; i < 4; i++) {
    add(recoil, new THREE.TorusGeometry(0.152, 0.014, 6, 18), M.metalDark, [0, 0, 1.05 + i * 0.42], [0, 0, 0]);
  }

  const muzzle = new THREE.Object3D();
  muzzle.position.set(0, 0, wheeled ? 3.9 : 5.72);
  recoil.add(muzzle);

  // koaksial pulemyot
  tube(gunPitch, 0.028, 0.7, M.dark, [0.26, -0.06, 0.9], [Math.PI / 2, 0, 0], 8);

  /* ---------------- animatsiya ---------------- */

  let recoilOffset = 0;

  function update(dt, rightSpeed, leftSpeed) {
    const avg = (rightSpeed + leftSpeed) / 2;
    for (const w of spin) w.obj.rotation.x += (avg / w.r) * dt;

    if (tracks.length === 2) {
      tracks[0].update(-rightSpeed * dt);
      tracks[1].update(-leftSpeed * dt);
    }

    if (recoilOffset > 0.001) {
      recoilOffset *= Math.exp(-7 * dt);
      recoil.position.z = -0.55 * recoilOffset;
    } else {
      recoil.position.z = 0;
    }
  }

  function recoilNow() {
    recoilOffset = 1;
  }

  /* ---------------- radar (orqa minoraning orqa qismida aylanib turuvchi) ---------------- */

  const radarPivot = new THREE.Group();
  radarPivot.position.set(0, 0.95, -1.55);
  turret.add(radarPivot);

  // radar yuklama plitasi (yassi, sootlamali)
  add(radarPivot, new THREE.CylinderGeometry(0.18, 0.18, 0.04, 24), M.metalDark, [0, 0, 0]);
  add(radarPivot, new THREE.CylinderGeometry(0.16, 0.16, 0.02, 24), M.radar, [0, 0.05, 0]);

  // radar aylanishi (strelka / antena)
  const radarRot = new THREE.Group();
  radarRot.position.set(0, 0.05, 0);
  radarPivot.add(radarRot);

  // radar antena — uzuncha metall stolb
  add(radarRot, new THREE.CylinderGeometry(0.012, 0.014, 0.42, 10), M.metal, [0, 0.22, 0]);
  // radar sholqi (radar "par" yaltiroq halqa)
  add(radarRot, new THREE.TorusGeometry(0.05, 0.012, 10, 24), M.radar, [0, 0.42, 0]);
  // radar yorug'lik (qizil/ofat)
  add(
    radarRot,
    new THREE.SphereGeometry(0.022, 10, 10),
    new THREE.MeshStandardMaterial({
      color: 0xff3a1a,
      emissive: 0xff3a1a,
      emissiveIntensity: 0.9,
      roughness: 0.4,
    }),
    [0, 0.42, 0]
  );
  // radar strelka (ko'rsatkich)
  const radarBar = new THREE.Group();
  radarBar.position.set(0, 0.42, 0);
  radarRot.add(radarBar);
  add(radarBar, new THREE.BoxGeometry(0.46, 0.018, 0.02), M.radar, [0, 0, 0]);
  add(radarBar, new THREE.BoxGeometry(0.02, 0.018, 0.02), M.radar, [0.24, 0, 0]);
  add(radarBar, new THREE.BoxGeometry(0.02, 0.018, 0.02), M.radar, [-0.24, 0, 0]);

  const radar = { pivot: radarPivot, rot: radarRot };

  return {
    group,
    turret,
    gunPitch,
    muzzle,
    update,
    recoilNow,
    radar,
    eye: new THREE.Vector3(0, 2.3, 0),
    apsModules,
    mark: wheeled ? { half: 1.34, z: -2.5 } : { half: 1.3, z: -3.6 },
  };
}
