const RUNWAY_HALF_WIDTH = 38;
const RUNWAY_HALF_LENGTH = 1400;

export function getElevation(x, z) {
  const distance = Math.hypot(x, z * 0.1);
  const blend = THREE.MathUtils.clamp(distance / 650, 0, 1);
  const hills =
    Math.sin(x * 0.0003) * Math.cos(z * 0.0003) * 750 +
    Math.sin(x * 0.0012 + 1.5) * Math.cos(z * 0.001 + 0.5) * 280 +
    Math.sin(x * 0.0035) * Math.cos(z * 0.0035) * 60;
  return hills * blend;
}

export function createTerrain(scene) {
  const size = 60000;
  const segments = 180;
  const geometry = new THREE.PlaneGeometry(size, size, segments, segments);
  geometry.rotateX(-Math.PI / 2);

  const positions = geometry.attributes.position;
  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i);
    const z = positions.getZ(i);
    positions.setY(i, getElevation(x, z));
  }
  geometry.computeVertexNormals();

  const terrain = new THREE.Mesh(
    geometry,
    new THREE.MeshStandardMaterial({
      color: 0x426b34,
      roughness: 0.96,
      metalness: 0,
      flatShading: true
    })
  );
  terrain.receiveShadow = true;
  scene.add(terrain);

  const runwayY = getElevation(0, 0) + 0.65;
  const runway = new THREE.Mesh(
    new THREE.PlaneGeometry(RUNWAY_HALF_WIDTH * 2, RUNWAY_HALF_LENGTH * 2),
    new THREE.MeshStandardMaterial({ color: 0x292d30, roughness: 0.88 })
  );
  runway.rotation.x = -Math.PI / 2;
  runway.position.set(0, runwayY, 0);
  runway.receiveShadow = true;
  scene.add(runway);

  const markingMaterial = new THREE.MeshBasicMaterial({ color: 0xf2f2e8 });
  for (let z = -1200; z <= 1200; z += 90) {
    const stripe = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 42), markingMaterial);
    stripe.rotation.x = -Math.PI / 2;
    stripe.position.set(0, runwayY + 0.08, z);
    scene.add(stripe);
  }

  const taxiway = new THREE.Mesh(
    new THREE.PlaneGeometry(36, 2800),
    new THREE.MeshStandardMaterial({ color: 0x3a3d3f, roughness: 0.9 })
  );
  taxiway.rotation.x = -Math.PI / 2;
  taxiway.position.set(110, getElevation(110, 0) + 0.5, 0);
  taxiway.receiveShadow = true;
  scene.add(taxiway);

  addAirportBuildings(scene);
}

function addAirportBuildings(scene) {
  const concrete = new THREE.MeshStandardMaterial({ color: 0xb9c2c2, roughness: 0.75 });
  const glass = new THREE.MeshStandardMaterial({ color: 0x24495b, roughness: 0.25, metalness: 0.2 });

  const terminal = new THREE.Mesh(new THREE.BoxGeometry(70, 16, 260), concrete);
  terminal.position.set(220, 8, 0);
  terminal.castShadow = true;
  terminal.receiveShadow = true;
  scene.add(terminal);

  const towerShaft = new THREE.Mesh(new THREE.CylinderGeometry(5, 7, 75, 16), concrete);
  towerShaft.position.set(190, 37.5, -280);
  towerShaft.castShadow = true;
  scene.add(towerShaft);

  const towerCab = new THREE.Mesh(new THREE.CylinderGeometry(9, 7, 10, 16), glass);
  towerCab.position.set(190, 80, -280);
  scene.add(towerCab);

  const station = new THREE.Mesh(
    new THREE.BoxGeometry(60, 12, 50),
    new THREE.MeshStandardMaterial({ color: 0x8c2927, roughness: 0.8 })
  );
  station.position.set(180, 6, 240);
  station.castShadow = true;
  scene.add(station);
}
