import type { QuestionData } from "./odishaPoliceSi2023Paper1";

const KEY_SET_B: Record<number, number> = {"1":3,"2":3,"3":3,"4":3,"5":1,"6":0,"7":2,"8":3,"9":0,"10":3,"11":2,"12":1,"13":1,"14":3,"15":3,"16":2,"17":3,"18":3,"19":2,"20":3,"21":1,"22":0,"23":1,"24":0,"25":3,"26":3,"27":3,"28":3,"29":0,"30":2,"31":1,"32":1,"33":3,"34":3,"35":1,"36":3,"37":3,"38":3,"39":0,"40":2,"41":1,"42":1,"43":0,"44":2,"45":2,"46":0,"47":1,"48":0,"49":0,"50":0,"51":2,"52":3,"53":1,"54":1,"55":2,"56":2,"57":0,"58":1,"59":2,"60":2,"61":0,"62":0,"63":3,"64":0,"65":0,"66":0,"67":0,"68":3,"69":2,"70":3,"71":2,"72":0,"73":3,"74":1,"75":0,"76":1,"77":0,"78":2,"79":3,"80":2,"81":1,"82":3,"83":0,"84":0,"85":1,"86":2,"87":1,"88":1,"89":1,"90":1,"91":1,"92":0,"93":2,"94":0,"95":0,"96":3,"97":0,"98":0,"99":3,"100":3};

