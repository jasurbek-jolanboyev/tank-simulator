import * as THREE from 'three';
import { createTank } from './tank.js';
import { createDroneDome } from './dome.js';
import { createDroneSystem, createExplosion } from './drones.js';
import { createBorder } from './border.js';
import { createGarrison } from './garrison.js';
import { createBTR } from './btr.js';
import { createQalqon, createS400 } from './assetVehicles.js';
import { createT64 } from './t64.js';

/* ================================================================== *
 *  Renderer va sahna
 * ================================================================== */

const canvas = document.getElementById('scene');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate = true;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.useLegacyLights = false;

const scene = new THREE.Scene();
// maydon olib tashlandi — sokak foni
scene.background = new THREE.Color(0x87ceeb); // samarqand-ko'k
scene.environment = new THREE.Color(0x87ceeb);
scene.fog = new THREE.FogExp2(0xd9cdb2, 0.0008);

const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.2, 5200);
camera.position.set(0, 6, -18);

/* ---------------- osmon gradienti ---------------- */

(function sky() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const g = c.getContext('2d');
  const grd = g.createLinearGradient(0, 0, 0, 512);
  grd.addColorStop(0.0, '#4a78a8');
  grd.addColorStop(0.25, '#7ba8cc');
  grd.addColorStop(0.5, '#b8d0e0');
  grd.addColorStop(0.7, '#d8d8c8');
  grd.addColorStop(0.85, '#e8e0c8');
  grd.addColorStop(1.0, '#f0e8d0');
  g.fillStyle = grd;
  g.fillRect(0, 0, 512, 512);
  // bulutlar
  for (let i = 0; i < 8; i++) {
    const x = Math.random() * 512;
    const y = 50 + Math.random() * 120;
    const r = 60 + Math.random() * 80;
    const cloudGrd = g.createRadialGradient(x, y, 0, x, y, r);
    cloudGrd.addColorStop(0, 'rgba(255,255,255,0.5)');
    cloudGrd.addColorStop(0.5, 'rgba(255,255,255,0.25)');
    cloudGrd.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = cloudGrd;
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  scene.background = tex;
  scene.environment = tex;
})();

/* ---------------- yorug'lik ---------------- */

const hemi = new THREE.HemisphereLight(0x89c4e2, 0x5a9ecc, 0.6);
scene.add(hemi);

// ambient environment light
const ambient = new THREE.AmbientLight(0x9fb5c8, 0.25);
scene.add(ambient);

// orqa tomondan yumshoq to'ldiruvchi yorug'lik (soyada detallar ko'rinsin)
const fill = new THREE.DirectionalLight(0x9fb5c8, 0.4);
fill.position.set(38, 26, -46);
fill.castShadow = false;
scene.add(fill);

const sun = new THREE.DirectionalLight(0xfff6e6, 1.8);
sun.position.set(-38, 48, 20);
sun.castShadow = true;
sun.shadow.mapSize.set(4096, 4096);
sun.shadow.camera.left = -120;
sun.shadow.camera.right = 120;
sun.shadow.camera.top = 120;
sun.shadow.camera.bottom = -120;
sun.shadow.camera.near = 1;
sun.shadow.camera.far = 320;
sun.shadow.bias = -0.0004;
sun.shadow.normalBias = 0.025;
sun.shadow.radius = 2;
scene.add(sun);
scene.add(sun.target);

/* ---------------- qorli tekislik ---------------- */

function sandTexture() {
  const size = 1024;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  g.fillStyle = '#b4976b';
  g.fillRect(0, 0, size, size);

  for (let i = 0; i < 2200; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const r = 8 + Math.random() * 60;
    const grd = g.createRadialGradient(x, y, 0, x, y, r);
    const shade = Math.random() < 0.5 ? 'rgba(206,183,142,0.55)' : 'rgba(139,115,82,0.45)';
    grd.addColorStop(0, shade);
    grd.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grd;
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
  }

  // quruq o'tlar / shamol izlari
  g.strokeStyle = 'rgba(150,128,92,0.5)';
  g.lineWidth = 1.2;
  for (let i = 0; i < 3200; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const h = 4 + Math.random() * 12;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + (Math.random() - 0.5) * 4, y - h);
    g.stroke();
  }

  // toshlar / tuproq dog'lari
  for (let i = 0; i < 800; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    g.fillStyle = Math.random() < 0.5 ? 'rgba(96,84,66,0.55)' : 'rgba(214,196,160,0.5)';
    g.fillRect(x, y, 1.4, 1.4);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(130, 130);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  return tex;
}

/* ---------------- relyef (tepaliklar) ---------------- */
function terrainHeight(x, z) {
  // maydon — pastka boshqaruvi; juda chiroyli hajm yo'q
  return Math.sin(x * 0.004) * 0.15 + Math.sin(z * 0.003) * 0.1 + Math.sin((x + z) * 0.002) * 0.08;
}

// nur bo'ylab yerni qidirib, nishon nuqtasini qaytaradi (markazdagi + belgisi uchun)
// agar yo'lda bino yoki devor bo'lsa — nishon shu devorda (snaryad ham u yerda portlaydi)
function rayToGround(origin, dir) {
  const maxDist = 320;
  const wallHit = borderSystem ? borderSystem.raycast(origin, dir, maxDist) : null;
  const wallDist = wallHit ? wallHit.distance : Infinity;
  const step = 2.5;
  let prev = origin.clone();
  let prevDiff = prev.y - terrainHeight(prev.x, prev.z);
  for (let t = step; t <= maxDist; t += step) {
    if (t > wallDist) break;
    const p = origin.clone().addScaledVector(dir, t);
    const diff = p.y - terrainHeight(p.x, p.z);
    if (diff <= 0) {
      const f = THREE.MathUtils.clamp(prevDiff / Math.max(0.0001, prevDiff - diff), 0, 1);
      const groundPoint = prev.clone().lerp(p, f);
      if (wallHit && wallDist <= origin.distanceTo(groundPoint)) return wallHit.point;
      return groundPoint;
    }
    prev = p;
    prevDiff = diff;
  }
  if (wallHit) return wallHit.point;
  return origin.clone().addScaledVector(dir, maxDist);
}

const sandMap = sandTexture();
const groundGeo = new THREE.PlaneGeometry(4200, 4200, 220, 220);
const gpos = groundGeo.attributes.position;
for (let i = 0; i < gpos.count; i++) {
  const x = gpos.getX(i);
  const y = gpos.getY(i);
  gpos.setZ(i, terrainHeight(x, -y));
}
groundGeo.computeVertexNormals();
const ground = new THREE.Mesh(
  groundGeo,
  // och qumli yer — zangori-kulrang texnika va qora dronlar aniq ajralib turadi
  new THREE.MeshStandardMaterial({
    map: sandMap,
    color: 0xf7ecd6,
    roughness: 0.9,
    metalness: 0.0,
  })
);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
ground.visible = true;
scene.add(ground);

/* ---------------- texnika to'xtash joyi (parkovka) ---------------- */
(function addMotorPool() {
  const W = 34;
  const D = 18;
  const cx = 0;
  const cz = -4;

  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 540;
  const g = c.getContext('2d');
  g.fillStyle = '#6d6f6a';
  g.fillRect(0, 0, 1024, 540);

  // beton notekisligi
  for (let i = 0; i < 1400; i++) {
    const x = Math.random() * 1024;
    const y = Math.random() * 540;
    const r = 4 + Math.random() * 40;
    const v = 90 + Math.floor(Math.random() * 40);
    const grd = g.createRadialGradient(x, y, 0, x, y, r);
    grd.addColorStop(0, `rgba(${v},${v},${v},0.16)`);
    grd.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grd;
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
  }

  // bo'g'in chiziqlari
  g.strokeStyle = 'rgba(42,46,46,0.55)';
  g.lineWidth = 2;
  for (let i = 0; i <= 4; i++) {
    const y = (i / 4) * 540;
    g.beginPath();
    g.moveTo(0, y);
    g.lineTo(1024, y);
    g.stroke();
  }
  for (let i = 0; i <= 6; i++) {
    const x = (i / 6) * 1024;
    g.beginPath();
    g.moveTo(x, 0);
    g.lineTo(x, 540);
    g.stroke();
  }

  // ikki to'xtash joyi: T-14 va BTR-82A
  g.strokeStyle = '#e6e2d0';
  g.lineWidth = 8;
  for (const bayCx of [346, 678]) {
    g.strokeRect(bayCx - 150, 78, 300, 380);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());

  const geo = new THREE.PlaneGeometry(W, D, 24, 14);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    pos.setZ(i, terrainHeight(cx + x, cz - y) + 0.035);
  }
  geo.computeVertexNormals();

  const pad = new THREE.Mesh(
    geo,
    new THREE.MeshStandardMaterial({
      map: tex,
      roughness: 0.95,
      metalness: 0.02,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    })
  );
  pad.rotation.x = -Math.PI / 2;
  pad.position.set(cx, 0, cz);
  pad.receiveShadow = true;
  scene.add(pad);
})();

/* ---------------- tog'lar olib tashlandi (dongliklar qoladi) ---------------- */
if (false) (function addMountains() {
  const mat = new THREE.MeshStandardMaterial({ color: 0x5a6a5a, roughness: 0.95, metalness: 0.02 });
  for (let i = 0; i < 26; i++) {
    const ang = (i / 26) * Math.PI * 2;
    const r = 2200 + Math.random() * 400;
    const h = 170 + Math.random() * 170;
    const rad = 120 + Math.random() * 110;
    const m = new THREE.Mesh(new THREE.ConeGeometry(rad, h, 8), mat);
    const mx = Math.cos(ang) * r;
    const mz = Math.sin(ang) * r;
    // konuslar relyefga o'tirsin (havoda osilib qolmasin)
    m.position.set(mx, terrainHeight(mx, mz) + h / 2 - 26, mz);
    m.castShadow = true;
    m.receiveShadow = true;
    scene.add(m);
  }
})();

/* ---------------- darixtlar olib tashlandi ---------------- */
const trees = [];
if (false) { (function addDesertScrub() {
  const bushGeo = new THREE.ConeGeometry(0.62, 0.8, 5);
  const bushMat = new THREE.MeshStandardMaterial({ color: 0x6f6a45, roughness: 1 });
  const count = 1100;
  const bushes = new THREE.InstancedMesh(bushGeo, bushMat, count);
  bushes.castShadow = true;
  bushes.receiveShadow = true;
  const dummy = new THREE.Object3D();
  let n = 0;
  while (n < count) {
    const x = (Math.random() - 0.5) * 4200;
    const z = (Math.random() - 0.5) * 4200;
    if (Math.hypot(x, z) < 70) continue;
    if (z > -40 && z < 150 && Math.abs(x) < 520) continue; // baza va chegara hududi
    dummy.position.set(x, terrainHeight(x, z) + 0.26, z);
    dummy.rotation.y = Math.random() * Math.PI;
    dummy.scale.setScalar(0.55 + Math.random() * 1.15);
    dummy.updateMatrix();
    bushes.setMatrixAt(n++, dummy.matrix);
  }
  bushes.instanceMatrix.needsUpdate = true;
  scene.add(bushes);
})() }

