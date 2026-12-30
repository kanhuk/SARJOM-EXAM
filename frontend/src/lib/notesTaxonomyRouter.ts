import {
  PYQ_SUBJECTS,
  PYQ_TAXONOMY,
  getSubtopicsForTopic,
  getTopicsForSubject,
} from "./pyqTaxonomy";

export type TaxonomyResolution = {
  subject: string;
  topic: string;
  subTopic: string;
  confidence: "exact" | "rule" | "score" | "fallback";
  matchedBy: string;
};

type RuleSpec = {
  pattern: RegExp;
  subject: string;
  topicHints: string[];
  subTopicHints?: string[];
};

const STOP_WORDS = new Set([
  "and", "of", "the", "in", "to", "for", "on", "with", "other", "general",
  "indian", "india", "its", "their", "important", "major", "most", "repeated",
  "gk", "static", "vs", "from", "under", "notes", "part", "unit", "structure",
  "overview", "details", "system", "systems", "basics", "provision", "provisions",
  "constitution", "constitutional", "study", "note", "types", "features",
]);

const SUBJECT_ALIAS: Record<string, string> = {
  polity: "Polity & Governance",
  "indian polity": "Polity & Governance",
  "polity and governance": "Polity & Governance",
  "indian polity and history": "Polity & Governance",
  economics: "Economy & Agriculture",
  economy: "Economy & Agriculture",
  "indian economy": "Economy & Agriculture",
  "banking and economy": "Economy & Agriculture",
  agriculture: "Economy & Agriculture",
  geography: "Geography",
  "indian geography": "Geography",
  "geography of india": "Geography",
  "world geography": "Geography",
  "indian census": "Geography",
  "indian census and demographics": "Geography",
  "ancient history": "Ancient History",
  "ancient indian history": "Ancient History",
  "medieval history": "Medieval History",
  "medieval indian history": "Medieval History",
  "modern history": "Modern History",
  "modern indian history": "Modern History",
  "art and culture": "Art & Culture",
  "indian art and culture": "Art & Culture",
  "culture and heritage": "Art & Culture",
  "indian culture": "Art & Culture",
  "indian classical dance": "Art & Culture",
  "indian calendar & festivals": "Art & Culture",
  environment: "Environment",
  "ecology and environment": "Environment",
  science: "Science & Technology",
  "general science": "Science & Technology",
  "science & tech": "Science & Technology",
  "science and technology": "Science & Technology",
  chemistry: "Science & Technology",
  biology: "Science & Technology",
  physics: "Science & Technology",
  "international relations": "Int. Relations",
  "int. relations": "Int. Relations",
  "current affairs": "Current Affairs",
  sports: "Miscellaneous",
  miscellaneous: "Miscellaneous",
};

const GENERIC_SUBJECTS = new Set([
  "",
  "gk",
  "general",
  "general knowledge",
  "general studies",
  "static gk",
  "gs",
  "custom subject",
  "all",
]);

