"use client";

export type NotesModuleId =
  | "geo-3d"
  | "atlas"
  | "ancient-medieval"
  | "modern-india"
  | "environment"
  | "defence"
  | "economy"
  | "polity"
  | "look-alikes";

export interface NotesModuleCard {
  id: NotesModuleId;
  title: string;
  badge: string;
  summary: string;
  pyqKeywords: string[];
  odishaEdge: string;
}

export interface ChainStep {
  direction: "up" | "down" | "flat";
  title: string;
  detail: string;
}

export interface EconomyChain {
  id: string;
  category: string;
  title: string;
  definition: string;
  pyqTags: string[];
  scenarios: {
    label: string;
    steps: ChainStep[];
    realLife: string;
    examTrap: string;
  }[];
}

export interface ProcessStep {
  stage: string;
  authority: string;
  articleOrRule: string;
  detail: string;
  example: string;
}

export interface PolityProcess {
  id: string;
  title: string;
  summary: string;
  pyqTags: string[];
  steps: ProcessStep[];
  trap: string;
  checks: { statement: string; answer: boolean; why: string }[];
}

export interface ConventionRow {
  name: string;
  year: string;
  domain: "Climate" | "Biodiversity" | "Ozone";
  focus: string;
  keyTrap: string;
}

export interface LookAlikePair {
  id: string;
  leftTitle: string;
  rightTitle: string;
  domain: string;
  rows: { aspect: string; left: string; right: string }[];
  trap: string;
}

export interface MatrixComparisonSet {
  id: string;
  title: string;
  domain: "Polity" | "Geography" | "Economy" | "Environment" | "History";
  examTag: "UPSC" | "OPSC / OSSC" | "Both";
  columns: { name: string; flow: string; badge: string }[];
  rows: { aspect: string; values: string[] }[];
  trap: string;
  remember: string[];
  pyqTags: string[];
}

export interface WhichOneQuestion {
  id: string;
  domain: "Polity" | "Geography" | "Economy" | "Environment" | "History";
  examTag: "UPSC" | "OPSC / OSSC" | "Both";
  clue: string;
  options: [string, string];
  answerIndex: 0 | 1;
  explanation: string;
}

export const NOTES_MODULES: NotesModuleCard[] = [
  {
    id: "economy",
    title: "Economy: Cause & Effect",
    badge: "Interactive Chains",
    summary: "Repo rate, CRR, SLR, OMO aur fiscal levers ke step-by-step arrows, real-life caveats aur exam traps.",
    pyqKeywords: ["repo rate", "inflation", "monetary policy", "crr", "slr"],
    odishaEdge: "Odisha GSDP, mineral royalty & state fiscal deficit hooks.",
  },
  {
    id: "polity",
    title: "Polity: How It Works",
    badge: "Process Flows",
    summary: "Bill passage, Money Bill vs Finance Bill, Emergency aur Constitutional Amendments ? step-by-step with checks.",
    pyqKeywords: ["article", "money bill", "parliament", "amendment", "president"],
    odishaEdge: "Fifth Schedule areas & Panchayati Raj / PESA links.",
  },
  {
    id: "environment",
    title: "Eco & Climate Matrix",
    badge: "1945?COP",
    summary: "Summits, treaties, protocols aur COP milestones in a filterable master table + cause-effect notes.",
    pyqKeywords: ["ramsar", "biodiversity", "paris", "ozone", "wildlife"],
    odishaEdge: "Chilika, Bhitarkanika, Similipal & Ramsar conservation tags.",
  },
  {
    id: "look-alikes",
    title: "Trap-Hunter & Look-Alikes",
    badge: "50+ Swaps",
    summary: "Side-by-side Prelims traps (Money vs Finance Bill, Writs, El Nino vs La Nina) with instant recall checks.",
    pyqKeywords: ["writ", "bill", "monsoon", "constitution"],
    odishaEdge: "Common Odisha vs India geography & history swaps.",
  },
  {
    id: "modern-india",
    title: "Modern India Chronology",
    badge: "1498?1950",
    summary: "Acts, treaties, revolts, Congress sessions aur freedom struggle linked by what led to what.",
    pyqKeywords: ["act", "congress", "gandhi", "governor", "revolt"],
    odishaEdge: "Paika Rebellion (1817), Utkal Sammilani & 1936 Province.",
  },
  {
    id: "ancient-medieval",
    title: "Ancient & Medieval Arc",
    badge: "Dynasties",
    summary: "Kingdoms, inscriptions, administration aur cultural shifts with exam-ready comparison cues.",
    pyqKeywords: ["ashoka", "gupta", "mughal", "vijayanagara", "temple"],
    odishaEdge: "Kalinga, Kharavela, Gajapati & Kalinga temple architecture.",
  },
  {
    id: "defence",
    title: "Defence & Space Desk",
    badge: "DRDO & ISRO",
    summary: "Missiles, air defence, naval platforms, launch vehicles aur mission milestones.",
    pyqKeywords: ["missile", "isro", "drdo", "satellite", "defence"],
    odishaEdge: "Wheeler Island / Dr. APJ Abdul Kalam Island test range context.",
  },
  {
    id: "geo-3d",
    title: "Earth & Geography Lab",
    badge: "Concepts",
    summary: "Latitudes, seasons, volcanism, landforms aur monsoon mechanics with true/false checks.",
    pyqKeywords: ["latitude", "monsoon", "volcano", "river", "soil"],
    odishaEdge: "Mahanadi delta, Eastern Ghats passes & coastal plains.",
  },
  {
    id: "atlas",
    title: "India & Odisha Atlas",
    badge: "Read + Recall",
    summary: "Quick spatial index for rivers, passes, biosphere reserves, ports aur state profiles.",
    pyqKeywords: ["national park", "river", "pass", "strait", "port"],
    odishaEdge: "30 districts, major rivers, sanctuaries & mineral belts.",
  },
];

