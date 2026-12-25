/**
 * Bay Area Hike Sim — 3D Wingsuit & Canopy Aerodynamics Engine (#1)
 * Fixed-timestep energy model: lift/drag polar curves, bank-to-turn roll,
 * stall/recovery, ridge updrafts, and swept terrain collision.
 */

export const GRAVITY = 9.81; // m/s^2
export const FIXED_DT = 1 / 60;

export function createFlightState(overrides = {}) {
  return {
    x: 0,
    y: 2517 * 0.3048, // summit in meters (~767 m)
    z: 0,
    vx: 0,
    vy: 0,
    vz: -12,
    heading: 0, // radians
    pitch: -0.18, // radians (negative = dive)
    bank: 0, // radians
    airspeed: 18, // m/s
    stalled: false,
    canopyOpen: false,
    landed: false,
    thermalLift: 0,
    glideRatio: 2.6,
    flarePower: 1.0,
    windResist: 0.0,
    ...overrides
  };
}

export function stepFlight(state, input = {}, env = {}, dt = FIXED_DT) {
  if (state.landed) return state;

  const windX = (env.windX ?? 0) * Math.max(0.25, 1 - state.windResist);
  const windZ = (env.windZ ?? -2.0) * Math.max(0.25, 1 - state.windResist);
  const thermalUp = env.thermalUp ?? 0;
  const terrainHeightAt = env.terrainHeightAt ?? (() => 410 * 0.3048);

  // Pilot control inputs
  const pitchCmd = Math.max(-1, Math.min(1, input.pitch ?? 0)); // -1 dive, +1 flare
  const bankCmd = Math.max(-1, Math.min(1, input.bank ?? 0));
  if (input.deployCanopy && !state.canopyOpen) {
    state.canopyOpen = true;
    state.stalled = false;
  }

  // Smooth bank & pitch response
  state.bank += (bankCmd * 0.72 - state.bank) * Math.min(1, dt * 6);
  const targetPitch = state.canopyOpen ? -0.12 + pitchCmd * 0.14 : -0.22 + pitchCmd * 0.55;
  state.pitch += (targetPitch - state.pitch) * Math.min(1, dt * 5);

  // Bank-to-turn heading rate
  state.heading += Math.sin(state.bank) * (state.canopyOpen ? 1.15 : 1.55) * dt;

  // Lift / drag polar curve
  const speedSq = Math.max(4, state.airspeed * state.airspeed);
  const cdBase = state.canopyOpen ? 0.16 : 0.048;
  const cdInduced = state.pitch > 0 ? 0.055 * state.pitch : 0.012;
  const drag = (cdBase + cdInduced) * speedSq * 0.024;

  const stallSpeed = state.canopyOpen ? 6.5 : 13.5;
  state.stalled = state.airspeed < stallSpeed && !state.canopyOpen;

  const pitchEnergy = -Math.sin(state.pitch) * GRAVITY * 1.35;
  state.airspeed = Math.max(
    state.canopyOpen ? 5.5 : 9.0,
    Math.min(state.canopyOpen ? 18.0 : 48.0, state.airspeed + (pitchEnergy - drag) * dt)
  );

  // Vertical sink + flare lift + ridge thermals
  const glideSink = state.airspeed / (state.canopyOpen ? 4.2 : state.glideRatio);
  const flareLift = pitchCmd > 0 ? pitchCmd * (state.canopyOpen ? 1.8 : 2.6) * state.flarePower : 0;
  const stallPenalty = state.stalled ? 4.5 : 0;
  state.thermalLift = thermalUp;

  const minSink = thermalUp > 0 ? thermalUp : -0.6;
  state.vy = Math.min(minSink, -glideSink + flareLift + thermalUp - stallPenalty);
  state.vx = Math.sin(state.heading) * state.airspeed + windX;
  state.vz = -Math.cos(state.heading) * state.airspeed + windZ;

  // Swept terrain collision
  const nextX = state.x + state.vx * dt;
  const nextY = state.y + state.vy * dt;
  const nextZ = state.z + state.vz * dt;
  const groundY = terrainHeightAt(nextX, nextZ);

  state.x = nextX;
  state.z = nextZ;
  if (nextY <= groundY) {
    state.y = groundY;
    state.landed = true;
    state.impactSpeed = Math.abs(state.vy);
    state.softLanding = state.impactSpeed <= (state.canopyOpen ? 6.5 : 8.5);
  } else {
    state.y = nextY;
  }

  return state;
}
