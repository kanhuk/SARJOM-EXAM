export interface CopConvention {
  id: string;
  name: string;
  year: string;
  binding: "Legally Binding" | "Non-Binding / Framework";
  focus: string;
  indiaAngle: string;
  trap: string;
  pyqQuery: string;
}

export interface IucnSpecies {
  id: string;
  name: string;
  iucn: "Critically Endangered" | "Endangered" | "Vulnerable";
  wpaSchedule: string;
  habitat: string;
  odishaLink: boolean;
  trap: string;
  pyqQuery: string;
}

export interface EnvActBody {
  id: string;
  name: string;
  year: string;
  ministryOrStatus: string;
  keyProvisions: string[];
  trap: string;
  pyqQuery: string;
}

export const COP_CONVENTIONS: CopConvention[] = [
  {
    id: "unfccc-cop",
    name: "UNFCCC & Paris Agreement (COP28–COP30)",
    year: "1992 / 2015",
    binding: "Legally Binding",
    focus: "Limit warming well below 2°C (1.5°C aspiration); COP28 operationalized Loss & Damage Fund & First Global Stocktake; COP29 set NCQG climate finance target.",
    indiaAngle: "Panchamrit: 500 GW non-fossil capacity by 2030, 50% energy from renewables, 45% emission intensity cut (2005 base), Net Zero by 2070.",
    trap: "India's Net Zero target is 2070 (NOT 2050); NDCs under Paris are nationally determined, not legally penalized.",
    pyqQuery: "UNFCCC",
  },
  {
    id: "cbd-km-gbf",
    name: "Convention on Biological Diversity (CBD) & KM-GBF",
    year: "1992 / 2022",
    binding: "Legally Binding",
    focus: "Kunming-Montreal Global Biodiversity Framework (COP15): 30x30 target (protect 30% land & sea by 2030); Cartagena Protocol (biosafety) & Nagoya Protocol (ABS).",
    indiaAngle: "Implemented via Biological Diversity Act 2002, NBA (Chennai), and Biodiversity Heritage Sites (4 in Odisha).",
    trap: "USA has signed but NOT ratified CBD; Cartagena = LMOs/Biosafety, Nagoya = Access & Benefit Sharing.",
    pyqQuery: "Biological Diversity",
  },
  {
    id: "ramsar",
    name: "Ramsar Convention on Wetlands",
    year: "1971",
    binding: "Non-Binding / Framework",
    focus: "Wise use of wetlands; Montreux Record tracks wetlands facing ecological change.",
    indiaAngle: "India has the largest network of Ramsar sites in Asia (including 6 in Odisha: Chilika, Bhitarkanika, Satkosia, Tampara, Hirakud, Ansupa).",
    trap: "Ramsar is NOT a UN treaty (it is an independent intergovernmental treaty); Chilika was removed from Montreux Record in 2002.",
    pyqQuery: "Ramsar",
  },
  {
    id: "cites",
    name: "CITES (Washington Convention)",
    year: "1973",
    binding: "Legally Binding",
    focus: "Regulates international trade in endangered wildlife via Appendices I (banned), II (regulated), and III.",
    indiaAngle: "WPA 1972 (2022 Amendment) added Schedule IV specifically for CITES-listed specimens.",
    trap: "CITES is legally binding on parties, but it does NOT replace national laws—countries must enact domestic legislation.",
    pyqQuery: "CITES",
  },
  {
    id: "cms-bonn",
    name: "CMS (Bonn Convention)",
    year: "1979",
    binding: "Legally Binding",
    focus: "Conserves terrestrial, aquatic, and avian migratory species across range states (Appendix I & II).",
    indiaAngle: "India hosted CMS COP13 (Gandhinagar, 2020); mascot was 'Gibi' (Great Indian Bustard).",
    trap: "CMS is under UNEP; Central Asian Flyway (CAF) is critical for Chilika's migratory birds.",
    pyqQuery: "Bonn Convention",
  },
  {
    id: "chemical-trio",
    name: "Basel, Rotterdam & Stockholm Conventions",
    year: "1989 / 1998 / 2001",
    binding: "Legally Binding",
    focus: "Basel = Transboundary hazardous waste; Rotterdam = Prior Informed Consent (PIC) for hazardous chemicals; Stockholm = Persistent Organic Pollutants (POPs).",
    indiaAngle: "India has ratified all three; Minamata Convention (2013) specifically targets Mercury.",
    trap: "Do not swap: Stockholm = POPs, Rotterdam = PIC procedure, Basel = Hazardous waste, Minamata = Mercury.",
    pyqQuery: "Stockholm Convention",
  },
];

