import { Controls } from './controls.js';
import { createAircraftMesh, PLANE_CATALOG } from './aircraft.js';
import { createTerrain } from './terrain.js';
import { FlightPhysics } from './physics.js';
import { HUD } from './hud.js';
import { NPCManager } from './npc.js';
import { FireTruck } from './firetruck.js';

// Setup Three.js Scene & Renderer
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x99ccff, 0.00012);

const camera = new THREE.PerspectiveCamera(65, window.innerWidth / window.innerHeight, 0.1, 50000);
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
renderer.shadowMap.enabled = true;
document.getElementById('canvas-container').appendChild(renderer.domElement);

// Lights & Atmosphere
const hemiLight = new THREE.HemisphereLight(0xffffff, 0x445566, 0.85);
scene.add(hemiLight);
const sun = new THREE.DirectionalLight(0xfffaee, 1.8);
sun.position.set(2000, 4000, 2000);
sun.castShadow = true;
scene.add(sun);

const skyGeo = new THREE.SphereGeometry(45000, 32, 16);
const skyMat = new THREE.MeshBasicMaterial({ color: 0x629de0, side: THREE.BackSide });
scene.add(new THREE.Mesh(skyGeo, skyMat));

// Terrain, NPCs & Fire Truck
createTerrain(scene);
const npcManager = new NPCManager(scene, 14);
const fireTruck = new FireTruck(scene);

// Active Aircraft Setup
let currentPlaneIndex = 0;
let aircraft = createAircraftMesh(PLANE_CATALOG[currentPlaneIndex]);
scene.add(aircraft);

const controls = new Controls();
const physics = new FlightPhysics(aircraft);
const hud = new HUD();

// Populate 50 Aircraft Dropdown
const planePicker = document.getElementById('plane-picker');
PLANE_CATALOG.forEach((plane, idx) => {
  const opt = document.createElement('option');
  opt.value = idx;
  opt.textContent = `${idx + 1}. [${plane.class}] ${plane.name}`;
  planePicker.appendChild(opt);
});

planePicker.addEventListener('change', (e) => {
  switchAircraft(parseInt(e.target.value, 10));
});

function switchAircraft(index) {
  currentPlaneIndex = index;
  scene.remove(aircraft);
  aircraft = createAircraftMesh(PLANE_CATALOG[currentPlaneIndex]);
  scene.add(aircraft);
  physics.setAircraft(aircraft);
  resetToFlight();
}

// Crash & Fire Particle System
let isCrashMode = false;
let crashLocation = new THREE.Vector3();
let fireIntensity = 0;

const fireCount = 350;
const fireGeo = new THREE.BufferGeometry();
const firePositions = new Float32Array(fireCount * 3);
const fireVelocities = [];

for (let i = 0; i < fireCount; i++) {
  firePositions[i * 3 + 1] = -9999;
  fireVelocities.push(new THREE.Vector3());
}
fireGeo.setAttribute('position', new THREE.BufferAttribute(firePositions, 3));
const fireMat = new THREE.PointsMaterial({
  color: 0xff4500,
  size: 2.5,
  transparent: true,
  opacity: 0.9,
  blending: THREE.AdditiveBlending
});
const fireParticles = new THREE.Points(fireGeo, fireMat);
scene.add(fireParticles);

function triggerCrash(pos) {
  isCrashMode = true;
  crashLocation.copy(pos);
  fireIntensity = 100;

  document.getElementById('crash-banner').classList.remove('hidden');
  document.getElementById('btn-water').classList.remove('hidden');
  document.getElementById('val-mode').innerText = 'ARFF CRASH TENDER';

  fireTruck.spawnAtStation(crashLocation);
}

function resetToFlight() {
  isCrashMode = false;
  fireIntensity = 0;
  fireTruck.active = false;
  fireTruck.mesh.visible = false;

  document.getElementById('crash-banner').classList.add('hidden');
  document.getElementById('btn-water').classList.add('hidden');
  document.getElementById('val-mode').innerText = 'FLIGHT';

  // Clear fire particles
  const posAttr = fireGeo.attributes.position;
  for (let i = 0; i < fireCount; i++) posAttr.setY(i, -9999);
  posAttr.needsUpdate = true;

  physics.reset();
}

