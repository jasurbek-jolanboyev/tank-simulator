// copytank/tank.js — one playable tank, standalone (three.js only).
// Drive: W/S throttle, A/D steer. Turret: mouse X. Gun: mouse Y. Fire: Space.
// This file is a port of the Claude of Tanks T-84 (Oplot-M) idea: the same hull/turret proportions and roles, built with
// plain three.js primitives so another game can drop it in. See README.md for the original files and how to port them.

import * as THREE from 'three';

export const TANK_SPEC = Object.freeze({
  id: 't84bm_oplot_m',
  name: 'BM Oplot-M',
  nation: 'Ukraine',
  hull: { length: 7.0, width: 3.4, height: 1.15 }, // meters
  turret: { width: 2.5, length: 2.7, height: 0.8 },
  gun: { length: 4.2, radius: 0.09, caliber: 0.125 },
  engine: { maxSpeed: 8.4, reverseSpeed: 3.2, accel: 6.0, brake: 9.0, turnRate: 1.1 }, // m/s, m/s^2, rad/s
  gunLimits: { minPitch: -0.12, maxPitch: 0.28 }, // radians, muzzle up is positive
  fire: { reload: 5.0, shellSpeed: 90 },
  colors: { hull: 0x4d5a3c, turret: 0x55643f, track: 0x1d201b, barrel: 0x3a4232 },
});

function track(width, height, length, color) {
  const group = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(width, height, length),
    new THREE.MeshStandardMaterial({ color, roughness: 0.95, metalness: 0.1 }),
  );
  group.add(body);
  const wheelGeo = new THREE.CylinderGeometry(height * 0.42, height * 0.42, width * 1.04, 14);
  wheelGeo.rotateZ(Math.PI / 2);
  const wheelMat = new THREE.MeshStandardMaterial({ color: 0x2a2f26, roughness: 0.9 });
  const count = 6;
  for (let i = 0; i < count; i += 1) {
    const wheel = new THREE.Mesh(wheelGeo, wheelMat);
    wheel.position.set(0, 0, -length / 2 + (length / count) * (i + 0.5));
    group.add(wheel);
  }
  return group;
}

/** Build the tank's parts. Returns handles the update loop drives. */
export function buildTank(spec = TANK_SPEC) {
  const root = new THREE.Group(); // the whole tank: position + heading
  const { hull, turret, gun, colors } = spec;

  const hullMesh = new THREE.Mesh(
    new THREE.BoxGeometry(hull.width, hull.height, hull.length),
    new THREE.MeshStandardMaterial({ color: colors.hull, roughness: 0.85, metalness: 0.15 }),
  );
  hullMesh.position.y = hull.height / 2 + 0.35;
  root.add(hullMesh);

  // glacis plate: a wedge on the front, so the tank does not read as a plain box
  const glacis = new THREE.Mesh(
    new THREE.BoxGeometry(hull.width * 0.98, 0.16, 1.5),
    new THREE.MeshStandardMaterial({ color: colors.hull, roughness: 0.85 }),
  );
  glacis.rotation.x = -0.42;
  glacis.position.set(0, hull.height + 0.3, hull.length / 2 - 0.7);
  root.add(glacis);

  const trackOffset = hull.width / 2 + 0.2;
  for (const side of [-1, 1]) {
    const unit = track(0.55, 0.95, hull.length * 0.98, colors.track);
    unit.position.set(side * trackOffset, 0.48, 0);
    root.add(unit);
  }

  const turretYaw = new THREE.Group(); // turns on Y
  turretYaw.position.set(0, hull.height + 0.35 + turret.height / 2 - 0.1, -0.2);
  root.add(turretYaw);

  const turretMesh = new THREE.Mesh(
    new THREE.BoxGeometry(turret.width, turret.height, turret.length),
    new THREE.MeshStandardMaterial({ color: colors.turret, roughness: 0.8, metalness: 0.2 }),
  );
  turretMesh.position.y = turret.height / 2;
  turretYaw.add(turretMesh);

  const gunPitch = new THREE.Group(); // turns on X
  gunPitch.position.set(0, turret.height * 0.55, turret.length / 2 - 0.15);
  turretYaw.add(gunPitch);

  const barrel = new THREE.Mesh(
    new THREE.CylinderGeometry(gun.radius, gun.radius * 1.1, gun.length, 14),
    new THREE.MeshStandardMaterial({ color: colors.barrel, roughness: 0.6, metalness: 0.4 }),
  );
  barrel.rotation.x = Math.PI / 2; // the cylinder's Y axis lies along +Z
  barrel.position.z = gun.length / 2;
  gunPitch.add(barrel);

  const muzzle = new THREE.Object3D();
  muzzle.position.z = gun.length;
  gunPitch.add(muzzle);

  const flash = new THREE.Mesh(
    new THREE.SphereGeometry(0.4, 10, 8),
    new THREE.MeshBasicMaterial({ color: 0xffd27a, transparent: true, opacity: 0 }),
  );
  flash.position.copy(muzzle.position);
  gunPitch.add(flash);

  const flashLight = new THREE.PointLight(0xffc46b, 0, 22, 2);
  flashLight.position.copy(muzzle.position);
  gunPitch.add(flashLight);

  return { root, hullMesh, turretYaw, gunPitch, muzzle, flash, flashLight };
}