export const ECONOMY_CHAINS: EconomyChain[] = [
  {
    id: "repo-rate",
    category: "RBI & Money",
    title: "Repo Rate Transmission",
    definition: "Interest rate at which commercial banks borrow short-term funds from RBI against eligible securities.",
    pyqTags: ["Repo", "MPC", "Inflation"],
    scenarios: [
      {
        label: "RBI raises Repo Rate",
        steps: [
          { direction: "up", title: "Short-term borrowing cost rises", detail: "Banks pay more to access RBI liquidity window." },
          { direction: "up", title: "MCLR / lending rates adjust upward", detail: "Home, auto and MSME loan EMIs become costlier." },
          { direction: "down", title: "Credit demand cools", detail: "Marginal borrowers defer capex and discretionary buys." },
          { direction: "down", title: "Demand-pull inflation eases", detail: "Pricing power weakens over subsequent quarters." },
        ],
        realLife: "Transmission lags by 2?4 quarters; deposit rates often move slower than loan rates.",
        examTrap: "MPC has 6 members (3 RBI + 3 Govt appointees); Governor holds casting vote only in a tie.",
      },
      {
        label: "RBI cuts Repo Rate",
        steps: [
          { direction: "down", title: "Policy corridor shifts lower", detail: "Cheaper marginal funding for banks." },
          { direction: "up", title: "Loan & refinancing appetite improves", detail: "Lower hurdle rates support housing and industry." },
          { direction: "up", title: "Aggregate demand picks up", detail: "Consumption and working-capital cycles expand." },
          { direction: "up", title: "Core inflation pressure risks rise", detail: "Requires watch on food and fuel shocks." },
        ],
        realLife: "Rate cuts cannot fix supply-side shocks like crop failure or crude spikes on their own.",
        examTrap: "Repo cut does not guarantee automatic rupee appreciation; capital flows also depend on US yields.",
      },
    ],
  },
  {
    id: "crr-liquidity",
    category: "Reserve Ratios",
    title: "CRR & Bank Liquidity",
    definition: "Share of NDTL that scheduled banks must maintain as cash balances with RBI.",
    pyqTags: ["CRR", "NDTL", "Liquidity"],
    scenarios: [
      {
        label: "CRR is hiked",
        steps: [
          { direction: "down", title: "Loanable funds shrink immediately", detail: "More deposits get parked idle with RBI." },
          { direction: "down", title: "Money multiplier compresses", detail: "Secondary credit creation slows down." },
          { direction: "up", title: "Interbank call rates firm up", detail: "Liquidity-deficit banks face higher rollover cost." },
        ],
        realLife: "Banks earn zero interest on CRR balances, making it a blunt liquidity tool.",
        examTrap: "CRR is calculated on NDTL (Net Demand and Time Liabilities), not total assets.",
      },
      {
        label: "CRR is cut",
        steps: [
          { direction: "up", title: "Primary liquidity released", detail: "Frees cash directly into the banking system." },
          { direction: "up", title: "Credit capacity expands", detail: "Supports lending without fresh bond purchases." },
        ],
        realLife: "Often paired with OMO sales if RBI wants to absorb excess banking liquidity.",
        examTrap: "SLR can hold G-Secs/gold/cash, whereas CRR is strictly cash with RBI.",
      },
    ],
  },
];

