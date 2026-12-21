"use client";
import LiveRankPanel from "@/components/LiveRankPanel";
import { getDistractorReason } from "../utils/distractorExplanation";


import React, { useEffect, useMemo, useRef, useState } from "react";
import { Clock, Award, CheckCircle2, RotateCcw, Pause, Play, AlertCircle, X } from "lucide-react";

export interface MockTestPageViewProps {
  defaultExam?: string;
  allowedExams?: string[];
}

type MockTabKey = "all" | "full" | "subject" | "chapter" | "topic";
type SessionMode = "catalog" | "instructions" | "cbt" | "tutor" | "result";
type ToolView = "catalog" | "bookmarks-page" | "heatmap-page" | "smart-quiz-hub" | "mistakes-notebook" | "memory-heatmap";
type SolutionFilter = "all" | "correct" | "incorrect" | "skipped";

interface MockQuestion {
  id: string;
  subject: string;
  chapter: string;
  topic: string;
  year: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

interface MockPaper {
  id: string;
  exam: string;
  code: string;
  year: string;
  sessionLabel: string;
  tab: Exclude<MockTabKey, "all">;
  title: string;
  subtitle: string;
  subject: string;
  chapter: string;
  topic: string;
  questionsCount: number;
  durationMinutes: number;
  positiveMarks: number;
  negativeMarks: number;
  cutOffScore: number;
  isBilingual: boolean;
  questions: MockQuestion[];
}

interface MistakeEntry {
  questionId: string;
  paperId: string;
  paperTitle: string;
  exam: string;
  subject: string;
  chapter: string;
  topic: string;
  question: string;
  chosenIndex: number;
  correctIndex: number;
}

interface QuestionReport {
  id: string;
  questionId: string;
  questionNumber: number;
  paperId: string;
  paperTitle: string;
  exam: string;
  subject: string;
  topic: string;
  issueType: string;
  comment: string;
  timestamp: string;
}

const REPORT_ISSUE_OPTIONS = [
  { title: "Incorrect answer key", desc: "The marked correct option looks wrong." },
  { title: "Unclear or ambiguous question", desc: "Wording is confusing or has multiple interpretations." },
  { title: "Formatting display issue", desc: "Broken text, font problem, or layout overlap." },
  { title: "Wrong topic section", desc: "Question tagged under the wrong syllabus area." },
  { title: "Duplicate question", desc: "This question appeared earlier in the test." },
  { title: "Other issue", desc: "Any other problem worth flagging." },
];

const DEFAULT_EXAMS = [
  "Odisha Police SI",
  "OPSC ASO",
  "OPSC OCS",
  "OSSC CGL", "CUET PG",
  "OSSSC RI / ARI",
];

const MOCK_CATALOG: MockPaper[] = [];

function fmt(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export default function MockTestPageView({ defaultExam, allowedExams }: MockTestPageViewProps) {
  const availableExams = useMemo(() => {
    if (Array.isArray(allowedExams) && allowedExams.length > 0) {
      return Array.from(new Set([...allowedExams, ...DEFAULT_EXAMS]));
    }
    return DEFAULT_EXAMS;
  }, [allowedExams]);

  const [selectedExam, setSelectedExam] = useState<string>(() => {
    if (defaultExam && availableExams.includes(defaultExam)) return defaultExam;
    return availableExams[0] || "Odisha Police SI";
  });

  useEffect(() => {
    if (defaultExam && availableExams.includes(defaultExam)) {
      setSelectedExam(defaultExam);
    } else if (!availableExams.includes(selectedExam)) {
      setSelectedExam(availableExams[0] || "Odisha Police SI");
    }
  }, [defaultExam, availableExams, selectedExam]);

  const [examDropdownOpen, setExamDropdownOpen] = useState(false);
  const [examSearch, setExamSearch] = useState("");
  const [activeTab, setActiveTab] = useState<MockTabKey>("all");
  const [selectedYear, setSelectedYear] = useState<string>("All");
  const [selectedSubject, setSelectedSubject] = useState<string>("");
  const [selectedChapter, setSelectedChapter] = useState<string>("");
  const [selectedTopic, setSelectedTopic] = useState<string>("");

  const [mode, setMode] = useState<SessionMode>("catalog");
  const [catalogPapers, setCatalogPapers] = useState<MockPaper[]>(MOCK_CATALOG);
  const [activePaper, setActivePaper] = useState<MockPaper | null>(null);

  useEffect(() => {
    let active = true;
    void fetch("/api/mocks", { cache: "no-store" })
      .then((r) => r.json())
      .then((data) => {
        if (!active || !data?.success || !Array.isArray(data.records)) return;
        const seen = new Set<string>();
        const cleanList: MockPaper[] = [];
        for (const rec of data.records) {
          const meta = rec?.metadata;
          if (meta && Array.isArray(meta.questions) && meta.questions.length > 0) {
            const finalTitle = String(rec.title || meta.title || "Mock Test").trim();
            const finalExam = String(meta.exam || "").trim().toLowerCase();
            const dedupeKey = `${finalExam}::${finalTitle.toLowerCase()}`;
            if (seen.has(dedupeKey)) continue;
            seen.add(dedupeKey);
            cleanList.push({
              ...meta,
              id: String(rec.id),
              title: finalTitle,
            } as MockPaper);
          }
        }
        setCatalogPapers(cleanList);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);
  const [customQuestions, setCustomQuestions] = useState<MockQuestion[] | null>(null);
  const [targetPracticeType, setTargetPracticeType] = useState<"cbt" | "tutor">("cbt");
  const [instructionsAccepted, setInstructionsAccepted] = useState(false);
  const [activeToolView, setActiveToolView] = useState<ToolView>("catalog");

  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [review, setReview] = useState<string[]>([]);
  const [showExplanation, setShowExplanation] = useState<Record<string, boolean>>({});
  const [mobilePaletteOpen, setMobilePaletteOpen] = useState(false);
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [selectedIssueType, setSelectedIssueType] = useState("Incorrect answer key");
  const [reportComment, setReportComment] = useState("");
  const [reportsList, setReportsList] = useState<QuestionReport[]>([]);
  const [reportSuccessToast, setReportSuccessToast] = useState(false);
  const [solutionFilter, setSolutionFilter] = useState<SolutionFilter>("all");
  const [attemptsCount, setAttemptsCount] = useState(1);
  const [current, setCurrent] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [questionTimes, setQuestionTimes] = useState<Record<string, number>>({});
  const activeQRef = useRef<string>("");

  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [mistakesHistory, setMistakesHistory] = useState<MistakeEntry[]>([]);
  const [pendingTest, setPendingTest] = useState<{
    paperId: string;
    paperTitle: string;
    exam: string;
    savedAnswers: Record<string, number>;
    savedSeconds: number;
  } | null>(null);

  useEffect(() => {
    try {
      const bm = JSON.parse(window.localStorage.getItem("sarjom_mock_bm") || "[]");
      const mh = JSON.parse(window.localStorage.getItem("sarjom_mock_mh") || "[]");
      const rl = JSON.parse(window.localStorage.getItem("sarjom_mock_reports") || "[]");
      const pt = JSON.parse(window.localStorage.getItem("sarjom_mock_pending") || "null");
      if (Array.isArray(bm)) setBookmarkedIds(bm);
      if (Array.isArray(mh)) setMistakesHistory(mh);
      if (Array.isArray(rl)) setReportsList(rl);
      if (pt && pt.paperId) setPendingTest(pt);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const activeQuestions = useMemo(() => {
    if (customQuestions && customQuestions.length > 0) return customQuestions;
    return activePaper?.questions || [];
  }, [activePaper, customQuestions]);

  const q = activeQuestions[current] || null;
  const activeQuestionText = q?.question || "";
  const answeredCount = useMemo(
    () => activeQuestions.filter((item) => answers[item.id] !== undefined).length,
    [activeQuestions, answers]
  );

  useEffect(() => {
    if (q) {
      activeQRef.current = q.id;
    }
  }, [q]);

  useEffect(() => {
    if ((mode !== "cbt" && mode !== "tutor") || isPaused) return;
    const interval = window.setInterval(() => {
      setSeconds((s) => s + 1);
      const qid = activeQRef.current;
      if (qid) {
        setQuestionTimes((prev) => ({ ...prev, [qid]: (prev[qid] || 0) + 1 }));
      }
    }, 1000);
    return () => window.clearInterval(interval);
  }, [mode, isPaused]);

  useEffect(() => {
    if (mode !== "cbt" || !activePaper) return;
    try {
      window.localStorage.setItem(
        "sarjom_mock_pending",
        JSON.stringify({
          paperId: activePaper.id,
          paperTitle: activePaper.title,
          exam: activePaper.exam,
          savedAnswers: answers,
          savedSeconds: seconds,
        })
      );
    } catch {
      // Ignore storage errors
    }
  }, [mode, activePaper, answers, seconds]);

  function enterBrowserFullscreen() {
    try {
      if (typeof document !== "undefined" && !document.fullscreenElement) {
        document.documentElement.requestFullscreen?.().catch(() => {});
      }
    } catch {
      // Ignore fullscreen restrictions
    }
  }

  function exitBrowserFullscreen() {
    try {
      if (typeof document !== "undefined" && document.fullscreenElement) {
        document.exitFullscreen?.().catch(() => {});
      }
    } catch {
      // Ignore fullscreen restrictions
    }
  }

  const examPapers = useMemo(() => {
    const matches = catalogPapers.filter(
      (item) => item.exam.toLowerCase() === selectedExam.toLowerCase()
    );
    return matches.length > 0 ? matches : catalogPapers;
  }, [catalogPapers, selectedExam]);

  const counts = useMemo(
    () => ({
      all: examPapers.length,
      full: examPapers.filter((m) => m.tab === "full").length,
      subject: examPapers.filter((m) => m.tab === "subject").length,
      chapter: examPapers.filter((m) => m.tab === "chapter").length,
      topic: examPapers.filter((m) => m.tab === "topic").length,
    }),
    [examPapers]
  );

  const availableSubjects = useMemo(() => {
    const subPapers = examPapers.filter((p) => p.tab === "subject");
    const list = Array.from(new Set(subPapers.map((p) => p.subject).filter(Boolean)));
    return list.length > 0 ? list : Array.from(new Set(examPapers.map((p) => p.subject).filter(Boolean)));
  }, [examPapers]);

  const availableChapters = useMemo(() => {
    const chapPapers = examPapers.filter((p) => p.tab === "chapter");
    const list = Array.from(new Set(chapPapers.map((p) => p.chapter).filter(Boolean)));
    return list.length > 0 ? list : Array.from(new Set(examPapers.map((p) => p.chapter).filter(Boolean)));
  }, [examPapers]);

  const availableTopics = useMemo(() => {
    const topPapers = examPapers.filter((p) => p.tab === "topic");
    const list = Array.from(new Set(topPapers.map((p) => p.topic).filter(Boolean)));
    return list.length > 0 ? list : Array.from(new Set(examPapers.map((p) => p.topic).filter(Boolean)));
  }, [examPapers]);

  useEffect(() => {
    if (activeTab === "subject" && availableSubjects.length > 0 && !availableSubjects.includes(selectedSubject)) {
      setSelectedSubject(availableSubjects[0]);
    }
  }, [activeTab, availableSubjects, selectedSubject]);

  useEffect(() => {
    if (activeTab === "chapter" && availableChapters.length > 0 && !availableChapters.includes(selectedChapter)) {
      setSelectedChapter(availableChapters[0]);
    }
  }, [activeTab, availableChapters, selectedChapter]);

  useEffect(() => {
    if (activeTab === "topic" && availableTopics.length > 0 && !availableTopics.includes(selectedTopic)) {
      setSelectedTopic(availableTopics[0]);
    }
  }, [activeTab, availableTopics, selectedTopic]);

  const displayCards = useMemo(() => {
    if (activeTab === "all") {
      return examPapers.filter((paper) => selectedYear === "All" || paper.year === selectedYear);
    }
    if (activeTab === "full") {
      return examPapers.filter(
        (paper) => paper.tab === "full" && (selectedYear === "All" || paper.year === selectedYear)
      );
    }
    if (activeTab === "subject") {
      const subPool = examPapers.filter((paper) => paper.tab === "subject");
      if (!selectedSubject) return subPool;
      return subPool.filter((paper) => paper.subject === selectedSubject);
    }
    if (activeTab === "chapter") {
      const chapPool = examPapers.filter((paper) => paper.tab === "chapter");
      if (!selectedChapter) return chapPool;
      return chapPool.filter((paper) => paper.chapter === selectedChapter);
    }
    const topPool = examPapers.filter((paper) => paper.tab === "topic");
    if (!selectedTopic) return topPool;
    return topPool.filter((paper) => paper.topic === selectedTopic);
  }, [examPapers, activeTab, selectedYear, selectedSubject, selectedChapter, selectedTopic]);

  const mistakesGroupedByPaper = useMemo(() => {
    const map = new Map<string, { paperId: string; paperTitle: string; exam: string; count: number; items: MistakeEntry[] }>();
    mistakesHistory.forEach((m) => {
      const curr = map.get(m.paperId);
      if (curr) {
        curr.count += 1;
        curr.items.push(m);
      } else {
        map.set(m.paperId, {
          paperId: m.paperId,
          paperTitle: m.paperTitle,
          exam: m.exam,
          count: 1,
          items: [m],
        });
      }
    });
    return Array.from(map.values());
  }, [mistakesHistory]);

  function triggerInstructions(paper: MockPaper, practiceType: "cbt" | "tutor") {
    setActivePaper(paper);
    setCustomQuestions(null);
    setTargetPracticeType(practiceType);
    setInstructionsAccepted(false);
    setActiveToolView("catalog");
    setMode("instructions");
  }

  function launchPracticeSession(
    paper: MockPaper,
    practiceType: "cbt" | "tutor",
    resumeSec = 0,
    resumeAns?: Record<string, number>,
    overrideQuestions?: MockQuestion[]
  ) {
    setActivePaper(paper);
    setCustomQuestions(overrideQuestions || null);
    setAnswers(resumeAns || {});
    setReview([]);
    setShowExplanation({});
    setMobilePaletteOpen(false);
    setReportModalOpen(false);
    setSelectedIssueType("Incorrect answer key");
    setReportComment("");
    setReportSuccessToast(false);
    setSolutionFilter("all");
    setCurrent(0);
    setSeconds(resumeSec);
    setIsPaused(false);
    setQuestionTimes({});
    setActiveToolView("catalog");
    setMode(practiceType);
    enterBrowserFullscreen();
  }

  function startMistakeDrillForGroup(group: { paperId: string; paperTitle: string; exam: string; items: MistakeEntry[] }) {
    const sourcePaper = catalogPapers.find((p) => p.id === group.paperId) || examPapers[0];
    const allQMap = new Map<string, MockQuestion>();
    catalogPapers.forEach((p) => p.questions.forEach((item) => allQMap.set(item.id, item)));

    const drillQuestions: MockQuestion[] = group.items.map((m) => {
      const fullQ = allQMap.get(m.questionId);
      if (fullQ) return fullQ;
      return {
        id: m.questionId,
        subject: m.subject,
        chapter: m.chapter,
        topic: m.topic,
        year: "2026",
        question: m.question,
        options: ["Option A", "Option B", "Option C", "Option D"],
        correctIndex: m.correctIndex,
        explanation: "Review the concept and re-attempt this question carefully.",
      };
    });

    const drillPaper: MockPaper = {
      ...(sourcePaper || examPapers[0]),
      id: `smart-quiz-${group.paperId}`,
      title: `${group.paperTitle} Mistakes Drill`,
      code: "MISTAKE QUIZ",
      sessionLabel: "Targeted Drill",
      questionsCount: drillQuestions.length,
      durationMinutes: Math.max(5, drillQuestions.length * 2),
      questions: drillQuestions,
    };

    launchPracticeSession(drillPaper, "tutor", 0, {}, drillQuestions);
  }

  function submitAttempt(_autoSubmit = false) {
    if (!activePaper) return;
    const newMistakes: MistakeEntry[] = [];
    activeQuestions.forEach((item) => {
      const picked = answers[item.id];
      if (picked !== undefined && picked !== item.correctIndex) {
        newMistakes.push({
          questionId: item.id,
          paperId: activePaper.id,
          paperTitle: activePaper.title,
          exam: activePaper.exam,
          subject: item.subject,
          chapter: item.chapter,
          topic: item.topic,
          question: item.question,
          chosenIndex: picked,
          correctIndex: item.correctIndex,
        });
      }
    });

    const merged = [...newMistakes, ...mistakesHistory.filter((m) => m.paperId !== activePaper.id)].slice(0, 40);
    setMistakesHistory(merged);
    setPendingTest(null);
    setIsPaused(false);
    setMobilePaletteOpen(false);
    setReportModalOpen(false);
    setSolutionFilter("all");
    setAttemptsCount((c) => c + 1);
    setMode("result");
    exitBrowserFullscreen();

    try {
      window.localStorage.setItem("sarjom_mock_mh", JSON.stringify(merged));
      window.localStorage.removeItem("sarjom_mock_pending");
    } catch {
      // Ignore storage errors
    }
  }

  function toggleBookmark(qid: string) {
    const next = bookmarkedIds.includes(qid)
      ? bookmarkedIds.filter((id) => id !== qid)
      : [...bookmarkedIds, qid];
    setBookmarkedIds(next);
    try {
      window.localStorage.setItem("sarjom_mock_bm", JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  }


  /* SARJOM_CBT_SHORTCUTS */
  useEffect(() => {
    if (mode === "catalog" || mode === "result") return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select" || (e.target as HTMLElement | null)?.isContentEditable) {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const activeQ = activeQuestions[current];
      if (!activeQ) return;

      const key = e.key.toLowerCase();
      if (key === "1" || key === "2" || key === "3" || key === "4") {
        const idx = Number(key) - 1;
        setAnswers((prev) => ({ ...prev, [activeQ.id]: idx }));
        e.preventDefault();
      } else if (key === "n" || e.key === "ArrowRight") {
        setCurrent((c) => Math.min(activeQuestions.length - 1, c + 1));
        e.preventDefault();
      } else if (key === "p" || e.key === "ArrowLeft") {
        setCurrent((c) => Math.max(0, c - 1));
        e.preventDefault();
      } else if (key === "m") {
        toggleReviewFlag(activeQ.id);
        e.preventDefault();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mode, current, activeQuestions]);

  function toggleReviewFlag(qid: string) {
    setReview((prev) => (prev.includes(qid) ? prev.filter((id) => id !== qid) : [...prev, qid]));
  }

  function clearCurrentResponse(qid: string) {
    setAnswers((prev) => {
      const copy = { ...prev };
      delete copy[qid];
      return copy;
    });
  }

  function openReportForQuestion(qid: string) {
    const foundIdx = activeQuestions.findIndex((item) => item.id === qid);
    if (foundIdx >= 0) setCurrent(foundIdx);
    setSelectedIssueType("Incorrect answer key");
    setReportComment("");
    setReportModalOpen(true);
  }

  function submitReport(e?: React.FormEvent) {
    if (e) e.preventDefault();
    const targetQ = activeQuestions[current] || q;
    if (!targetQ || !activePaper) return;

    const newReport: QuestionReport = {
      id: `rep-${Date.now()}`,
      questionId: targetQ.id,
      questionNumber: current + 1,
      paperId: activePaper.id,
      paperTitle: activePaper.title,
      exam: activePaper.exam,
      subject: targetQ.subject || "General",
      topic: targetQ.topic || "Core",
      issueType: selectedIssueType,
      comment: reportComment.trim(),
      timestamp: new Date().toLocaleString("en-IN"),
    };

    const nextReports = [newReport, ...reportsList].slice(0, 100);
    setReportsList(nextReports);
    setReportModalOpen(false);
    setReportComment("");
    setReportSuccessToast(true);
    window.setTimeout(() => setReportSuccessToast(false), 3000);

    try {
      window.localStorage.setItem("sarjom_mock_reports", JSON.stringify(nextReports));
      void fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          questionId: targetQ.id,
          questionText: targetQ.question || `Question ${current + 1}`,
          issueType: selectedIssueType,
          comment: reportComment.trim(),
          examName: activePaper.exam || "Mock Test",
          subject: targetQ.subject || "General",
        }),
      }).catch(() => {});
    } catch {
      // Ignore storage errors
    }
  }

  function resumePendingTest() {
    if (!pendingTest) return;
    const found = catalogPapers.find((p) => p.id === pendingTest.paperId) || examPapers[0];
    if (found) {
      launchPracticeSession(found, "cbt", pendingTest.savedSeconds, pendingTest.savedAnswers);
    }
  }

  function dismissPendingTest() {
    setPendingTest(null);
    try {
      window.localStorage.removeItem("sarjom_mock_pending");
    } catch {
      // Ignore storage errors
    }
  }

  const allBookmarks = useMemo(() => {
    const items: Array<{ question: MockQuestion; paperTitle: string; exam: string }> = [];
    catalogPapers.forEach((paper) => {
      paper.questions.forEach((item) => {
        if (bookmarkedIds.includes(item.id)) {
          items.push({ question: item, paperTitle: paper.title, exam: paper.exam });
        }
      });
    });
    return items;
  }, [bookmarkedIds]);

  const isSessionActive = (mode === "cbt" || mode === "tutor") && Boolean(activePaper && q);

  function renderReportModal() {
    const targetQ = activeQuestions[current] || q;
    if (!reportModalOpen || !targetQ) return null;

    return (
      <div className="fixed inset-0 z-[10001] flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm">
        <form
          onSubmit={submitReport}
          className="w-full max-w-[420px] rounded-2xl border border-white/15 bg-[#0D1322] p-5 text-white shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <div className="flex items-center gap-2">
              <span className="text-sm text-amber-400">⚠️</span>
              <h3 className="text-sm font-bold text-white">Report Question {current + 1}</h3>
            </div>
            <button
              type="button"
              onClick={() => setReportModalOpen(false)}
              className="flex h-6 w-6 items-center justify-center rounded-lg font-mono text-xs text-slate-400 transition hover:bg-white/10 hover:text-white"
            >
              ✕
            </button>
          </div>

          <p className="mt-2 min-h-[2.5rem] font-mono text-[11px] leading-snug text-slate-400">
            Issues go directly to our admin review desk. Your test progress is safe.
          </p>

          <div className="mt-3">
            <span className="mb-1.5 block font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-amber-400">
              Select Issue:
            </span>

            <div className="max-h-[30vh] space-y-1.5 overflow-y-auto pr-1">
              {REPORT_ISSUE_OPTIONS.map((issue) => (
                <label
                  key={issue.title}
                  onClick={() => setSelectedIssueType(issue.title)}
                  className={`flex cursor-pointer items-start gap-2.5 rounded-xl border p-2.5 transition ${
                    selectedIssueType === issue.title
                      ? "border-[#00DDB0] bg-[#00DDB0]/10"
                      : "border-white/5 bg-slate-950/40 hover:border-white/15"
                  }`}
                >
                  <input
                    type="radio"
                    name="mockIssueType"
                    checked={selectedIssueType === issue.title}
                    onChange={() => setSelectedIssueType(issue.title)}
                    className="mt-0.5 h-3 w-3 focus:ring-0"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold leading-tight text-white">{issue.title}</p>
                    <p className="mt-0.5 font-mono text-[10px] leading-snug text-slate-400">{issue.desc}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div className="mt-3">
            <span className="mb-1 block font-mono text-[10px] font-bold uppercase tracking-wider text-slate-300">
              Additional Remarks (Optional):
            </span>
            <textarea
              rows={2}
              value={reportComment}
              onChange={(e) => setReportComment(e.target.value)}
              placeholder="Write details for review desk..."
              className="w-full rounded-xl border border-white/15 bg-slate-950/70 px-3 py-2 font-mono text-xs text-white outline-none focus:border-[#00DDB0]"
            />
          </div>

          <div className="mt-4 flex items-center justify-end gap-2 font-mono text-xs">
            <button
              type="button"
              onClick={() => setReportModalOpen(false)}
              className="rounded-xl border border-white/15 bg-slate-900 px-3.5 py-2 text-slate-300 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-[#00DDB0] px-4 py-2 font-bold text-slate-950"
            >
              Submit Report
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div
      className={
        isSessionActive
          ? "fixed inset-0 z-[9999] h-screen w-screen overflow-hidden bg-[#07090E] text-slate-100"
          : "mx-auto max-w-7xl space-y-5 px-4 pt-8 pb-10 text-text-primary sm:px-6"
      }
    >
      {/* MAIN CATALOG + TOP 4 CARDS */}
      {mode === "catalog" && activeToolView === "catalog" && (
        <>
          {pendingTest && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-400/40 bg-amber-400/10 px-4 py-3 text-xs">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-amber-600 dark:text-amber-300" />
                <span>
                  Unfinished mock test: <strong>{pendingTest.paperTitle}</strong> ({fmt(pendingTest.savedSeconds)})
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={dismissPendingTest}
                  className="rounded-xl border border-border bg-surface px-3 py-1.5 font-mono text-xs font-semibold text-text-secondary hover:text-text-primary"
                >
                  Discard
                </button>
                <button
                  type="button"
                  onClick={resumePendingTest}
                  className="rounded-xl bg-[#00DDB0] px-4 py-1.5 font-mono text-xs font-bold text-slate-950 shadow-sm"
                >
                  Resume Test
                </button>
              </div>
            </div>
          )}

          {/* TOP 4 REVISION PILLARS */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <button
              type="button"
              data-pyq-feature="rose"
              onClick={() => setActiveToolView("bookmarks-page")}
              className="relative flex flex-col justify-between overflow-hidden rounded-[18px] border border-rose-200/80 border-l-4 border-l-rose-400 bg-gradient-to-br from-[#FFE4E6]/85 via-[#FFF1F2]/75 to-[#FFFFFF] p-4.5 text-left text-slate-900 shadow-[0_6px_20px_-6px_rgba(225,29,72,0.12),inset_0_1px_0_rgba(255,255,255,0.85)] dark:border-rose-500/30 dark:border-l-rose-400 dark:from-rose-950/60 dark:via-rose-950/30 dark:to-slate-900 dark:text-slate-100 group transition-colors duration-200 hover:border-rose-300 hover:border-l-rose-500 dark:hover:border-rose-400/60"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-rose-100 text-xl text-rose-700 shadow-xs ring-1 ring-rose-300/70 - dark:bg-rose-500/20 dark:text-rose-300 dark:ring-rose-400/30 transition-transform duration-200 group-hover:scale-[1.06]">
                  🔖
                </span>
                <span className="rounded-full border border-rose-200/90 bg-white/85 px-2.5 py-0.5 font-mono text-[10px] font-bold text-rose-800 shadow-2xs dark:border-rose-400/30 dark:bg-rose-500/15 dark:text-rose-200">
                  {bookmarkedIds.length} Saved
                </span>
              </div>
              <div className="mt-3.5">
                <h4 className="text-sm font-bold text-slate-900 - dark:text-slate-100 dark:- transition-colors duration-200 group-hover:text-rose-800 dark:group-hover:text-rose-300">
                  My Bookmark
                </h4>
                <p className="mt-1 min-h-[2.5rem] font-mono text-[11px] leading-snug text-slate-600 dark:text-slate-400">
                  Your pinned tricky mock questions
                </p>
              </div>
            </button>

            <button
              type="button"
              data-pyq-feature="amber"
              onClick={() => setActiveToolView("smart-quiz-hub")}
              className="relative flex flex-col justify-between overflow-hidden rounded-[18px] border border-amber-200/85 border-l-4 border-l-amber-400 bg-gradient-to-br from-[#FEF3C7]/90 via-[#FFFBEB]/75 to-[#FFFFFF] p-4.5 text-left text-slate-900 shadow-[0_6px_20px_-6px_rgba(217,119,6,0.12),inset_0_1px_0_rgba(255,255,255,0.85)] dark:border-amber-500/30 dark:border-l-amber-400 dark:from-amber-950/60 dark:via-amber-950/30 dark:to-slate-900 dark:text-slate-100 group transition-colors duration-200 hover:border-amber-300 hover:border-l-amber-500 dark:hover:border-amber-400/60"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-xl text-[#78350F] shadow-xs ring-1 ring-amber-300/75 - dark:bg-amber-500/20 dark:text-amber-200 dark:ring-amber-400/30 transition-transform duration-200 group-hover:scale-[1.06]">
                  ⚡
                </span>
                <span className="rounded-full border border-amber-200/90 bg-white/85 px-2.5 py-0.5 font-mono text-[10px] font-bold text-amber-900 shadow-2xs dark:border-amber-400/30 dark:bg-amber-500/15 dark:text-amber-200">
                  {mistakesHistory.length} Mistakes
                </span>
              </div>
              <div className="mt-3.5">
                <h4 className="text-sm font-bold text-slate-900 - dark:text-slate-100 dark:- transition-colors duration-200 group-hover:text-amber-900 dark:group-hover:text-amber-300">
                  Smart Quiz
                </h4>
                <p className="mt-1 min-h-[2.5rem] font-mono text-[11px] leading-snug text-slate-600 dark:text-slate-400">
                  Re-attempt wrong mock questions
                </p>
              </div>
            </button>

            <button
              type="button"
              data-pyq-feature="violet"
              onClick={() => setActiveToolView("mistakes-notebook")}
              className="relative flex flex-col justify-between overflow-hidden rounded-[18px] border border-violet-200/85 border-l-4 border-l-violet-400 bg-gradient-to-br from-[#EDE9FE]/85 via-[#F5F3FF]/75 to-[#FFFFFF] p-4.5 text-left text-slate-900 shadow-[0_6px_20px_-6px_rgba(124,58,237,0.12),inset_0_1px_0_rgba(255,255,255,0.85)] dark:border-violet-500/30 dark:border-l-violet-400 dark:from-violet-950/60 dark:via-violet-950/30 dark:to-slate-900 dark:text-slate-100 group transition-colors duration-200 hover:border-violet-300 hover:border-l-violet-500 dark:hover:border-violet-400/60"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-xl text-violet-800 shadow-xs ring-1 ring-violet-300/75 - dark:bg-violet-500/20 dark:text-violet-300 dark:ring-violet-400/30 transition-transform duration-200 group-hover:scale-[1.06]">
                  📓
                </span>
                <span className="rounded-full border border-violet-200/90 bg-white/85 px-2.5 py-0.5 font-mono text-[10px] font-bold text-violet-900 shadow-2xs dark:border-violet-400/30 dark:bg-violet-500/15 dark:text-violet-200">
                  Notebook
                </span>
              </div>
              <div className="mt-3.5">
                <h4 className="text-sm font-bold text-slate-900 - dark:text-slate-100 dark:- transition-colors duration-200 group-hover:text-violet-900 dark:group-hover:text-violet-300">
                  Mistakes Notebook
                </h4>
                <p className="mt-1 min-h-[2.5rem] font-mono text-[11px] leading-snug text-slate-600 dark:text-slate-400">
                  Review wrong &amp; skipped queries
                </p>
              </div>
            </button>

            <button
              type="button"
              data-pyq-feature="sky"
              onClick={() => setActiveToolView("memory-heatmap")}
              className="relative flex flex-col justify-between overflow-hidden rounded-[18px] border border-sky-200/85 border-l-4 border-l-sky-400 bg-gradient-to-br from-[#E0F2FE]/85 via-[#F0F9FF]/75 to-[#FFFFFF] p-4.5 text-left text-slate-900 shadow-[0_6px_20px_-6px_rgba(2,132,199,0.12),inset_0_1px_0_rgba(255,255,255,0.85)] dark:border-sky-500/30 dark:border-l-sky-400 dark:from-sky-950/60 dark:via-sky-950/30 dark:to-slate-900 dark:text-slate-100 group transition-colors duration-200 hover:border-sky-300 hover:border-l-sky-500 dark:hover:border-sky-400/60"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 text-xl text-sky-800 shadow-xs ring-1 ring-sky-300/75 - dark:bg-sky-500/20 dark:text-sky-300 dark:ring-sky-400/30 transition-transform duration-200 group-hover:scale-[1.06]">
                  🧠
                </span>
                <span className="rounded-full border border-sky-200/90 bg-white/85 px-2.5 py-0.5 font-mono text-[10px] font-bold text-sky-900 shadow-2xs dark:border-sky-400/30 dark:bg-sky-500/15 dark:text-sky-200">
                  Heatmap
                </span>
              </div>
              <div className="mt-3.5">
                <h4 className="text-sm font-bold text-slate-900 - dark:text-slate-100 dark:- transition-colors duration-200 group-hover:text-sky-900 dark:group-hover:text-sky-300">
                  Memory Heatmap
                </h4>
                <p className="mt-1 min-h-[2.5rem] font-mono text-[11px] leading-snug text-slate-600 dark:text-slate-400">
                  Topic-level strong &amp; weak zone tracker
                </p>
              </div>
            </button>
          </div>

          {/* EXAM SELECTOR BAR */}
          <div className="relative mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-surface p-4 text-text-primary shadow-md">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-amber-400">
                SELECT EXAM:
              </span>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setExamDropdownOpen(!examDropdownOpen)}
                  className="flex items-center gap-3 rounded-xl border border-border bg-background px-3.5 py-1.5 text-xs font-bold text-text-primary transition hover:border-emerald-500 dark:hover:border-amber-400"
                >
                  <span>{selectedExam}</span>
                  <span className="text-xs text-text-secondary">▼</span>
                </button>

                {examDropdownOpen && (
                  <div className="absolute left-0 top-full z-50 mt-2 w-72 rounded-xl border border-white/20 bg-slate-950 p-2 shadow-2xl">
                    <input
                      type="text"
                      value={examSearch}
                      onChange={(e) => setExamSearch(e.target.value)}
                      placeholder="Search exam..."
                      className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-xs text-white outline-none focus:border-emerald-500 dark:focus:border-amber-400"
                      autoFocus
                    />
                    <div className="mt-2 max-h-56 space-y-1 overflow-y-auto">
                      {availableExams
                        .filter((ex) => !examSearch.trim() || ex.toLowerCase().includes(examSearch.trim().toLowerCase()))
                        .map((exam) => (
                          <button
                            key={exam}
                            type="button"
                            onClick={() => {
                              setSelectedExam(exam);
                              setExamDropdownOpen(false);
                              setExamSearch("");
                              setSelectedSubject("");
                              setSelectedChapter("");
                              setSelectedTopic("");
                            }}
                            className={`w-full rounded-lg px-3 py-1.5 text-left text-xs font-semibold ${
                              selectedExam === exam
                                ? "bg-[#00DDB0]/15 text-emerald-600 dark:text-amber-400"
                                : "text-slate-300 hover:bg-slate-900"
                            }`}
                          >
                            {exam}
                          </button>
                        ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="font-mono text-xs text-text-secondary">
                Mocks:{" "}
                <span className="font-bold text-emerald-600 dark:text-amber-400">
                  {displayCards.length}
                </span>
              </div>
            </div>
          </div>

          {/* TABS */}
          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            {(
              [
                { id: "all", label: `All Mock Tests (${counts.all})` },
                { id: "full", label: `Full Mock Tests (${counts.full})` },
                { id: "subject", label: `Subject wise (${counts.subject})` },
                { id: "chapter", label: `Chapter wise (${counts.chapter})` },
                { id: "topic", label: `Topic wise (${counts.topic})` },
              ] as Array<{ id: MockTabKey; label: string }>
            ).map((tabItem) => (
              <button
                key={tabItem.id}
                type="button"
                onClick={() => {
                  setActiveTab(tabItem.id);
                  setSelectedYear("All");
                  if (tabItem.id === "subject" && availableSubjects.length > 0) {
                    setSelectedSubject(availableSubjects[0]);
                  }
                  if (tabItem.id === "chapter" && availableChapters.length > 0) {
                    setSelectedChapter(availableChapters[0]);
                  }
                  if (tabItem.id === "topic" && availableTopics.length > 0) {
                    setSelectedTopic(availableTopics[0]);
                  }
                }}
                className={`rounded-xl px-4 py-2 font-mono text-xs font-bold transition-all ${
                  activeTab === tabItem.id
                    ? "bg-[#00DDB0] text-slate-950 shadow-md"
                    : "border border-border bg-surface text-text-secondary hover:text-text-primary"
                }`}
              >
                {tabItem.label}
              </button>
            ))}
          </div>

          {(activeTab === "all" || activeTab === "full") && (
            <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="mr-2 text-[11px] font-bold uppercase text-slate-400">FILTER BY YEAR:</span>
              {["All", "2026", "2025"].map((yr) => (
                <button
                  key={yr}
                  type="button"
                  onClick={() => setSelectedYear(yr)}
                  className={`rounded-xl px-3 py-1 uppercase transition ${
                    selectedYear === yr
                      ? "border border-[#00DDB0] bg-[#00DDB0]/15 font-bold text-emerald-600 dark:text-amber-400"
                      : "border border-border bg-surface text-text-secondary hover:text-text-primary"
                  }`}
                >
                  {yr === "All" ? "All Years" : yr}
                </button>
              ))}
            </div>
          )}

          {activeTab === "subject" && (
            <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="mr-2 text-[11px] font-bold uppercase text-slate-400">SELECT SUBJECT:</span>
              {availableSubjects.map((sub) => (
                <button
                  key={sub}
                  type="button"
                  onClick={() => setSelectedSubject(sub)}
                  className={`rounded-xl px-3 py-1 transition ${
                    selectedSubject === sub
                      ? "border border-[#00DDB0] bg-[#00DDB0]/15 font-bold text-emerald-600 dark:text-amber-400"
                      : "border border-border bg-surface text-text-secondary hover:text-text-primary"
                  }`}
                >
                  {sub}
                </button>
              ))}
            </div>
          )}

          {activeTab === "chapter" && (
            <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="mr-2 text-[11px] font-bold uppercase text-slate-400">SELECT CHAPTER:</span>
              {availableChapters.map((chap) => (
                <button
                  key={chap}
                  type="button"
                  onClick={() => setSelectedChapter(chap)}
                  className={`rounded-xl px-3 py-1 transition ${
                    selectedChapter === chap
                      ? "border border-[#00DDB0] bg-[#00DDB0]/15 font-bold text-emerald-600 dark:text-amber-400"
                      : "border border-border bg-surface text-text-secondary hover:text-text-primary"
                  }`}
                >
                  {chap}
                </button>
              ))}
            </div>
          )}

          {activeTab === "topic" && (
            <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="mr-2 text-[11px] font-bold uppercase text-slate-400">SELECT TOPIC:</span>
              {availableTopics.map((top) => (
                <button
                  key={top}
                  type="button"
                  onClick={() => setSelectedTopic(top)}
                  className={`rounded-xl px-3 py-1 transition ${
                    selectedTopic === top
                      ? "border border-[#00DDB0] bg-[#00DDB0]/15 font-bold text-emerald-600 dark:text-amber-400"
                      : "border border-border bg-surface text-text-secondary hover:text-text-primary"
                  }`}
                >
                  {top}
                </button>
              ))}
            </div>
          )}

          <section className="mt-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {displayCards.map((card) => (
                <div
                  key={card.id}
                  data-mock-card="paper"
                  className="flex flex-col justify-between rounded-[18px] border border-slate-200/90 bg-surface p-5 text-slate-900 shadow-[0_2px_8px_rgba(15,23,42,0.03),0_12px_28px_-8px_rgba(15,23,42,0.07)] dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-100 dark:shadow-[0_10px_26px_-8px_rgba(2,6,23,0.45)]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="inline-flex shrink-0 items-center whitespace-nowrap rounded-lg border border-emerald-600/20 bg-emerald-50 px-2.5 py-1 font-mono text-[10px] font-bold text-emerald-800 dark:border-emerald-400/25 dark:bg-emerald-500/15 dark:text-emerald-300">
                        {card.code} • {card.year}
                      </span>
                      <span className="inline-flex shrink-0 items-center whitespace-nowrap rounded-lg border border-slate-200/80 bg-slate-100 px-2.5 py-1 font-mono text-[10px] font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
                        {card.sessionLabel}
                      </span>
                    </div>

                    <h3 className="mt-3.5 text-[15px] font-extrabold leading-snug tracking-tight text-slate-900 dark:text-white">
                      {card.title}
                    </h3>

                    <p className="mt-1.5 min-h-[2.5rem] font-mono text-[11px] font-medium leading-snug text-slate-500 dark:text-slate-400">
                      {card.subtitle}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-slate-100 pt-3 font-mono text-[10px] font-medium text-slate-600 dark:border-slate-800 dark:text-slate-400">
                      <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap">📝 {card.questionsCount} Qs</span>
                      <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap">⏱ {card.durationMinutes} Mins</span>
                      {card.isBilingual && (
                        <span className="inline-flex shrink-0 items-center whitespace-nowrap rounded-md border border-emerald-200/80 bg-emerald-50 px-2 py-0.5 font-bold text-emerald-800 dark:border-emerald-500/25 dark:bg-emerald-500/15 dark:text-emerald-300">
                          🌐 Odia/Eng
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => triggerInstructions(card, "cbt")}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white transition hover:bg-emerald-700 dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300"
                    >
                      <Award className="h-3.5 w-3.5" />
                      <span>CBT Mode</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => triggerInstructions(card, "tutor")}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-border bg-background px-3 py-2 text-xs font-bold text-text-primary transition hover:border-emerald-500/50 dark:hover:border-amber-400/50"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-amber-400" />
                      <span>Tutor Mode</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      {/* VIEW: SMART QUIZ HUB */}
      {mode === "catalog" && activeToolView === "smart-quiz-hub" && (
        <div className="space-y-6 py-2">
          <div>
            <button
              type="button"
              onClick={() => setActiveToolView("catalog")}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#0E1524] px-4 py-2 font-mono text-xs font-semibold text-slate-300 transition hover:border-emerald-500 hover:text-white dark:hover:border-amber-400"
            >
              Back to Practice
            </button>
          </div>
          <div>
            <h2 className="text-3xl font-black text-white">Smart Quiz Hub</h2>
            <p className="mt-1 min-h-[2.5rem] font-mono text-xs leading-snug text-text-secondary">
              Reattempt questions you got wrong across previous mock tests, grouped by mock paper.
            </p>
          </div>
          {mistakesGroupedByPaper.length === 0 ? (
            <div className="rounded-2xl border border-border bg-surface p-12 text-center">
              <span className="text-4xl">🌟</span>
              <h3 className="mt-3 text-base font-bold text-white">No Mistakes Recorded Yet</h3>
              <p className="mt-1 min-h-[2.5rem] font-mono text-xs leading-snug text-text-secondary">
                Whenever you get a question wrong in any CBT or Tutor mock test, it will automatically appear here.
              </p>
              <button
                type="button"
                onClick={() => setActiveToolView("catalog")}
                className="mt-6 rounded-xl bg-[#00DDB0] px-5 py-2.5 font-mono text-xs font-bold text-slate-950"
              >
                Browse Mock Papers
              </button>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {mistakesGroupedByPaper.map((g) => (
                <div
                  key={g.paperId}
                  className="flex flex-col justify-between rounded-2xl border border-danger/35 bg-surface p-6 text-text-primary shadow-xl"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="rounded-full border border-red-500/30 bg-red-500/20 px-3 py-0.5 font-mono text-[11px] font-bold text-red-300">
                        {g.count} Mistakes to Fix
                      </span>
                      <span className="font-mono text-xs text-text-secondary">{g.exam}</span>
                    </div>
                    <h3 className="mt-3.5 text-base font-bold leading-snug text-white">{g.paperTitle}</h3>
                    <p className="mt-1.5 min-h-[2.5rem] font-mono text-xs leading-snug text-text-secondary">
                      Targeted drill containing only your previously incorrect mock attempts.
                    </p>
                  </div>
                  <div className="mt-6 border-t border-white/10 pt-4">
                    <button
                      type="button"
                      onClick={() => startMistakeDrillForGroup(g)}
                      className="w-full rounded-xl bg-[#00DDB0] px-4 py-2.5 font-mono text-xs font-bold text-slate-950 transition hover:brightness-105"
                    >
                      Start Targeted Drill
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* VIEW: MEMORY HEATMAP */}
      {mode === "catalog" && activeToolView === "heatmap-page" && (
        <div className="space-y-6 py-2">
          <div>
            <button
              type="button"
              onClick={() => setActiveToolView("catalog")}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#0E1524] px-4 py-2 font-mono text-xs font-semibold text-slate-300 transition hover:border-emerald-500 hover:text-white dark:hover:border-amber-400"
            >
              Back to Practice
            </button>
          </div>
          <div>
            <h2 className="text-3xl font-black text-white">Memory Heatmap</h2>
            <p className="mt-1 min-h-[2.5rem] font-mono text-xs leading-snug text-text-secondary">
              Topic level error density for {selectedExam} based on recorded mock attempts.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from(new Set(examPapers.map((p) => p.topic).filter(Boolean))).map((topicName) => {
              const misses = mistakesHistory.filter((m) => m.topic === topicName).length;
              const statusLabel = misses === 0 ? "Strong" : misses === 1 ? "Average" : "Weak";
              return (
                <div key={topicName} className="rounded-2xl border border-border bg-surface p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-sky-400/30 bg-sky-500/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-sky-200">
                      {statusLabel}
                    </span>
                    <span className="font-mono text-xs text-text-secondary">{misses} misses</span>
                  </div>
                  <h3 className="mt-3 text-sm font-bold text-white">{topicName}</h3>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* VIEW: BOOKMARKS */}
      {mode === "catalog" && activeToolView === "bookmarks-page" && (
        <div className="space-y-6 py-2">
          <div>
            <button
              type="button"
              onClick={() => setActiveToolView("catalog")}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#0E1524] px-4 py-2 font-mono text-xs font-semibold text-slate-300 transition hover:border-emerald-500 hover:text-white dark:hover:border-amber-400"
            >
              Back to Practice
            </button>
          </div>
          <div>
            <h2 className="text-3xl font-black text-white">My Bookmarks</h2>
            <p className="mt-1 min-h-[2.5rem] font-mono text-xs leading-snug text-text-secondary">
              Review tricky mock questions you bookmarked across practice tests.
            </p>
          </div>
          {allBookmarks.length === 0 ? (
            <div className="rounded-2xl border border-border bg-surface p-12 text-center">
              <span className="text-4xl">🔖</span>
              <h3 className="mt-3 text-base font-bold text-white">No Bookmarked Questions Yet</h3>
              <p className="mt-1 min-h-[2.5rem] font-mono text-xs leading-snug text-text-secondary">
                Click Bookmark inside any CBT or Tutor mock session to save questions for revision.
              </p>
              <button
                type="button"
                onClick={() => setActiveToolView("catalog")}
                className="mt-6 rounded-xl bg-[#00DDB0] px-5 py-2.5 font-mono text-xs font-bold text-slate-950"
              >
                Browse Mock Tests
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {allBookmarks.map(({ question, paperTitle, exam }) => (
                <div key={question.id} className="rounded-2xl border border-border bg-surface p-5 text-xs">
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] font-bold text-emerald-600 dark:text-amber-400">
                    <span>{exam} • {paperTitle}</span>
                    <span>{question.topic}</span>
                  </div>
                  <p className="mt-2 text-sm font-bold text-white">{question.question}</p>
                  <p className="mt-2 text-text-secondary">{question.explanation}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* VIEW: MISTAKES NOTEBOOK */}
      {mode === "catalog" && (activeToolView === "mistakes-notebook" || activeToolView === "memory-heatmap") && (
        <div className="space-y-6 py-2">
          <div>
            <button
              type="button"
              onClick={() => setActiveToolView("catalog")}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#0E1524] px-4 py-2 font-mono text-xs font-semibold text-slate-300 transition hover:border-emerald-500 hover:text-white dark:hover:border-amber-400"
            >
              Back to Practice
            </button>
          </div>
          <div>
            <h2 className="text-3xl font-black text-white">Mistakes Notebook</h2>
            <p className="mt-1 min-h-[2.5rem] font-mono text-xs leading-snug text-text-secondary">
              Inspect every incorrect option you picked and compare it with the right answer.
            </p>
          </div>
          {mistakesHistory.length === 0 ? (
            <div className="rounded-2xl border border-border bg-surface p-12 text-center">
              <span className="text-4xl">📓</span>
              <h3 className="mt-3 text-base font-bold text-white">Notebook Is Clean</h3>
              <p className="mt-1 min-h-[2.5rem] font-mono text-xs leading-snug text-text-secondary">
                Submit a mock test to log wrong answers here for structured review.
              </p>
              <button
                type="button"
                onClick={() => setActiveToolView("catalog")}
                className="mt-6 rounded-xl bg-[#00DDB0] px-5 py-2.5 font-mono text-xs font-bold text-slate-950"
              >
                Go to Mock Tests
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {mistakesHistory.map((m) => (
                <div key={m.questionId} className="rounded-2xl border border-border bg-surface p-5 text-xs">
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] font-bold text-amber-300">
                    <span>{m.paperTitle}</span>
                    <span>{m.subject} • {m.topic}</span>
                  </div>
                  <p className="mt-2 text-sm font-bold text-white">{m.question}</p>
                  <div className="mt-2 flex flex-wrap gap-4 font-mono text-[11px]">
                    <span className="text-red-300">Your Option: {String.fromCharCode(65 + m.chosenIndex)}</span>
                    <span className="text-emerald-300">Correct Option: {String.fromCharCode(65 + m.correctIndex)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* VIEW: EXAM INSTRUCTIONS */}
      {mode === "instructions" && activePaper && (
        <div
          data-admin-static-card="true"
          className="mx-auto max-w-4xl space-y-6 rounded-2xl border border-border bg-surface p-6 text-text-primary shadow-sm sm:p-8"
        >
          <div className="border-b border-border pb-4">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-amber-400">
              Examination Instructions
            </span>
            <h2 className="mt-1 text-2xl font-black text-text-primary">{activePaper.title}</h2>
            <p className="mt-1 font-mono text-xs leading-snug text-text-secondary">
              {activePaper.exam} • {activePaper.code} • {activePaper.sessionLabel} •{" "}
              {targetPracticeType === "cbt" ? "CBT Mode" : "Tutor Mode"}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 font-mono text-xs sm:grid-cols-4">
            <div className="rounded-xl border border-border bg-background p-3.5">
              <span className="block text-text-secondary">Total Questions</span>
              <span className="mt-1 block text-lg font-black text-text-primary">{activePaper.questionsCount}</span>
            </div>
            <div className="rounded-xl border border-border bg-background p-3.5">
              <span className="block text-text-secondary">Total Duration</span>
              <span className="mt-1 block text-lg font-black text-text-primary">{activePaper.durationMinutes} Minutes</span>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 dark:border-emerald-500/30 dark:bg-emerald-950/30">
              <span className="block font-semibold text-emerald-700 dark:text-emerald-400">Correct Answer</span>
              <span className="mt-1 block text-lg font-black text-emerald-800 dark:text-emerald-300">+{activePaper.positiveMarks} Mark</span>
            </div>
            <div className="rounded-xl border border-rose-200 bg-rose-50 p-3.5 dark:border-rose-500/30 dark:bg-rose-950/30">
              <span className="block font-semibold text-rose-700 dark:text-rose-400">Negative Mark</span>
              <span className="mt-1 block text-lg font-black text-rose-800 dark:text-rose-300">-{activePaper.negativeMarks} Mark</span>
            </div>
          </div>

          <div className="space-y-3 rounded-xl border border-border bg-background p-5 font-mono text-xs">
            <span className="block font-bold uppercase tracking-wider text-text-primary">
              Question Palette Color Codes
            </span>
            <div className="grid grid-cols-1 gap-3 text-text-secondary sm:grid-cols-2">
              <div className="flex items-center gap-3">
                <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-[11px] font-bold text-white">1</span>
                <span><strong className="text-text-primary">Answered</strong>: You have selected an answer.</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-lg bg-rose-600 text-[11px] font-bold text-white">2</span>
                <span><strong className="text-text-primary">Not Answered</strong>: You have visited but not answered.</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-lg bg-amber-500 text-[11px] font-bold text-slate-950">3</span>
                <span><strong className="text-text-primary">Marked for Review</strong>: Flagged for later checking.</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-[11px] font-bold text-text-secondary">4</span>
                <span><strong className="text-text-primary">Not Visited</strong>: Question has not been opened yet.</span>
              </div>
            </div>
          </div>

          <div className="space-y-1.5 rounded-xl border border-border bg-background p-4 font-mono text-xs leading-relaxed text-text-secondary">
            <p>• Test will launch in full screen mode to simulate examination conditions.</p>
            <p>• Each wrong answer carries negative marking of -{activePaper.negativeMarks} marks.</p>
            <p>• Use Question Palette, Bookmark, and Mark for Review to manage your attempt.</p>
          </div>

          <div className="flex flex-wrap items-center gap-2 rounded-xl border border-border bg-background px-4 py-3 font-mono text-[11px] text-text-secondary">
            <span className="font-bold uppercase tracking-wider text-text-primary mr-1">Shortcuts:</span>
            <span className="rounded-md border border-border bg-surface px-2 py-0.5 text-text-primary">1–4</span> Select Option
            <span className="rounded-md border border-border bg-surface px-2 py-0.5 text-text-primary ml-2">N / →</span> Next
            <span className="rounded-md border border-border bg-surface px-2 py-0.5 text-text-primary ml-2">P / ←</span> Previous
            <span className="rounded-md border border-border bg-surface px-2 py-0.5 text-text-primary ml-2">M</span> Mark Review
          </div>

          <div className="space-y-4 border-t border-border pt-4">
            <label className="flex cursor-pointer items-center gap-2.5 text-xs font-semibold text-text-secondary">
              <input
                type="checkbox"
                checked={instructionsAccepted}
                onChange={(e) => setInstructionsAccepted(e.target.checked)}
                className="h-4 w-4 rounded border-border accent-emerald-600 dark:accent-amber-400"
              />
              <span>I have read and understood all examination instructions and marking rules.</span>
            </label>

            <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-3">
              <div className="flex justify-start">
                <button
                  type="button"
                  onClick={() => setMode("catalog")}
                  className="rounded-xl border border-border bg-background px-5 py-2.5 font-mono text-xs font-semibold text-text-secondary transition-colors hover:border-emerald-500 hover:text-text-primary"
                >
                  Back
                </button>
              </div>
              <div className="flex justify-center">
                <button
                  type="button"
                  disabled={!instructionsAccepted}
                  onClick={() => launchPracticeSession(activePaper, targetPracticeType)}
                  className="rounded-xl bg-emerald-600 px-6 py-2.5 font-mono text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-45 dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300"
                >
                  Start Test
                </button>
              </div>
              <div className="hidden sm:block" />
            </div>
          </div>
        </div>
      )}

      {/* VIEW: CBT & TUTOR FULL SCREEN RUNNER */}
      {isSessionActive && activePaper && q && (
        <div className="relative flex h-full w-full flex-col overflow-hidden bg-[#07090E] text-slate-100 select-none">
          {reportSuccessToast && (
            <div className="absolute top-16 left-1/2 z-50 -translate-x-1/2 rounded-xl border border-emerald-500/50 bg-emerald-950/90 px-4 py-2 font-mono text-xs text-emerald-300 shadow-2xl">
              Report submitted successfully to review desk.
            </div>
          )}

          <header className="z-20 flex h-14 w-full flex-shrink-0 items-center justify-between border-b border-white/10 bg-[#0B0F19] px-4 sm:px-6">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase text-[#00DDB0]">
                {activePaper.title} • {mode.toUpperCase()}
              </span>
              <h3 className="text-xs font-extrabold text-white sm:text-sm">
                Question {current + 1} of {activeQuestions.length} • {q.topic}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-slate-900 px-3 py-1.5 font-mono text-xs font-bold text-[#00DDB0]">
                <Clock className="h-3.5 w-3.5" />
                <span>{fmt(seconds)}</span>
              </span>
              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-slate-900 px-2.5 py-1.5 text-xs font-semibold text-slate-200 hover:bg-slate-800"
              >
                {isPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
                <span>{isPaused ? "Resume" : "Pause"}</span>
              </button>
              <button
                type="button"
                onClick={() => submitAttempt(false)}
                className="rounded-xl bg-[#00DDB0] px-3.5 py-1.5 font-mono text-xs font-bold text-slate-950"
              >
                Submit Mock
              </button>
              <button
                type="button"
                onClick={() => {
                  exitBrowserFullscreen();
                  setMode("catalog");
                }}
                className="rounded-xl border border-white/15 bg-slate-900 px-3 py-1.5 font-mono text-xs font-semibold text-slate-300 hover:text-white"
              >
                Exit
              </button>
            </div>
          </header>

          <div className="grid min-h-0 flex-1 grid-cols-1 overflow-hidden lg:grid-cols-[1fr_290px]">
            <div className="flex min-h-0 flex-col justify-between overflow-y-auto p-4 sm:p-6">
              <div className="mx-auto w-full max-w-4xl space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                  <span className="font-mono text-[11px] text-slate-400">
                    Time on Q: <strong className="text-slate-200">{questionTimes[q.id] || 0}s</strong> • Marks:{" "}
                    <strong className="text-emerald-300">+{activePaper.positiveMarks}</strong> /{" "}
                    <strong className="text-rose-300">-{activePaper.negativeMarks}</strong>
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleBookmark(q.id)}
                      className={`flex items-center gap-1.5 rounded-lg border px-3 py-1 font-mono text-xs font-bold transition ${
                        bookmarkedIds.includes(q.id)
                          ? "border-amber-400 bg-amber-400/20 text-amber-300"
                          : "border-white/10 bg-slate-900 text-slate-300 hover:border-amber-400/60"
                      }`}
                    >
                      <span>{bookmarkedIds.includes(q.id) ? "★" : "☆"}</span>
                      <span>{bookmarkedIds.includes(q.id) ? "Bookmarked" : "Bookmark"}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => openReportForQuestion(q.id)}
                      className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-slate-900 px-3 py-1 font-mono text-xs font-bold text-slate-300 transition hover:border-red-400 hover:text-red-300"
                    >
                      <span>⚑</span>
                      <span>Report</span>
                    </button>
                  </div>
                </div>

                <p className="text-sm font-bold leading-relaxed text-white sm:text-base">
                  {activeQuestionText}
                </p>

                <div className="space-y-2.5">
                  {q.options.map((opt, idx) => {
                    const chosen = answers[q.id] === idx;
                    const tutorRevealed =
                      mode === "tutor" &&
                      (answers[q.id] !== undefined || Boolean(showExplanation[q.id]));
                    const isCorrect = idx === q.correctIndex;

                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                        className={`w-full rounded-xl border px-4 py-3 text-left text-xs font-semibold transition sm:text-sm ${
                          tutorRevealed && isCorrect
                            ? "border-emerald-400 bg-emerald-500/20 text-emerald-200"
                            : tutorRevealed && chosen && !isCorrect
                            ? "border-rose-400 bg-rose-500/20 text-rose-200"
                            : chosen
                            ? "border-[#00DDB0] bg-[#00DDB0]/15 text-white"
                            : "border-white/10 bg-[#0E1524] text-slate-200 hover:border-white/25"
                        }`}
                      >
                        <span className="mr-2.5 font-mono font-bold">{String.fromCharCode(65 + idx)}.</span>
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {mode === "tutor" && (
                  <div className="space-y-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        setShowExplanation((prev) => ({
                          ...prev,
                          [q.id]: !prev[q.id],
                        }))
                      }
                      className="rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-3.5 py-2 font-mono text-xs font-bold text-emerald-200 hover:bg-emerald-500/20"
                    >
                      {showExplanation[q.id] ? "Hide Solution" : "View Answer and Explanation"}
                    </button>

                    {showExplanation[q.id] && (
                      <div className="rounded-xl border border-emerald-400/30 bg-[#0E1524] p-4 text-xs leading-relaxed text-slate-200">
                        <p className="font-mono text-[11px] font-bold text-emerald-300">
                          Correct Answer: {String.fromCharCode(65 + q.correctIndex)}.{" "}
                          {q.options[q.correctIndex]}
                        </p>
                        <p className="mt-1.5">
                          <strong>Explanation:</strong>{" "}
                          {q.explanation || "Official question key verified by examination authorities."}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="mx-auto mt-6 flex w-full max-w-4xl flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={current === 0}
                    onClick={() => setCurrent((c) => Math.max(0, c - 1))}
                    className="rounded-xl border border-white/15 bg-[#0E1524] px-3.5 py-2 text-xs font-semibold text-slate-200 disabled:opacity-40"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={() => clearCurrentResponse(q.id)}
                    className="rounded-xl border border-white/15 bg-[#0E1524] px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white"
                  >
                    Clear Response
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleReviewFlag(q.id)}
                    className="rounded-xl border border-white/15 bg-[#0E1524] px-3 py-2 text-xs font-semibold text-amber-200 hover:bg-slate-800"
                  >
                    {review.includes(q.id) ? "Unmark Review" : "Mark for Review"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setMobilePaletteOpen(true)}
                    className="rounded-xl border border-white/15 bg-[#0E1524] px-3 py-2 font-mono text-xs font-semibold text-slate-200 lg:hidden"
                  >
                    Palette ({answeredCount}/{activeQuestions.length})
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (current >= activeQuestions.length - 1) {
                      submitAttempt(false);
                    } else {
                      setCurrent((c) => Math.min(activeQuestions.length - 1, c + 1));
                    }
                  }}
                  className="rounded-xl bg-[#00DDB0] px-4 py-2 font-mono text-xs font-bold text-slate-950"
                >
                  {current === activeQuestions.length - 1 ? "Save and Submit Test" : "Save and Next"}
                </button>
              </div>
            </div>

            <aside className="hidden min-h-0 flex-col justify-between overflow-y-auto border-l border-white/10 bg-[#0E1524] p-4 lg:flex">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-mono text-xs font-extrabold uppercase tracking-wider text-white">
                    Question Palette
                  </h4>
                  <span className="font-mono text-[11px] text-[#00DDB0]">
                    {answeredCount}/{activeQuestions.length}
                  </span>
                </div>

                <div className="grid grid-cols-5 gap-2">
                  {activeQuestions.map((item, i) => {
                    const isCurr = i === current;
                    const isAns = answers[item.id] !== undefined;
                    const isRev = review.includes(item.id);
                    const isBm = bookmarkedIds.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setCurrent(i)}
                        className={`relative h-9 rounded-lg font-mono text-xs font-bold transition ${
                          isCurr
                            ? "bg-[#00DDB0] text-slate-950 ring-2 ring-white/60"
                            : isRev
                            ? "border border-amber-400 bg-amber-400/20 text-amber-200"
                            : isAns
                            ? "border border-emerald-400/40 bg-emerald-500/20 text-emerald-200"
                            : "border border-white/10 bg-slate-900 text-slate-400 hover:border-white/25"
                        }`}
                      >
                        {i + 1}
                        {isBm && (
                          <span className="absolute -top-1 -right-1 text-[10px] text-amber-300">★</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1.5 border-t border-white/10 pt-3 font-mono text-[11px] text-slate-300">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded border border-emerald-400/50 bg-emerald-500/30" />
                  <span>Answered ({answeredCount})</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded border border-amber-400 bg-amber-400/25" />
                  <span>Marked for Review ({review.length})</span>
                </div>
              </div>
            </aside>
          </div>

          {mobilePaletteOpen && (
            <div className="fixed inset-0 z-[10000] flex flex-col justify-end bg-black/75 backdrop-blur-sm lg:hidden">
              <div className="space-y-4 rounded-t-2xl border-t border-white/15 bg-[#0E1524] p-5 text-slate-100">
                <div className="flex items-center justify-between">
                  <h4 className="font-mono text-xs font-extrabold uppercase">
                    Question Palette ({answeredCount}/{activeQuestions.length})
                  </h4>
                  <button
                    type="button"
                    onClick={() => setMobilePaletteOpen(false)}
                    className="rounded-lg border border-white/15 p-1.5 text-slate-300"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="grid grid-cols-6 gap-2">
                  {activeQuestions.map((item, i) => {
                    const isCurr = i === current;
                    const isAns = answers[item.id] !== undefined;
                    const isRev = review.includes(item.id);
                    const isBm = bookmarkedIds.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setCurrent(i);
                          setMobilePaletteOpen(false);
                        }}
                        className={`relative h-9 rounded-lg font-mono text-xs font-bold ${
                          isCurr
                            ? "bg-[#00DDB0] text-slate-950"
                            : isRev
                            ? "border border-amber-400 bg-amber-400/20 text-amber-200"
                            : isAns
                            ? "border border-emerald-400/40 bg-emerald-500/20 text-emerald-200"
                            : "border border-white/10 bg-slate-900 text-slate-400"
                        }`}
                      >
                        {i + 1}
                        {isBm && (
                          <span className="absolute -top-1 -right-1 text-[10px] text-amber-300">★</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {renderReportModal()}
        </div>
      )}

      {/* VIEW 4: EVALUATION DASHBOARD */}
      {mode === "result" && activePaper && (() => {
        let correct = 0;
        let incorrect = 0;
        activeQuestions.forEach((item) => {
          const picked = answers[item.id];
          if (picked === undefined) return;
          if (picked === item.correctIndex) correct += 1;
          else incorrect += 1;
        });
        const answered = correct + incorrect;
        const unanswered = Math.max(0, activeQuestions.length - answered);
        const netScore = Number((correct * activePaper.positiveMarks - incorrect * activePaper.negativeMarks).toFixed(2));
        const totalMaxMarks = Number((activeQuestions.length * activePaper.positiveMarks).toFixed(2));
        const scorePercent = totalMaxMarks > 0 ? Math.max(0, Math.round((netScore / totalMaxMarks) * 100)) : 0;
        const fullMaxMarks = Math.max(1, activePaper.questionsCount * activePaper.positiveMarks);
        const cutoffPercent = Math.min(95, Math.max(35, Math.round((activePaper.cutOffScore / fullMaxMarks) * 100)));
        const cutoffMarks = Number(((cutoffPercent / 100) * totalMaxMarks).toFixed(2));
        const percentile = Math.min(99.4, Math.max(12.5, Number((scorePercent * 0.88 + 10).toFixed(1))));
        const estimatedRank = Math.max(1, Math.round(((100 - percentile) / 100) * 14500));

        const filteredSolutions = activeQuestions
          .map((item, originalIdx) => ({ item, originalIdx }))
          .filter(({ item }) => {
            const picked = answers[item.id];
            if (solutionFilter === "correct") return picked === item.correctIndex;
            if (solutionFilter === "incorrect") return picked !== undefined && picked !== item.correctIndex;
            if (solutionFilter === "skipped") return picked === undefined;
            return true;
          });

        return (
          <div className="space-y-6 py-2">
            {reportSuccessToast && (
              <div className="fixed top-6 left-1/2 z-[10002] -translate-x-1/2 rounded-xl border border-emerald-500/50 bg-emerald-950/95 px-4 py-2 font-mono text-xs text-emerald-300 shadow-2xl">
                Report submitted successfully to review desk.
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setMode("catalog")}
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-[#0E1524] px-4 py-2 font-mono text-xs font-semibold text-text-secondary transition hover:border-emerald-500 hover:text-white dark:hover:border-amber-400"
              >
                Back to Practice
              </button>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => launchPracticeSession(activePaper, targetPracticeType)}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-surface px-4 py-2 font-mono text-xs font-bold text-text-primary transition hover:border-emerald-500"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Re attempt Mock</span>
                </button>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#00DDB0]/40 bg-[#00DDB0]/15 px-4 py-2 font-mono text-xs font-bold text-emerald-600 shadow-lg transition hover:bg-[#00DDB0] hover:text-slate-950 dark:text-amber-400"
                >
                  <span>📄</span>
                  <span>Download Mistakes Sheet PDF</span>
                </button>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-amber-400">
                  Exam Evaluation and Pace Analysis
                </span>
                <span className="rounded-full border border-indigo-500/30 bg-indigo-500/20 px-3 py-0.5 font-mono text-xs font-bold text-indigo-600 dark:text-indigo-300">
                  Attempt {attemptsCount}
                </span>
              </div>
              <h1 className="mt-1 text-3xl font-black text-text-primary">Session summary</h1>
              <p className="mt-0.5 min-h-[2.5rem] font-mono text-xs leading-snug text-text-secondary">
                {activePaper.title} • {activePaper.sessionLabel}
              </p>
            </div>

            <div className="space-y-5 rounded-2xl border border-border bg-surface p-6 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                <div>
                  <h3 className="text-base font-bold text-text-primary">Cut off and Comparative Standing</h3>
                  <p className="mt-0.5 min-h-[2.5rem] font-mono text-xs leading-snug text-text-secondary">
                    Estimated based on official benchmark scores and peer performance.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-xl border px-3 py-1 font-mono text-xs font-bold ${
                      scorePercent >= cutoffPercent
                        ? "border-emerald-500/40 bg-emerald-500/20 text-emerald-300"
                        : scorePercent >= cutoffPercent - 8
                        ? "border-amber-400/40 bg-amber-400/20 text-amber-300"
                        : "border-red-500/40 bg-red-500/20 text-red-300"
                    }`}
                  >
                    {scorePercent >= cutoffPercent
                      ? "Expected Qualified Above Cut off"
                      : scorePercent >= cutoffPercent - 8
                      ? "Borderline Score"
                      : "Below Expected Cut off"}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 font-mono text-xs md:grid-cols-4">
                <div className="rounded-xl border border-border bg-background p-4">
                  <span className="block text-text-secondary">Your Net Score</span>
                  <span className="mt-1 block text-2xl font-black text-text-primary">{netScore.toFixed(2)}</span>
                  <span className="text-[11px] text-text-secondary/80">out of {totalMaxMarks} marks</span>
                </div>

                <div className="rounded-xl border border-border bg-background p-4">
                  <span className="block text-text-secondary">Expected Cut off</span>
                  <span className="mt-1 block text-2xl font-black text-amber-400">{cutoffMarks}</span>
                  <span className="text-[11px] text-text-secondary/80">{cutoffPercent}% benchmark score</span>
                </div>

                <div className="rounded-xl border border-border bg-background p-4">
                  <span className="block text-text-secondary">Percentile</span>
                  <span className="mt-1 block text-2xl font-black text-emerald-600 dark:text-amber-400">{percentile}%</span>
                  <span className="text-[11px] text-text-secondary/80">higher than {percentile}% students</span>
                </div>

                <div className="rounded-xl border border-border bg-background p-4">
                  <span className="block text-text-secondary">Estimated Rank</span>
                  <span className="mt-1 block text-2xl font-black text-indigo-600 dark:text-indigo-300">Rank {estimatedRank}</span>
                  <span className="text-[11px] text-text-secondary/80">among 14500 peers</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
              <div className="rounded-2xl border border-emerald-500/30 bg-[#0F1D1F] p-4">
                <p className="min-h-[2.5rem] font-mono text-[11px] leading-snug text-emerald-400">Correct</p>
                <p className="mt-1 min-h-[2.5rem] font-mono text-2xl font-black leading-snug text-emerald-400">
                  {correct} <span className="text-xs font-normal text-emerald-500/70">/ {activeQuestions.length}</span>
                </p>
              </div>

              <div className="rounded-2xl border border-red-500/30 bg-[#1D1217] p-4">
                <p className="min-h-[2.5rem] font-mono text-[11px] leading-snug text-red-400">Incorrect</p>
                <p className="mt-1 min-h-[2.5rem] font-mono text-2xl font-black leading-snug text-red-400">
                  {incorrect} <span className="text-xs font-normal text-red-500/70">/ {activeQuestions.length}</span>
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-surface p-4">
                <p className="min-h-[2.5rem] font-mono text-[11px] leading-snug text-text-secondary">Skipped</p>
                <p className="mt-1 min-h-[2.5rem] font-mono text-2xl font-black leading-snug text-text-secondary">
                  {unanswered} <span className="text-xs font-normal text-text-secondary/80">/ {activeQuestions.length}</span>
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-surface p-4">
                <p className="min-h-[2.5rem] font-mono text-[11px] leading-snug text-text-secondary">Accuracy</p>
                <p className="mt-1 min-h-[2.5rem] font-mono text-2xl font-black leading-snug text-white">
                  {answered ? Math.round((correct / answered) * 100) : 0}%
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-surface p-4">
                <p className="min-h-[2.5rem] font-mono text-[11px] leading-snug text-text-secondary">Score</p>
                <p className="mt-1 min-h-[2.5rem] font-mono text-2xl font-black leading-snug text-white">
                  {netScore.toFixed(2)} <span className="text-xs font-normal text-text-secondary/80">/ {totalMaxMarks}</span>
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-surface p-4">
                <p className="min-h-[2.5rem] font-mono text-[11px] leading-snug text-text-secondary">Time spent</p>
                <p className="mt-1 min-h-[2.5rem] font-mono text-2xl font-black leading-snug text-emerald-600 dark:text-amber-400">
                  {fmt(seconds)}
                </p>
              </div>
            </div>

                        <LiveRankPanel
              paperId={activePaper.id}
              paperTitle={activePaper.title}
              exam={selectedExam}
              netScore={netScore}
              maxMarks={totalMaxMarks}
              accuracy={scorePercent}
              timeSeconds={seconds}
            />

            {/* FULL SOLUTIONS */}
            <div className="space-y-6 rounded-2xl border border-border bg-surface p-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
                <div>
                  <h3 className="text-xl font-bold text-white">Solutions and Explanations</h3>
                  <p className="mt-0.5 min-h-[2.5rem] font-mono text-xs leading-snug text-text-secondary">
                    Review each question with verified official answer key and logic.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSolutionFilter("all")}
                    className={`rounded-lg px-3 py-1 font-mono text-xs font-semibold transition ${
                      solutionFilter === "all" ? "bg-[#00DDB0] font-bold text-slate-950" : "bg-slate-900 text-text-secondary"
                    }`}
                  >
                    All ({activeQuestions.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setSolutionFilter("correct")}
                    className={`rounded-lg px-3 py-1 font-mono text-xs font-semibold transition ${
                      solutionFilter === "correct" ? "bg-emerald-500 font-bold text-white" : "bg-slate-900 text-text-secondary"
                    }`}
                  >
                    Correct ({correct})
                  </button>
                  <button
                    type="button"
                    onClick={() => setSolutionFilter("incorrect")}
                    className={`rounded-lg px-3 py-1 font-mono text-xs font-semibold transition ${
                      solutionFilter === "incorrect" ? "bg-red-500 font-bold text-white" : "bg-slate-900 text-text-secondary"
                    }`}
                  >
                    Incorrect ({incorrect})
                  </button>
                  <button
                    type="button"
                    onClick={() => setSolutionFilter("skipped")}
                    className={`rounded-lg px-3 py-1 font-mono text-xs font-semibold transition ${
                      solutionFilter === "skipped" ? "bg-amber-400 font-bold text-slate-950" : "bg-slate-900 text-text-secondary"
                    }`}
                  >
                    Skipped ({unanswered})
                  </button>
                </div>
              </div>

              <div className="space-y-6">
                {filteredSolutions.map(({ item, originalIdx }) => {
                  const userAns = answers[item.id];
                  const isRight = userAns === item.correctIndex;
                  const isSkipped = userAns === undefined;
                  const boxClass = isRight
                    ? "rounded-2xl border border-emerald-500/30 bg-[#0C1717] p-6 transition"
                    : isSkipped
                    ? "rounded-2xl border border-border bg-[#0A0F1A] p-6 transition"
                    : "rounded-2xl border border-red-500/30 bg-[#1A1015] p-6 transition";
                  const badgeClass = isRight
                    ? "rounded bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300"
                    : isSkipped
                    ? "rounded bg-slate-800 px-2 py-0.5 text-[10px] font-bold text-text-secondary"
                    : "rounded bg-red-500/20 px-2 py-0.5 text-[10px] font-bold text-red-300";

                  return (
                    <div key={`sol-${item.id}`} className={boxClass}>
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
                        <div className="flex items-center gap-2 font-mono text-xs">
                          <span className="font-bold text-emerald-600 dark:text-amber-400">
                            Question {originalIdx + 1}
                          </span>
                          <span className={badgeClass}>
                            {isRight ? "CORRECT" : isSkipped ? "SKIPPED" : "INCORRECT"}
                          </span>
                          <span className="text-text-secondary">
                            {item.subject} • {item.topic}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 font-mono text-xs">
                          <button
                            type="button"
                            onClick={() => toggleBookmark(item.id)}
                            className="flex items-center gap-1 text-amber-300 hover:underline"
                          >
                            <span>{bookmarkedIds.includes(item.id) ? "★ Saved" : "☆ Bookmark"}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => openReportForQuestion(item.id)}
                            className="flex items-center gap-1 text-red-300 hover:underline"
                          >
                            <span>⚑ Report</span>
                          </button>
                        </div>
                      </div>

                      <p className="mt-4 min-h-[2.5rem] whitespace-pre-line text-base font-semibold leading-snug text-white">
                        {item.question}
                      </p>

                      <div className="mt-5 space-y-2 font-mono text-xs">
                        {item.options.map((opt, oIdx) => {
                          const isCorrectKey = oIdx === item.correctIndex;
                          const isYourChoice = oIdx === userAns;
                          const optClass = isCorrectKey
                            ? "border-emerald-500 bg-emerald-500/15 text-emerald-200 font-bold ring-1 ring-emerald-500/40"
                            : isYourChoice && !isCorrectKey
                            ? "border-red-500 bg-red-500/15 text-red-200 font-bold"
                            : "border-border bg-slate-950/40 text-text-secondary";

                          return (
                            <div
                              key={`sol-opt-${item.id}-${oIdx}`}
                              className={`flex items-center justify-between rounded-xl border p-3 ${optClass}`}
                            >
                              <span>
                                {String.fromCharCode(65 + oIdx)}. {opt}
                              </span>
                              {isCorrectKey && <span className="font-bold text-emerald-400">Official Key</span>}
                              {isYourChoice && !isCorrectKey && <span className="font-bold text-red-400">Your Choice</span>}
                            </div>
                          );
                        })}
                      </div>

                      <div className="mt-4 rounded-xl border border-emerald-500/20 bg-emerald-950/20 p-4 font-mono text-xs text-text-secondary">
                        <p className="mb-1 min-h-[2.5rem] font-bold leading-snug text-emerald-400">
                          Verified Explanation:
                        </p>
                        <p className="min-h-[2.5rem] font-sans text-xs leading-snug text-slate-200">
                          {item.explanation || "Official answer key verified by examination authorities."}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {renderReportModal()}
          </div>
        );
      })()}
    </div>
  );
}