function normToken(s: string): string {
  return String(s || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function resolveCanonicalSubjectName(raw: string): string {
  const clean = String(raw || "").trim();
  const exact = PYQ_SUBJECTS.find((s) => s.toLowerCase() === clean.toLowerCase());
  if (exact) return exact;
  return SUBJECT_ALIAS[clean.toLowerCase()] || "";
}

function pickCanonicalTopic(subject: string, hints: string[]): string {
  const topics = getTopicsForSubject(subject);
  if (topics.length === 0) return hints[0] || "General";
  for (const hint of hints) {
    const h = normToken(hint);
    const exact = topics.find((t) => normToken(t) === h);
    if (exact) return exact;
    const partial = topics.find((t) => normToken(t).includes(h));
    if (partial) return partial;
  }
  return topics[0];
}

function pickCanonicalSubtopic(subject: string, topic: string, hints: string[] = []): string {
  const subs = getSubtopicsForTopic(subject, topic);
  if (subs.length === 0) return hints[0] || topic;
  for (const hint of hints) {
    const h = normToken(hint);
    const exact = subs.find((st) => normToken(st) === h);
    if (exact) return exact;
    const partial = subs.find((st) => normToken(st).includes(h));
    if (partial) return partial;
  }
  return subs[0];
}

// High-precision rules mapped strictly to PYQ_TAXONOMY runtime keys (ASCII-safe hints)
const TAXONOMY_RULES: RuleSpec[] = [
  // Polity & Governance
  {
    pattern: /\b(constitutional writ|article\s*32|article\s*226|habeas corpus|mandamus|certiorari|quo warranto|fundamental right|right to equality)\b/i,
    subject: "Polity & Governance",
    topicHints: ["fundamental rights duties and directive principles"],
    subTopicHints: ["fundamental rights", "equality", "remedies"],
  },
  {
    pattern: /\b(directive principle|dpsp|articles?\s*36[\s\-\u2013]*51)\b/i,
    subject: "Polity & Governance",
    topicHints: ["fundamental rights duties and directive principles"],
    subTopicHints: ["directive principles"],
  },
  {
    pattern: /\b(fundamental dut|article\s*51\s*a|swaran singh)\b/i,
    subject: "Polity & Governance",
    topicHints: ["fundamental rights duties and directive principles"],
    subTopicHints: ["fundamental duties"],
  },
  {
    pattern: /\b(high court|supreme court|judiciary|tribunal|lok adalat|judicial review|collegium)\b/i,
    subject: "Polity & Governance",
    topicHints: ["judiciary"],
    subTopicHints: ["high court", "supreme court"],
  },
  {
    pattern: /\b(attorney general|part\s*(v|5)\b|union executive|prime minister|president|vice[\s-]*president|governor|chief minister|council of ministers|constitutional post|incumbent)\b/i,
    subject: "Polity & Governance",
    topicHints: ["union and state executive"],
    subTopicHints: ["president", "prime minister", "attorney general", "other"],
  },
  {
    pattern: /\b(lok sabha|rajya sabha|parliament|money bill|speaker|joint sitting|parliamentary committee)\b/i,
    subject: "Polity & Governance",
    topicHints: ["parliament"],
    subTopicHints: ["lok sabha", "parliament"],
  },
  {
    pattern: /\b(panchayati raj|73rd amendment|74th amendment|municipality|gram sabha|balwant rai|local government)\b/i,
    subject: "Polity & Governance",
    topicHints: ["local government"],
    subTopicHints: ["panchayati raj"],
  },
  {
    pattern: /\b(election commission|anti[\s-]*defection|tenth schedule|political part|electoral)\b/i,
    subject: "Polity & Governance",
    topicHints: ["elections and political parties"],
    subTopicHints: ["election commission"],
  },
  {
    pattern: /\b(comptroller and auditor|\bcag\b|finance commission|upsc|public service commission|niti aayog|constitutional bod)\b/i,
    subject: "Polity & Governance",
    topicHints: ["constitutional and statutory bodies"],
    subTopicHints: ["cag", "comptroller", "other"],
  },
  {
    pattern: /\b(constitutional amendment|amendments?\b|state reorganization|article\s*368|basic structure|42nd amendment|44th amendment)\b/i,
    subject: "Polity & Governance",
    topicHints: ["amendment of the constitution"],
    subTopicHints: ["amendment acts", "amendment"],
  },
  {
    pattern: /\b(article\s*371|special provision|emergency provision|article\s*352|article\s*356|article\s*360|centre[\s-]*state|federalism)\b/i,
    subject: "Polity & Governance",
    topicHints: ["federalism emergency and special provisions"],
    subTopicHints: ["special provisions", "emergency"],
  },
  {
    pattern: /\b(preamble|parts of (?:the )?indian constitution|age limit|schedules? of (?:the )?constitution|constituent assembly|drafting committee)\b/i,
    subject: "Polity & Governance",
    topicHints: ["making and features of the constitution"],
    subTopicHints: ["preamble", "parts", "constituent assembly"],
  },
  {
    pattern: /\b(right to information|\brti\b\s*act)\b/i,
    subject: "Polity & Governance",
    topicHints: ["right to information"],
  },
  {
    pattern: /\b(yojana|abhiyan|pm[\s-]*kisan|ayushman|mgnrega|ujjwala|welfare scheme)\b/i,
    subject: "Polity & Governance",
    topicHints: ["welfare schemes"],
    subTopicHints: ["social welfare"],
  },

  // Modern History (check GOI Acts / Land Revenue / Viceroys / INC)
  {
    pattern: /\b(goi act\s*1909|goi act\s*1919|goi act\s*1935|government of india act|morley[\s-]*minto|montagu[\s-]*chelmsford|regulating act|charter act|pitt'?s india act)\b/i,
    subject: "Modern History",
    topicHints: ["constitutional development under british rule"],
  },
  {
    pattern: /\b(land revenue|permanent settlement|ryotwari|mahalwari|zamindari|drain of wealth|colonial economy)\b/i,
    subject: "Modern History",
    topicHints: ["colonial economy and land revenue"],
  },
  {
    pattern: /\b(governors?[\s-]*general|viceroys?|wood'?s despatch|vernacular press act|ilbert bill)\b/i,
    subject: "Modern History",
    topicHints: ["education press and administration"],
    subTopicHints: ["administration", "governor", "viceroy"],
  },
  {
    pattern: /\b(dadabhai naoroji|early nationalist|indian national congress|\binc\b\s*session|swadeshi|partition of bengal|1900[\s\-\u2013]*1935|1905[\s\-\u2013]*1920|freedom struggle milestone)\b/i,
    subject: "Modern History",
    topicHints: ["early nationalism and swadeshi"],
    subTopicHints: ["congress", "moderate", "swadeshi"],
  },
  {
    pattern: /\b(1857|mangal pandey|rani lakshmibai|sepoy mutiny)\b/i,
    subject: "Modern History",
    topicHints: ["revolt of 1857"],
  },
  {
    pattern: /\b(gandhi|champaran|non[\s-]*cooperation|civil disobedience|dandi|quit india|khilafat|rowlatt|1921[\s\-\u2013]*1935)\b/i,
    subject: "Modern History",
    topicHints: ["gandhian phase"],
  },
  {
    pattern: /\b(brahmo samaj|arya samaj|raja ram mohan|vivekananda|satyashodhak|prarthana samaj)\b/i,
    subject: "Modern History",
    topicHints: ["social and religious reform movements"],
  },
  {
    pattern: /\b(subhas chandra bose|\bina\b|cabinet mission|cripps|mountbatten|partition and independence)\b/i,
    subject: "Modern History",
    topicHints: ["towards independence"],
  },

  // Medieval History
  {
    pattern: /\b(chola administration|land grant.*chola|brahmadeya|vellanvagai|ur\b.*sabha|nagaram)\b/i,
    subject: "Medieval History",
    topicHints: ["early medieval kingdoms"],
    subTopicHints: ["chola", "south"],
  },
  {
    pattern: /\b(delhi sultanate|qutb|iltutmish|balban|alauddin khilji|tughlaq|lodi|slave dynasty)\b/i,
    subject: "Medieval History",
    topicHints: ["delhi sultanate"],
  },
  {
    pattern: /\b(vijayanagar|vijayanagara|krishnadevaraya|bahmani|hampi|sangama.*saluva.*tuluva)\b/i,
    subject: "Medieval History",
    topicHints: ["vijayanagara and bahmani"],
  },
  {
    pattern: /\b(mughal|babur|panipat.*babur|akbar|jahangir|shah jahan|aurangzeb|mansabdari|din[\s-]*i[\s-]*ilahi)\b/i,
    subject: "Medieval History",
    topicHints: ["mughal empire"],
  },
  {
    pattern: /\b(maratha|shivaji|peshwa|bhakti|sufi|kabir|guru nanak|chaitanya)\b/i,
    subject: "Medieval History",
    topicHints: ["marathas and regional states", "bhakti and sufi"],
  },

  // Ancient History
  {
    pattern: /\b(indus valley|harappa|mohenjo|lothal|kalibangan|dholavira|tributaries ancient names)\b/i,
    subject: "Ancient History",
    topicHints: ["indus valley civilisation"],
  },
  {
    pattern: /\b(rigveda|vedic|upanishad|yajurveda|samaveda|atharvaveda|aryan)\b/i,
    subject: "Ancient History",
    topicHints: ["vedic period"],
  },
  {
    pattern: /\b(gautam buddha|buddhism|jainism|mahavira|tirthankara|tripitaka|stupa|bodhisattva)\b/i,
    subject: "Ancient History",
    topicHints: ["jainism and buddhism"],
    subTopicHints: ["buddhism", "buddha"],
  },
  {
    pattern: /\b(sangam age|chera.*chola.*pandya|satavahana|kushana|kanishka|pallava)\b/i,
    subject: "Ancient History",
    topicHints: ["post mauryan and sangam period"],
    subTopicHints: ["sangam"],
  },
  {
    pattern: /\b(maurya|ashoka|chandragupta maurya|arthashastra|kautilya|kalinga)\b/i,
    subject: "Ancient History",
    topicHints: ["mauryan empire"],
  },
  {
    pattern: /\b(gupta empire|samudragupta|chandragupta ii|kalidasa|harshavardhana)\b/i,
    subject: "Ancient History",
    topicHints: ["gupta and post gupta"],
  },
  {
    pattern: /\b(indian dynast|dynasties and founders)\b/i,
    subject: "Ancient History",
    topicHints: ["sources of ancient indian history"],
  },

  // Art & Culture
  {
    pattern: /\b(indian painting|traditional art form|madhubani|warli|pattachitra|miniature painting|ajanta painting)\b/i,
    subject: "Art & Culture",
    topicHints: ["paintings"],
  },
  {
    pattern: /\b(odissi|kathak|bharatanatyam|kuchipudi|kathakali|manipuri|mohiniyattam|classical dance|folk dance|martial art dance|musical instrument|tabla|sitar|sarangi|hindustani|carnatic)\b/i,
    subject: "Art & Culture",
    topicHints: ["music dance and theatre"],
    subTopicHints: ["classical dance", "music", "dance"],
  },
  {
    pattern: /\b(festival|hindu lunar|hindu calendar|bhadrapada|phalguna|new year festival|regional new year|crafts|gi tag)\b/i,
    subject: "Art & Culture",
    topicHints: ["festivals crafts and heritage"],
    subTopicHints: ["festival"],
  },
  {
    pattern: /\b(nagara|dravida|vesara|temple architecture|konark|khajuraho|unesco|world heritage)\b/i,
    subject: "Art & Culture",
    topicHints: ["indian architecture"],
  },

  // Geography
  {
    pattern: /\b(solstice|equinox|earth movement|rotation|revolution|latitude|longitude|solar system|planet|eclipse)\b/i,
    subject: "Geography",
    topicHints: ["the universe and the earth"],
    subTopicHints: ["earth", "rotation", "solstice"],
  },
  {
    pattern: /\b(rock cycle|igneous|sedimentary|metamorphic|geomorphology|earthquake|volcano|tsunami|plate tectonic)\b/i,
    subject: "Geography",
    topicHints: ["geomorphology"],
    subTopicHints: ["rock", "earthquake"],
  },
  {
    pattern: /\b(layers of the atmosphere|climatology|monsoon|el nino|cyclone|troposphere|stratosphere|ozone|wind|rainfall)\b/i,
    subject: "Geography",
    topicHints: ["climatology"],
    subTopicHints: ["atmosphere", "monsoon"],
  },
  {
    pattern: /\b(grassland|pampas|prairies|steppes|savanna|velds|downs)\b/i,
    subject: "Geography",
    topicHints: ["places in the world"],
  },
  {
    pattern: /\b(himalaya|highest peak|meghalaya|neighbouring countr|international line|radcliffe|macmahon|durand|western ghat|eastern ghat|mountain pass|island)\b/i,
    subject: "Geography",
    topicHints: ["physical geography of india"],
    subTopicHints: ["himalaya", "peak", "boundar"],
  },
  {
    pattern: /\b(river|dams?\b|prayag|confluence|drainage|lake|chilika|waterfall|lifeline.*sorrow|ganga|brahmaputra|godavari|mahanadi|kaveri|narmada|tapi)\b/i,
    subject: "Geography",
    topicHints: ["rivers lakes and drainage"],
    subTopicHints: ["river", "lake", "dam"],
  },
  {
    pattern: /\b(census\s*2011|indian census|sex ratio|literacy|population density|demograph|urbanisation)\b/i,
    subject: "Geography",
    topicHints: ["population settlement and society"],
    subTopicHints: ["census", "population"],
  },
  {
    pattern: /\b(important mine|mineral deposit|coal|iron ore|bauxite|petroleum|refinery|port)\b/i,
    subject: "Geography",
    topicHints: ["economic geography"],
    subTopicHints: ["mineral"],
  },
  {
    pattern: /\b(sobriquet|nickname.*cit|important cities of india)\b/i,
    subject: "Geography",
    topicHints: ["places in india"],
  },

  // Economy & Agriculture
  {
    pattern: /\b(sectors? of (?:the )?indian economy|primary.*secondary.*tertiary|five year plan|planning in india|macro and micro|economics terms|\bgdp\b|\bgnp\b|national income)\b/i,
    subject: "Economy & Agriculture",
    topicHints: ["growth development and national income"],
    subTopicHints: ["planning", "five year", "national income", "sectors"],
  },
  {
    pattern: /\b(unemployment|poverty|inequality|disguised|structural unemployment|gini|lorenz)\b/i,
    subject: "Economy & Agriculture",
    topicHints: ["poverty inequality and employment"],
    subTopicHints: ["unemployment", "poverty"],
  },
  {
    pattern: /\b(reserve bank|\brbi\b|monetary policy|money supply|m1|m2|m3|repo rate|crr|slr|banking system|inflation|cpi|wpi)\b/i,
    subject: "Economy & Agriculture",
    topicHints: ["money banking and monetary policy"],
    subTopicHints: ["rbi", "monetary", "banking"],
  },
  {
    pattern: /\b(\bgst\b|budget|fiscal deficit|taxation|public finance|balance of payment|\bfdi\b)\b/i,
    subject: "Economy & Agriculture",
    topicHints: ["public finance budget and taxation"],
  },
  {
    pattern: /\b(crop season|kharif|rabi|zaid|green revolution|food grain|oilseed|cropping pattern)\b/i,
    subject: "Economy & Agriculture",
    topicHints: ["crops and cropping patterns"],
    subTopicHints: ["crop", "kharif", "food grain"],
  },

  // Environment
  {
    pattern: /\b(trophic level|food chain|food web|ecosystem|ecology|biodiversity|national park|wildlife sanctuary|biosphere reserve|ramsar|wetland)\b/i,
    subject: "Environment",
    topicHints: ["ecology and ecosystems", "protected areas", "biodiversity"],
  },
  {
    pattern: /\b(climate change|global warming|greenhouse|paris agreement|kyoto|montreal protocol|pollution|acid rain)\b/i,
    subject: "Environment",
    topicHints: ["climate change", "pollution and waste management"],
  },

  // Science & Technology
  {
    pattern: /\b(si units?|fundamental and derived unit|scientific instrument|barometer|hygrometer|anemometer|refraction|ohm'?s law|thermodynamics)\b/i,
    subject: "Science & Technology",
    topicHints: ["physics"],
  },
  {
    pattern: /\b(vitriol|hydrocarbon|organic chemistry|inorganic chemistry|physical change|periodic table|atomic number|lime and calcium|chemical compound|bleaching powder|plaster of paris|acid.*base|isotope|alloy)\b/i,
    subject: "Science & Technology",
    topicHints: ["chemistry"],
  },
  {
    pattern: /\b(human brain|hormone|digestive system|glands?|cell organelle|mitochondria|animal kingdom|photosynthesis|chromosome|dna|rna|blood group)\b/i,
    subject: "Science & Technology",
    topicHints: ["biology"],
  },
  {
    pattern: /\b(vitamins?|mineral deficienc|human health|nutrition|vaccine|virus|bacteria|malaria|tuberculosis|diabetes)\b/i,
    subject: "Science & Technology",
    topicHints: ["health and diseases"],
  },
  {
    pattern: /\b(\bisro\b|chandrayaan|pslv|gslv|satellite|space mission)\b/i,
    subject: "Science & Technology",
    topicHints: ["space technology"],
  },
  {
    pattern: /\b(\bdrdo\b|missile|agni|brahmos|defence technology)\b/i,
    subject: "Science & Technology",
    topicHints: ["defence and other technology"],
  },

  // Int. Relations
  {
    pattern: /\b(united nations|unesco|unicef|\bwho\b|\bimf\b|world bank|brics|g20|saarc|bimstec|asean|quad|nato|sco)\b/i,
    subject: "Int. Relations",
    topicHints: ["international organisations and summits"],
  },

  // Miscellaneous
  {
    pattern: /\b(olympic|\bcwg\b|commonwealth|asian games|sports term|number of players|fifa|cricket|hockey|badminton|tennis)\b/i,
    subject: "Miscellaneous",
    topicHints: ["sports"],
  },
  {
    pattern: /\b(nobel prize|bharat ratna|padma|jnanpith|booker|oscar|award|books? (?:and|&) authors?|autobiograph|fathers? of various|firsts? in india|first in india|first female)\b/i,
    subject: "Miscellaneous",
    topicHints: ["awards books and personalities"],
    subTopicHints: ["award", "book", "personalit"],
  },
];

type FlatEntry = {
  subject: string;
  topic: string;
  subTopic: string;
  tokens: string[];
};

let _flatCache: FlatEntry[] | null = null;
function getFlatTaxonomy(): FlatEntry[] {
  if (_flatCache) return _flatCache;
  const out: FlatEntry[] = [];
  for (const [subject, topics] of Object.entries(PYQ_TAXONOMY)) {
    for (const [topic, subtopics] of Object.entries(topics)) {
      for (const subTopic of subtopics) {
        const tokens = Array.from(
          new Set(
            normToken(`${subject} ${topic} ${subTopic}`)
              .split(" ")
              .filter((w) => w.length > 2 && !STOP_WORDS.has(w))
          )
        );
        out.push({ subject, topic, subTopic, tokens });
      }
    }
  }
  _flatCache = out;
  return out;
}

export function resolveCanonicalNoteTaxonomy(input: {
  subject?: string;
  chapter?: string;
  topic?: string;
  subTopic?: string;
  title?: string;
  sectionHeadings?: string[];
  bodySample?: string;
  respectExplicitSubject?: boolean;
}): TaxonomyResolution {
  const rawSubj = String(input.subject || "").trim();
  const rawTopic = String(input.topic || "").trim();
  const rawSub = String(input.subTopic || "").trim();
  const rawChapter = String(input.chapter || "").trim();

  const mappedSubj = resolveCanonicalSubjectName(rawSubj);
  const isGenericSubj = GENERIC_SUBJECTS.has(rawSubj.toLowerCase());

  // 1. Exact canonical match check (admin selected exact PYQ_TAXONOMY Subject + Topic)
  if (mappedSubj && rawTopic) {
    const validTopics = getTopicsForSubject(mappedSubj);
    const exactTopic = validTopics.find((t) => normToken(t) === normToken(rawTopic));
    if (exactTopic) {
      const validSubs = getSubtopicsForTopic(mappedSubj, exactTopic);
      const exactSub =
        validSubs.find((st) => normToken(st) === normToken(rawSub)) ||
        pickCanonicalSubtopic(mappedSubj, exactTopic, [rawSub, rawChapter]);
      return {
        subject: mappedSubj,
        topic: exactTopic,
        subTopic: exactSub,
        confidence: "exact",
        matchedBy: "exact-taxonomy",
      };
    }
  }

  // Build weighted search corpus (chapter/topic/subTopic/headings first, then body sample)
  const metaCorpus = [
    rawChapter,
    rawTopic,
    rawSub,
    input.title || "",
    ...(input.sectionHeadings || []).slice(0, 8),
  ]
    .filter(Boolean)
    .join(" | ");
  const fullCorpus = `${metaCorpus} | ${(input.bodySample || "").slice(0, 600)}`;

  // 2. If admin explicitly chose a canonical subject and wants to stay inside it, try same-subject rules first
  if (input.respectExplicitSubject && mappedSubj && !isGenericSubj) {
    for (const rule of TAXONOMY_RULES) {
      if (rule.subject === mappedSubj && rule.pattern.test(metaCorpus)) {
        const topic = pickCanonicalTopic(rule.subject, rule.topicHints);
        const subTopic = pickCanonicalSubtopic(
          rule.subject,
          topic,
          [rawSub, ...(rule.subTopicHints || [])]
        );
        return { subject: rule.subject, topic, subTopic, confidence: "rule", matchedBy: "subject-rule-meta" };
      }
    }
  }

  // 3. Cross-subject high-precision rules on metadata first, then full text
  for (const corpusLabel of ["meta", "body"] as const) {
    const text = corpusLabel === "meta" ? metaCorpus : fullCorpus;
    if (!text.trim()) continue;
    for (const rule of TAXONOMY_RULES) {
      if (rule.pattern.test(text)) {
        const topic = pickCanonicalTopic(rule.subject, rule.topicHints);
        const subTopic = pickCanonicalSubtopic(
          rule.subject,
          topic,
          [rawSub, ...(rule.subTopicHints || [])]
        );
        return {
          subject: rule.subject,
          topic,
          subTopic,
          confidence: "rule",
          matchedBy: `rule-${corpusLabel}`,
        };
      }
    }
  }

  // 4. Token scoring against all 373 canonical subtopics
  const lowFull = normToken(fullCorpus);
  const fullSet = new Set(lowFull.split(" ").filter((w) => w.length > 2 && !STOP_WORDS.has(w)));
  let best: FlatEntry | null = null;
  let bestScore = 0;

  for (const entry of getFlatTaxonomy()) {
    let score = 0;
    for (const tok of entry.tokens) {
      if (fullSet.has(tok)) score += 1;
    }
    if (mappedSubj && entry.subject === mappedSubj) score += 1.5;
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }

  if (best && bestScore >= 2) {
    return {
      subject: best.subject,
      topic: best.topic,
      subTopic: best.subTopic,
      confidence: "score",
      matchedBy: `token-score-${bestScore.toFixed(1)}`,
    };
  }

  // 5. Fallback
  const fallbackSubj = mappedSubj || "Miscellaneous";
  const fallbackTopic = pickCanonicalTopic(fallbackSubj, [rawTopic, rawChapter, "Unclassified"]);
  const fallbackSub = pickCanonicalSubtopic(fallbackSubj, fallbackTopic, [rawSub, rawTopic]);
  return {
    subject: fallbackSubj,
    topic: fallbackTopic,
    subTopic: fallbackSub,
    confidence: "fallback",
    matchedBy: "fallback",
  };
}

export function buildCanonicalNoteSlug(subject: string, topic: string): string {
  return `${subject}--${topic}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}