export const PLANE_CATALOG = [
  // 1-10: Modern Jet Fighters
  { id: 'f22', name: 'F-22 Raptor', class: 'Fighter', maxSpeed: 190, agility: 1.4, wingspan: 13.5, length: 18.9, color: 0x68707a, wingShape: 'stealth' },
  { id: 'f35', name: 'F-35 Lightning II', class: 'Fighter', maxSpeed: 175, agility: 1.3, wingspan: 10.7, length: 15.6, color: 0x5a636e, wingShape: 'stealth' },
  { id: 'su57', name: 'Su-57 Felon', class: 'Fighter', maxSpeed: 195, agility: 1.45, wingspan: 14.1, length: 19.8, color: 0x475569, wingShape: 'flanker' },
  { id: 'f16', name: 'F-16 Fighting Falcon', class: 'Fighter', maxSpeed: 185, agility: 1.5, wingspan: 9.9, length: 15.0, color: 0x8a9ba8, wingShape: 'delta' },
  { id: 'f15', name: 'F-15 Eagle', class: 'Fighter', maxSpeed: 210, agility: 1.3, wingspan: 13.0, length: 19.4, color: 0x7b8794, wingShape: 'swept' },
  { id: 'su27', name: 'Su-27 Flanker', class: 'Fighter', maxSpeed: 190, agility: 1.35, wingspan: 14.7, length: 21.9, color: 0x38bdf8, wingShape: 'flanker' },
  { id: 'eurofighter', name: 'Eurofighter Typhoon', class: 'Fighter', maxSpeed: 190, agility: 1.5, wingspan: 10.9, length: 15.9, color: 0x94a3b8, wingShape: 'canard-delta' },
  { id: 'rafale', name: 'Dassault Rafale', class: 'Fighter', maxSpeed: 185, agility: 1.52, wingspan: 10.8, length: 15.3, color: 0x64748b, wingShape: 'canard-delta' },
  { id: 'gripen', name: 'JAS 39 Gripen', class: 'Fighter', maxSpeed: 175, agility: 1.55, wingspan: 8.4, length: 14.1, color: 0x475569, wingShape: 'canard-delta' },
  { id: 'mig29', name: 'MiG-29 Fulcrum', class: 'Fighter', maxSpeed: 185, agility: 1.4, wingspan: 11.3, length: 17.3, color: 0x0284c7, wingShape: 'swept' },

  // 11-18: Commercial Airliners
  { id: 'b737', name: 'Boeing 737-800', class: 'Airliner', maxSpeed: 135, agility: 0.65, wingspan: 35.8, length: 39.5, color: 0xf8fafc, wingShape: 'airliner' },
  { id: 'a320', name: 'Airbus A320neo', class: 'Airliner', maxSpeed: 135, agility: 0.68, wingspan: 35.8, length: 37.6, color: 0xffffff, wingShape: 'airliner' },
  { id: 'b777', name: 'Boeing 777-300ER', class: 'Airliner', maxSpeed: 145, agility: 0.5, wingspan: 64.8, length: 73.9, color: 0xe2e8f0, wingShape: 'airliner' },
  { id: 'b787', name: 'Boeing 787 Dreamliner', class: 'Airliner', maxSpeed: 148, agility: 0.55, wingspan: 60.1, length: 56.7, color: 0x0284c7, wingShape: 'airliner' },
  { id: 'a350', name: 'Airbus A350-900', class: 'Airliner', maxSpeed: 148, agility: 0.54, wingspan: 64.7, length: 66.8, color: 0xf1f5f9, wingShape: 'airliner' },
  { id: 'a380', name: 'Airbus A380 Superjumbo', class: 'Airliner', maxSpeed: 140, agility: 0.35, wingspan: 79.7, length: 72.7, color: 0xffffff, wingShape: 'heavy' },
  { id: 'b747', name: 'Boeing 747-8 Intercontinental', class: 'Airliner', maxSpeed: 150, agility: 0.4, wingspan: 68.4, length: 76.3, color: 0xe0e7ff, wingShape: 'heavy' },
  { id: 'concorde', name: 'Concorde SST', class: 'Supersonic Airliner', maxSpeed: 230, agility: 0.75, wingspan: 25.6, length: 61.6, color: 0xf8fafc, wingShape: 'delta' },

  // 19-25: Bombers & Heavy Strike
  { id: 'b2', name: 'B-2 Spirit Stealth Bomber', class: 'Bomber', maxSpeed: 140, agility: 0.45, wingspan: 52.4, length: 21.0, color: 0x1e293b, wingShape: 'flying-wing' },
  { id: 'b52', name: 'B-52 Stratofortress', class: 'Bomber', maxSpeed: 130, agility: 0.3, wingspan: 56.4, length: 48.5, color: 0x334155, wingShape: 'heavy' },
  { id: 'b1b', name: 'B-1B Lancer', class: 'Bomber', maxSpeed: 170, agility: 0.7, wingspan: 41.8, length: 44.5, color: 0x475569, wingShape: 'swept' },
  { id: 'tu160', name: 'Tupolev Tu-160 White Swan', class: 'Bomber', maxSpeed: 180, agility: 0.65, wingspan: 55.7, length: 54.1, color: 0xf8fafc, wingShape: 'swept' },
  { id: 'tu95', name: 'Tupolev Tu-95 Bear', class: 'Bomber', maxSpeed: 125, agility: 0.35, wingspan: 50.1, length: 46.2, color: 0x94a3b8, wingShape: 'swept' },
  { id: 'vulcan', name: 'Avro Vulcan', class: 'Bomber', maxSpeed: 138, agility: 0.55, wingspan: 33.8, length: 29.6, color: 0x3f6212, wingShape: 'delta' },
  { id: 'f117', name: 'F-117 Nighthawk', class: 'Attack', maxSpeed: 145, agility: 0.8, wingspan: 13.2, length: 20.0, color: 0x0f172a, wingShape: 'stealth' },

  // 26-33: General Aviation & Aerobatics
  { id: 'c172', name: 'Cessna 172 Skyhawk', class: 'Trainer', maxSpeed: 95, agility: 0.9, wingspan: 11.0, length: 8.2, color: 0xffffff, wingShape: 'straight' },
  { id: 'extra300', name: 'Extra 300 Aerobatic', class: 'Aerobatic', maxSpeed: 130, agility: 2.1, wingspan: 8.0, length: 6.9, color: 0xef4444, wingShape: 'straight' },
  { id: 'sr22', name: 'Cirrus SR22T', class: 'GA', maxSpeed: 115, agility: 1.0, wingspan: 11.7, length: 7.9, color: 0x0284c7, wingShape: 'straight' },
  { id: 'piper_cub', name: 'Piper J-3 Cub', class: 'Vintage GA', maxSpeed: 75, agility: 0.85, wingspan: 10.7, length: 6.8, color: 0xfacc15, wingShape: 'straight' },
  { id: 'beech18', name: 'Beechcraft Model 18', class: 'GA Twin', maxSpeed: 105, agility: 0.75, wingspan: 14.5, length: 10.4, color: 0x94a3b8, wingShape: 'straight' },
  { id: 'kingair', name: 'Beechcraft King Air 350', class: 'Turboprop', maxSpeed: 135, agility: 0.8, wingspan: 17.6, length: 14.2, color: 0xf8fafc, wingShape: 'straight' },
  { id: 'pc12', name: 'Pilatus PC-12', class: 'Turboprop', maxSpeed: 130, agility: 0.85, wingspan: 16.3, length: 14.4, color: 0x1e3a8a, wingShape: 'straight' },
  { id: 'pitts', name: 'Pitts Special S-2B', class: 'Aerobatic Biplane', maxSpeed: 120, agility: 2.2, wingspan: 6.1, length: 5.7, color: 0xdc2626, wingShape: 'biplane' },

  // 34-42: Historical Warbirds
  { id: 'spitfire', name: 'Supermarine Spitfire Mk IX', class: 'WWII Fighter', maxSpeed: 130, agility: 1.6, wingspan: 11.2, length: 9.1, color: 0x365314, wingShape: 'elliptical' },
  { id: 'p51', name: 'P-51D Mustang', class: 'WWII Fighter', maxSpeed: 135, agility: 1.5, wingspan: 11.3, length: 9.8, color: 0xa1a1aa, wingShape: 'straight' },
  { id: 'bf109', name: 'Messerschmitt Bf 109', class: 'WWII Fighter', maxSpeed: 128, agility: 1.55, wingspan: 9.9, length: 8.9, color: 0x475569, wingShape: 'straight' },
  { id: 'zero', name: 'Mitsubishi A6M Zero', class: 'WWII Fighter', maxSpeed: 122, agility: 1.75, wingspan: 11.0, length: 9.0, color: 0x15803d, wingShape: 'straight' },
  { id: 'corsair', name: 'F4U Corsair', class: 'WWII Fighter', maxSpeed: 135, agility: 1.45, wingspan: 12.5, length: 10.2, color: 0x1e3a8a, wingShape: 'gull' },
  { id: 'f86', name: 'F-86 Sabre', class: 'Early Jet', maxSpeed: 155, agility: 1.4, wingspan: 11.3, length: 11.4, color: 0xd4d4d8, wingShape: 'swept' },
  { id: 'mig15', name: 'Mikoyan MiG-15', class: 'Early Jet', maxSpeed: 155, agility: 1.38, wingspan: 10.1, length: 10.1, color: 0xa1a1aa, wingShape: 'swept' },
  { id: 'me262', name: 'Messerschmitt Me 262', class: 'Early Jet', maxSpeed: 148, agility: 1.25, wingspan: 12.6, length: 10.6, color: 0x334155, wingShape: 'swept' },
  { id: 'sr71', name: 'SR-71 Blackbird', class: 'Reconnaissance', maxSpeed: 250, agility: 0.7, wingspan: 16.9, length: 32.7, color: 0x09090b, wingShape: 'delta' },

  // 43-47: Cargo & Transports
  { id: 'c130', name: 'Lockheed C-130 Hercules', class: 'Cargo', maxSpeed: 120, agility: 0.6, wingspan: 40.4, length: 29.8, color: 0x475569, wingShape: 'straight' },
  { id: 'c17', name: 'Boeing C-17 Globemaster III', class: 'Cargo', maxSpeed: 138, agility: 0.52, wingspan: 51.7, length: 53.0, color: 0x64748b, wingShape: 'swept' },
  { id: 'an225', name: 'Antonov An-225 Mriya', class: 'Super Heavy Cargo', maxSpeed: 130, agility: 0.28, wingspan: 88.4, length: 84.0, color: 0xf8fafc, wingShape: 'heavy' },
  { id: 'c5', name: 'Lockheed C-5 Galaxy', class: 'Heavy Cargo', maxSpeed: 135, agility: 0.32, wingspan: 67.9, length: 75.3, color: 0x334155, wingShape: 'heavy' },
  { id: 'v22', name: 'V-22 Osprey Tiltrotor', class: 'VTOL Cargo', maxSpeed: 125, agility: 0.95, wingspan: 15.5, length: 17.5, color: 0x52525b, wingShape: 'straight' },

  // 48-50: Experimental & Hypersonic
  { id: 'x15', name: 'North American X-15', class: 'Hypersonic Rocket', maxSpeed: 300, agility: 0.8, wingspan: 6.8, length: 15.4, color: 0x18181b, wingShape: 'stub' },
  { id: 'x29', name: 'Grumman X-29 Forward-Swept', class: 'Experimental', maxSpeed: 180, agility: 1.85, wingspan: 8.3, length: 14.7, color: 0xffffff, wingShape: 'forward-swept' },
  { id: 'darkstar', name: 'Hypersonic Darkstar', class: 'Hypersonic Scramjet', maxSpeed: 340, agility: 0.9, wingspan: 18.0, length: 30.0, color: 0x050505, wingShape: 'stealth' }
];

