// Hujumchi dronlar + tank/BTR ustidagi 6-naychali qarshi-dron (70° sektor)
import * as THREE from 'three';

/* ---------------- bir marta yaratiladigan umumiy materiallar ---------------- */
const MAT = {
  arm: new THREE.MeshStandardMaterial({ color: 0x141414, roughness: 0.55, metalness: 0.45 }),
  body: new THREE.MeshStandardMaterial({ color: 0x232323, roughness: 0.5, metalness: 0.6 }),
  bat: new THREE.MeshStandardMaterial({ color: 0x565b60, roughness: 0.7, metalness: 0.25 }),
  patch: new THREE.MeshStandardMaterial({ color: 0xd8b53a, roughness: 0.6, metalness: 0.2 }),
  payload: new THREE.MeshStandardMaterial({ color: 0x39502a, roughness: 0.8, metalness: 0.1 }),
  lens: new THREE.MeshStandardMaterial({ color: 0x05080a, roughness: 0.12, metalness: 0.9 }),
  lensHouse: new THREE.MeshStandardMaterial({ color: 0x101010, roughness: 0.5, metalness: 0.5 }),
  cmUsed: new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.9, metalness: 0.1 }),
};

// dron chiroq materiallari (4 xil rang)
const LIGHT_MATS = [0xff3333, 0x66ff99, 0xffffff, 0x3a8fff].map(
  (c) => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 1.5, roughness: 0.2, metalness: 0.1 })
);

// portlash ranglari (allocatsiyani kamaytirish uchun bir marta)
const C_SPARK_A = new THREE.Color(0xffb45e);
const C_SPARK_B = new THREE.Color(0xffd49a);
const C_SMOKE = new THREE.Color(0xcfcac0);
const C_FIRE = new THREE.Color(0xff7a2a);

const MAX_DRONES = 26; // bir vaqtda mavjud dronlar chegarasi (to'lib ketmasin)
const SPAWN_WAVE = 6; // har to'lqinda dronlar soni
const SPAWN_INTERVAL = 2.4; // soniya
const DRONE_SPEED = 17; // birlik/soniya
const SECTOR = (70 * Math.PI) / 180; // 70° sektor
const CYL_COOLDOWN = 7; // naycha qayta zaryadlanish vaqti (s)
const IMPACT_DIST = 5.5; // qarshi-dron'siz nishonga tegish masofasi
// sochma: sekinroq va ko'proq metall parchalari (ko'z ilg'aydigan bulut)
const SHRAPNEL_COUNT = 240; // bitta naychadan chiqadigan mayda sharcha soni (keng qoplash)
const SHRAPNEL_SPEED = 26; // o'rtacha boshlang'ich tezlik (m/s)
const SHRAPNEL_SPEED_VAR = 7; // tezlik tarqoqligi (m/s)
const SHRAPNEL_HIT_R = 2.4; // sharcha dronni urish radiusi
// fizika: tortishish, havo qarshiligi, yerga urilish
const FRAG_GRAVITY = 9.8; // m/s²
const FRAG_DRAG = 0.07; // havo qarshiligi (1/s)
const FRAG_RESTITUTION = 0.32; // yerga urilganda qaytish koeffitsiyenti
const FRAG_FRICTION = 0.62; // yerga urilganda gorizontal ishqalanish
const FRAG_MAX = 1200; // bir vaqtda ko'rinadigan mayda sharchalar
const MEET_INSET = 4.2; // uchrashuv nuqtasi gumbaz chegarasidan shuncha ichkarida (minimal)
const MEET_INSET_RAND = 6.5; // qo'shimcha tasodifiy chuqurlik — har dron gumbazga turli masofadan kiradi
// (parchalar va dron bir-biriga qarab uchadi, shuning uchun haqiqiy to'qnashuv
//  chegaradan ~2.5 m ichkarida bo'ladi)
const CLOUD_R = 5.0; // uchrashuv nuqtasi atrofidagi sharcha buluti radiusi
const FIRE_EPS = 0.05; // otish vaqtiga kichik zaxira (s)

// qayta ishlatiladigan vaqtinchalik vektorlar (kadr ichida allocatsiya yo'q)
const _t1 = new THREE.Vector3();
const _t2 = new THREE.Vector3();
const _t3 = new THREE.Vector3();
const _t4 = new THREE.Vector3();
const _meet = new THREE.Vector3(); // uchrashuv nuqtasi (gumbaz chegarasiga yaqin)
const _aimPos = new THREE.Vector3(); // tanlangan modulning jahon pozitsiyasi
let _aimCyl = null; // tanlangan bo'sh naycha

