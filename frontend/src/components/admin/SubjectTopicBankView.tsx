"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { generateSarjomProPdf } from "@/lib/sarjomPdfGenerator";
import { resolveCanonicalTopic } from "@/lib/pyqTopicNormalizer";
import {

  BookOpen,
  ArrowLeft,
  Printer,
  Search,
  CheckSquare,
  Square,
  Copy,
  Check,
  Pencil,
  Layers,
  Filter,
} from "lucide-react";


function resolveAnswerIndex(meta: any): number {
  const raw =
    meta?.answerIndex ??
    meta?.answer_index ??
    meta?.correctAnswer ??
    meta?.correct_answer ??
    meta?.answerKey ??
    meta?.answer;
  if (typeof raw === "number" && Number.isFinite(raw)) {
    if (raw >= 0 && raw <= 3) return raw;
    if (raw >= 1 && raw <= 4) return raw - 1;
  }
  if (typeof raw === "string") {
    const s = raw.trim().toUpperCase();
    if (["A", "B", "C", "D"].includes(s)) return s.charCodeAt(0) - 65;
    if (["1", "2", "3", "4"].includes(s)) return Number(s) - 1;
    const m = s.match(/\b([A-D])\b/);
    if (m) return m[1].charCodeAt(0) - 65;
  }
  return 0;
}

export type BankPyqRecord = {
  id: string;
  title: string;
  source?: "database" | "catalog";
  updated_at?: string;
  metadata?: {
    question?: string;
    question_or?: string;
    options?: string[];
    options_or?: string[];
    answerIndex?: number;
    examName?: string;
    year?: string;
    paper?: string;
    subject?: string;
    topic?: string;
    explanation?: string;
    optionExplanations?: string[];
  };
};

type Props = {
  records: BankPyqRecord[];
  onEditRecord: (rec: BankPyqRecord) => void;
};

function normalizeLabel(raw: string | undefined, fallback: string): string {
  const clean = (raw || "").trim().replace(/\s+/g, " ");
  return clean || fallback;
}

function formatCleanText(val: string | undefined): string {
  if (!val) return "";
  return val
    .replace(/\$?(\d+)\s*\^\s*\{\\circ\}\s*(\d+)\s*\\prime\s*([NSEW])\$?/g, "$1°$2'$3")
    .replace(/\^\{\\circ\}|\\circ/g, "°")
    .replace(/\\prime/g, "'")
    .replace(/\$\$([^$]+)\$\$/g, "$1")
    .replace(/\$([^$]+)\$/g, "$1")
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, "$1/$2")
    .replace(/\\times/g, "×")
    .replace(/\\div/g, "÷")
    .trim();
}

function canonicalSubject(raw: string | undefined): string {
  const base = normalizeLabel(raw, "General Studies");
  const lower = base.toLowerCase();

  if (
    lower.includes("general awareness") ||
    lower.includes("general studies") ||
    lower.includes("general knowledge") ||
    lower.includes("current affairs") ||
    lower === "gk" ||
    lower === "gs"
  ) {
    return "General Studies";
  }
  if (lower.includes("english")) return "English Language & Grammar";
  if (lower.includes("odia") || lower.includes("oriya") || base.includes("ଓଡ଼ିଆ")) return "Odia Language & Grammar";
  if (lower.includes("reasoning") || lower.includes("mental ability")) {
    return "Reasoning & Aptitude";
  }
  if (
    lower.includes("math") ||
    lower.includes("quantitative") ||
    lower.includes("arithmetic") ||
    lower.includes("data interpretation")
  ) {
    return "Mathematics & Data Interpretation";
  }
  if (lower.includes("computer")) return "Computer Knowledge";
  if (lower.includes("sociology")) return "Sociology";
  return base;
}

