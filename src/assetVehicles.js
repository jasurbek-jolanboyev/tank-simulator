// Asset vehicles: QALQON (4x4, 12.7 mm MG) and S-400 TEL (8x8, 4 konteyner).
// Ranglar T-14/BTR-82A palitrasi bilan bir xil (olive drab + kamuflaj).
import * as THREE from 'three';

/* ---------------- umumiy materiallar ---------------- */

// T-14 dagi armor ranglari bilan aynan bir xil
const ARMOR = 0x2e342c;
const ARMOR_MID = 0x353f30;
const ARMOR_DARK = 0x202518;
const ARMOR_LIGHT = 0x404a3e;

function camoTexture() {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  g.fillStyle = '#2e342c';
  g.fillRect(0, 0, size, size);

  const blot = (color, count, rMin, rMax) => {
    g.fillStyle = color;
    for (let i = 0; i < count; i++) {
      const cx = Math.random() * size;
      const cy = Math.random() * size;
      const r = rMin + Math.random() * (rMax - rMin);
      g.beginPath();
      const pts = 7 + Math.floor(Math.random() * 4);
      for (let p = 0; p <= pts; p++) {
        const a = (p / pts) * Math.PI * 2;
        const rr = r * (0.62 + Math.random() * 0.55);
        const x = cx + Math.cos(a) * rr;
        const y = cy + Math.sin(a) * rr;
        if (p === 0) g.moveTo(x, y);
        else g.lineTo(x, y);
      }
      g.closePath();
      g.fill();
    }
  };
  blot('#353f30', 26, 14, 34);
  blot('#202518', 20, 10, 26);
  blot('#3d4a35', 16, 8, 20);
  blot('#3b3226', 10, 6, 16);

  // eskirish / chang izlari
  for (let i = 0; i < 900; i++) {
    g.fillStyle = Math.random() < 0.5 ? 'rgba(120,126,104,0.10)' : 'rgba(16,18,14,0.12)';
    g.fillRect(Math.random() * size, Math.random() * size, 1 + Math.random() * 2, 1 + Math.random() * 2);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const camoMap = camoTexture();

const rubber = new THREE.MeshStandardMaterial({ color: 0x151714, roughness: 0.96, metalness: 0.02 });
const steel = new THREE.MeshStandardMaterial({ color: 0x959ba5, roughness: 0.38, metalness: 0.9 });
const darkSteel = new THREE.MeshStandardMaterial({ color: 0x484c46, roughness: 0.45, metalness: 0.75 });
const glass = new THREE.MeshStandardMaterial({ color: 0x0d1614, roughness: 0.12, metalness: 0.8 });
const lensWarm = new THREE.MeshStandardMaterial({
  color: 0xe8e2c4, emissive: 0xfff2c0, emissiveIntensity: 0.55, roughness: 0.15, metalness: 0.1,
});
const lensRed = new THREE.MeshStandardMaterial({
  color: 0x4a0f0a, emissive: 0xc01f0a, emissiveIntensity: 0.7, roughness: 0.4,
});
const blackout = new THREE.MeshStandardMaterial({ color: 0x14181a, roughness: 0.6, metalness: 0.3 });

// korpus materiallari (kamuflaj + tank bilan bir xil ohang)
const bodyMat = new THREE.MeshStandardMaterial({
  color: 0xffffff, map: camoMap, roughness: 0.78, metalness: 0.16,
});
const bodyMid = new THREE.MeshStandardMaterial({
  color: 0xb9c0ad, map: camoMap, roughness: 0.72, metalness: 0.18,
});
const bodyDark = new THREE.MeshStandardMaterial({ color: ARMOR_DARK, roughness: 0.8, metalness: 0.12 });
const bodyLight = new THREE.MeshStandardMaterial({ color: ARMOR_LIGHT, roughness: 0.68, metalness: 0.2 });
const panelMat = new THREE.MeshStandardMaterial({ color: ARMOR_MID, roughness: 0.74, metalness: 0.2 });

/* ---------------- antidron moduli ---------------- */

// 2x3 modul (assets rasmlaridagi kabi): korpus + quvurlar + halqalar.
export function apsModule(rows, cols, housingMat, faceMat, tubeMat, rimMat) {
  const grp = new THREE.Group();
  const pitchX = 0.26;
  const pitchY = 0.26;
  const w = cols * pitchX + 0.12;
  const h = rows * pitchY + 0.12;
  grp.add(new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.14), housingMat));
  grp.add(new THREE.Mesh(new THREE.BoxGeometry(w - 0.04, h - 0.04, 0.04), faceMat));
  grp.add(new THREE.Mesh(new THREE.BoxGeometry(w - 0.1, h - 0.1, 0.02), housingMat));

  // har bir naycha alohida kuzatiladi (qarshi-dron otishishi uchun)
  const cylinders = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = (c - (cols - 1) / 2) * pitchX;
      const y = (r - (rows - 1) / 2) * pitchY;
      const meshes = [
        new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.08, 10), rimMat),
        new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.13, 10), tubeMat),
        new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.1, 8), housingMat),
      ];
      const zs = [0.01, 0.03, 0.06];
      for (let k = 0; k < meshes.length; k++) {
        const m = meshes[k];
        m.position.set(x, y, zs[k]);
        m.rotation.x = Math.PI / 2; // og'iz old tomonga (+Z) qaraydi
        grp.add(m);
      }
      cylinders.push({ used: false, meshes });
    }
  }
  grp.cylinders = cylinders;
  return grp;
}

