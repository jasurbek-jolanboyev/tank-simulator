import * as THREE from 'three';
import { ColladaLoader } from 'three/examples/jsm/loaders/ColladaLoader.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { sideModule } from './tank.js';
import { createRunningGear } from './runningGear.js';

/* ================================================================== *
 *  T-64B — tayyor 3D model (t-64B/model.dae)
 *
 *  Model SketchUp'dan chiqqan (dyuym, Z tepaga). Yuklangandan keyin
 *  o'lchangan koordinatalar (metr, Y tepaga, model burilmagan holatda):
 *    - korpus: x 2.29…8.97 (uzunlik), z -6.16…-2.70 (kenglik),
 *      old tomoni -X, orqasi +X;
 *    - minora halqasi: (4.93, 1.55, -4.45);
 *    - stvol: x≈4.93, y≈1.73, z -3.1…+1.8 — minora korpusga 90° burilgan.
 *
 *  Bloklar korpus yuzasiga ray-cast orqali o'rnatiladi — shuning uchun
 *  ular havoда osilib qolmaydi, yuzaga yopishib turadi.
 * ================================================================== */

const MODEL_URL = '/models/t-64b/model.dae';
const ARMOR = 0x4a5140;

const RING = new THREE.Vector3(4.93, 1.55, -4.45);
const BARREL_X = 4.93;
const BARREL_Y = 1.73;
const TURRET_Y = 1.85;

