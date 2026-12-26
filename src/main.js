import * as THREE from 'three';
import { PointerLockControls } from 'three/addons/controls/PointerLockControls.js';

// === CONFIG ===
const MOVE_SPEED = 8;
const LOOK_SPEED = 0.002;

// === SCENE SETUP ===
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x111111);
scene.fog = new THREE.Fog(0x111111, 1, 40);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 1.6, 5);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.getElementById('game-container').appendChild(renderer.domElement);

// === LIGHTS ===
const ambient = new THREE.AmbientLight(0x333333);
scene.add(ambient);

const pointLight = new THREE.PointLight(0xff4400, 1.5, 20);
pointLight.position.set(0, 3, 0);
scene.add(pointLight);

// === FLOOR ===
const floorGeo = new THREE.PlaneGeometry(50, 50);
const floorMat = new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.8 });
const floor = new THREE.Mesh(floorGeo, floorMat);
floor.rotation.x = -Math.PI / 2;
scene.add(floor);

// === WALLS (simple room) ===
function createWall(x, z, w, d) {
  const geo = new THREE.BoxGeometry(w, 4, d);
  const mat = new THREE.MeshStandardMaterial({ color: 0x444444 });
  const wall = new THREE.Mesh(geo, mat);
  wall.position.set(x, 2, z);
  scene.add(wall);
  return wall;
}

createWall(0, -15, 30, 1);  // back
createWall(0, 15, 30, 1);   // front
createWall(-15, 0, 1, 30);  // left
createWall(15, 0, 1, 30);   // right

// === ENEMY (simple red cube for now) ===
const enemyGeo = new THREE.BoxGeometry(1, 2, 1);
const enemyMat = new THREE.MeshStandardMaterial({ color: 0xff0000 });
const enemy = new THREE.Mesh(enemyGeo, enemyMat);
enemy.position.set(5, 1, -5);
scene.add(enemy);

// === CONTROLS ===
const controls = new PointerLockControls(camera, document.body);

const keys = {};
document.addEventListener('keydown', (e) => keys[e.code] = true);
document.addEventListener('keyup', (e) => keys[e.code] = false);

// === UI ===
const startScreen = document.getElementById('start-screen');
const startBtn = document.getElementById('start-btn');
const hud = document.getElementById('hud');
const crosshair = document.getElementById('crosshair');

startBtn.addEventListener('click', () => {
  controls.lock();
});

controls.addEventListener('lock', () => {
  startScreen.style.display = 'none';
  hud.style.display = 'block';
  crosshair.style.display = 'block';
});

controls.addEventListener('unlock', () => {
  startScreen.style.display = 'flex';
  hud.style.display = 'none';
  crosshair.style.display = 'none';
});

// === GAME LOOP ===
const clock = new THREE.Clock();
let health = 100;
let ammo = 50;

function updatePlayer(delta) {
  if (!controls.isLocked) return;

  const velocity = new THREE.Vector3();
  const direction = new THREE.Vector3();

  direction.z = Number(keys['KeyW']) - Number(keys['KeyS']);
  direction.x = Number(keys['KeyD']) - Number(keys['KeyA']);
  direction.normalize();

  if (keys['KeyW'] || keys['KeyS']) velocity.z -= direction.z * MOVE_SPEED * delta;
  if (keys['KeyA'] || keys['KeyD']) velocity.x -= direction.x * MOVE_SPEED * delta;

  controls.moveRight(-velocity.x);
  controls.moveForward(-velocity.z);

  // Keep player above floor
  camera.position.y = 1.6;
}

function animate() {
  requestAnimationFrame(animate);
  const delta = clock.getDelta();

  updatePlayer(delta);

  // Simple enemy bob
  enemy.position.y = 1 + Math.sin(Date.now() * 0.003) * 0.2;
  enemy.rotation.y += delta;

  renderer.render(scene, camera);
}

animate();

// === RESIZE ===
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

console.log('Doom 3D — prêt à jouer !');
