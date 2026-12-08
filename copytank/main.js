// copytank/main.js — the demo loop: scene, camera, input, one tank.
import * as THREE from 'three';
import { Tank } from './tank.js';

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0d1117);
scene.fog = new THREE.Fog(0x0d1117, 40, 140);

const camera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.1, 400);

scene.add(new THREE.HemisphereLight(0xbcd4ff, 0x20261c, 1.1));
const sun = new THREE.DirectionalLight(0xffe9c4, 2.2);
sun.position.set(18, 26, 10);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
scene.add(sun);

const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(400, 400),
  new THREE.MeshStandardMaterial({ color: 0x243021, roughness: 1 }),
);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);
const grid = new THREE.GridHelper(400, 80, 0x33422c, 0x2a3524);
scene.add(grid);

const tank = new Tank(scene);

// input
const keys = new Set();
addEventListener('keydown', (event) => {
  keys.add(event.code);
  if (event.code === 'Space') event.preventDefault();
});
addEventListener('keyup', (event) => keys.delete(event.code));
let aimX = 0;
let aimY = 0;
addEventListener('mousemove', (event) => {
  aimX = event.movementX || 0;
  aimY = (event.movementY || 0) * -0.02;
});
addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

const clock = new THREE.Clock();
const camOffset = new THREE.Vector3(0, 4.2, -9.5);
const camTarget = new THREE.Vector3();
const camGoal = new THREE.Vector3();

function frame() {
  const dt = Math.min(clock.getDelta(), 0.05);
  const throttle = (keys.has('KeyW') ? 1 : 0) - (keys.has('KeyS') ? 1 : 0);
  const steer = (keys.has('KeyA') ? 1 : 0) - (keys.has('KeyD') ? 1 : 0);

  tank.control({ throttle, steer, aimX, aimY, fire: keys.has('Space') }, dt);
  tank.update(dt);
  aimX = 0;
  aimY = 0;

  // camera: behind the hull, looking slightly ahead of it
  camGoal.copy(camOffset).applyAxisAngle(new THREE.Vector3(0, 1, 0), tank.heading).add(tank.parts.root.position);
  camera.position.lerp(camGoal, 1 - Math.exp(-6 * dt));
  camTarget.copy(tank.parts.root.position).add(new THREE.Vector3(0, 1.6, 0));
  camera.lookAt(camTarget);

  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
frame();
