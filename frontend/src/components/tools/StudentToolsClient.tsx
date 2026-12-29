"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Calculator,
  CalendarCheck,
  Clock,
  Image as ImageIcon,
  CheckCircle2,
  XCircle,
  AlertCircle,
  RotateCcw,
  Download,
  Grid,
  Play,
  Pause,
  ArrowUpRight,
  UploadCloud,
  FileSpreadsheet,
  PenTool,
  Printer,
  Layers,
  Timer,
  Keyboard,
  Zap,
  ClipboardCheck,
  Volume2,
  VolumeX,
  Plus,
  Trash2,
} from "lucide-react";

type ToolTab =
  | "age"
  | "score"
  | "keyparser"
  | "photo"
  | "omr"
  | "mains"
  | "flashcards"
  | "focus"
  | "typing"
  | "mathdrill"
  | "dv"
  | "planner";

type CategoryType = "UR" | "SEBC" | "SC_ST" | "WOMEN";

const CATEGORY_LABELS: Record<CategoryType, string> = {
  UR: "UR / General",
  SEBC: "SEBC / OBC",
  SC_ST: "SC / ST",
  WOMEN: "Women",
};

interface ExamAgeRule {
  id: string;
  name: string;
  board: string;
  minAge: number;
  maxUr: number;
  sebcRelax: number;
  scStRelax: number;
  womenRelax: number;
  cutoffDateLabel: string;
  cutoffIso: string;
  attempts?: Record<CategoryType, string>;
}

const EXAM_AGE_RULES: ExamAgeRule[] = [
  {
    id: "opsc-ocs",
    name: "OPSC OCS (Civil Services)",
    board: "OPSC",
    minAge: 21,
    maxUr: 38,
    sebcRelax: 5,
    scStRelax: 5,
    womenRelax: 5,
    cutoffDateLabel: "01 Jan 2026",
    cutoffIso: "2026-01-01",
    attempts: { UR: "6 Attempts", SEBC: "9 Attempts", SC_ST: "Unlimited", WOMEN: "6 Attempts" },
  },
  {
    id: "opsc-aso",
    name: "OPSC ASO (Secretariat)",
    board: "OPSC",
    minAge: 21,
    maxUr: 38,
    sebcRelax: 5,
    scStRelax: 5,
    womenRelax: 5,
    cutoffDateLabel: "01 Jan 2026",
    cutoffIso: "2026-01-01",
  },
  {
    id: "odisha-police-si",
    name: "Odisha Police SI",
    board: "OUSSSC",
    minAge: 21,
    maxUr: 25,
    sebcRelax: 5,
    scStRelax: 5,
    womenRelax: 5,
    cutoffDateLabel: "01 Jan 2026",
    cutoffIso: "2026-01-01",
  },
  {
    id: "ossc-cgl",
    name: "OSSC CGL (Group B & C)",
    board: "OSSC",
    minAge: 21,
    maxUr: 38,
    sebcRelax: 5,
    scStRelax: 5,
    womenRelax: 5,
    cutoffDateLabel: "01 Jan 2026",
    cutoffIso: "2026-01-01",
  },
  {
    id: "osssc-ri-ari-amin",
    name: "OSSSC RI / ARI / Amin",
    board: "OSSSC",
    minAge: 20,
    maxUr: 38,
    sebcRelax: 5,
    scStRelax: 5,
    womenRelax: 5,
    cutoffDateLabel: "01 Jan 2026",
    cutoffIso: "2026-01-01",
  },
  {
    id: "upsc-cse",
    name: "UPSC CSE (IAS / IPS)",
    board: "UPSC",
    minAge: 21,
    maxUr: 32,
    sebcRelax: 3,
    scStRelax: 5,
    womenRelax: 0,
    cutoffDateLabel: "01 Aug 2026",
    cutoffIso: "2026-08-01",
    attempts: { UR: "6 Attempts", SEBC: "9 Attempts", SC_ST: "Unlimited", WOMEN: "6 Attempts" },
  },
  {
    id: "upsc-capf",
    name: "UPSC CAPF (Assistant Commandant)",
    board: "UPSC",
    minAge: 20,
    maxUr: 25,
    sebcRelax: 3,
    scStRelax: 5,
    womenRelax: 0,
    cutoffDateLabel: "01 Aug 2026",
    cutoffIso: "2026-08-01",
  },
  {
    id: "ssc-cgl",
    name: "SSC CGL (Group B & C)",
    board: "SSC",
    minAge: 18,
    maxUr: 30,
    sebcRelax: 3,
    scStRelax: 5,
    womenRelax: 0,
    cutoffDateLabel: "01 Aug 2026",
    cutoffIso: "2026-08-01",
  },
  {
    id: "ibps-po",
    name: "IBPS PO / Management Trainee",
    board: "IBPS",
    minAge: 20,
    maxUr: 30,
    sebcRelax: 3,
    scStRelax: 5,
    womenRelax: 0,
    cutoffDateLabel: "01 Aug 2026",
    cutoffIso: "2026-08-01",
  },
  {
    id: "rrb-ntpc",
    name: "RRB NTPC (Graduate Posts)",
    board: "RRB",
    minAge: 18,
    maxUr: 33,
    sebcRelax: 3,
    scStRelax: 5,
    womenRelax: 0,
    cutoffDateLabel: "01 Jul 2026",
    cutoffIso: "2026-07-01",
  },
];

const MARKING_PRESETS = [
  { label: "OPSC ASO / OSSC / OSSSC (+1 / -0.25)", rightMark: 1, wrongPenalty: 0.25 },
  { label: "UPSC Prelims GS (+2 / -0.66)", rightMark: 2, wrongPenalty: 0.6667 },
  { label: "OPSC OCS Prelims GS (+2 / -0.66)", rightMark: 2, wrongPenalty: 0.6667 },
  { label: "SSC CGL Tier-I (+2 / -0.50)", rightMark: 2, wrongPenalty: 0.5 },
  { label: "Odisha Police SI (+1 / -0.25)", rightMark: 1, wrongPenalty: 0.25 },
];

const PHOTO_PRESETS = [
  { id: "opsc-photo", label: "OPSC / OSSC Photo (200×230 px)", width: 200, height: 230, defaultKb: 45, defaultFit: "cover" as const },
  { id: "ssc-photo", label: "SSC / UPSC Photo (275×354 px)", width: 275, height: 354, defaultKb: 45, defaultFit: "cover" as const },
  { id: "exam-sign", label: "Official Signature (280×120 px)", width: 280, height: 120, defaultKb: 18, defaultFit: "contain" as const },
  { id: "thumb-print", label: "Left Thumb Impression (240×240 px)", width: 240, height: 240, defaultKb: 35, defaultFit: "contain" as const },
  { id: "hand-decl", label: "Handwritten Declaration (800×400 px)", width: 800, height: 400, defaultKb: 85, defaultFit: "contain" as const },
];

const PLANNER_EXAMS = ["OPSC ASO", "OPSC OCS", "OSSC CGL", "CUET PG", "Odisha Police SI", "UPSC CSE", "SSC CGL"];

const TYPING_PASSAGES = [
  "Public administration in a democratic state relies on transparent procedures, timely service delivery, and accountability at every level of governance. Digital record management has reduced processing delays across district offices while improving citizen access to essential welfare schemes.",
  "Sustainable economic growth requires balanced investment in rural infrastructure, renewable energy, and skill development. When regional industries connect efficiently with national supply chains, employment opportunities expand across both urban and semi-urban centers.",
  "Odisha possesses a rich heritage of temple architecture, classical dance, handloom textiles, and coastal biodiversity. Preserving ecological balance around Chilika Lake and Similipal Biosphere Reserve remains vital for long-term environmental resilience.",
];

const DV_PROFILES: Record<string, string[]> = {
  "Odisha State (OPSC / OSSC / OSSSC)": [
    "Online Application Form Printout & Admit Card",
    "HSC / 10th Board Certificate & Marksheet (DOB Proof)",
    "Odia Language Pass Certificate (ME / Class 7 / Class 10 Standard)",
    "Graduation / Essential Qualification Certificates & All Semester Marksheets",
    "Valid SEBC / SC / ST Caste Certificate (Issued by Competent Revenue Officer)",
    "Recent SEBC Non-Creamy Layer Certificate (Within Valid Financial Year)",
    "Odisha Resident / Nativity Certificate",
    "Employment Exchange Registration Card (If Applicable)",
    "No Objection Certificate (NOC) from Current Govt Employer",
    "2 Government Photo IDs (Aadhaar / Voter ID / PAN) & 4 Passport Photos",
  ],
  "Central Government (UPSC / SSC / IBPS / RRB)": [
    "Application Printout & Tier-I / Tier-II / Mains Admit Cards",
    "Matriculation (10th) Certificate for Date of Birth Verification",
    "10+2 & Bachelor Degree Provisional / Original Certificate & Marksheets",
    "Central Format OBC-NCL / EWS / SC / ST Certificate (Crucial Date Compliant)",
    "PwBD / Ex-Serviceman Discharge Book & Disability Certificate (If Applicable)",
    "No Objection Certificate (NOC) for Central / State Govt Employees",
    "Original Photo Identity Card (Aadhaar / Passport / Driving Licence)",
    "4 Recent Coloured Passport-Size Photographs",
  ],
};

