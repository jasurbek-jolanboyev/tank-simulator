import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/* ================================================================== *
 *  GARNIZON — askarlar va O'zbekiston Qurolli Kuchlari texnikasi
 *
 *  - har bir turdagi texnikadan bittadan: T-72, BMP-2, BTR-82A,
 *    2S1 "Gvozdika", BM-21 "Grad", ZSU-23-4 "Shilka", MT-LB, Ural-4320
 *  - askarlar: darvoza oldida, hovli devorlari bo'ylab, binolar
 *    eshiklari oldida va tankning oldidagi nazorat postida
 *  - texnika AABB kollayderga ega: tank urib o'tolmaydi, snaryad
 *    bilan urilganda buziladi
 * ================================================================== */

const M = {
  olive: new THREE.MeshStandardMaterial({ color: 0x465238, roughness: 0.75, metalness: 0.14 }),
  oliveDark: new THREE.MeshStandardMaterial({ color: 0x2e3826, roughness: 0.82 }),
  oliveLight: new THREE.MeshStandardMaterial({ color: 0x566442, roughness: 0.68, metalness: 0.18 }),
  steel: new THREE.MeshStandardMaterial({ color: 0x727a82, roughness: 0.4, metalness: 0.85 }),
  dark: new THREE.MeshStandardMaterial({ color: 0x1c2024, roughness: 0.75 }),
  rubber: new THREE.MeshStandardMaterial({ color: 0x141618, roughness: 0.97 }),
  glass: new THREE.MeshStandardMaterial({ color: 0x1e2e36, roughness: 0.12, metalness: 0.65 }),
  canvas: new THREE.MeshStandardMaterial({ color: 0x525638, roughness: 0.96 }),
  skin: new THREE.MeshStandardMaterial({ color: 0xa88260, roughness: 0.85 }),
  uniform: new THREE.MeshStandardMaterial({ color: 0x445232, roughness: 0.92 }),
  uniformDark: new THREE.MeshStandardMaterial({ color: 0x2c3820, roughness: 0.92 }),
  helmet: new THREE.MeshStandardMaterial({ color: 0x38422a, roughness: 0.88 }),
  black: new THREE.MeshStandardMaterial({ color: 0x101315, roughness: 0.65, metalness: 0.32 }),
  red: new THREE.MeshStandardMaterial({ color: 0x8c1a12, roughness: 0.65 }),
};

function box(parent, mat, w, h, d, x = 0, y = 0, z = 0, rx = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  if (rx) m.rotation.x = rx;
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

function tube(parent, mat, r, len, x, y, z, axis = 'z') {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 10), mat);
  if (axis === 'z') m.rotation.x = Math.PI / 2;
  if (axis === 'x') m.rotation.z = Math.PI / 2;
  m.position.set(x, y, z);
  m.castShadow = true;
  parent.add(m);
  return m;
}

// qurol: guruhga ko'tarilish burchagi beriladi (elev > 0 — yuqoriga)
function gun(parent, mat, r, len, x, y, z, elev = 0) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.x = -elev;
  parent.add(g);
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.1, len, 10), mat);
  m.rotation.x = Math.PI / 2;
  m.position.z = len / 2;
  m.castShadow = true;
  g.add(m);
  const brake = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.6, r * 1.6, len * 0.12, 10), M.dark);
  brake.rotation.x = Math.PI / 2;
  brake.position.z = len * 0.96;
  g.add(brake);
  return g;
}

function wheel(parent, r, w, x, y, z) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, w, 12), M.rubber);
  m.rotation.z = Math.PI / 2;
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.45, r * 0.45, w + 0.04, 10), M.oliveDark);
  hub.rotation.z = Math.PI / 2;
  hub.position.set(x, y, z);
  parent.add(hub);
  return m;
}