export const IUCN_SPECIES: IucnSpecies[] = [
  {
    id: "gharial",
    name: "Gharial (Gavialis gangeticus)",
    iucn: "Critically Endangered",
    wpaSchedule: "Schedule I",
    habitat: "Chambal River (main), Mahanadi (Satkosia Gorge, Odisha), Girwa & Son rivers.",
    odishaLink: true,
    trap: "Strictly freshwater fish-eater; NOT found in saltwater mangroves (that is the Saltwater Crocodile in Bhitarkanika).",
    pyqQuery: "Gharial",
  },
  {
    id: "irrawaddy-dolphin",
    name: "Irrawaddy Dolphin",
    iucn: "Endangered",
    wpaSchedule: "Schedule I",
    habitat: "Brackish coastal lagoons & estuaries—Chilika Lake (Odisha) is its largest single lagoon population.",
    odishaLink: true,
    trap: "Chilika hosts Irrawaddy Dolphins (brackish/euryhaline), whereas Ganga/Brahmaputra host Gangetic River Dolphins (strictly freshwater).",
    pyqQuery: "Irrawaddy",
  },
  {
    id: "olive-ridley",
    name: "Olive Ridley Sea Turtle",
    iucn: "Vulnerable",
    wpaSchedule: "Schedule I",
    habitat: "Warm waters of Pacific, Indian & Atlantic oceans; mass nesting (Arribada) at Gahirmatha, Rushikulya & Devi mouths (Odisha).",
    odishaLink: true,
    trap: "IUCN status is Vulnerable (NOT Endangered/CR), though protected under WPA Schedule I.",
    pyqQuery: "Olive Ridley",
  },
  {
    id: "gib",
    name: "Great Indian Bustard (GIB)",
    iucn: "Critically Endangered",
    wpaSchedule: "Schedule I",
    habitat: "Arid grasslands of Thar (Desert National Park, Rajasthan), Kutch (Gujarat), and Deccan pockets.",
    odishaLink: false,
    trap: "Grassland indicator species threatened primarily by overhead high-voltage power lines.",
    pyqQuery: "Great Indian Bustard",
  },
  {
    id: "fishing-cat",
    name: "Fishing Cat (State Animal of WB)",
    iucn: "Vulnerable",
    wpaSchedule: "Schedule I",
    habitat: "Wetlands, marshes, and mangroves—Chilika Lake (Odisha) conducted the world's first Fishing Cat census.",
    odishaLink: true,
    trap: "Nocturnal wetland specialist; Chilika's marshy periphery is a global stronghold.",
    pyqQuery: "Fishing Cat",
  },
  {
    id: "sangai-hangul",
    name: "Sangai (Brow-antlered Deer) & Hangul",
    iucn: "Endangered",
    wpaSchedule: "Schedule I",
    habitat: "Sangai = Keibul Lamjao NP (Loktak Lake phumdis, Manipur); Hangul = Dachigam NP (J&K, Critically Endangered).",
    odishaLink: false,
    trap: "Hangul (Kashmir Stag) is Critically Endangered, whereas Sangai is Endangered.",
    pyqQuery: "Sangai",
  },
];

export const ENV_ACTS_BODIES: EnvActBody[] = [
  {
    id: "wpa-1972",
    name: "Wildlife (Protection) Act, 1972 (Amended 2022)",
    year: "1972 / 2022",
    ministryOrStatus: "MoEFCC · Statutory",
    keyProvisions: [
      "2022 Amendment rationalized schedules from 6 down to 4: Schedule I (highest protection), Schedule II (lesser), Schedule III (plants), Schedule IV (CITES specimens).",
      "Removed the separate 'Vermin' schedule (Centre can still notify vermin under Sec 62).",
      "Establishes National Board for Wildlife (chaired by PM), NTCA, WCCB, and CZA.",
    ],
    trap: "Post-2022 amendment, WPA has 4 schedules (NOT 6).",
    pyqQuery: "Wildlife Protection Act",
  },
  {
    id: "epa-1986",
    name: "Environment (Protection) Act, 1986",
    year: "1986",
    ministryOrStatus: "Umbrella Legislation · Art. 253",
    keyProvisions: [
      "Enacted under Article 253 in the wake of the Bhopal Gas Tragedy (1984) to implement Stockholm Conference (1972) decisions.",
      "Empowers Centre to notify Eco-Sensitive Zones (ESZ), CRZ notifications, EIA framework, and GEAC (Genetic Engineering Appraisal Committee).",
    ],
    trap: "GEAC and Eco-Sensitive Zones (ESZ) are notified under EPA 1986, NOT WPA 1972.",
    pyqQuery: "Environment Protection Act",
  },
  {
    id: "fra-2006",
    name: "Forest Rights Act (FRA), 2006",
    year: "2006",
    ministryOrStatus: "Ministry of Tribal Affairs (Nodal)",
    keyProvisions: [
      "Recognizes Individual (IFR) and Community Forest Rights (CFR) for Forest Dwelling STs and OTFDs (75 years / 3 generations proof).",
      "Gram Sabha is the primary authority to initiate the process of determining rights; grants habitat rights to PVTGs.",
    ],
    trap: "Nodal ministry for FRA 2006 is Ministry of Tribal Affairs (NOT MoEFCC).",
    pyqQuery: "Forest Rights Act",
  },
  {
    id: "ngt-2010",
    name: "National Green Tribunal (NGT) Act, 2010",
    year: "2010",
    ministryOrStatus: "Statutory Tribunal · Art. 21",
    keyProvisions: [
      "Guided by principles of Natural Justice (not bound by CPC 1908); mandated to dispose cases within 6 months.",
      "Covers 7 environmental laws including Water, Air, EPA 1986, Forest Conservation, and BDA 2002.",
    ],
    trap: "NGT does NOT have jurisdiction over Wildlife (Protection) Act 1972 and Forest Rights Act 2006.",
    pyqQuery: "National Green Tribunal",
  },
];