function podMats() {
  return {
    housing: new THREE.MeshStandardMaterial({ color: 0x333c2c, roughness: 0.78, metalness: 0.18 }),
    face: new THREE.MeshStandardMaterial({ color: 0x262d20, roughness: 0.74, metalness: 0.2 }),
    tube: new THREE.MeshStandardMaterial({ color: 0x101210, roughness: 0.7, metalness: 0.3 }),
    rim: new THREE.MeshStandardMaterial({ color: 0x6f7768, roughness: 0.45, metalness: 0.8 }),
  };
}

/* ================================================================== *
 *  QALQON — 4x4 yengil zirhli avtomobil (12.7 mm pulemyot)
 * ================================================================== */

export function createQalqon() {
  const g = new THREE.Group();
  g.name = 'QALQON';
  const pm = podMats();

  /* --- shassi --- */
  for (const sz of [-0.92, 0.92]) {
    mesh(g, new THREE.BoxGeometry(5.0, 0.3, 0.28), bodyDark, 0.1, 0.98, sz);
  }

  /* --- korpus --- */
  // pastki korpus
  mesh(g, new THREE.BoxGeometry(5.25, 0.86, 2.4), bodyMat, 0.05, 1.4, 0);
  // old burun (qiya)
  mesh(g, new THREE.BoxGeometry(1.5, 0.78, 2.34), bodyMat, 2.0, 1.62, 0);
  mesh(g, new THREE.BoxGeometry(0.9, 0.1, 2.36), bodyLight, 2.62, 1.98, 0, 0, 0, -0.24);
  // old qiya zirh plitasi
  mesh(g, new THREE.BoxGeometry(1.75, 0.12, 2.42), bodyLight, 1.42, 2.02, 0, 0, 0, -0.55);
  // desant bo'linmasi (yuqori korpus)
  mesh(g, new THREE.BoxGeometry(3.3, 1.12, 2.36), bodyMat, -0.72, 2.06, 0);
  // tom paneli
  mesh(g, new THREE.BoxGeometry(3.34, 0.1, 2.4), bodyLight, -0.72, 2.66, 0);
  // yon zirh qoplamalari (add-on armor)
  for (const side of [-1, 1]) {
    mesh(g, new THREE.BoxGeometry(3.6, 0.6, 0.09), bodyLight, -0.6, 1.62, side * 1.22);
    // eshik
    mesh(g, new THREE.BoxGeometry(1.28, 1.0, 0.08), bodyMid, -0.35, 2.02, side * 1.21);
    mesh(g, new THREE.BoxGeometry(0.1, 0.06, 0.1), steel, -0.34, 1.92, side * 1.27); // tutqich
    mesh(g, new THREE.BoxGeometry(0.06, 0.24, 0.05), darkSteel, -1.0, 2.02, side * 1.24); // ilgak
    // ko'rish oynasi (ballistic vision block)
    mesh(g, new THREE.BoxGeometry(0.26, 0.2, 0.07), glass, 0.22, 2.34, side * 1.22);
    // yon qanot / mudguard
    mesh(g, new THREE.BoxGeometry(1.7, 0.09, 0.52), bodyDark, 1.58, 1.16, side * 1.08);
    mesh(g, new THREE.BoxGeometry(1.7, 0.09, 0.52), bodyDark, -1.55, 1.16, side * 1.08);
    // zinapoya
    mesh(g, new THREE.BoxGeometry(0.4, 0.05, 0.16), darkSteel, -1.15, 1.0, side * 1.26);
    // yon antenna
    mesh(g, new THREE.CylinderGeometry(0.014, 0.018, 1.3, 6), darkSteel, -2.1, 3.3, side * 0.82);
  }

  /* --- old qism: qopqoq, panjara, faralar --- */
  mesh(g, new THREE.BoxGeometry(0.14, 0.86, 2.3), bodyMid, 2.78, 1.5, 0);
  for (let i = 0; i < 5; i++) {
    mesh(g, new THREE.BoxGeometry(0.06, 0.07, 1.5), bodyDark, 2.85, 1.2 + i * 0.14, 0);
  }
  for (const sz of [-0.78, 0.78]) {
    // asosiy fara
    mesh(g, new THREE.CylinderGeometry(0.15, 0.15, 0.1, 14), bodyDark, 2.9, 1.86, sz, 0, 0, Math.PI / 2);
    mesh(g, new THREE.CylinderGeometry(0.12, 0.12, 0.04, 14), lensWarm, 2.95, 1.86, sz, 0, 0, Math.PI / 2);
    // qora yoritish (blackout) chiroq
    mesh(g, new THREE.BoxGeometry(0.07, 0.1, 0.16), blackout, 2.9, 1.56, sz * 1.05);
  }
  // bamper + vinch
  mesh(g, new THREE.BoxGeometry(0.34, 0.42, 2.46), bodyDark, 3.0, 1.02, 0);
  mesh(g, new THREE.CylinderGeometry(0.11, 0.11, 0.5, 12), darkSteel, 3.14, 1.06, 0, 0, 0, Math.PI / 2);
  mesh(g, new THREE.CylinderGeometry(0.05, 0.05, 0.26, 8), steel, 3.18, 0.86, 0, 0, 0, Math.PI / 2);
  for (const sz of [-0.86, 0.86]) {
    mesh(g, new THREE.BoxGeometry(0.14, 0.22, 0.1), steel, 3.16, 0.88, sz); // tortish ilgagi
  }

  /* --- old oyna (3 bo'lak ballistik shisha) --- */
  mesh(g, new THREE.BoxGeometry(0.1, 0.78, 2.16), bodyMid, 1.28, 2.42, 0, 0, 0, 0.36);
  for (const sz of [-0.7, 0, 0.7]) {
    mesh(g, new THREE.BoxGeometry(0.06, 0.6, 0.62), glass, 1.24, 2.44, sz, 0, 0, 0.36);
  }
  for (const sz of [-0.36, 0.36]) {
    mesh(g, new THREE.BoxGeometry(0.05, 0.44, 0.05), bodyDark, 1.19, 2.05, sz, 0, 0, 0.36); // dvornik
  }
  // yon oynalar
  for (const side of [-1, 1]) {
    mesh(g, new THREE.BoxGeometry(0.72, 0.5, 0.07), glass, 0.55, 2.4, side * 1.2);
  }

  /* --- tom: lyuk, pulemyot ustasi minorasi --- */
  // komandir lyuki
  mesh(g, new THREE.CylinderGeometry(0.42, 0.44, 0.1, 18), bodyLight, -1.25, 2.73, -0.45);
  mesh(g, new THREE.CylinderGeometry(0.4, 0.4, 0.06, 18), bodyDark, -1.25, 2.8, -0.45);
  mesh(g, new THREE.BoxGeometry(0.3, 0.05, 0.05), steel, -1.25, 2.85, -0.05); // lyuk tutqichi
  // desant lyuki
  mesh(g, new THREE.BoxGeometry(1.1, 0.09, 0.9), bodyMid, -0.1, 2.74, 0.55);
  mesh(g, new THREE.CylinderGeometry(0.03, 0.03, 0.5, 6), steel, -0.1, 2.78, 0.1, 0, 0, Math.PI / 2);

  /* --- pulemyot ustasi minorasi (12.7 mm) — aylanadi va stvol ko'tariladi --- */
  const cupola = new THREE.Group();
  cupola.position.set(0.15, 2.76, -0.5);
  g.add(cupola);
  cupola.add(mesh(cupola, new THREE.CylinderGeometry(0.5, 0.54, 0.3, 18), bodyMid, 0, 0.16, 0));
  cupola.add(mesh(cupola, new THREE.CylinderGeometry(0.44, 0.44, 0.06, 18), bodyDark, 0, 0.33, 0));
  // pulemyotchi qalqoni (yon tomonlarda)
  for (const sz of [-0.42, 0.42]) {
    cupola.add(mesh(cupola, new THREE.BoxGeometry(0.62, 0.42, 0.05), bodyLight, 0.16, 0.5, sz));
  }

  // ko'tariluvchi qurol uzeli
  const gunMount = new THREE.Group();
  gunMount.position.set(0.04, 0.5, 0);
  cupola.add(gunMount);
  const recoilGrp = new THREE.Group();
  gunMount.add(recoilGrp);

  // pulemyot tanasi
  recoilGrp.add(mesh(recoilGrp, new THREE.BoxGeometry(0.26, 0.3, 0.26), bodyDark, 0, -0.02, 0));
  recoilGrp.add(mesh(recoilGrp, new THREE.BoxGeometry(0.5, 0.22, 0.2), darkSteel, 0.34, 0.0, 0));
  // stvol
  recoilGrp.add(mesh(recoilGrp, new THREE.CylinderGeometry(0.045, 0.05, 1.05, 12), darkSteel, 1.02, 0, 0, 0, 0, Math.PI / 2));
  recoilGrp.add(mesh(recoilGrp, new THREE.CylinderGeometry(0.075, 0.075, 0.16, 12), steel, 1.56, 0, 0, 0, 0, Math.PI / 2));
  // o'q qutisi
  recoilGrp.add(mesh(recoilGrp, new THREE.BoxGeometry(0.34, 0.26, 0.2), bodyMid, -0.22, -0.02, 0.3));
  // ko'rish moslamasi
  recoilGrp.add(mesh(recoilGrp, new THREE.BoxGeometry(0.2, 0.12, 0.16), blackout, 0.06, 0.2, 0));
  // tutqichlar
  for (const sz of [-0.36, 0.36]) {
    cupola.add(mesh(cupola, new THREE.CylinderGeometry(0.018, 0.018, 0.24, 6), steel, -0.05, 0.5, sz, 0, 0, Math.PI / 2));
  }

  // stvol uchi (otish nuqtasi)
  const muzzle = new THREE.Object3D();
  muzzle.position.set(1.66, 0, 0);
  recoilGrp.add(muzzle);
  let mgRecoil = 0;

  /* --- antidron modullari (assets/car.png bo'yicha) --- */
  // qarshi-dron tizimi uchun har bir modul ro'yxatga olinadi
  const apsModules = [];
  const mountPod = (pod, side) => {
    g.add(pod);
    apsModules.push({ group: pod, cylinders: pod.cylinders, side });
    return pod;
  };
  for (const sz of [-0.72, 0.72]) {
    const pod = apsModule(2, 3, pm.housing, pm.face, pm.tube, pm.rim);
    pod.position.set(2.92, 1.22, sz);
    pod.rotation.y = Math.PI / 2;
    pod.scale.setScalar(1.05);
    mountPod(pod, sz > 0 ? 'right' : 'left');
  }
  for (const side of [-1, 1]) {
    for (const px of [-1.5, -0.2]) {
      const pod = apsModule(2, 3, pm.housing, pm.face, pm.tube, pm.rim);
      pod.position.set(px, 1.72, side * 1.3);
      pod.rotation.y = side > 0 ? 0 : Math.PI;
      mountPod(pod, side > 0 ? 'right' : 'left');
    }
  }
  for (const sz of [-0.6, 0.6]) {
    const pod = apsModule(2, 3, pm.housing, pm.face, pm.tube, pm.rim);
    pod.position.set(-2.52, 1.86, sz);
    pod.rotation.y = -Math.PI / 2;
    pod.scale.setScalar(0.95);
    mountPod(pod, 'rear');
  }
  // tom usti moduli
  const roofPod = apsModule(2, 3, pm.housing, pm.face, pm.tube, pm.rim);
  roofPod.position.set(1.0, 2.86, 0.42);
  roofPod.rotation.y = Math.PI / 2;
  roofPod.scale.setScalar(0.95);
  mountPod(roofPod, 'top');
  mesh(g, new THREE.CylinderGeometry(0.22, 0.24, 0.16, 12), bodyDark, 1.0, 2.74, 0.42);

  /* --- tutun granatalari --- */
  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const tube = mesh(g, new THREE.CylinderGeometry(0.07, 0.07, 0.26, 10), bodyDark, -2.35 + i * 0.2, 2.5, side * 1.1);
      tube.rotation.set(0, 0, -1.1);
      tube.rotation.z = -1.15;
    }
  }

  /* --- orqa qism: eshik, zaxira g'ildirak, kanistrlar, to'r --- */
  mesh(g, new THREE.BoxGeometry(0.12, 1.05, 1.5), bodyMid, -2.4, 2.06, 0);
  mesh(g, new THREE.BoxGeometry(0.07, 0.1, 0.28), steel, -2.46, 2.06, 0.35);
  // orqa chiroqlar
  for (const sz of [-0.85, 0.85]) {
    mesh(g, new THREE.BoxGeometry(0.07, 0.18, 0.2), lensRed, -2.44, 1.42, sz);
  }
  // zaxira g'ildirak
  wheel(g, -2.35, 1.55, 1.16, 0.5, 0.3);
  // kanistrlar
  for (const sz of [-0.45, -0.05]) {
    mesh(g, new THREE.BoxGeometry(0.26, 0.42, 0.34), bodyLight, -2.1, 1.32, sz);
    mesh(g, new THREE.BoxGeometry(0.28, 0.05, 0.36), bodyDark, -2.1, 1.54, sz);
  }
  // kamuflaj to'r o'rami (tom orqasida)
  mesh(g, new THREE.CylinderGeometry(0.16, 0.16, 1.3, 10), bodyMid, -1.9, 2.76, 0.72, 0, 0, Math.PI / 2);
  // egzoz
  mesh(g, new THREE.CylinderGeometry(0.07, 0.07, 1.1, 8), darkSteel, -1.6, 2.4, -1.16);

  /* --- g'ildiraklar, fara himoyasi --- */
  for (const wx of [1.62, -1.6]) {
    for (const wz of [-1.06, 1.06]) {
      wheel(g, wx, 0.68, wz, 0.68, 0.5);
    }
  }
  for (const wx of [1.62, -1.6]) {
    for (const wz of [-1.06, 1.06]) {
      mesh(g, new THREE.BoxGeometry(1.5, 0.06, 0.5), bodyDark, wx, 1.34, wz * 1.0);
    }
  }

  return {
    group: g,
    turret: cupola,
    gunPitch: gunMount,
    muzzle,
    apsModules,
    update(dt) {
      if (mgRecoil > 0.001) {
        mgRecoil *= Math.exp(-16 * dt);
        recoilGrp.position.x = -0.15 * mgRecoil;
      } else {
        recoilGrp.position.x = 0;
      }
    },
    recoilNow() {
      mgRecoil = 1;
    },
  };
}