/* ---------------- toshlar ---------------- */
(function addRocks() {
  const geo = new THREE.DodecahedronGeometry(0.7, 0);
  const mat = new THREE.MeshStandardMaterial({ color: 0x8c7a5e, roughness: 1 });
  const rocks = new THREE.InstancedMesh(geo, mat, 260);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < 260; i++) {
    const x = (Math.random() - 0.5) * 4200;
    const z = (Math.random() - 0.5) * 4200;
    dummy.position.set(x, terrainHeight(x, z) + 0.1, z);
    dummy.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
    dummy.scale.setScalar(0.4 + Math.random() * 1.8);
    dummy.updateMatrix();
    rocks.setMatrixAt(i, dummy.matrix);
  }
  rocks.instanceMatrix.needsUpdate = true;
  rocks.castShadow = true;
  scene.add(rocks);
})();

/* ---------------- asfalt yol (halqa) ---------------- */
(function addRoad() {
  const mat = new THREE.MeshStandardMaterial({ color: 0x6b5c46, roughness: 0.98, metalness: 0.02 });
  const R = 180;
  const segs = 72;
  for (let i = 0; i < segs; i++) {
    const a = (i / segs) * Math.PI * 2;
    const a2 = ((i + 1) / segs) * Math.PI * 2;
    const mx = (Math.cos(a) + Math.cos(a2)) / 2 * R;
    const mz = (Math.sin(a) + Math.sin(a2)) / 2 * R;
    const len = (2 * Math.PI * R) / segs;
    const seg = new THREE.Mesh(new THREE.BoxGeometry(6, 0.08, len + 0.5), mat);
    seg.position.set(mx, terrainHeight(mx, mz) + 0.04, mz);
    seg.rotation.y = -a - Math.PI / 2;
    seg.receiveShadow = true;
    scene.add(seg);
  }
})();

/* ---------------- ariqlar ---------------- */
(function addDitches() {
  const mat = new THREE.MeshStandardMaterial({ color: 0x3a4a3a, roughness: 1.0 });
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const r = 120;
    const cx = Math.cos(ang) * r;
    const cz = Math.sin(ang) * r;
    const ditch = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.6, 40), mat);
    ditch.position.set(cx, terrainHeight(cx, cz) - 0.2, cz);
    ditch.rotation.y = ang + Math.PI / 2;
    ditch.receiveShadow = true;
    scene.add(ditch);
  }
})();

/* ---------------- qadimiy quruq ko'l o'rni ---------------- */
(function addDryLake() {
  const geo = new THREE.CircleGeometry(34, 40);
  const mat = new THREE.MeshStandardMaterial({ color: 0xd8caac, roughness: 1 });
  const bed = new THREE.Mesh(geo, mat);
  bed.rotation.x = -Math.PI / 2;
  bed.position.set(360, terrainHeight(360, 240) + 0.04, 240);
  scene.add(bed);
})();

/* ---------------- poligon (toza maydon) ---------------- */
// hech qanday to'siqlar yo'q — tekis mashq maydoni

/* ================================================================== *
 *  Zarrachalar tizimi (tutun, qor, uchqun)
 * ================================================================== */

