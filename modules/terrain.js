/**
 * Bay Area Hike Sim — Mission Peak Elevation & Heightmap Engine (#2)
 * USGS-calibrated elevation curve (410 ft Stanford Ave lot <-> 2,517 ft Peak Pole),
 * switchback trail spline, Monument Peak fence line, and golden-grass-to-oak palette.
 */

export const LOT_ELEV_FT = 410;
export const SUMMIT_ELEV_FT = 2517;
export const FT_TO_M = 0.3048;

export function missionPeakHeightM(x, z) {
  // Normalized distance from summit (z=0) toward Stanford Ave lot (z=-2200)
  const distFromSummit = Math.sqrt(x * x * 1.15 + Math.pow(z + 0, 2));
  const t = Math.max(0, Math.min(1, distFromSummit / 2200));

  // Steep upper ridge, mid-slope horse ranch bench, gentle lower trailhead
  const ridgeCurve = Math.pow(1 - t, 1.42);
  const bench = Math.sin(t * Math.PI * 2.2) * 14 * (1 - t);
  const micro = Math.sin(x * 0.018) * Math.cos(z * 0.014) * 6.5;

  const elevFt = LOT_ELEV_FT + (SUMMIT_ELEV_FT - LOT_ELEV_FT) * ridgeCurve + bench + micro;
  return Math.max(LOT_ELEV_FT, elevFt) * FT_TO_M;
}

export function trailSplinePoint(u) {
  // u in [0, 1] from Stanford Ave lot (0) to Peak Pole summit (1)
  const clamped = Math.max(0, Math.min(1, u));
  const z = -2200 * (1 - clamped);
  // Classic Mission Peak switchbacks
  const x = Math.sin(clamped * Math.PI * 5.0) * (140 * (1 - clamped * 0.45));
  const y = missionPeakHeightM(x, z);
  return { x, y, z, elevFt: Math.round(y / FT_TO_M) };
}

export function vertexColorForElevation(elevFt) {
  const n = Math.max(0, Math.min(1, (elevFt - LOT_ELEV_FT) / (SUMMIT_ELEV_FT - LOT_ELEV_FT)));
  // Lower oak green -> golden summer grass -> rocky summit crest
  if (n < 0.25) return '#3f6212'; // oak woodland
  if (n < 0.72) return '#ca8a04'; // California golden grass
  return '#78716c'; // rocky ridge / summit scree
}

export function generateHeightmapGrid(size = 32, spanM = 2200) {
  const grid = new Float32Array(size * size);
  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      const x = (col / (size - 1) - 0.5) * spanM;
      const z = -(row / (size - 1)) * spanM;
      grid[row * size + col] = missionPeakHeightM(x, z);
    }
  }
  return { size, spanM, grid };
}
