import { useMemo, useState } from 'react';
import {
  Backpack,
  CloudRain,
  Compass,
  DollarSign,
  Droplets,
  Flame,
  Mountain,
  Navigation,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Tent,
  Utensils,
  Wind,
} from 'lucide-react';
import { GEAR_CATALOG } from './data/gear';
import { FOOD_CATALOG } from './data/food';
import { MUSHROOM_CATALOG, TRAILS_DATA } from './data/trails';
import { MISSION_PEAK_SPECIES, type SpeciesGroup } from './data/missionPeakSpecies';
import type {
  FoodSource,
  GearEra,
  PackedEntry,
  WeatherState,
} from './types/game';

type Tab = 'trail' | 'pack' | 'gear' | 'food' | 'guide';

const INITIAL_WEATHER_POOL: WeatherState[] = [
  { condition: 'Clear', tempF: 64, windMph: 8, windDir: 'NW', rainIntensity: 0, visibilityMi: 20 },
  { condition: 'Coastal Fog', tempF: 54, windMph: 14, windDir: 'W', rainIntensity: 0.2, visibilityMi: 1.5 },
  { condition: 'Light Rain', tempF: 51, windMph: 16, windDir: 'SW', rainIntensity: 0.55, visibilityMi: 4 },
  { condition: 'Heavy Rain', tempF: 47, windMph: 24, windDir: 'SW', rainIntensity: 0.9, visibilityMi: 1 },
  { condition: 'High Wind', tempF: 58, windMph: 31, windDir: 'NW', rainIntensity: 0.05, visibilityMi: 15 },
];

