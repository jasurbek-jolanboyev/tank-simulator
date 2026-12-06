import * as THREE from 'three';

/* ================================================================== *
 *  T-64B yurish qismi
 *    - 6 juft yo'l g'ildiragi (diametri 55.5 sm modelga moslashtirilgan)
 *    - 4 tadan tayanch rolik
 *    - oldinda taranglovchi (idler), orqada yetakchi (sprocket)
 *    - yopiq konturli tırtıl lentasi (eni 54 sm), tezlikka qarab yuriladi
 *  Har ikki tomon bir xil o'lchamda (oyna simmetriya).
 * ================================================================== */

const MAT = {
  rubber: new THREE.MeshStandardMaterial({ color: 0x171a16, roughness: 0.96, metalness: 0.04 }),
  armor: new THREE.MeshStandardMaterial({ color: 0x4a5140, roughness: 0.72, metalness: 0.3 }),
  armorDark: new THREE.MeshStandardMaterial({ color: 0x343a2f, roughness: 0.75, metalness: 0.32 }),
  steel: new THREE.MeshStandardMaterial({ color: 0x565b50, roughness: 0.5, metalness: 0.74 }),
  hub: new THREE.MeshStandardMaterial({ color: 0x8c9179, roughness: 0.45, metalness: 0.8 }),
  track: new THREE.MeshStandardMaterial({ color: 0x23251e, roughness: 0.8, metalness: 0.45 }),
};

function add(parent, geo, mat, pos = [0, 0, 0], rot = [0, 0, 0]) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(...pos);
  m.rotation.set(...rot);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

/* tırtıl konturi: z,y tekisligida yopiq halqa */
function makeTrackPoint(straight, radius) {
  const L = straight;
  const R = radius;
  const arc = Math.PI * R;
  return (s) => {
    if (s < L) return { z: -L / 2 + s, y: -R, ang: 0 };            // pastki shox
    if (s < L + arc) {
      const a = -Math.PI / 2 + (s - L) / R;                        // oldingi yarim aylana
      return { z: L / 2 + R * Math.cos(a), y: R * Math.sin(a), ang: -Math.atan2(Math.cos(a), -Math.sin(a)) };
    }
    if (s < 2 * L + arc) return { z: L / 2 - (s - L - arc), y: R, ang: Math.PI }; // yuqori shox
    const a = Math.PI / 2 + (s - 2 * L - arc) / R;                 // orqa yarim aylana
    return { z: -L / 2 + R * Math.cos(a), y: R * Math.sin(a), ang: -Math.atan2(Math.cos(a), -Math.sin(a)) };
  };
}

