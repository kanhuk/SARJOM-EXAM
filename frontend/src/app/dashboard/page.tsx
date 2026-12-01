"use client";

import { supabase } from "@/lib/supabase";
import { toShortExamLabel } from "@/lib/shortExamLabel";
import PyqPageView from "@/components/PyqPageView";
import MockTestPageView from "@/components/MockTestPageView";
import Link from "next/link";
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
  const [savingSecurity, setSavingSecurity] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    setHour(new Date().getHours());
  }, []);

  useEffect(() => {
    setActiveTab(parseTab(searchParams.get("tab")));
  }, [searchParams]);

  function navigateTab(tab: ActiveTab) {
    setActiveTab(tab);
    if (tab === "overview") router.replace("/dashboard");
    else router.replace(`/dashboard?tab=${tab}`);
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
      <main className="flex min-h-[calc(100vh-4.5rem)] items-center justify-center bg-background px-4">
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
    "bg-emerald-600 text-white shadow-sm dark:bg-amber-400/15 dark:text-amber-900 dark:text-amber-200 dark:border dark:border-amber-400/45";

  return (
    <main className="min-h-[calc(100vh-4.5rem)] bg-background text-text-primary">
      <div className="flex min-h-[calc(100vh-4.5rem)] w-full flex-col gap-4 px-3 py-4 sm:px-5 lg:flex-row lg:gap-5 lg:px-6">
        {sidebarOpen && (
          <aside className="flex w-full shrink-0 flex-col justify-between rounded-3xl border border-border bg-surface p-4 shadow-sm transition-all duration-200 lg:w-fit lg:max-w-[235px] lg:self-start lg:gap-4">
            <div>
              <div className="flex items-center justify-between gap-2 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-3 dark:border-amber-400/20 dark:bg-amber-400/5">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 text-sm font-black text-white dark:from-amber-400 dark:to-amber-600 dark:text-slate-950">
                    {displayName.charAt(0).toUpperCase()}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-extrabold">{displayName}</p>
                    <p className="truncate text-[11px] text-text-secondary">{user?.email}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  aria-label="Close candidate sidebar"
                  title="Close sidebar"
                  className="inline-flex h-8 w-8 shrink-0 flex-col items-center justify-center gap-1 rounded-xl border border-border bg-background text-text-primary transition hover:border-emerald-500/50 dark:hover:border-amber-400/60"
                >
                  <span className="h-0.5 w-4 rounded-full bg-current" />
                  <span className="h-0.5 w-4 rounded-full bg-current" />
                  <span className="h-0.5 w-4 rounded-full bg-current" />
                </button>
              </div>

              <nav aria-label="Candidate workspace navigation" className="mt-5 space-y-1.5">
                {navItems.map((item) => {
                  const isActive = activeTab === item.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => navigateTab(item.key)}
                      className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs font-bold transition ${
                        isActive
                          ? activeNavClass
                          : "text-text-secondary hover:bg-background hover:text-text-primary dark:hover:text-amber-900 dark:text-amber-200"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span
                        className={`rounded-md px-1.5 py-0.5 text-[10px] font-extrabold ${
                          isActive
                            ? "bg-white/15 dark:bg-amber-400/20 dark:text-amber-900 dark:text-amber-200"
                            : "opacity-75"
                        }`}
                      >
                        {item.badge}
                      </span>
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="mt-6 space-y-2 border-t border-border pt-4">
              <button
                type="button"
                onClick={handleSignOut}
                className="flex w-full items-center justify-between rounded-xl border border-border bg-background px-3.5 py-2.5 text-xs font-bold text-text-primary transition hover:border-emerald-500/40 dark:hover:border-amber-400/45"
              >
                <span>Sign out</span>
                <span aria-hidden="true">→</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setDeleteConfirmText("");
                  setDeleteModalOpen(true);
                }}
                className="flex w-full items-center justify-between rounded-xl border border-rose-500/25 bg-rose-500/10 px-3.5 py-2.5 text-xs font-bold text-rose-500 transition hover:bg-rose-500/20"
              >
                <span>Delete account</span>
                <span aria-hidden="true">!</span>
              </button>
            </div>
          </aside>
        )}

        <section className="min-w-0 flex-1 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-surface px-3.5 py-2.5 shadow-sm">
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
              <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-bold text-emerald-600 dark:border-amber-400/35 dark:bg-amber-400/10 dark:text-amber-900 dark:text-amber-200">
                {selectedExams.length} {selectedExams.length === 1 ? "exam" : "exams"} active
              </span>
              <span className="text-[11px] font-semibold text-text-secondary">
                Accuracy {assessmentSummary.accuracyPct}%
              </span>
            </div>
          </div>

          {statusMsg && (
            <p role="status" className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs font-semibold text-emerald-600 dark:border-amber-400/35 dark:bg-amber-400/10 dark:text-amber-900 dark:text-amber-200">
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
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
                <Link
                  href="/pyq"
                  className="rounded-2xl border border-rose-500/25 bg-gradient-to-br from-rose-500/10 to-surface p-4 transition hover:border-rose-500/50"
                >
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-rose-400">
                    My Bookmarks
                  </p>
                  <p className="mt-1 text-2xl font-black text-text-primary">{savedBookmarksCount} Saved</p>
                  <p className="mt-0.5 text-xs text-text-secondary">Pinned tricky PYQs synced to cloud</p>
                </Link>

                <Link
                  href="/pyq"
                  className="rounded-2xl border border-violet-500/25 bg-gradient-to-br from-violet-500/10 to-surface p-4 transition hover:border-violet-500/50"
                >
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-violet-400">
                    Mistakes Notebook
                  </p>
                  <p className="mt-1 text-2xl font-black text-text-primary">{savedMistakesCount} To Fix</p>
                  <p className="mt-0.5 text-xs text-text-secondary">Auto-logged wrong answers for SmartQuiz</p>
                </Link>

                <Link
                  href="/pyq"
                  className="rounded-2xl border border-sky-500/25 bg-gradient-to-br from-sky-500/10 to-surface p-4 transition hover:border-sky-500/50"
                >
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-sky-400">
                    Memory Heatmap
                  </p>
                  <p className="mt-1 text-2xl font-black text-text-primary">
                    {realAttempts.length > 0
                      ? `${Math.round(realAttempts.reduce((s, a) => s + a.accuracy, 0) / realAttempts.length)}% Avg`
                      : "Ready"}
                  </p>
                  <p className="mt-0.5 text-xs text-text-secondary">Topic-level strong &amp; weak zone tracker</p>
                </Link>

                <div className="rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/15 to-surface p-4">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                    Tests &amp; PYQs Completed
                  </p>
                  <p className="mt-1 text-2xl font-black text-text-primary">{realAttempts.length} Attempts</p>
                  <p className="mt-0.5 text-xs text-text-secondary">
                    {realAttempts.length > 0
                      ? `Best Rank: #${Math.min(...realAttempts.map((a) => a.rank))}`
                      : "Submit a PYQ or Mock to unlock rank"}
                  </p>
                </div>
              </div>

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

              <div className="relative overflow-hidden rounded-3xl border border-emerald-500/25 bg-gradient-to-r from-[#0e2920] via-[#13382c] to-[#1d4c3b] p-6 text-white shadow-lg sm:p-8 dark:border-amber-400/20">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-300 dark:text-amber-900 dark:text-amber-200">
                      {todayFormatted}
                    </p>
                    <h1 className="mt-1.5 text-2xl font-extrabold tracking-tight sm:text-3xl">
                      {greeting}, {firstName}!
                    </h1>
                    <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-emerald-100/85 sm:text-sm">
                      {subtitle}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      {selectedExams.map((exam) => (
                        <span
                          key={exam.id}
                          className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/40 bg-amber-400/15 px-3 py-1 text-[11px] font-bold text-amber-900 dark:text-amber-200"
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
                        className="rounded-full border border-amber-300/45 bg-amber-400/15 px-3.5 py-1 text-[11px] font-extrabold text-amber-900 dark:text-amber-200 transition hover:bg-amber-400/25"
                      >
                        {pickerOpen ? "Close Exam Picker" : "+ Add Target Exam"}
                      </button>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => router.push("/pyq")}
                      className="rounded-xl bg-emerald-400 px-4 py-2.5 text-xs font-extrabold text-slate-950 shadow transition hover:bg-emerald-300 dark:bg-amber-400 dark:hover:bg-amber-300"
                    >
                      Start PYQ Drill →
                    </button>
                    <button
                      type="button"
                      onClick={() => router.push("/mock-test")}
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
                                ? "border-amber-400/70 bg-amber-400/15 text-amber-900 dark:text-amber-200"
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
                              <span className="shrink-0 rounded bg-amber-400/20 px-1.5 py-0.5 text-[10px] font-extrabold text-amber-900 dark:text-amber-200">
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
                  <p className="mt-1.5 text-base font-extrabold text-emerald-600 dark:text-amber-900 dark:text-amber-200">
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
                  <p className="mt-1.5 text-base font-extrabold text-emerald-600 dark:text-amber-900 dark:text-amber-200">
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
                      className="text-left text-xs font-bold text-emerald-600 hover:underline dark:text-amber-900 dark:text-amber-200"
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
                            ? "bg-slate-900 text-white dark:bg-amber-400/20 dark:text-amber-900 dark:text-amber-200 dark:border dark:border-amber-400/40"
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
                              ? "bg-slate-900 text-white dark:bg-amber-400/20 dark:text-amber-900 dark:text-amber-200 dark:border dark:border-amber-400/40"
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
                              <span className="rounded-full border border-border bg-background/80 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider dark:border-amber-400/30 dark:text-amber-900 dark:text-amber-200">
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
                                  <span className="ml-2 shrink-0 font-bold text-emerald-600 dark:text-amber-900 dark:text-amber-200">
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
                              onClick={() => router.push("/pyq")}
                              className="mt-3.5 inline-flex items-center gap-1 text-xs font-bold text-emerald-600 hover:underline dark:text-amber-900 dark:text-amber-200"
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
              <MockTestPageView
                defaultExam={selectedExams[0]?.name || selectedExams[0]?.title}
                allowedExams={selectedExams.map((e) => e.name || e.title).filter(Boolean)}
              />
            </div>
          )}

          {activeTab === "pyq" && (
  <div className="space-y-4">
    <PyqPageView defaultExam={selectedExams[0]?.name || selectedExams[0]?.title} allowedExams={selectedExams.map((e) => e.name || e.title).filter(Boolean)} />
  </div>
)}
{activeTab === "assessment" && (
            <div className="space-y-5">
              <div className="rounded-3xl border border-border bg-surface p-5 shadow-sm">
                <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-amber-900 dark:text-amber-200">
                  Progress & Skip Audit
                </p>
                <h1 className="mt-1 text-xl font-extrabold tracking-tight">
                  PYQ and Mock Test Assessment
                </h1>
                <p className="mt-1 text-xs text-text-secondary">
                  Track your attempted, pending, and skipped questions across PYQs and Mock Tests.
                </p>

                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div className="rounded-2xl border border-border bg-background p-3.5">
                    <p className="text-[11px] font-bold text-text-secondary">Completed (Attempted)</p>
                    <p className="mt-1 text-lg font-extrabold text-emerald-600 dark:text-amber-900 dark:text-amber-200">
                      {assessmentSummary.doneCount}
                    </p>
                    <p className="text-[11px] text-text-secondary">
                      {assessmentSummary.correctCount} correct · {assessmentSummary.accuracyPct}% acc
                    </p>
                  </div>

                  <div className="rounded-2xl border border-border bg-background p-3.5">
                    <p className="text-[11px] font-bold text-text-secondary">Pending (Remaining)</p>
                    <p className="mt-1 text-lg font-extrabold">{assessmentSummary.remainingCount}</p>
                    <p className="text-[11px] text-text-secondary">Unattempted items</p>
                  </div>

                  <div className="rounded-2xl border border-amber-400/30 bg-amber-400/5 p-3.5">
                    <p className="text-[11px] font-bold text-amber-700 dark:text-amber-900 dark:text-amber-200">
                      Skipped Questions
                    </p>
                    <p className="mt-1 text-lg font-extrabold text-amber-700 dark:text-amber-900 dark:text-amber-200">
                      {assessmentSummary.skippedCount}
                    </p>
                    <p className="text-[11px] text-text-secondary">Marked skipped in drill</p>
                  </div>

                  <div className="rounded-2xl border border-border bg-background p-3.5">
                    <p className="text-[11px] font-bold text-text-secondary">Total Question Pool</p>
                    <p className="mt-1 text-lg font-extrabold">{assessmentSummary.total}</p>
                    <p className="text-[11px] text-text-secondary">PYQ + Mock combined</p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {(
                    [
                      { id: "ALL", label: `All (${assessmentSummary.total})` },
                      { id: "DONE", label: `Done (${assessmentSummary.doneCount})` },
                      { id: "REMAINING", label: `Remaining (${assessmentSummary.remainingCount})` },
                      { id: "SKIPPED", label: `Skipped (${assessmentSummary.skippedCount})` },
                    ] as const
                  ).map((pill) => (
                    <button
                      key={pill.id}
                      type="button"
                      onClick={() => setAssessmentFilter(pill.id)}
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

              <div className="space-y-2.5">
                {assessmentSummary.rows
                  .filter((r) => assessmentFilter === "ALL" || r.status === assessmentFilter)
                  .map(({ item, status }) => (
                    <div
                      key={item.id}
                      className="flex flex-col justify-between gap-3 rounded-2xl border border-border bg-surface p-4 sm:flex-row sm:items-center"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-md bg-background px-2 py-0.5 text-[10px] font-extrabold text-text-secondary">
                            {item.kind}
                          </span>
                          <span className="text-xs font-extrabold text-emerald-700 dark:text-amber-900 dark:text-amber-200">
                            {item.examLabel}
                          </span>
                          <span className="text-xs font-semibold text-text-secondary">
                            · {item.subject} · {item.topic}
                          </span>
                        </div>
                        <p className="mt-1 truncate text-xs font-bold">{item.question}</p>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <span
                          className={`rounded-full px-2.5 py-1 text-[10px] font-extrabold ${
                            status === "DONE"
                              ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                              : status === "SKIPPED"
                                ? "bg-amber-400/20 text-amber-700 dark:text-amber-900 dark:text-amber-200"
                                : "bg-background text-text-secondary border border-border"
                          }`}
                        >
                          {status === "DONE" ? "Attempted" : status === "SKIPPED" ? "Skipped" : "Remaining"}
                        </span>
                        <button
                          type="button"
                          onClick={() => (item.kind === "PYQ" ? router.push("/pyq") : router.push("/mock-test"))}
                          className="rounded-xl border border-border bg-background px-3 py-1.5 text-[11px] font-bold hover:border-amber-400"
                        >
                          Practice →
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {activeTab === "syllabus" && (
            <div className="space-y-5">
              <div className="rounded-3xl border border-border bg-surface p-5 shadow-sm">
                <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-amber-900 dark:text-amber-200">
                  Selected Exams Syllabus
                </p>
                <h1 className="mt-1 text-xl font-extrabold tracking-tight">
                  Syllabus Units and Topics
                </h1>
                <p className="mt-1 text-xs text-text-secondary">
                  Filtered strictly to your selected target exams. Open full official syllabus blueprint anytime.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {visibleTracks.map((track) => (
                  <div
                    key={track.id}
                    className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-4 shadow-sm"
                  >
                    <div>
                      <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-700 dark:border-amber-400/35 dark:bg-amber-400/10 dark:text-amber-900 dark:text-amber-200">
                        {toShortExamLabel(track.examName)}
                      </span>
                      <h2 className="mt-2.5 text-sm font-extrabold">{track.subject}</h2>
                      <p className="mt-0.5 text-[11px] text-text-secondary">{track.tag}</p>
                      <ul className="mt-3 space-y-1.5 text-xs">
                        {track.topics.map((tp) => (
                          <li key={tp.topic} className="rounded-xl border border-border/70 bg-background px-2.5 py-1.5">
                            <span className="font-semibold">{tp.topic}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs">
                      <span className="font-bold text-text-secondary">{track.coverage}% covered</span>
                      <Link
                        href={`/syllabus/${encodeURIComponent(track.examId)}`}
                        className="font-bold text-emerald-600 hover:underline dark:text-amber-900 dark:text-amber-200"
                      >
                        Full blueprint →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "settings" && (
            <div className="space-y-6">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-600 dark:text-amber-900 dark:text-amber-200">
                  Account Preferences
                </p>
                <h1 className="mt-1 text-2xl font-extrabold tracking-tight">Candidate Settings</h1>
                <p className="mt-1 text-xs text-text-secondary">
                  Update your display name, selected target exams, email address, or password.
                </p>
              </div>

              <form onSubmit={handleSaveProfile} className="space-y-4 rounded-3xl border border-border bg-surface p-6 shadow-sm">
                <h2 className="text-sm font-extrabold">Profile and Target Examinations</h2>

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
                      <span className="ml-2 shrink-0 text-xs font-bold text-emerald-600 dark:text-amber-900 dark:text-amber-200">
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
                                    ? "bg-emerald-500/15 text-emerald-700 dark:bg-amber-400/15 dark:text-amber-900 dark:text-amber-200"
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
                            className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-bold text-emerald-700 dark:border-amber-400/35 dark:bg-amber-400/10 dark:text-amber-900 dark:text-amber-200"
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

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={savingProfile}
                    className="rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white shadow transition hover:bg-emerald-500 disabled:opacity-60 dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300"
                  >
                    {savingProfile ? "Saving..." : "Save Profile Changes"}
                  </button>
                </div>
              </form>

              <form onSubmit={handleSaveSecurity} className="space-y-4 rounded-3xl border border-border bg-surface p-6 shadow-sm">
                <h2 className="text-sm font-extrabold">Email and Password</h2>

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
                    <label htmlFor="settings-new-pass" className="mb-1.5 block text-xs font-bold text-text-secondary">
                      New Password (optional)
                    </label>
                    <input
                      id="settings-new-pass"
                      type="password"
                      minLength={8}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Minimum 8 characters"
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-emerald-500 dark:focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label htmlFor="settings-confirm-pass" className="mb-1.5 block text-xs font-bold text-text-secondary">
                      Confirm New Password
                    </label>
                    <input
                      id="settings-confirm-pass"
                      type="password"
                      minLength={8}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Re enter new password"
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-emerald-500 dark:focus:border-amber-400"
                    />
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={savingSecurity}
                    className="rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white shadow transition hover:bg-emerald-500 disabled:opacity-60 dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300"
                  >
                    {savingSecurity ? "Updating..." : "Update Email or Password"}
                  </button>
                </div>
              </form>

              <div className="rounded-3xl border border-rose-500/30 bg-rose-500/5 p-6">
                <h2 className="text-sm font-extrabold text-rose-500">Delete Account</h2>
                <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                  Permanently remove your candidate profile, saved preferences, and login credentials from SARJOM EXAM. This action cannot be undone.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setDeleteConfirmText("");
                    setDeleteModalOpen(true);
                  }}
                  className="mt-4 rounded-xl border border-rose-500/40 bg-rose-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-rose-500"
                >
                  Delete My Account Permanently
                </button>
              </div>
            </div>
          )}
        </section>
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
        <main className="flex min-h-[calc(100vh-4.5rem)] items-center justify-center bg-background px-4">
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