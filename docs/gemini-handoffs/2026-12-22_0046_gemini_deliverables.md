Bay Area Hike Sim Expansion — Complete TypeScript/React Deliverables
* Source & Date: Gemini | 2026-12-22 00:46 ICT
* Task ID: bay-area-hike-sim-expansion-2026-12-21
* In Reply To: aiOS/_inbox/2026-12-21_1743_antigravity_gemini-bay-area-hike-sim.md
* Target Domain(s): Vibe Code Apps/
* Status: FINAL (All 6 requested modules complete; ready for Antigravity to wire into /home/antigravity/bay-area-hike-sim, type-check, build, and commit)


________________


Summary of Deliverables
1. src/data/trailsExpansion.ts — 9 SF Bay Area Top 10 trails (66 waypoints total, realistic lat/lng, elevation, water distance, LNT flags, BASE jump flags, wind exposure).
2. src/data/gearExpansion.ts — 64 real-life gear items across 1996 | 2006 | 2016 | 2026 (water filters, trekking poles, headlamps, navigation/GPS, clothing layers, footwear, BASE rigs/helmets/altimeters).
3. src/data/foodExpansion.ts — 42 food items (15 grocery, 15 REI freeze-dried, 12 DIY dehydrator recipes with wet/dry weights, raw cost, dehydrate hours, calories, volume, boil flag).
4. src/data/weatherEngine.ts — Pure TypeScript SF Bay Area microclimate weather engine (season × timeOfDay × region, marine layer, Mission Peak afternoon gusts, Diablo winds, atmospheric rivers, 3-step forecast, BASE window check).
5. src/data/trailEvents.ts — 42 realistic Bay Area trail encounters & hazards with condition predicates, gear mitigations, and stat deltas.
6. src/components/TrailMapOverlay.tsx & src/components/BaseJumpMiniGame.tsx — Two standalone React/TypeScript SVG/interactive components.


Note: Exports use clean, self-contained interfaces (ExpansionTrail, GearExpansionItem, FoodExpansionItem, etc.) so Antigravity can import or merge them directly with existing src/data/{trails,gear,food}.ts without breaking v1 types.


________________


1. src/data/trailsExpansion.ts
export type WindExposure = 'low' | 'moderate' | 'high' | 'extreme';
export type BayAreaRegion = 'coast' | 'east_bay_inland' | 'north_bay_redwoods' | 'bay_island';
export type TrailTerrain =
  | 'coastal_bluff'
  | 'beach'
  | 'redwood_canyon'
  | 'oak_grassland'
  | 'chaparral_ridge'
  | 'exposed_summit'
  | 'urban_headland'
  | 'creek_gorge'
  | 'rock_scramble'
  | 'paved_path';


export interface TrailWaypoint {
  id: string;
  name: string;
  mile: number;
  elevationFt: number;
  terrain: TrailTerrain;
  distanceToWaterFt: number;
  onTrailPathOnly: boolean;
  canBaseJump: boolean;
  windExposure: WindExposure;
  description: string;
  lat: number;
  lng: number;
}


export interface ExpansionTrail {
  id: string;
  name: string;
  park: string;
  region: BayAreaRegion;
  distanceMiles: number;
  elevationGainFt: number;
  difficulty: 'easy' | 'moderate' | 'strenuous';
  loopType: 'out_and_back' | 'loop' | 'point_to_point';
  baseJumpSupported: boolean;
  tidalHazard: boolean;
  waypoints: TrailWaypoint[];
}