const PARTICLE_UNIFORMS = { uScale: { value: 1 } };
class Particles {
  constructor(max, additive) {
    this.max = max;
    this.items = [];
    this._cursor = 0; // to'lib ketganda qaysi eski zarracha almashtiriladi
    this.pos = new Float32Array(max * 3);
    this.size = new Float32Array(max);
    this.alpha = new Float32Array(max);
    this.col = new Float32Array(max * 3);

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('aSize', new THREE.BufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('aAlpha', new THREE.BufferAttribute(this.alpha, 1).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('aColor', new THREE.BufferAttribute(this.col, 3).setUsage(THREE.DynamicDrawUsage));
    geo.setDrawRange(0, 0);
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 5000);
    this.geo = geo;

    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
      uniforms: PARTICLE_UNIFORMS,
      vertexShader: /* glsl */ `
        uniform float uScale;
        attribute float aSize;
        attribute float aAlpha;
        attribute vec3 aColor;
        varying float vAlpha;
        varying vec3 vColor;
        void main() {
          vAlpha = aAlpha;
          vColor = aColor;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = clamp(aSize * uScale / max(-mv.z, 0.15), 1.0, 260.0);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: /* glsl */ `
        varying float vAlpha;
        varying vec3 vColor;
        void main() {
          vec2 d = gl_PointCoord - 0.5;
          float r = length(d);
          if (r > 0.5) discard;
          float a = vAlpha * smoothstep(0.5, 0.1, r);
          gl_FragColor = vec4(vColor, a);
          #include <colorspace_fragment>
        }
      `,
    });

    this.points = new THREE.Points(geo, mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = 3;
    scene.add(this.points);
  }

  // Yengil zarracha buferi: shift yo'q. To'lib ketganda eski slotni O(1) almashtiradi.
  spawn(x, y, z, vx, vy, vz, size, life, color, grow = 0, drag = 1.4, gravity = 0, opacity = 1) {
    const item = { x, y, z, vx, vy, vz, size, life, maxLife: life, color, grow, drag, gravity, opacity };
    if (this.items.length < this.max) {
      this.items.push(item);
    } else {
      this.items[this._cursor] = item;
      this._cursor = (this._cursor + 1) % this.max;
    }
  }

  update(dt) {
    const items = this.items;
    // o'lik zarrachalarni swap-remove bilan olib tashlash (O(1), shift/splice yo'q)
    for (let i = items.length - 1; i >= 0; i--) {
      const p = items[i];
      p.life -= dt;
      if (p.life <= 0) {
        items[i] = items[items.length - 1];
        items.pop();
        continue;
      }
      const damp = Math.exp(-p.drag * dt);
      p.vx *= damp;
      p.vz *= damp;
      p.vy = p.vy * damp - p.gravity * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;
      p.size += p.grow * dt;
      if (p.y < 0.03) {
        p.y = 0.03;
        p.vy *= -0.18;
      }
    }

    // faol zarrachalarni GPU buferiga yozish
    const n = items.length;
    for (let i = 0; i < n; i++) {
      const p = items[i];
      this.pos[i * 3] = p.x;
      this.pos[i * 3 + 1] = p.y;
      this.pos[i * 3 + 2] = p.z;
      this.size[i] = p.size;
      this.alpha[i] = Math.max(0, Math.min(1, p.life / p.maxLife)) * p.opacity;
      this.col[i * 3] = p.color.r;
      this.col[i * 3 + 1] = p.color.g;
      this.col[i * 3 + 2] = p.color.b;
    }

    this.geo.setDrawRange(0, n);
    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.aSize.needsUpdate = true;
    this.geo.attributes.aAlpha.needsUpdate = true;
    this.geo.attributes.aColor.needsUpdate = true;
  }
}

const smokeParticles = new Particles(900, false);
const sparkParticles = new Particles(800, true);

const COL = {
  snow: new THREE.Color(0xf2f7fc),
  snowShade: new THREE.Color(0xd3e0ee),
  dirt: new THREE.Color(0x6c6355),
  smoke: new THREE.Color(0xb9bfc4),
  darkSmoke: new THREE.Color(0x6f757a),
  fire: new THREE.Color(0xffb45e),
  spark: new THREE.Color(0xffd49a),
};

/* ================================================================== *
 *  Chegara, kuzatuv minoralari va mudofaa binolari
 * ================================================================== */

const borderSystem = createBorder(scene, {
  terrainHeight,
  particles: { smoke: smokeParticles, spark: sparkParticles },
});

/* --- garrison: soldiers and army tech --- */
const garrison = createGarrison(scene, {
  terrainHeight,
  vehicleSpots: borderSystem.vehicleSpots,
  soldierSpots: [], // maydondagi odamlar olib tashlandi
});
// texnika ham tank uchun qattiq to'siq va snaryad uchun nishon
borderSystem.colliders.push(...garrison.colliders);

/* --- kuzatuv minoralari (view units) --- */
const towerUnits = (borderSystem.towers || []).map((tw, i) => ({
  id: 'tower-' + i,
  type: 'tower',
  name: 'KUZATUV MINORASI ' + (i + 1),
  role: 'Chegara kuzatuv minorasi',
  weapon: 'Kamera / proyektor',
  tower: tw,
  state: { x: tw.x, z: tw.z, y: tw.gy + 15.5 + 0.55 + 1.7, heading: 0 },
}));

/* ================================================================== *
 *  Tank
 * ================================================================== */

const t14Model = createTank();
scene.add(t14Model.group);
const btrModel = createBTR();
scene.add(btrModel.group);

/* --- T-64B (copytank papkasidan) — T-14 dagi kabi antidron modullari bilan --- */
const t64Model = createT64();
const t64Vehicle = t64Model.group;
t64Vehicle.position.set(-110, terrainHeight(-110, -60), -60);
t64Vehicle.rotation.y = 0.6;
t64Vehicle.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
scene.add(t64Vehicle);

/* --- assets rasmlaridan qo'shilgan harbiy texnikalar --- */
/*  assets/car.png — QALQON zirhli antidron mashinasi (4x4)
    assets/Gemini_..._yb0 — S-400 TEL (8x8, 4 konteyner)            */
const qalqonModel = createQalqon();
const qalqonVehicle = qalqonModel.group;
qalqonVehicle.position.set(34, terrainHeight(34, 44), 44);
qalqonVehicle.rotation.y = 0.42;
qalqonVehicle.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
scene.add(qalqonVehicle);

const s400Model = createS400();
const s400Vehicle = s400Model.group;
s400Vehicle.position.set(82, terrainHeight(82, -16), -16);
s400Vehicle.rotation.y = -0.42;
s400Vehicle.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
scene.add(s400Vehicle);

/* --- boshqariladigan texnikalar --- */
function makeVehicleState(x, z, heading = 0) {
  return { x, z, heading, speed: 0, pitch: 0, roll: 0 };
}

// har bir texnika alohida maydonda turadi: himoya gumbazlari (≈18 m) va sochma
// parchalari bir-biriga tegmasligi uchun oraliq 50 m dan katta
const vehicles = [
  {
    id: 't14',
    name: 'T-14 ARMATA',
    role: 'Asosiy jangovar tank',
    weapon: '125 mm 2A82-1M',
    model: t14Model,
    state: makeVehicleState(-70, -20),
  },
  {
    id: 'btr',
    name: 'BTR-82A',
    role: 'Zirhli transportyor (8x8)',
    weapon: '30 mm 2A72',
    model: btrModel,
    state: makeVehicleState(-18, 46),
  },
  {
    id: 't64',
    name: 'T-64B / Oplot-M',
    role: 'Asosiy jangovar tank (copytank)',
    weapon: '125 mm 2A46M',
    model: t64Model,
    state: makeVehicleState(-110, -60, 0.6),
  },
  {
    id: 'qalqon',
    name: 'QALQON',
    role: "Yengil zirhli avtomobil (4x4), 12.7 mm",
    weapon: '12.7 mm pulemyot + antidron modullar',
    forwardAxis: 'x',
    model: qalqonModel,
    state: makeVehicleState(34, 44, -0.62),
  },
  {
    id: 's400',
    name: 'S-400 TRIUMF',
    role: 'Zenit-raketa kompleksi (8x8, 4 konteyner)',
    weapon: '4 × 40N6 raketasi, jang holatida',
    forwardAxis: 'x',
    model: s400Model,
    state: makeVehicleState(82, -16, 0.85),
  },
];

for (const v of vehicles) {
  // model burni: standart +z (T-14/BTR), QALQON/S-400 da +x
  const rotY = v.forwardAxis === 'x' ? v.state.heading - Math.PI / 2 : v.state.heading;
  v.model.group.position.set(v.state.x, terrainHeight(v.state.x, v.state.z), v.state.z);
  v.model.group.rotation.set(0, rotY, 0, 'YXZ');
}

const towerState = { x: 0, z: 0, y: 0, heading: 0 };

let isTowerView = false;

let activeVehicle = vehicles[0];
let tank = activeVehicle.model;
let tankState = activeVehicle.state;

const units = [...vehicles, ...towerUnits];
// ro'yxat kartochkalari uchun internetdan yuklangan haqiqiy fotosuratlar
const unitImageMap = {
  t14: '/assets/cards/t14.jpg',
  t64: '/assets/cards/t14.jpg',
  btr: '/assets/cards/btr.jpg',
  qalqon: '/assets/cards/qalqon.jpg',
  s400: '/assets/cards/s400.jpg',
  tower: '/assets/cards/tower.jpg',
};
for (const u of units) {
  u.img = u.type === 'tower' ? unitImageMap.tower : unitImageMap[u.id] || unitImageMap.t14;
}

/* --- 360° dron himoya gumbazi (tankdan 4 baravar katta) --- */
const tankBox = new THREE.Box3().setFromObject(tank.group);
const tankSize = tankBox.getSize(new THREE.Vector3());
// kompakt himoya gumbazi — tank atrofida zich, 2.5× korpus (ilgari 7× edi)
const domeRadius = Math.max(tankSize.x, tankSize.z) * 2.5;

// gumbazni butunlay kadrga sig'dirish uchun kamera uzoqroqda bo'lsin
const camDist = 13.5; // kamera tank orqasida — gumbaz va tank kadrga sig'adi
const droneDome = createDroneDome(domeRadius);
tank.group.add(droneDome);

/* ---------------- O'zbekiston bayrog'i (hilpirab turadi) ---------------- */

function uzbekFlagTexture() {
  const w = 512;
  const h = 300;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d');

  // ko'k / oq / yashil yo'llar (oraliqda qizil hoshiyalar)
  g.fillStyle = '#0099b5';
  g.fillRect(0, 0, w, h * 0.4);
  g.fillStyle = '#ce1126';
  g.fillRect(0, h * 0.4, w, 6);
  g.fillStyle = '#ffffff';
  g.fillRect(0, h * 0.4 + 6, w, h * 0.2 - 12);
  g.fillStyle = '#ce1126';
  g.fillRect(0, h * 0.6 - 6, w, 6);
  g.fillStyle = '#1eb53a';
  g.fillRect(0, h * 0.6, w, h * 0.4);

  // yarim oy
  const cx = 96;
  const cy = h * 0.2;
  const r = 46;
  g.fillStyle = '#ffffff';
  g.beginPath();
  g.arc(cx, cy, r, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#0099b5';
  g.beginPath();
  g.arc(cx + 20, cy, r, 0, Math.PI * 2);
  g.fill();

  // 12 ta yulduz (3 qator x 4 ta)
  const star = (sx, sy, rad) => {
    g.beginPath();
    for (let i = 0; i < 10; i++) {
      const ang = (Math.PI / 5) * i - Math.PI / 2;
      const rr = i % 2 === 0 ? rad : rad * 0.45;
      const px = sx + Math.cos(ang) * rr;
      const py = sy + Math.sin(ang) * rr;
      if (i === 0) g.moveTo(px, py);
      else g.lineTo(px, py);
    }
    g.closePath();
    g.fill();
  };
  g.fillStyle = '#ffffff';
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 4; col++) {
      star(176 + col * 64 + (row === 1 ? 8 : 0), 34 + row * 46, 7);
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  return tex;
}

const FLAG_W = 1.08;
const FLAG_H = 0.62;
const flagTex = uzbekFlagTexture();
const flags = [];

// Har bir texnikaga tankdagidek hilpirab turuvchi bayroq
function createFlag(opts = {}) {
  const grp = new THREE.Group();
  grp.scale.setScalar(opts.scale ?? 1);
  grp.rotation.x = opts.tiltX ?? -0.13;
  grp.rotation.y = opts.rotY ?? 0;

  const geo = new THREE.PlaneGeometry(FLAG_W, FLAG_H, 24, 8);
  geo.translate(FLAG_W / 2, 0, 0); // chap cheti ustunga yopishadi

  const cloth = new THREE.Mesh(
    geo,
    new THREE.MeshStandardMaterial({
      map: flagTex,
      side: THREE.DoubleSide,
      roughness: 0.8,
      metalness: 0.05,
    })
  );
  cloth.castShadow = true;
  cloth.position.set(0, 1.44, 0);
  cloth.rotation.y = opts.yaw ?? Math.PI / 2 - 0.45;

  const pole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.022, 0.03, 1.88, 8),
    new THREE.MeshStandardMaterial({ color: 0x2b2f33, roughness: 0.45, metalness: 0.7 })
  );
  pole.position.set(0, 0.94, 0);
  pole.castShadow = true;

  grp.add(pole);
  grp.add(cloth);

  const base = Float32Array.from(geo.attributes.position.array);
  let t = Math.random() * 8;
  flags.push({
    update(dt) {
      t += dt;
      const pos = geo.attributes.position;
      const arr = pos.array;
      for (let i = 0; i < arr.length; i += 3) {
        const bx = base[i];
        const by = base[i + 1];
        const k = bx / FLAG_W; // ustunga yaqin joyda hilpillash kamroq
        arr[i] = bx;
        arr[i + 1] = by + Math.sin(bx * 3.0 - t * 6.0) * 0.02 * k;
        arr[i + 2] =
          Math.sin(bx * 4.2 - t * 7.5) * 0.11 * k +
          Math.sin(bx * 8.4 - t * 11.0 + by * 3.0) * 0.035 * k;
      }
      pos.needsUpdate = true;
      geo.computeVertexNormals();
    },
  });

  return grp;
}

// T-14: minora orqa chap burchagi (avvalgidek)
const tankFlag = createFlag();
tankFlag.position.set(-0.96, 0.62, -1.82);
tank.turret.add(tankFlag);

// BTR-82A: minoraning orqa tomoni
const btrFlag = createFlag({ scale: 1.25 });
btrFlag.position.set(-0.85, 0.55, -1.45);
btrModel.turret.add(btrFlag);

// QALQON: tom orqasidagi ustunga
const qalqonFlag = createFlag({ scale: 0.85, yaw: Math.PI - 0.35, tiltX: -0.1 });
qalqonFlag.position.set(-1.75, 2.7, 0.85);
qalqonVehicle.add(qalqonFlag);

// S-400: kabina oldi tomonida kichik bayroq
const s400Flag = createFlag({ scale: 0.5, yaw: Math.PI - 0.2, tiltX: -0.08 });
s400Flag.position.set(4.55, 3.12, 0.95);
s400Vehicle.add(s400Flag);

// T-64B: minora orqa qismida bayroq
const t64Flag = createFlag({ scale: 0.9 });
t64Flag.position.set(-0.8, 0.5, -1.6);
t64Model.turret.add(t64Flag);

/* ---------------- aylanuvchi radar (minora chap orqa burchagi) ---------------- */

const radarMatDark = new THREE.MeshStandardMaterial({ color: 0x24282c, roughness: 0.7, metalness: 0.35 });
const radarMatPanel = new THREE.MeshStandardMaterial({ color: 0x4a5348, roughness: 0.66, metalness: 0.4 });
const radarMatMetal = new THREE.MeshStandardMaterial({ color: 0x8b949b, roughness: 0.4, metalness: 0.85 });

const radarBase = new THREE.Group();
radarBase.position.set(0.88, 0.62, -1.82);
tank.turret.add(radarBase);

// tayanch plita (minora tomiga payvandlangan)
const radarPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.17, 0.05, 20), radarMatDark);
radarPlate.position.y = 0.025;
radarPlate.castShadow = true;
radarBase.add(radarPlate);

// qo'zg'almas ustun
const radarPedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.78, 16), radarMatDark);
radarPedestal.position.y = 0.44;
radarPedestal.castShadow = true;
radarBase.add(radarPedestal);

// aylanuvchi qism — o'qi vertikal, tebranishsiz
const radarSpin = new THREE.Group();
radarSpin.position.y = 0.86;
radarBase.add(radarSpin);

// rotor korpusi (aylanish podshipnigi)
const radarRotor = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.11, 0.13, 18), radarMatMetal);
radarRotor.position.y = 0.065;
radarRotor.castShadow = true;
radarSpin.add(radarRotor);

// antenna massivi — orqaga ~12° og'gan yassi panel
const RADAR_TILT = -0.21;
const RADAR_OMEGA = 2.4; // rad/s (~23 ayl/min), haqiqiy kuzatuv radarlariga mos
const radarArray = new THREE.Group();
radarArray.position.set(0, 0.35, 0.03);
radarArray.rotation.x = RADAR_TILT;
radarSpin.add(radarArray);

const PANEL_W = 0.5;
const PANEL_H = 0.28;
const PANEL_T = 0.028;
const radarPanel = new THREE.Mesh(new THREE.BoxGeometry(PANEL_W, PANEL_H, PANEL_T), radarMatPanel);
radarPanel.castShadow = true;
radarArray.add(radarPanel);

// to'lqin o'tkazgich panjarasi (slot qatorlari)
for (let i = 0; i < 7; i++) {
  const slot = new THREE.Mesh(new THREE.BoxGeometry(PANEL_W * 0.9, 0.011, PANEL_T * 1.3), radarMatDark);
  slot.position.set(0, -PANEL_H / 2 + 0.05 + (i * (PANEL_H - 0.1)) / 6, 0.004);
  radarArray.add(slot);
}

// orqa qovurg'alar va ushlagich
for (const sx of [-0.2, 0.2]) {
  const rib = new THREE.Mesh(new THREE.BoxGeometry(0.028, PANEL_H * 0.86, 0.055), radarMatMetal);
  rib.position.set(sx, 0, -0.05);
  radarArray.add(rib);
}
const radarArm = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.16, 0.05), radarMatMetal);
radarArm.position.set(0, 0.06, -0.035);
radarArray.add(radarArm);

// qizil mayoq (rotor ustida)
const radarTip = new THREE.Mesh(
  new THREE.SphereGeometry(0.024, 10, 10),
  new THREE.MeshStandardMaterial({ color: 0xff4d4d, emissive: 0xaa1010, emissiveIntensity: 0.9, roughness: 0.4 })
);
radarTip.position.set(0, 0.145, 0);
radarSpin.add(radarTip);

/* --- hujumchi dronlar tizimi --- */
// Har bir texnika o'z qarshi-dron modullari bilan nishon ro'yxatida turadi
const droneTargets = vehicles.map((v) => ({
  group: v.model.group,
  apsModules: v.model.apsModules || [],
  name: v.name,
}));
// Kuzatuv minoralarida qarshi-dron yo'q
for (const tower of towerUnits) {
  const towerPos = new THREE.Vector3(tower.state.x, tower.state.y, tower.state.z);
  droneTargets.push({ group: { position: towerPos }, apsModules: [], name: tower.name });
}
const droneSystem = createDroneSystem(scene, droneTargets, domeRadius, { smoke: smokeParticles, spark: sparkParticles }, [], { optik: buildOptikModule(), terrainHeight });
// dronlar faol texnikaga (boshida T-14) qarab ucha boshlaydi va u o'zini himoya qiladi
droneSystem.retarget(tank.group, tank.apsModules);

/* ---------------- dronlar — tank/BTR cismiga uriladigan portlovchi blok (assets/optik.png) ----------------
   dronning hasharlar paneliga portlovchi modda; tagida optik-sim-pult boshqaruvchisi;   arxa qismida ham portlovchi blok. */
function buildOptikModule() {
  const pod = new THREE.Group();
  pod.name = 'optik';
  const panelMat = new THREE.MeshStandardMaterial({ color: 0x2c333a, roughness: 0.62, metalness: 0.45 });
  const faceMat = new THREE.MeshStandardMaterial({ color: 0x1c201e, roughness: 0.5, metalness: 0.55 });
  const tubeMat = new THREE.MeshStandardMaterial({ color: 0x232726, roughness: 0.7, metalness: 0.5 });
  const tubeRim = new THREE.MeshStandardMaterial({ color: 0x8a939c, roughness: 0.48, metalness: 0.78 });
  const gripMat = new THREE.MeshStandardMaterial({ color: 0x242a30, roughness: 0.85, metalness: 0.2 });

    // panel g'irtasi
    const panelBox = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.76, 0.12), panelMat);
    panelBox.position.set(0, 0, 0);
    pod.add(panelBox);
    // old panel (rasmdagi yashil/ov to'q qavat — portlovchi portlardan oldindan ko'rinmaydigan yashil qoplama)
    const oldPanel = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.72, 0.05), faceMat);
    oldPanel.position.set(0, 0, 0.08);
    pod.add(oldPanel);


  // portlovchi moddar (qisqa sochilgan blok uyasi, rasmdagi portlarning joyida)
  for (const oy of [-0.12, 0.12]) {
    for (const ox of [-0.12, 0.12]) {
      // och port (qisqa konus + och yuzi)
      const port = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.035, 0.06, 10), tubeRim);
      port.position.set(ox, 0.04, oy);
      port.rotation.x = Math.PI / 2;
      pod.add(port);
      const well = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.05, 10), panelMat);
      well.position.set(ox, -0.01, oy);
      well.rotation.x = Math.PI / 2;
      pod.add(well);
    }
  }

  // tagidagi optik sim-pult boshqaruvchisi (konus shaklidagi sensor/mikrofon biriktirgich)
  // rasmdagi tortishish bog'iga o'xshash — dron tagida oldingi tomonga qaratilgan
  const tip = new THREE.Mesh(
    new THREE.ConeGeometry(0.055, 0.16, 12),
    new THREE.MeshStandardMaterial({ color: 0x1c201e, roughness: 0.5, metalness: 0.55 })
  );
  tip.position.set(0, -0.42, 0.1);
  tip.rotation.x = Math.PI / 2 + 0.18;
  pod.add(tip);
  // sim-pult bog'i (qisqa ustunish)
  const stalk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.016, 0.02, 0.22, 8),
    new THREE.MeshStandardMaterial({ color: 0x333a42, roughness: 0.6, metalness: 0.5 })
  );
  stalk.position.set(0, -0.27, 0.1);
  stalk.rotation.x = Math.PI / 2;
  pod.add(stalk);

  // arxa portlovchi qism (dron ingichkasida davom etuvchi portlar, rasmdagi "portlovchi modda")
  for (const oy of [-0.12, 0.12]) {
    const port = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.035, 0.1, 10), tubeRim);
    port.position.set(0, 0.1, oy);
    port.rotation.x = Math.PI / 2;
    pod.add(port);
    const well = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.07, 10), panelMat);
    well.position.set(0, -0.01, oy);
    well.rotation.x = Math.PI / 2;
    pod.add(well);
  }

  return pod;
}

// QALQON: oldalar yonida (rasmdagi kabi) — boshqa modul bilan birgalikda bo'sh joy
qalqonVehicle.traverse((o) => {
  if (o.isMesh) {
    if (o.position.x > 1 && Math.abs(o.position.z) < 1.1 && o.position.y < 2.0) {
      // old bamper modullari ning ichki qismiga biriktiriladi
    }
  }
});

// dronlar (faqat tank/BTR cismiga uriladigan portlovchi majmun berish uchun)
// dronlar har bir qatlamida joylashtiriladi (boshqa modularning joyida)
// BTR: yon modul olib tashlandi — faqat tankda qoladi
// (rasmdagi kabi: QALQON oldalar yonida, S-400 kabina yonida / kabina tomida, shassi yonida)
// (qayta renderlash: 5-kamera, HUD, radar, hamkorlik joylashuvi)

/* ---------------- 5 ta lidar/kamera monitori (chap chekka, tepadan pastga) ---------------- */
const insideCam = new THREE.PerspectiveCamera(116, 1.6, 0.1, 900);

const CAM_VIEWS = [
  { key: 'front', label: 'OLD · 360°', fov: 116, yaw: 0, pitch: -0.16 },
  { key: 'top', label: 'YUQORI', fov: 100, yaw: 0, pitch: 1.02 }, // osmonga qaraydi (dronlar tepadan keladi)
  { key: 'left', label: 'CHAP', fov: 96, yaw: -Math.PI / 2, pitch: -0.1 },
  { key: 'right', label: "O'NG", fov: 96, yaw: Math.PI / 2, pitch: -0.1 },
  { key: 'rear', label: 'ORQA', fov: 96, yaw: Math.PI, pitch: -0.1 },
];

const camViews = CAM_VIEWS.map((v) => {
  const el = document.createElement('div');
  el.style.cssText = [
    'position:fixed',
    'left:12px',
    'top:14px',
    'width:160px',
    'height:100px',
    'z-index:6',
    'pointer-events:none',
    'border-radius:5px',
    'overflow:hidden',
    'border:1px solid rgba(130,215,255,0.5)',
    'box-shadow:0 6px 18px rgba(0,0,0,0.38),inset 0 0 24px rgba(40,170,255,0.12)',
    'font-family:ui-monospace,Menlo,monospace',
  ].join(';');
  el.innerHTML = [
    '<div style="position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(150,220,255,0.055) 0 1px,rgba(0,0,0,0) 1px 3px);"></div>',
    `<div style="position:absolute;left:0;right:0;bottom:0;padding:2px 6px;font:bold 8px/1.4 monospace;letter-spacing:0.16em;color:#c6ecff;background:linear-gradient(rgba(5,14,22,0),rgba(5,14,22,0.85));display:flex;justify-content:space-between;"><span>${v.label}</span><span style="color:rgba(150,255,190,0.9);">●</span></div>`,
    '<div style="position:absolute;top:50%;left:50%;width:10px;height:10px;margin:-5px 0 0 -5px;border:1px solid rgba(170,235,255,0.5);border-radius:50%;"></div>',
  ].join('');
  document.body.appendChild(el);
  return { ...v, el, x: 12, y: 14, w: 160, h: 100 };
});

function updateHudLayout() {
  const gap = 7;
  const availH = Math.max(320, window.innerHeight - 150);
  const maxW = Math.min(200, Math.max(112, window.innerWidth * 0.17));

  let h = Math.min(maxW * 0.62, (availH - gap * (camViews.length - 1)) / camViews.length);
  h = Math.max(54, Math.round(h));
  let w = Math.round(Math.min(maxW, h / 0.62));
  w = Math.max(96, w);
  h = Math.round(w * 0.62);

  let y = 14;
  for (const v of camViews) {
    v.x = 12;
    v.y = y;
    v.w = w;
    v.h = h;
    v.el.style.left = v.x + 'px';
    v.el.style.top = v.y + 'px';
    v.el.style.width = w + 'px';
    v.el.style.height = h + 'px';
    y += h + gap;
  }
}

// C — 360° kuzatuv kamerasi: texnika atrofida aylanib, istalgan burchakdan kuzatadi
let orbitCam = false;
let orbitAngle = 0; // kamera burchagi (radian)
const orbitSpeed = 0.45; // avtomatik aylanish tezligi (rad/s)
let orbitDist = 15; // texnikagacha masofa
let orbitHeight = 4.2; // balandlik (kamera) // balandlik
let orbitPitch = 0.25; // pastga qarash burchagi
let orbitIdle = 0; // kursor bilan boshqarilgandan keyin avtomatik aylanish pauzasi
const camModeEl = document.createElement('div');
camModeEl.style.cssText = [
  'position:fixed',
  'left:50%',
  'bottom:96px',
  'transform:translateX(-50%)',
  'padding:7px 14px',
  'border-radius:8px',
  'border:1px solid rgba(130,215,255,0.45)',
  'background:rgba(8,16,28,0.8)',
  'color:#cbe9ff',
  'font:600 11px/1 monospace',
  'letter-spacing:0.18em',
  'z-index:9',
  'pointer-events:none',
  'opacity:0',
  'transition:opacity 0.25s',
].join(';');
document.body.appendChild(camModeEl);
let camModeTimer = 0;

function showCamMode(text) {
  camModeEl.textContent = text;
  camModeEl.style.opacity = '1';
  clearTimeout(camModeTimer);
  camModeTimer = setTimeout(() => { camModeEl.style.opacity = '0'; }, 1800);
}

function setOrbitCam(on) {
  orbitCam = on;
  if (on) {
    // qaysi tomondan boshlansa ham, darhol texnikaga qarab markazga oladi
    orbitAngle = tankState.heading;
    showCamMode('KAMERA: 360° KUZATISH (C)');
  } else {
    showCamMode('KAMERA: STANDART (C)');
  }
}

// barcha 5 ta monitorni har kadrda yangilaymiz (barqaror tasvir)
function drawCameraViews() {
  const s = isTowerView ? towerState : tankState;
  const eyeY = isTowerView ? (towerState.y + 4) : (terrainHeight(s.x, s.z) + 1.6);
  for (const v of camViews) {
    const yaw = cam.curYaw + v.yaw;
    const pitch = v.pitch;
    const dir = new THREE.Vector3(
      Math.sin(yaw) * Math.cos(pitch),
      Math.sin(pitch),
      Math.cos(yaw) * Math.cos(pitch)
    );
    // monitorlar texnikaning o'zini emas, atrofni (gumbaz va dronlarni) ko'rsatadi:
    // kamera korpusdan tashqariga siljigan va tashqariga qaraydi
    const camDist = isTowerView ? 2.4 : 1.6;
    const px = s.x + dir.x * camDist;
    const py = eyeY + (isTowerView ? 3.4 : 3.0);
    const pz = s.z + dir.z * camDist;
    insideCam.position.set(px, py, pz);
    insideCam.lookAt(px + dir.x * 50, py + dir.y * 50, pz + dir.z * 50);
    insideCam.fov = v.fov;
    insideCam.aspect = v.w / v.h;
    insideCam.updateProjectionMatrix();

    const glY = window.innerHeight - v.y - v.h;
    renderer.setScissorTest(true);
    renderer.setScissor(v.x, glY, v.w, v.h);
    renderer.setViewport(v.x, glY, v.w, v.h);
    // quyosh xaritasi asosiy renderda yangilangan — ikkinchi marta hisoblamaymiz
    const shadowAuto = renderer.shadowMap.autoUpdate;
    renderer.shadowMap.autoUpdate = false;
    renderer.render(scene, insideCam);
    renderer.shadowMap.autoUpdate = shadowAuto;
    renderer.setScissorTest(false);
    renderer.setViewport(0, 0, window.innerWidth, window.innerHeight);
  }
}

/* ---------------- radar monitor (ong yuqori burchak) ---------------- */
const radarCanvas = document.createElement('canvas');
radarCanvas.width = 220;
radarCanvas.height = 220;
radarCanvas.style.cssText = 'position:fixed;top:12px;right:12px;width:220px;height:220px;border:1px solid rgba(120,180,220,0.45);border-radius:8px;background:rgba(8,16,28,0.62);backdrop-filter:blur(4px);z-index:5;pointer-events:none;';
document.body.appendChild(radarCanvas);
const radarCtx = radarCanvas.getContext('2d');
const RADAR_SCALE = radarCanvas.width / 2 / 50; // 50 m -> radius
let radarSweep = 0;

function updateRadarSize() {
  const size = Math.round(Math.min(200, Math.max(120, window.innerWidth * 0.16)));
  radarCanvas.style.width = size + 'px';
  radarCanvas.style.height = size + 'px';
}

updateRadarSize();
updateHudLayout();

function drawRadar() {
  const ctx = radarCtx;
  const w = radarCanvas.width, h = radarCanvas.height;
  const cx = w / 2, cy = h / 2;
  ctx.clearRect(0, 0, w, h);

  // fon
  ctx.fillStyle = 'rgba(6,14,26,0.55)';
  ctx.fillRect(0, 0, w, h);

  // konцентрик halqalar (10,20,30,40,50 m)
  ctx.strokeStyle = 'rgba(120,180,220,0.35)';
  ctx.lineWidth = 1;
  for (let r = 10; r <= 50; r += 10) {
    ctx.beginPath();
    ctx.arc(cx, cy, r * RADAR_SCALE, 0, Math.PI * 2);
    ctx.stroke();
  }

  // yo'nalish chiziqlari
  ctx.strokeStyle = 'rgba(120,180,220,0.2)';
  for (let a = 0; a < 8; a++) {
    const ang = (a * Math.PI) / 4;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(ang) * 50 * RADAR_SCALE, cy + Math.sin(ang) * 50 * RADAR_SCALE);
    ctx.stroke();
  }

  // tank (markaz)
  ctx.fillStyle = '#7cff8a';
  ctx.fillRect(cx - 4, cy - 4, 8, 8);
  ctx.strokeStyle = '#7cff8a';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(cx - 6, cy - 6, 12, 12);

  // dronlar — aniq va katta belgilar
  for (const d of (droneSystem.drones || [])) {
    if (d.remove) continue;
    const _rp = isTowerView ? towerState : tankState;
    const dx = d.pos.x - _rp.x;
    const dz = d.pos.z - _rp.z;
    const px = cx + dx * RADAR_SCALE;
    const py = cy + dz * RADAR_SCALE;
    if (px < -6 || px > w + 6 || py < -6 || py > h + 6) continue;
    const dist = Math.hypot(dx, dz);
    const col = d.destroyed ? 'rgba(120,120,120,0.7)' : (d.pendingDestroy ? '#ff9a3c' : '#ff3b3b');
    // glow
    ctx.fillStyle = d.destroyed ? 'rgba(120,120,120,0.15)' : 'rgba(255,60,60,0.25)';
    ctx.beginPath();
    ctx.arc(px, py, d.destroyed ? 6 : 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(px, py, d.destroyed ? 3 : 4.5, 0, Math.PI * 2);
    ctx.fill();
    // masofa + balandlik
    if (!d.destroyed) {
      ctx.fillStyle = 'rgba(255,220,160,0.95)';
      ctx.font = 'bold 9px monospace';
      ctx.fillText(dist.toFixed(0) + 'm', px + 6, py - 6);
      ctx.fillStyle = 'rgba(150,200,255,0.85)';
      ctx.font = '8px monospace';
      ctx.fillText('H' + (d.pos.y || 0).toFixed(0), px + 6, py + 8);
    }
  }

  // sarlavha
  ctx.fillStyle = 'rgba(180,220,255,0.9)';
  ctx.font = 'bold 10px monospace';
  ctx.fillText('RADAR', 8, 14);

  // radar nuri (aylanuvchi tarmoq)
  radarSweep = (radarSweep + 0.03) % (Math.PI * 2);
  const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 50 * RADAR_SCALE);
  grad.addColorStop(0, 'rgba(120,255,170,0.28)');
  grad.addColorStop(1, 'rgba(120,255,170,0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.arc(cx, cy, 50 * RADAR_SCALE, radarSweep, radarSweep + 0.55);
  ctx.closePath();
  ctx.fill();
}

/* ================================================================== *
 *  Kamera va kiritish
 * ================================================================== */

// minora nishoni (dunyo bo'yicha) — stabilizatsiya: korpus burilganda o'zgarmaydi
let turretAimYaw = 0;
let steerAngle = 0; // g'ildirakli texnikada rul burchagi

const cam = {
  yaw: 0, // minora va kamera yo'nalishi (dunyo bo'yicha)
  pitch: 0, // stvol ko'tarilish burchagi
  dist: 16,
  height: 4.4,
  curYaw: 0,
  curPitch: 0,
  curDist: 16,
  shake: 0,
};

// kamera tank orqasida ham ko'rinmasdan yuqori joyda turadi
const CAM_LOW_OFFSET = 1.4; // kamera tank va stvol tengligi uchun pastga siljish
cam.dist = camDist;
cam.curDist = camDist;
cam.height = 5.6;
const CAM_TOP_PITCH = -0.30; // pastka egilishda ham kamera tank orqasi va hil umrubokida

const MOUSE_YAW = 0.0026;
const MOUSE_PITCH = 0.0019;
// T-14 2A82-1M: pastga -9°, yuqoriga +20°
const PITCH_MIN = (-9 * Math.PI) / 180;
const PITCH_MAX = (20 * Math.PI) / 180;

// bu yerda o'q automatik qayta yuklanganda ham yuqori egilishni saqlash uchun Click ni qayta ishga tushirish kerak bo'lishi mumkin; hozircha kamera C bilan bog'lanadi.

const lockEl = document.getElementById('lock');
let lockFailed = false;
let dragging = false;
let pressMoved = 0;
let lastX = 0;
let lastY = 0;

function aiming() {
  return document.pointerLockElement === canvas;
}

function requestAim() {
  if (aiming() || lockFailed || !canvas.requestPointerLock) return;
  const res = canvas.requestPointerLock();
  if (res && typeof res.catch === 'function') res.catch(() => (lockFailed = true));
}

canvas.addEventListener('click', () => {
  ensureAudio();
  if (!orbitCam) requestAim(); // 360° rejimda kursor erkin qoladi
});

document.addEventListener('pointerlockchange', () => {
  if (lockEl) lockEl.classList.toggle('hidden', aiming());
});

document.addEventListener('pointerlockerror', () => {
  lockFailed = true;
  if (lockEl) lockEl.classList.add('hidden');
});

window.addEventListener('mousemove', (event) => {
  let dx = 0;
  let dy = 0;

  if (aiming()) {
    dx = event.movementX || 0;
    dy = event.movementY || 0;
  } else if (dragging) {
    dx = event.clientX - lastX;
    dy = event.clientY - lastY;
    pressMoved += Math.abs(dx) + Math.abs(dy);
    lastX = event.clientX;
    lastY = event.clientY;
  } else {
    // tugmani bosmasdan ham boshqarish: sichqoncha harakati kuzatiladi
    dx = event.movementX || (event.clientX - lastX);
    dy = event.movementY || (event.clientY - lastY);
    lastX = event.clientX;
    lastY = event.clientY;
  }

  if (freeCam) {
    freeYaw -= dx * MOUSE_YAW;
    freePitch = THREE.MathUtils.clamp(freePitch - dy * MOUSE_PITCH, -1.2, 1.2);
  } else if (orbitCam) {
    // 360° rejimida kursor kamerani texnika atrofida qo'lda buradi (avtoaylanish pauza bo'ladi)
    orbitAngle -= dx * MOUSE_YAW;
    orbitPitch = THREE.MathUtils.clamp(orbitPitch - dy * MOUSE_PITCH, -0.2, 1.1);
    orbitIdle = 2.5;
  } else {
    cam.yaw -= dx * MOUSE_YAW; // sichqoncha o'ngga — minora o'ngga
    cam.pitch = THREE.MathUtils.clamp(cam.pitch - dy * MOUSE_PITCH, PITCH_MIN, PITCH_MAX);
  }
  // nishon boshqaruvi faol bo'lgan vaqt (pointer-lock bo'lsa ham ishlaydi)

});

canvas.addEventListener('pointerdown', (event) => {
  if (event.button !== 0) return;
  ensureAudio();
  if (orbitCam) {
    // 360° kuzatuv rejimida bosish — kamera boshqaruvi, o'q otish emas
    orbitIdle = 2.5;
    lastX = event.clientX;
    lastY = event.clientY;
    return;
  }
  if (aiming()) {
    fire();
    return;
  }
  // qisqa ochilganda kamera yuqori egilishni saqlaydi (minorani hamko'p tugma bilan boshqarish uchun)
  if (cam.curPitch < CAM_TOP_PITCH) cam.curPitch = CAM_TOP_PITCH;
  dragging = true;
  pressMoved = 0;
  lastX = event.clientX;
  lastY = event.clientY;
});

window.addEventListener('pointerup', () => {
  if (!orbitCam && dragging && pressMoved < 6) fire();
  dragging = false;
});
window.addEventListener('pointercancel', () => (dragging = false));
canvas.addEventListener(
  'wheel',
  (event) => {
    event.preventDefault();
    if (freeCam) freeDist = THREE.MathUtils.clamp(freeDist + event.deltaY * 0.012, 4, 80);
    else if (orbitCam) orbitDist = THREE.MathUtils.clamp(orbitDist + event.deltaY * 0.02, 6, 80);
    else cam.dist = THREE.MathUtils.clamp(cam.dist + event.deltaY * 0.012, 7, 80);
  },
  { passive: false }
);
canvas.addEventListener('contextmenu', (event) => event.preventDefault());

const keys = new Set();
let freeCam = false;
let freePivot = new THREE.Vector3(0, 1.5, 0);
let freeYaw = 0;
let freePitch = 0.3;
let freeDist = 14;

/* --- dronlar hujumi tugmasi (P bilan bir xil ishlaydi) --- */
const droneBtn = document.createElement('button');
droneBtn.id = 'drone-btn';
droneBtn.type = 'button';
droneBtn.style.cssText = [
  'position:fixed',
  'left:16px',
  'bottom:66px',
  'padding:11px 16px',
  'border-radius:10px',
  'border:1px solid rgba(120,180,220,0.45)',
  'background:rgba(8,16,28,0.72)',
  'color:#dceaf7',
  'font:600 12px/1 system-ui,sans-serif',
  'letter-spacing:0.08em',
  'cursor:pointer',
  'z-index:8',
  'backdrop-filter:blur(4px)'
].join(';');
document.body.appendChild(droneBtn);

function setDroneAttack(on) {
  const px = tankState.x;
  const pz = tankState.z;
  droneSystem.setAttack(on, new THREE.Vector3(px, terrainHeight(px, pz), pz));
  droneBtn.textContent = on ? 'DRONLAR HUJUMI: YONIQ (P)' : "DRONLAR HUJUMI: O'CHIQ (P)";
  droneBtn.style.background = on ? 'rgba(168,38,30,0.88)' : 'rgba(8,16,28,0.72)';
  droneBtn.style.borderColor = on ? 'rgba(255,120,110,0.85)' : 'rgba(120,180,220,0.45)';
}
droneBtn.addEventListener('click', (event) => {
  event.stopPropagation();
  setDroneAttack(!droneSystem.isAttackActive());
});
setDroneAttack(true);

// Harbiy texnikalar uchun explosionsh/snaryad funksiyalari
// Har bir texnika 'destroyed' holatini saqlaydi
vehicles.forEach(v => { v.model.group.userData.destroyed = false; });

// Avtomatik sharcha eksploziyasi — aktiv texnika belgilanganda C tugmasi bilan
function triggerVehicleExplosion() {
  const active = vehicles.find(v => !v.model.group.userData.destroyed);
  if (!active) return;
  // gumbaz pozitsiyasini olamiz (eng yuqori nuqta - muzzle yoki korpus markazi)
  const box = new THREE.Box3().setFromObject(active.model.group);
  const size = box.getSize(new THREE.Vector3());
  // eng markaziy, yuqori nuqta (gumbaz yoki korpus yuzi)
  const center = active.model.group.getWorldPosition(_t1);
  // createExplosion shrapnel created at center position
  createExplosion(center, { smoke: smokeParticles, spark: sparkParticles });
  // belgilab turamiz
  active.model.group.userData.destroyed = true;
  // avtomatik keyingi texnika ga o'tish
  const activeIdx = vehicles.indexOf(activeVehicle);
  const nextIdx = (activeIdx + 1) % vehicles.length;
  setActiveVehicle(vehicles[nextIdx]);
}


// har bir texnika uchun 'E' tugmasi — eksploshiya va sharchalar
canvas.addEventListener('keydown', (event) => {
  if (event.key === 'E') {
    triggerVehicleExplosion();
  }
});

// Dronlar avtomatik yoqilgan
// Dronlar avtomatik yoqilgan — o'yin to'liq boshqadan boshlanadi
// Foydalanuvchi P ni bosmasa ham dronlar hujum qiladi

/* ================================================================== *
 *  Harbiy texnika tanlash (CTRL + SHIFT)
 * ================================================================== */
const pickerEl = document.createElement('div');
pickerEl.style.cssText = [
  'position:fixed',
  'inset:0',
  'display:none',
  'align-items:center',
  'justify-content:center',
  'z-index:14',
  'pointer-events:none',
  'font-family:"Inter","Segoe UI",system-ui,sans-serif',
  'background:radial-gradient(circle at 50% 45%,rgba(8,20,30,0.38),rgba(4,10,16,0.82))',
].join(';');
pickerEl.innerHTML = `
  <div id="picker-panel" style="pointer-events:auto;padding:24px 28px 18px;border-radius:16px;border:1px solid rgba(120,200,240,0.42);background:linear-gradient(180deg,rgba(11,24,34,0.94),rgba(6,14,20,0.92));backdrop-filter:blur(8px);box-shadow:0 26px 90px rgba(0,0,0,0.62);max-width:min(1180px,94vw);">
    <div style="display:flex;align-items:baseline;justify-content:space-between;gap:20px;margin-bottom:16px;">
      <div style="font:600 11px/1 monospace;letter-spacing:0.32em;color:#a9d8f0;">HARBIY TEXNIKA TANLASH</div>
      <div id="picker-count" style="font:600 11px/1 monospace;letter-spacing:0.18em;color:#7e9aad;"></div>
    </div>
    <div id="picker-track" style="overflow:hidden;width:min(1080px,82vw);padding:6px 0 10px;">
      <div id="vehicle-list" style="display:flex;gap:16px;align-items:stretch;transition:transform 0.38s cubic-bezier(0.34,0.9,0.32,1);"></div>
    </div>
    <div style="display:flex;align-items:center;justify-content:space-between;gap:18px;margin-top:12px;font:11px/1.7 system-ui;color:#8fa8ba;letter-spacing:0.03em;">
      <span><b style="color:#cfeeff">CTRL+SHIFT</b> — keyingi texnika &nbsp;·&nbsp; <b style="color:#cfeeff">← →</b> — tanlash &nbsp;·&nbsp; <b style="color:#cfeeff">ENTER</b> — tasdiq</span>
      <span style="font:10px/1 monospace;letter-spacing:0.18em;color:#6f8a9c;">ESC — YOPISH</span>
    </div>
  </div>`;
document.body.appendChild(pickerEl);
const pickerList = pickerEl.querySelector('#vehicle-list');

// kartochkani sichqoncha bilan bosib tanlash
pickerEl.querySelector('#picker-panel').addEventListener('click', (event) => {
  const card = event.target.closest('[data-idx]');
  if (!card) return;
  pickIndex = Number(card.dataset.idx) || 0;
  selectUnit(units[pickIndex]);
  closePicker();
});

let pickerOpen = false;
let pickIndex = 0;

/* --- kartochka ikonkalari (rasm o'rniga chiziqli siluet) --- */
const UNIT_ICONS = {
  t64: [
    '<rect x="12" y="40" width="96" height="13" rx="6.5"/>',
    '<circle cx="27" cy="46.5" r="3.4"/><circle cx="43" cy="46.5" r="3.4"/><circle cx="59" cy="46.5" r="3.4"/><circle cx="75" cy="46.5" r="3.4"/><circle cx="91" cy="46.5" r="3.4"/>',
    '<path d="M24 40v-6l6-6h60l6 6v6"/>',
    '<path d="M44 28l4-8h26l4 8"/>',
    '<path d="M78 22h30"/>',
  ].join(''),
  t14: [
    '<rect x="12" y="40" width="96" height="13" rx="6.5"/>',
    '<circle cx="27" cy="46.5" r="3.4"/><circle cx="43" cy="46.5" r="3.4"/><circle cx="59" cy="46.5" r="3.4"/><circle cx="75" cy="46.5" r="3.4"/><circle cx="91" cy="46.5" r="3.4"/>',
    '<path d="M24 40v-6l6-6h60l6 6v6"/>',
    '<path d="M44 28l4-8h26l4 8"/>',
    '<path d="M78 22h30"/>',
    '<path d="M46 28v-9"/>',
  ].join(''),
  btr: [
    '<rect x="12" y="41" width="96" height="12" rx="6"/>',
    '<circle cx="28" cy="47" r="7"/><circle cx="50" cy="47" r="7"/><circle cx="72" cy="47" r="7"/><circle cx="92" cy="47" r="7"/>',
    '<path d="M22 41l8-9h46l10 9"/>',
    '<path d="M50 32l3-7h22l3 7"/>',
    '<path d="M78 27h28"/>',
  ].join(''),
  qalqon: [
    '<path d="M14 43V29l9-9h56l9 9v14"/>',
    '<circle cx="33" cy="45" r="7"/><circle cx="88" cy="45" r="7"/>',
    '<path d="M40 25h30l-3 7H43z"/>',
    '<path d="M50 20h12v5H50z"/>',
    '<path d="M62 18h18"/>',
    '<path d="M73 43v-6h7v6"/>',
    '<path d="M14 34h7M14 39h7"/>',
  ].join(''),
  s400: [
    '<path d="M13 45h94v-6H13z"/>',
    '<path d="M88 39V25h17v14"/>',
    '<circle cx="28" cy="47" r="6.5"/><circle cx="45" cy="47" r="6.5"/><circle cx="67" cy="47" r="6.5"/><circle cx="85" cy="47" r="6.5"/>',
    '<g transform="rotate(-26 55 30)">',
    '<rect x="20" y="10" width="52" height="8" rx="4"/>',
    '<rect x="20" y="20.5" width="52" height="8" rx="4"/>',
    '<rect x="20" y="31" width="52" height="8" rx="4"/>',
    '<rect x="20" y="41.5" width="52" height="8" rx="4"/>',
    '</g>',
    '<path d="M14 45h6M20 39h62"/>',
  ].join(''),
  tower: [
    '<path d="M50 55L57 18h6l7 37"/>',
    '<path d="M53 46h14M54 36h12M56 26h8"/>',
    '<rect x="51" y="9" width="18" height="8" rx="2"/>',
    '<path d="M60 9V4"/>',
    '<path d="M44 55h32"/>',
  ].join(''),
};

function unitIconMarkup(kind) {
  const body = UNIT_ICONS[kind] || UNIT_ICONS.t14;
  return [
    '<svg viewBox="0 0 120 64" width="100%" height="112" preserveAspectRatio="xMidYMid meet"',
    ' fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">',
    body,
    '</svg>',
  ].join('');
}

function updatePicker() {
  pickerList.innerHTML = units
    .map((v, i) => {
      const sel = i === pickIndex;
      const active = v === activeVehicle;
      return [
        `<div data-idx="${i}" style="cursor:pointer;flex:0 0 208px;width:208px;border-radius:12px;overflow:hidden;`,
        `border:1px solid ${sel ? 'rgba(150,235,255,0.95)' : 'rgba(120,160,190,0.28)'};`,
        `background:${sel ? 'rgba(18,54,72,0.96)' : 'rgba(9,20,28,0.9)'};`,
        `box-shadow:${sel
          ? '0 0 0 1px rgba(150,235,255,0.3),0 16px 36px rgba(0,0,0,0.5),0 0 34px rgba(70,190,255,0.22)'
          : '0 6px 18px rgba(0,0,0,0.35)'};`,
        `transform:translateY(${sel ? '-6px' : '0'});`,
        `transition:transform .28s ease, box-shadow .28s ease, border-color .28s ease, background .28s ease;">`,
        `<div style="position:relative;height:120px;background:#08121a;overflow:hidden;">`,
        `<img src="${v.img}" alt="${v.name}" draggable="false" onerror="this.style.opacity=0" `,
        `style="width:100%;height:100%;object-fit:cover;display:block;opacity:${sel ? 1 : 0.74};`,
        `transform:scale(${sel ? 1.04 : 1});transition:opacity .3s ease, transform .5s ease;">`,
        '<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(6,14,20,0) 42%,rgba(6,14,20,0.94));"></div>',
        '<div style="position:absolute;left:0;right:0;bottom:0;padding:5px 9px;display:flex;justify-content:space-between;',
        'font:700 9px/1.3 monospace;letter-spacing:0.16em;color:#bfe9ff;">',
        `<span>${String(i + 1).padStart(2, '0')}</span>`,
        `<span style="color:${active ? '#8affa8' : '#7f93a3'}">${active ? 'FAOL' : ''}</span>`,
        '</div></div>',
        '<div style="padding:10px 11px 12px;">',
        `<div style="font:700 12.5px/1.25 monospace;letter-spacing:0.05em;color:${sel ? '#dcf6ff' : '#dbe9f4'};">${v.name}</div>`,
        `<div style="margin-top:5px;font:10.5px/1.45 system-ui;color:#9fb6c8;min-height:29px;">${v.role}</div>`,
        '<div style="margin-top:7px;font:9.5px/1.4 monospace;color:#8fd8ff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">',
        `${v.weapon}</div>`,
        '</div></div>',
      ].join('');
    })
    .join('');

  // faol kartochkani trek markaziga surish
  const card = pickerList.children[pickIndex];
  const track = pickerList.parentElement;
  if (card && track) {
    const offset = track.clientWidth / 2 - (card.offsetLeft + card.offsetWidth / 2);
    pickerList.style.transform = `translateX(${offset}px)`;
  }
  const counter = pickerEl.querySelector('#picker-count');
  if (counter) counter.textContent = `${pickIndex + 1} / ${units.length}`;
}