function canonicalTopic(raw: string | undefined, subject?: string): string {
  const base = normalizeLabel(raw, "General Concepts");
  // Strip parenthetical sub-details like "Mensuration (Circle)" -> "Mensuration"
  const core = base.replace(/\s*\([^)]*\)\s*/g, " ").replace(/\s+/g, " ").trim() || base;
  const lower = core.toLowerCase();
  const subjLower = (subject || "").toLowerCase();
  const isOdia = /odia|oriya|ଓଡ଼ିଆ/i.test(subject || "");

  const odiaOnly = core.replace(/[A-Za-z0-9&/\-:]+/g, "").replace(/\s+/g, " ").trim();
  const englishOnly = core
    .replace(/[\u0B00-\u0B7F]+/g, "")
    .replace(/[()]/g, "")
    .replace(/\s+/g, " ")
    .trim();

  // --- 1. ODIA & ENGLISH LANGUAGE / GRAMMAR ---
  if (isOdia || subjLower.includes("english")) {
    if (lower.includes("speech") || lower.includes("narration") || base.includes("ପ୍ରତ୍ୟକ୍ଷ") || base.includes("ପରୋକ୍ଷ")) {
      return isOdia ? "ପ୍ରତ୍ୟକ୍ଷ ଓ ପରୋକ୍ଷ ଉକ୍ତି" : "Direct & Indirect Speech";
    }
    if (lower.includes("voice") || lower.includes("active") || lower.includes("passive") || base.includes("ବାଚ୍ୟ")) {
      return isOdia ? "ବାଚ୍ୟ ପରିବର୍ତ୍ତନ" : "Active & Passive Voice";
    }
    if (lower.includes("transformation") || base.includes("ରୂପାନ୍ତରଣ") || base.includes("ଉକ୍ତି ପରିବର୍ତ୍ତନ")) {
      return isOdia ? "ବାକ୍ୟ ରୂପାନ୍ତରଣ" : "Sentence Transformation";
    }
    if (lower.includes("synonym") || base.includes("ପ୍ରତିଶବ୍ଦ")) return isOdia ? "ପ୍ରତିଶବ୍ଦ" : "Synonyms & Antonyms";
    if (lower.includes("antonym") || base.includes("ବିପରୀତ")) return isOdia ? "ବିପରୀତ ଶବ୍ଦ" : "Synonyms & Antonyms";
    if (lower.includes("spelling") || base.includes("ଶୁଦ୍ଧ ଶବ୍ଦ")) return isOdia ? "ଶୁଦ୍ଧ ଶବ୍ଦ" : "Spelling & Word Usage";
    if (lower.includes("idiom") || lower.includes("proverb") || lower.includes("collocation") || base.includes("ରୂଢ଼ି")) {
      return isOdia ? "ରୂଢ଼ି ଓ ପ୍ରବାଦ" : "Idioms, Phrases & Proverbs";
    }
    if (lower.includes("one-word") || lower.includes("one word") || base.includes("ଏକ ପଦ")) {
      return isOdia ? "ଏକ ପଦୀକରଣ" : "One-Word Substitution";
    }
    if (lower.includes("comprehension") || lower.includes("cloze") || base.includes("ଅନୁଚ୍ଛେଦ")) {
      return isOdia ? "ଅନୁଚ୍ଛେଦ" : "Reading Comprehension & Cloze Test";
    }
    if (lower.includes("error") || lower.includes("grammatical correctness") || lower.includes("subject-verb")) {
      return isOdia ? "ବାକ୍ୟ ଶୁଦ୍ଧିକରଣ" : "Error Detection & Sentence Correction";
    }
    if (lower.includes("article") || lower.includes("determiner") || lower.includes("demonstrative") || lower.includes("quantifier")) {
      return isOdia ? "ବିଶେଷଣ ଓ ନିର୍ଦ୍ଦେଶକ" : "Articles & Determiners";
    }
    if (lower.includes("adverb") || lower.includes("inversion")) return isOdia ? "କ୍ରିୟା ବିଶେଷଣ" : "Adverbs & Inversion";
    if (lower.includes("adjective") || lower.includes("degree") || base.includes("ବିଶେଷଣ")) return isOdia ? "ବିଶେଷଣ" : "Adjectives & Degrees of Comparison";
    if (lower.includes("pronoun") || base.includes("ସର୍ବନାମ")) return isOdia ? "ସର୍ବନାମ" : "Pronouns";
    if (lower.includes("noun") || lower.includes("apostrophe") || base.includes("ବିଶେଷ୍ୟ")) return isOdia ? "ବିଶେଷ୍ୟ" : "Nouns & Possessives";
    if (lower.includes("preposition") || lower.includes("indeclinable") || base.includes("ଅବ୍ୟୟ")) {
      return isOdia ? "ଅବ୍ୟୟ" : "Prepositions";
    }
    if (lower.includes("conjunction") || lower.includes("connector") || lower.includes("adverbial")) {
      return isOdia ? "ସଂଯୋଜକ ଅବ୍ୟୟ" : "Conjunctions & Connectors";
    }
    if (lower.includes("conditional") || lower.includes("subjunctive")) return isOdia ? "ସର୍ତ୍ତମୂଳକ ବାକ୍ୟ" : "Conditionals & Subjunctive";
    if (lower.includes("modal")) return isOdia ? "ସହାୟକ କ୍ରିୟା" : "Modals & Auxiliaries";
    if (lower.includes("tense") || base.includes("କାଳ")) return isOdia ? "କାଳ ଓ ପୁରୁଷ" : "Tenses & Verb Forms";
    if (lower.includes("infinitive") || lower.includes("gerund") || lower.includes("verb") || base.includes("କ୍ରିୟା") || base.includes("ଧାତୁ")) {
      return isOdia ? "କ୍ରିୟା ଓ ଧାତୁ" : "Verbs, Infinitives & Gerunds";
    }
    if (lower.includes("karak") || lower.includes("vibhakti") || base.includes("କାରକ") || base.includes("ବିଭକ୍ତି")) {
      return isOdia ? "କାରକ ଓ ବିଭକ୍ତି" : "Case & Inflection";
    }
    if (lower.includes("samasa") || lower.includes("compound") || base.includes("ସମାସ")) return isOdia ? "ସମାସ" : "Compounds";
    if (lower.includes("sandhi") || base.includes("ସନ୍ଧି")) return isOdia ? "ସନ୍ଧି ବିଚ୍ଛେଦ" : "Sandhi";
    if (lower.includes("kridanta") || lower.includes("taddhita") || base.includes("କୃଦନ୍ତ") || base.includes("ତଦ୍ଧିତ")) {
      return isOdia ? "କୃଦନ୍ତ ଓ ତଦ୍ଧିତ" : "Suffixes & Derivatives";
    }
    if (lower.includes("sentence") || lower.includes("syntax") || lower.includes("exclamatory") || lower.includes("interrogative") || lower.includes("appositive") || base.includes("ବାକ୍ୟ")) {
      return isOdia ? "ବାକ୍ୟ ବିଚାର" : "Sentence Structure & Syntax";
    }
    if (lower.includes("word formation") || base.includes("ଶବ୍ଦ ଗଠନ") || base.includes("ଉପସର୍ଗ")) {
      return isOdia ? "ଶବ୍ଦ ଗଠନ ଓ ଉପସର୍ଗ" : "Word Formation & Affixes";
    }
    if (lower.includes("number") || lower.includes("gender") || base.includes("ବଚନ") || base.includes("ଲିଙ୍ଗ")) {
      return isOdia ? "ଲିଙ୍ଗ ଓ ବଚନ" : "Gender & Number";
    }
    if (lower.includes("figure") && lower.includes("speech")) return "Figures of Speech";
    if (lower.includes("grammar") || lower.includes("byakarana") || lower.includes("official set") || base.includes("ବ୍ୟାକରଣ")) {
      return isOdia ? "ଓଡ଼ିଆ ବ୍ୟାକରଣ" : "General Grammar & Usage";
    }
  }

  // --- 2. GENERAL STUDIES ---
  if (subjLower.includes("general studies")) {
    if (
      lower.includes("odisha") ||
      lower.includes("utkal") ||
      lower.includes("kalinga") ||
      lower.includes("kharavela") ||
      lower.includes("isfr 2023") ||
      lower.includes("hces 2023") ||
      lower.includes("mahanadi") ||
      lower.includes("chilika") ||
      lower.includes("similipal") ||
      lower.includes("bhitarkanika") ||
      lower.includes("paika") ||
      lower.includes("gajapati") ||
      lower.includes("jagannath") ||
      lower.includes("konark") ||
      lower.includes("odissi")
    ) {
      if (
        lower.includes("geograph") ||
        lower.includes("river") ||
        lower.includes("mahanadi") ||
        lower.includes("chilika") ||
        lower.includes("similipal") ||
        lower.includes("bhitarkanika") ||
        lower.includes("forest") ||
        lower.includes("sanctuar") ||
        lower.includes("isfr") ||
        lower.includes("mineral") ||
        lower.includes("climate") ||
        lower.includes("mountain") ||
        lower.includes("waterfall")
      ) {
        return "Odisha Geography & Environment";
      }
      if (
        lower.includes("history") ||
        lower.includes("kalinga") ||
        lower.includes("kharavela") ||
        lower.includes("paika") ||
        lower.includes("freedom") ||
        lower.includes("movement") ||
        lower.includes("struggle") ||
        lower.includes("province") ||
        lower.includes("princely") ||
        lower.includes("utkal sammilani") ||
        lower.includes("dynast") ||
        lower.includes("gajapati") ||
        lower.includes("ancient") ||
        lower.includes("medieval") ||
        lower.includes("modern")
      ) {
        return "Odisha History & Heritage";
      }
      if (
        lower.includes("art") ||
        lower.includes("culture") ||
        lower.includes("dance") ||
        lower.includes("odissi") ||
        lower.includes("temple") ||
        lower.includes("konark") ||
        lower.includes("jagannath") ||
        lower.includes("festival") ||
        lower.includes("literature")
      ) {
        return "Odisha Art, Culture & Literature";
      }
      return "Odisha Polity, Economy & Current Affairs";
    }
    if (
      lower.includes("polity") ||
      lower.includes("governance") ||
      lower.includes("constitution") ||
      lower.includes("panchayati") ||
      lower.includes("local gov") ||
      lower.includes("law") ||
      lower.includes("election") ||
      lower.includes("fundamental") ||
      lower.includes("directive") ||
      lower.includes("article") ||
      lower.includes("advocate general") ||
      lower.includes("high court") ||
      lower.includes("supreme court") ||
      lower.includes("parliament") ||
      lower.includes("civil service") ||
      lower.includes("emergency")
    ) {
      return "Indian Polity & Governance";
    }
    if (
      lower.includes("econom") ||
      lower.includes("banking") ||
      lower.includes("budget") ||
      lower.includes("demograph") ||
      lower.includes("census") ||
      lower.includes("scheme") ||
      lower.includes("gst") ||
      lower.includes("trade") ||
      lower.includes("tax") ||
      lower.includes("labour") ||
      lower.includes("macroeconom") ||
      lower.includes("hdi") ||
      lower.includes("human development")
    ) {
      return "Indian Economy & Schemes";
    }
    if (
      lower.includes("history") ||
      lower.includes("culture") ||
      lower.includes("mythology") ||
      lower.includes("art") ||
      lower.includes("ancient") ||
      lower.includes("medieval") ||
      lower.includes("modern") ||
      lower.includes("sultanate") ||
      lower.includes("gupta") ||
      lower.includes("maurya") ||
      lower.includes("indus valley") ||
      lower.includes("freedom") ||
      lower.includes("movement") ||
      lower.includes("literature") ||
      lower.includes("dance") ||
      lower.includes("music") ||
      lower.includes("temple")
    ) {
      return "History & Culture";
    }
    if (
      lower.includes("geograph") ||
      lower.includes("climat") ||
      lower.includes("ocean") ||
      lower.includes("soil") ||
      lower.includes("mineral") ||
      lower.includes("river") ||
      lower.includes("agriculture") ||
      lower.includes("geomorph") ||
      lower.includes("infrastructure") ||
      lower.includes("physiography") ||
      lower.includes("energy")
    ) {
      return "Geography & Resources";
    }
    if (
      lower.includes("environment") ||
      lower.includes("ecology") ||
      lower.includes("forest") ||
      lower.includes("sanctuar") ||
      lower.includes("treaties") ||
      lower.includes("climate") ||
      lower.includes("biodiversity") ||
      lower.includes("cop-") ||
      lower.includes("ndc") ||
      lower.includes("life")
    ) {
      return "Environment & Ecology";
    }
    if (
      lower.includes("physics") ||
      lower.includes("chemistry") ||
      lower.includes("biology") ||
      lower.includes("science") ||
      lower.includes("disease") ||
      lower.includes("space") ||
      lower.includes("genetics") ||
      lower.includes("anatomy") ||
      lower.includes("cell") ||
      lower.includes("invention") ||
      lower.includes("health")
    ) {
      return "General Science & Tech";
    }
    return "Current Affairs & Static GK";
  }

  // --- 3. MATHEMATICS & DATA INTERPRETATION ---
  if (subjLower.includes("math")) {
    if (lower.includes("mensuration")) return "Mensuration (2D & 3D)";
    if (lower.includes("data interpretation") || lower.includes("bar chart") || lower.includes("caselet") || lower.includes("data table") || lower.includes("missing data")) {
      return "Data Interpretation & Tables";
    }
    if (lower.includes("algebra") || lower.includes("binomial") || lower.includes("exponential") || lower.includes("inequalit") || lower.includes("linear equation")) {
      return "Algebra & Equations";
    }
    if (lower.includes("hcf") || lower.includes("lcm")) return "HCF & LCM";
    if (lower.includes("average") || lower.includes("am & gm") || lower.includes("am, gm") || lower.includes("am-gm")) {
      return "Averages & Means";
    }
    if (lower.includes("alligation") || lower.includes("mixture")) return "Mixtures & Alligation";
    if (lower.includes("compound interest") || lower.includes("simple interest")) return "Simple & Compound Interest";
    if (lower.includes("profit") || lower.includes("loss") || lower.includes("discount")) return "Profit, Loss & Discount";
    if (lower.includes("ratio") || lower.includes("proportion") || lower.includes("age")) return "Ratio, Proportion & Ages";
    if (lower.includes("time") && (lower.includes("work") || lower.includes("chain rule"))) return "Time, Work & Chain Rule";
    if (lower.includes("boat") || lower.includes("stream") || lower.includes("speed") || lower.includes("distance")) {
      return "Speed, Time, Boats & Streams";
    }
    if (lower.includes("decimal") || lower.includes("fraction") || lower.includes("indices") || lower.includes("surd")) {
      return "Fractions, Decimals & Indices";
    }
    if (lower.includes("geometry") || lower.includes("circle") || lower.includes("line") || lower.includes("angle") || lower.includes("height")) {
      return "Geometry & Trigonometry";
    }
    if (lower.includes("divisibility") || lower.includes("number") || lower.includes("cube") || lower.includes("counting")) {
      return "Number System & Divisibility";
    }
    if (lower.includes("progression")) return "Arithmetic & Geometric Progression";
  }

  // --- 4. REASONING & APTITUDE ---
  if (subjLower.includes("reasoning")) {
    if (lower.includes("seating") || lower.includes("arrangement") || lower.includes("puzzle")) {
      return "Seating Arrangement & Puzzles";
    }
    if (lower.includes("blood relation")) return "Blood Relations";
    if (lower.includes("coding") || lower.includes("decoding")) return "Coding-Decoding";
    if (lower.includes("series") || lower.includes("alphabet") || lower.includes("dictionary")) {
      return "Series & Alphabet Test";
    }
    if (lower.includes("analogy")) return "Analogy";
    if (lower.includes("classification") || lower.includes("odd one")) return "Classification (Odd One Out)";
    if (lower.includes("clock") || lower.includes("calendar")) return "Clocks & Calendar";
    if (lower.includes("cube") || lower.includes("dice") || lower.includes("mirror") || lower.includes("figure counting")) {
      return "Non-Verbal, Cubes, Dice & Figures";
    }
    if (lower.includes("direction")) return "Direction Sense";
    if (lower.includes("arithmetic") || lower.includes("mathematical operation") || lower.includes("logical")) {
      return "Arithmetic & Logical Reasoning";
    }
    if (lower.includes("ranking") || lower.includes("comparison")) return "Ranking & Comparison";
  }

  // --- 5. COMPUTER KNOWLEDGE ---
  if (subjLower.includes("computer")) {
    if (lower.includes("internet") || lower.includes("network") || lower.includes("email") || lower.includes("html") || lower.includes("cloud") || lower.includes("e-commerce") || lower.includes("digital")) {
      return "Internet, Networking & Cloud";
    }
    if (lower.includes("hardware") || lower.includes("input") || lower.includes("output") || lower.includes("display") || lower.includes("architecture")) {
      return "Computer Architecture & Hardware";
    }
    if (lower.includes("memory")) return "Computer Memory & Storage";
    if (lower.includes("fundamental") || lower.includes("generation") || lower.includes("history") || lower.includes("gui") || lower.includes("software")) {
      return "Computer Fundamentals & Software";
    }
    if (lower.includes("dbms") || lower.includes("database") || lower.includes("data")) return "DBMS & Data Representation";
    if (lower.includes("security") || lower.includes("malware")) return "Cyber Security";
    if (lower.includes("ai") || lower.includes("artificial intelligence") || lower.includes("boolean")) {
      return "AI, Logic & Emerging Tech";
    }
    if (lower.includes("shortcut") || lower.includes("file format")) return "Shortcuts & File Formats";
  }

  // --- 6. SOCIOLOGY ---
  if (subjLower.includes("sociology")) {
    if (lower.includes("comte") || lower.includes("durkheim") || lower.includes("marx") || lower.includes("weber") || lower.includes("tonnies") || lower.includes("classical thinker") || lower.includes("founder")) {
      return "Classical Sociological Thinkers";
    }
    if (lower.includes("indian sociology") || lower.includes("caste") || lower.includes("srinivas") || lower.includes("ghurye") || lower.includes("indian society")) {
      return "Indian Society & Caste System";
    }
    if (lower.includes("family") || lower.includes("marriage") || lower.includes("kinship")) {
      return "Family, Marriage & Kinship";
    }
    if (lower.includes("gender") || lower.includes("feminis") || lower.includes("mead")) {
      return "Gender & Feminist Perspectives";
    }
    if (lower.includes("deviance") || lower.includes("criminology") || lower.includes("labelling")) {
      return "Deviance & Criminology";
    }
    if (lower.includes("book") || lower.includes("classic") || lower.includes("thought")) {
      return "Sociological Books & Thought";
    }
    if (lower.includes("research") || lower.includes("ethnographic") || lower.includes("data collection")) {
      return "Research Methodology";
    }
    if (lower.includes("globalization") || lower.includes("economic sociology") || lower.includes("community") || lower.includes("culture")) {
      return "Culture, Community & Globalization";
    }
  }

  if (isOdia) return odiaOnly || core;
  return (englishOnly || core).replace(/\s*\(Grammar\)\s*$/i, "").trim();
}

