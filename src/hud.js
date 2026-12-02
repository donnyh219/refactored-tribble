import { getElevation } from './terrain.js';

export class HUD {
  constructor() {
    this.elements = {
      mode: document.getElementById('val-mode'),
      type: document.getElementById('val-type'),
      speed: document.getElementById('val-spd'),
      altitude: document.getElementById('val-alt'),
      throttle: document.getElementById('val-thr'),
      pitch: document.getElementById('val-pitch'),
      roll: document.getElementById('val-roll'),
      g: document.getElementById('val-g')
    };
  }

  update(physics, controls, aircraft) {
    const euler = new THREE.Euler().setFromQuaternion(aircraft.quaternion, 'YXZ');
    const plane = aircraft.userData.planeData || {};
    const altitude = aircraft.position.y - getElevation(aircraft.position.x, aircraft.position.z);

    this.setText('type', plane.name || 'Aircraft');
    this.setText('speed', Math.round(physics.speed));
    this.setText('altitude', Math.max(0, Math.round(altitude)));
    this.setText('throttle', Math.round(controls.throttle));
    this.setText('pitch', Math.round(THREE.MathUtils.radToDeg(euler.x)));
    this.setText('roll', Math.round(THREE.MathUtils.radToDeg(euler.z)));
    this.setText('g', Number.isFinite(physics.gForce) ? physics.gForce.toFixed(1) : '1.0');
  }

  setText(key, value) {
    const element = this.elements[key];
    if (element) element.textContent = String(value);
  }
}