function openVehiclePicker() {
  if (pickerOpen) return;
  pickerOpen = true;
  pickIndex = units.indexOf(activeVehicle);
  updatePicker();
  pickerEl.style.display = 'flex';
}

function setActiveVehicle(v) {
  if (!v || v === activeVehicle) return;
  const prev = activeVehicle;

  // himoya gumbazi va dronlarga qarshi modullar yangi texnikaga o'tadi
  prev.model.group.remove(droneDome);
  v.model.group.add(droneDome);
  droneSystem.retarget(v.model.group, v.model.apsModules);

  activeVehicle = v;
  tank = v.model;
  tankState = v.state;

  cam.yaw = v.state.heading;
  cam.curYaw = v.state.heading;
  turretAimYaw = v.state.heading;
  steerAngle = 0;
  cam.pitch = 0;
  cam.curPitch = 0;
  cam.shake = 0;
  firstFrame = true;
}

function selectUnit(u) {
  if (!u) return;
  if (u.type === 'tower') {
    isTowerView = true;
    const tw = u.tower;
    const cabY = tw.gy + 15.5 + 0.55 + 1.7;
    const st = u.state;
    st.x = tw.x;
    st.z = tw.z;
    st.y = cabY;
    st.heading = 0;
    towerState.x = tw.x; towerState.z = tw.z; towerState.y = cabY; towerState.heading = 0;
    // gumbaz va dronlar minoraga qarab ishlaydi
    activeVehicle.model.group.remove(droneDome);
    if (!window._towerDummy) window._towerDummy = new THREE.Object3D();
    const dummy = window._towerDummy;
    dummy.position.set(tw.x, cabY, tw.z);
    scene.add(dummy);
    dummy.add(droneDome);
    droneDome.position.set(0, 0, 0);
    droneSystem.retarget(dummy, []);
    cam.yaw = 0; cam.curYaw = 0;
    firstFrame = true;
    return;
  }
  isTowerView = false;
  // vehicle
  if (u !== activeVehicle) setActiveVehicle(u);
  firstFrame = true;
}