export const BAY_AREA_TRAILS_EXPANSION: ExpansionTrail[] = [
  {
    id: 'alamere-falls',
    name: 'Alamere Falls Trail',
    park: 'Point Reyes National Seashore',
    region: 'coast',
    distanceMiles: 8.6,
    elevationGainFt: 1120,
    difficulty: 'moderate',
    loopType: 'out_and_back',
    baseJumpSupported: true,
    tidalHazard: true,
    waypoints: [
      {
        id: 'af-1',
        name: 'Palomarin Trailhead Parking Lot',
        mile: 0.0,
        elevationFt: 285,
        terrain: 'coastal_bluff',
        distanceToWaterFt: 950,
        onTrailPathOnly: true,
        canBaseJump: false,
        windExposure: 'moderate',
        description: 'Fog-cooled cypress grove above Bolinas Bay with trailhead pit toilets, bear-box reminders, and zero cell signal.',
        lat: 37.9344,
        lng: -122.7478,
      },
      {
        id: 'af-2',
        name: 'Coastal Overlook Bench',
        mile: 0.9,
        elevationFt: 420,
        terrain: 'coastal_bluff',
        distanceToWaterFt: 1200,
        onTrailPathOnly: true,
        canBaseJump: false,
        windExposure: 'high',
        description: 'Open coastal scrub facing the Pacific swell; heavy poison oak borders both sides of the narrow dirt tread.',
        lat: 37.9422,
        lng: -122.7568,
      },
      {
        id: 'af-3',
        name: 'Bass Lake Junction',
        mile: 2.8,
        elevationFt: 405,
        terrain: 'oak_grassland',
        distanceToWaterFt: 180,
        onTrailPathOnly: true,
        canBaseJump: false,
        windExposure: 'moderate',
        description: 'Sheltered spur above Bass Lake, a classic freshwater swimming stop tucked inside coastal Douglas fir and wax myrtle.',
        lat: 37.9516,
        lng: -122.7689,
      },
      {
        id: 'af-4',
        name: 'Pelican Lake Ridge',
        mile: 3.3,
        elevationFt: 375,
        terrain: 'chaparral_ridge',
        distanceToWaterFt: 450,
        onTrailPathOnly: false,
        canBaseJump: false,
        windExposure: 'high',
        description: 'Exposed eucalyptus-and-coyote-brush bench between Pelican Lake and the cliffs; good spot to check tide charts.',
        lat: 37.9539,
        lng: -122.7734,
      },
      {
        id: 'af-5',
        name: 'Double Point Cliffside Bend',
        mile: 3.8,
        elevationFt: 290,
        terrain: 'coastal_bluff',
        distanceToWaterFt: 600,
        onTrailPathOnly: false,
        canBaseJump: true,
        windExposure: 'extreme',
        description: 'Sheer 280-ft shale cliff above Double Point cove with crosswinds funneling off the Pacific; illegal-to-approach seal haul-out below.',
        lat: 37.9554,
        lng: -122.7825,
      },
      {
        id: 'af-6',
        name: 'Alamere Creek Upper Crossing',
        mile: 4.0,
        elevationFt: 145,
        terrain: 'creek_gorge',
        distanceToWaterFt: 10,
        onTrailPathOnly: true,
        canBaseJump: false,
        windExposure: 'low',
        description: 'Shaded willow canyon where Alamere Creek flows over mossy sandstone steps just before dropping off the bluff.',
        lat: 37.9562,
        lng: -122.7867,
      },
      {
        id: 'af-7',
        name: 'Alamere Falls Bluff Scramble',
        mile: 4.2,
        elevationFt: 85,
        terrain: 'rock_scramble',
        distanceToWaterFt: 35,
        onTrailPathOnly: true,
        canBaseJump: false,
        windExposure: 'high',
        description: 'Steep, crumbly shale descent connecting the Coast Trail to the sand; use Wildcat Camp route during high tides or wet weather.',
        lat: 37.9567,
        lng: -122.7891,
      },
      {
        id: 'af-8',
        name: 'Wildcat Beach & Tidefall Base',
        mile: 4.3,
        elevationFt: 10,
        terrain: 'beach',
        distanceToWaterFt: 0,
        onTrailPathOnly: true,
        canBaseJump: false,
        windExposure: 'extreme',
        description: 'Rare 40-ft coastal tidefall spilling straight onto dark sand. Monitor surf surge and rising tide carefully.',
        lat: 37.9568,
        lng: -122.7905,
      },
    ],
  },
  {
    id: 'dipsea-steep-ravine-matt-davis',
    name: 'Dipsea – Steep Ravine – Matt Davis Loop',
    park: 'Mount Tamalpais State Park',
    region: 'north_bay_redwoods',
    distanceMiles: 6.9,
    elevationGainFt: 1710,
    difficulty: 'strenuous',
    loopType: 'loop',
    baseJumpSupported: false,
    tidalHazard: false,
    waypoints: [
      {
        id: 'dsr-1',
        name: 'Stinson Beach Parking Lot',
        mile: 0.0,
        elevationFt: 15,
        terrain: 'beach',
        distanceToWaterFt: 120,
        onTrailPathOnly: true,
        canBaseJump: false,
        windExposure: 'high',
        description: 'Sandy coastal staging area near Highway 1 where marine fog lingers until late morning in summer.',
        lat: 37.9001,
        lng: -122.6442,
      },
      {
        id: 'dsr-2',
        name: 'Dipsea Stairs Start',
        mile: 0.4,
        elevationFt: 120,
        terrain: 'redwood_canyon',
        distanceToWaterFt: 320,
        onTrailPathOnly: true,
        canBaseJump: false,
        windExposure: 'low',
        description: 'First steep timber risers climbing out of Stinson Beach neighborhood into shaded bay laurel and ferns.',
        lat: 37.8976,
        lng: -122.6378,
      },
      {
        id: 'dsr-3',
        name: 'Steep Ravine Canyon Floor',
        mile: 1.5,
        elevationFt: 480,
        terrain: 'creek_gorge',
        distanceToWaterFt: 15,
        onTrailPathOnly: true,
        canBaseJump: false,
        windExposure: 'low',
        description: 'Cool, mist-dripping Webb Creek canyon lined with towering coast redwoods and mossy wooden footbridges.',
        lat: 37.8978,
        lng: -122.6263,
      },
      {
        id: 'dsr-4',
        name: 'Steep Ravine Wooden Ladder',
        mile: 2.1,
        elevationFt: 710,
        terrain: 'redwood_canyon',
        distanceToWaterFt: 25,
        onTrailPathOnly: true,
        canBaseJump: false,
        windExposure: 'low',
        description: 'Iconic 10-foot wooden ladder climbing past a wet shale cascade inside the narrowest pinch of the gorge.',
        lat: 37.9012,
        lng: -122.6177,
      },
      {
        id: 'dsr-5',
        name: 'Pantoll Campground & Ranger Station',
        mile: 3.1,
        elevationFt: 1520,
        terrain: 'oak_grassland',
        distanceToWaterFt: 650,
        onTrailPathOnly: false,
        canBaseJump: false,
        windExposure: 'moderate',
        description: 'High saddle with potable water spigots, restrooms, and trail junction connecting Old Mine, Dipsea, and Matt Davis.',
        lat: 37.9041,
        lng: -122.6042,
      },
      {
        id: 'dsr-6',
        name: 'Matt Davis Open Ridge',
        mile: 4.3,
        elevationFt: 1380,
        terrain: 'chaparral_ridge',
        distanceToWaterFt: 1400,
        onTrailPathOnly: false,
        canBaseJump: false,
        windExposure: 'high',
        description: 'Sunlit grassy hillside above the fog line with sweeping views across Bolinas Lagoon and the Farallon Islands.',
        lat: 37.9082,
        lng: -122.6214,
      },
      {
        id: 'dsr-7',
        name: 'Matt Davis Upper Switchbacks',
        mile: 5.7,
        elevationFt: 760,
        terrain: 'oak_grassland',
        distanceToWaterFt: 850,
        onTrailPathOnly: true,
        canBaseJump: false,
        windExposure: 'moderate',
        description: 'Tight dusty switchbacks descending through coast live oak and coyote brush; prime poison oak corridor.',
        lat: 37.9068,
        lng: -122.6345,
      },
      {
        id: 'dsr-8',
        name: 'Stinson Town Return',
        mile: 6.9,
        elevationFt: 25,
        terrain: 'paved_path',
        distanceToWaterFt: 300,
        onTrailPathOnly: true,
        canBaseJump: false,
        windExposure: 'moderate',
        description: 'Final stroll past red-tiled cottages back to Stinson Beach parking lot.',
        lat: 37.9001,
        lng: -122.6442,
      },
    ],
  },
  {
    id: 'lands-end-coastal',
    name: 'Lands End Coastal Trail',
    park: 'Golden Gate National Recreation Area',
    region: 'coast',
    distanceMiles: 3.4,
    elevationGainFt: 485,
    difficulty: 'easy',
    loopType: 'out_and_back',
    baseJumpSupported: false,
    tidalHazard: false,
    waypoints: [
      {
        id: 'le-1',
        name: 'Merrie Way Lookout & Parking',
        mile: 0.0,
        elevationFt: 220,
        terrain: 'urban_headland',
        distanceToWaterFt: 650,
        onTrailPathOnly: true,
        canBaseJump: false,
        windExposure: 'high',
        description: 'Clifftop parking above the historic Cliff House site with crisp sea spray and Monterey cypress silhouettes.',
        lat: 37.7807,
        lng: -122.5117,
      },
      {
        id: 'le-2',
        name: 'Sutro Baths Ruins Overlook',
        mile: 0.3,
        elevationFt: 110,
        terrain: 'coastal_bluff',
        distanceToWaterFt: 90,
        onTrailPathOnly: true,
        canBaseJump: false,
        windExposure: 'high',
        description: 'Concrete saltwater bathhouse basins pounded by Pacific surf; watch slippery algae along seawall steps.',
        lat: 37.7805,
        lng: -122.5139,
      },
      {
        id: 'le-3',
        name: 'Mile Rock Beach Junction',
        mile: 0.8,
        elevationFt: 165,
        terrain: 'coastal_bluff',
        distanceToWaterFt: 340,
        onTrailPathOnly: true,
        canBaseJump: false,
        windExposure: 'high',
        description: 'Stairway turnoff dropping steeply to a rocky pocket beach framed by serpentine cliffs and sea stacks.',
        lat: 37.7859,
        lng: -122.5078,
      },
      {
        id: 'le-4',
        name: 'Lands End Labyrinth Bluff',
        mile: 1.0,
        elevationFt: 140,
        terrain: 'coastal_bluff',
        distanceToWaterFt: 260,
        onTrailPathOnly: true,
        canBaseJump: false,
        windExposure: 'extreme',
        description: 'Narrow rocky promontory offering an unobstructed Golden Gate Bridge sightline in gusty afternoon crosswinds.',
        lat: 37.7879,
        lng: -122.5056,
      },
      {
        id: 'le-5',
        name: 'Cypress Tunnel Walkway',
        mile: 1.3,
        elevationFt: 210,
        terrain: 'urban_headland',
        distanceToWaterFt: 580,
        onTrailPathOnly: true,
        canBaseJump: false,
        windExposure: 'low',
        description: 'Windbreak corridor beneath arching Monterey cypress branches carpeted in soft needles and lichen.',
        lat: 37.7867,
        lng: -122.4998,
      },
      {
        id: 'le-6',
        name: 'Deadman’s Point Overlook',
        mile: 1.5,
        elevationFt: 195,
        terrain: 'coastal_bluff',
        distanceToWaterFt: 420,
        onTrailPathOnly: true,
        canBaseJump: false,
        windExposure: 'high',
        description: 'Wood-railed viewpoint peering down into churning turquoise coves where shipwrecks appear at extreme low tide.',
        lat: 37.7873,
        lng: -122.4944,
      },
      {
        id: 'le-7',
        name: 'Eagle’s Point Steps',
        mile: 1.7,
        elevationFt: 235,
        terrain: 'urban_headland',
        distanceToWaterFt: 710,
        onTrailPathOnly: true,
        canBaseJump: false,
        windExposure: 'moderate',
        description: 'Eastern terminus bordered by manicured Sea Cliff homes and dramatic headlands framing the Marin shore.',
        lat: 37.7869,
        lng: -122.4911,
      },
    ],
  },
  {
    id: 'mount-diablo-four-corners-summit',
    name: 'Four Corners / Summit Loop',
    park: 'Mount Diablo State Park',
    region: 'east_bay_inland',
    distanceMiles: 7.4,
    elevationGainFt: 1920,
    difficulty: 'strenuous',
    loopType: 'loop',
    baseJumpSupported: true,
    tidalHazard: false,
    waypoints: [
      {
        id: 'md-1',
        name: 'Mitchell Canyon Staging Area',
        mile: 0.0,
        elevationFt: 740,
        terrain: 'oak_grassland',
        distanceToWaterFt: 420,
        onTrailPathOnly: true,
        canBaseJump: false,
        windExposure: 'low',
        description: 'Dry-heat inland trailhead famous for tarantulas in fall, spring wildflowers, and early-morning shade.',
        lat: 37.9261,
        lng: -121.9336,
      },
      {
        id: 'md-2',
        name: 'Mitchell Canyon Fire Road',
        mile: 1.1,
        elevationFt: 1090,
        terrain: 'creek_gorge',
        distanceToWaterFt: 95,
        onTrailPathOnly: true,
        canBaseJump: false,
        windExposure: 'low',
        description: 'Broad gravelly grade following seasonal Mitchell Creek through bay laurel, buckeye, and gray pine.',
        lat: 37.9122,
        lng: -121.9301,
      },
      {
        id: 'md-3',
        name: 'Deer Flat Saddle',
        mile: 2.3,
        elevationFt: 1710,
        terrain: 'oak_grassland',
        distanceToWaterFt: 650,
        onTrailPathOnly: false,
        canBaseJump: false,
        windExposure: 'moderate',
        description: 'Quiet wooded bench with picnic tables and shaded flat dirt pockets ideal for regrouping before the pitch.',
        lat: 37.9016,
        lng: -121.9234,
      },
      {
        id: 'md-4',
        name: 'Bald Ridge Connector',
        mile: 3.1,
        elevationFt: 2490,
        terrain: 'chaparral_ridge',
        distanceToWaterFt: 1850,
        onTrailPathOnly: false,
        canBaseJump: false,
        windExposure: 'high',
        description: 'Steep rocky singletrack threading chamise and manzanita; temperatures spike above 95°F on summer afternoons.',
        lat: 37.8938,
        lng: -121.9192,
      },
      {
        id: 'md-5',
        name: 'Four Corners Junction',
        mile: 3.7,
        elevationFt: 2980,
        terrain: 'chaparral_ridge',
        distanceToWaterFt: 2400,
        onTrailPathOnly: false,
        canBaseJump: false,
        windExposure: 'high',
        description: 'Wind-scoured crossroads linking Meridian Ridge, Juniper Trail, and the final push to Mount Diablo Summit.',
        lat: 37.8879,
        lng: -121.9178,
      },
      {
        id: 'md-6',
        name: 'North Peak Overlook Spur',
        mile: 4.3,
        elevationFt: 3557,
        terrain: 'exposed_summit',
        distanceToWaterFt: 3100,
        onTrailPathOnly: false,
        canBaseJump: true,
        windExposure: 'extreme',
        description: 'High sandstone crest with steep fallaway north face; Diablo winds whip fiercely in autumn.',
        lat: 37.8902,
        lng: -121.9102,
      },
      {
        id: 'md-7',
        name: 'Mount Diablo Summit Observation Deck',
        mile: 4.9,
        elevationFt: 3849,
        terrain: 'exposed_summit',
        distanceToWaterFt: 3800,
        onTrailPathOnly: true,
        canBaseJump: false,
        windExposure: 'extreme',
        description: 'Stone castle-like beacon tower with 360° views from the Golden Gate to Sierra Nevada peaks on crisp winter days.',
        lat: 37.8816,
        lng: -121.9142,
      },
      {
        id: 'md-8',
        name: 'Eagle Peak Descent Back to Mitchell',
        mile: 7.4,
        elevationFt: 740,
        terrain: 'rock_scramble',
        distanceToWaterFt: 510,
        onTrailPathOnly: true,
        canBaseJump: false,
        windExposure: 'moderate',
        description: 'Loose scree switchbacks demanding steady trekking poles all the way down to the canyon lot.',
        lat: 37.9261,
        lng: -121.9336,
      },
    ],
  },
  {
    id: 'ben-johnson-dipsea-muir-woods',
    name: 'Ben Johnson – Dipsea Loop',
    park: 'Muir Woods National Monument',
    region: 'north_bay_redwoods',
    distanceMiles: 4.3,
    elevationGainFt: 1125,
    difficulty: 'moderate',
    loopType: 'loop',
    baseJumpSupported: false,
    tidalHazard: false,
    waypoints: [
      {
        id: 'bj-1',
        name: 'Muir Woods Visitor Center',
        mile: 0.0,
        elevationFt: 190,
        terrain: 'paved_path',
        distanceToWaterFt: 65,
        onTrailPathOnly: true,
        canBaseJump: false,
        windExposure: 'low',
        description: 'Old-growth redwood gateway beside Redwood Creek; timed parking reservations required.',
        lat: 37.8913,
        lng: -122.5784,
      },
      {
        id: 'bj-2',
        name: 'Bridge 3 & Hillside Junction',
        mile: 0.7,
        elevationFt: 240,
        terrain: 'redwood_canyon',
        distanceToWaterFt: 25,
        onTrailPathOnly: true,
        canBaseJump: false,
        windExposure: 'low',
        description: 'Dense redwood cathedral draped in sorrel and sword ferns where crowds thin dramatically.',
        lat: 37.8975,
        lng: -122.5831,
      },
      {
        id: 'bj-3',
        name: 'Ben Johnson Switchbacks',
        mile: 1.5,
        elevationFt: 740,
        terrain: 'redwood_canyon',
        distanceToWaterFt: 480,
        onTrailPathOnly: true,
        canBaseJump: false,
        windExposure: 'low',
        description: 'Sustained uphill climb beneath tanoak, Douglas fir, and mossy fallen nurse logs.',
        lat: 37.9012,
        lng: -122.5924,
      },
      {
        id: 'bj-4',
        name: 'Stapelveldt Ridge Clearing',
        mile: 2.1,
        elevationFt: 1185,
        terrain: 'oak_grassland',
        distanceToWaterFt: 1100,
        onTrailPathOnly: false,
        canBaseJump: false,
        windExposure: 'moderate',
        description: 'Break in the canopy opening toward Stinson Ridge and the rolling Marin Headlands.',
        lat: 37.8981,
        lng: -122.5968,
      },
      {
        id: 'bj-5',
        name: 'Dipsea Trail Upper Meadow',
        mile: 2.7,
        elevationFt: 1090,
        terrain: 'chaparral_ridge',
        distanceToWaterFt: 920,
        onTrailPathOnly: false,
        canBaseJump: false,
        windExposure: 'high',
        description: 'Golden dry grass swept by ocean breeze with hawks thermaling over the valley floor.',
        lat: 37.8919,
        lng: -122.5931,
      },
      {
        id: 'bj-6',
        name: 'Cardiac Hill Descent',
        mile: 3.5,
        elevationFt: 620,
        terrain: 'oak_grassland',
        distanceToWaterFt: 410,
        onTrailPathOnly: true,
        canBaseJump: false,
        windExposure: 'moderate',
        description: 'Fast, knee-testing drop through open coastal scrub back toward the shaded redwood floor.',
        lat: 37.8891,
        lng: -122.5858,
      },
      {
        id: 'bj-7',
        name: 'Canopy Trail Return',
        mile: 4.3,
        elevationFt: 190,
        terrain: 'redwood_canyon',
        distanceToWaterFt: 45,
        onTrailPathOnly: true,
        canBaseJump: false,
        windExposure: 'low',
        description: 'Cool, quiet finale along the elevated boardwalk returning to the visitor plaza.',
        lat: 37.8913,
        lng: -122.5784,
      },
    ],
  },
  {
    id: 'whittemore-gulch-purisima',
    name: 'Whittemore Gulch Loop',
    park: 'Purisima Creek Redwoods Open Space Preserve',
    region: 'north_bay_redwoods',
    distanceMiles: 5.5,
    elevationGainFt: 1460,
    difficulty: 'moderate',
    loopType: 'loop',
    baseJumpSupported: false,
    tidalHazard: false,
    waypoints: [
      {
        id: 'wg-1',
        name: 'Purisima Creek Trailhead (Higgins Rd)',
        mile: 0.0,
        elevationFt: 440,
        terrain: 'redwood_canyon',
        distanceToWaterFt: 110,
        onTrailPathOnly: true,
        canBaseJump: false,
        windExposure: 'low',
        description: 'Hushed second-growth redwood lot tucked off Half Moon Bay backroads; frequent banana slug crossings.',
        lat: 37.4398,
        lng: -122.3688,
      },
      {
        id: 'wg-2',
        name: 'Purisima Creek Lower Bridge',
        mile: 0.6,
        elevationFt: 495,
        terrain: 'creek_gorge',
        distanceToWaterFt: 10,
        onTrailPathOnly: true,
        canBaseJump: false,
        windExposure: 'low',
        description: 'Deep damp fern gully where winter chanterelles and candy caps fruit along mossy creek banks.',
        lat: 37.4419,
        lng: -122.3574,
      },
      {
        id: 'wg-3',
        name: 'Whittemore Gulch Base Junction',
        mile: 1.0,
        elevationFt: 560,
        terrain: 'redwood_canyon',
        distanceToWaterFt: 180,
        onTrailPathOnly: true,
        canBaseJump: false,
        windExposure: 'low',
        description: 'Sharp left climb entering narrow Whittemore Gulch singletrack above the roaring creek.',
        lat: 37.4426,
        lng: -122.3519,
      },
      {
        id: 'wg-4',
        name: 'Redwood Bench Overlook',
        mile: 2.0,
        elevationFt: 1210,
        terrain: 'redwood_canyon',
        distanceToWaterFt: 620,
        onTrailPathOnly: true,
        canBaseJump: false,
        windExposure: 'low',
        description: 'Mid-climb switchback hugging steep redwood trunks draped in lichen and huckleberry shrubs.',
        lat: 37.4368,
        lng: -122.3455,
      },
      {
        id: 'wg-5',
        name: 'Harkins Ridge Fire Road',
        mile: 2.9,
        elevationFt: 1890,
        terrain: 'chaparral_ridge',
        distanceToWaterFt: 1650,
        onTrailPathOnly: false,
        canBaseJump: false,
        windExposure: 'high',
        description: 'Upper ridge crest overlooking coastal fog spilling across Half Moon Bay toward the Pacific.',
        lat: 37.4321,
        lng: -122.3398,
      },
      {
        id: 'wg-6',
        name: 'North Ridge Trail Turnoff',
        mile: 4.1,
        elevationFt: 1410,
        terrain: 'oak_grassland',
        distanceToWaterFt: 980,
        onTrailPathOnly: false,
        canBaseJump: false,
        windExposure: 'moderate',
        description: 'Fast rolling descent weaving between golden oat grass pockets and shaded madrone stands.',
        lat: 37.4449,
        lng: -122.3481,
      },
      {
        id: 'wg-7',
        name: 'Lower Creek Return',
        mile: 5.5,
        elevationFt: 440,
        terrain: 'redwood_canyon',
        distanceToWaterFt: 90,
        onTrailPathOnly: true,
        canBaseJump: false,
        windExposure: 'low',
        description: 'Flat redwood corridor returning straight to Higgins Purisima Road parking.',
        lat: 37.4398,
        lng: -122.3688,
      },
    ],
  },
  {
    id: 'mori-point-coastal-bluff',
    name: 'Mori Point Coastal Bluff',
    park: 'Golden Gate National Recreation Area (Pacifica)',
    region: 'coast',
    distanceMiles: 2.6,
    elevationGainFt: 380,
    difficulty: 'easy',
    loopType: 'loop',
    baseJumpSupported: false,
    tidalHazard: false,
    waypoints: [
      {
        id: 'mp-1',
        name: 'Bradford Way Trailhead',
        mile: 0.0,
        elevationFt: 25,
        terrain: 'paved_path',
        distanceToWaterFt: 650,
        onTrailPathOnly: true,
        canBaseJump: false,
        windExposure: 'moderate',
        description: 'Quiet Pacifica residential trailhead edging coastal wetlands and red-legged frog habitat.',
        lat: 37.6199,
        lng: -122.4904,
      },
      {
        id: 'mp-2',
        name: 'Timigtac Trail Wetland Pond',
        mile: 0.4,
        elevationFt: 35,
        terrain: 'coastal_bluff',
        distanceToWaterFt: 35,
        onTrailPathOnly: true,
        canBaseJump: false,
        windExposure: 'moderate',
        description: 'Restored marshland brimming with cattails, red-winged blackbirds, and coastal poppies.',
        lat: 37.6215,
        lng: -122.4932,
      },
      {
        id: 'mp-3',
        name: 'Bootlegger’s Steps Climb',
        mile: 0.9,
        elevationFt: 170,
        terrain: 'coastal_bluff',
        distanceToWaterFt: 310,
        onTrailPathOnly: true,
        canBaseJump: false,
        windExposure: 'high',
        description: 'Log-reinforced stairs ascending steeply from Sharp Park Beach up the sunlit ocean bluff.',
        lat: 37.6238,
        lng: -122.4959,
      },
      {
        id: 'mp-4',
        name: 'Mori Point Headland Crest',
        mile: 1.2,
        elevationFt: 215,
        terrain: 'exposed_summit',
        distanceToWaterFt: 420,
        onTrailPathOnly: false,
        canBaseJump: false,
        windExposure: 'extreme',
        description: 'Windswept promontory overlooking Pacifica Pier, migrating gray whales, and surf-line breaks.',
        lat: 37.6227,
        lng: -122.4981,
      },
      {
        id: 'mp-5',
        name: 'Old Mori Trail Ridge',
        mile: 1.8,
        elevationFt: 195,
        terrain: 'chaparral_ridge',
        distanceToWaterFt: 590,
        onTrailPathOnly: false,
        canBaseJump: false,
        windExposure: 'high',
        description: 'Broad dirt fire road lined with sea thrift and coastal lupine before looping east.',
        lat: 37.6194,
        lng: -122.4951,
      },
      {
        id: 'mp-6',
        name: 'Lower Levee Return',
        mile: 2.6,
        elevationFt: 25,
        terrain: 'paved_path',
        distanceToWaterFt: 220,
        onTrailPathOnly: true,
        canBaseJump: false,
        windExposure: 'moderate',
        description: 'Easy flat cruise past coastal willow thickets back to Bradford Way.',
        lat: 37.6199,
        lng: -122.4904,
      },
    ],
  },
  {
    id: 'saratoga-gap-castle-rock',
    name: 'Saratoga Gap – Ridge Loop',
    park: 'Castle Rock State Park',
    region: 'east_bay_inland',
    distanceMiles: 5.8,
    elevationGainFt: 1180,
    difficulty: 'moderate',
    loopType: 'loop',
    baseJumpSupported: false,
    tidalHazard: false,
    waypoints: [
      {
        id: 'cr-1',
        name: 'Castle Rock Main Parking Lot',
        mile: 0.0,
        elevationFt: 3040,
        terrain: 'oak_grassland',
        distanceToWaterFt: 850,
        onTrailPathOnly: true,
        canBaseJump: false,
        windExposure: 'moderate',
        description: 'High Santa Cruz Mountains ridge parking surrounded by black oak, madrone, and boulderers.',
        lat: 37.2314,
        lng: -122.0942,
      },
      {
        id: 'cr-2',
        name: 'Castle Rock Formation Overlook',
        mile: 0.5,
        elevationFt: 3120,
        terrain: 'rock_scramble',
        distanceToWaterFt: 1200,
        onTrailPathOnly: true,
        canBaseJump: false,
        windExposure: 'high',
        description: 'Tafoni sandstone boulders riddled with honeycomb pockets perched above San Lorenzo Valley.',
        lat: 37.2301,
        lng: -122.0998,
      },
      {
        id: 'cr-3',
        name: 'Castle Rock Falls Platform',
        mile: 1.5,
        elevationFt: 2680,
        terrain: 'creek_gorge',
        distanceToWaterFt: 35,
        onTrailPathOnly: true,
        canBaseJump: false,
        windExposure: 'low',
        description: 'Wooden deck viewing a seasonal 75-ft cascade tumbling through lush canyon ferns and boulders.',
        lat: 37.2266,
        lng: -122.1045,
      },
      {
        id: 'cr-4',
        name: 'Intertwine Forest Switchbacks',
        mile: 2.3,
        elevationFt: 2390,
        terrain: 'redwood_canyon',
        distanceToWaterFt: 240,
        onTrailPathOnly: true,
        canBaseJump: false,
        windExposure: 'low',
        description: 'Cool canyon floor connecting Kings Creek headwaters toward the open ridge trail.',
        lat: 37.2292,
        lng: -122.1112,
      },
      {
        id: 'cr-5',
        name: 'Goat Rock Crag & Climbers’ Ledge',
        mile: 3.1,
        elevationFt: 2940,
        terrain: 'rock_scramble',
        distanceToWaterFt: 1450,
        onTrailPathOnly: false,
        canBaseJump: false,
        windExposure: 'high',
        description: 'Dramatic cliffband where wind sweeps up from Big Basin and hawks circle eye-level.',
        lat: 37.2335,
        lng: -122.1169,
      },
      {
        id: 'cr-6',
        name: 'Ridge Trail High Meadow',
        mile: 4.5,
        elevationFt: 3180,
        terrain: 'chaparral_ridge',
        distanceToWaterFt: 1900,
        onTrailPathOnly: false,
        canBaseJump: false,
        windExposure: 'high',
        description: 'Sunny sandstone ridge offering panoramic glimpses toward Monterey Bay on clear mornings.',
        lat: 37.2361,
        lng: -122.1051,
      },
      {
        id: 'cr-7',
        name: 'Saratoga Gap Trail Return',
        mile: 5.8,
        elevationFt: 3040,
        terrain: 'oak_grassland',
        distanceToWaterFt: 900,
        onTrailPathOnly: true,
        canBaseJump: false,
        windExposure: 'moderate',
        description: 'Final rolling pine-and-oak stretch finishing at the main Skyline Boulevard trailhead.',
        lat: 37.2314,
        lng: -122.0942,
      },
    ],
  },
  {
    id: 'angel-island-perimeter-livermore',
    name: 'Perimeter & Mt. Livermore Loop',
    park: 'Angel Island State Park',
    region: 'bay_island',
    distanceMiles: 5.6,
    elevationGainFt: 980,
    difficulty: 'moderate',
    loopType: 'loop',
    baseJumpSupported: false,
    tidalHazard: false,
    waypoints: [
      {
        id: 'ai-1',
        name: 'Ayala Cove Ferry Landing',
        mile: 0.0,
        elevationFt: 10,
        terrain: 'paved_path',
        distanceToWaterFt: 15,
        onTrailPathOnly: true,
        canBaseJump: false,
        windExposure: 'moderate',
        description: 'Sheltered island cove with ferry dock, visitor center, water refill station, and picnic lawn.',
        lat: 37.8669,
        lng: -122.4357,
      },
      {
        id: 'ai-2',
        name: 'North Ridge Trailhead Stairs',
        mile: 0.5,
        elevationFt: 160,
        terrain: 'oak_grassland',
        distanceToWaterFt: 450,
        onTrailPathOnly: true,
        canBaseJump: false,
        windExposure: 'moderate',
        description: 'Steep eucalyptus-lined spur breaking away from Perimeter Road toward the island spine.',
        lat: 37.8648,
        lng: -122.4292,
      },
      {
        id: 'ai-3',
        name: 'Battery Ledyard Overlook',
        mile: 1.5,
        elevationFt: 495,
        terrain: 'chaparral_ridge',
        distanceToWaterFt: 1100,
        onTrailPathOnly: false,
        canBaseJump: false,
        windExposure: 'high',
        description: 'Grassy saddle framing Raccoon Strait, Tiburon sailboats, and Mt. Tamalpais rising behind.',
        lat: 37.8626,
        lng: -122.4228,
      },
      {
        id: 'ai-4',
        name: 'Mt. Caroline Livermore Summit',
        mile: 2.3,
        elevationFt: 788,
        terrain: 'exposed_summit',
        distanceToWaterFt: 1950,
        onTrailPathOnly: false,
        canBaseJump: false,
        windExposure: 'extreme',
        description: 'Highest point on Angel Island with unobstructed 360° views of Golden Gate, Bay Bridge, and Alcatraz.',
        lat: 37.8609,
        lng: -122.4328,
      },
      {
        id: 'ai-5',
        name: 'Sunset Trail Switchbacks',
        mile: 3.2,
        elevationFt: 410,
        terrain: 'oak_grassland',
        distanceToWaterFt: 820,
        onTrailPathOnly: true,
        canBaseJump: false,
        windExposure: 'high',
        description: 'Western flank switchbacks exposed to brisk Golden Gate afternoon inflow winds.',
        lat: 37.8588,
        lng: -122.4419,
      },
      {
        id: 'ai-6',
        name: 'Camp Reynolds Historic Barracks',
        mile: 3.9,
        elevationFt: 55,
        terrain: 'paved_path',
        distanceToWaterFt: 140,
        onTrailPathOnly: true,
        canBaseJump: false,
        windExposure: 'moderate',
        description: 'Restored Civil War brick parade ground facing the Golden Gate Bridge towers directly across the channel.',
        lat: 37.8599,
        lng: -122.4465,
      },
      {
        id: 'ai-7',
        name: 'Perles Beach Bluff Turn',
        mile: 4.7,
        elevationFt: 85,
        terrain: 'coastal_bluff',
        distanceToWaterFt: 190,
        onTrailPathOnly: true,
        canBaseJump: false,
        windExposure: 'high',
        description: 'Curve above rocky coves where harbor seals bask and ferry wakes ripple against the shoreline.',
        lat: 37.8639,
        lng: -122.4418,
      },
      {
        id: 'ai-8',
        name: 'Ayala Cove Ferry Return',
        mile: 5.6,
        elevationFt: 10,
        terrain: 'paved_path',
        distanceToWaterFt: 15,
        onTrailPathOnly: true,
        canBaseJump: false,
        windExposure: 'moderate',
        description: 'Back at the ferry pier—check departure board so you do not miss the last boat to SF or Tiburon.',
        lat: 37.8669,
        lng: -122.4357,
      },
    ],
  },
];

