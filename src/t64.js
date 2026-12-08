import * as THREE from 'three';
import { buildTank, TANK_SPEC } from '../copytank/tank.js';
import { sideModule } from './tank.js';

/* ================================================================== *
 *  T-64B / "Oplot-M" — copytank papkasidagi tank oyinga qo'shiladi.
 *  T-14 dagi kabi antidron (APS) modullari va dronni aniqlash tizimi
 *  to'liq ishlaydi: apsModules massivi T-14 bilan bir xil tuzilishda.
 * ================================================================== */

export function createT64() {
  const parts = buildTank(TANK_SPEC);
  const group = parts.root;
  const turret = parts.turretYaw;
  const gunPitch = parts.gunPitch;
  const muzzle = parts.muzzle;
  const apsModules = [];

  // --- yon modullar (chap/o'ng) — T-14 dagi kabi 2 qatlam ---
  for (const side of [-1, 1]) {
    for (const z of [1.5, -1.0]) {
      const mod = sideModule();
      mod.position.set(side * 1.9, 1.1, z);
      mod.rotation.y = side * (Math.PI / 2);
      group.add(mod);
      apsModules.push({ group: mod, cylinders: mod.cylinders, side: side < 0 ? 'left' : 'right' });
    }
  }

  // --- old modul (front) ---
  {
    const mod = sideModule();
    mod.position.set(0, 1.1, 3.3);
    mod.rotation.y = 0;
    group.add(mod);
    apsModules.push({ group: mod, cylinders: mod.cylinders, side: 'front' });
  }

  // --- orqa modullar ---
  for (const x of [-0.95, 0.95]) {
    const mod = sideModule();
    mod.position.set(x, 1.1, -3.3);
    mod.rotation.y = Math.PI;
    group.add(mod);
    apsModules.push({ group: mod, cylinders: mod.cylinders, side: x < 0 ? 'left' : 'right' });
  }

  // --- minora ustidagi modullar (tepaga qaragan) ---
  for (const side of [-1, 1]) {
    const mod = sideModule();
    mod.position.set(side * 0.6, 0.9, -0.3);
    mod.rotation.x = -Math.PI / 2;
    mod.scale.setScalar(0.86);
    turret.add(mod);
    apsModules.push({ group: mod, cylinders: mod.cylinders, side: 'top' });
  }

  // --- vizual: bayroq va radar uchun joy (radar null — main.js guarded) ---

  const update = (dt /*, rightSpeed, leftSpeed */) => {
    // harakat main.js tomonidan boshqariladi; bu yerda faqat vizual animatsiya
    if (parts.flash) {
      // flash allaqachon createTank ichida boshqariladi; bu yerda hech narsa
    }
  };

  const recoilNow = () => {
    // copytank da recoil ichki; bu yerda flashni qisqa chaqnash
    if (parts.flash) {
      parts.flash.material.opacity = 0.9;
      parts.flash.scale.setScalar(1);
    }
    if (parts.flashLight) parts.flashLight.intensity = 40;
    setTimeout(() => {
      if (parts.flash) { parts.flash.material.opacity = 0; parts.flash.scale.setScalar(0.001); }
      if (parts.flashLight) parts.flashLight.intensity = 0;
    }, 70);
  };

  const radar = null;
  const eye = new THREE.Vector3(0, 2.3, 0);
  const mark = { half: 1.7, z: -3.5 };

  return { group, turret, gunPitch, muzzle, update, recoilNow, radar, eye, apsModules, mark };
}