// tırtıl: ikkita zanjir + yo'l g'ildiraklari
function trackSet(parent, len, y, halfW, h) {
  for (const sx of [-1, 1]) {
    box(parent, M.dark, 0.72, h, len, sx * halfW, y, 0);
    for (let i = 0; i < 5; i++) {
      const z = -len / 2 + 0.8 + (i * (len - 1.6)) / 4;
      box(parent, M.steel, 0.78, h * 0.45, 0.34, sx * halfW, y - h * 0.05, z);
    }
    wheel(parent, h * 0.34, 0.8, sx * halfW, y - h * 0.12, -len / 2 + 0.5);
    wheel(parent, h * 0.34, 0.8, sx * halfW, y - h * 0.12, len / 2 - 0.5);
  }
}

/* ---------------- texnikalar ---------------- */

function buildT72() {
  const g = new THREE.Group();
  trackSet(g, 6.6, 0.62, 1.45, 1.05);
  box(g, M.olive, 6.2, 0.85, 2.9, 0, 1.25, 0);
  box(g, M.olive, 2.9, 0.55, 1.1, 0, 1.42, 2.55, -0.42);
  box(g, M.oliveDark, 2.9, 0.32, 0.5, 0, 1.62, 2.95, -0.42);
  const turret = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.8, 0.8, 12), M.olive);
  turret.position.set(0, 2.0, -0.1);
  turret.castShadow = true;
  g.add(turret);
  for (let i = 0; i < 3; i++) box(g, M.oliveDark, 1.95, 0.2, 0.42, 0, 1.82 + i * 0.06, 1.3 - i * 0.16);
  gun(g, M.steel, 0.1, 4.2, 0, 2.02, 1.5);
  tube(g, M.dark, 0.2, 0.55, 0.75, 2.4, -0.3, 'y');
  box(g, M.oliveDark, 0.5, 0.4, 0.9, -1.6, 2.25, -1.0);
  tube(g, M.steel, 0.02, 1.6, 1.0, 2.6, -1.2, 'y');
  box(g, M.oliveDark, 2.6, 0.5, 0.4, 0, 1.0, -3.15);
  return { group: g, w: 3.9, d: 7.4, h: 2.7, label: 'T-72 tanki' };
}

function buildBmp2() {
  const g = new THREE.Group();
  trackSet(g, 6.4, 0.6, 1.36, 0.95);
  box(g, M.olive, 6.0, 1.0, 2.8, 0, 1.2, -0.1);
  box(g, M.olive, 2.8, 0.55, 1.2, 0, 1.42, 2.5, -0.5);
  box(g, M.oliveDark, 2.9, 0.3, 0.6, 0, 1.68, 2.9, -0.5);
  const turret = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.32, 0.72, 10), M.oliveLight);
  turret.position.set(0, 1.95, -0.2);
  turret.castShadow = true;
  g.add(turret);
  gun(g, M.steel, 0.075, 2.9, 0, 2.0, 0.9, 0.06);
  // ATGM naychasi
  const atgm = box(g, M.oliveDark, 0.26, 0.24, 1.5, 0.85, 2.35, 0.4);
  atgm.rotation.x = -0.1;
  box(g, M.dark, 0.6, 0.4, 0.3, -0.9, 2.3, 0.2);
  box(g, M.oliveDark, 2.6, 0.35, 0.32, 0, 0.98, -3.0);
  for (let i = 0; i < 3; i++) box(g, M.glass, 0.4, 0.34, 0.06, -0.6 + i * 0.6, 1.75, 2.05);
  return { group: g, w: 3.6, d: 7.0, h: 2.6, label: 'BMP-2 piyoda jang mashinasi' };
}

function buildBtr82a() {
  const g = new THREE.Group();
  box(g, M.olive, 7.2, 1.25, 2.9, 0, 1.15, 0);
  box(g, M.olive, 2.9, 0.85, 1.2, 0, 1.35, 3.0, -0.55);
  box(g, M.oliveDark, 3.0, 0.25, 0.5, 0, 1.7, 3.35, -0.55);
  for (const sx of [-1, 1]) {
    for (const z of [-2.4, -0.85, 0.85, 2.4]) wheel(g, 0.62, 0.42, sx * 1.5, 0.62, z);
  }
  const turret = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.25, 0.66, 10), M.oliveLight);
  turret.position.set(0, 1.95, -0.3);
  turret.castShadow = true;
  g.add(turret);
  gun(g, M.steel, 0.08, 2.5, 0, 2.0, 0.8, 0.08);
  box(g, M.dark, 0.5, 0.36, 0.3, -0.75, 2.25, -0.1);
  for (const sx of [-1, 1]) box(g, M.glass, 0.34, 0.32, 0.06, sx * 0.7, 1.55, 2.85);
  box(g, M.oliveDark, 0.9, 0.5, 0.5, 0, 1.9, -2.7, 0);
  return { group: g, w: 3.7, d: 7.6, h: 2.6, label: 'BTR-82A zirhli transportyori' };
}