________________


2. src/data/gearExpansion.ts
export type GearEra = 1996 | 2006 | 2016 | 2026;
export type GearCategory =
  | 'water_filter'
  | 'trekking_poles'
  | 'headlamp'
  | 'navigation'
  | 'clothing'
  | 'footwear'
  | 'base_rig'
  | 'base_helmet'
  | 'altimeter'
  | 'stove';


export interface GearExpansionItem {
  id: string;
  category: GearCategory;
  era: GearEra;
  brand: string;
  name: string;
  weightOz: number;
  volumeLiters: number;
  price: number;
  waterproof: boolean;
  notes: string;
  cottonWarning?: boolean;
  isBaseGear?: boolean;
  warmthRating?: number; // 1 (cool) to 5 (expedition)
  windResistance?: number; // 1 (poor) to 5 (bombproof)
}


export const GEAR_EXPANSION_CATALOG: GearExpansionItem[] = [
  // === WATER FILTERS (10) ===
  {
    id: 'wf-1996-katadyn-pocket',
    category: 'water_filter',
    era: 1996,
    brand: 'Katadyn',
    name: 'Pocket Ceramic Filter',
    weightOz: 19.4,
    volumeLiters: 0.9,
    price: 229,
    waterproof: true,
    notes: 'Virtually indestructible silver-impregnated ceramic pump; slow flow rate but runs decades.',
  },
  {
    id: 'wf-1996-msr-miniworks',
    category: 'water_filter',
    era: 1996,
    brand: 'MSR',
    name: 'MiniWorks EX Microfilter',
    weightOz: 16.0,
    volumeLiters: 0.85,
    price: 79,
    waterproof: true,
    notes: 'Threads directly onto wide-mouth Nalgene bottles; heavy lever pumping arm.',
  },
  {
    id: 'wf-2006-katadyn-hiker',
    category: 'water_filter',
    era: 2006,
    brand: 'Katadyn',
    name: 'Hiker Pro Microfilter',
    weightOz: 11.0,
    volumeLiters: 0.65,
    price: 85,
    waterproof: true,
    notes: 'Classic pleated fiberglass pump filter with field-cleanable prefilter sleeve.',
  },
  {
    id: 'wf-2006-aquamira',
    category: 'water_filter',
    era: 2006,
    brand: 'Aquamira',
    name: 'Water Treatment Drops (A+B)',
    weightOz: 3.1,
    volumeLiters: 0.12,
    price: 15,
    waterproof: true,
    notes: 'Ultralight chlorine dioxide drops; 15–30 min wait time before safe drinking.',
  },
  {
    id: 'wf-2006-msr-hyperflow',
    category: 'water_filter',
    era: 2006,
    brand: 'MSR',
    name: 'HyperFlow Hollow-Fiber Pump',
    weightOz: 7.4,
    volumeLiters: 0.45,
    price: 119,
    waterproof: true,
    notes: 'Early hollow-fiber pump pushing 3 L/min; sensitive to silt without prefilter.',
  },
  {
    id: 'wf-2016-sawyer-mini',
    category: 'water_filter',
    era: 2016,
    brand: 'Sawyer',
    name: 'MINI Water Filtration System',
    weightOz: 2.0,
    volumeLiters: 0.1,
    price: 25,
    waterproof: true,
    notes: 'Featherweight 0.1 micron filter; slows down fast unless backflushed regularly.',
  },
  {
    id: 'wf-2016-sawyer-squeeze',
    category: 'water_filter',
    era: 2016,
    brand: 'Sawyer',
    name: 'Squeeze Water Filter',
    weightOz: 3.0,
    volumeLiters: 0.16,
    price: 40,
    waterproof: true,
    notes: 'Thru-hiker gold standard; fast flow and pairs seamlessly with Smartwater bottles.',
  },
  {
    id: 'wf-2016-katadyn-befree',
    category: 'water_filter',
    era: 2016,
    brand: 'Katadyn',
    name: 'BeFree 1.0L Soft Flask',
    weightOz: 2.3,
    volumeLiters: 0.25,
    price: 45,
    waterproof: true,
    notes: 'Effortless high flow rate; proprietary Hydrapak mouth requires careful puncture care.',
  },
  {
    id: 'wf-2026-platypus-quickdraw',
    category: 'water_filter',
    era: 2026,
    brand: 'Platypus',
    name: 'QuickDraw Microfilter',
    weightOz: 2.4,
    volumeLiters: 0.12,
    price: 42,
    waterproof: true,
    notes: 'Dual-thread grip fits Smartwater & wide reservoirs; built-in integrity check.',
  },
  {
    id: 'wf-2026-msr-guardian',
    category: 'water_filter',
    era: 2026,
    brand: 'MSR',
    name: 'Guardian Gravity Purifier',
    weightOz: 18.7,
    volumeLiters: 1.1,
    price: 280,
    waterproof: true,
    notes: 'Removes viruses, bacteria, and protozoa without pumping—ideal for dubious coastal runoff.',
  },


  // === TREKKING POLES (8) ===
  {
    id: 'tp-1996-leki-makalu',
    category: 'trekking_poles',
    era: 1996,
    brand: 'Leki',
    name: 'Makalu Classic Aluminum',
    weightOz: 21.2,
    volumeLiters: 0.8,
    price: 89,
    waterproof: true,
    notes: 'Heavy 90s twist-lock alloy poles that bend instead of snapping on rock scrambles.',
  },
  {
    id: 'tp-1996-komperdell-c2',
    category: 'trekking_poles',
    era: 1996,
    brand: 'Komperdell',
    name: 'Explorer Antishock Alloy',
    weightOz: 23.0,
    volumeLiters: 0.9,
    price: 75,
    waterproof: true,
    notes: 'Spring-loaded antishock dampens steep Mount Diablo descents at heavy weight cost.',
  },
  {
    id: 'tp-2006-bd-trail',
    category: 'trekking_poles',
    era: 2006,
    brand: 'Black Diamond',
    name: 'Trail FlickLock Aluminum',
    weightOz: 17.4,
    volumeLiters: 0.65,
    price: 99,
    waterproof: true,
    notes: 'Early external FlickLock levers eliminated slippery wet twist-lock failures.',
  },
  {
    id: 'tp-2006-leki-ergo',
    category: 'trekking_poles',
    era: 2006,
    brand: 'Leki',
    name: 'Sherpa XL SpeedLock',
    weightOz: 18.8,
    volumeLiters: 0.7,
    price: 129,
    waterproof: true,
    notes: 'Longer foam lower grip handles steep side-hill traverses comfortably.',
  },
  {
    id: 'tp-2016-bd-alpine-carbon',
    category: 'trekking_poles',
    era: 2016,
    brand: 'Black Diamond',
    name: 'Alpine Carbon Cork',
    weightOz: 17.1,
    volumeLiters: 0.6,
    price: 199,
    waterproof: true,
    notes: 'Sweat-wicking cork grips paired with durable multi-season carbon shafts.',
  },
  {
    id: 'tp-2016-cascade-carbon',
    category: 'trekking_poles',
    era: 2016,
    brand: 'Cascade Mountain Tech',
    name: 'Carbon Quick Lock',
    weightOz: 15.8,
    volumeLiters: 0.6,
    price: 55,
    waterproof: true,
    notes: 'Costco cult favorite delivering carbon savings at a fraction of specialty shop price.',
  },
  {
    id: 'tp-2026-gg-lt5',
    category: 'trekking_poles',
    era: 2026,
    brand: 'Gossamer Gear',
    name: 'LT5 Three-Piece Carbon',
    weightOz: 9.8,
    volumeLiters: 0.45,
    price: 195,
    waterproof: true,
    notes: 'Ultralight 4.9 oz per pole with EVA grips; handle carefully around deep rock wedging.',
  },
  {
    id: 'tp-2026-bd-distance-carbon-z',
    category: 'trekking_poles',
    era: 2026,
    brand: 'Black Diamond',
    name: 'Distance Carbon Z-Poles',
    weightOz: 9.6,
    volumeLiters: 0.35,
    price: 200,
    waterproof: true,
    notes: 'Fixed-length folding carbon poles that stash neatly onto running vests.',
  },


  // === HEADLAMPS (8) ===
  {
    id: 'hl-1996-petzl-zoom',
    category: 'headlamp',
    era: 1996,
    brand: 'Petzl',
    name: 'Zoom Incandescent (4.5V Flat)',
    weightOz: 6.8,
    volumeLiters: 0.32,
    price: 38,
    waterproof: false,
    notes: 'Bulky rear battery pack and dim yellow tungsten beam; weak in thick coastal fog.',
  },
  {
    id: 'hl-1996-maglite-strap',
    category: 'headlamp',
    era: 1996,
    brand: 'Maglite',
    name: 'Mini Maglite AA + Headstrap',
    weightOz: 4.9,
    volumeLiters: 0.22,
    price: 22,
    waterproof: false,
    notes: 'Classic 90s improvisation; drains alkalines fast during dusk descents.',
  },
  {
    id: 'hl-2006-petzl-tikka-xp',
    category: 'headlamp',
    era: 2006,
    brand: 'Petzl',
    name: 'Tikka XP (35 Lumens)',
    weightOz: 3.3,
    volumeLiters: 0.14,
    price: 49,
    waterproof: false,
    notes: 'Breakthrough high-output LED with sliding wide-angle diffuser lens.',
  },
  {
    id: 'hl-2006-bd-spot',
    category: 'headlamp',
    era: 2006,
    brand: 'Black Diamond',
    name: 'Spot (Gen 1)',
    weightOz: 3.1,
    volumeLiters: 0.14,
    price: 40,
    waterproof: false,
    notes: 'Compact 3xAAA headlamp balancing proximity LEDs with a narrow trail beam.',
  },
  {
    id: 'hl-2016-bd-storm',
    category: 'headlamp',
    era: 2016,
    brand: 'Black Diamond',
    name: 'Storm (250 Lumens, IPX7)',
    weightOz: 3.9,
    volumeLiters: 0.16,
    price: 50,
    waterproof: true,
    notes: 'Waterproof housing survives atmospheric river downpours; red night-vision mode included.',
  },
  {
    id: 'hl-2016-petzl-reactik',
    category: 'headlamp',
    era: 2016,
    brand: 'Petzl',
    name: 'Reactik+ Rechargeable',
    weightOz: 4.1,
    volumeLiters: 0.18,
    price: 110,
    waterproof: false,
    notes: 'Reactive lighting sensor automatically dims beam when reading topo maps up close.',
  },
  {
    id: 'hl-2026-nitecore-nu25-ul',
    category: 'headlamp',
    era: 2026,
    brand: 'Nitecore',
    name: 'NU25 UL (400 Lumens, USB-C)',
    weightOz: 1.6,
    volumeLiters: 0.08,
    price: 37,
    waterproof: true,
    notes: 'IP66 ultralight shockcord headlamp with warm flood + spotlight + red LED.',
  },
  {
    id: 'hl-2026-bd-spot-400r',
    category: 'headlamp',
    era: 2026,
    brand: 'Black Diamond',
    name: 'Spot 400-R Rechargeable',
    weightOz: 2.6,
    volumeLiters: 0.11,
    price: 65,
    waterproof: true,
    notes: 'IP67 sealed rechargeable headlamp with PowerTap brightness boost for trail junctions.',
  },


  // === NAVIGATION / GPS (8) ===
  {
    id: 'nav-1996-usgs-topo',
    category: 'navigation',
    era: 1996,
    brand: 'USGS',
    name: '7.5-Min Paper Topo + Silva Compass',
    weightOz: 3.2,
    volumeLiters: 0.12,
    price: 18,
    waterproof: false,
    notes: 'Zero battery dependency; keep inside a Ziploc or Dry Bag so fog does not shred creases.',
  },
  {
    id: 'nav-1996-garmin-gps12',
    category: 'navigation',
    era: 1996,
    brand: 'Garmin',
    name: 'GPS 12 Handheld',
    weightOz: 9.5,
    volumeLiters: 0.35,
    price: 199,
    waterproof: true,
    notes: 'Monochrome screen, 4xAA batteries, zero base maps—gives raw lat/lng coordinates only.',
  },
  {
    id: 'nav-2006-garmin-etrex-vista',
    category: 'navigation',
    era: 2006,
    brand: 'Garmin',
    name: 'eTrex Vista Cx',
    weightOz: 5.5,
    volumeLiters: 0.22,
    price: 349,
    waterproof: true,
    notes: 'Color TFT screen with microSD topo card and built-in barometric altimeter.',
  },
  {
    id: 'nav-2006-suunto-vector',
    category: 'navigation',
    era: 2006,
    brand: 'Suunto',
    name: 'Vector ABC Watch',
    weightOz: 1.9,
    volumeLiters: 0.05,
    price: 199,
    waterproof: true,
    notes: 'Iconic wrist altimeter/barometer/compass; storm alarm flags incoming Pacific fronts.',
  },
  {
    id: 'nav-2016-garmin-gpsmap64',
    category: 'navigation',
    era: 2016,
    brand: 'Garmin',
    name: 'GPSMAP 64st',
    weightOz: 8.1,
    volumeLiters: 0.28,
    price: 399,
    waterproof: true,
    notes: 'Quad-helix antenna holds GPS lock even inside dense Steep Ravine and Purisima redwoods.',
  },
  {
    id: 'nav-2016-phone-gaia',
    category: 'navigation',
    era: 2016,
    brand: 'Gaia GPS',
    name: 'Smartphone + Offline Topo Maps',
    weightOz: 6.2,
    volumeLiters: 0.1,
    price: 40,
    waterproof: false,
    notes: 'High-res layer switching; cold ridge winds drain battery fast without airplane mode.',
  },
  {
    id: 'nav-2026-garmin-inreach-mini2',
    category: 'navigation',
    era: 2026,
    brand: 'Garmin',
    name: 'inReach Mini 2 Satellite Comm',
    weightOz: 3.5,
    volumeLiters: 0.1,
    price: 400,
    waterproof: true,
    notes: 'Two-way Iridium satellite messaging, TracBack routing, and interactive SOS rescue button.',
  },
  {
    id: 'nav-2026-zoleo-sat',
    category: 'navigation',
    era: 2026,
    brand: 'ZOLEO',
    name: 'Satellite Communicator',
    weightOz: 5.3,
    volumeLiters: 0.14,
    price: 200,
    waterproof: true,
    notes: 'Dedicated SMS number + weather forecast pulls anywhere cell coverage disappears.',
  },


  // === CLOTHING LAYERS (12) ===
  {
    id: 'cl-1996-cotton-tee',
    category: 'clothing',
    era: 1996,
    brand: 'Generic',
    name: 'Heavy Cotton Trail Tee',
    weightOz: 7.5,
    volumeLiters: 0.45,
    price: 12,
    waterproof: false,
    cottonWarning: true,
    warmthRating: 1,
    windResistance: 1,
    notes: 'COTTON WARNING: Traps sweat and coastal mist; raises hypothermia risk on windy ridges.',
  },
  {
    id: 'cl-1996-cotton-jeans',
    category: 'clothing',
    era: 1996,
    brand: 'Levi’s',
    name: '501 Denim Jeans',
    weightOz: 22.0,
    volumeLiters: 1.2,
    price: 45,
    waterproof: false,
    cottonWarning: true,
    warmthRating: 2,
    windResistance: 2,
    notes: 'COTTON WARNING: Blocks poison oak dry, becomes freezing and heavy when soaked.',
  },
  {
    id: 'cl-1996-patagonia-synchilla',
    category: 'clothing',
    era: 1996,
    brand: 'Patagonia',
    name: 'Synchilla Snap-T Fleece',
    weightOz: 15.8,
    volumeLiters: 1.8,
    price: 89,
    waterproof: false,
    warmthRating: 3,
    windResistance: 1,
    notes: 'Cozy warmth when damp, bulky inside a pack and zero defense against summit gusts.',
  },
  {
    id: 'cl-2006-patagonia-r1',
    category: 'clothing',
    era: 2006,
    brand: 'Patagonia',
    name: 'R1 Grid Fleece Pullover',
    weightOz: 11.7,
    volumeLiters: 1.0,
    price: 119,
    waterproof: false,
    warmthRating: 3,
    windResistance: 2,
    notes: 'Breathable grid channels regulate sweat on steep climbs like Mission Peak.',
  },
  {
    id: 'cl-2006-icebreaker-merino',
    category: 'clothing',
    era: 2006,
    brand: 'Icebreaker',
    name: '200 Oasis Merino Baselayer',
    weightOz: 8.2,
    volumeLiters: 0.4,
    price: 95,
    waterproof: false,
    warmthRating: 2,
    windResistance: 1,
    notes: 'Resists odor on multi-day trips and insulates even when damp with fog.',
  },
  {
    id: 'cl-2006-marmot-precip',
    category: 'clothing',
    era: 2006,
    brand: 'Marmot',
    name: 'PreCip Rain Shell',
    weightOz: 11.5,
    volumeLiters: 0.65,
    price: 99,
    waterproof: true,
    warmthRating: 1,
    windResistance: 4,
    notes: 'Budget waterproof shell with pit zips; clammy during humid steep ascents.',
  },
  {
    id: 'cl-2016-mh-ghost-whisperer',
    category: 'clothing',
    era: 2016,
    brand: 'Mountain Hardwear',
    name: 'Ghost Whisperer 800-Fill Down',
    weightOz: 7.4,
    volumeLiters: 0.55,
    price: 325,
    waterproof: false,
    warmthRating: 4,
    windResistance: 3,
    notes: 'Packs tiny; loses loft rapidly if exposed to rain outside a Dry Bag.',
  },
  {
    id: 'cl-2016-patagonia-houdini',
    category: 'clothing',
    era: 2016,
    brand: 'Patagonia',
    name: 'Houdini Wind Jacket',
    weightOz: 3.7,
    volumeLiters: 0.18,
    price: 99,
    waterproof: false,
    warmthRating: 1,
    windResistance: 4,
    notes: 'Cuts freezing ridge gusts on Mt. Livermore and Mission Peak while weighing almost nothing.',
  },
  {
    id: 'cl-2016-arcteryx-atom',
    category: 'clothing',
    era: 2016,
    brand: "Arc'teryx",
    name: 'Atom LT Synthetic Hoody',
    weightOz: 13.1,
    volumeLiters: 1.0,
    price: 259,
    waterproof: false,
    warmthRating: 4,
    windResistance: 3,
    notes: 'Coreloft insulation stays warm in dripping coastal fog.',
  },
  {
    id: 'cl-2026-patagonia-nano-puff',
    category: 'clothing',
    era: 2026,
    brand: 'Patagonia',
    name: 'Nano Puff Hoody (Recycled)',
    weightOz: 12.8,
    volumeLiters: 0.9,
    price: 289,
    waterproof: false,
    warmthRating: 4,
    windResistance: 4,
    notes: 'Recycled PrimaLoft Gold shrugs off damp Pacific air and light drizzle.',
  },
  {
    id: 'cl-2026-smartwool-merino',
    category: 'clothing',
    era: 2026,
    brand: 'Smartwool',
    name: 'Classic All-Season Merino 150',
    weightOz: 5.8,
    volumeLiters: 0.3,
    price: 90,
    waterproof: false,
    warmthRating: 2,
    windResistance: 1,
    notes: 'Core-spun wool layer handles coastal chill and blazing Diablo sun alike.',
  },
  {
    id: 'cl-2026-arcteryx-beta',
    category: 'clothing',
    era: 2026,
    brand: "Arc'teryx",
    name: 'Beta AR Gore-Tex Pro Shell',
    weightOz: 16.2,
    volumeLiters: 0.85,
    price: 600,
    waterproof: true,
    warmthRating: 2,
    windResistance: 5,
    notes: 'Bombproof storm shell for winter atmospheric rivers and extreme coastal gusts.',
  },


  // === FOOTWEAR (8) ===
  {
    id: 'fw-1996-vasque-sundowner',
    category: 'footwear',
    era: 1996,
    brand: 'Vasque',
    name: 'Sundowner GTX Leather Boots',
    weightOz: 49.0,
    volumeLiters: 2.6,
    price: 165,
    waterproof: true,
    notes: 'Classic full-grain leather ankle boots; long break-in period, heavy on steep stairs.',
  },
  {
    id: 'fw-1996-asolo-tps',
    category: 'footwear',
    era: 1996,
    brand: 'Asolo',
    name: 'TPS 520 Leather Backpacker',
    weightOz: 58.0,
    volumeLiters: 2.9,
    price: 240,
    waterproof: true,
    notes: 'Armored ankle protection on sharp rocks; blisters quickly in unseasoned socks.',
  },
  {
    id: 'fw-2006-merrell-moab',
    category: 'footwear',
    era: 2006,
    brand: 'Merrell',
    name: 'Moab Mid Ventilator',
    weightOz: 33.5,
    volumeLiters: 2.0,
    price: 105,
    waterproof: false,
    notes: 'Out-of-box comfort with breathable mesh panels; dries faster than heavy leather.',
  },
  {
    id: 'fw-2006-salomon-quest',
    category: 'footwear',
    era: 2006,
    brand: 'Salomon',
    name: 'Quest 4D GTX',
    weightOz: 45.2,
    volumeLiters: 2.4,
    price: 210,
    waterproof: true,
    notes: 'Athletic chassis grips mud on Purisima slopes while supporting heavy expedition packs.',
  },
  {
    id: 'fw-2016-brooks-cascadia',
    category: 'footwear',
    era: 2016,
    brand: 'Brooks',
    name: 'Cascadia 11 Trail Runner',
    weightOz: 23.4,
    volumeLiters: 1.5,
    price: 120,
    waterproof: false,
    notes: 'Rock-plate protection without bulky boot weight; favorite for fast ridge loops.',
  },
  {
    id: 'fw-2016-altra-lp3',
    category: 'footwear',
    era: 2016,
    brand: 'Altra',
    name: 'Lone Peak 3.0 Zero-Drop',
    weightOz: 20.6,
    volumeLiters: 1.35,
    price: 120,
    waterproof: false,
    notes: 'Wide foot-shaped toe box stops toe-bang on steep Dipsea descents.',
  },
  {
    id: 'fw-2026-altra-lp8',
    category: 'footwear',
    era: 2026,
    brand: 'Altra',
    name: 'Lone Peak 8 Trail Runner',
    weightOz: 21.4,
    volumeLiters: 1.35,
    price: 140,
    waterproof: false,
    notes: 'MaxTrac lugs bite loose Mission Peak dirt and dry quickly after creek crossings.',
  },
  {
    id: 'fw-2026-hoka-speedgoat6',
    category: 'footwear',
    era: 2026,
    brand: 'Hoka',
    name: 'Speedgoat 6 Vibram Megagrip',
    weightOz: 19.6,
    volumeLiters: 1.4,
    price: 155,
    waterproof: false,
    notes: 'Plush stack cushioning + Vibram Megagrip sticks to wet Steep Ravine shale.',
  },


  // === BASE RIGS, HELMETS & ALTIMETERS (10) ===
  {
    id: 'base-1996-velcro-rig',
    category: 'base_rig',
    era: 1996,
    brand: 'Basic Research',
    name: 'Prisma Velcro BASE Rig (Fox 245)',
    weightOz: 184.0,
    volumeLiters: 16.0,
    price: 2100,
    waterproof: false,
    isBaseGear: true,
    notes: 'Bulky early-era Velcro container; requires meticulous pre-jump inspection in wind.',
  },
  {
    id: 'base-2006-morpheus-gargoyle',
    category: 'base_rig',
    era: 2006,
    brand: 'Morpheus',
    name: 'Gargoyle Pin Rig (Troll 265)',
    weightOz: 164.0,
    volumeLiters: 14.5,
    price: 2650,
    waterproof: false,
    isBaseGear: true,
    notes: 'Durable closed-pin container favored for cliff exits and windy landings.',
  },
  {
    id: 'base-2016-squirrel-colugo',
    category: 'base_rig',
    era: 2016,
    brand: 'Squirrel',
    name: 'CRUX Ultralight / Colugo System',
    weightOz: 138.0,
    volumeLiters: 12.0,
    price: 3450,
    waterproof: false,
    isBaseGear: true,
    notes: 'Streamlined hike-and-jump container cutting 3 lbs off classic cliff rigs.',
  },
  {
    id: 'base-2026-squirrel-crux-aura',
    category: 'base_rig',
    era: 2026,
    brand: 'Squirrel',
    name: 'CRUX Hike-Fly Rig + Aura 5',
    weightOz: 122.0,
    volumeLiters: 10.5,
    price: 4200,
    waterproof: false,
    isBaseGear: true,
    notes: 'Modern ultralight hike-and-BASE rig engineered for fast alpine/ridge approaches.',
  },
  {
    id: 'bh-1996-protec',
    category: 'base_helmet',
    era: 1996,
    brand: 'Pro-Tec',
    name: 'Classic Skate Helmet (Open Face)',
    weightOz: 14.2,
    volumeLiters: 2.2,
    price: 45,
    waterproof: true,
    isBaseGear: true,
    notes: 'Basic bump protection; leaves chin exposed on rocky East Bay landings.',
  },
  {
    id: 'bh-2016-cookie-g3',
    category: 'base_helmet',
    era: 2016,
    brand: 'Cookie',
    name: 'G3 Full-Face Helmet',
    weightOz: 26.8,
    volumeLiters: 3.1,
    price: 419,
    waterproof: true,
    isBaseGear: true,
    notes: 'Flip-up visor shields face from 20 mph gusts and tumbling debris.',
  },
  {
    id: 'bh-2026-charly-nolimit',
    category: 'base_helmet',
    era: 2026,
    brand: 'Charly',
    name: 'No Limit Carbon Full-Face',
    weightOz: 22.9,
    volumeLiters: 2.8,
    price: 490,
    waterproof: true,
    isBaseGear: true,
    notes: 'Featherweight carbon shell reducing neck fatigue during steep climbs.',
  },
  {
    id: 'alt-1996-alti2-galaxy',
    category: 'altimeter',
    era: 1996,
    brand: 'Alti-2',
    name: 'Galaxy Analog Wrist Altimeter',
    weightOz: 2.8,
    volumeLiters: 0.06,
    price: 165,
    waterproof: false,
    isBaseGear: true,
    notes: 'Glow-dial mechanical needle; zero batteries required.',
  },
  {
    id: 'alt-2016-lb-viso2',
    category: 'altimeter',
    era: 2016,
    brand: 'L&B',
    name: 'Viso II+ Digital Altimeter',
    weightOz: 1.8,
    volumeLiters: 0.05,
    price: 299,
    waterproof: false,
    isBaseGear: true,
    notes: 'Logs freefall speed, exit altitude, and canopy descent rate automatically.',
  },
  {
    id: 'alt-2026-flysight2',
    category: 'altimeter',
    era: 2026,
    brand: 'FlySight',
    name: 'FlySight 2 Audible GPS Logger',
    weightOz: 1.6,
    volumeLiters: 0.04,
    price: 475,
    waterproof: true,
    isBaseGear: true,
    notes: 'Real-time glide-ratio audio cues straight into helmet earpiece for pinpoint landings.',
  },
];