/* ================================================================== *
 *  S-400 TEL — 8x8 shassi, 4 ta ko'tarilgan konteyner (jang holati)
 * ================================================================== */

export function createS400() {
  const g = new THREE.Group();
  g.name = 'S-400';
  const pm = podMats();

  /* --- shassi --- */
  for (const sz of [-0.98, 0.98]) {
    mesh(g, new THREE.BoxGeometry(10.4, 0.34, 0.34), bodyDark, 0, 1.0, sz);
  }
  // platforma
  mesh(g, new THREE.BoxGeometry(9.6, 0.28, 2.5), bodyMat, -0.1, 1.34, 0);
  // yon platformalar / fyuzelyaj
  for (const side of [-1, 1]) {
    mesh(g, new THREE.BoxGeometry(9.4, 0.5, 0.16), bodyMid, -0.1, 1.14, side * 1.22);
  }
  // orqa tayanch rama
  mesh(g, new THREE.BoxGeometry(1.0, 0.9, 2.44), bodyDark, -4.95, 1.5, 0);

  /* --- kabina --- */
  mesh(g, new THREE.BoxGeometry(2.55, 1.72, 2.5), bodyMat, 3.85, 2.2, 0);
  mesh(g, new THREE.BoxGeometry(2.62, 0.12, 2.56), bodyLight, 3.85, 3.08, 0);
  // old oyna
  mesh(g, new THREE.BoxGeometry(0.12, 0.86, 2.16), glass, 5.05, 2.56, 0, 0, 0, 0.12);
  // dvorniklar
  for (const sz of [-0.5, 0.5]) {
    mesh(g, new THREE.BoxGeometry(0.05, 0.5, 0.05), bodyDark, 5.0, 2.16, sz, 0, 0, 0.35);
  }
  // yon oynalar
  for (const side of [-1, 1]) {
    mesh(g, new THREE.BoxGeometry(0.9, 0.56, 0.08), glass, 4.3, 2.5, side * 1.26);
    // ko'zgu
    mesh(g, new THREE.CylinderGeometry(0.022, 0.022, 0.44, 6), darkSteel, 4.75, 2.86, side * 1.42);
    mesh(g, new THREE.BoxGeometry(0.08, 0.3, 0.16), bodyDark, 4.75, 3.12, side * 1.46);
  }
  // panjara
  for (let i = 0; i < 5; i++) {
    mesh(g, new THREE.BoxGeometry(0.08, 0.075, 1.9), bodyDark, 5.1, 1.5 + i * 0.14, 0);
  }
  // faralar
  for (const sz of [-0.86, 0.86]) {
    mesh(g, new THREE.CylinderGeometry(0.16, 0.16, 0.1, 14), bodyDark, 5.12, 1.24, sz, 0, 0, Math.PI / 2);
    mesh(g, new THREE.CylinderGeometry(0.13, 0.13, 0.05, 14), lensWarm, 5.17, 1.24, sz, 0, 0, Math.PI / 2);
  }
  // bamper
  mesh(g, new THREE.BoxGeometry(0.36, 0.5, 2.6), bodyDark, 5.2, 1.02, 0);
  // tom usti lyuk + antenna
  mesh(g, new THREE.CylinderGeometry(0.3, 0.32, 0.12, 14), bodyLight, 3.9, 3.16, -0.6);
  mesh(g, new THREE.CylinderGeometry(0.018, 0.022, 1.7, 6), darkSteel, 3.2, 3.9, 0.9);

  /* --- orqa modul: uskunalar, kabel barabanlari --- */
  mesh(g, new THREE.BoxGeometry(2.0, 1.05, 2.4), bodyMid, -4.05, 1.95, 0);
  mesh(g, new THREE.BoxGeometry(2.02, 0.1, 2.42), bodyLight, -4.05, 2.5, 0);
  for (let i = 0; i < 4; i++) {
    mesh(g, new THREE.BoxGeometry(0.07, 0.42, 1.9), bodyDark, -3.9 - i * 0.16, 1.95, 0);
  }
  for (const side of [-1, 1]) {
    // kabel barabani
    mesh(g, new THREE.CylinderGeometry(0.34, 0.34, 0.3, 14), darkSteel, -4.4, 2.0, side * 1.3, 0, 0, Math.PI / 2);
    mesh(g, new THREE.CylinderGeometry(0.16, 0.16, 0.34, 12), bodyDark, -4.4, 2.0, side * 1.3, 0, 0, Math.PI / 2);
  }
  // egzoz trubasi
  mesh(g, new THREE.CylinderGeometry(0.09, 0.09, 1.3, 8), darkSteel, 2.3, 2.1, -1.3);
  // zaxira g'ildirak
  wheel(g, -5.6, 1.36, 0, 0.5, 0.28);

  /* --- 4 ta konteyner — jang holatida TIK ko'tarilgan (~76°) --- */
  const launcher = new THREE.Group();
  launcher.position.set(-3.35, 1.85, 0); // orqa sharnir
  launcher.rotation.z = 1.33; // ~76° yuqoriga
  g.add(launcher);

  // ko'tarish ramasi (konteynerlar ostidagi kuchli to'sin)
  launcher.add(mesh(launcher, new THREE.BoxGeometry(7.0, 0.22, 2.72), bodyDark, 3.35, -0.9, 0));
  for (const sz of [-1.3, 1.3]) {
    launcher.add(mesh(launcher, new THREE.BoxGeometry(7.0, 0.18, 0.18), bodyLight, 3.35, 0.9, sz));
    for (let i = 0; i < 4; i++) {
      launcher.add(mesh(launcher, new THREE.BoxGeometry(0.14, 1.95, 0.14), bodyMid, 0.4 + i * 2.0, 0.0, sz));
    }
  }
  for (let i = 0; i < 4; i++) {
    launcher.add(mesh(launcher, new THREE.BoxGeometry(0.16, 0.16, 2.78), bodyMid, 0.4 + i * 2.0, 0.9, 0));
  }
  // orqa sharnir o'qi
  launcher.add(mesh(launcher, new THREE.CylinderGeometry(0.16, 0.16, 2.7, 12), darkSteel, 0, -0.95, 0, 0, 0, Math.PI / 2));

  // konteynerlar (2x2)
  const canister = (ty, tz) => {
    // asosiy silindr
    launcher.add(mesh(launcher, new THREE.CylinderGeometry(0.62, 0.62, 6.3, 20), bodyMat, 3.4, ty, tz, 0, 0, Math.PI / 2));
    // oldingi konus qopqoq
    launcher.add(mesh(launcher, new THREE.CylinderGeometry(0.36, 0.62, 0.85, 20), bodyLight, 6.95, ty, tz, 0, 0, Math.PI / 2));
    // konus uchi (qizil ogohlantirish)
    launcher.add(mesh(launcher, new THREE.CylinderGeometry(0.2, 0.36, 0.18, 18), lensRed, 7.4, ty, tz, 0, 0, Math.PI / 2));
    // orqa qopqoq
    launcher.add(mesh(launcher, new THREE.CylinderGeometry(0.64, 0.64, 0.22, 20), bodyDark, 0.25, ty, tz, 0, 0, Math.PI / 2));
    // halqalar
    for (const rx of [1.6, 3.4, 5.6]) {
      launcher.add(mesh(launcher, new THREE.CylinderGeometry(0.645, 0.645, 0.1, 20), bodyDark, rx, ty, tz, 0, 0, Math.PI / 2));
    }
    // yon belgi chizig'i
    launcher.add(mesh(launcher, new THREE.BoxGeometry(4.6, 0.06, 0.04), bodyLight, 3.6, ty + 0.6, tz + 0.4));
  };
  for (const ty of [-0.66, 0.66]) {
    for (const tz of [-0.72, 0.72]) canister(ty, tz);
  }

  // konteyner uchidagi otish nuqtasi (tik holatda eng yuqori nuqta)
  const muzzle = new THREE.Object3D();
  muzzle.position.set(7.55, 0, 0);
  launcher.add(muzzle);

  // gidravlik ko'tarish silindrlari: platforma -> rama
  const cosA = Math.cos(1.33);
  const sinA = Math.sin(1.33);
  for (const side of [-1, 1]) {
    const base = new THREE.Vector3(0.2, 1.5, side * 1.12);
    const mid = new THREE.Vector3(
      -3.35 + 2.5 * cosA - -0.95 * sinA,
      1.85 + 2.5 * sinA + -0.95 * cosA,
      side * 1.12
    );
    strut(g, base, mid, 0.11, steel);
    // silindr gilzasi (pastroq qismi qalinroq)
    const sleeve = base.clone().lerp(mid, 0.32);
    strut(g, base, sleeve, 0.15, bodyDark);
  }

  /* --- jang holati: tayanch oyoqlari (domkrat) ochilgan --- */
  for (const sx of [3.4, -3.2]) {
    for (const sz of [-1.3, 1.3]) {
      mesh(g, new THREE.CylinderGeometry(0.12, 0.12, 0.9, 10), steel, sx, 0.9, sz);
      mesh(g, new THREE.CylinderGeometry(0.11, 0.11, 0.7, 8), darkSteel, sx, 0.42, sz);
      mesh(g, new THREE.BoxGeometry(0.5, 0.1, 0.5), bodyDark, sx, 0.12, sz);
    }
  }

  /* --- orqa mast: kuzatuv radari + antenna --- */
  const mast = new THREE.Group();
  mast.position.set(-4.9, 1.5, 0);
  g.add(mast);
  mast.add(mesh(mast, new THREE.CylinderGeometry(0.1, 0.12, 2.4, 10), bodyDark, 0, 1.2, 0));
  mast.add(mesh(mast, new THREE.BoxGeometry(0.34, 0.5, 0.9), bodyLight, 0, 2.4, 0));
  mast.add(mesh(mast, new THREE.BoxGeometry(0.08, 0.34, 0.7), bodyDark, 0.2, 2.4, 0));
  // radar paneli
  const radar = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.42, 0.86), bodyMid);
  radar.position.set(0.26, 2.42, 0);
  mast.add(radar);
  for (const sz of [-0.3, 0, 0.3]) {
    mast.add(mesh(mast, new THREE.BoxGeometry(0.04, 0.3, 0.1), blackout, 0.32, 2.42, sz));
  }
  // antenna tayoqlari
  for (const sz of [-0.5, 0.5]) {
    mast.add(mesh(mast, new THREE.CylinderGeometry(0.016, 0.02, 1.5, 6), darkSteel, 0, 3.2, sz));
  }

  /* --- yon antidron modullari (assets rasmidagi kabi) --- */
  const apsModules = [];
  const mountPod = (pod, parent, side) => {
    parent.add(pod);
    apsModules.push({ group: pod, cylinders: pod.cylinders, side });
    return pod;
  };
  for (const side of [-1, 1]) {
    const pod = apsModule(2, 3, pm.housing, pm.face, pm.tube, pm.rim);
    pod.position.set(3.45, 2.16, side * 1.38);
    pod.rotation.y = side > 0 ? 0 : Math.PI;
    mountPod(pod, g, side > 0 ? 'right' : 'left');
    for (const px of [-0.4, -2.8]) {
      const p2 = apsModule(2, 3, pm.housing, pm.face, pm.tube, pm.rim);
      p2.position.set(px, 1.5, side * 1.34);
      p2.rotation.y = side > 0 ? 0 : Math.PI;
      p2.scale.setScalar(0.92);
      mountPod(p2, g, side > 0 ? 'right' : 'left');
    }
  }
  // kabina tomidagi modul
  mesh(g, new THREE.BoxGeometry(0.7, 0.32, 0.94), bodyDark, 3.85, 3.28, 0);
  const roofPod = apsModule(2, 2, pm.housing, pm.face, pm.tube, pm.rim);
  roofPod.position.set(3.85, 3.56, 0);
  roofPod.rotation.y = Math.PI / 2;
  mountPod(roofPod, g, 'top');

  /* --- tik ko'tarilgan konteyner ramasidagi antidron modullari ---
     (rama bilan birga ko'tariladi, shuning uchun launcher ichiga o'rnatiladi) */
  for (const lx of [1.2, 4.4]) {
    for (const side of [-1, 1]) {
      const pod = apsModule(2, 3, pm.housing, pm.face, pm.tube, pm.rim);
      pod.position.set(lx, 0.02, side * 1.46);
      pod.rotation.y = side > 0 ? 0 : Math.PI;
      pod.scale.setScalar(0.9);
      // ushlagich kronshteyn
      launcher.add(mesh(launcher, new THREE.BoxGeometry(0.12, 0.44, 0.14), bodyDark, lx, 0.02, side * 1.37));
      mountPod(pod, launcher, side > 0 ? 'raised-right' : 'raised-left');
    }
  }

  /* --- yurish qismi: 8 g'ildirak (4 o'q) --- */
  for (const wx of [3.35, 1.55, -1.35, -3.35]) {
    for (const wz of [-1.26, 1.26]) {
      wheel(g, wx, 0.7, wz, 0.7, 0.56);
      // g'ildirak usti qanoti
      mesh(g, new THREE.BoxGeometry(1.6, 0.07, 0.6), bodyDark, wx, 1.5, wz);
    }
  }

  return {
    group: g,
    turret: null,
    gunPitch: null,
    steerPart: launcher, // rul bo'yicha buriladigan ko'tarilgan rama
    muzzle,
    apsModules,
    update() {},
    recoilNow() {},
  };
}