function build2s1() {
  const g = new THREE.Group();
  trackSet(g, 6.5, 0.66, 1.42, 1.0);
  box(g, M.olive, 6.0, 0.95, 2.95, 0, 1.2, 0);
  box(g, M.olive, 3.0, 0.6, 1.2, 0, 1.42, 2.6, -0.45);
  box(g, M.olive, 3.5, 1.4, 3.2, 0, 1.95, -0.3);
  box(g, M.oliveDark, 3.6, 0.3, 3.3, 0, 2.7, -0.3);
  gun(g, M.steel, 0.13, 4.4, 0, 2.15, 1.2, 0.12);
  box(g, M.oliveDark, 0.7, 0.5, 0.5, 0.9, 2.8, -0.4);
  tube(g, M.steel, 0.02, 1.4, -0.9, 3.0, -0.6, 'y');
  return { group: g, w: 3.9, d: 7.6, h: 3.0, label: "2S1 «Gvozdika» o'ziyurar dastasi" };
}

function buildBm21() {
  const g = new THREE.Group();
  // Ural shassisi
  box(g, M.oliveDark, 7.8, 0.45, 2.3, 0, 0.95, 0);
  box(g, M.olive, 2.5, 1.7, 2.3, 0, 1.75, 2.6);
  box(g, M.olive, 2.3, 0.8, 1.0, 0, 1.4, 3.7);
  box(g, M.glass, 2.1, 0.7, 0.08, 0, 2.05, 3.78);
  for (const sx of [-1, 1]) {
    wheel(g, 0.58, 0.4, sx * 1.25, 0.6, 3.2);
    wheel(g, 0.58, 0.4, sx * 1.25, 0.6, -0.2);
    wheel(g, 0.58, 0.4, sx * 1.25, 0.6, -2.9);
  }
  // ramka va o'q qutisi
  box(g, M.oliveDark, 5.4, 0.4, 2.3, 0, 1.25, -1.2);
  box(g, M.oliveDark, 3.0, 0.5, 1.4, 0, 1.6, -3.6);
  // 40 naychali paket
  const launcher = new THREE.Group();
  launcher.position.set(0, 2.15, -1.3);
  launcher.rotation.x = -0.42;
  g.add(launcher);
  const tubeGeo = new THREE.CylinderGeometry(0.075, 0.075, 3.1, 8);
  for (let r = 0; r < 10; r++) {
    for (let c = 0; c < 4; c++) {
      const m = new THREE.Mesh(tubeGeo, M.oliveDark);
      m.rotation.x = Math.PI / 2;
      m.position.set((c - 1.5) * 0.19, (r - 4.5) * 0.19, 0);
      m.castShadow = true;
      launcher.add(m);
    }
  }
  box(g, M.olive, 1.0, 0.3, 0.5, 0, 2.3, -3.4);
  box(g, M.dark, 0.5, 0.4, 0.3, -1.0, 2.5, 2.4);
  return { group: g, w: 3.4, d: 8.4, h: 3.2, label: 'BM-21 «Grad» raketa tizimi' };
}

