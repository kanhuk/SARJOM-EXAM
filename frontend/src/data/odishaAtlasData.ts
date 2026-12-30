export type OdishaCategory =
  | "ramsar"
  | "park"
  | "temple"
  | "history"
  | "river"
  | "lake"
  | "mine"
  | "port";

export interface OdishaHotspot {
  id: string;
  xPct: number;
  yPct: number;
  label: string;
  note: string;
}

export interface OdishaEntry {
  id: string;
  name: string;
  category: OdishaCategory;
  district: string;
  x: number;
  y: number;
  lon: number;
  lat: number;
  badge: string;
  imageUrl: string;
  fallbackUrl: string;
  attribution: string;
  license: string;
  summary: string;
  examNotes: string[];
  trap: string;
  pyqQuery: string;
  hotspots: OdishaHotspot[];
}

export const ODISHA_ENTRIES: OdishaEntry[] = [
  {
    id: "chilika",
    name: "Chilika Lake",
    category: "ramsar",
    district: "Puri, Khordha & Ganjam",
    x: 312, y: 356, lon: 85.35, lat: 19.72,
    badge: "Ramsar (1981) · Lagoon",
    imageUrl: "/lab-media/odisha/chilika.jpg",
    fallbackUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Chilika_Lake_from_satellite.jpg?width=1600",
    attribution: "Wikimedia Commons", license: "CC BY-SA",
    summary: "Asia's largest brackish water coastal lagoon; Ramsar site since 1981 (removed from Montreux Record in 2002).",
    examNotes: ["Nalabana Bird Sanctuary sits inside the lagoon.", "Satapada links to Bay of Bengal; Irrawaddy dolphins."],
    trap: "Brackish water lagoon, not freshwater.",
    pyqQuery: "Chilika",
    hotspots: [
      { id: "c1", xPct: 48, yPct: 52, label: "Lagoon basin", note: "Seasonal salinity shift." },
      { id: "c2", xPct: 72, yPct: 44, label: "Sea mouth", note: "Tidal exchange zone." },
    ],
  },
  {
    id: "bhitarkanika",
    name: "Bhitarkanika NP & Mangroves",
    category: "ramsar",
    district: "Kendrapara",
    x: 356, y: 288, lon: 86.88, lat: 20.72,
    badge: "Ramsar · National Park",
    imageUrl: "/lab-media/odisha/bhitarkanika.jpg",
    fallbackUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Bhitarkanika_mangroves.jpg?width=1600",
    attribution: "Wikimedia Commons", license: "CC BY-SA",
    summary: "India's second-largest mangrove ecosystem in Brahmani-Baitarani delta; estuarine crocodiles.",
    examNotes: ["Borders Gahirmatha Marine Sanctuary.", "Rich heronries and tidal creeks."],
    trap: "Second to Sundarbans in India.",
    pyqQuery: "Bhitarkanika",
    hotspots: [{ id: "b1", xPct: 50, yPct: 50, label: "Mangrove creeks", note: "Saltwater crocodile habitat." }],
  },
  {
    id: "satkosia",
    name: "Satkosia Gorge & Tiger Reserve",
    category: "ramsar",
    district: "Angul, Nayagarh, Boudh & Cuttack",
    x: 268, y: 282, lon: 84.95, lat: 20.62,
    badge: "Ramsar · Gorge",
    imageUrl: "/lab-media/odisha/satkosia.jpg",
    fallbackUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Satkosia_Gorge.jpg?width=1600",
    attribution: "Wikimedia Commons", license: "CC BY-SA",
    summary: "Mahanadi cuts through Eastern Ghats; combines Satkosia Gorge WLS & Baisipalli WLS.",
    examNotes: ["Downstream of Hirakud Dam.", "Eastern Ghats transition ecology."],
    trap: "Both a Tiger Reserve and a Ramsar wetland.",
    pyqQuery: "Satkosia",
    hotspots: [{ id: "s1", xPct: 52, yPct: 50, label: "River gorge", note: "Mahanadi Eastern Ghats cut." }],
  },
  {
    id: "tampara",
    name: "Tampara Lake",
    category: "ramsar",
    district: "Ganjam",
    x: 274, y: 398, lon: 85.0, lat: 19.35,
    badge: "Ramsar · Freshwater",
    imageUrl: "/lab-media/odisha/tampara.jpg",
    fallbackUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Tampara_Lake_Odisha.jpg?width=1600",
    attribution: "Wikimedia Commons", license: "CC BY-SA",
    summary: "Freshwater wetland in southern Odisha supporting vulnerable birds and flood moderation.",
    examNotes: ["2021 Ramsar expansion batch.", "Ganjam coastal belt."],
    trap: "Freshwater, unlike Chilika.",
    pyqQuery: "Tampara",
    hotspots: [{ id: "t1", xPct: 50, yPct: 52, label: "Wetland margin", note: "Wintering bird habitat." }],
  },
  {
    id: "hirakud",
    name: "Hirakud Dam & Reservoir",
    category: "ramsar",
    district: "Sambalpur",
    x: 184, y: 222, lon: 83.87, lat: 21.57,
    badge: "Ramsar · Mahanadi",
    imageUrl: "/lab-media/odisha/hirakud.jpg",
    fallbackUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Hirakud_Dam.jpg?width=1600",
    attribution: "Wikimedia Commons", license: "CC BY-SA",
    summary: "Multipurpose dam on Mahanadi and Ramsar wetland; adjacent to Debrigarh WLS.",
    examNotes: ["Delta flood control & hydro power.", "Ib River joins near catchment."],
    trap: "Both dam reservoir and Ramsar site.",
    pyqQuery: "Hirakud",
    hotspots: [{ id: "h1", xPct: 50, yPct: 48, label: "Reservoir dyke", note: "Mahanadi storage." }],
  },
  {
    id: "ansupa",
    name: "Ansupa Lake",
    category: "ramsar",
    district: "Cuttack",
    x: 304, y: 294, lon: 85.6, lat: 20.46,
    badge: "Ramsar · Oxbow Lake",
    imageUrl: "/lab-media/odisha/ansupa.jpg",
    fallbackUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Ansupa_Lake.jpg?width=1600",
    attribution: "Wikimedia Commons", license: "CC BY-SA",
    summary: "Freshwater horseshoe/oxbow lake on left bank of Mahanadi surrounded by Saranda hills.",
    examNotes: ["2021 Ramsar batch.", "Cuttack district."],
    trap: "Oxbow lake along Mahanadi.",
    pyqQuery: "Ansupa",
    hotspots: [{ id: "a1", xPct: 50, yPct: 50, label: "Oxbow curve", note: "Saranda hill backdrop." }],
  },
  {
    id: "similipal",
    name: "Similipal NP & Tiger Reserve",
    category: "park",
    district: "Mayurbhanj",
    x: 318, y: 214, lon: 86.35, lat: 21.92,
    badge: "Biosphere Reserve",
    imageUrl: "/lab-media/odisha/similipal.jpg",
    fallbackUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Barehipani_Waterfall.jpg?width=1600",
    attribution: "Wikimedia Commons", license: "CC BY-SA",
    summary: "Sal-dominated plateau famous for melanistic tigers, Barehipani & Joranda waterfalls.",
    examNotes: ["Mayurbhanj Elephant Reserve.", "Budhabalanga & Salandi drainage."],
    trap: "Verify UNESCO MAB vs tiger reserve status.",
    pyqQuery: "Similipal",
    hotspots: [{ id: "sm1", xPct: 50, yPct: 45, label: "Plateau falls", note: "Barehipani cascade." }],
  },
  {
    id: "gahirmatha",
    name: "Gahirmatha Marine WLS",
    category: "park",
    district: "Kendrapara",
    x: 374, y: 298, lon: 87.05, lat: 20.62,
    badge: "Olive Ridley Rookery",
    imageUrl: "/lab-media/odisha/gahirmatha.jpg",
    fallbackUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Olive_ridley_turtle.jpg?width=1600",
    attribution: "Wikimedia Commons", license: "CC BY-SA",
    summary: "Coastal marine sanctuary for Olive Ridley mass nesting (arribada).",
    examNotes: ["Adjacent to Bhitarkanika.", "Paired with Rushikulya rookery."],
    trap: "Marine sanctuary distinct from Bhitarkanika WLS.",
    pyqQuery: "Gahirmatha",
    hotspots: [{ id: "g1", xPct: 50, yPct: 55, label: "Nesting spit", note: "Arribada zone." }],
  },
  {
    id: "konark",
    name: "Konark Sun Temple",
    category: "temple",
    district: "Puri",
    x: 344, y: 334, lon: 86.09, lat: 19.88,
    badge: "UNESCO · 13th C.",
    imageUrl: "/lab-media/odisha/konark.jpg",
    fallbackUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Konark_Sun_Temple_wheel.jpg?width=1600",
    attribution: "Wikimedia Commons", license: "Public domain",
    summary: "Built by Narasimhadeva I (Eastern Ganga); chariot form with 24 carved wheels.",
    examNotes: ["UNESCO 1984.", "Kalinga architecture."],
    trap: "Eastern Ganga, not Gajapati.",
    pyqQuery: "Konark",
    hotspots: [
      { id: "k1", xPct: 50, yPct: 50, label: "Carved wheel", note: "24-spoke sundial motif." },
      { id: "k2", xPct: 76, yPct: 40, label: "Relief band", note: "Narrative frieze." },
    ],
  },
  {
    id: "puri-jagannath",
    name: "Jagannath Temple, Puri",
    category: "temple",
    district: "Puri",
    x: 334, y: 342, lon: 85.83, lat: 19.81,
    badge: "Char Dham",
    imageUrl: "/lab-media/odisha/puri.jpg",
    fallbackUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Jagannath_Temple,_Puri.jpg?width=1600",
    attribution: "Wikimedia Commons", license: "Public domain",
    summary: "12th-century shrine associated with Anantavarman Chodaganga Deva; Rath Yatra.",
    examNotes: ["Pancha Tirtha & Nilachakra.", "Vaishnava core."],
    trap: "Distinct from Lingaraj (Shaiva).",
    pyqQuery: "Jagannath",
    hotspots: [{ id: "p1", xPct: 52, yPct: 26, label: "Rekha deul", note: "Curvilinear tower." }],
  },
  {
    id: "lingaraj",
    name: "Lingaraj Temple, Bhubaneswar",
    category: "temple",
    district: "Khordha",
    x: 318, y: 320, lon: 85.83, lat: 20.23,
    badge: "Kalinga Pinnacle",
    imageUrl: "/lab-media/odisha/lingaraj.jpg",
    fallbackUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Lingaraja_Temple,_Bhubaneswar.jpg?width=1600",
    attribution: "Wikimedia Commons", license: "Public domain",
    summary: "11th-century Ekamra Kshetra landmark with four aligned Kalinga halls.",
    examNotes: ["Rekha, Pidha, Natamandira, Bhogamandapa.", "Harihara synthesis."],
    trap: "Verify Somavamsi vs Ganga notes.",
    pyqQuery: "Lingaraj",
    hotspots: [{ id: "l1", xPct: 50, yPct: 30, label: "Bada deul", note: "Ratha projections." }],
  },
  {
    id: "diamond-triangle",
    name: "Dhauli, Udayagiri & Diamond Triangle",
    category: "history",
    district: "Khordha & Jajpur",
    x: 322, y: 312, lon: 85.84, lat: 20.19,
    badge: "Mauryan · Buddhist · Jain",
    imageUrl: "/lab-media/odisha/dhauli.jpg",
    fallbackUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Dhauli_Shanti_Stupa.jpg?width=1600",
    attribution: "Wikimedia Commons", license: "CC BY-SA",
    summary: "Ashokan edicts at Dhauli, Kharavela's Jain caves, and Ratnagiri-Lalitgiri-Udayagiri.",
    examNotes: ["Kalinga War (261 BCE).", "Hathigumpha inscription."],
    trap: "Jain Udayagiri (Bhubaneswar) vs Buddhist Udayagiri (Jajpur).",
    pyqQuery: "Kalinga",
    hotspots: [{ id: "d1", xPct: 50, yPct: 45, label: "Stupa & edicts", note: "Mauryan heritage." }],
  },
  {
    id: "sukinda-keonjhar",
    name: "Sukinda Chromite & Iron Belt",
    category: "mine",
    district: "Jajpur, Keonjhar & Sundargarh",
    x: 298, y: 244, lon: 85.95, lat: 21.05,
    badge: "Chromite · Iron · Coal",
    imageUrl: "/lab-media/odisha/sukinda.jpg",
    fallbackUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Open-pit_mine.jpg?width=1600",
    attribution: "Wikimedia Commons", license: "CC BY-SA",
    summary: "Dominant chromite valley (Sukinda), hematite belts (Bonai-Keonjhar), Talcher/Ib coal, Panchpatmali bauxite.",
    examNotes: ["Rourkela steel linkage.", "Koraput-Kalahandi bauxite."],
    trap: "Match mineral belt to district.",
    pyqQuery: "chromite",
    hotspots: [{ id: "m1", xPct: 50, yPct: 52, label: "Ore belt", note: "High-grade extraction." }],
  },
  {
    id: "paradip",
    name: "Paradip Port & Corridors",
    category: "port",
    district: "Jagatsinghpur",
    x: 356, y: 316, lon: 86.61, lat: 20.26,
    badge: "Major Port",
    imageUrl: "/lab-media/odisha/paradip.jpg",
    fallbackUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Paradip_Port.jpg?width=1600",
    attribution: "Wikimedia Commons", license: "CC BY-SA",
    summary: "Deep-water major port at Mahanadi confluence; paired with Dhamra & Gopalpur.",
    examNotes: ["Bulk ore, coal & refinery cargo.", "Eastern coastal logistics."],
    trap: "Paradip is central major port.",
    pyqQuery: "Paradip",
    hotspots: [{ id: "pt1", xPct: 50, yPct: 50, label: "Harbour basin", note: "Deep-draft berth." }],
  },
];

export const ODISHA_RIVER_SYSTEMS = [
  { system: "Mahanadi", origin: "Sihawa hills (Chhattisgarh)", keyFeatures: "Hirakud Dam, Satkosia Gorge, delta distributaries" },
  { system: "Brahmani", origin: "Sankh & South Koel confluence", keyFeatures: "Rengali Dam, Bhitarkanika delta" },
  { system: "Baitarani", origin: "Guptaganga hills (Keonjhar)", keyFeatures: "Northern Bhitarkanika boundary" },
  { system: "Subarnarekha & Budhabalanga", origin: "Chota Nagpur / Similipal", keyFeatures: "Northern Odisha drainage" },
  { system: "Rushikulya & Vansadhara", origin: "Eastern Ghats", keyFeatures: "Southern basins; Olive Ridley rookery link" },
];