function resolveTopicName(rawSubject: string | undefined, rawTopic: string | undefined, text: string | undefined): string {
  const subj = canonicalSubject(rawSubject);
  return resolveCanonicalTopic(rawSubject, rawTopic, text).topic || canonicalTopic(rawTopic, subj);
}

function canonicalSubTopic(
  subject: string,
  rawTopic: string | undefined,
  questionText: string | undefined,
  masterTopic: string
): string | null {
  const subjLower = (subject || "").toLowerCase();
  const raw = normalizeLabel(rawTopic, "");
  const t = raw.toLowerCase();
  const q = (questionText || "").toLowerCase();
  const combined = `${t} ${q}`;

  // 1. General Studies Sub-Topics
  if (subjLower.includes("general studies")) {
    if (masterTopic === "Indian Polity & Governance") {
      if (/panchayat|pesa|municipality|municipalities|local gov|73rd|74th|gram sabha|urban local/.test(combined)) {
        return "Local Government & Panchayati Raj";
      }
      if (/election commission|upsc|cag|comptroller|finance commission|niti aayog|nhrc|human rights|all india service|statutory|tribunal|commission/.test(combined)) {
        return "Constitutional & Statutory Bodies";
      }
      if (/parliament|lok sabha|rajya sabha|legislative council|speaker|president|governor|prime minister|chief minister|supreme court|high court|judiciary|writ|mandamus|certiorari|habeas|cabinet|vote on account|appropriation|budget/.test(combined)) {
        return "Parliament, Executive & Judiciary";
      }
      if (/fundamental right|right to religion|articles? \d+|dpsp|directive principle|preamble|amendment|schedule|citizenship|article 35a|article 21a|constituent assembly|constitution|right to vote|right to privacy/.test(combined)) {
        return "Constitutional Framework & Rights";
      }
      return "Governance & Public Policy";
    }

    if (masterTopic === "History & Culture") {
      if (/ancient|harappa|indus|vedic|maurya|gupta|buddhis|jain|ashoka|sangam/.test(combined)) return "Ancient History";
      if (/medieval|mughal|sultanate|delhi sultan|maratha|vijayanagara|bhakti|sufi|akbar|shivaji/.test(combined)) return "Medieval History";
      if (/modern|gandhi|congress|british|1857|independence|quit india|non-cooperation|civil disobedience|viceroy|swadeshi/.test(combined)) return "Modern Indian History";
      return "Art, Culture & Heritage";
    }

    if (masterTopic === "Geography & Resources") {
      if (/climat|monsoon|cyclone|wind|atmosphere|el nino|rainfall|temperature|koppen|humidity/.test(combined)) return "Climatology & Weather";
      if (/ocean|current|tide|salinity|coral|marine|tsunami/.test(combined)) return "Oceanography";
      if (/geomorph|earthquake|volcano|plate tectonic|rock|mountain|landform|crust|mantle|erosion/.test(combined)) return "Physical Geography & Geomorphology";
      if (/soil|river|mineral|coal|iron|bauxite|agriculture|crop|irrigation|dam/.test(combined)) return "Rivers, Soils, Minerals & Agriculture";
      return "Indian & World Geography";
    }

    if (masterTopic === "Indian Economy & Schemes") {
      if (/scheme|yojana|abhiyan|mission|pm-|pradhan mantri|welfare|mnrega|ayushman/.test(combined)) return "Government Schemes & Welfare";
      if (/bank|rbi|monetary|inflation|repo|credit|sebi|stock|insurance|npa/.test(combined)) return "Banking & Monetary Policy";
      if (/budget|tax|gst|fiscal|gdp|gnp|niti|planning|five year|finance|trade|export|import/.test(combined)) return "Budget, Fiscal Policy & Macroeconomy";
      return "Demographics & Sectors";
    }

    if (masterTopic === "General Science & Tech") {
      if (/physics|light|sound|optics|lens|mirror|electricity|magnet|force|motion|gravity|energy|wave/.test(combined)) return "Physics";
      if (/chemistry|acid|base|metal|alloy|element|periodic|gas|polymer|reaction|chemical/.test(combined)) return "Chemistry";
      if (/biology|cell|vitamin|disease|virus|bacteria|plant|blood|heart|genetics|dna|enzyme|vaccine/.test(combined)) return "Biology & Health";
      return "Space, IT & Emerging Tech";
    }

    if (masterTopic === "Environment & Ecology") {
      if (/sanctuary|national park|biosphere|tiger|wildlife|biodiversity|endangered|iucn|ramsar|wetland|forest/.test(combined)) return "Biodiversity & Protected Areas";
      return "Climate Change, Treaties & Pollution";
    }

    if (masterTopic === "Odisha Geography & Environment") {
      if (/river|mahanadi|brahmani|baitarani|subarnarekha|rushikulya|indravati|kolab|chilika|ansupa|tampara|hirakud|waterfall|duduma|barehipani|joranda|dam|lake/.test(combined)) {
        return "Rivers, Lakes & Waterfalls";
      }
      if (/similipal|bhitarkanika|satkosia|debrigarh|chandaka|gahirmatha|sanctuary|national park|biosphere|tiger|forest|isfr|mangrove|wetland|ramsar/.test(combined)) {
        return "National Parks, Sanctuaries & Forests";
      }
      return "Physiography, Minerals & Districts";
    }

    if (masterTopic === "Odisha History & Heritage") {
      if (/paika|buxi|surendra sai|freedom|satyagraha|inchudi|non-cooperation|quit india|movement|struggle|nationalist/.test(combined)) {
        return "Freedom Struggle & Paika Rebellion";
      }
      if (/1936|separate odisha|utkal sammilani|madhusudan|gopabandhu|princely state|merger|modern/.test(combined)) {
        return "Formation of Odisha & Modern History";
      }
      return "Ancient & Medieval Odisha";
    }

    if (masterTopic === "Odisha Art, Culture & Literature") {
      if (/temple|konark|jagannath|lingaraj|mukteswar|rajarani|architecture|odissi|chhau|dance|pattachitra|handicraft/.test(combined)) {
        return "Temples, Architecture & Dance";
      }
      return "Festivals, Tribal Culture & Literature";
    }

    if (masterTopic === "Odisha Polity, Economy & Current Affairs") {
      if (/budget|economy|hces|scheme|subhadra|kalia|bsky|agriculture|industry|gdp|gsdp|census|poverty/.test(combined)) {
        return "Odisha Economy & State Schemes";
      }
      if (/governor|chief minister|assembly|mla|mp|high court|panchayat|pesa|district|block|polity|constitution/.test(combined)) {
        return "Odisha Polity & Administration";
      }
      return "Odisha Current Affairs & Awards";
    }

    if (masterTopic === "Current Affairs & Static GK") {
      if (/defence|exercise|missile|navy|army|air force|drdo|isro|military/.test(combined)) return "Defence & Space";
      if (/international|summit|g20|brics|un|unesco|imf|world bank|report|index|indices/.test(combined)) return "International Affairs & Reports";
      if (/award|prize|nobel|padma|sport|olympic|cricket|hockey|book|author|day|theme/.test(combined)) return "Awards, Sports & Important Days";
      if (/budget|scheme|yojana|village|agricult|police|operation|mission|initiative|portal|app/.test(combined)) {
        return "Schemes, Governance & Economy CA";
      }
      return "General Current Affairs";
    }
    return null;
  }

  // 2. Mathematics Sub-Topics (e.g., 2D vs 3D Mensuration, Bar Chart vs Caselet DI)
  if (subjLower.includes("math")) {
    if (masterTopic === "Mensuration (2D & 3D)") {
      if (/3d|cone|cylinder|sphere|cube|cuboid|hemisphere|frustum|volume/.test(combined)) return "3D Mensuration (Solids & Volume)";
      return "2D Mensuration (Area & Perimeter)";
    }
    if (masterTopic === "Data Interpretation & Tables") {
      if (/bar chart|bar graph/.test(combined)) return "Bar Charts";
      if (/caselet/.test(combined)) return "Caselet DI";
      if (/table/.test(combined)) return "Data Tables";
      return "Mixed DI";
    }
    return null;
  }

  // 3. Reasoning Sub-Topics
  if (subjLower.includes("reasoning")) {
    if (masterTopic === "Seating Arrangement & Puzzles") {
      if (/circular|hexagonal|circle/.test(combined)) return "Circular & Polygonal Seating";
      if (/linear|row/.test(combined)) return "Linear Seating";
      return "Analytical & Scheduling Puzzles";
    }
    if (masterTopic === "Non-Verbal, Cubes, Dice & Figures") {
      if (/cube|dice|paper folding/.test(combined)) return "Cubes, Dice & Paper Folding";
      if (/figure counting|triangle|rectangle|line|rhombus/.test(combined)) return "Figure Counting";
      return "Mirror & Non-Verbal";
    }
    return null;
  }

  // 4. Sociology Sub-Topics (Thinkers & Indian Society)
  if (subjLower.includes("sociology")) {
    if (masterTopic === "Classical Sociological Thinkers") {
      if (/comte/.test(combined)) return "Auguste Comte";
      if (/durkheim/.test(combined)) return "Emile Durkheim";
      if (/marx/.test(combined)) return "Karl Marx";
      if (/weber/.test(combined)) return "Max Weber";
      return "Other Classical Thinkers";
    }
    if (masterTopic === "Indian Society & Caste System") {
      if (/srinivas|sanskritization|westernisation|dominant caste/.test(combined)) return "M.N. Srinivas & Social Change";
      if (/caste|ghurye/.test(combined)) return "Caste System";
      return "Indian Social Structure";
    }
    return null;
  }

  return null;
}

