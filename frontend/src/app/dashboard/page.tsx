"use client";

import { supabase } from "@/lib/supabase";
import { toShortExamLabel } from "@/lib/shortExamLabel";
import dynamic from "next/dynamic";
const PyqPageView = dynamic(() => import("@/components/PyqPageView"), { loading: () => <div className="min-h-[360px] w-full animate-pulse rounded-[18px] border border-border bg-surface p-6" /> });
const MockTestPageView = dynamic(() => import("@/components/MockTestPageView"), { loading: () => <div className="min-h-[360px] w-full animate-pulse rounded-[18px] border border-border bg-surface p-6" /> });
import { ALL_EXAM_SYLLABI, type ExamSyllabusRecord } from "@/data/examSyllabusCatalog";
import Link from "next/link";
import Image from "next/image";
import { Search, Home, PanelLeftClose, PanelLeftOpen, LayoutDashboard, BookOpenCheck, FileCheck2, ClipboardList, Layers, Settings, LogOut } from "lucide-react";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState, type FormEvent } from "react";
import type { User } from "@supabase/supabase-js";

type ActiveTab = "overview" | "pyq" | "mock" | "assessment" | "syllabus" | "settings";

type CatalogueExam = {
  id: string;
  title: string;
  name: string;
  category?: string;
  conductingBody?: string;
  metadata?: {
    papers?: Array<{
      name?: string;
      units?: Array<{
        title?: string;
        topics?: string[];
      }>;
    }>;
  };
};

type TopicDrill = {
  topic: string;
  questions: number;
  accuracy: number;
};

type ExamSubjectTrack = {
  id: string;
  examId: string;
  examName: string;
  subject: string;
  tag: string;
  questions: number;
  coverage: number;
  accent: string;
  topics: TopicDrill[];
};

type PracticeItem = {
  id: string;
  examId: string;
  examLabel: string;
  subject: string;
  topic: string;
  kind: "PYQ" | "MOCK";
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

type AttemptEntry = {
  selectedOption: number | null;
  skipped: boolean;
  reviewed: boolean;
};

const FALLBACK_EXAMS: CatalogueExam[] = [
  { id: "opsc-aso", title: "OPSC ASO", name: "OPSC ASO" },
  { id: "ossc-cgl-specialist", title: "OSSC CGL Specialist", name: "OSSC CGL Specialist" },
  { id: "ugc-net-economics", title: "UGC NET Economics", name: "UGC NET Economics" },
  { id: "upsc-cse", title: "UPSC Civil Services", name: "UPSC Civil Services" },
  { id: "odisha-police-si", title: "Odisha Police SI", name: "Odisha Police SI" },
  { id: "osssc-cre", title: "OSSSC CRE", name: "OSSSC CRE" },
  { id: "opsc-aee-civil", title: "OPSC AEE Civil", name: "OPSC AEE Civil" },
];

const SUBJECT_BLUEPRINTS: Array<{
  subject: string;
  tag: string;
  questions: number;
  coverage: number;
  accent: string;
  topics: TopicDrill[];
}> = [
  {
    subject: "Indian Polity and Governance",
    tag: "Core GS",
    questions: 420,
    coverage: 64,
    accent: "from-violet-500/20 to-indigo-500/5 border-violet-500/25",
    topics: [
      { topic: "Parliament and Parliamentary Committees", questions: 145, accuracy: 74 },
      { topic: "Fundamental Rights and DPSP", questions: 150, accuracy: 81 },
      { topic: "Federalism and Local Governance", questions: 125, accuracy: 69 },
    ],
  },
  {
    subject: "History and Culture of India and Odisha",
    tag: "High Weightage",
    questions: 510,
    coverage: 58,
    accent: "from-amber-500/20 to-orange-500/5 border-amber-500/25",
    topics: [
      { topic: "Paika Rebellion and Odisha Freedom Struggle", questions: 170, accuracy: 78 },
      { topic: "Temple Architecture and Heritage", questions: 165, accuracy: 72 },
      { topic: "Modern Indian National Movement", questions: 175, accuracy: 76 },
    ],
  },
  {
    subject: "Indian Economy and Budget",
    tag: "Scoring",
    questions: 380,
    coverage: 71,
    accent: "from-emerald-500/20 to-teal-500/5 border-emerald-500/25",
    topics: [
      { topic: "Monetary Policy, Inflation and Banking", questions: 135, accuracy: 82 },
      { topic: "Union and Odisha Economic Survey", questions: 125, accuracy: 75 },
      { topic: "Public Finance and Fiscal Policy", questions: 120, accuracy: 79 },
    ],
  },
  {
    subject: "Geography and Environment",
    tag: "Concept",
    questions: 330,
    coverage: 49,
    accent: "from-sky-500/20 to-cyan-500/5 border-sky-500/25",
    topics: [
      { topic: "Drainage Systems and Monsoon", questions: 115, accuracy: 68 },
      { topic: "Biodiversity, Ramsar Sites and Ecology", questions: 110, accuracy: 73 },
      { topic: "Mineral and Forest Resources", questions: 105, accuracy: 77 },
    ],
  },
  {
    subject: "Quantitative Aptitude and Reasoning",
    tag: "Daily Drill",
    questions: 640,
    coverage: 76,
    accent: "from-rose-500/20 to-pink-500/5 border-rose-500/25",
    topics: [
      { topic: "Data Interpretation and Ratio", questions: 220, accuracy: 84 },
      { topic: "Syllogism and Analytical Reasoning", questions: 210, accuracy: 80 },
      { topic: "Percentage, Profit and Time Work", questions: 210, accuracy: 77 },
    ],
  },
  {
    subject: "English and Odia Comprehension",
    tag: "Language",
    questions: 290,
    coverage: 61,
    accent: "from-lime-500/20 to-emerald-500/5 border-lime-500/25",
    topics: [
      { topic: "Reading Comprehension and Cloze Test", questions: 110, accuracy: 76 },
      { topic: "Grammar, Idioms and Vocabulary", questions: 100, accuracy: 71 },
      { topic: "Odia Usage and Translation", questions: 80, accuracy: 79 },
    ],
  },
];

function findMatchingSyllabusRecord(
  examId: string,
  examObj?: CatalogueExam
): ExamSyllabusRecord | undefined {
  const rawTerms = [examId, examObj?.id, examObj?.name, examObj?.title]
    .filter((v): v is string => typeof v === "string" && v.trim().length > 0)
    .map((v) => v.toLowerCase().trim());

  for (const term of rawTerms) {
    const exact = ALL_EXAM_SYLLABI.find(
      (s) => s.id.toLowerCase() === term || s.title.toLowerCase() === term
    );
    if (exact) return exact;
  }

  for (const term of rawTerms) {
    if (term.includes("ag aso") || term.includes("advocate general")) {
      const m = ALL_EXAM_SYLLABI.find((s) => /advocate general|ag aso/i.test(s.title));
      if (m) return m;
    }
    if (term.includes("aso") && !term.includes("ag")) {
      const m = ALL_EXAM_SYLLABI.find((s) => /assistant section officer|opsc aso/i.test(s.title) && !/advocate/i.test(s.title));
      if (m) return m;
    }
    if (term.includes("oas") || term.includes("civil services") || term.includes("ocs")) {
      const m = ALL_EXAM_SYLLABI.find((s) => /odisha civil services|opsc ocs/i.test(s.title));
      if (m) return m;
    }
    if (term.includes("police si") || term.includes("sub-inspector") || term.includes("sub inspector")) {
      const m = ALL_EXAM_SYLLABI.find((s) => /police sub-inspector|police sub inspector|police si/i.test(s.title));
      if (m) return m;
    }
  }

  const cleanTokens = (rawTerms[1] || rawTerms[0] || "")
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2 && w !== "exam" && w !== "syllabus");

  if (cleanTokens.length > 0) {
    let best: ExamSyllabusRecord | undefined;
    let bestScore = 0;
    for (const item of ALL_EXAM_SYLLABI) {
      const hay = `${item.id} ${item.title}`.toLowerCase();
      const score = cleanTokens.filter((t) => hay.includes(t)).length;
      if (score > bestScore) {
        bestScore = score;
        best = item;
      }
    }
    if (best && bestScore >= Math.min(2, cleanTokens.length)) return best;
  }

  return undefined;
}

function buildTracksForExams(
  selectedIds: string[],
  catalogueById: Map<string, CatalogueExam>
): ExamSubjectTrack[] {
  if (!selectedIds.length) return [];
  const tracks: ExamSubjectTrack[] = [];

  const accents = [
    "from-violet-500/20 to-indigo-500/5 border-violet-500/25",
    "from-amber-500/20 to-orange-500/5 border-amber-500/25",
    "from-emerald-500/20 to-teal-500/5 border-emerald-500/25",
    "from-sky-500/20 to-cyan-500/5 border-sky-500/25",
    "from-rose-500/20 to-pink-500/5 border-rose-500/25",
    "from-lime-500/20 to-emerald-500/5 border-lime-500/25",
  ];

  selectedIds.forEach((examId, examIdx) => {
    const examObj = catalogueById.get(examId);
    const examLabel = toShortExamLabel(examObj?.name || examObj?.title || examId);
    const papers = Array.isArray(examObj?.metadata?.papers) ? examObj.metadata.papers : [];

    const rawUnits = papers.flatMap((p) =>
      Array.isArray(p?.units)
        ? p.units.map((u) => ({
            paperName: typeof p?.name === "string" ? p.name : "Core Paper",
            unitTitle: typeof u?.title === "string" ? u.title : "Core Subject",
            topics: Array.isArray(u?.topics)
              ? u.topics.filter((t): t is string => typeof t === "string")
              : [],
          }))
        : []
    );

    if (rawUnits.length > 0) {
      rawUnits.slice(0, 6).forEach((unit, idx) => {
        const topicDrills: TopicDrill[] = (unit.topics.length ? unit.topics : [unit.unitTitle])
          .slice(0, 3)
          .map((tp, tIdx) => ({
            topic: tp,
            questions: 45 + ((examIdx * 11 + idx * 7 + tIdx * 13) % 85),
            accuracy: 65 + ((examIdx * 5 + idx * 4 + tIdx * 6) % 24),
          }));

        const qCount = topicDrills.reduce((s, d) => s + d.questions, 0);
        const cov = Math.min(92, Math.max(24, 38 + ((examIdx * 9 + idx * 11) % 48)));

        tracks.push({
          id: `${examId}__${idx}`,
          examId,
          examName: examLabel,
          subject: unit.unitTitle,
          tag: unit.paperName,
          questions: qCount,
          coverage: cov,
          accent: accents[(examIdx + idx) % accents.length],
          topics: topicDrills,
        });
      });
    } else {
      const fallbackUnit = SUBJECT_BLUEPRINTS[examIdx % SUBJECT_BLUEPRINTS.length];
      tracks.push({
        id: `${examId}__0`,
        examId,
        examName: examLabel,
        subject: fallbackUnit.subject,
        tag: fallbackUnit.tag,
        questions: fallbackUnit.questions,
        coverage: fallbackUnit.coverage,
        accent: accents[examIdx % accents.length],
        topics: fallbackUnit.topics,
      });
    }
  });

  return tracks;
}