function buildHeavyLauncher() {
  // Yuqori kuchli raketka launcher — bitta texnika
  const g = new THREE.Group();
  g.name = 'heavyLauncher';

  // Asosiy shassis kasbi
  box(g, M.oliveDark, 9.0, 0.5, 2.5, 0, 0, 0);
  // Inoq chuqur maydoni
  box(g, M.olive, 2.5, 2.0, 2.3, 0, 1.8, 3.0);
  // Tank aholisi kuburi
  box(g, M.olive, 2.1, 0.7, 0.08, 0, 2.05, 3.78);

  // 3 ta katta cylindrical launch canisterlar
  const launcher = new THREE.Group();
  launcher.position.set(0, 2.5, 0);
  launcher.rotation.x = -0.3;
  g.add(launcher);

  // 3 ta kanista 120 gradus o‘rtasida radial tuzilma
  const tubeRadius = 0.9;
  for (let t = 0; t < 3; t++) {
    const angle = t * (Math.PI * 2 / 3);
    const tx = Math.sin(angle) * tubeRadius;
    const tz = Math.cos(angle) * tubeRadius;

    // Kanista tubi — chempakonik shkl, realist kur\'kanlik
    const tubeMat = new THREE.MeshStandardMaterial({
      color: 0x5a6e58,
      roughness: 0.6,
      metalness: 0.4,
    });
    const tube = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.28, 3.5, 16),
      tubeMat
    );
    tube.rotation.x = Math.PI / 2;
    tube.position.set(tx, 0, tz);
    launcher.add(tube);

    // Kanista oxi tugmalari (uchrayli, qo‘lda tuzilgan)
    const capMat = new THREE.MeshStandardMaterial({
      color: 0x4a5838,
      roughness: 0.7,
      metalness: 0.3,
    });
    const topCap = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.1, 16), capMat);
    topCap.rotation.x = Math.PI / 2;
    topCap.position.set(tx, 1.75, tz);
    launcher.add(topCap);
    const bottomCap = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.1, 16), capMat);
    bottomCap.rotation.x = Math.PI / 2;
    bottomCap.position.set(tx, 0.25, tz);
    launcher.add(bottomCap);

    // Kanista qirralari (vertical ribs)
    const ribMat = new THREE.MeshStandardMaterial({
      color: 0x3e4c36,
      roughness: 0.8,
      metalness: 0.5,
    });
    for (let r = 0; r < 4; r++) {
      const ribAngle = (r * Math.PI / 2);
      const rib = new THREE.Mesh(
        new THREE.CylinderGeometry(0.012, 0.012, 0.3, 8),
        ribMat
      );
      rib.rotation.x = Math.PI / 2;
      const rx = Math.sin(ribAngle) * 0.22;
      const rz = Math.cos(ribAngle) * 0.22;
      rib.position.set(tx + rx, 0.8 + r * 0.4, tz + rz);
      launcher.add(rib);
    }

    // Latch mechanism
    const latch = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.04, 0.02),
      new THREE.MeshStandardMaterial({ color: 0x2d3a24, roughness: 0.9, metalness: 0.8 })
    );
    latch.position.set(tx, 1.6, tz);
    launcher.add(latch);
  }

  // 6-countermeasure module — kanistralar ostida
  const cmModule = new THREE.Group();
  cmModule.position.set(0, -0.3, 0);
  for (let i = 0; i < 6; i++) {
    const cmAngle = (i * Math.PI / 3) - Math.PI / 6;
    const cmRadius = 0.14;
    const cmTube = new THREE.Mesh(
      new THREE.CylinderGeometry(cmRadius, cmRadius, 0.6, 12),
      new THREE.MeshStandardMaterial({
        color: 0x7f8c8d,
        roughness: 0.5,
        metalness: 0.9,
      })
    );
    cmTube.rotation.x = Math.PI / 2;
    cmTube.rotation.z = cmAngle;
    cmTube.position.set(0, 0.3, 0);
    cmModule.add(cmTube);
  }
  // Housing frame
  const cmHousing = new THREE.Mesh(
    new THREE.BoxGeometry(0.8, 0.3, 0.2),
    new THREE.MeshStandardMaterial({
      color: 0x3d4a44,
      roughness: 0.7,
      metalness: 0.6,
    })
  );
  cmHousing.position.set(0, 0.15, 0);
  launcher.add(cmHousing);
  launcher.add(cmModule);

  // Multi-axle qurolli chassis
  const chassis = new THREE.Mesh(
    new THREE.BoxGeometry(3.5, 0.3, 2.2),
    new THREE.MeshStandardMaterial({
      color: 0x5a6e58,
      roughness: 0.8,
      metalness: 0.3,
    })
  );
  chassis.position.set(0, 0.15, 0);
  g.add(chassis);

  // Multi-axle tires (4 ta — advanced veholarning 2 tomoni)
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tire = new THREE.Mesh(
        new THREE.CylinderGeometry(0.45, 0.45, 0.8, 12),
        M.rubber
      );
      tire.rotation.z = Math.PI / 2;
      tire.position.set(sx * 1.1, 0.4, sz * 0.9);
      g.add(tire);
      // Tire hub
      const hub = new THREE.Mesh(
        new THREE.CylinderGeometry(0.2, 0.2, 0.85, 10),
        M.oliveDark
      );
      hub.rotation.z = Math.PI / 2;
      hub.position.set(sx * 1.1, 0.4, sz * 0.9);
      g.add(hub);
    }
  }

  // Outriggers / stabilizer tugunlari
  for (const sx of [-1, 1]) {
    const outrigger = new THREE.Mesh(
      new THREE.BoxGeometry(0.3, 0.1, 1.8),
      new THREE.MeshStandardMaterial({
        color: 0x3e4c36,
        roughness: 0.9,
        metalness: 0.7,
      })
    );
    outrigger.position.set(0, 0.05, sx * 0.6);
    g.add(outrigger);
  }

  // Hydraulic elevation mount (yuqori tarkib)
  const hydrant = new THREE.Mesh(
    new THREE.CylinderGeometry(0.15, 0.15, 1.2, 12),
    new THREE.MeshStandardMaterial({
      color: 0x7f8c8d,
      roughness: 0.6,
      metalness: 0.9,
    })
  );
  hydrant.rotation.x = Math.PI / 2;
  hydrant.position.set(0, 0.6, 0);
  g.add(hydrant);

  // Elevation indicator
  const elevArm = new THREE.Mesh(
    new THREE.BoxGeometry(0.1, 0.05, 1.5),
    new THREE.MeshStandardMaterial({ color: 0x5a6e58, roughness: 0.9, metalness: 0.3 })
  );
  elevArm.rotation.x = Math.PI / 2;
  elevArm.position.set(0, 1.6, 0);
  g.add(elevArm);

  // Launcher tube elevation gear
  const elevGear = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.08, 0.6, 12),
    new THREE.MeshStandardMaterial({ color: 0x7f8c8d, roughness: 0.7, metalness: 0.9 })
  );
  elevGear.rotation.x = Math.PI / 2;
  elevGear.position.set(0, 1.1, 0);
  g.add(elevGear);

  // Olim to‘q ta\'minoti
  const contactShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(4, 4),
    new THREE.MeshStandardMaterial({ color: 0x000000, transparent: true, opacity: 0.2 })
  );
  contactShadow.rotation.x = -Math.PI / 2;
  contactShadow.position.set(0, 0.01, 0);
  g.add(contactShadow);

  return { group: g, w: 4.0, d: 4.5, h: 3.0, label: 'Yuqori kuchli raketka launcher BM-30 Smerch' };
}

