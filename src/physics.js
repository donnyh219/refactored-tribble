import { getElevation } from './terrain.js';

export class FlightPhysics {
  constructor(aircraft) {
    this.aircraft = aircraft;
    this.speed = 120.0;
    this.pitchRate = 0;
    this.rollRate = 0;
    this.yawRate = 0;
    this.gForce = 1.0;
    this.hasCrashed = false;
    this.planeData = aircraft.userData.planeData || { maxSpeed: 180, agility: 1.0 };
    this.reset();
  }

  setAircraft(aircraft) {
    this.aircraft = aircraft;
    this.planeData = aircraft.userData.planeData || { maxSpeed: 180, agility: 1.0 };
    this.reset();
  }

  reset() {
    this.aircraft.position.set(0, getElevation(0, 0) + 12, 0);
    this.aircraft.quaternion.set(0, 0, 0, 1);
    this.speed = 110.0;
    this.pitchRate = 0;
    this.rollRate = 0;
    this.yawRate = 0;
    this.hasCrashed = false;
  }

  update(dt, controls, onCrashCallback) {
    if (this.hasCrashed) return;

    const agility = this.planeData.agility || 1.0;
    const targetPitchRate = controls.pitch * 1.5 * agility;
    const targetRollRate = controls.roll * 2.6 * agility;
    const targetYawRate = controls.yaw * 0.7 * agility;

    this.pitchRate = THREE.MathUtils.lerp(this.pitchRate, targetPitchRate, 6 * dt);
    this.rollRate = THREE.MathUtils.lerp(this.rollRate, targetRollRate, 7 * dt);
    this.yawRate = THREE.MathUtils.lerp(this.yawRate, targetYawRate, 5 * dt);

    this.aircraft.rotateX(this.pitchRate * dt);
    this.aircraft.rotateZ(-this.rollRate * dt);
    this.aircraft.rotateY(this.yawRate * dt);

    // Thrust & aerodynamic performance
    const maxSpeed = (controls.throttle / 100) * (this.planeData.maxSpeed * 1.8);
    this.speed = THREE.MathUtils.lerp(this.speed, maxSpeed, 0.45 * dt);

    const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(this.aircraft.quaternion);
    const velocity = forward.clone().multiplyScalar(this.speed * dt * 8.5);

    // Lift vs Gravity
    const liftCoeff = Math.min(1.2, this.speed / 65.0);
    const lift = new THREE.Vector3(0, 1, 0)
      .applyQuaternion(this.aircraft.quaternion)
      .multiplyScalar(9.8 * 2.8 * dt * liftCoeff);
    const gravity = new THREE.Vector3(0, -9.8 * 2.8 * dt, 0);

    this.aircraft.position.add(velocity);
    this.aircraft.position.add(lift);
    this.aircraft.position.add(gravity);

    this.gForce = 1.0 + (this.pitchRate * (this.speed / 35.0));

    // Ground check & crash dynamics
    const groundElevation = getElevation(this.aircraft.position.x, this.aircraft.position.z);
    const minAltitude = groundElevation + 2.0;

    if (this.aircraft.position.y <= minAltitude) {
      // Determine if touchdown is smooth on the runway or a violent crash
      const euler = new THREE.Euler().setFromQuaternion(this.aircraft.quaternion, 'YXZ');
      const pitchDeg = Math.abs(euler.x * (180 / Math.PI));
      const rollDeg = Math.abs(euler.z * (180 / Math.PI));
      const isOverRunway = Math.abs(this.aircraft.position.x) < 35 && Math.abs(this.aircraft.position.z) < 1200;

      const isViolentImpact = (!isOverRunway && this.speed > 80) || pitchDeg > 28 || rollDeg > 35 || this.speed > 210;

      if (isViolentImpact) {
        this.hasCrashed = true;
        this.aircraft.position.y = minAltitude;
        if (onCrashCallback) {
          onCrashCallback(this.aircraft.position.clone());
        }
      } else {
        // Safe gear ground roll
        this.aircraft.position.y = minAltitude;
        this.speed *= 0.96;
      }
    }
  }
}