export default function SubjectTopicBankView({ records, onEditRecord }: Props) {
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [topicDropdownOpen, setTopicDropdownOpen] = useState<boolean>(false);
  const topicDropdownRef = useRef<HTMLDivElement | null>(null);
  const [selectedSubTopics, setSelectedSubTopics] = useState<string[]>([]);
  const [subTopicDropdownOpen, setSubTopicDropdownOpen] = useState<boolean>(false);
  const subTopicDropdownRef = useRef<HTMLDivElement | null>(null);
  const [showAllTopics, setShowAllTopics] = useState<boolean>(false);
  const [topicPage, setTopicPage] = useState<number>(1);
  const [selectedExams, setSelectedExams] = useState<string[]>([]);
  const [examDropdownOpen, setExamDropdownOpen] = useState<boolean>(false);
  const examDropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (examDropdownRef.current && !examDropdownRef.current.contains(e.target as Node)) {
        setExamDropdownOpen(false);
      }
      if (topicDropdownRef.current && !topicDropdownRef.current.contains(e.target as Node)) {
        setTopicDropdownOpen(false);
      }
      if (subTopicDropdownRef.current && !subTopicDropdownRef.current.contains(e.target as Node)) {
        setSubTopicDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);
  const [subjectSearch, setSubjectSearch] = useState<string>("");
  const [questionSearch, setQuestionSearch] = useState<string>("");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [printMode, setPrintMode] = useState<"with_answers" | "questions_only">("with_answers");
  const [copiedMsg, setCopiedMsg] = useState<string>("");

  // Group all records automatically by Subject -> Topic -> Exams
  const subjectGroups = useMemo(() => {
    const map = new Map<
      string,
      {
        subject: string;
        items: BankPyqRecord[];
        topics: Map<string, number>;
        exams: Set<string>;
      }
    >();

    for (const rec of records) {
      const m = rec.metadata || {};
      const subj = canonicalSubject(m.subject);
      const topic = resolveTopicName(m.subject, m.topic, m.question || rec.title);
      const exam = normalizeLabel(m.examName, "Canonical Exam");

      if (!map.has(subj)) {
        map.set(subj, {
          subject: subj,
          items: [],
          topics: new Map(),
          exams: new Set(),
        });
      }
      const entry = map.get(subj)!;
      entry.items.push(rec);
      entry.topics.set(topic, (entry.topics.get(topic) || 0) + 1);
      entry.exams.add(exam);
    }

    return Array.from(map.values()).sort((a, b) => b.items.length - a.items.length);
  }, [records]);

  const filteredSubjects = useMemo(() => {
    const q = subjectSearch.trim().toLowerCase();
    if (!q) return subjectGroups;
    return subjectGroups.filter(
      (g) =>
        g.subject.toLowerCase().includes(q) ||
        Array.from(g.topics.keys()).some((t) => t.toLowerCase().includes(q)) ||
        Array.from(g.exams).some((e) => e.toLowerCase().includes(q))
    );
  }, [subjectGroups, subjectSearch]);

  const activeSubjectGroup = useMemo(
    () => subjectGroups.find((g) => g.subject === selectedSubject) || null,
    [subjectGroups, selectedSubject]
  );

  const examScopedItems = useMemo(() => {
    if (!activeSubjectGroup) return [];
    const q = questionSearch.trim().toLowerCase();
    return activeSubjectGroup.items.filter((rec) => {
      const m = rec.metadata || {};
      const exam = normalizeLabel(m.examName, "Canonical Exam");
      if (selectedExams.length > 0 && !selectedExams.includes(exam)) return false;
      if (!q) return true;
      const topic = canonicalTopic(m.topic, canonicalSubject(m.subject));
      return (
        (m.question || rec.title || "").toLowerCase().includes(q) ||
        (m.question_or || "").toLowerCase().includes(q) ||
        topic.toLowerCase().includes(q) ||
        exam.toLowerCase().includes(q) ||
        (m.year || "").toLowerCase().includes(q)
      );
    });
  }, [activeSubjectGroup, selectedExams, questionSearch]);

  const topicList = useMemo(() => {
    if (!activeSubjectGroup) return [];
    const counts = new Map<string, number>();
    for (const rec of examScopedItems) {
      const m = rec.metadata || {};
      const top = resolveTopicName(m.subject, m.topic, m.question || rec.title);
      counts.set(top, (counts.get(top) || 0) + 1);
    }
    return Array.from(counts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);
  }, [activeSubjectGroup, examScopedItems]);

  const subTopicList = useMemo(() => {
    if (!activeSubjectGroup) return [];
    const counts = new Map<string, number>();
    for (const r of examScopedItems) {
      const m = r.metadata || {};
      const subj = canonicalSubject(m.subject);
      const top = resolveTopicName(r.metadata?.subject || subj, m.topic, r.metadata?.question || r.title);
      if (selectedTopics.length > 0 && !selectedTopics.includes(top)) continue;
      const canon = resolveCanonicalTopic(m.subject, m.topic, m.question || r.title);
      const sub = canon.subTopic || canonicalSubTopic(subj, m.topic, m.question || r.title, top);
      if (!sub) continue;
      counts.set(sub, (counts.get(sub) || 0) + 1);
    }
    return Array.from(counts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);
  }, [activeSubjectGroup, examScopedItems, selectedTopics]);

  const examListInSubject = useMemo(() => {
    if (!activeSubjectGroup) return [];
    return Array.from(activeSubjectGroup.exams).sort();
  }, [activeSubjectGroup]);

  const examCountsMap = useMemo(() => {
    const map = new Map<string, number>();
    if (!activeSubjectGroup) return map;
    const q = questionSearch.trim().toLowerCase();
    for (const rec of activeSubjectGroup.items) {
      const m = rec.metadata || {};
      const top = resolveTopicName(m.subject, m.topic, m.question || rec.title);
      if (selectedTopics.length > 0 && !selectedTopics.includes(top)) continue;
      if (selectedSubTopics.length > 0) {
        const canonSub = resolveCanonicalTopic(m.subject, m.topic, m.question || rec.title);
        const sub = canonSub.subTopic || canonicalSubTopic(canonicalSubject(m.subject), m.topic, m.question || rec.title, top);
        if (!sub || !selectedSubTopics.includes(sub)) continue;
      }
      const ex = normalizeLabel(m.examName, "Canonical Exam");
      if (q) {
        const matchSearch =
          (m.question || rec.title || "").toLowerCase().includes(q) ||
          (m.question_or || "").toLowerCase().includes(q) ||
          top.toLowerCase().includes(q) ||
          ex.toLowerCase().includes(q) ||
          (m.year || "").toLowerCase().includes(q);
        if (!matchSearch) continue;
      }
      map.set(ex, (map.get(ex) || 0) + 1);
    }
    return map;
  }, [activeSubjectGroup, selectedTopics, selectedSubTopics, questionSearch]);

  useEffect(() => {
    if (selectedTopics.length > 0) {
      const validTopics = new Set(topicList.map((t) => t.name));
      const nextTopics = selectedTopics.filter((t) => validTopics.has(t));
      if (nextTopics.length !== selectedTopics.length) {
        setSelectedTopics(nextTopics);
      }
    }
  }, [topicList, selectedTopics]);

  useEffect(() => {
    if (selectedSubTopics.length > 0) {
      const validSubs = new Set(subTopicList.map((s) => s.name));
      const nextSubs = selectedSubTopics.filter((s) => validSubs.has(s));
      if (nextSubs.length !== selectedSubTopics.length) {
        setSelectedSubTopics(nextSubs);
      }
    }
  }, [subTopicList, selectedSubTopics]);

  const visibleQuestions = useMemo(() => {
    if (!activeSubjectGroup) return [];
    const q = questionSearch.trim().toLowerCase();
    return activeSubjectGroup.items.filter((rec) => {
      const m = rec.metadata || {};
      const topic = canonicalTopic(m.topic, canonicalSubject(m.subject));
      const exam = normalizeLabel(m.examName, "Canonical Exam");

      if (selectedExams.length > 0 && !selectedExams.includes(exam)) return false;
      if (selectedTopics.length > 0 && !selectedTopics.includes(topic)) return false;
      if (selectedSubTopics.length > 0) {
        const canonSub = resolveCanonicalTopic(m.subject, m.topic, m.question || rec.title);
        const sub = canonSub.subTopic || canonicalSubTopic(canonicalSubject(m.subject), m.topic, m.question || rec.title, topic);
        if (!sub || !selectedSubTopics.includes(sub)) return false;
      }

      if (!q) return true;
      return (
        (m.question || rec.title || "").toLowerCase().includes(q) ||
        (m.question_or || "").toLowerCase().includes(q) ||
        topic.toLowerCase().includes(q) ||
        exam.toLowerCase().includes(q) ||
        (m.year || "").toLowerCase().includes(q)
      );
    });
  }, [activeSubjectGroup, selectedTopics, selectedSubTopics, selectedExams, questionSearch]);

  function openSubject(subj: string) {
    setSelectedSubject(subj);
    setSelectedTopics([]);
    setSelectedSubTopics([]);
    setShowAllTopics(false);
    setTopicPage(1);
    setSelectedExams([]);
    setQuestionSearch("");
  }

  function toggleSelect(id: string) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  const TOPIC_PAGE_SIZE = 25;
  const totalTopicPages = Math.max(1, Math.ceil(visibleQuestions.length / TOPIC_PAGE_SIZE));
  const safeTopicPage = Math.min(topicPage, totalTopicPages);
  const paginatedQuestions = useMemo(
    () => visibleQuestions.slice((safeTopicPage - 1) * TOPIC_PAGE_SIZE, safeTopicPage * TOPIC_PAGE_SIZE),
    [visibleQuestions, safeTopicPage]
  );

  function toggleSelectAllVisible() {
    const allSelected =
      visibleQuestions.length > 0 && visibleQuestions.every((q) => selectedIds.has(q.id));
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (allSelected) {
        visibleQuestions.forEach((q) => next.delete(q.id));
      } else {
        visibleQuestions.forEach((q) => next.add(q.id));
      }
      return next;
    });
  }

  function copySelectedForMock() {
    const chosen = records.filter((r) => selectedIds.has(r.id));
    const payload = chosen.map((r) => {
      const m = r.metadata || {};
      return {
        id: r.id,
        examName: m.examName || "",
        year: m.year || "",
        subject: m.subject || "",
        topic: m.topic || "",
        question: m.question || r.title,
        ...(m.question_or ? { question_or: m.question_or } : {}),
        options: m.options || [],
        ...(m.options_or ? { options_or: m.options_or } : {}),
        answerIndex: resolveAnswerIndex(m),
        explanation: m.explanation || "",
        optionExplanations: m.optionExplanations || [],
      };
    });
    void navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
    setCopiedMsg(`Copied ${payload.length} selected PYQ(s) JSON for Mock Builder!`);
    setTimeout(() => setCopiedMsg(""), 3500);
  }

  // SARJOM_CTRL_P_HOOK
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "p" && activeSubjectGroup) {
        e.preventDefault();
        triggerPrintPdf();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  useEffect(() => {
    const onExternalPrint = (e: Event) => {
      const detail = (e as CustomEvent<{ mode?: "with_answers" | "questions_only" }>).detail;
      if (detail?.mode) setPrintMode(detail.mode);
      if (activeSubjectGroup) {
        setTimeout(() => void triggerPrintPdf(detail?.mode), 0);
      }
    };
    window.addEventListener("sarjom:topic-bank-print", onExternalPrint);
    return () => window.removeEventListener("sarjom:topic-bank-print", onExternalPrint);
  });

  async function triggerPrintPdf(modeOverride?: "with_answers" | "questions_only") {
    const effectiveMode = modeOverride || printMode;
const stripRawPdfJunk = (v: unknown) =>
      String(v ?? "")
        .split(String.fromCharCode(36))
        .join("")
        .replace(/[^\x20-\x7E\u0B00-\u0B7F]/g, " ")
        .replace(/\s+/g, " ")
        .trim();
    if (typeof window === "undefined" || !activeSubjectGroup) return;
    if (!Array.isArray(visibleQuestions) || visibleQuestions.length === 0) {
      alert("No PYQs to print for current filter.");
      return;
    }
    const hasOdiaScript = visibleQuestions.some((rec) => {
      const m = rec.metadata || {};
      const blob = [m.question, rec.title, ...(Array.isArray(m.options) ? m.options : [])].join(" ");
      return /[\u0B00-\u0B7F]/.test(blob);
    });
    if (hasOdiaScript) {
      window.print();
      return;
    }
    await generateSarjomProPdf({
      preview: true,
      filename: `${activeSubjectGroup.subject}-SARJOM-EXAM`,
      badgeLabel:
        selectedTopics.length === 0
          ? "SUBJECT-WISE PYQ"
          : selectedSubTopics.length > 0
            ? "SUB-TOPIC PYQ"
            : "TOPIC-WISE PYQ",
      subtitle: "Odisha & Central Govt. Competitive Exams · Topic-Wise Practice & Solved Archive",
      titleLabel: stripRawPdfJunk(activeSubjectGroup.subject),
      topicLabel: stripRawPdfJunk(selectedTopics.length === 0 ? "All Topics" : selectedTopics.join(", ")),
      subTopicLabel: selectedSubTopics.length > 0 ? stripRawPdfJunk(selectedSubTopics.join(", ")) : "",
      examSourceLabel: stripRawPdfJunk(selectedExams.length === 0 ? "All Exams" : selectedExams.join(", ")),
      modeLabel: effectiveMode === "with_answers" ? "Solved + Explanations" : "Practice Test Sheet",
      withAnswers: effectiveMode === "with_answers",
      questions: visibleQuestions.map((rec, index) => {
        const m = rec.metadata || {};
        const resolvedTopic = resolveTopicName(m.subject, m.topic, m.question || rec.title);
        const resolvedSubTopic =
          subTopicList.length > 1
            ? canonicalSubTopic(canonicalSubject(m.subject), m.topic, m.question || rec.title, resolvedTopic)
            : "";
        const topicBadge =
          selectedTopics.length !== 1
            ? resolvedSubTopic
              ? `${resolvedTopic} › ${resolvedSubTopic}`
              : resolvedTopic
            : resolvedSubTopic;
        return {
          number: index + 1,
          examBadge: stripRawPdfJunk([m.examName || "Exam", m.year || "PYQ", m.paper || ""].filter(Boolean).join(" | ")),
          topicBadge: stripRawPdfJunk(topicBadge),
          question: stripRawPdfJunk(m.question || rec.title || ""),
          options: Array.isArray(m.options) ? m.options.map((o) => stripRawPdfJunk(o)) : [],
          answerIndex: resolveAnswerIndex(m),
          explanation: stripRawPdfJunk(m.explanation || "Verified official answer key."),
        };
      }),
    });
  }

  return (
    <div className="space-y-6">
      {/* PRINT-ONLY PRO A4 WORKSHEET STYLES */}
      <style jsx global>{`
        .sarjom-page-frame,
        .sarjom-print-footer,
        .sarjom-crest-watermark {
          display: none;
        }
        @page {
          size: A4 portrait;
          margin: 8mm 8mm 13mm 8mm;
          @bottom-center {
            content: "Page " counter(page) " of " counter(pages);
            font-size: 8.5pt;
            font-weight: 700;
            color: #176b3c;
            font-family: inherit;
          }
        }
        @media print {
          html, body {
            background: #ffffff !important;
            color: #0f172a !important;
            margin: 0 !important;
            padding: 0 !important;
            font-size: 10pt !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          body * {
            visibility: hidden !important;
          }
          #sarjom-topic-print-sheet,
          #sarjom-topic-print-sheet * {
            visibility: visible !important;
          }
          #sarjom-topic-print-sheet {
            position: static !important;
            display: block !important;
            width: 100% !important;
            overflow: visible !important;
            background: #ffffff !important;
            color: #0f172a !important;
            margin: 0 !important;
            padding: 4.5mm 5.5mm 11mm 5.5mm !important;
            border: none !important;
          }
          .no-print {
            display: none !important;
          }
          .print-only-block {
            display: block !important;
          }
          .sarjom-page-frame {
            display: block !important;
            position: fixed !important;
            top: 0 !important;
            left: 0 !important;
            right: 0 !important;
            bottom: 6.5mm !important;
            border: 1.5px solid #176b3c !important;
            border-bottom: none !important;
            pointer-events: none !important;
            z-index: 9998 !important;
          }
          .sarjom-crest-watermark {
            display: block !important;
            position: fixed !important;
            top: 50% !important;
            left: 50% !important;
            transform: translate(-50%, -50%) !important;
            opacity: 0.10 !important;
            pointer-events: none !important;
            z-index: 0 !important;
          }
          .sarjom-print-footer {
            display: flex !important;
            position: fixed !important;
            bottom: 0 !important;
            left: 0 !important;
            right: 0 !important;
            width: 100% !important;
            height: 6.5mm !important;
            border: 1.5px solid #176b3c !important;
            background: #f2f9f4 !important;
            padding: 0 5mm !important;
            font-size: 8.5pt !important;
            color: #334155 !important;
            justify-content: space-between !important;
            align-items: center !important;
            z-index: 9999 !important;
          }
          .print-masthead {
            display: block !important;
            position: relative !important;
            width: 100% !important;
            clear: both !important;
            break-inside: avoid !important;
            page-break-inside: avoid !important;
            margin: 0 0 10px 0 !important;
          }
          .print-questions-stack {
            display: block !important;
            margin-top: 8px !important;
          }
          .print-question-card {
            position: relative !important;
            display: block !important;
            width: 100% !important;
            clear: both !important;
            break-inside: avoid !important;
            page-break-inside: avoid !important;
            border: none !important;
            border-bottom: 0.75pt solid #cbd5e1 !important;
            border-radius: 0 !important;
            background: transparent !important;
            margin: 0 0 6px 0 !important;
            padding: 5px 2px 7px 2px !important;
            box-shadow: none !important;
          }
          .print-question-text {
            font-size: 9.5pt !important;
            line-height: 1.35 !important;
            margin-top: 4px !important;
          }
          .print-options-grid {
            display: grid !important;
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            gap: 3px 10px !important;
            margin-top: 4px !important;
          }
          .print-option-item {
            border: none !important;
            background: transparent !important;
            padding: 1px 2px !important;
            font-size: 9pt !important;
            line-height: 1.3 !important;
          }
          .print-option-correct {
            border: 1px solid #16a34a !important;
            background: #f0fdf4 !important;
            border-radius: 4px !important;
            padding: 1px 5px !important;
          }
          .print-exp-box {
            margin-top: 4px !important;
            padding: 4px 7px !important;
            font-size: 8.5pt !important;
            line-height: 1.3 !important;
            border-radius: 5px !important;
          }
        }
      `}</style>

      {/* LEVEL 1: ALL SUBJECTS DIRECTORY */}
      {!activeSubjectGroup ? (
        <div className="space-y-5">
          <div data-admin-static-card="true" className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-[#dce8dd] bg-white px-4 py-3.5 sm:flex-row sm:px-5">
            <div className="hidden sm:block sm:w-56" aria-hidden="true" />
            <div className="flex flex-col items-center justify-center gap-1.5 text-center">
              <h2 className="text-sm font-black tracking-tight text-[#193326] sm:text-base">
                Subject &amp; Topic Bank
              </h2>
              <span className="rounded-full border border-emerald-200 bg-[#edf7f0] px-2.5 py-0.5 text-[11px] font-bold text-[#176b3c]">
                {subjectGroups.length} Subjects · {records.length} Qs
              </span>
            </div>
            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={subjectSearch}
                onChange={(e) => setSubjectSearch(e.target.value)}
                placeholder="Search subject, topic, or exam..."
                className="w-full rounded-xl border border-[#dce8dd] bg-[#f8fbf8] py-2 pl-9 pr-3 text-xs font-medium outline-none focus:border-[#176b3c] focus:bg-white"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredSubjects.map((grp) => {
              const topTopics = Array.from(grp.topics.entries())
                .sort((a, b) => b[1] - a[1])
                .slice(0, 3);
              return (
                <button
                  key={grp.subject}
                  type="button"
                  onClick={() => openSubject(grp.subject)}
                  data-admin-static-card="true" className="flex flex-col justify-between rounded-2xl border border-[#dce8dd] bg-white p-5 text-center transition-colors duration-150 hover:border-[#176b3c]/45 hover:bg-[#f6fbf7]"
                >
                  <div className="w-full">
                    <div className="grid grid-cols-[auto_1fr_auto] items-start gap-2.5">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#edf7f0] text-[#176b3c] transition ">
                        <BookOpen className="h-4 w-4" />
                      </span>

                      <h3 className="text-center text-base font-black tracking-tight text-[#193326] ">
                        {grp.subject}
                      </h3>

                      <span className="shrink-0 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-extrabold text-[#176b3c]">
                        {grp.items.length} PYQs
                      </span>
                    </div>

                    <p className="mt-2.5 text-xs font-semibold text-slate-500">
                      {grp.topics.size} Topics · Across {grp.exams.size} Exam(s)
                    </p>

                    <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5">
                      {topTopics.map(([tName, tCount]) => (
                        <span
                          key={tName}
                          className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-semibold text-slate-700"
                        >
                          {tName} ({tCount})
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        /* LEVEL 2: TOPIC-WISE DRILLDOWN + PRINT AS PDF WORKSHEET */
        <div className="space-y-5">
          {/* Top Navigation & Print Toolbar */}
          <div data-admin-static-card="true" className="no-print flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#dce8dd] bg-white p-4 shadow-xs">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSelectedSubject(null)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#dce8dd] bg-[#f8fbf8] px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-[#edf7f0] hover:text-[#176b3c]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>All Subjects</span>
              </button>
              <div>
                <h2 className="text-base font-black text-[#193326]">{activeSubjectGroup.subject}</h2>
                <p className="text-xs text-slate-500">
                  {visibleQuestions.length} matching PYQs · {topicList.length} Topics
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {selectedIds.size > 0 && (
                <button
                  type="button"
                  onClick={copySelectedForMock}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-bold text-amber-900 hover:bg-amber-100"
                >
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy {selectedIds.size} for Mock JSON</span>
                </button>
              )}

              

              
            </div>
          </div>

          {/* Compact Topic Selector + Multi-Select Exam, Topic, Sub-Topic & Keyword Filter Bar */}
          <div data-admin-static-card="true" className="no-print space-y-3 rounded-2xl border border-[#dce8dd] bg-white p-4">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                <Layers className="h-3.5 w-3.5 text-[#176b3c]" />
                <span>Top Topics:</span>
              </span>
              <button
                type="button"
                onClick={() => {
                  setSelectedTopics([]);
                  setSelectedSubTopics([]);
                  setTopicPage(1);
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  selectedTopics.length === 0
                    ? "bg-[#176b3c] text-white"
                    : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-emerald-50"
                }`}
              >
                All Topics ({topicList.length})
              </button>
              {(showAllTopics ? topicList : topicList.slice(0, 10)).map((t) => {
                const isSelected = selectedTopics.includes(t.name);
                return (
                  <button
                    key={t.name}
                    type="button"
                    onClick={() => {
                      setSelectedTopics((prev) =>
                        prev.includes(t.name) ? prev.filter((item) => item !== t.name) : [...prev, t.name]
                      );
                      setSelectedSubTopics([]);
                      setTopicPage(1);
                    }}
                    className={`rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
                      isSelected
                        ? "bg-[#176b3c] text-white"
                        : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-emerald-50"
                    }`}
                  >
                    {t.name} ({t.count})
                  </button>
                );
              })}
              {topicList.length > 10 && (
                <button
                  type="button"
                  onClick={() => setShowAllTopics((v) => !v)}
                  className="rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-extrabold text-[#176b3c] hover:bg-[#176b3c] hover:text-white"
                >
                  {showAllTopics ? "Show Less ▲" : `+ Show All ${topicList.length} Topics ▾`}
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                  <Filter className="h-3.5 w-3.5 text-[#176b3c]" />
                  <span>Filter By:</span>
                </span>

                {/* 1. LEFT: All Exams Multi-Select Dropdown */}
                <div ref={examDropdownRef} className="relative">
                  <button
                    type="button"
                    aria-label="Filter by exams"
                    onClick={() => {
                      setExamDropdownOpen((prev) => !prev);
                      setTopicDropdownOpen(false);
                      setSubTopicDropdownOpen(false);
                    }}
                    className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-800 outline-none transition hover:border-[#176b3c] focus:border-[#176b3c]"
                  >
                    <span>
                      {selectedExams.length === 0
                        ? `All Exams (${examListInSubject.length} · ${Array.from(examCountsMap.values()).reduce((a, b) => a + b, 0)} Qs)`
                        : selectedExams.length <= 2
                        ? selectedExams.join(", ")
                        : `${selectedExams.length} Exams Selected`}
                    </span>
                    <span className="text-[10px] text-slate-500">{examDropdownOpen ? "▲" : "▼"}</span>
                  </button>

                  {examDropdownOpen && (
                    <div className="absolute left-0 top-full z-50 mt-1.5 w-64 rounded-xl border border-[#dce8dd] bg-white p-2 shadow-xl">
                      <div className="mb-1.5 flex items-center justify-between border-b border-slate-100 px-2 pb-1.5">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                          Select 1 or More Exams
                        </span>
                        {selectedExams.length > 0 && (
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedExams([]);
                              setTopicPage(1);
                            }}
                            className="text-[11px] font-bold text-[#176b3c] hover:underline"
                          >
                            Reset All
                          </button>
                        )}
                      </div>

                      <div className="max-h-60 space-y-1 overflow-y-auto">
                        <label className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-bold text-slate-800 hover:bg-[#f0f7f1]">
                          <input
                            type="checkbox"
                            checked={selectedExams.length === 0}
                            onChange={() => {
                              setSelectedExams([]);
                              setTopicPage(1);
                            }}
                            className="h-3.5 w-3.5 rounded border-slate-300 accent-[#176b3c]"
                          />
                          <span>All Exams ({examListInSubject.length})</span>
                        </label>

                        {examListInSubject.map((ex) => {
                          const isChecked = selectedExams.includes(ex);
                          return (
                            <label
                              key={ex}
                              className={`flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                                isChecked
                                  ? "bg-[#f0f7f1] font-bold text-[#176b3c]"
                                  : "text-slate-700 hover:bg-slate-50"
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={isChecked}
                                onChange={() => {
                                  setSelectedExams((prev) =>
                                    prev.includes(ex) ? prev.filter((item) => item !== ex) : [...prev, ex]
                                  );
                                  setTopicPage(1);
                                }}
                                className="h-3.5 w-3.5 rounded border-slate-300 accent-[#176b3c]"
                              />
                              <span className="truncate">{ex}</span><span className="ml-auto shrink-0 text-[10px] font-bold text-slate-400">({examCountsMap.get(ex) || 0})</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* 2. MIDDLE: All Topics Multi-Select Dropdown */}
                <div ref={topicDropdownRef} className="relative">
                  <button
                    type="button"
                    aria-label="Filter by topics"
                    onClick={() => {
                      setTopicDropdownOpen((prev) => !prev);
                      setExamDropdownOpen(false);
                      setSubTopicDropdownOpen(false);
                    }}
                    className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-800 outline-none transition hover:border-[#176b3c] focus:border-[#176b3c]"
                  >
                    <span>
                      {selectedTopics.length === 0
                        ? `All Topics (${topicList.length} · ${examScopedItems.length} Qs)`
                        : selectedTopics.length <= 2
                        ? selectedTopics.join(", ")
                        : `${selectedTopics.length} Topics Selected`}
                    </span>
                    <span className="text-[10px] text-slate-500">{topicDropdownOpen ? "▲" : "▼"}</span>
                  </button>

                  {topicDropdownOpen && (
                    <div className="absolute left-0 top-full z-50 mt-1.5 w-72 rounded-xl border border-[#dce8dd] bg-white p-2 shadow-xl">
                      <div className="mb-1.5 flex items-center justify-between border-b border-slate-100 px-2 pb-1.5">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                          Select 1 or More Topics
                        </span>
                        {selectedTopics.length > 0 && (
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedTopics([]);
                              setSelectedSubTopics([]);
                              setTopicPage(1);
                            }}
                            className="text-[11px] font-bold text-[#176b3c] hover:underline"
                          >
                            Reset All
                          </button>
                        )}
                      </div>

                      <div className="max-h-60 space-y-1 overflow-y-auto">
                        <label className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-bold text-slate-800 hover:bg-[#f0f7f1]">
                          <input
                            type="checkbox"
                            checked={selectedTopics.length === 0}
                            onChange={() => {
                              setSelectedTopics([]);
                              setSelectedSubTopics([]);
                              setTopicPage(1);
                            }}
                            className="h-3.5 w-3.5 rounded border-slate-300 accent-[#176b3c]"
                          />
                          <span>All Topics ({topicList.length})</span>
                        </label>

                        {topicList.map((t) => {
                          const isChecked = selectedTopics.includes(t.name);
                          return (
                            <label
                              key={t.name}
                              className={`flex cursor-pointer items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                                isChecked
                                  ? "bg-[#f0f7f1] font-bold text-[#176b3c]"
                                  : "text-slate-700 hover:bg-slate-50"
                              }`}
                            >
                              <span className="flex min-w-0 items-center gap-2.5">
                                <input
                                  type="checkbox"
                                  checked={isChecked}
                                  onChange={() => {
                                    setSelectedTopics((prev) =>
                                      prev.includes(t.name)
                                        ? prev.filter((item) => item !== t.name)
                                        : [...prev, t.name]
                                    );
                                    setSelectedSubTopics([]);
                                    setTopicPage(1);
                                  }}
                                  className="h-3.5 w-3.5 shrink-0 rounded border-slate-300 accent-[#176b3c]"
                                />
                                <span className="truncate">{t.name}</span>
                              </span>
                              <span className="shrink-0 text-[10px] font-bold text-slate-400">({t.count})</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* 3. RIGHT: All Subtopics Multi-Select Dropdown */}
                {subTopicList.length > 1 && (
                  <div ref={subTopicDropdownRef} className="relative">
                    <button
                      type="button"
                      aria-label="Filter by sub-topics"
                      onClick={() => {
                        setSubTopicDropdownOpen((prev) => !prev);
                        setExamDropdownOpen(false);
                        setTopicDropdownOpen(false);
                      }}
                      className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-[#f4fbf6] px-3 py-1.5 text-xs font-bold text-[#176b3c] outline-none transition hover:border-[#176b3c] focus:border-[#176b3c]"
                    >
                      <span>
                        {selectedSubTopics.length === 0
                          ? `All Subtopics (${subTopicList.length} · ${subTopicList.reduce((a, b) => a + b.count, 0)} Qs)`
                          : selectedSubTopics.length <= 2
                          ? selectedSubTopics.join(", ")
                          : `${selectedSubTopics.length} Subtopics Selected`}
                      </span>
                      <span className="text-[10px] text-[#176b3c]">{subTopicDropdownOpen ? "▲" : "▼"}</span>
                    </button>

                    {subTopicDropdownOpen && (
                      <div className="absolute left-0 top-full z-50 mt-1.5 w-72 rounded-xl border border-[#dce8dd] bg-white p-2 shadow-xl">
                        <div className="mb-1.5 flex items-center justify-between border-b border-slate-100 px-2 pb-1.5">
                          <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                            Select 1 or More Subtopics
                          </span>
                          {selectedSubTopics.length > 0 && (
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedSubTopics([]);
                                setTopicPage(1);
                              }}
                              className="text-[11px] font-bold text-[#176b3c] hover:underline"
                            >
                              Reset All
                            </button>
                          )}
                        </div>

                        <div className="max-h-60 space-y-1 overflow-y-auto">
                          <label className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-bold text-slate-800 hover:bg-[#f0f7f1]">
                            <input
                              type="checkbox"
                              checked={selectedSubTopics.length === 0}
                              onChange={() => {
                                setSelectedSubTopics([]);
                                setTopicPage(1);
                              }}
                              className="h-3.5 w-3.5 rounded border-slate-300 accent-[#176b3c]"
                            />
                            <span>All Subtopics ({subTopicList.length})</span>
                          </label>

                          {subTopicList.map((st) => {
                            const isChecked = selectedSubTopics.includes(st.name);
                            return (
                              <label
                                key={st.name}
                                className={`flex cursor-pointer items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                                  isChecked
                                    ? "bg-[#f0f7f1] font-bold text-[#176b3c]"
                                    : "text-slate-700 hover:bg-slate-50"
                                }`}
                              >
                                <span className="flex min-w-0 items-center gap-2.5">
                                  <input
                                    type="checkbox"
                                    checked={isChecked}
                                    onChange={() => {
                                      setSelectedSubTopics((prev) =>
                                        prev.includes(st.name)
                                          ? prev.filter((item) => item !== st.name)
                                          : [...prev, st.name]
                                      );
                                      setTopicPage(1);
                                    }}
                                    className="h-3.5 w-3.5 shrink-0 rounded border-slate-300 accent-[#176b3c]"
                                  />
                                  <span className="truncate">{st.name}</span>
                                </span>
                                <span className="shrink-0 text-[10px] font-bold text-slate-400">({st.count})</span>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                <button
                  type="button"
                  onClick={toggleSelectAllVisible}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                >
                  {visibleQuestions.length > 0 && visibleQuestions.every((q) => selectedIds.has(q.id)) ? (
                    <CheckSquare className="h-3.5 w-3.5 text-[#176b3c]" />
                  ) : (
                    <Square className="h-3.5 w-3.5 text-slate-400" />
                  )}
                  <span>Select All ({visibleQuestions.length})</span>
                </button>
              </div>

              <div className="relative w-full sm:w-64">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={questionSearch}
                  onChange={(e) => {
                    setQuestionSearch(e.target.value);
                    setTopicPage(1);
                  }}
                  placeholder="Search inside topic..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-3 text-xs outline-none focus:border-[#176b3c] focus:bg-white"
                />
              </div>
            </div>
          </div>

          {/* PRINTABLE WORKSHEET CONTAINER */}
          <div id="sarjom-topic-print-sheet" data-admin-static-card="true" className="relative rounded-2xl border border-[#dce8dd] bg-white">
            {/* Full Outer A4 Page Border Frame (Every Printed Page) */}
            <div className="sarjom-page-frame" aria-hidden="true" />

            {/* Subtle Center Official Brand Watermark (Print Only) */}
            <div className="sarjom-crest-watermark" aria-hidden="true">
              <img
                src="/logo-transparent.png"
                alt=""
                width={300}
                height={300}
                className="h-72 w-72 object-contain"
              />
            </div>

            {/* Running Bottom Footer on Every Page (Left: SARJOM EXAM | Center: Subject/Topic | Right: https://sarjomexam.in) */}
            <div className="sarjom-print-footer">
              <span className="font-black tracking-wide text-[#176b3c]">
                @SARJOM EXAM (Previous Year Question Bank)
              </span>
              
              <a
                href="https://sarjomexam.in"
                target="_blank"
                rel="noopener noreferrer"
                className="font-extrabold text-[#176b3c] underline decoration-[#176b3c]/50"
              >
                https://sarjomexam.in
              </a>
            </div>

            {/* Pro Branded Masthead Header (Page 1) */}
            <div className="print-masthead hidden overflow-hidden rounded-xl border-2 border-[#176b3c] bg-white">
              <div className="flex items-center justify-between gap-4 border-b border-[#176b3c]/25 bg-[#f2f9f4] px-4 py-2.5">
                <div className="flex items-center gap-3">
                  <img
                    src="/logo-rounded.png"
                    alt="SARJOM EXAM"
                    width={48}
                    height={48}
                    className="h-11 w-11 shrink-0 rounded-full border border-[#176b3c]/25 bg-white object-contain"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-base font-black tracking-tight text-[#124729]">
                        SARJOM EXAM
                      </span>
                      <span className="rounded bg-[#176b3c] px-2 py-0.5 text-[8.5px] font-extrabold uppercase tracking-wider text-white">
                        {selectedTopics.length === 0
                          ? "SUBJECT-WISE PYQ"
                          : selectedSubTopics.length > 0
                            ? "SUB-TOPIC PYQ"
                            : "TOPIC-WISE PYQ"}
                      </span>
                    </div>
                    <p className="text-[10.5px] font-semibold text-slate-600">
                      Odisha &amp; Central Govt. Competitive Exams · Topic-Wise Practice &amp; Solved Archive
                    </p>
                  </div>
                </div>

                <div className="shrink-0 text-right text-[10px] leading-snug text-slate-700">
                  <div className="text-xs font-black text-[#176b3c]">sarjomexam.in</div>
                  <div>
                    Total Questions: <span className="font-extrabold">{visibleQuestions.length}</span>
                  </div>
                  <div className="whitespace-nowrap">
                    Mode:{" "}
                    <span className="font-bold">
                      {printMode === "with_answers" ? "Solved + Explanations" : "Practice Test Sheet"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Metadata Strip */}
              <div className="flex flex-wrap items-center justify-between gap-2 bg-white px-4 py-1.5 text-[10.5px] font-bold text-slate-800">
                <div>
                  Subject: <span className="text-[#176b3c]">{activeSubjectGroup.subject}</span>
                  {"  •  "}
                  Topic: <span className="text-[#176b3c]">{selectedTopics.length === 0 ? "All Topics" : selectedTopics.join(", ")}</span>
                  {selectedSubTopics.length > 0 && (
                    <>
                      {"  •  "}
                      Sub-Topic: <span className="text-[#176b3c]">{selectedSubTopics.join(", ")}</span>
                    </>
                  )}
                </div>
                <div>
                  Exam Source: <span className="text-[#176b3c]">{selectedExams.length === 0 ? "All Exams" : selectedExams.join(", ")}</span>
                </div>
              </div>

              {/* Candidate Assessment Bar (Practice Mode) */}
              {printMode === "questions_only" && (
                <div className="flex items-center justify-between border-t border-dashed border-slate-300 bg-slate-50/80 px-4 py-1.5 text-[10px] font-bold text-slate-700">
                  <span>
                    Candidate Name:{" "}
                    <span className="inline-block w-40 border-b border-slate-500 align-bottom" />
                  </span>
                  <span>
                    Date:{" "}
                    <span className="inline-block w-24 border-b border-slate-500 align-bottom" />
                  </span>
                  <span>
                    Score:{" "}
                    <span className="inline-block w-12 border-b border-slate-500 align-bottom" /> / {visibleQuestions.length}
                  </span>
                </div>
              )}
            </div>

            {visibleQuestions.length === 0 ? (
              <div className="pyq-fast-card rounded-2xl border border-[#dce8dd] bg-white p-8 text-center text-sm text-slate-500">
                No questions match the selected topic/exam filter.
              </div>
            ) : (
              <div className="print-questions-stack divide-y divide-slate-200 print:divide-y-0">
                {visibleQuestions.map((rec, index) => {
                const pageStart = (safeTopicPage - 1) * TOPIC_PAGE_SIZE;
                const pageEnd = pageStart + TOPIC_PAGE_SIZE;
                const isVisibleOnScreenPage = index >= pageStart && index < pageEnd;
                const m = rec.metadata || {};
                const opts = Array.isArray(m.options) ? m.options : [];
                const ansIdx = resolveAnswerIndex(m);
                const correctLetter = String.fromCharCode(65 + ansIdx);
                const isChecked = selectedIds.has(rec.id);
                const resolvedTopic = canonicalTopic(m.topic, canonicalSubject(m.subject));
                const resolvedSubTopic = subTopicList.length > 1
                  ? canonicalSubTopic(canonicalSubject(m.subject), m.topic, m.question || rec.title, resolvedTopic)
                  : "";

                return (
                  <div
                    key={`${rec.id}-${index}`}
                    className={`print-question-card px-5 py-4 ${isVisibleOnScreenPage ? "" : "hidden print:block"} ${isChecked ? "bg-[#f4fbf6]" : "bg-white"}`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => toggleSelect(rec.id)}
                          className="no-print text-slate-500 hover:text-[#176b3c]"
                          title="Select for Mock Builder"
                        >
                          {isChecked ? (
                            <CheckSquare className="h-4 w-4 text-[#176b3c]" />
                          ) : (
                            <Square className="h-4 w-4" />
                          )}
                        </button>
                        <span className="rounded-md bg-[#176b3c] px-2 py-0.5 text-[11px] font-extrabold text-white">
                          Q{index + 1}
                        </span>
                        <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-extrabold text-[#176b3c]">
                          {m.examName || "Exam"} · {m.year || "PYQ"} {m.paper ? `· ${m.paper}` : ""}
                        </span>
                        <>
                          <span className="no-print rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-bold text-slate-700">
                            {resolvedTopic}
                            {resolvedSubTopic ? ` › ${resolvedSubTopic}` : ""}
                          </span>
                          {(resolvedSubTopic || selectedTopics.length !== 1) && (
                            <span className="hidden rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-bold text-slate-700 print-only-block">
                              {selectedTopics.length !== 1
                                ? resolvedSubTopic
                                  ? `${resolvedTopic} › ${resolvedSubTopic}`
                                  : resolvedTopic
                                : resolvedSubTopic}
                            </span>
                          )}
                        </>
                      </div>

                      <button
                        type="button"
                        onClick={() => onEditRecord(rec)}
                        className="no-print inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-bold text-slate-700  hover:text-[#176b3c]"
                      >
                        <Pencil className="h-3 w-3" />
                        <span>Edit</span>
                      </button>
                    </div>

                    <p className="print-question-text mt-2.5 whitespace-pre-line text-sm font-bold leading-relaxed text-slate-900">
                      {formatCleanText(m.question || rec.title)}
                    </p>
                    {m.question_or && (
                      <p className="mt-1 whitespace-pre-line text-xs font-medium text-slate-700">
                        {formatCleanText(m.question_or)}
                      </p>
                    )}

                    {opts.length > 0 && (
                      <div className="print-options-grid mt-2 grid gap-1.5 sm:grid-cols-2">
                        {opts.map((opt, oIdx) => {
                          const letter = String.fromCharCode(65 + oIdx);
                          const isCorrect = oIdx === ansIdx && printMode === "with_answers";
                          return (
                            <div
                              key={oIdx}
                              className={`print-option-item rounded-lg border px-3 py-1.5 text-xs ${
                                isCorrect
                                  ? "print-option-correct border-emerald-400 bg-emerald-50 font-bold text-emerald-950"
                                  : "border-slate-200 bg-slate-50/70 text-slate-800"
                              }`}
                            >
                              <span className="font-extrabold">({letter})</span> {formatCleanText(opt)}
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {printMode === "with_answers" && (
                      <div className="print-exp-box mt-2.5 rounded-xl border border-emerald-200/80 bg-[#f6fbf7] px-3 py-2 text-xs text-slate-700">
                        <span className="font-extrabold text-[#176b3c]">
                          Verified Key ({correctLetter}):
                        </span>{" "}
                        {formatCleanText(m.explanation || "Verified official answer key.")}
                      </div>
                    )}
                  </div>
                );
              })}
              </div>
            )}

            {/* End-of-Sheet Answer Key Summary Grid (Shown when printing Practice Sheet Only) */}
            {visibleQuestions.length > 0 && printMode === "questions_only" && (
              <div className="print-answer-key-box hidden print:block rounded-xl break-before-page border-2 border-[#176b3c] bg-[#f8fbf8] p-3.5">
                <div className="mb-2 flex items-center justify-between border-b border-slate-300 pb-1.5">
                  <h3 className="text-xs font-black uppercase tracking-wider text-[#176b3c]">
                    SARJOM EXAM — OFFICIAL ANSWER KEY ({visibleQuestions.length} QUESTIONS)
                  </h3>
                  <span className="text-[10px] font-bold text-slate-600">
                    Verified Official Key · https://sarjomexam.in
                  </span>
                </div>
                <div className="grid grid-cols-5 gap-1.5 text-[10pt] print:grid-cols-5">
                  {visibleQuestions.map((rec, i) => {
                    const ansIdx = resolveAnswerIndex(rec.metadata);
                    const letter = String.fromCharCode(65 + ansIdx);
                    return (
                      <div
                        key={`${rec.id}-${i}`}
                        className="break-inside-avoid whitespace-nowrap rounded border border-slate-300 bg-white px-1.5 py-0.5 text-center text-[9.5pt] font-bold text-slate-800"
                      >
                        Q{i + 1}: <span className="font-black text-[#176b3c]">{letter}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {totalTopicPages > 1 && (
              <div data-admin-static-card="true" className="no-print flex flex-wrap items-center justify-between gap-3 pyq-fast-card rounded-2xl border border-[#dce8dd] bg-white px-5 py-3 shadow-xs">
                <button
                  type="button"
                  disabled={safeTopicPage <= 1}
                  onClick={() => {
                    setTopicPage((p) => Math.max(1, p - 1));
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="rounded-xl border border-[#dce8dd] bg-[#f8fbf8] px-3.5 py-1.5 text-xs font-bold text-slate-700 disabled:opacity-40"
                >
                  ← Previous 25
                </button>
                <span className="text-xs font-bold text-slate-600">
                  Showing {(safeTopicPage - 1) * TOPIC_PAGE_SIZE + 1}–{Math.min(safeTopicPage * TOPIC_PAGE_SIZE, visibleQuestions.length)} of {visibleQuestions.length} questions (Page {safeTopicPage} of {totalTopicPages})
                </span>
                <button
                  type="button"
                  disabled={safeTopicPage >= totalTopicPages}
                  onClick={() => {
                    setTopicPage((p) => Math.min(totalTopicPages, p + 1));
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="rounded-xl border border-[#dce8dd] bg-[#f8fbf8] px-3.5 py-1.5 text-xs font-bold text-slate-700 disabled:opacity-40"
                >
                  Next 25 →
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