________________


3. src/data/foodExpansion.ts
export type FoodSource = 'grocery' | 'rei' | 'dehydrator';


export interface FoodExpansionItem {
  id: string;
  source: FoodSource;
  brand: string;
  name: string;
  calories: number;
  weightOz: number; // packed/dry weight
  volumeLiters: number;
  price: number; // USD (raw ingredient cost for DIY dehydrator)
  requiresBoilingWater: boolean;
  notes: string;
  // DIY Dehydrator specifics
  rawIngredientCost?: number;
  dehydrateTimeHours?: number;
  wetWeightOz?: number;
  dryWeightOz?: number;
}


export const FOOD_EXPANSION_CATALOG: FoodExpansionItem[] = [
  // === 15 GROCERY STORE MEALS / SNACKS ===
  {
    id: 'gr-01',
    source: 'grocery',
    brand: "Trader Joe's",
    name: 'Chili & Lime Rolled Corn Tortilla Chips',
    calories: 700,
    weightOz: 5.0,
    volumeLiters: 0.9,
    price: 2.99,
    requiresBoilingWater: false,
    notes: 'High-sodium ridge crunch; crush slightly to cut pack volume.',
  },
  {
    id: 'gr-02',
    source: 'grocery',
    brand: "Trader Joe's",
    name: 'Organic Dried Mango (Unsweetened)',
    calories: 560,
    weightOz: 6.0,
    volumeLiters: 0.35,
    price: 4.49,
    requiresBoilingWater: false,
    notes: 'Dense quick sugar without sticky melted chocolate mess.',
  },
  {
    id: 'gr-03',
    source: 'grocery',
    brand: "Trader Joe's",
    name: 'Peanut Butter Filled Pretzel Nuggets (Half Bag)',
    calories: 1080,
    weightOz: 8.0,
    volumeLiters: 0.75,
    price: 2.99,
    requiresBoilingWater: false,
    notes: 'Classic hiker calorie-per-dollar staple.',
  },
  {
    id: 'gr-04',
    source: 'grocery',
    brand: "Trader Joe's",
    name: 'Just a Handful of Trek Mix',
    calories: 920,
    weightOz: 6.0,
    volumeLiters: 0.32,
    price: 4.99,
    requiresBoilingWater: false,
    notes: 'Balanced nuts, seeds, and dark chocolate.',
  },
  {
    id: 'gr-05',
    source: 'grocery',
    brand: "Trader Joe's",
    name: 'Beef Chomps Sticks (4-Pack)',
    calories: 400,
    weightOz: 4.6,
    volumeLiters: 0.2,
    price: 7.99,
    requiresBoilingWater: false,
    notes: 'Clean protein hit for steady climb energy.',
  },
  {
    id: 'gr-06',
    source: 'grocery',
    brand: 'Costco (Kirkland)',
    name: 'Extra Fancy Mixed Nuts Pouch',
    calories: 1360,
    weightOz: 8.0,
    volumeLiters: 0.45,
    price: 5.50,
    requiresBoilingWater: false,
    notes: '170 kcal/oz powerhouse; reseal carefully to avoid grease leaks.',
  },
  {
    id: 'gr-07',
    source: 'grocery',
    brand: 'Costco (Kirkland)',
    name: 'Chewy Protein Bars (4 Bars)',
    calories: 760,
    weightOz: 5.6,
    volumeLiters: 0.25,
    price: 4.20,
    requiresBoilingWater: false,
    notes: 'Peanut butter & dark chocolate holds together in cool coastal temps.',
  },
  {
    id: 'gr-08',
    source: 'grocery',
    brand: 'Costco (Kirkland)',
    name: 'Sustainably Caught Albacore Tuna Pouches (2x)',
    calories: 320,
    weightOz: 9.0,
    volumeLiters: 0.35,
    price: 3.90,
    requiresBoilingWater: false,
    notes: 'Eat straight from pouch or fold into flour tortillas.',
  },
  {
    id: 'gr-09',
    source: 'grocery',
    brand: 'Costco (Kirkland)',
    name: 'Steak Strips Thick Cut Jerky (4 oz)',
    calories: 360,
    weightOz: 4.0,
    volumeLiters: 0.3,
    price: 5.25,
    requiresBoilingWater: false,
    notes: 'High salt helps prevent cramps on sunny Mount Diablo ascents.',
  },
  {
    id: 'gr-10',
    source: 'grocery',
    brand: 'Costco (Kirkland)',
    name: 'Organic Dried Medjool Dates (6 oz)',
    calories: 480,
    weightOz: 6.0,
    volumeLiters: 0.28,
    price: 3.50,
    requiresBoilingWater: false,
    notes: 'Potassium-rich natural energy bursts.',
  },
  {
    id: 'gr-11',
    source: 'grocery',
    brand: 'Safeway',
    name: 'Mission Flour Tortillas (4x) + Justin’s PB Squeeze',
    calories: 940,
    weightOz: 9.2,
    volumeLiters: 0.42,
    price: 4.79,
    requiresBoilingWater: false,
    notes: 'Un-crushable flat bread alternative to regular loaves.',
  },
  {
    id: 'gr-12',
    source: 'grocery',
    brand: 'Safeway',
    name: 'Knorr Cheddar Broccoli Pasta Side',
    calories: 520,
    weightOz: 4.3,
    volumeLiters: 0.45,
    price: 1.79,
    requiresBoilingWater: true,
    notes: 'Boils in 7 minutes; add olive oil packet for extra calories.',
  },
  {
    id: 'gr-13',
    source: 'grocery',
    brand: 'Safeway',
    name: 'Idahoan Loaded Baked Instant Mashed Potatoes',
    calories: 440,
    weightOz: 4.0,
    volumeLiters: 0.35,
    price: 1.69,
    requiresBoilingWater: true,
    notes: 'Ultra-comforting warm base meal; rehydrates instantly.',
  },
  {
    id: 'gr-14',
    source: 'grocery',
    brand: 'Safeway',
    name: 'Shin Ramyun Noodle Packet + Foil Egg/Oil',
    calories: 620,
    weightOz: 4.8,
    volumeLiters: 0.5,
    price: 2.29,
    requiresBoilingWater: true,
    notes: 'Spicy broth warms you right up after damp coastal fog.',
  },
  {
    id: 'gr-15',
    source: 'grocery',
    brand: 'Safeway',
    name: 'Tillamook Sharp Cheddar Block + Triscuits',
    calories: 860,
    weightOz: 7.5,
    volumeLiters: 0.48,
    price: 6.49,
    requiresBoilingWater: false,
    notes: 'Hard cheddar keeps safe for 48h in Bay Area coastal temps.',
  },


  // === 15 REI DEHYDRATED / FREEZE-DRIED MEALS ===
  {
    id: 'rei-01',
    source: 'rei',
    brand: 'Mountain House',
    name: 'Beef Stroganoff with Noodles',
    calories: 580,
    weightOz: 4.8,
    volumeLiters: 0.9,
    price: 12.95,
    requiresBoilingWater: true,
    notes: 'Classic pouch meal; zero cleanup beyond rinsing spoon.',
  },
  {
    id: 'rei-02',
    source: 'rei',
    brand: 'Mountain House',
    name: 'Chicken Teriyaki with Rice',
    calories: 510,
    weightOz: 4.6,
    volumeLiters: 0.9,
    price: 12.95,
    requiresBoilingWater: true,
    notes: 'Balanced carbs and protein; wait full 9 min for tender rice.',
  },
  {
    id: 'rei-03',
    source: 'rei',
    brand: 'Mountain House',
    name: 'Biscuits & Gravy',
    calories: 570,
    weightOz: 4.4,
    volumeLiters: 0.85,
    price: 11.49,
    requiresBoilingWater: true,
    notes: 'Heavy, savory trailhead-morning comfort food.',
  },
  {
    id: 'rei-04',
    source: 'rei',
    brand: 'Mountain House',
    name: 'Breakfast Skillet (Eggs & Potatoes)',
    calories: 700,
    weightOz: 5.5,
    volumeLiters: 0.95,
    price: 12.95,
    requiresBoilingWater: true,
    notes: 'High-calorie camp breakfast before big summit days.',
  },
  {
    id: 'rei-05',
    source: 'rei',
    brand: 'Peak Refuel',
    name: 'Chicken Pesto Pasta',
    calories: 920,
    weightOz: 6.1,
    volumeLiters: 0.95,
    price: 14.95,
    requiresBoilingWater: true,
    notes: 'Uses less boiling water than competitors and packs 43g protein.',
  },
  {
    id: 'rei-06',
    source: 'rei',
    brand: 'Peak Refuel',
    name: 'Beef Pasta Marinara',
    calories: 850,
    weightOz: 5.8,
    volumeLiters: 0.95,
    price: 14.95,
    requiresBoilingWater: true,
    notes: 'Dense meat sauce ideal after high-mileage ridge loops.',
  },
  {
    id: 'rei-07',
    source: 'rei',
    brand: 'Peak Refuel',
    name: 'Chicken Coconut Curry',
    calories: 880,
    weightOz: 5.9,
    volumeLiters: 0.95,
    price: 14.95,
    requiresBoilingWater: true,
    notes: 'Rich coconut fat boosts calorie density nicely.',
  },
  {
    id: 'rei-08',
    source: 'rei',
    brand: 'Peak Refuel',
    name: 'Strawberry Granola (Cold or Hot)',
    calories: 620,
    weightOz: 4.5,
    volumeLiters: 0.75,
    price: 9.95,
    requiresBoilingWater: false,
    notes: 'Zero stove required; great when wind shuts down flame.',
  },
  {
    id: 'rei-09',
    source: 'rei',
    brand: 'Good To-Go',
    name: 'Thai Curry',
    calories: 800,
    weightOz: 6.6,
    volumeLiters: 0.95,
    price: 14.95,
    requiresBoilingWater: true,
    notes: 'Award-winning dehydrated jasmine rice & coconut broth; allow 20 min soak.',
  },
  {
    id: 'rei-10',
    source: 'rei',
    brand: 'Good To-Go',
    name: 'Herbed Mushroom Risotto',
    calories: 690,
    weightOz: 5.9,
    volumeLiters: 0.9,
    price: 14.95,
    requiresBoilingWater: true,
    notes: 'Creamy arborio rice pairing well with foraged trailside knowledge.',
  },
  {
    id: 'rei-11',
    source: 'rei',
    brand: 'Good To-Go',
    name: 'Mexican Quinoa Bowl',
    calories: 760,
    weightOz: 6.2,
    volumeLiters: 0.95,
    price: 14.95,
    requiresBoilingWater: true,
    notes: 'High-fiber plant-based complete meal.',
  },
  {
    id: 'rei-12',
    source: 'rei',
    brand: 'Good To-Go',
    name: 'Bibimbap (Korean Rice Bowl)',
    calories: 720,
    weightOz: 6.0,
    volumeLiters: 0.95,
    price: 14.95,
    requiresBoilingWater: true,
    notes: 'Savory gochujang heat cuts straight through marine-layer chill.',
  },
  {
    id: 'rei-13',
    source: 'rei',
    brand: "Backpacker's Pantry",
    name: 'Pad Thai with Peanuts',
    calories: 780,
    weightOz: 6.8,
    volumeLiters: 1.0,
    price: 12.95,
    requiresBoilingWater: true,
    notes: 'Includes separate peanut & lime packets; huge two-serving pouch.',
  },
  {
    id: 'rei-14',
    source: 'rei',
    brand: "Backpacker's Pantry",
    name: 'Chana Masala',
    calories: 640,
    weightOz: 6.3,
    volumeLiters: 0.9,
    price: 11.95,
    requiresBoilingWater: true,
    notes: 'Vegan spiced chickpea dish; light and aromatic.',
  },
  {
    id: 'rei-15',
    source: 'rei',
    brand: "Backpacker's Pantry",
    name: 'Dark Chocolate Cheesecake (No-Cook)',
    calories: 560,
    weightOz: 3.9,
    volumeLiters: 0.5,
    price: 8.95,
    requiresBoilingWater: false,
    notes: 'Mix with cold creek water for a morale-boosting summit dessert.',
  },


  // === 12 DIY DEHYDRATOR RECIPES ===
  {
    id: 'diy-01',
    source: 'dehydrator',
    brand: 'DIY Home Lab',
    name: 'Barking Good Turkey Chili',
    calories: 680,
    weightOz: 5.1,
    dryWeightOz: 5.1,
    wetWeightOz: 17.5,
    volumeLiters: 0.48,
    price: 4.10,
    rawIngredientCost: 4.10,
    dehydrateTimeHours: 10,
    requiresBoilingWater: true,
    notes: '93% lean ground turkey + kidney beans + breadcrumbs keep fat low so it rehydrates cleanly.',
  },
  {
    id: 'diy-02',
    source: 'dehydrator',
    brand: 'DIY Home Lab',
    name: 'Refried Black Bean & Salsa Leather',
    calories: 590,
    weightOz: 4.6,
    dryWeightOz: 4.6,
    wetWeightOz: 14.0,
    volumeLiters: 0.35,
    price: 2.35,
    rawIngredientCost: 2.35,
    dehydrateTimeHours: 8,
    requiresBoilingWater: true,
    notes: 'Roll with crushed corn chips and cheddar for elite trail burritos.',
  },
  {
    id: 'diy-03',
    source: 'dehydrator',
    brand: 'DIY Home Lab',
    name: 'Shiitake & Miso Ramen Boost',
    calories: 480,
    weightOz: 3.2,
    dryWeightOz: 3.2,
    wetWeightOz: 11.0,
    volumeLiters: 0.4,
    price: 2.80,
    rawIngredientCost: 2.80,
    dehydrateTimeHours: 7,
    requiresBoilingWater: true,
    notes: 'Sliced shiitake, scallions, bok choy, and dehydrated miso paste.',
  },
  {
    id: 'diy-04',
    source: 'dehydrator',
    brand: 'DIY Home Lab',
    name: 'Teriyaki Beef Jerky (London Broil)',
    calories: 440,
    weightOz: 4.0,
    dryWeightOz: 4.0,
    wetWeightOz: 12.2,
    volumeLiters: 0.25,
    price: 5.40,
    rawIngredientCost: 5.40,
    dehydrateTimeHours: 6,
    requiresBoilingWater: false,
    notes: 'Soy, ginger, garlic, and brown sugar marinade dried at 160°F.',
  },
  {
    id: 'diy-05',
    source: 'dehydrator',
    brand: 'DIY Home Lab',
    name: 'Apple Cinnamon Fruit Leather',
    calories: 320,
    weightOz: 2.8,
    dryWeightOz: 2.8,
    wetWeightOz: 10.5,
    volumeLiters: 0.14,
    price: 1.45,
    rawIngredientCost: 1.45,
    dehydrateTimeHours: 9,
    requiresBoilingWater: false,
    notes: 'Unsweetened applesauce blended with honey & lemon juice.',
  },
  {
    id: 'diy-06',
    source: 'dehydrator',
    brand: 'DIY Home Lab',
    name: 'Bolognese Pasta Sauce Leather + Penne',
    calories: 740,
    weightOz: 5.6,
    dryWeightOz: 5.6,
    wetWeightOz: 18.0,
    volumeLiters: 0.55,
    price: 3.60,
    rawIngredientCost: 3.60,
    dehydrateTimeHours: 11,
    requiresBoilingWater: true,
    notes: 'Cooked pasta dries brittle and halves boil time in camp.',
  },
  {
    id: 'diy-07',
    source: 'dehydrator',
    brand: 'DIY Home Lab',
    name: 'Sweet Potato & Coconut Red Curry',
    calories: 650,
    weightOz: 4.9,
    dryWeightOz: 4.9,
    wetWeightOz: 16.5,
    volumeLiters: 0.5,
    price: 3.25,
    rawIngredientCost: 3.25,
    dehydrateTimeHours: 10,
    requiresBoilingWater: true,
    notes: 'Use powdered coconut milk post-dehydration so sauce stays shelf-stable.',
  },
  {
    id: 'diy-08',
    source: 'dehydrator',
    brand: 'DIY Home Lab',
    name: 'Crispy Hummus Powder Blend',
    calories: 510,
    weightOz: 3.8,
    dryWeightOz: 3.8,
    wetWeightOz: 11.2,
    volumeLiters: 0.25,
    price: 1.95,
    rawIngredientCost: 1.95,
    dehydrateTimeHours: 8,
    requiresBoilingWater: false,
    notes: 'Pulse dried chickpea puree to powder; stir in cold water + olive oil on trail.',
  },
  {
    id: 'diy-09',
    source: 'dehydrator',
    brand: 'DIY Home Lab',
    name: 'Banana Chia Peanut Butter Bites',
    calories: 540,
    weightOz: 3.6,
    dryWeightOz: 3.6,
    wetWeightOz: 9.8,
    volumeLiters: 0.22,
    price: 1.85,
    rawIngredientCost: 1.85,
    dehydrateTimeHours: 9,
    requiresBoilingWater: false,
    notes: 'Chewy no-cook energy coins packed with potassium.',
  },
  {
    id: 'diy-10',
    source: 'dehydrator',
    brand: 'DIY Home Lab',
    name: 'Red Lentil Dal & Jasmine Rice',
    calories: 710,
    weightOz: 5.5,
    dryWeightOz: 5.5,
    wetWeightOz: 17.8,
    volumeLiters: 0.52,
    price: 2.60,
    rawIngredientCost: 2.60,
    dehydrateTimeHours: 9,
    requiresBoilingWater: true,
    notes: 'Tumeric, cumin, ginger, and lentils rehydrate silky in 10 min cozy soak.',
  },
  {
    id: 'diy-11',
    source: 'dehydrator',
    brand: 'DIY Home Lab',
    name: 'Spiced Pumpkin Seeds & Kale Chips',
    calories: 430,
    weightOz: 2.9,
    dryWeightOz: 2.9,
    wetWeightOz: 8.6,
    volumeLiters: 0.55,
    price: 2.40,
    rawIngredientCost: 2.40,
    dehydrateTimeHours: 5,
    requiresBoilingWater: false,
    notes: 'Featherlight crunch packed with magnesium and trace minerals.',
  },
  {
    id: 'diy-12',
    source: 'dehydrator',
    brand: 'DIY Home Lab',
    name: 'Wild-Style Chanterelle & Garlic Risotto',
    calories: 690,
    weightOz: 5.3,
    dryWeightOz: 5.3,
    wetWeightOz: 16.0,
    volumeLiters: 0.5,
    price: 4.95,
    rawIngredientCost: 4.95,
    dehydrateTimeHours: 9,
    requiresBoilingWater: true,
    notes: 'Earthy dried mushrooms, arborio rice, nutritional yeast, and thyme.',
  },
];

