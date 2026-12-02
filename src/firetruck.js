import { getElevation } from './terrain.js';

export class FireTruck {
  constructor(scene) {
    this.scene = scene;
    this.mesh = this.buildTruckMesh();
    this.scene.add(this.mesh);

    this.position = this.mesh.position;
    this.speed = 0;
    this.steer = 0;
    this.heading = 0;
    this.active = false;

    // Water Cannon Particle System
    this.waterCount = 200;
    this.waterGeo = new THREE.BufferGeometry();
    this.waterPositions = new Float32Array(this.waterCount * 3);
    this.waterVelocities = [];

    for (let i = 0; i < this.waterCount; i++) {
      this.waterPositions[i * 3 + 1] = -9999; // start hidden
      this.waterVelocities.push(new THREE.Vector3());
    }

    this.waterGeo.setAttribute('position', new THREE.BufferAttribute(this.waterPositions, 3));
    this.waterMat = new THREE.PointsMaterial({
      color: 0x70d8ff,
      size: 1.4,
      transparent: true,
      opacity: 0.85
    });
    this.waterParticles = new THREE.Points(this.waterGeo, this.waterMat);
    this.scene.add(this.waterParticles);

    this.mesh.visible = false;
  }

  buildTruckMesh() {
    const truck = new THREE.Group();
    // Fire engine yellow-red high visibility finish
    const redMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.3 });
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4 });
    const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x223344, roughness: 0.1, transmission: 0.8, transparent: true });
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.8 });

    // Chassis
    const bodyGeo = new THREE.BoxGeometry(4.2, 2.5, 11);
    const body = new THREE.Mesh(bodyGeo, redMat);
    body.position.y = 2.0;
    truck.add(body);

    // Cab glass
    const cabGeo = new THREE.BoxGeometry(4.0, 1.4, 3.2);
    const cab = new THREE.Mesh(cabGeo, glassMat);
    cab.position.set(0, 2.7, -3.2);
    truck.add(cab);

    // Roof Water Turret
    const turretGeo = new THREE.CylinderGeometry(0.5, 0.6, 0.6, 16);
    const turret = new THREE.Mesh(turretGeo, whiteMat);
    turret.position.set(0, 3.5, -2.5);
    truck.add(turret);

    const nozzleGeo = new THREE.CylinderGeometry(0.12, 0.15, 1.8, 12);
    nozzleGeo.rotateX(Math.PI / 2.6);
    const nozzle = new THREE.Mesh(nozzleGeo, whiteMat);
    nozzle.position.set(0, 3.8, -3.2);
    truck.add(nozzle);

    // Wheels (6x6 heavy tender)
    const wheelGeo = new THREE.CylinderGeometry(0.85, 0.85, 0.7, 16);
    wheelGeo.rotateZ(Math.PI / 2);
    const wheelOffsets = [
      [-2.1, 0.85, -3.2], [2.1, 0.85, -3.2],
      [-2.1, 0.85, 1.2], [2.1, 0.85, 1.2],
      [-2.1, 0.85, 3.6], [2.1, 0.85, 3.6]
    ];
    for (const offset of wheelOffsets) {
      const wheel = new THREE.Mesh(wheelGeo, tireMat);
      wheel.position.set(...offset);
      truck.add(wheel);
    }

    return truck;
  }

  spawnAtStation(crashPos) {
    this.active = true;
    this.mesh.visible = true;
    // Spawn at fire station next to runway
    const spawnX = 65;
    const spawnZ = 80;
    const spawnY = getElevation(spawnX, spawnZ) + 0.1;

    this.position.set(spawnX, spawnY, spawnZ);
    this.speed = 0;
    this.heading = Math.atan2(crashPos.x - spawnX, crashPos.z - spawnZ);
    this.mesh.rotation.y = this.heading;
  }

  update(dt, controls, crashSite, onExtinguish) {
    if (!this.active) return;

    // Fire truck driving controls:
    // W/S or Throttle controls drive speed, A/D or Stick steers
    const forwardInput = (controls.keys['KeyW'] ? 1 : 0) - (controls.keys['KeyS'] ? 1 : 0) || (controls.pitch);
    const steerInput = (controls.keys['KeyA'] ? 1 : 0) - (controls.keys['KeyD'] ? 1 : 0) || (-controls.roll);

    const maxSpeed = 70.0; // km/h
    this.speed = THREE.MathUtils.lerp(this.speed, forwardInput * maxSpeed, 2.5 * dt);
    this.heading += steerInput * (this.speed / maxSpeed) * 2.2 * dt;

    this.position.x += Math.sin(this.heading) * this.speed * dt * 0.5;
    this.position.z += Math.cos(this.heading) * this.speed * dt * 0.5;
    this.position.y = getElevation(this.position.x, this.position.z) + 0.1;

    this.mesh.rotation.y = this.heading;

    // Check if spraying water
    const isSpraying = controls.waterActive || controls.keys['Space'];
    this.updateWaterCannon(dt, isSpraying, crashSite, onExtinguish);
  }

  updateWaterCannon(dt, spraying, crashSite, onExtinguish) {
    const posAttr = this.waterGeo.attributes.position;
    const truckNozzle = this.position.clone().add(new THREE.Vector3(0, 3.8, 0));
    const forward = new THREE.Vector3(Math.sin(this.heading), 0.35, Math.cos(this.heading)).normalize();

    let hittingWreckage = false;

    for (let i = 0; i < this.waterCount; i++) {
      if (spraying && Math.random() < 0.25) {
        // Emit new water particle
        posAttr.setXYZ(i, truckNozzle.x, truckNozzle.y, truckNozzle.z);
        const spread = 0.08;
        this.waterVelocities[i].set(
          forward.x + (Math.random() - 0.5) * spread,
          forward.y + (Math.random() - 0.5) * spread,
          forward.z + (Math.random() - 0.5) * spread
        ).multiplyScalar(95.0 + Math.random() * 20.0);
      } else {
        // Move existing particle
        let px = posAttr.getX(i);
        let py = posAttr.getY(i);
        let pz = posAttr.getZ(i);

        if (py > -500) {
          const vel = this.waterVelocities[i];
          vel.y -= 38.0 * dt; // gravity on water
          px += vel.x * dt;
          py += vel.y * dt;
          pz += vel.z * dt;

          posAttr.setXYZ(i, px, py, pz);

          // Check hit against fire wreckage
          if (crashSite && crashSite.fireIntensity > 0) {
            const distToCrash = Math.hypot(px - crashSite.position.x, pz - crashSite.position.z);
            if (distToCrash < 14 && Math.abs(py - crashSite.position.y) < 10) {
              hittingWreckage = true;
            }
          }

          if (py < getElevation(px, pz)) {
            posAttr.setY(i, -9999);
          }
        }
      }
    }
    posAttr.needsUpdate = true;

    if (hittingWreckage && onExtinguish) {
      onExtinguish(dt * 35.0); // Put out fire
    }
  }
}
