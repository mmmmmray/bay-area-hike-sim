/**
 * Bay Area Hike Sim — Automated QA & Verification Suite (#4)
 * Tests modules (#1 physics, #2 terrain, #6 props, #8 ecosystem),
 * canonical HTML script syntax, and GitHub Pages deploy invariant.
 */

import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  createFlightState,
  stepFlight,
  missionPeakHeightM,
  trailSplinePoint,
  vertexColorForElevation,
  generateHeightmapGrid,
  getMissionPeakLandmarks,
  windsockAngleFromWind,
  createEcosystem,
  stepEcosystem,
  LOT_ELEV_FT,
  SUMMIT_ELEV_FT,
  FT_TO_M
} from '../modules/index.js';

let passed = 0;
function test(name, fn) {
  fn();
  passed++;
  console.log(`  PASS  ${name}`);
}

console.log('Running Bay Area Hike Sim QA Suite...\n');

// #1 Physics tests
test('Physics: dive builds airspeed vs neutral glide', () => {
  const dive = createFlightState();
  const glide = createFlightState();
  for (let i = 0; i < 60; i++) {
    stepFlight(dive, { pitch: -1 }, { terrainHeightAt: missionPeakHeightM });
    stepFlight(glide, { pitch: 0 }, { terrainHeightAt: missionPeakHeightM });
  }
  assert.ok(dive.airspeed > glide.airspeed, `Expected dive (${dive.airspeed}) > glide (${glide.airspeed})`);
});

test('Physics: canopy flare slows descent and enables soft landing', () => {
  const s = createFlightState({ y: 460 * FT_TO_M, canopyOpen: true });
  for (let i = 0; i < 2400 && !s.landed; i++) {
    stepFlight(s, { pitch: 1, deployCanopy: true }, { terrainHeightAt: () => 410 * FT_TO_M });
  }
  assert.equal(s.landed, true, 'Expected glider to land');
  assert.equal(s.softLanding, true, `Expected soft landing, got impact ${s.impactSpeed}`);
});

// #2 Terrain tests
test('Terrain: Mission Peak lot & summit elevations within bounds', () => {
  const lot = trailSplinePoint(0);
  const summit = trailSplinePoint(1);
  assert.ok(lot.elevFt >= LOT_ELEV_FT - 5 && lot.elevFt <= LOT_ELEV_FT + 40, `Unexpected lot elev ${lot.elevFt}`);
  assert.ok(summit.elevFt >= SUMMIT_ELEV_FT - 20 && summit.elevFt <= SUMMIT_ELEV_FT + 25, `Unexpected summit elev ${summit.elevFt}`);
  assert.equal(vertexColorForElevation(450), '#3f6212');
  assert.equal(vertexColorForElevation(1500), '#ca8a04');
  assert.equal(vertexColorForElevation(2450), '#78716c');
});

test('Terrain: heightmap grid builds valid float buffer', () => {
  const hm = generateHeightmapGrid(16, 2200);
  assert.equal(hm.grid.length, 256);
  assert.ok(hm.grid.every(Number.isFinite));
});

// #6 Props tests
test('Props: Mission Peak landmarks & windsock bend physics', () => {
  const landmarks = getMissionPeakLandmarks();
  assert.equal(landmarks.length, 6);
  assert.ok(windsockAngleFromWind(25) < windsockAngleFromWind(5));
});

// #8 Ecosystem tests
test('Ecosystem: hikers stay on trail, hawks circle, cattle react to proximity', () => {
  const eco = createEcosystem();
  const c0 = eco.cattle[0];
  for (let i = 0; i < 30; i++) stepEcosystem(eco, { x: c0.x + 5, z: c0.z + 5 }, 1 / 60);
  assert.equal(c0.state, 'startled', 'Expected cow to startle when buzzed');
  assert.ok(eco.hikers.every(h => h.u >= 0.04 && h.u <= 0.96));
  assert.ok(eco.hawks.every(k => Number.isFinite(k.x) && Number.isFinite(k.z)));
});

// Canonical HTML & Pages deploy invariant tests
test('HTML: canonical bay-area-hike-sim.html inline scripts parse cleanly', () => {
  const html = fs.readFileSync('bay-area-hike-sim.html', 'utf8');
  const scripts = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)]
    .map(m => m[1])
    .filter(s => s.trim().length > 0);
  assert.ok(scripts.length >= 1, 'Expected at least one inline script');
  for (const s of scripts) new Function(s);
});

test('Deploy: .github/workflows/deploy.yml deploys bay-area-hike-sim.html', () => {
  const yml = fs.readFileSync('.github/workflows/deploy.yml', 'utf8');
  assert.ok(yml.includes('bay-area-hike-sim.html'), 'deploy.yml must copy bay-area-hike-sim.html');
  assert.ok(yml.includes('dist/index.html'), 'deploy.yml must output dist/index.html');
});

console.log(`\nALL ${passed} QA CHECKS PASSED ✅`);
