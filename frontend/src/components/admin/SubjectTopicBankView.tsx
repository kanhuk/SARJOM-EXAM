"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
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
    lower === "gk" ||
    lower === "gs"
  ) {
    return "General Studies";
  }
  if (lower.includes("english")) return "English Grammar";
  if (lower.includes("odia") || lower.includes("oriya") || base.includes("ଓଡ଼ିଆ")) return "Odia Grammar";
  if (lower.includes("reasoning") || lower.includes("aptitude") || lower.includes("mental ability")) {
    return "Reasoning & Aptitude";
  }
  if (lower.includes("math") || lower.includes("quantitative") || lower.includes("arithmetic")) {
    return "Mathematics";
  }
  if (lower.includes("computer")) return "Computer Knowledge";
  return base;
}

function canonicalTopic(raw: string | undefined, subject?: string): string {
  const base = normalizeLabel(raw, "General Concepts");
  const lower = base.toLowerCase();
  const subjLower = (subject || "").toLowerCase();
  const isOdia = /odia|oriya|ଓଡ଼ିଆ/i.test(subject || "");

  const odiaOnly = base.replace(/\s*\([^)]*[A-Za-z][^)]*\)\s*/g, "").trim();
  const englishOnly = base
    .replace(/[\u0B00-\u0B7F]+/g, "")
    .replace(/[()]/g, "")
    .replace(/\s+/g, " ")
    .trim();

  // --- ODIA & ENGLISH GRAMMAR ---
  if (
    lower.includes("speech") ||
    lower.includes("narration") ||
    lower.includes("direct & indirect") ||
    base.includes("ପ୍ରତ୍ୟକ୍ଷ") ||
    base.includes("ପରୋକ୍ଷ")
  ) {
    return isOdia ? "ପ୍ରତ୍ୟକ୍ଷ ଓ ପରୋକ୍ଷ ଉକ୍ତି" : "Direct & Indirect Speech";
  }
  if (lower.includes("transformation") || base.includes("ରୂପାନ୍ତରଣ") || base.includes("ଉକ୍ତି ପରିବର୍ତ୍ତନ")) {
    return isOdia ? "ବାକ୍ୟ ରୂପାନ୍ତରଣ / ଉକ୍ତି ପରିବର୍ତ୍ତନ" : "Sentence Transformation";
  }
  if (lower.includes("synonym") || base.includes("ପ୍ରତିଶବ୍ଦ")) return isOdia ? "ପ୍ରତିଶବ୍ଦ" : "Synonyms";
  if (lower.includes("antonym") || base.includes("ବିପରୀତ")) return isOdia ? "ବିପରୀତ ଶବ୍ଦ" : "Antonyms";
  if (lower.includes("spelling") || base.includes("ଶୁଦ୍ଧ ଶବ୍ଦ")) return isOdia ? "ଶୁଦ୍ଧ ଶବ୍ଦ" : "Spelling & Grammar";
  if (lower.includes("idiom") || lower.includes("proverb") || base.includes("ରୂଢ଼ି")) {
    return isOdia ? "ରୂଢ଼ି ଓ ପ୍ରବାଦ" : "Idioms & Proverbs";
  }
  if (lower.includes("one-word") || lower.includes("one word") || base.includes("ଏକ ପଦ")) {
    return isOdia ? "ଏକ ପଦୀକରଣ" : "One-Word Substitution";
  }
  if (lower.includes("comprehension") || base.includes("ଅନୁଚ୍ଛେଦ")) {
    return isOdia ? "ଅନୁଚ୍ଛେଦ" : "Reading Comprehension";
  }
  if (lower.includes("pronoun") || base.includes("ସର୍ବନାମ")) return isOdia ? "ସର୍ବନାମ" : "Pronouns";
  if (lower.includes("adjective") || base.includes("ବିଶେଷଣ")) return isOdia ? "ବିଶେଷଣ" : "Adjectives";
  if (lower.includes("noun") || base.includes("ବିଶେଷ୍ୟ")) return isOdia ? "ବିଶେଷ୍ୟ" : "Nouns";
  if (lower.includes("indeclinable") || lower.includes("preposition") || base.includes("ଅବ୍ୟୟ")) {
    return isOdia ? "ଅବ୍ୟୟ" : "Prepositions & Indeclinables";
  }
  if (lower.includes("karak") || lower.includes("vibhakti") || base.includes("କାରକ") || base.includes("ବିଭକ୍ତି")) {
    return isOdia ? "କାରକ ଓ ବିଭକ୍ତି" : "Case & Inflection";
  }
  if (lower.includes("tense") || base.includes("କାଳ")) return isOdia ? "କାଳ ଓ ପୁରୁଷ" : "Tenses & Person";
  if (lower.includes("samasa") || lower.includes("compound") || base.includes("ସମାସ")) return isOdia ? "ସମାସ" : "Compounds";
  if (lower.includes("sandhi") || base.includes("ସନ୍ଧି")) return isOdia ? "ସନ୍ଧି ବିଚ୍ଛେଦ" : "Sandhi";
  if (lower.includes("kridanta") || lower.includes("taddhita") || base.includes("କୃଦନ୍ତ") || base.includes("ତଦ୍ଧିତ")) {
    return isOdia ? "କୃଦନ୍ତ ଓ ତଦ୍ଧିତ" : "Suffixes & Derivatives";
  }
  if (lower.includes("verb") || lower.includes("root") || base.includes("କ୍ରିୟା") || base.includes("ଧାତୁ")) {
    return isOdia ? "କ୍ରିୟା ଓ ଧାତୁ" : "Verbs & Roots";
  }
  if (lower.includes("sentence") || lower.includes("syntax") || base.includes("ବାକ୍ୟ")) {
    return isOdia ? "ବାକ୍ୟ ବିଚାର" : "Sentence Structure & Syntax";
  }
  if (lower.includes("word formation") || base.includes("ଶବ୍ଦ ଗଠନ") || base.includes("ଉପସର୍ଗ")) {
    return isOdia ? "ଶବ୍ଦ ଗଠନ ଓ ଉପସର୍ଗ" : "Word Formation & Affixes";
  }
  if (lower.includes("number") || lower.includes("gender") || base.includes("ବଚନ") || base.includes("ଲିଙ୍ଗ")) {
    return isOdia ? "ଲିଙ୍ଗ ଓ ବଚନ" : "Gender & Number";
  }
  if (lower.includes("byakarana") || base.includes("ବ୍ୟାକରଣ")) return isOdia ? "ଓଡ଼ିଆ ବ୍ୟାକରଣ" : "General Grammar";

  // --- GENERAL STUDIES (8 Clean Master Topics -> Sub-Topics Drilldown) ---
  if (subjLower.includes("general studies")) {
    if (lower.includes("odisha")) return "Odisha GK & History";
    if (
      lower.includes("polity") ||
      lower.includes("governance") ||
      lower.includes("constitution") ||
      lower.includes("panchayati") ||
      lower.includes("local gov") ||
      lower.includes("law")
    ) {
      return "Indian Polity & Governance";
    }
    if (
      lower.includes("econom") ||
      lower.includes("banking") ||
      lower.includes("budget") ||
      lower.includes("demograph") ||
      lower.includes("social statistics") ||
      lower.includes("scheme")
    ) {
      return "Indian Economy & Schemes";
    }
    if (
      lower.includes("history") ||
      lower.includes("culture") ||
      lower.includes("mythology") ||
      lower.includes("art &") ||
      lower.includes("ancient") ||
      lower.includes("medieval") ||
      lower.includes("modern")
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
      lower.includes("infrastructure")
    ) {
      return "Geography & Resources";
    }
    if (
      lower.includes("environment") ||
      lower.includes("ecology") ||
      lower.includes("forest") ||
      lower.includes("sanctuar") ||
      lower.includes("treaties")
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
      lower.includes("genetics")
    ) {
      return "General Science & Tech";
    }
    return "Current Affairs & Static GK";
  }

  if (isOdia) return odiaOnly || base;
  return (englishOnly || base).replace(/\s*\(Grammar\)\s*$/i, "").trim();
}