/* ================================================================== *
 *  CTRL ro'yxati: ochish / yopish / tanlash
 * ================================================================== */

function closePicker() {
  pickerOpen = false;
  pickerEl.style.display = 'none';
}

function stepPicker(dir) {
  pickIndex = (pickIndex + dir + units.length) % units.length;
  updatePicker();
}

window.addEventListener('keydown', (event) => {
  keys.add(event.code);

  // CTRL+SHIFT + strelka — texnikani to'g'ridan-to'g'ri almashtirish
  if (event.ctrlKey && event.shiftKey &&
      (event.code === 'ArrowRight' || event.code === 'ArrowLeft' || event.code === 'ArrowDown' || event.code === 'ArrowUp')) {
    const dir = event.code === 'ArrowLeft' || event.code === 'ArrowUp' ? -1 : 1;
    if (!pickerOpen) openVehiclePicker();
    stepPicker(dir);
    event.preventDefault();
    return;
  }

  if (event.code === 'ControlLeft' || event.code === 'ControlRight') {
    event.preventDefault();
    if (event.shiftKey) {
      // CTRL + SHIFT — keyingi texnikaga o'tish
      if (!pickerOpen) openVehiclePicker();
      stepPicker(1);
    } else {
      openVehiclePicker();
    }
    return;
  }

  // SHIFT + CTRL (avval CTRL bosilgan holat) — ham keyingi texnikaga o'tkazadi
  if ((event.code === 'ShiftLeft' || event.code === 'ShiftRight') && pickerOpen &&
      (event.ctrlKey || keys.has('ControlLeft') || keys.has('ControlRight'))) {
    stepPicker(1);
    event.preventDefault();
    return;
  }

  if (pickerOpen) {
    if (event.code === 'ArrowRight' || event.code === 'KeyD') {
      stepPicker(event.shiftKey ? 2 : 1);
      event.preventDefault();
      return;
    }
    if (event.code === 'ArrowLeft' || event.code === 'KeyA') {
      stepPicker(event.shiftKey ? -2 : -1);
      event.preventDefault();
      return;
    }
    if (event.code === 'Enter' || event.code === 'NumpadEnter') {
      selectUnit(units[pickIndex]);
      closePicker();
      event.preventDefault();
      return;
    }
    if (event.code === 'Escape') {
      closePicker();
      event.preventDefault();
      return;
    }
  }

  if (event.code === 'KeyP') {
    setDroneAttack(!droneSystem.isAttackActive());
    return;
  }
  if (event.code === 'KeyC') {
    setOrbitCam(!orbitCam);
    return;
  }
  if (event.code === 'KeyF') {
    freeCam = !freeCam;
    freePivot.set(tankState.x, terrainHeight(tankState.x, tankState.z) + 1.6, tankState.z);
    freeYaw = cam.curYaw;
    freePitch = 0.32;
    return;
  }
  if (event.code === 'KeyR') {
    startReload();
    return;
  }
  if (event.code === 'Space') {
    event.preventDefault();
    fire();
  }
});

