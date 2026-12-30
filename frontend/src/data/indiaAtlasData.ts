export type IndiaCategory =
  | "physiography"
  | "river"
  | "pass"
  | "national_park"
  | "biosphere"
  | "wetland"
  | "port"
  | "mineral"
  | "soil";

export interface IndiaEntry {
  id: string;
  name: string;
  category: IndiaCategory;
  region: string;
  x: number;
  y: number;
  lon: number;
  lat: number;
  badge: string;
  summary: string;
  examNotes: string[];
  trap: string;
}

export interface IndiaCensusRow {
  metric: string;
  india2011: string;
  examTrap: string;
}

export const INDIA_CATEGORY_META: Record<
  IndiaCategory,
  { label: string; dot: string; pill: string }
> = {
  physiography: { label: "Physiography", dot: "#78350f", pill: "bg-amber-900 text-white" },
  river: { label: "Rivers", dot: "#0284c7", pill: "bg-sky-600 text-white" },
  pass: { label: "Passes & Peaks", dot: "#4f46e5", pill: "bg-indigo-600 text-white" },
  national_park: { label: "National Parks", dot: "#166534", pill: "bg-green-800 text-white" },
  biosphere: { label: "Biosphere", dot: "#0f766e", pill: "bg-teal-700 text-white" },
  wetland: { label: "Wetlands / Ramsar", dot: "#0891b2", pill: "bg-cyan-700 text-white" },
  port: { label: "Major Ports", dot: "#334155", pill: "bg-slate-800 text-white" },
  mineral: { label: "Minerals", dot: "#b45309", pill: "bg-amber-700 text-white" },
  soil: { label: "Soils", dot: "#65a30d", pill: "bg-lime-700 text-white" },
};