function buildShilka() {
  const g = new THREE.Group();
  trackSet(g, 6.4, 0.62, 1.4, 1.02);
  box(g, M.olive, 6.0, 0.95, 2.9, 0, 1.2, 0);
  box(g, M.olive, 2.9, 0.6, 1.1, 0, 1.42, 2.5, -0.45);
  // katta zenit minorasi
  box(g, M.olive, 3.3, 1.5, 3.4, 0, 1.95, -0.2);
  box(g, M.oliveDark, 3.4, 0.3, 3.5, 0, 2.75, -0.2);
  for (let i = 0; i < 4; i++) {
    gun(g, M.steel, 0.05, 2.4, -0.9 + i * 0.6, 2.2, 1.4, 0.22);
  }
  // radar kosasi
  const dish = box(g, M.oliveDark, 1.6, 0.12, 1.0, 0, 3.05, -1.5);
  dish.rotation.x = 0.35;
  box(g, M.dark, 0.3, 0.5, 0.3, 0, 2.9, -1.5);
  return { group: g, w: 3.8, d: 7.4, h: 3.2, label: 'ZSU-23-4 «Shilka» zenit qurilmasi' };
}

function buildMtlb() {
  const g = new THREE.Group();
  trackSet(g, 6.2, 0.6, 1.32, 0.95);
  box(g, M.olive, 6.0, 1.15, 2.7, 0, 1.2, 0);
  box(g, M.olive, 2.7, 0.5, 0.9, 0, 1.42, 2.6, -0.35);
  box(g, M.oliveDark, 2.7, 0.3, 0.4, 0, 1.62, 2.95, -0.35);
  const turret = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.8, 0.55, 10), M.oliveDark);
  turret.position.set(0.4, 2.0, -0.4);
  turret.castShadow = true;
  g.add(turret);
  gun(g, M.steel, 0.055, 1.3, 0.4, 2.05, 0.2);
  for (const sx of [-1, 1]) box(g, M.glass, 0.3, 0.3, 0.06, sx * 0.75, 1.75, 2.55);
  return { group: g, w: 3.5, d: 6.8, h: 2.5, label: 'MT-LB zirhli tyagachi' };
}