window.addEventListener('keyup', (event) => {
  keys.delete(event.code);
  // CTRL qo'yib yuborilsa — tanlov qo'llanadi va ro'yxat yopiladi
  if ((event.code === 'ControlLeft' || event.code === 'ControlRight') && pickerOpen) {
    selectUnit(units[pickIndex]);
    closePicker();
  }
});

window.addEventListener('blur', () => {
  keys.clear();
  if (pickerOpen) closePicker();
});

/* ================================================================== *
 *  Ovoz, o'q va qayta yuklash
 * ================================================================== */

let audioCtx = null;

function ensureAudio() {
  if (audioCtx) {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return;
  }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (AC) audioCtx = new AC();
}

function playShot() {
  if (!audioCtx) return;
  const t = audioCtx.currentTime;
  // past chastotali zarba
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(180, t);
  osc.frequency.exponentialRampToValueAtTime(42, t + 0.28);
  gain.gain.setValueAtTime(0.34, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + 0.34);
  osc.connect(gain).connect(audioCtx.destination);
  osc.start(t);
  osc.stop(t + 0.36);
  // shovqin (porox)
  const len = Math.floor(audioCtx.sampleRate * 0.22);
  const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 2;
  const noise = audioCtx.createBufferSource();
  noise.buffer = buf;
  const nGain = audioCtx.createGain();
  nGain.gain.value = 0.22;
  noise.connect(nGain).connect(audioCtx.destination);
  noise.start(t);
}