export function App() {
  const [tab, setTab] = useState<Tab>('trail');
  const [cash, setCash] = useState(1250);
  const [stamina, setStamina] = useState(100);
  const [selectedTrailId, setSelectedTrailId] = useState('alamere-falls');
  const [waypointIdx, setWaypointIdx] = useState(0);
  const [weather, setWeather] = useState<WeatherState>(INITIAL_WEATHER_POOL[1]);
  const [eraFilter, setEraFilter] = useState<GearEra | 'all'>('all');
  const [foodFilter, setFoodFilter] = useState<FoodSource | 'all'>('all');
  const [speciesFilter, setSpeciesFilter] = useState<SpeciesGroup | 'all'>('all');
  const [spottedSpeciesIds, setSpottedSpeciesIds] = useState<string[]>([]);
  const [mapLayer, setMapLayer] = useState<'topo' | 'sat' | 'relief'>('topo');
  const [log, setLog] = useState<string[]>([
    'Welcome to Bay Area Hike Sim! Pack your bag, check the weather, and hit Alamere Falls or Mission Peak.',
  ]);

  // Starter owned gear: 1996 pack, tent, sleep bag, stove, rain shell
  const [ownedGearIds, setOwnedGearIds] = useState<string[]>([
    'pack-1996-dana',
    'shelter-1996-kelty',
    'sleep-1996-tnf',
    'stove-1996-whisperlite',
    'shell-1996-goretex',
  ]);
  const [equippedPackId, setEquippedPackId] = useState<string>('pack-1996-dana');

  const [packed, setPacked] = useState<PackedEntry[]>([
    {
      uid: 'init-shelter',
      kind: 'gear',
      refId: 'shelter-1996-kelty',
      name: 'Gunnison 2 Dome Tent',
      weightOz: 96,
      volumeLiters: 11,
      waterproof: true,
      inDryBag: false,
      wetness: 0,
    },
    {
      uid: 'init-sleep',
      kind: 'gear',
      refId: 'sleep-1996-tnf',
      name: 'Cat’s Meow 20°F (Synthetic)',
      weightOz: 54,
      volumeLiters: 10,
      waterproof: false,
      inDryBag: false,
      wetness: 0,
    },
    {
      uid: 'init-food',
      kind: 'food',
      refId: 'food-grocery-pb',
      name: 'Sourdough, PB & Honey Pack',
      weightOz: 14,
      volumeLiters: 1.8,
      waterproof: false,
      inDryBag: false,
      wetness: 0,
    },
  ]);

  const [foragedIds, setForagedIds] = useState<string[]>([]);

  const trail = useMemo(
    () => TRAILS_DATA.find((t) => t.id === selectedTrailId) ?? TRAILS_DATA[0],
    [selectedTrailId]
  );
  const waypoint = trail.waypoints[waypointIdx] ?? trail.waypoints[0];
  const equippedPack = useMemo(
    () => GEAR_CATALOG.find((g) => g.id === equippedPackId) ?? GEAR_CATALOG[0],
    [equippedPackId]
  );

  // Realistic pack limits: base pack liters + packing cube/dry bag compression bonus
  const organizerBonusL = useMemo(() => {
    return packed.reduce((sum, entry) => {
      if (entry.kind !== 'gear') return sum;
      const g = GEAR_CATALOG.find((x) => x.id === entry.refId);
      return sum + (g?.capacityBonusLiters ?? 0);
    }, 0);
  }, [packed]);

  const maxPackLiters = equippedPack.volumeLiters + organizerBonusL;
  const usedPackLiters = useMemo(
    () => packed.reduce((sum, e) => sum + e.volumeLiters, 0),
    [packed]
  );
  const totalWeightOz = useMemo(
    () =>
      equippedPack.weightOz + packed.reduce((sum, e) => sum + e.weightOz, 0),
    [equippedPack, packed]
  );
  const totalWeightLbs = (totalWeightOz / 16).toFixed(1);
  const hasDryBagPacked = packed.some((e) => e.refId === 'org-drybag');
  const hasBaseRigPacked = packed.some((e) => e.refId === 'base-jump-kit');
  const volumePct = Math.min(100, Math.round((usedPackLiters / maxPackLiters) * 100));

  function addLog(msg: string) {
    setLog((prev) => [msg, ...prev.slice(0, 29)]);
  }

  function shiftWeather() {
    const next =
      INITIAL_WEATHER_POOL[
        Math.floor(Math.random() * INITIAL_WEATHER_POOL.length)
      ];
    setWeather(next);
    if (next.rainIntensity >= 0.5) {
      setPacked((prev) =>
        prev.map((e) =>
          e.waterproof || e.inDryBag || equippedPack.waterproof
            ? e
            : { ...e, wetness: Math.min(100, e.wetness + Math.round(next.rainIntensity * 35)) }
        )
      );
      addLog(
        `Weather shifted to ${next.condition} (${next.windMph} mph ${next.windDir}). Unprotected non-waterproof gear got damp!`
      );
    } else {
      addLog(`Weather shifted to ${next.condition}, ${next.tempF}°F, wind ${next.windMph} mph ${next.windDir}.`);
    }
  }

  function handleMoveWaypoint(nextIdx: number) {
    if (usedPackLiters > maxPackLiters) {
      addLog('Pack is over volume capacity! Use packing cubes or unpack an item first.');
      return;
    }
    const cost = Math.round(6 + Number(totalWeightLbs) * 0.45 + weather.windMph * 0.12);
    setStamina((s) => Math.max(0, s - cost));
    setWaypointIdx(nextIdx);
    const wp = trail.waypoints[nextIdx];
    addLog(`Hiked to ${wp.name} (mi ${wp.mile}, ${wp.elevationFt} ft). Stamina -${cost}.`);
    shiftWeather();
  }

  function handleForage() {
    if (trail.id === 'mission-peak') {
      const zoneId = waypoint.id as (typeof MISSION_PEAK_SPECIES)[number]['zones'][number];
      const candidates = MISSION_PEAK_SPECIES.filter((s) => s.zones.includes(zoneId));
      if (!candidates.length) {
        addLog('Nothing spotted right here. Keep hiking!');
        return;
      }
      const totalObs = candidates.reduce((sum, s) => sum + s.observations, 0);
      let roll = Math.random() * totalObs;
      let pick = candidates[0];
      for (const s of candidates) {
        roll -= s.observations;
        if (roll <= 0) {
          pick = s;
          break;
        }
      }
      const isNew = !spottedSpeciesIds.includes(pick.id);
      if (isNew) setSpottedSpeciesIds((prev) => [...prev, pick.id]);
      if (pick.group === 'fungi' && pick.edible) {
        setForagedIds((prev) => [...prev, pick.id]);
      }
      if (pick.hazard) {
        addLog(`Spotted ${pick.commonName} (${pick.scientificName}) — ${pick.notes}`);
      } else {
        setCash((c) => c + pick.value);
        addLog(
          `${isNew ? 'NEW! ' : ''}${pick.group === 'fungi' && pick.edible ? 'Foraged' : 'Observed'} ${pick.commonName} (${pick.scientificName}, ${pick.observations} obs) — +$${pick.value}!`
        );
      }
      return;
    }

    if (!waypoint.mushroomSpawns.length) {
      addLog('No mushrooms spotted at this exposed rocky spot.');
      return;
    }
    const pickId =
      waypoint.mushroomSpawns[
        Math.floor(Math.random() * waypoint.mushroomSpawns.length)
      ];
    const mush = MUSHROOM_CATALOG.find((m) => m.id === pickId)!;
    if (!mush.edible) {
      addLog(`Spotted ${mush.commonName} (${mush.scientificName}) — deadly! You left it undisturbed.`);
      return;
    }
    setForagedIds((prev) => [...prev, mush.id]);
    setCash((c) => c + mush.value);
    addLog(`Foraged ${mush.commonName} (${mush.scientificName})! +$${mush.value} foraging credit.`);
  }

  function handleAttemptCamp() {
    if (waypoint.onTrailPathOnly) {
      addLog('Illegal camp spot: cannot pitch a tent directly on the trail path.');
      return;
    }
    if (waypoint.distanceToWaterFt < 200) {
      addLog(
        `Illegal camp spot: only ${waypoint.distanceToWaterFt} ft from water (LNT rule requires 200+ ft).`
      );
      return;
    }
    const hasShelter = packed.some((e) => {
      const g = GEAR_CATALOG.find((x) => x.id === e.refId);
      return g?.category === 'shelter';
    });
    if (!hasShelter) {
      addLog('You need a shelter packed to camp here!');
      return;
    }
    setStamina(100);
    addLog(
      `Camped legally at ${waypoint.name} (${waypoint.distanceToWaterFt} ft from water, off-trail). Stamina restored to 100!`
    );
  }

  function handleBaseJump() {
    if (!waypoint.canBaseJump) {
      addLog('This location is not high/steep enough for a BASE jump.');
      return;
    }
    if (!hasBaseRigPacked) {
      addLog('You need to buy and pack the Squirrel CRUX + Hayduke 260 BASE Rig!');
      return;
    }
    if (weather.windMph > 22) {
      addLog(`Wind is too high (${weather.windMph} mph ${weather.windDir})! Wait for calmer air (< 22 mph).`);
      return;
    }
    setCash((c) => c + 120);
    setWaypointIdx(0);
    addLog(
      `Epic BASE jump from ${waypoint.name} (${waypoint.elevationFt} ft) in ${weather.windMph} mph winds! Safe landing at trailhead. +$120 sponsor bonus!`
    );
  }

  function buyGear(id: string) {
    const item = GEAR_CATALOG.find((g) => g.id === id)!;
    if (ownedGearIds.includes(id)) return;
    if (cash < item.price) {
      addLog(`Not enough cash for ${item.name} ($${item.price}).`);
      return;
    }
    setCash((c) => c - item.price);
    setOwnedGearIds((prev) => [...prev, id]);
    if (item.category === 'pack') {
      setEquippedPackId(id);
      addLog(`Bought & equipped ${item.name} (${item.volumeLiters}L).`);
    } else {
      addLog(`Bought ${item.name} (${item.era}). Pack it in the Pack Manager!`);
    }
  }

  function packGear(id: string) {
    const item = GEAR_CATALOG.find((g) => g.id === id)!;
    if (item.category === 'pack') {
      setEquippedPackId(id);
      addLog(`Switched equipped pack to ${item.name} (${item.volumeLiters}L).`);
      return;
    }
    setPacked((prev) => [
      ...prev,
      {
        uid: `${id}-${Date.now()}`,
        kind: 'gear',
        refId: id,
        name: item.name,
        weightOz: item.weightOz,
        volumeLiters: item.volumeLiters,
        waterproof: item.waterproof,
        inDryBag: false,
        wetness: 0,
      },
    ]);
    addLog(`Packed ${item.name} (+${item.volumeLiters}L).`);
  }

  function buyAndPackFood(id: string) {
    const food = FOOD_CATALOG.find((f) => f.id === id)!;
    if (cash < food.price) {
      addLog(`Not enough cash for ${food.name} ($${food.price}).`);
      return;
    }
    setCash((c) => c - food.price);
    setPacked((prev) => [
      ...prev,
      {
        uid: `${id}-${Date.now()}`,
        kind: 'food',
        refId: id,
        name: food.name,
        weightOz: food.weightOz,
        volumeLiters: food.volumeLiters,
        waterproof: false,
        inDryBag: false,
        wetness: 0,
      },
    ]);
    addLog(`Added ${food.name} (${food.source.toUpperCase()}) to pack.`);
  }

  function toggleDryBag(uid: string) {
    if (!hasDryBagPacked) {
      addLog('Pack the Sea to Summit Dry Bag first to protect items from rain!');
      return;
    }
    setPacked((prev) =>
      prev.map((e) => (e.uid === uid ? { ...e, inDryBag: !e.inDryBag } : e))
    );
  }

  function removePacked(uid: string) {
    setPacked((prev) => prev.filter((e) => e.uid !== uid));
  }

  const maxElev = Math.max(...trail.waypoints.map((w) => w.elevationFt), 100);

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <h1>Bay Area Hike Sim</h1>
          <p>Top 10 SF Trails • 4 Gear Eras • Foraging • LNT Camp • BASE Jump</p>
        </div>
        <div className="stats">
          <span className="stat-pill"><DollarSign size={14} /> ${cash}</span>
          <span className="stat-pill"><Flame size={14} /> Stamina {stamina}%</span>
          <span className="stat-pill"><Backpack size={14} /> {totalWeightLbs} lbs</span>
          <span className="stat-pill">
            <CloudRain size={14} /> {weather.condition} • {weather.windMph} mph {weather.windDir}
          </span>
        </div>
      </header>

      <nav className="tabs">
        <button className={`tab-btn ${tab === 'trail' ? 'active' : ''}`} onClick={() => setTab('trail')}>
          <Compass size={16} /> Trailhead & Map
        </button>
        <button className={`tab-btn ${tab === 'pack' ? 'active' : ''}`} onClick={() => setTab('pack')}>
          <Backpack size={16} /> Pack Manager ({usedPackLiters.toFixed(1)}/{maxPackLiters}L)
        </button>
        <button className={`tab-btn ${tab === 'gear' ? 'active' : ''}`} onClick={() => setTab('gear')}>
          <ShoppingBag size={16} /> Gear Shop (1996–2026)
        </button>
        <button className={`tab-btn ${tab === 'food' ? 'active' : ''}`} onClick={() => setTab('food')}>
          <Utensils size={16} /> Food Prep
        </button>
        <button className={`tab-btn ${tab === 'guide' ? 'active' : ''}`} onClick={() => setTab('guide')}>
          <Sparkles size={16} /> Field Guide ({spottedSpeciesIds.length}/{MISSION_PEAK_SPECIES.length})
        </button>
      </nav>

      {tab === 'trail' && (
        <div className="grid-2">
          <div>
            <div className="card">
              <h2><Mountain size={18} /> {trail.name} — {waypoint.name}</h2>
              <p className="muted">{waypoint.description}</p>
              <div className="row" style={{ margin: '10px 0' }}>
                <span className="badge sky">Mile {waypoint.mile} / {trail.totalMiles}</span>
                <span className="badge green">{waypoint.elevationFt} ft elev</span>
                <span className="badge">
                  <Droplets size={12} /> {waypoint.distanceToWaterFt} ft to water
                </span>
                <span className={`badge ${waypoint.windExposure === 'extreme' || waypoint.windExposure === 'high' ? 'amber' : ''}`}>
                  <Wind size={12} /> Wind exposure: {waypoint.windExposure}
                </span>
                {waypoint.canBaseJump && <span className="badge sky">BASE Jump Cliff</span>}
              </div>

              {/* Simple SVG Elevation Profile */}
              <svg viewBox="0 0 500 130" style={{ width: '100%', background: '#0c130f', borderRadius: 10, border: '1px solid var(--border)', marginBottom: 12 }}>
                <polyline
                  fill="none"
                  stroke="#4ade80"
                  strokeWidth="3"
                  points={trail.waypoints
                    .map((w, i) => {
                      const x = 40 + (i / Math.max(1, trail.waypoints.length - 1)) * 420;
                      const y = 108 - (w.elevationFt / maxElev) * 82;
                      return `${x},${y}`;
                    })
                    .join(' ')}
                />
                {trail.waypoints.map((w, i) => {
                  const x = 40 + (i / Math.max(1, trail.waypoints.length - 1)) * 420;
                  const y = 108 - (w.elevationFt / maxElev) * 82;
                  const active = i === waypointIdx;
                  return (
                    <g key={w.id} onClick={() => handleMoveWaypoint(i)} style={{ cursor: 'pointer' }}>
                      <circle cx={x} cy={y} r={active ? 8 : 5} fill={active ? '#38bdf8' : '#4ade80'} />
                      <text x={x} y={y - 12} textAnchor="middle" fill="#eef6f0" fontSize="10">
                        {w.elevationFt}ft
                      </text>
                      <text x={x} y={124} textAnchor="middle" fill="#98b3a2" fontSize="9">
                        mi {w.mile}
                      </text>
                    </g>
                  );
                })}
              </svg>

              <div className="row">
                <button
                  className="btn"
                  disabled={waypointIdx === 0}
                  onClick={() => handleMoveWaypoint(waypointIdx - 1)}
                >
                  ← Previous Spot
                </button>
                <button
                  className="btn btn-primary"
                  disabled={waypointIdx >= trail.waypoints.length - 1}
                  onClick={() => handleMoveWaypoint(waypointIdx + 1)}
                >
                  Hike Forward →
                </button>
                <button className="btn" onClick={handleForage}>
                  <Sparkles size={14} /> Forage Mushrooms
                </button>
                <button className="btn" onClick={handleAttemptCamp}>
                  <Tent size={14} /> Set Camp (LNT)
                </button>
                <button className="btn btn-sky" onClick={handleBaseJump}>
                  <Navigation size={14} /> BASE Jump
                </button>
              </div>
            </div>

            <div className="card">
              <h3>Top 10 SF Bay Area Trails</h3>
              <div className="trail-list">
                {TRAILS_DATA.map((t) => (
                  <button
                    key={t.id}
                    className={`trail-item ${t.id === selectedTrailId ? 'active' : ''} ${!t.unlocked ? 'locked' : ''}`}
                    disabled={!t.unlocked}
                    onClick={() => {
                      setSelectedTrailId(t.id);
                      setWaypointIdx(0);
                      addLog(`Selected trail: ${t.name} (${t.region}).`);
                    }}
                  >
                    <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>{t.name}</div>
                    <div className="muted" style={{ fontSize: '0.76rem' }}>
                      {t.region} • {t.totalMiles} mi • {t.elevationGainFt} ft gain
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <div className="card">
              <h3><CloudRain size={16} /> Live Weather & Wind</h3>
              <div className="row" style={{ marginBottom: 8 }}>
                <span className="badge sky">{weather.condition}</span>
                <span className="badge">{weather.tempF}°F</span>
                <span className="badge amber">{weather.windMph} mph {weather.windDir}</span>
                <span className="badge">Vis {weather.visibilityMi} mi</span>
              </div>
              <p className="muted">
                BASE jumping requires calm winds (&le; 22 mph). Rain dampens unprotected gear not inside a Dry Bag.
              </p>
              <button className="btn" onClick={shiftWeather}>Simulate Next Weather Front</button>
            </div>

            <div className="card">
              <h3>Expedition Log</h3>
              <div className="log-box">
                {log.map((entry, idx) => (
                  <div key={idx} className="log-entry">{entry}</div>
                ))}
              </div>
              <p className="muted" style={{ marginTop: 8 }}>
                Mushrooms foraged this trip: {foragedIds.length}
              </p>
            </div>

            {trail.id === 'mission-peak' && (
              <div className="card">
                <div className="row" style={{ justifyContent: 'space-between', marginBottom: 8 }}>
                  <h3 style={{ margin: 0 }}>Mission Peak Map</h3>
                  <div className="row" style={{ gap: 4 }}>
                    {(['topo', 'sat', 'relief'] as const).map((layer) => (
                      <button
                        key={layer}
                        className={`btn ${mapLayer === layer ? 'btn-primary' : ''}`}
                        style={{ padding: '4px 8px', fontSize: '0.74rem' }}
                        onClick={() => setMapLayer(layer)}
                      >
                        {layer === 'topo' ? 'Topo' : layer === 'sat' ? 'Satellite' : 'Relief'}
                      </button>
                    ))}
                  </div>
                </div>
                <div style={{ borderRadius: 10, overflow: 'hidden', border: '1px solid var(--border)', height: 260, background: '#0c130f' }}>
                  <img
                    src={`${import.meta.env.BASE_URL}maps/mission-peak-${mapLayer}.png`}
                    alt={`Mission Peak ${mapLayer} terrain map`}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 46%' }}
                  />
                </div>
                <p className="muted" style={{ marginTop: 6, marginBottom: 0 }}>
                  {waypoint.name} • mi {waypoint.mile} • {waypoint.elevationFt} ft ({waypoint.terrain})
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {tab === 'pack' && (
        <div className="grid-2">
          <div className="card">
            <h2><Backpack size={18} /> {equippedPack.name} ({equippedPack.era})</h2>
            <p className="muted">
              Base capacity: {equippedPack.volumeLiters}L + Organizers: +{organizerBonusL}L ={' '}
              <strong>{maxPackLiters}L total</strong> • Pack waterproof: {equippedPack.waterproof ? 'Yes' : 'No'}
            </p>
            <div className="progress-bar">
              <div
                className={`progress-fill ${volumePct >= 100 ? 'over' : volumePct > 80 ? 'warn' : ''}`}
                style={{ width: `${volumePct}%` }}
              />
            </div>
            <div className="muted" style={{ marginBottom: 12 }}>
              Used: {usedPackLiters.toFixed(1)}L / {maxPackLiters}L • Total Weight: {totalWeightLbs} lbs
            </div>

            {packed.map((entry) => (
              <div key={entry.uid} className="item-card" style={{ marginBottom: 8 }}>
                <div className="row" style={{ justifyContent: 'space-between' }}>
                  <strong>{entry.name}</strong>
                  <span className="muted">{entry.weightOz} oz • {entry.volumeLiters}L</span>
                </div>
                <div className="row">
                  {entry.waterproof && <span className="badge green">Waterproof</span>}
                  {entry.inDryBag && <span className="badge sky"><ShieldCheck size={11} /> In Dry Bag</span>}
                  {entry.wetness > 0 && <span className="badge red">Wet {entry.wetness}%</span>}
                  <button className="btn" onClick={() => toggleDryBag(entry.uid)}>
                    {entry.inDryBag ? 'Remove from Dry Bag' : 'Put in Dry Bag'}
                  </button>
                  <button className="btn btn-danger" onClick={() => removePacked(entry.uid)}>Unpack</button>
                </div>
              </div>
            ))}
          </div>

          <div className="card">
            <h3>Owned Gear (Click to Pack / Equip)</h3>
            {ownedGearIds.map((gid) => {
              const g = GEAR_CATALOG.find((x) => x.id === gid)!;
              return (
                <div key={gid} className="item-card" style={{ marginBottom: 8 }}>
                  <div className="row" style={{ justifyContent: 'space-between' }}>
                    <strong>{g.name}</strong>
                    <span className="badge">{g.era}</span>
                  </div>
                  <div className="muted">{g.brand} • {g.weightOz} oz • {g.volumeLiters}L</div>
                  <button className="btn btn-primary" onClick={() => packGear(gid)}>
                    {g.category === 'pack' ? (equippedPackId === gid ? 'Equipped' : 'Equip Pack') : 'Pack Item'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'gear' && (
        <div className="card">
          <div className="row" style={{ justifyContent: 'space-between', marginBottom: 12 }}>
            <h2><ShoppingBag size={18} /> Real-Life Gear Shop (1996, 2006, 2016, 2026)</h2>
            <div className="row">
              {(['all', 1996, 2006, 2016, 2026] as const).map((era) => (
                <button
                  key={era}
                  className={`btn ${eraFilter === era ? 'btn-primary' : ''}`}
                  onClick={() => setEraFilter(era)}
                >
                  {era === 'all' ? 'All Eras' : era}
                </button>
              ))}
            </div>
          </div>

          <div className="item-grid">
            {GEAR_CATALOG.filter((g) => eraFilter === 'all' || g.era === eraFilter).map((g) => {
              const owned = ownedGearIds.includes(g.id);
              return (
                <div key={g.id} className="item-card">
                  <div>
                    <div className="row" style={{ justifyContent: 'space-between' }}>
                      <span className="badge amber">{g.era}</span>
                      <span className="badge">{g.category.replace('_', ' ')}</span>
                    </div>
                    <h3 style={{ marginTop: 8 }}>{g.name}</h3>
                    <div className="muted">{g.brand}</div>
                    <p className="muted">{g.notes}</p>
                    <div className="row">
                      <span className="badge">{g.weightOz} oz</span>
                      <span className="badge">{g.volumeLiters}L</span>
                      {g.waterproof && <span className="badge green">Waterproof</span>}
                      {g.capacityBonusLiters && <span className="badge sky">+{g.capacityBonusLiters}L Bonus</span>}
                    </div>
                  </div>
                  <button
                    className={`btn ${owned ? '' : 'btn-primary'}`}
                    disabled={owned}
                    onClick={() => buyGear(g.id)}
                  >
                    {owned ? 'Owned' : `Buy — $${g.price}`}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'food' && (
        <div className="card">
          <div className="row" style={{ justifyContent: 'space-between', marginBottom: 12 }}>
            <h2><Utensils size={18} /> Food Prep & Meal Sources</h2>
            <div className="row">
              {(['all', 'grocery', 'rei', 'dehydrator'] as const).map((src) => (
                <button
                  key={src}
                  className={`btn ${foodFilter === src ? 'btn-primary' : ''}`}
                  onClick={() => setFoodFilter(src)}
                >
                  {src === 'all' ? 'All Sources' : src.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div className="item-grid">
            {FOOD_CATALOG.filter((f) => foodFilter === 'all' || f.source === foodFilter).map((f) => (
              <div key={f.id} className="item-card">
                <div>
                  <div className="row" style={{ justifyContent: 'space-between' }}>
                    <span className="badge green">{f.source.toUpperCase()}</span>
                    <span className="badge">{f.calories} kcal</span>
                  </div>
                  <h3 style={{ marginTop: 8 }}>{f.name}</h3>
                  <p className="muted">{f.notes}</p>
                  <div className="row">
                    <span className="badge">{f.weightOz} oz</span>
                    <span className="badge">{f.volumeLiters}L</span>
                    {f.needsHotWater && <span className="badge amber">Needs Stove</span>}
                  </div>
                </div>
                <button className="btn btn-primary" onClick={() => buyAndPackFood(f.id)}>
                  Buy & Pack — ${f.price}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'guide' && (
        <div className="card">
          <div className="row" style={{ justifyContent: 'space-between', marginBottom: 12 }}>
            <h2><Sparkles size={18} /> Mission Peak Field Guide ({spottedSpeciesIds.length}/{MISSION_PEAK_SPECIES.length} Spotted)</h2>
            <div className="row">
              {(['all', 'fungi', 'lichen', 'bird', 'mammal', 'reptile', 'insect', 'plant'] as const).map((grp) => (
                <button
                  key={grp}
                  className={`btn ${speciesFilter === grp ? 'btn-primary' : ''}`}
                  onClick={() => setSpeciesFilter(grp)}
                >
                  {grp === 'all' ? 'All (72)' : grp.charAt(0).toUpperCase() + grp.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="item-grid">
            {MISSION_PEAK_SPECIES.filter((s) => speciesFilter === 'all' || s.group === speciesFilter).map((s) => {
              const found = spottedSpeciesIds.includes(s.id);
              return (
                <div key={s.id} className="item-card" style={{ opacity: found ? 1 : 0.82 }}>
                  <div>
                    <div className="row" style={{ justifyContent: 'space-between' }}>
                      <span className="badge">{s.group}</span>
                      <span className="badge sky">{s.observations} obs</span>
                    </div>
                    <h3 style={{ marginTop: 8 }}>{s.commonName}</h3>
                    <div className="muted" style={{ fontStyle: 'italic' }}>{s.scientificName}</div>
                    <p className="muted">{s.notes}</p>
                    <div className="row">
                      {found && <span className="badge green">Spotted!</span>}
                      {s.edible && <span className="badge green">Edible</span>}
                      {s.hazard && <span className="badge red">Hazard</span>}
                      <span className="badge">Zones: {s.zones.join(', ')}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