/** One tank's runtime state and every per-frame rule it needs. */
export class Tank {
  constructor(scene, spec = TANK_SPEC) {
    this.spec = spec;
    this.parts = buildTank(spec);
    scene.add(this.parts.root);
    this.parts.root.position.set(0, 0, 0);
    this.heading = 0; // radians, 0 faces +Z
    this.speed = 0;
    this.turretYaw = 0;
    this.gunPitch = 0;
    this.cooldown = 0;
    this.recoil = 0;
    this.flashTime = 0;
    this.shells = [];
    this.scene = scene;
    this._tmp = new THREE.Vector3();
  }

  /** Keyboard + pointer intent for this frame. */
  control({ throttle = 0, steer = 0, aimX = 0, aimY = 0, fire = false }, dt) {
    const engine = this.spec.engine;
    if (throttle > 0) this.speed = Math.min(this.speed + engine.accel * dt, engine.maxSpeed);
    else if (throttle < 0) this.speed = Math.max(this.speed - engine.accel * dt, -engine.reverseSpeed);
    else this.speed = Math.sign(this.speed) * Math.max(0, Math.abs(this.speed) - engine.brake * dt);

    this.heading -= steer * engine.turnRate * dt * (this.speed >= 0 ? 1 : -1);

    // turret and gun follow the pointer; the gun keeps its limits
    this.turretYaw -= aimX * 1.8 * dt;
    this.gunPitch = THREE.MathUtils.clamp(this.gunPitch + aimY * 1.2 * dt,
      this.spec.gunLimits.minPitch, this.spec.gunLimits.maxPitch);

    if (fire) this.fire();
  }

  fire() {
    if (this.cooldown > 0) return false;
    this.cooldown = this.spec.fire.reload;
    this.recoil = 0.35;
    this.flashTime = 0.07;

    const shell = new THREE.Mesh(
      new THREE.SphereGeometry(0.09, 8, 6),
      new THREE.MeshBasicMaterial({ color: 0xfff0b0 }),
    );
    const direction = new THREE.Vector3(0, 0, 1).applyQuaternion(this.parts.muzzle.getWorldQuaternion(new THREE.Quaternion()));
    this.parts.muzzle.getWorldPosition(shell.position);
    shell.position.addScaledVector(direction, 0.3);
    shell.userData.velocity = direction.multiplyScalar(this.spec.fire.shellSpeed);
    shell.userData.life = 3;
    this.scene.add(shell);
    this.shells.push(shell);
    return true;
  }

  update(dt) {
    const root = this.parts.root;
    root.rotation.y = this.heading;
    this._tmp.set(Math.sin(this.heading), 0, Math.cos(this.heading)).multiplyScalar(this.speed * dt);
    root.position.add(this._tmp);

    this.parts.turretYaw.rotation.y = this.turretYaw;
    this.parts.gunPitch.rotation.x = -this.gunPitch;
    this.parts.gunPitch.position.z = this.spec.turret.length / 2 - 0.15 - this.recoil;
    this.recoil = Math.max(0, this.recoil - dt * 1.6);

    this.cooldown = Math.max(0, this.cooldown - dt);
    this.flashTime = Math.max(0, this.flashTime - dt);
    const on = this.flashTime > 0;
    this.parts.flash.material.opacity = on ? 0.9 : 0;
    this.parts.flash.scale.setScalar(on ? 1 : 0.001);
    this.parts.flashLight.intensity = on ? 40 : 0;

    for (let i = this.shells.length - 1; i >= 0; i -= 1) {
      const shell = this.shells[i];
      shell.position.addScaledVector(shell.userData.velocity, dt);
      shell.userData.velocity.y -= 9.81 * dt;
      shell.userData.life -= dt;
      if (shell.userData.life <= 0 || shell.position.y < 0) {
        this.scene.remove(shell);
        shell.geometry.dispose();
        shell.material.dispose();
        this.shells.splice(i, 1);
      }
    }
  }
}
