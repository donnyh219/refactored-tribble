import { Controls } from './controls.js';
import { createAircraftMesh, PLANE_CATALOG } from './aircraft.js';
import { createTerrain } from './terrain.js';
import { FlightPhysics } from './physics.js';
import { HUD } from './hud.js';
import { NPCManager } from './npc.js';
import { FireTruck } from './firetruck.js';

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x99ccff, 0.00012);

const camera = new THREE.PerspectiveCamera(
  65,
  window.innerWidth / window.innerHeight,
  0.1,
  50000
);

const renderer = new THREE.WebGLRenderer({
  antialias: true,
  powerPreference: 'high-performance'
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
renderer.shadowMap.enabled = true;
document.getElementById('canvas-container').appendChild(renderer.domElement);

const hemiLight = new THREE.HemisphereLight(0xffffff, 0x445566, 0.85);
scene.add(hemiLight);

const sun = new THREE.DirectionalLight(0xfffaee, 1.8);
sun.position.set(2000, 4000, 2000);
sun.castShadow = true;
scene.add(sun);

const skyGeo = new THREE.SphereGeometry(45000, 32, 16);
const skyMat = new THREE.MeshBasicMaterial({
  color: 0x629de0,
  side: THREE.BackSide
});
scene.add(new THREE.Mesh(skyGeo, skyMat));

createTerrain(scene);

const npcManager = new NPCManager(scene, 14);
const fireTruck = new FireTruck(scene);

let currentPlaneIndex = 0;
let aircraft = createAircraftMesh(PLANE_CATALOG[currentPlaneIndex]);
scene.add(aircraft);

const controls = new Controls();
const physics = new FlightPhysics(aircraft);
const hud = new HUD();

const planePicker = document.getElementById('plane-picker');
PLANE_CATALOG.forEach((plane, idx) => {
  const opt = document.createElement('option');
  opt.value = idx;
  opt.textContent = `${idx + 1}. [${plane.class}] ${plane.name}`;
  planePicker.appendChild(opt);
});

planePicker.addEventListener('change', (event) => {
  switchAircraft(Number(event.target.value));
});

function switchAircraft(index) {
  scene.remove(aircraft);

  currentPlaneIndex = index;
  aircraft = createAircraftMesh(PLANE_CATALOG[currentPlaneIndex]);
  scene.add(aircraft);

  physics.setAircraft(aircraft);
  resetToFlight();
}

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

fireGeo.setAttribute(
  'position',
  new THREE.BufferAttribute(firePositions, 3)
);

const fireMat = new THREE.PointsMaterial({
  color: 0xff4500,
  size: 2.5,
  transparent: true,
  opacity: 0.9,
  blending: THREE.AdditiveBlending,
  depthWrite: false
});

const fireParticles = new THREE.Points(fireGeo, fireMat);
scene.add(fireParticles);

function triggerCrash(position) {
  if (isCrashMode) return;

  isCrashMode = true;
  crashLocation.copy(position);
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

  const positionAttribute = fireGeo.attributes.position;
  for (let i = 0; i < fireCount; i++) {
    positionAttribute.setY(i, -9999);
  }
  positionAttribute.needsUpdate = true;

  physics.reset();
}

function updateFireParticles(dt) {
  if (fireIntensity <= 0) return;

  const positionAttribute = fireGeo.attributes.position;

  for (let i = 0; i < fireCount; i++) {
    let y = positionAttribute.getY(i);

    if (y < -500 || Math.random() < 0.08) {
      const spread = (fireIntensity / 100) * 8;

      positionAttribute.setXYZ(
        i,
        crashLocation.x + (Math.random() - 0.5) * spread,
        crashLocation.y + Math.random() * 2,
        crashLocation.z + (Math.random() - 0.5) * spread
      );

      fireVelocities[i].set(
        (Math.random() - 0.5) * 4,
        8 + Math.random() * 12,
        (Math.random() - 0.5) * 4
      );
    } else {
      positionAttribute.setXYZ(
        i,
        positionAttribute.getX(i) + fireVelocities[i].x * dt,
        y + fireVelocities[i].y * dt,
        positionAttribute.getZ(i) + fireVelocities[i].z * dt
      );

      if (
        positionAttribute.getY(i) >
        crashLocation.y + 18
      ) {
        positionAttribute.setY(i, -9999);
      }
    }
  }

  positionAttribute.needsUpdate = true;
}

let cameraView = 0;
const clock = new THREE.Clock();

function updateCamera() {
  if (isCrashMode) {
    const heading = fireTruck.heading ?? 0;
    const offset = new THREE.Vector3(0, 4.5, 12)
      .applyAxisAngle(new THREE.Vector3(0, 1, 0), heading);

    const targetPosition = fireTruck.position.clone().add(offset);

    camera.position.lerp(targetPosition, 0.15);
    camera.lookAt(
      fireTruck.position.clone()
        .add(new THREE.Vector3(0, 1.8, 0))
    );
  } else if (cameraView === 0) {
    const offset = new THREE.Vector3(0, 3.8, 16)
      .applyQuaternion(aircraft.quaternion);

    camera.position.lerp(
      aircraft.position.clone().add(offset),
      0.18
    );

    camera.lookAt(
      aircraft.position.clone()
        .add(
          new THREE.Vector3(0, 1, -10)
            .applyQuaternion(aircraft.quaternion)
        )
    );
  } else {
    const cockpitPosition = aircraft.position.clone()
      .add(
        new THREE.Vector3(0, 0.85, -1)
          .applyQuaternion(aircraft.quaternion)
      );

    camera.position.copy(cockpitPosition);
    camera.lookAt(
      cockpitPosition.clone()
        .add(
          new THREE.Vector3(0, 0, -40)
            .applyQuaternion(aircraft.quaternion)
        )
    );
  }
}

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
    physics.update(dt, controls, triggerCrash);
    hud.update(physics, controls, aircraft);
  } else {
    fireTruck.update(
      dt,
      controls,
      {
        position: crashLocation,
        fireIntensity
      },
      (extinguishAmount) => {
        fireIntensity = Math.max(
          0,
          fireIntensity - extinguishAmount
        );

        const fireBar = document.getElementById('fire-bar');
        fireBar.style.width = `${Math.round(fireIntensity)}%`;
        fireBar.textContent = `FIRE: ${Math.round(fireIntensity)}%`;

        if (fireIntensity <= 0) {
          document.getElementById('crash-banner').innerHTML =
            '<h1>FIRE EXTINGUISHED!</h1>' +
            '<p>Airport safe! Press RESET [R] to take off again.</p>';
        }
      }
    );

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