export const POLITY_PROCESSES: PolityProcess[] = [
  {
    id: "ordinary-bill",
    title: "Ordinary Bill to Act",
    summary: "Requires approval of both Houses (with deadlock resolution via joint sitting) and Presidential assent.",
    pyqTags: ["Article 107", "Article 108", "Article 111"],
    trap: "Joint sitting under Art. 108 does NOT apply to Money Bills or Constitutional Amendment Bills.",
    steps: [
      {
        stage: "1. Introduction",
        authority: "Lok Sabha or Rajya Sabha",
        articleOrRule: "Art. 107",
        detail: "Can be introduced by a Minister or private member; no prior President recommendation needed.",
        example: "General regulatory or social legislation.",
      },
      {
        stage: "2. Committee & Passage",
        authority: "Both Houses",
        articleOrRule: "Simple Majority",
        detail: "Clause-by-clause vote in originating House, then transmitted to the second House.",
        example: "Department-related Standing Committee scrutiny.",
      },
      {
        stage: "3. Presidential Assent",
        authority: "President of India",
        articleOrRule: "Art. 111",
        detail: "May assent, withhold, or return once (if returned and repassed, assent is mandatory).",
        example: "Pocket veto remains constitutionally un-timed.",
      },
    ],
    checks: [
      {
        statement: "President must give assent if an Ordinary Bill is repassed by Parliament after reconsideration.",
        answer: true,
        why: "Proviso to Article 111 makes assent obligatory on second presentation.",
      },
      {
        statement: "Joint sitting can resolve a deadlock over a Constitution Amendment Bill.",
        answer: false,
        why: "Article 368 bills must be passed separately by each House by special majority.",
      },
    ],
  },
];

export const CONVENTIONS_MATRIX: ConventionRow[] = [
  { name: "Ramsar Convention", year: "1971", domain: "Biodiversity", focus: "Conservation & wise use of wetlands", keyTrap: "Not a UN treaty, though UNESCO acts as depositary." },
  { name: "Stockholm Conference", year: "1972", domain: "Climate", focus: "First major UN environment conference; UNEP born", keyTrap: "Preceded India's Wildlife Protection Act, 1972." },
  { name: "Montreal Protocol", year: "1987", domain: "Ozone", focus: "Phase-out of ozone-depleting substances (Kigali adds HFCs)", keyTrap: "Legally binding; separate from UNFCCC COPs." },
  { name: "CBD / Rio Earth Summit", year: "1992", domain: "Biodiversity", focus: "Conservation, sustainable use & ABS", keyTrap: "Nagoya & Cartagena protocols sit under CBD." },
  { name: "Paris Agreement", year: "2015", domain: "Climate", focus: "Limit warming well below 2?C (pursue 1.5?C) via NDCs", keyTrap: "Adopted at COP21; NDCs are nationally determined." },
];

export const LOOK_ALIKE_PAIRS: LookAlikePair[] = [
  {
    id: "money-vs-finance",
    leftTitle: "Money Bill (Art. 110)",
    rightTitle: "Finance Bill (Art. 117)",
    domain: "Polity",
    trap: "Every Money Bill is a financial bill, but not every financial bill is a Money Bill.",
    rows: [
      { aspect: "Rajya Sabha Power", left: "Cannot amend/reject; 14-day limit", right: "Category I/II have wider House dynamics" },
      { aspect: "Joint Sitting", left: "Not permitted", right: "Category I: No ? Category II: Permitted" },
      { aspect: "Speaker Certificate", left: "Mandatory & final", right: "Applies only if certified as Money Bill" },
    ],
  },
  {
    id: "el-nino-la-nina",
    leftTitle: "El Nino",
    rightTitle: "La Nina",
    domain: "Geography",
    trap: "Weak Indian monsoon is correlated with El Nino, not guaranteed by it alone.",
    rows: [
      { aspect: "Central/East Pacific SST", left: "Warmer than normal", right: "Cooler than normal" },
      { aspect: "Walker Circulation", left: "Weakened", right: "Strengthened" },
    ],
  },
];