function canonicalGsSubTopic(rawTopic: string | undefined, questionText: string | undefined, masterTopic: string): string {
  const t = (rawTopic || "").toLowerCase();
  const q = (questionText || "").toLowerCase();
  const combined = `${t} ${q}`;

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

  if (masterTopic === "Odisha GK & History") {
    if (/history|paika|kalinga|kharavela|gajapati|ganga|freedom|movement|utkal/.test(combined)) return "Odisha History & Heritage";
    if (/river|mahanadi|chilika|similipal|bhitarkanika|district|mountain|waterfall|mineral|coast/.test(combined)) return "Odisha Geography & Sanctuaries";
    return "Odisha Polity, Economy & Culture";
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

  return "General Sub-Topic";
}

export default function SubjectTopicBankView({ records, onEditRecord }: Props) {
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<string>("ALL");
  const [selectedSubTopic, setSelectedSubTopic] = useState<string>("ALL");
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
      const topic = canonicalTopic(m.topic, canonicalSubject(m.subject));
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

  const topicList = useMemo(() => {
    if (!activeSubjectGroup) return [];
    return Array.from(activeSubjectGroup.topics.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);
  }, [activeSubjectGroup]);

  const isGeneralStudiesActive = activeSubjectGroup?.subject === "General Studies";

  const subTopicList = useMemo(() => {
    if (!activeSubjectGroup || !isGeneralStudiesActive) return [];
    const counts = new Map<string, number>();
    for (const r of activeSubjectGroup.items) {
      const m = r.metadata || {};
      const top = canonicalTopic(m.topic, "General Studies");
      if (selectedTopic !== "ALL" && top !== selectedTopic) continue;
      const sub = canonicalGsSubTopic(m.topic, m.question || r.title, top);
      counts.set(sub, (counts.get(sub) || 0) + 1);
    }
    return Array.from(counts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);
  }, [activeSubjectGroup, isGeneralStudiesActive, selectedTopic]);

  const examListInSubject = useMemo(() => {
    if (!activeSubjectGroup) return [];
    return Array.from(activeSubjectGroup.exams).sort();
  }, [activeSubjectGroup]);

  const visibleQuestions = useMemo(() => {
    if (!activeSubjectGroup) return [];
    const q = questionSearch.trim().toLowerCase();
    return activeSubjectGroup.items.filter((rec) => {
      const m = rec.metadata || {};
      const topic = canonicalTopic(m.topic, canonicalSubject(m.subject));
      const exam = normalizeLabel(m.examName, "Canonical Exam");

      if (selectedTopic !== "ALL" && topic !== selectedTopic) return false;
      if (selectedExams.length > 0 && !selectedExams.includes(exam)) return false;

      if (!q) return true;
      return (
        (m.question || rec.title || "").toLowerCase().includes(q) ||
        (m.question_or || "").toLowerCase().includes(q) ||
        topic.toLowerCase().includes(q) ||
        exam.toLowerCase().includes(q) ||
        (m.year || "").toLowerCase().includes(q)
      );
    });
  }, [activeSubjectGroup, isGeneralStudiesActive, selectedTopic, selectedSubTopic, selectedExams, questionSearch]);

  function openSubject(subj: string) {
    setSelectedSubject(subj);
    setSelectedTopic("ALL");
    setSelectedSubTopic("ALL");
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
        answerIndex: m.answerIndex ?? 0,
        explanation: m.explanation || "",
        optionExplanations: m.optionExplanations || [],
      };
    });
    void navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
    setCopiedMsg(`Copied ${payload.length} selected PYQ(s) JSON for Mock Builder!`);
    setTimeout(() => setCopiedMsg(""), 3500);
  }

  function triggerPrintPdf() {
    if (typeof window !== "undefined") {
      window.print();
    }
  }

  return (
    <div className="space-y-6">
      {/* PRINT-ONLY PRO A4 WORKSHEET STYLES */}
      <style jsx global>{`
        @page {
          size: A4 portrait;
          margin: 11mm 10mm 15mm 10mm;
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
            position: absolute !important;
            top: 0 !important;
            left: 0 !important;
            right: 0 !important;
            width: 100% !important;
            background: #ffffff !important;
            color: #0f172a !important;
            margin: 0 !important;
            padding: 0 0 11mm 0 !important;
          }
          .no-print {
            display: none !important;
          }
          .print-only-block {
            display: block !important;
          }
          .print-question-card {
            display: block !important;
            break-inside: avoid !important;
            page-break-inside: avoid !important;
            border: 1px solid #cbd5e1 !important;
            border-left: 3px solid #176b3c !important;
            border-radius: 6px !important;
            background: #ffffff !important;
            margin-bottom: 6px !important;
            padding: 6px 9px !important;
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
          .sarjom-crest-watermark {
            position: fixed !important;
            top: 50% !important;
            left: 50% !important;
            transform: translate(-50%, -50%) !important;
            opacity: 0.11 !important;
            pointer-events: none !important;
            z-index: 0 !important;
          }
          .sarjom-print-footer {
            position: fixed !important;
            bottom: 0 !important;
            left: 0 !important;
            right: 0 !important;
            width: 100% !important;
            height: 6.5mm !important;
            border-top: 1.5px solid #176b3c !important;
            background: #ffffff !important;
            padding: 2px 2px 0 2px !important;
            font-size: 8.5pt !important;
            color: #334155 !important;
            display: flex !important;
            justify-content: space-between !important;
            align-items: center !important;
            z-index: 9999 !important;
          }
        }
      `}</style>

      {/* LEVEL 1: ALL SUBJECTS DIRECTORY */}
      {!activeSubjectGroup ? (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#dce8dd] bg-white p-4 shadow-xs sm:p-5">
            <div>
              <h2 className="text-base font-extrabold text-[#193326]">
                Cross-Exam Subject &amp; Topic PYQ Bank ({subjectGroups.length} Subjects · {records.length} Questions)
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                Automatically aggregates every published PYQ across all exams &amp; years by Subject and Topic.
              </p>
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
                  className="group flex flex-col justify-between rounded-2xl border border-[#dce8dd] bg-white p-5 text-center shadow-xs transition hover:-translate-y-0.5 hover:border-[#176b3c] hover:shadow-md"
                >
                  <div className="w-full">
                    <div className="grid grid-cols-[auto_1fr_auto] items-center gap-2">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#edf7f0] text-[#176b3c] transition group-hover:bg-[#176b3c] group-hover:text-white">
                        <BookOpen className="h-4 w-4" />
                      </span>

                      <h3 className="text-center text-base font-black tracking-tight text-[#193326] group-hover:text-[#176b3c]">
                        {grp.subject}
                      </h3>

                      <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-extrabold text-[#176b3c]">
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

                  <div className="mt-4 flex w-full items-center justify-center gap-1.5 border-t border-slate-100 pt-3 text-xs font-bold text-[#176b3c]">
                    <span>Open Topic-Wise Bank</span>
                    <span>→</span>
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
          <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#dce8dd] bg-white p-4 shadow-xs">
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

              <select
                aria-label="PDF Print Mode"
                value={printMode}
                onChange={(e) => setPrintMode(e.target.value as "with_answers" | "questions_only")}
                className="rounded-xl border border-[#dce8dd] bg-[#f8fbf8] px-3 py-2 text-xs font-bold text-slate-700 outline-none focus:border-[#176b3c]"
              >
                <option value="with_answers">PDF: Questions + Answer Key &amp; Exp</option>
                <option value="questions_only">PDF: Practice Sheet Only (No Answers)</option>
              </select>

              <button
                type="button"
                onClick={triggerPrintPdf}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#176b3c] px-3.5 py-2 text-xs font-extrabold text-white shadow-xs hover:bg-[#125530]"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Print as PDF</span>
              </button>
            </div>
          </div>

          {/* Compact Topic Selector + Sub-Topic, Exam & Keyword Filter Bar */}
          <div className="no-print space-y-3 rounded-2xl border border-[#dce8dd] bg-white p-4 shadow-xs">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                <Layers className="h-3.5 w-3.5 text-[#176b3c]" />
                <span>Top Topics:</span>
              </span>
              <button
                type="button"
                onClick={() => {
                  setSelectedTopic("ALL");
                  setSelectedSubTopic("ALL");
                  setTopicPage(1);
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  selectedTopic === "ALL"
                    ? "bg-[#176b3c] text-white"
                    : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-emerald-50"
                }`}
              >
                All Topics ({topicList.length})
              </button>
              {(showAllTopics ? topicList : topicList.slice(0, 10)).map((t) => (
                <button
                  key={t.name}
                  type="button"
                  onClick={() => {
                    setSelectedTopic(t.name);
                    setSelectedSubTopic("ALL");
                    setSelectedExams([]);
                    setTopicPage(1);
                  }}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
                    selectedTopic === t.name
                      ? "bg-[#176b3c] text-white"
                      : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-emerald-50"
                  }`}
                >
                  {t.name} ({t.count})
                </button>
              ))}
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
                  <span>Jump Topic:</span>
                </span>
                <select
                  aria-label="Jump to any topic"
                  value={selectedTopic}
                  onChange={(e) => {
                    setSelectedTopic(e.target.value);
                    setSelectedSubTopic("ALL");
                    setSelectedExams([]);
                    setTopicPage(1);
                  }}
                  className="max-w-[230px] rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-800 outline-none focus:border-[#176b3c]"
                >
                  <option value="ALL">All Topics ({topicList.length})</option>
                  {topicList.map((t) => (
                    <option key={t.name} value={t.name}>
                      {t.name} ({t.count})
                    </option>
                  ))}
                </select>

                {isGeneralStudiesActive && subTopicList.length > 0 && (
                  <select
                    aria-label="Filter by sub-topic"
                    value={selectedSubTopic}
                    onChange={(e) => {
                      setSelectedSubTopic(e.target.value);
                      setTopicPage(1);
                    }}
                    className="max-w-[250px] rounded-xl border border-emerald-200 bg-[#f4fbf6] px-3 py-1.5 text-xs font-bold text-[#176b3c] outline-none focus:border-[#176b3c]"
                  >
                    <option value="ALL">All Sub-Topics ({subTopicList.length})</option>
                    {subTopicList.map((st) => (
                      <option key={st.name} value={st.name}>
                        {st.name} ({st.count})
                      </option>
                    ))}
                  </select>
                )}

                <div ref={examDropdownRef} className="relative">
                  <button
                    type="button"
                    aria-label="Filter by exams"
                    onClick={() => setExamDropdownOpen((prev) => !prev)}
                    className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-800 outline-none transition hover:border-[#176b3c] focus:border-[#176b3c]"
                  >
                    <span>
                      {selectedExams.length === 0
                        ? `All Exams (${examListInSubject.length})`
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
                              <span className="truncate">{ex}</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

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
          <div id="sarjom-topic-print-sheet" className="relative space-y-3">
            {/* Subtle Center Official Brand Watermark (Print Only) */}
            <div className="sarjom-crest-watermark hidden print-only-block" aria-hidden="true">
              <img
                src="/logo-transparent.png"
                alt=""
                width={300}
                height={300}
                className="h-72 w-72 object-contain"
              />
            </div>

            {/* Running Bottom Footer on Every Page (Left: SARJOM EXAM | Center: Subject/Topic | Right: https://sarjomexam.in) */}
            <div className="sarjom-print-footer hidden">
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
            <div className="hidden overflow-hidden rounded-xl border-2 border-[#176b3c] bg-white print-only-block">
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
                        {selectedTopic === "ALL"
                          ? "SUBJECT-WISE PYQ"
                          : isGeneralStudiesActive && selectedSubTopic !== "ALL"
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
                  Topic: <span className="text-[#176b3c]">{selectedTopic === "ALL" ? "All Topics" : selectedTopic}</span>
                  {isGeneralStudiesActive && selectedSubTopic !== "ALL" && (
                    <>
                      {"  •  "}
                      Sub-Topic: <span className="text-[#176b3c]">{selectedSubTopic}</span>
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
              <div className="rounded-2xl border border-[#dce8dd] bg-white p-8 text-center text-sm text-slate-500">
                No questions match the selected topic/exam filter.
              </div>
            ) : (
              visibleQuestions.map((rec, index) => {
                const pageStart = (safeTopicPage - 1) * TOPIC_PAGE_SIZE;
                const pageEnd = pageStart + TOPIC_PAGE_SIZE;
                const isVisibleOnScreenPage = index >= pageStart && index < pageEnd;
                const m = rec.metadata || {};
                const opts = Array.isArray(m.options) ? m.options : [];
                const ansIdx = Number(m.answerIndex ?? 0);
                const correctLetter = String.fromCharCode(65 + ansIdx);
                const isChecked = selectedIds.has(rec.id);
                const resolvedTopic = canonicalTopic(m.topic, canonicalSubject(m.subject));
                const resolvedSubTopic = isGeneralStudiesActive
                  ? canonicalGsSubTopic(m.topic, m.question || rec.title, resolvedTopic)
                  : "";

                return (
                  <div
                    key={rec.id}
                    className={`print-question-card rounded-2xl border p-4 shadow-xs transition ${
                      !isVisibleOnScreenPage ? "hidden print-only-block" : ""
                    } ${
                      isChecked
                        ? "border-[#176b3c] bg-[#f4fbf6]"
                        : "border-[#dce8dd] bg-white hover:border-[#176b3c]/50"
                    }`}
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
                          {(resolvedSubTopic || selectedTopic === "ALL") && (
                            <span className="hidden rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-bold text-slate-700 print-only-block">
                              {selectedTopic === "ALL"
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
                        className="no-print inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-bold text-slate-700 hover:border-[#176b3c] hover:text-[#176b3c]"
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
              })
            )}

            {/* End-of-Sheet Answer Key Summary Grid (Shown when printing Practice Sheet Only) */}
            {visibleQuestions.length > 0 && printMode === "questions_only" && (
              <div className="print-question-card hidden rounded-xl border-2 border-[#176b3c] bg-[#f8fbf8] p-4 print-only-block">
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
                    const ansIdx = Number(rec.metadata?.answerIndex ?? 0);
                    const letter = String.fromCharCode(65 + ansIdx);
                    return (
                      <div
                        key={rec.id}
                        className="whitespace-nowrap rounded border border-slate-300 bg-white px-2 py-0.5 text-center font-bold text-slate-800"
                      >
                        Q{i + 1}: <span className="font-black text-[#176b3c]">{letter}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {totalTopicPages > 1 && (
              <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#dce8dd] bg-white px-5 py-3 shadow-xs">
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
                  Page {safeTopicPage} of {totalTopicPages} ({visibleQuestions.length} questions)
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
