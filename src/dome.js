import * as THREE from 'three';

/* ================================================================== *
 *  FPV-dron himoya gumbazi (360°)
 *    - yarim shar shaklidagi shisha qobiq
 *    - olti burchakli (hex) to'r — rasmdagi kabi yorug' choklar
 *    - yerga tayangan yorug' halqa
 *  Keyingi bosqichda dronlar shu chegara ichiga kirganda portlatish
 *  mantiqini shu gumbaz radiusiga bog'lash mumkin.
 * ================================================================== */

function hexTexture(size = 1024) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');

  g.clearRect(0, 0, size, size);
  g.strokeStyle = 'rgba(150, 235, 255, 0.5)';
  g.lineWidth = 1.4;
  g.lineJoin = 'round';

  const R = 30; // hex radius, px
  const w = Math.sqrt(3) * R;
  const h = 1.5 * R;

  for (let row = -1; row * h < size + h; row++) {
    for (let col = -1; col * w < size + w; col++) {
      const cx = col * w + (row % 2 ? w / 2 : 0);
      const cy = row * h;
      g.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI / 3) * i - Math.PI / 2;
        const x = cx + R * Math.cos(a);
        const y = cy + R * Math.sin(a);
        if (i === 0) g.moveTo(x, y);
        else g.lineTo(x, y);
      }
      g.closePath();
      g.stroke();
    }
  }

  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(18, 10);
  t.anisotropy = 4;
  return t;
}

export function createDroneDome(radius) {
  const group = new THREE.Group();
  group.name = 'droneDome';

  const geo = new THREE.SphereGeometry(radius, 72, 36, 0, Math.PI * 2, 0, Math.PI / 2);

  // shisha qobiq
  const shell = new THREE.Mesh(
    geo,
    new THREE.MeshPhysicalMaterial({
      color: 0x9fe2ff,
      transparent: true,
      opacity: 0.06,
      roughness: 0.1,
      metalness: 0.0,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  shell.renderOrder = 2;
  group.add(shell);

  // ichki yorug'lik (yorqinroq, yupqa qatlam)
  const glow = new THREE.Mesh(
    new THREE.SphereGeometry(radius * 0.996, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2),
    new THREE.MeshBasicMaterial({
      color: 0x63c8ff,
      transparent: true,
      opacity: 0.03,
      side: THREE.BackSide,
      depthWrite: false,
    })
  );
  glow.renderOrder = 1;
  group.add(glow);

  // hex to'r
  const hex = new THREE.Mesh(
    new THREE.SphereGeometry(radius * 1.002, 72, 36, 0, Math.PI * 2, 0, Math.PI / 2),
    new THREE.MeshBasicMaterial({
      map: hexTexture(),
      transparent: true,
      opacity: 0.55,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  hex.renderOrder = 3;
  group.add(hex);

  // yerdagi chegara halqasi
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(radius * 0.985, radius, 96),
    new THREE.MeshBasicMaterial({
      color: 0x8fe6ff,
      transparent: true,
      opacity: 0.7,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.06;
  ring.renderOrder = 3;
  group.add(ring);

  group.traverse((o) => {
    if (o.isMesh) {
      o.castShadow = false;
      o.receiveShadow = false;
      o.frustumCulled = false;
    }
  });

  return group;
}