________________


4. src/data/weatherEngine.ts
import type { BayAreaRegion, WindExposure } from './trailsExpansion';


export type Season = 'winter' | 'spring' | 'summer' | 'fall';
export type TimeOfDay = 'dawn' | 'morning' | 'midday' | 'afternoon' | 'dusk' | 'night';


export type SkyCondition =
  | 'clear'
  | 'partly_cloudy'
  | 'marine_layer_fog'
  | 'overcast'
  | 'light_drizzle'
  | 'atmospheric_river_rain'
  | 'diablo_wind_haze';


export interface WeatherSnapshot {
  season: Season;
  timeOfDay: TimeOfDay;
  region: BayAreaRegion;
  tempF: number;
  feelsLikeF: number;
  humidityPct: number;
  windMph: number;
  windGustMph: number;
  windDirectionDeg: number; // meteorological bearing (0 = N, 270 = W, 315 = NW)
  windDirectionLabel: string;
  rainProbabilityPct: number;
  precipitationMmPerHr: number;
  visibilityMiles: number;
  condition: SkyCondition;
  advisory: string | null;
  safeToBaseJump: boolean;
}


export interface WeatherForecast {
  current: WeatherSnapshot;
  next3Steps: WeatherSnapshot[];
}


const TIME_ORDER: TimeOfDay[] = ['dawn', 'morning', 'midday', 'afternoon', 'dusk', 'night'];


