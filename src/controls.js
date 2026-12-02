export class Controls {
  constructor() {
    this.pitch = 0;
    this.roll = 0;
    this.yaw = 0;
    this.throttle = 40;
    this.camToggle = false;
    this.resetRequested = false;
    this.waterActive = false;
    this.keys = {};
    this.initKeyboard();
    this.initTouch();
  }

  initKeyboard() {
    window.addEventListener('keydown', (e) => {
      this.keys[e.code] = true;
      if (e.code === 'KeyV') this.camToggle = true;
      if (e.code === 'KeyR') this.resetRequested = true;
      if (e.code === 'Space') this.waterActive = true;
    });

    window.addEventListener('keyup', (e) => {
      this.keys[e.code] = false;
      if (e.code === 'Space') this.waterActive = false;
    });

    document.getElementById('btn-cam').addEventListener('click', () => { this.camToggle = true; });
    document.getElementById('btn-reset').addEventListener('click', () => { this.resetRequested = true; });

    const btnWater = document.getElementById('btn-water');
    btnWater.addEventListener('mousedown', () => { this.waterActive = true; });
    btnWater.addEventListener('mouseup', () => { this.waterActive = false; });
    btnWater.addEventListener('touchstart', (e) => { e.preventDefault(); this.waterActive = true; });
    btnWater.addEventListener('touchend', (e) => { e.preventDefault(); this.waterActive = false; });
  }

  initTouch() {
    const thrTrack = document.getElementById('throttle-track');
    const thrThumb = document.getElementById('throttle-thumb');

    const handleThrottle = (clientY) => {
      const rect = thrTrack.getBoundingClientRect();
      const clampedY = Math.max(rect.top, Math.min(clientY, rect.bottom));
      const ratio = 1 - (clampedY - rect.top) / rect.height;
      this.throttle = Math.round(ratio * 100);
      thrThumb.style.bottom = `${this.throttle * (rect.height - 28) / 100}px`;
    };

    thrTrack.addEventListener('touchstart', (e) => { e.preventDefault(); handleThrottle(e.touches[0].clientY); });
    thrTrack.addEventListener('touchmove', (e) => { e.preventDefault(); handleThrottle(e.touches[0].clientY); });

    const stickBase = document.getElementById('stick-base');
    const stickKnob = document.getElementById('stick-knob');
    let stickTouchId = null;

    stickBase.addEventListener('touchstart', (e) => {
      e.preventDefault();
      stickTouchId = e.changedTouches[0].identifier;
      this.updateStick(e.changedTouches[0], stickBase, stickKnob);
    });

    stickBase.addEventListener('touchmove', (e) => {
      e.preventDefault();
      for (let i = 0; i < e.changedTouches.length; i++) {
        if (e.changedTouches[i].identifier === stickTouchId) {
          this.updateStick(e.changedTouches[i], stickBase, stickKnob);
        }
      }
    });

    const resetStick = (e) => {
      for (let i = 0; i < e.changedTouches.length; i++) {
        if (e.changedTouches[i].identifier === stickTouchId) {
          stickTouchId = null;
          stickKnob.style.transform = `translate(0px, 0px)`;
          this.pitch = 0;
          this.roll = 0;
        }
      }
    };

    stickBase.addEventListener('touchend', resetStick);
    stickBase.addEventListener('touchcancel', resetStick);
  }

  updateStick(touch, base, knob) {
    const rect = base.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const maxRadius = rect.width / 2;
    let dx = touch.clientX - centerX;
    let dy = touch.clientY - centerY;
    const distance = Math.hypot(dx, dy);

    if (distance > maxRadius) {
      dx = (dx / distance) * maxRadius;
      dy = (dy / distance) * maxRadius;
    }

    knob.style.transform = `translate(${dx}px, ${dy}px)`;
    this.roll = dx / maxRadius;
    this.pitch = -dy / maxRadius;
  }

  update(dt) {
    if (this.keys['ShiftLeft'] || this.keys['ShiftRight']) {
      this.throttle = Math.min(100, this.throttle + 30 * dt);
    }
    if (this.keys['ControlLeft'] || this.keys['ControlRight']) {
      this.throttle = Math.max(0, this.throttle - 30 * dt);
    }

    if (this.keys['KeyW']) this.pitch = -1.0;
    else if (this.keys['KeyS']) this.pitch = 1.0;
    else if (!window.matchMedia('(pointer: coarse)').matches) this.pitch *= 0.85;

    if (this.keys['KeyA']) this.roll = -1.0;
    else if (this.keys['KeyD']) this.roll = 1.0;
    else if (!window.matchMedia('(pointer: coarse)').matches) this.roll *= 0.85;

    if (this.keys['KeyQ']) this.yaw = 1.0;
    else if (this.keys['KeyE']) this.yaw = -1.0;
    else this.yaw = 0;
  }
}