// -- sharchalar umumiy merosini yaratish uchun yangi fonksiyon --
// position: uchrashuv markazi (tank, BTR, QALQON, S-400 pozitsiyasi)
// particles: { smoke, spark } -- zarradar va uchqun zarrachalar (yaqiladi main.js-dan)
// returns: shrapnel massivini qaytaradi (kadrlar 'update' metodi shu bilan ishlaydi)
export function createExplosion(position, particles) {
  // har bir parcha uchrashuv nuqtasi atrofidagi bulutdan o'z nuqtasini oladi,
  // shuning uchun ular bir vaqtda shu yerda bo'ladi
  const u = Math.random() * 2 - 1;
  const th = Math.random() * Math.PI * 2;
  const rr = CLOUD_R * Math.cbrt(Math.random());
  const sr = Math.sqrt(Math.max(0, 1 - u * u));
  const tx = position.x + sr * Math.cos(th) * rr;
  const ty = position.y + u * rr;
  const tz = position.z + sr * Math.sin(th) * rr;

  // ballistik yechim: parcha aynan shu vaqtda nishon nuqtasiga yetadi
  const dx = tx - position.x;
  const dy = ty - position.y;
  const dz = tz - position.z;
  const dist = Math.hypot(dx, dy, dz) || 0.001;
  const speed = SHRAPNEL_SPEED + (Math.random() * 2 - 1) * SHRAPNEL_SPEED_VAR;
  const t = Math.max(0.06, dist / speed);
  const vx = dx / t;
  const vz = dz / t;
  // tortishish ta'sirini qoplash uchun boshlang'ich tezlikka tuzatish
  const vy = dy / t + 0.5 * FRAG_GRAVITY * t;

  const size = 0.058 + Math.random() * 0.05; // mayda, lekin ko'rinadigan sharcha (5.8–10.8 sm)
  const idx = freeFrag.length ? freeFrag.pop() : -1;
  if (idx >= 0) {
    fragMesh.setColorAt(idx, FRAG_COLORS[(Math.random() * FRAG_COLORS.length) | 0]);
    if (fragMesh.instanceColor) fragMesh.instanceColor.needsUpdate = true;
  }

  shrapnel.push({
    px: position.x, py: position.y, pz: position.z,
    vx, vy, vz,
    life: t + 1.8,
    ox: position.x, oz: position.z,
    sid: -1, // explosion sid belgisi (salvoSeq dan farqli)
    owner: null,
    hit: false,
    grounded: false,
    idx,
    size,
    rx: Math.random() * Math.PI * 2,
    ry: Math.random() * Math.PI * 2,
    rz: Math.random() * Math.PI * 2,
    wx: (Math.random() - 0.5) * 26,
    wy: (Math.random() - 0.5) * 26,
    wz: (Math.random() - 0.5) * 26,
  });

  // yorqin uchqun izi — otilish ko'rinib turadi
  if (sp && sp.spawn) {
    sp.spawn(
      position.x, position.y, position.z,
      vx, vy, vz,
      0.26 + Math.random() * 0.18, Math.min(0.95, t + 0.3),
      Math.random() < 0.5 ? C_SPARK_A : C_SPARK_B,
      -0.02, 0, 0, 1
    );
  }

  return shrapnel[shrapnel.length - 1];
}

/* nishon markazini olish (haqiqiy Object3D yoki { position } uchun) */
function targetPos(target, out) {
  if (!target) return out.set(0, 0, 0);
  const g = target.group;
  if (g && typeof g.getWorldPosition === 'function') return g.getWorldPosition(out);
  if (g && g.position) return out.copy(g.position);
  return out.set(0, 0, 0);
}

/* ikki burchak orasidagi eng kichik farq (0..PI) */
function angDelta(a, b) {
  let d = Math.abs(a - b) % (Math.PI * 2);
  if (d > Math.PI) d = Math.PI * 2 - d;
  return d;
}

function disposeGeometry(group) {
  group.traverse((o) => {
    if (o.isMesh && o.geometry) o.geometry.dispose();
  });
}