function buildUral() {
  const g = new THREE.Group();
  box(g, M.oliveDark, 8.0, 0.45, 2.3, 0, 0.95, 0);
  box(g, M.olive, 2.4, 1.8, 2.3, 0, 1.8, 2.7);
  box(g, M.olive, 2.2, 0.9, 1.1, 0, 1.45, 3.9);
  box(g, M.glass, 2.0, 0.75, 0.08, 0, 2.1, 3.88);
  box(g, M.canvas, 5.2, 2.2, 2.35, 0, 2.35, -1.5);
  box(g, M.dark, 5.2, 0.12, 2.4, 0, 3.45, -1.5);
  for (const sx of [-1, 1]) {
    wheel(g, 0.6, 0.42, sx * 1.25, 0.62, 3.2);
    wheel(g, 0.6, 0.42, sx * 1.25, 0.62, -0.4);
    wheel(g, 0.6, 0.42, sx * 1.25, 0.62, -3.0);
  }
  box(g, M.steel, 0.3, 0.3, 0.2, -1.0, 1.4, 3.95);
  box(g, M.oliveDark, 0.6, 0.4, 0.3, 1.0, 2.4, 2.4);
  return { group: g, w: 3.4, d: 8.6, h: 3.5, label: 'Ural-4320 yuk mashinasi' };
}

const BUILDERS = {
  t72: buildT72,
  bmp2: buildBmp2,
  btr82a: buildBtr82a,
  '2s1': build2s1,
  bm21: buildBm21,
  heavyLauncher: buildHeavyLauncher,
  shilka: buildShilka,
  mtlb: buildMtlb,
  ural: buildUral,
};

/* ---------------- askar (instanced, arzon draw call) ---------------- */

function soldierGeometry() {
  const B = (w, h, d, x, y, z) => {
    const g = new THREE.BoxGeometry(w, h, d);
    g.translate(x, y, z);
    return g;
  };
  const S = (r, x, y, z, phi = Math.PI) => {
    const g = new THREE.SphereGeometry(r, 10, 8, 0, Math.PI * 2, 0, phi);
    g.translate(x, y, z);
    return g;
  };
  return {
    // oyoqlar, tana, qo'llar
    uniform: mergeGeometries([
      B(0.17, 0.64, 0.19, -0.11, 0.48, 0),
      B(0.17, 0.64, 0.19, 0.11, 0.48, 0),
      B(0.44, 0.64, 0.24, 0, 1.1, 0),
      B(0.13, 0.58, 0.17, -0.28, 1.08, 0.02),
      B(0.13, 0.58, 0.17, 0.28, 1.08, 0.02),
    ]),
    // bronjilet
    uniformDark: mergeGeometries([B(0.48, 0.46, 0.3, 0, 1.18, 0)]),
    // bosh
    skin: mergeGeometries([S(0.11, 0, 1.56, 0.01)]),
    // kaska
    helmet: mergeGeometries([S(0.135, 0, 1.58, 0.005, Math.PI * 0.62)]),
    // avtomat
    black: mergeGeometries([
      B(0.06, 0.1, 0.72, 0.29, 1.04, 0.24),
      B(0.07, 0.24, 0.1, 0.29, 0.92, 0.12),
      B(0.11, 0.15, 0.2, 0.29, 1.1, -0.12),
    ]),
    // etiklar
    dark: mergeGeometries([B(0.16, 0.15, 0.3, -0.11, 0.08, 0.03), B(0.16, 0.15, 0.3, 0.11, 0.08, 0.03)]),
  };
}

