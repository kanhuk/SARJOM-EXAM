export type CaCategory =
  | "All"
  | "Odisha"
  | "National"
  | "Polity & Economy"
  | "Science & Environment"
  | "Awards & Sports";

export type CaPeriod = "Today" | "Yesterday" | "This Week" | "Monthly";

export interface CaQuizItem {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface CurrentAffairsEntry {
  id: string;
  dateLabel: string;
  period: CaPeriod;
  category: Exclude<CaCategory, "All">;
  headline: string;
  headlineOdia: string;
  summaryPoints: string[];
  summaryPointsOdia: string[];
  fullContext: string;
  fullContextOdia: string;
  staticAnchor: string;
  memoryHook: string;
  quiz: CaQuizItem;
}

export const CURRENT_AFFAIRS_ENTRIES: CurrentAffairsEntry[] = [
  {
    id: "ca-2026-12-08-od-1",
    dateLabel: "08 Dec 2026",
    period: "Today",
    category: "Odisha",
    headline: "Odisha expands millet procurement and processing hubs across Mayurbhanj and Keonjhar",
    headlineOdia: "ମୟୂରଭଞ୍ଜ ଏବଂ କେନ୍ଦୁଝରରେ ବାଜରା ସଂଗ୍ରହ ଓ ପ୍ରକ୍ରିୟାକରଣ କେନ୍ଦ୍ର ସମ୍ପ୍ରସାରଣ କଲା ଓଡ଼ିଶା",
    summaryPoints: [
      "State agriculture department added new procurement centres and primary processing units for ragi and minor millets.",
      "Women self help groups and farmer producer companies are linked directly to procurement points for timely payment.",
      "Focus covers nutritional security, crop diversification in upland blocks, and local value addition."
    ],
    summaryPointsOdia: [
      "ରାଗି ଏବଂ କ୍ଷୁଦ୍ର ବାଜରା ପାଇଁ ନୂଆ ସଂଗ୍ରହ କେନ୍ଦ୍ର ଓ ପ୍ରାଥମିକ ପ୍ରକ୍ରିୟାକରଣ ୟୁନିଟ୍ ଯୋଡ଼ାଯାଇଛି।",
      "ଠିକ୍ ସମୟରେ ଦେୟ ପାଇଁ ମହିଳା ସ୍ୱୟଂ ସହାୟକ ଗୋଷ୍ଠୀ ଏବଂ କୃଷକ ଉତ୍ପାଦକ ସଂସ୍ଥାକୁ ସିଧା ଯୋଡ଼ାଯାଇଛି।",
      "ଉଚ୍ଚଭୂମି ବ୍ଲକ୍‌ରେ ଫସଲ ବିବିଧୀକରଣ, ପୁଷ୍ଟି ନିରାପତ୍ତା ଏବଂ ସ୍ଥାନୀୟ ମୂଲ୍ୟ ଯୋଜନା ଉପରେ ଗୁରୁତ୍ୱ ଦିଆଯାଇଛି।"
    ],
    fullContext:
      "Millet cultivation suits rainfed upland soil in northern Odisha where paddy faces moisture stress. Linking SHG run custom hiring and cleaning units reduces post harvest loss and improves farm gate realization.",
    fullContextOdia:
      "ଉତ୍ତର ଓଡ଼ିଶାର ବର୍ଷାଧାରିତ ଉଚ୍ଚଭୂମି ଜମିରେ ବାଜରା ଚାଷ ଅନୁକୂଳ। ସ୍ୱୟଂ ସହାୟକ ଗୋଷ୍ଠୀ ଦ୍ୱାରା ପରିଚାଳିତ ୟୁନିଟ୍ ଫସଲ ପରବର୍ତ୍ତୀ କ୍ଷତି କମାଇ ଚାଷୀଙ୍କୁ ଉଚିତ୍ ମୂଲ୍ୟ ଦେବାରେ ସାହାଯ୍ୟ କରେ।",
    staticAnchor: "Static Link: Odisha Millet Mission, Similipal upland belt, District Mayurbhanj and Keonjhar",
    memoryHook: "Memory Hook: Millet hubs = rainfed upland resilience + SHG procurement link",
    quiz: {
      id: "caq-2026-12-08-1",
      question: "Expanding millet procurement and processing hubs in upland districts primarily supports which exam theme?",
      options: [
        "Crop diversification, SHG livelihoods, and nutritional security",
        "Deep sea port dredging along coastal Odisha",
        "Metro rail expansion inside Cuttack city",
        "Thermal power export outside India"
      ],
      correctAnswer: 0,
      explanation: "Millet hubs strengthen rainfed crop diversification, nutrition, and SHG participation in agricultural value chains."
    }
  },
  {
    id: "ca-2026-12-08-pol-2",
    dateLabel: "08 Dec 2026",
    period: "Today",
    category: "Polity & Economy",
    headline: "Union review tightens audit trail and direct benefit transfer tracking in rural works",
    headlineOdia: "ଗ୍ରାମୀଣ କାର୍ଯ୍ୟରେ ଅଡିଟ୍ ଟ୍ରେଲ୍ ଏବଂ ସିଧା ହିତାଧିକାରୀ ହସ୍ତାନ୍ତର ତଦାରଖ କଡ଼ା କଲା କେନ୍ଦ୍ର",
    summaryPoints: [
      "Geo tagged asset verification and real time fund flow monitoring have been prioritized across district blocks.",
      "Social audit findings must be logged with clear closure timelines at the gram panchayat level.",
      "Helps prevent duplicate billing and improves transparency in public expenditure."
    ],
    summaryPointsOdia: [
      "ଜିଲ୍ଲା ବ୍ଲକ୍ ସ୍ତରରେ ଜିଓ ଟ୍ୟାଗ୍ ସମ୍ପତ୍ତି ଯାଞ୍ଚ ଏବଂ ପାଣ୍ଠି ପ୍ରବାହ ତଦାରଖକୁ ପ୍ରାଥମିକତା ଦିଆଯାଇଛି।",
      "ଗ୍ରାମ ପଞ୍ଚାୟତ ସ୍ତରରେ ସାମାଜିକ ଅଡିଟ୍ ନିଷ୍କର୍ଷ ସହିତ ସମାଧାନ ସମୟସୀମା ପଞ୍ଜୀକୃତ ହେବା ଆବଶ୍ୟକ।",
      "ଏହା ଦ୍ୱୈତ ବିଲିଂ ରୋକିବା ଏବଂ ସାର୍ବଜନୀନ ବ୍ୟୟରେ ସ୍ୱচ্ছତା ବଢ଼ାଇବାରେ ସହାୟକ ହୁଏ।"
    ],
    fullContext:
      "Stronger digital audit trails connect physical asset creation with financial disbursement. For governance and economy questions, focus on accountability, social audit under Panchayati Raj, and fiscal discipline.",
    fullContextOdia:
      "ଡିଜିଟାଲ୍ ଅଡିଟ୍ ବ୍ୟବସ୍ଥା ଭୌତିକ ସମ୍ପତ୍ତି ନିର୍ମାଣ ଏବଂ ଆର୍ଥିକ ଖର୍ଚ୍ଚକୁ ଯୋଡ଼େ। ପ୍ରଶାସନ ଓ ଅର୍ଥନୀତି ପାଇଁ ସ୍ୱচ্ছତା ଏବଂ ପଞ୍ଚାୟତିରାଜ ସାମାଜିକ ଅଡିଟ୍ ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ।",
    staticAnchor: "Static Link: Public Financial Management, Gram Sabha and Social Audit, Cooperative Federalism",
    memoryHook: "Memory Hook: Geo tag + Social Audit = physical proof paired with public accountability",
    quiz: {
      id: "caq-2026-12-08-2",
      question: "What is the main governance purpose of pairing geo tagged asset checks with social audits?",
      options: [
        "Verifying physical work completion and ensuring public accountability",
        "Replacing local bodies with private contractors",
        "Eliminating budget audit requirements",
        "Restricting citizen access to public records"
      ],
      correctAnswer: 0,
      explanation: "Geo tagging verifies physical assets while social audits keep local implementation transparent and accountable."
    }
  },
  {
    id: "ca-2026-12-08-sci-3",
    dateLabel: "08 Dec 2026",
    period: "Today",
    category: "Science & Environment",
    headline: "Wetland health monitoring expands with satellite imagery and bird census data",
    headlineOdia: "ଉପଗ୍ରହ ଚିତ୍ର ଏବଂ ପକ୍ଷୀ ଗଣନା ତଥ୍ୟ ସହିତ ଆର୍ଦ୍ରଭୂମି ସ୍ୱାସ୍ଥ୍ୟ ତଦାରଖ ସମ୍ପ୍ରସାରଣ",
    summaryPoints: [
      "Remote sensing tracks water spread changes, siltation, and invasive weed cover across key wetlands.",
      "Winter migratory bird counts provide early ecological indicators for coastal and inland water bodies.",
      "Supports flood buffering, groundwater recharge, and biodiversity conservation."
    ],
    summaryPointsOdia: [
      "ରିମୋଟ୍ ସେନ୍ସିଂ ମାଧ୍ୟମରେ ଜଳ କ୍ଷେତ୍ର ପରିବର୍ତ୍ତନ, ପଙ୍କ ଜମା ଏବଂ ଅନାବଶ୍ୟକ ଉଦ୍ଭିଦ ଉପରେ ନଜର ରଖାଯାଏ।",
      "ଶୀତକାଳୀନ ପରିଯାୟୀ ପକ୍ଷୀ ଗଣନା ଉପକୂଳ ଓ ଆଭ୍ୟନ୍ତରୀଣ ଜଳାଶୟର ପରିବେଶ ସ୍ଥିତି ଦର୍ଶାଏ।",
      "ଏହା ବନ୍ୟା ନିୟନ୍ତ୍ରଣ, ଭୂତଳ ଜଳ ପୁନଃଭରଣ ଏବଂ ଜୈବ ବିବିଧତା ସଂରକ୍ଷଣରେ ସହାୟକ ହୁଏ।"
    ],
    fullContext:
      "Wetlands act as natural sponges during heavy monsoon spells and support rich aquatic food webs. Monitoring water spread and migratory habitats helps frame conservation action plans.",
    fullContextOdia:
      "ମୌସୁମୀ ସମୟରେ ଆର୍ଦ୍ରଭୂମି ପ୍ରାକୃତିକ ସ୍ପଞ୍ଜ ଭାବେ କାର୍ଯ୍ୟ କରେ ଏବଂ ଜୈବ ବିବିଧତାକୁ ସୁରକ୍ଷା ଦିଏ। ଜଳ ସ୍ତର ଓ ପରିଯାୟୀ ପକ୍ଷୀ ତଥ୍ୟ ସଂରକ୍ଷଣ ଯୋଜନାରେ ସାହାଯ୍ୟ କରେ।",
    staticAnchor: "Static Link: Ramsar Convention, Chilika and Bhitarkanika wetland ecology, Environment GK",
    memoryHook: "Memory Hook: Wetlands = sponge for floods + recharge for aquifers + winter bird stopover",
    quiz: {
      id: "caq-2026-12-08-3",
      question: "Which ecological role do healthy wetlands perform during extreme rainfall events?",
      options: [
        "Acting as natural buffers that absorb excess runoff and aid groundwater recharge",
        "Increasing upstream soil erosion and river siltation",
        "Preventing all seasonal bird migration",
        "Converting freshwater lakes into desert basins"
      ],
      correctAnswer: 0,
      explanation: "Wetlands absorb excess water, moderate runoff peaks, support biodiversity, and help recharge groundwater."
    }
  },
  {
    id: "ca-2026-12-07-nat-4",
    dateLabel: "07 Dec 2026",
    period: "Yesterday",
    category: "National",
    headline: "National skill and apprenticeship push targets industrial corridors and manufacturing clusters",
    headlineOdia: "ଶିଳ୍ପ କରିଡର ଏବଂ ଉତ୍ପାଦନ କ୍ଲଷ୍ଟର ପାଇଁ ଜାତୀୟ ଦକ୍ଷତା ଓ ଅପ୍ରେଣ୍ଟିସସିପ୍ ଅଭିଯାନ",
    summaryPoints: [
      "Training modules are being aligned with shop floor skills required in electronics, logistics, and green energy.",
      "Industry linked apprenticeship gives youth practical exposure alongside stipends.",
      "Bridges the gap between technical diplomas and formal employment."
    ],
    summaryPointsOdia: [
      "ଇଲେକ୍ଟ୍ରୋନିକ୍ସ, ଲଜିଷ୍ଟିକ୍ସ ଏବଂ ସବୁଜ ଶକ୍ତି କ୍ଷେତ୍ରର ଆବଶ୍ୟକତା ଅନୁଯାୟୀ ତାଲିମ ବ୍ୟବସ୍ଥା ସଜାଡ଼ାଯାଉଛି।",
      "ଶିଳ୍ପ ସଂଯୁକ୍ତ ଅପ୍ରେଣ୍ଟିସସିପ୍ ଯୁବପିଢ଼ିଙ୍କୁ ଷ୍ଟାଇପେଣ୍ଡ ସହିତ ବ୍ୟବହାରିକ ଅଭିଜ୍ଞତା ଦିଏ।",
      "ଏହା ବୈଷୟିକ ଡିପ୍ଲୋମା ଏବଂ ନିଯୁକ୍ତି ମଧ୍ୟରେ ଥିବା ବ୍ୟବଧାନ କମାଇଥାଏ।"
    ],
    fullContext:
      "Employability improves when curriculum updates match real industry demand. For general awareness, connect skill missions with demographic dividend and MSME cluster growth.",
    fullContextOdia:
      "ଶିଳ୍ପ ଆବଶ୍ୟକତା ସହ ତାଲିମ ଯୋଡ଼ିଲେ ନିଯୁକ୍ତି ସୁଯୋଗ ବଢ଼େ। ସାଧାରଣ ଜ୍ଞାନ ପାଇଁ ଏହାକୁ ଯୁବ ଶକ୍ତି ଓ କ୍ଷୁଦ୍ର ଶିଳ୍ପ ବିକାଶ ସହ ଯୋଡ଼ି ମନେ ରଖନ୍ତୁ।",
    staticAnchor: "Static Link: Skill India Mission, National Apprenticeship framework, Industrial Corridors",
    memoryHook: "Memory Hook: Skill to job = industry curriculum + stipend apprenticeship + cluster demand",
    quiz: {
      id: "caq-2026-12-07-4",
      question: "How does industry linked apprenticeship help youth entering the workforce?",
      options: [
        "Combines practical workplace training with structured skill certification",
        "Replaces all school education with factory shifts",
        "Limits jobs strictly to agricultural farms",
        "Removes stipends from training programmes"
      ],
      correctAnswer: 0,
      explanation: "Apprenticeship pairs hands-on workplace exposure with practical skills suited to modern sectors."
    }
  },
  {
    id: "ca-2026-12-05-spo-5",
    dateLabel: "05 Dec 2026",
    period: "This Week",
    category: "Awards & Sports",
    headline: "Grassroots athletics and para sports academies expand talent scouting in eastern India",
    headlineOdia: "ପୂର୍ବ ଭାରତରେ ପ୍ରତିଭା ଅନ୍ୱେଷଣ ପାଇଁ ତୃଣମୂଳ ଆଥଲେଟିକ୍ସ ଓ ପାରା କ୍ରୀଡ଼ା ଏକାଡେମୀ ସମ୍ପ୍ରସାରଣ",
    summaryPoints: [
      "District level talent trials focus on track and field, archery, and para sports participation.",
      "Scientific coaching, nutrition plans, and sports science support are being introduced at training centres.",
      "Aims to build a steady pipeline from district meets to national and international events."
    ],
    summaryPointsOdia: [
      "ଜିଲ୍ଲା ସ୍ତରୀୟ ଟ୍ରାଏଲ୍‌ରେ ଆଥଲେଟିକ୍ସ, ତୀରନ୍ଦାଜୀ ଏବଂ ପାରା କ୍ରୀଡ଼ା ଉପରେ ଗୁରୁତ୍ୱ ଦିଆଯାଉଛି।",
      "ପ୍ରଶିକ୍ଷଣ କେନ୍ଦ୍ରରେ ବୈଜ୍ଞାନିକ କୋଚିଂ, ପୁଷ୍ଟି ଯୋଜନା ଏବଂ କ୍ରୀଡ଼ା ବିଜ୍ଞାନ ସୁବିଧା ମିଳୁଛି।",
      "ଜିଲ୍ଲା ସ୍ତରରୁ ଜାତୀୟ ଓ ଅନ୍ତର୍ଜାତୀୟ ସ୍ତରକୁ ଖେଳାଳି ପ୍ରସ୍ତୁତ କରିବା ଏହାର ଲକ୍ଷ୍ୟ।"
    ],
    fullContext:
      "Early talent identification paired with structured coaching and nutrition helps athletes progress systematically from school and district levels to senior competitions.",
    fullContextOdia:
      "ପ୍ରାରମ୍ଭିକ ପ୍ରତିଭା ଚୟନ ସହିତ ଉତ୍ତମ କୋଚିଂ ଓ ପୁଷ୍ଟି ଖେଳାଳିଙ୍କୁ ଜିଲ୍ଲା ସ୍ତରରୁ ବଡ଼ ପ୍ରତିଯୋଗିତା ପର୍ଯ୍ୟନ୍ତ ଆଗେଇ ନିଏ।",
    staticAnchor: "Static Link: Khelo India Talent Identification, Sports Authority framework, Odisha Sports ecosystem",
    memoryHook: "Memory Hook: Grassroots pipeline = early scouting + sports science + regular competition",
    quiz: {
      id: "caq-2026-12-05-5",
      question: "Why is grassroots talent scouting important in sports development?",
      options: [
        "It spots promising athletes early and builds long term training depth",
        "It cancels national championships",
        "It restricts sports only to indoor video games",
        "It replaces coaching with match broadcasts"
      ],
      correctAnswer: 0,
      explanation: "Early identification and structured support build a sustainable athlete pipeline from local levels upward."
    }
  },
  {
    id: "ca-2026-11-30-mon-6",
    dateLabel: "November 2026 Capsule",
    period: "Monthly",
    category: "Odisha",
    headline: "November 2026 Odisha and National revision digest: water conservation, heritage, and public health",
    headlineOdia: "ନଭେମ୍ବର ୨୦୨୬ ଓଡ଼ିଶା ଓ ଜାତୀୟ ପୁନରାବୃତ୍ତି ସାର: ଜଳ ସଂରକ୍ଷଣ, ଐତିହ୍ୟ ଓ ଜନସ୍ୱାସ୍ଥ୍ୟ",
    summaryPoints: [
      "Water body revival and check dam maintenance remained key themes ahead of the dry season.",
      "Heritage conservation and digital documentation highlighted monuments, manuscripts, and local traditions.",
      "Primary healthcare screening and maternal nutrition drives focused on rural outreach."
    ],
    summaryPointsOdia: [
      "ଶୁଷ୍କ ଋତୁ ପୂର୍ବରୁ ଜଳାଶୟ ପୁନରୁଦ୍ଧାର ଏବଂ ଚେକ୍ ଡ୍ୟାମ୍ ରକ୍ଷଣାବେକ୍ଷଣ ପ୍ରମୁଖ ବିଷୟ ଥିଲା।",
      "ଐତିହ୍ୟ ସଂରକ୍ଷଣ ଓ ଡିଜିଟାଲ୍ ଦଲିଲୀକରଣରେ ସ୍ମାରକୀ, ପାଣ୍ଡୁଲିପି ଓ ସ୍ଥାନୀୟ ପରମ୍ପରା ରହିଥିଲା।",
      "ଗ୍ରାମୀଣ ଅଞ୍ଚଳରେ ପ୍ରାଥମିକ ସ୍ୱାସ୍ଥ୍ୟ ପରୀକ୍ଷା ଏବଂ ମାତୃ ପୁଷ୍ଟି ଉପରେ ଗୁରୁତ୍ୱ ଦିଆଯାଇଥିଲା।"
    ],
    fullContext:
      "Monthly digests help connect scattered daily updates into big exam themes like water security, cultural heritage, and public service delivery.",
    fullContextOdia:
      "ମାସିକ ସାର ଦୈନିକ ଖବରକୁ ଜଳ ସୁରକ୍ଷା, ସାଂସ୍କୃତିକ ଐତିହ୍ୟ ଏବଂ ଜନସେବା ଭଳି ମୁଖ୍ୟ ବିଷୟ ସହ ଯୋଡ଼ି ମନେ ରଖିବାରେ ସାହାଯ୍ୟ କରେ।",
    staticAnchor: "Static Link: Watershed Management, Cultural Heritage Conservation, Primary Health Systems",
    memoryHook: "Memory Hook: November theme triad = Water bodies + Heritage records + Primary health outreach",
    quiz: {
      id: "caq-2026-11-30-6",
      question: "How does a monthly current affairs capsule help right before an exam?",
      options: [
        "It groups daily events into core revision themes for quick recall",
        "It removes the need to revise any topic",
        "It replaces the official exam syllabus",
        "It contains only unrelated trivia"
      ],
      correctAnswer: 0,
      explanation: "Monthly digests consolidate daily updates into structured themes that are fast to revise before exams."
    }
  }
];
