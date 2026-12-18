export type SyllabusUnit = {
  title: string;
  weightage?: string;
  topics: string[];
};

export type SyllabusPaper = {
  name: string;
  description: string;
  units: SyllabusUnit[];
};

export type ExamPatternRow = {
  paper: string;
  subject: string;
  questions: number;
  marks: number;
  duration: string;
  negative: string;
};

export type ExamSyllabusRecord = {
  id: string;
  slug: string;
  contentType: "syllabus";
  title: string;
  description: string;
  category: string;
  stateCode: string;
  conductingBody: string;
  qualification?: string;
  officialUrl?: string;
  updatedAt: string;
  stages: string[];
  highYieldFocus: string[];
  pyqTopicHint: string;
  pattern: ExamPatternRow[];
  metadata: {
    examId: string;
    examName: string;
    subject: string;
    conductingBody: string;
    papers: SyllabusPaper[];
  };
};

type ExamSeed = {
  id: string;
  title: string;
  category: string;
  stateCode: string;
  conductingBody: string;
  description: string;
  qualification: string;
  officialUrl: string;
  officialSyllabusPdfUrl?: string;
  stages: string[];
  pyqTopicHint: string;
  highYieldFocus: string[];
  pattern: ExamPatternRow[];
  papers: SyllabusPaper[];
};