/* har bir texnikaning o'z qurol rejimi */
const WEAPON = {
  // 125 mm silliq stvol: sekin qayta yuklash, kuchli to'lqin
  t14: { reload: 2.4, shake: 0.85, sparks: 22, smoke: 16, power: 1 },
  t64: { reload: 2.2, shake: 0.8, sparks: 20, smoke: 14, power: 0.95 },
  // 30 mm avtomatik to'p: tez, o'rtacha
  btr: { reload: 0.42, shake: 0.45, sparks: 13, smoke: 8, power: 0.7 },
  // 12.7 mm pulemyot: juda tez, kichik chaqnash
  qalqon: { reload: 0.11, shake: 0.16, sparks: 7, smoke: 4, power: 0.35 },
  // zenit raketasi: vertikal start, uzoq pauza
  s400: { reload: 6.5, shake: 0.6, sparks: 0, smoke: 34, power: 1.6 },
};

let reloadTime = WEAPON.t14.reload;
let reloadT = 0;
const reloadEl = document.getElementById('reload');
const reloadFill = document.getElementById('reload-fill');

function startReload() {
  if (reloadT > 0) return;
  reloadT = reloadTime;
  if (reloadEl) reloadEl.classList.remove('ready');
  if (reloadFill) reloadFill.style.width = '0%';
}

/* --- S-400: uchiriladigan raketa --- */
const missileFinMat = new THREE.MeshStandardMaterial({ color: 0x3a3f38, roughness: 0.6, metalness: 0.5 });
let missile = null;
let missileT = 0;

function launchMissile(from) {
  if (!missile) {
    missile = new THREE.Group();
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0xdcd7c6, roughness: 0.55, metalness: 0.25 });
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 2.4, 16), bodyMat);
    tube.position.y = 0.2;
    missile.add(tube);
    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.95, 16), bodyMat);
    nose.position.y = 1.87;
    missile.add(nose);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 0.05), missileFinMat);
      fin.position.set(Math.cos(a) * 0.3, -0.78, Math.sin(a) * 0.3);
      fin.rotation.y = -a;
      missile.add(fin);
    }
    missile.visible = false;
    scene.add(missile);
  }

  missile.position.set(from.x, from.y, from.z);
  missile.rotation.set(0, cam.curYaw, 0);
  missile.visible = true;
  missileT = 3.4;

  // konteynerdan chiqqan quyuq tutun va olov
  for (let i = 0; i < 34; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = Math.random() * 1.7;
    smokeParticles.spawn(
      from.x + Math.cos(a) * r, from.y - 0.3 + Math.random() * 0.8, from.z + Math.sin(a) * r,
      Math.cos(a) * (2 + Math.random() * 3), 2 + Math.random() * 5, Math.sin(a) * (2 + Math.random() * 3),
      1.1 + Math.random() * 0.9, 2.2 + Math.random() * 1.3,
      i % 4 === 0 ? COL.fire : COL.smoke, 1.6, 0.55, -0.4, 0.75
    );
  }
  for (let i = 0; i < 16; i++) {
    sparkParticles.spawn(
      from.x, from.y, from.z,
      (Math.random() - 0.5) * 6, 7 + Math.random() * 10, (Math.random() - 0.5) * 6,
      0.18 + Math.random() * 0.2, 0.5 + Math.random() * 0.3,
      COL.fire, 0.2, 1.2, 9, 1
    );
  }
}