const EXPOSURE_WIND_MULTIPLIER: Record<WindExposure, number> = {
  low: 0.55,
  moderate: 0.85,
  high: 1.15,
  extreme: 1.45,
};


function bearingToLabel(deg: number): string {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const idx = Math.round(((deg % 360) + 360) % 360 / 45) % 8;
  return dirs[idx];
}


function deterministicHash(seed: string): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return ((h >>> 0) % 1000) / 1000; // 0..0.999
}


function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}


function getBaseTemps(season: Season, region: BayAreaRegion): { low: number; high: number } {
  const table: Record<Season, Record<BayAreaRegion, { low: number; high: number }>> = {
    winter: {
      coast: { low: 45, high: 58 },
      east_bay_inland: { low: 39, high: 59 },
      north_bay_redwoods: { low: 41, high: 56 },
      bay_island: { low: 44, high: 57 },
    },
    spring: {
      coast: { low: 48, high: 62 },
      east_bay_inland: { low: 46, high: 72 },
      north_bay_redwoods: { low: 45, high: 65 },
      bay_island: { low: 49, high: 64 },
    },
    summer: {
      coast: { low: 52, high: 63 },
      east_bay_inland: { low: 58, high: 91 },
      north_bay_redwoods: { low: 51, high: 72 },
      bay_island: { low: 53, high: 68 },
    },
    fall: {
      coast: { low: 51, high: 68 },
      east_bay_inland: { low: 50, high: 80 },
      north_bay_redwoods: { low: 48, high: 70 },
      bay_island: { low: 52, high: 70 },
    },
  };
  return table[season][region];
}


function getDiurnalFactor(timeOfDay: TimeOfDay): number {
  switch (timeOfDay) {
    case 'dawn': return 0.05;
    case 'morning': return 0.42;
    case 'midday': return 0.85;
    case 'afternoon': return 1.0;
    case 'dusk': return 0.55;
    case 'night': return 0.12;
  }
}


export function generateWeatherSnapshot(params: {
  season: Season;
  timeOfDay: TimeOfDay;
  region: BayAreaRegion;
  windExposure?: WindExposure;
  elevationFt?: number;
  daySeed?: number;
}): WeatherSnapshot {
  const {
    season,
    timeOfDay,
    region,
    windExposure = 'moderate',
    elevationFt = 800,
    daySeed = 1,
  } = params;


  const r1 = deterministicHash(`${season}-${timeOfDay}-${region}-${daySeed}-a`);
  const r2 = deterministicHash(`${season}-${timeOfDay}-${region}-${daySeed}-b`);


  const { low, high } = getBaseTemps(season, region);
  const diurnal = getDiurnalFactor(timeOfDay);
  const lapseDropF = (elevationFt / 1000) * 3.5;


  let tempF = low + (high - low) * diurnal - lapseDropF + (r1 - 0.5) * 6;
  let humidityPct = region === 'coast' ? 76 : region === 'north_bay_redwoods' ? 72 : region === 'bay_island' ? 68 : 44;
  let windMph = 7 + r2 * 8;
  let windDirectionDeg = 290; // Typical NW Pacific inflow
  let rainProbabilityPct = season === 'winter' ? 42 : season === 'spring' ? 18 : season === 'fall' ? 12 : 3;
  let precipitationMmPerHr = 0;
  let visibilityMiles = 10;
  let condition: SkyCondition = 'clear';
  let advisory: string | null = null;


  // Marine layer fog (spring/summer/early fall on coast, bay island, redwoods)
  const marineFogLikely =
    (season === 'summer' || season === 'spring') &&
    region !== 'east_bay_inland' &&
    (timeOfDay === 'dawn' || timeOfDay === 'morning' || timeOfDay === 'dusk' || timeOfDay === 'night');


  if (marineFogLikely && r1 > 0.25) {
    condition = 'marine_layer_fog';
    humidityPct = clamp(humidityPct + 18, 75, 98);
    visibilityMiles = Number((0.4 + r2 * 1.4).toFixed(1));
    precipitationMmPerHr = region === 'north_bay_redwoods' ? 0.3 : 0.1;
    advisory = 'Dense marine layer fog reducing visibility; keep navigation handy and protect down gear.';
  }


  // Afternoon Mission Peak / East Bay ridge gust spikes
  if (region === 'east_bay_inland' && (timeOfDay === 'afternoon' || timeOfDay === 'dusk')) {
    windMph += 8 + r1 * 8;
    humidityPct = clamp(humidityPct - 12, 18, 70);
  }


  // Diablo winds (dry offshore NE winds in Fall, occasionally late Spring)
  const diabloEvent = season === 'fall' && r2 > 0.72;
  if (diabloEvent) {
    condition = 'diablo_wind_haze';
    windDirectionDeg = 45; // NE offshore
    windMph += 12 + r1 * 10;
    tempF += 7;
    humidityPct = clamp(16 + r2 * 14, 12, 32);
    visibilityMiles = 6.5;
    advisory = 'Diablo offshore wind event: dry, gusty NE winds elevate fire risk and stove flameouts.';
  }


  // Winter atmospheric river
  const atmosphericRiver = season === 'winter' && r1 > 0.68;
  if (atmosphericRiver) {
    condition = 'atmospheric_river_rain';
    rainProbabilityPct = 92;
    precipitationMmPerHr = Number((3.2 + r2 * 5.8).toFixed(1));
    humidityPct = clamp(90 + r2 * 8, 88, 99);
    windDirectionDeg = 205; // SSW warm subtropical plume
    windMph += 11 + r2 * 9;
    visibilityMiles = Number((1.0 + r1 * 1.5).toFixed(1));
    advisory = 'Winter atmospheric river warning: heavy rain, saturated soils, flash runoff, and wet-gear hazard.';
  } else if (season === 'winter' && rainProbabilityPct > 35 && r2 > 0.55) {
    condition = 'light_drizzle';
    precipitationMmPerHr = 0.8;
    visibilityMiles = 4.5;
  } else if (condition === 'clear' && r2 > 0.6) {
    condition = 'partly_cloudy';
  }


  // Apply terrain exposure multiplier
  const exposureMult = EXPOSURE_WIND_MULTIPLIER[windExposure];
  windMph = Math.round(clamp(windMph * exposureMult, 2, 48));
  const windGustMph = Math.round(windMph * (1.28 + r2 * 0.25));


  // Wind chill / heat index approximation for feelsLikeF
  let feelsLikeF = tempF;
  if (tempF <= 55 && windMph >= 8) {
    feelsLikeF = 35.74 + 0.6215 * tempF - 35.75 * Math.pow(windMph, 0.16) + 0.4275 * tempF * Math.pow(windMph, 0.16);
  } else if (tempF >= 82 && humidityPct >= 40) {
    feelsLikeF = tempF + (humidityPct - 40) * 0.12;
  }


  const safeToBaseJump = windGustMph <= 22 && condition !== 'atmospheric_river_rain' && visibilityMiles >= 1.5;


  if (!advisory && windGustMph > 22) {
    advisory = `High gusts (${windGustMph} mph) exceed safe 22 mph BASE jump ceiling.`;
  }


  return {
    season,
    timeOfDay,
    region,
    tempF: Math.round(tempF),
    feelsLikeF: Math.round(feelsLikeF),
    humidityPct: Math.round(humidityPct),
    windMph,
    windGustMph,
    windDirectionDeg,
    windDirectionLabel: bearingToLabel(windDirectionDeg),
    rainProbabilityPct: Math.round(rainProbabilityPct),
    precipitationMmPerHr,
    visibilityMiles,
    condition,
    advisory,
    safeToBaseJump,
  };
}


export function getWeatherForecast(params: {
  season: Season;
  timeOfDay: TimeOfDay;
  region: BayAreaRegion;
  windExposure?: WindExposure;
  elevationFt?: number;
  daySeed?: number;
}): WeatherForecast {
  const current = generateWeatherSnapshot(params);
  const startIdx = TIME_ORDER.indexOf(params.timeOfDay);
  const next3Steps: WeatherSnapshot[] = [1, 2, 3].map((offset) => {
    const absoluteIdx = startIdx + offset;
    const nextTime = TIME_ORDER[absoluteIdx % TIME_ORDER.length];
    const nextDaySeed = (params.daySeed ?? 1) + Math.floor(absoluteIdx / TIME_ORDER.length);
    return generateWeatherSnapshot({
      ...params,
      timeOfDay: nextTime,
      daySeed: nextDaySeed,
    });
  });


  return { current, next3Steps };
}

________________


5. src/data/trailEvents.ts
import type { TrailTerrain } from './trailsExpansion';
import type { WeatherSnapshot } from './weatherEngine';


export type EventCategory =
  | 'flora_fauna'
  | 'gear_check'
  | 'weather_hazard'
  | 'lnt_ranger'
  | 'navigation'
  | 'terrain_physiology'
  | 'morale';


export interface EventContext {
  terrain: TrailTerrain;
  weather: WeatherSnapshot;
  hasDryBag: boolean;
  hasCottonLayer: boolean;
  hasWindResistantStove: boolean; // e.g., SOTO WindMaster vs BRS-3000T
  hasTrekkingPoles: boolean;
  hasHeadlamp: boolean;
  hasSatelliteComm: boolean;
  hasWaterFilter: boolean;
  campDistanceToWaterFt: number;
  onTrailPathOnly: boolean;
  tidalHazardTrail: boolean;
}


export interface EventEffect {
  hpDelta?: number;
  energyDelta?: number;
  hydrationDelta?: number;
  moraleDelta?: number;
  wetnessDeltaPct?: number;
  delayMinutes?: number;
  xpDelta?: number;
  message: string;
}


export interface TrailEvent {
  id: string;
  title: string;
  category: EventCategory;
  severity: 'info' | 'warning' | 'danger';
  linkedSpecies?: string;
  description: string;
  triggers: (ctx: EventContext) => boolean;
  resolve: (ctx: EventContext) => EventEffect;
}


