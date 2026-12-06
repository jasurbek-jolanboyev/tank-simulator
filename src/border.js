import * as THREE from 'three';

/* ================================================================== *
 *  DAVLAT CHEGARASI VA MUDOFAA BINOLARI
 *
 *  - chegara to'sig'i: beton panellar + tikanli sim (O'zbekiston
 *    chegarasidagi panelli to'siqlarga o'xshab)
 *  - kuzatuv minoralari: 15.5 m balandlikda, tankdan ancha katta,
 *    to'rtta oyoq, yopiq kabina, aylanuvchi antenna massivi,
 *    projektor va qarshi-dron uchirish qurilmalari
 *  - mudofaa binolari: hovli (devor), shtab, kazarma, tank uchun
 *    ochiq garaj, o'q-dorilar bunkeri, yarim ochiq hovli
 *  - hamma devor va binolar AABB kollayder: tank o'tolmaydi,
 *    snaryad devordan o'tib ketmaydi — faqat devorni buzib o'tadi
 * ================================================================== */

const BORDER_Z = 130; // chegara chizig'i (tank qaragan tomonda, z o'qi bo'ylab)
const PANEL_W = 6;
const PANEL_H = 3.2;
const TOWER_XS = [-180, -90, 0, 90, 180];
// chegara devori vodiy bo'ylab emas, tog' yonbag'irlari orqali o'tadi
const WALL_X0 = -432;
const WALL_X1 = 432;
// tog'dagi chegara o'tish yo'llari — tank chiqib, qaytib kira oladi
const PASSES = [
  { x: -380, half: 15 },
  { x: 380, half: 15 },
];