export const MATRIX_SETS: MatrixComparisonSet[] = [
  {
    id: "bills-in-parliament",
    title: "Bills in Parliament (Money, Financial I & II, Ordinary, Amendment)",
    domain: "Polity",
    examTag: "Both",
    columns: [
      { name: "Money Bill", flow: "LS -> RS (14d) -> President", badge: "Art. 110" },
      { name: "Financial (I)", flow: "LS -> RS -> President", badge: "Art. 117(1)" },
      { name: "Financial (II)", flow: "LS/RS -> RS/LS -> President", badge: "Art. 117(3)" },
      { name: "Ordinary Bill", flow: "LS/RS -> RS/LS -> President", badge: "Art. 107" },
      { name: "Amendment Bill", flow: "LS/RS (Special) -> President", badge: "Art. 368" },
    ],
    rows: [
      { aspect: "Speaker Certificate", values: ["Mandatory & final", "No", "No", "No", "No"] },
      { aspect: "Who can introduce", values: ["Minister only", "Minister only", "Any member", "Any member", "Any member"] },
      { aspect: "Rajya Sabha power", values: ["Recommend only (14d)", "Amend / reject", "Amend / reject", "Amend / reject", "Must pass separately"] },
      { aspect: "Joint sitting", values: ["No", "No", "Yes", "Yes", "No"] },
      { aspect: "President assent", values: ["Assent / withhold", "Assent / withhold / return", "Assent / withhold / return", "Assent / withhold / return", "Mandatory (24th CAA)"] },
    ],
    trap: "Joint sitting never applies to Money Bills or Constitutional Amendment Bills.",
    remember: [
      "Every Money Bill is a Financial Bill, not vice versa.",
      "Speaker certifies Money Bill before sending to Rajya Sabha.",
      "State Legislative Assemblies cannot initiate Art. 368 amendments.",
    ],
    pyqTags: ["Money Bill", "Article 110", "Joint Sitting"],
  },
  {
    id: "fifth-vs-sixth-schedule",
    title: "Fifth vs Sixth Schedule & Odisha Tribal Context",
    domain: "Polity",
    examTag: "OPSC / OSSC",
    columns: [
      { name: "Fifth Schedule", flow: "States -> TAC -> Governor", badge: "Odisha + 9 States" },
      { name: "Sixth Schedule", flow: "ADC -> Autonomous Councils", badge: "AMTM States" },
    ],
    rows: [
      { aspect: "States covered", values: ["10 States including Odisha", "Assam, Meghalaya, Tripura, Mizoram"] },
      { aspect: "Local body model", values: ["Tribes Advisory Council + PESA", "Autonomous District Councils (ADC)"] },
      { aspect: "Legislative power", values: ["Governor regulations", "Law-making on land, forest, marriage"] },
    ],
    trap: "Odisha falls under the Fifth Schedule, not the Sixth Schedule.",
    remember: ["Remember AMTM for Sixth Schedule.", "Governor's assent is required for Fifth Schedule regulations."],
    pyqTags: ["Fifth Schedule", "Sixth Schedule", "Odisha"],
  },
];

export const WHICH_ONE_QUESTIONS: WhichOneQuestion[] = [
  {
    id: "q1",
    domain: "Polity",
    examTag: "Both",
    clue: "Rajya Sabha must return this bill within 14 days without amending or rejecting it.",
    options: ["Money Bill", "Ordinary Bill"],
    answerIndex: 0,
    explanation: "Article 109 limits Rajya Sabha to recommendations for 14 days on a Money Bill.",
  },
  {
    id: "q2",
    domain: "Polity",
    examTag: "OPSC / OSSC",
    clue: "Covers Scheduled Areas in Odisha through Tribes Advisory Council (TAC).",
    options: ["Fifth Schedule", "Sixth Schedule"],
    answerIndex: 0,
    explanation: "Odisha is covered under the Fifth Schedule; Sixth Schedule covers Assam, Meghalaya, Tripura, and Mizoram.",
  },
  {
    id: "q3",
    domain: "Geography",
    examTag: "Both",
    clue: "Central and East Pacific sea surface temperatures turn warmer than normal.",
    options: ["El Nino", "La Nina"],
    answerIndex: 0,
    explanation: "El Nino marks warming in the central/eastern Pacific; La Nina marks cooling.",
  },
  {
    id: "q4",
    domain: "Environment",
    examTag: "Both",
    clue: "International treaty focused specifically on phasing out ozone-depleting substances.",
    options: ["Montreal Protocol", "Ramsar Convention"],
    answerIndex: 0,
    explanation: "Montreal Protocol (1987) targets ODS; Ramsar Convention (1971) protects wetlands.",
  },
];

export const ANCIENT_MEDIEVAL_ITEMS = [
  { era: "Ancient ? Kalinga", title: "Hathigumpha Inscription (Kharavela)", note: "Udayagiri-Khandagiri hills, Odisha; Chedi dynasty & irrigation works." },
  { era: "Ancient ? Mauryan", title: "Kalinga War (261 BCE)", note: "Major Rock Edict XIII; shift from Digvijaya to Dhammavijaya." },
  { era: "Medieval ? Gajapati", title: "Kapilendra Deva & Jagannath Cult", note: "Expanded Odisha from Ganga to Kaveri; strong temple patronage." },
];

export const GEO_3D_ITEMS = [
  { topic: "Earth & Sun", title: "Axial Tilt & Solstices", note: "23.5 deg tilt drives seasons; June 21 Tropic of Cancer solstice." },
  { topic: "Interior", title: "Seismic Waves (P vs S)", note: "S-waves cannot pass through liquid outer core." },
  { topic: "Odisha Landforms", title: "Mahanadi Delta & Chilika", note: "Eastern Ghats drainage into Bay of Bengal; brackish lagoon ecology." },
];