export function createDroneSystem(scene, targets, domeRadius, particles, initialApsModules = [], opts = {}) {
  const drones = [];
  // dron korpusidagi optik/portlovchi blok (main.js dan beriladi)
  const optikModule = opts.optik || null;
  let targetList = Array.isArray(targets) ? targets.slice() : [];
  let spawnTimer = 0.8;
  let attackOn = false;
  const radius = domeRadius && domeRadius > 0 ? domeRadius : 16;
  const shrapnel = []; // uchayotgan sochma parchalari (dronlarga uriladi)
  let salvoSeq = 0; // har bir otish (salvo) uchun id

  // yer balandligi (parcha yerga tushishi uchun)
  const groundY = typeof opts.terrainHeight === 'function' ? opts.terrainHeight : () => 0;

  /* --- ko'rinadigan metall parchalari: bitta InstancedMesh (arzon) --- */
  // mayda metal sharchalar (sochma o'q): past qirrali shar
  const fragGeo = new THREE.SphereGeometry(0.5, 6, 4);
  // olovli/qizigan metall sharchalar — har biriga alohida qizg'ish tus beriladi
  const fragMat = new THREE.MeshStandardMaterial({
    color: 0xffffff, roughness: 0.5, metalness: 0.35,
    emissive: 0xff6a12, emissiveIntensity: 1.5,
  });
  const FRAG_COLORS = [
    new THREE.Color(0xfff0c0), new THREE.Color(0xffc46a),
    new THREE.Color(0xff8a2a), new THREE.Color(0xff4f14),
  ];
  let _spawnAngle = Math.random() * Math.PI * 2; // dronlar bir joydan kelmasligi uchun
  const fragMesh = new THREE.InstancedMesh(fragGeo, fragMat, FRAG_MAX);
  fragMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  fragMesh.frustumCulled = false;
  scene.add(fragMesh);
  const _m4 = new THREE.Matrix4();
  const _q = new THREE.Quaternion();
  const _e = new THREE.Euler();
  const _sv = new THREE.Vector3();
  const _pv = new THREE.Vector3();
  for (let i = 0; i < FRAG_MAX; i++) {
    _m4.makeScale(0, 0, 0);
    fragMesh.setMatrixAt(i, _m4);
  }
  fragMesh.instanceMatrix.needsUpdate = true;
  const freeFrag = [];
  for (let i = FRAG_MAX - 1; i >= 0; i--) freeFrag.push(i);

  /* --- portlash qoldiqlari: ko'rinadigan yonayotgan metall bo'laklari --- */
  const DEBRIS_GEO = new THREE.SphereGeometry(0.5, 10, 8);
  const DEBRIS_MAT = new THREE.MeshStandardMaterial({
    color: 0x241f1b, roughness: 0.9, metalness: 0.3,
    emissive: 0x7a2400, emissiveIntensity: 0.22,
  });
  const debris = [];

  function spawnDebris(p, count, speed) {
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(DEBRIS_GEO, DEBRIS_MAT);
      m.position.copy(p);
      m.scale.setScalar(0.22 + Math.random() * 0.3);
      m.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
      scene.add(m);
      debris.push({
        mesh: m,
        vx: (Math.random() - 0.5) * speed,
        vy: 1.5 + Math.random() * speed * 0.6,
        vz: (Math.random() - 0.5) * speed,
        wx: (Math.random() - 0.5) * 9,
        wy: (Math.random() - 0.5) * 9,
        t: 2.6 + Math.random() * 0.9,
      });
    }
  }

  /* ---------------- API ---------------- */

  /* Faol texnikani nishon qiladi: barcha yangi va uchayotgan dronlar shu texnikaga
     qarab keladi, uning o'z qarshi-dron modullari ularni urib tushiradi. */
  function retarget(group, apsModules) {
    if (!group) return;
    const t = { group, apsModules: apsModules || [], name: 'FAOL' };
    targetList = [t];
    for (let i = 0; i < drones.length; i++) {
      const d = drones[i];
      if (d.remove) continue;
      d.assignedTarget = t;
      d.apsModules = t.apsModules;
    }
  }

  function setTargets(t) {
    targetList = Array.isArray(t) ? t.slice() : [];
  }

  function isAttackActive() {
    return attackOn;
  }

  function setAttack(on) {
    attackOn = !!on;
    if (attackOn) {
      if (spawnTimer > 0.6) spawnTimer = 0.6;
    } else {
      // hujum o'chirilsa — osmondagi dronlar ham tozalanadi
      for (let i = 0; i < drones.length; i++) killDrone(drones[i], 0.15);
      spawnTimer = 0.8;
    }
  }

  /* ---------------- dron yaratish ---------------- */

  function spawnDrone(target) {
    const tp = targetPos(target, _t1);
    // gumbazning turli qismlaridan kelish: oltin burchak bilan tarqatiladi,
    // shuning uchun ketma-ket dronlar bir xil tomondan chiqmaydi
    _spawnAngle += 2.39996323 + (Math.random() - 0.5) * 0.4;
    const ang = _spawnAngle;
    const dist = 52 + Math.random() * 26;
    const elev = 0.08 + Math.random() * 0.27; // turli balandlikdan (yondan/tepaga qarab)
    const horiz = dist * Math.cos(elev);
    const spawnPos = new THREE.Vector3(
      tp.x + Math.cos(ang) * horiz,
      tp.y + 6 + Math.sin(elev) * dist,
      tp.z + Math.sin(ang) * horiz
    );

    const g = new THREE.Group();
    g.name = 'drone';

    // qanot / arm
    const a = (Math.random() / 4) * Math.PI * 2 + Math.PI / 4;
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.035, 0.035), MAT.arm);
    arm.rotation.x = Math.PI / 2;
    arm.position.set(Math.cos(a) * 0.62, 0.07, Math.sin(a) * 0.62);
    g.add(arm);

    // korpus
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.1, 0.24), MAT.body);
    g.add(body);

    // batareya
    const bat = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.08, 0.22), MAT.bat);
    bat.position.set(0, 0.095, 0);
    g.add(bat);

    // sariq belgi (tag uchun qancha markaziy)
    const patch = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.04, 0.02), MAT.patch);
    patch.position.set(0.1, 0.1, 0.06);
    g.add(patch);

    // ASSETS/OPTIK.PNG: dronga portlovchi blok qo'shamiz:
    // 1) dronning tagida optik-sim-pult boshqaruvchisi (konus shaklidagi sensor + bog')
    const tip1 = new THREE.Mesh(
      new THREE.ConeGeometry(0.038, 0.11, 10),
      new THREE.MeshStandardMaterial({ color: 0x1c201e, roughness: 0.5, metalness: 0.55 })
    );
    tip1.position.set(0, 0.13, 0.1);
    tip1.rotation.x = Math.PI / 2 + 0.18;
    g.add(tip1);
    const stalk1 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.011, 0.014, 0.15, 7),
      new THREE.MeshStandardMaterial({ color: 0x333a42, roughness: 0.6, metalness: 0.5 })
    );
    stalk1.position.set(0, 0.08, 0.1);
    stalk1.rotation.x = Math.PI / 2;
    g.add(stalk1);

    // 2) dron hamija (old panel, yuqori qismdagi portlovchi qismlar)
    const optikPod = optikModule ? optikModule.clone() : new THREE.Group();
    optikPod.scale.setScalar(0.22);
    optikPod.position.set(0, 0.04, 0);
    g.add(optikPod);

    // urilganda portlovchi blok ham boshqacha portlasadi (ko'r geometriya)
    const optikBurn = optikPod.clone();
    optikBurn.scale.setScalar(0.6);
    optikBurn.position.set(0, 0.6, 0);
    optikBurn.rotation.x = Math.PI / 2;
    g.add(optikBurn);
    g.userData.optikBurn = optikBurn;

    // arxada ham portlovchi blok (optik-rasmdagi "portlovchi modda") — uho boshqacha?
    const burnRear = new THREE.Mesh(
      new THREE.CylinderGeometry(0.028, 0.025, 0.16, 10),
      new THREE.MeshStandardMaterial({
        color: 0x1c201e, roughness: 0.5, metalness: 0.5,
        emissive: 0xff4d15, emissiveIntensity: 0.0
      })
    );
    burnRear.position.set(0, -0.03, 0);
    burnRear.rotation.x = Math.PI / 2;
    g.add(burnRear);
    g.userData.burnRear = burnRear;

    // kamera / linza
    const lens = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), MAT.lens);
    lens.position.set(0, 0.15, 0.12);
    g.add(lens);
    const lensHouse = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.05, 0.1), MAT.lensHouse);
    lensHouse.position.set(0, 0.18, 0.2);
    g.add(lensHouse);

    // miltillovchi chiroqlar (2 ta — yengil)
    const lights = [];
    for (let i = 0; i < 2; i++) {
      const l = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), LIGHT_MATS[i]);
      l.position.set((Math.random() - 0.5) * 0.2, (Math.random() - 0.5) * 0.1, (Math.random() - 0.5) * 0.2);
      lights.push(l);
      g.add(l);
    }

    g.scale.setScalar(0.9);
    g.position.copy(spawnPos);
    scene.add(g);

    const drone = {
      mesh: g,
      pos: spawnPos,
      velocity: new THREE.Vector3(0, 0, 0),
      lights,
      triggered: false,
      destroyed: false,
      pendingDestroy: false,
      destroyTimer: 0,
      remove: false,
      assignedTarget: target || null,
      // har bir dron gumbaz ichiga tasodifiy chuqurlikdan kiradi (hammasi chegarada urilmaydi)
      meetInset: MEET_INSET + Math.random() * MEET_INSET_RAND,
      apsModules: target && target.apsModules ? target.apsModules : [],
    };

    drones.push(drone);
    return drone;
  }

  /* ---------------- portlash / yo'q qilish ---------------- */

  function killDrone(d, timer) {
    if (d.pendingDestroy || d.remove) return;
    d.pendingDestroy = true;
    d.destroyTimer = timer;
  }

  function burst(origin, dir, sparkCount, smokeCount, spread) {
    if (!particles) return;
    const half = spread !== undefined ? spread : SECTOR;
    const sp = particles.spark;
    const sm = particles.smoke;
    const dx0 = dir ? dir.x : 0;
    const dz0 = dir ? dir.z : 1;
    for (let i = 0; i < sparkCount; i++) {
      const off = (Math.random() - 0.5) * half;
      const ca = Math.cos(off);
      const sa = Math.sin(off);
      const dx = dx0 * ca - dz0 * sa;
      const dz = dx0 * sa + dz0 * ca;
      const speed = 14 + Math.random() * 16;
      sp.spawn(
        origin.x, origin.y, origin.z,
        dx * speed, (0.35 + Math.random() * 0.7) * speed * 0.55, dz * speed,
        0.34 + Math.random() * 0.4,
        0.5 + Math.random() * 0.45,
        Math.random() < 0.5 ? C_SPARK_A : C_SPARK_B,
        -0.2, 0.5, 1.4, 1
      );
    }
    if (sm) {
      for (let i = 0; i < smokeCount; i++) {
        const off = (Math.random() - 0.5) * half;
        const ca = Math.cos(off);
        const sa = Math.sin(off);
        const dx = dx0 * ca - dz0 * sa;
        const dz = dx0 * sa + dz0 * ca;
        const speed = 6 + Math.random() * 6;
        sm.spawn(
          origin.x, origin.y, origin.z,
          dx * speed, (0.6 + Math.random() * 0.8) * speed, dz * speed,
          0.8 + Math.random() * 0.9,
          1.2 + Math.random() * 0.9,
          i % 3 === 0 ? C_FIRE : C_SMOKE,
          1.3, 1.1, 2.6, 0.75
        );
      }
    }
  }

  /* ---------------- 70° yo'naltirilgan qarshi-dron ---------------- */

  /* ---------------- uchrashuv nuqtasi va 70° qarshi-dron ---------------- */

  // Eng mos modulni va undagi birinchi bo'sh naychani tanlaydi.
  function selectModule(mods, center, dirUnit) {
    _aimCyl = null;
    let bestMod = null;
    let bestDot = -Infinity;
    for (let m = 0; m < mods.length; m++) {
      const mod = mods[m];
      if (!mod || !mod.group || !mod.cylinders) continue;
      let cyl = null;
      for (let c = 0; c < mod.cylinders.length; c++) {
        if (!mod.cylinders[c].used) { cyl = mod.cylinders[c]; break; }
      }
      if (!cyl) continue;
      // modulning markazdan tashqi yo'nalishi (3D)
      const mp = mod.group.getWorldPosition(_t3).sub(center);
      const mlen = mp.length();
      if (mlen < 1e-4) continue;
      mp.multiplyScalar(1 / mlen);
      const dot = mp.dot(dirUnit); // 1 = aynan shu tomondagi modul
      if (dot > bestDot) {
        bestDot = dot;
        bestMod = mod;
        _aimCyl = cyl;
      }
    }
    if (!bestMod) return false;
    bestMod.group.getWorldPosition(_aimPos);
    return true;
  }

  // Dron gumbaz chegarasidan MEET_INSET ichkaridagi nuqtaga yetib keladigan
  // vaqtni qaytaradi va uchrashuv nuqtasini (_meet) hisoblaydi.
  function planMeeting(drone, center) {
    let dx = drone.pos.x - center.x;
    let dz = drone.pos.z - center.z;
    const distH = Math.hypot(dx, dz);
    if (distH > 1e-3) {
      dx /= distH;
      dz /= distH;
    } else {
      dx = 0;
      dz = 1;
    }
    const inset = drone.meetInset > 0 ? drone.meetInset : MEET_INSET;
    const rMeet = Math.max(1.5, radius - inset);
    const tCross = distH > rMeet ? (distH - rMeet) / DRONE_SPEED : 0;
    const floorY = center.y + 1.5;
    const y = Math.max(floorY, drone.pos.y - DRONE_SPEED * 0.9 * tCross);
    _meet.set(center.x + dx * rMeet, y, center.z + dz * rMeet);
    return tCross;
  }

  // Naychani bo'shatadi va uchrashuv nuqtasi atrofiga metall bulutini otadi.
  function fireSalvo(cyl, meet, tFrag, ownerTarget) {
    const sid = ++salvoSeq;
    cyl.used = true;
    const meshes = cyl.meshes || [];
    for (let k = 0; k < meshes.length; k++) {
      const mesh = meshes[k];
      if (!mesh.userData._origMat) mesh.userData._origMat = mesh.material;
      mesh.material = MAT.cmUsed;
    }
    // qayta zaryadlash
    setTimeout(() => {
      cyl.used = false;
      for (let k = 0; k < meshes.length; k++) {
        const mesh = meshes[k];
        if (mesh.userData._origMat) {
          mesh.material = mesh.userData._origMat;
          delete mesh.userData._origMat;
        }
      }
    }, CYL_COOLDOWN * 1000);

    // naycha og'zi chaqnashi (otish yo'nalishi bo'ylab)
    _t4.copy(meet).sub(_aimPos);
    const aimLen = _t4.length() || 1;
    _t4.multiplyScalar(1 / aimLen);
    // naycha og'zidagi chaqnash (otilish yaqqol ko'rinadi)
    burst(_aimPos, _t4, 26, 6, SECTOR * 0.5);

    // har bir parcha uchrashuv nuqtasi atrofidagi bulutdan o'z nuqtasini oladi,
    // shuning uchun ular bir vaqtda dron atrofida bo'ladi
    const sp = particles && particles.spark;
    for (let i = 0; i < SHRAPNEL_COUNT; i++) {
      // metall buluti ichidagi nishon nuqtasi (dron shu yerda kutib olinadi)
      const u = Math.random() * 2 - 1;
      const th = Math.random() * Math.PI * 2;
      const rr = CLOUD_R * Math.cbrt(Math.random());
      const sr = Math.sqrt(Math.max(0, 1 - u * u));
      const tx = meet.x + sr * Math.cos(th) * rr;
      const ty = meet.y + u * rr;
      const tz = meet.z + sr * Math.sin(th) * rr;

      // ballistik yechim: parcha aynan shu vaqtda nishon nuqtasiga yetadi
      const dx = tx - _aimPos.x;
      const dy = ty - _aimPos.y;
      const dz = tz - _aimPos.z;
      const dist = Math.hypot(dx, dy, dz) || 0.001;
      const speed = SHRAPNEL_SPEED + (Math.random() * 2 - 1) * SHRAPNEL_SPEED_VAR;
      const t = Math.max(0.06, dist / speed);
      const vx = dx / t;
      const vz = dz / t;
      // tortishish ta'sirini qoplash uchun boshlang'ich tezlikka tuzatish
      const vy = dy / t + 0.5 * FRAG_GRAVITY * t;

      const size = 0.058 + Math.random() * 0.05; // mayda, lekin ko'rinadigan sharcha (5.8–10.8 sm)
      const idx = freeFrag.length ? freeFrag.pop() : -1;
      if (idx >= 0) {
        fragMesh.setColorAt(idx, FRAG_COLORS[(Math.random() * FRAG_COLORS.length) | 0]);
        if (fragMesh.instanceColor) fragMesh.instanceColor.needsUpdate = true;
      }

      shrapnel.push({
        px: _aimPos.x, py: _aimPos.y, pz: _aimPos.z,
        vx, vy, vz,
        life: t + 1.8,
        ox: _aimPos.x, oz: _aimPos.z,
        sid,
        owner: ownerTarget || null,
        hit: false,
        grounded: false,
        idx,
        size,
        rx: Math.random() * Math.PI * 2,
        ry: Math.random() * Math.PI * 2,
        rz: Math.random() * Math.PI * 2,
        wx: (Math.random() - 0.5) * 26,
        wy: (Math.random() - 0.5) * 26,
        wz: (Math.random() - 0.5) * 26,
      });

      // yorqin uchqun izi — otilish ko'rinib turadi
      if (sp) {
        sp.spawn(
          _aimPos.x, _aimPos.y, _aimPos.z,
          vx, vy, vz,
          0.26 + Math.random() * 0.18, Math.min(0.95, t + 0.3),
          Math.random() < 0.5 ? C_SPARK_A : C_SPARK_B,
          -0.02, 0, 0, 1
        );
      }
    }

    return true;
  }

  // Dron urilgach parchalar bir zumda yo'qolmaydi: shu otishning barcha
  // bo'laklari sekinlashadi va bir-ikki soniya ichida asta so'nib boradi.
  function fadeSalvo(sid) {
    for (let i = 0; i < shrapnel.length; i++) {
      const s = shrapnel[i];
      if (s.sid !== sid || s.hit) continue;
      s.hit = true;
      s.life = Math.max(s.life, 1.2 + Math.random() * 0.8);
      s.vx *= 0.14;
      s.vy *= 0.14;
      s.vz *= 0.14;
    }
  }

  // Urilish nuqtasida asta so'nuvchi metall va tutun buluti.
  function lingerBurst(p) {
    if (!particles) return;
    const sp = particles.spark;
    const sm = particles.smoke;
    if (sp) {
      for (let k = 0; k < 30; k++) {
        const a = Math.random() * Math.PI * 2;
        const v = 3 + Math.random() * 7;
        sp.spawn(
          p.x, p.y, p.z,
          Math.cos(a) * v, Math.random() * 4 - 0.5, Math.sin(a) * v,
          0.22 + Math.random() * 0.16,
          1.1 + Math.random() * 1.2,
          Math.random() < 0.5 ? C_SPARK_A : C_SPARK_B,
          -0.03, 0.45, 0, 1
        );
      }
    }
    if (sm) {
      for (let k = 0; k < 10; k++) {
        sm.spawn(
          p.x, p.y, p.z,
          (Math.random() - 0.5) * 4, 0.8 + Math.random() * 2.2, (Math.random() - 0.5) * 4,
          0.5 + Math.random() * 0.6,
          1.3 + Math.random() * 1.1,
          k % 3 === 0 ? C_FIRE : C_SMOKE,
          0.7, 0.6, 1.6, 0.55
        );
      }
    }
  }

  /* ---------------- har kadr ---------------- */

  function update(dt) {
    if (!(dt > 0)) dt = 1 / 60;
    if (dt > 0.05) dt = 0.05; // katta sakrashlarda barqarorlik

    // yangi to'lqin (faqat hujum yoqilganda va chegara ostida)
    if (attackOn) {
      spawnTimer -= dt;
      if (spawnTimer <= 0 && drones.length < MAX_DRONES) {
        const wave = Math.min(SPAWN_WAVE, MAX_DRONES - drones.length);
        for (let i = 0; i < wave; i++) {
          const target = targetList.length ? targetList[i % targetList.length] : null;
          spawnDrone(target);
        }
        spawnTimer = SPAWN_INTERVAL;
      }
    }

    // Sochma metall parchalari — haqiqiy fizika: tortishish, havo qarshiligi,
    // aylanish, yerga urilib sakrashi va to'xtab qolishi.
    if (shrapnel.length) {
      const r2 = SHRAPNEL_HIT_R * SHRAPNEL_HIT_R;
      for (let s = shrapnel.length - 1; s >= 0; s--) {
        const sh = shrapnel[s];
        sh.life -= dt;

        if (!sh.grounded) {
          // havo qarshiligi + tortishish
          const drag = Math.exp(-FRAG_DRAG * dt);
          sh.vx *= drag;
          sh.vz *= drag;
          sh.vy = sh.vy * drag - FRAG_GRAVITY * dt;

          sh.px += sh.vx * dt;
          sh.py += sh.vy * dt;
          sh.pz += sh.vz * dt;

          // erkin aylanish (parcha uchib borgan sari buriladi)
          sh.rx += sh.wx * dt;
          sh.ry += sh.wy * dt;
          sh.rz += sh.wz * dt;

          // dron bilan uchrashuv
          if (!sh.hit) {
            for (let i = 0; i < drones.length; i++) {
              const d = drones[i];
              if (d.remove || d.pendingDestroy) continue;
              // boshqa texnikaga uchayotgan dronga tegilmaydi
              if (sh.owner && d.assignedTarget !== sh.owner) continue;
              const ddx = d.pos.x - sh.px;
              const ddy = d.pos.y - sh.py;
              const ddz = d.pos.z - sh.pz;
              if (ddx * ddx + ddy * ddy + ddz * ddz <= r2) {
                sh.hit = true;
                _t2.copy(d.pos);
                burst(_t2, null, 14, 4, Math.PI * 2);
                lingerBurst(_t2);
                spawnDebris(_t2, 1, 5);
                killDrone(d, 0.35);
                fadeSalvo(sh.sid);
                break;
              }
            }
          }

          // yerga tegdi — sakraydi, ishqalanib to'xtaydi
          const gy = groundY(sh.px, sh.pz) + sh.size * 0.5;
          if (sh.py <= gy) {
            sh.py = gy;
            sh.vy = -sh.vy * FRAG_RESTITUTION;
            sh.vx *= FRAG_FRICTION;
            sh.vz *= FRAG_FRICTION;
            sh.wx *= 0.45;
            sh.wy *= 0.45;
            sh.wz *= 0.45;
            if (sh.vy < 0.8) {
              sh.vy = 0;
              sh.grounded = true;
            }
          }
        }

        // ko'rinadigan parcha matritsasi
        if (sh.idx >= 0) {
          if (sh.life > 0) {
            _e.set(sh.rx, sh.ry, sh.rz);
            _q.setFromEuler(_e);
            _sv.setScalar(sh.size);
            _pv.set(sh.px, sh.py, sh.pz);
            _m4.compose(_pv, _q, _sv);
            fragMesh.setMatrixAt(sh.idx, _m4);
          } else {
            _m4.makeScale(0, 0, 0);
            fragMesh.setMatrixAt(sh.idx, _m4);
          }
        }

        if (sh.life <= 0) {
          if (sh.idx >= 0) freeFrag.push(sh.idx);
          shrapnel.splice(s, 1);
        }
      }
      fragMesh.instanceMatrix.needsUpdate = true;
    }

    // portlash qoldiqlari — yerga tushadi, bir oz yonib turadi va yo'qoladi
    if (debris.length) {
      for (let i = debris.length - 1; i >= 0; i--) {
        const b = debris[i];
        b.t -= dt;
        b.vy -= FRAG_GRAVITY * dt;
        b.mesh.position.x += b.vx * dt;
        b.mesh.position.y += b.vy * dt;
        b.mesh.position.z += b.vz * dt;

        const gy = groundY(b.mesh.position.x, b.mesh.position.z) + 0.1;
        if (b.mesh.position.y <= gy) {
          b.mesh.position.y = gy;
          b.vy = 0;
          b.vx *= 0.35;
          b.vz *= 0.35;
          b.wx *= 0.3;
          b.wy *= 0.3;
        }
        b.mesh.rotation.x += b.wx * dt;
        b.mesh.rotation.y += b.wy * dt;
        if (b.t < 0.7) b.mesh.scale.multiplyScalar(Math.max(0, 1 - dt * 2.6));

        if (b.t <= 0) {
          scene.remove(b.mesh);
          debris.splice(i, 1);
        }
      }
    }

    // mavjud dronlar
    for (let i = drones.length - 1; i >= 0; i--) {
      const d = drones[i];

      // chiroqlar miltillashi
      if (d.lights && d.lights.length) {
        const now = performance.now();
        for (let k = 0; k < d.lights.length; k++) {
          d.lights[k].material.emissiveIntensity = Math.sin(now * 0.012 + k * 1.7) > 0 ? 2.2 : 0.2;
        }
      }

      const tgt = d.assignedTarget;
      targetPos(tgt, _t1);

      // dron har doim nishon tomon uchadi (qarshi-dron otgandan keyin ham)
      if (!d.pendingDestroy) {
        // gorizontal yaqinlashish
        const dx = _t1.x - d.pos.x;
        const dz = _t1.z - d.pos.z;
        const distH = Math.hypot(dx, dz);
        if (distH > 0.001) {
          d.pos.x += (dx / distH) * DRONE_SPEED * dt;
          d.pos.z += (dz / distH) * DRONE_SPEED * dt;
        }
        // balandlikdan tushish
        const targetY = _t1.y + 1.5;
        if (d.pos.y > targetY) d.pos.y = Math.max(targetY, d.pos.y - DRONE_SPEED * 0.9 * dt);
      }

      if (!d.triggered) {
        const mods = (d.apsModules && d.apsModules.length)
          ? d.apsModules
          : (tgt && tgt.apsModules) || [];

        if (mods.length) {
          // 1) dron uchrashuv nuqtasiga qachon yetib keladi
          const tCross = planMeeting(d, _t1);

          // 2) shu tomondagi bo'sh naychani tanlaymiz
          _t2.copy(d.pos).sub(_t1);
          if (_t2.lengthSq() < 1e-6) _t2.set(0, 1, 0);
          _t2.normalize();

          if (selectModule(mods, _t1, _t2)) {
            // 3) parchalar moduldan uchrashuv nuqtasigacha shuncha vaqt uchadi
            const tFrag = _meet.distanceTo(_aimPos) / SHRAPNEL_SPEED;
            // 4) dron yetib kelishidan oldin otamiz — ikkisi bir joyda uchrashadi
            if (tCross <= tFrag + FIRE_EPS) {
              if (fireSalvo(_aimCyl, _meet, tFrag, d.assignedTarget)) d.triggered = true;
            }
          }
        }
      }

      // nishonga yetib kelsa — portlash (o'tkazib yuborilgan dron ham yo'qoladi)
      const dist = d.pos.distanceTo(_t1);
      if (dist <= IMPACT_DIST) {
        _t2.copy(d.pos).sub(_t1);
        _t2.y = 0;
        if (_t2.lengthSq() < 1e-4) _t2.set(0, 0, 1);
        _t2.normalize();
        burst(d.pos, _t2, 40, 12, SECTOR);
        lingerBurst(d.pos);
        spawnDebris(d.pos, 3, 7);
        killDrone(d, 0.25);
      }


      // yo'q qilish taymeri
      if (d.pendingDestroy) {
        d.destroyTimer -= dt;
        if (d.destroyTimer <= 0) d.remove = true;
      }

      // olib tashlash (xotira oqimini oldini oladi)
      if (d.remove) {
        scene.remove(d.mesh);
        disposeGeometry(d.mesh);
        drones.splice(i, 1);
        continue;
      }

      // meshni pozitsiyaga moslash
      d.mesh.position.copy(d.pos);
      d.mesh.rotation.y += dt * 1.1;
    }
  }

  return { drones, update, spawnDrone, setAttack, isAttackActive, retarget, setTargets };
}