// Update Fire VFX
function updateFireParticles(dt) {
  if (fireIntensity <= 0) return;

  const posAttr = fireGeo.attributes.position;
  for (let i = 0; i < fireCount; i++) {
    let py = posAttr.getY(i);
    if (py < -500 || Math.random() < 0.08) {
      // Spawn at wreckage
      const spread = (fireIntensity / 100) * 8.0;
      posAttr.setXYZ(
        i,
        crashLocation.x + (Math.random() - 0.5) * spread,
        crashLocation.y + Math.random() * 2.0,
        crashLocation.z + (Math.random() - 0.5) * spread
      );
      fireVelocities[i].set((Math.random() - 0.5) * 4, 8 + Math.random() * 12, (Math.random() - 0.5) * 4);
    } else {
      let px = posAttr.getX(i) + fireVelocities[i].x * dt;
      py += fireVelocities[i].y * dt;
      let pz = posAttr.getZ(i) + fireVelocities[i].z * dt;
      posAttr.setXYZ(i, px, py, pz);

      if (py > crashLocation.y + 18.0) {
        posAttr.setY(i, -9999);
      }
    }
  }
  posAttr.needsUpdate = true;
}

// Camera Modes
let cameraView = 0;
const clock = new THREE.Clock();

function updateCamera() {
  if (isCrashMode) {
    // Follow fire truck
    const offset = new THREE.Vector3(0, 4.5, 12).applyAxisAngle(new THREE.Vector3(0, 1, 0), fireTruck.heading);
    const targetCamPos = fireTruck.position.clone().add(offset);
    camera.position.lerp(targetCamPos, 0.15);
    camera.lookAt(fireTruck.position.clone().add(new THREE.Vector3(0, 1.8, 0)));
  } else {
    // Aircraft Camera
    if (cameraView === 0) {
      const offset = new THREE.Vector3(0, 3.8, 16).applyQuaternion(aircraft.quaternion);
      camera.position.lerp(aircraft.position.clone().add(offset), 0.18);
      camera.lookAt(aircraft.position.clone().add(new THREE.Vector3(0, 1.0, -10).applyQuaternion(aircraft.quaternion)));
    } else {
      const cockpitPos = aircraft.position.clone().add(new THREE.Vector3(0, 0.85, -1.0).applyQuaternion(aircraft.quaternion));
      camera.position.copy(cockpitPos);
      camera.lookAt(cockpitPos.clone().add(new THREE.Vector3(0, 0, -40).applyQuaternion(aircraft.quaternion)));
    }
  }
}

// Game Loop
function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.1);

  if (controls.camToggle) {
    cameraView = (cameraView + 1) % 2;
    controls.camToggle = false;
  }
  if (controls.resetRequested) {
    resetToFlight();
    controls.resetRequested = false;
  }

  controls.update(dt);
  npcManager.update(dt);

  if (!isCrashMode) {
    physics.update(dt, controls, (pos) => triggerCrash(pos));
    hud.update(physics, controls, aircraft);
  } else {
    // Run Firetruck Rescue Mission
    fireTruck.update(dt, controls, { position: crashLocation, fireIntensity }, (extinguishAmount) => {
      fireIntensity = Math.max(0, fireIntensity - extinguishAmount);
      const fireBar = document.getElementById('fire-bar');
      fireBar.style.width = `${Math.round(fireIntensity)}%`;
      fireBar.innerText = `FIRE: ${Math.round(fireIntensity)}%`;

      if (fireIntensity <= 0) {
        document.getElementById('crash-banner').innerHTML = '<h1>FIRE EXTINGUISHED!</h1><p>Airport safe! Press RESET [R] to take off again.</p>';
      }
    });
    updateFireParticles(dt);
  }

  updateCamera();
  renderer.render(scene, camera);
}

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

animate();