export function createAircraftMesh(planeData) {
  const group = new THREE.Group();
  const scale = 0.5;
  const length = (planeData.length || 15) * scale;
  const span = (planeData.wingspan || 12) * scale;

  const bodyMat = new THREE.MeshStandardMaterial({
    color: planeData.color || 0xcccccc,
    metalness: 0.35,
    roughness: 0.48
  });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.6 });
  const canopyMat = new THREE.MeshStandardMaterial({
    color: 0x173b55,
    metalness: 0.45,
    roughness: 0.2
  });

  // ConeGeometry points along +Y by default; rotate it so the nose points -Z,
  // matching both the flight direction and the chase camera.
  const fuseGeo = new THREE.ConeGeometry(length * 0.08, length, 24);
  fuseGeo.rotateX(-Math.PI / 2);
  const fuselage = new THREE.Mesh(fuseGeo, bodyMat);
  fuselage.castShadow = true;
  fuselage.receiveShadow = true;
  group.add(fuselage);

  const canopyGeo = new THREE.SphereGeometry(length * 0.06, 16, 12);
  canopyGeo.scale(0.8, 0.8, 2.0);
  const canopy = new THREE.Mesh(canopyGeo, canopyMat);
  canopy.position.set(0, length * 0.06, -length * 0.15);
  canopy.castShadow = true;
  group.add(canopy);

  const wingShape = new THREE.Shape();
  const halfSpan = span * 0.5;
  if (planeData.wingShape === 'stealth' || planeData.wingShape === 'canard-delta' || planeData.wingShape === 'delta') {
    wingShape.moveTo(0, length * 0.1);
    wingShape.lineTo(halfSpan, -length * 0.3);
    wingShape.lineTo(halfSpan * 0.9, -length * 0.45);
    wingShape.lineTo(0.5, -length * 0.25);
    wingShape.lineTo(-0.5, -length * 0.25);
    wingShape.lineTo(-halfSpan * 0.9, -length * 0.45);
    wingShape.lineTo(-halfSpan, -length * 0.3);
  } else if (planeData.wingShape === 'forward-swept') {
    wingShape.moveTo(0, -length * 0.2);
    wingShape.lineTo(halfSpan, length * 0.15);
    wingShape.lineTo(halfSpan * 0.8, length * 0.1);
    wingShape.lineTo(0.5, -length * 0.3);
    wingShape.lineTo(-0.5, -length * 0.3);
    wingShape.lineTo(-halfSpan * 0.8, length * 0.1);
    wingShape.lineTo(-halfSpan, length * 0.15);
  } else {
    wingShape.moveTo(0, length * 0.05);
    wingShape.lineTo(halfSpan, -length * 0.15);
    wingShape.lineTo(halfSpan * 0.9, -length * 0.22);
    wingShape.lineTo(0.5, -length * 0.1);
    wingShape.lineTo(-0.5, -length * 0.1);
    wingShape.lineTo(-halfSpan * 0.9, -length * 0.22);
    wingShape.lineTo(-halfSpan, -length * 0.15);
  }
  wingShape.closePath();

  // Shape coordinates use XY. Rotate by -90 degrees so the wings lie in XZ
  // with their upper surface facing +Y and their leading edge toward -Z.
  const wingGeometry = new THREE.ExtrudeGeometry(wingShape, {
    depth: length * 0.025,
    bevelEnabled: false,
    steps: 1
  });
  wingGeometry.rotateX(-Math.PI / 2);
  const wings = new THREE.Mesh(wingGeometry, bodyMat);
  wings.castShadow = true;
  wings.receiveShadow = true;
  group.add(wings);

  // Two-sided fin material keeps the thin vertical tail visible from either side.
  const finMat = bodyMat.clone();
  finMat.side = THREE.DoubleSide;
  const finHeight = length * 0.22;
  const finGeometry = new THREE.BufferGeometry();
  finGeometry.setAttribute('position', new THREE.Float32BufferAttribute([
    0, 0, 0,
    0, finHeight, length * 0.18,
    0, 0, length * 0.22
  ], 3));
  finGeometry.computeVertexNormals();
  const fin = new THREE.Mesh(finGeometry, finMat);
  fin.position.set(0, length * 0.04, length * 0.25);
  fin.castShadow = true;
  group.add(fin);

  // Exhausts point aft (+Z), away from the nose.
  const nozzleGeo = new THREE.CylinderGeometry(length * 0.04, length * 0.045, length * 0.1, 12);
  nozzleGeo.rotateX(-Math.PI / 2);
  const nozzleLeft = new THREE.Mesh(nozzleGeo, darkMat);
  nozzleLeft.position.set(-length * 0.05, 0, length * 0.48);
  const nozzleRight = nozzleLeft.clone();
  nozzleRight.position.x = length * 0.05;
  group.add(nozzleLeft, nozzleRight);

  group.userData = { planeData };
  return group;
}