export async function createTank() {
  const collada = await new ColladaLoader().loadAsync(MODEL_URL);
  const model = collada.scene;

  const group = new THREE.Group();
  const frame = new THREE.Group();
  frame.add(model);
  group.add(frame);

  // SketchUp qirralari — oq to'r bo'lib ko'rinadi
  model.traverse((o) => {
    if (o.isLine || o.isLineSegments) o.visible = false;
  });
  group.updateMatrixWorld(true);

  const material = new THREE.MeshStandardMaterial({
    color: ARMOR,
    roughness: 0.74,
    metalness: 0.26,
  });

  const parts = [];
  model.traverse((o) => {
    if (!o.isMesh || !o.geometry) return;
    o.material = material;
    o.castShadow = true;
    o.receiveShadow = true;
    const box = new THREE.Box3().setFromObject(o);
    parts.push({ mesh: o, box, c: box.getCenter(new THREE.Vector3()), s: box.getSize(new THREE.Vector3()) });
  });

  /* ---- 1. stvol ---- */

  const barrel = parts.filter(
    (p) =>
      Math.abs(p.c.y - BARREL_Y) < 0.4 &&
      Math.abs(p.c.x - BARREL_X) < 0.9 &&
      p.c.z > -3.6 &&
      p.c.z < 2.4
  );
  const barrelSet = new Set(barrel.map((b) => b.mesh));

  const barrelBox = new THREE.Box3();
  barrel.forEach((p) => barrelBox.union(p.box));

  /* ---- 2. minora ---- */

  const turret = parts.filter(
    (p) =>
      !barrelSet.has(p.mesh) &&
      p.c.y > TURRET_Y &&
      Math.hypot(p.c.x - RING.x, p.c.z - RING.z) < 2.05
  );
  const turretSet = new Set(turret.map((t) => t.mesh));

  /* ---- 3. korpus ---- */

  let hull = parts.filter((p) => !turretSet.has(p.mesh) && !barrelSet.has(p.mesh));

  // modelning o'z g'ildirak/tırtıllari statik — ularni olib tashlab, o'rniga
  // aylanadigan yurish qismini qo'yamiz
  const running = hull.filter((p) => p.c.y < 0.95);
  for (const p of running) if (p.mesh.parent) p.mesh.parent.remove(p.mesh);
  const runningSet = new Set(running.map((p) => p.mesh));
  hull = hull.filter((p) => !runningSet.has(p.mesh));

  /* ---- 4. minora uzeli ---- */

  const turretPivot = new THREE.Group();
  turretPivot.position.copy(RING);
  frame.add(turretPivot);

  const turretInner = new THREE.Group();
  turretPivot.add(turretInner);
  for (const p of turret) turretInner.attach(p.mesh);

  /* ---- 5. stvol uzeli ---- */

  const trunnion = new THREE.Vector3(BARREL_X, BARREL_Y, barrelBox.min.z + 0.1);
  const gunPivot = new THREE.Group();
  gunPivot.position.copy(trunnion).sub(RING);
  turretInner.add(gunPivot);

  const gunInner = new THREE.Group();
  gunPivot.add(gunInner);
  for (const p of barrel) gunInner.attach(p.mesh);
  group.updateMatrixWorld(true);

  // stvol (+Z) korpusning old tomoni (-X) bo'ylab qaraydi
  turretInner.rotation.y = -Math.PI / 2;
  group.updateMatrixWorld(true);

  /* ---- 6. butun tankni burish: old tomon +Z ---- */

  frame.rotation.y = Math.PI / 2;
  group.updateMatrixWorld(true);

  const hullWorld = new THREE.Box3();
  hull.forEach((p) => hullWorld.union(new THREE.Box3().setFromObject(p.mesh)));
  const hc = hullWorld.getCenter(new THREE.Vector3());
  frame.position.x -= hc.x;
  frame.position.z -= hc.z;
  frame.position.y -= hullWorld.min.y;
  group.updateMatrixWorld(true);

  /* ---- 7. stvol og'zi ---- */

  const gunBox = new THREE.Box3().setFromObject(gunInner);
  const muzzlePoint = new THREE.Vector3(
    (gunBox.min.x + gunBox.max.x) / 2,
    (gunBox.min.y + gunBox.max.y) / 2,
    gunBox.max.z
  );
  const muzzle = new THREE.Object3D();
  muzzle.position.copy(gunInner.worldToLocal(muzzlePoint.clone()));
  muzzle.quaternion.identity();
  gunInner.add(muzzle);

  /* ---- 8. geometriyani birlashtirish ---- */

  const mergeInto = (parent, list) => {
    if (!list.length) return null;
    parent.updateMatrixWorld(true);
    const inv = new THREE.Matrix4().copy(parent.matrixWorld).invert();
    const geos = [];
    for (const p of list) {
      const g = p.mesh.geometry.clone();
      for (const key of Object.keys(g.attributes)) {
        if (key !== 'position' && key !== 'normal') g.deleteAttribute(key);
      }
      if (!g.attributes.normal) g.computeVertexNormals();
      if (!g.index) {
        const n = g.attributes.position.count;
        const idx = new Uint32Array(n);
        for (let i = 0; i < n; i++) idx[i] = i;
        g.setIndex(new THREE.BufferAttribute(idx, 1));
      }
      g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, p.mesh.matrixWorld));
      geos.push(g);
    }
    let merged = null;
    try {
      merged = mergeGeometries(geos, false);
    } catch (e) {
      merged = null;
    }
    if (!merged) return null;
    const mesh = new THREE.Mesh(merged, material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    for (const p of list) if (p.mesh.parent) p.mesh.parent.remove(p.mesh);
    parent.add(mesh);
    return mesh;
  };

  mergeInto(gunInner, barrel);
  const turretMesh = mergeInto(turretInner, turret);
  const hullMesh = mergeInto(frame, hull);
  group.updateMatrixWorld(true);

  /* ---- 8b. yurish qismi (aylanadigan g'ildiraklar + tırtıl) ---- */

  // korpusni yerdan klirensga ko'tarish (T-64B: 37.7 sm, modelga moslab 42 sm)
  const CLEARANCE = 0.42;
  const hbNow = hullMesh ? new THREE.Box3().setFromObject(hullMesh) : hullWorld;
  frame.position.y += CLEARANCE - hbNow.min.y;
  group.updateMatrixWorld(true);

  const hullBox2 = hullMesh ? new THREE.Box3().setFromObject(hullMesh) : hullWorld;
  const hullSize = hullBox2.getSize(new THREE.Vector3());
  const trackR = 0.4;
  const gear = createRunningGear({
    halfWidth: Math.min(1.47, hullSize.x / 2 - 0.5),
    straight: Math.max(3.4, hullSize.z - 2 * trackR - 0.35),
    trackR,
  });
  group.add(gear.group);

  /* ---- 9. 9 ta blok — yuzaga ray-cast bilan ---- */

  const raycaster = new THREE.Raycaster();
  const BACK = 0.13; // modulning orqa yuzasi (lokal -Z)
  const SINK = 0.05; // korpusga kirish chuqurligi

  const placeOnSurface = (origin, dir, target, scale = 1) => {
    if (!target) return null;
    raycaster.set(origin, dir.clone().normalize());
    const hit = raycaster.intersectObject(target, false)[0];
    if (!hit) return null;
    const normal = dir.clone().negate().normalize();
    const m = sideModule();
    if (scale !== 1) m.scale.setScalar(scale);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);
    m.position.copy(hit.point).addScaledVector(normal, BACK * scale - SINK);
    // korpusga mahkamlangan tayanch plita — blok "yopishtirilgan" ko'rinmaydi
    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.5, 0.12), material);
    plate.position.set(0, 0, -0.2);
    plate.castShadow = true;
    plate.receiveShadow = true;
    m.add(plate);
    group.add(m);
    return m;
  };

  const V = (x, y, z) => new THREE.Vector3(x, y, z);

  // yonlarda 2 tadan
  for (const side of [-1, 1]) {
    for (const z of [1.25, -1.25]) {
      placeOnSurface(V(side * 9, 1.15, z), V(-side, 0, 0), hullMesh);
    }
  }
  // oldida 1 ta
  placeOnSurface(V(0, 1.0, 9), V(0, 0, -1), hullMesh);
  // orqada 2 ta
  for (const x of [-0.95, 0.95]) {
    placeOnSurface(V(x, 1.2, -9), V(0, 0, 1), hullMesh);
  }

  // minora ustida 2 ta (turret bilan birga aylanadi)
  const ringWorld = turretPivot.getWorldPosition(new THREE.Vector3());
  for (const side of [-1, 1]) {
    const x = ringWorld.x + side * 0.75;
    const z = ringWorld.z - 0.5;
    raycaster.set(V(x, 9, z), V(0, -1, 0));
    const hit = turretMesh ? raycaster.intersectObject(turretMesh, false)[0] : null;
    const m = sideModule();
    m.scale.setScalar(0.9);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 1, 0));
    const base = hit ? hit.point.y : ringWorld.y + 0.5;
    m.position.set(x, base + 0.126 - SINK, z);
    turretInner.attach(m);
  }

  /* ---- 10. yurish / otish ---- */

  let recoil = 0;

  const eye = new THREE.Object3D();
  eye.position.set(0, 2.5, -0.3);
  turretPivot.add(eye);

  return {
    group,
    turret: turretPivot,
    gunPitch: gunPivot,
    muzzle,
    eye,
    update(dt, right = 0, left = 0) {
      gear.update(dt, right, left);
      if (recoil > 0) {
        recoil = Math.max(0, recoil - dt * 3.4);
        gunInner.position.z = -recoil * 0.3;
      } else if (gunInner.position.z !== 0) {
        gunInner.position.z = 0;
      }
    },
    recoilNow() {
      recoil = 1;
    },
  };
}