function buildPracticeSetForTracks(
  tracks: ExamSubjectTrack[],
  kind: "PYQ" | "MOCK"
): PracticeItem[] {
  if (!tracks.length) return [];
  const items: PracticeItem[] = [];

  tracks.forEach((track, tIdx) => {
    const primaryTopic = track.topics[0]?.topic || track.subject;
    const secondaryTopic = track.topics[1]?.topic || primaryTopic;

    items.push({
      id: `${kind.toLowerCase()}-${track.id}-1`,
      examId: track.examId,
      examLabel: track.examName,
      subject: track.subject,
      topic: primaryTopic,
      kind,
      question:
        kind === "PYQ"
          ? `Which principle best aligns with "${primaryTopic}" under ${track.subject}?`
          : `In a timed exam scenario on "${primaryTopic}", which approach gives highest accuracy?`,
      options: [
        "Verify statutory or conceptual baseline before eliminating exceptions",
        "Rely only on surface keywords without checking scope",
        "Skip checking time and negative marking impact",
        "Treat every exception as a universal rule",
      ],
      correctIndex: 0,
      explanation: `For ${track.examName} (${track.subject}), checking core definitions and scope around "${primaryTopic}" prevents traps.`,
    });

    items.push({
      id: `${kind.toLowerCase()}-${track.id}-2`,
      examId: track.examId,
      examLabel: track.examName,
      subject: track.subject,
      topic: secondaryTopic,
      kind,
      question:
        kind === "PYQ"
          ? `How is "${secondaryTopic}" typically tested in ${track.subject} questions?`
          : `During ${track.subject}, when should you flag "${secondaryTopic}" for review?`,
      options: [
        "When two options appear close and require rechecking factual nuances",
        "Before reading the question stem completely",
        "Whenever the question looks familiar at first glance",
        "Never flag questions even under tight time limits",
      ],
      correctIndex: 0,
      explanation: `Flagging close-choice items on "${secondaryTopic}" lets you re-evaluate cleanly without rushing.`,
    });

    if (tIdx < 4) {
      items.push({
        id: `${kind.toLowerCase()}-${track.id}-3`,
        examId: track.examId,
        examLabel: track.examName,
        subject: track.subject,
        topic: primaryTopic,
        kind,
        question:
          kind === "PYQ"
            ? `Which revision habit improves retention most for "${primaryTopic}"?`
            : `Which strategy protects net score on "${primaryTopic}" in ${track.examName}?`,
        options: [
          "Active recall plus error log review of missed PYQs",
          "Passive re-reading without testing recall",
          "Guessing blindly on unfamiliar multi-statement items",
          "Ignoring past paper patterns completely",
        ],
        correctIndex: 0,
        explanation: `Pairing active recall with mistake tracking directly raises accuracy for ${track.examName}.`,
      });
    }
  });

  return items;
}

function getCandidateDisplayName(user: User | null): string {
  if (!user) return "Candidate";
  const meta = user.user_metadata || {};
  const saved =
    (typeof meta.full_name === "string" && meta.full_name.trim()) ||
    (typeof meta.name === "string" && meta.name.trim()) ||
    "";
  if (saved) return saved;

  const email = typeof user.email === "string" ? user.email.trim() : "";
  if (email && email.includes("@")) {
    const base =
      email.split("@")[0].replace(/[._+0-9-]+/g, " ").trim() ||
      email.split("@")[0].replace(/[._-]+/g, " ").trim();
    if (base) {
      return base
        .split(/\s+/)
        .filter(Boolean)
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ");
    }
  }
  return "Candidate";
}

function getTimeGreeting(hour: number): { greeting: string; subtitle: string } {
  if (hour < 12) {
    return {
      greeting: "Good morning",
      subtitle: "Start your morning session with subject wise and topic wise previous year questions.",
    };
  }
  if (hour < 17) {
    return {
      greeting: "Good afternoon",
      subtitle: "Keep your preparation focused on your selected target exams and high weightage topics.",
    };
  }
  return {
    greeting: "Good evening",
    subtitle: "Review your selected exam topics and run a quick subject drill before wrapping up.",
  };
}

function parseTab(raw: string | null): ActiveTab {
  if (raw === "pyq" || raw === "assessment" || raw === "syllabus" || raw === "settings") {
    return raw;
  }
  return "overview";
}

