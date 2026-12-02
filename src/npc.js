import { createAircraftMesh, PLANE_CATALOG } from './aircraft.js';
import { getElevation } from './terrain.js';

export class NPCManager {
  constructor(scene, count = 12) {
    this.scene = scene;
    this.npcs = [];
    this.initNPCs(count);
  }

  initNPCs(count) {
    for (let i = 0; i < count; i++) {
      const planeData = PLANE_CATALOG[Math.floor(Math.random() * PLANE_CATALOG.length)];
      const mesh = createAircraftMesh(planeData);
      
      const angle = (i / count) * Math.PI * 2;
      const radius = 2500 + Math.random() * 5000;
      const alt = 450 + Math.random() * 800;

      mesh.position.set(Math.cos(angle) * radius, alt, Math.sin(angle) * radius);
      this.scene.add(mesh);

      this.npcs.push({
        mesh,
        speed: (planeData.maxSpeed * 0.6) + Math.random() * 20,
        radius,
        angle,
        targetAlt: alt,
        orbitSpeed: (0.015 + Math.random() * 0.01) * (Math.random() > 0.5 ? 1 : -1)
      });
    }
  }

  update(dt) {
    for (const npc of this.npcs) {
      npc.angle += npc.orbitSpeed * dt * 0.5;
      const x = Math.cos(npc.angle) * npc.radius;
      const z = Math.sin(npc.angle) * npc.radius;
      
      const minAlt = getElevation(x, z) + 150;
      const currentY = Math.max(minAlt, npc.targetAlt);

      // Compute tangent heading for natural aircraft bank & turn
      const nextX = Math.cos(npc.angle + 0.01) * npc.radius;
      const nextZ = Math.sin(npc.angle + 0.01) * npc.radius;
      
      npc.mesh.position.set(x, currentY, z);
      npc.mesh.lookAt(nextX, currentY, nextZ);

      // Bank into turns
      const bankAngle = npc.orbitSpeed > 0 ? -0.28 : 0.28;
      npc.mesh.rotateZ(bankAngle);
    }
  }
}