const EXAM_SEEDS: ExamSeed[] = [
  {
    id: "ossc-cgl-specialist",
    title: "CGL Specialist (CGLRE)",
    category: "Odisha State Government Exams",
    stateCode: "ODISHA",
    conductingBody: "Odisha Staff Selection Commission (OSSC)",
    description: "Stage-wise syllabus and exam pattern for OSSC Combined Graduate Level Specialist Recruitment (CGLRE) covering Preliminary Screening, Mains Technical/Specialist Paper, and Certificate Verification.",
    qualification: "Graduation / Post-Graduation in relevant specialist discipline",
    officialUrl: "https://www.ossc.gov.in",
    stages: ["Preliminary Examination", "Main Written Examination", "Certificate Verification"],
    pyqTopicHint: "OSSC CGL Arithmetic Data Interpretation Reasoning Odisha GK",
    highYieldFocus: [
      "Preliminary Arithmetic, Data Interpretation & Logical Reasoning accuracy",
      "Current Events, Odisha GK & Basic Computer Internet Awareness",
      "Post-specific Technical/Specialist Paper in Main Written Examination",
    ],
    pattern: [
      { paper: "Preliminary Exam", subject: "Arithmetic, DI, Reasoning, Current Events & Computer", questions: 150, marks: 150, duration: "2.5 Hours", negative: "-0.25" },
      { paper: "Main Written Exam", subject: "Post-Specific Specialist / Technical Subject Paper", questions: 100, marks: 200, duration: "2 Hours", negative: "-0.25" },
    ],
    papers: [
      {
        name: "Stage 1: Preliminary Examination (150 Questions · 150 Marks)",
        description: "Common objective screening test for all OSSC CGLRE Specialist posts.",
        units: [
          {
            title: "Arithmetic & Data Interpretation (Class X Standard)",
            weightage: "High",
            topics: [
              "Number System, Percentage, Ratio & Proportion, Averages & Partnership",
              "Profit & Loss, Discount, Simple & Compound Interest, Time & Work",
              "Data Interpretation: Tables, Bar Diagrams, Line Graphs & Pie Charts",
              "Basic Mensuration, Mixtures & Quantitative Problem Solving",
            ],
          },
          {
            title: "Logical Reasoning, Current Events & Computer Awareness",
            weightage: "High",
            topics: [
              "Logical Reasoning, Analytical Ability, Series, Coding & Syllogisms",
              "National, International & Odisha Current Affairs and State Schemes",
              "Odisha History, Geography, Polity & General Awareness",
              "Computer & Internet Awareness: Hardware, Software, MS Office & Cyber Security",
            ],
          },
        ],
      },
      {
        name: "Stage 2: Main Written Examination (200 Marks)",
        description: "Domain-specific examination based on the candidate's applied specialist post.",
        units: [
          {
            title: "Specialist Domain Subject Paper",
            weightage: "Merit",
            topics: [
              "Core Theoretical & Applied Concepts of the Relevant Specialist Discipline",
              "Statistical Analysis, Policy Frameworks & Field-Specific Methodology",
              "Odisha State Sectoral Data, Regulations & Institutional Guidelines",
              "Applied Case Problems & Domain Comprehension",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "upsc-cse",
    title: "Civil Services Examination (IAS / IPS)",
    category: "UPSC & Central Civil Services",
    stateCode: "ALL INDIA",
    conductingBody: "Union Public Service Commission (UPSC)",
    description: "Complete official syllabus and three-stage marking scheme for UPSC Civil Services Examination covering Prelims (GS I & CSAT), Mains (1750 Marks), and Personality Test (275 Marks).",
    qualification: "Bachelor's degree from a recognized university",
    officialUrl: "https://www.upsc.gov.in",
    stages: ["Preliminary Examination (Objective)", "Main Examination (Written)", "Personality Test / Interview"],
    pyqTopicHint: "UPSC CSE Polity History Geography Economy Environment Science",
    highYieldFocus: [
      "Prelims GS Paper I (200 Marks Merit) + CSAT Paper II (33% Qualifying)",
      "Mains 7 Merit Papers (1750 Marks): Essay, GS I, GS II, GS III, GS IV & Optional I–II",
      "Personality Test (275 Marks) — Final Merit out of 2025 Marks",
    ],
    pattern: [
      { paper: "Prelims Paper I (GS)", subject: "Current Events, History, Geography, Polity, Economy, Environment & Science", questions: 100, marks: 200, duration: "2 Hours", negative: "-1/3 (0.66)" },
      { paper: "Prelims Paper II (CSAT)", subject: "Comprehension, Reasoning, Decision Making & Class X Numeracy (33% Qualifying)", questions: 80, marks: 200, duration: "2 Hours", negative: "-1/3 (0.83)" },
      { paper: "Mains Qualifying", subject: "Paper A Indian Language (300) & Paper B English (300) — 25% Qualifying", questions: 0, marks: 600, duration: "3 Hours / Paper", negative: "Qualifying" },
      { paper: "Mains Merit (7 Papers)", subject: "Essay (250), GS I–IV (1000) & Optional Paper I–II (500)", questions: 0, marks: 1750, duration: "3 Hours / Paper", negative: "Descriptive" },
      { paper: "Personality Test", subject: "UPSC Board Interview (Combined Merit: 1750 + 275 = 2025)", questions: 0, marks: 275, duration: "Board Panel", negative: "None" },
    ],
    papers: [
      {
        name: "Stage 1: Preliminary Examination (GS Paper I & CSAT Paper II)",
        description: "Objective MCQ screening stage; Paper I decides Prelims cutoff while CSAT requires 33% (66/200) qualifying marks.",
        units: [
          {
            title: "Prelims GS Paper I: History, Geography, Polity, Economy & Environment",
            weightage: "Merit",
            topics: [
              "Current Events of National & International Importance",
              "History of India & Indian National Movement (Ancient, Medieval & Modern)",
              "Indian & World Geography: Physical, Social & Economic Geography",
              "Indian Polity & Governance: Constitution, Political System, Panchayati Raj & Rights Issues",
              "Economic & Social Development: Sustainable Development, Poverty, Inclusion & Demographics",
              "Environmental Ecology, Biodiversity & Climate Change",
              "General Science & Contemporary Technological Developments",
              "CSAT Paper II: Reading Comprehension, Logical Reasoning, Analytical Ability & Data Interpretation",
            ],
          },
        ],
      },
      {
        name: "Stage 2: Main Examination — Essay & General Studies I–IV (1250 Marks)",
        description: "Descriptive papers plus Optional Subject Paper I & II (500 Marks) counted toward final rank.",
        units: [
          {
            title: "Essay (250 Marks) & General Studies Paper I (250 Marks)",
            weightage: "Merit",
            topics: [
              "Essay Paper: Two Essays on Philosophical, Socio-Economic & Governance Themes",
              "GS I: Indian Heritage & Culture, Art Forms, Literature & Architecture",
              "GS I: Modern Indian History (1757–1947), Freedom Struggle & World History",
              "GS I: Indian Society, Diversity, Women Empowerment, Urbanization & Physical/Human Geography",
            ],
          },
          {
            title: "General Studies Paper II, III & IV (250 Marks Each)",
            weightage: "Merit",
            topics: [
              "GS II: Constitution, Federalism, Parliament, Judiciary, Governance, Social Justice & IR",
              "GS III: Indian Economy, Budgeting, Agriculture, Science & Tech, Environment & Internal Security",
              "GS IV: Ethics, Integrity, Attitude, Emotional Intelligence, Moral Thinkers & Case Studies",
              "Optional Subject Paper I & Paper II (500 Marks) + Personality Test / Interview (275 Marks)",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "opsc-ocs",
    title: "Odisha Civil Services (OPSC OCS)",
    category: "Odisha State Government Exams",
    stateCode: "ODISHA",
    conductingBody: "Odisha Public Service Commission (OPSC)",
    description: "Complete subject-wise and topic-wise curriculum for Prelims (GS Paper I & CSAT), Mains (Qualifying Languages, Essay, GS I–IV & Optional), and Personality Test.",
    qualification: "Bachelor's degree from a recognized university",
    officialUrl: "https://www.opsc.gov.in",
    stages: ["Preliminary Examination", "Main Examination", "Personality Test"],
    pyqTopicHint: "Odisha History Geography Polity Economy",
    highYieldFocus: [
      "Odisha history, Paika Rebellion, freedom struggle & Odia culture",
      "Odisha geography, Similipal/Chilika, rivers, minerals & Odisha Budget",
      "Bilingual awareness of Odisha governance schemes & current affairs",
    ],
    pattern: [
      { paper: "Prelims Paper I (GS)", subject: "History, Geography, Polity, Economy, Environment & Science", questions: 100, marks: 200, duration: "2 Hours", negative: "-1/3 (0.66)" },
      { paper: "Prelims Paper II (CSAT)", subject: "Comprehension, Reasoning, Decision Making & Numeracy (33% Qualifying)", questions: 80, marks: 200, duration: "2 Hours", negative: "-1/3 (0.83)" },
      { paper: "Mains Part I (Qualifying)", subject: "Paper I Odia Language (250) & Paper II English Language (250)", questions: 0, marks: 500, duration: "3 Hours / Paper", negative: "Qualifying (33%)" },
      { paper: "Mains Part II (Merit)", subject: "Essay (250), GS I–IV (1000) & Optional Paper I–II (500)", questions: 0, marks: 1750, duration: "3 Hours / Paper", negative: "Descriptive" },
      { paper: "Personality Test", subject: "Administrative Aptitude, Current Affairs & Odisha Governance", questions: 0, marks: 250, duration: "Board Panel", negative: "None" },
    ],
    papers: [
      {
        name: "Prelims Paper I: General Studies (200 Marks — Merit)",
        description: "Objective MCQ paper covering Indian and Odisha History, Geography, Polity, Economy, Environment, Science, and Current Events.",
        units: [
          {
            title: "History of India & Odisha",
            weightage: "Merit",
            topics: [
              "Ancient India: Indus Valley Civilization, Vedic Age, Buddhism & Jainism",
              "Mauryan & Gupta Empires, Art, Architecture & Literature",
              "Medieval India: Delhi Sultanate, Mughal Empire & Bhakti-Sufi Movements",
              "Modern India: British Expansion, 1857 Revolt & Socio-Religious Reforms",
              "Indian National Movement: Gandhian Era, Non-Cooperation, Civil Disobedience & Quit India",
              "Ancient & Medieval Odisha: Kalinga War, Kharavela, Somavamshis & Gajapatis",
              "Odisha Resistance Movements: Paika Rebellion (1817) & Tribal Uprisings",
              "Freedom Movement in Odisha, Utkal Sammilani & Formation of Separate Odisha Province",
            ],
          },
          {
            title: "Geography of India, World & Odisha",
            weightage: "Merit",
            topics: [
              "Physical Geography: Geomorphology, Climatology & Oceanography",
              "Indian Physiography: Himalayas, Northern Plains, Peninsular Plateau & Coastal Plains",
              "Indian Drainage Systems, Monsoon Mechanism, Soils & Natural Vegetation",
              "Indian Agriculture, Major Crops, Irrigation, Minerals & Energy Resources",
              "World Geography: Major Landforms, Climate Zones & Global Resource Distribution",
              "Odisha Physiography: Coastal Plains, Middle Mountainous Region & Central Plateaus",
              "Odisha River Systems (Mahanadi, Brahmani, Baitarani), Chilika Lake & Waterfalls",
              "Odisha Minerals, Forests, National Parks (Similipal, Bhitarkanika) & Industries",
            ],
          },
          {
            title: "Indian Polity, Governance & Odisha Administration",
            weightage: "Merit",
            topics: [
              "Historical Background, Making of Constitution & Preamble",
              "Fundamental Rights, Directive Principles (DPSP) & Fundamental Duties",
              "Union Executive & Legislature: President, PM, Council of Ministers & Parliament",
              "State Executive & Legislature: Governor, Chief Minister & Odisha Legislative Assembly",
              "Judiciary: Supreme Court, Orissa High Court, Judicial Review & PIL",
              "Panchayati Raj Institutions (73rd Amendment), Municipalities (74th) & PESA Act",
              "Constitutional & Statutory Bodies: ECI, CAG, UPSC, OPSC, NHRC & Finance Commission",
              "Public Policy, Rights Issues, Citizen Charters & E-Governance Initiatives",
            ],
          },
          {
            title: "Economic & Social Development (India & Odisha)",
            weightage: "Merit",
            topics: [
              "National Income, Economic Growth, Planning & NITI Aayog",
              "Monetary Policy, RBI Functions, Banking Reforms & Inflation Control",
              "Fiscal Policy, Union Budget, GST, Public Debt & Finance Commission Grants",
              "Poverty Alleviation, Sustainable Development Goals (SDGs) & Financial Inclusion",
              "Demographics, Human Development Index (HDI), Health & Education Initiatives",
              "Odisha Economy: Sectoral Growth, Odisha Budget, Industrial Policy & State Welfare Schemes",
            ],
          },
          {
            title: "Environment, Biodiversity, General Science & Current Affairs",
            weightage: "Merit",
            topics: [
              "Ecosystems, Food Chains, Biogeochemical Cycles & Ecological Succession",
              "Biodiversity Conservation, Wildlife Protection Act, Biosphere Reserves & Ramsar Sites",
              "Climate Change, Global Warming, International Treaties (UNFCCC, Paris Agreement)",
              "Environmental Pollution, EIA, Disaster Management & Sustainable Practices",
              "General Science: Everyday Physics, Chemistry & Human Biology",
              "Space Technology (ISRO), IT, Biotechnology & Emerging Technologies",
              "National & International Current Events of Administrative Importance",
              "Odisha State Current Affairs, Awards, Sports & Government Reports",
            ],
          },
        ],
      },
      {
        name: "Prelims Paper II: CSAT (200 Marks — 33% Qualifying)",
        description: "Objective aptitude paper requiring minimum 33% marks (66/200) to qualify for evaluation of Prelims Paper I.",
        units: [
          {
            title: "Comprehension, Reasoning & Quantitative Aptitude",
            weightage: "Qualifying",
            topics: [
              "Reading Comprehension & Inference-Based Passages",
              "English Language Comprehension Skills (Class X Level)",
              "Interpersonal Skills & Effective Communication",
              "Logical Reasoning, Syllogisms & Analytical Ability",
              "Decision-Making & Administrative Problem-Solving",
              "General Mental Ability: Coding-Decoding, Series, Blood Relations & Direction Sense",
              "Basic Numeracy (Class X Level): Percentages, Ratio, Average, Profit-Loss & Time-Work",
              "Data Interpretation: Charts, Graphs, Tables & Data Sufficiency",
            ],
          },
        ],
      },
      {
        name: "Mains Part I: Qualifying Language Papers (500 Marks)",
        description: "Odia Language (250 Marks) and English Language (250 Marks) — candidates must score at least 33% in each paper.",
        units: [
          {
            title: "Paper I (Odia Language) & Paper II (English Language)",
            weightage: "Qualifying",
            topics: [
              "Comprehension of Given Passages (Odia & English)",
              "Precis Writing & Passage Summarisation",
              "Usage, Grammar, Idioms & Vocabulary",
              "Short Essay Writing on Contemporary Themes",
              "Translation from English to Odia Language",
              "Translation from Odia to English Language",
            ],
          },
        ],
      },
      {
        name: "Mains Part II: Merit Papers — Essay & GS I–IV (1250 Marks)",
        description: "Descriptive papers counted for final merit ranking along with Optional Subject Paper I & II (500 Marks).",
        units: [
          {
            title: "Paper I: Essay (250 Marks)",
            weightage: "Merit",
            topics: [
              "Section A: Philosophical, Ethical & Abstract Reflection Essays",
              "Section B: Socio-Economic, Governance & Odisha Development Essays",
            ],
          },
          {
            title: "Paper II: General Studies I — Heritage, History, Geography & Society (250 Marks)",
            weightage: "Merit",
            topics: [
              "Indian Culture: Salient Aspects of Art Forms, Literature & Architecture",
              "Odisha Art, Temple Architecture (Kalinga Style), Dance, Music & Literature",
              "Modern Indian History (1757–1947), Freedom Struggle & Post-Independence Consolidation",
              "World History: Industrial Revolution, World Wars, Decolonization & Political Philosophies",
              "Indian Society: Diversity, Role of Women, Poverty, Urbanization & Globalization",
              "Physical, Economic & Human Geography of India and Odisha (Resources & Natural Hazards)",
            ],
          },
          {
            title: "Paper III: General Studies II — Polity, Governance, Social Justice & IR (250 Marks)",
            weightage: "Merit",
            topics: [
              "Indian Constitution: Amendments, Basic Structure, Federalism & Centre-State Relations",
              "Parliament & State Legislatures: Structure, Functioning, Powers & Privileges",
              "Executive & Judiciary: Structure, Organization, Tribunals & Dispute Redressal",
              "Governance: Transparency, Accountability, RTI, Citizen Charters & E-Governance",
              "Social Justice: Welfare Schemes for Vulnerable Sections, Health, Education & HRD",
              "International Relations: India & Neighborhood, Bilateral Groupings & Global Institutions",
            ],
          },
          {
            title: "Paper IV: General Studies III — Economy, Science & Tech, Environment & Security (250 Marks)",
            weightage: "Merit",
            topics: [
              "Indian & Odisha Economy: Inclusive Growth, Budgeting, Land Reforms & Infrastructure",
              "Agriculture: Cropping Patterns, Irrigation, PDS, Food Processing & MSP",
              "Science & Technology: Indigenization, IT, Space, Computers, Robotics & Bio-Tech",
              "Environment & Conservation: Environmental Pollution, Degradation & EIA",
              "Disaster & Disaster Management (Cyclones, Floods & Odisha Disaster Preparedness)",
              "Internal Security: Extremism, Cyber Security, Border Management & Money Laundering",
            ],
          },
          {
            title: "Paper V: General Studies IV — Ethics, Integrity & Aptitude (250 Marks)",
            weightage: "Merit",
            topics: [
              "Ethics & Human Interface: Essence, Determinants & Consequences in Human Actions",
              "Attitude, Moral & Political Attitudes, Social Influence & Persuasion",
              "Aptitude & Foundational Values for Civil Service: Integrity, Impartiality & Empathy",
              "Emotional Intelligence: Concepts & Utility in Administration and Governance",
              "Contributions of Moral Thinkers & Philosophers from India and World",
              "Probity in Governance, Code of Conduct, RTI, Work Culture & Administrative Case Studies",
            ],
          },
          {
            title: "Paper VI & VII: Optional Subject Paper I & II (500 Marks)",
            weightage: "Merit",
            topics: [
              "Optional Paper I: Core Disciplinary Theories, Thinkers & Conceptual Foundations (250 Marks)",
              "Optional Paper II: Indian & Odisha Context, Applied Analysis & Contemporary Issues (250 Marks)",
            ],
          },
        ],
      },
      {
        name: "Stage 3: Personality Test / Interview (250 Marks)",
        description: "Final merit evaluation before the OPSC board (Mains 1750 + Personality Test 250 = 2000 Total Marks).",
        units: [
          {
            title: "OPSC Board Interview Assessment Areas",
            weightage: "250 Marks",
            topics: [
              "Mental Alertness, Critical Powers of Assimilation & Clear Logical Exposition",
              "Balance of Judgement, Variety & Depth of Interest and Leadership Ability",
              "Awareness of Odisha Socio-Economic Challenges, Districts & State Welfare Policies",
              "National & International Current Affairs, Academic Background & Optional Subject",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "odisha-police-si",
    title: "Odisha Police Sub-Inspector (SI)",
    category: "Odisha State Government Exams",
    stateCode: "ODISHA",
    conductingBody: "Odisha Uniformed Services Staff Selection Commission (OUSSSC)",
    description: "Stage-wise exam pattern, negative marking rules, and topic checklist for Odisha Police Sub-Inspector (SI) covering Paper I (General English & Odia Language), Paper II (General Studies), and Physical Measurement/Efficiency Test.",
    qualification: "Bachelor's degree in any discipline from a recognized university",
    officialUrl: "https://odishapolice.gov.in",
    stages: ["Written Exam (Paper I & Paper II)", "Physical Standard & Efficiency Test (PST/PET)", "Document Verification & Medical"],
    pyqTopicHint: "Odisha Police SI English Odia General Studies Reasoning",
    highYieldFocus: [
      "Paper I Odia & English Grammar, Comprehension & Translation",
      "Paper II General Studies, Odisha GK, Polity & Mental Ability",
      "Qualifying physical endurance standards (Running, Long Jump & High Jump)",
    ],
    pattern: [
      { paper: "Paper I", subject: "General English & Odia Language", questions: 100, marks: 100, duration: "1.5 Hours", negative: "-0.25" },
      { paper: "Paper II", subject: "General Studies, Reasoning & Computer Awareness", questions: 200, marks: 200, duration: "3 Hours", negative: "-0.25" },
      { paper: "PST / PET", subject: "Physical Measurement & Efficiency Test", questions: 0, marks: 0, duration: "Field Test", negative: "Qualifying" },
    ],
    papers: [
      {
        name: "Paper I: General English & Odia Language (100 Questions · 100 Marks)",
        description: "Objective language paper testing comprehension, grammar, vocabulary, and usage in English and Odia.",
        units: [
          {
            title: "General English & Odia Language",
            weightage: "High",
            topics: [
              "English Comprehension, Vocabulary, Synonyms, Antonyms & Idioms",
              "English Grammar: Tenses, Articles, Prepositions, Active-Passive & Narration",
              "Odia Comprehension, Grammar (Sandhi, Samasa, Karaka, Rudhi) & Vocabulary",
              "Sentence Correction, Translation Usage & Official Terminology",
            ],
          },
        ],
      },
      {
        name: "Paper II: General Studies (200 Questions · 200 Marks)",
        description: "Comprehensive MCQ paper covering General Science, Current Events, History, Geography, Polity, Economy, Reasoning, and Basic Computer Knowledge.",
        units: [
          {
            title: "History, Geography & Odisha General Knowledge",
            weightage: "High",
            topics: [
              "History of India & Indian National Movement",
              "Odisha History, Freedom Struggle, Art, Culture & Heritage",
              "Physical, Social & Economic Geography of India and World",
              "Odisha Geography: Rivers, Districts, Minerals, Forests & Wildlife",
            ],
          },
          {
            title: "Polity, Economy, Science, Reasoning & Computer Aptitude",
            weightage: "High",
            topics: [
              "Indian Polity, Constitution, Fundamental Rights, Governance & Panchayati Raj",
              "Indian & Odisha Economy, Budget, Banking & Social Development Schemes",
              "General Science, Environmental Ecology & Everyday Scientific Applications",
              "General Mental Ability, Logical Reasoning, Basic Numeracy & Computer Fundamentals",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "opsc-ag-aso",
    title: "OPSC AG ASO (Advocate General Office)",
    category: "Odisha State Government Exams",
    stateCode: "ODISHA",
    conductingBody: "Odisha Public Service Commission (OPSC)",
    description: "Stage-wise exam pattern, negative marking rules, and topic checklist for OPSC ASO in the Office of the Advocate General, Odisha (Cuttack), including Written Papers and Computer Skill Test.",
    qualification: "Bachelor's degree in any discipline with computer proficiency",
    officialUrl: "https://www.opsc.gov.in",
    stages: ["Written Examination (Paper I, II & III)", "Computer Skill Test (Qualifying)", "Document Verification"],
    pyqTopicHint: "OPSC ASO General Awareness Reasoning Mathematics Odia English",
    highYieldFocus: [
      "General Awareness with Indian Constitution, Judiciary & Odisha Governance",
      "Quantitative Aptitude & Logical Reasoning speed accuracy",
      "Odia & English grammar, drafting comprehension & computer practical",
    ],
    pattern: [
      { paper: "Paper I", subject: "General Awareness", questions: 100, marks: 100, duration: "1.5 Hours", negative: "-0.25" },
      { paper: "Paper II", subject: "Reasoning & Mental Ability + Mathematics", questions: 100, marks: 100, duration: "1.5 Hours", negative: "-0.25" },
      { paper: "Paper III", subject: "Odia Language (100) + English Language (100)", questions: 200, marks: 200, duration: "2 Hours", negative: "-0.25" },
      { paper: "Skill Test", subject: "Computer Application Test (Qualifying)", questions: 0, marks: 50, duration: "1 Hour", negative: "Qualifying" },
    ],
    papers: [
      {
        name: "Paper I: General Awareness (100 Marks)",
        description: "Covers Current Affairs, Indian Constitution, Judiciary, Odisha History, Geography, Economy, and Science.",
        units: [
          {
            title: "Polity, Constitution, Judiciary & Current Affairs",
            weightage: "High",
            topics: [
              "Indian Constitution, Fundamental Rights, Directive Principles & Constitutional Amendments",
              "Union & State Judiciary: Supreme Court, Orissa High Court, Advocate General & Writs",
              "National, International & Odisha Current Events, Awards & Government Schemes",
              "Odisha History, Art & Culture, Geography, Minerals & Economy",
            ],
          },
        ],
      },
      {
        name: "Paper II: Reasoning & Mental Ability + Mathematics (100 Marks)",
        description: "Analytical reasoning and Class X standard arithmetic and data interpretation.",
        units: [
          {
            title: "Logical Reasoning & Quantitative Mathematics",
            weightage: "High",
            topics: [
              "Verbal & Non-Verbal Reasoning: Series, Coding, Syllogism, Blood Relations & Puzzles",
              "Arithmetic: Percentage, Ratio, Profit-Loss, Interest, Time-Work & Speed-Distance",
              "Number System, Mensuration, Averages & Data Interpretation",
              "Analytical Decision Making & Quantitative Comparison",
            ],
          },
        ],
      },
      {
        name: "Paper III: Odia & English Language (200 Marks)",
        description: "Objective language assessment in Odia (100 Marks) and English (100 Marks).",
        units: [
          {
            title: "Odia & English Grammar, Vocabulary & Comprehension",
            weightage: "High",
            topics: [
              "Odia Grammar: Sandhi, Samasa, Karaka, Rudhi, Synonyms & Antonyms",
              "Odia Passage Comprehension & Error Correction",
              "English Grammar: Tenses, Voice, Narration, Prepositions & Error Spotting",
              "English Comprehension, Vocabulary, Idioms & One-Word Substitution",
            ],
          },
        ],
      },
      {
        name: "Stage 2: Computer Skill Test (50 Marks — Qualifying)",
        description: "Practical office automation test for shortlisted candidates.",
        units: [
          {
            title: "MS Office & Windows Practical Proficiency",
            weightage: "Qualifying",
            topics: [
              "MS Word Formatting, Legal/Official Document Layout & Tables",
              "MS Excel Formulas, Data Sorting & Spreadsheet Calculations",
              "MS PowerPoint Presentations & File Management",
              "Internet Browsing, Official Email & PDF Handling",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "ugc-net-econ",
    title: "UGC NET Economics (Code 01 — JRF & Assistant Professor)",
    category: "National Eligibility & Research",
    stateCode: "ALL INDIA",
    conductingBody: "National Testing Agency (NTA)",
    description: "Official UGC NET Economics (Subject Code 01) syllabus covering all 10 core units across Microeconomics, Macroeconomics, Statistics & Econometrics, Mathematical Economics, International Economics, Public Economics, Money & Banking, Growth & Development, Environmental Economics & Demography, and Indian Economy.",
    qualification: "Master's degree in Economics / Applied Economics / Econometrics",
    officialUrl: "https://ugcnetonline.in/NTA_All_R_Syllabus/01/Economics_English.pdf",
    stages: ["Paper I — General Paper on Teaching & Research Aptitude", "Paper II — Economics (Units 1 to 10)"],
    pyqTopicHint: "Microeconomics Macroeconomics Econometrics Mathematical International Public Banking Growth Environment Indian Economy",
    highYieldFocus: [],
    pattern: [],
    papers: [
      {
        name: "Unit 1 — Micro Economics",
        description: "Consumer choice, production and costs, uncertainty, game theory, market structures, factor pricing, general equilibrium, and welfare economics.",
        units: [
          {
            title: "Consumer Behaviour, Production & Costs",
            topics: [
              "Theory of Consumer Behaviour",
              "Theory of Production and Costs",
              "Decision making under uncertainty: Attitude towards Risk",
              "Game Theory — Non-Cooperative Games",
            ],
          },
          {
            title: "Markets, Equilibrium & Welfare Economics",
            topics: [
              "Market Structures, competitive and non-competitive equilibria, and their efficiency properties",
              "Factor Pricing",
              "General Equilibrium Analysis",
              "Efficiency Criteria: Pareto-Optimality, Kaldor, Hicks and Wealth Maximization",
              "Welfare Economics: Fundamental Theorems, Social Welfare Function",
              "Asymmetric Information: Adverse Selection and Moral Hazard",
            ],
          },
        ],
      },
      {
        name: "Unit 2 — Macro Economics",
        description: "National income, output and employment models, consumption and investment functions, money demand/supply, IS-LM, inflation, business cycles, and macro policy.",
        units: [
          {
            title: "National Income, Output & Employment",
            topics: [
              "National Income: Concepts and Measurement",
              "Determination of output and employment: Classical & Keynesian Approach",
              "Consumption Function",
              "Investment Function",
              "Multiplier and Accelerator",
            ],
          },
          {
            title: "Money, IS-LM, Inflation & Policy",
            topics: [
              "Demand for Money",
              "Supply of Money",
              "IS-LM Model Approach",
              "Inflation and Phillips Curve Analysis",
              "Business Cycles",
              "Monetary and Fiscal Policy",
              "Rational Expectation Hypothesis and its critique",
            ],
          },
        ],
      },
      {
        name: "Unit 3 — Statistics and Econometrics",
        description: "Probability, descriptive statistics, sampling and inference, regression models, simultaneous equations, discrete choice, and time series.",
        units: [
          {
            title: "Probability, Descriptive Stats & Inference",
            topics: [
              "Probability Theory: Concepts of probability, Distributions, Moments, Central Limit Theorem",
              "Descriptive Statistics — Measures of Central Tendency & Dispersion, Correlation, Index Numbers",
              "Sampling Methods & Sampling Distribution",
              "Statistical Inferences, Hypothesis Testing",
            ],
          },
          {
            title: "Regression & Econometric Models",
            topics: [
              "Linear Regression Models and their properties — BLUE",
              "Identification Problem",
              "Simultaneous Equation Models — recursive and non-recursive",
              "Discrete choice models",
              "Time Series Analysis",
            ],
          },
        ],
      },
      {
        name: "Unit 4 — Mathematical Economics",
        description: "Set theory and functions, calculus, linear algebra, optimization, input-output and linear programming, and differential/difference equations.",
        units: [
          {
            title: "Calculus, Linear Algebra & Optimization",
            topics: [
              "Sets, functions and continuity, sequence, series",
              "Differential Calculus and Its Applications",
              "Linear Algebra — Matrices, Vector Spaces",
              "Static Optimization Problems and their applications",
            ],
          },
          {
            title: "Programming & Dynamic Equations",
            topics: [
              "Input-Output Model, Linear Programming",
              "Difference and Differential equations with applications",
            ],
          },
        ],
      },
      {
        name: "Unit 5 — International Economics",
        description: "Trade theories, imperfect competition in trade, BoP, exchange rate and forex market, terms of trade, tariffs/non-tariff barriers, WTO, IMF, and World Bank.",
        units: [
          {
            title: "Trade Theories, Terms of Trade & Protection",
            topics: [
              "International Trade: Basic concepts and analytical tools",
              "Theories of International Trade",
              "International Trade under Imperfect Competition",
              "Gains from Trade, Terms of Trade, Trade Multiplier",
              "Tariff and Non-Tariff barriers to trade; Dumping",
            ],
          },
          {
            title: "BoP, Exchange Rate & Global Institutions",
            topics: [
              "Balance of Payments: Composition, Equilibrium, Disequilibrium and Adjustment Mechanisms",
              "Exchange Rate: Concepts and Theories",
              "Foreign Exchange Market and Arbitrage",
              "GATT, WTO, and Regional Trade Blocks; Trade Policy Issues",
              "IMF & World Bank",
            ],
          },
        ],
      },
      {
        name: "Unit 6 — Public Economics",
        description: "Market failure and regulation, public revenue and taxation, public expenditure, public debt, public budget, and fiscal policy.",
        units: [
          {
            title: "Market Failure & Public Revenue",
            topics: [
              "Market Failure and Remedial Measures: Asymmetric Information, Public Goods, Externality",
              "Regulation of Market — Collusion and Consumers' Welfare",
              "Public Revenue: Tax & Non-Tax Revenue, Direct & Indirect Taxes, Progressive and non-progressive Taxation, Incidence and Effects of Taxation",
            ],
          },
          {
            title: "Expenditure, Debt, Budget & Fiscal Policy",
            topics: [
              "Public expenditure",
              "Public Debt and its management",
              "Public Budget and Budget Multiplier",
              "Fiscal Policy and Its Implications",
            ],
          },
        ],
      },
      {
        name: "Unit 7 — Money and Banking",
        description: "Money supply components, central bank, commercial banking, monetary policy, non-bank financial institutions, and financial markets.",
        units: [
          {
            title: "Money Supply, Banking & Monetary Policy",
            topics: [
              "Components of Money Supply",
              "Central Bank",
              "Commercial Banking",
              "Instruments and working of Monetary Policy",
            ],
          },
          {
            title: "Financial Institutions & Markets",
            topics: [
              "Non-banking Financial Institutions",
              "Capital Market and its regulation",
            ],
          },
        ],
      },
      {
        name: "Unit 8 — Growth and Development Economics",
        description: "Growth vs. development, classical to endogenous growth theories and models, technical progress, and development indicators.",
        units: [
          {
            title: "Development Theories & Indicators",
            topics: [
              "Economic Growth and Economic Development",
              "Theories of Economic Development: Adam Smith, Ricardo, Marx, Schumpeter, Rostow, Balanced & Unbalanced growth, Big Push approach",
              "Indicators of Economic Development: PQLI, HDI, SDGs",
            ],
          },
          {
            title: "Growth Models & Technical Progress",
            topics: [
              "Models of Economic Growth: Harrod-Domar, Solow, Robinson, Kaldor",
              "Technical progress — Disembodied & embodied; endogenous growth",
            ],
          },
        ],
      },
      {
        name: "Unit 9 — Environmental Economics and Demography",
        description: "Environmental goods, externalities and valuation, climate/sustainability policies, demographic transition, fertility, mortality, and migration.",
        units: [
          {
            title: "Environmental Economics",
            topics: [
              "Environment as a Public Good",
              "Market Failure, Externality and Coase Theorem",
              "Cost-Benefit Analysis and Valuation of Environmental Goods",
              "Sustainable Development and Climate Change Policy",
            ],
          },
          {
            title: "Demography",
            topics: [
              "Theories of Population and Demographic Transition",
              "Fertility, Mortality, Life Tables and Migration",
            ],
          },
        ],
      },
      {
        name: "Unit 10 — Indian Economy",
        description: "Indian growth structure, agriculture, industry, services, rural/urban development, foreign trade and BoP, infrastructure, reforms, fiscal federalism, and poverty/unemployment.",
        units: [
          {
            title: "Growth, Sectors & Rural/Urban Development",
            topics: [
              "Economic Growth in India: Pattern and Structure",
              "Agriculture: Pattern & Structure of Growth, Major Challenges, Policy Responses",
              "Industry: Pattern & Structure of Growth, Major Challenges, Policy Responses",
              "Services: Pattern & Structure of Growth, Major Challenges, Policy Responses",
              "Rural Development — Issues, Challenges & Policy Responses",
              "Urban Development — Issues, Challenges, and Policy Responses",
            ],
          },
          {
            title: "Trade, Infrastructure, Reforms, Finance & Inclusion",
            topics: [
              "Foreign Trade: Structure and Direction, BOP, Flow of Foreign Capital, Trade Policies",
              "Infrastructure Development: Physical and Social; Public-Private Partnerships",
              "Reforms in Land, Labour, and Capital Markets",
              "Centre-State Financial Relations and Finance Commissions of India; FRBM",
              "Poverty, Inequality & Unemployment",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "cuet-pg-eco",
    title: "CUET PG Economics (COQP10)",
    category: "CUET PG & University Entrance",
    stateCode: "ALL INDIA",
    conductingBody: "National Testing Agency (NTA)",
    description: "Complete official NTA syllabus (Paper Code COQP10) for MA / M.Sc Economics admissions across Central & State Universities.",
    qualification: "Bachelor's degree from a recognized university",
    officialUrl: "https://pgcuet.samarth.ac.in",
    stages: ["Domain-Specific Computer Based Test (75 MCQs · 300 Marks)", "University-Wise Merit & Counseling"],
    pyqTopicHint: "CUET PG Economics Microeconomics Macroeconomics Statistics Indian Economy",
    highYieldFocus: [
      "75 compulsory domain-specific questions (+4 for correct, -1 for wrong answer)",
      "Core focus on Microeconomic Theory, Macroeconomics, Mathematical Methods & Statistics",
      "Indian Economy, Public Finance, Money & Banking, and International Economics",
    ],
    pattern: [
      { paper: "COQP10 Domain CBT", subject: "Micro, Macro, Money & Banking, Public Finance, International & Indian Economy, Maths & Stats", questions: 75, marks: 300, duration: "105 Mins", negative: "-1" },
    ],
    papers: [
      {
        name: "CUET PG Economics Official Domain Syllabus (COQP10 — 300 Marks)",
        description: "Undergraduate Honours-level Economics curriculum prescribed by NTA.",
        units: [
          {
            title: "Microeconomics & Macroeconomics",
            weightage: "Core",
            topics: [
              "Consumer Theory: Cardinal & Ordinal Utility, Indifference Curve, Revealed Preference & Elasticity",
              "Theory of Production & Costs: Isoquants, Returns to Scale, Cost Curves & Market Structures (Perfect, Monopoly, Oligopoly)",
              "General Equilibrium, Welfare Economics (Pareto Optimality) & Factor Pricing",
              "National Income Accounting, Classical & Keynesian Income Determination, IS-LM Model, Inflation & Business Cycles",
            ],
          },
          {
            title: "Money & Banking, Public Finance & International Economics",
            weightage: "Core",
            topics: [
              "Money Supply Measures, Credit Creation, Central Banking (RBI), Monetary Policy & Financial Markets",
              "Public Finance: Public Goods, Externalities, Taxation Incidence, Fiscal Policy & Public Debt",
              "International Trade Theories (Adam Smith, Ricardo, Heckscher-Ohlin), Tariffs, Quotas & Balance of Payments",
              "Exchange Rate Determination, IMF, World Bank & WTO Frameworks",
            ],
          },
          {
            title: "Indian Economy, Mathematical Methods & Statistical Techniques",
            weightage: "Core",
            topics: [
              "Indian Economy: Growth & Structural Change, Agriculture, Industry, Poverty, Inequality, NITI Aayog & Reforms",
              "Mathematical Methods: Functions, Limits, Differentiation, Optimization (Maxima/Minima), Matrices & Determinants",
              "Statistics: Measures of Central Tendency & Dispersion, Probability Distributions, Correlation & Simple Regression",
              "Sampling Methods, Hypothesis Testing (t, F, Chi-Square) & Index Numbers",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "nda-na",
    title: "NDA & NA Examination",
    category: "Defence & Uniformed Services",
    stateCode: "ALL INDIA",
    conductingBody: "Union Public Service Commission (UPSC)",
    description: "Stage-wise exam pattern, negative marking rules, and topic checklist for UPSC National Defence Academy & Naval Academy Examination (Written 900 Marks + SSB Interview 900 Marks).",
    qualification: "12th Class pass (Physics & Mathematics required for Air Force & Naval Wings)",
    officialUrl: "https://www.upsc.gov.in",
    stages: ["Written Examination (Mathematics 300 + GAT 600)", "SSB Intelligence & Personality Test (900 Marks)", "Medical Fitness Board"],
    pyqTopicHint: "UPSC NDA Mathematics General Ability English Physics Chemistry History Geography",
    highYieldFocus: [
      "Paper I Mathematics (300 Marks) & Paper II General Ability Test (600 Marks)",
      "GAT comprises Part A English (200 Marks) & Part B General Knowledge (400 Marks)",
      "SSB Interview carries 900 Marks (Final Merit out of 1800 Marks)",
    ],
    pattern: [
      { paper: "Paper I: Mathematics", subject: "Algebra, Matrices, Trigonometry, Calculus, Vectors & Statistics", questions: 120, marks: 300, duration: "2.5 Hours", negative: "-0.83" },
      { paper: "Paper II: GAT", subject: "Part A English (200 Marks) & Part B General Knowledge (400 Marks)", questions: 150, marks: 600, duration: "2.5 Hours", negative: "-1.33" },
      { paper: "SSB Interview", subject: "Two-Stage Officer Intelligence & Personality Assessment", questions: 0, marks: 900, duration: "5 Days", negative: "None" },
    ],
    papers: [
      {
        name: "Paper I (Mathematics — 300 Marks) & Paper II (GAT — 600 Marks)",
        description: "Objective OMR written examination (10+2 level) followed by 900-mark SSB Interview.",
        units: [
          {
            title: "Paper I: Mathematics (300 Marks)",
            weightage: "Merit",
            topics: [
              "Algebra, Sets, Relations, Functions, Complex Numbers, Quadratic Equations & Matrices-Determinants",
              "Trigonometry, Analytical Geometry (2D & 3D), Differential Calculus & Integral Calculus",
              "Differential Equations, Vector Algebra, Statistics & Probability",
            ],
          },
          {
            title: "Paper II: General Ability Test — English & General Knowledge (600 Marks)",
            weightage: "Merit",
            topics: [
              "Part A English (200 Marks): Grammar, Usage, Vocabulary, Comprehension & Cohesion in Extended Text",
              "Part B General Science (200 Marks): Physics, Chemistry & General Science (Biology)",
              "Part B Social Studies & Current Events (200 Marks): History, Freedom Movement, Geography & Current Affairs",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "cds",
    title: "Combined Defence Services (CDS)",
    category: "Defence & Uniformed Services",
    stateCode: "ALL INDIA",
    conductingBody: "Union Public Service Commission (UPSC)",
    description: "Stage-wise exam pattern, negative marking rules, and topic checklist for UPSC CDS Examination for IMA, INA, AFA (300 Marks) and OTA (200 Marks).",
    qualification: "Graduation (B.Tech/Physics-Maths in 10+2 for INA & AFA)",
    officialUrl: "https://www.upsc.gov.in",
    stages: ["Written Examination (IMA/INA/AFA: 300 | OTA: 200)", "SSB Intelligence & Personality Test", "Medical Examination"],
    pyqTopicHint: "UPSC CDS English General Knowledge Elementary Mathematics",
    highYieldFocus: [
      "IMA / INA / AFA candidates attempt English (100), GK (100) & Elementary Maths (100)",
      "OTA candidates attempt English (100) & General Knowledge (100) only",
      "-1/3 negative marking across all objective papers",
    ],
    pattern: [
      { paper: "English", subject: "Grammar, Vocabulary, Comprehension & Sentence Arrangement", questions: 120, marks: 100, duration: "2 Hours", negative: "-1/3 (0.27)" },
      { paper: "General Knowledge", subject: "Current Affairs, History, Geography, Polity, Economy & Science", questions: 120, marks: 100, duration: "2 Hours", negative: "-1/3 (0.27)" },
      { paper: "Elementary Maths", subject: "Arithmetic, Algebra, Trigonometry, Geometry, Mensuration & Statistics (Not for OTA)", questions: 100, marks: 100, duration: "2 Hours", negative: "-1/3 (0.33)" },
    ],
    papers: [
      {
        name: "Written Examination Syllabus (IMA, INA, AFA & OTA)",
        description: "Standard graduate-level English and General Knowledge with Class X level Elementary Mathematics.",
        units: [
          {
            title: "English, General Knowledge & Elementary Mathematics",
            weightage: "Merit",
            topics: [
              "English: Spotting Errors, Sentence Arrangement, Synonyms, Antonyms, Idioms, Cloze Test & Comprehension",
              "General Knowledge: History of India, Geography, Indian Polity, Economy, General Science & Current Events",
              "Elementary Mathematics (IMA/INA/AFA): Arithmetic, Number System, Algebra, Trigonometry, Geometry & Mensuration",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "agniveer-vayu-army",
    title: "Agniveer Vayu / Army / Navy Recruitment",
    category: "Defence & Uniformed Services",
    stateCode: "ALL INDIA",
    conductingBody: "Indian Armed Forces (IAF / Indian Army / Indian Navy)",
    description: "Stage-wise exam pattern, negative marking rules, and topic checklist for Agniveer Vayu (Science & Non-Science Groups) and Agniveer General Duty / Technical recruitment.",
    qualification: "10th / 12th Pass (Physics, Maths & English for Science/Technical entries)",
    officialUrl: "https://agnipathvayu.cdac.in",
    stages: ["Online Common Entrance Exam (CEE)", "Physical Fitness Test (PFT) & Adaptability", "Medical Fitness Examination"],
    pyqTopicHint: "Agniveer Vayu Army English Physics Mathematics Reasoning General Awareness",
    highYieldFocus: [
      "Agniveer Vayu Science Group (70 Marks): Physics, Mathematics & English (60 Mins)",
      "Agniveer Vayu Other Than Science (50 Marks): English & RAGA (45 Mins)",
      "+1 mark for correct answer and -0.25 negative marking per wrong response",
    ],
    pattern: [
      { paper: "Vayu Science Group", subject: "Physics (25), Mathematics (25) & English (20)", questions: 70, marks: 70, duration: "60 Mins", negative: "-0.25" },
      { paper: "Vayu Non-Science", subject: "English (20) & Reasoning and General Awareness — RAGA (30)", questions: 50, marks: 50, duration: "45 Mins", negative: "-0.25" },
      { paper: "Army GD / Tech CEE", subject: "General Knowledge, General Science, Maths & Logical Reasoning", questions: 50, marks: 100, duration: "60 Mins", negative: "-0.50" },
    ],
    papers: [
      {
        name: "Online Common Entrance Examination (CEE) Syllabus",
        description: "Covers 10+2 CBSE Physics/Maths for Science entries and English, Reasoning & General Awareness for Non-Science entries.",
        units: [
          {
            title: "English, Physics, Mathematics & RAGA Modules",
            weightage: "Merit",
            topics: [
              "English: Comprehension, Grammar (Tenses, Voice, Narration, Prepositions) & Vocabulary",
              "Physics (10+2 Level): Kinematics, Laws of Motion, Thermodynamics, Optics, Electrostatics & Modern Physics",
              "Mathematics (10+2 Level): Sets, Trigonometry, Complex Numbers, Calculus, Vectors & Probability",
              "RAGA & General Science: Reasoning, Arithmetic, Current Affairs, History, Geography & Everyday Science",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "gate",
    title: "GATE (Graduate Aptitude Test in Engineering)",
    category: "Engineering, Technical & Medical / PSUs",
    stateCode: "ALL INDIA",
    conductingBody: "IISc Bengaluru & IITs (GATE Committee)",
    description: "Stage-wise exam pattern, negative marking rules, and topic checklist for M.Tech/PhD admissions and PSU recruitment across 30 engineering and science disciplines.",
    qualification: "Bachelor's degree in Engineering / Technology / Science / Arts or 3rd-year undergraduate",
    officialUrl: "https://gate2026.iisc.ac.in",
    stages: ["Computer Based Test (65 Questions · 100 Marks)", "COAP / CCMT Counseling or PSU Shortlisting"],
    pyqTopicHint: "GATE General Aptitude Engineering Mathematics Core Subject",
    highYieldFocus: [
      "General Aptitude (15 Marks) + Engineering Mathematics (13 Marks) + Core Subject (72 Marks)",
      "Three question types: MCQs (with -1/3 or -2/3 negative marking), MSQs & Numerical Answer Type (NAT — No Negative)",
      "Valid for 3 years for M.Tech admissions and PSU direct recruitment",
    ],
    pattern: [
      { paper: "General Aptitude (GA)", subject: "Verbal Aptitude, Quantitative Aptitude, Analytical & Spatial Aptitude", questions: 10, marks: 15, duration: "3 Hours (Combined)", negative: "-1/3 or -2/3 (MCQ)" },
      { paper: "Engineering Maths & Core", subject: "Linear Algebra, Calculus, Probability & Discipline-Specific Core Papers", questions: 55, marks: 85, duration: "3 Hours (Combined)", negative: "No Neg in MSQ/NAT" },
    ],
    papers: [
      {
        name: "GATE General Aptitude & Engineering Mathematics Foundation (100 Marks)",
        description: "Compulsory foundation modules paired with the candidate's chosen engineering/science paper.",
        units: [
          {
            title: "General Aptitude (15 Marks) & Engineering Mathematics (13 Marks)",
            weightage: "Core",
            topics: [
              "Verbal Aptitude: Basic English Grammar, Vocabulary, Reading Comprehension & Narrative Sequencing",
              "Quantitative & Analytical Aptitude: Data Interpretation, Percentages, Ratios, Probability, Logic & Spatial Puzzles",
              "Engineering Mathematics: Linear Algebra (Matrices, Eigenvalues), Calculus, Differential Equations & Vector Calculus",
              "Probability & Statistics, Numerical Methods & Discipline-Specific Core Engineering Modules (72 Marks)",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "ojee",
    title: "OJEE (Odisha Joint Entrance Examination)",
    category: "Engineering, Technical & Medical / PSUs",
    stateCode: "ODISHA",
    conductingBody: "OJEE Committee, Government of Odisha",
    description: "Complete syllabus and CBT exam pattern for OJEE admission into B.Pharm, Lateral Entry B.Tech, MBA, MCA, M.Tech, and Integrated MBA programmes.",
    qualification: "10+2 Science (B.Pharm), Diploma/B.Sc (LE Tech), or Graduation (MBA/MCA)",
    officialUrl: "https://ojee.nic.in",
    stages: ["Computer Based Test (CBT)", "OJEE Web Counseling & Seat Allotment"],
    pyqTopicHint: "OJEE BPharm Lateral Entry MBA MCA Physics Chemistry Mathematics Reasoning",
    highYieldFocus: [
      "+4 marks for every correct answer and -1 negative mark for incorrect response",
      "B.Pharm: Physics, Chemistry & Mathematics/Biology (120 Qs)",
      "MBA / MCA: Quantitative Techniques, Analytical Reasoning, Verbal Ability & Computer/GK",
    ],
    pattern: [
      { paper: "B.Pharm CBT", subject: "Physics (40), Chemistry (40) & Mathematics / Biology (40)", questions: 120, marks: 480, duration: "2 Hours", negative: "-1" },
      { paper: "LE-Tech (Diploma)", subject: "Engineering Mathematics (40), Engineering Mechanics (40) & Basic Electrical/Electronics (40)", questions: 120, marks: 480, duration: "2 Hours", negative: "-1" },
      { paper: "MBA / MCA CBT", subject: "Quantitative Techniques, Analytical Reasoning, Verbal Ability & GK / Computer", questions: 120, marks: 480, duration: "2 Hours", negative: "-1" },
    ],
    papers: [
      {
        name: "OJEE Core Entrance Streams (120 Questions · 480 Marks)",
        description: "Course-wise CBT syllabus aligned with Odisha Higher Secondary and Diploma/UG standards.",
        units: [
          {
            title: "B.Pharm & Lateral Entry B.Tech Modules",
            weightage: "Technical",
            topics: [
              "Physics: Mechanics, Thermodynamics, Optics, Electrostatics, Current Electricity & Modern Physics",
              "Chemistry: Atomic Structure, Chemical Bonding, Equilibrium, Organic & Inorganic Chemistry",
              "Mathematics / Biology: Calculus, Algebra, Vectors, Probability / Botany & Zoology",
              "LE-Tech: Engineering Mathematics, Engineering Mechanics & Basic Electrical/Electronics",
            ],
          },
          {
            title: "MBA & MCA Management / Computing Modules",
            weightage: "PG",
            topics: [
              "Quantitative Techniques: Arithmetic, Algebra, Geometry, Number Theory & Data Interpretation",
              "Analytical & Logical Reasoning: Puzzles, Seating Arrangement, Syllogism & Critical Reasoning",
              "Verbal Reasoning & Reading Comprehension: Grammar, Vocabulary & Passage Analysis",
              "General Awareness & Business Fundamentals (MBA) / Computer Awareness & Mathematics (MCA)",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "neet-ug",
    title: "NEET UG (Medical Entrance Examination)",
    category: "Engineering, Technical & Medical / PSUs",
    stateCode: "ALL INDIA",
    conductingBody: "National Testing Agency (NTA)",
    description: "Stage-wise exam pattern, negative marking rules, and topic checklist for MBBS, BDS, BAMS, BHMS, and B.Sc Nursing admissions across India.",
    qualification: "10+2 pass with Physics, Chemistry, Biology/Biotechnology & English",
    officialUrl: "https://neet.nta.nic.in",
    stages: ["Pen & Paper OMR Entrance Test (180 Questions · 720 Marks)", "MCC All-India & State Quota Counseling"],
    pyqTopicHint: "NEET UG Physics Chemistry Botany Zoology NCERT",
    highYieldFocus: [
      "180 compulsory questions (Physics 45, Chemistry 45, Biology 90) carrying 720 Marks",
      "+4 marks for each correct answer and -1 negative mark for each incorrect response",
      "Strictly aligned with rationalized Class XI & Class XII NCERT syllabus",
    ],
    pattern: [
      { paper: "Physics", subject: "Class XI & XII Mechanics, Electrodynamics, Optics & Modern Physics", questions: 45, marks: 180, duration: "3 Hours (Combined)", negative: "-1" },
      { paper: "Chemistry", subject: "Physical, Organic & Inorganic Chemistry (Class XI & XII)", questions: 45, marks: 180, duration: "3 Hours (Combined)", negative: "-1" },
      { paper: "Biology (Botany & Zoology)", subject: "Diversity, Cell Biology, Plant & Human Physiology, Genetics, Ecology & Biotech", questions: 90, marks: 360, duration: "3 Hours (Combined)", negative: "-1" },
    ],
    papers: [
      {
        name: "Complete NEET UG Syllabus — Physics, Chemistry & Biology (720 Marks)",
        description: "NMC-notified Class XI and Class XII NCERT curriculum.",
        units: [
          {
            title: "Physics & Chemistry (360 Marks)",
            weightage: "Merit",
            topics: [
              "Physics: Kinematics, Laws of Motion, Work-Energy-Power, Rotational Motion, Gravitation & Properties of Matter",
              "Physics: Thermodynamics, Oscillations & Waves, Electrostatics, Current Electricity, Magnetism, Optics & Dual Nature",
              "Chemistry: Atomic Structure, Chemical Bonding, Thermodynamics, Equilibrium, Electrochemistry & Chemical Kinetics",
              "Chemistry: Coordination Compounds, Hydrocarbons, Biomolecules, Aldehydes-Ketones, Amines & Practical Chemistry",
            ],
          },
          {
            title: "Biology — Botany & Zoology (360 Marks)",
            weightage: "Merit",
            topics: [
              "Diversity in Living World, Structural Organisation in Animals & Plants, Cell Structure & Cell Cycle",
              "Plant Physiology (Photosynthesis, Respiration, Plant Growth) & Human Physiology (Digestion, Circulation, Neural & Chemical)",
              "Reproduction, Genetics & Evolution (Molecular Basis of Inheritance, Mendelian Principles)",
              "Biology & Human Welfare, Biotechnology & Its Applications, Ecology & Environment",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "central-university-bed",
    title: "CUET B.Ed (Central University B.Ed Entrance)",
    category: "Teaching & Education Exams",
    stateCode: "ALL INDIA",
    conductingBody: "National Testing Agency (NTA)",
    description: "Entrance examination for B.Ed admissions across Central and participating universities.",
    qualification: "Bachelor's degree from a recognized university",
    officialUrl: "https://pgcuet.samarth.ac.in",
    stages: ["Computer Based Test"],
    pyqTopicHint: "Teaching Aptitude General Awareness Reasoning Language",
    highYieldFocus: [
      "Teaching aptitude, current educational policies (NEP 2020), reasoning & language",
    ],
    pattern: [
      { paper: "CUET B.Ed", subject: "Language, General Awareness, Reasoning & Teaching Aptitude", questions: 75, marks: 300, duration: "90 Mins", negative: "-1" },
    ],
    papers: [
      {
        name: "B.Ed Entrance Syllabus",
        description: "Teaching aptitude, general knowledge, reasoning, and subject comprehension.",
        units: [
          { title: "Teaching Aptitude & NEP 2020", weightage: "High", topics: ["Classroom Management, Learner Psychology & Pedagogy", "National Education Policy & Inclusive Education"] },
          { title: "GK, Reasoning & Language", weightage: "Core", topics: ["Current Affairs, General Knowledge, Analytical Reasoning & English/Hindi"] },
        ],
      },
    ],
  },
  {
    id: "ctet",
    title: "Central Teacher Eligibility Test (CTET)",
    category: "Teaching & Education Exams",
    stateCode: "ALL INDIA",
    conductingBody: "Central Board of Secondary Education (CBSE)",
    description: "Stage-wise exam pattern, negative marking rules, and topic checklist for CTET Paper I (Primary Class I–V) and Paper II (Elementary Class VI–VIII) with zero negative marking.",
    qualification: "Senior Secondary with D.El.Ed (Paper I) or Graduation with B.Ed (Paper II)",
    officialUrl: "https://ctet.nic.in",
    stages: ["Written Eligibility Exam (Paper I / Paper II — 150 Marks)", "Lifetime Valid CTET Eligibility Certificate (60% Qualifying)"],
    pyqTopicHint: "CTET Child Development Pedagogy English Hindi Mathematics EVS Social Science",
    highYieldFocus: [
      "Zero negative marking across all 150 multiple-choice questions",
      "Child Development & Pedagogy (30 Marks) + Language I (30) + Language II (30) common structure",
      "NEP 2020, NCF 2023, Inclusive Education & Competency-Based Pedagogy focus",
    ],
    pattern: [
      { paper: "Paper I (Class I–V)", subject: "CDP (30), Language I (30), Language II (30), Mathematics (30) & EVS (30)", questions: 150, marks: 150, duration: "2.5 Hours", negative: "No Negative" },
      { paper: "Paper II (Class VI–VIII)", subject: "CDP (30), Language I (30), Language II (30) & Maths-Science / Social Studies (60)", questions: 150, marks: 150, duration: "2.5 Hours", negative: "No Negative" },
    ],
    papers: [
      {
        name: "CTET Paper I & Paper II Complete Syllabus (150 Marks Each)",
        description: "NCERT Class I–VIII curriculum paired with child-centered pedagogical assessment.",
        units: [
          {
            title: "Child Development & Pedagogy + Languages I & II (90 Marks)",
            weightage: "Core",
            topics: [
              "Child Development (Primary & Elementary School Child), Piaget, Kohlberg & Vygotsky",
              "Concept of Inclusive Education, Understanding Children with Special Needs & Learning Disabilities",
              "Learning & Pedagogy: How Children Think and Learn, Motivation, Cognition & Assessment (CCE)",
              "Language I & Language II: Unseen Passages, Grammar, LSRW Skills, TLM & Remedial Teaching",
            ],
          },
          {
            title: "Mathematics, EVS (Paper I) & Maths-Science / Social Studies (Paper II)",
            weightage: "Core",
            topics: [
              "Paper I Maths & EVS: Geometry, Numbers, Measurement, Data Handling, Family, Food, Water, Shelter & Pedagogy",
              "Paper II Maths & Science: Number System, Algebra, Geometry, Food, Materials, Living World, Motion & Electricity",
              "Paper II Social Studies: History, Geography, Social & Political Life (NCERT VI–VIII) & Pedagogical Issues",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "kvs-nvs-recruitment",
    title: "Teacher Recruitment (PRT / TGT / PGT)",
    category: "Teaching & Education Exams",
    stateCode: "ALL INDIA",
    conductingBody: "Kendriya Vidyalaya Sangathan (KVS) & Navodaya Vidyalaya Samiti (NVS)",
    description: "Stage-wise exam pattern, negative marking rules, and topic checklist for KVS and NVS Primary Teacher (PRT), Trained Graduate Teacher (TGT), and Post Graduate Teacher (PGT) recruitment.",
    qualification: "12th + D.El.Ed + CTET Paper I (PRT) | Graduation + B.Ed + CTET Paper II (TGT) | Post-Graduation + B.Ed (PGT)",
    officialUrl: "https://kvsangathan.nic.in",
    stages: ["Computer Based Test (CBT — 180 Marks)", "Professional Competency Test (Demo Teaching 30 + Interview 30 = 60 Marks)"],
    pyqTopicHint: "KVS NVS PRT TGT PGT English Hindi General Awareness Reasoning Pedagogy",
    highYieldFocus: [
      "180 Objective Questions in 180 Minutes (Part I Languages, Part II GA/Reasoning/Computer, Part III Pedagogy, Part IV Subject)",
      "Perspectives on Education & Leadership (40 Marks for TGT/PGT, 60 Marks for PRT)",
      "Demo Teaching (30 Marks) + Interview (30 Marks) with 70:30 written-to-interview weightage",
    ],
    pattern: [
      { paper: "Part I & II (General)", subject: "Proficiency in Languages (20) + GA, Reasoning & Computer Literacy (20)", questions: 40, marks: 40, duration: "3 Hours (Combined)", negative: "As Notified" },
      { paper: "Part III (Pedagogy)", subject: "Perspectives on Education & Leadership (NEP 2020, Learner & School Org)", questions: 40, marks: 40, duration: "3 Hours (Combined)", negative: "As Notified" },
      { paper: "Part IV (Subject)", subject: "Subject-Specific NCERT / Graduation / PG Domain Syllabus", questions: 100, marks: 100, duration: "3 Hours (Combined)", negative: "As Notified" },
    ],
    papers: [
      {
        name: "KVS & NVS CBT Syllabus (180 Questions · 180 Marks)",
        description: "Covers General English/Hindi, GK, Reasoning, Computer Literacy, Education Leadership, and Subject Specialization.",
        units: [
          {
            title: "General Papers, Perspectives on Education & Subject Specialization",
            weightage: "Merit",
            topics: [
              "Part I & II: General English, General Hindi, General Knowledge, Current Affairs, Reasoning & Computer Literacy",
              "Part III: Understanding the Learner, Teaching-Learning Process, Creating Conducive Learning Environment & NEP 2020",
              "Part III: School Organization, Leadership, Inclusive Education & National Education Policies",
              "Part IV: Core Subject Specialization (NCERT Class I–XII / Graduation / Post-Graduation Standards)",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "odisha-junior-regular-teacher",
    title: "Odisha Junior Teacher (Schematic / Regular) Recruitment",
    category: "Teaching & Education Exams",
    stateCode: "ODISHA",
    conductingBody: "Odisha School Education Programme Authority (OSEPA)",
    description: "Computer-based recruitment for Primary (Class I–V) and Upper Primary (Class VI–VIII) Junior Teachers across Odisha government schools.",
    qualification: "+2 with D.El.Ed & OTET Paper I (Primary) or Graduation with B.Ed & OTET Paper II (Upper Primary)",
    officialUrl: "https://osepa.odisha.gov.in",
    stages: ["Computer Based Test (CBT — 240 Marks)", "District-Wise Merit List & Document Verification"],
    pyqTopicHint: "Odisha Junior Teacher Pedagogy Reasoning Computer Odia English Mathematics",
    highYieldFocus: [
      "Part A (100 Marks): GK & Current Affairs (20), Reasoning (20), Computer Literacy (10) & Child Development Pedagogy (50)",
      "Part B (140 Marks): Subject Content & Pedagogy (Odia, English, Maths, EVS / Science / Social Studies)",
      "+2 marks for correct response and -0.50 negative marking per wrong answer",
    ],
    pattern: [
      { paper: "Part A (General)", subject: "GK (20), Reasoning (20), Computer (10) & Child Development Pedagogy (50)", questions: 50, marks: 100, duration: "150 Mins (Combined)", negative: "-0.50" },
      { paper: "Part B (Subject)", subject: "Language, Mathematics, EVS / Science & Social Studies Content + Pedagogy", questions: 70, marks: 140, duration: "150 Mins (Combined)", negative: "-0.50" },
    ],
    papers: [
      {
        name: "Part A & Part B Complete CBT Syllabus (120 Questions · 240 Marks)",
        description: "Covers Child Development, Pedagogy, Reasoning, Computer Literacy, and School Subject Content.",
        units: [
          {
            title: "Pedagogy, General Aptitude & School Subject Modules",
            weightage: "Merit",
            topics: [
              "Child Development, Inclusive Education, Learning Theories, NEP 2020 & Classroom Assessment (50 Marks)",
              "General Knowledge, Odisha Current Affairs, Logical Reasoning & Basic Computer Literacy (50 Marks)",
              "Language (Odia & English) Content, Grammar & Language Teaching Pedagogy",
              "Mathematics, Environmental Studies, General Science & Social Science Content + Pedagogy",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "ugc-net-education",
    title: "UGC NET Education (JRF & Assistant Professor)",
    category: "Teaching & Education Exams",
    stateCode: "ALL INDIA",
    conductingBody: "National Testing Agency (NTA)",
    description: "National eligibility examination for Assistant Professor and Junior Research Fellowship in Education.",
    qualification: "Master's degree in Education (M.Ed) or allied discipline",
    officialUrl: "https://ugcnet.nta.ac.in",
    stages: ["CBT (Paper I + Paper II)"],
    pyqTopicHint: "Philosophy Psychology Research Methodology Curriculum Teacher Education",
    highYieldFocus: [
      "Philosophical/Sociological/Psychological foundations, research methods & curriculum",
    ],
    pattern: [
      { paper: "Paper I + Paper II", subject: "Teaching/Research Aptitude + Education Domain", questions: 150, marks: 300, duration: "3 Hours", negative: "None" },
    ],
    papers: [
      {
        name: "Paper II — Education",
        description: "Foundations of education, research, curriculum, and teacher education.",
        units: [
          { title: "Foundations & Research in Education", weightage: "High", topics: ["Philosophical, Sociological & Psychological Bases", "Qualitative & Quantitative Educational Research, Statistics"] },
          { title: "Curriculum, Pedagogy & Teacher Ed", weightage: "High", topics: ["Curriculum Design, Measurement/Evaluation & Teacher Education Policies"] },
        ],
      },
    ],
  },
  {
    id: "ignou-bed-entrance",
    title: "IGNOU B.Ed Entrance Examination",
    category: "Teaching & Education Exams",
    stateCode: "ALL INDIA",
    conductingBody: "IGNOU / NTA",
    description: "Entrance examination for IGNOU Bachelor of Education (B.Ed) programme.",
    qualification: "Bachelor's / Master's degree + in-service teaching eligibility as per IGNOU norms",
    officialUrl: "https://ignou.ac.in",
    stages: ["Entrance Test"],
    pyqTopicHint: "General English Comprehension Logical Reasoning Teaching Learning",
    highYieldFocus: [
      "Teaching-learning scenarios, logical reasoning & comprehension speed",
    ],
    pattern: [
      { paper: "Entrance Test", subject: "General English, Logical Reasoning, GK & Teaching-Learning", questions: 100, marks: 100, duration: "2 Hours", negative: "None" },
    ],
    papers: [
      {
        name: "IGNOU B.Ed Entrance Syllabus",
        description: "General awareness, reasoning, English, and teaching-learning in schools.",
        units: [
          { title: "General English, GK & Reasoning", weightage: "Core", topics: ["Comprehension, Vocabulary, Current Affairs & Logical/Analytical Reasoning"] },
          { title: "Teaching-Learning & School Environment", weightage: "Core", topics: ["Learner Characteristics, Classroom Interaction & Educational Context"] },
        ],
      },
    ],
  },
  {
    id: "odisha-ct-deled",
    title: "Odisha D.El.Ed (CT) Entrance Examination",
    category: "Teaching & Education Exams",
    stateCode: "ODISHA",
    conductingBody: "SCERT / SAMS Odisha",
    description: "Stage-wise exam pattern, negative marking rules, and topic checklist for Odisha Diploma in Elementary Education (D.El.Ed / CT) Entrance Examination.",
    qualification: "Higher Secondary (+2) with at least 50% marks (45% for SC/ST/SEBC/PwD)",
    officialUrl: "https://samsodisha.gov.in",
    stages: ["Computer Based Test (CBT — 90 Marks)", "SAMS Odisha Merit & DIET Allotment"],
    pyqTopicHint: "Odisha CT DElEd Entrance Teaching Aptitude Reasoning Odia Mathematics Social Science",
    highYieldFocus: [
      "Section I (30 Marks): Language English, Education & General Awareness, Reasoning & Teaching Aptitude",
      "Section II (60 Marks): Odia/Telugu/Urdu/Santali (15), Maths (15), Social Science (15) & Science (15)",
      "-0.25 negative marking per incorrect response",
    ],
    pattern: [
      { paper: "Section I", subject: "English (10), Education & GA (5), Reasoning (5) & Teaching Aptitude (10)", questions: 30, marks: 30, duration: "1.5 Hours (Combined)", negative: "-0.25" },
      { paper: "Section II", subject: "MIL Odia/Santali (15), Mathematics (15), Social Science (15) & Science (15)", questions: 60, marks: 60, duration: "1.5 Hours (Combined)", negative: "-0.25" },
    ],
    papers: [
      {
        name: "Section I & Section II Complete CBT Syllabus (90 Questions · 90 Marks)",
        description: "Secondary (Class X) level subject proficiency and elementary teaching aptitude.",
        units: [
          {
            title: "Section I: English, General Awareness, Reasoning & Teaching Aptitude (30 Marks)",
            weightage: "Core",
            topics: [
              "English Comprehension, Vocabulary & Functional Grammar (10 Marks)",
              "Education & General Awareness: Educational Agencies, Current Events & Constitution (5 Marks)",
              "Logical & Analytical Reasoning (5 Marks) + Teaching Aptitude & Child Psychology (10 Marks)",
              "Managing Classroom Situations, Inclusive Education & Learning Process",
            ],
          },
          {
            title: "Section II: MIL (Odia/Santali), Mathematics, Social Science & Science (60 Marks)",
            weightage: "Core",
            topics: [
              "MIL (Odia / Santali / Telugu / Urdu — 15 Marks): Comprehension, Grammar & Vocabulary",
              "Mathematics (15 Marks): Number System, Percentage, Ratio, Algebra, Geometry & Mensuration",
              "Social Science (15 Marks): History of India & Odisha, Polity, Geography & Economy",
              "General Science (15 Marks): Physics, Chemistry, Biology & Environmental Science",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "odisha-bed-entrance",
    title: "Odisha State B.Ed Entrance Examination",
    category: "Teaching & Education Exams",
    stateCode: "ODISHA",
    conductingBody: "Higher Education Department / SSB Odisha",
    description: "Stage-wise exam pattern, negative marking rules, and topic checklist for Odisha State B.Ed Entrance Examination covering Paper I (Compulsory General) and Paper II (Arts or Science Stream).",
    qualification: "Bachelor's / Master's degree with at least 50% marks (45% for SC/ST/SEBC/PwD)",
    officialUrl: "https://samsodisha.gov.in",
    stages: ["Online CBT Entrance Examination (100 Marks)", "SAMS Odisha State Merit List & E-Counseling"],
    pyqTopicHint: "Odisha BEd Entrance English General Awareness Reasoning Teaching Aptitude",
    highYieldFocus: [
      "Paper I Compulsory (40 Marks): English, General Awareness, Reasoning & Teaching Aptitude",
      "Paper II Stream Specific (60 Marks): Arts (Odia, English, History-Polity, Geography) or Science (Physics, Chemistry, Biology, Maths)",
      "-0.25 negative marking per wrong answer",
    ],
    pattern: [
      { paper: "Paper I (Compulsory)", subject: "English (10), General Awareness (10), Reasoning (10) & Teaching Aptitude (10)", questions: 40, marks: 40, duration: "2 Hours (Combined)", negative: "-0.25" },
      { paper: "Paper II (Arts / Science)", subject: "Arts: Odia, English, History-Polity, Geography | Science: Phy, Chem, Bio, Maths", questions: 60, marks: 60, duration: "2 Hours (Combined)", negative: "-0.25" },
    ],
    papers: [
      {
        name: "Paper I: Compulsory Section for All Candidates (40 Questions · 40 Marks)",
        description: "Common foundation section testing language, awareness, reasoning, and teaching aptitude.",
        units: [
          {
            title: "Language English, General Awareness, Reasoning & Teaching Aptitude",
            weightage: "Compulsory",
            topics: [
              "Language (English — 10 Marks): Comprehension, Vocabulary & Usage",
              "General Awareness (10 Marks): Everyday Science, Political System, Current Affairs & Education",
              "Reasoning (10 Marks): Logical & Analytical Reasoning, Series, Coding & Puzzles",
              "Teaching Aptitude (10 Marks): Classroom Problem Solving, Learner Psychology & NEP 2020",
            ],
          },
        ],
      },
      {
        name: "Paper II: Stream-Specific Section — Arts or Science (60 Questions · 60 Marks)",
        description: "Candidates attempt either Arts Stream or Science Stream based on graduation background.",
        units: [
          {
            title: "Arts Stream (60 Marks) / Science Stream (60 Marks)",
            weightage: "Stream",
            topics: [
              "Arts Stream: General English (15) & Odia Grammar-Comprehension (10)",
              "Arts Stream: History & Political Science (20) + Geography & Economics (15)",
              "Science Stream: Physical Science — Physics & Chemistry (20 Marks)",
              "Science Stream: Bio-Science — Botany & Zoology (20) + Mathematics (20 Marks)",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "odisha-osstet",
    title: "Odisha Teacher Eligibility Test (OTET & OSSTET)",
    category: "Teaching & Education Exams",
    stateCode: "ODISHA",
    conductingBody: "Board of Secondary Education (BSE), Odisha",
    description: "Stage-wise exam pattern, negative marking rules, and topic checklist for OTET (Paper I Primary & Paper II Upper Primary) and OSSTET (Secondary School Teachers) with zero negative marking.",
    qualification: "Higher Secondary with D.El.Ed (OTET Paper I) or Graduation with B.Ed (OTET Paper II / OSSTET)",
    officialUrl: "https://www.bseodisha.ac.in",
    stages: ["Written OMR Eligibility Test (Paper I or Paper II)", "Eligibility Certificate Award (60% General / 50% Reserved)"],
    pyqTopicHint: "OTET OSSTET Child Development Pedagogy Odia English Mathematics EVS",
    highYieldFocus: [
      "Child Development & Pedagogy (30 Marks) across both papers",
      "Language I (Odia) & Language II (English) pedagogy + comprehension",
      "Zero negative marking — qualifying threshold 60% (90/150) for UR & 50% (75/150) for SC/ST/SEBC/PwD",
    ],
    pattern: [
      { paper: "OTET Paper I (Class I–V)", subject: "CDP (30), Odia (30), English (30), Maths (30) & EVS (30)", questions: 150, marks: 150, duration: "2.5 Hours", negative: "No Negative" },
      { paper: "OTET Paper II (Class VI–VIII)", subject: "CDP (30), Odia (30), English (30) & Maths-Science / Social Studies (60)", questions: 150, marks: 150, duration: "2.5 Hours", negative: "No Negative" },
      { paper: "OSSTET (Class IX–X)", subject: "Odia (20), English (20), Stream Subject (60) & CDP/School Mgmt (50)", questions: 150, marks: 150, duration: "2.5 Hours", negative: "No Negative" },
    ],
    papers: [
      {
        name: "Paper I: Primary Stage — Class I to V (150 Questions · 150 Marks)",
        description: "Compulsory 5 sections of 30 MCQs each with no negative marking.",
        units: [
          {
            title: "Child Development & Pedagogy (30 Marks)",
            weightage: "Core",
            topics: [
              "Understanding Child Growth & Development: Physical, Cognitive, Social & Emotional",
              "Theories of Learning (Piaget, Vygotsky, Kohlberg) & Individual Differences",
              "Inclusive Education, Children with Special Needs (CWSN) & Remedial Teaching",
              "Teaching-Learning Process, Lesson Planning, CCE & Assessment Strategies",
            ],
          },
          {
            title: "Language I (Odia — 30 Marks) & Language II (English — 30 Marks)",
            weightage: "Core",
            topics: [
              "Principles of Language Teaching, LSRW Skills & Multilingual Classroom",
              "Odia Comprehension, Grammar, Vocabulary & Pedagogical Assessment",
              "English Comprehension, Grammar Usage & Classroom Communication",
              "Teaching-Learning Materials (TLM) & Language Error Diagnosis",
            ],
          },
          {
            title: "Mathematics (30 Marks) & Environmental Studies (30 Marks)",
            weightage: "Core",
            topics: [
              "Number System, Shapes, Spatial Understanding, Measurement & Data Handling",
              "Mathematics Pedagogy: Place of Maths in Curriculum, Error Analysis & Evaluation",
              "EVS Content: Family, Food, Shelter, Water, Travel, Odisha Geography & Ecology",
              "EVS Pedagogy: Concept, Integrated Approach, Activity-Based Learning & CCE",
            ],
          },
        ],
      },
      {
        name: "Paper II: Upper Primary Stage — Class VI to VIII (150 Questions · 150 Marks)",
        description: "Child Development, Odia & English (90 Marks) plus Mathematics-Science or Social Studies (60 Marks).",
        units: [
          {
            title: "Mathematics & Science OR Social Studies Stream (60 Marks)",
            weightage: "Stream",
            topics: [
              "Maths & Science Stream: Number System, Algebra, Geometry, Mensuration & Pedagogy",
              "Maths & Science Stream: Food, Materials, Living World, Motion, Electricity & Light",
              "Social Studies Stream: Indian & Odisha History, Freedom Movement & Ancient Civilizations",
              "Social Studies Stream: Geography, Indian Polity, Constitution, Economy & Social Science Pedagogy",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "ssc-cgl",
    title: "Combined Graduate Level (SSC CGL)",
    category: "Staff Selection Commission (SSC)",
    stateCode: "ALL INDIA",
    conductingBody: "Staff Selection Commission (SSC)",
    description: "Stage-wise exam pattern, negative marking rules, and topic checklist for SSC CGL Tier-I (Qualifying CBT) and Tier-II (Merit CBT + Computer Knowledge & DEST).",
    qualification: "Bachelor's degree from a recognized university",
    officialUrl: "https://ssc.gov.in",
    stages: ["Tier-I Computer Based Examination (Qualifying)", "Tier-II Paper I (Merit + Computer & DEST)", "Document Verification"],
    pyqTopicHint: "SSC CGL Reasoning General Awareness Quantitative Aptitude English",
    highYieldFocus: [
      "Tier-I (200 Marks) is qualifying in nature with -0.50 negative marking",
      "Tier-II Paper I (390 Marks) decides final merit with -1.00 negative marking",
      "Qualifying Computer Knowledge Module (60 Marks) & Data Entry Speed Test (DEST)",
    ],
    pattern: [
      { paper: "Tier-I (Qualifying)", subject: "Reasoning (50), GA (50), Quantitative Aptitude (50) & English (50)", questions: 100, marks: 200, duration: "1 Hour", negative: "-0.50" },
      { paper: "Tier-II Session I", subject: "Maths (90), Reasoning (90), English (135) & General Awareness (75)", questions: 130, marks: 390, duration: "2 Hours 15 Mins", negative: "-1.00" },
      { paper: "Tier-II Computer & DEST", subject: "Computer Knowledge Test (60 Marks) & Data Entry Speed Test", questions: 20, marks: 60, duration: "15 + 15 Mins", negative: "Qualifying" },
    ],
    papers: [
      {
        name: "Tier-I & Tier-II Core Subject Modules (390 Merit Marks)",
        description: "Comprehensive syllabus across Quantitative Abilities, Reasoning, English, General Awareness, and Computer Knowledge.",
        units: [
          {
            title: "Mathematical Abilities & Reasoning",
            weightage: "Merit",
            topics: [
              "Number Systems, Computation of Whole Numbers, Decimals, Fractions & Percentages",
              "Ratio & Proportion, Square Roots, Averages, Interest, Profit & Loss, Discount & Partnership",
              "Time & Distance, Time & Work, Basic Algebraic Identities & Linear Equations",
              "Geometry, Mensuration (2D & 3D), Trigonometry, Heights & Distances, Statistics & Probability",
              "Verbal & Non-Verbal Reasoning: Analogy, Series, Coding, Syllogism, Seating & Critical Thinking",
            ],
          },
          {
            title: "English Language, General Awareness & Computer Knowledge",
            weightage: "Merit",
            topics: [
              "English Vocabulary, Grammar, Sentence Structure, Synonyms, Antonyms & Idioms",
              "Spot the Error, Fill in the Blanks, Cloze Passage, Active-Passive, Narration & Reading Comprehension",
              "General Awareness: History, Culture, Geography, Economic Scene, General Policy & Scientific Research",
              "Computer Knowledge: CPU, Memory, I/O Devices, Windows, MS Office, Internet, Email & Cyber Security",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "ibps-po",
    title: "Probationary Officer (IBPS PO / MT)",
    category: "Banking, Insurance & Regulatory Bodies",
    stateCode: "ALL INDIA",
    conductingBody: "Institute of Banking Personnel Selection (IBPS)",
    description: "Complete three-phase syllabus and marking scheme covering Prelims (100 Marks), Mains Objective + Descriptive (250 Marks), and Interview.",
    qualification: "Graduation in any discipline from a recognized university",
    officialUrl: "https://www.ibps.in",
    stages: ["Preliminary Exam (100 Marks)", "Main Exam (Objective 200 + Descriptive 50)", "Interview / Group Exercises"],
    pyqTopicHint: "Banking PO Reasoning Quantitative Aptitude English Banking Awareness",
    highYieldFocus: [
      "Prelims sectional timing (20 mins each) across English, Quant & Reasoning",
      "Mains Data Analysis & Interpretation + Reasoning & Computer Aptitude",
      "General / Economy / Banking Awareness + English Descriptive Letter & Essay",
    ],
    pattern: [
      { paper: "Prelims (CBT)", subject: "English (30), Quantitative Aptitude (35) & Reasoning Ability (35)", questions: 100, marks: 100, duration: "1 Hour", negative: "-0.25" },
      { paper: "Mains Objective", subject: "Reasoning & Computer (60), GA/Banking (40/60), English (40) & DI (60)", questions: 155, marks: 200, duration: "3 Hours", negative: "-0.25" },
      { paper: "Mains Descriptive", subject: "English Letter Writing & Essay (Typed on Computer)", questions: 2, marks: 50, duration: "30 Mins", negative: "Descriptive" },
    ],
    papers: [
      {
        name: "Prelims & Mains Complete Syllabus (250 Mains Marks)",
        description: "Covers Reasoning, Data Interpretation, English Language, Banking Awareness, and Descriptive Writing.",
        units: [
          {
            title: "Reasoning, Data Analysis & Quantitative Aptitude",
            weightage: "Merit",
            topics: [
              "Puzzles & Seating Arrangement (Linear, Circular, Floor, Box & Scheduling)",
              "Syllogism, Inequality, Coding-Decoding, Blood Relations, Direction & Data Sufficiency",
              "Critical Reasoning: Statement-Assumption, Course of Action & Inference",
              "Data Interpretation: Caselets, Missing DI, Radar, Bar, Line & Pie Charts + Arithmetic",
            ],
          },
          {
            title: "English Language, Banking Awareness & Descriptive Test",
            weightage: "Merit",
            topics: [
              "Reading Comprehension, Cloze Test, Para Jumbles, Error Spotting & Phrase Replacement",
              "Banking & Financial Awareness: RBI Monetary Policy, Basel Norms, NPAs, Digital Banking & Union Budget",
              "Current Affairs (National, International & Economic Indices) + Static Banking GK",
              "Descriptive English: Formal/Informal Letter Writing & Essay on Economic/Social Themes",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "rrb-ntpc",
    title: "RRB NTPC (Non-Technical Popular Categories)",
    category: "Railway Recruitment Board (RRB)",
    stateCode: "ALL INDIA",
    conductingBody: "Railway Recruitment Boards (RRBs)",
    description: "Stage-wise exam pattern, negative marking rules, and topic checklist for RRB NTPC CBT 1 (100 Marks), CBT 2 (120 Marks), and CBAT / Typing Skill Test.",
    qualification: "12th Pass (Undergraduate posts) or Bachelor's Degree (Graduate posts)",
    officialUrl: "https://www.rrbcdg.gov.in",
    stages: ["CBT Stage 1 (Screening — 100 Marks)", "CBT Stage 2 (Merit — 120 Marks)", "CBAT / Typing Skill Test & Document Verification"],
    pyqTopicHint: "RRB NTPC Mathematics General Intelligence Reasoning General Awareness Science",
    highYieldFocus: [
      "CBT 1 (100 Qs · 90 Mins) & CBT 2 (120 Qs · 90 Mins) with -1/3 negative marking",
      "General Awareness carries 40 Marks in CBT 1 and 50 Marks in CBT 2",
      "CBAT for Station Master / Traffic Assistant & Typing Test (30 WPM Eng / 25 WPM Hindi) for Clerk posts",
    ],
    pattern: [
      { paper: "CBT Stage 1", subject: "General Awareness (40), Mathematics (30) & Reasoning (30)", questions: 100, marks: 100, duration: "90 Mins", negative: "-1/3 (0.33)" },
      { paper: "CBT Stage 2", subject: "General Awareness (50), Mathematics (35) & Reasoning (35)", questions: 120, marks: 120, duration: "90 Mins", negative: "-1/3 (0.33)" },
    ],
    papers: [
      {
        name: "CBT 1 & CBT 2 Complete Syllabus",
        description: "Covers Mathematics, General Intelligence & Reasoning, and General Awareness.",
        units: [
          {
            title: "Mathematics & General Intelligence / Reasoning",
            weightage: "Merit",
            topics: [
              "Number System, Decimals, Fractions, LCM-HCF, Ratio & Proportions, Percentage & Mensuration",
              "Time & Work, Time & Distance, Simple & Compound Interest, Profit & Loss, Elementary Algebra, Geometry & Trigonometry",
              "Analogies, Completion of Number & Alphabetical Series, Coding-Decoding, Mathematical Operations & Syllogism",
              "Venn Diagrams, Puzzle, Data Sufficiency, Statement-Conclusion, Decision Making & Analytical Reasoning",
            ],
          },
          {
            title: "General Awareness (40 Marks in CBT 1 / 50 Marks in CBT 2)",
            weightage: "Merit",
            topics: [
              "Current Events of National & International Importance, Games & Sports, Art & Culture of India",
              "Indian Literature, Monuments & Places of India, General Science & Life Science (up to 10th CBSE)",
              "History of India & Freedom Struggle, Physical, Social & Economic Geography of India and World",
              "Indian Polity & Governance, UN & World Organizations, Environmental Issues, Computers & Indian Railways",
            ],
          },
        ],
      },
    ],
  },
];

type NetSubjectSpec = {
  code: string;
  slug: string;
  name: string;
  pdfUrl?: string;
  papers: SyllabusPaper[];
};

const UGC_NET_SUBJECT_SPECS: NetSubjectSpec[] = [
  {
    code: "00",
    slug: "ugc-net-subject-00-general-paper",
    name: "General Paper on Teaching & Research Aptitude (Paper I)",
    pdfUrl: "https://ugcnetonline.in/NTA_All_R_Syllabus/00/Paper-I_English.pdf",
    papers: [
      {
        name: "Unit I — Teaching Aptitude",
        description: "Teaching concepts, learner profiles, teaching factors/methods, support systems, and evaluation systems.",
        units: [
          {
            title: "Teaching, Learners & Factors Affecting Teaching",
            topics: [
              "Teaching: Concept, Objectives, Levels of teaching (Memory, Understanding and Reflective), Characteristics and basic requirements",
              "Learner's characteristics: Characteristics of adolescent and adult learners (Academic, Social, Emotional and Cognitive), Individual differences",
              "Factors affecting teaching related to: Teacher, Learner, Support material, Instructional facilities, Learning environment and Institution",
            ],
          },
          {
            title: "Teaching Methods, Support Systems & Evaluation",
            topics: [
              "Methods of teaching in Institutions of higher learning: Teacher centred vs. Learner centred methods; Off-line vs. On-line methods (Swayam, Swayamprabha, MOOCs etc.)",
              "Teaching Support System: Traditional, Modern and ICT based",
              "Evaluation Systems: Elements and Types of evaluation, Evaluation in Choice Based Credit System in Higher education, Computer based testing, Innovations in evaluation systems",
            ],
          },
        ],
      },
      {
        name: "Unit II — Research Aptitude",
        description: "Research approaches, methods, steps, academic writing/referencing, ICT in research, and ethics.",
        units: [
          {
            title: "Approaches, Methods & Research Process",
            topics: [
              "Research: Meaning, Types, and Characteristics, Positivism and Post-positivistic approach to research",
              "Methods of Research: Experimental, Descriptive, Historical, Qualitative and Quantitative methods",
              "Steps of Research",
            ],
          },
          {
            title: "Academic Writing, ICT & Research Ethics",
            topics: [
              "Thesis and Article writing: Format and styles of referencing",
              "Application of ICT in research",
              "Research ethics",
            ],
          },
        ],
      },
      {
        name: "Unit III — Comprehension",
        description: "Passage-based reading comprehension and analytical question answering.",
        units: [
          {
            title: "Reading Comprehension",
            topics: [
              "A passage of text be given. Questions be asked from the passage to be answered",
            ],
          },
        ],
      },
      {
        name: "Unit IV — Communication",
        description: "Communication concepts, types, classroom/group dynamics, barriers, and mass media.",
        units: [
          {
            title: "Communication Process, Modes & Barriers",
            topics: [
              "Communication: Meaning, types and characteristics of communication",
              "Effective communication: Verbal and Non-verbal, Inter-Cultural and group communications, Classroom communication",
              "Barriers to effective communication",
              "Mass-Media and Society",
            ],
          },
        ],
      },
      {
        name: "Unit V — Mathematical Reasoning and Aptitude",
        description: "Reasoning patterns, series/codes/relationships, and core arithmetic/aptitude topics.",
        units: [
          {
            title: "Reasoning Series, Codes & Mathematical Aptitude",
            topics: [
              "Types of reasoning",
              "Number series, Letter series, Codes and Relationships",
              "Mathematical Aptitude (Fraction, Time & Distance, Ratio, Proportion and Percentage, Profit and Loss, Interest and Discounting, Averages etc.)",
            ],
          },
        ],
      },
      {
        name: "Unit VI — Logical Reasoning",
        description: "Deductive/inductive arguments, propositions, fallacies, Venn diagrams, and Indian logic (Pramanas).",
        units: [
          {
            title: "Propositions, Fallacies, Logic & Venn Diagrams",
            topics: [
              "Understanding the structure of arguments: argument forms, structure of categorical propositions, Mood and Figure, Formal and Informal fallacies, Uses of language, Connotations and denotations of terms, Classical square of opposition",
              "Evaluating and distinguishing deductive and inductive reasoning",
              "Analogies",
              "Venn diagram: Simple and multiple use for establishing validity of arguments",
            ],
          },
          {
            title: "Indian Logic (Pramanas)",
            topics: [
              "Indian Logic: Means of knowledge",
              "Pramanas: Pratyaksha (Perception), Anumana (Inference), Upamana (Comparison), Shabda (Verbal testimony), Arthapatti (Implication) and Anupalabddhi (Non-apprehension)",
              "Structure and kinds of Anumana (inference), Vyapti (invariable relation), Hetvabhasas (fallacies of inference)",
            ],
          },
        ],
      },
      {
        name: "Unit VII — Data Interpretation",
        description: "Data sources/types, charts/graphs/mapping, data interpretation, and data in governance.",
        units: [
          {
            title: "Data Types, Charts & Interpretation",
            topics: [
              "Sources, acquisition and classification of Data",
              "Quantitative and Qualitative Data",
              "Graphical representation (Bar-chart, Histograms, Pie-chart, Table-chart and Line-chart) and mapping of Data",
              "Data Interpretation",
              "Data and Governance",
            ],
          },
        ],
      },
      {
        name: "Unit VIII — Information and Communication Technology (ICT)",
        description: "ICT terms, networks and conferencing, higher education digital initiatives, and ICT governance.",
        units: [
          {
            title: "ICT Basics, Digital Initiatives & Governance",
            topics: [
              "ICT: General abbreviations and terminology",
              "Basics of Internet, Intranet, E-mail, Audio and Video-conferencing",
              "Digital initiatives in higher education",
              "ICT and Governance",
            ],
          },
        ],
      },
      {
        name: "Unit IX — People, Development and Environment",
        description: "MDGs/SDGs, pollution and waste, climate change, natural/energy resources, disasters, and environmental laws/agreements.",
        units: [
          {
            title: "Development, Environment, Pollution & Resources",
            topics: [
              "Development and environment: Millennium development and Sustainable development goals",
              "Human and environment interaction: Anthropogenic activities and their impacts on environment",
              "Environmental issues: Local, Regional and Global; Air pollution, Water pollution, Soil pollution, Noise pollution, Waste (solid, liquid, biomedical, hazardous, electronic), Climate change and its Socio-Economic and Political dimensions",
              "Impacts of pollutants on human health",
              "Natural and energy resources: Solar, Wind, Soil, Hydro, Geothermal, Biomass, Nuclear and Forests",
            ],
          },
          {
            title: "Disasters, Acts & International Agreements",
            topics: [
              "Natural hazards and disasters: Mitigation strategies",
              "Environmental Protection Act (1986), National Action Plan on Climate Change, International agreements/efforts - Montreal Protocol, Rio Summit, Convention on Biodiversity, Kyoto Protocol, Paris Agreement, International Solar Alliance",
            ],
          },
        ],
      },
      {
        name: "Unit X — Higher Education System",
        description: "Ancient and post-independence higher education, learning programmes, specialized education, values, and governance.",
        units: [
          {
            title: "Evolution, Institutions, Programmes & Governance",
            topics: [
              "Institutions of higher learning and education in ancient India",
              "Evolution of higher learning and research in Post Independence India",
              "Oriental, Conventional and Non-conventional learning programmes in India",
              "Professional, Technical and Skill Based education",
              "Value education and environmental education",
              "Policies, Governance, and Administration",
            ],
          },
        ],
      },
    ],
  },
  {
    code: "02",
    slug: "ugc-net-subject-02-political-science",
    name: "Political Science",
    pdfUrl: "https://ugcnetonline.in/NTA_All_R_Syllabus/02/Political_Science_English.pdf",
    papers: [
      {
        name: "Political Theory, Thought & Comparative Politics",
        description: "Foundational political concepts, traditions, thinkers, and comparative political systems.",
        units: [
          {
            title: "Political Theory & Political Thought",
            topics: ["Liberty, Equality, Justice, Rights, Democracy, Power, Citizenship & State", "Liberalism, Conservatism, Socialism, Marxism, Feminism, Multiculturalism & Postmodernism", "Western & Indian Political Thinkers"],
          },
          {
            title: "Comparative Political Analysis & Institutions",
            topics: ["Approaches to Comparative Politics, Constitutionalism, Electoral Systems & Party Systems", "State in Comparative Perspective, Globalization & Social Movements"],
          },
        ],
      },
      {
        name: "International Relations & Indian Politics",
        description: "Global politics, foreign policy, Indian constitution, federalism, and governance.",
        units: [
          {
            title: "International Relations & India's Foreign Policy",
            topics: ["Realism, Liberalism, Constructivism, Critical Theories & Conflict/Peace", "India's Foreign Policy Determinants, Neighbourhood, Major Powers & Multilateral Institutions"],
          },
          {
            title: "Political Institutions & Governance in India",
            topics: ["Making of Constitution, Fundamental Rights/DPSP, Parliament, Judiciary & Federalism", "Panchayati Raj, Statutory Commissions, Public Policy & Democratic Governance"],
          },
        ],
      },
    ],
  },
  {
    code: "03",
    slug: "ugc-net-subject-03-philosophy",
    name: "Philosophy",
    papers: [
      {
        name: "Indian & Western Philosophy",
        description: "Classical and modern schools of Indian and Western philosophical inquiry.",
        units: [
          {
            title: "Indian Philosophy",
            topics: ["Vedic & Upanishadic Thought, Charvaka, Jainism & Buddhism", "Nyaya, Vaisheshika, Samkhya, Yoga, Mimamsa, Advaita, Vishishtadvaita & Dvaita", "Contemporary Indian Thinkers"],
          },
          {
            title: "Western Philosophy",
            topics: ["Pre-Socratics, Plato, Aristotle, Rationalism, Empiricism & Kant", "Hegel, Existentialism, Phenomenology, Analytic Philosophy & Postmodernism"],
          },
        ],
      },
      {
        name: "Logic & Ethics",
        description: "Formal/informal logic and normative/applied ethical systems.",
        units: [
          {
            title: "Classical & Symbolic Logic",
            topics: ["Propositions, Syllogisms, Fallacies, Propositional & Predicate Logic", "Indian Nyaya Inference & Hetvabhasas"],
          },
          {
            title: "Ethics & Socio-Political Philosophy",
            topics: ["Virtue Ethics, Deontology, Utilitarianism, Meta-Ethics & Applied Ethics", "Justice, Liberty, Equality & Social Philosophy"],
          },
        ],
      },
    ],
  },
  {
    code: "04",
    slug: "ugc-net-subject-04-psychology",
    name: "Psychology",
    papers: [
      {
        name: "Foundations of Behavior & Cognition",
        description: "Research methods, biological bases, attention, perception, learning, memory, and development.",
        units: [
          {
            title: "Research Methods, Biological Bases & Cognition",
            topics: ["Psychological Research Design & Psychometrics", "Biological Bases of Behavior, Attention, Perception, Learning, Memory, Thinking & Intelligence"],
          },
          {
            title: "Human Development, Personality & Motivation",
            topics: ["Lifespan Development, Theories of Personality, Motivation & Emotion"],
          },
        ],
      },
      {
        name: "Clinical, Social & Organizational Psychology",
        description: "Psychopathology, therapeutic interventions, group processes, and applied domains.",
        units: [
          {
            title: "Abnormal & Counseling Psychology",
            topics: ["Classification of Mental Disorders, Etiology & Psychotherapy/Counseling Approaches"],
          },
          {
            title: "Social, Organizational & Emerging Areas",
            topics: ["Social Cognition, Attitudes, Group Dynamics, Leadership, Industrial/OB, Health & Wellbeing"],
          },
        ],
      },
    ],
  },
  {
    code: "05",
    slug: "ugc-net-subject-05-sociology",
    name: "Sociology",
    papers: [
      {
        name: "Sociological Theory & Research Methodology",
        description: "Classical/contemporary theorists and empirical social research methods.",
        units: [
          {
            title: "Classical & Contemporary Sociological Theory",
            topics: ["Comte, Durkheim, Weber, Marx, Parsons, Merton, Structuralism, Postmodernism & Symbolic Interactionism"],
          },
          {
            title: "Research Methodology & Methods",
            topics: ["Epistemology, Survey, Ethnography, Sampling, Reliability/Validity & Qualitative/Quantitative Analysis"],
          },
        ],
      },
      {
        name: "Indian Society, Institutions & Social Change",
        description: "Social structures, stratification, institutions, and processes of transformation in India.",
        units: [
          {
            title: "Social Institutions & Stratification",
            topics: ["Family, Kinship, Marriage, Religion, Economy, Polity, Caste, Class, Tribe & Gender"],
          },
          {
            title: "Social Change, Environment & Movements",
            topics: ["Rural/Urban Transformation, Industrialization, Globalization, State, Environment & Social Movements"],
          },
        ],
      },
    ],
  },
  {
    code: "06",
    slug: "ugc-net-subject-06-history",
    name: "History",
    papers: [
      {
        name: "Historiography & Ancient / Medieval India",
        description: "Historical methodology and political, economic, social, and cultural history up to the 18th century.",
        units: [
          {
            title: "Historical Method & Ancient India",
            topics: ["Sources, Historiography & Approaches", "Paleolithic to Harappan, Vedic, Mahajanapadas, Mauryas, Guptas, Sangam & Early Medieval India"],
          },
          {
            title: "Medieval India",
            topics: ["Delhi Sultanate, Vijayanagara/Bahmani, Mughal Empire, Marathas, Bhakti/Sufi & Indo-Islamic Culture"],
          },
        ],
      },
      {
        name: "Modern India & Contemporary World",
        description: "Colonial rule, national movement, post-independence India, and modern world history.",
        units: [
          {
            title: "Modern India (18th Century to Post-1947)",
            topics: ["Rise of British Power, Economic Impact, Socio-Religious Reforms, 1857 & Freedom Struggle", "Constitutional Milestones, Partition, Integration & Post-Independence Developments"],
          },
          {
            title: "Modern World & Research",
            topics: ["Enlightenment, Industrialization, Nationalism, World Wars, Decolonization & Cold War"],
          },
        ],
      },
    ],
  },
  {
    code: "07",
    slug: "ugc-net-subject-07-anthropology",
    name: "Anthropology",
    papers: [
      {
        name: "Social-Cultural & Biological Anthropology",
        description: "Human cultural systems, biological evolution, genetics, and ecological adaptation.",
        units: [
          {
            title: "Social & Cultural Anthropology",
            topics: ["Culture, Kinship, Marriage, Family, Economic/Political Organization, Religion, Symbolism & Anthropological Theories"],
          },
          {
            title: "Biological / Physical Anthropology",
            topics: ["Human Evolution, Primates, Human Genetics, Growth/Development, Demography & Nutritional/Medical Anthropology"],
          },
        ],
      },
      {
        name: "Archaeological Anthropology & Indian Anthropology",
        description: "Prehistoric cultures, field methods, and tribal/rural societies in India.",
        units: [
          {
            title: "Archaeological Anthropology & Ethnographic Methods",
            topics: ["Stone Age to Metal Age Cultures, Chronology & Fieldwork/Ethnographic Techniques"],
          },
          {
            title: "Anthropology in India & Tribal Development",
            topics: ["Racial/Linguistic Elements, Caste/Village Studies, Scheduled Tribes, PESA/Forest Rights & Development Policies"],
          },
        ],
      },
    ],
  },
  {
    code: "08",
    slug: "ugc-net-subject-08-commerce",
    name: "Commerce",
    pdfUrl: "https://ugcnetonline.in/NTA_All_R_Syllabus/08/Commerce_English.pdf",
    papers: [
      {
        name: "Business Environment, Accounting, Finance & Economics",
        description: "Economic/legal environment, accounting & auditing, financial management, and business economics.",
        units: [
          {
            title: "Business Environment, Economics & Statistics",
            topics: ["Business Environment, Corporate Governance & CSR", "Micro/Macro Economics, Demand/Production, Market Structures & Business Statistics"],
          },
          {
            title: "Accounting, Auditing & Financial Management",
            topics: ["Financial/Cost/Management Accounting, Partnership/Corporate Accounts, Auditing & Income Tax", "Capital Structure, Cost of Capital, Capital Budgeting, Working Capital & Financial Markets"],
          },
        ],
      },
      {
        name: "Management, Marketing, HRM, Banking & Legal Aspects",
        description: "Organizational management, marketing, human resources, banking/financial institutions, and business laws.",
        units: [
          {
            title: "Management, HRM & Marketing",
            topics: ["Principles of Management, OB, Staffing, Training, Performance, Industrial Relations", "Marketing Mix, Consumer Behavior, Product/Pricing/Promotion/Distribution & Digital Marketing"],
          },
          {
            title: "Banking, Financial Institutions & Business Laws",
            topics: ["RBI, Commercial Banks, NBFCs, Insurance & Financial Sector Reforms", "Contract Act, Sale of Goods, Negotiable Instruments, Companies Act, GST & Consumer/Competition Law"],
          },
        ],
      },
    ],
  },
  {
    code: "09",
    slug: "ugc-net-subject-09-education",
    name: "Education",
    papers: [
      {
        name: "Foundations, Learner, Research & Pedagogy",
        description: "Philosophical/sociological/psychological bases, educational research, and pedagogy.",
        units: [
          {
            title: "Philosophical, Sociological & Psychological Foundations",
            topics: ["Indian & Western Educational Philosophies, Socialization, Equity & Inclusion", "Learning Theories, Motivation, Intelligence, Creativity, Mental Health & Guidance"],
          },
          {
            title: "Educational Research & Pedagogy",
            topics: ["Qualitative/Quantitative Research, Sampling, Tools, Descriptive/Inferential Statistics", "Pedagogy, Andragogy, Instructional Design & Assessment"],
          },
        ],
      },
      {
        name: "Curriculum, Teacher Education, ICT & Management",
        description: "Curriculum studies, teacher preparation, educational technology, and educational leadership.",
        units: [
          {
            title: "Curriculum Studies & Teacher Education",
            topics: ["Curriculum Models, Transaction, Evaluation, Pre-service/In-service Teacher Education & NCTE/NEP"],
          },
          {
            title: "Educational Technology & Educational Management",
            topics: ["ICT, E-Learning, MOOCs, Open Education & Educational Planning/Leadership/Finance"],
          },
        ],
      },
    ],
  },
  {
    code: "10",
    slug: "ugc-net-subject-10-social-work",
    name: "Social Work",
    papers: [
      {
        name: "Social Work Profession, Human Behavior & Methods",
        description: "History and values of social work, human development, and primary/secondary methods.",
        units: [
          {
            title: "Nature, Ideology & Human Behavior",
            topics: ["Evolution of Social Work, Ethics, Human Rights & Lifespan Development/Psychopathology"],
          },
          {
            title: "Social Work Methods & Social Research",
            topics: ["Social Case Work, Group Work, Community Organization, Social Action, Social Welfare Administration & Research"],
          },
        ],
      },
      {
        name: "Social Policy, Law & Fields of Practice",
        description: "Welfare policies, legislation, and practice settings across social work.",
        units: [
          {
            title: "Social Policy & Social Legislation",
            topics: ["Constitutional Provisions, Social Policies & Protective/Social Security Laws"],
          },
          {
            title: "Specialized Fields of Social Work",
            topics: ["Family/Child/Youth, Medical/Psychiatric, Correctional, Rural/Urban, Labour/Industrial & Disaster Management"],
          },
        ],
      },
    ],
  },
  {
    code: "11",
    slug: "ugc-net-subject-11-defence-strategic-studies",
    name: "Defence and Strategic Studies",
    papers: [
      {
        name: "Strategic Thought, Warfare & National Security",
        description: "Evolution of strategic theory, forms of warfare, and national security frameworks.",
        units: [
          {
            title: "Strategic Thought & Evolution of Warfare",
            topics: ["Kautilya, Sun Tzu, Clausewitz, Jomini, Mahan, Douhet & Modern Strategic Thinkers", "Conventional, Asymmetric, Cyber, Space & Hybrid Warfare"],
          },
          {
            title: "National Security & Defence Management",
            topics: ["National Power, Threat Assessment, Civil-Military Relations, Defence Economics & Force Planning"],
          },
        ],
      },
      {
        name: "India's Security & International Security",
        description: "Regional security dynamics, arms control, peace processes, and global strategic affairs.",
        units: [
          {
            title: "India's Security Environment",
            topics: ["Border Management, Maritime Security, Internal Security, Counter-Terrorism & Defence Modernization"],
          },
          {
            title: "International Security, Arms Control & Conflict Resolution",
            topics: ["Non-Proliferation, Disarmament, UN Peacekeeping, Diplomacy & Conflict Resolution"],
          },
        ],
      },
    ],
  },
  {
    code: "12",
    slug: "ugc-net-subject-12-home-science",
    name: "Home Science",
    papers: [
      {
        name: "Food, Nutrition, Textiles & Human Development",
        description: "Nutritional science, textile/apparel studies, and human development across the lifespan.",
        units: [
          {
            title: "Food Science & Nutrition",
            topics: ["Food Chemistry, Food Microbiology/Safety, Clinical/Therapeutic Nutrition, Community Nutrition & Public Health"],
          },
          {
            title: "Textiles, Apparel & Human Development",
            topics: ["Textile Fibers, Yarns, Dyeing/Printing, Apparel Construction, Child/Adolescent/Adult Development & Family Studies"],
          },
        ],
      },
      {
        name: "Resource Management & Extension Education",
        description: "Family resource utilization, interior/ergonomic design, and extension communication.",
        units: [
          {
            title: "Resource Management & Consumer Studies",
            topics: ["Time/Energy/Money Management, Ergonomics, Housing/Space Design & Consumer Protection"],
          },
          {
            title: "Extension Education & Communication",
            topics: ["Extension Methods, Program Planning, Participatory Communication & Research Methods"],
          },
        ],
      },
    ],
  },
  {
    code: "14",
    slug: "ugc-net-subject-14-public-administration",
    name: "Public Administration",
    papers: [
      {
        name: "Administrative Theory, Governance & Public Policy",
        description: "Core theories of administration, governance paradigms, and policy cycle.",
        units: [
          {
            title: "Administrative Theory & Organizational Behavior",
            topics: ["Classical, Scientific, Bureaucratic, Human Relations, Decision-Making, Motivation, Leadership & New Public Management"],
          },
          {
            title: "Public Policy & Governance",
            topics: ["Policy Formulation, Implementation, Monitoring/Evaluation, Good Governance, Accountability, Ethics & E-Governance"],
          },
        ],
      },
      {
        name: "Indian Administration & Development Management",
        description: "Union, state, financial, personnel, and local administration in India.",
        units: [
          {
            title: "Union, State, Personnel & Financial Administration",
            topics: ["Cabinet, Ministries, Civil Services, Recruitment/Training, Budget, Audit, Parliamentary Committees & Centre-State Relations"],
          },
          {
            title: "Local Governance & Social Welfare Administration",
            topics: ["73rd & 74th Amendments, Panchayati Raj, Municipal Governance, Citizen Grievance Redressal & Welfare Programs"],
          },
        ],
      },
    ],
  },
  {
    code: "15",
    slug: "ugc-net-subject-15-population-studies",
    name: "Population Studies",
    papers: [
      {
        name: "Demographic Concepts, Theories & Components",
        description: "Population theories, fertility, mortality, nuptiality, and migration.",
        units: [
          {
            title: "Population Theories & Demographic Transition",
            topics: ["Malthusian, Optimum, Marxian, Sociological/Economic Theories & Demographic Transition Models"],
          },
          {
            title: "Fertility, Mortality, Nuptiality & Migration",
            topics: ["Fertility Determinants, Mortality/Life Tables, Marriage/Family Dynamics & Internal/International Migration"],
          },
        ],
      },
      {
        name: "Demographic Methods, Health & Population Policy",
        description: "Demographic techniques, population projections, reproductive health, and policy.",
        units: [
          {
            title: "Demographic Techniques & Data Sources",
            topics: ["Census, Vital Registration, Surveys, Standardization, Life Tables, Projections & Indirect Estimation"],
          },
          {
            title: "Population, Health, Environment & Policy",
            topics: ["Age-Sex Structure, Demographic Dividend, Urbanization, Reproductive/Child Health, Environment & Population Policies"],
          },
        ],
      },
    ],
  },
  {
    code: "16",
    slug: "ugc-net-subject-16-music",
    name: "Music",
    papers: [
      {
        name: "History, Theory & Aesthetics of Music",
        description: "Historical evolution, musicological grammar, notation, and aesthetic principles.",
        units: [
          {
            title: "Historical Evolution & Musicological Theory",
            topics: ["Vedic to Modern Period, Raga/Tala Classification, Shruti-Swara-Gram-Murchhana, Melakarta/That & Notation Systems"],
          },
          {
            title: "Aesthetics, Composers & Traditions",
            topics: ["Rasa Theory, Music Aesthetics, Composers, Gharanas & Hindustani/Carnatic/Folk Traditions"],
          },
        ],
      },
      {
        name: "Applied Performance & Musical Forms",
        description: "Compositional forms, improvisation, accompaniment, and comparative study.",
        units: [
          {
            title: "Forms, Compositions & Improvisation",
            topics: ["Dhrupad, Dhamar, Khayal, Tarana, Thumri/Dadra, Kriti/Kirtanam, Ragam-Tanam-Pallavi & Improvisational Techniques"],
          },
          {
            title: "Applied Analysis & Research",
            topics: ["Raga/Tala Analysis, Tuning/Acoustics & Research Methodology in Music"],
          },
        ],
      },
    ],
  },
  {
    code: "17",
    slug: "ugc-net-subject-17-management",
    name: "Management",
    papers: [
      {
        name: "Management Functions, OB, Economics, Finance & Marketing",
        description: "Core management disciplines across people, economics, finance, and markets.",
        units: [
          {
            title: "Management, OB & Managerial Economics",
            topics: ["Planning, Organizing, Controlling, Personality, Perception, Motivation, Group/Team Dynamics, Leadership & Managerial Economics"],
          },
          {
            title: "Financial Management & Marketing Management",
            topics: ["Capital Budgeting, Capital Structure, Dividend Policy, Working Capital, Market Segmentation, Branding, Pricing & Integrated Marketing"],
          },
        ],
      },
      {
        name: "HRM, Operations, Quantitative Methods & Strategy",
        description: "Human resources, supply/operations, quantitative decision tools, and strategic management.",
        units: [
          {
            title: "HRM, Operations & Quantitative Methods",
            topics: ["HR Planning, Recruitment, Appraisal, Training, Industrial Relations, Operations/Supply Chain, LPP, Queuing & Decision Theory"],
          },
          {
            title: "Strategic Management & Entrepreneurship",
            topics: ["Strategy Formulation/Implementation, Competitive Advantage, Corporate Governance, Business Ethics & Entrepreneurship"],
          },
        ],
      },
    ],
  },
  {
    code: "20",
    slug: "ugc-net-subject-20-hindi",
    name: "Hindi",
    papers: [
      {
        name: "हिंदी भाषा और साहित्य का इतिहास",
        description: "हिंदी भाषा का विकास, बोलियाँ, देवनागरी लिपि तथा आदिकाल से आधुनिक काल तक साहित्य का इतिहास।",
        units: [
          {
            title: "हिंदी भाषा और उसका विकास",
            topics: ["हिंदी की ऐतिहासिक पृष्ठभूमि, प्राचीन/मध्यकालीन/आधुनिक भारतीय आर्य भाषाएँ, बोलियाँ, राजभाषा/संपर्क भाषा और देवनागरी लिपि"],
          },
          {
            title: "हिंदी साहित्य का इतिहास",
            topics: ["आदिकाल, भक्तिकाल (निर्गुण एवं सगुण), रीतिकाल और आधुनिक काल (भारतेंदु, द्विवेदी, छायावाद, प्रगतिवाद, प्रयोगवाद, नई कविता एवं समकालीन साहित्य)"],
          },
        ],
      },
      {
        name: "काव्यशास्त्र, वैचारिक पृष्ठभूमि और हिंदी की गद्य विधाएँ",
        description: "भारतीय एवं पाश्चात्य काव्यशास्त्र, वैचारिक विमर्श तथा उपन्यास, कहानी, नाटक, निबंध व आलोचना।",
        units: [
          {
            title: "काव्यशास्त्र और वैचारिक पृष्ठभूमि",
            topics: ["रस, छंद, अलंकार, शब्द शक्ति, काव्य गुण/दोष, अरस्तू, प्लेटो, वर्ड्सवर्थ, कॉलरिज, टी. एस. इलियट, आई. ए. रिचर्ड्स एवं नई समीक्षा"],
          },
          {
            title: "गद्य साहित्य की विधाएँ",
            topics: ["हिंदी उपन्यास, कहानी, नाटक, निबंध, आलोचना और अन्य गद्य विधाएँ (रेखाचित्र, संस्मरण, यात्रा वृत्तांत, आत्मकथा, जीवनी, रिपोर्ताज)"],
          },
        ],
      },
    ],
  },
  {
    code: "23",
    slug: "ugc-net-subject-23-odia",
    name: "Oriya",
    papers: [
      {
        name: "History of Odia Literature & Odia Linguistics",
        description: "Chronological development of Odia literature and structure of the Odia language.",
        units: [
          {
            title: "History of Odia Literature",
            topics: ["Charyagiti & Sarala Das, Panchasakha, Upendra Bhanja & Riti Yuga, Fakir Mohan/Gangadhar/Radhanath, Satyabadi, Pragativadi & Post-Independence Odia Literature"],
          },
          {
            title: "Odia Linguistics & Grammar",
            topics: ["Origin & Evolution of Odia Language, Phonology, Morphology, Syntax, Semantics & Odia Grammar"],
          },
        ],
      },
      {
        name: "Literary Forms, Criticism & Folklore",
        description: "Poetry, fiction, drama, essay, poetics/criticism, and Odisha folklore.",
        units: [
          {
            title: "Poetry, Prose, Drama & Folklore",
            topics: ["Odia Kavita, Upanyasa, Galpa, Nataka, Prabandha, Atmajivani & Odisha Folk Literature/Culture"],
          },
          {
            title: "Poetics & Literary Criticism",
            topics: ["Sanskrit Poetics, Western Literary Criticism & Modern Odia Literary Criticism"],
          },
        ],
      },
    ],
  },
  {
    code: "25",
    slug: "ugc-net-subject-25-sanskrit",
    name: "Sanskrit",
    papers: [
      {
        name: "Vedic Literature, Vyakarana, Linguistics & Darshana",
        description: "Vedic texts, Sanskrit grammar/linguistics, and classical Indian philosophical schools.",
        units: [
          {
            title: "Vedic Literature, Vyakarana & Linguistics",
            topics: ["Samhitas, Brahmanas, Aranyakas, Upanishads, Vedangas, Panini Grammar, Karaka, Samasa & Indo-European/Sanskrit Linguistics"],
          },
          {
            title: "Indian Philosophy (Darshana)",
            topics: ["Nyaya, Vaisheshika, Samkhya, Yoga, Purva Mimamsa, Advaita/Vishishtadvaita/Dvaita Vedanta, Charvaka, Bauddha & Jaina Darshana"],
          },
        ],
      },
      {
        name: "Kavya, Nataka, Alamkara Shastra & Arthashastra",
        description: "Classical Sanskrit poetry, prose, drama, poetics, and polity/treatises.",
        units: [
          {
            title: "Sanskrit Kavya, Gadya & Nataka",
            topics: ["Mahakavyas, Khandakavyas, Katha/Akhyayika, Nataka & Rupaka Traditions"],
          },
          {
            title: "Alamkara Shastra & Allied Texts",
            topics: ["Rasa, Alamkara, Riti, Dhvani, Vakrokti, Auchitya, Natyashastra & Arthashastra/Dharmashastra"],
          },
        ],
      },
    ],
  },
  {
    code: "30",
    slug: "ugc-net-subject-30-english",
    name: "English",
    papers: [
      {
        name: "Literary History, Genres & World Literatures in English",
        description: "Chronological English literary periods, genres, and global anglophone literatures.",
        units: [
          {
            title: "British & World Literatures in English",
            topics: ["Old/Middle English, Renaissance, Neoclassical, Romantic, Victorian, Modern & Postmodern Literature", "American Literature, Indian English Literature, Commonwealth/Postcolonial Literatures, Drama, Fiction & Poetry"],
          },
          {
            title: "Cultural Studies & Non-Fictional Prose",
            topics: ["Essays, Biography/Autobiography, Travel Writing, Popular Culture & Cultural Studies"],
          },
        ],
      },
      {
        name: "Literary Criticism, Theory & Research Methods",
        description: "Critical traditions, contemporary theory, language/linguistics, and research methodology.",
        units: [
          {
            title: "Literary Criticism & Contemporary Theory",
            topics: ["Classical to Modern Criticism, Structuralism, Post-structuralism, Marxism, Feminism, Psychoanalysis, Ecocriticism & Postcolonial Theory"],
          },
          {
            title: "English Language, Linguistics & Research",
            topics: ["History of English Language, Phonetics/Phonology, Syntax, Pragmatics, Stylistics & Research Methodology"],
          },
        ],
      },
    ],
  },
  {
    code: "46",
    slug: "ugc-net-subject-46-adult-education",
    name: "Adult Education / Continuing Education / Andragogy",
    papers: [
      {
        name: "Andragogy, Lifelong Learning & Literacy",
        description: "Adult learning theory, literacy programs, and lifelong/continuing education.",
        units: [
          {
            title: "Principles of Andragogy & Lifelong Learning",
            topics: ["Adult Learning Theories, Self-Directed Learning, Lifelong Education, Continuing Education & Extension"],
          },
          {
            title: "Literacy & Community Education",
            topics: ["Functional Literacy, Post-Literacy, Neo-Literates, Digital Literacy & Community Empowerment"],
          },
        ],
      },
      {
        name: "Curriculum, Management, Research & Policy",
        description: "Program design, training/skill development, evaluation, and policy frameworks.",
        units: [
          {
            title: "Program Planning, Skill Development & Evaluation",
            topics: ["Need Assessment, Curriculum Development, Participatory Methods, Vocational/Skill Training & Monitoring/Evaluation"],
          },
          {
            title: "Policy, Institutions & Research",
            topics: ["National & International Adult/Lifelong Learning Policies, Institutions & Research Methodology"],
          },
        ],
      },
    ],
  },
  {
    code: "47",
    slug: "ugc-net-subject-47-physical-education",
    name: "Physical Education",
    papers: [
      {
        name: "Anatomy, Physiology, Biomechanics & Training",
        description: "Human movement sciences, physiological adaptations, and sports training principles.",
        units: [
          {
            title: "Anatomy, Physiology & Kinesiology/Biomechanics",
            topics: ["Musculoskeletal/Cardiorespiratory/Nervous Systems, Exercise Physiology, Energy Systems, Levers, Motion & Biomechanical Principles"],
          },
          {
            title: "Principles of Sports Training",
            topics: ["Strength, Speed, Endurance, Flexibility, Coordinative Abilities, Periodization & Load Adaptation"],
          },
        ],
      },
      {
        name: "Psychology, Management, Health & Research",
        description: "Sports psychology, administration, health/fitness testing, and research methods.",
        units: [
          {
            title: "Sports Psychology, Health & Yoga",
            topics: ["Motivation, Anxiety, Attention, Aggression, Group Cohesion, Health Education, Nutrition, Rehabilitation & Yoga"],
          },
          {
            title: "Sports Management, Test/Measurement & Research",
            topics: ["Organization/Administration, Facility/Event Management, Fitness/Skill Tests, Statistics & Research Methods"],
          },
        ],
      },
    ],
  },
  {
    code: "55",
    slug: "ugc-net-subject-55-labour-welfare-hrm",
    name: "Labour Welfare / Personnel Management / Industrial Relations / HRM",
    papers: [
      {
        name: "HRM, Organizational Behavior & Labour Economics",
        description: "People management systems, organizational behavior, and labour market economics.",
        units: [
          {
            title: "Human Resource Management & OB",
            topics: ["HRP, Recruitment/Selection, Learning/Development, Performance Management, Compensation, Career Planning, Motivation, Leadership & Change"],
          },
          {
            title: "Labour Economics & Labour Welfare",
            topics: ["Labour Markets, Wages, Employment/Unemployment, Productivity, Statutory/Non-Statutory Welfare & Social Security"],
          },
        ],
      },
      {
        name: "Industrial Relations & Labour Legislation",
        description: "Trade unions, collective bargaining, dispute resolution, and labour laws.",
        units: [
          {
            title: "Industrial Relations & Trade Unions",
            topics: ["IR Perspectives, Trade Unionism, Collective Bargaining, Workers' Participation, Discipline & Grievance Handling"],
          },
          {
            title: "Labour Laws & Social Security Frameworks",
            topics: ["Wage, Industrial Relations, Social Security & Occupational Safety/Working Conditions Frameworks"],
          },
        ],
      },
    ],
  },
  {
    code: "58",
    slug: "ugc-net-subject-58-law",
    name: "Law",
    pdfUrl: "https://ugcnetonline.in/NTA_All_R_Syllabus/58/Law_English.pdf",
    papers: [
      {
        name: "Constitutional Law, Administrative Law, Jurisprudence & PIL",
        description: "Constitutional principles, administrative law, legal theory, and public international law.",
        units: [
          {
            title: "Constitutional & Administrative Law",
            topics: ["Preamble, Fundamental Rights/Duties, DPSP, Union/State Executive/Legislature, Judiciary, Federalism, Emergency & Administrative Law/Judicial Review"],
          },
          {
            title: "Jurisprudence & Public International Law",
            topics: ["Schools of Jurisprudence, Rights, Persons, Property, Possession, Sources/Subjects of International Law, UN, Treaties & Human Rights"],
          },
        ],
      },
      {
        name: "Criminal, Commercial, Family, Environmental & IPR Laws",
        description: "Substantive/procedural laws, contracts/corporate law, family law, environment, and IPR.",
        units: [
          {
            title: "Law of Crimes, Torts & Contracts/Commercial Law",
            topics: ["Penal/Criminal Justice Principles, Law of Torts & Consumer Protection, Law of Contracts, Sale of Goods, Partnership, Negotiable Instruments & Company Law"],
          },
          {
            title: "Family Law, Environment, Human Rights & IPR",
            topics: ["Personal Laws (Marriage, Divorce, Maintenance, Adoption, Succession), Environmental Law, Protection of Human Rights & Intellectual Property Rights"],
          },
        ],
      },
    ],
  },
  {
    code: "59",
    slug: "ugc-net-subject-59-library-information-science",
    name: "Library and Information Science",
    papers: [
      {
        name: "Information Society, Sources, Organization & Retrieval",
        description: "Information systems, reference/information sources, knowledge organization, and retrieval.",
        units: [
          {
            title: "Information Universe & Information Sources",
            topics: ["Data/Information/Knowledge, Information Transfer Cycle, Library Legislation/Associations, Primary/Secondary/Tertiary Sources & Electronic Resources"],
          },
          {
            title: "Knowledge Organization & Information Retrieval",
            topics: ["Classification Schemes (DDC, UDC, CC), Cataloging/Metadata (AACR2, RDA, MARC21, Dublin Core), Indexing, Abstracting & Information Retrieval"],
          },
        ],
      },
      {
        name: "Library Management, ICT & Research Methodology",
        description: "Administration, digital libraries, library automation/ICT, and research methods.",
        units: [
          {
            title: "Management & ICT in Libraries",
            topics: ["Library Operations, HRM, Financial Management, TQM, Library Automation, Digital Libraries, Repositories, Networking & Web Technologies"],
          },
          {
            title: "Research Methodology & Academic Publishing",
            topics: ["Research Design, Data Analysis, Bibliometrics/Scientometrics, Open Access & Research Ethics"],
          },
        ],
      },
    ],
  },
  {
    code: "63",
    slug: "ugc-net-subject-63-mass-communication-journalism",
    name: "Mass Communication and Journalism",
    papers: [
      {
        name: "Communication Theories, Reporting, Editing & Media Laws",
        description: "Communication models, journalism craft, media history, and legal/ethical standards.",
        units: [
          {
            title: "Communication Models, Theories & Media History",
            topics: ["Intrapersonal to Mass Communication, Normative/Sociological/Effects Theories, Indian Media Evolution & Development Communication"],
          },
          {
            title: "Reporting, Editing, Media Law & Ethics",
            topics: ["News Gathering, Interviewing, Beat/Investigative/Feature Writing, Editing, Headline/Layout, Press/Broadcast Laws & Media Ethics"],
          },
        ],
      },
      {
        name: "Advertising, PR, Digital Media & Media Research",
        description: "Brand communication, public relations, new media ecosystems, and media research.",
        units: [
          {
            title: "Advertising, Public Relations & New Media",
            topics: ["Advertising Strategy, Media Planning, Campaign Execution, Corporate/Public Relations, Digital Journalism, Social Media & OTT/AI in Media"],
          },
          {
            title: "Media Management & Research",
            topics: ["Media Economics, Ownership, Audience Metrics, Content/Survey/Experimental Research & Data Interpretation"],
          },
        ],
      },
    ],
  },
  {
    code: "74",
    slug: "ugc-net-subject-74-women-studies",
    name: "Women Studies",
    papers: [
      {
        name: "Gender Concepts, Feminist Theories & Women's Movements",
        description: "Foundations of women's studies, feminist thought, and historical/contemporary movements.",
        units: [
          {
            title: "Gender Concepts & Feminist Theories",
            topics: ["Sex vs. Gender, Patriarchy, Intersectionality, Liberal/Radical/Marxist-Socialist/Black/Dalit/Postmodern Feminisms"],
          },
          {
            title: "Women's Movements & Legal Framework",
            topics: ["Social Reform & Freedom Struggle, Post-Independence Movements, Constitutional Guarantees & Laws Protecting Women"],
          },
        ],
      },
      {
        name: "Women in Economy, Health, Polity & Research",
        description: "Livelihoods, health/nutrition, political representation, and gender-sensitive research.",
        units: [
          {
            title: "Women, Work, Health & Empowerment",
            topics: ["Formal/Informal Labour, Unpaid Care Work, Reproductive/Mental Health, Education, Media Representation & Welfare Schemes"],
          },
          {
            title: "Political Participation & Feminist Methodology",
            topics: ["Panchayati Raj, Leadership, Gender Budgeting, SDGs & Feminist/Gender-Sensitive Research Methods"],
          },
        ],
      },
    ],
  },
  {
    code: "80",
    slug: "ugc-net-subject-80-geography",
    name: "Geography",
    papers: [
      {
        name: "Geomorphology, Climatology, Oceanography, Biogeography & Cartography",
        description: "Physical earth systems, environmental geography, and cartographic/spatial techniques.",
        units: [
          {
            title: "Physical & Environmental Geography",
            topics: ["Geomorphology, Climatology, Oceanography, Biogeography & Environmental Geography"],
          },
          {
            title: "Geographical Techniques & Spatial Analysis",
            topics: ["Maps, Projections, Statistical/Cartographic Methods, Remote Sensing, GIS & GNSS"],
          },
        ],
      },
      {
        name: "Human, Economic, Regional Geography & Geography of India",
        description: "Spatial organization of society, economy, regional planning, and Indian geography.",
        units: [
          {
            title: "Human, Economic, Settlement & Regional Geography",
            topics: ["Population/Settlement Geography, Cultural/Social/Political Geography, Economic/Agricultural/Industrial Geography & Regional Planning"],
          },
          {
            title: "Geographical Thought & Geography of India",
            topics: ["Evolution of Geographical Thought, Physiography, Drainage, Climate, Soils, Resources, Agriculture, Industries, Transport & Regional Issues of India"],
          },
        ],
      },
    ],
  },
  {
    code: "82",
    slug: "ugc-net-subject-82-forensic-science",
    name: "Forensic Science",
    papers: [
      {
        name: "Forensic Investigation, Biology, Serology & Chemistry",
        description: "Crime scene procedures, biological/DNA evidence, and chemical/toxicological analysis.",
        units: [
          {
            title: "Crime Scene & Forensic Biology/Serology",
            topics: ["Crime Scene Search/Documentation/Chain of Custody, Hair/Fibers, Blood/Body Fluids, Serology, Wildlife Forensics & Forensic DNA Profiling"],
          },
          {
            title: "Forensic Chemistry & Toxicology",
            topics: ["Petroleum Products, Explosives, Arson Residue, Narcotics/Psychotropic Substances, Alcohol & Poisons/Toxicology"],
          },
        ],
      },
      {
        name: "Forensic Physics, Ballistics, Documents & Cyber Forensics",
        description: "Physical trace analysis, firearms/ballistics, document examination, and digital forensics.",
        units: [
          {
            title: "Forensic Physics, Ballistics & Fingerprints",
            topics: ["Glass, Soil, Tool Marks, Tyre/Footwear Impressions, Internal/External/Terminal Ballistics, Firearms & Fingerprint Classification/Development"],
          },
          {
            title: "Questioned Documents, Digital Forensics & Jurisprudence",
            topics: ["Handwriting, Signatures, Ink/Paper Analysis, Security Features, Computer/Mobile/Network Forensics, Forensic Medicine & Court Testimony"],
          },
        ],
      },
    ],
  },
  {
    code: "87",
    slug: "ugc-net-subject-87-computer-science-applications",
    name: "Computer Science and Applications",
    papers: [
      {
        name: "Discrete Structures, Algorithms, Theory, OS, DBMS & Networks",
        description: "Mathematical foundations, algorithms, computation theory, systems, databases, and networking.",
        units: [
          {
            title: "Discrete Maths, Algorithms, TOC, Compilers & COA",
            topics: ["Logic, Sets, Graphs, Combinatorics, Asymptotic Analysis, Sorting/Searching, Graph/DP Algorithms, Automata/Formal Languages, Parsing, Code Generation & CPU/Memory Architecture"],
          },
          {
            title: "Operating Systems, DBMS, Software Engg & Networks",
            topics: ["Processes, Threads, Scheduling, Deadlocks, Memory/File Systems, ER/Relational Model, SQL, Normalization, Transactions, SDLC/Testing, OSI/TCP-IP, Routing & Network Security"],
          },
        ],
      },
      {
        name: "AI, Machine Learning, Graphics, Web & Cloud Computing",
        description: "Artificial intelligence, machine learning, data mining, web technologies, and distributed systems.",
        units: [
          {
            title: "Artificial Intelligence & Machine Learning",
            topics: ["Search, Knowledge Representation, Logic/Reasoning, Planning, Supervised/Unsupervised Learning, Neural Networks & Data Mining/Warehousing"],
          },
          {
            title: "Computer Graphics, Web & Cloud/Distributed Systems",
            topics: ["2D/3D Transformations, Clipping/Rendering, HTML/CSS/JS/Web APIs, Cloud Service Models, Virtualization & Distributed Computing"],
          },
        ],
      },
    ],
  },
  {
    code: "88",
    slug: "ugc-net-subject-88-electronic-science",
    name: "Electronic Science",
    papers: [
      {
        name: "Devices, Circuits, Signals, Electromagnetics & Microprocessors",
        description: "Solid-state devices, analog/digital circuits, signal processing, EM fields, and processors.",
        units: [
          {
            title: "Electronic Devices, Circuits & Microprocessors",
            topics: ["Semiconductor Physics, Diodes, BJT, FET/MOSFET, Amplifiers, Op-Amps, Oscillators, Combinational/Sequential Logic, 8085/8086/Microcontrollers & Embedded Systems"],
          },
          {
            title: "Signals, Systems & Electromagnetics",
            topics: ["Continuous/Discrete Signals, LTI Systems, Fourier/Laplace/Z-Transforms, Digital Filters, Maxwell's Equations, Transmission Lines, Waveguides & Antennas"],
          },
        ],
      },
      {
        name: "Communication Systems, Control & Instrumentation",
        description: "Analog/digital communications, control engineering, and electronic instrumentation.",
        units: [
          {
            title: "Analog & Digital Communication",
            topics: ["AM/FM, Sampling, PCM/DM, ASK/PSK/FSK, Information Theory, Error Control Coding, Optical/Satellite & Wireless/Mobile Communications"],
          },
          {
            title: "Control Systems & Measurements/Instrumentation",
            topics: ["Transfer Functions, Block Diagrams, Root Locus, Bode Plots, Stability, Transducers, Bridges, Oscilloscopes & Electronic Instruments"],
          },
        ],
      },
    ],
  },
  {
    code: "89",
    slug: "ugc-net-subject-89-environmental-sciences",
    name: "Environmental Sciences",
    papers: [
      {
        name: "Fundamentals, Earth/Atmospheric Processes & Environmental Chemistry",
        description: "Environmental principles, earth/climate systems, and chemical behavior in the environment.",
        units: [
          {
            title: "Environmental Fundamentals & Earth/Atmospheric Systems",
            topics: ["Environmental Principles, Ecology, Biodiversity, Biogeochemical Cycles, Earth Structure, Meteorology, Atmospheric Layers & Climate Systems"],
          },
          {
            title: "Environmental Chemistry & Environmental Biology",
            topics: ["Air/Water/Soil Chemistry, Toxic Chemicals, Stoichiometry, Microbiology, Bioremediation, Toxicology & Ecosystem Dynamics"],
          },
        ],
      },
      {
        name: "Pollution, Energy, EIA, Waste & Environmental Legislation",
        description: "Pollution control, energy resources, impact assessment, waste management, and laws.",
        units: [
          {
            title: "Environmental Pollution, Energy & Waste Management",
            topics: ["Air/Water/Soil/Noise/Thermal/Radiation Pollution, Conventional & Renewable Energy, Solid/Hazardous/E-Waste Treatment & Disposal"],
          },
          {
            title: "Environmental Impact Assessment, Economics & Laws",
            topics: ["EIA Process & Methods, Environmental Valuation, Sustainable Development, Environment Protection/Air/Water/Wildlife/Forest Acts & International Agreements"],
          },
        ],
      },
    ],
  },
  {
    code: "90",
    slug: "ugc-net-subject-90-politics-ir",
    name: "Politics including International Relations / International Studies",
    papers: [
      {
        name: "Political Theory, IR Theory & Global Governance",
        description: "Political concepts, international relations theories, and global institutions.",
        units: [
          {
            title: "Political & International Relations Theory",
            topics: ["Sovereignty, State, Power, Justice, Classical/Neo-Realism, Liberalism/Neo-Liberalism, English School, Constructivism, Marxism & Critical IR"],
          },
          {
            title: "International Organizations & Global Issues",
            topics: ["UN System, Global Economic/Financial Governance, Regionalism, Climate/Migration, Human Rights & Non-Traditional Security"],
          },
        ],
      },
      {
        name: "Foreign Policy, Area Studies & Strategic Affairs",
        description: "Major powers, regional/area studies, conflict/diplomacy, and Indian foreign policy.",
        units: [
          {
            title: "Indian Foreign Policy & Neighbourhood",
            topics: ["Evolution & Principles of Indian Foreign Policy, South Asia, Neighbourhood First, Act East & Strategic Partnerships"],
          },
          {
            title: "Area Studies & Security Dynamics",
            topics: ["Indo-Pacific, West Asia, Eurasia, Africa, Americas, Diplomacy, Arms Control & Conflict Resolution"],
          },
        ],
      },
    ],
  },
  {
    code: "92",
    slug: "ugc-net-subject-92-human-rights-duties",
    name: "Human Rights and Duties",
    papers: [
      {
        name: "Conceptual Foundations, International Law & Fundamental Duties",
        description: "Philosophical roots, international instruments, and rights-duties balance.",
        units: [
          {
            title: "Philosophical & Historical Foundations",
            topics: ["Evolution of Human Rights, Natural Rights, Generations of Rights, Cultural Relativism vs. Universality & Fundamental Duties"],
          },
          {
            title: "International Human Rights Instruments & Mechanisms",
            topics: ["UDHR, ICCPR, ICESCR, UN Human Rights Council, Treaty Bodies, Geneva Conventions & Refugee/International Humanitarian Law"],
          },
        ],
      },
      {
        name: "Indian Constitutional Framework, Commissions & Vulnerable Groups",
        description: "Constitutional remedies, statutory commissions, and protection of marginalized groups.",
        units: [
          {
            title: "Constitutional Safeguards & Enforcement",
            topics: ["Fundamental Rights, DPSP, Judicial Activism, PIL, NHRC, State Human Rights Commissions & Legal Aid"],
          },
          {
            title: "Rights of Vulnerable & Marginalized Groups",
            topics: ["Women, Children, Scheduled Castes, Scheduled Tribes, Minorities, Persons with Disabilities, Senior Citizens, Workers & Indigenous Peoples"],
          },
        ],
      },
    ],
  },
  {
    code: "93",
    slug: "ugc-net-subject-93-tourism-administration-management",
    name: "Tourism Administration and Management",
    papers: [
      {
        name: "Tourism Concepts, Geography, Heritage & Hospitality",
        description: "Tourism systems, destination geography, cultural/natural heritage, and hospitality.",
        units: [
          {
            title: "Tourism Concepts, Geography & Heritage Resources",
            topics: ["Tourism Demand/Supply, Typologies, Tourist Behavior, Destination Geography, World/Indian Heritage Sites, Monuments, Fairs/Festivals, Wildlife & Eco-Tourism"],
          },
          {
            title: "Hospitality & Travel Trade Operations",
            topics: ["Hotel/Resort Operations, Front Office, Housekeeping, Food & Beverage, Tour Operations, Itinerary Planning, Ticketing & Transport"],
          },
        ],
      },
      {
        name: "Tourism Marketing, Policy, Planning & Sustainability",
        description: "Destination marketing, tourism policy/governance, planning, and sustainable tourism.",
        units: [
          {
            title: "Tourism Marketing, Economics & Law",
            topics: ["Tourism Marketing Mix, Destination Branding, Digital Marketing, Tourism Multiplier/Forex Impact, Travel/Aviation/Hospitality Laws & Ethics"],
          },
          {
            title: "Tourism Planning, Policy & Sustainable Development",
            topics: ["Tourism Policy Frameworks, Carrying Capacity, Community-Based Tourism, Responsible/Sustainable Tourism & Crisis Management"],
          },
        ],
      },
    ],
  },
  {
    code: "95",
    slug: "ugc-net-subject-95-santali",
    name: "Santali",
    papers: [
      {
        name: "Santali Language, Ol Chiki Script & Linguistics",
        description: "Phonology, morphology, syntax, grammar, and Ol Chiki script heritage of Santali.",
        units: [
          {
            title: "Santali Linguistics & Grammar",
            topics: ["Austroasiatic/Munda Language Family, Phonetics/Phonology, Morphology, Case/Tense/Aspect, Syntax, Semantics & Lexicography"],
          },
          {
            title: "Ol Chiki Script & Literary Heritage",
            topics: ["Origin & Standardization of Ol Chiki Script, Orthography, Typography & Role in Preserving Santali Language"],
          },
        ],
      },
      {
        name: "Santali Folklore, Oral Traditions & Literature",
        description: "Oral narratives, traditional institutions/festivals, and Santali poetry, prose, and drama.",
        units: [
          {
            title: "Santali Folklore & Cultural Traditions",
            topics: ["Baha, Sohrae, Karam, Creation Myths (Binti), Folk Songs, Folk Tales, Proverbs, Riddles & Social/Cultural Customs"],
          },
          {
            title: "Modern Santali Literature",
            topics: ["History of Santali Literature, Poetry, Short Story, Novel, Drama, Essay & Literary Criticism"],
          },
        ],
      },
    ],
  },
  {
    code: "100",
    slug: "ugc-net-subject-100-yoga",
    name: "Yoga",
    papers: [
      {
        name: "History, Classical Yoga Texts & Applied Anatomy/Physiology",
        description: "Origins of yoga, Patanjali Yoga Sutras, Bhagavad Gita, Hatha texts, and physiological effects.",
        units: [
          {
            title: "History & Principal Yogic Texts",
            topics: ["Pre-Vedic/Vedic/Upanishadic Roots, Patanjali Yoga Sutras (Ashtanga Yoga, Chitta Vritti, Kleshas, Samadhi), Bhagavad Gita & Hatha Yoga Pradipika/Gheranda Samhita"],
          },
          {
            title: "Yogic Anatomy, Physiology & Psychology",
            topics: ["Effects of Asana, Pranayama, Mudra, Bandha & Shatkarma on Nervous, Respiratory, Cardiovascular, Endocrine & Digestive Systems and Stress/Mindfulness"],
          },
        ],
      },
      {
        name: "Yogic Practices, Therapy, Education & Research",
        description: "Teaching methodology, preventive/therapeutic yoga, lifestyle, and research methods.",
        units: [
          {
            title: "Yogic Practices & Teaching Methodology",
            topics: ["Shatkarma, Asana, Pranayama, Mudra, Bandha, Dhyana, Lesson Planning, Sequencing & Safety/Contraindications"],
          },
          {
            title: "Yoga Therapy, Wellness & Research",
            topics: ["Integrative Yoga for Lifestyle/Psychosomatic/Stress Disorders, Mental Health, Value Education & Research Methodology"],
          },
        ],
      },
    ],
  },
  {
    code: "102",
    slug: "ugc-net-subject-102-hindu-studies",
    name: "Hindu Studies",
    papers: [
      {
        name: "Vedic/Shastric Sources, Darshanas, Epics & Puranas",
        description: "Primary texts, philosophical systems, epics, Puranas, and Dharma traditions.",
        units: [
          {
            title: "Vedic Literature, Epics & Puranas",
            topics: ["Vedas, Upanishads, Vedangas, Ramayana, Mahabharata, Bhagavad Gita, Puranas & Itihasa-Purana Tradition"],
          },
          {
            title: "Darshanas, Dharma & Smriti/Agama Traditions",
            topics: ["Six Astika Darshanas, Purusharthas, Varnashrama/Dharma, Smritis, Tantras & Shaiva/Vaishnava/Shakta Agamas"],
          },
        ],
      },
      {
        name: "Art, Architecture, Rituals, Bhakti & Social Thought",
        description: "Sacred art/architecture, festivals/rituals, saint traditions, and social-cultural history.",
        units: [
          {
            title: "Temple Architecture, Iconography & Rituals",
            topics: ["Nagara, Dravida & Vesara Architecture, Iconography, Vratas, Festivals, Pilgrimage (Tirtha) & Samskaras"],
          },
          {
            title: "Bhakti/Saint Traditions & Modern Hindu Thought",
            topics: ["Alvars, Nayanars, Sant Tradition, Temple/Matha Institutions & Modern Thinkers"],
          },
        ],
      },
    ],
  },
  {
    code: "103",
    slug: "ugc-net-subject-103-indian-knowledge-system",
    name: "Indian Knowledge System",
    papers: [
      {
        name: "Philosophical, Linguistic, Literary & Textual Foundations",
        description: "Core epistemic traditions, language sciences, epics, and textual heritage of India.",
        units: [
          {
            title: "Epistemology, Darshana & Linguistics",
            topics: ["Pramanas, Indian Logic, Vyakarana, Nirukta, Shiksha, Chandas, Alamkara & Oral/Manuscript Traditions"],
          },
          {
            title: "Literature, Ethics & Statecraft",
            topics: ["Vedic/Upanishadic Heritage, Ramayana, Mahabharata, Panchatantra/Jataka, Dharma, Niti & Arthashastra"],
          },
        ],
      },
      {
        name: "Mathematics, Astronomy, Ayurveda, Architecture & Ecology",
        description: "Scientific, medical, architectural, and sustainable traditions in Indian knowledge systems.",
        units: [
          {
            title: "Mathematics, Astronomy & Natural Sciences",
            topics: ["Decimal/Place-Value System, Algebra, Trigonometry, Calculus Seeds, Aryabhata/Brahmagupta/Bhaskara, Siddhantas, Metallurgy, Chemistry & Agriculture"],
          },
          {
            title: "Ayurveda, Vastu/Architecture & Sustainability",
            topics: ["Charaka/Sushruta Samhita Principles, Dinacharya/Ritucharya, Temple/Town Planning, Water Harvesting & Ecological Ethos"],
          },
        ],
      },
    ],
  },
  {
    code: "104",
    slug: "ugc-net-subject-104-disaster-management",
    name: "Disaster Management",
    papers: [
      {
        name: "Hazard Typology, Vulnerability, Risk & Preparedness",
        description: "Natural and anthropogenic hazards, risk assessment, early warning, and mitigation.",
        units: [
          {
            title: "Hazards, Vulnerability & Risk Assessment",
            topics: ["Geological, Hydro-Meteorological, Biological, Industrial, Chemical & Cyber Hazards, Hazard Zonation, Vulnerability/Capacity & Risk Mapping"],
          },
          {
            title: "Prevention, Mitigation & Preparedness",
            topics: ["Structural & Non-Structural Mitigation, Early Warning Systems, Geospatial/Remote Sensing Tools, Community Preparedness & Mock Drills"],
          },
        ],
      },
      {
        name: "Response, Recovery, Governance & Disaster Law",
        description: "Emergency operations, rehabilitation, institutional frameworks, and disaster policy.",
        units: [
          {
            title: "Emergency Response, Relief & Build-Back-Better Recovery",
            topics: ["Incident Response System, Search/Rescue, Emergency Shelter/Health/WASH, Post-Disaster Needs Assessment & Resilient Reconstruction"],
          },
          {
            title: "Legal, Institutional & Global Frameworks",
            topics: ["Disaster Management Act, NDMA/SDMA/DDMA, NDRF, Sendai Framework, Climate Change Linkages & Research Methods"],
          },
        ],
      },
    ],
  },
  {
    code: "105",
    slug: "ugc-net-subject-105-ayurveda-biology",
    name: "Ayurveda Biology",
    papers: [
      {
        name: "Foundational Ayurveda Principles & Biological Correlations",
        description: "Classical Ayurveda concepts and modern biological/physiological perspectives.",
        units: [
          {
            title: "Panchamahabhuta, Tridosha, Prakriti & Sharira",
            topics: ["Panchamahabhuta Theory, Vata-Pitta-Kapha, Prakriti Classification, Agni, Ama, Dhatu, Mala, Srotas & Sharira Rachana/Kriya Correlations"],
          },
          {
            title: "Systems Biology, Genetics & Cellular Links",
            topics: ["Prakriti-Genomics/Phenomics Correlations, Homeostasis, Metabolism, Immunomodulation & Systems Approaches"],
          },
        ],
      },
      {
        name: "Dravyaguna, Pharmacology, Diagnostics & Research",
        description: "Medicinal plants, formulations, clinical/diagnostic concepts, and research design.",
        units: [
          {
            title: "Dravyaguna, Rasa Shastra & Bhaishajya Kalpana",
            topics: ["Rasa, Guna, Virya, Vipaka, Prabhava, Medicinal Plants/Pharmacognosy, Standardization, Quality Control & Rasayana/Pharmacology"],
          },
          {
            title: "Nidana, Swastha-Vritta & Ayurveda Research Methods",
            topics: ["Pathogenesis/Diagnostics Concepts, Preventive/Lifestyle Medicine, Clinical Trial Design, Ethnopharmacology & Evidence-Based Research"],
          },
        ],
      },
    ],
  },
];

const GENERATED_UGC_NET_SEEDS: ExamSeed[] = UGC_NET_SUBJECT_SPECS.map((spec) => ({
  id: spec.slug,
  title: `UGC NET ${spec.name} (Code ${spec.code})`,
  category: "UGC NET Subjects",
  stateCode: "ALL INDIA",
  conductingBody: "National Testing Agency (NTA)",
  description: `UGC NET syllabus for ${spec.name} (Subject Code ${spec.code}) covering core papers, units, and topics.`,
  qualification: "Master's degree or equivalent in relevant discipline",
  officialUrl: spec.pdfUrl || "https://www.ugcnetonline.in/syllabus-new.php",
  officialSyllabusPdfUrl: spec.pdfUrl,
  stages: ["Paper I — Teaching & Research Aptitude", `Paper II — ${spec.name} (Code ${spec.code})`],
  pyqTopicHint: `UGC NET ${spec.name} ${spec.papers.map((p) => p.name).join(" ")}`,
  highYieldFocus: [],
  pattern: [],
  papers: spec.papers,
}));

const SSC_EXAM_SEEDS: ExamSeed[] = [
  {
    id: "ssc-chsl",
    title: "Combined Higher Secondary Level (SSC CHSL)",
    category: "Staff Selection Commission (SSC)",
    stateCode: "ALL INDIA",
    conductingBody: "Staff Selection Commission (SSC)",
    description: "Stage-wise exam pattern, negative marking rules, and topic checklist for SSC CHSL (LDC, JSA & DEO posts) including Typing / Skill Test.",
    qualification: "12th Standard (Higher Secondary) pass from a recognized board",
    officialUrl: "https://ssc.gov.in",
    stages: ["Tier-I CBT (Qualifying — 200 Marks)", "Tier-II CBT (Merit — 360 Marks)", "Skill Test / Typing Test (Qualifying)"],
    pyqTopicHint: "SSC CHSL English Reasoning Quantitative Aptitude General Awareness",
    highYieldFocus: [
      "Tier-I (200 Marks) qualifying screening with -0.50 negative marking",
      "Tier-II (360 Marks) merit ranking across Maths, Reasoning, English & GA",
      "Qualifying Computer Knowledge & Typing Test (35 WPM English / 30 WPM Hindi)",
    ],
    pattern: [
      { paper: "Tier-I (Qualifying)", subject: "English (50), Reasoning (50), Quantitative Aptitude (50) & GA (50)", questions: 100, marks: 200, duration: "1 Hour", negative: "-0.50" },
      { paper: "Tier-II Merit", subject: "Maths (90), Reasoning (90), English (120) & General Awareness (60)", questions: 120, marks: 360, duration: "2 Hours 15 Mins", negative: "-1.00" },
      { paper: "Computer & Typing", subject: "Computer Knowledge (45 Marks) & Typing / Skill Test", questions: 15, marks: 45, duration: "15 + 15 Mins", negative: "Qualifying" },
    ],
    papers: [
      {
        name: "Tier-I & Tier-II Complete Syllabus (10+2 Standard)",
        description: "Covers English, General Intelligence, Quantitative Aptitude, General Awareness, and Computer Basics.",
        units: [
          {
            title: "Quantitative Aptitude, Reasoning, English & General Awareness",
            weightage: "Merit",
            topics: [
              "Arithmetic & Advanced Maths: Number System, Percentage, Ratio, Interest, Geometry, Trigonometry & Mensuration",
              "General Intelligence: Semantic/Figural Analogy, Classification, Number Series, Coding & Venn Diagrams",
              "English Language: Spot the Error, Sentence Improvement, Active-Passive, Narration, Cloze Test & Comprehension",
              "General Awareness & Computer Basics: History, Geography, Polity, Economy, Current Affairs & MS Office",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "ssc-mts-havaldar",
    title: "Multi-Tasking Staff & Havaldar (SSC MTS)",
    category: "Staff Selection Commission (SSC)",
    stateCode: "ALL INDIA",
    conductingBody: "Staff Selection Commission (SSC)",
    description: "Complete syllabus and single-day two-session CBT pattern for SSC MTS and Havaldar recruitment.",
    qualification: "Matriculation (10th Class) pass from a recognized board",
    officialUrl: "https://ssc.gov.in",
    stages: ["Computer Based Exam (Session I Qualifying + Session II Merit)", "PET / PST (Only for Havaldar Posts)"],
    pyqTopicHint: "SSC MTS General Awareness English Numerical Ability Reasoning",
    highYieldFocus: [
      "Session I (Numerical & Reasoning) has NO negative marking and is qualifying",
      "Session II (General Awareness & English — 150 Marks) determines final merit with -1 negative marking",
      "Matriculation (Class X) level syllabus across all four subjects",
    ],
    pattern: [
      { paper: "Session I (Qualifying)", subject: "Numerical & Mathematical Ability (60) + Reasoning & Problem Solving (60)", questions: 40, marks: 120, duration: "45 Mins", negative: "No Negative" },
      { paper: "Session II (Merit)", subject: "General Awareness (75) + English Language & Comprehension (75)", questions: 50, marks: 150, duration: "45 Mins", negative: "-1.00" },
    ],
    papers: [
      {
        name: "Session I & Session II Complete Syllabus (Class X Level)",
        description: "Single-sitting computer-based examination conducted in two mandatory 45-minute sessions.",
        units: [
          {
            title: "Session I (Maths & Reasoning) & Session II (GA & English)",
            weightage: "Merit",
            topics: [
              "Numerical Ability: Integers, LCM-HCF, Decimals, Fractions, Percentage, Ratio, Average, Profit-Loss & Mensuration",
              "Reasoning: Alpha-Numeric Series, Coding-Decoding, Analogy, Directions, Syllogism & Non-Verbal",
              "General Awareness: Social Studies (History, Geography, Art & Culture, Civics, Economics) & General Science",
              "English Language: Vocabulary, Grammar, Sentence Structure, Synonyms, Antonyms & Comprehension",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "ssc-cpo",
    title: "Sub-Inspector in Delhi Police & CAPFs (SSC CPO)",
    category: "Staff Selection Commission (SSC)",
    stateCode: "ALL INDIA",
    conductingBody: "Staff Selection Commission (SSC)",
    description: "Stage-wise exam pattern, negative marking rules, and topic checklist for SSC CPO Paper I (200 Marks), Physical Endurance Test, and Paper II English Language (200 Marks).",
    qualification: "Bachelor's degree from a recognized university",
    officialUrl: "https://ssc.gov.in",
    stages: ["Paper I CBT (200 Marks)", "Physical Standard & Endurance Test (PST/PET)", "Paper II English CBT (200 Marks) & Medical"],
    pyqTopicHint: "SSC CPO Reasoning General Knowledge Quantitative Aptitude English",
    highYieldFocus: [
      "Combined merit calculated out of 400 Marks (Paper I 200 + Paper II 200)",
      "Paper II exclusively tests English Language & Comprehension (200 Qs · 200 Marks)",
      "-0.25 negative marking in both Paper I and Paper II",
    ],
    pattern: [
      { paper: "Paper I (CBT)", subject: "Reasoning (50), GK & GA (50), Quantitative Aptitude (50) & English (50)", questions: 200, marks: 200, duration: "2 Hours", negative: "-0.25" },
      { paper: "PST / PET", subject: "Physical Measurement, Running, Long Jump & High Jump", questions: 0, marks: 0, duration: "Field Test", negative: "Qualifying" },
      { paper: "Paper II (CBT)", subject: "English Language & Comprehension", questions: 200, marks: 200, duration: "2 Hours", negative: "-0.25" },
    ],
    papers: [
      {
        name: "Paper I & Paper II Complete Syllabus (400 Total Merit Marks)",
        description: "Covers General Intelligence, General Knowledge, Quantitative Aptitude, and Advanced English Comprehension.",
        units: [
          {
            title: "Paper I Subjects & Paper II English Language",
            weightage: "Merit",
            topics: [
              "General Intelligence & Reasoning: Verbal & Non-Verbal Analogy, Series, Syllogism, Puzzles & Coding",
              "General Knowledge: History, Culture, Geography, Economic Scene, Indian Polity & Scientific Research",
              "Quantitative Aptitude: Arithmetic, Algebra, Geometry, Mensuration, Trigonometry & Data Interpretation",
              "Paper II English: Error Recognition, Fill in the Blanks, Vocabulary, Grammar, Cloze Test & Comprehension",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "ssc-gd",
    title: "Constable (GD) in CAPFs, SSF & Assam Rifles",
    category: "Staff Selection Commission (SSC)",
    stateCode: "ALL INDIA",
    conductingBody: "Staff Selection Commission (SSC)",
    description: "Stage-wise exam pattern, negative marking rules, and topic checklist for SSC Constable GD recruitment across BSF, CISF, CRPF, SSB, ITBP, AR, and SSF.",
    qualification: "Matriculation (10th Class) pass from a recognized board",
    officialUrl: "https://ssc.gov.in",
    stages: ["Computer Based Examination (160 Marks)", "Physical Efficiency & Standard Test (PET/PST)", "Medical Examination"],
    pyqTopicHint: "SSC GD Reasoning General Knowledge Elementary Mathematics English Hindi",
    highYieldFocus: [
      "80 Questions carrying 2 marks each (160 Total Marks) in 60 minutes",
      "Choice between English or Hindi in Part D (40 Marks)",
      "-0.25 negative marking per wrong answer",
    ],
    pattern: [
      { paper: "CBT Exam", subject: "Reasoning (40), GK & GA (40), Elementary Maths (40) & English/Hindi (40)", questions: 80, marks: 160, duration: "1 Hour", negative: "-0.25" },
      { paper: "PET / PST", subject: "5 km / 1.6 km Race & Physical Standard Measurement", questions: 0, marks: 0, duration: "Field Test", negative: "Qualifying" },
    ],
    papers: [
      {
        name: "Computer Based Examination Syllabus (80 Questions · 160 Marks)",
        description: "Matriculation (Class X) level objective test across four 40-mark sections.",
        units: [
          {
            title: "Reasoning, General Knowledge, Elementary Maths & English/Hindi",
            weightage: "Merit",
            topics: [
              "General Intelligence & Reasoning: Analogies, Similarities, Spatial Visualization, Coding & Non-Verbal Series",
              "General Knowledge & Awareness: India & Neighboring Countries, Sports, History, Culture, Geography & Polity",
              "Elementary Mathematics: Number Systems, Decimals, Fractions, Percentage, Ratio, Average, Interest & Mensuration",
              "English / Hindi: Basic Comprehension, Grammar, Vocabulary, Synonyms, Antonyms & Error Correction",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "ssc-je",
    title: "Junior Engineer (Civil, Mechanical & Electrical — SSC JE)",
    category: "Staff Selection Commission (SSC)",
    stateCode: "ALL INDIA",
    conductingBody: "Staff Selection Commission (SSC)",
    description: "Two-tier computer-based recruitment for Junior Engineer posts across CPWD, MES, BRO, CWC, and central engineering departments.",
    qualification: "Diploma or Bachelor's Degree in Civil / Mechanical / Electrical Engineering",
    officialUrl: "https://ssc.gov.in",
    stages: ["Paper I CBT (200 Marks)", "Paper II Engineering CBT (300 Marks)", "Document Verification"],
    pyqTopicHint: "SSC JE Reasoning General Awareness Civil Mechanical Electrical Engineering",
    highYieldFocus: [
      "Paper I: General Intelligence & Reasoning (50), General Awareness (50) & General Engineering (100)",
      "Paper II: Discipline-Specific Core Engineering CBT (100 Questions · 300 Marks)",
      "-0.25 negative marking in Paper I and -1.00 negative marking in Paper II",
    ],
    pattern: [
      { paper: "Paper I (CBT)", subject: "Reasoning (50), General Awareness (50) & General Engineering (100)", questions: 200, marks: 200, duration: "2 Hours", negative: "-0.25" },
      { paper: "Paper II (CBT)", subject: "Part A Civil & Structural / Part B Electrical / Part C Mechanical", questions: 100, marks: 300, duration: "2 Hours", negative: "-1.00" },
    ],
    papers: [
      {
        name: "Paper I & Paper II Core Syllabus (500 Combined Marks)",
        description: "Covers General Intelligence, General Awareness, and Engineering Discipline Modules.",
        units: [
          {
            title: "General Intelligence, Reasoning & General Awareness (100 Marks)",
            weightage: "Merit",
            topics: [
              "Verbal & Non-Verbal Reasoning: Analogies, Series, Coding-Decoding, Spatial Orientation & Decision Making",
              "General Awareness: Current Events, Indian History, Culture, Geography, Economic Scene & Polity",
              "General Science & Environmental Engineering Basics",
              "Engineering Drawing, Units, Measurements & Fundamental Scientific Principles",
            ],
          },
          {
            title: "Core Engineering Specialization (Civil / Mechanical / Electrical)",
            weightage: "Merit",
            topics: [
              "Civil: Building Materials, Surveying, Soil Mechanics, Hydraulics, Irrigation, Transportation & RCC/Steel Design",
              "Mechanical: Theory of Machines, Strength of Materials, Thermodynamics, IC Engines, Fluid Mechanics & Production",
              "Electrical: Basic Concepts, Circuit Law, Magnetic Circuit, AC Fundamentals, Electrical Machines & Power Systems",
              "Measurement & Measuring Instruments, Estimation, Costing & Engineering Valuation",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "ssc-stenographer",
    title: "Stenographer Grade 'C' & 'D' Examination",
    category: "Staff Selection Commission (SSC)",
    stateCode: "ALL INDIA",
    conductingBody: "Staff Selection Commission (SSC)",
    description: "Computer-based aptitude test followed by qualifying shorthand transcription skill test for Grade C and Grade D Stenographers.",
    qualification: "12th Standard (Higher Secondary) pass from a recognized board",
    officialUrl: "https://ssc.gov.in",
    stages: ["Computer Based Exam (200 Marks)", "Shorthand Skill Test (100 / 80 WPM)", "Document Verification"],
    pyqTopicHint: "SSC Stenographer English Comprehension Reasoning General Awareness",
    highYieldFocus: [
      "English Language & Comprehension carries 100 Marks (50% of total written score)",
      "General Intelligence & Reasoning (50 Marks) + General Awareness (50 Marks) — No Mathematics section",
      "Shorthand speed: 100 WPM for Grade C and 80 WPM for Grade D",
    ],
    pattern: [
      { paper: "CBT Exam", subject: "Reasoning (50), General Awareness (50) & English Language & Comprehension (100)", questions: 200, marks: 200, duration: "2 Hours", negative: "-0.25" },
      { paper: "Skill Test", subject: "10-Minute Shorthand Dictation & Computer Transcription", questions: 0, marks: 0, duration: "40–65 Mins", negative: "Qualifying" },
    ],
    papers: [
      {
        name: "Computer Based Examination Syllabus (200 Questions · 200 Marks)",
        description: "Focuses heavily on English Language mastery alongside Reasoning and General Awareness.",
        units: [
          {
            title: "English Language (100 Marks), Reasoning (50 Marks) & General Awareness (50 Marks)",
            weightage: "Merit",
            topics: [
              "English Grammar & Usage: Error Spotting, Fill in the Blanks, Active-Passive Voice & Direct-Indirect Speech",
              "English Vocabulary & Comprehension: Synonyms, Antonyms, Idioms, Cloze Test, Para Jumbles & Passages",
              "General Intelligence & Reasoning: Analogy, Series, Coding-Decoding, Syllogisms, Blood Relations & Non-Verbal",
              "General Awareness: Current Affairs, Indian History, Geography, Polity, Economy & Everyday Science",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "ssc-selection-post",
    title: "Selection Post Examination (Matric, 10+2 & Graduation)",
    category: "Staff Selection Commission (SSC)",
    stateCode: "ALL INDIA",
    conductingBody: "Staff Selection Commission (SSC)",
    description: "Level-wise computer-based recruitment across Matriculation, Higher Secondary (10+2), and Graduation & above posts in central ministries.",
    qualification: "10th Pass / 12th Pass / Graduation (Post-specific)",
    officialUrl: "https://ssc.gov.in",
    stages: ["Computer Based Examination (100 Questions · 200 Marks)", "Skill Test (Where Applicable) & Scrutiny"],
    pyqTopicHint: "SSC Selection Post Reasoning General Awareness Quantitative Aptitude English",
    highYieldFocus: [
      "100 Questions carrying 200 Marks in 60 minutes with -0.50 negative marking",
      "Question difficulty calibrated separately for Matric, 10+2, and Graduation level posts",
      "Equal 50-mark weightage across Reasoning, General Awareness, Quant, and English",
    ],
    pattern: [
      { paper: "CBT Exam", subject: "Reasoning (50), General Awareness (50), Quantitative Aptitude (50) & English (50)", questions: 100, marks: 200, duration: "1 Hour", negative: "-0.50" },
    ],
    papers: [
      {
        name: "CBT Syllabus Across All Four Modules (200 Marks)",
        description: "Standardized four-subject framework adapted to Matric, Higher Secondary, and Graduate levels.",
        units: [
          {
            title: "Reasoning, General Awareness, Quantitative Aptitude & English",
            weightage: "Merit",
            topics: [
              "General Intelligence: Semantic/Figural Analogy, Number Series, Coding, Venn Diagrams & Critical Thinking",
              "General Awareness: India & Neighbors, History, Culture, Geography, Economic Scene, Polity & Scientific Research",
              "Quantitative Aptitude: Number Systems, Percentages, Ratio, Averages, Interest, Profit-Loss, Mensuration & DI",
              "English Language: Spot the Error, Vocabulary, Spelling, Grammar, Sentence Structure, Cloze Test & Comprehension",
            ],
          },
        ],
      },
    ],
  },
];

const RAILWAY_EXAM_SEEDS: ExamSeed[] = [
  {
    id: "rrb-group-d",
    title: "RRB Level 1 (Group D) Recruitment",
    category: "Railway Recruitment Board (RRB)",
    stateCode: "ALL INDIA",
    conductingBody: "Railway Recruitment Boards (RRBs)",
    description: "Stage-wise exam pattern, negative marking rules, and topic checklist for RRB Level 1 (Track Maintainer, Pointsman, Assistant) covering General Science, Mathematics, Reasoning, and General Awareness.",
    qualification: "10th Pass (Matriculation) or ITI / NAC from NCVT",
    officialUrl: "https://www.rrbcdg.gov.in",
    stages: ["Computer Based Test (CBT — 100 Marks)", "Physical Efficiency Test (PET)", "Document Verification & Medical"],
    pyqTopicHint: "RRB Group D General Science Mathematics Reasoning General Awareness",
    highYieldFocus: [
      "General Science (25 Marks — Class X NCERT Physics, Chemistry & Life Sciences)",
      "Mathematics (25 Marks) + General Intelligence & Reasoning (30 Marks)",
      "-1/3 negative marking per wrong answer",
    ],
    pattern: [
      { paper: "CBT Exam", subject: "General Science (25), Maths (25), Reasoning (30) & GA/Current Affairs (20)", questions: 100, marks: 100, duration: "90 Mins", negative: "-1/3 (0.33)" },
      { paper: "PET", subject: "Weight Lifting (35 kg / 20 kg) & 1000m Running Test", questions: 0, marks: 0, duration: "Field Test", negative: "Qualifying" },
    ],
    papers: [
      {
        name: "Computer Based Test Syllabus (100 Questions · 100 Marks)",
        description: "Class X CBSE standard syllabus across Science, Mathematics, Reasoning, and General Awareness.",
        units: [
          {
            title: "General Science (25 Marks) & Mathematics (25 Marks)",
            weightage: "Merit",
            topics: [
              "Physics (Class X): Motion, Force, Work-Energy, Gravitation, Light, Electricity & Magnetic Effects",
              "Chemistry (Class X): Chemical Reactions, Acids-Bases-Salts, Metals-Nonmetals, Carbon Compounds & Periodic Table",
              "Life Sciences (Class X): Life Processes, Control & Coordination, Reproduction, Heredity & Environment",
              "Mathematics: Number System, BODMAS, Decimals, Fractions, LCM-HCF, Ratio, Percentage, Mensuration, Time-Work & Trigonometry",
            ],
          },
          {
            title: "General Intelligence & Reasoning (30 Marks) + General Awareness (20 Marks)",
            weightage: "Merit",
            topics: [
              "Analogies, Alphabetical & Number Series, Coding-Decoding, Mathematical Operations, Relationships & Syllogism",
              "Jumbling, Venn Diagram, Data Interpretation & Sufficiency, Conclusions, Decision Making & Classification",
              "General Awareness & Current Affairs: Science & Technology, Sports, Culture, Personalities, Economics & Politics",
              "Indian Railways Updates, Government Schemes & Important National Events",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "rrb-alp",
    title: "Assistant Loco Pilot (RRB ALP)",
    category: "Railway Recruitment Board (RRB)",
    stateCode: "ALL INDIA",
    conductingBody: "Railway Recruitment Boards (RRBs)",
    description: "Multi-stage technical recruitment for Assistant Loco Pilot covering CBT 1, CBT 2 (Part A Merit & Part B Qualifying Trade), and CBAT.",
    qualification: "Matriculation + ITI (NCVT/SCVT) or Diploma / Degree in Engineering",
    officialUrl: "https://www.rrbcdg.gov.in",
    stages: ["CBT Stage 1 (75 Marks)", "CBT Stage 2 (Part A 100 + Part B Trade 75)", "Computer Based Aptitude Test (CBAT)"],
    pyqTopicHint: "RRB ALP Mathematics Reasoning General Science Basic Engineering Trade",
    highYieldFocus: [
      "CBT 1 (75 Qs · 60 Mins) screening + CBT 2 Part A (100 Qs · 90 Mins) merit",
      "Basic Science & Engineering Drawing carries high weightage in CBT 2 Part A",
      "CBT 2 Part B Relevant Trade Test requires 35% qualifying marks",
    ],
    pattern: [
      { paper: "CBT Stage 1", subject: "Maths (20), Reasoning (25), General Science (20) & GA/Current Affairs (10)", questions: 75, marks: 75, duration: "60 Mins", negative: "-1/3 (0.33)" },
      { paper: "CBT 2 Part A", subject: "Maths (25), Reasoning (25) & Basic Science and Engineering (50)", questions: 100, marks: 100, duration: "90 Mins", negative: "-1/3 (0.33)" },
      { paper: "CBT 2 Part B", subject: "Relevant ITI / Engineering Trade Syllabus (35% Qualifying)", questions: 75, marks: 75, duration: "60 Mins", negative: "-1/3 (0.33)" },
    ],
    papers: [
      {
        name: "CBT 1 & CBT 2 Complete Technical Syllabus",
        description: "Covers Aptitude, Science, Engineering Drawing, and Relevant Trade modules.",
        units: [
          {
            title: "Mathematics, Reasoning & Basic Science and Engineering",
            weightage: "Merit",
            topics: [
              "Mathematics: Number System, BODMAS, Decimals, Fractions, LCM-HCF, Ratio, Percentage, Mensuration & Trigonometry",
              "Reasoning: Analogies, Series, Coding-Decoding, Syllogism, Venn Diagram, Data Sufficiency & Decision Making",
              "Basic Science & Engineering: Engineering Drawing (Projections, Views, Lines), Units, Mass-Weight-Density & Work-Power",
              "Heat & Temperature, Basic Electricity, Levers & Simple Machines, Occupational Safety & Environmental Education",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "rrb-je",
    title: "Junior Engineer (RRB JE — Technical & IT)",
    category: "Railway Recruitment Board (RRB)",
    stateCode: "ALL INDIA",
    conductingBody: "Railway Recruitment Boards (RRBs)",
    description: "Two-stage CBT recruitment for Junior Engineer, DMS, and CMA posts across Indian Railways.",
    qualification: "Diploma or Bachelor's Degree in Engineering / Science",
    officialUrl: "https://www.rrbcdg.gov.in",
    stages: ["CBT Stage 1 (Screening — 100 Marks)", "CBT Stage 2 (Technical Merit — 150 Marks)", "Document Verification & Medical"],
    pyqTopicHint: "RRB JE Mathematics Reasoning General Science Computer Technical Engineering",
    highYieldFocus: [
      "CBT 1 (100 Qs · 90 Mins) screening + CBT 2 (150 Qs · 120 Mins) final merit",
      "CBT 2 includes 100 Technical Ability questions alongside GA, Physics-Chemistry, Computers & Environment",
      "-1/3 negative marking in both CBT stages",
    ],
    pattern: [
      { paper: "CBT Stage 1", subject: "Maths (30), Reasoning (25), General Awareness (15) & General Science (30)", questions: 100, marks: 100, duration: "90 Mins", negative: "-1/3 (0.33)" },
      { paper: "CBT Stage 2", subject: "GA (15), Physics & Chemistry (15), Computers (10), Environment (10) & Technical (100)", questions: 150, marks: 150, duration: "120 Mins", negative: "-1/3 (0.33)" },
    ],
    papers: [
      {
        name: "CBT 1 & CBT 2 Complete Syllabus (150 Merit Marks)",
        description: "Covers Foundation Aptitude, Physics-Chemistry, Computer Basics, Environment, and Core Engineering.",
        units: [
          {
            title: "Aptitude, General Science, Computers, Environment & Technical Core",
            weightage: "Merit",
            topics: [
              "Mathematics & Reasoning: Arithmetic, Algebra, Geometry, Trigonometry, Series, Coding, Syllogism & Data Sufficiency",
              "Physics & Chemistry (Class X CBSE) + Basics of Computers, Networking, OS & Internet Applications",
              "Basics of Environment & Pollution Control: Air/Water/Noise Pollution, Waste Management, Global Warming & Ozone",
              "Technical Abilities (100 Marks): Core Civil / Mechanical / Electrical / Electronics / IT Engineering Discipline",
            ],
          },
        ],
      },
    ],
  },
];

const BANKING_EXAM_SEEDS: ExamSeed[] = [
  {
    id: "sbi-po",
    title: "Probationary Officer (SBI PO)",
    category: "Banking, Insurance & Regulatory Bodies",
    stateCode: "ALL INDIA",
    conductingBody: "State Bank of India (SBI)",
    description: "Complete three-phase syllabus and marking scheme covering Prelims (100 Marks), Mains Objective + Descriptive (250 Marks), and Interview.",
    qualification: "Graduation in any discipline from a recognized university",
    officialUrl: "https://sbi.co.in/web/careers",
    stages: ["Preliminary Exam (100 Marks)", "Main Exam (Objective 200 + Descriptive 50)", "Interview / Group Exercises"],
    pyqTopicHint: "Banking PO Reasoning Quantitative Aptitude English Banking Awareness",
    highYieldFocus: [
      "Prelims sectional timing (20 mins each) across English, Quant & Reasoning",
      "Mains Data Analysis & Interpretation + Reasoning & Computer Aptitude",
      "General / Economy / Banking Awareness + English Descriptive Letter & Essay",
    ],
    pattern: [
      { paper: "Prelims (CBT)", subject: "English (30), Quantitative Aptitude (35) & Reasoning Ability (35)", questions: 100, marks: 100, duration: "1 Hour", negative: "-0.25" },
      { paper: "Mains Objective", subject: "Reasoning & Computer (60), GA/Banking (40/60), English (40) & DI (60)", questions: 155, marks: 200, duration: "3 Hours", negative: "-0.25" },
      { paper: "Mains Descriptive", subject: "English Letter Writing & Essay (Typed on Computer)", questions: 2, marks: 50, duration: "30 Mins", negative: "Descriptive" },
    ],
    papers: [
      {
        name: "Prelims & Mains Complete Syllabus (250 Mains Marks)",
        description: "Covers Reasoning, Data Interpretation, English Language, Banking Awareness, and Descriptive Writing.",
        units: [
          {
            title: "Reasoning, Data Analysis & Quantitative Aptitude",
            weightage: "Merit",
            topics: [
              "Puzzles & Seating Arrangement (Linear, Circular, Floor, Box & Scheduling)",
              "Syllogism, Inequality, Coding-Decoding, Blood Relations, Direction & Data Sufficiency",
              "Critical Reasoning: Statement-Assumption, Course of Action & Inference",
              "Data Interpretation: Caselets, Missing DI, Radar, Bar, Line & Pie Charts + Arithmetic",
            ],
          },
          {
            title: "English Language, Banking Awareness & Descriptive Test",
            weightage: "Merit",
            topics: [
              "Reading Comprehension, Cloze Test, Para Jumbles, Error Spotting & Phrase Replacement",
              "Banking & Financial Awareness: RBI Monetary Policy, Basel Norms, NPAs, Digital Banking & Union Budget",
              "Current Affairs (National, International & Economic Indices) + Static Banking GK",
              "Descriptive English: Formal/Informal Letter Writing & Essay on Economic/Social Themes",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "sbi-clerk",
    title: "Clerk / Junior Associate (SBI Clerk)",
    category: "Banking, Insurance & Regulatory Bodies",
    stateCode: "ALL INDIA",
    conductingBody: "State Bank of India (SBI)",
    description: "Stage-wise exam pattern, negative marking rules, and topic checklist for Prelims (100 Marks), Mains (200 Marks), and Local Language Proficiency Test.",
    qualification: "Graduation in any discipline with local language proficiency",
    officialUrl: "https://sbi.co.in/web/careers",
    stages: ["Preliminary Exam (100 Marks)", "Main Exam (200 Marks — Final Merit)", "Local Language Proficiency Test (LPT)"],
    pyqTopicHint: "Banking Clerk Numerical Ability Reasoning English Financial Awareness",
    highYieldFocus: [
      "Final merit decided solely by Main Examination (200 Marks) — no interview",
      "High-speed accuracy in Simplification, Number Series, DI & Puzzles",
      "General / Financial Awareness covering last 6 months banking & current affairs",
    ],
    pattern: [
      { paper: "Prelims (CBT)", subject: "English (30), Numerical Ability (35) & Reasoning Ability (35)", questions: 100, marks: 100, duration: "1 Hour", negative: "-0.25" },
      { paper: "Mains (CBT)", subject: "GA/Financial Awareness (50), English (40), Quant (50) & Reasoning/Computer (60)", questions: 190, marks: 200, duration: "2 Hours 40 Mins", negative: "-0.25" },
    ],
    papers: [
      {
        name: "Prelims & Mains Complete Syllabus (200 Merit Marks)",
        description: "Objective computer-based syllabus with sectional time limits and -0.25 negative marking.",
        units: [
          {
            title: "Numerical Ability, Reasoning & Computer Aptitude",
            weightage: "Merit",
            topics: [
              "Simplification, Approximation, Quadratic Equations, Number Series & Arithmetic Word Problems",
              "Data Interpretation: Tables, Bar Graphs, Line Charts, Pie Charts & Caselets",
              "Reasoning: Seating Arrangement, Puzzles, Inequality, Syllogism, Coding & Alphanumeric Series",
              "Computer Aptitude: Input-Output, Flowchart Logic, Networking, MS Office & Banking Tech",
            ],
          },
          {
            title: "English Language & General / Financial Awareness",
            weightage: "Merit",
            topics: [
              "Reading Comprehension, Cloze Test, Error Detection, Fillers & Sentence Rearrangement",
              "Current Affairs, Government Schemes, Appointments, Awards & Sports",
              "Banking Awareness: RBI Functions, Monetary Policy Rates, Payment Systems (UPI/NEFT/RTGS) & Financial Institutions",
              "Static General Knowledge: National Parks, Currencies, Capitals & Important Days",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "ibps-clerk",
    title: "Clerk / Customer Service Associate (IBPS Clerk)",
    category: "Banking, Insurance & Regulatory Bodies",
    stateCode: "ALL INDIA",
    conductingBody: "Institute of Banking Personnel Selection (IBPS)",
    description: "Stage-wise exam pattern, negative marking rules, and topic checklist for Prelims (100 Marks), Mains (200 Marks), and Local Language Proficiency Test.",
    qualification: "Graduation in any discipline with local language proficiency",
    officialUrl: "https://www.ibps.in",
    stages: ["Preliminary Exam (100 Marks)", "Main Exam (200 Marks — Final Merit)", "Local Language Proficiency Test (LPT)"],
    pyqTopicHint: "Banking Clerk Numerical Ability Reasoning English Financial Awareness",
    highYieldFocus: [
      "Final merit decided solely by Main Examination (200 Marks) — no interview",
      "High-speed accuracy in Simplification, Number Series, DI & Puzzles",
      "General / Financial Awareness covering last 6 months banking & current affairs",
    ],
    pattern: [
      { paper: "Prelims (CBT)", subject: "English (30), Numerical Ability (35) & Reasoning Ability (35)", questions: 100, marks: 100, duration: "1 Hour", negative: "-0.25" },
      { paper: "Mains (CBT)", subject: "GA/Financial Awareness (50), English (40), Quant (50) & Reasoning/Computer (60)", questions: 190, marks: 200, duration: "2 Hours 40 Mins", negative: "-0.25" },
    ],
    papers: [
      {
        name: "Prelims & Mains Complete Syllabus (200 Merit Marks)",
        description: "Objective computer-based syllabus with sectional time limits and -0.25 negative marking.",
        units: [
          {
            title: "Numerical Ability, Reasoning & Computer Aptitude",
            weightage: "Merit",
            topics: [
              "Simplification, Approximation, Quadratic Equations, Number Series & Arithmetic Word Problems",
              "Data Interpretation: Tables, Bar Graphs, Line Charts, Pie Charts & Caselets",
              "Reasoning: Seating Arrangement, Puzzles, Inequality, Syllogism, Coding & Alphanumeric Series",
              "Computer Aptitude: Input-Output, Flowchart Logic, Networking, MS Office & Banking Tech",
            ],
          },
          {
            title: "English Language & General / Financial Awareness",
            weightage: "Merit",
            topics: [
              "Reading Comprehension, Cloze Test, Error Detection, Fillers & Sentence Rearrangement",
              "Current Affairs, Government Schemes, Appointments, Awards & Sports",
              "Banking Awareness: RBI Functions, Monetary Policy Rates, Payment Systems (UPI/NEFT/RTGS) & Financial Institutions",
              "Static General Knowledge: National Parks, Currencies, Capitals & Important Days",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "ibps-rrb-po",
    title: "RRB Officer Scale I (IBPS RRB PO)",
    category: "Banking, Insurance & Regulatory Bodies",
    stateCode: "ALL INDIA",
    conductingBody: "Institute of Banking Personnel Selection (IBPS)",
    description: "Three-stage recruitment for Officer Scale I in Regional Rural Banks (including Odisha Gramya Bank & Utkal Grameen Bank).",
    qualification: "Bachelor's degree in any discipline with local language proficiency",
    officialUrl: "https://www.ibps.in",
    stages: ["Preliminary Exam (80 Marks)", "Main Exam (200 Marks)", "Interview (100 Marks — 80:20 Weightage)"],
    pyqTopicHint: "IBPS RRB PO Reasoning Quantitative Aptitude General Awareness Computer English Odia",
    highYieldFocus: [
      "Prelims (80 Qs · 45 Mins) tests ONLY Reasoning (40) & Quantitative Aptitude (40) — no English in Prelims",
      "Mains offers a choice between English Language or Hindi Language (40 Marks)",
      "Combined Mains + Interview weightage in 80:20 ratio",
    ],
    pattern: [
      { paper: "Prelims (CBT)", subject: "Reasoning (40 Marks) & Quantitative Aptitude (40 Marks)", questions: 80, marks: 80, duration: "45 Mins", negative: "-0.25" },
      { paper: "Mains (CBT)", subject: "Reasoning (50), Computer (20), GA (40), English/Hindi (40) & Quant (50)", questions: 200, marks: 200, duration: "2 Hours", negative: "-0.25" },
    ],
    papers: [
      {
        name: "Prelims & Mains Complete Syllabus (200 Mains Marks)",
        description: "Covers Reasoning, Quantitative Aptitude, General/Banking Awareness, Computer Knowledge, and Language.",
        units: [
          {
            title: "Reasoning, Quantitative Aptitude, GA, Computer & Language",
            weightage: "Merit",
            topics: [
              "Reasoning: Seating Arrangement, Puzzles, Syllogism, Inequality, Coding-Decoding, Blood Relations & Data Sufficiency",
              "Quantitative Aptitude: Data Interpretation, Quadratic Equations, Number Series, Simplification & Arithmetic",
              "General & Banking Awareness: RBI Policies, NABARD, Rural Banking, Priority Sector Lending & Current Affairs",
              "Computer Knowledge (MS Office, Networking, DBMS, Cyber Security) & English/Hindi Comprehension-Grammar",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "ibps-rrb-clerk",
    title: "RRB Office Assistant (IBPS RRB Clerk)",
    category: "Banking, Insurance & Regulatory Bodies",
    stateCode: "ALL INDIA",
    conductingBody: "Institute of Banking Personnel Selection (IBPS)",
    description: "Two-stage computer-based recruitment for Multipurpose Office Assistant posts in Regional Rural Banks with zero interview.",
    qualification: "Bachelor's degree in any discipline with local language proficiency",
    officialUrl: "https://www.ibps.in",
    stages: ["Preliminary Exam (80 Marks)", "Main Exam (200 Marks — Final Merit)"],
    pyqTopicHint: "IBPS RRB Clerk Reasoning Numerical Ability General Awareness Computer",
    highYieldFocus: [
      "Final selection based 100% on Main Examination (200 Marks) — no interview",
      "Prelims tests Reasoning (40) & Numerical Ability (40) in 45 minutes",
      "High speed and accuracy essential due to high cut-off trends",
    ],
    pattern: [
      { paper: "Prelims (CBT)", subject: "Reasoning (40 Marks) & Numerical Ability (40 Marks)", questions: 80, marks: 80, duration: "45 Mins", negative: "-0.25" },
      { paper: "Mains (CBT)", subject: "Reasoning (50), Computer (20), GA (40), English/Hindi (40) & Numerical Ability (50)", questions: 200, marks: 200, duration: "2 Hours", negative: "-0.25" },
    ],
    papers: [
      {
        name: "Prelims & Mains Complete Syllabus (200 Merit Marks)",
        description: "Covers Reasoning, Numerical Ability, General Awareness, Computer Knowledge, and English/Hindi.",
        units: [
          {
            title: "Reasoning, Numerical Ability, GA, Computer & Language",
            weightage: "Merit",
            topics: [
              "Reasoning: Puzzles, Seating Arrangement, Alphanumeric Series, Syllogism, Inequality & Coding-Decoding",
              "Numerical Ability: Simplification, Approximation, Number Series, Data Interpretation & Arithmetic Word Problems",
              "General Awareness: Current Affairs, Rural Banking, Government Schemes & Static GK",
              "Computer Knowledge & English/Hindi Reading Comprehension, Cloze Test & Grammar",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "rbi-grade-b",
    title: "Grade B Officer (General)",
    category: "Banking, Insurance & Regulatory Bodies",
    stateCode: "ALL INDIA",
    conductingBody: "Reserve Bank of India (RBI)",
    description: "Stage-wise exam pattern, negative marking rules, and topic checklist for RBI Grade B Phase I (200 Marks), Phase II (ESI, English Writing & Finance-Management — 300 Marks), and Interview (75 Marks).",
    qualification: "Graduation with minimum 60% marks (50% for SC/ST/PwBD)",
    officialUrl: "https://opportunities.rbi.org.in",
    stages: ["Phase I Objective CBT (200 Marks)", "Phase II (ESI, English Writing & Finance-Management — 300 Marks)", "Psychometric Test & Interview (75 Marks)"],
    pyqTopicHint: "RBI Grade B Economic Social Issues Finance Management General Awareness",
    highYieldFocus: [
      "Phase I General Awareness (80 Marks) + Reasoning (60) + English (30) + Quant (30)",
      "Phase II Paper I Economic & Social Issues (100) + Paper II English Writing (100) + Paper III Finance & Management (100)",
      "RBI Annual Report, Monetary Policy Committee (MPC) resolutions, Economic Survey & Union Budget",
    ],
    pattern: [
      { paper: "Phase I (CBT)", subject: "General Awareness (80), Reasoning (60), English (30) & Quant (30)", questions: 200, marks: 200, duration: "2 Hours", negative: "-0.25" },
      { paper: "Phase II Paper I", subject: "Economic & Social Issues (50% Objective + 50% Descriptive)", questions: 0, marks: 100, duration: "2 Hours", negative: "-0.25 (Obj)" },
      { paper: "Phase II Paper II", subject: "English Writing Skills (Essay, Precis & Comprehension)", questions: 3, marks: 100, duration: "1.5 Hours", negative: "Descriptive" },
      { paper: "Phase II Paper III", subject: "Finance & Management (50% Objective + 50% Descriptive)", questions: 0, marks: 100, duration: "2 Hours", negative: "-0.25 (Obj)" },
    ],
    papers: [
      {
        name: "Phase I & Phase II Complete Syllabus (300 Phase II Merit Marks)",
        description: "Covers Phase I Aptitude and Phase II Economic & Social Issues, Finance, Management, and Descriptive English.",
        units: [
          {
            title: "Phase II Paper I: Economic & Social Issues (ESI — 100 Marks)",
            weightage: "Merit",
            topics: [
              "Growth & Development: Measurement of Growth, National Income, Poverty Alleviation & Employment",
              "Indian Economy: Economic History, Industrial & Labour Policy, Monetary & Fiscal Policy, Union Budget",
              "Globalization: Balance of Payments, Export-Import Policy, IMF, World Bank & WTO",
              "Social Structure in India: Multiculturalism, Demographic Trends, Urbanization, Health & Education Policy",
            ],
          },
          {
            title: "Phase II Paper III: Finance & Management (100 Marks)",
            weightage: "Merit",
            topics: [
              "Financial System: Regulators of Banks & Financial Institutions (RBI, SEBI, IRDAI, PFRDA)",
              "Financial Markets: Primary & Secondary Markets (Forex, Money, Bond, Equity), Risk Management & Derivatives",
              "General Topics in Finance: Financial Inclusion, Alternate Sources of Finance, Inflation & Corporate Governance",
              "Management & Ethics: Fundamentals of Management, Motivation, Leadership, Communication & Corporate Ethics",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "rbi-assistant",
    title: "Assistant Examination (RBI Assistant)",
    category: "Banking, Insurance & Regulatory Bodies",
    stateCode: "ALL INDIA",
    conductingBody: "Reserve Bank of India (RBI)",
    description: "Two-phase computer-based recruitment for Assistant posts across regional offices of the Reserve Bank of India, followed by LPT.",
    qualification: "Bachelor's degree with minimum 50% marks (Pass class for SC/ST/PwBD)",
    officialUrl: "https://opportunities.rbi.org.in",
    stages: ["Preliminary Exam (100 Marks)", "Main Exam (200 Marks)", "Language Proficiency Test (LPT — Qualifying)"],
    pyqTopicHint: "RBI Assistant English Numerical Ability Reasoning General Awareness Computer",
    highYieldFocus: [
      "Prelims (100 Marks · 60 Mins) & Mains (200 Marks · 135 Mins) with -0.25 negative marking",
      "Mains includes 40 Marks each for Reasoning, English, Numerical Ability, GA & Computer Knowledge",
      "Qualifying Language Proficiency Test (LPT) in the official state language (Odia for Bhubaneswar office)",
    ],
    pattern: [
      { paper: "Prelims (CBT)", subject: "English (30), Numerical Ability (35) & Reasoning Ability (35)", questions: 100, marks: 100, duration: "1 Hour", negative: "-0.25" },
      { paper: "Mains (CBT)", subject: "Reasoning (40), English (40), Numerical Ability (40), GA (40) & Computer (40)", questions: 200, marks: 200, duration: "135 Mins", negative: "-0.25" },
    ],
    papers: [
      {
        name: "Prelims & Mains Complete Syllabus (200 Merit Marks)",
        description: "Covers English, Numerical Ability, Reasoning, General/RBI Awareness, and Computer Knowledge.",
        units: [
          {
            title: "All Five Mains & Prelims Modules",
            weightage: "Merit",
            topics: [
              "Numerical Ability: Simplification, Number Series, Quadratic Equations, Data Interpretation & Arithmetic",
              "Reasoning Ability: Puzzles, Seating Arrangement, Syllogism, Inequality, Coding & Data Sufficiency",
              "English Language: Reading Comprehension, Cloze Test, Error Spotting, Para Jumbles & Vocabulary",
              "General Awareness (RBI Functions, Monetary Policy, Banking & Current Affairs) + Computer Knowledge",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "nabard-grade-a",
    title: "NABARD Grade A Officer (Assistant Manager — RDBS)",
    category: "Banking, Insurance & Regulatory Bodies",
    stateCode: "ALL INDIA",
    conductingBody: "National Bank for Agriculture and Rural Development (NABARD)",
    description: "Three-stage recruitment for Assistant Manager in Grade A covering Phase I Prelims, Phase II (ESI, ARD & Descriptive English), and Interview.",
    qualification: "Bachelor's degree with minimum 60% marks (55% for SC/ST/PwBD)",
    officialUrl: "https://www.nabard.org",
    stages: ["Phase I Prelims (200 Marks)", "Phase II Mains (ESI & ARD 100 + Descriptive English 100)", "Interview (50 Marks)"],
    pyqTopicHint: "NABARD Grade A Agriculture Rural Development Economic Social Issues Decision Making",
    highYieldFocus: [
      "Phase I Merit Section (100 Marks): General Awareness (20), ESI (40) & Agriculture & Rural Development — ARD (40)",
      "Phase I Qualifying Section (100 Marks): Reasoning, English, Computer, Quant & Decision Making",
      "Phase II (200 Marks): Descriptive English (100) + Economic & Social Issues & ARD (100)",
    ],
    pattern: [
      { paper: "Phase I Prelims", subject: "Merit: GA (20), ESI (40), ARD (40) | Qualifying: Eng, Quant, Reasoning, Comp, DM (100)", questions: 200, marks: 200, duration: "2 Hours", negative: "-0.25" },
      { paper: "Phase II Paper I", subject: "General English — Descriptive (Essay, Precis & Comprehension)", questions: 3, marks: 100, duration: "90 Mins", negative: "Descriptive" },
      { paper: "Phase II Paper II", subject: "Economic & Social Issues (ESI) + Agriculture & Rural Development (ARD)", questions: 34, marks: 100, duration: "120 Mins", negative: "-0.25 (Obj)" },
    ],
    papers: [
      {
        name: "Phase I & Phase II Core Syllabus (ESI, ARD & Descriptive English)",
        description: "Focused on Rural Economy, Agriculture, Social Development, and Analytical Writing.",
        units: [
          {
            title: "Agriculture & Rural Development (ARD) + Economic & Social Issues (ESI)",
            weightage: "Merit",
            topics: [
              "ARD: Agronomy, Soil & Water Conservation, Irrigation, Farm Engineering, Plantation, Horticulture & Animal Husbandry",
              "ARD: Fisheries, Forestry, Agricultural Extensions, Rural Banking, Panchayati Raj & Rural Welfare Schemes",
              "ESI: Nature of Indian Economy, Inflation, Poverty Alleviation, Employment, Monetary/Fiscal Policy & Globalization",
              "Descriptive English (Essay, Precis, Letter/Report) + Phase I Reasoning, Quant, Decision Making & Computer",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "idbi-jam-executive",
    title: "IDBI Bank JAM & Assistant Manager",
    category: "Banking",
    stateCode: "ALL INDIA",
    conductingBody: "IDBI Bank",
    description: "Banking recruitment examination for Junior Assistant Manager (JAM) and Assistant Manager posts in IDBI Bank.",
    qualification: "Bachelor's degree from a recognized university",
    officialUrl: "https://www.idbibank.in/idbi-bank-careers.aspx",
    stages: ["Online Test", "Personal Interview"],
    pyqTopicHint: "IDBI Bank Logical Reasoning Quantitative Aptitude English General Banking Awareness",
    highYieldFocus: [],
    pattern: [],
    papers: [
      {
        name: "Online Test Syllabus",
        description: "Logical Reasoning/Data Analysis & Interpretation, Quantitative Aptitude, English Language, and General/Economy/Banking Awareness.",
        units: [
          {
            title: "Reasoning, Quant, English & Banking Awareness",
            topics: [
              "Puzzles, Seating Arrangement, Syllogism, Inequalities, Coding-Decoding & Data Sufficiency",
              "Arithmetic, DI, English Comprehension/Grammar & Banking/Financial/Economic Awareness",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "sidbi-grade-a",
    title: "SIDBI Grade A Officer",
    category: "Banking",
    stateCode: "ALL INDIA",
    conductingBody: "Small Industries Development Bank of India",
    description: "Recruitment examination for Assistant Manager (Grade A) in SIDBI.",
    qualification: "Bachelor's / Master's degree in relevant discipline as notified",
    officialUrl: "https://www.sidbi.in/en/careers",
    stages: ["Phase I (Online Exam)", "Phase II (Online Exam)", "Interview"],
    pyqTopicHint: "SIDBI Grade A MSME Finance Banking Economy English Reasoning Quant",
    highYieldFocus: [],
    pattern: [],
    papers: [
      {
        name: "Phase I & Phase II Syllabus",
        description: "General Awareness, English, Reasoning, Quant, and Stream/Domain knowledge (MSME, Banking, Finance & Economy).",
        units: [
          {
            title: "MSME Ecosystem, Banking, Finance & Aptitude",
            topics: [
              "MSME Financing, Credit Schemes, Industrial/Economic Policies, Banking & Financial Markets",
              "English Language, Reasoning, Quantitative Aptitude & Descriptive English",
            ],
          },
        ],
      },
    ],
  },
];

const ODISHA_EXAM_SEEDS: ExamSeed[] = [
  {
    id: "opsc-oas-ocs",
    title: "Odisha Civil Services (OAS / OCS)",
    category: "Odisha State Government Exams",
    stateCode: "ODISHA",
    conductingBody: "Odisha Public Service Commission (OPSC)",
    description: "Three-stage state administrative recruitment comprising objective Prelims (GS I & CSAT), descriptive Mains (1750 marks), and Personality Test (250 marks).",
    qualification: "Bachelor's degree from a recognized university",
    officialUrl: "https://www.opsc.gov.in",
    stages: ["Preliminary Examination", "Main Examination", "Personality Test"],
    pyqTopicHint: "Odisha History Geography Polity Economy",
    highYieldFocus: [
      "Prelims Paper I (200 Marks Merit) + CSAT Paper II (33% Qualifying)",
      "Mains Qualifying Languages (500) + 7 Merit Papers (1750 Marks)",
      "Personality Test (250 Marks) — Combined Final Merit out of 2000 Marks",
    ],
    pattern: [
      { paper: "Prelims Paper I (GS)", subject: "History, Geography, Polity, Economy, Environment & Science", questions: 100, marks: 200, duration: "2 Hours", negative: "-1/3 (0.66)" },
      { paper: "Prelims Paper II (CSAT)", subject: "Comprehension, Reasoning, Decision Making & Numeracy (33% Qualifying)", questions: 80, marks: 200, duration: "2 Hours", negative: "-1/3 (0.83)" },
      { paper: "Mains Part I (Qualifying)", subject: "Paper I Odia Language (250) & Paper II English Language (250)", questions: 0, marks: 500, duration: "3 Hours / Paper", negative: "Qualifying (33%)" },
      { paper: "Mains Part II (Merit)", subject: "Essay (250), GS I–IV (1000) & Optional Paper I–II (500)", questions: 0, marks: 1750, duration: "3 Hours / Paper", negative: "Descriptive" },
      { paper: "Personality Test", subject: "Administrative Aptitude, Current Affairs & Odisha Governance", questions: 0, marks: 250, duration: "Board Panel", negative: "None" },
    ],
    papers: [
      {
        name: "Prelims, Mains & Personality Test Core Curriculum",
        description: "Covers Prelims GS I & CSAT, Mains Qualifying & Merit Papers, and Board Interview.",
        units: [
          {
            title: "Prelims GS I, CSAT, Mains GS I–IV & Optional Modules",
            weightage: "Merit",
            topics: [
              "Prelims GS I: Indian & Odisha History, Geography, Polity, Economy, Environment, Science & Current Events",
              "Prelims CSAT: Reading Comprehension, Interpersonal Skills, Logical Reasoning & Class X Basic Numeracy/DI",
              "Mains Part I & II: Qualifying Odia & English (500) + Essay (250) + GS I, II, III & IV (1000 Marks)",
              "Mains Optional Paper I & II (500 Marks) + Personality Test / Interview (250 Marks)",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "opsc-aso",
    title: "OPSC ASO (Assistant Section Officer)",
    category: "Odisha State Government Exams",
    stateCode: "ODISHA",
    conductingBody: "Odisha Public Service Commission (OPSC)",
    description: "Complete paper-wise syllabus and marking scheme for OPSC ASO (Odisha Secretariat) covering Paper I General Awareness, Paper II Reasoning & Mathematics, Paper III Odia & English Language, and Skill Test.",
    qualification: "Bachelor's degree in any discipline with basic computer knowledge",
    officialUrl: "https://www.opsc.gov.in",
    stages: ["Written Examination (Paper I, II & III)", "Computer Skill Test (Qualifying)", "Document Verification"],
    pyqTopicHint: "OPSC ASO General Awareness Reasoning Mathematics Odia English",
    highYieldFocus: [
      "Paper I General Awareness (Odisha GK, Indian Polity, Economy & Current Affairs)",
      "Paper II Reasoning & Mental Ability + Class X Level Mathematics",
      "Paper III Odia & English Grammar, Comprehension & Precis Writing",
    ],
    pattern: [
      { paper: "Paper I", subject: "General Awareness", questions: 100, marks: 100, duration: "1.5 Hours", negative: "-0.25" },
      { paper: "Paper II", subject: "Reasoning & Mental Ability (50) + Mathematics (50)", questions: 100, marks: 100, duration: "1.5 Hours", negative: "-0.25" },
      { paper: "Paper III", subject: "Odia Language (100) + English Language (100)", questions: 200, marks: 200, duration: "2 Hours", negative: "-0.25" },
      { paper: "Skill Test", subject: "Computer Application Practical (Qualifying)", questions: 0, marks: 50, duration: "1 Hour", negative: "Qualifying" },
    ],
    papers: [
      {
        name: "Paper I: General Awareness (100 Questions · 100 Marks)",
        description: "Objective MCQ paper testing Current Affairs, Odisha & Indian History, Geography, Polity, Economy, and General Science.",
        units: [
          {
            title: "Current Events & General Knowledge",
            weightage: "High",
            topics: [
              "Current National & International Events of Administrative Importance",
              "Odisha State Current Affairs, Welfare Schemes & Government Initiatives",
              "Important National & International Institutions, Summits & Headquarters",
              "Awards, Honours, Books & Authors, Sports & Important Days",
            ],
          },
          {
            title: "History, Culture & Geography (India & Odisha)",
            weightage: "High",
            topics: [
              "Indian History: Ancient, Medieval & Modern Freedom Struggle",
              "Odisha History: Kalinga, Kharavela, Paika Rebellion & Freedom Movement",
              "Indian & World Geography: Physical Features, Climate, Rivers & Resources",
              "Odisha Geography: Physiography, Drainage, Chilika, Minerals & National Parks",
            ],
          },
          {
            title: "Indian Polity, Economy & General Science",
            weightage: "High",
            topics: [
              "Indian Constitution: Preamble, Fundamental Rights, DPSP, Parliament & Judiciary",
              "Panchayati Raj Institutions, Odisha Governance & Constitutional Bodies",
              "Indian & Odisha Economy: Budget, Banking, RBI, Inflation & Five-Year Plans",
              "Everyday General Science, Basic IT, Environment & Scientific Inventions",
            ],
          },
        ],
      },
      {
        name: "Paper II: Reasoning & Mental Ability + Mathematics (100 Questions · 100 Marks)",
        description: "Section A covers Reasoning & Mental Ability (50 Marks) and Section B covers Class X level Mathematics (50 Marks).",
        units: [
          {
            title: "Section A: Reasoning & Mental Ability (50 Marks)",
            weightage: "High",
            topics: [
              "Verbal Reasoning: Analogy, Classification, Series & Coding-Decoding",
              "Blood Relations, Direction Sense, Ranking & Seating Arrangement",
              "Syllogisms, Statement-Assumption, Statement-Conclusion & Venn Diagrams",
              "Non-Verbal Reasoning: Mirror/Water Images, Paper Folding, Cubes & Pattern Completion",
            ],
          },
          {
            title: "Section B: Mathematics — Class X Standard (50 Marks)",
            weightage: "High",
            topics: [
              "Number System, HCF & LCM, Fractions, Squares & Square Roots",
              "Percentage, Profit & Loss, Discount, Simple & Compound Interest",
              "Ratio & Proportion, Partnership, Mixture & Alligation, Averages",
              "Time & Work, Pipes & Cisterns, Time, Speed & Distance",
              "Algebraic Equations, Mensuration (2D & 3D Areas/Volumes) & Basic Statistics",
              "Data Interpretation: Tables, Bar Graphs, Line Charts & Pie Charts",
            ],
          },
        ],
      },
      {
        name: "Paper III: Odia Language & English Language (200 Questions · 200 Marks)",
        description: "Objective MCQ language paper testing grammar, vocabulary, comprehension, and usage in Odia (100 Marks) and English (100 Marks).",
        units: [
          {
            title: "Section A: Odia Language (100 Marks)",
            weightage: "High",
            topics: [
              "Odia Grammar: Sandhi, Samasa, Karaka, Vibhakti & Krudanta-Taddhita",
              "Rudhi O Lokabani (Idioms & Proverbs), Samochharita Sabda & Biparitartha Sabda",
              "Pratisabda (Synonyms), Suddha-Asuddha Sabda (Spelling & Sentence Correction)",
              "Odia Reading Comprehension, Passage Vocabulary & Administrative Terminology",
            ],
          },
          {
            title: "Section B: English Language (100 Marks)",
            weightage: "High",
            topics: [
              "Grammar & Usage: Tenses, Active-Passive Voice, Direct-Indirect Speech",
              "Articles, Prepositions, Subject-Verb Agreement, Modals & Error Spotting",
              "Vocabulary: Synonyms, Antonyms, One-Word Substitution & Idioms-Phrases",
              "Reading Comprehension, Cloze Test, Para Jumbles & Sentence Improvement",
            ],
          },
        ],
      },
      {
        name: "Stage 2: Computer Skill Test (50 Marks — Qualifying)",
        description: "Practical proficiency test for candidates shortlisted from the written examination.",
        units: [
          {
            title: "Computer Application Practical Modules",
            weightage: "Qualifying",
            topics: [
              "Windows OS File Management, Shortcuts & Basic System Operations",
              "MS Word: Document Formatting, Tables, Mail Merge & Official Letter Drafting",
              "MS Excel: Formulas, Functions, Sorting, Filtering & Chart Creation",
              "MS PowerPoint & Internet/Email Operations (Browsing, Attachments & Cyber Hygiene)",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "opsc-ojs",
    title: "Odisha Judicial Services (OJS — Civil Judge)",
    category: "Odisha State Government Exams",
    stateCode: "ODISHA",
    conductingBody: "Odisha Public Service Commission (OPSC)",
    description: "Three-stage judicial recruitment for Civil Judge (Junior Division) covering Prelims, Mains Written, and Viva-Voce.",
    qualification: "Bachelor of Laws (LL.B.) from a recognized university",
    officialUrl: "https://www.opsc.gov.in",
    stages: ["Preliminary Written Exam (100 Marks)", "Main Written Exam (Compulsory + Optional Law Papers)", "Interview / Viva-Voce (100 Marks)"],
    pyqTopicHint: "OPSC OJS Constitution CPC CrPC IPC Evidence Contract Law",
    highYieldFocus: [
      "Prelims (100 MCQs · 90 Mins) covering Constitution, CPC, CrPC/BNSS, IPC/BNS, Evidence/BSA, Contract & Limitation",
      "Mains Compulsory Papers: General English (150) & Procedural Laws (150)",
      "Mains Optional Law Papers (3 Papers · 150 Marks each) + Viva-Voce (100 Marks)",
    ],
    pattern: [
      { paper: "Preliminary Exam", subject: "Constitution, CPC, Criminal Law, Evidence, Contract, Transfer of Property & Limitation", questions: 100, marks: 100, duration: "90 Mins", negative: "-0.25" },
      { paper: "Mains Written", subject: "General English (150), Procedural Laws (150) & 3 Optional Law Papers (450)", questions: 0, marks: 750, duration: "2.5 Hours / Paper", negative: "Descriptive" },
      { paper: "Interview", subject: "Judicial Aptitude, Legal Reasoning & Viva-Voce", questions: 0, marks: 100, duration: "Board Panel", negative: "None" },
    ],
    papers: [
      {
        name: "Prelims & Mains Core Law Syllabus",
        description: "Covers Constitutional, Civil, Criminal, Procedural, and Personal/Commercial Laws.",
        units: [
          {
            title: "Constitutional, Procedural & Substantive Law Modules",
            weightage: "Merit",
            topics: [
              "Constitution of India: Fundamental Rights, Writs, Union & State Judiciary and Legislative Relations",
              "Code of Civil Procedure (CPC), Specific Relief Act, Limitation Act & Transfer of Property Act",
              "Criminal Law & Procedure (IPC/BNS, CrPC/BNSS) and Law of Evidence (IEA/BSA)",
              "Law of Contracts, Torts, Hindu Law, Muslim Law, Jurisprudence & General English (Translation & Precis)",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "opsc-pgt",
    title: "Post Graduate Teacher (PGT — Odisha)",
    category: "Odisha",
    stateCode: "OD",
    conductingBody: "Odisha Public Service Commission (OPSC)",
    description: "Recruitment examination for Post Graduate Teachers in Odisha Higher Secondary Schools.",
    qualification: "Master's degree in relevant subject with B.Ed or equivalent as notified",
    officialUrl: "https://www.opsc.gov.in",
    stages: ["Written Examination (CBT / Objective)", "Document Verification & Interview (where applicable)"],
    pyqTopicHint: "OPSC PGT General Knowledge Current Affairs Reasoning Pedagogy Subject Syllabus",
    highYieldFocus: [],
    pattern: [],
    papers: [
      {
        name: "General Awareness, Reasoning, Pedagogy & Subject Paper",
        description: "Current events, Indian & Odisha GK, reasoning, educational psychology/pedagogy, and postgraduate subject syllabus.",
        units: [
          {
            title: "General Studies, Pedagogy & Subject Specialization",
            topics: [
              "General Knowledge, Current Affairs (India & Odisha), Logical Reasoning & Teaching/Pedagogy Concepts",
              "Subject-Specific Syllabus (English, Odia, Physics, Chemistry, Mathematics, Botany, Zoology, History, Political Science, Economics, Commerce, etc.)",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "ossc-cgl",
    title: "Combined Graduate Level (CGL Group B & C)",
    category: "Odisha State Government Exams",
    stateCode: "ODISHA",
    conductingBody: "Odisha Staff Selection Commission (OSSC)",
    description: "Stage-wise exam pattern, negative marking rules, and topic checklist for OSSC CGL Group B & C posts covering Preliminary Exam, Main Written Exam (Paper I Language & Paper II General Studies), and Computer Skill Test.",
    qualification: "Bachelor's degree in any discipline with Odia as a subject up to Class VII/X",
    officialUrl: "https://www.ossc.gov.in",
    stages: ["Preliminary Examination", "Main Written Examination (Paper I & II)", "Computer Skill Test & Certificate Verification"],
    pyqTopicHint: "OSSC CGL Arithmetic DI Reasoning Odia English General Studies",
    highYieldFocus: [
      "Prelims Arithmetic, Data Interpretation & Logical Reasoning",
      "Mains Paper I Odia & English Language drafting and grammar",
      "Mains Paper II General Studies with Odisha Economy, Polity & Environment",
    ],
    pattern: [
      { paper: "Preliminary Exam", subject: "Arithmetic, DI, Reasoning, Current Events & Computer", questions: 150, marks: 150, duration: "2.5 Hours", negative: "-0.25" },
      { paper: "Mains Paper I", subject: "Odia Language & English Language", questions: 100, marks: 100, duration: "2 Hours", negative: "-0.25" },
      { paper: "Mains Paper II", subject: "General Studies", questions: 100, marks: 100, duration: "2 Hours", negative: "-0.25" },
      { paper: "Skill Test", subject: "Computer Skill Test (For Applicable Posts)", questions: 0, marks: 50, duration: "1 Hour", negative: "Qualifying" },
    ],
    papers: [
      {
        name: "Stage 1: Preliminary Examination (150 Questions · 150 Marks)",
        description: "Objective MCQ screening paper with -0.25 negative marking.",
        units: [
          {
            title: "Arithmetic, Data Interpretation & Logical Reasoning",
            weightage: "High",
            topics: [
              "Class X Arithmetic: Percentage, Ratio, Profit-Loss, Interest, Time-Work & Speed",
              "Data Interpretation: Charts, Graphs, Tables & Data Sufficiency",
              "Logical Reasoning & Analytical Ability: Series, Coding, Puzzles & Syllogisms",
              "Current Events (National, International & Odisha) & Computer Internet Awareness",
            ],
          },
        ],
      },
      {
        name: "Stage 2: Main Written Examination (Paper I & Paper II — 200 Marks)",
        description: "Merit-determining written examination across Language and General Studies.",
        units: [
          {
            title: "Paper I: Odia & English Language (100 Marks)",
            weightage: "Merit",
            topics: [
              "Odia Grammar, Vocabulary, Comprehension, Idioms & Sentence Correction",
              "English Grammar, Comprehension, Precis/Usage & Vocabulary",
            ],
          },
          {
            title: "Paper II: General Studies (100 Marks)",
            weightage: "Merit",
            topics: [
              "Indian Constitution, Polity, Governance & Odisha Administrative Structure",
              "Indian & Odisha Economy, Budgeting, Planning & Welfare Schemes",
              "History & Culture of India and Odisha, Geography & Environment",
              "General Science, Technology & Contemporary Issues",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "ossc-je",
    title: "Junior Engineer (Civil & Mechanical — OSSC JE)",
    category: "Odisha State Government Exams",
    stateCode: "ODISHA",
    conductingBody: "Odisha Staff Selection Commission (OSSC)",
    description: "Stage-wise recruitment for Junior Engineer (Civil & Mechanical) under Government of Odisha engineering departments.",
    qualification: "Diploma in Civil / Mechanical Engineering from SCTE&VT Odisha or equivalent",
    officialUrl: "https://www.ossc.gov.in",
    stages: ["Preliminary Examination (150 Marks)", "Main Technical Written Examination (200 Marks)", "Certificate Verification"],
    pyqTopicHint: "OSSC JE Civil Mechanical Arithmetic Reasoning Odisha GK Technical",
    highYieldFocus: [
      "Prelims (150 Marks): Arithmetic, Data Interpretation, Logical Reasoning, Current Events & Computer",
      "Mains Technical Paper (200 Marks): Diploma-level Civil or Mechanical Engineering core subjects",
      "-0.25 negative marking per wrong response",
    ],
    pattern: [
      { paper: "Preliminary Exam", subject: "Arithmetic, DI, Reasoning, Current Events & Computer Awareness", questions: 150, marks: 150, duration: "2.5 Hours", negative: "-0.25" },
      { paper: "Main Written Exam", subject: "Core Civil Engineering / Mechanical Engineering Technical Paper", questions: 100, marks: 200, duration: "2 Hours", negative: "-0.25" },
    ],
    papers: [
      {
        name: "Prelims & Mains Technical Syllabus",
        description: "Covers Screening Aptitude and Diploma-level Civil/Mechanical Engineering.",
        units: [
          {
            title: "Preliminary Screening & Core Engineering Modules",
            weightage: "Merit",
            topics: [
              "Prelims: Class X Arithmetic, Data Interpretation, Logical Reasoning, Odisha/National Current Events & Computer",
              "Civil Core: Surveying, Building Materials, Strength of Materials, Hydraulics, Soil Mechanics, RCC & Transportation",
              "Mechanical Core: Thermodynamics, Fluid Mechanics, Strength of Materials, Theory of Machines & Manufacturing",
              "Estimation, Costing, Valuation & Engineering Drawing Fundamentals",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "ossc-combined-police-si",
    title: "Combined Police Sub-Inspector (SI) & Traffic Constable",
    category: "Odisha State Government Exams",
    stateCode: "ODISHA",
    conductingBody: "Odisha Staff Selection Commission / OUSSSC",
    description: "Combined uniformed services recruitment covering Paper I (General English & Odia), Paper II (General Studies), and Physical Measurement/Efficiency Test.",
    qualification: "Bachelor's degree in any discipline from a recognized university",
    officialUrl: "https://odishapolice.gov.in",
    stages: ["Written Exam (Paper I & Paper II)", "Physical Standard & Efficiency Test (PST/PET)", "Document Verification & Medical"],
    pyqTopicHint: "Odisha Police SI English Odia General Studies Reasoning",
    highYieldFocus: [
      "Paper I (100 Marks): General English & Odia Language grammar and comprehension",
      "Paper II (200 Marks): General Studies, Odisha GK, Polity, Reasoning & Computer Basics",
      "Qualifying Physical Measurement & Efficiency Test (PST/PET)",
    ],
    pattern: [
      { paper: "Paper I", subject: "General English & Odia Language", questions: 100, marks: 100, duration: "1.5 Hours", negative: "-0.25" },
      { paper: "Paper II", subject: "General Studies, Reasoning & Computer Awareness", questions: 200, marks: 200, duration: "3 Hours", negative: "-0.25" },
      { paper: "PST / PET", subject: "Physical Measurement & Efficiency Test", questions: 0, marks: 0, duration: "Field Test", negative: "Qualifying" },
    ],
    papers: [
      {
        name: "Paper I & Paper II Complete Syllabus (300 Marks)",
        description: "Objective MCQ curriculum across English, Odia, General Studies, and Mental Ability.",
        units: [
          {
            title: "Language Papers & General Studies Modules",
            weightage: "Merit",
            topics: [
              "English & Odia Language: Grammar, Comprehension, Vocabulary, Idioms & Official Usage",
              "History & Geography of India and Odisha (Freedom Movement, Rivers, Minerals & Culture)",
              "Indian Polity, Constitution, Economy, General Science & Environmental Ecology",
              "General Mental Ability, Logical Reasoning, Basic Numeracy & Computer Fundamentals",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "osssc-ri-ari-amin",
    title: "Revenue Inspector, ARI, Amin & ICDS Supervisor",
    category: "Odisha State Government Exams",
    stateCode: "ODISHA",
    conductingBody: "Odisha Sub-ordinate Staff Selection Commission (OSSSC)",
    description: "Stage-wise exam pattern, negative marking rules, and topic checklist for OSSSC Combined Recruitment Examination (CRE) for RI, ARI, Amin, Statistical Field Surveyor, and ICDS Supervisor.",
    qualification: "Graduation (RI/ICDS) or Higher Secondary +2 (ARI/Amin/SFS)",
    officialUrl: "https://www.osssc.gov.in",
    stages: ["Preliminary Examination (CBT/OMR)", "Main Written Examination", "Practical Skill Test & Verification"],
    pyqTopicHint: "OSSSC RI ARI Amin Mathematics Odia English General Studies Computer",
    highYieldFocus: [
      "Prelims balanced scoring across Maths, General Studies, English, Odia & Reasoning",
      "Mains 180-mark paper with high weightage on Arithmetic, GK, Odia & Computer",
      "Qualifying Basic Computer Skills practical test",
    ],
    pattern: [
      { paper: "Preliminary Exam", subject: "Maths, GS, English, Odia & Logical Reasoning (20 Qs each)", questions: 100, marks: 100, duration: "1.5 Hours", negative: "-0.33" },
      { paper: "Main Written Exam", subject: "Maths (40), GS (40), English (40), Odia (40) & Computer (20)", questions: 180, marks: 180, duration: "3 Hours", negative: "-0.33" },
      { paper: "Skill Test", subject: "Practical Test in Basic Computer Skills", questions: 0, marks: 50, duration: "1 Hour", negative: "Qualifying (40%)" },
    ],
    papers: [
      {
        name: "Stage 1: Preliminary Examination (100 Questions · 100 Marks)",
        description: "Objective screening test covering five sections of 20 marks each.",
        units: [
          {
            title: "Mathematics & Logical Reasoning (40 Marks)",
            weightage: "High",
            topics: [
              "Number System, HCF & LCM, Fractions, Decimals & Simplification",
              "Percentage, Profit & Loss, Discount, Simple & Compound Interest",
              "Ratio & Proportion, Partnership, Average, Time & Work, Speed & Distance",
              "Logical Reasoning: Series, Coding-Decoding, Analogy, Blood Relations & Direction Sense",
            ],
          },
          {
            title: "General Studies, Odia & English Language (60 Marks)",
            weightage: "High",
            topics: [
              "Odisha History, Geography, Districts, Rivers, Minerals & State Schemes",
              "Indian History, Polity, Constitution, Economy & Everyday General Science",
              "Odia Grammar: Sandhi, Samasa, Karaka, Rudhi, Synonyms, Antonyms & Comprehension",
              "English Grammar: Tenses, Articles, Prepositions, Voice, Vocabulary & Comprehension",
            ],
          },
        ],
      },
      {
        name: "Stage 2: Main Written Examination (180 Questions · 180 Marks)",
        description: "Merit-determining objective paper across five core subjects.",
        units: [
          {
            title: "Mathematics (40 Marks) & Computer Knowledge (20 Marks)",
            weightage: "Merit",
            topics: [
              "Class X Standard Arithmetic, Mensuration (Area & Volume) & Elementary Algebra",
              "Data Interpretation: Tables, Bar Charts, Line Graphs & Pie Charts",
              "Computer Fundamentals: MS Windows, MS Word, MS Excel & MS PowerPoint",
              "Internet, Email, Networking, Cyber Security & Input/Output Devices",
            ],
          },
          {
            title: "General Studies (40 Marks), Odia (40 Marks) & English (40 Marks)",
            weightage: "Merit",
            topics: [
              "Odisha & National Current Affairs, Governance, Land Revenue Basics & Environment",
              "Indian Polity, Geography, History & General Science Applications",
              "Odia Comprehension, Grammar, Spelling Correction & Idiomatic Usage",
              "English Comprehension, Error Spotting, One-Word Substitution & Sentence Improvement",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "osssc-forest-guard-forester",
    title: "Forest Guard, Forester & Livestock Inspector",
    category: "Odisha State Government Exams",
    stateCode: "ODISHA",
    conductingBody: "Odisha Sub-ordinate Staff Selection Commission (OSSSC)",
    description: "Stage-wise exam pattern, negative marking rules, and topic checklist for OSSSC Combined Recruitment Examination for Forest Guard, Forester, and Livestock Inspector posts.",
    qualification: "10th Pass (Forest Guard) or +2 Science/Vocational (Forester & Livestock Inspector)",
    officialUrl: "https://www.osssc.gov.in",
    stages: ["Written CBT Examination (150 Marks)", "Physical Standard Measurement (PSM)", "Physical Efficiency Test (PET — Walking/Running)"],
    pyqTopicHint: "OSSSC Forest Guard Forester English Odia Arithmetic General Knowledge Science",
    highYieldFocus: [
      "150-mark CBT across English, Odia, Arithmetic, GK, Computer & General Science",
      "Odisha Wildlife Sanctuaries, National Parks, Forests & Environmental Ecology",
      "Qualifying Physical Efficiency Test (25 km walk for Men / 16 km walk for Women in 4 hours)",
    ],
    pattern: [
      { paper: "Written CBT Exam", subject: "English, Odia, Arithmetic, GK, Computer & General Science (25 Qs each)", questions: 150, marks: 150, duration: "2.5 Hours", negative: "-0.50" },
      { paper: "PSM & PET", subject: "Height/Chest Measurement & Endurance Walking Test", questions: 0, marks: 0, duration: "Field Test", negative: "Qualifying" },
    ],
    papers: [
      {
        name: "Stage 1: Written CBT Examination (150 Questions · 150 Marks)",
        description: "Six subjects of 25 questions each with -0.50 negative marking per wrong answer.",
        units: [
          {
            title: "English (25 Marks) & Odia Language (25 Marks)",
            weightage: "Merit",
            topics: [
              "English Grammar: Tenses, Articles, Prepositions, Verbs, Voice & Narration",
              "English Comprehension, Vocabulary, Synonyms, Antonyms & Spelling",
              "Odia Grammar: Sandhi, Samasa, Karaka, Vibhakti, Rudhi & Lokabani",
              "Odia Comprehension, Pratisabda, Biparitartha Sabda & Sentence Correction",
            ],
          },
          {
            title: "Arithmetic (25 Marks) & Computer Knowledge (25 Marks)",
            weightage: "Merit",
            topics: [
              "Number System, HCF & LCM, Percentage, Profit & Loss, Ratio & Proportion",
              "Average, Simple & Compound Interest, Time & Work, Time & Distance, Mensuration",
              "MS Windows, MS Word, MS Excel, MS PowerPoint & Shortcut Keys",
              "Computer Hardware, Software, Memory, Internet, Email & Cyber Awareness",
            ],
          },
          {
            title: "General Knowledge (25 Marks) & General Science (25 Marks)",
            weightage: "Merit",
            topics: [
              "Odisha Geography, Forests, Rivers, National Parks (Similipal, Bhitarkanika) & Wildlife",
              "Odisha History, Culture, Current Affairs, Indian Polity & Constitution",
              "General Science (High School Level): Physics, Chemistry & Life Sciences",
              "Ecology, Biodiversity, Climate Change, Animal Husbandry & Environmental Protection",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "osssc-peo-ja",
    title: "Panchayat Executive Officer (PEO) & Junior Assistant",
    category: "Odisha State Government Exams",
    stateCode: "ODISHA",
    conductingBody: "Odisha Sub-ordinate Staff Selection Commission (OSSSC)",
    description: "Stage-wise exam pattern, negative marking rules, and topic checklist for OSSSC Panchayat Executive Officer (PEO) and Junior Assistant recruitment.",
    qualification: "Higher Secondary (+2) or equivalent with basic computer knowledge",
    officialUrl: "https://www.osssc.gov.in",
    stages: ["Written Examination (180 Marks)", "Practical Skill Test in Basic Computer (50 Marks)", "Document Verification"],
    pyqTopicHint: "OSSSC PEO Junior Assistant English Odia Mathematics General Knowledge Computer",
    highYieldFocus: [
      "English (40) & Odia (35) language accuracy",
      "Mathematics (35), General Knowledge (35) & Computer Knowledge (35)",
      "Odisha Panchayati Raj system, rural welfare schemes & MS Office practical",
    ],
    pattern: [
      { paper: "Written Exam", subject: "English (40), Odia (35), Maths (35), GK (35) & Computer (35)", questions: 180, marks: 180, duration: "3 Hours", negative: "-0.50" },
      { paper: "Skill Test", subject: "Practical Test in Basic Computer Skills", questions: 0, marks: 50, duration: "1 Hour", negative: "Qualifying (40%)" },
    ],
    papers: [
      {
        name: "Stage 1: Written Examination (180 Questions · 180 Marks)",
        description: "Objective MCQ paper covering English, Odia, Mathematics, General Knowledge, and Computer.",
        units: [
          {
            title: "English (40 Marks) & Odia Language (35 Marks)",
            weightage: "Merit",
            topics: [
              "English Grammar, Tenses, Modals, Prepositions, Active-Passive & Direct-Indirect",
              "English Reading Comprehension, Vocabulary, Idioms & Error Detection",
              "Odia Grammar: Karaka, Vibhakti, Samasa, Sandhi, Rudhi & Spelling Correction",
              "Odia Comprehension, Synonyms, Antonyms & Official Usage",
            ],
          },
          {
            title: "Mathematics (35 Marks), General Knowledge (35 Marks) & Computer (35 Marks)",
            weightage: "Merit",
            topics: [
              "Arithmetic: Number System, Percentage, Profit-Loss, Ratio, Average, Interest & Time-Work",
              "Odisha Panchayati Raj System, Rural Development Schemes, History & Geography",
              "Indian Constitution, Current Affairs, Economy & General Science",
              "Computer Fundamentals, MS Office (Word, Excel, PowerPoint), Internet & Email",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "otet-osstet-odisha",
    title: "Odisha Teacher Eligibility Test (OTET & OSSTET)",
    category: "Teaching & Education Exams",
    stateCode: "ODISHA",
    conductingBody: "Board of Secondary Education (BSE), Odisha",
    description: "Stage-wise exam pattern, negative marking rules, and topic checklist for OTET (Paper I Primary & Paper II Upper Primary) and OSSTET (Secondary School Teachers) with zero negative marking.",
    qualification: "Higher Secondary with D.El.Ed (OTET Paper I) or Graduation with B.Ed (OTET Paper II / OSSTET)",
    officialUrl: "https://www.bseodisha.ac.in",
    stages: ["Written OMR Eligibility Test (Paper I or Paper II)", "Eligibility Certificate Award (60% General / 50% Reserved)"],
    pyqTopicHint: "OTET OSSTET Child Development Pedagogy Odia English Mathematics EVS",
    highYieldFocus: [
      "Child Development & Pedagogy (30 Marks) across both papers",
      "Language I (Odia) & Language II (English) pedagogy + comprehension",
      "Zero negative marking — qualifying threshold 60% (90/150) for UR & 50% (75/150) for SC/ST/SEBC/PwD",
    ],
    pattern: [
      { paper: "OTET Paper I (Class I–V)", subject: "CDP (30), Odia (30), English (30), Maths (30) & EVS (30)", questions: 150, marks: 150, duration: "2.5 Hours", negative: "No Negative" },
      { paper: "OTET Paper II (Class VI–VIII)", subject: "CDP (30), Odia (30), English (30) & Maths-Science / Social Studies (60)", questions: 150, marks: 150, duration: "2.5 Hours", negative: "No Negative" },
      { paper: "OSSTET (Class IX–X)", subject: "Odia (20), English (20), Stream Subject (60) & CDP/School Mgmt (50)", questions: 150, marks: 150, duration: "2.5 Hours", negative: "No Negative" },
    ],
    papers: [
      {
        name: "Paper I: Primary Stage — Class I to V (150 Questions · 150 Marks)",
        description: "Compulsory 5 sections of 30 MCQs each with no negative marking.",
        units: [
          {
            title: "Child Development & Pedagogy (30 Marks)",
            weightage: "Core",
            topics: [
              "Understanding Child Growth & Development: Physical, Cognitive, Social & Emotional",
              "Theories of Learning (Piaget, Vygotsky, Kohlberg) & Individual Differences",
              "Inclusive Education, Children with Special Needs (CWSN) & Remedial Teaching",
              "Teaching-Learning Process, Lesson Planning, CCE & Assessment Strategies",
            ],
          },
          {
            title: "Language I (Odia — 30 Marks) & Language II (English — 30 Marks)",
            weightage: "Core",
            topics: [
              "Principles of Language Teaching, LSRW Skills & Multilingual Classroom",
              "Odia Comprehension, Grammar, Vocabulary & Pedagogical Assessment",
              "English Comprehension, Grammar Usage & Classroom Communication",
              "Teaching-Learning Materials (TLM) & Language Error Diagnosis",
            ],
          },
          {
            title: "Mathematics (30 Marks) & Environmental Studies (30 Marks)",
            weightage: "Core",
            topics: [
              "Number System, Shapes, Spatial Understanding, Measurement & Data Handling",
              "Mathematics Pedagogy: Place of Maths in Curriculum, Error Analysis & Evaluation",
              "EVS Content: Family, Food, Shelter, Water, Travel, Odisha Geography & Ecology",
              "EVS Pedagogy: Concept, Integrated Approach, Activity-Based Learning & CCE",
            ],
          },
        ],
      },
      {
        name: "Paper II: Upper Primary Stage — Class VI to VIII (150 Questions · 150 Marks)",
        description: "Child Development, Odia & English (90 Marks) plus Mathematics-Science or Social Studies (60 Marks).",
        units: [
          {
            title: "Mathematics & Science OR Social Studies Stream (60 Marks)",
            weightage: "Stream",
            topics: [
              "Maths & Science Stream: Number System, Algebra, Geometry, Mensuration & Pedagogy",
              "Maths & Science Stream: Food, Materials, Living World, Motion, Electricity & Light",
              "Social Studies Stream: Indian & Odisha History, Freedom Movement & Ancient Civilizations",
              "Social Studies Stream: Geography, Indian Polity, Constitution, Economy & Social Science Pedagogy",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "ojee-odisha",
    title: "OJEE (Odisha Joint Entrance Examination)",
    category: "Engineering, Technical & Medical / PSUs",
    stateCode: "ODISHA",
    conductingBody: "OJEE Committee, Government of Odisha",
    description: "Complete syllabus and CBT exam pattern for OJEE admission into B.Pharm, Lateral Entry B.Tech, MBA, MCA, M.Tech, and Integrated MBA programmes.",
    qualification: "10+2 Science (B.Pharm), Diploma/B.Sc (LE Tech), or Graduation (MBA/MCA)",
    officialUrl: "https://ojee.nic.in",
    stages: ["Computer Based Test (CBT)", "OJEE Web Counseling & Seat Allotment"],
    pyqTopicHint: "OJEE BPharm Lateral Entry MBA MCA Physics Chemistry Mathematics Reasoning",
    highYieldFocus: [
      "+4 marks for every correct answer and -1 negative mark for incorrect response",
      "B.Pharm: Physics, Chemistry & Mathematics/Biology (120 Qs)",
      "MBA / MCA: Quantitative Techniques, Analytical Reasoning, Verbal Ability & Computer/GK",
    ],
    pattern: [
      { paper: "B.Pharm CBT", subject: "Physics (40), Chemistry (40) & Mathematics / Biology (40)", questions: 120, marks: 480, duration: "2 Hours", negative: "-1" },
      { paper: "LE-Tech (Diploma)", subject: "Engineering Mathematics (40), Engineering Mechanics (40) & Basic Electrical/Electronics (40)", questions: 120, marks: 480, duration: "2 Hours", negative: "-1" },
      { paper: "MBA / MCA CBT", subject: "Quantitative Techniques, Analytical Reasoning, Verbal Ability & GK / Computer", questions: 120, marks: 480, duration: "2 Hours", negative: "-1" },
    ],
    papers: [
      {
        name: "OJEE Core Entrance Streams (120 Questions · 480 Marks)",
        description: "Course-wise CBT syllabus aligned with Odisha Higher Secondary and Diploma/UG standards.",
        units: [
          {
            title: "B.Pharm & Lateral Entry B.Tech Modules",
            weightage: "Technical",
            topics: [
              "Physics: Mechanics, Thermodynamics, Optics, Electrostatics, Current Electricity & Modern Physics",
              "Chemistry: Atomic Structure, Chemical Bonding, Equilibrium, Organic & Inorganic Chemistry",
              "Mathematics / Biology: Calculus, Algebra, Vectors, Probability / Botany & Zoology",
              "LE-Tech: Engineering Mathematics, Engineering Mechanics & Basic Electrical/Electronics",
            ],
          },
          {
            title: "MBA & MCA Management / Computing Modules",
            weightage: "PG",
            topics: [
              "Quantitative Techniques: Arithmetic, Algebra, Geometry, Number Theory & Data Interpretation",
              "Analytical & Logical Reasoning: Puzzles, Seating Arrangement, Syllogism & Critical Reasoning",
              "Verbal Reasoning & Reading Comprehension: Grammar, Vocabulary & Passage Analysis",
              "General Awareness & Business Fundamentals (MBA) / Computer Awareness & Mathematics (MCA)",
            ],
          },
        ],
      },
    ],
  },
];

export const ALL_EXAM_SYLLABI: ExamSyllabusRecord[] = [
  ...EXAM_SEEDS,
  ...GENERATED_UGC_NET_SEEDS,
  ...BANKING_EXAM_SEEDS,
  ...SSC_EXAM_SEEDS,
  ...RAILWAY_EXAM_SEEDS,
  ...ODISHA_EXAM_SEEDS,
  {
    id: "ousssc-combined-uniformed-services-2026",
    title: "OUSSSC Combined Uniformed Services (Below Graduate Level) 2026",
    description:
      "Indicative syllabus and exam scheme for Constable (Civil), Constable (Communication), Constable OISF, Firefighter, Firefighting Driver, Driver PMT, and Traffic Constable (Advt. No. 01-CRE-2026/OUSSSC).",
    category: "Odisha Police & Uniformed Services",
    stateCode: "OD",
    conductingBody: "OUSSSC",
    qualification: "10th / +2 (Science for Communication)",
    officialUrl: "https://ousssc.odisha.gov.in",
    officialSyllabusPdfUrl: "https://ousssc.odisha.gov.in",
    stages: ["Stage-I Written (MCQ)", "PM & PET (Qualifying)", "Driving Test (Bonus)", "Medical & DV"],
    highYieldFocus: [
      "Odia & English Grammar",
      "Odisha GK & Current Affairs",
      "Quant, Reasoning & Basic Computer",
      "Physics & CS (Communication)",
    ],
    pyqTopicHint: "OUSSSC Constable",
    pattern: [
      { stage: "Common Written", subject: "Odia, English, GK, Quant/Reasoning, Computer", paper: "Odia, English, GK, Quant/Reasoning, Computer", questions: 100, marks: 100, duration: "120 min", negative: "-0.25" },
      { stage: "Special (Communication)", subject: "Physics & Computer Science (+2 Sci)", paper: "Physics & Computer Science (+2 Sci)", questions: 100, marks: 300, duration: "120 min", negative: "-0.75" },
      { stage: "Special (Driver/PMT)", subject: "Vehicle Maintenance & Road Rules", paper: "Vehicle Maintenance & Road Rules", questions: 50, marks: 50, duration: "60 min", negative: "-0.25" },
    ],
    papers: [
      { title: "Stage-I (A) Common Written Examination (HSC / 10th Standard)", name: "Stage-I (A) Common Written Examination (HSC / 10th Standard)", description: "Stage-I (A) Common Written Examination (HSC / 10th Standard)", units: [
          {
            title: "Odia Language",
            topics: [
              "ଶବ୍ଦ, ଲିଙ୍ଗ, ବଚନ, ପୁରୁଷ",
              "ବିଶେଷ୍ୟ, ବିଶେଷଣ, ସର୍ବନାମ, କ୍ରିୟା, ଅବ୍ୟୟ, ଉପସର୍ଗ",
              "ପ୍ରତିଶବ୍ଦ, ବିପରୀତାର୍ଥବୋଧକ ଶବ୍ଦ, ସମୋଚ୍ଚାରିତ ଭିନ୍ନାର୍ଥକ ଶବ୍ଦ, ଅନେକାର୍ଥବୋଧକ ଶବ୍ଦ",
              "କାରକ ଓ ବିଭକ୍ତି, ଶତ୍ଵ ବିଧି ଓ ଷତ୍ଵ ବିଧି, ସନ୍ଧି, ସମାସ, କୃଦନ୍ତ, ତଦ୍ଧିତ",
              "ପଦ ପରିବର୍ତ୍ତନ, ବାକ୍ୟ, ପ୍ରତ୍ୟକ୍ଷୋକ୍ତି ଓ ପରୋକ୍ଷୋକ୍ତି, କ୍ରିୟାର ବାଚ୍ୟ",
              "ରୂଢ଼ି ପ୍ରୟୋଗ, ଲୋକବାଣୀ, ସାଧାରଣ ଅଶୁଦ୍ଧି, ପ୍ରଦତ୍ତ ପରିଚ୍ଛେଦର ଅର୍ଥବୋଧ",
            ],
          },
          {
            title: "English Language",
            topics: [
              "Vocabulary, Synonyms & Antonyms, One-word Substitution, Idioms & Phrases",
              "Grammar & Usage, Articles & Determiners, Prepositions, Tenses",
              "Subject-Verb Agreement, Active/Passive Voice, Direct/Indirect Speech",
              "Sentence Correction, Error Detection, Rearrangement, Comprehension",
            ],
          },
          {
            title: "General Knowledge",
            topics: [
              "Current Affairs (Odisha, National/International, Sports, Awards, Days, Books, Science/Tech)",
              "History (Ancient, Medieval, Modern, National Movement, Odisha History & Heritage)",
              "Geography (India Physical/Resources/Agriculture, Odisha Geography)",
              "Polity, Economy & General Science (Class X level, Environment)",
            ],
          },
          {
            title: "Quantitative Aptitude, Reasoning & Computer",
            topics: [
              "Quant: Number System, Simplification, Fractions/Decimals, HCF/LCM, Percentage, Ratio, Average, SI, Mensuration, Time & Work, Speed/Distance, Basic DI",
              "Reasoning: Verbal & Non-Verbal (Analogy, Classification, Series, Coding-Decoding, Blood Relations, Direction, Ranking, Mirror/Water Images)",
              "Basic Computer Literacy: Hardware/Software, OS, MS Office, Internet/Email, Digital Payments, Cyber Safety, Govt Digital Services",
            ],
          },
        ],
      },
      { title: "Stage-I (B) Special Written — Constable (Communication)", name: "Stage-I (B) Special Written — Constable (Communication)", description: "Stage-I (B) Special Written — Constable (Communication)", units: [
          {
            title: "Physics (+2 Science)",
            topics: [
              "Electrostatics, Current & Electricity, Magnetic Effects, EMI & AC, EM Waves",
              "Optics (Ray & Wave), Dual Nature, Atoms & Nuclei, Semiconductor Electronics, Communication Systems",
            ],
          },
          {
            title: "Computer Science",
            topics: [
              "Fundamentals, Hardware/Software, OS, Number Systems, Programming, Algorithms & Flowcharts",
              "Data Structures (Arrays, Stacks, Queues), DBMS, Networks, Cyber Security, Digital Communication",
            ],
          },
        ],
      },
      { title: "Stage-I (C) Special Written — Driver PMT & Firefighting Driver", name: "Stage-I (C) Special Written — Driver PMT & Firefighting Driver", description: "Stage-I (C) Special Written — Driver PMT & Firefighting Driver", units: [
          {
            title: "Vehicle Maintenance & Road Rules",
            topics: [
              "Engine core, fuel, transmission, braking, steering/suspension, electricals, lubrication, minor troubleshooting",
              "Traffic signals, signs, right of way, defensive driving, Motor Vehicle Act 1988, Odisha MV Rules 1993, penalties",
            ],
          },
        ],
      },
    ],
  },
].map((exam) => ({
  id: exam.id,
  slug: exam.id,
  contentType: "syllabus",
  title: `${exam.title} — Syllabus`,
  description: exam.description,
  category: exam.category,
  stateCode: exam.stateCode,
  conductingBody: exam.conductingBody,
  qualification: exam.qualification,
  officialUrl: exam.officialUrl,
  officialSyllabusPdfUrl: exam.officialSyllabusPdfUrl,
  updatedAt: "2026-11-20T00:00:00.000Z",
  stages: exam.stages,
  highYieldFocus: exam.highYieldFocus,
  pyqTopicHint: exam.pyqTopicHint,
  pattern: exam.pattern,
  metadata: {
    examId: exam.id,
    examName: exam.title,
    subject: exam.papers.flatMap((p: SyllabusPaper) => p.units.map((u: SyllabusUnit) => u.title)).slice(0, 6).join(", "),
    conductingBody: exam.conductingBody,
    papers: exam.papers,
  },
}));

export function getCatalogSyllabusById(idOrSlug: string): ExamSyllabusRecord | undefined {
  const normalized = decodeURIComponent(idOrSlug).trim().toLowerCase();
  return ALL_EXAM_SYLLABI.find(
    (item) =>
      item.id.toLowerCase() === normalized ||
      item.slug.toLowerCase() === normalized ||
      item.title.toLowerCase().includes(normalized),
  );
}