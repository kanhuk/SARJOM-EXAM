export interface MuseumHotspot {
  id: string;
  xPct: number;
  yPct: number;
  label: string;
  note: string;
}

export interface MuseumExhibit {
  id: string;
  hall: "Prehistoric India" | "Harappan Civilisation" | "Kalinga & Odisha Heritage" | "Temple Architecture";
  title: string;
  subtitle: string;
  wallTheme: "rock" | "brick" | "stone";
  imageUrl: string;
  fallbackUrl?: string;
  attribution: string;
  license: "Public domain" | "CC0" | "CC BY-SA 4.0";
  specs: Array<{ label: string; value: string }>;
  summary: string;
  trap: string;
  pyqQuery: string;
  hotspots: MuseumHotspot[];
}

export const MUSEUM_EXHIBITS: MuseumExhibit[] = [
  {
    id: "bhimbetka-shelters",
    hall: "Prehistoric India",
    title: "Bhimbetka Rock Shelters",
    subtitle: "Natural sandstone shelters & rock art",
    wallTheme: "rock",
    imageUrl: "/lab-media/bhimbetka-shelters.jpg",
    fallbackUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Bhimbetka_rock_shelters,_Madhya_Pradesh,_India.jpg?width=1200",
    attribution: "Sanmarga Mitra, Wikimedia Commons",
    license: "CC BY-SA 4.0",
    specs: [
      { label: "Where", value: "Vindhya hills, Raisen district, Madhya Pradesh" },
      { label: "Discovered by", value: "V. S. Wakankar (1957-58)" },
      { label: "Scale", value: "Hundreds of shelters; painted panels across phases" },
      { label: "Status", value: "UNESCO World Heritage Site (2003)" },
    ],
    summary:
      "Natural rock overhangs served as both habitation and high-visibility canvas spaces; pigments often used mineral ochre and haematite.",
    trap: "Do not assume every painted shelter was a daily residence; check Mesolithic vs later motifs.",
    pyqQuery: "Bhimbetka",
    hotspots: [
      { id: "h1", xPct: 54, yPct: 28, label: "Natural rock overhang", note: "Weather-carved shelter ceiling." },
      { id: "h2", xPct: 31, yPct: 62, label: "Passage / opening", note: "Cross-shelter movement & light." },
      { id: "h3", xPct: 56, yPct: 74, label: "Human scale cue", note: "Shows shelter depth and height." },
    ],
  },
  {
    id: "dancing-girl",
    hall: "Harappan Civilisation",
    title: "The Dancing Girl",
    subtitle: "Bronze lost-wax figurine",
    wallTheme: "brick",
    imageUrl: "/lab-media/dancing-girl.jpg",
    fallbackUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Dancing_Girl_of_Mohenjo-daro.jpg?width=1000",
    attribution: "Wikimedia Commons archival record",
    license: "Public domain",
    specs: [
      { label: "Material", value: "Bronze (copper-tin alloy)" },
      { label: "Method", value: "Lost-wax (cire perdue) casting" },
      { label: "Found at", value: "Mohenjodaro" },
      { label: "Height", value: "10.8 cm (~4.25 in)" },
      { label: "Repository", value: "National Museum, New Delhi" },
    ],
    summary:
      "Demonstrates mature Harappan metallurgy and expressive contrapposto stance; 'Dancing Girl' is a modern excavation label.",
    trap: "Left arm carries dense bangles; right arm has far fewer—verify left/right swaps in Prelims.",
    pyqQuery: "Dancing Girl",
    hotspots: [
      { id: "d1", xPct: 48, yPct: 34, label: "Hair in a bun", note: "Coiled hair motif." },
      { id: "d2", xPct: 50, yPct: 44, label: "Necklace", note: "Bead/cowrie-style ornament." },
      { id: "d3", xPct: 38, yPct: 60, label: "Right hand on hip", note: "Weight shifted onto one leg." },
      { id: "d4", xPct: 59, yPct: 63, label: "Bangles on left arm", note: "Near-full arm coverage." },
    ],
  },
  {
    id: "konark-wheel",
    hall: "Kalinga & Odisha Heritage",
    title: "Konark Sun Temple & Wheel",
    subtitle: "Eastern Ganga Kalinga architecture",
    wallTheme: "stone",
    imageUrl: "/lab-media/konark-wheel.jpg",
    fallbackUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Konark_Sun_Temple_wheel.jpg?width=1200",
    attribution: "Wikimedia Commons archival record",
    license: "Public domain",
    specs: [
      { label: "Where", value: "Konark, Puri district, Odisha" },
      { label: "Patronage", value: "Narasimhadeva I (Eastern Ganga dynasty)" },
      { label: "Style", value: "Kalinga order (chariot-form jagamohana)" },
      { label: "Status", value: "UNESCO World Heritage Site (1984)" },
    ],
    summary:
      "Carved stone wheels and relief panels pair astronomical symbolism with OPSC/UPSC art-and-culture staples.",
    trap: "Eastern Ganga dynasty (13th century), not Gajapati.",
    pyqQuery: "Konark",
    hotspots: [
      { id: "k1", xPct: 50, yPct: 50, label: "Hub & spokes", note: "Intricate radial stone carving." },
      { id: "k2", xPct: 78, yPct: 42, label: "Rim medallions", note: "Narrative relief bands." },
    ],
  },
  {
    id: "jagannath-puri",
    hall: "Kalinga & Odisha Heritage",
    title: "Jagannath Temple, Puri",
    subtitle: "Char Dham & Pancha Tirtha shrine",
    wallTheme: "stone",
    imageUrl: "/lab-media/jagannath-puri.jpg",
    fallbackUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Jagannath_Temple,_Puri.jpg?width=1200",
    attribution: "Wikimedia Commons archival record",
    license: "Public domain",
    specs: [
      { label: "Where", value: "Puri, Odisha" },
      { label: "Patronage", value: "Anantavarman Chodaganga Deva (Eastern Ganga)" },
      { label: "Style", value: "Kalinga order (Rekha deul & Nilachakra)" },
      { label: "Significance", value: "Char Dham · Rath Yatra" },
    ],
    summary: "Landmark Vaishnava shrine central to Jagannatha culture, Mahaprasad tradition, and coastal Odisha history.",
    trap: "Distinct from Lingaraj Temple (Shaiva core) in Bhubaneswar.",
    pyqQuery: "Jagannath",
    hotspots: [
      { id: "j1", xPct: 52, yPct: 30, label: "Shikhara / Deul", note: "Curvilinear Kalinga tower." },
      { id: "j2", xPct: 52, yPct: 14, label: "Nilachakra", note: "Eight-spoked wheel emblem at apex." },
    ],
  },
  {
    id: "lingaraj-bhubaneswar",
    hall: "Kalinga & Odisha Heritage",
    title: "Lingaraj Temple, Bhubaneswar",
    subtitle: "Ekamra Kshetra monumental complex",
    wallTheme: "stone",
    imageUrl: "/lab-media/lingaraj-bhubaneswar.jpg",
    fallbackUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Lingaraja_Temple,_Bhubaneswar.jpg?width=1200",
    attribution: "Wikimedia Commons archival record",
    license: "Public domain",
    specs: [
      { label: "Where", value: "Bhubaneswar, Khordha, Odisha" },
      { label: "Period", value: "11th century CE" },
      { label: "Style", value: "Kalinga (Rekha, Pidha, Natamandira, Bhogamandapa)" },
      { label: "Deity", value: "Harihara (Shaiva-Vaishnava synthesis)" },
    ],
    summary: "Largest temple in Bhubaneswar, marking the mature Kalinga plan with four aligned halls.",
    trap: "Verify Somavamsi vs Eastern Ganga lineage notes in OPSC.",
    pyqQuery: "Lingaraj",
    hotspots: [
      { id: "l1", xPct: 50, yPct: 28, label: "Bada Deul", note: "Tall sanctum tower with ratha projections." },
      { id: "l2", xPct: 34, yPct: 62, label: "Jagamohana", note: "Tiered pyramidal porch." },
    ],
  },
  {
    id: "rajarani-temple",
    hall: "Kalinga & Odisha Heritage",
    title: "Rajarani Temple, Bhubaneswar",
    subtitle: "Sculptural Kalinga sanctuary",
    wallTheme: "stone",
    imageUrl: "/lab-media/rajarani-temple.jpg",
    fallbackUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Rajarani_Temple,_Bhubaneswar.jpg?width=1200",
    attribution: "Wikimedia Commons archival record",
    license: "Public domain",
    specs: [
      { label: "Where", value: "Bhubaneswar, Odisha" },
      { label: "Period", value: "11th century CE" },
      { label: "Stone", value: "Rajarania sandstone" },
      { label: "Note", value: "No single presiding deity inside sanctum" },
    ],
    summary: "Celebrated for graceful nayika/mithuna reliefs and clustered miniature shikharas.",
    trap: "Often linked to Khajuraho parallels in art-and-culture comparisons.",
    pyqQuery: "Rajarani",
    hotspots: [
      { id: "r1", xPct: 50, yPct: 32, label: "Urushringa clusters", note: "Miniature turrets around vimana." },
    ],
  },
  {
    id: "mukteshwar-temple",
    hall: "Kalinga & Odisha Heritage",
    title: "Mukteshwar Temple, Bhubaneswar",
    subtitle: "Gem of Odisha architecture",
    wallTheme: "stone",
    imageUrl: "/lab-media/mukteshwar-temple.jpg",
    fallbackUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Mukteswar_Temple_Bhubaneswar.jpg?width=1200",
    attribution: "Wikimedia Commons archival record",
    license: "Public domain",
    specs: [
      { label: "Where", value: "Bhubaneswar, Odisha" },
      { label: "Period", value: "10th century CE" },
      { label: "Feature", value: "Torana (arched gateway)" },
      { label: "Transition", value: "Early-to-mature Kalinga bridge" },
    ],
    summary: "Compact sandstone shrine famous for its freestanding torana gateway and crisp medallion carvings.",
    trap: "Torana is rare in Kalinga temples compared to western/central India.",
    pyqQuery: "Mukteshwar",
    hotspots: [
      { id: "m1", xPct: 50, yPct: 56, label: "Torana arch", note: "Signature entrance gateway." },
    ],
  },
  {
    id: "brihadisvara-thanjavur",
    hall: "Temple Architecture",
    title: "Brihadisvara Temple, Thanjavur",
    subtitle: "Chola Dravida pinnacle",
    wallTheme: "stone",
    imageUrl: "/lab-media/brihadisvara-thanjavur.jpg",
    fallbackUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Brihadisvara_Temple_Thanjavur.jpg?width=1200",
    attribution: "Wikimedia Commons archival record",
    license: "Public domain",
    specs: [
      { label: "Where", value: "Thanjavur, Tamil Nadu" },
      { label: "Patronage", value: "Rajaraja I (Chola dynasty)" },
      { label: "Style", value: "Dravida (pyramidal vimana & monolithic kumbham)" },
      { label: "Status", value: "UNESCO Great Living Chola Temples" },
    ],
    summary: "Benchmark of Chola engineering with towering vimana and Nandi mandapa.",
    trap: "In Dravida temples, the vimana dominates height, unlike later gopuram-led complexes.",
    pyqQuery: "Brihadisvara",
    hotspots: [
      { id: "b1", xPct: 50, yPct: 26, label: "Vimana tiers", note: "Stepped granite storeys." },
    ],
  },
  {
    id: "kedarnath-temple",
    hall: "Temple Architecture",
    title: "Kedarnath Temple",
    subtitle: "Garhwal Himalaya & Panch Kedar",
    wallTheme: "rock",
    imageUrl: "/lab-media/kedarnath-temple.jpg",
    fallbackUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Kedarnath_Temple_in_Uttarakhand.jpg?width=1200",
    attribution: "Wikimedia Commons archival record",
    license: "Public domain",
    specs: [
      { label: "Where", value: "Rudraprayag, Uttarakhand" },
      { label: "Range", value: "Mandakini valley, Garhwal Himalayas" },
      { label: "Circuit", value: "Char Dham & Panch Kedar" },
    ],
    summary: "High-altitude stone shrine built with interlocking grey ashlar blocks.",
    trap: "Mandakini river basin (Alaknanda tributary), not Bhagirathi.",
    pyqQuery: "Kedarnath",
    hotspots: [
      { id: "kd1", xPct: 50, yPct: 45, label: "Stone shikhara", note: "Weather-resilient Himalayan masonry." },
    ],
  },
  {
    id: "meenakshi-madurai",
    hall: "Temple Architecture",
    title: "Meenakshi Temple, Madurai",
    subtitle: "Pandya / Nayaka gopuram complex",
    wallTheme: "brick",
    imageUrl: "/lab-media/meenakshi-madurai.jpg",
    fallbackUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Meenakshi_Amman_Temple_gopuram.jpg?width=1200",
    attribution: "Wikimedia Commons archival record",
    license: "Public domain",
    specs: [
      { label: "Where", value: "Madurai, Tamil Nadu (Vaigai basin)" },
      { label: "Style", value: "Dravida (polychrome gopurams)" },
      { label: "Feature", value: "Concentric enclosures & pillared halls" },
    ],
    summary: "Showcases towering painted gopurams and South Indian urban temple planning.",
    trap: "Vaigai river city in Tamil Nadu.",
    pyqQuery: "Meenakshi",
    hotspots: [
      { id: "mn1", xPct: 50, yPct: 38, label: "Gopuram", note: "Sculpted entrance tower." },
    ],
  },
  {
    id: "ramanathaswamy-rameswaram",
    hall: "Temple Architecture",
    title: "Ramanathaswamy Temple, Rameswaram",
    subtitle: "Jyotirlinga & corridor architecture",
    wallTheme: "stone",
    imageUrl: "/lab-media/ramanathaswamy-rameswaram.jpg",
    fallbackUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Ramanathaswamy_Temple_corridor.jpg?width=1200",
    attribution: "Wikimedia Commons archival record",
    license: "Public domain",
    specs: [
      { label: "Where", value: "Rameswaram Island, Tamil Nadu" },
      { label: "Circuit", value: "Char Dham & Twelve Jyotirlingas" },
      { label: "Feature", value: "Monumental pillared corridors" },
    ],
    summary: "Notable for long rhythmic colonnades and Palk Bay / Gulf of Mannar context.",
    trap: "Located on Pamban (Rameswaram) Island.",
    pyqQuery: "Rameswaram",
    hotspots: [
      { id: "rm1", xPct: 50, yPct: 52, label: "Pillared corridor", note: "Repetitive Dravida colonnade." },
    ],
  },
];