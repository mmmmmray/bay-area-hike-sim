export type GearEra = 1996 | 2006 | 2016 | 2026;

export type GearCategory =
  | 'pack'
  | 'shelter'
  | 'sleep'
  | 'stove'
  | 'shell'
  | 'organizer'
  | 'base_jump';

export interface GearItem {
  id: string;
  name: string;
  brand: string;
  category: GearCategory;
  era: GearEra;
  weightOz: number;
  volumeLiters: number; // Space it occupies (or capacity if category === 'pack')
  price: number;
  waterproof: boolean;
  warmthRatingF?: number;
  capacityBonusLiters?: number; // For packing cubes / compression sacks
  notes: string;
}

export type FoodSource = 'grocery' | 'rei' | 'dehydrator';

export interface FoodItem {
  id: string;
  name: string;
  source: FoodSource;
  weightOz: number;
  volumeLiters: number;
  calories: number;
  price: number;
  needsHotWater: boolean;
  notes: string;
}

export interface PackedEntry {
  uid: string;
  kind: 'gear' | 'food';
  refId: string;
  name: string;
  weightOz: number;
  volumeLiters: number;
  waterproof: boolean;
  inDryBag: boolean;
  wetness: number; // 0 to 100
}

export interface MushroomSpecies {
  id: string;
  commonName: string;
  scientificName: string;
  edible: boolean;
  rarity: 'common' | 'uncommon' | 'rare';
  habitat: string;
  value: number;
  notes: string;
}

export interface TrailWaypoint {
  id: string;
  name: string;
  mile: number;
  elevationFt: number;
  terrain: string;
  distanceToWaterFt: number;
  onTrailPathOnly: boolean;
  canBaseJump: boolean;
  windExposure: 'low' | 'moderate' | 'high' | 'extreme';
  mushroomSpawns: string[]; // MushroomSpecies IDs
  description: string;
}

export interface TrailData {
  id: string;
  name: string;
  region: string;
  totalMiles: number;
  elevationGainFt: number;
  difficulty: 'Moderate' | 'Strenuous' | 'Challenging';
  unlocked: boolean;
  summary: string;
  waypoints: TrailWaypoint[];
}

export type WeatherCondition = 'Clear' | 'Coastal Fog' | 'Light Rain' | 'Heavy Rain' | 'High Wind';

export interface WeatherState {
  condition: WeatherCondition;
  tempF: number;
  windMph: number;
  windDir: 'W' | 'NW' | 'SW' | 'N';
  rainIntensity: number; // 0 to 1
  visibilityMi: number;
}
