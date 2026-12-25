/**
 * Bay Area Hike Sim — AI Trail Ecosystem & Reactive Wildlife (#8)
 * NPC hikers walking the trail spline, soaring red-tailed hawks circling thermals,
 * and grazing ranch cattle that react when the player flies or hikes nearby.
 */

import { trailSplinePoint } from './terrain.js';

export function createEcosystem(seed = 42) {
  const hikers = [
    { id: 'h1', name: 'Purple Girl', u: 0.22, dir: 1, speed: 0.012, mood: 'encouraging' },
    { id: 'h2', name: 'Trail Runner', u: 0.55, dir: -1, speed: 0.025, mood: 'focused' },
    { id: 'h3', name: 'Bird Photographer', u: 0.78, dir: 1, speed: 0.008, mood: 'excited' }
  ];

  const hawks = [
    { id: 'hawk1', cx: -45, cz: -650, radius: 95, angle: 0.0, altOffset: 85, speed: 0.45 },
    { id: 'hawk2', cx: 60, cz: -1200, radius: 120, angle: 2.1, altOffset: 110, speed: 0.38 }
  ];

  const cattle = [
    { id: 'cow1', x: -120, z: -1380, state: 'grazing', alertTimer: 0 },
    { id: 'cow2', x: -95, z: -1410, state: 'grazing', alertTimer: 0 },
    { id: 'cow3', x: -140, z: -1355, state: 'grazing', alertTimer: 0 }
  ];

  return { seed, hikers, hawks, cattle };
}

export function stepEcosystem(eco, playerPos = { x: 0, z: -2200 }, dt = 1 / 60) {
  // Update hikers along Mission Peak trail spline
  for (const h of eco.hikers) {
    h.u += h.dir * h.speed * dt;
    if (h.u >= 0.96) { h.u = 0.96; h.dir = -1; }
    if (h.u <= 0.04) { h.u = 0.04; h.dir = 1; }
    const pt = trailSplinePoint(h.u);
    h.x = pt.x; h.y = pt.y; h.z = pt.z;
  }

  // Update hawks circling thermals
  for (const k of eco.hawks) {
    k.angle += k.speed * dt;
    k.x = k.cx + Math.cos(k.angle) * k.radius;
    k.z = k.cz + Math.sin(k.angle) * k.radius;
  }

  // Grazing cattle react when player buzzes close
  for (const c of eco.cattle) {
    const dx = playerPos.x - c.x;
    const dz = playerPos.z - c.z;
    const dist = Math.hypot(dx, dz);
    if (dist < 45) {
      c.state = 'startled';
      c.alertTimer = 2.0;
    } else if (c.alertTimer > 0) {
      c.alertTimer = Math.max(0, c.alertTimer - dt);
      if (c.alertTimer === 0) c.state = 'grazing';
    }
  }

  return eco;
}