function flagTexture() {
  const c = document.createElement('canvas');
  c.width = 480;
  c.height = 320;
  const g = c.getContext('2d');
  g.fillStyle = '#0099b5';
  g.fillRect(0, 0, 480, 110);
  g.fillStyle = '#ffffff';
  g.fillRect(0, 110, 480, 60);
  g.fillStyle = '#1eb53a';
  g.fillRect(0, 170, 480, 150);
  g.fillStyle = '#ce1126';
  g.fillRect(0, 107, 480, 7);
  g.fillRect(0, 166, 480, 7);

  // oq yarim oy
  g.fillStyle = '#ffffff';
  g.beginPath();
  g.arc(80, 58, 34, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#0099b5';
  g.beginPath();
  g.arc(96, 48, 30, 0, Math.PI * 2);
  g.fill();

  // 12 yulduz (3 qator x 4)
  const star = (cx, cy, r) => {
    g.beginPath();
    for (let i = 0; i < 10; i++) {
      const ang = (i * Math.PI) / 5 - Math.PI / 2;
      const rad = i % 2 === 0 ? r : r * 0.42;
      const x = cx + Math.cos(ang) * rad;
      const y = cy + Math.sin(ang) * rad;
      if (i === 0) g.moveTo(x, y);
      else g.lineTo(x, y);
    }
    g.closePath();
    g.fill();
  };
  g.fillStyle = '#ffffff';
  for (let row = 0; row < 3; row++) {
    for (let i = 0; i < 4; i++) star(150 + i * 26, 30 + row * 24, 7);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function createBorder(scene, { terrainHeight, particles }) {
  const group = new THREE.Group();
  group.name = 'chegara';
  scene.add(group);

  const colliders = [];
  const towers = [];
  const compounds = [];
  const defenses = [];
  const debris = [];
  // garnizon uchun joylar (askarlar va harbiy texnika)
  const soldierSpots = [];
  const vehicleSpots = [];

  /* ---------------- materiallar ---------------- */
  const matConcrete = new THREE.MeshStandardMaterial({ color: 0x9a9c92, roughness: 0.9, metalness: 0.06, bumpScale: 0.02, bumpMap: null });
  const matConcreteDark = new THREE.MeshStandardMaterial({ color: 0x686a60, roughness: 0.92, metalness: 0.04 });
  const matWall = new THREE.MeshStandardMaterial({ color: 0x929082, roughness: 0.95 });
  const matOlive = new THREE.MeshStandardMaterial({ color: 0x4a5838, roughness: 0.78, metalness: 0.1 });
  const matOliveDark = new THREE.MeshStandardMaterial({ color: 0x323c25, roughness: 0.85 });
  const matMetal = new THREE.MeshStandardMaterial({ color: 0x727880, roughness: 0.4, metalness: 0.88 });
  const matMetalDark = new THREE.MeshStandardMaterial({ color: 0x34393e, roughness: 0.55, metalness: 0.72 });
  const matGlass = new THREE.MeshStandardMaterial({
    color: 0x1b2a33,
    roughness: 0.16,
    metalness: 0.65,
    emissive: 0x0a141a,
    emissiveIntensity: 0.7,
  });
  const matRoof = new THREE.MeshStandardMaterial({ color: 0x787b70, roughness: 0.9 });
  const matSand = new THREE.MeshStandardMaterial({ color: 0x9b8e6c, roughness: 1 });
  const matRed = new THREE.MeshStandardMaterial({ color: 0xb0261e, roughness: 0.6 });
  const matYellow = new THREE.MeshStandardMaterial({ color: 0xd8b02a, roughness: 0.6 });
  const matLamp = new THREE.MeshStandardMaterial({ color: 0xfff6d0, emissive: 0xffe49a, emissiveIntensity: 1.8, roughness: 0.4 });
  const matRubble = new THREE.MeshStandardMaterial({ color: 0x6c6b62, roughness: 1 });
  const matDirt = new THREE.MeshStandardMaterial({ color: 0x5a5344, roughness: 1 });
  const matAsphalt = new THREE.MeshStandardMaterial({ color: 0x4a4a47, roughness: 0.95, metalness: 0.03 });
  const FLAG_TEX = flagTexture();
  const matFlag = new THREE.MeshStandardMaterial({ map: FLAG_TEX, side: THREE.DoubleSide, roughness: 0.85 });

  const debrisGeo = new THREE.BoxGeometry(0.42, 0.34, 0.36);
  const zeroMatrix = new THREE.Matrix4().makeScale(0, 0, 0);

  /* ---------------- yordamchilar ---------------- */

  function addCollider(cx, cy, cz, w, h, d, opts = {}) {
    const c = {
      minX: cx - w / 2,
      maxX: cx + w / 2,
      minY: cy,
      maxY: cy + h,
      minZ: cz - d / 2,
      maxZ: cz + d / 2,
      hp: opts.hp || 0,
      maxHp: opts.hp || 0,
      destructible: !!opts.hp,
      isWall: !!opts.isWall,
      label: opts.label || 'bino',
      instance: opts.instance || null,
      mesh: opts.mesh || null,
      destroyed: false,
    };
    colliders.push(c);
    return c;
  }

  function boxMesh(w, h, d, x, baseY, z, mat, opts = {}) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, baseY + h / 2, z);
    m.castShadow = true;
    m.receiveShadow = true;
    if (opts.rotY) m.rotation.y = opts.rotY;
    (opts.parent || group).add(m);
    return m;
  }

  //relyefga yotadigan asfalt yo'lak
  function asphaltPath(x0, z0, x1, z1, width = 5.5) {
    const dx = x1 - x0;
    const dz = z1 - z0;
    const len = Math.hypot(dx, dz);
    if (len < 0.5) return;
    const segs = Math.max(1, Math.round(len / 4));
    const ang = Math.atan2(dx, dz);
    for (let i = 0; i < segs; i++) {
      const t = (i + 0.5) / segs;
      const px = x0 + dx * t;
      const pz = z0 + dz * t;
      boxMesh(width, 0.12, len / segs + 0.6, px, terrainHeight(px, pz) - 0.02, pz, matAsphalt, { rotY: ang });
    }
  }

  // qattiq (kollayderli) quti
  function solidBox(w, h, d, x, baseY, z, mat, opts = {}) {
    const m = boxMesh(w, h, d, x, baseY, z, mat, opts);
    addCollider(x, baseY, z, w, h, d, { ...opts, mesh: m });
    return m;
  }

  function cylinder(radTop, radBottom, h, x, baseY, z, mat, opts = {}) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(radTop, radBottom, h, opts.seg || 14), mat);
    m.position.set(x, baseY + h / 2, z);
    m.castShadow = true;
    m.receiveShadow = true;
    (opts.parent || group).add(m);
    return m;
  }

  function sandbag(x, y, z, rotY = 0) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.42, 0.62), matSand);
    m.position.set(x, y + 0.21, z);
    m.rotation.y = rotY;
    m.castShadow = true;
    m.receiveShadow = true;
    group.add(m);
    return m;
  }

  function crate(x, baseY, z, rotY = 0) {
    const g = new THREE.Group();
    g.position.set(x, baseY, z);
    g.rotation.y = rotY;
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.9, 0.9), matOliveDark);
    body.position.y = 0.45;
    body.castShadow = true;
    body.receiveShadow = true;
    g.add(body);
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.16, 0.92), matYellow);
    stripe.position.y = 0.45;
    g.add(stripe);
    const mark = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.4, 0.04), matRed);
    mark.position.set(0.3, 0.55, 0.47);
    g.add(mark);
    group.add(g);
    return g;
  }

  /* ---------------- kuzatuv minorasi ---------------- */

  function buildTower(tx) {
    const tz = BORDER_Z;
    const gy = terrainHeight(tx, tz);
    const H = 15.5;
    const legOff = 3.1;
    const legW = 0.62;

    // to'rtta oyoq (tank orasidan o'ta oladigan kenglik)
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        solidBox(legW, H, legW, tx + sx * legOff, gy - 0.4, tz + sz * legOff, matConcrete, {
          hp: 1100,
          label: 'minora oyog\'i',
        });
      }
    }

    // gorizontal bog'lamlar (tank ostidan o'tadi — kollayder yo'q)
    for (const lvl of [5.2, 10.2]) {
      boxMesh(legOff * 2, 0.26, 0.26, tx, gy + lvl, tz - legOff, matMetalDark);
      boxMesh(legOff * 2, 0.26, 0.26, tx, gy + lvl, tz + legOff, matMetalDark);
      boxMesh(0.26, 0.26, legOff * 2, tx - legOff, gy + lvl, tz, matMetalDark);
      boxMesh(0.26, 0.26, legOff * 2, tx + legOff, gy + lvl, tz, matMetalDark);
    }

    // ustki maydoncha
    solidBox(8.0, 0.55, 8.0, tx, gy + H, tz, matConcrete, { hp: 1400, label: 'minora maydonchasi' });

    // kabina
    const cabY = gy + H + 0.55;
    solidBox(5.8, 3.4, 5.8, tx, cabY, tz, matOlive, { hp: 800, label: 'minora kabinasi' });

    // deraza tasmalari
    boxMesh(4.8, 1.05, 0.1, tx, cabY + 1.15, tz + 2.94, matGlass);
    boxMesh(4.8, 1.05, 0.1, tx, cabY + 1.15, tz - 2.94, matGlass);
    boxMesh(0.1, 1.05, 4.8, tx + 2.94, cabY + 1.15, tz, matGlass);
    boxMesh(0.1, 1.05, 4.8, tx - 2.94, cabY + 1.15, tz, matGlass);
    // eshik (orqa tomonda, panjara tomonga)
    boxMesh(1.1, 2.1, 0.12, tx - 1.4, cabY + 0.02, tz + 2.93, matMetalDark);

    // tom va panjara
    solidBox(6.3, 0.3, 6.3, tx, cabY + 3.4, tz, matRoof, { hp: 900, label: 'minora tomi' });
    for (const [ox, oz, w, d] of [
      [0, 3.0, 6.3, 0.08],
      [0, -3.0, 6.3, 0.08],
      [3.0, 0, 0.08, 6.3],
      [-3.0, 0, 0.08, 6.3],
    ]) {
      boxMesh(w, 0.9, d, tx + ox, cabY + 3.7, tz + oz, matMetal);
    }

    // aylanuvchi antenna massivi
    const radarBaseY = cabY + 3.7;
    cylinder(0.34, 0.42, 0.55, tx, radarBaseY, tz, matMetalDark);
    const spin = new THREE.Group();
    spin.position.set(tx, radarBaseY + 0.55, tz);
    group.add(spin);
    const panel = new THREE.Mesh(new THREE.BoxGeometry(2.3, 1.0, 0.08), matOliveDark);
    panel.position.set(0, 0.5, 0.05);
    panel.rotation.x = -0.2;
    panel.castShadow = true;
    spin.add(panel);
    for (let i = 0; i < 5; i++) {
      const slot = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.03, 0.12), matMetal);
      slot.position.set(0, 0.2 + i * 0.16, 0.09);
      slot.rotation.x = -0.2;
      spin.add(slot);
    }
    const horn = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.5, 0.22), matMetal);
    horn.position.set(0, 0.5, -0.09);
    spin.add(horn);
    const beacon = new THREE.Mesh(
      new THREE.SphereGeometry(0.07, 8, 8),
      new THREE.MeshStandardMaterial({ color: 0xff4238, emissive: 0x9c0f0a, emissiveIntensity: 1.2 })
    );
    beacon.position.set(0, 1.08, 0);
    spin.add(beacon);

    // projektor
    const lightGroup = new THREE.Group();
    lightGroup.position.set(tx, cabY + 3.7, tz + 3.1);
    group.add(lightGroup);
    const lampBody = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.3, 0.55, 12), matMetalDark);
    lampBody.rotation.x = Math.PI / 2;
    lampBody.position.z = 0.2;
    lightGroup.add(lampBody);
    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.22, 12), matLamp);
    lens.position.z = 0.48;
    lightGroup.add(lens);
    for (const side of [-1, 1]) {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.5, 0.5), matMetal);
      arm.position.set(side * 0.22, -0.1, 0);
      lightGroup.add(arm);
    }

    // qarshi-dron uchirish qurilmasi (tomda, tishli burun bilan)
    const podGrp = new THREE.Group();
    podGrp.position.set(tx + 2.1, cabY + 3.7, tz - 2.1);
    group.add(podGrp);
    const podBase = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.28, 1.0), matMetalDark);
    podBase.castShadow = true;
    podGrp.add(podBase);
    const podHead = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.4, 0.7), matOlive);
    podHead.position.y = 0.34;
    podHead.rotation.x = -0.55;
    podHead.castShadow = true;
    podGrp.add(podHead);
    for (let i = 0; i < 3; i++) {
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.62, 10), matRed);
      tube.rotation.x = Math.PI / 2 - 0.55;
      tube.position.set((i - 1) * 0.22, 0.38, -0.2);
      podGrp.add(tube);
      const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.07, 10), matYellow);
      tip.rotation.x = Math.PI / 2 - 0.55;
      tip.position.set((i - 1) * 0.22, 0.48, -0.46);
      podGrp.add(tip);
    }

    // Anti-drone modules (6naychali) - tomga murattab tomon tarafinda
    const cmModule = new THREE.Group();
    cmModule.position.set(tx, cabY + 4.5, tz);
    group.add(cmModule);
    // 6 naychali radial tuzilma
    for (let i = 0; i < 6; i++) {
      const cmAngle = (i * Math.PI / 3) - Math.PI / 6;
      const cmRadius = 0.3;
      const cmTube = new THREE.Mesh(
        new THREE.CylinderGeometry(cmRadius, cmRadius, 0.8, 12),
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
      new THREE.BoxGeometry(0.6, 0.2, 0.1),
      new THREE.MeshStandardMaterial({
        color: 0x3d4a44,
        roughness: 0.7,
        metalness: 0.6,
      })
    );
    cmHousing.position.set(0, 0.15, 0);
    cmModule.add(cmHousing);

    // zinapoya (panjara, vizual)
    for (const side of [-1, 1]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.09, H, 0.09), matMetal);
      rail.position.set(tx + 3.5 + side * 0.32, gy + H / 2, tz - 3.3);
      rail.castShadow = true;
      group.add(rail);
    }
    for (let i = 0; i < 9; i++) {
      const rung = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.06, 0.06), matMetal);
      rung.position.set(tx + 3.5, gy + 1.2 + i * 1.65, tz - 3.3);
      group.add(rung);
    }

    // qum qoplari halqasi
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      const sx = tx + Math.cos(a) * 5.4;
      const sz = tz + Math.sin(a) * 5.4;
      sandbag(sx, terrainHeight(sx, sz), sz, -a);
    }

    // minora ro'yxatga
    towers.push({ x: tx, z: tz, gy, spin, lightGroup, phase: Math.random() * Math.PI * 2 });
    // Eslatma: kuzatuv minorasi endi qarshi-dron emas (faqat tank va BTR).
  }

  /* ---------------- mudofaa binolari (hovli) ---------------- */

  function wallRun(x0, z0, x1, z1, segs, hp) {
    for (let i = 0; i < segs; i++) {
      const t0 = i / segs;
      const t1 = (i + 1) / segs;
      const ax = x0 + (x1 - x0) * t0;
      const az = z0 + (z1 - z0) * t0;
      const bx = x0 + (x1 - x0) * t1;
      const bz = z0 + (z1 - z0) * t1;
      const cxm = (ax + bx) / 2;
      const czm = (az + bz) / 2;
      const len = Math.hypot(bx - ax, bz - az);
      const alongX = Math.abs(bx - ax) > Math.abs(bz - az);
      const w = alongX ? len - 0.05 : 0.42;
      const d = alongX ? 0.42 : len - 0.05;
      const gyl = terrainHeight(cxm, czm);
      solidBox(w, 2.5, d, cxm, gyl - 0.25, czm, matWall, {
        hp,
        isWall: true,
        label: 'mudofaa devori',
      });
    }
  }

  /* ---------------- qarshi-dron portlovchi modullari ---------------- */
  /*  Har bir bino tashqi devori va tomi bir-birini to'ldiruvchi
      portlovchi modullar bilan qoplanadi. Modullar instanced mesh —
      bir necha ming dona bo'lsa ham bitta draw call.                */

  const tileFrames = [];
  const tileTips = [];
  const tileBands = [];
  const tileGeoBody = new THREE.BoxGeometry(0.94, 0.3, 0.28);
  const tileGeoTip = new THREE.BoxGeometry(0.2, 0.24, 0.24);
  const tileGeoBand = new THREE.BoxGeometry(0.16, 0.36, 0.32);
  const tileMatBody = new THREE.MeshStandardMaterial({ color: 0x39442e, roughness: 0.72, metalness: 0.3 });
  const tileMatTip = new THREE.MeshStandardMaterial({
    color: 0xb0261e,
    roughness: 0.5,
    metalness: 0.35,
    emissive: 0x230403,
    emissiveIntensity: 0.8,
  });
  const tileMatBand = new THREE.MeshStandardMaterial({ color: 0xd8b02a, roughness: 0.6 });

  const tileM = new THREE.Matrix4();
  function pushTile(x, y, z, rotY) {
    const c = Math.cos(rotY);
    const s = Math.sin(rotY);
    tileM.makeRotationY(rotY);
    tileM.setPosition(x, y, z);
    tileFrames.push(tileM.clone());
    tileM.makeRotationY(rotY);
    tileM.setPosition(x + c * 0.37, y, z - s * 0.37);
    tileTips.push(tileM.clone());
    tileM.makeRotationY(rotY);
    tileM.setPosition(x - c * 0.32, y, z + s * 0.32);
    tileBands.push(tileM.clone());
  }

  function tileRun(x, y, z, len, rotY) {
    const n = Math.max(1, Math.round(len / 0.94));
    const step = len / n;
    const c = Math.cos(rotY);
    const s = Math.sin(rotY);
    for (let i = 0; i < n; i++) {
      const t = -len / 2 + step * (i + 0.5);
      pushTile(x + c * t, y, z - s * t, rotY);
    }
  }

  function skinRoof(x, topY, z, w, d) {
    const step = 0.98;
    const nx = Math.max(1, Math.round((w - 1.0) / step));
    const nz = Math.max(1, Math.round((d - 1.0) / step));
    for (let ix = 0; ix < nx; ix++) {
      for (let iz = 0; iz < nz; iz++) {
        const px = x - (w - 1.0) / 2 + ((ix + 0.5) * (w - 1.0)) / nx;
        const pz = z - (d - 1.0) / 2 + ((iz + 0.5) * (d - 1.0)) / nz;
        pushTile(px, topY, pz, (ix + iz) % 2 === 0 ? 0 : Math.PI / 2);
      }
    }
  }

  function skinBox(x, baseY, z, w, h, d, roofTopY) {
    const rows = [baseY + 0.8, baseY + h - 0.55];
    for (const y of rows) {
      tileRun(x, y, z - d / 2 - 0.18, w - 0.4, 0);
      tileRun(x, y, z + d / 2 + 0.18, w - 0.4, 0);
      tileRun(x - w / 2 - 0.18, y, z, d - 0.4, Math.PI / 2);
      tileRun(x + w / 2 + 0.18, y, z, d - 0.4, Math.PI / 2);
    }
    skinRoof(x, roofTopY !== undefined ? roofTopY : baseY + h + 0.2, z, w, d);
  }

  // eshik oldida: tepasida qator + oldida yerga yotqizilgan to'siq qatori
  function skinDoor(x, baseY, faceZ, doorW, dir = -1) {
    tileRun(x, baseY + 3.1, faceZ, doorW + 0.8, 0);
    tileRun(x, baseY + 0.36, faceZ + dir * 1.7, doorW + 1.4, 0);
  }

  function buildTileMeshes() {
    const mk = (geo, mat, list) => {
      const im = new THREE.InstancedMesh(geo, mat, list.length);
      im.receiveShadow = true;
      list.forEach((m, i) => im.setMatrixAt(i, m));
      im.instanceMatrix.needsUpdate = true;
      group.add(im);
    };
    if (!tileFrames.length) return;
    mk(tileGeoBody, tileMatBody, tileFrames);
    mk(tileGeoTip, tileMatTip, tileTips);
    mk(tileGeoBand, tileMatBand, tileBands);
  }

  /* ---------------- darvoza / chegara yozuvlari ---------------- */

  function signTexture(text) {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 160;
    const g = c.getContext('2d');
    g.fillStyle = '#1d3b2a';
    g.fillRect(0, 0, 1024, 160);
    g.strokeStyle = '#d8b02a';
    g.lineWidth = 10;
    g.strokeRect(8, 8, 1008, 144);
    g.fillStyle = '#f2f6ef';
    g.font = 'bold 72px system-ui, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(text, 512, 86);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  }

  // peshtaxta: ikki tomonida ham to'g'ri o'qiladigan yozuv
  // (tashqaridan "KIRISH", ichkaridan "CHIQISH")
  function signBoard(frontText, backText, x, y, z, w, h) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    group.add(g);

    const frame = new THREE.Mesh(new THREE.BoxGeometry(w + 0.4, h + 0.4, 0.18), matMetalDark);
    frame.castShadow = true;
    g.add(frame);

    const face = (text, rotY, dz) => {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshStandardMaterial({ map: signTexture(text), roughness: 0.82 })
      );
      m.rotation.y = rotY;
      m.position.z = dz;
      g.add(m);
    };
    face(frontText, Math.PI, -0.1); // -z tomondan (tashqaridan)
    face(backText, 0, 0.1); // +z tomondan (ichkaridan)
    return g;
  }

  /* ---------------- qarshi-dron uchirish qurilmasi ---------------- */

  function buildDefenseTurret(lx, lz, rot, opts = {}) {
    const baseY = opts.baseY !== undefined ? opts.baseY : terrainHeight(lx, lz);
    if (!opts.noPad) boxMesh(4.6, 0.25, 4.6, lx, baseY - 0.2, lz, matConcreteDark);
    cylinder(0.55, 0.7, 1.1, lx, baseY, lz, matMetalDark);

    const turret = new THREE.Group();
    turret.position.set(lx, baseY + 1.15, lz);
    turret.rotation.y = rot;
    group.add(turret);

    const head = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.7, 1.5), matOlive);
    head.position.y = 0.3;
    head.castShadow = true;
    turret.add(head);
    for (let r = 0; r < 2; r++) {
      for (let i = 0; i < 3; i++) {
        const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 1.5, 10), matOliveDark);
        tube.rotation.x = Math.PI / 2 - 0.62;
        tube.position.set((i - 1) * 0.42, 0.85 + r * 0.34, -0.25 + r * 0.14);
        tube.castShadow = true;
        turret.add(tube);
        const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.12, 10), matRed);
        tip.rotation.x = Math.PI / 2 - 0.62;
        tip.position.set((i - 1) * 0.42, 1.3 + r * 0.34, -0.9 + r * 0.14);
        turret.add(tip);
      }
    }
    const dish = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.7, 0.06), matOliveDark);
    dish.position.set(0, 1.0, 0.85);
    dish.rotation.x = 0.25;
    turret.add(dish);
    crate(lx + 2.3, baseY, lz - 1.0, 0.2);
    crate(lx + 2.3, baseY, lz + 0.6, -0.3);
    // Eslatma: bino/panel qarshi-droni olib tashlandi (faqat tank va BTR ishlatadi).
    // turret faqat dekorativ ko'rinish sifatida qoladi.
    return turret;
  }

  /* ---------------- mudofaa binolari (katta hovli) ---------------- */

  /* ---------------- army (bitta yaxlit hujum) ---------------- */

  function buildBase(cx, cz, W, D, vehicleTypes = []) {
    const hw = W / 2;
    const hd = D / 2;
    const gate = 10; // 20 m darvoza — tank bemalol kirib chiqadi
    const seg = (len) => Math.max(2, Math.round(len / 7));
    const sX = cx - 105;
    const sZ = cz - 6;
    const sBase = terrainHeight(sX, sZ) - 0.35;

    /* --- bitta umumiy hovli devori --- */
    wallRun(cx - hw, cz - hd, cx - gate, cz - hd, seg(hw - gate), 420);
    wallRun(cx + gate, cz - hd, cx + hw, cz - hd, seg(hw - gate), 420);
    wallRun(cx - hw, cz + hd, cx + hw, cz + hd, seg(W), 420);
    wallRun(cx - hw, cz - hd, cx - hw, cz + hd, seg(D), 420);
    wallRun(cx + hw, cz - hd, cx + hw, cz + hd, seg(D), 420);

    /* --- darvoza: tashqaridan KIRISH, ichkaridan CHIQISH --- */
    for (const sx of [-1, 1]) {
      const px = cx + sx * gate;
      const py = terrainHeight(px, cz - hd);
      solidBox(1.2, 4.2, 1.2, px, py - 0.2, cz - hd, matConcreteDark, { hp: 900, label: 'darvoza ustuni' });
      boxMesh(0.6, 0.22, 0.4, px, py + 4.1, cz - hd - 0.35, matLamp);
    }
    const gy0 = terrainHeight(cx, cz - hd);
    boxMesh(gate * 2, 0.2, 0.2, cx, gy0 + 3.6, cz - hd, matYellow);
    signBoard('ARMY ENTRY', 'ARMY EXIT', cx, gy0 + 5.7, cz - hd, 14, 1.9);
    for (const sx of [-1, 1]) {
      solidBox(0.18, 5.8, 0.18, cx + sx * 7.2, gy0, cz - hd, matMetalDark, { hp: 400, label: 'yozuv ustuni' });
    }
    for (const sx of [-1, 1]) {
      soldierSpots.push({ x: cx + sx * (gate - 3), z: cz - hd - 3.0, rot: Math.PI });
      soldierSpots.push({ x: cx + sx * (gate + 4.4), z: cz - hd - 3.0, rot: Math.PI });
    }

    /* --- shtab binosi (ikki qavatli) --- */
    const sW = 22;
    const sD = 11;
    const sH = 9.4;
    // shtab binosi - asosiy korpus
    solidBox(sW, sH, sD, cx - 105, terrainHeight(cx - 105, cz - 6) - 0.35, cz - 6, matConcrete, { hp: 1500, label: 'shtab binosi' });
    // poydevor (foundation) - qo'shimcha detallar
    const foundationY = terrainHeight(cx - 105, cz - 6) - 0.35;
    boxMesh(sW + 0.6, 0.25, sD + 0.6, cx - 105, foundationY - 0.12, cz - 6, matConcreteDark);
    boxMesh(sW + 0.8, 0.15, sD + 0.8, cx - 105, foundationY - 0.3, cz - 6, matConcrete);
    // shanzeyalar (window frames)
    for (let row = 0; row < 2; row++) {
      for (let i = 0; i < 6; i++) {
        const wx = cx - 105 - 8.4 + i * 3.35;
        // shanzeyalar (window frames)
        boxMesh(1.68, 1.26, 0.1, wx, foundationY + 1.7 + row * 3.8, cz - 6 + sD / 2 + 0.02, matConcreteDark);
        boxMesh(1.68, 1.26, 0.1, wx, foundationY + 1.7 + row * 3.8, cz - 6 - sD / 2 - 0.02, matConcreteDark);
        // shanzeyarning ochi (window opening)
        boxMesh(1.52, 1.12, 0.08, wx, foundationY + 1.7 + row * 3.8, cz - 6 + sD / 2 + 0.02, matMetalDark);
        boxMesh(1.52, 1.12, 0.08, wx, foundationY + 1.7 + row * 3.8, cz - 6 - sD / 2 - 0.02, matMetalDark);
        // poydevor shanzeyalari
        boxMesh(0.15, 1.26, 0.1, wx - 0.85, foundationY + 1.7 + row * 3.8, cz - 6 + sD / 2 + 0.02, matMetalDark);
        boxMesh(0.15, 1.26, 0.1, wx - 0.85, foundationY + 1.7 + row * 3.8, cz - 6 - sD / 2 - 0.02, matMetalDark);
        // qo'shimcha shanzeyalar (tillar)
        if (i % 2 === 0) {
          boxMesh(0.1, 0.2, 0.05, wx - 0.8, foundationY + 2.0 + row * 3.8, cz - 6 + sD / 2 + 0.02, matMetalDark);
          boxMesh(0.1, 0.2, 0.05, wx - 0.8, foundationY + 1.4 + row * 3.8, cz - 6 - sD / 2 - 0.02, matMetalDark);
        }
      }
    }
    boxMesh(2.4, 2.7, 0.16, cx - 105, sBase, cz - 6 - sD / 2 - 0.06, matMetalDark);
    boxMesh(3.2, 0.2, 1.4, cx - 105, sBase + 2.9, cz - 6 - sD / 2 - 0.7, matMetal);
    for (const [ox, oz, w, d] of [
      [0, sD / 2, sW, 0.3],
      [0, -sD / 2, sW, 0.3],
      [sW / 2, 0, 0.3, sD],
      [-sW / 2, 0, 0.3, sD],
    ]) {
      boxMesh(w, 0.8, d, cx - 105 + ox, sBase + sH - 0.1, cz - 6 + oz, matConcreteDark);
    }
    cylinder(0.06, 0.08, 5, sX + 7, sBase + sH, sZ - 2.8, matMetal);
    cylinder(0.05, 0.07, 3.4, sX - 6, sBase + sH, sZ + 2, matMetal);
    const poleS = cylinder(0.08, 0.09, 7.5, sX - 8, sBase + sH, sZ, matMetal);
    poleS.castShadow = true;
    const flagS = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.8), matFlag);
    flagS.position.set(sX - 8 + 1.32, sBase + sH + 6.6, sZ);
    flagS.castShadow = true;
    group.add(flagS);
    skinBox(sX, sBase, sZ, sW, sH, sD, sBase + sH + 0.7);
    skinDoor(sX, sBase, sZ - sD / 2 - 0.2, 3.4, -1);
    buildDefenseTurret(sX + 7, sZ + 2.6, -0.4, { baseY: sBase + sH + 0.3, noPad: true });
    soldierSpots.push({ x: sX - 1.6, z: sZ - sD / 2 - 2.6, rot: 0 });
    soldierSpots.push({ x: sX + 1.8, z: sZ - sD / 2 - 2.6, rot: 0 });

    /* --- kazarma --- */
    const kW = 28;
    const kD = 9;
    const kH = 5.2;
    const kX = cx - 52;
    const kZ = cz - 33;
    const kBase = terrainHeight(kX, kZ) - 0.3;
    solidBox(kW, kH, kD, kX, kBase, kZ, matOlive, { hp: 1000, label: 'kazarma' });
    for (let i = 0; i < 7; i++) {
      boxMesh(1.5, 1.2, 0.1, kX - 10.4 + i * 3.45, kBase + 1.7, kZ - kD / 2 - 0.02, matGlass);
      boxMesh(1.5, 1.2, 0.1, kX - 10.4 + i * 3.45, kBase + 1.7, kZ + kD / 2 + 0.02, matGlass);
    }
    boxMesh(2.2, 2.5, 0.16, kX + 10.2, kBase, kZ - kD / 2 - 0.06, matMetalDark);
    boxMesh(kW + 0.6, 0.35, kD + 0.6, kX, kBase + kH, kZ, matRoof);
    skinBox(kX, kBase, kZ, kW, kH, kD, kBase + kH + 0.6);
    skinDoor(kX + 10.2, kBase, kZ - kD / 2 - 0.2, 2.6, -1);
    buildDefenseTurret(kX - 10, kZ + 2.2, 0.5, { baseY: kBase + kH + 0.35, noPad: true });
    soldierSpots.push({ x: kX + 10.2, z: kZ - kD / 2 - 2.4, rot: 0 });

    /* --- garaj (tank kiradigan, oldi ochiq) --- */
    const gW = 20;
    const gD = 15;
    const gH = 5.0;
    const gX = cx + 105;
    const gZ = cz - 25;
    const gY = terrainHeight(gX, gZ);
    boxMesh(gW + 1, 0.16, gD + 1, gX, gY - 0.14, gZ, matConcreteDark);
    solidBox(gW, gH, 0.55, gX, gY, gZ + gD / 2, matConcrete, { hp: 900, label: 'garaj devori' });
    solidBox(0.55, gH, gD, gX - gW / 2, gY, gZ, matConcrete, { hp: 900, label: 'garaj devori' });
    solidBox(0.55, gH, gD, gX + gW / 2, gY, gZ, matConcrete, { hp: 900, label: 'garaj devori' });
    solidBox(gW + 1, 0.45, gD + 1, gX, gY + gH, gZ, matRoof, { hp: 900, label: 'garaj tomi' });
    boxMesh(2.4, 0.12, 0.5, gX, gY + gH - 0.4, gZ, matLamp);
    skinBox(gX, gY, gZ, gW, gH, gD, gY + gH + 0.7);

    /* --- texnika saroyi (barcha harbiy texnika bitta joyda) --- */
    const mW = 46;
    const mD = 32;
    const mH = 6.0;
    const mX = cx + 40;
    const mZ = cz + 18;
    const mY = terrainHeight(mX, mZ);
    boxMesh(mW + 2, 0.18, mD + 2, mX, mY - 0.16, mZ, matConcreteDark);
    solidBox(mW, 0.5, mD, mX, mY + mH, mZ, matRoof, { hp: 1200, label: 'texnika saroyi tomi' });
    for (const ox of [-1, 0, 1]) {
      for (const oz of [-1, 1]) {
        solidBox(0.8, mH, 0.8, mX + ox * (mW / 2 - 1.0), mY, mZ + oz * (mD / 2 - 1.0), matConcrete, {
          hp: 800,
          label: 'ustun',
        });
      }
    }
    boxMesh(mW, 1.4, 0.3, mX, mY + 1.2, mZ - mD / 2 + 0.2, matWall);
    boxMesh(mW, 1.4, 0.3, mX, mY + 1.2, mZ + mD / 2 - 0.2, matWall);
    skinRoof(mX, mY + mH + 0.85, mZ, mW, mD);
    buildDefenseTurret(mX, mY + mH + 0.55, 0.6, { noPad: true });

    // to'rtta qator, ikki tomonda — har bir turdagi texnikadan bittadan
    const slots = [];
    for (const sx of [-16.5, -5.5, 5.5, 16.5]) {
      for (const sz of [-7.5, 7.5]) slots.push([sx, sz]);
    }
    vehicleTypes.forEach((type, i) => {
      const s = slots[i];
      if (!s) return;
      vehicleSpots.push({ type, x: mX + s[0], z: mZ + s[1], rot: Math.PI / 2 });
    });
    soldierSpots.push({ x: mX - mW / 2 - 2.5, z: mZ - 4, rot: Math.PI / 2 });
    soldierSpots.push({ x: mX - mW / 2 - 2.5, z: mZ + 4, rot: Math.PI / 2 });

    // 3 ta og'ir raketka launcher — BTR-82A ning sol tomonida (BTR at mX+5.5)
    // Launchers placed evenly spaced to the left of BTR
    for (let i = 0; i < 3; i++) {
      // Position: BTR at mX+5.5, launchers at mX-22, mX-13, mX-4 (all left of BTR)
      vehicleSpots.push({ type: 'heavyLauncher', x: mX - 22 + i * 9, z: mZ - 7.5, rot: Math.PI / 2 });
    }

    /* --- o'q-dorilar bunkeri --- */
    const bW = 9;
    const bD = 7;
    const bH = 3.4;
    const bX = cx - 12;
    const bZ = cz + 33;
    const bBase = terrainHeight(bX, bZ) - 0.3;
    solidBox(bW, bH, bD, bX, bBase, bZ, matConcreteDark, { hp: 1100, label: "o'q-dorilar bunkeri" });
    boxMesh(bW + 0.8, 0.7, bD + 0.8, bX, bBase + bH, bZ, matDirt);
    skinBox(bX, bBase, bZ, bW, bH, bD, bBase + bH + 0.8);
    soldierSpots.push({ x: bX, z: bZ - bD / 2 - 2.2, rot: 0 });

    /* --- hovli bayrog'i --- */
    const fX = cx + 12;
    const fZ = cz - 8;
    const fY = terrainHeight(fX, fZ);
    const pole = cylinder(0.09, 0.11, 11, fX, fY, fZ, matMetal);
    pole.castShadow = true;
    baseBlock(fX, fY, fZ);
    const flag = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 1.9), matFlag);
    flag.position.set(fX + 1.42, fY + 9.8, fZ);
    flag.castShadow = true;
    group.add(flag);

    /* --- qarshi-dron qurilmalari --- */
    buildDefenseTurret(cx - 18, cz - hd + 11, 0.35);
    buildDefenseTurret(cx + 18, cz - hd + 11, -0.35);

    /* --- qum qoplari, yashiklar, to'siqlar --- */
    for (let i = 0; i < 12; i++) {
      const sx = cx - 11 + i * 2.0;
      const sz = cz - hd + 5;
      sandbag(sx, terrainHeight(sx, sz), sz, 0.05);
      sandbag(sx, terrainHeight(sx, sz) + 0.42, sz, 0.05);
    }
    for (const ox of [-20, -18.5, 18.5, 20]) {
      boxMesh(0.7, 1.1, 2.8, cx + ox, terrainHeight(cx + ox, cz + 44), cz + 44, matConcrete, {
        rotY: Math.PI / 2,
      });
    }
    for (const [ox, oz] of [[-30, 40], [34, 44], [70, 30]]) crate(cx + ox, terrainHeight(cx + ox, cz + oz), cz + oz, 0.4);

    /* --- hovli devori bo'ylab soqchilar --- */
    for (let x = -hw + 24; x <= hw - 24; x += 28) {
      if (Math.abs(x) > gate + 4) soldierSpots.push({ x: cx + x, z: cz - hd + 3.0, rot: 0 });
      soldierSpots.push({ x: cx + x, z: cz + hd - 3.0, rot: Math.PI });
    }
    for (let z = -hd + 24; z <= hd - 24; z += 26) {
      soldierSpots.push({ x: cx - hw + 3.0, z: cz + z, rot: Math.PI / 2 });
      soldierSpots.push({ x: cx + hw - 3.0, z: cz + z, rot: -Math.PI / 2 });
    }

    /* --- asfalt yo'laklar: darvozadan har bir binoga --- */
    const plazaZ = cz - hd + 16;
    asphaltPath(cx, cz - hd, cx, plazaZ, 7);
    asphaltPath(cx, plazaZ, sX, sZ - sD / 2 - 2, 5.5); // shtab
    asphaltPath(cx, plazaZ, kX, kZ - kD / 2 - 2, 5); // kazarma
    asphaltPath(cx, plazaZ, gX, gZ - gD / 2 - 1, 5.5); // garaj
    asphaltPath(cx, plazaZ, mX, mZ - mD / 2 - 1, 6.5); // texnika saroyi
    asphaltPath(cx, plazaZ, bX, bZ - bD / 2 - 1.5, 5); // bunker
    asphaltPath(cx, cz - hd, cx, cz - hd - 20, 7); // darvozadan tashqari to'xtash joyigacha

    compounds.push({ x: cx, z: cz, w: W, d: D });
  }

  function baseBlock(x, baseY, z) {
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.7, 0.6, 12), matConcreteDark);
    b.position.set(x, baseY + 0.3, z);
    b.castShadow = true;
    b.receiveShadow = true;
    group.add(b);
    return b;
  }

  /* ---------------- chegara to'sig'i (tog'lar orqali) ---------------- */

  const panelXs = [];
  for (let startX = WALL_X0; startX < WALL_X1; startX += PANEL_W) {
    const cxp = startX + PANEL_W / 2;
    if (TOWER_XS.some((tx) => Math.abs(cxp - tx) < 9)) continue;
    if (PASSES.some((p) => Math.abs(cxp - p.x) < p.half)) continue;
    panelXs.push(cxp);
  }

  const panelGeo = new THREE.BoxGeometry(PANEL_W - 0.06, PANEL_H, 0.3);
  const panelIM = new THREE.InstancedMesh(panelGeo, matConcrete, panelXs.length);
  panelIM.castShadow = true;
  panelIM.receiveShadow = true;
  group.add(panelIM);

  const postGeo = new THREE.BoxGeometry(0.42, PANEL_H + 0.55, 0.42);
  const postIM = new THREE.InstancedMesh(postGeo, matConcreteDark, panelXs.length);
  postIM.castShadow = true;
  group.add(postIM);

  const wireGeo = new THREE.CylinderGeometry(0.055, 0.055, PANEL_W - 0.2, 6);
  wireGeo.rotateZ(Math.PI / 2);
  const wireIM = new THREE.InstancedMesh(wireGeo, matMetalDark, panelXs.length);
  group.add(wireIM);

  const mtx = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const scl = new THREE.Vector3(1, 1, 1);
  const posVec = new THREE.Vector3();

  // panelning ikki uchi relyefini hisobga olib balandlikni cho'zadi —
  // devor tog' yonbag'rida uzluksiz, tik bo'lib ketadi
  function wallSpan(cxp) {
    const hL = terrainHeight(cxp - PANEL_W / 2, BORDER_Z);
    const hR = terrainHeight(cxp + PANEL_W / 2, BORDER_Z);
    const base = Math.min(hL, hR) - 0.5;
    const top = Math.max(hL, hR) + PANEL_H - 0.1;
    return { base, top, h: top - base };
  }

  panelXs.forEach((cxp, i) => {
    const sp = wallSpan(cxp);

    posVec.set(cxp, sp.base + sp.h / 2, BORDER_Z);
    scl.set(1, sp.h / PANEL_H, 1);
    mtx.compose(posVec, q, scl);
    panelIM.setMatrixAt(i, mtx);

    const pp = wallSpan(cxp - PANEL_W / 2);
    posVec.set(cxp - PANEL_W / 2, pp.base + (pp.h + 0.55) / 2, BORDER_Z);
    scl.set(1, (pp.h + 0.55) / (PANEL_H + 0.55), 1);
    mtx.compose(posVec, q, scl);
    postIM.setMatrixAt(i, mtx);

    posVec.set(cxp, sp.top + 0.4, BORDER_Z);
    scl.set(1, 1, 1);
    mtx.compose(posVec, q, scl);
    wireIM.setMatrixAt(i, mtx);

    addCollider(cxp, sp.base, BORDER_Z, PANEL_W, sp.h, 0.34, {
      hp: 320,
      isWall: true,
      label: 'chegara paneli',
      instance: { mesh: panelIM, index: i },
    });
  });
  panelIM.instanceMatrix.needsUpdate = true;
  postIM.instanceMatrix.needsUpdate = true;
  wireIM.instanceMatrix.needsUpdate = true;

  /* ---------------- tog'dagi chegara o'tish yo'llari ---------------- */
  /*  Tank shu yo'llardan chiqib, orqaga qaytib kira oladi.             */

  function buildPassGate(px, half) {
    const py = terrainHeight(px, BORDER_Z);
    // yo'l qoplamasi (tog' yonbag'ri bo'ylab zinapoyasimon)
    for (let i = -3; i <= 3; i++) {
      const sz = BORDER_Z + i * 7;
      const hh = terrainHeight(px, sz);
      boxMesh(half * 2 + 8, 0.14, 7.4, px, hh - 0.06, sz, matConcreteDark);
    }

    for (const sx of [-1, 1]) {
      const bx = px + sx * (half + 3.4);
      const by = terrainHeight(bx, BORDER_Z + 4);
      solidBox(3.4, 3.2, 3.4, bx, by - 0.3, BORDER_Z + 4, matConcrete, { hp: 900, label: 'chegara posti' });
      solidBox(4.0, 0.35, 4.0, bx, by + 2.9, BORDER_Z + 4, matRoof, { hp: 800, label: 'post tomi' });
      boxMesh(2.2, 1.0, 0.12, bx, by + 1.5, BORDER_Z + 2.24, matGlass);
      // projektor
      boxMesh(0.5, 0.24, 0.3, bx, by + 3.4, BORDER_Z + 2.6, matLamp);
      soldierSpots.push({ x: bx + sx * 2.6, z: BORDER_Z - 3.0, rot: Math.PI });
      soldierSpots.push({ x: bx, z: BORDER_Z + 6.2, rot: 0 });
    }

    // ko'tarilgan shlagbaum (yo'l ochiq — tank o'tadi)
    const hingeX = px - half - 1.2;
    const hinge = new THREE.Group();
    hinge.position.set(hingeX, terrainHeight(hingeX, BORDER_Z - 4) + 1.55, BORDER_Z - 4);
    hinge.rotation.z = 1.12;
    group.add(hinge);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(9, 0.17, 0.17), matRed);
    arm.position.x = 4.5;
    arm.castShadow = true;
    hinge.add(arm);
    for (let i = 1; i < 5; i++) {
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.19, 0.19), matYellow);
      stripe.position.x = i * 1.85;
      hinge.add(stripe);
    }
    solidBox(0.3, 1.6, 0.3, hingeX, terrainHeight(hingeX, BORDER_Z - 4), BORDER_Z - 4, matMetalDark, {
      hp: 600,
      label: 'shlagbaum',
    });

    // chegara ustuni va yozuv
    const sy = terrainHeight(px, BORDER_Z - 9);
    cylinder(0.16, 0.2, 5.4, px, sy, BORDER_Z - 9, matConcreteDark);
    signBoard("O'ZBEKISTON CHEGARASI", "O'ZBEKISTON CHEGARASI", px, sy + 5.0, BORDER_Z - 9, 9, 1.4);
  }

  for (const p of PASSES) buildPassGate(p.x, p.half);
  /* ---------------- qurilish ---------------- */

  for (const tx of TOWER_XS) buildTower(tx);

  // Og'ir bino majmuasi (shtab, kazarma, garaj, texnika saroyi) olib tashlandi:
  // har biri yuzlab alohida mesh va soya berardi, dron hujumi paytida FPS
  // tushib ketardi. Chegara devori, kuzatuv minoralari, o'tish postlari,
  // tank va BTR qoldi.

  // tank oldidagi nazorat posti (askarlar)
  for (const [sx, sz] of [[-16, 26], [-9, 31], [9, 31], [16, 26], [-13, 36], [13, 36]]) {
    soldierSpots.push({ x: sx, z: sz, rot: 0 });
  }

  // devor va tomlardagi portlovchi modullarni bitta instanced mesh'ga yig'ish
  buildTileMeshes();

  /* ---------------- kolliziya: tank ---------------- */

  function resolveCircle(x, z, radius, groundY = 0) {
    let hit = false;
    for (const c of colliders) {
      if (c.destroyed) continue;
      // faqat tank tanasi balandligiga to'g'ri keladigan to'siqlar
      if (c.maxY < groundY + 0.6 || c.minY > groundY + 3.4) continue;
      const nx = Math.min(Math.max(x, c.minX), c.maxX);
      const nz = Math.min(Math.max(z, c.minZ), c.maxZ);
      let dx = x - nx;
      let dz = z - nz;
      const d2 = dx * dx + dz * dz;
      if (d2 > radius * radius) continue;
      if (d2 > 1e-6) {
        const d = Math.sqrt(d2);
        const push = radius - d;
        x += (dx / d) * push;
        z += (dz / d) * push;
      } else {
        const left = x - c.minX;
        const right = c.maxX - x;
        const back = z - c.minZ;
        const front = c.maxZ - z;
        const m = Math.min(left, right, back, front);
        if (m === left) x = c.minX - radius;
        else if (m === right) x = c.maxX + radius;
        else if (m === back) z = c.minZ - radius;
        else z = c.maxZ + radius;
      }
      hit = true;
    }
    return { x, z, hit };
  }

  /* ---------------- kolliziya: snaryad ---------------- */

  function hitSegment(a, b) {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const dz = b.z - a.z;
    let best = null;
    let bestT = 1.0001;

    for (const c of colliders) {
      if (c.destroyed) continue;
      let t0 = 0;
      let t1 = 1;
      let skip = false;

      // X o'qi
      if (Math.abs(dx) < 1e-8) {
        if (a.x < c.minX || a.x > c.maxX) skip = true;
      } else {
        let tA = (c.minX - a.x) / dx;
        let tB = (c.maxX - a.x) / dx;
        if (tA > tB) [tA, tB] = [tB, tA];
        t0 = Math.max(t0, tA);
        t1 = Math.min(t1, tB);
        if (t0 > t1) skip = true;
      }
      // Y o'qi
      if (!skip) {
        if (Math.abs(dy) < 1e-8) {
          if (a.y < c.minY || a.y > c.maxY) skip = true;
        } else {
          let tA = (c.minY - a.y) / dy;
          let tB = (c.maxY - a.y) / dy;
          if (tA > tB) [tA, tB] = [tB, tA];
          t0 = Math.max(t0, tA);
          t1 = Math.min(t1, tB);
          if (t0 > t1) skip = true;
        }
      }
      // Z o'qi
      if (!skip) {
        if (Math.abs(dz) < 1e-8) {
          if (a.z < c.minZ || a.z > c.maxZ) skip = true;
        } else {
          let tA = (c.minZ - a.z) / dz;
          let tB = (c.maxZ - a.z) / dz;
          if (tA > tB) [tA, tB] = [tB, tA];
          t0 = Math.max(t0, tA);
          t1 = Math.min(t1, tB);
          if (t0 > t1) skip = true;
        }
      }
      if (skip || t0 > bestT) continue;

      bestT = t0;
      best = { collider: c, point: new THREE.Vector3(a.x + dx * t0, a.y + dy * t0, a.z + dz * t0) };
    }
    return best;
  }

  function raycast(origin, dir, maxDist) {
    const end = origin.clone().addScaledVector(dir, maxDist);
    const hit = hitSegment(origin, end);
    if (!hit) return null;
    return { point: hit.point, distance: origin.distanceTo(hit.point), collider: hit.collider };
  }

  /* ---------------- buzilish ---------------- */

  function spawnDebris(point, count = 7, spread = 3.4) {
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(debrisGeo, matRubble);
      m.position.copy(point);
      m.scale.setScalar(0.6 + Math.random() * 0.8);
      m.castShadow = true;
      scene.add(m);
      debris.push({
        mesh: m,
        vel: new THREE.Vector3(
          (Math.random() - 0.5) * spread * 2,
          2 + Math.random() * spread,
          (Math.random() - 0.5) * spread * 2
        ),
        spin: new THREE.Vector3(Math.random() * 4, Math.random() * 4, Math.random() * 4),
        life: 5 + Math.random() * 3,
        rest: false,
      });
    }
    if (debris.length > 70) {
      for (let i = 0; i < debris.length - 70; i++) {
        scene.remove(debris[i].mesh);
      }
      debris.splice(0, debris.length - 70);
    }
  }

  function destroyCollider(c, point) {
    if (c.destroyed) return;
    c.destroyed = true;
    if (c.instance) {
      c.instance.mesh.setMatrixAt(c.instance.index, zeroMatrix);
      c.instance.mesh.instanceMatrix.needsUpdate = true;
    }
    if (c.mesh) c.mesh.visible = false;

    const p = point.clone();
    spawnDebris(p, 10, 4.2);

    // vayronalar uyumi
    if (c.isWall) {
      const rubble = new THREE.Mesh(
        new THREE.BoxGeometry(Math.min(4.5, c.maxX - c.minX), 0.5, 0.9),
        matRubble
      );
      rubble.position.set((c.minX + c.maxX) / 2, terrainHeight((c.minX + c.maxX) / 2, (c.minZ + c.maxZ) / 2) + 0.2, (c.minZ + c.maxZ) / 2);
      rubble.castShadow = true;
      rubble.receiveShadow = true;
      scene.add(rubble);
    }

    if (particles && particles.smoke) {
      for (let i = 0; i < 30; i++) {
        particles.smoke.spawn(
          p.x,
          p.y,
          p.z,
          (Math.random() - 0.5) * 7,
          1.5 + Math.random() * 5,
          (Math.random() - 0.5) * 7,
          1.0 + Math.random() * 1.2,
          1.6 + Math.random() * 1.4,
          new THREE.Color(0x9a978c),
          1.0,
          1.1,
          3.0,
          0.75
        );
      }
      for (let i = 0; i < 16; i++) {
        particles.spark.spawn(
          p.x,
          p.y,
          p.z,
          (Math.random() - 0.5) * 9,
          Math.random() * 6,
          (Math.random() - 0.5) * 9,
          0.4 + Math.random() * 0.5,
          0.8 + Math.random() * 0.6,
          new THREE.Color(0xffc070),
          -0.6,
          1.2,
          4
        );
      }
    }
  }

  function damage(colliderOrNull, amount, point) {
    if (!colliderOrNull || !colliderOrNull.destructible || colliderOrNull.destroyed) return false;
    colliderOrNull.hp -= amount;
    if (colliderOrNull.hp <= 0) {
      destroyCollider(colliderOrNull, point);
      return true;
    }
    return false;
  }

  /* ---------------- qarshi-dron mudofaasi ---------------- */

  function detonate(def, drone) {
    def.cooldown = def.cooling;
    const start = def.pos.clone();
    const target = drone.pos.clone();

    // uchish izi
    for (let i = 1; i <= 16; i++) {
      const p = start.clone().lerp(target, i / 16);
      if (particles && particles.spark) {
        particles.spark.spawn(
          p.x,
          p.y,
          p.z,
          (Math.random() - 0.5) * 1.2,
          (Math.random() - 0.5) * 1.2,
          (Math.random() - 0.5) * 1.2,
          0.3,
          0.7,
          new THREE.Color(0xffd9a0),
          -0.15,
          0.5,
          2
        );
      }
    }
    // uchirish tutuni
    if (particles && particles.smoke) {
      for (let i = 0; i < 22; i++) {
        particles.smoke.spawn(
          start.x,
          start.y,
          start.z,
          (Math.random() - 0.5) * 6,
          1 + Math.random() * 4,
          (Math.random() - 0.5) * 6,
          0.7 + Math.random() * 0.8,
          1.2 + Math.random() * 1.0,
          new THREE.Color(0xd8d5cc),
          1.1,
          1.0,
          2.6,
          0.7
        );
      }
    }
    // dron yo'q qilinadi
    if (!drone.destroyed && !drone.pendingDestroy) {
      drone.pendingDestroy = true;
      drone.destroyTimer = 0.28;
    }
  }

  /* ---------------- har kadr ---------------- */

  let time = 0;

  function update(dt, ctx = {}) {
    time += dt;

    for (const tw of towers) {
      tw.spin.rotation.y += dt * 2.1;
      tw.lightGroup.rotation.y = Math.sin(time * 0.45 + tw.phase) * 0.85;
    }

    for (const def of defenses) {
      def.cooldown = Math.max(0, def.cooldown - dt);
      if (def.turret) def.turret.rotation.y += dt * 0.55;
      if (!ctx.drones || def.cooldown > 0) continue;
      let target = null;
      let bestDist = def.range;
      for (const d of ctx.drones) {
        if (d.destroyed || d.pendingDestroy || d.remove) continue;
        const dist = d.pos.distanceTo(def.pos);
        if (dist < bestDist) {
          bestDist = dist;
          target = d;
        }
      }
      if (target) detonate(def, target);
    }

    // parchalarning erkin tushishi (gravitatsiya)
    for (let i = debris.length - 1; i >= 0; i--) {
      const d = debris[i];
      d.life -= dt;
      if (!d.rest) {
        d.vel.y -= 9.81 * dt;
        d.mesh.position.addScaledVector(d.vel, dt);
        d.mesh.rotation.x += d.spin.x * dt;
        d.mesh.rotation.y += d.spin.y * dt;
        d.mesh.rotation.z += d.spin.z * dt;
        const gy = terrainHeight(d.mesh.position.x, d.mesh.position.z);
        if (d.mesh.position.y <= gy + 0.18) {
          d.mesh.position.y = gy + 0.18;
          d.rest = true;
        }
      }
      if (d.life <= 0) {
        scene.remove(d.mesh);
        debris.splice(i, 1);
      }
    }
  }

  // har bir antidron nuqtasida gumbaz (dome)
  for (const def of defenses) {
    const dome = new THREE.Group();
    const domeMat = new THREE.MeshBasicMaterial({ color: 0x4fb6ff, transparent: true, opacity: 0.18, side: THREE.DoubleSide });
    const hemi = new THREE.Mesh(new THREE.SphereGeometry(22, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), domeMat);
    hemi.position.copy(def.pos);
    hemi.position.y -= 2;
    dome.add(hemi);
    // hex grid chiziqlar
    const gridMat = new THREE.LineBasicMaterial({ color: 0x8fd8ff, transparent: true, opacity: 0.35 });
    for (let i = 0; i < 8; i++) {
      const r = 22 * (i / 8 + 0.1);
      const circ = new THREE.Mesh(new THREE.RingGeometry(r, r + 0.08, 48), new THREE.MeshBasicMaterial({ color: 0x8fd8ff, transparent: true, opacity: 0.25, side: THREE.DoubleSide }));
      circ.rotation.x = -Math.PI / 2;
      circ.position.copy(def.pos);
      circ.position.y -= 2;
      dome.add(circ);
    }
    group.add(dome);
  }

  return {
    group,
    colliders,
    towers,
    compounds,
    defenses,
    resolveCircle,
    hitSegment,
    raycast,
    damage,
    update,
    soldierSpots,
    vehicleSpots,
    borderZ: BORDER_Z,
  };
}