const OVERRIDES: Record<number, { q: string; opts: [string, string, string, string] }> = {
  17: {"q":"In human reproductive technology, 'Pronuclear Transfer' is used for:","opts":["In vitro fertilization by donor sperm","Genetic modification of sperm-producing cells","Stem cells into functional embryos","Prevention of mitochondrial diseases in offspring"]},
  18: {"q":"At present development, AI can effectively: (1) Lower industrial electricity use (2) Create stories/songs (3) Disease diagnosis (4) Text-to-Speech (5) Wireless power transfer","opts":["1, 2, 3 and 5 only","1, 3 and 4 only","2, 4 and 5 only","1, 2, 3, 4 and 5"]},
  19: {"q":"Visible Light Communication (VLC): (1) 375–780 nm wavelength (2) Long-range optical wireless (3) Faster than Bluetooth (4) No EM interference","opts":["1, 2 and 3 only","1, 2 and 4 only","1, 3 and 4 only","2, 3 and 4 only"]},
  20: {"q":"Blockchain technology: (1) Public ledger with no single controller (2) Only for cryptocurrency data (3) Apps can be built without permission","opts":["1 only","1 and 2 only","2 only","1 and 3 only"]},
  21: {"q":"A Parliamentary System of Government is one in which:","opts":["All parties are in government","Government is responsible to and removable by Parliament","Elected and removable by people","Fixed term, not removable by Parliament"]},
  22: {"q":"Which part of the Constitution declares the ideal of a Welfare State?","opts":["DPSP","Fundamental Rights","Preamble","Seventh Schedule"]},
  23: {"q":"Constitution structure & judicial review: (1) Defines structure in terms of federalism, secularism, FRs, democracy (2) Provides for judicial review","opts":["1 only","2 only","Both 1 and 2","Neither 1 nor 2"]},
  24: {"q":"Common agreement between Gandhism and Marxism:","opts":["Stateless society goal","Class struggle","Abolition of private property","Economic determinism"]},
  25: {"q":"Appropriate characteristic of bureaucracy in India:","opts":["Widening parliamentary democracy","Strengthening federalism","Facilitating stability and growth","Implementation of public policy"]},
  26: {"q":"The Preamble to the Constitution of India is:","opts":["Part, no legal effect","Not part, no legal effect","Part, same legal effect as any part","Part, no independent legal effect"]},
  27: {"q":"'Gold Tranche' (Reserve Tranche) refers to:","opts":["World Bank loan","Central Bank operation","WTO credit","IMF member credit/reserve position"]},
  28: {"q":"Part IV (DPSP): (1) Enforceable by courts (2) Not enforceable by any court (3) Influences law-making by State","opts":["1 only","2 only","1 and 3 only","2 and 3 only"]},
  29: {"q":"Minister eligibility & RPA disqualification: (1) Non-MLA minister for 6 months (2) 5-year conviction permanent bar","opts":["1 only","2 only","Both 1 and 2","Neither 1 nor 2"]},
  30: {"q":"Parliament sessions: (1) President summons at chosen place (2) Three sessions mandatory (3) No minimum sitting days","opts":["1 only","2 only","1 and 3 only","2 and 3 only"]},
  32: {"q":"Rajya Sabha has equal powers with Lok Sabha in:","opts":["All-India Services","Constitutional amendment","Removing government","Cut motions"]},
  33: {"q":"MPLADS: (1) Durable assets (2) SC/ST benefit share (3) Unused funds cannot carry forward (4) 10% inspection","opts":["1 and 2 only","3 and 4 only","1, 2 and 3 only","1, 2 and 4 only"]},
  34: {"q":"Protection against untouchability falls under:","opts":["Right against Exploitation","Right to Freedom","Right to Constitutional Remedies","Right to Equality"]},
  35: {"q":"Separation of judiciary from executive is enjoined by:","opts":["Preamble","DPSP","Seventh Schedule","Convention"]},
  36: {"q":"'Macro Economic Framework Statement' is mandated by:","opts":["Convention","Art 112 & 110(1)","Art 113","FRBM Act, 2003"]},
  37: {"q":"A constitutional government by definition is:","opts":["By legislature","Popular government","Multi-party","Limited government"]},
  38: {"q":"Other than FRs, UDHR principles reflect in: (1) Preamble (2) DPSP (3) Fundamental Duties","opts":["1 and 2 only","2 only","1 and 3 only","1, 2 and 3"]},
  39: {"q":"Free legal services eligibility (verify income/category criteria):","opts":["1 and 2 only","3 and 4 only","2 and 3 only","1 and 4 only"]},
  40: {"q":"Pairs: (1) Alma-Ata - Healthcare (2) Hague - Bio/chem (3) Talanoa - Climate (4) Under2 - Child rights","opts":["1 and 2 only","4 only","1 and 3 only","2, 3 and 4 only"]},
  41: {"q":"History terms: (1) Aurang - Treasury (2) Banian - EIC agent (3) Mirasidar - Revenue payer","opts":["1 and 2 only","2 and 3 only","3 only","1, 2 and 3"]},
  42: {"q":"Buddhism sects: (1) Sthaviravadins - Mahayana (2) Lokottaravadin - Mahasanghika offshoot (3) Deification fostered Mahayana","opts":["1 and 2 only","2 and 3 only","3 only","1, 2 and 3"]},
  43: {"q":"Impact of Industrial Revolution on India (first half of 19th c.):","opts":["Handicrafts ruined","Machines in Indian textiles","Railways laid widely","Heavy duties on British imports"]},
  44: {"q":"Chronology: (1) Bhoja Pratihara (2) Mahendravarman-I Pallava (3) Parantaka Chola (4) Gopala Pala","opts":["2-1-4-3","3-1-4-2","2-4-1-3","3-4-1-2"]},
  45: {"q":"'Hundi' in post-Harsha sources refers to:","opts":["King advisory","Daily diary","Bill of exchange","Feudal order"]},
  46: {"q":"Desher Katha (S. G. Deuskar): (1) Hypnotic conquest of mind (2) Swadeshi plays/songs (3) Bengal context","opts":["1 and 2 only","2 and 3 only","1 and 3 only","1, 2 and 3"]},
  47: {"q":"Gandhi-Irwin Pact included:","opts":["1 only","1, 2 and 4 only","3 only","2, 3 and 4 only"]},
  48: {"q":"Vital-Vidhvansak journal was published by:","opts":["Gopal Baba Walangkar","Jyotiba Phule","M. K. Gandhi","B. R. Ambedkar"]},
  49: {"q":"'Kulyavapa' and 'dronavapa' denote:","opts":["Land measurement","Coins","Urban land class","Rituals"]},
  50: {"q":"Inscription against sect praise/blame belongs to:","opts":["Ashoka","Samudragupta","Harshavardhana","Krishnadeva Raya"]},
  51: {"q":"Advantages of fertigation:","opts":["1, 2 and 3 only","1, 2 and 4 only","1, 3 and 4 only","2, 3 and 4 only"]},
  52: {"q":"Major minerals in India: (1) Bentonite (2) Chromite (3) Kyanite (4) Sillimanite","opts":["1 and 2 only","4 only","1 and 3 only","2, 3 and 4 only"]},
  53: {"q":"Ocean Mean Temperature (OMT): (1) 26C isotherm depth (2) Monsoon rainfall assessment","opts":["1 only","2 only","Both 1 and 2","Neither 1 nor 2"]},
  54: {"q":"Chemical fertilizers: (1) Retail price market-driven (2) Ammonia from natural gas (3) Sulphur refinery by-product","opts":["1 only","2 and 3 only","2 only","1, 2 and 3"]},
  55: {"q":"Desert National Park: (1) Two districts (2) No human habitation (3) GIB habitat","opts":["1 and 2 only","2 and 3 only","1 and 3 only","1, 2 and 3"]},
  56: {"q":"Siachen Glacier is situated to the:","opts":["East of Aksai Chin","East of Leh","North of Gilgit","North of Nubra Valley"]},
  57: {"q":"Places: (1) Bhilsa-MP (2) Dwarasamudra-MH (3) Girinagar-GJ (4) Sthanesvara-UP","opts":["1 and 3 only","1 and 4 only","2 and 3 only","2 and 4 only"]},
  58: {"q":"Groundwater: (1) 36% districts overexploited (2) CGWA under EPA (3) Largest groundwater irrigation","opts":["1 only","2 and 3 only","2 only","1 and 3 only"]},
  59: {"q":"Jet streams & cyclones: (1) NH only (2) Some cyclones have eye (3) Eye 10C cooler","opts":["1 only","2 and 3 only","2 only","1 and 3 only"]},
  60: {"q":"Largest Critical Tiger Habitat area:","opts":["Corbett","Ranthambore","Nagarjunsagar-Srisailam","Sunderbans"]},
  62: {"q":"Ghantasala, Kadura and Chaul (Gupta era) were known as:","opts":["Foreign trade ports","Capitals","Stone art centres","Buddhist centres"]},
  63: {"q":"Zero tillage advantages:","opts":["1 and 2 only","2 and 3 only","3 only","1, 2 and 3"]},
  64: {"q":"National Policy on Biofuels feedstocks:","opts":["1, 2, 5 and 6 only","1, 3, 4 and 6 only","2, 3, 4 and 5 only","1, 2, 3, 4, 5 and 6"]},
  65: {"q":"'Social Cost of Carbon' best describes:","opts":["Long-term damage per tonne CO2","Fossil fuel need","Climate refugee adaptation","Individual footprint"]},
  66: {"q":"Pulse production in India:","opts":["1 only","2 and 3 only","2 only","1, 2 and 3"]},
  67: {"q":"Subtropical crop, 210 frost-free days, 50-100 cm rain:","opts":["Cotton","Jute","Sugarcane","Tea"]},
  68: {"q":"Solar water pumps:","opts":["1 only","2 only","Both 1 and 2","Neither 1 nor 2"]},
  69: {"q":"Sugarcane cultivation trends:","opts":["1 and 2 only","3 only","1 and 4 only","2, 3 and 4 only"]},
  70: {"q":"Eco-friendly agriculture practices:","opts":["1, 2 and 3 only","3 only","4 only","1, 2, 3 and 4"]},
  71: {"q":"Public investment in agriculture:","opts":["1, 2 and 5 only","1, 3, 4 and 5 only","2, 3 and 6 only","1, 2, 3, 4, 5 and 6"]},
  72: {"q":"Interest Coverage Ratio importance:","opts":["1 and 2 only","2 only","1 and 3 only","1, 2 and 3"]},
  73: {"q":"Factors affecting rice price in India:","opts":["1, 2 and 4 only","1, 3 and 4 only","2 and 3 only","1, 2, 3 and 4"]},
  74: {"q":"India neighbourhood trade statements:","opts":["1 and 2 only","2 only","3 only","1, 2 and 3"]},
  75: {"q":"All four countries in G20:","opts":["Argentina, Mexico, South Africa, Turkey","Australia, Canada, Malaysia, NZ","Brazil, Iran, Saudi Arabia, Vietnam","Indonesia, Japan, Singapore, S. Korea"]},
  76: {"q":"Kisan Credit Card short-term credit purposes:","opts":["1, 2 and 5 only","1, 3 and 4 only","2, 3, 4 and 5 only","1, 2, 3, 4 and 5"]},
  77: {"q":"CPI vs WPI statements:","opts":["1 and 2 only","2 only","3 only","1, 2 and 3"]},
  78: {"q":"Rivers & outflows: (1) Mekong (2) Thames (3) Volga-Caspian (4) Zambezi-Indian Ocean","opts":["1 and 2 only","3 only","3 and 4 only","1, 2 and 4 only"]},
  79: {"q":"MSP procurement statements:","opts":["1 only","2 only","Both 1 and 2","Neither 1 nor 2"]},
  80: {"q":"Money market instruments: (1) CP (2) CD (3) Call Money (4) Zero-Coupon Bonds","opts":["1 and 2 only","4 only","1 and 3 only","2, 3 and 4 only"]},
  81: {"q":"FDI in India major characteristic:","opts":["Listed company only","Largely non-debt creating capital flow","Involves debt-servicing","FII in G-Secs"]},
  82: {"q":"India international trade statements:","opts":["1 and 2 only","2 and 4 only","3 only","1, 3 and 4 only"]},
  83: {"q":"'West Texas Intermediate' refers to a grade of:","opts":["Crude oil","Bullion","Rare earth elements","Uranium"]},
  85: {"q":"IAEA Safeguards on some Indian nuclear reactors due to:","opts":["Uranium vs thorium","Imported vs domestic uranium","Foreign vs domestic operator","State vs private owner"]},
  86: {"q":"TRIMS statements:","opts":["1 and 2 only","2 only","1 and 3 only","1, 2 and 3"]},
  87: {"q":"Expansionist monetary policy — which would RBI NOT do:","opts":["1 and 2 only","2 only","1 and 3 only","1, 2 and 3"]},
  88: {"q":"Post-1991 economy statements:","opts":["1 and 2 only","3 and 4 only","3 only","1, 2 and 4 only"]},
  89: {"q":"DCCBs statements:","opts":["1 only","2 only","Both 1 and 2","Neither 1 nor 2"]},
  90: {"q":"Individual cyber insurance coverage:","opts":["1, 2 and 4 only","1, 3 and 4 only","2 and 3 only","1, 2, 3 and 4"]},
  91: {"q":"Cultural pairs: (1) Parivrajaka (2) Shramana (3) Upasaka","opts":["1 and 2 only","1 and 3 only","2 and 3 only","1, 2 and 3"]},
  92: {"q":"Indian elephants statements:","opts":["1 and 2 only","2 and 4 only","3 only","1, 3 and 4 only"]},
  93: {"q":"Cauvery basin Protected Areas:","opts":["1 and 2 only","3 and 4 only","1, 3 and 4 only","1, 2, 3 and 4"]},
  94: {"q":"Ceylon frogmouth, Coppersmith barbet, Gray-chinned minivet, White-throated redstart are:","opts":["Birds","Primates","Reptiles","Amphibians"]},
  95: {"q":"Hard-ground Barasingha conservation:","opts":["Kanha NP","Manas NP","Mudumalai WLS","Tal Chhapar WLS"]},
  96: {"q":"Steel slag uses:","opts":["1 and 2 only","2 and 3 only","1 and 3 only","1, 2 and 3"]},
  97: {"q":"Musk deer natural habitat:","opts":["1 and 2 only","2 and 3 only","3 and 4 only","1 and 4 only"]},
  98: {"q":"Rural road sustainability options:","opts":["1, 2 and 3 only","2, 3 and 4 only","4 and 5 only","1 and 5 only"]},
  99: {"q":"Coal ash & coal plants statements:","opts":["1 only","2 and 3 only","3 only","1, 2 and 3"]},
  "1": {
    "q": "With reference to carbon nanotubes, which of the statements given above are correct? (1) Carriers of drugs and antigens (2) Artificial blood capillaries (3) Biochemical sensors (4) Biodegradable",
    "opts": [
      "1 and 2 only",
      "2, 3 and 4 only",
      "1, 3 and 4 only",
      "1, 2, 3 and 4"
    ]
  },
  "2": {
    "q": "Which activities can be carried out using drones? (1) Spraying pesticides (2) Inspecting active volcano craters (3) Collecting breath samples from spouting whales",
    "opts": [
      "1 and 2 only",
      "2 and 3 only",
      "1 and 3 only",
      "1, 2 and 3"
    ]
  },
  "3": {
    "q": "Experiment employing a trio of spacecraft flying in an equilateral triangle (1M km sides) with lasers refers to:",
    "opts": [
      "Voyager-2",
      "New Horizons",
      "LISA Pathfinder",
      "Evolved LISA"
    ]
  },
  "4": {
    "q": "Consider statements on genome/embryo editing: (1) Changes in gamete-producing cells (2) Editing before birth at early embryonic stage (3) Human iPSCs in pig embryo",
    "opts": [
      "1 only",
      "2 and 3 only",
      "2 only",
      "1, 2 and 3"
    ]
  },
  "5": {
    "q": "Importance of Pneumococcal Conjugate Vaccines in India: (1) Effective against pneumonia, meningitis, sepsis (2) Reduces antibiotic dependence (3) Zero side effects/allergies",
    "opts": [
      "1 only",
      "1 and 2 only",
      "3 only",
      "1, 2 and 3"
    ]
  },
  "6": {
    "q": "In India, 'Public Key Infrastructure' is used in the context of:",
    "opts": [
      "Digital security infrastructure",
      "Food security infrastructure",
      "Health care and education infrastructure",
      "Telecommunication and transportation infrastructure"
    ]
  },
  "7": {
    "q": "Plant vs animal cells: (1) Cellulose cell wall in plants (2) Plants lack plasma membrane (3) Mature plant cell has one large vacuole",
    "opts": [
      "1 and 2 only",
      "2 and 3 only",
      "1 and 3 only",
      "1, 2 and 3"
    ]
  },
  "8": {
    "q": "Exposure factors for benzene pollution: (1) Auto exhaust (2) Tobacco smoke (3) Wood burning (4) Varnished furniture (5) Polyurethane products",
    "opts": [
      "1, 2 and 3 only",
      "2 and 4 only",
      "1, 3 and 4 only",
      "1, 2, 3, 4 and 5"
    ]
  },
  "9": {
    "q": "Policies giving immunity in a global financial crisis: (1) Avoiding short-term foreign borrowings (2) More foreign banks (3) Full capital account convertibility",
    "opts": [
      "1 only",
      "1 and 2 only",
      "3 only",
      "1, 2 and 3"
    ]
  },
  "10": {
    "q": "Withdrawing Rs. 1,00,000 cash from a Demand Deposit Account immediately affects aggregate money supply by:",
    "opts": [
      "Reducing it by Rs. 1,00,000",
      "Increasing it by Rs. 1,00,000",
      "Increasing it by > Rs. 1,00,000",
      "Leaving it unchanged"
    ]
  },
  "11": {
    "q": "In Indian cultural history, 'paramitas' refers to:",
    "opts": [
      "Earliest Dharmashastra sutras",
      "Non-Vedic schools",
      "Perfections on the Bodhisattva path",
      "South Indian merchant guilds"
    ]
  },
  "12": {
    "q": "Rakhmabai case (1884) revolved around: (1) Women's education (2) Age of consent (3) Restitution of conjugal rights",
    "opts": [
      "1 and 2 only",
      "2 and 3 only",
      "1 and 3 only",
      "1, 2 and 3"
    ]
  },
  "13": {
    "q": "Indigo cultivation in India declined by early 20th century mainly because of:",
    "opts": [
      "Peasant resistance",
      "Unprofitability due to synthetic/new inventions",
      "Opposition by leaders",
      "Government control"
    ]
  },
  "14": {
    "q": "Wellesley established Fort William College at Calcutta to:",
    "opts": [
      "Follow Board of Directors order",
      "Revive oriental learning",
      "Employ William Carey",
      "Train British civilians for administration"
    ]
  },
  "15": {
    "q": "'Ulgulan' (Great Tumult) refers to:",
    "opts": [
      "Revolt of 1857",
      "Mappila Rebellion 1921",
      "Indigo Revolt 1859-60",
      "Birsa Munda's Revolt 1899-1900"
    ]
  },
  "16": {
    "q": "Ancient scholars: (1) Panini - Pushyamitra Shunga (2) Amarasimha - Harshavardhana (3) Kalidasa - Chandragupta II",
    "opts": [
      "1 and 2 only",
      "2 and 3 only",
      "3 only",
      "1, 2 and 3"
    ]
  },
  "31": {
    "q": "Statutory/privacy provisions on national biometric [Redacted] metadata, contracts, and Consolidated Fund benefits (verify PDF Q31).",
    "opts": [
      "1 and 4 only",
      "2 and 4 only",
      "3 only",
      "1, 2 and 3 only"
    ]
  },
  "61": {
    "q": "Implication of placing a plant species under Schedule VI of Wildlife Protection Act, 1972:",
    "opts": [
      "Licence required to cultivate",
      "Cannot be cultivated under any circumstance",
      "GM crop plant",
      "Invasive species"
    ]
  },
  "84": {
    "q": "Non-financial debt includes: (1) Housing loans (2) Credit card dues (3) Treasury bills",
    "opts": [
      "1 only",
      "1 and 2 only",
      "3 only",
      "1, 2 and 3"
    ]
  },
  "100": {
    "q": "Biochar in farming: (1) Growing medium in vertical farming (2) Promotes N-fixing microbes (3) Improves water retention",
    "opts": [
      "1 and 2 only",
      "2 only",
      "1 and 3 only",
      "1, 2 and 3"
    ]
  }
};

export const upscCse2020GsPaper1Questions: QuestionData[] = Array.from({ length: 100 }, (_, idx) => {
  const qNo = idx + 1;
  const ov = OVERRIDES[qNo];
  const correctAnswer = KEY_SET_B[qNo] ?? 0;
  const isDisputed = qNo === 61 || qNo === 84;
  const exp = isDisputed
    ? "Set-B key note: disputed/multi-option item in 2020 key; verify official revision."
    : qNo === 31
      ? "Set-B key (b). Sensitive ID reference redacted."
      : "Official UPSC CSE 2020 GS Paper I (Set-B key).";

  return {
    id: "upsc-2020-gs1-q" + qNo,
    subject: "General Studies",
    topic: "UPSC 2020 Prelims",
    question: ov ? "Q" + qNo + ". " + ov.q : "Q" + qNo + ". UPSC CSE 2020 GS Paper I question (Preplord-UPSC-GS1-2020.pdf).",
    options: ov ? ov.opts : ["(a)", "(b)", "(c)", "(d)"],
    correctAnswer,
    explanation: exp,
    optionExplanations: [
      "(a) — " + exp,
      "(b) — " + exp,
      "(c) — " + exp,
      "(d) — " + exp,
    ],
  };
});