/* ---------------- yordamchilar ---------------- */

// ikki nuqta orasiga silindr (gidravlik silindr, tayanch va h.k.)
function strut(parent, a, b, radius, mat) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  if (len < 0.001) return null;
  const m = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, len, 10), mat);
  m.position.copy(a).addScaledVector(dir, 0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

function mesh(parent, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  if (rx || ry || rz) m.rotation.set(rx, ry, rz);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

function wheel(parent, x, y, z, r, w) {
  const grp = new THREE.Group();
  grp.position.set(x, y, z);
  parent.add(grp);
  // shina
  grp.add(mesh(grp, new THREE.CylinderGeometry(r, r, w, 20), rubber, 0, 0, 0, Math.PI / 2));
  // protektor: tishlar shina aylanasida (x/y tekisligida), balondan tashqariga chiqmaydi
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const rr = r - 0.012;
    const block = mesh(
      grp,
      new THREE.BoxGeometry(0.085, 0.055, w * 0.88),
      rubber,
      Math.cos(a) * rr,
      Math.sin(a) * rr,
      0
    );
    block.rotation.z = a;
  }
  // disk
  grp.add(mesh(grp, new THREE.CylinderGeometry(r * 0.55, r * 0.55, w + 0.03, 16), bodyMid, 0, 0, 0, Math.PI / 2));
  // stupitsa
  grp.add(mesh(grp, new THREE.CylinderGeometry(r * 0.22, r * 0.22, w + 0.07, 10), darkSteel, 0, 0, 0, Math.PI / 2));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    mesh(grp, new THREE.CylinderGeometry(0.035, 0.035, w + 0.09, 6), steel,
      Math.cos(a) * r * 0.3, Math.sin(a) * r * 0.3, 0, Math.PI / 2);
  }
  return grp;
}