interface FlashcardItem {
  id: string;
  front: string;
  back: string;
  box: number;
}

const DEFAULT_FLASHCARDS: FlashcardItem[] = [
  { id: "fc-1", front: "Article 356 of the Indian Constitution deals with?", back: "President's Rule (Failure of Constitutional Machinery in States)", box: 1 },
  { id: "fc-2", front: "Paika Rebellion in Odisha took place in which year?", back: "1817 (Led by Bakshi Jagabandhu Bidyadhar)", box: 1 },
  { id: "fc-3", front: "Minimum age for Rajya Sabha membership?", back: "30 Years (Article 84)", box: 1 },
];

function calculateExactAge(dobIso: string, cutoffIso: string) {
  const dob = new Date(dobIso + "T00:00:00");
  const cutoff = new Date(cutoffIso + "T00:00:00");
  if (Number.isNaN(dob.getTime()) || Number.isNaN(cutoff.getTime()) || dob > cutoff) {
    return { years: 0, months: 0, days: 0, exactYears: 0 };
  }
  let years = cutoff.getFullYear() - dob.getFullYear();
  let months = cutoff.getMonth() - dob.getMonth();
  let days = cutoff.getDate() - dob.getDate();

  if (days < 0) {
    months -= 1;
    const prevMonth = new Date(cutoff.getFullYear(), cutoff.getMonth(), 0);
    days += prevMonth.getDate();
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  const exactYears = years + months / 12 + days / 365.25;
  return { years, months, days, exactYears };
}

function makeMathPrompt() {
  const mode = Math.floor(Math.random() * 4);
  if (mode === 0) {
    const a = 12 + Math.floor(Math.random() * 24);
    return { q: `${a}² = ?`, ans: a * a };
  }
  if (mode === 1) {
    const a = 12 + Math.floor(Math.random() * 18);
    const b = 11 + Math.floor(Math.random() * 15);
    return { q: `${a} × ${b} = ?`, ans: a * b };
  }
  if (mode === 2) {
    const pcts = [12.5, 16.66, 20, 25, 37.5, 62.5, 75];
    const p = pcts[Math.floor(Math.random() * pcts.length)];
    const base = (4 + Math.floor(Math.random() * 15)) * 24;
    return { q: `${p}% of ${base} = ?`, ans: Math.round((p / 100) * base) };
  }
  const a = 145 + Math.floor(Math.random() * 350);
  const b = 128 + Math.floor(Math.random() * 290);
  return { q: `${a} + ${b} = ?`, ans: a + b };
}

export function StudentToolsClient({ initialTab }: { initialTab?: string } = {}) {
  const [activeTab, setActiveTab] = useState<ToolTab>((initialTab as ToolTab) || "age");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const param = new URLSearchParams(window.location.search).get("tab") as ToolTab | null;
    const valid: ToolTab[] = [
      "age",
      "score",
      "keyparser",
      "photo",
      "omr",
      "mains",
      "flashcards",
      "focus",
      "typing",
      "mathdrill",
      "dv",
      "planner",
    ];
    if (param && valid.includes(param)) {
      setActiveTab(param);
    }
  }, []);

  const switchTab = (tab: ToolTab) => {
    setActiveTab(tab);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("tab", tab);
      window.history.replaceState({}, "", url.toString());
    }
  };

  // 1. Age Eligibility State
  const [dob, setDob] = useState("1999-05-15");
  const [category, setCategory] = useState<CategoryType>("UR");

  // 2. Score Calculator State
  const [presetIdx, setPresetIdx] = useState(0);
  const [totalQs, setTotalQs] = useState(100);
  const [correctQs, setCorrectQs] = useState(72);
  const [wrongQs, setWrongQs] = useState(16);

  // 3. Answer Key HTML Parser State
  const [keySchemeIdx, setKeySchemeIdx] = useState(0);
  const [parsedSheet, setParsedSheet] = useState<{
    fileName: string;
    total: number;
    right: number;
    wrong: number;
    skipped: number;
  } | null>(null);
  const [keyParseError, setKeyParseError] = useState("");
  const htmlInputRef = useRef<HTMLInputElement | null>(null);

  // 4. Photo & Signature Studio State
  const [photoPresetId, setPhotoPresetId] = useState("opsc-photo");
  const [targetKb, setTargetKb] = useState(45);
  const [fitMode, setFitMode] = useState<"cover" | "contain">("cover");
  const [zoom, setZoom] = useState(1);
  const [offsetX, setOffsetX] = useState(0);
  const [offsetY, setOffsetY] = useState(0);
  const [sourceImageUrl, setSourceImageUrl] = useState<string | null>(null);
  const [outputDataUrl, setOutputDataUrl] = useState<string | null>(null);
  const [outputKb, setOutputKb] = useState<number>(0);
  const [stampName, setStampName] = useState("");
  const [stampDate, setStampDate] = useState("");
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // 5. Digital OMR Sheet State
  const [omrCount, setOmrCount] = useState<number>(100);
  const [omrSchemeIdx, setOmrSchemeIdx] = useState<number>(0);
  const [omrResponses, setOmrResponses] = useState<Record<number, string>>({});
  const [omrKeyInput, setOmrKeyInput] = useState("");
  const [omrSeconds, setOmrSeconds] = useState(0);
  const [omrRunning, setOmrRunning] = useState(false);

  // 6. Mains Writing Pad State
  const [mainsTargetWords, setMainsTargetWords] = useState(150);
  const [mainsDurationMin, setMainsDurationMin] = useState(7);
  const [mainsSecondsLeft, setMainsSecondsLeft] = useState(7 * 60);
  const [mainsRunning, setMainsRunning] = useState(false);
  const [mainsQuestion, setMainsQuestion] = useState("");
  const [mainsText, setMainsText] = useState("");

  // 7. Flashcards State
  const [cards, setCards] = useState<FlashcardItem[]>(DEFAULT_FLASHCARDS);
  const [cardIdx, setCardIdx] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);
  const [newFront, setNewFront] = useState("");
  const [newBack, setNewBack] = useState("");

  // 8. Pomodoro & Brown Noise Focus State
  const [focusMins, setFocusMins] = useState(25);
  const [focusSecLeft, setFocusSecLeft] = useState(25 * 60);
  const [focusRunning, setFocusRunning] = useState(false);
  const [focusSubject, setFocusSubject] = useState("General Studies");
  const [focusedTodayMins, setFocusedTodayMins] = useState(0);
  const [noiseOn, setNoiseOn] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const noiseNodeRef = useRef<AudioNode | null>(null);

  // 9. Typing Test State
  const [passageIdx, setPassageIdx] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [typingSecLeft, setTypingSecLeft] = useState(60);
  const [typingRunning, setTypingRunning] = useState(false);

  // 10. Quant Speed Drill State
  const [drillRunning, setDrillRunning] = useState(false);
  const [drillSecLeft, setDrillSecLeft] = useState(60);
  const [drillPrompt, setDrillPrompt] = useState<{ q: string; ans: number }>({ q: "18² = ?", ans: 324 });
  const [drillInput, setDrillInput] = useState("");
  const [drillScore, setDrillScore] = useState(0);
  const [drillAttempts, setDrillAttempts] = useState(0);

  // 11. DV Checklist State
  const [dvProfileKey, setDvProfileKey] = useState("Odisha State (OPSC / OSSC / OSSSC)");
  const [dvChecked, setDvChecked] = useState<Record<string, boolean>>({});

  // 12. Study Planner State
  const [targetExam, setTargetExam] = useState("OPSC ASO");
  const [examDate, setExamDate] = useState("2026-12-20");
  const [dailyHours, setDailyHours] = useState(6);

  // LocalStorage Hydration
  useEffect(() => {
    try {
      const savedOmr = localStorage.getItem("sarjom_omr_state_v1");
      if (savedOmr) {
        const parsed = JSON.parse(savedOmr);
        if (parsed.omrCount) setOmrCount(parsed.omrCount);
        if (parsed.omrResponses) setOmrResponses(parsed.omrResponses);
        if (typeof parsed.omrKeyInput === "string") setOmrKeyInput(parsed.omrKeyInput);
      }
      const savedCards = localStorage.getItem("sarjom_flashcards_v1");
      if (savedCards) {
        const parsed = JSON.parse(savedCards);
        if (Array.isArray(parsed) && parsed.length > 0) setCards(parsed);
      }
      const savedFocus = localStorage.getItem("sarjom_focus_mins_v1");
      if (savedFocus) setFocusedTodayMins(Number(savedFocus) || 0);
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        "sarjom_omr_state_v1",
        JSON.stringify({ omrCount, omrResponses, omrKeyInput })
      );
    } catch {}
  }, [omrCount, omrResponses, omrKeyInput]);

  useEffect(() => {
    try {
      localStorage.setItem("sarjom_flashcards_v1", JSON.stringify(cards));
    } catch {}
  }, [cards]);

  // Timers
  useEffect(() => {
    if (!omrRunning) return;
    const t = setInterval(() => setOmrSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [omrRunning]);

  useEffect(() => {
    if (!mainsRunning) return;
    const t = setInterval(() => setMainsSecondsLeft((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, [mainsRunning]);

  useEffect(() => {
    if (!focusRunning) return;
    const t = setInterval(() => {
      setFocusSecLeft((s) => {
        if (s <= 1) {
          setFocusRunning(false);
          setFocusedTodayMins((prev) => {
            const next = prev + focusMins;
            try {
              localStorage.setItem("sarjom_focus_mins_v1", String(next));
            } catch {}
            return next;
          });
          return focusMins * 60;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [focusRunning, focusMins]);

  useEffect(() => {
    if (!typingRunning) return;
    const t = setInterval(() => {
      setTypingSecLeft((s) => {
        if (s <= 1) {
          setTypingRunning(false);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [typingRunning]);

  useEffect(() => {
    if (!drillRunning) return;
    const t = setInterval(() => {
      setDrillSecLeft((s) => {
        if (s <= 1) {
          setDrillRunning(false);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [drillRunning]);

  // Web Audio Brown Noise Toggle
  useEffect(() => {
    if (!noiseOn) {
      if (noiseNodeRef.current) {
        try {
          noiseNodeRef.current.disconnect();
        } catch {}
        noiseNodeRef.current = null;
      }
      return;
    }
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = audioCtxRef.current || new AudioCtx();
      audioCtxRef.current = ctx;
      if (ctx.state === "suspended") ctx.resume();

      const bufferSize = 2 * ctx.sampleRate;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let lastOut = 0.0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        output[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = output[i];
        output[i] *= 0.25;
      }

      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;
      whiteNoise.connect(ctx.destination);
      whiteNoise.start(0);
      noiseNodeRef.current = whiteNoise;
    } catch {}
  }, [noiseOn]);

  // Age Results
  const ageResults = useMemo(() => {
    return EXAM_AGE_RULES.map((rule) => {
      const age = calculateExactAge(dob, rule.cutoffIso);
      const relax =
        category === "SEBC"
          ? rule.sebcRelax
          : category === "SC_ST"
          ? rule.scStRelax
          : category === "WOMEN"
          ? rule.womenRelax
          : 0;
      const effectiveMax = rule.maxUr + relax;
      const eligible = age.years >= rule.minAge && age.exactYears <= effectiveMax;
      const tooYoung = age.years < rule.minAge;
      const attemptLabel = rule.attempts ? rule.attempts[category] : "No Attempt Cap";
      return { ...rule, age, effectiveMax, eligible, tooYoung, attemptLabel };
    });
  }, [dob, category]);

  // Score Results
  const scoreSummary = useMemo(() => {
    const preset = MARKING_PRESETS[presetIdx] ?? MARKING_PRESETS[0];
    const safeCorrect = Math.min(totalQs, Math.max(0, correctQs));
    const safeWrong = Math.min(totalQs - safeCorrect, Math.max(0, wrongQs));
    const unattempted = Math.max(0, totalQs - safeCorrect - safeWrong);
    const positiveMarks = safeCorrect * preset.rightMark;
    const negativeMarks = safeWrong * preset.wrongPenalty;
    const netScore = positiveMarks - negativeMarks;
    const maxScore = totalQs * preset.rightMark;
    const attempted = safeCorrect + safeWrong;
    const accuracy = attempted > 0 ? Math.round((safeCorrect / attempted) * 100) : 0;
    return { safeCorrect, safeWrong, unattempted, positiveMarks, negativeMarks, netScore, maxScore, accuracy };
  }, [presetIdx, totalQs, correctQs, wrongQs]);

  // HTML Response Sheet Parser
  const handleHtmlResponseUpload = (file?: File) => {
    if (!file) return;
    setKeyParseError("");
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const html = String(reader.result || "");
        const doc = new DOMParser().parseFromString(html, "text/html");
        let right = 0;
        let wrong = 0;
        let skipped = 0;

        const questionPanels = doc.querySelectorAll(".question-pnl, .questionPnlTbl, table");
        const seenBlocks = new Set<Element>();

        questionPanels.forEach((el) => {
          if (seenBlocks.has(el)) return;
          const text = el.textContent || "";
          if (!text.includes("Chosen Option")) return;
          if (el.querySelector(".question-pnl")) return;
          seenBlocks.add(el);

          const chosenMatch = text.match(/Chosen Options*:s*([1-4A-D]|--)/i);
          const chosen = chosenMatch ? chosenMatch[1].toUpperCase() : "--";

          let correctOpt = "";
          const rightCell = el.querySelector(".rightAns");
          if (rightCell) {
            const m = (rightCell.textContent || "").trim().match(/^([1-4A-D])/i);
            if (m) correctOpt = m[1].toUpperCase();
          }

          if (!correctOpt) {
            const ansMatch = text.match(/Correct Options*:s*([1-4A-D])/i);
            if (ansMatch) correctOpt = ansMatch[1].toUpperCase();
          }

          if (!correctOpt) return;
          if (chosen === "--" || !chosen) skipped++;
          else if (chosen === correctOpt) right++;
          else wrong++;
        });

        const total = right + wrong + skipped;
        if (total === 0) {
          setParsedSheet(null);
          setKeyParseError("Could not detect response blocks. Upload the saved HTML answer key page.");
          return;
        }
        setParsedSheet({ fileName: file.name, total, right, wrong, skipped });
      } catch {
        setParsedSheet(null);
        setKeyParseError("Invalid HTML file.");
      }
    };
    reader.readAsText(file);
  };

  // Photo Processing Effect
  useEffect(() => {
    if (!sourceImageUrl || !canvasRef.current) return;
    const preset = PHOTO_PRESETS.find((p) => p.id === photoPresetId) ?? PHOTO_PRESETS[0];
    const img = new window.Image();
    img.onload = () => {
      const canvas = canvasRef.current!;
      canvas.width = preset.width;
      canvas.height = preset.height;
      const ctx = canvas.getContext("2d")!;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, preset.width, preset.height);

      const isPhotoType = preset.id === "opsc-photo" || preset.id === "ssc-photo";
      const hasStrip = (stampName.trim().length > 0 || stampDate.trim().length > 0) && isPhotoType;
      const stripHeight = hasStrip ? Math.round(preset.height * 0.16) : 0;
      const drawHeight = preset.height - stripHeight;

      const baseScale =
        fitMode === "contain"
          ? Math.min(preset.width / img.width, drawHeight / img.height)
          : Math.max(preset.width / img.width, drawHeight / img.height);
      const finalScale = baseScale * zoom;
      const dw = img.width * finalScale;
      const dh = img.height * finalScale;
      const dx = (preset.width - dw) / 2 + offsetX;
      const dy = (drawHeight - dh) / 2 + offsetY;
      ctx.drawImage(img, 0, 0, img.width, img.height, dx, dy, dw, dh);

      if (hasStrip) {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, drawHeight, preset.width, stripHeight);
        ctx.strokeStyle = "#cbd5e1";
        ctx.strokeRect(0, drawHeight, preset.width, stripHeight);
        ctx.fillStyle = "#0f172a";
        ctx.font = `bold ${Math.max(10, Math.round(stripHeight * 0.34))}px sans-serif`;
        ctx.textAlign = "center";
        const line1 = stampName.trim().toUpperCase();
        const line2 = stampDate.trim();
        if (line1 && line2) {
          ctx.fillText(line1, preset.width / 2, drawHeight + stripHeight * 0.44);
          ctx.fillText(line2, preset.width / 2, drawHeight + stripHeight * 0.86);
        } else {
          ctx.fillText(line1 || line2, preset.width / 2, drawHeight + stripHeight * 0.64);
        }
      }

      let q = 0.94;
      let dataUrl = canvas.toDataURL("image/jpeg", q);
      while (Math.round((dataUrl.length * 3) / 4 / 1024) > targetKb && q > 0.2) {
        q -= 0.06;
        dataUrl = canvas.toDataURL("image/jpeg", q);
      }
      setOutputDataUrl(dataUrl);
      setOutputKb(Math.max(1, Math.round((dataUrl.length * 3) / 4 / 1024)));
    };
    img.src = sourceImageUrl;
  }, [sourceImageUrl, photoPresetId, targetKb, fitMode, zoom, offsetX, offsetY, stampName, stampDate]);

  const handleImageFile = (file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setZoom(1);
      setOffsetX(0);
      setOffsetY(0);
      setSourceImageUrl(String(reader.result));
    };
    reader.readAsDataURL(file);
  };

  // OMR Grading
  const omrStats = useMemo(() => {
    const scheme = MARKING_PRESETS[omrSchemeIdx] ?? MARKING_PRESETS[0];
    const answered = Object.keys(omrResponses).length;
    const keyMap: Record<number, string> = {};
    const tokens = omrKeyInput.toUpperCase().match(new RegExp("(\\d+\\s*[:\\-.\\s]\\s*[ABCD])|([ABCD])", "g")) || [];
    let seq = 1;
    for (const tok of tokens) {
      const m = tok.match(new RegExp("^(\\d+)\\s*[:\\-.\\s]\\s*([ABCD])$"));
      if (m) {
        keyMap[Number(m[1])] = m[2];
      } else if (/^[ABCD]$/.test(tok)) {
        keyMap[seq++] = tok;
      }
    }
    const hasKey = Object.keys(keyMap).length > 0;
    let right = 0;
    let wrong = 0;
    if (hasKey) {
      for (const [qStr, ans] of Object.entries(omrResponses)) {
        const qNum = Number(qStr);
        if (keyMap[qNum]) {
          if (keyMap[qNum] === ans) right++;
          else wrong++;
        }
      }
    }
    const net = right * scheme.rightMark - wrong * scheme.wrongPenalty;
    return { answered, hasKey, keyMap, right, wrong, net };
  }, [omrResponses, omrKeyInput, omrSchemeIdx]);

  // Mains Writing Stats
  const mainsStats = useMemo(() => {
    const trimmed = mainsText.trim();
    const words = trimmed ? trimmed.split(/s+/).length : 0;
    const chars = mainsText.length;
    const elapsedSec = Math.max(1, mainsDurationMin * 60 - mainsSecondsLeft);
    const wpm = words > 0 ? Math.round((words / elapsedSec) * 60) : 0;
    const pct = Math.min(100, Math.round((words / mainsTargetWords) * 100));
    return { words, chars, wpm, pct };
  }, [mainsText, mainsDurationMin, mainsSecondsLeft, mainsTargetWords]);

  // Typing Stats
  const typingStats = useMemo(() => {
    const target = TYPING_PASSAGES[passageIdx] ?? TYPING_PASSAGES[0];
    const elapsedMin = Math.max(1 / 60, (60 - typingSecLeft) / 60);
    let correctChars = 0;
    let errors = 0;
    for (let i = 0; i < typedText.length; i++) {
      if (typedText[i] === target[i]) correctChars++;
      else errors++;
    }
    const grossWpm = Math.round(typedText.length / 5 / elapsedMin);
    const netWpm = Math.max(0, Math.round((typedText.length / 5 - errors) / elapsedMin));
    const accuracy = typedText.length > 0 ? Math.round((correctChars / typedText.length) * 100) : 100;
    return { target, grossWpm, netWpm, accuracy, errors };
  }, [passageIdx, typedText, typingSecLeft]);

  // Planner Summary
  const plannerSummary = useMemo(() => {
    const now = new Date();
    const target = new Date(examDate + "T00:00:00");
    const diffMs = target.getTime() - now.getTime();
    const daysLeft = Math.max(1, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
    const totalHours = daysLeft * dailyHours;
    return {
      daysLeft,
      totalHours,
      syllabusDays: Math.max(1, Math.round(daysLeft * 0.5)),
      pyqDays: Math.max(1, Math.round(daysLeft * 0.3)),
      mockDays: Math.max(1, daysLeft - Math.round(daysLeft * 0.5) - Math.round(daysLeft * 0.3)),
      coreHrs: (dailyHours * 0.55).toFixed(1),
      pyqHrs: (dailyHours * 0.3).toFixed(1),
      revHrs: (dailyHours * 0.15).toFixed(1),
    };
  }, [examDate, dailyHours]);

  const TABS: Array<{ id: ToolTab; label: string; icon: React.ReactNode }> = [
    { id: "age", label: "Age Eligibility", icon: <CalendarCheck className="h-3.5 w-3.5" /> },
    { id: "score", label: "Score Calc", icon: <Calculator className="h-3.5 w-3.5" /> },
    { id: "keyparser", label: "Answer Key HTML", icon: <FileSpreadsheet className="h-3.5 w-3.5" /> },
    { id: "photo", label: "Photo & Sign Studio", icon: <ImageIcon className="h-3.5 w-3.5" /> },
    { id: "omr", label: "Digital OMR", icon: <Grid className="h-3.5 w-3.5" /> },
    { id: "mains", label: "Mains Pad", icon: <PenTool className="h-3.5 w-3.5" /> },
    { id: "flashcards", label: "Active Recall Cards", icon: <Layers className="h-3.5 w-3.5" /> },
    { id: "focus", label: "Focus Pomodoro", icon: <Timer className="h-3.5 w-3.5" /> },
    { id: "typing", label: "Typing Test (35 WPM)", icon: <Keyboard className="h-3.5 w-3.5" /> },
    { id: "mathdrill", label: "Quant Speed Drill", icon: <Zap className="h-3.5 w-3.5" /> },
    { id: "dv", label: "DV Checklist", icon: <ClipboardCheck className="h-3.5 w-3.5" /> },
    { id: "planner", label: "Study Planner", icon: <Clock className="h-3.5 w-3.5" /> },
  ];

  const keyScheme = MARKING_PRESETS[keySchemeIdx] ?? MARKING_PRESETS[0];
  const currentCard = cards[cardIdx % Math.max(1, cards.length)];
  const dvItems = DV_PROFILES[dvProfileKey] ?? [];
  const dvDoneCount = dvItems.filter((item) => dvChecked[`${dvProfileKey}::${item}`]).length;

  return (
    <main className="w-full max-w-none px-0 py-3 sm:py-4">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
        <div>
          <span className="sarjom-kicker-sm">ASPIRANT UTILITIES</span>
          <h1 className="mt-1 text-2xl font-black tracking-tight text-text-primary sm:text-3xl">
            Exam Calculators &amp; Prep Studio
          </h1>
        </div>
        <Link
          href="/exams"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#c5dfcc] bg-[#f4faf5] px-4 py-1.5 font-mono text-xs font-extrabold text-[#176b3c] transition hover:bg-[#176b3c] hover:text-white dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
        >
          <span>Browse All Exams</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* 12-Tool Compact Pill Grid */}
      <div className="mt-5 flex flex-wrap gap-2">
        {TABS.map((t) => {
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => switchTab(t.id)}
              className={`group inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-extrabold transition-colors duration-200 ${
                active
                  ? "border-[#176b3c] bg-[#176b3c] text-white shadow-sm"
                  : "border-border bg-surface text-text-primary hover:border-[#176b3c]"
              }`}
            >
              {t.icon}
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: AGE ELIGIBILITY */}
      {activeTab === "age" && (
        <section data-admin-static-card="true" className="mt-6 rounded-3xl border border-border bg-surface p-5 shadow-sm sm:p-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block font-mono text-xs font-extrabold uppercase tracking-wider text-text-secondary">
                Date of Birth
              </label>
              <input
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm font-bold text-text-primary focus:border-[#176b3c] focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-mono text-xs font-extrabold uppercase tracking-wider text-text-secondary">
                Reservation Category
              </label>
              <div className="mt-1.5 grid grid-cols-4 gap-1.5">
                {(Object.keys(CATEGORY_LABELS) as CategoryType[]).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`rounded-xl border py-2.5 text-xs font-extrabold transition ${
                      category === cat
                        ? "border-[#176b3c] bg-[#176b3c] text-white"
                        : "border-border bg-background text-text-primary hover:border-[#176b3c]/50"
                    }`}
                  >
                    {CATEGORY_LABELS[cat]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-2.5 md:grid-cols-2">
            {ageResults.map((r) => (
              <div
                key={r.id}
                data-admin-static-card="true" className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-background p-4"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-extrabold text-[#176b3c] dark:text-emerald-300">
                      {r.board}
                    </span>
                    <span className="rounded bg-slate-200/70 px-2 py-0.5 font-mono text-[10px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      {r.attemptLabel}
                    </span>
                    <span className="font-mono text-[11px] text-text-secondary">
                      {r.minAge}–{r.effectiveMax} yrs ({r.cutoffDateLabel})
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-sm font-extrabold text-text-primary">{r.name}</h3>
                  <p className="mt-0.5 font-mono text-xs text-text-secondary">
                    Your Age: {r.age.years}y {r.age.months}m {r.age.days}d
                  </p>
                </div>

                {r.eligible ? (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-500/15 px-3 py-1 font-mono text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Eligible
                  </span>
                ) : (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-rose-500/15 px-3 py-1 font-mono text-xs font-extrabold text-rose-700 dark:text-rose-300">
                    {r.tooYoung ? <AlertCircle className="h-3.5 w-3.5" /> : <XCircle className="h-3.5 w-3.5" />}
                    {r.tooYoung ? "Underage" : "Over Age"}
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* TAB 2: SCORE & NEGATIVE CALCULATOR */}
      {activeTab === "score" && (
        <section data-admin-static-card="true" className="mt-6 rounded-3xl border border-border bg-surface p-5 shadow-sm sm:p-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
            <div className="md:col-span-2">
              <label className="block font-mono text-xs font-extrabold uppercase tracking-wider text-text-secondary">
                Marking Scheme
              </label>
              <select
                value={presetIdx}
                onChange={(e) => setPresetIdx(Number(e.target.value))}
                className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm font-bold text-text-primary focus:border-[#176b3c] focus:outline-none"
              >
                {MARKING_PRESETS.map((p, i) => (
                  <option key={p.label} value={i}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-mono text-xs font-extrabold uppercase tracking-wider text-text-secondary">
                Total Questions
              </label>
              <input
                type="number"
                min={10}
                max={300}
                value={totalQs}
                onChange={(e) => setTotalQs(Math.max(1, Number(e.target.value)))}
                className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm font-bold text-text-primary"
              />
            </div>
            <div className="flex items-end">
              <button
                type="button"
                onClick={() => {
                  setTotalQs(100);
                  setCorrectQs(72);
                  setWrongQs(16);
                }}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-border bg-background py-2.5 text-xs font-extrabold text-text-primary hover:border-[#176b3c]"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Reset
              </button>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div data-admin-static-card="true" className="rounded-2xl border border-border bg-background p-4">
              <div className="flex justify-between text-xs font-extrabold">
                <span className="text-emerald-700 dark:text-emerald-400">Correct Answers</span>
                <span className="font-mono text-sm">{scoreSummary.safeCorrect}</span>
              </div>
              <input
                type="range"
                min={0}
                max={totalQs}
                value={scoreSummary.safeCorrect}
                onChange={(e) => setCorrectQs(Number(e.target.value))}
                className="mt-2 w-full accent-[#176b3c]"
              />
            </div>

            <div data-admin-static-card="true" className="rounded-2xl border border-border bg-background p-4">
              <div className="flex justify-between text-xs font-extrabold">
                <span className="text-rose-600 dark:text-rose-400">Wrong Answers</span>
                <span className="font-mono text-sm">{scoreSummary.safeWrong}</span>
              </div>
              <input
                type="range"
                min={0}
                max={totalQs - scoreSummary.safeCorrect}
                value={scoreSummary.safeWrong}
                onChange={(e) => setWrongQs(Number(e.target.value))}
                className="mt-2 w-full accent-rose-600"
              />
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div data-admin-static-card="true" className="rounded-2xl border border-[#c5dfcc] bg-[#f4faf5] p-4 dark:border-emerald-900 dark:bg-emerald-950/40">
              <span className="font-mono text-[11px] font-bold text-text-secondary">NET SCORE</span>
              <p className="mt-1 font-mono text-2xl font-black text-[#176b3c] dark:text-emerald-300">
                {scoreSummary.netScore.toFixed(2)} <span className="text-xs font-semibold">/ {scoreSummary.maxScore}</span>
              </p>
            </div>
            <div data-admin-static-card="true" className="rounded-2xl border border-border bg-background p-4">
              <span className="font-mono text-[11px] font-bold text-text-secondary">POSITIVE MARKS</span>
              <p className="mt-1 font-mono text-2xl font-black text-text-primary">+{scoreSummary.positiveMarks.toFixed(2)}</p>
            </div>
            <div data-admin-static-card="true" className="rounded-2xl border border-border bg-background p-4">
              <span className="font-mono text-[11px] font-bold text-text-secondary">NEGATIVE DEDUCTED</span>
              <p className="mt-1 font-mono text-2xl font-black text-rose-600">-{scoreSummary.negativeMarks.toFixed(2)}</p>
            </div>
            <div data-admin-static-card="true" className="rounded-2xl border border-border bg-background p-4">
              <span className="font-mono text-[11px] font-bold text-text-secondary">ACCURACY</span>
              <p className="mt-1 font-mono text-2xl font-black text-text-primary">{scoreSummary.accuracy}%</p>
            </div>
          </div>
        </section>
      )}

      {/* TAB 3: ANSWER KEY HTML PARSER */}
      {activeTab === "keyparser" && (
        <section data-admin-static-card="true" className="mt-6 rounded-3xl border border-border bg-surface p-5 shadow-sm sm:p-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div>
              <label className="block font-mono text-xs font-extrabold uppercase tracking-wider text-text-secondary">
                1. Marking Scheme
              </label>
              <select
                value={keySchemeIdx}
                onChange={(e) => setKeySchemeIdx(Number(e.target.value))}
                className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm font-bold text-text-primary"
              >
                {MARKING_PRESETS.map((p, i) => (
                  <option key={p.label} value={i}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block font-mono text-xs font-extrabold uppercase tracking-wider text-text-secondary">
                2. Upload Saved Response Sheet (.HTML)
              </label>
              <input
                ref={htmlInputRef}
                type="file"
                accept=".html,.htm"
                onChange={(e) => handleHtmlResponseUpload(e.target.files?.[0])}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => htmlInputRef.current?.click()}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  handleHtmlResponseUpload(e.dataTransfer.files?.[0]);
                }}
                className="mt-1.5 flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[#176b3c]/50 bg-background py-2.5 text-xs font-extrabold text-text-primary transition hover:border-[#176b3c]"
              >
                <UploadCloud className="h-4 w-4 text-[#176b3c]" />
                <span>{parsedSheet ? parsedSheet.fileName : "Drop OSSC / SSC / RRB Answer Key HTML File"}</span>
              </button>
            </div>
          </div>

          {keyParseError && (
            <p className="mt-4 rounded-xl bg-rose-500/10 px-4 py-2.5 font-mono text-xs font-bold text-rose-700 dark:text-rose-300">
              {keyParseError}
            </p>
          )}

          {parsedSheet && (
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
              <div data-admin-static-card="true" className="rounded-2xl border border-[#c5dfcc] bg-[#f4faf5] p-4 dark:border-emerald-900 dark:bg-emerald-950/40">
                <span className="font-mono text-[11px] font-bold text-text-secondary">NET SCORE</span>
                <p className="mt-1 font-mono text-2xl font-black text-[#176b3c] dark:text-emerald-300">
                  {(parsedSheet.right * keyScheme.rightMark - parsedSheet.wrong * keyScheme.wrongPenalty).toFixed(2)}
                </p>
              </div>
              <div data-admin-static-card="true" className="rounded-2xl border border-border bg-background p-4">
                <span className="font-mono text-[11px] font-bold text-text-secondary">TOTAL QS</span>
                <p className="mt-1 font-mono text-2xl font-black text-text-primary">{parsedSheet.total}</p>
              </div>
              <div data-admin-static-card="true" className="rounded-2xl border border-border bg-background p-4">
                <span className="font-mono text-[11px] font-bold text-text-secondary">CORRECT</span>
                <p className="mt-1 font-mono text-2xl font-black text-emerald-700 dark:text-emerald-400">{parsedSheet.right}</p>
              </div>
              <div data-admin-static-card="true" className="rounded-2xl border border-border bg-background p-4">
                <span className="font-mono text-[11px] font-bold text-text-secondary">WRONG</span>
                <p className="mt-1 font-mono text-2xl font-black text-rose-600">{parsedSheet.wrong}</p>
              </div>
              <div data-admin-static-card="true" className="rounded-2xl border border-border bg-background p-4">
                <span className="font-mono text-[11px] font-bold text-text-secondary">UNATTEMPTED</span>
                <p className="mt-1 font-mono text-2xl font-black text-text-secondary">{parsedSheet.skipped}</p>
              </div>
            </div>
          )}
        </section>
      )}

      {/* TAB 4: PHOTO & SIGNATURE STUDIO */}
      {activeTab === "photo" && (
        <section data-admin-static-card="true" className="mt-6 rounded-3xl border border-border bg-surface p-5 shadow-sm sm:p-6">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="space-y-4">
              <div>
                <label className="block font-mono text-xs font-extrabold uppercase tracking-wider text-text-secondary">
                  1. Official Preset
                </label>
                <select
                  value={photoPresetId}
                  onChange={(e) => {
                    const next = PHOTO_PRESETS.find((p) => p.id === e.target.value) ?? PHOTO_PRESETS[0];
                    setPhotoPresetId(next.id);
                    setTargetKb(next.defaultKb);
                    setFitMode(next.defaultFit);
                    setZoom(1);
                    setOffsetX(0);
                    setOffsetY(0);
                  }}
                  className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm font-bold text-text-primary"
                >
                  {PHOTO_PRESETS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-mono text-[11px] font-extrabold uppercase text-text-secondary">
                    Max Size ({targetKb} KB)
                  </label>
                  <input
                    type="range"
                    min={10}
                    max={100}
                    value={targetKb}
                    onChange={(e) => setTargetKb(Number(e.target.value))}
                    className="mt-2.5 w-full accent-[#176b3c]"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[11px] font-extrabold uppercase text-text-secondary">
                    Framing
                  </label>
                  <div className="mt-1 grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => setFitMode("cover")}
                      className={`rounded-xl border py-1.5 text-xs font-extrabold ${
                        fitMode === "cover" ? "border-[#176b3c] bg-[#176b3c] text-white" : "border-border bg-background text-text-primary"
                      }`}
                    >
                      Fill Frame
                    </button>
                    <button
                      type="button"
                      onClick={() => setFitMode("contain")}
                      className={`rounded-xl border py-1.5 text-xs font-extrabold ${
                        fitMode === "contain" ? "border-[#176b3c] bg-[#176b3c] text-white" : "border-border bg-background text-text-primary"
                      }`}
                    >
                      Full Fit
                    </button>
                  </div>
                </div>
              </div>

              {sourceImageUrl && (
                <div data-admin-static-card="true" className="grid grid-cols-3 gap-2.5 rounded-2xl border border-border bg-background p-3">
                  <div>
                    <label className="block font-mono text-[10px] font-bold text-text-secondary">
                      Zoom ({zoom.toFixed(1)}x)
                    </label>
                    <input
                      type="range"
                      min={0.6}
                      max={2.2}
                      step={0.1}
                      value={zoom}
                      onChange={(e) => setZoom(Number(e.target.value))}
                      className="mt-1.5 w-full accent-[#176b3c]"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] font-bold text-text-secondary">
                      Move X ({offsetX})
                    </label>
                    <input
                      type="range"
                      min={-120}
                      max={120}
                      value={offsetX}
                      onChange={(e) => setOffsetX(Number(e.target.value))}
                      className="mt-1.5 w-full accent-[#176b3c]"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] font-bold text-text-secondary">
                      Move Y ({offsetY})
                    </label>
                    <input
                      type="range"
                      min={-120}
                      max={120}
                      value={offsetY}
                      onChange={(e) => setOffsetY(Number(e.target.value))}
                      className="mt-1.5 w-full accent-[#176b3c]"
                    />
                  </div>
                </div>
              )}

              <div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageFile(e.target.files?.[0])}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    handleImageFile(e.dataTransfer.files?.[0]);
                  }}
                  className="flex w-full flex-col items-center justify-center gap-1.5 rounded-2xl border-2 border-dashed border-[#176b3c]/50 bg-background py-4 text-center transition hover:border-[#176b3c]"
                >
                  <UploadCloud className="h-5 w-5 text-[#176b3c]" />
                  <span className="text-xs font-extrabold text-text-primary">
                    Click or Drop JPG / PNG File
                  </span>
                </button>
              </div>

              {(photoPresetId === "opsc-photo" || photoPresetId === "ssc-photo") && (
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block font-mono text-[11px] font-bold text-text-secondary">
                      Name Stamp (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. KANHU HEMBRAM"
                      value={stampName}
                      onChange={(e) => setStampName(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-border bg-background px-3 py-2 text-xs font-bold text-text-primary"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[11px] font-bold text-text-secondary">
                      Date Stamp (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 04-12-2026"
                      value={stampDate}
                      onChange={(e) => setStampDate(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-border bg-background px-3 py-2 text-xs font-bold text-text-primary"
                    />
                  </div>
                </div>
              )}
            </div>

            <div data-admin-static-card="true" className="flex flex-col items-center justify-center rounded-2xl border border-border bg-background p-5 text-center">
              <canvas ref={canvasRef} className="hidden" />
              {outputDataUrl ? (
                <>
                  <img
                    src={outputDataUrl}
                    alt="Formatted exam upload preview"
                    className="max-h-52 rounded-lg border border-border bg-white shadow-sm"
                   decoding="async" loading="lazy"/>
                  <p className="mt-2 font-mono text-xs font-extrabold text-[#176b3c] dark:text-emerald-300">
                    Ready: {outputKb} KB · JPEG
                  </p>
                  <a
                    href={outputDataUrl}
                    download={`sarjom-${photoPresetId}.jpg`}
                    className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#176b3c] px-5 py-2 text-xs font-extrabold text-white transition hover:bg-[#125630]"
                  >
                    <Download className="h-3.5 w-3.5" /> Download Ready JPG
                  </a>
                </>
              ) : (
                <p className="text-xs font-semibold text-text-secondary">
                  Select an image to preview exact dimensions &amp; size.
                </p>
              )}
            </div>
          </div>
        </section>
      )}

      {/* TAB 5: DIGITAL OMR SHEET */}
      {activeTab === "omr" && (
        <section data-admin-static-card="true" className="mt-6 rounded-3xl border border-border bg-surface p-5 shadow-sm sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
            <div className="flex flex-wrap items-center gap-2">
              {[50, 100, 150].map((cnt) => (
                <button
                  key={cnt}
                  type="button"
                  onClick={() => {
                    setOmrCount(cnt);
                    setOmrResponses({});
                  }}
                  className={`rounded-xl border px-3 py-1.5 font-mono text-xs font-extrabold ${
                    omrCount === cnt ? "border-[#176b3c] bg-[#176b3c] text-white" : "border-border bg-background text-text-primary"
                  }`}
                >
                  {cnt} Qs
                </button>
              ))}
              <select
                value={omrSchemeIdx}
                onChange={(e) => setOmrSchemeIdx(Number(e.target.value))}
                className="rounded-xl border border-border bg-background px-2.5 py-1.5 font-mono text-xs font-bold text-text-primary"
              >
                <option value={0}>+1 / -0.25</option>
                <option value={1}>+2 / -0.66</option>
                <option value={3}>+2 / -0.50</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <span className="rounded-xl bg-background px-3 py-1.5 font-mono text-xs font-extrabold text-text-primary">
                {Math.floor(omrSeconds / 60)
                  .toString()
                  .padStart(2, "0")}
                :{(omrSeconds % 60).toString().padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => setOmrRunning((r) => !r)}
                className="inline-flex items-center gap-1 rounded-xl bg-[#176b3c] px-3 py-1.5 text-xs font-extrabold text-white"
              >
                {omrRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                <span>{omrRunning ? "Pause" : "Start Timer"}</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1 rounded-xl border border-border bg-background px-3 py-1.5 text-xs font-extrabold text-text-primary hover:border-[#176b3c]"
              >
                <Printer className="h-3.5 w-3.5" /> Print
              </button>
              <button
                type="button"
                onClick={() => {
                  setOmrResponses({});
                  setOmrSeconds(0);
                  setOmrRunning(false);
                }}
                className="rounded-xl border border-border bg-background px-3 py-1.5 text-xs font-extrabold text-text-primary"
              >
                Clear
              </button>
            </div>
          </div>

          <div className="mt-4 grid max-h-80 grid-cols-1 gap-2 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: omrCount }, (_, i) => i + 1).map((qNum) => {
              const userAns = omrResponses[qNum];
              const correctAns = omrStats.hasKey ? omrStats.keyMap[qNum] : undefined;
              return (
                <div
                  key={qNum}
                  className="flex items-center justify-between rounded-xl border border-border bg-background px-3 py-1.5"
                >
                  <span className="w-8 font-mono text-xs font-extrabold text-text-secondary">
                    {qNum.toString().padStart(2, "0")}
                  </span>
                  <div className="flex gap-1.5">
                    {["A", "B", "C", "D"].map((opt) => {
                      const selected = userAns === opt;
                      const isCorrectKey = correctAns === opt;
                      let bubbleClass = "border border-slate-300 bg-surface text-text-primary hover:border-[#176b3c]";
                      if (selected && correctAns) {
                        bubbleClass =
                          opt === correctAns
                            ? "bg-emerald-600 text-white"
                            : "bg-rose-600 text-white";
                      } else if (!selected && isCorrectKey && userAns) {
                        bubbleClass = "border-2 border-emerald-600 bg-emerald-500/15 text-emerald-700";
                      } else if (selected) {
                        bubbleClass = "bg-[#176b3c] text-white";
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            setOmrResponses((prev) => {
                              const next = { ...prev };
                              if (next[qNum] === opt) delete next[qNum];
                              else next[qNum] = opt;
                              return next;
                            })
                          }
                          className={`h-6 w-6 rounded-full font-mono text-[11px] font-extrabold transition ${bubbleClass}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 border-t border-border pt-4 md:grid-cols-3">
            <div className="md:col-span-2">
              <label className="block font-mono text-[11px] font-extrabold uppercase text-text-secondary">
                Answer Key (e.g. 1:A 2:C 3:B or A C B D...)
              </label>
              <input
                type="text"
                value={omrKeyInput}
                onChange={(e) => setOmrKeyInput(e.target.value)}
                placeholder="1:A, 2:B, 3:D, 4:C..."
                className="mt-1 w-full rounded-xl border border-border bg-background px-3.5 py-2 font-mono text-xs font-bold text-text-primary"
              />
            </div>
            <div data-admin-static-card="true" className="flex items-center justify-between rounded-2xl border border-[#c5dfcc] bg-[#f4faf5] px-4 py-2.5 dark:border-emerald-900 dark:bg-emerald-950/40">
              <div>
                <span className="font-mono text-[10px] font-bold text-text-secondary">
                  MARKED: {omrStats.answered}/{omrCount}
                </span>
                <p className="font-mono text-sm font-black text-[#176b3c] dark:text-emerald-300">
                  {omrStats.hasKey
                    ? `${omrStats.right}R · ${omrStats.wrong}W · Net ${omrStats.net.toFixed(2)}`
                    : "Enter key to score"}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* TAB 6: MAINS WRITING PAD */}
      {activeTab === "mains" && (
        <section data-admin-static-card="true" className="mt-6 rounded-3xl border border-border bg-surface p-5 shadow-sm sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
            <div className="flex flex-wrap items-center gap-2">
              {[
                { words: 150, mins: 7 },
                { words: 250, mins: 11 },
                { words: 500, mins: 20 },
              ].map((preset) => (
                <button
                  key={preset.words}
                  type="button"
                  onClick={() => {
                    setMainsTargetWords(preset.words);
                    setMainsDurationMin(preset.mins);
                    setMainsSecondsLeft(preset.mins * 60);
                    setMainsRunning(false);
                  }}
                  className={`rounded-xl border px-3 py-1.5 font-mono text-xs font-extrabold ${
                    mainsTargetWords === preset.words
                      ? "border-[#176b3c] bg-[#176b3c] text-white"
                      : "border-border bg-background text-text-primary"
                  }`}
                >
                  {preset.words} Words · {preset.mins}m
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <span
                className={`rounded-xl px-3 py-1.5 font-mono text-xs font-extrabold ${
                  mainsSecondsLeft <= 60 ? "bg-rose-500/15 text-rose-600" : "bg-background text-text-primary"
                }`}
              >
                {Math.floor(mainsSecondsLeft / 60)
                  .toString()
                  .padStart(2, "0")}
                :{(mainsSecondsLeft % 60).toString().padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => setMainsRunning((r) => !r)}
                className="inline-flex items-center gap-1 rounded-xl bg-[#176b3c] px-3 py-1.5 text-xs font-extrabold text-white"
              >
                {mainsRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                <span>{mainsRunning ? "Pause" : "Start"}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMainsText("");
                  setMainsSecondsLeft(mainsDurationMin * 60);
                  setMainsRunning(false);
                }}
                className="rounded-xl border border-border bg-background px-3 py-1.5 text-xs font-extrabold text-text-primary"
              >
                Reset
              </button>
            </div>
          </div>

          <input
            type="text"
            value={mainsQuestion}
            onChange={(e) => setMainsQuestion(e.target.value)}
            placeholder="Paste Mains Question Prompt (Optional)..."
            className="mt-4 w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm font-bold text-text-primary"
          />

          <textarea
            rows={8}
            value={mainsText}
            onChange={(e) => {
              if (!mainsRunning && mainsText.length === 0 && e.target.value.length > 0) {
                setMainsRunning(true);
              }
              setMainsText(e.target.value);
            }}
            placeholder="Write structured answer (Introduction · Body · Conclusion)..."
            className="mt-3 w-full rounded-2xl border border-border bg-background p-4 text-sm leading-relaxed text-text-primary focus:border-[#176b3c] focus:outline-none"
          />

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-4 font-mono text-xs font-extrabold">
              <span className="text-[#176b3c] dark:text-emerald-300">
                Words: {mainsStats.words} / {mainsTargetWords} ({mainsStats.pct}%)
              </span>
              <span className="text-text-secondary">Chars: {mainsStats.chars}</span>
              <span className="text-text-secondary">Speed: {mainsStats.wpm} WPM</span>
            </div>
            <div className="h-2 w-48 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div className="h-full bg-[#176b3c] transition-all" style={{ width: `${mainsStats.pct}%` }} />
            </div>
          </div>
        </section>
      )}

      {/* TAB 7: ACTIVE RECALL FLASHCARDS (ANKI STYLE) */}
      {activeTab === "flashcards" && (
        <section data-admin-static-card="true" className="mt-6 rounded-3xl border border-border bg-surface p-5 shadow-sm sm:p-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
            <div data-admin-static-card="true" className="flex flex-col justify-between rounded-2xl border border-[#c5dfcc] bg-[#f4faf5] p-6 dark:border-emerald-900 dark:bg-emerald-950/30 lg:col-span-3">
              <div className="flex items-center justify-between font-mono text-xs font-bold text-text-secondary">
                <span>
                  CARD {(cardIdx % Math.max(1, cards.length)) + 1} OF {cards.length}
                </span>
                <span>BOX {currentCard?.box ?? 1}</span>
              </div>

              <button
                type="button"
                onClick={() => setCardFlipped((f) => !f)}
                className="my-6 flex min-h-[150px] w-full flex-col items-center justify-center rounded-2xl border border-border bg-surface p-6 text-center shadow-xs"
              >
                <span className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#176b3c]">
                  {cardFlipped ? "ANSWER" : "PROMPT · CLICK TO FLIP"}
                </span>
                <p className="mt-2 text-base font-extrabold text-text-primary sm:text-lg">
                  {currentCard ? (cardFlipped ? currentCard.back : currentCard.front) : "No cards yet"}
                </p>
              </button>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex gap-2">
                  {[
                    { label: "Again", delta: 0, cls: "bg-rose-600 text-white" },
                    { label: "Good", delta: 1, cls: "bg-[#176b3c] text-white" },
                    { label: "Easy", delta: 2, cls: "bg-emerald-700 text-white" },
                  ].map((btn) => (
                    <button
                      key={btn.label}
                      type="button"
                      onClick={() => {
                        if (!currentCard) return;
                        setCards((prev) =>
                          prev.map((c, idx) =>
                            idx === cardIdx % prev.length ? { ...c, box: Math.min(5, c.box + btn.delta) } : c
                          )
                        );
                        setCardFlipped(false);
                        setCardIdx((i) => (i + 1) % Math.max(1, cards.length));
                      }}
                      className={`rounded-xl px-4 py-2 text-xs font-extrabold ${btn.cls}`}
                    >
                      {btn.label}
                    </button>
                  ))}
                </div>
                {currentCard && cards.length > 1 && (
                  <button
                    type="button"
                    onClick={() => {
                      setCards((prev) => prev.filter((_, i) => i !== cardIdx % prev.length));
                      setCardFlipped(false);
                    }}
                    className="inline-flex items-center gap-1 rounded-xl border border-border bg-surface px-3 py-2 text-xs font-bold text-rose-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Delete
                  </button>
                )}
              </div>
            </div>

            <div data-admin-static-card="true" className="space-y-3 rounded-2xl border border-border bg-background p-5 lg:col-span-2">
              <h3 className="font-mono text-xs font-extrabold uppercase text-text-secondary">Add New Recall Card</h3>
              <input
                type="text"
                placeholder="Front (Question / Article / Fact)"
                value={newFront}
                onChange={(e) => setNewFront(e.target.value)}
                className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-xs font-bold text-text-primary"
              />
              <textarea
                rows={3}
                placeholder="Back (Answer / Key Points)"
                value={newBack}
                onChange={(e) => setNewBack(e.target.value)}
                className="w-full rounded-xl border border-border bg-surface p-3 text-xs font-bold text-text-primary"
              />
              <button
                type="button"
                onClick={() => {
                  if (!newFront.trim() || !newBack.trim()) return;
                  setCards((prev) => [...prev, { id: "fc-" + Date.now(), front: newFront.trim(), back: newBack.trim(), box: 1 }]);
                  setNewFront("");
                  setNewBack("");
                }}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#176b3c] py-2.5 text-xs font-extrabold text-white"
              >
                <Plus className="h-4 w-4" /> Save Card to Deck
              </button>
            </div>
          </div>
        </section>
      )}

      {/* TAB 8: DEEP-FOCUS POMODORO + BROWN NOISE */}
      {activeTab === "focus" && (
        <section data-admin-static-card="true" className="mt-6 rounded-3xl border border-border bg-surface p-5 shadow-sm sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
            <div className="flex flex-wrap gap-2">
              {[25, 50, 90].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    setFocusMins(m);
                    setFocusSecLeft(m * 60);
                    setFocusRunning(false);
                  }}
                  className={`rounded-xl border px-3.5 py-1.5 font-mono text-xs font-extrabold ${
                    focusMins === m ? "border-[#176b3c] bg-[#176b3c] text-white" : "border-border bg-background text-text-primary"
                  }`}
                >
                  {m} Min Session
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setNoiseOn((n) => !n)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-1.5 text-xs font-extrabold ${
                noiseOn
                  ? "border-[#176b3c] bg-[#176b3c] text-white"
                  : "border-border bg-background text-text-primary"
              }`}
            >
              {noiseOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
              <span>{noiseOn ? "Brown Noise On" : "Brown Noise Off"}</span>
            </button>
          </div>

          <div data-admin-static-card="true" className="mt-6 flex flex-col items-center justify-center rounded-2xl border border-border bg-background p-8 text-center">
            <input
              type="text"
              value={focusSubject}
              onChange={(e) => setFocusSubject(e.target.value)}
              className="rounded-full border border-border bg-surface px-4 py-1 text-center font-mono text-xs font-extrabold text-[#176b3c]"
            />
            <p className="mt-4 font-mono text-5xl font-black tracking-tight text-text-primary sm:text-6xl">
              {Math.floor(focusSecLeft / 60)
                .toString()
                .padStart(2, "0")}
              :{(focusSecLeft % 60).toString().padStart(2, "0")}
            </p>
            <div className="mt-5 flex gap-3">
              <button
                type="button"
                onClick={() => setFocusRunning((r) => !r)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#176b3c] px-6 py-2.5 text-xs font-extrabold text-white"
              >
                {focusRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                <span>{focusRunning ? "Pause" : "Start Focus"}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setFocusRunning(false);
                  setFocusSecLeft(focusMins * 60);
                }}
                className="rounded-full border border-border bg-surface px-5 py-2.5 text-xs font-extrabold text-text-primary"
              >
                Reset
              </button>
            </div>
            <p className="mt-4 font-mono text-xs font-bold text-text-secondary">
              Today&apos;s Completed Focus: {focusedTodayMins} mins ({(focusedTodayMins / 60).toFixed(1)} hrs)
            </p>
          </div>
        </section>
      )}

      {/* TAB 9: TYPING SPEED TEST (35 WPM) */}
      {activeTab === "typing" && (
        <section data-admin-static-card="true" className="mt-6 rounded-3xl border border-border bg-surface p-5 shadow-sm sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
            <div className="flex gap-2">
              {TYPING_PASSAGES.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setPassageIdx(idx);
                    setTypedText("");
                    setTypingSecLeft(60);
                    setTypingRunning(false);
                  }}
                  className={`rounded-xl border px-3 py-1.5 font-mono text-xs font-extrabold ${
                    passageIdx === idx ? "border-[#176b3c] bg-[#176b3c] text-white" : "border-border bg-background text-text-primary"
                  }`}
                >
                  Passage {idx + 1}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 font-mono text-xs font-extrabold">
              <span className="rounded-xl bg-background px-3 py-1.5 text-text-primary">{typingSecLeft}s</span>
              <span className="text-[#176b3c]">Net WPM: {typingStats.netWpm}</span>
              <span className="text-text-secondary">Accuracy: {typingStats.accuracy}%</span>
              <button
                type="button"
                onClick={() => {
                  setTypedText("");
                  setTypingSecLeft(60);
                  setTypingRunning(false);
                }}
                className="rounded-xl border border-border bg-background px-3 py-1.5 text-text-primary"
              >
                Reset
              </button>
            </div>
          </div>

          <div data-admin-static-card="true" className="mt-4 rounded-2xl border border-border bg-background p-4 font-mono text-sm leading-relaxed">
            {typingStats.target.split("").map((ch, idx) => {
              let cls = "text-text-secondary";
              if (idx < typedText.length) {
                cls = typedText[idx] === ch ? "text-emerald-700 dark:text-emerald-400" : "bg-rose-500/20 text-rose-600";
              }
              return (
                <span key={idx} className={cls}>
                  {ch}
                </span>
              );
            })}
          </div>

          <textarea
            rows={4}
            disabled={typingSecLeft === 0}
            value={typedText}
            onChange={(e) => {
              if (!typingRunning && typedText.length === 0 && e.target.value.length > 0) {
                setTypingRunning(true);
              }
              setTypedText(e.target.value);
            }}
            placeholder="Start typing the passage above (60-second timer starts automatically)..."
            className="mt-3 w-full rounded-2xl border border-border bg-background p-4 font-mono text-sm text-text-primary focus:border-[#176b3c] focus:outline-none"
          />
        </section>
      )}

      {/* TAB 10: QUANT SPEED DRILL */}
      {activeTab === "mathdrill" && (
        <section data-admin-static-card="true" className="mt-6 rounded-3xl border border-border bg-surface p-5 shadow-sm sm:p-6">
          <div data-admin-static-card="true" className="flex flex-col items-center justify-center rounded-2xl border border-border bg-background p-8 text-center">
            <div className="flex items-center gap-4 font-mono text-xs font-extrabold">
              <span className="rounded-xl bg-surface px-3 py-1.5 text-text-primary">Time: {drillSecLeft}s</span>
              <span className="rounded-xl bg-emerald-500/15 px-3 py-1.5 text-[#176b3c]">
                Score: {drillScore} / {drillAttempts}
              </span>
            </div>

            {!drillRunning ? (
              <button
                type="button"
                onClick={() => {
                  setDrillScore(0);
                  setDrillAttempts(0);
                  setDrillSecLeft(60);
                  setDrillInput("");
                  setDrillPrompt(makeMathPrompt());
                  setDrillRunning(true);
                }}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#176b3c] px-7 py-3 text-sm font-extrabold text-white"
              >
                <Zap className="h-4 w-4" /> Start 60-Second Quant Drill
              </button>
            ) : (
              <div className="mt-6 w-full max-w-xs">
                <p className="font-mono text-4xl font-black text-text-primary">{drillPrompt.q}</p>
                <input
                  type="number"
                  autoFocus
                  value={drillInput}
                  onChange={(e) => {
                    const val = e.target.value;
                    setDrillInput(val);
                    if (Number(val) === drillPrompt.ans) {
                      setDrillScore((s) => s + 1);
                      setDrillAttempts((a) => a + 1);
                      setDrillInput("");
                      setDrillPrompt(makeMathPrompt());
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && drillInput.trim() !== "") {
                      setDrillAttempts((a) => a + 1);
                      setDrillInput("");
                      setDrillPrompt(makeMathPrompt());
                    }
                  }}
                  placeholder="Type answer..."
                  className="mt-4 w-full rounded-2xl border-2 border-[#176b3c] bg-surface px-4 py-3 text-center font-mono text-xl font-black text-text-primary focus:outline-none"
                />
              </div>
            )}
          </div>
        </section>
      )}

      {/* TAB 11: DV DOCUMENT CHECKLIST */}
      {activeTab === "dv" && (
        <section data-admin-static-card="true" className="mt-6 rounded-3xl border border-border bg-surface p-5 shadow-sm sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
            <div className="flex flex-wrap gap-2">
              {Object.keys(DV_PROFILES).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setDvProfileKey(k)}
                  className={`rounded-xl border px-3.5 py-2 text-xs font-extrabold ${
                    dvProfileKey === k ? "border-[#176b3c] bg-[#176b3c] text-white" : "border-border bg-background text-text-primary"
                  }`}
                >
                  {k}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-extrabold text-[#176b3c]">
                Ready: {dvDoneCount} / {dvItems.length}
              </span>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1 rounded-xl border border-border bg-background px-3 py-1.5 text-xs font-extrabold text-text-primary"
              >
                <Printer className="h-3.5 w-3.5" /> Print File Cover
              </button>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-2.5 md:grid-cols-2">
            {dvItems.map((item) => {
              const key = `${dvProfileKey}::${item}`;
              const checked = Boolean(dvChecked[key]);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setDvChecked((prev) => ({ ...prev, [key]: !prev[key] }))}
                  className={`flex items-center gap-3 rounded-2xl border p-3.5 text-left text-xs font-bold ${
                    checked
                      ? "border-[#176b3c] bg-[#f4faf5] text-[#176b3c] dark:bg-emerald-950/30 dark:text-emerald-300"
                      : "border-border bg-background text-text-primary"
                  }`}
                >
                  <CheckCircle2 className={`h-4 w-4 shrink-0 ${checked ? "text-[#176b3c]" : "text-slate-400"}`} />
                  <span>{item}</span>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* TAB 12: STUDY PLANNER */}
      {activeTab === "planner" && (
        <section data-admin-static-card="true" className="mt-6 rounded-3xl border border-border bg-surface p-5 shadow-sm sm:p-6">
          <div className="flex flex-wrap gap-1.5 pb-4">
            {PLANNER_EXAMS.map((ex) => (
              <button
                key={ex}
                type="button"
                onClick={() => setTargetExam(ex)}
                className={`rounded-full border px-3 py-1 font-mono text-xs font-extrabold transition ${
                  targetExam === ex
                    ? "border-[#176b3c] bg-[#176b3c] text-white"
                    : "border-border bg-background text-text-primary hover:border-[#176b3c]"
                }`}
              >
                {ex}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="block font-mono text-xs font-extrabold uppercase text-text-secondary">
                Target Exam
              </label>
              <input
                type="text"
                value={targetExam}
                onChange={(e) => setTargetExam(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm font-bold text-text-primary"
              />
            </div>
            <div>
              <label className="block font-mono text-xs font-extrabold uppercase text-text-secondary">
                Exam Date
              </label>
              <input
                type="date"
                value={examDate}
                onChange={(e) => setExamDate(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm font-bold text-text-primary"
              />
            </div>
            <div>
              <label className="block font-mono text-xs font-extrabold uppercase text-text-secondary">
                Daily Study Hours ({dailyHours} hrs/day)
              </label>
              <input
                type="range"
                min={2}
                max={14}
                value={dailyHours}
                onChange={(e) => setDailyHours(Number(e.target.value))}
                className="mt-4 w-full accent-[#176b3c]"
              />
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-4">
            <div data-admin-static-card="true" className="rounded-2xl border border-[#c5dfcc] bg-[#f4faf5] p-4 dark:border-emerald-900 dark:bg-emerald-950/40">
              <span className="font-mono text-[11px] font-bold text-text-secondary">DAYS REMAINING</span>
              <p className="mt-1 font-mono text-2xl font-black text-[#176b3c] dark:text-emerald-300">
                {plannerSummary.daysLeft} Days
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-text-secondary">{plannerSummary.totalHours} Total Hrs</p>
            </div>
            <div data-admin-static-card="true" className="rounded-2xl border border-border bg-background p-4">
              <span className="font-mono text-[11px] font-bold text-text-secondary">PHASE 1 · SYLLABUS</span>
              <p className="mt-1 font-mono text-xl font-black text-text-primary">{plannerSummary.syllabusDays} Days</p>
              <p className="mt-0.5 font-mono text-[11px] text-text-secondary">{plannerSummary.coreHrs}h/day Core</p>
            </div>
            <div data-admin-static-card="true" className="rounded-2xl border border-border bg-background p-4">
              <span className="font-mono text-[11px] font-bold text-text-secondary">PHASE 2 · PYQ DRILL</span>
              <p className="mt-1 font-mono text-xl font-black text-text-primary">{plannerSummary.pyqDays} Days</p>
              <p className="mt-0.5 font-mono text-[11px] text-text-secondary">{plannerSummary.pyqHrs}h/day PYQs</p>
            </div>
            <div data-admin-static-card="true" className="rounded-2xl border border-border bg-background p-4">
              <span className="font-mono text-[11px] font-bold text-text-secondary">PHASE 3 · CBT MOCKS</span>
              <p className="mt-1 font-mono text-xl font-black text-text-primary">{plannerSummary.mockDays} Days</p>
              <p className="mt-0.5 font-mono text-[11px] text-text-secondary">{plannerSummary.revHrs}h/day Revision</p>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