function DashboardWorkspace() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<ActiveTab>("overview");
  const [hour, setHour] = useState<number>(18);

  const [catalogue, setCatalogue] = useState<CatalogueExam[]>(FALLBACK_EXAMS);
  const [selectedExamIds, setSelectedExamIds] = useState<string[]>([]);
  const [focusedExamId, setFocusedExamId] = useState<string>("ALL");
  const [selectedSubjectFilter, setSelectedSubjectFilter] = useState<string>("ALL");
  const [activeSyllabusRecord, setActiveSyllabusRecord] = useState<ExamSyllabusRecord | null>(null);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [examSearch, setExamSearch] = useState("");
  const [savingExams, setSavingExams] = useState(false);
  const [realAttempts, setRealAttempts] = useState<
    Array<{
      id: string;
      mode: "MOCK" | "PYQ";
      attemptNumber: number;
      paperId: string;
      paperTitle: string;
      exam: string;
      netScore: number;
      maxMarks: number;
      accuracy: number;
      rank: number;
      totalCandidates: number;
      percentile: number;
      submittedAt: string;
    }>
  >([]);
  const [savedBookmarksCount, setSavedBookmarksCount] = useState(0);
  const [savedMistakesCount, setSavedMistakesCount] = useState(0);
  const [todaySolvedCount, setTodaySolvedCount] = useState(0);
  const [pendingResumeTest, setPendingResumeTest] = useState<{
    kind: "PYQ" | "MOCK";
    title: string;
    exam: string;
  } | null>(null);
  const [revisionQueue, setRevisionQueue] = useState<
    Array<{
      id: string;
      title: string;
      exam: string;
      mode: "PYQ" | "MOCK";
      accuracy: number;
      dueLabel: "Due Today" | "In 3 Days" | "In 7 Days";
      priority: "HIGH" | "MEDIUM" | "LOW";
    }>
  >([]);

  // PYQ & Mock interactive state
  const [pyqIndex, setPyqIndex] = useState(0);
  const [pyqAnswers, setPyqAnswers] = useState<Record<string, AttemptEntry>>({});
  const [pyqSubmitted, setPyqSubmitted] = useState(false);

  const [mockIndex, setMockIndex] = useState(0);
  const [mockAnswers, setMockAnswers] = useState<Record<string, AttemptEntry>>({});
  const [mockSubmitted, setMockSubmitted] = useState(false);

  // Assessment filter state
  const [assessmentFilter, setAssessmentFilter] = useState<"ALL" | "DONE" | "REMAINING" | "SKIPPED">("ALL");

  const [fullName, setFullName] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);
  const [showNewPass, setShowNewPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [prefPracticeMode, setPrefPracticeMode] = useState<"CBT" | "TUTOR">(() => {
    if (typeof window !== "undefined") {
      return (localStorage.getItem("sarjom_pref_mode") as "CBT" | "TUTOR") || "CBT";
    }
    return "CBT";
  });
  const [prefLanguage, setPrefLanguage] = useState<"EN" | "OD_EN">(() => {
    if (typeof window !== "undefined") {
      return (localStorage.getItem("sarjom_pref_lang") as "EN" | "OD_EN") || "EN";
    }
    return "EN";
  });
  const [prefDailyGoal, setPrefDailyGoal] = useState<number>(() => {
    if (typeof window !== "undefined") {
      const saved = Number(localStorage.getItem("sarjom_pref_goal"));
      return [30, 50, 100].includes(saved) ? saved : 50;
    }
    return 50;
  });
  const [savingSecurity, setSavingSecurity] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    setHour(new Date().getHours());
  }, []);

    const urlTabParam = searchParams.get("tab");
  useEffect(() => {
    if (urlTabParam) {
      setActiveTab(parseTab(urlTabParam));
    }
  }, [urlTabParam]);

  function navigateTab(tab: ActiveTab) {
    setActiveTab(tab);
    if (typeof window !== "undefined") {
      const nextUrl = tab === "overview" ? "/dashboard" : `/dashboard?tab=${tab}`;
      window.history.replaceState(null, "", nextUrl);
    }
  }

  useEffect(() => {
    let mounted = true;

    function resolveMetaIds(currentUser: NonNullable<typeof user>, catList: CatalogueExam[]): string[] {
      const validIds = new Set(catList.map((e) => e.id));
      const metaList = currentUser.user_metadata?.target_exams;
      if (Array.isArray(metaList)) {
        const filtered = metaList.filter(
          (id: unknown): id is string => typeof id === "string" && validIds.has(id)
        );
        if (filtered.length > 0) return filtered;
      }
      if (typeof currentUser.user_metadata?.target_exam === "string") {
        const rawExam = currentUser.user_metadata.target_exam.trim().toLowerCase();
        const match = catList.find(
          (e) =>
            e.id.toLowerCase() === rawExam ||
            e.name.toLowerCase() === rawExam ||
            e.title.toLowerCase() === rawExam
        );
        if (match) return [match.id];
      }
      return [];
    }

    async function initWorkspace() {
      const { data: sessionData } = await supabase.auth.getSession();
      if (sessionData?.session?.access_token) {
        try {
          const adminCheck = await fetch("/api/admin/session", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "same-origin",
            body: JSON.stringify({ accessToken: sessionData.session.access_token }),
            cache: "no-store",
          });
          if (adminCheck.ok) {
            router.replace("/admin");
            return;
          }
        } catch {
          // Non-admin or offline check; continue to candidate dashboard
        }
      }
      if (!mounted) return;

      let currentUser = sessionData.session?.user ?? null;
      let token = sessionData.session?.access_token ?? "";

      if (!currentUser) {
        const { data: userData } = await supabase.auth.getUser();
        if (!mounted) return;
        currentUser = userData.user ?? null;
        if (!currentUser) {
          router.replace("/login");
          return;
        }
        const { data: refreshedSession } = await supabase.auth.getSession();
        token = refreshedSession.session?.access_token ?? "";
      }

      const cacheKey = `sarjom_dash_v1_${currentUser.id}`;
      let cachedExams: CatalogueExam[] | null = null;
      let cachedSelectedIds: string[] | null = null;
      try {
        const rawCache = window.localStorage.getItem(cacheKey);
        if (rawCache) {
          const parsed = JSON.parse(rawCache);
          if (Array.isArray(parsed?.catalogue) && parsed.catalogue.length > 0) {
            cachedExams = parsed.catalogue as CatalogueExam[];
          }
          if (Array.isArray(parsed?.selectedExamIds)) {
            cachedSelectedIds = parsed.selectedExamIds as string[];
          }
        }
      } catch {
        // Ignore storage errors
      }

      const initialCat = cachedExams && cachedExams.length > 0 ? cachedExams : FALLBACK_EXAMS;
      const metaIds = resolveMetaIds(currentUser, initialCat);
      const instantIds = cachedSelectedIds && cachedSelectedIds.length > 0 ? cachedSelectedIds : metaIds;

      setUser(currentUser);
      setFullName(getCandidateDisplayName(currentUser));
      setEmailInput(currentUser.email || "");
      if (cachedExams && cachedExams.length > 0) {
        setCatalogue(cachedExams);
      }
      setSelectedExamIds(instantIds);
      setLoading(false);

      const examsPromise = fetch("/api/candidate/exams")
        .then((res) => (res.ok ? res.json().catch(() => null) : null))
        .catch(() => null);

      const prefsPromise = token
        ? fetch("/api/candidate/preferences", {
            headers: { Authorization: `Bearer ${token}` },
          })
            .then((res) => (res.ok ? res.json().catch(() => null) : null))
            .catch(() => null)
        : Promise.resolve(null);

      const [examsPayload, prefBody] = await Promise.all([examsPromise, prefsPromise]);
      if (!mounted) return;

      const mergedCatalogue =
        Array.isArray(examsPayload?.exams) && examsPayload.exams.length > 0
          ? (examsPayload.exams as CatalogueExam[])
          : initialCat;

      setCatalogue(mergedCatalogue);

      const validIds = new Set(mergedCatalogue.map((e) => e.id));
      let loadedIds: string[] = [];

      if (Array.isArray(prefBody?.selectedExamIds)) {
        loadedIds = prefBody.selectedExamIds.filter(
          (id: unknown): id is string => typeof id === "string" && validIds.has(id)
        );
      }

      if (!loadedIds.length) {
        loadedIds = resolveMetaIds(currentUser, mergedCatalogue);
      }

      setSelectedExamIds(loadedIds);

      const metaBm = Array.isArray(currentUser.user_metadata?.sarjom_bookmarks)
        ? currentUser.user_metadata.sarjom_bookmarks.length
        : 0;
      const metaMistakes = Array.isArray(currentUser.user_metadata?.sarjom_mistakes_history)
        ? currentUser.user_metadata.sarjom_mistakes_history.length
        : 0;
      setSavedBookmarksCount(metaBm);
      setSavedMistakesCount(metaMistakes);

      fetch(`/api/mock-attempts?userId=${encodeURIComponent(currentUser.id)}`, { cache: "no-store" })
        .then((r) => (r.ok ? r.json() : null))
        .then((payload) => {
          if (mounted && payload?.success && Array.isArray(payload.attempts)) {
            setRealAttempts(payload.attempts);
          }
        })
        .catch(() => {});

      try {
        window.localStorage.setItem(
          cacheKey,
          JSON.stringify({
            catalogue: mergedCatalogue,
            selectedExamIds: loadedIds,
            savedAt: Date.now(),
          })
        );
      } catch {
        // Ignore storage quota issues
      }
    }

    void initWorkspace();

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session?.user) {
        router.replace("/");
      } else {
        setUser(session.user);
      }
    });

    return () => {
      mounted = false;
      sub.subscription.unsubscribe();
    };
  }, [router]);

  const catalogueById = useMemo(() => {
    const map = new Map<string, CatalogueExam>();
    catalogue.forEach((item) => map.set(item.id, item));
    return map;
  }, [catalogue]);

  const filteredCatalogue = useMemo(() => {
    const q = examSearch.trim().toLowerCase();
    if (!q) return catalogue;
    return catalogue.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q)
    );
  }, [catalogue, examSearch]);

  const selectedExams = useMemo(
    () => selectedExamIds.map((id) => catalogueById.get(id)).filter((x): x is CatalogueExam => Boolean(x)),
    [selectedExamIds, catalogueById]
  );

  const allTracks = useMemo(
    () => buildTracksForExams(selectedExamIds, catalogueById),
    [selectedExamIds, catalogueById]
  );

  const availableSubjects = useMemo(() => {
    const scoped =
      focusedExamId === "ALL"
        ? allTracks
        : allTracks.filter((t) => t.examId === focusedExamId);
    return Array.from(new Set(scoped.map((t) => t.subject)));
  }, [allTracks, focusedExamId]);

  
  useEffect(() => {
    function syncUnifiedStudyMetrics() {
      try {
        const pyqBm = JSON.parse(localStorage.getItem("sarjom_bookmarks") || "[]");
        const pyqMyBm = JSON.parse(localStorage.getItem("sarjom_my_bookmarks") || "[]");
        const mockBm = JSON.parse(localStorage.getItem("sarjom_mock_bm") || "[]");
        const totalBm =
          (Array.isArray(pyqBm) ? pyqBm.length : 0) +
          (Array.isArray(pyqMyBm) ? pyqMyBm.length : 0) +
          (Array.isArray(mockBm) ? mockBm.length : 0);
        if (totalBm > 0) setSavedBookmarksCount(totalBm);

        const pyqMh = JSON.parse(localStorage.getItem("sarjom_mistakes_history") || "[]");
        const mockMh = JSON.parse(localStorage.getItem("sarjom_mock_mh") || "[]");
        const totalMh =
          (Array.isArray(pyqMh) ? pyqMh.length : 0) +
          (Array.isArray(mockMh) ? mockMh.length : 0);
        if (totalMh > 0) setSavedMistakesCount(totalMh);

        const incMock = JSON.parse(localStorage.getItem("sarjom_mock_pending") || "null");
        const incPyq = JSON.parse(localStorage.getItem("sarjom_incomplete_test") || "null");
        if (incMock && incMock.paperTitle) {
          setPendingResumeTest({ kind: "MOCK", title: incMock.paperTitle, exam: incMock.exam || "Mock Test" });
        } else if (incPyq && incPyq.paperTitle) {
          setPendingResumeTest({ kind: "PYQ", title: incPyq.paperTitle, exam: incPyq.exam || "PYQ Paper" });
        } else {
          setPendingResumeTest(null);
        }

        const todayStr = new Date().toISOString().slice(0, 10);
        const solvedTodayFromAttempts = realAttempts
          .filter((a) => String(a.submittedAt || "").startsWith(todayStr))
          .reduce((sum, a) => sum + Math.max(10, Math.round(a.maxMarks || 20)), 0);
        setTodaySolvedCount(solvedTodayFromAttempts);
      } catch {
        // Ignore storage parse issues
      }
    }

    syncUnifiedStudyMetrics();
    window.addEventListener("focus", syncUnifiedStudyMetrics);
    return () => window.removeEventListener("focus", syncUnifiedStudyMetrics);
  }, [realAttempts]);

  useEffect(() => {
    const queue = realAttempts.slice(0, 8).map((att) => {
      const dueLabel =
        att.accuracy < 60 ? "Due Today" : att.accuracy < 80 ? "In 3 Days" : "In 7 Days";
      const priority =
        att.accuracy < 60 ? "HIGH" : att.accuracy < 80 ? "MEDIUM" : "LOW";
      return {
        id: att.id,
        title: att.paperTitle,
        exam: att.exam,
        mode: att.mode,
        accuracy: att.accuracy,
        dueLabel: dueLabel as "Due Today" | "In 3 Days" | "In 7 Days",
        priority: priority as "HIGH" | "MEDIUM" | "LOW",
      };
    });
    setRevisionQueue(queue);
  }, [realAttempts]);

  const allowedExamLabels = useMemo(
    () => selectedExams.map((e) => toShortExamLabel(e.name || e.title)).filter(Boolean),
    [selectedExams]
  );
  const defaultExamLabel = allowedExamLabels[0];

  const visibleTracks = useMemo(() => {
    return allTracks.filter((t) => {
      const matchesExam = focusedExamId === "ALL" || t.examId === focusedExamId;
      const matchesSubject = selectedSubjectFilter === "ALL" || t.subject === selectedSubjectFilter;
      return matchesExam && matchesSubject;
    });
  }, [allTracks, focusedExamId, selectedSubjectFilter]);

  const pyqItems = useMemo(() => buildPracticeSetForTracks(visibleTracks, "PYQ"), [visibleTracks]);
  const mockItems = useMemo(() => buildPracticeSetForTracks(visibleTracks, "MOCK"), [visibleTracks]);

  useEffect(() => {
    setPyqIndex(0);
    setPyqSubmitted(false);
    setMockIndex(0);
    setMockSubmitted(false);
  }, [focusedExamId, selectedSubjectFilter, selectedExamIds]);

  const activePyq = pyqItems[pyqIndex] ?? null;
  const activeMock = mockItems[mockIndex] ?? null;

  // Assessment stats across PYQ + Mock
  const assessmentSummary = useMemo(() => {
    const combined = [...pyqItems, ...mockItems];
    const mapAll: Record<string, AttemptEntry> = { ...pyqAnswers, ...mockAnswers };

    let doneCount = 0;
    let skippedCount = 0;
    let remainingCount = 0;
    let correctCount = 0;

    const rows = combined.map((item) => {
      const entry = mapAll[item.id];
      const hasAnswer = typeof entry?.selectedOption === "number";
      const isSkipped = Boolean(entry?.skipped) && !hasAnswer;

      if (hasAnswer) {
        doneCount += 1;
        if (entry.selectedOption === item.correctIndex) correctCount += 1;
        return { item, status: "DONE" as const, entry };
      }
      if (isSkipped) {
        skippedCount += 1;
        return { item, status: "SKIPPED" as const, entry };
      }
      remainingCount += 1;
      return { item, status: "REMAINING" as const, entry };
    });

    const total = combined.length;
    const accuracyPct = doneCount > 0 ? Math.round((correctCount / doneCount) * 100) : 0;

    return {
      total,
      doneCount,
      skippedCount,
      remainingCount,
      correctCount,
      accuracyPct,
      rows,
    };
  }, [pyqItems, mockItems, pyqAnswers, mockAnswers]);

  const totalScopedQuestions = useMemo(
    () => visibleTracks.reduce((sum, item) => sum + item.questions, 0),
    [visibleTracks]
  );

  const averageCoverage = useMemo(() => {
    if (!visibleTracks.length) return 0;
    const total = visibleTracks.reduce((sum, item) => sum + item.coverage, 0);
    return Math.round(total / visibleTracks.length);
  }, [visibleTracks]);

  const displayName = useMemo(() => getCandidateDisplayName(user), [user]);
  const firstName = useMemo(() => displayName.split(/\s+/)[0] || displayName, [displayName]);
  const { greeting, subtitle } = useMemo(() => getTimeGreeting(hour), [hour]);

  const todayFormatted = useMemo(() => {
    return new Intl.DateTimeFormat("en-IN", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date());
  }, []);

  function selectOption(
    kind: "PYQ" | "MOCK",
    itemId: string,
    optionIndex: number
  ) {
    if (kind === "PYQ") {
      setPyqAnswers((prev) => ({
        ...prev,
        [itemId]: {
          selectedOption: optionIndex,
          skipped: false,
          reviewed: prev[itemId]?.reviewed ?? false,
        },
      }));
    } else {
      setMockAnswers((prev) => ({
        ...prev,
        [itemId]: {
          selectedOption: optionIndex,
          skipped: false,
          reviewed: prev[itemId]?.reviewed ?? false,
        },
      }));
    }
  }

  function markSkip(kind: "PYQ" | "MOCK", itemId: string) {
    if (kind === "PYQ") {
      setPyqAnswers((prev) => ({
        ...prev,
        [itemId]: {
          selectedOption: null,
          skipped: true,
          reviewed: prev[itemId]?.reviewed ?? false,
        },
      }));
      if (pyqIndex < pyqItems.length - 1) setPyqIndex((i) => i + 1);
    } else {
      setMockAnswers((prev) => ({
        ...prev,
        [itemId]: {
          selectedOption: null,
          skipped: true,
          reviewed: prev[itemId]?.reviewed ?? false,
        },
      }));
      if (mockIndex < mockItems.length - 1) setMockIndex((i) => i + 1);
    }
  }

  function toggleReviewFlag(kind: "PYQ" | "MOCK", itemId: string) {
    if (kind === "PYQ") {
      setPyqAnswers((prev) => {
        const cur = prev[itemId] ?? { selectedOption: null, skipped: false, reviewed: false };
        return { ...prev, [itemId]: { ...cur, reviewed: !cur.reviewed } };
      });
    } else {
      setMockAnswers((prev) => {
        const cur = prev[itemId] ?? { selectedOption: null, skipped: false, reviewed: false };
        return { ...prev, [itemId]: { ...cur, reviewed: !cur.reviewed } };
      });
    }
  }

  async function persistSelectedExams(nextIds: string[]) {
    const uniqueIds = Array.from(new Set(nextIds));
    const previousIds = selectedExamIds;
    setSelectedExamIds(uniqueIds);
    if (focusedExamId !== "ALL" && !uniqueIds.includes(focusedExamId)) {
      setFocusedExamId("ALL");
    }
    setSelectedSubjectFilter("ALL");
    setErrorMsg("");
    setSavingExams(true);

    try {
      const primaryName = uniqueIds.length ? catalogueById.get(uniqueIds[0])?.name || uniqueIds[0] : "";
      await supabase.auth.updateUser({
        data: {
          target_exams: uniqueIds,
          target_exam: primaryName,
        },
      });

      const { data: sessionData } = await supabase.auth.getSession();
      const token = sessionData.session?.access_token;
      if (token) {
        const res = await fetch("/api/candidate/preferences", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            action: "set",
            selectedExamIds: uniqueIds,
          }),
        });
        if (!res.ok) {
          const errBody = await res.json().catch(() => null);
          throw new Error(errBody?.error || "Could not save target exams.");
        }
      }
      setStatusMsg(
        uniqueIds.length
          ? `Updated target exams (${uniqueIds.length} selected). Workspace is filtered to your selection.`
          : "Cleared target exams. Choose one or more exams to load exam content."
      );
    } catch (err) {
      setSelectedExamIds(previousIds);
      setErrorMsg(err instanceof Error ? err.message : "Failed to save target exam selection.");
    } finally {
      setSavingExams(false);
    }
  }

  function toggleExamSelection(examId: string) {
    if (selectedExamIds.includes(examId)) {
      void persistSelectedExams(selectedExamIds.filter((id) => id !== examId));
    } else {
      void persistSelectedExams([...selectedExamIds, examId]);
    }
  }

  async function handleSignOut() {
    await supabase.auth.signOut();
    router.replace("/");
    router.refresh();
  }

  async function handleSaveProfile(e: FormEvent) {
    e.preventDefault();
    if (!user || savingProfile) return;
    setSavingProfile(true);
    setStatusMsg("");
    setErrorMsg("");

    try {
      const cleanName = fullName.trim();
      if (cleanName.length < 2) throw new Error("Please enter at least 2 characters for your name.");

      const primaryName = selectedExamIds.length ? catalogueById.get(selectedExamIds[0])?.name || "" : "";
      const { data, error } = await supabase.auth.updateUser({
        data: {
          full_name: cleanName,
          target_exams: selectedExamIds,
          target_exam: primaryName,
        },
      });
      if (error) throw error;
      if (data.user) setUser(data.user);

      setStatusMsg("Profile and target exams updated successfully.");
      router.refresh();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Could not update profile.");
    } finally {
      setSavingProfile(false);
    }
  }

  async function handleSaveSecurity(e: FormEvent) {
    e.preventDefault();
    if (!user || savingSecurity) return;
    setSavingSecurity(true);
    setStatusMsg("");
    setErrorMsg("");

    try {
      const updates: { email?: string; password?: string } = {};
      const nextEmail = emailInput.trim();
      if (nextEmail && nextEmail !== (user.email || "")) {
        updates.email = nextEmail;
      }
      if (newPassword) {
        if (newPassword.length < 8) throw new Error("New password must be at least 8 characters long.");
        if (newPassword !== confirmPassword) throw new Error("Passwords do not match.");
        updates.password = newPassword;
      }

      if (!updates.email && !updates.password) {
        throw new Error("Enter a new email or new password before saving.");
      }

      const { data, error } = await supabase.auth.updateUser(updates);
      if (error) throw error;
      if (data.user) setUser(data.user);

      setNewPassword("");
      setConfirmPassword("");
      setStatusMsg(
        updates.email
          ? "Security settings saved. Please check your new email inbox to confirm the address change."
          : "Password updated successfully."
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Could not update account security.");
    } finally {
      setSavingSecurity(false);
    }
  }

  async function handleDeleteAccount() {
    if (deleting || deleteConfirmText.trim() !== "DELETE") return;
    setDeleting(true);
    setErrorMsg("");

    try {
      const { data: sessionData } = await supabase.auth.getSession();
      const token = sessionData.session?.access_token;
      if (!token) throw new Error("Active session not found. Please sign in again.");

      const response = await fetch("/api/account/delete", {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      const payload = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error(payload?.error || "Unable to delete account.");
      }

      await supabase.auth.signOut();
      router.replace("/");
      router.refresh();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Account deletion failed.");
      setDeleting(false);
    }
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background px-4">
        <div className="rounded-2xl border border-border bg-surface px-6 py-4 text-sm font-semibold text-text-secondary shadow-sm">
          Loading candidate workspace...
        </div>
      </main>
    );
  }

  const navItems: Array<{ key: ActiveTab; label: string; badge: string }> = [
    { key: "overview", label: "Dashboard", badge: "Home" },
    { key: "pyq", label: "PYQ", badge: "Bank" },
    { key: "mock", label: "Mock Test", badge: "Series" },
    { key: "assessment", label: "Assessment", badge: `${assessmentSummary.doneCount}/${assessmentSummary.total}` },
    { key: "syllabus", label: "Syllabus", badge: `${visibleTracks.length} Units` },
    { key: "settings", label: "Settings", badge: "Account" },
  ];

  const activeNavClass =
    "bg-emerald-600 text-white shadow-sm dark:bg-amber-400/15 dark:text-amber-200 dark:border dark:border-amber-400/45";

  return (
    <main className="min-h-screen bg-background text-text-primary">
      <div className="flex min-h-screen w-full flex-col bg-background lg:flex-row">
        {sidebarOpen && (
          <aside className="flex w-full shrink-0 flex-col justify-between border-b border-border bg-surface p-4 transition-all duration-200 lg:sticky lg:top-0 lg:h-screen lg:w-[200px] lg:border-b-0 lg:border-r lg:px-3 lg:py-4">
            <div>
              <div className="mb-3 flex items-center justify-between gap-2 border-b border-border pb-3">
                <Link href="/" className="flex items-center gap-2.5 transition hover:opacity-90">
                  <Image src="/logo-rounded.png" alt="SARJOM EXAM" width={36} height={36} className="h-9 w-9 rounded-full object-contain" />
                  <span className="flex flex-col leading-none">
                    <span className="font-serif text-sm font-bold uppercase tracking-[0.04em] text-text-primary">SARJOM</span>
                    <span className="mt-0.5 text-[8px] font-bold uppercase tracking-[0.3em] text-emerald-700 dark:text-emerald-400">EXAM</span>
                  </span>
                </Link>
              </div>

              <nav aria-label="Candidate workspace navigation" className="mt-5 space-y-1.5">
                {navItems.map((item) => {
                  const isActive = activeTab === item.key;
                  const IconMap: Record<ActiveTab, React.ComponentType<{ className?: string }>> = {
                    overview: LayoutDashboard,
                    pyq: BookOpenCheck,
                    mock: FileCheck2,
                    assessment: ClipboardList,
                    syllabus: Layers,
                    settings: Settings,
                  };
                  const Icon = IconMap[item.key];
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => navigateTab(item.key)}
                      className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-bold transition ${
                        isActive
                          ? activeNavClass
                          : "text-text-secondary hover:bg-background hover:text-text-primary dark:hover:text-amber-200"
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="mt-auto space-y-2.5 border-t border-border pt-3">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new Event("sarjom:open-search"))}
                  aria-label="Search exams (Ctrl + K)"
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-border bg-background px-2.5 py-1.5 text-xs font-bold text-text-secondary transition hover:border-emerald-500/50 hover:text-text-primary"
                >
                  <Search className="h-3.5 w-3.5" />
                  <span>Search</span>
                </button>
                <ThemeToggle />
              </div>
              <div className="flex items-center justify-between gap-2 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-2.5 dark:border-amber-400/20 dark:bg-amber-400/5">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="flex h-8 w-8 text-xs shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 text-sm font-black text-white dark:from-amber-400 dark:to-amber-600 dark:text-slate-950">
                    {displayName.charAt(0).toUpperCase()}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-extrabold">{displayName}</p>
                    <p className="truncate text-[11px] text-text-secondary">{user?.email}</p>
                  </div>
                </div>
                
              </div>
              <button
                type="button"
                onClick={handleSignOut}
                className="flex w-full items-center justify-between rounded-xl border border-border bg-background px-3.5 py-2.5 text-xs font-bold text-text-primary transition hover:border-emerald-500/40 dark:hover:border-amber-400/45"
              >
                <span className="inline-flex items-center gap-2"><LogOut className="h-3.5 w-3.5" /><span>Sign out</span></span>
              </button>
            </div>
          </aside>
        )}

        <div className="flex min-w-0 flex-1 flex-col justify-between">
        <section className="min-w-0 flex-1 space-y-6 px-3 py-4 sm:px-6 lg:px-8 lg:py-5">
          <div className="sticky top-0 z-30 flex items-center justify-between gap-3 rounded-2xl border border-border/80 bg-surface/90 px-3.5 py-2 shadow-xs backdrop-blur-md lg:hidden">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setSidebarOpen((prev) => !prev)}
                aria-label={sidebarOpen ? "Close sidebar" : "Open sidebar"}
                aria-expanded={sidebarOpen}
                title={sidebarOpen ? "Close sidebar" : "Open sidebar"}
                className="inline-flex h-9 w-9 flex-col items-center justify-center gap-1 rounded-xl border border-border bg-background text-text-primary transition hover:border-emerald-500/50 dark:hover:border-amber-400/60"
              >
                <span className="h-0.5 w-4 rounded-full bg-current" />
                <span className="h-0.5 w-4 rounded-full bg-current" />
                <span className="h-0.5 w-4 rounded-full bg-current" />
              </button>
              <span className="text-xs font-extrabold tracking-tight text-text-primary">
                Candidate Workspace
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event("sarjom:open-search"))}
                aria-label="Search exams (Ctrl + K)"
                className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-background px-2.5 py-1.5 text-xs font-bold text-text-secondary transition hover:border-emerald-500/50 hover:text-text-primary"
              >
                <Search className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Search</span>
              </button>
              <ThemeToggle />
              <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-bold text-emerald-600 dark:border-amber-400/35 dark:bg-amber-400/10 dark:text-amber-200">
                {selectedExams.length} {selectedExams.length === 1 ? "exam" : "exams"} active
              </span>
              <span className="text-[11px] font-semibold text-text-secondary">
                Accuracy {assessmentSummary.accuracyPct}%
              </span>
            </div>
          </div>

          {statusMsg && (
            <p role="status" className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs font-semibold text-emerald-600 dark:border-amber-400/35 dark:bg-amber-400/10 dark:text-amber-200">
              {statusMsg}
            </p>
          )}
          {errorMsg && (
            <p role="alert" className="rounded-2xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs font-semibold text-rose-500">
              {errorMsg}
            </p>
          )}

          {activeTab === "overview" && (
            <>
            {/* REAL CANDIDATE PERFORMANCE, ATTEMPT-WISE RANK & REVISION SUITE */}
            <div className="mb-6 space-y-5">
              <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
                <button
                  type="button"
                  onClick={() => navigateTab("pyq")}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-[18px] border border-rose-200/85 border-l-4 border-l-rose-400 bg-gradient-to-br from-[#FFE4E6]/90 via-[#FFF1F2]/75 to-[#FFFFFF] p-4.5 text-left text-slate-900 shadow-[0_6px_20px_-6px_rgba(225,29,72,0.12),inset_0_1px_0_rgba(255,255,255,0.85)] transition-all duration-200 hover:-translate-y-0.5 hover:border-rose-300 hover:border-l-rose-500 hover:shadow-[0_14px_30px_-6px_rgba(225,29,72,0.22)] dark:border-rose-500/30 dark:border-l-rose-400 dark:from-rose-950/60 dark:via-rose-950/30 dark:to-slate-900 dark:text-slate-100"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-rose-100 text-lg text-rose-800 shadow-xs ring-1 ring-rose-300/75 transition-transform duration-200 group-hover:scale-105 dark:bg-rose-500/20 dark:text-rose-200 dark:ring-rose-400/30">
                      🔖
                    </span>
                    <span className="rounded-full border border-rose-200/90 bg-white/85 px-2.5 py-0.5 font-mono text-[10px] font-bold text-rose-800 shadow-2xs dark:border-rose-400/30 dark:bg-rose-500/15 dark:text-rose-200">
                      {savedBookmarksCount} Saved
                    </span>
                  </div>
                  <div className="mt-3.5">
                    <h4 className="text-sm font-bold text-slate-900 transition-colors group-hover:text-rose-900 dark:text-slate-100 dark:group-hover:text-rose-300">
                      My Bookmarks
                    </h4>
                    <p className="mt-1 min-h-[2.25rem] font-mono text-[11px] leading-snug text-slate-600 dark:text-slate-400">
                      Pinned tricky PYQs synced to cloud
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => navigateTab("pyq")}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-[18px] border border-amber-200/85 border-l-4 border-l-amber-400 bg-gradient-to-br from-[#FEF3C7]/90 via-[#FFFBEB]/75 to-[#FFFFFF] p-4.5 text-left text-slate-900 shadow-[0_6px_20px_-6px_rgba(217,119,6,0.12),inset_0_1px_0_rgba(255,255,255,0.85)] transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-300 hover:border-l-amber-500 hover:shadow-[0_14px_30px_-6px_rgba(217,119,6,0.24)] dark:border-amber-500/30 dark:border-l-amber-400 dark:from-amber-950/60 dark:via-amber-950/30 dark:to-slate-900 dark:text-slate-100"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-lg text-[#78350F] shadow-xs ring-1 ring-amber-300/75 transition-transform duration-200 group-hover:scale-105 dark:bg-amber-500/20 dark:text-amber-200 dark:ring-amber-400/30">
                      ⚡
                    </span>
                    <span className="rounded-full border border-amber-200/90 bg-white/85 px-2.5 py-0.5 font-mono text-[10px] font-bold text-amber-900 shadow-2xs dark:border-amber-400/30 dark:bg-amber-500/15 dark:text-amber-200">
                      {savedMistakesCount} To Fix
                    </span>
                  </div>
                  <div className="mt-3.5">
                    <h4 className="text-sm font-bold text-slate-900 transition-colors group-hover:text-amber-950 dark:text-slate-100 dark:group-hover:text-amber-300">
                      Mistakes Notebook
                    </h4>
                    <p className="mt-1 min-h-[2.25rem] font-mono text-[11px] leading-snug text-slate-600 dark:text-slate-400">
                      Auto-logged wrong answers for SmartQuiz
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => navigateTab("pyq")}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-[18px] border border-sky-200/85 border-l-4 border-l-sky-400 bg-gradient-to-br from-[#E0F2FE]/90 via-[#F0F9FF]/75 to-[#FFFFFF] p-4.5 text-left text-slate-900 shadow-[0_6px_20px_-6px_rgba(2,132,199,0.12),inset_0_1px_0_rgba(255,255,255,0.85)] transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-300 hover:border-l-sky-500 hover:shadow-[0_14px_30px_-6px_rgba(2,132,199,0.22)] dark:border-sky-500/30 dark:border-l-sky-400 dark:from-sky-950/60 dark:via-sky-950/30 dark:to-slate-900 dark:text-slate-100"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 text-lg text-sky-900 shadow-xs ring-1 ring-sky-300/75 transition-transform duration-200 group-hover:scale-105 dark:bg-sky-500/20 dark:text-sky-200 dark:ring-sky-400/30">
                      📊
                    </span>
                    <span className="rounded-full border border-sky-200/90 bg-white/85 px-2.5 py-0.5 font-mono text-[10px] font-bold text-sky-900 shadow-2xs dark:border-sky-400/30 dark:bg-sky-500/15 dark:text-sky-200">
                      {realAttempts.length > 0
                        ? `${Math.round(realAttempts.reduce((s, a) => s + a.accuracy, 0) / realAttempts.length)}% Avg`
                        : "Ready"}
                    </span>
                  </div>
                  <div className="mt-3.5">
                    <h4 className="text-sm font-bold text-slate-900 transition-colors group-hover:text-sky-950 dark:text-slate-100 dark:group-hover:text-sky-300">
                      Today&apos;s Daily Goal
                    </h4>
                    <p className="mt-1 min-h-[2.25rem] font-mono text-[11px] leading-snug text-slate-600 dark:text-slate-400">
                      {todaySolvedCount} / {prefDailyGoal} Qs target · {Math.min(100, Math.round((todaySolvedCount / Math.max(1, prefDailyGoal)) * 100))}% done
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => navigateTab("assessment")}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-[18px] border border-emerald-200/85 border-l-4 border-l-emerald-500 bg-gradient-to-br from-[#D1FAE5]/90 via-[#ECFDF5]/75 to-[#FFFFFF] p-4.5 text-left text-slate-900 shadow-[0_6px_20px_-6px_rgba(5,150,105,0.12),inset_0_1px_0_rgba(255,255,255,0.85)] transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-300 hover:border-l-emerald-600 hover:shadow-[0_14px_30px_-6px_rgba(5,150,105,0.22)] dark:border-emerald-500/30 dark:border-l-emerald-400 dark:from-emerald-950/60 dark:via-emerald-950/30 dark:to-slate-900 dark:text-slate-100"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-lg text-emerald-900 shadow-xs ring-1 ring-emerald-300/75 transition-transform duration-200 group-hover:scale-105 dark:bg-emerald-500/20 dark:text-emerald-200 dark:ring-emerald-400/30">
                      🏆
                    </span>
                    <span className="rounded-full border border-emerald-200/90 bg-white/85 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-900 shadow-2xs dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-200">
                      {realAttempts.length} Attempts
                    </span>
                  </div>
                  <div className="mt-3.5">
                    <h4 className="text-sm font-bold text-slate-900 transition-colors group-hover:text-emerald-950 dark:text-slate-100 dark:group-hover:text-emerald-300">
                      Tests &amp; PYQs Completed
                    </h4>
                    <p className="mt-1 min-h-[2.25rem] font-mono text-[11px] leading-snug text-slate-600 dark:text-slate-400">
                      {realAttempts.length > 0
                        ? `Best Rank: #${Math.min(...realAttempts.map((a) => a.rank))}`
                        : "Submit a PYQ or Mock to unlock rank"}
                    </p>
                  </div>
                </button>
              </div>

              
              {pendingResumeTest && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-400/40 bg-gradient-to-r from-amber-500/15 via-amber-500/5 to-surface px-4 py-3 shadow-xs">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/20 text-base">
                      ⏯️
                    </span>
                    <div>
                      <p className="text-xs font-extrabold text-text-primary">
                        Continue Where You Left Off · {pendingResumeTest.title}
                      </p>
                      <p className="text-[11px] text-text-secondary">
                        Unfinished {pendingResumeTest.kind === "MOCK" ? "Mock Test" : "PYQ Paper"} in {pendingResumeTest.exam}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigateTab(pendingResumeTest.kind === "MOCK" ? "mock" : "pyq")}
                    className="rounded-xl bg-amber-500 px-3.5 py-2 text-xs font-extrabold text-slate-950 transition hover:bg-amber-400"
                  >
                    Resume Test →
                  </button>
                </div>
              )}

              {revisionQueue.length > 0 && (
                <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
                    <div>
                      <h3 className="text-base font-extrabold text-text-primary">
                        Smart Spaced Revision Schedule (1-3-7 Day Cycle)
                      </h3>
                      <p className="text-xs text-text-secondary">
                        Automatically scheduled from your PYQ &amp; Mock Test accuracy so weak topics get revised first
                      </p>
                    </div>
                    <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                      {revisionQueue.filter((r) => r.dueLabel === "Due Today").length} Due Today
                    </span>
                  </div>

                  <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                    {revisionQueue.slice(0, 6).map((rev) => (
                      <div
                        key={rev.id}
                        className="flex items-center justify-between gap-3 rounded-xl border border-border bg-background p-3"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span
                              className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-bold ${
                                rev.dueLabel === "Due Today"
                                  ? "bg-rose-500/15 text-rose-600 dark:text-rose-300"
                                  : rev.dueLabel === "In 3 Days"
                                    ? "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                                    : "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                              }`}
                            >
                              {rev.dueLabel}
                            </span>
                            <span className="truncate text-[10px] font-bold text-text-secondary">
                              {rev.exam}
                            </span>
                          </div>
                          <p className="mt-1 truncate text-xs font-extrabold text-text-primary">
                            {rev.title}
                          </p>
                          <p className="font-mono text-[11px] text-text-secondary">
                            Last Accuracy: {rev.accuracy}%
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => navigateTab(rev.mode === "MOCK" ? "mock" : "pyq")}
                          className="shrink-0 rounded-lg border border-border bg-surface px-2.5 py-1.5 text-[11px] font-bold text-emerald-700 transition hover:border-emerald-500 dark:text-amber-200"
                        >
                          Revise →
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {realAttempts.length > 0 && (
                <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
                    <div>
                      <h3 className="text-base font-extrabold text-text-primary">
                        Attempt-Wise Performance &amp; Live Rank History
                      </h3>
                      <p className="text-xs text-text-secondary">
                        Persistent cloud record of every PYQ and Mock Test attempt with real-time rank
                      </p>
                    </div>
                    <Link
                      href="/pyq"
                      className="rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-500"
                    >
                      + Practice More PYQs
                    </Link>
                  </div>

                  <div className="mt-3 overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="border-b border-border text-[11px] uppercase text-text-secondary">
                        <tr>
                          <th className="py-2.5 pr-3">Paper / Exam</th>
                          <th className="px-3 py-2.5">Mode</th>
                          <th className="px-3 py-2.5">Attempt</th>
                          <th className="px-3 py-2.5">Score</th>
                          <th className="px-3 py-2.5">Accuracy</th>
                          <th className="px-3 py-2.5">Live Rank</th>
                          <th className="pl-3 py-2.5">Date</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border/70">
                        {realAttempts.slice(0, 12).map((att) => (
                          <tr key={att.id} className="hover:bg-background/60">
                            <td className="py-2.5 pr-3 font-bold text-text-primary">
                              {att.paperTitle}
                              <span className="ml-1.5 text-[11px] font-normal text-text-secondary">
                                ({att.exam})
                              </span>
                            </td>
                            <td className="px-3 py-2.5">
                              <span
                                className={`rounded px-2 py-0.5 font-mono text-[10px] font-bold ${
                                  att.mode === "PYQ"
                                    ? "bg-sky-500/15 text-sky-400"
                                    : "bg-amber-500/15 text-amber-400"
                                }`}
                              >
                                {att.mode}
                              </span>
                            </td>
                            <td className="px-3 py-2.5 font-mono font-bold text-text-primary">
                              #{att.attemptNumber}
                            </td>
                            <td className="px-3 py-2.5 font-mono font-bold text-emerald-400">
                              {att.netScore.toFixed(2)} / {att.maxMarks}
                            </td>
                            <td className="px-3 py-2.5 font-mono">{att.accuracy}%</td>
                            <td className="px-3 py-2.5 font-mono font-extrabold text-amber-400">
                              #{att.rank} / {att.totalCandidates} ({att.percentile}%ile)
                            </td>
                            <td className="pl-3 py-2.5 text-text-secondary">
                              {new Date(att.submittedAt).toLocaleDateString("en-IN", {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                              })}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>

              <div style={{ background: "linear-gradient(135deg, #0b2b20 0%, #124533 55%, #1a5c45 100%)" }} className="relative overflow-hidden rounded-3xl border border-emerald-700/40 p-6 text-white shadow-lg sm:p-8">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-300">
                      {todayFormatted}
                    </p>
                    <h1 className="mt-1.5 text-2xl font-extrabold tracking-tight !text-white sm:text-3xl">
                      {greeting}, {firstName}!
                    </h1>
                    <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-white/90 sm:text-sm">
                      {subtitle}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      {selectedExams.map((exam) => (
                        <span
                          key={exam.id}
                          className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/40 bg-amber-400/15 px-3 py-1 text-[11px] font-bold text-amber-200"
                        >
                          <span>{toShortExamLabel(exam.name)}</span>
                          <button
                            type="button"
                            onClick={() => toggleExamSelection(exam.id)}
                            aria-label={`Remove ${exam.name}`}
                            className="text-amber-100/80 hover:text-white"
                          >
                            ×
                          </button>
                        </span>
                      ))}

                      <button
                        type="button"
                        onClick={() => setPickerOpen((prev) => !prev)}
                        className="rounded-full border border-amber-300/45 bg-amber-400/15 px-3.5 py-1 text-[11px] font-extrabold text-amber-200 transition hover:bg-amber-400/25"
                      >
                        {pickerOpen ? "Close Exam Picker" : "+ Add Target Exam"}
                      </button>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => navigateTab("pyq")}
                      className="rounded-xl bg-emerald-400 px-4 py-2.5 text-xs font-extrabold text-slate-950 shadow transition hover:bg-emerald-300 dark:bg-amber-400 dark:hover:bg-amber-300"
                    >
                      Start PYQ Drill →
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateTab("mock")}
                      className="rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-white/20"
                    >
                      Take Mock Test
                    </button>
                  </div>
                </div>

                {pickerOpen && (
                  <div className="mt-5 rounded-2xl border border-white/15 bg-slate-950/85 p-4 text-slate-100 backdrop-blur-md">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-xs font-extrabold text-white">
                          Search and Tick Multiple Target Exams
                        </p>
                        <p className="text-[11px] text-slate-300">
                          {savingExams
                            ? "Saving selection..."
                            : `${selectedExamIds.length} exam(s) active on your workspace`}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        {selectedExamIds.length > 0 && (
                          <button
                            type="button"
                            onClick={() => void persistSelectedExams([])}
                            className="rounded-lg border border-white/15 px-2.5 py-1 text-[11px] font-semibold text-slate-200 hover:bg-white/10"
                          >
                            Clear all
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => setPickerOpen(false)}
                          className="rounded-lg bg-emerald-500 px-3 py-1 text-[11px] font-bold text-slate-950 hover:bg-emerald-400 dark:bg-amber-400 dark:hover:bg-amber-300"
                        >
                          Done
                        </button>
                      </div>
                    </div>

                    <input
                      type="search"
                      value={examSearch}
                      onChange={(e) => setExamSearch(e.target.value)}
                      placeholder="Search exam name (e.g. OPSC ASO, UGC NET, UPSC, OSSC)..."
                      className="mt-3 w-full rounded-xl border border-white/15 bg-slate-900 px-3.5 py-2 text-xs text-white placeholder:text-slate-400 outline-none focus:border-amber-400"
                    />

                    <div className="mt-3 grid max-h-56 gap-2 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-3">
                      {filteredCatalogue.map((exam) => {
                        const checked = selectedExamIds.includes(exam.id);
                        return (
                          <label
                            key={exam.id}
                            className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                              checked
                                ? "border-amber-400/70 bg-amber-400/15 text-amber-200"
                                : "border-white/10 bg-slate-900/70 text-slate-200 hover:border-white/25"
                            }`}
                          >
                            <span className="flex min-w-0 items-center gap-2.5">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleExamSelection(exam.id)}
                                className="h-4 w-4 accent-amber-400"
                              />
                              <span className="truncate">{exam.name}</span>
                            </span>
                            {checked && (
                              <span className="shrink-0 rounded bg-amber-400/20 px-1.5 py-0.5 text-[10px] font-extrabold text-amber-200">
                                Active
                              </span>
                            )}
                          </label>
                        );
                      })}
                      {!filteredCatalogue.length && (
                        <p className="col-span-full py-4 text-center text-xs text-slate-400">
                          No matching exam found for "{examSearch}".
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
                <div className="rounded-2xl border border-border bg-surface p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-text-secondary">Selected Exams</p>
                  <p className="mt-1.5 text-base font-extrabold text-emerald-600 dark:text-amber-200">
                    {selectedExams.length} {selectedExams.length === 1 ? "Exam" : "Exams"}
                  </p>
                  <p className="mt-1 truncate text-[11px] text-text-secondary">
                    {selectedExams.length ? selectedExams.map((e) => toShortExamLabel(e.name)).join(", ") : "None chosen yet"}
                  </p>
                </div>
                <div className="rounded-2xl border border-border bg-surface p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-text-secondary">Topic Coverage</p>
                  <p className="mt-1.5 text-base font-extrabold">{averageCoverage}%</p>
                  <p className="mt-1 text-[11px] text-text-secondary">Subject wise completion</p>
                </div>
                <div className="rounded-2xl border border-border bg-surface p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-text-secondary">Attempt Audit</p>
                  <p className="mt-1.5 text-base font-extrabold text-emerald-600 dark:text-amber-200">
                    {assessmentSummary.doneCount} Done · {assessmentSummary.skippedCount} Skipped
                  </p>
                  <p className="mt-1 truncate text-[11px] text-text-secondary">
                    {assessmentSummary.remainingCount} remaining in set
                  </p>
                </div>
              </div>

              {selectedExams.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-border bg-surface p-8 text-center">
                  <h2 className="text-base font-extrabold">Choose Your Target Examinations</h2>
                  <p className="mx-auto mt-1.5 max-w-lg text-xs text-text-secondary">
                    Select one or more exams from the picker so your PYQ Practice, Mock Test, Assessment, and Syllabus views show only relevant content.
                  </p>
                  <button
                    type="button"
                    onClick={() => setPickerOpen(true)}
                    className="mt-4 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-extrabold text-white shadow transition hover:bg-emerald-500 dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300"
                  >
                    Open Exam Picker
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h2 className="text-base font-extrabold tracking-tight">
                        Subject Wise and Topic Wise PYQ Practice
                      </h2>
                      <p className="text-xs text-text-secondary">
                        Showing practice tracks only for your selected target exams
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigateTab("syllabus")}
                      className="text-left text-xs font-bold text-emerald-600 hover:underline dark:text-amber-200"
                    >
                      Open syllabus view →
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setFocusedExamId("ALL");
                        setSelectedSubjectFilter("ALL");
                      }}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                        focusedExamId === "ALL"
                          ? "bg-emerald-600 text-white dark:bg-amber-400 dark:text-slate-950"
                          : "border border-border bg-surface text-text-secondary hover:text-text-primary"
                      }`}
                    >
                      All Selected ({selectedExams.length})
                    </button>

                    {selectedExams.map((exam) => (
                      <button
                        key={exam.id}
                        type="button"
                        onClick={() => {
                          setFocusedExamId(exam.id);
                          setSelectedSubjectFilter("ALL");
                        }}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                          focusedExamId === exam.id
                            ? "bg-emerald-600 text-white dark:bg-amber-400 dark:text-slate-950"
                            : "border border-border bg-surface text-text-secondary hover:text-text-primary"
                        }`}
                      >
                        {toShortExamLabel(exam.name)}
                      </button>
                    ))}
                  </div>

                  {availableSubjects.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="mr-1 text-[11px] font-bold text-text-secondary">Subject:</span>
                      <button
                        type="button"
                        onClick={() => setSelectedSubjectFilter("ALL")}
                        className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                          selectedSubjectFilter === "ALL"
                            ? "bg-slate-900 text-white dark:bg-amber-400/20 dark:text-amber-200 dark:border dark:border-amber-400/40"
                            : "border border-border bg-surface text-text-secondary hover:text-text-primary"
                        }`}
                      >
                        All Subjects
                      </button>
                      {availableSubjects.map((subj) => (
                        <button
                          key={subj}
                          type="button"
                          onClick={() => setSelectedSubjectFilter(subj)}
                          className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                            selectedSubjectFilter === subj
                              ? "bg-slate-900 text-white dark:bg-amber-400/20 dark:text-amber-200 dark:border dark:border-amber-400/40"
                              : "border border-border bg-surface text-text-secondary hover:text-text-primary"
                          }`}
                        >
                          {subj}
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {visibleTracks.map((track) => {
                      const examSlug = track.examId;
                      return (
                        <div
                          key={track.id}
                          className={`flex flex-col justify-between rounded-2xl border bg-gradient-to-br ${track.accent} bg-surface p-4 shadow-sm`}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <span className="rounded-full border border-border bg-background/80 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider dark:border-amber-400/30 dark:text-amber-200">
                                {toShortExamLabel(track.examName)}
                              </span>
                              <span className="text-[11px] font-semibold text-text-secondary">
                                {track.questions} Qs
                              </span>
                            </div>

                            <h3 className="mt-3 text-sm font-extrabold leading-snug">{track.subject}</h3>

                            <div className="mt-3 space-y-1.5">
                              {track.topics.map((tp) => (
                                <Link
                                  key={tp.topic}
                                  href={`/pyq?exam=${encodeURIComponent(examSlug)}&subject=${encodeURIComponent(track.subject)}&topic=${encodeURIComponent(tp.topic)}`}
                                  className="flex items-center justify-between rounded-xl border border-border/70 bg-background/75 px-2.5 py-1.5 text-[11px] transition hover:border-emerald-500/50 dark:hover:border-amber-400/50"
                                >
                                  <span className="truncate font-semibold text-text-primary">{tp.topic}</span>
                                  <span className="ml-2 shrink-0 font-bold text-emerald-600 dark:text-amber-200">
                                    {tp.accuracy}% acc
                                  </span>
                                </Link>
                              ))}
                            </div>
                          </div>

                          <div className="mt-4">
                            <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold text-text-secondary">
                              <span>Coverage ({track.tag})</span>
                              <span>{track.coverage}%</span>
                            </div>
                            <div className="h-1.5 w-full overflow-hidden rounded-full bg-background">
                              <div
                                className="h-full rounded-full bg-emerald-500 dark:bg-amber-400"
                                style={{ width: `${track.coverage}%` }}
                              />
                            </div>
                            <button
                              type="button"
                              onClick={() => navigateTab("pyq")}
                              className="mt-3.5 inline-flex items-center gap-1 text-xs font-bold text-emerald-600 hover:underline dark:text-amber-200"
                            >
                              Practice subject PYQs →
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </>
          )}

          {activeTab === "mock" && (
            <div className="space-y-4">
              <MockTestPageView defaultExam={defaultExamLabel} allowedExams={allowedExamLabels} />
            </div>
          )}

          {activeTab === "pyq" && (
  <div className="space-y-4">
    <PyqPageView defaultExam={defaultExamLabel} allowedExams={allowedExamLabels} />
  </div>
)}
{activeTab === "assessment" && (
            <div className="space-y-5">
              <div className="rounded-3xl border border-border bg-surface p-5 shadow-sm">
                <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-amber-200">
                  Live Exam &amp; Revision Audit
                </p>
                <h1 className="mt-1 text-xl font-extrabold tracking-tight">
                  PYQ and Mock Test Performance Assessment
                </h1>
                <p className="mt-1 text-xs text-text-secondary">
                  Real-time audit of your completed papers, accuracy trends, mistakes to fix, and scheduled revisions.
                </p>

                <div className="mt-4 grid grid-cols-2 gap-3.5 lg:grid-cols-4">
                  <button
                    type="button"
                    onClick={() => setAssessmentFilter("ALL")}
                    className="group relative flex flex-col justify-between overflow-hidden rounded-[18px] border border-emerald-200/85 border-l-4 border-l-emerald-500 bg-gradient-to-br from-[#D1FAE5]/90 via-[#ECFDF5]/75 to-[#FFFFFF] p-4 text-left text-slate-900 shadow-[0_6px_20px_-6px_rgba(5,150,105,0.12),inset_0_1px_0_rgba(255,255,255,0.85)] transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-300 dark:border-emerald-500/30 dark:border-l-emerald-400 dark:from-emerald-950/60 dark:via-emerald-950/30 dark:to-slate-900 dark:text-slate-100"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-base text-emerald-900 ring-1 ring-emerald-300/75 dark:bg-emerald-500/20 dark:text-emerald-200">
                        ✅
                      </span>
                      <span className="rounded-full border border-emerald-200/90 bg-white/85 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-900 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-200">
                        {realAttempts.length > 0
                          ? `${Math.round(realAttempts.reduce((s, a) => s + a.accuracy, 0) / realAttempts.length)}% Avg`
                          : "0% Acc"}
                      </span>
                    </div>
                    <div className="mt-3">
                      <p className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
                        {realAttempts.length} Completed
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-slate-600 dark:text-slate-400">
                        Submitted PYQ &amp; Mock papers
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setAssessmentFilter("REMAINING")}
                    className="group relative flex flex-col justify-between overflow-hidden rounded-[18px] border border-amber-200/85 border-l-4 border-l-amber-400 bg-gradient-to-br from-[#FEF3C7]/90 via-[#FFFBEB]/75 to-[#FFFFFF] p-4 text-left text-slate-900 shadow-[0_6px_20px_-6px_rgba(217,119,6,0.12),inset_0_1px_0_rgba(255,255,255,0.85)] transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-300 dark:border-amber-500/30 dark:border-l-amber-400 dark:from-amber-950/60 dark:via-amber-950/30 dark:to-slate-900 dark:text-slate-100"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-base text-amber-900 ring-1 ring-amber-300/75 dark:bg-amber-500/20 dark:text-amber-200">
                        ⏳
                      </span>
                      <span className="rounded-full border border-amber-200/90 bg-white/85 px-2.5 py-0.5 font-mono text-[10px] font-bold text-amber-900 dark:border-amber-400/30 dark:bg-amber-500/15 dark:text-amber-200">
                        Due Today
                      </span>
                    </div>
                    <div className="mt-3">
                      <p className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
                        {revisionQueue.filter((r) => r.dueLabel === "Due Today").length} To Revise
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-slate-600 dark:text-slate-400">
                        Papers below 60% accuracy
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateTab("pyq")}
                    className="group relative flex flex-col justify-between overflow-hidden rounded-[18px] border border-rose-200/85 border-l-4 border-l-rose-400 bg-gradient-to-br from-[#FFE4E6]/90 via-[#FFF1F2]/75 to-[#FFFFFF] p-4 text-left text-slate-900 shadow-[0_6px_20px_-6px_rgba(225,29,72,0.12),inset_0_1px_0_rgba(255,255,255,0.85)] transition-all duration-200 hover:-translate-y-0.5 hover:border-rose-300 dark:border-rose-500/30 dark:border-l-rose-400 dark:from-rose-950/60 dark:via-rose-950/30 dark:to-slate-900 dark:text-slate-100"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-rose-100 text-base text-rose-900 ring-1 ring-rose-300/75 dark:bg-rose-500/20 dark:text-rose-200">
                        ⚡
                      </span>
                      <span className="rounded-full border border-rose-200/90 bg-white/85 px-2.5 py-0.5 font-mono text-[10px] font-bold text-rose-900 dark:border-rose-400/30 dark:bg-rose-500/15 dark:text-rose-200">
                        SmartQuiz
                      </span>
                    </div>
                    <div className="mt-3">
                      <p className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
                        {savedMistakesCount} Mistakes
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-slate-600 dark:text-slate-400">
                        Wrong answers logged to fix
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateTab("syllabus")}
                    className="group relative flex flex-col justify-between overflow-hidden rounded-[18px] border border-sky-200/85 border-l-4 border-l-sky-400 bg-gradient-to-br from-[#E0F2FE]/90 via-[#F0F9FF]/75 to-[#FFFFFF] p-4 text-left text-slate-900 shadow-[0_6px_20px_-6px_rgba(2,132,199,0.12),inset_0_1px_0_rgba(255,255,255,0.85)] transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-300 dark:border-sky-500/30 dark:border-l-sky-400 dark:from-sky-950/60 dark:via-sky-950/30 dark:to-slate-900 dark:text-slate-100"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-sky-100 text-base text-sky-900 ring-1 ring-sky-300/75 dark:bg-sky-500/20 dark:text-sky-200">
                        🎯
                      </span>
                      <span className="rounded-full border border-sky-200/90 bg-white/85 px-2.5 py-0.5 font-mono text-[10px] font-bold text-sky-900 dark:border-sky-400/30 dark:bg-sky-500/15 dark:text-sky-200">
                        {selectedExams.length} Exams
                      </span>
                    </div>
                    <div className="mt-3">
                      <p className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
                        {averageCoverage}% Ready
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-slate-600 dark:text-slate-400">
                        Overall syllabus &amp; practice readiness
                      </p>
                    </div>
                  </button>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {[
                    { id: "ALL", label: `All Attempts (${realAttempts.length})` },
                    { id: "DONE", label: `Strong ≥75% (${realAttempts.filter((a) => a.accuracy >= 75).length})` },
                    { id: "REMAINING", label: `Needs Revision <75% (${realAttempts.filter((a) => a.accuracy < 75).length})` },
                  ].map((pill) => (
                    <button
                      key={pill.id}
                      type="button"
                      onClick={() => setAssessmentFilter(pill.id as "ALL" | "DONE" | "REMAINING" | "SKIPPED")}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                        assessmentFilter === pill.id
                          ? "bg-emerald-600 text-white dark:bg-amber-400 dark:text-slate-950"
                          : "border border-border bg-background text-text-secondary hover:text-text-primary"
                      }`}
                    >
                      {pill.label}
                    </button>
                  ))}
                </div>
              </div>

              {realAttempts.length === 0 ? (
                <div className="rounded-3xl border border-border bg-surface p-8 text-center shadow-sm">
                  <p className="text-base font-extrabold text-text-primary">No submitted PYQ or Mock Test attempts yet</p>
                  <p className="mx-auto mt-1 max-w-md text-xs text-text-secondary">
                    Attempt any PYQ paper or Mock Test from your selected target exams to unlock live accuracy audit, rank tracking, and spaced revision schedules.
                  </p>
                  <div className="mt-4 flex flex-wrap justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => navigateTab("pyq")}
                      className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-500"
                    >
                      Start PYQ Paper →
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateTab("mock")}
                      className="rounded-xl border border-border bg-background px-4 py-2 text-xs font-bold text-text-primary hover:border-emerald-500"
                    >
                      Take Mock Test →
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {realAttempts
                    .filter((att) => {
                      if (assessmentFilter === "DONE") return att.accuracy >= 75;
                      if (assessmentFilter === "REMAINING") return att.accuracy < 75;
                      return true;
                    })
                    .map((att) => (
                      <div
                        key={att.id}
                        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-surface p-4 shadow-xs"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold uppercase ${
                                att.mode === "PYQ"
                                  ? "bg-sky-500/15 text-sky-700 dark:text-sky-300"
                                  : "bg-amber-500/15 text-amber-800 dark:text-amber-300"
                              }`}
                            >
                              {att.mode}
                            </span>
                            <span className="text-[11px] font-bold text-emerald-700 dark:text-amber-200">
                              {att.exam}
                            </span>
                            <span className="text-[11px] text-text-secondary">
                              · Score {att.netScore.toFixed(2)}/{att.maxMarks} · Rank #{att.rank}
                            </span>
                          </div>
                          <p className="mt-1 text-sm font-bold text-text-primary">{att.paperTitle}</p>
                        </div>

                        <div className="flex items-center gap-2">
                          <span
                            className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
                              att.accuracy >= 75
                                ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                                : "bg-rose-500/15 text-rose-700 dark:text-rose-300"
                            }`}
                          >
                            {att.accuracy}% · {att.accuracy >= 75 ? "Strong" : "Revise"}
                          </span>
                          <button
                            type="button"
                            onClick={() => navigateTab(att.mode === "MOCK" ? "mock" : "pyq")}
                            className="rounded-xl border border-border bg-background px-3 py-1.5 text-[11px] font-bold hover:border-emerald-500 dark:hover:border-amber-400"
                          >
                            Re-attempt →
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "syllabus" && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-border bg-surface p-5 shadow-sm">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-amber-200">
                    Selected Target Exams Syllabus
                  </p>
                  <h1 className="mt-1 text-xl font-extrabold tracking-tight">
                    Official Syllabus Units &amp; Topics
                  </h1>
                  <p className="mt-1 text-xs text-text-secondary">
                    Showing authentic paper-wise units strictly for your selected target exams.
                  </p>
                </div>

                {/* Exam filter pills strictly from candidate's selected target exams */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setFocusedExamId("ALL")}
                    className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
                      focusedExamId === "ALL"
                        ? "bg-emerald-600 text-white dark:bg-amber-400 dark:text-slate-950"
                        : "border border-border bg-background text-text-secondary hover:text-text-primary"
                    }`}
                  >
                    All Selected ({selectedExams.length})
                  </button>
                  {selectedExams.map((ex) => {
                    const active = focusedExamId === ex.id;
                    return (
                      <button
                        key={ex.id}
                        type="button"
                        onClick={() => setFocusedExamId(ex.id)}
                        className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
                          active
                            ? "bg-emerald-600 text-white dark:bg-amber-400 dark:text-slate-950"
                            : "border border-border bg-background text-text-secondary hover:text-text-primary"
                        }`}
                      >
                        {toShortExamLabel(ex.name || ex.title)}
                      </button>
                    );
                  })}
                </div>
              </div>

              {activeSyllabusRecord ? (
                <div className="space-y-4 rounded-3xl border border-border bg-surface p-5 shadow-sm sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                    <div>
                      <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-emerald-700 dark:border-amber-400/35 dark:bg-amber-400/10 dark:text-amber-200">
                        {activeSyllabusRecord.conductingBody}
                      </span>
                      <h2 className="mt-2 text-lg font-extrabold">{activeSyllabusRecord.title}</h2>
                      <p className="mt-0.5 text-xs text-text-secondary">{activeSyllabusRecord.description}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveSyllabusRecord(null)}
                      className="rounded-xl border border-border bg-background px-3.5 py-2 text-xs font-bold text-text-primary transition hover:border-emerald-500/50"
                    >
                      ← Back to Units
                    </button>
                  </div>

                  <div className="space-y-4">
                    {activeSyllabusRecord.metadata.papers.map((paper, pIdx) => (
                      <div key={pIdx} className="rounded-2xl border border-border bg-background p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-2.5">
                          <h3 className="text-sm font-extrabold text-emerald-700 dark:text-amber-200">
                            {paper.name}
                          </h3>
                          <span className="text-[11px] font-bold text-text-secondary">
                            {(paper as { marks?: number | string; duration?: string }).marks ? `${(paper as { marks?: number | string }).marks} Marks` : ""} {(paper as { duration?: string }).duration ? `· ${(paper as { duration?: string }).duration}` : ""}
                          </span>
                        </div>
                        <div className="mt-3 grid gap-3 sm:grid-cols-2">
                          {paper.units.map((u, uIdx) => (
                            <div key={uIdx} className="rounded-xl border border-border/80 bg-surface p-3">
                              <p className="text-xs font-extrabold">{u.title}</p>
                              <ul className="mt-2 space-y-1 text-xs text-text-secondary">
                                {u.topics.map((tp, tIdx) => (
                                  <li key={tIdx} className="flex items-start gap-1.5">
                                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500 dark:bg-amber-300" />
                                    <span>{tp}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {visibleTracks.map((track) => {
                    const matchedRecord = findMatchingSyllabusRecord(
                      track.examId,
                      catalogueById.get(track.examId)
                    );
                    return (
                      <div
                        key={track.id}
                        className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-4 shadow-sm"
                      >
                        <div>
                          <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-700 dark:border-amber-400/35 dark:bg-amber-400/10 dark:text-amber-200">
                            {toShortExamLabel(track.examName)}
                          </span>
                          <h2 className="mt-2.5 text-sm font-extrabold">{track.subject}</h2>
                          <p className="mt-0.5 text-[11px] text-text-secondary">{track.tag}</p>
                          <ul className="mt-3 space-y-1.5 text-xs">
                            {track.topics.slice(0, 4).map((tp) => (
                              <li key={tp.topic} className="rounded-xl border border-border/70 bg-background px-2.5 py-1.5">
                                <span className="font-semibold">{tp.topic}</span>
                              </li>
                            ))}
                            {track.topics.length > 4 && (
                              <li className="px-1 text-[11px] font-bold text-text-secondary">
                                +{track.topics.length - 4} more official topics
                              </li>
                            )}
                          </ul>
                        </div>
                        <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs">
                          <span className="font-bold text-text-secondary">{track.topics.length} Topics</span>
                          {matchedRecord ? (
                            <button
                              type="button"
                              onClick={() => setActiveSyllabusRecord(matchedRecord)}
                              className="font-bold text-emerald-600 hover:underline dark:text-amber-200"
                            >
                              Full blueprint →
                            </button>
                          ) : (
                            <Link
                              href={`/syllabus/${encodeURIComponent(track.examId)}`}
                              className="font-bold text-emerald-600 hover:underline dark:text-amber-200"
                            >
                              Full blueprint →
                            </Link>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {activeTab === "settings" && (
            <div className="mx-auto max-w-4xl space-y-6">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-600 dark:text-amber-200">
                  Account &amp; Exam Preferences
                </p>
                <h1 className="mt-1 text-2xl font-extrabold tracking-tight">Candidate Settings</h1>
                <p className="mt-1 text-xs text-text-secondary">
                  Manage your target examinations, study mode defaults, security credentials, and account status.
                </p>
              </div>

              {/* 1. PROFILE AND TARGET EXAMINATIONS */}
              <form onSubmit={handleSaveProfile} className="space-y-4 rounded-3xl border border-border bg-surface p-6 shadow-sm">
                <div className="flex items-center justify-between border-b border-border/70 pb-3">
                  <div>
                    <h2 className="text-sm font-extrabold">Profile and Target Examinations</h2>
                    <p className="text-[11px] text-text-secondary">Your dashboard, PYQ, Mock Test, and Syllabus tabs filter strictly by these exams.</p>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="settings-name" className="mb-1.5 block text-xs font-bold text-text-secondary">
                      Candidate Full Name
                    </label>
                    <input
                      id="settings-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-emerald-500 dark:focus:border-amber-400"
                    />
                  </div>

                  <div className="relative">
                    <label htmlFor="settings-exam-dropdown-btn" className="mb-1.5 block text-xs font-bold text-text-secondary">
                      Target Examinations ({selectedExamIds.length} selected)
                    </label>
                    <button
                      id="settings-exam-dropdown-btn"
                      type="button"
                      onClick={() => setPickerOpen((prev) => !prev)}
                      className="flex w-full items-center justify-between rounded-xl border border-border bg-background px-3.5 py-2.5 text-left text-sm font-semibold text-text-primary outline-none transition hover:border-emerald-500 dark:hover:border-amber-400"
                    >
                      <span className="truncate">
                        {selectedExams.length
                          ? selectedExams.map((ex) => toShortExamLabel(ex.name)).join(", ")
                          : "Select target exams from dropdown"}
                      </span>
                      <span className="ml-2 shrink-0 text-xs font-bold text-emerald-600 dark:text-amber-200">
                        {pickerOpen ? "Hide ▲" : "Select ▼"}
                      </span>
                    </button>

                    {pickerOpen && (
                      <div className="mt-2 rounded-2xl border border-border bg-surface p-3 shadow-xl">
                        <div className="flex items-center justify-between gap-2 pb-2">
                          <input
                            type="search"
                            value={examSearch}
                            onChange={(e) => setExamSearch(e.target.value)}
                            placeholder="Search exams to tick multiple..."
                            className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs text-text-primary outline-none focus:border-emerald-500 dark:focus:border-amber-400"
                          />
                          {selectedExamIds.length > 0 && (
                            <button
                              type="button"
                              onClick={() => void persistSelectedExams([])}
                              className="shrink-0 rounded-lg border border-border px-2.5 py-1.5 text-[11px] font-bold text-text-secondary hover:text-text-primary"
                            >
                              Clear
                            </button>
                          )}
                        </div>

                        <div className="max-h-60 space-y-1 overflow-y-auto pr-1">
                          {filteredCatalogue.map((exam) => {
                            const checked = selectedExamIds.includes(exam.id);
                            return (
                              <label
                                key={exam.id}
                                className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2 text-xs font-bold transition ${
                                  checked
                                    ? "bg-emerald-500/15 text-emerald-700 dark:bg-amber-400/15 dark:text-amber-200"
                                    : "text-text-primary hover:bg-background"
                                }`}
                              >
                                <span className="flex min-w-0 items-center gap-2.5">
                                  <input
                                    type="checkbox"
                                    checked={checked}
                                    onChange={() => toggleExamSelection(exam.id)}
                                    className="h-4 w-4 accent-emerald-600 dark:accent-amber-400"
                                  />
                                  <span className="truncate">{exam.name}</span>
                                </span>
                                {checked && (
                                  <span className="shrink-0 text-[10px] font-extrabold uppercase">
                                    Selected
                                  </span>
                                )}
                              </label>
                            );
                          })}
                          {!filteredCatalogue.length && (
                            <p className="py-3 text-center text-xs text-text-secondary">
                              No matching exam found.
                            </p>
                          )}
                        </div>
                      </div>
                    )}

                    {selectedExams.length > 0 && (
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {selectedExams.map((ex) => (
                          <span
                            key={ex.id}
                            className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-bold text-emerald-700 dark:border-amber-400/35 dark:bg-amber-400/10 dark:text-amber-200"
                          >
                            <span>{toShortExamLabel(ex.name)}</span>
                            <button
                              type="button"
                              onClick={() => toggleExamSelection(ex.id)}
                              aria-label={`Remove ${ex.name}`}
                              className="hover:text-rose-500"
                            >
                              ×
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex justify-end pt-1">
                  <button
                    type="submit"
                    disabled={savingProfile}
                    className="rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white shadow transition hover:bg-emerald-500 disabled:opacity-60 dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300"
                  >
                    {savingProfile ? "Saving..." : "Save Profile Changes"}
                  </button>
                </div>
              </form>

              {/* 2. STUDY & EXAM WORKSPACE PREFERENCES */}
              <div className="space-y-4 rounded-3xl border border-border bg-surface p-6 shadow-sm">
                <div className="border-b border-border/70 pb-3">
                  <h2 className="text-sm font-extrabold">Study &amp; Exam Workspace Preferences</h2>
                  <p className="text-[11px] text-text-secondary">Customize your default practice interface, medium, and daily question target.</p>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <p className="mb-1.5 text-xs font-bold text-text-secondary">Default Practice Mode</p>
                    <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-border bg-background p-1">
                      {(["CBT", "TUTOR"] as const).map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => {
                            setPrefPracticeMode(m);
                            localStorage.setItem("sarjom_pref_mode", m);
                            setStatusMsg(`Default practice mode set to ${m === "CBT" ? "CBT Exam Mode" : "Tutor Mode"}.`);
                          }}
                          className={`rounded-lg py-2 text-xs font-bold transition ${
                            prefPracticeMode === m
                              ? "bg-emerald-600 text-white shadow-xs dark:bg-amber-400 dark:text-slate-950"
                              : "text-text-secondary hover:text-text-primary"
                          }`}
                        >
                          {m === "CBT" ? "CBT Mode" : "Tutor Mode"}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="mb-1.5 text-xs font-bold text-text-secondary">Question Medium</p>
                    <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-border bg-background p-1">
                      {(["EN", "OD_EN"] as const).map((lang) => (
                        <button
                          key={lang}
                          type="button"
                          onClick={() => {
                            setPrefLanguage(lang);
                            localStorage.setItem("sarjom_pref_lang", lang);
                            setStatusMsg(`Question medium updated to ${lang === "EN" ? "English" : "Odia + English"}.`);
                          }}
                          className={`rounded-lg py-2 text-xs font-bold transition ${
                            prefLanguage === lang
                              ? "bg-emerald-600 text-white shadow-xs dark:bg-amber-400 dark:text-slate-950"
                              : "text-text-secondary hover:text-text-primary"
                          }`}
                        >
                          {lang === "EN" ? "English" : "Odia / Eng"}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="mb-1.5 text-xs font-bold text-text-secondary">Daily Question Target</p>
                    <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-border bg-background p-1">
                      {[30, 50, 100].map((goal) => (
                        <button
                          key={goal}
                          type="button"
                          onClick={() => {
                            setPrefDailyGoal(goal);
                            localStorage.setItem("sarjom_pref_goal", String(goal));
                            setStatusMsg(`Daily practice target updated to ${goal} questions.`);
                          }}
                          className={`rounded-lg py-2 text-xs font-bold transition ${
                            prefDailyGoal === goal
                              ? "bg-emerald-600 text-white shadow-xs dark:bg-amber-400 dark:text-slate-950"
                              : "text-text-secondary hover:text-text-primary"
                          }`}
                        >
                          {goal} Qs
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* 3. EMAIL AND PASSWORD */}
              <form onSubmit={handleSaveSecurity} className="space-y-4 rounded-3xl border border-border bg-surface p-6 shadow-sm">
                <div className="border-b border-border/70 pb-3">
                  <h2 className="text-sm font-extrabold">Email and Password</h2>
                  <p className="text-[11px] text-text-secondary">Keep your sign-in email and password secure.</p>
                </div>

                <div>
                  <label htmlFor="settings-email" className="mb-1.5 block text-xs font-bold text-text-secondary">
                    Email Address
                  </label>
                  <input
                    id="settings-email"
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-emerald-500 dark:focus:border-amber-400"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <div className="mb-1.5 flex items-center justify-between">
                      <label htmlFor="settings-new-pass" className="text-xs font-bold text-text-secondary">
                        New Password (optional)
                      </label>
                      {newPassword.length > 0 && (
                        <span className={`text-[10px] font-bold ${newPassword.length >= 8 ? "text-emerald-600" : "text-amber-600"}`}>
                          {newPassword.length >= 8 ? "Strong length" : `${8 - newPassword.length} chars left`}
                        </span>
                      )}
                    </div>
                    <div className="relative">
                      <input
                        id="settings-new-pass"
                        type={showNewPass ? "text" : "password"}
                        minLength={8}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="Minimum 8 characters"
                        className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 pr-14 text-sm outline-none focus:border-emerald-500 dark:focus:border-amber-400"
                      />
                      <button
                        type="button"
                        onClick={() => setShowNewPass((p) => !p)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] font-bold text-text-secondary hover:text-text-primary"
                      >
                        {showNewPass ? "Hide" : "Show"}
                      </button>
                    </div>
                  </div>

                  <div>
                    <div className="mb-1.5 flex items-center justify-between">
                      <label htmlFor="settings-confirm-pass" className="text-xs font-bold text-text-secondary">
                        Confirm New Password
                      </label>
                      {confirmPassword.length > 0 && (
                        <span className={`text-[10px] font-bold ${newPassword === confirmPassword ? "text-emerald-600" : "text-rose-500"}`}>
                          {newPassword === confirmPassword ? "Passwords match" : "Does not match"}
                        </span>
                      )}
                    </div>
                    <div className="relative">
                      <input
                        id="settings-confirm-pass"
                        type={showConfirmPass ? "text" : "password"}
                        minLength={8}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Re enter new password"
                        className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 pr-14 text-sm outline-none focus:border-emerald-500 dark:focus:border-amber-400"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPass((p) => !p)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] font-bold text-text-secondary hover:text-text-primary"
                      >
                        {showConfirmPass ? "Hide" : "Show"}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end pt-1">
                  <button
                    type="submit"
                    disabled={savingSecurity}
                    className="rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white shadow transition hover:bg-emerald-500 disabled:opacity-60 dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300"
                  >
                    {savingSecurity ? "Updating..." : "Update Email or Password"}
                  </button>
                </div>
              </form>

              {/* 4. SAFE TWO-STEP ACCOUNT DELETION */}
              <div className="rounded-3xl border border-rose-500/30 bg-rose-500/5 p-6">
                <h2 className="text-sm font-extrabold text-rose-600 dark:text-rose-300">Delete Account</h2>
                <p className="mt-1 text-xs text-text-secondary">
                  Permanently remove your candidate profile, saved preferences, and login credentials from SARJOM EXAM. This action cannot be undone.
                </p>

                {!deleteConfirmOpen ? (
                  <button
                    type="button"
                    onClick={() => setDeleteConfirmOpen(true)}
                    className="mt-4 rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-bold text-white shadow transition hover:bg-rose-500"
                  >
                    Delete My Account Permanently
                  </button>
                ) : (
                  <div className="mt-4 space-y-3 rounded-2xl border border-rose-500/35 bg-surface p-4">
                    <p className="text-xs font-bold text-rose-600 dark:text-rose-300">
                      Type <span className="rounded bg-rose-500/15 px-1.5 py-0.5 font-mono">DELETE</span> below to confirm permanent account removal:
                    </p>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <input
                        type="text"
                        value={deleteConfirmText}
                        onChange={(e) => setDeleteConfirmText(e.target.value)}
                        placeholder="Type DELETE"
                        className="w-48 rounded-xl border border-rose-500/40 bg-background px-3 py-2 font-mono text-xs font-bold uppercase outline-none focus:border-rose-500"
                      />
                      <button
                        type="button"
                        disabled={deleting || deleteConfirmText.trim() !== "DELETE"}
                        onClick={handleDeleteAccount}
                        className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white shadow transition hover:bg-rose-500 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {deleting ? "Deleting Account..." : "Confirm Permanent Delete"}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setDeleteConfirmOpen(false);
                          setDeleteConfirmText("");
                        }}
                        className="rounded-xl border border-border bg-background px-3.5 py-2 text-xs font-bold text-text-secondary hover:text-text-primary"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </section>
        <footer className="mt-8 border-t border-border/70 px-4 py-4 text-xs text-text-secondary sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span>© 2026 SARJOM EXAM. Candidate Study Workspace.</span>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/exams" className="hover:text-text-primary">Exams</Link>
              <Link href="/syllabus" className="hover:text-text-primary">Syllabus</Link>
              <Link href="/tools" className="hover:text-text-primary">Prep Tools</Link>
              <Link href="/updates" className="hover:text-text-primary">Updates</Link>
            </div>
          </div>
        </footer>
        </div>
      </div>

      {deleteModalOpen && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget && !deleting) setDeleteModalOpen(false);
          }}
        >
          <div className="w-full max-w-md rounded-3xl border border-rose-500/30 bg-surface p-6 shadow-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-rose-500">Permanent Action</p>
            <h2 className="mt-1 text-lg font-extrabold">Confirm Account Deletion</h2>
            <p className="mt-2 text-xs leading-relaxed text-text-secondary">
              Type <span className="font-extrabold text-text-primary">DELETE</span> below to permanently delete your account ({user?.email}).
            </p>

            <input
              type="text"
              value={deleteConfirmText}
              onChange={(e) => setDeleteConfirmText(e.target.value)}
              placeholder="Type DELETE"
              className="mt-4 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm font-bold outline-none focus:border-rose-500"
            />

            <div className="mt-5 flex items-center justify-end gap-2.5">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setDeleteModalOpen(false)}
                className="rounded-xl border border-border px-4 py-2 text-xs font-bold text-text-secondary hover:text-text-primary"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting || deleteConfirmText.trim() !== "DELETE"}
                onClick={handleDeleteAccount}
                className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-rose-500 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {deleting ? "Deleting..." : "Delete Account"}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-background px-4">
          <div className="rounded-2xl border border-border bg-surface px-6 py-4 text-sm font-semibold text-text-secondary">
            Loading candidate workspace...
          </div>
        </main>
      }
    >
      <DashboardWorkspace />
    </Suspense>
  );
}