export function createRunningGear({
  halfWidth = 1.45,
  straight = 6.3,
  trackR = 0.4,
  trackWidth = 0.54,
  wheelR = 0.31,
  wheelCount = 6,
  rollerCount = 4,
  links = 108,
} = {}) {
  const group = new THREE.Group();
  const trackLen = 2 * straight + 2 * Math.PI * trackR;
  const pointAt = makeTrackPoint(straight, trackR);
  const sides = [];

  for (const dir of [-1, 1]) {
    const tx = dir * halfWidth;
    const wheels = [];

    /* --- yo'l g'ildiraklari: 6 ta, lenta ichida --- */
    const span = straight - 1.1;
    for (let i = 0; i < wheelCount; i++) {
      const g = new THREE.Group();
      g.position.set(tx, wheelR + 0.03, -span / 2 + (i * span) / (wheelCount - 1));
      add(g, new THREE.CylinderGeometry(wheelR, wheelR, trackWidth - 0.1, 24), MAT.rubber, [0, 0, 0], [0, 0, Math.PI / 2]);
      add(g, new THREE.CylinderGeometry(wheelR * 0.8, wheelR * 0.8, trackWidth - 0.06, 22), MAT.armorDark, [0, 0, 0], [0, 0, Math.PI / 2]);
      add(g, new THREE.CylinderGeometry(wheelR * 0.58, wheelR * 0.58, trackWidth - 0.02, 20), MAT.armor, [0, 0, 0], [0, 0, Math.PI / 2]);
      add(g, new THREE.CylinderGeometry(wheelR * 0.2, wheelR * 0.2, trackWidth + 0.02, 14), MAT.steel, [0, 0, 0], [0, 0, Math.PI / 2]);
      add(g, new THREE.CylinderGeometry(wheelR * 0.08, wheelR * 0.08, trackWidth + 0.04, 10), MAT.hub, [0, 0, 0], [0, 0, Math.PI / 2]);
      for (let b = 0; b < 6; b++) {
        const a = (b / 6) * Math.PI * 2;
        add(
          g,
          new THREE.CylinderGeometry(wheelR * 0.05, wheelR * 0.05, trackWidth, 6),
          MAT.steel,
          [0, Math.sin(a) * wheelR * 0.44, Math.cos(a) * wheelR * 0.44],
          [0, 0, Math.PI / 2]
        );
      }
      group.add(g);
      wheels.push({ obj: g, r: wheelR });
    }

    /* --- yetakchi tishli (orqada) — halqaning orqa yoyi markazida --- */
    const sprocket = new THREE.Group();
    sprocket.position.set(tx, trackR, -straight / 2);
    add(sprocket, new THREE.CylinderGeometry(trackR * 0.72, trackR * 0.72, trackWidth - 0.08, 20), MAT.steel, [0, 0, 0], [0, 0, Math.PI / 2]);
    add(sprocket, new THREE.CylinderGeometry(trackR * 0.3, trackR * 0.3, trackWidth - 0.02, 12), MAT.hub, [0, 0, 0], [0, 0, Math.PI / 2]);
    for (let t = 0; t < 12; t++) {
      const a = (t / 12) * Math.PI * 2;
      add(
        sprocket,
        new THREE.BoxGeometry(trackWidth - 0.06, 0.1, 0.12),
        MAT.steel,
        [0, Math.sin(a) * trackR * 0.82, Math.cos(a) * trackR * 0.82],
        [a, 0, 0]
      );
    }
    group.add(sprocket);
    wheels.push({ obj: sprocket, r: trackR * 0.82 });

    /* --- taranglovchi g'ildirak (oldinda) --- */
    const idler = new THREE.Group();
    idler.position.set(tx, trackR, straight / 2);
    add(idler, new THREE.CylinderGeometry(trackR * 0.82, trackR * 0.82, trackWidth - 0.1, 22), MAT.rubber, [0, 0, 0], [0, 0, Math.PI / 2]);
    add(idler, new THREE.CylinderGeometry(trackR * 0.56, trackR * 0.56, trackWidth - 0.04, 16), MAT.armor, [0, 0, 0], [0, 0, Math.PI / 2]);
    add(idler, new THREE.CylinderGeometry(trackR * 0.24, trackR * 0.24, trackWidth, 12), MAT.hub, [0, 0, 0], [0, 0, Math.PI / 2]);
    group.add(idler);
    wheels.push({ obj: idler, r: trackR * 0.82 });

    /* --- 4 tadan tayanch rolik (yuqori shox ostida) --- */
    for (let i = 0; i < rollerCount; i++) {
      const roller = new THREE.Group();
      const z = -straight / 2 + 0.9 + (i * (straight - 1.8)) / (rollerCount - 1);
      roller.position.set(tx, trackR * 2 - 0.11, z);
      add(roller, new THREE.CylinderGeometry(0.13, 0.13, trackWidth - 0.16, 16), MAT.rubber, [0, 0, 0], [0, 0, Math.PI / 2]);
      add(roller, new THREE.CylinderGeometry(0.07, 0.07, trackWidth - 0.04, 10), MAT.steel, [0, 0, 0], [0, 0, Math.PI / 2]);
      group.add(roller);
      wheels.push({ obj: roller, r: 0.13 });
    }

    /* --- tırtıl lentasi: yopiq kontur --- */
    const linksPerMeter = links / trackLen;
    const inst = new THREE.InstancedMesh(
      new THREE.BoxGeometry(trackWidth, 0.075, (trackLen / links) * 0.86),
      MAT.track,
      links
    );
    inst.castShadow = true;
    inst.receiveShadow = true;
    inst.frustumCulled = false;
    const loop = new THREE.Group();
    loop.position.set(tx, trackR, 0);
    loop.add(inst);
    group.add(loop);

    const dummy = new THREE.Object3D();
    const track = { offset: 0 };
    track.update = (dist) => {
      track.offset = (track.offset + dist) % trackLen;
      for (let i = 0; i < links; i++) {
        let s = (i * trackLen) / links + track.offset;
        if (s < 0) s += trackLen;
        if (s >= trackLen) s -= trackLen;
        const p = pointAt(s);
        dummy.position.set(0, p.y, p.z);
        dummy.rotation.set(p.ang, 0, 0);
        dummy.updateMatrix();
        inst.setMatrixAt(i, dummy.matrix);
      }
      inst.instanceMatrix.needsUpdate = true;
    };
    track.update(0);
    void linksPerMeter;

    sides.push({ wheels, track });
  }

  return {
    group,
    /**
     * @param {number} dt    kadr vaqti (s)
     * @param {number} right o'ng tırtıl tezligi (m/s)
     * @param {number} left  chap tırtıl tezligi (m/s)
     */
    update(dt, right = 0, left = 0) {
      const speeds = [right, left]; // sides[0] — +x emas, -x tomon (o'yinda o'ng bort)
      for (let i = 0; i < sides.length; i++) {
        const v = speeds[i] || 0;
        for (const w of sides[i].wheels) w.obj.rotation.x += (v / w.r) * dt;
        sides[i].track.update(-v * dt);
      }
    },
  };
}