export const BAY_AREA_TRAIL_EVENTS: TrailEvent[] = [
  {
    id: 'ev-01-poison-oak',
    title: 'Pacific Poison Oak Brush Contact',
    category: 'flora_fauna',
    severity: 'warning',
    linkedSpecies: 'Pacific Poison Oak',
    description: 'Glossy leaves-of-three overhang the narrow singletrack right at shin height.',
    triggers: (ctx) => ['coastal_bluff', 'redwood_canyon', 'oak_grassland', 'creek_gorge'].includes(ctx.terrain),
    resolve: (ctx) =>
      ctx.hasCottonLayer
        ? { hpDelta: -6, moraleDelta: -8, message: 'Oily urushiol brushed your jeans—wash carefully before touching camp gear.' }
        : { hpDelta: -2, message: 'Quick footwork minimized brush contact; rinse skin at next trailhead spigot.' },
  },
  {
    id: 'ev-02-cattle-gate',
    title: 'Mission Peak Cattle Gate Blockage',
    category: 'flora_fauna',
    severity: 'info',
    description: 'A stubborn Hereford herd crowds the latched pasture gate along the fire road.',
    triggers: (ctx) => ctx.terrain === 'oak_grassland',
    resolve: () => ({ delayMinutes: 12, moraleDelta: 3, message: 'Give the cows a calm wide berth and re-latch the gate cleanly behind you.' }),
  },
  {
    id: 'ev-03-tick-check',
    title: 'Tall Grass Tick Check',
    category: 'flora_fauna',
    severity: 'warning',
    description: 'Knee-high dried oat grass brushes directly across your ankles and socks.',
    triggers: (ctx) => ctx.terrain === 'oak_grassland' || ctx.terrain === 'chaparral_ridge',
    resolve: () => ({ delayMinutes: 6, hpDelta: -1, message: 'Caught two western black-legged ticks crawling above your sock cuff.' }),
  },
  {
    id: 'ev-04-wet-down-bag',
    title: 'Soaked Down Sleeping Bag',
    category: 'gear_check',
    severity: 'danger',
    description: 'Driving rain and pack seam leaks threaten your insulated sleep system.',
    triggers: (ctx) => ctx.weather.precipitationMmPerHr > 0.5 || ctx.weather.humidityPct > 88,
    resolve: (ctx) =>
      ctx.hasDryBag
        ? { wetnessDeltaPct: 0, moraleDelta: 5, message: 'Your Dry Bag kept every ounce of down loft completely bone-dry.' }
        : { wetnessDeltaPct: 35, moraleDelta: -18, energyDelta: -15, message: 'No Dry Bag! Your down bag absorbed moisture and lost half its warmth.' },
  },
  {
    id: 'ev-05-stove-flameout',
    title: 'Exposed Ridge Stove Flameout',
    category: 'gear_check',
    severity: 'warning',
    description: 'Crosswinds hammer your cooking spot as water refuses to reach a rolling boil.',
    triggers: (ctx) => ctx.weather.windGustMph >= 16 && ['exposed_summit', 'chaparral_ridge', 'coastal_bluff'].includes(ctx.terrain),
    resolve: (ctx) =>
      ctx.hasWindResistantStove
        ? { delayMinutes: 4, energyDelta: 12, message: 'Regulated burner (SOTO WindMaster style) held flame cleanly through gusts.' }
        : { delayMinutes: 18, moraleDelta: -8, hydrationDelta: -5, message: 'Ultralight stove sputtered repeatedly—burnt extra fuel and settled for lukewarm soup.' },
  },
  {
    id: 'ev-06-ranger-lnt-water',
    title: 'Ranger LNT Camp Distance Check',
    category: 'lnt_ranger',
    severity: 'danger',
    description: 'A uniformed park ranger inspects camp setups along the creek corridor.',
    triggers: (ctx) => ctx.campDistanceToWaterFt < 200 || ctx.onTrailPathOnly,
    resolve: (ctx) =>
      ctx.campDistanceToWaterFt < 200
        ? { moraleDelta: -15, delayMinutes: 25, message: 'Citation warning: camp pitched less than 200 ft from water source. Relocate now.' }
        : { xpDelta: 10, message: 'Passed LNT inspection with flying colors—clean perimeter and proper distance.' },
  },
  {
    id: 'ev-07-tide-cutoff',
    title: 'Wildcat Beach High Tide Cutoff',
    category: 'weather_hazard',
    severity: 'danger',
    description: 'Rolling Pacific whitewater pushes high up against the crumbling dark cliff wall.',
    triggers: (ctx) => ctx.tidalHazardTrail && (ctx.terrain === 'beach' || ctx.terrain === 'rock_scramble'),
    resolve: () => ({ delayMinutes: 30, hpDelta: -4, moraleDelta: -10, message: 'Incoming surge cut off the lower sand—detour up the steep Coast Trail bluff.' }),
  },
  {
    id: 'ev-08-hypothermia-threshold',
    title: 'Hypothermia Chill Warning',
    category: 'weather_hazard',
    severity: 'danger',
    description: 'Cold marine wind pulls core warmth out faster than your legs can replace it.',
    triggers: (ctx) => ctx.weather.feelsLikeF <= 44 && ctx.weather.windMph >= 12,
    resolve: (ctx) =>
      ctx.hasCottonLayer
        ? { hpDelta: -14, energyDelta: -18, message: 'Wet cotton accelerates heat loss rapidly. Swap into dry fleece or shell immediately.' }
        : { hpDelta: -4, energyDelta: -6, message: 'Synthetic/merino layering blunted the chill; keep moving to maintain body heat.' },
  },
  {
    id: 'ev-09-heatstroke-risk',
    title: 'Inland Heat Exposure Alert',
    category: 'weather_hazard',
    severity: 'danger',
    description: 'Radiant heat off dry chaparral pushes trailside temps toward heatstroke territory.',
    triggers: (ctx) => ctx.weather.feelsLikeF >= 90,
    resolve: () => ({ hydrationDelta: -22, energyDelta: -14, message: 'Chug electrolytes in shade before pushing another vertical climb.' }),
  },
  {
    id: 'ev-10-rattlesnake',
    title: 'Northern Pacific Rattlesnake Coil',
    category: 'flora_fauna',
    severity: 'danger',
    description: 'A dry buzzing rattle vibrates directly beneath a warm boulder lip.',
    triggers: (ctx) => ctx.terrain === 'chaparral_ridge' || ctx.terrain === 'rock_scramble',
    resolve: () => ({ delayMinutes: 8, moraleDelta: -6, message: 'Stepped back calmly and waited for the rattlesnake to slide off trail.' }),
  },
  {
    id: 'ev-11-banana-slug',
    title: 'Banana Slug Crossing',
    category: 'flora_fauna',
    severity: 'info',
    description: 'Bright yellow Ariolimax slugs glide across wet redwood needles.',
    triggers: (ctx) => ctx.terrain === 'redwood_canyon' || ctx.terrain === 'creek_gorge',
    resolve: () => ({ moraleDelta: 6, xpDelta: 5, message: 'Classic Northern California trail blessing; stepped lightly around them.' }),
  },
  {
    id: 'ev-12-fog-whiteout',
    title: 'Ridge Fog Disorientation',
    category: 'navigation',
    severity: 'warning',
    description: 'Visibility collapses below half a mile as thick fog erases distant landmarks.',
    triggers: (ctx) => ctx.weather.visibilityMiles <= 1.2,
    resolve: (ctx) =>
      ctx.hasSatelliteComm
        ? { delayMinutes: 5, xpDelta: 8, message: 'GPS track locked tight—stayed dead center on trail through the whiteout.' }
        : { delayMinutes: 22, energyDelta: -8, message: 'Missed a faint junction fork in the soup and had to backtrack 0.4 mi.' },
  },
  {
    id: 'ev-13-mud-slip',
    title: 'Slick Clay Switchback Slide',
    category: 'terrain_physiology',
    severity: 'warning',
    description: 'Waterlogged clay turns downhill steps into grease.',
    triggers: (ctx) => ctx.weather.precipitationMmPerHr > 0.2 && ctx.terrain !== 'paved_path',
    resolve: (ctx) =>
      ctx.hasTrekkingPoles
        ? { energyDelta: -3, message: 'Trekking poles saved a hard tumble and kept pack balance locked.' }
        : { hpDelta: -5, energyDelta: -7, wetnessDeltaPct: 12, message: 'Boots skidded out onto muddy elbows.' },
  },
  {
    id: 'ev-14-dusk-darkness',
    title: 'Fast Dusk Shadows in Canyon',
    category: 'navigation',
    severity: 'warning',
    description: 'Redwood canopy steals the last ambient daylight 25 minutes before sunset.',
    triggers: (ctx) => ctx.weather.timeOfDay === 'dusk' || ctx.weather.timeOfDay === 'night',
    resolve: (ctx) =>
      ctx.hasHeadlamp
        ? { xpDelta: 5, message: 'Clicked headlamp on early and cruised calmly down rooty switchbacks.' }
        : { delayMinutes: 25, hpDelta: -4, moraleDelta: -10, message: 'No headlamp! Slow stumbling crawl relying on dim phone glow.' },
  },
  {
    id: 'ev-15-turkey-vultures',
    title: 'Kettle of Turkey Vultures',
    category: 'flora_fauna',
    severity: 'info',
    description: 'Six vultures catch rising thermal columns right off the ridge edge.',
    triggers: (ctx) => ctx.terrain === 'exposed_summit' || ctx.terrain === 'coastal_bluff',
    resolve: () => ({ moraleDelta: 5, xpDelta: 4, message: 'Strong updraft confirmed—good indicator of shifting ridge winds.' }),
  },
  {
    id: 'ev-16-dry-creek-bed',
    title: 'Seasonal Creek Bone Dry',
    category: 'weather_hazard',
    severity: 'warning',
    description: 'The marked blue line on the old map holds only cracked pale pebbles.',
    triggers: (ctx) => ctx.weather.season === 'summer' || ctx.weather.season === 'fall',
    resolve: () => ({ hydrationDelta: -12, moraleDelta: -5, message: 'Ration remaining bottle water until the next dependable trailhead spigot.' }),
  },
  {
    id: 'ev-17-creek-refill',
    title: 'Clear Spring Refill Stop',
    category: 'gear_check',
    severity: 'info',
    description: 'Cold filtered mountain water trickles steadily through mossy basalt.',
    triggers: (ctx) => ctx.terrain === 'creek_gorge',
    resolve: (ctx) =>
      ctx.hasWaterFilter
        ? { hydrationDelta: 35, moraleDelta: 8, message: 'Filtered a crisp cold liter fast—huge morale lift.' }
        : { hpDelta: -6, hydrationDelta: 15, message: 'No water filter—risked drinking untreated runoff.' },
  },
  {
    id: 'ev-18-wild-turkeys',
    title: 'Aggressive Wild Turkey Flock',
    category: 'flora_fauna',
    severity: 'info',
    description: 'Territorial East Bay turkeys fan feathers across the trail bend.',
    triggers: (ctx) => ctx.terrain === 'oak_grassland',
    resolve: () => ({ delayMinutes: 4, moraleDelta: 4, message: 'Raised poles casually and edged past the loud strutting flock.' }),
  },
  {
    id: 'ev-19-coastal-lupine',
    title: 'Coastal Lupine Bloom',
    category: 'morale',
    severity: 'info',
    description: 'Vibrant violet bushes blanket the headland slopes against deep blue Pacific surf.',
    triggers: (ctx) => ctx.terrain === 'coastal_bluff' && ctx.weather.season === 'spring',
    resolve: () => ({ moraleDelta: 12, xpDelta: 6, message: 'Paused for a quick breath and trail photo.' }),
  },
  {
    id: 'ev-20-scree-ankle',
    title: 'Loose Shale Ankle Roll',
    category: 'terrain_physiology',
    severity: 'warning',
    description: 'Ball-bearing gravel slides unexpectedly under your heel.',
    triggers: (ctx) => ctx.terrain === 'rock_scramble' || ctx.terrain === 'exposed_summit',
    resolve: (ctx) =>
      ctx.hasTrekkingPoles
        ? { hpDelta: -1, message: 'Planting a pole immediately halted the twist.' }
        : { hpDelta: -7, delayMinutes: 10, message: 'Twanged outer ankle ligament—retie laces tighter.' },
  },
  {
    id: 'ev-21-dead-cell-zone',
    title: 'Zero Cell Coverage Check-In',
    category: 'navigation',
    severity: 'info',
    description: 'Phone switches to SOS-only deep inside the coastal canyon shadow.',
    triggers: (ctx) => ctx.terrain === 'redwood_canyon' || ctx.terrain === 'creek_gorge',
    resolve: (ctx) =>
      ctx.hasSatelliteComm
        ? { moraleDelta: 8, message: 'Fired off a quick satellite preset ping back home.' }
        : { moraleDelta: -3, message: 'Offline mode engaged; rely on memorized junctions.' },
  },
  {
    id: 'ev-22-wind-blasted-dust',
    title: 'Grit & Dust Storm Gust',
    category: 'weather_hazard',
    severity: 'warning',
    description: 'Fierce gusts launch dry topsoil straight into eyes and teeth.',
    triggers: (ctx) => ctx.weather.windGustMph >= 24 && ctx.weather.humidityPct < 45,
    resolve: () => ({ moraleDelta: -7, hpDelta: -2, message: 'Shielded eyes with sunglasses/buff and kept head low.' }),
  },
  {
    id: 'ev-23-whale-spout',
    title: 'Migrating Gray Whale Spout',
    category: 'morale',
    severity: 'info',
    description: 'Misty twin V-plumes rise offshore beyond the kelp line.',
    triggers: (ctx) => ctx.terrain === 'coastal_bluff' && (ctx.weather.season === 'winter' || ctx.weather.season === 'spring'),
    resolve: () => ({ moraleDelta: 14, xpDelta: 8, message: 'Unforgettable Pacific crossing moment.' }),
  },
  {
    id: 'ev-24-mountain-lion-print',
    title: 'Fresh Puma Track in Damp Silt',
    category: 'flora_fauna',
    severity: 'warning',
    description: 'A wide paw print with zero claw marks leads straight down the creek edge.',
    triggers: (ctx) => ctx.terrain === 'redwood_canyon' || ctx.terrain === 'chaparral_ridge',
    resolve: () => ({ moraleDelta: -4, xpDelta: 6, message: 'Made yourself look big, kept eyes scanning ridges, and stayed brisk.' }),
  },
  {
    id: 'ev-25-golden-hour-ridge',
    title: 'Golden Hour Bay Inversion',
    category: 'morale',
    severity: 'info',
    description: 'Warm amber sunlight gilds the top of the fog carpet stretching across San Francisco.',
    triggers: (ctx) => ctx.weather.timeOfDay === 'dusk' && ctx.terrain === 'exposed_summit',
    resolve: () => ({ moraleDelta: 15, xpDelta: 10, message: 'Pure magic above the cloud deck.' }),
  },
  {
    id: 'ev-26-blister-hotspot',
    title: 'Heel Blister Hot Spot',
    category: 'terrain_physiology',
    severity: 'warning',
    description: 'Friction builds fast against your heel cup on sustained uphill pitch.',
    triggers: (ctx) => ctx.weather.tempF >= 70,
    resolve: () => ({ delayMinutes: 8, hpDelta: -3, message: 'Stopped early to tape moleskin before a blister could pop.' }),
  },
  {
    id: 'ev-27-diablo-fire-closure',
    title: 'Red Flag Wind Advisory',
    category: 'weather_hazard',
    severity: 'danger',
    description: 'Dry offshore gusts drop relative humidity into the teens; open stoves banned.',
    triggers: (ctx) => ctx.weather.condition === 'diablo_wind_haze',
    resolve: () => ({ moraleDelta: -6, message: 'Switched strictly to cold-soak / no-cook food options tonight.' }),
  },
  {
    id: 'ev-28-chanterelle-patch',
    title: 'Golden Chanterelle Sighting',
    category: 'morale',
    severity: 'info',
    linkedSpecies: 'Cantharellus californicus',
    description: 'Bright apricot trumpets peek through damp oak leaf litter.',
    triggers: (ctx) => ctx.weather.season === 'winter' && (ctx.terrain === 'oak_grassland' || ctx.terrain === 'redwood_canyon'),
    resolve: () => ({ xpDelta: 15, moraleDelta: 10, message: 'Documented coordinates in your Field Guide—admired without violating park harvest rules.' }),
  },
  {
    id: 'ev-29-coastal-red-tail',
    title: 'Red-Tailed Hawk Dive',
    category: 'flora_fauna',
    severity: 'info',
    description: 'A sharp screaming call echoes right overhead as a hawk banks above the grass.',
    triggers: (ctx) => ctx.terrain === 'chaparral_ridge' || ctx.terrain === 'oak_grassland',
    resolve: () => ({ moraleDelta: 5, xpDelta: 4, message: 'Classic California grassland soundtrack.' }),
  },
  {
    id: 'ev-30-muddy-creek-bridge-out',
    title: 'Washed-Out Footbridge',
    category: 'weather_hazard',
    severity: 'warning',
    description: 'Winter surge shifted the loose wooden planks off their concrete footings.',
    triggers: (ctx) => ctx.terrain === 'creek_gorge' && ctx.weather.season === 'winter',
    resolve: () => ({ delayMinutes: 15, wetnessDeltaPct: 18, message: 'Rock-hopped carefully across slippery submerged cobbles.' }),
  },
  {
    id: 'ev-31-harbor-seal-haulout',
    title: 'Harbor Seal Nursery Below Bluff',
    category: 'lnt_ranger',
    severity: 'info',
    description: 'Dozens of spotted seals bark peacefully across the sheltered cove sandbar.',
    triggers: (ctx) => ctx.terrain === 'coastal_bluff',
    resolve: () => ({ xpDelta: 8, moraleDelta: 6, message: 'Kept quiet and stayed well above cliff setback signs.' }),
  },
  {
    id: 'ev-32-pack-shoulder-strain',
    title: 'Pack Strap Pinch',
    category: 'terrain_physiology',
    severity: 'info',
    description: 'Shifting water weight pulls awkwardly on your left clavicle.',
    triggers: () => true,
    resolve: () => ({ delayMinutes: 5, energyDelta: 4, message: 'Adjusted hipbelt load lifters to put 80% of weight back onto hips.' }),
  },
  {
    id: 'ev-33-ferry-whistle',
    title: 'Angel Island Last Ferry Warning',
    category: 'navigation',
    severity: 'warning',
    description: 'The horn echoes across Raccoon Strait reminding hikers of final boarding.',
    triggers: (ctx) => ctx.weather.timeOfDay === 'afternoon' && ctx.terrain === 'paved_path',
    resolve: () => ({ delayMinutes: 0, energyDelta: -5, message: 'Picked up pace cleanly down toward the pier.' }),
  },
  {
    id: 'ev-34-deer-browse',
    title: 'Black-Tailed Deer Family',
    category: 'flora_fauna',
    severity: 'info',
    description: 'A doe and spotted fawn graze quietly right off the fern shoulder.',
    triggers: (ctx) => ctx.terrain === 'redwood_canyon' || ctx.terrain === 'oak_grassland',
    resolve: () => ({ moraleDelta: 7, xpDelta: 3, message: 'Shared a silent pause before continuing.' }),
  },
  {
    id: 'ev-35-condensation-drip',
    title: 'Tent Wall Condensation Drip',
    category: 'weather_hazard',
    severity: 'info',
    description: 'Humid coastal air condenses inside your fly and sprinkles down.',
    triggers: (ctx) => ctx.weather.humidityPct >= 82 && ctx.weather.timeOfDay === 'dawn',
    resolve: (ctx) =>
      ctx.hasDryBag
        ? { wetnessDeltaPct: 3, message: 'Minimal nuisance; dry items stayed sealed inside Dry Bag.' }
        : { wetnessDeltaPct: 14, moraleDelta: -5, message: 'Footbox of sleeping bag feels clammy.' },
  },
  {
    id: 'ev-36-boulder-chalk',
    title: 'Castle Rock Climber Encouragement',
    category: 'morale',
    severity: 'info',
    description: 'Local sandstone boulderers cheer as you crest the steep scramble.',
    triggers: (ctx) => ctx.terrain === 'rock_scramble',
    resolve: () => ({ moraleDelta: 6, message: 'Shared quick beta on water reliability ahead.' }),
  },
  {
    id: 'ev-37-sunburn-uv',
    title: 'High UV Ridge Exposure',
    category: 'terrain_physiology',
    severity: 'warning',
    description: 'Zero tree canopy leaves neck and ears baking under midday reflection.',
    triggers: (ctx) => ctx.weather.timeOfDay === 'midday' && ctx.weather.condition === 'clear',
    resolve: () => ({ hpDelta: -3, hydrationDelta: -6, message: 'Reapplied SPF 50 and tucked hat brim low.' }),
  },
  {
    id: 'ev-38-gnat-swarm',
    title: 'Creekside Gnat Cloud',
    category: 'flora_fauna',
    severity: 'info',
    description: 'A humming cloud dances persistently right in front of your face.',
    triggers: (ctx) => ctx.terrain === 'creek_gorge' && ctx.weather.windMph < 8,
    resolve: () => ({ moraleDelta: -4, message: 'Hiked briskly upward into moving ridge breeze.' }),
  },
  {
    id: 'ev-39-trail-runner-yield',
    title: 'Fast Ultrarunner Passing',
    category: 'lnt_ranger',
    severity: 'info',
    description: 'Dust kicks up behind a local training for the Dipsea Race.',
    triggers: (ctx) => ctx.terrain !== 'beach',
    resolve: () => ({ xpDelta: 2, message: 'Stepped cleanly off on durable rock to let the uphill runner pass.' }),
  },
  {
    id: 'ev-40-newt-crossing',
    title: 'California Newt Migration',
    category: 'flora_fauna',
    severity: 'info',
    description: 'Bright orange newts march deliberately across damp asphalt and dirt.',
    triggers: (ctx) => ctx.weather.season === 'winter' && ctx.weather.precipitationMmPerHr > 0,
    resolve: () => ({ xpDelta: 8, moraleDelta: 9, message: 'Stepped wide—their skin secretes potent tetrodotoxin so hands off.' }),
  },
  {
    id: 'ev-41-headlamp-low-battery',
    title: 'Headlamp Dimming Alert',
    category: 'gear_check',
    severity: 'warning',
    description: 'Beam flickers down to emergency reserve mode.',
    triggers: (ctx) => ctx.weather.timeOfDay === 'night' && ctx.hasHeadlamp,
    resolve: () => ({ delayMinutes: 7, moraleDelta: -5, message: 'Switched to red LED economy beam to stretch remaining charge.' }),
  },
  {
    id: 'ev-42-clear-base-window',
    title: 'Calm BASE Jump Window Spotted',
    category: 'weather_hazard',
    severity: 'info',
    description: 'Wind momentarily softens below 22 mph and sky clarity locks in.',
    triggers: (ctx) => ctx.weather.safeToBaseJump && ['exposed_summit', 'coastal_bluff'].includes(ctx.terrain),
    resolve: () => ({ moraleDelta: 10, xpDelta: 10, message: 'Conditions verified GREEN for BASE jump mini-game!' }),
  },
];

________________


6. Standalone React/TypeScript Components
6A. src/components/TrailMapOverlay.tsx
import React, { useMemo } from 'react';
import type { TrailWaypoint } from '../data/trailsExpansion';


