/**
 * Bay Area Hike Sim — Mission Peak Environmental Props & Landmarks (#6)
 * Structured definitions for Stanford Ave Gate, Horse Ranch Trough,
 * Peak Pole Monument, Windsock Rig, Monument Peak Fence, and animation states.
 */

import { trailSplinePoint } from './terrain.js';

export const HIKER_ANIM_STATES = [
  'idle',
  'walk',
  'scramble',
  'crouch',
  'launch_dive',
  'wingsuit_glide',
  'flare',
  'celebrate'
];

export function getMissionPeakLandmarks() {
  return [
    { id: 'stanford_gate', name: 'Stanford Ave Gate', u: 0.0, type: 'gate', ...trailSplinePoint(0.0) },
    { id: 'horse_ranch_trough', name: 'Horse Ranch Water Trough', u: 0.38, type: 'water_station', ...trailSplinePoint(0.38) },
    { id: 'fire_road_bend', name: 'Gravel Fire Road Switchback', u: 0.65, type: 'signpost', ...trailSplinePoint(0.65) },
    { id: 'monument_fence', name: 'Monument Peak Fence Line', u: 0.88, type: 'fence', ...trailSplinePoint(0.88) },
    { id: 'peak_pole', name: 'Mission Peak Pole (2,517 ft)', u: 1.0, type: 'summit_monument', ...trailSplinePoint(1.0) },
    { id: 'launch_windsock', name: 'Launch Ridge Windsock', u: 0.98, type: 'windsock', ...trailSplinePoint(0.98) }
  ];
}

export function windsockAngleFromWind(windMph) {
  const clamped = Math.max(0, Math.min(45, windMph));
  // 0 mph = drooping (~70 deg down), 30+ mph = nearly horizontal (~5 deg)
  return 70 - (clamped / 30) * 65;
}