function fire() {
  if (reloadT > 0 || isTowerView || pickerOpen) return;
  const spec = WEAPON[activeVehicle.id] || WEAPON.t14;
  reloadTime = spec.reload;

  const muzzle = new THREE.Vector3();
  if (tank.muzzle && tank.muzzle.getWorldPosition) tank.muzzle.getWorldPosition(muzzle);
  else muzzle.set(tankState.x, 2.2, tankState.z);

  if (tank.recoilNow) tank.recoilNow();
  cam.shake = Math.min(1.4, cam.shake + spec.shake);
  playShot();

  if (activeVehicle.id === 's400') {
    launchMissile(muzzle);
  } else {
    // o'q minora (stvol) qaragan tomonga uchadi
    const fx = Math.sin(turretAimYaw);
    const fz = Math.cos(turretAimYaw);
    const p = spec.power;
    for (let i = 0; i < spec.sparks; i++) {
      sparkParticles.spawn(
        muzzle.x + fx * 0.35, muzzle.y, muzzle.z + fz * 0.35,
        fx * (15 + Math.random() * 24) * p + (Math.random() - 0.5) * 4,
        (Math.random() - 0.35) * 4,
        fz * (15 + Math.random() * 24) * p + (Math.random() - 0.5) * 4,
        (0.12 + Math.random() * 0.2) * (0.6 + p * 0.5),
        0.18 + Math.random() * 0.28,
        i % 3 === 0 ? COL.fire : COL.spark, 0.4, 3.2, 2.2, 1
      );
    }
    for (let i = 0; i < spec.smoke; i++) {
      smokeParticles.spawn(
        muzzle.x + fx * 0.55, muzzle.y, muzzle.z + fz * 0.55,
        fx * (2 + Math.random() * 5) * p + (Math.random() - 0.5) * 2.4,
        0.4 + Math.random() * 1.4,
        fz * (2 + Math.random() * 5) * p + (Math.random() - 0.5) * 2.4,
        (0.4 + Math.random() * 0.5) * (0.7 + p * 0.4),
        0.9 + Math.random() * 0.9,
        COL.smoke, 0.7 * p, 1.6, -0.15, 0.55
      );
    }
  }
  startReload();
}

/* ================================================================== *
 *  Har kadr: boshqaruv, kamera, simulyatsiya
 * ================================================================== */

let firstFrame = true;
let elapsed = 0;
const clockRef = { last: performance.now() };

function activeState() {
  return isTowerView ? towerState : tankState;
}

function updateDriving(dt) {
  const st = tankState;
  const forward = keys.has('KeyW') || keys.has('ArrowUp');
  const back = keys.has('KeyS') || keys.has('ArrowDown');
  const left = keys.has('KeyA') || keys.has('ArrowLeft');
  const right = keys.has('KeyD') || keys.has('ArrowRight');

  const maxSpeed = 11;
  const target = forward ? maxSpeed : back ? -maxSpeed * 0.55 : 0;
  st.speed += (target - st.speed) * Math.min(1, dt * 3.2);
  if (Math.abs(st.speed) < 0.02) st.speed = 0;

  // korpus burilishi (zanjirlar) — kamera va minora nishoni ergashmaydi
  const prevHeading = st.heading;
  const turn = 1.1 * dt * (0.45 + Math.min(1, Math.abs(st.speed) / maxSpeed));
  if (left) {
    st.heading += turn;
    cam.yaw += turn;
  }
  if (right) {
    st.heading -= turn;
    cam.yaw -= turn;
  }
  const turnRate = dt > 0 ? (st.heading - prevHeading) / dt : 0;

  if (st.speed !== 0) {
    // harakat korpus (zanjir/g'ildirak) yo'nalishi bo'yicha — minora qayerga qarashi muhim emas
    const fx = Math.sin(st.heading);
    const fz = Math.cos(st.heading);
    st.x += fx * st.speed * dt;
    st.z += fz * st.speed * dt;
    const lim = 900;
    st.x = THREE.MathUtils.clamp(st.x, -lim, lim);
    st.z = THREE.MathUtils.clamp(st.z, -lim, lim);
  }

  const groundY = terrainHeight(st.x, st.z);
  const group = tank.group;
  group.position.set(st.x, groundY, st.z);
  // model burni +x bo'lsa yaw ga -90° qo'shiladi (T-14/BTR burni +z)
  const yawOffset = activeVehicle.forwardAxis === 'x' ? Math.PI / 2 : 0;
  group.rotation.set(0, st.heading - yawOffset, 0, 'YXZ');

  if (tank.update) tank.update(dt, st.speed, st.speed);
  if (tank.radar) tank.radar.rot.rotation.y += dt * 3.1;

  // rul: g'ildirakli texnikalarda (QALQON, S-400) old g'ildiraklar burilishi
  const wheeled = activeVehicle.forwardAxis === 'x';
  const steerTarget = wheeled ? THREE.MathUtils.clamp(turnRate * 0.45, -0.55, 0.55) : 0;
  steerAngle += (steerTarget - steerAngle) * Math.min(1, dt * 6);

  // minora va stvol korpus bilan birga aylanadi: nisbiy burchak o'zgarmaydi,
  // sichqoncha bilan nishon olinsa — shu tomonga buriladi (cam.yaw), rul ham qo'shiladi
  const turretLocal = cam.yaw - st.heading + steerAngle;
  turretAimYaw = st.heading + turretLocal;
  if (tank.turret) {
    tank.turret.rotation.y = turretLocal;
  } else if (tank.steerPart) {
    // S-400: ko'tarilgan rama rul bo'yicha buriladi
    tank.steerPart.rotation.y = steerAngle;
  }
  if (tank.gunPitch) {
    if (activeVehicle.forwardAxis === 'x') tank.gunPitch.rotation.z = Math.max(0, cam.curPitch);
    else tank.gunPitch.rotation.x = -cam.curPitch;
  }
}

const camTarget = new THREE.Vector3();
const camPos = new THREE.Vector3();
const BASE_FOV = camera.fov;

function updateCamera(dt) {
  const st = activeState();
  const baseY = isTowerView ? st.y : terrainHeight(st.x, st.z);

  if (freeCam) {
    camPos.set(
      freePivot.x - Math.sin(freeYaw) * Math.cos(freePitch) * freeDist,
      freePivot.y + Math.sin(freePitch) * freeDist + 1.4,
      freePivot.z - Math.cos(freeYaw) * Math.cos(freePitch) * freeDist
    );
    camera.position.copy(camPos);
    camera.lookAt(freePivot);
    return;
  }

  // C rejimi: 360° kuzatuv — kamera texnika atrofida aylanib, uni doim markazda ushlaydi
  if (orbitCam) {
    if (camera.fov !== BASE_FOV) {
      camera.fov = BASE_FOV;
      camera.updateProjectionMatrix();
    }
    // kursor bilan boshqarilayotganda avtomatik aylanish to'xtaydi, 2.5 s dan keyin davom etadi
    if (orbitIdle > 0) orbitIdle = Math.max(0, orbitIdle - dt);
    else orbitAngle += dt * orbitSpeed;
    const orbitCos = Math.cos(orbitPitch);
    camera.position.set(
      st.x - Math.sin(orbitAngle) * orbitDist * orbitCos,
      baseY + orbitHeight + Math.sin(orbitPitch) * orbitDist,
      st.z - Math.cos(orbitAngle) * orbitDist * orbitCos
    );
    const orbitGround = terrainHeight(camera.position.x, camera.position.z) + 1.1;
    if (camera.position.y < orbitGround) camera.position.y = orbitGround;
    camera.lookAt(st.x, baseY + 1.8, st.z);
    if (cam.shake > 0.001) {
      const s = cam.shake;
      camera.position.x += (Math.random() - 0.5) * s * 0.34;
      camera.position.y += (Math.random() - 0.5) * s * 0.26;
      camera.position.z += (Math.random() - 0.5) * s * 0.34;
      cam.shake *= Math.exp(-6 * dt);
    } else {
      cam.shake = 0;
    }
    return;
  }
  if (camera.fov !== BASE_FOV) {
    camera.fov = BASE_FOV;
    camera.updateProjectionMatrix();
  }

  // yumshoq kechikish
  const lerp = Math.min(1, dt * 9);
  let dyaw = cam.yaw - cam.curYaw;
  dyaw = Math.atan2(Math.sin(dyaw), Math.cos(dyaw));
  cam.curYaw += dyaw * lerp;
  cam.curPitch += (cam.pitch - cam.curPitch) * lerp;
  cam.curDist += (cam.dist - cam.curDist) * Math.min(1, dt * 6);

  const dirX = Math.sin(cam.curYaw);
  const dirZ = Math.cos(cam.curYaw);
  const dist = cam.curDist;
  const height = cam.height + Math.sin(-cam.curPitch) * 2.2;

  camPos.set(st.x - dirX * dist, baseY + height, st.z - dirZ * dist);
  const groundLimit = terrainHeight(camPos.x, camPos.z) + 1.1;
  if (camPos.y < groundLimit) camPos.y = groundLimit;
  camera.position.copy(camPos);

  camTarget.set(st.x + dirX * 12, baseY + 2.1, st.z + dirZ * 12);
  camera.lookAt(camTarget);

  // orqaga tepish (recoil shake)
  if (cam.shake > 0.001) {
    const s = cam.shake;
    camera.position.x += (Math.random() - 0.5) * s * 0.34;
    camera.position.y += (Math.random() - 0.5) * s * 0.26;
    camera.position.z += (Math.random() - 0.5) * s * 0.34;
    camera.rotation.z += (Math.random() - 0.5) * s * 0.012;
    cam.shake *= Math.exp(-6 * dt);
  } else {
    cam.shake = 0;
  }
}

function updateSimulation(dt) {
  elapsed += dt;

  if (!pickerOpen && !isTowerView) {
    updateDriving(dt);
  }

  if (pickerOpen) {
    // ro'yxat ochiq — texnika joyida turadi, faqat simulyatsiya davom etadi
    const st = tankState;
    st.speed *= Math.exp(-6 * dt);
  }

  for (const f of flags) f.update(dt);
  droneSystem.update(dt);
  borderSystem.update(dt, { drones: droneSystem.drones });
  garrison.update(dt);
  smokeParticles.update(dt);
  sparkParticles.update(dt);

  // radarSpin aylanishi (tank minorasidagi kichik radar)
  if (radarSpin) radarSpin.rotation.y += RADAR_OMEGA * dt;

  // S-400 raketasining ko'tarilishi va tutun izi
  if (missileT > 0 && missile) {
    missileT -= dt;
    missile.position.y += 36 * dt;
    for (let i = 0; i < 3; i++) {
      smokeParticles.spawn(
        missile.position.x + (Math.random() - 0.5) * 0.5,
        missile.position.y - 1.2,
        missile.position.z + (Math.random() - 0.5) * 0.5,
        (Math.random() - 0.5) * 1.4, -1 - Math.random(), (Math.random() - 0.5) * 1.4,
        0.8 + Math.random() * 0.6, 1.6 + Math.random() * 0.8,
        i === 0 ? COL.fire : COL.smoke, 1.3, 0.5, -0.5, 0.6
      );
    }
    if (missileT <= 0) missile.visible = false;
  }

  // qayta yuklash
  if (reloadT > 0) {
    reloadT = Math.max(0, reloadT - dt);
    if (reloadFill) reloadFill.style.width = `${Math.round((1 - reloadT / reloadTime) * 100)}%`;
    if (reloadT === 0 && reloadEl) reloadEl.classList.add('ready');
  }

  updateCamera(dt);
}

function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, Math.max(0.0001, (now - clockRef.last) / 1000));
  clockRef.last = now;

  updateSimulation(dt);

  // zarrachalar o'lchami: dunyo birligi -> piksel (aks holda 1 px bo'lib qoladi)
  PARTICLE_UNIFORMS.uScale.value =
    renderer.domElement.height / (8 * Math.tan((camera.fov * Math.PI) / 360));

  renderer.setScissorTest(false);
  renderer.setViewport(0, 0, window.innerWidth, window.innerHeight);
  renderer.render(scene, camera);
  drawCameraViews();
  drawRadar();
}

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  updateHudLayout();
  updateRadarSize();
  if (pickerOpen) updatePicker();
});

requestAnimationFrame(animate);
