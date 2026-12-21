export type SpeciesGroup =
  | 'fungi'
  | 'lichen'
  | 'bird'
  | 'mammal'
  | 'reptile'
  | 'insect'
  | 'plant';

export interface FieldSpecies {
  id: string;
  commonName: string;
  scientificName: string;
  observations: number; // Real iNaturalist count -> drives spawn abundance
  group: SpeciesGroup;
  edible?: boolean;
  hazard?: boolean;
  value: number; // Research/foraging credit
  zones: ('parking' | 'switchbacks' | 'creek' | 'trough' | 'saddle' | 'ridge' | 'scramble' | 'summit')[];
  notes: string;
}

export const MISSION_PEAK_SPECIES: FieldSpecies[] = [
  // ===== FUNGI & LICHENS (Screenshots 1–4) =====
  { id: 'mp-mulch-maids', commonName: 'Mulch Maids', scientificName: 'Leratiomyces percevalii', observations: 85, group: 'fungi', edible: false, value: 8, zones: ['parking', 'switchbacks', 'creek'], notes: 'Abundant in woodchip mulch near the trailhead.' },
  { id: 'mp-speckled-greenshield', commonName: 'Speckled Greenshield', scientificName: 'Flavopunctelia flaventior', observations: 57, group: 'lichen', value: 6, zones: ['switchbacks', 'creek', 'trough'], notes: 'Foliose lichen coating oak bark and fence posts.' },
  { id: 'mp-stubble-rosegill', commonName: 'Stubble Rosegill', scientificName: 'Volvopluteus gloiocephalus', observations: 40, group: 'fungi', edible: true, value: 18, zones: ['switchbacks', 'trough', 'saddle'], notes: 'Grassland mushroom with a pinkish spore print.' },
  { id: 'mp-yellow-fieldcap', commonName: 'Yellow Fieldcap', scientificName: 'Bolbitius titubans', observations: 35, group: 'fungi', edible: false, value: 7, zones: ['trough', 'saddle', 'ridge'], notes: 'Fragile bright yellow cap growing near dung & grass.' },
  { id: 'mp-hairy-curtain-crust', commonName: 'Hairy Curtain Crust', scientificName: 'Stereum hirsutum', observations: 35, group: 'fungi', edible: false, value: 6, zones: ['creek', 'switchbacks'], notes: 'Leathery fan-like shelves on fallen oak branches.' },
  { id: 'mp-poplar-sunburst', commonName: 'Poplar Sunburst Lichen', scientificName: 'Xanthomendoza hasseana', observations: 31, group: 'lichen', value: 6, zones: ['parking', 'creek', 'trough'], notes: 'Bright orange lichen on sunlit twigs.' },
  { id: 'mp-golden-milkcap', commonName: 'Golden Milkcap', scientificName: 'Lactarius alnicola', observations: 28, group: 'fungi', edible: false, value: 10, zones: ['creek', 'switchbacks'], notes: 'Exudes acrid white milk when cut.' },
  { id: 'mp-pixie-cup', commonName: 'Pixie Cup & Reindeer Lichens', scientificName: 'Genus Cladonia', observations: 27, group: 'lichen', value: 9, zones: ['creek', 'saddle', 'ridge'], notes: 'Tiny red-tipped goblets on mossy banks.' },
  { id: 'mp-common-sunburst', commonName: 'Common Sunburst Lichen', scientificName: 'Xanthoria parietina', observations: 25, group: 'lichen', value: 5, zones: ['parking', 'trough', 'saddle', 'summit'], notes: 'Vibrant yellow-orange lichen on rocks and bark.' },
  { id: 'mp-hollyhock-rust', commonName: 'Hollyhock Rust', scientificName: 'Puccinia malvacearum', observations: 25, group: 'fungi', edible: false, value: 4, zones: ['parking', 'switchbacks'], notes: 'Tiny reddish-brown pustules on mallow leaves.' },
  { id: 'mp-western-jack-o-lantern', commonName: "Western Jack-o'-lantern", scientificName: 'Omphalotus olivascens', observations: 23, group: 'fungi', edible: false, hazard: true, value: 10, zones: ['creek', 'switchbacks'], notes: 'Toxic! Faintly bioluminescent in total darkness.' },
  { id: 'mp-elegant-sunburst', commonName: 'Elegant Sunburst Lichen', scientificName: 'Rusavskia elegans', observations: 23, group: 'lichen', value: 7, zones: ['ridge', 'scramble', 'summit'], notes: 'Loves high exposed rocky outcrops.' },
  { id: 'mp-sulphur-shelf', commonName: 'Western Hardwood Sulphur Shelf', scientificName: 'Laetiporus gilbertsonii', observations: 21, group: 'fungi', edible: true, value: 45, zones: ['creek'], notes: 'Chicken of the Woods! Bright orange brackets on oak.' },
  { id: 'mp-oak-loving-bolete', commonName: 'Oak-loving Bolete', scientificName: 'Xerocomellus dryophilus', observations: 20, group: 'fungi', edible: true, value: 28, zones: ['creek', 'switchbacks'], notes: 'Classic Bay Area bolete under coast live oak.' },
  { id: 'mp-turkey-tail', commonName: 'Turkey-tail', scientificName: 'Trametes versicolor', observations: 19, group: 'fungi', edible: true, value: 15, zones: ['creek', 'switchbacks'], notes: 'Multicolored concentric bands on dead hardwood.' },
  { id: 'mp-scurfy-twiglet', commonName: 'Scurfy Twiglet', scientificName: 'Tubaria furfuracea', observations: 19, group: 'fungi', edible: false, value: 6, zones: ['creek', 'switchbacks'], notes: 'Small brown mushrooms on damp twigs.' },
  { id: 'mp-yellow-cobblestone', commonName: 'Yellow Cobblestone Lichen', scientificName: 'Acarospora socialis', observations: 18, group: 'lichen', value: 7, zones: ['ridge', 'scramble', 'summit'], notes: 'Forms bright yellow crusts on sunny rocks.' },
  { id: 'mp-lace-lichen', commonName: 'Lace Lichen', scientificName: 'Ramalina menziesii', observations: 16, group: 'lichen', value: 9, zones: ['creek', 'switchbacks'], notes: 'California state lichen hanging from oaks.' },
  { id: 'mp-springtime-amanita', commonName: 'Springtime Amanita', scientificName: 'Amanita velosa', observations: 15, group: 'fungi', edible: true, value: 55, zones: ['creek'], notes: 'Prized edible, but ONLY forage if 100% certain of ID.' },
  { id: 'mp-common-fieldcap', commonName: 'Common Fieldcap', scientificName: 'Agrocybe pediades', observations: 15, group: 'fungi', edible: false, value: 6, zones: ['trough', 'saddle', 'ridge'], notes: 'Frequent along open grassy cattle trails.' },
  { id: 'mp-stonewall-rim', commonName: 'Stonewall Rim Lichen', scientificName: 'Protoparmeliopsis muralis', observations: 15, group: 'lichen', value: 6, zones: ['ridge', 'scramble', 'summit'], notes: 'Pale rosette lichen clinging to basalt boulders.' },
  { id: 'mp-meadow-mushroom', commonName: 'Meadow Mushroom', scientificName: 'Agaricus campestris', observations: 14, group: 'fungi', edible: true, value: 32, zones: ['trough', 'saddle'], notes: 'Pink gills turning chocolate brown in grazed meadows.' },
  { id: 'mp-oyster-mushroom', commonName: 'Oyster Mushroom', scientificName: 'Pleurotus ostreatus', observations: 13, group: 'fungi', edible: true, value: 38, zones: ['creek'], notes: 'Fan-shaped white/grey clusters on dead hardwood.' },
  { id: 'mp-hooded-rosette', commonName: 'Hooded Rosette Lichen', scientificName: 'Physcia adscendens', observations: 13, group: 'lichen', value: 5, zones: ['parking', 'creek', 'trough'], notes: 'Tiny pale tufts with hooded lobe tips.' },
  { id: 'mp-shaggy-mane', commonName: 'Shaggy Mane', scientificName: 'Coprinus comatus', observations: 12, group: 'fungi', edible: true, value: 26, zones: ['parking', 'switchbacks', 'trough'], notes: 'Tall shaggy cylinder; eat fresh before it inks!' },
  { id: 'mp-spring-fieldcap', commonName: 'Spring Fieldcap', scientificName: 'Agrocybe praecox', observations: 12, group: 'fungi', edible: false, value: 6, zones: ['parking', 'switchbacks', 'creek'], notes: 'Common in spring mulch and disturbed trail edges.' },
  { id: 'mp-pin-cushion-sunburst', commonName: 'Pin-cushion Sunburst Lichen', scientificName: 'Polycauliona polycarpa', observations: 12, group: 'lichen', value: 5, zones: ['switchbacks', 'trough'], notes: 'Dense yellow cushions on oak twigs.' },
  { id: 'mp-blewit', commonName: 'Blewit', scientificName: 'Collybia nuda', observations: 11, group: 'fungi', edible: true, value: 40, zones: ['creek', 'switchbacks'], notes: 'Lilac-tinted caps hiding under oak leaf litter.' },
  { id: 'mp-splitgill', commonName: 'Splitgill Mushroom', scientificName: 'Schizophyllum commune', observations: 10, group: 'fungi', edible: false, value: 7, zones: ['creek', 'switchbacks'], notes: 'Fuzzy little fan with split gill edges.' },
  { id: 'mp-hares-foot-inkcap', commonName: "Hare's Foot Inkcap", scientificName: 'Coprinopsis lagopus', observations: 9, group: 'fungi', edible: false, value: 8, zones: ['parking', 'creek'], notes: 'Delicate fuzzy cap that dissolves quickly in sun.' },
  { id: 'mp-bolete-mould', commonName: 'Bolete Mould', scientificName: 'Hypomyces chrysospermus', observations: 9, group: 'fungi', edible: false, hazard: true, value: 6, zones: ['creek'], notes: 'Parasitic fungus turning boletes white then golden.' },
  { id: 'mp-giraffe-spots', commonName: 'Giraffe Spots', scientificName: 'Peniophora albobadia', observations: 9, group: 'fungi', edible: false, value: 7, zones: ['creek', 'switchbacks'], notes: 'Dark chocolate crust with white margins on sticks.' },
  { id: 'mp-dung-loving-deconica', commonName: 'Dung-loving Deconica', scientificName: 'Deconica coprophila', observations: 9, group: 'fungi', edible: false, value: 6, zones: ['trough', 'saddle'], notes: 'Tiny sticky-capped mushroom on cattle pastures.' },
  { id: 'mp-mustard-yellow-polypore', commonName: 'Mustard Yellow Polypore', scientificName: 'Fuscoporia gilva', observations: 9, group: 'fungi', edible: false, value: 7, zones: ['creek'], notes: 'Firm woody shelf on dead oak trunks.' },
  { id: 'mp-deathcap', commonName: 'Deathcap', scientificName: 'Amanita phalloides', observations: 8, group: 'fungi', edible: false, hazard: true, value: 0, zones: ['creek', 'switchbacks'], notes: 'DEADLY POISONOUS! Leave completely undisturbed.' },
  { id: 'mp-flame-firedot', commonName: 'Flame Firedot Lichen', scientificName: 'Polycauliona ignea', observations: 8, group: 'lichen', value: 7, zones: ['ridge', 'scramble', 'summit'], notes: 'Fiery orange crust on exposed summit boulders.' },

  // ===== WILDLIFE & PLANTS (Screenshots 5–8) =====
  { id: 'mp-horned-lark', commonName: 'Horned Lark', scientificName: 'Eremophila alpestris', observations: 101, group: 'bird', value: 12, zones: ['saddle', 'ridge', 'scramble', 'summit'], notes: 'Most-observed bird on Mission Peak open grasslands!' },
  { id: 'mp-western-bluebird', commonName: 'Western Bluebird', scientificName: 'Sialia mexicana', observations: 99, group: 'bird', value: 11, zones: ['parking', 'switchbacks', 'trough', 'saddle'], notes: 'Flashes of royal blue perching on fence lines.' },
  { id: 'mp-western-fence-lizard', commonName: 'Western Fence Lizard', scientificName: 'Sceloporus occidentalis', observations: 91, group: 'reptile', value: 8, zones: ['switchbacks', 'trough', 'ridge', 'scramble', 'summit'], notes: 'Doing pushups on warm trailside rocks.' },
  { id: 'mp-red-tailed-hawk', commonName: 'Red-tailed Hawk', scientificName: 'Buteo jamaicensis', observations: 89, group: 'bird', value: 14, zones: ['saddle', 'ridge', 'scramble', 'summit'], notes: 'Soaring on updrafts along the steep western ridge.' },
  { id: 'mp-california-poppy', commonName: 'California Poppy', scientificName: 'Eschscholzia californica', observations: 78, group: 'plant', value: 8, zones: ['switchbacks', 'trough', 'saddle'], notes: 'Blazing orange spring blooms lining the dirt path.' },
  { id: 'mp-california-bay', commonName: 'California Bay', scientificName: 'Umbellularia californica', observations: 72, group: 'plant', value: 6, zones: ['parking', 'creek'], notes: 'Aromatic laurel shading Hidden Valley Creek.' },
  { id: 'mp-ground-squirrel', commonName: 'California Ground Squirrel', scientificName: 'Otospermophilus beecheyi', observations: 70, group: 'mammal', value: 7, zones: ['parking', 'switchbacks', 'trough', 'saddle'], notes: 'Whistling alerts from burrow mounds.' },
  { id: 'mp-rock-wren', commonName: 'Rock Wren', scientificName: 'Salpinctes obsoletus', observations: 66, group: 'bird', value: 12, zones: ['ridge', 'scramble', 'summit'], notes: 'Bobbing among volcanic boulders near the pole.' },
  { id: 'mp-coast-live-oak', commonName: 'Coast Live Oak', scientificName: 'Quercus agrifolia', observations: 65, group: 'plant', value: 6, zones: ['parking', 'switchbacks', 'creek'], notes: 'Key host tree for local boletes, blewits & chanterelles.' },
  { id: 'mp-variable-checkerspot', commonName: 'Variable Checkerspot', scientificName: 'Euphydryas chalcedona', observations: 58, group: 'insect', value: 10, zones: ['switchbacks', 'saddle', 'ridge'], notes: 'Checkered black-and-orange butterfly on wildflowers.' },
  { id: 'mp-milk-thistle', commonName: 'Milk Thistle', scientificName: 'Silybum marianum', observations: 51, group: 'plant', value: 5, zones: ['parking', 'switchbacks', 'trough'], notes: 'Spiny purple flower heads along the lower trail.' },
  { id: 'mp-california-sagebrush', commonName: 'California Sagebrush', scientificName: 'Artemisia californica', observations: 50, group: 'plant', value: 6, zones: ['switchbacks', 'saddle', 'ridge'], notes: 'Fragrant soft grey-green coastal scrub.' },
  { id: 'mp-western-meadowlark', commonName: 'Western Meadowlark', scientificName: 'Sturnella neglecta', observations: 48, group: 'bird', value: 12, zones: ['trough', 'saddle', 'ridge'], notes: 'Bright yellow breast singing across grassy slopes.' },
  { id: 'mp-wild-turkey', commonName: 'Wild Turkey', scientificName: 'Meleagris gallopavo', observations: 46, group: 'bird', value: 10, zones: ['parking', 'switchbacks', 'creek'], notes: 'Often strutting near the Stanford Ave lot.' },
  { id: 'mp-coyote', commonName: 'Coyote', scientificName: 'Canis latrans', observations: 44, group: 'mammal', value: 18, zones: ['trough', 'saddle', 'ridge'], notes: 'Patrolling the open ridge at dawn and dusk.' },
  { id: 'mp-lark-sparrow', commonName: 'Lark Sparrow', scientificName: 'Chondestes grammacus', observations: 41, group: 'bird', value: 10, zones: ['switchbacks', 'trough', 'saddle'], notes: 'Striking chestnut-striped face in the grass.' },
  { id: 'mp-poison-oak', commonName: 'Pacific Poison Oak', scientificName: 'Toxicodendron diversilobum', observations: 41, group: 'plant', hazard: true, value: 0, zones: ['parking', 'switchbacks', 'creek'], notes: 'Leaves of three, let it be! Causes severe rash.' },
  { id: 'mp-acorn-woodpecker', commonName: 'Acorn Woodpecker', scientificName: 'Melanerpes formicivorus', observations: 38, group: 'bird', value: 11, zones: ['parking', 'creek'], notes: 'Chattering loudly from oak granary trees.' },
  { id: 'mp-gopher-snake', commonName: 'Gopher Snake', scientificName: 'Pituophis catenifer', observations: 37, group: 'reptile', value: 16, zones: ['switchbacks', 'trough', 'saddle'], notes: 'Harmless rattler-mimic basking across the dirt road.' },
  { id: 'mp-american-kestrel', commonName: 'American Kestrel', scientificName: 'Falco sparverius', observations: 35, group: 'bird', value: 15, zones: ['saddle', 'ridge', 'summit'], notes: 'North America’s smallest falcon hovering in the wind.' },
  { id: 'mp-turkey-vulture', commonName: 'Turkey Vulture', scientificName: 'Cathartes aura', observations: 34, group: 'bird', value: 10, zones: ['trough', 'saddle', 'ridge', 'summit'], notes: 'Wobbling dihedral glide on afternoon thermals.' },
  { id: 'mp-common-raven', commonName: 'Common Raven', scientificName: 'Corvus corax', observations: 34, group: 'bird', value: 11, zones: ['ridge', 'scramble', 'summit'], notes: 'Patrolling the summit pole for dropped snacks.' },
  { id: 'mp-says-phoebe', commonName: "Say's Phoebe", scientificName: 'Sayornis saya', observations: 34, group: 'bird', value: 10, zones: ['switchbacks', 'trough', 'ridge'], notes: 'Pale rusty-bellied flycatcher on fence posts.' },
  { id: 'mp-california-buttercup', commonName: 'California Buttercup', scientificName: 'Ranunculus californicus', observations: 33, group: 'plant', value: 6, zones: ['switchbacks', 'creek', 'saddle'], notes: 'Glossy yellow spring wildflowers in moist grass.' },
  { id: 'mp-coyote-brush', commonName: 'Coyote Brush', scientificName: 'Baccharis pilularis', observations: 33, group: 'plant', value: 5, zones: ['switchbacks', 'saddle', 'ridge'], notes: 'Hardy evergreen shrub anchoring the hillsides.' },
  { id: 'mp-orange-bush-monkeyflower', commonName: 'Orange Bush Monkeyflower', scientificName: 'Diplacus aurantiacus', observations: 33, group: 'plant', value: 8, zones: ['switchbacks', 'ridge'], notes: 'Bright sticky-leaved shrub loved by hummingbirds.' },
  { id: 'mp-rufous-crowned-sparrow', commonName: 'Rufous-crowned Sparrow', scientificName: 'Aimophila ruficeps', observations: 32, group: 'bird', value: 12, zones: ['ridge', 'scramble'], notes: 'Hiding among dry rocky sage slopes.' },
  { id: 'mp-lazuli-bunting', commonName: 'Lazuli Bunting', scientificName: 'Passerina amoena', observations: 31, group: 'bird', value: 16, zones: ['creek', 'switchbacks', 'saddle'], notes: 'Electric turquoise songbird in spring brush.' },
  { id: 'mp-common-yarrow', commonName: 'Common Yarrow', scientificName: 'Achillea millefolium', observations: 30, group: 'plant', value: 6, zones: ['switchbacks', 'trough', 'saddle'], notes: 'Feathery leaves with flat white flower clusters.' },
  { id: 'mp-silver-bush-lupine', commonName: 'Silver Bush Lupine', scientificName: 'Lupinus albifrons', observations: 29, group: 'plant', value: 8, zones: ['saddle', 'ridge', 'scramble'], notes: 'Silvery foliage with fragrant purple spikes.' },
  { id: 'mp-western-blue-eyed-grass', commonName: 'Western Blue-eyed Grass', scientificName: 'Sisyrinchium bellum', observations: 28, group: 'plant', value: 7, zones: ['switchbacks', 'creek', 'saddle'], notes: 'Star-shaped violet flowers poking through grass.' },
  { id: 'mp-california-buckeye', commonName: 'California Buckeye', scientificName: 'Aesculus californica', observations: 28, group: 'plant', value: 7, zones: ['creek', 'switchbacks'], notes: 'Showy white flower spikes in late spring.' },
  { id: 'mp-european-mantis', commonName: 'European Mantis', scientificName: 'Mantis religiosa', observations: 27, group: 'insect', value: 11, zones: ['switchbacks', 'trough', 'saddle'], notes: 'Camouflaged ambush predator on dry grass stems.' },
  { id: 'mp-turkey-mullein', commonName: 'Turkey Mullein', scientificName: 'Croton setiger', observations: 27, group: 'plant', value: 5, zones: ['trough', 'saddle', 'ridge'], notes: 'Fuzzy silver-green mats along dusty trail edges.' },
  { id: 'mp-dark-eyed-junco', commonName: 'Dark-eyed Junco', scientificName: 'Junco hyemalis', observations: 26, group: 'bird', value: 8, zones: ['parking', 'creek', 'switchbacks'], notes: 'Hopping under oaks flashing white outer tail feathers.' },
  { id: 'mp-arroyo-lupine', commonName: 'Arroyo Lupine', scientificName: 'Lupinus succulentus', observations: 26, group: 'plant', value: 7, zones: ['parking', 'switchbacks', 'trough'], notes: 'Lush purple-blue spikes after winter rains.' },
];