/* ---------------- garnizon ---------------- */

export function createGarrison(scene, { terrainHeight, vehicleSpots = [], soldierSpots = [] }) {
  const group = new THREE.Group();
  group.name = 'garnizon';
  scene.add(group);

  const colliders = [];
  const soldiers = [];
  let time = 0;

  for (const spot of vehicleSpots) {
    const build = BUILDERS[spot.type];
    if (!build) continue;
    const v = build();
    const gy = terrainHeight(spot.x, spot.z);
    v.group.position.set(spot.x, gy, spot.z);
    v.group.rotation.y = spot.rot;
    group.add(v.group);

    const swapped = Math.abs(Math.sin(spot.rot)) > 0.7;
    const w = swapped ? v.d : v.w;
    const d = swapped ? v.w : v.d;
    colliders.push({
      minX: spot.x - w / 2,
      maxX: spot.x + w / 2,
      minY: gy,
      maxY: gy + v.h,
      minZ: spot.z - d / 2,
      maxZ: spot.z + d / 2,
      hp: 520,
      maxHp: 520,
      destructible: true,
      isWall: false,
      label: v.label,
      instance: null,
      mesh: v.group,
      destroyed: false,
    });
  }

  // askarlar: bitta instanced mesh har bir material uchun
  const soldierMeshes = [];
  if (soldierSpots.length) {
    const geos = soldierGeometry();
    const mats = {
      uniform: M.uniform,
      uniformDark: M.uniformDark,
      skin: M.skin,
      helmet: M.helmet,
      black: M.black,
      dark: M.dark,
    };
    for (const key of Object.keys(geos)) {
      const im = new THREE.InstancedMesh(geos[key], mats[key], soldierSpots.length);
      im.castShadow = true;
      im.receiveShadow = true;
      im.frustumCulled = false;
      group.add(im);
      soldierMeshes.push(im);
    }
  }

  for (const spot of soldierSpots) {
    soldiers.push({
      x: spot.x,
      z: spot.z,
      y: terrainHeight(spot.x, spot.z),
      rot: spot.rot,
      phase: Math.random() * Math.PI * 2,
    });
  }

  const tmpM = new THREE.Matrix4();
  const tmpQ = new THREE.Quaternion();
  const tmpV = new THREE.Vector3();
  const ONE = new THREE.Vector3(1, 1, 1);
  const UP = new THREE.Vector3(0, 1, 0);

  function placeSoldiers(t) {
    for (let i = 0; i < soldiers.length; i++) {
      const s = soldiers[i];
      const w = t * 0.6 + s.phase;
      tmpV.set(s.x, s.y + Math.sin(w * 1.4) * 0.012, s.z);
      tmpQ.setFromAxisAngle(UP, s.rot + Math.sin(w * 0.35) * 0.16);
      tmpM.compose(tmpV, tmpQ, ONE);
      for (const im of soldierMeshes) im.setMatrixAt(i, tmpM);
    }
    for (const im of soldierMeshes) im.instanceMatrix.needsUpdate = true;
  }
  placeSoldiers(0);

  function update(dt) {
    time += dt;
    placeSoldiers(time);
  }

  return { group, colliders, update, soldiers };
}