export const INDIA_ATLAS_ENTRIES: IndiaEntry[] = [
  // National Parks
  {
    id: "np-hemis",
    name: "Hemis National Park",
    category: "national_park",
    region: "Ladakh",
    x: 192, y: 74, lon: 77.6, lat: 33.9,
    badge: "Snow Leopard & High-Altitude Trans-Himalaya",
    summary: "India's largest national park by area; protects snow leopard, bharal, and argali across arid trans-Himalayan valleys.",
    examNotes: ["Bounded by Indus river segments.", "Cold desert alpine scrub ecosystem."],
    trap: "Hemis is in Ladakh (UT), not Himachal Pradesh.",
  },
  {
    id: "np-dachigam",
    name: "Dachigam National Park",
    category: "national_park",
    region: "Jammu & Kashmir",
    x: 168, y: 92, lon: 75.0, lat: 34.1,
    badge: "Hangul (Kashmir Stag)",
    summary: "Located in the Zabarwan range near Srinagar; primary habitat of the endangered Hangul.",
    examNotes: ["Spans lower and upper Dachigam elevations."],
    trap: "Hangul is associated with Dachigam, not Kaziranga.",
  },
  {
    id: "np-corbett",
    name: "Jim Corbett National Park",
    category: "national_park",
    region: "Uttarakhand",
    x: 234, y: 158, lon: 78.9, lat: 29.5,
    badge: "India's First NP (1936) & Ramganga Basin",
    summary: "Sal forests, grasslands, and foothills of the Shivaliks drained by the Ramganga river.",
    examNotes: ["Launched Project Tiger in 1973."],
    trap: "Ramganga flows through Corbett and joins the Ganga near Kannauj.",
  },
  {
    id: "np-kaziranga",
    name: "Kaziranga National Park",
    category: "national_park",
    region: "Assam",
    x: 396, y: 204, lon: 93.3, lat: 26.6,
    badge: "Greater One-Horned Rhino & Brahmaputra Floodplain",
    summary: "UNESCO World Heritage site featuring tall elephant grass, alluvial floodplains, and wetlands.",
    examNotes: ["Brahmaputra forms its northern boundary."],
    trap: "Pobitora is also in Assam; Manas & Dibru-Saikhowa are Assam biosphere reserves.",
  },
  {
    id: "np-gir",
    name: "Gir National Park",
    category: "national_park",
    region: "Gujarat",
    x: 124, y: 312, lon: 70.8, lat: 21.1,
    badge: "Asiatic Lion Sanctuary/NP",
    summary: "Dry deciduous teak and thorn forest in Saurashtra; sole wild home of the Asiatic lion.",
    examNotes: ["Drained by Hiran, Shatrunji, and Machhu rivers."],
    trap: "Asiatic lions are endemic to Gir (Saurashtra).",
  },
  {
    id: "np-kanha-bandhavgarh",
    name: "Kanha & Bandhavgarh NPs",
    category: "national_park",
    region: "Madhya Pradesh",
    x: 256, y: 295, lon: 80.6, lat: 22.3,
    badge: "Barasingha (Hardground) & Satpura-Maikal",
    summary: "Central Indian sal and bamboo forests anchoring tiger and hardground barasingha conservation.",
    examNotes: ["Maikal hills link Satpura and Vindhya systems."],
    trap: "Hardground barasingha is specifically linked to Kanha.",
  },
  {
    id: "np-sundarbans",
    name: "Sundarbans National Park",
    category: "national_park",
    region: "West Bengal",
    x: 368, y: 292, lon: 88.9, lat: 21.9,
    badge: "Tidal Mangrove Delta & Royal Bengal Tiger",
    summary: "Core mangrove zone of the Ganga-Brahmaputra-Meghna delta.",
    examNotes: ["Saline-tolerant Sundari and Rhizophora belts."],
    trap: "Shares deltaic ecology with Bangladesh.",
  },
  {
    id: "np-silent-valley",
    name: "Silent Valley National Park",
    category: "national_park",
    region: "Kerala (Nilgiri Biosphere)",
    x: 194, y: 468, lon: 76.4, lat: 11.1,
    badge: "Tropical Evergreen Shola & Kunthi River",
    summary: "Core of the Nilgiri Biosphere Reserve in the Palakkad/Mannarkkad section of Western Ghats.",
    examNotes: ["Lion-tailed macaque habitat."],
    trap: "Kunthi river flows through Silent Valley (not Kaveri).",
  },

  // Major Rivers & Basins
  {
    id: "riv-indus",
    name: "Indus System (Jhelum, Chenab, Ravi, Beas, Sutlej)",
    category: "river",
    region: "NW India / Pakistan",
    x: 152, y: 122, lon: 74.2, lat: 31.1,
    badge: "Panch Reverse Order (N→S)",
    summary: "Trans-Himalayan antecedent river; Sutlej enters via Shipki La.",
    examNotes: ["Order N→S: Indus, Jhelum, Chenab, Ravi, Beas, Sutlej.", "Beas stays entirely within India."],
    trap: "Chenab is the largest tributary of Indus by volume.",
  },
  {
    id: "riv-ganga-yamuna",
    name: "Ganga–Yamuna–Brahmaputra System",
    category: "river",
    region: "Northern Plains & NE",
    x: 292, y: 222, lon: 83.0, lat: 25.3,
    badge: "Panch Prayag & Right/Left Tributaries",
    summary: "Formed by Bhagirathi + Alaknanda at Devprayag; joined by Yamuna at Prayagraj.",
    examNotes: ["Left-bank: Ramganga, Gomti, Ghaghara, Gandak, Kosi.", "Right-bank: Yamuna, Son."],
    trap: "Kosi is known as Sorrow of Bihar; Damodar as Sorrow of Bengal.",
  },
  {
    id: "riv-narmada-tapi",
    name: "Narmada & Tapi Rift Rivers",
    category: "river",
    region: "MP / Maharashtra / Gujarat",
    x: 196, y: 332, lon: 75.8, lat: 22.1,
    badge: "West-Flowing Estuarine Basins",
    summary: "Flow through faulted troughs into the Arabian Sea; Narmada rises at Amarkantak.",
    examNotes: ["Dhuandhar falls on Narmada near Jabalpur.", "Sardar Sarovar on Narmada; Ukai on Tapi."],
    trap: "Both form estuaries, not deltas.",
  },
  {
    id: "riv-godavari-krishna-kaveri",
    name: "Godavari, Krishna & Kaveri Basins",
    category: "river",
    region: "Peninsular East Coast",
    x: 254, y: 382, lon: 79.5, lat: 17.8,
    badge: "Dakshin Ganga & Perennial Kaveri",
    summary: "Godavari is longest Peninsular river (Trimbakeshwar); Kaveri gets both SW and NE monsoon rain.",
    examNotes: ["Krishna: Mahabaleshwar (Tungabhadra, Bhima).", "Kaveri: Brahmagiri hills (Kabini, Hemavati)."],
    trap: "Kaveri is the most regulated/perennial-like major southern river due to dual monsoon.",
  },

  // Passes & Physiography
  {
    id: "pass-himalaya-grid",
    name: "Key Himalayan Passes (Zoji La, Shipki La, Nathu La, Bomdi La)",
    category: "pass",
    region: "J&K, HP, Sikkim, Arunachal",
    x: 356, y: 186, lon: 88.8, lat: 27.4,
    badge: "Strategic Mountain Corridors",
    summary: "Zoji La (Srinagar–Leh), Shipki La (Sutlej), Nathu La/Jelep La (Sikkim), Bomdi La (Arunachal).",
    examNotes: ["Palghat/Bhor/Thal Ghats are Western Ghat gaps."],
    trap: "Nathu La is in Sikkim, not Arunachal Pradesh.",
  },
  {
    id: "phys-aravalli-vindhya-satpura",
    name: "Aravalli, Vindhya, Satpura & Western Ghats",
    category: "physiography",
    region: "Peninsular Divide",
    x: 162, y: 422, lon: 74.8, lat: 15.6,
    badge: "Orographic & Rain-Shadow Architecture",
    summary: "Guru Shikhar (Aravalli), Dhupgarh (Satpura), Kalsubai (MH), Anaimudi (Anamalai - highest in Peninsular India).",
    examNotes: ["Nilgiris meet Western & Eastern Ghats (Dodabetta)."],
    trap: "Anaimudi > Dodabetta in elevation.",
  },

  // Biospheres, Wetlands, Ports, Minerals, Soils
  {
    id: "bio-nilgiri-nanda-devi",
    name: "Nilgiri, Nanda Devi & Gulf of Mannar Biospheres",
    category: "biosphere",
    region: "Multi-State MAB Network",
    x: 222, y: 496, lon: 78.9, lat: 9.2,
    badge: "UNESCO MAB Reserves",
    summary: "Nilgiri was India's first biosphere reserve (1986); Gulf of Mannar protects coral reefs & dugongs.",
    examNotes: ["Nanda Devi lies in Garhwal Himalaya (Uttarakhand)."],
    trap: "Cold Desert (Pin Valley) is in Himachal Pradesh.",
  },
  {
    id: "wet-chilika-keoladeo-loktak",
    name: "Chilika, Keoladeo, Loktak & Sambhar Wetlands",
    category: "wetland",
    region: "Odisha, Rajasthan, Manipur",
    x: 325, y: 346, lon: 85.4, lat: 19.7,
    badge: "Montreux Record & Phumdis",
    summary: "Chilika (brackish lagoon), Loktak (floating phumdis & Keibul Lamjao), Sambhar (saline lake).",
    examNotes: ["Keoladeo (Bharatpur) & Loktak are key Ramsar sites."],
    trap: "Keibul Lamjao (floating NP) sits on Loktak Lake in Manipur.",
  },
  {
    id: "port-major-corridor",
    name: "Major Ports (Kandla, JNPT, Mormugao, Kochi | Paradip, Vizag, Ennore, Haldia)",
    category: "port",
    region: "West & East Coasts",
    x: 306, y: 386, lon: 83.3, lat: 17.7,
    badge: "Tidal, Lagoon & Deepwater Terminals",
    summary: "Kandla (Deendayal - tidal), Marmagao (iron ore), Kochi (transshipment), Paradip & Vizag (east coast).",
    examNotes: ["Ennore (Kamarajar) is India's first corporatised major port."],
    trap: "Haldia/Kolkata is a riverine port on Hooghly.",
  },
  {
    id: "min-gondwana-dharwar",
    name: "Gondwana Coal & Dharwar Iron-Ore Belts",
    category: "mineral",
    region: "Jharkhand, Odisha, Chhattisgarh, Karnataka",
    x: 288, y: 292, lon: 85.8, lat: 23.6,
    badge: "Metallogenic Provinces",
    summary: "Damodar valley coal (Jharia, Bokaro, Raniganj); Singhbhum-Mayurbhanj-Keonjhar & Kudremukh iron ore.",
    examNotes: ["Neyveli is Tertiary lignite (Tamil Nadu)."],
    trap: "Gondwana = coal; Dharwar = metallic ores.",
  },
  {
    id: "soil-alluvial-regur-laterite",
    name: "Alluvial, Regur (Black) & Laterite Soil Zones",
    category: "soil",
    region: "Pan-India Edaphic Belts",
    x: 204, y: 366, lon: 76.2, lat: 19.6,
    badge: "ICAR Soil Taxonomy",
    summary: "Alluvial (largest area), Black/Regur (basalt, cotton), Laterite (leaching, cashew/tea/coffee), Red & Yellow.",
    examNotes: ["Black soil shows self-ploughing cracks in summer."],
    trap: "Laterite is rich in Fe/Al oxides and leached of silica/lime.",
  },
];

export const INDIA_CENSUS_2011_MATRIX: IndiaCensusRow[] = [
  { metric: "Total Population", india2011: "121.08 Cr (17.5% global)", examTrap: "UP highest; Sikkim lowest." },
  { metric: "Decadal Growth (2001–11)", india2011: "17.7%", examTrap: "Meghalaya highest; Nagaland negative." },
  { metric: "Population Density", india2011: "382 / sq km", examTrap: "Bihar highest; Arunachal Pradesh lowest." },
  { metric: "Sex Ratio", india2011: "943", examTrap: "Kerala highest (1084); Haryana lowest." },
  { metric: "Child Sex Ratio (0–6)", india2011: "919", examTrap: "Arunachal Pradesh highest; Haryana lowest." },
  { metric: "Literacy Rate", india2011: "72.99% (total census figure)", examTrap: "Kerala highest; Bihar lowest." },
  { metric: "Urbanisation", india2011: "31.16%", examTrap: "Goa most urbanised; Himachal least." },
];