export interface TrailMapOverlayProps {
  waypoints: TrailWaypoint[];
  activeWaypointId?: string;
  onSelectWaypoint?: (waypoint: TrailWaypoint) => void;
  windDirectionDeg?: number;
  windMph?: number;
  width?: number;
  height?: number;
  showCampZones?: boolean;
}


export const TrailMapOverlay: React.FC<TrailMapOverlayProps> = ({
  waypoints,
  activeWaypointId,
  onSelectWaypoint,
  windDirectionDeg = 290,
  windMph = 12,
  width = 720,
  height = 460,
  showCampZones = true,
}) => {
  const padding = 48;


  const projected = useMemo(() => {
    if (waypoints.length === 0) return [];
    const lats = waypoints.map((w) => w.lat);
    const lngs = waypoints.map((w) => w.lng);
    const minLat = Math.min(...lats);
    const maxLat = Math.max(...lats);
    const minLng = Math.min(...lngs);
    const maxLng = Math.max(...lngs);
    const latSpan = Math.max(maxLat - minLat, 0.005);
    const lngSpan = Math.max(maxLng - minLng, 0.005);


    return waypoints.map((wp) => {
      const x = padding + ((wp.lng - minLng) / lngSpan) * (width - padding * 2);
      const y = height - padding - ((wp.lat - minLat) / latSpan) * (height - padding * 2);
      const legalCamp = wp.distanceToWaterFt >= 200 && !wp.onTrailPathOnly;
      return { wp, x, y, legalCamp };
    });
  }, [waypoints, width, height]);


  const routePath = useMemo(() => {
    if (projected.length === 0) return '';
    return projected.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  }, [projected]);


  const highest = useMemo(() => {
    if (projected.length === 0) return null;
    return projected.reduce((acc, cur) => (cur.wp.elevationFt > acc.wp.elevationFt ? cur : acc));
  }, [projected]);


  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-slate-700/70 bg-slate-950/90 shadow-xl">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="block h-auto w-full select-none"
        role="img"
        aria-label="Interactive trail elevation and camp-zone overlay"
      >
        <defs>
          <radialGradient id="legalCampGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="illegalCampGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ef4444" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
          </radialGradient>
        </defs>


        {/* Elevation contour rings anchored on highest waypoint */}
        {highest &&
          [38, 76, 118, 165, 220].map((r, i) => (
            <circle
              key={r}
              cx={highest.x}
              cy={highest.y}
              r={r}
              fill="none"
              stroke="#475569"
              strokeOpacity={Math.max(0.14, 0.36 - i * 0.05)}
              strokeWidth={1}
              strokeDasharray={i % 2 === 0 ? '4 4' : undefined}
            />
          ))}


        {/* Legal vs Illegal LNT Camp Zone Shading */}
        {showCampZones &&
          projected.map(({ wp, x, y, legalCamp }) => (
            <circle
              key={`zone-${wp.id}`}
              cx={x}
              cy={y}
              r={legalCamp ? 30 : 24}
              fill={legalCamp ? 'url(#legalCampGrad)' : 'url(#illegalCampGrad)'}
            />
          ))}


        {/* Connecting Route Line */}
        {routePath && (
          <>
            <path d={routePath} fill="none" stroke="#0f172a" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
            <path d={routePath} fill="none" stroke="#38bdf8" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}


        {/* Waypoint Pins */}
        {projected.map(({ wp, x, y, legalCamp }, idx) => {
          const isActive = wp.id === activeWaypointId;
          const pinColor = wp.canBaseJump ? '#f59e0b' : legalCamp ? '#10b981' : '#f43f5e';
          return (
            <g
              key={wp.id}
              transform={`translate(${x}, ${y})`}
              className="cursor-pointer"
              onClick={() => onSelectWaypoint?.(wp)}
            >
              {isActive && <circle r={15} fill={pinColor} fillOpacity={0.28} />}
              <circle
                r={isActive ? 9 : 7}
                fill={pinColor}
                stroke="#0f172a"
                strokeWidth={2}
              />
              <text
                y={-12}
                textAnchor="middle"
                fontSize={10}
                fontWeight={isActive ? 700 : 500}
                fill="#e2e8f0"
                className="pointer-events-none"
              >
                {idx + 1}. {wp.elevationFt}ft
              </text>
            </g>
          );
        })}


        {/* Wind-Direction Compass Rose */}
        <g transform={`translate(${width - 62}, 62)`}>
          <circle r={34} fill="#0f172a" fillOpacity={0.85} stroke="#475569" strokeWidth={1.5} />
          <text y={-22} textAnchor="middle" fontSize={9} fill="#94a3b8" fontWeight={700}>
            N
          </text>
          <text y={28} textAnchor="middle" fontSize={9} fill="#64748b">
            S
          </text>
          <text x={24} y={3} textAnchor="middle" fontSize={9} fill="#64748b">
            E
          </text>
          <text x={-24} y={3} textAnchor="middle" fontSize={9} fill="#64748b">
            W
          </text>
          {/* Arrow shows where wind is blowing TO (+180 from meteorological origin) */}
          <g transform={`rotate(${windDirectionDeg + 180})`}>
            <line x1={0} y1={14} x2={0} y2={-16} stroke="#38bdf8" strokeWidth={2.5} strokeLinecap="round" />
            <polygon points="0,-19 -4,-10 4,-10" fill="#38bdf8" />
          </g>
          <text y={46} textAnchor="middle" fontSize={9} fill="#38bdf8" fontWeight={600}>
            {windMph} mph
          </text>
        </g>


        {/* Legend */}
        <g transform={`translate(16, ${height - 26})`}>
          <circle cx={6} cy={0} r={5} fill="#10b981" />
          <text x={16} y={3} fontSize={10} fill="#cbd5e1">
            LNT Legal Camp
          </text>
          <circle cx={112} cy={0} r={5} fill="#f43f5e" />
          <text x={122} y={3} fontSize={10} fill="#cbd5e1">
            No-Camp (&lt;200ft/Trail)
          </text>
          <circle cx={258} cy={0} r={5} fill="#f59e0b" />
          <text x={268} y={3} fontSize={10} fill="#cbd5e1">
            BASE Launch
          </text>
        </g>
      </svg>
    </div>
  );
};


export default TrailMapOverlay;

________________


6B. src/components/BaseJumpMiniGame.tsx
import React, { useEffect, useRef, useState } from 'react';


export interface BaseJumpResult {
  landed: boolean;
  accuracyScore: number; // 0..100
  landingDistanceFromTargetFt: number;
  hardLanding: boolean;
  aborted: boolean;
  summary: string;
}


export interface BaseJumpMiniGameProps {
  launchSiteName: string;
  exitAltitudeFt: number;
  windMph: number;
  windGustMph: number;
  onComplete: (result: BaseJumpResult) => void;
  onCancel?: () => void;
}


const MAX_SAFE_WIND_MPH = 22;


export const BaseJumpMiniGame: React.FC<BaseJumpMiniGameProps> = ({
  launchSiteName,
  exitAltitudeFt,
  windMph,
  windGustMph,
  onComplete,
  onCancel,
}) => {
  const [phase, setPhase] = useState<'ready' | 'freefall' | 'canopy' | 'flared' | 'landed'>('ready');
  const [altFt, setAltFt] = useState(exitAltitudeFt);
  const [horizontalFt, setHorizontalFt] = useState(0); // target pad centered at 420 ft
  const [vSpeedFps, setVSpeedFps] = useState(0);
  const [glideTrim, setGlideTrim] = useState<'steep' | 'neutral' | 'float'>('neutral');
  const [flaredAtAltFt, setFlaredAtAltFt] = useState<number | null>(null);
  const [result, setResult] = useState<BaseJumpResult | null>(null);
  const frameRef = useRef<number | null>(null);


  const windUnsafe = windGustMph > MAX_SAFE_WIND_MPH || windMph > MAX_SAFE_WIND_MPH;
  const targetFt = Math.max(300, Math.round(exitAltitudeFt * 0.85));


  useEffect(() => {
    if (phase !== 'freefall' && phase !== 'canopy' && phase !== 'flared') return;


    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.08, (now - lastTs) / 1000);
      lastTs = now;


      setAltFt((prevAlt) => {
        const isFreefall = phase === 'freefall';
        const isFlared = phase === 'flared';


        let dropRateFps = 110;
        let forwardRateFps = 12;
        if (!isFreefall) {
          if (isFlared) {
            dropRateFps = 6;
            forwardRateFps = 14;
          } else if (glideTrim === 'steep') {
            dropRateFps = 28;
            forwardRateFps = 42;
          } else if (glideTrim === 'float') {
            dropRateFps = 12;
            forwardRateFps = 24;
          } else {
            dropRateFps = 18;
            forwardRateFps = 32;
          }
        }


        // Crosswind drift pushes horizontally (tailwind/headwind simplified)
        const windDriftFps = windMph * 0.85;
        setVSpeedFps(dropRateFps);
        setHorizontalFt((prevX) => Math.max(0, prevX + (forwardRateFps + windDriftFps) * dt));


        const nextAlt = prevAlt - dropRateFps * dt;
        if (nextAlt <= 0) {
          const distFromTarget = Math.abs(Math.round(horizontalFt - targetFt));
          const hardLanding = isFreefall || dropRateFps > 20 || (flaredAtAltFt !== null && flaredAtAltFt > 95);
          const accuracyScore = Math.max(
            0,
            Math.min(100, Math.round(100 - distFromTarget / 4 - (hardLanding ? 35 : 0)))
          );
          const finalResult: BaseJumpResult = {
            landed: !isFreefall,
            accuracyScore,
            landingDistanceFromTargetFt: distFromTarget,
            hardLanding,
            aborted: false,
            summary: isFreefall
              ? 'Canopy never deployed—emergency abort!'
              : hardLanding
              ? `Hard landing ${distFromTarget} ft from target. Flare lower (20–55 ft AGL) for silk touchdowns.`
              : `Clean flare! Touchdown ${distFromTarget} ft from bullseye (${accuracyScore}/100).`,
          };
          setPhase('landed');
          setResult(finalResult);
          onComplete(finalResult);
          return 0;
        }
        return nextAlt;
      });


      frameRef.current = requestAnimationFrame(tick);
    };


    frameRef.current = requestAnimationFrame(tick);
    return () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    };
  }, [phase, glideTrim, windMph, horizontalFt, targetFt, flaredAtAltFt, onComplete]);


  const handleLaunch = () => {
    setResult(null);
    setAltFt(exitAltitudeFt);
    setHorizontalFt(0);
    setFlaredAtAltFt(null);
    setPhase('freefall');
  };


  const handleAbort = () => {
    const abortRes: BaseJumpResult = {
      landed: false,
      accuracyScore: 0,
      landingDistanceFromTargetFt: targetFt,
      hardLanding: false,
      aborted: true,
      summary: `Jump safely aborted at ${launchSiteName} due to ${windGustMph} mph gusts (limit ${MAX_SAFE_WIND_MPH} mph).`,
    };
    setResult(abortRes);
    onComplete(abortRes);
  };


  const handleDeploy = () => {
    if (phase === 'freefall') setPhase('canopy');
  };


  const handleFlare = () => {
    if (phase === 'canopy') {
      setFlaredAtAltFt(Math.round(altFt));
      setPhase('flared');
    }
  };


  // SVG projection
  const svgW = 640;
  const svgH = 260;
  const groundY = svgH - 36;
  const maxTrackX = Math.max(targetFt + 180, horizontalFt + 100);
  const pxX = 48 + (horizontalFt / maxTrackX) * (svgW - 96);
  const pxY = 24 + (1 - altFt / Math.max(exitAltitudeFt, 1)) * (groundY - 24);
  const targetPxX = 48 + (targetFt / maxTrackX) * (svgW - 96);


  return (
    <div className="rounded-xl border border-slate-700 bg-slate-900 p-4 text-slate-100 shadow-2xl">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-bold text-amber-400">BASE Jump: {launchSiteName}</h3>
          <p className="text-xs text-slate-400">
            Exit {exitAltitudeFt} ft · Wind {windMph} mph (gusts {windGustMph} mph) · Target Pad {targetFt} ft
          </p>
        </div>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded border border-slate-600 px-2.5 py-1 text-xs text-slate-300 hover:bg-slate-800"
          >
            Close
          </button>
        )}
      </div>


      {windUnsafe && phase === 'ready' && (
        <div className="mb-3 rounded-lg border border-red-500/50 bg-red-950/60 px-3 py-2 text-xs text-red-200">
          ⚠️ <strong>ABORT RECOMMENDED:</strong> Wind gusts ({windGustMph} mph) exceed the safe {MAX_SAFE_WIND_MPH} mph
          BASE jump ceiling. Wait for a calmer forecast window.
        </div>
      )}


      <svg viewBox={`0 0 ${svgW} ${svgH}`} className="mb-3 w-full rounded-lg bg-slate-950">
        {/* Sky gradient band */}
        <rect x={0} y={0} width={svgW} height={groundY} fill="#0f172a" />
        {/* Cliff silhouette */}
        <polygon points={`0,20 48,20 48,${groundY} 0,${groundY}`} fill="#334155" />
        {/* Ground */}
        <rect x={0} y={groundY} width={svgW} height={36} fill="#14532d" />
        {/* Target Bullseye */}
        <rect x={targetPxX - 24} y={groundY - 4} width={48} height={8} rx={3} fill="#f59e0b" />
        <text x={targetPxX} y={groundY + 20} textAnchor="middle" fontSize={10} fill="#fde68a">
          TARGET
        </text>
        {/* Jumper + Canopy */}
        <g transform={`translate(${pxX}, ${pxY})`}>
          {(phase === 'canopy' || phase === 'flared') && (
            <>
              <line x1={-16} y1={-18} x2={0} y2={0} stroke="#cbd5e1" strokeWidth={1} />
              <line x1={16} y1={-18} x2={0} y2={0} stroke="#cbd5e1" strokeWidth={1} />
              <path
                d={phase === 'flared' ? 'M -22 -18 Q 0 -30 22 -18 Z' : 'M -18 -16 Q 0 -26 18 -16 Z'}
                fill="#38bdf8"
              />
            </>
          )}
          <circle r={4} fill="#f8fafc" />
        </g>
        {/* HUD telemetry */}
        <text x={svgW - 14} y={22} textAnchor="end" fontSize={11} fill="#94a3b8">
          ALT {Math.round(altFt)} ft | V-SPD {Math.round(vSpeedFps)} ft/s | DIST {Math.round(horizontalFt)} ft
        </text>
      </svg>


      {phase === 'ready' && (
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            disabled={windUnsafe}
            onClick={handleLaunch}
            className="rounded-lg bg-amber-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Jump Now
          </button>
          <button
            type="button"
            onClick={handleAbort}
            className="rounded-lg border border-slate-600 px-4 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-800"
          >
            Stand Down / Wait
          </button>
        </div>
      )}


      {phase === 'freefall' && (
        <button
          type="button"
          onClick={handleDeploy}
          className="w-full rounded-lg bg-sky-500 py-2.5 text-sm font-bold text-slate-950 hover:bg-sky-400"
        >
          DEPLOY CANOPY
        </button>
      )}


      {phase === 'canopy' && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex gap-1.5">
            {(['steep', 'neutral', 'float'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setGlideTrim(t)}
                className={`rounded px-3 py-1.5 text-xs font-semibold capitalize ${
                  glideTrim === t ? 'bg-sky-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                }`}
              >
                Glide: {t}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={handleFlare}
            className="rounded-lg bg-emerald-500 px-5 py-1.5 text-xs font-bold text-slate-950 hover:bg-emerald-400"
          >
            FLARE (20–55 ft ideal)
          </button>
        </div>
      )}


      {result && (
        <div className="mt-3 rounded-lg border border-slate-700 bg-slate-800/80 p-3 text-xs">
          <p className="font-semibold text-white">{result.summary}</p>
        </div>
      )}
    </div>
  );
};


export default BaseJumpMiniGame;

________________


Actions taken
* Read aiOS/_inbox/2026-12-21_1743_antigravity_gemini-bay-area-hike-sim.md, System/PORTABLE_CONTEXT.md, and Vibe Code Apps/SUMMARY.md.
* Created all 6 requested TypeScript/React expansion deliverables with zero placeholders/TODOs:
   * 9 trails / 66 waypoints (trailsExpansion.ts)
   * 64 gear items across 1996–2026 (gearExpansion.ts)
   * 42 food items: 15 grocery, 15 REI, 12 DIY dehydrator recipes (foodExpansion.ts)
   * SF Bay Area microclimate weather engine (weatherEngine.ts)
   * 42 trail events & hazards (trailEvents.ts)
   * TrailMapOverlay.tsx and BaseJumpMiniGame.tsx
* Dropped this raw .md file directly into aiOS/_inbox/ per Hub-and-Spoke Write Contract. No canonical files edited.
Quota & credits
* Spend: $0.00 (Google Drive read + raw .md drop only; internal quota unknown).


— Gemini