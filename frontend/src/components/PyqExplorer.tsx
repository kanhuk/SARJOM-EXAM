"use client";

import React, { useEffect, useMemo, useState } from "react";
import { ALL_PYQ_DATASETS } from "../data/pyqMasterRegistry";

interface ExplorerQuestion {
  id: string;
  qNum: number;
  exam: string;
  year: string;
  paper: string;
  subject: string;
  topic: string;
  subtopic: string;
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
  imageUrl?: string;
}

interface PyqExplorerProps {
  initialExam?: string;
  onClose?: () => void;
  inline?: boolean;
  bookmarkedIds?: string[];
  onToggleBookmark?: (questionId: string) => void;
}

const PAGE_SIZE = 20;
const MINI_SET_SIZE = 25;
const MISTAKES_KEY = "sarjom_mistakes_v1";
const BOOKMARKS_KEY = "sarjom_my_bookmarks";
const REPORTS_KEY = "sarjom_admin_reports";

function loadIdList(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveMistakeToStorage(qId: string) {
  try {
    const list = loadIdList(MISTAKES_KEY);
    if (!list.includes(qId)) {
      list.unshift(qId);
      localStorage.setItem(MISTAKES_KEY, JSON.stringify(list.slice(0, 500)));
    }
  } catch {
    // ignore storage errors
  }
}

function toggleBookmarkInStorage(qId: string): string[] {
  try {
    const list = loadIdList(BOOKMARKS_KEY);
    const next = list.includes(qId) ? list.filter((id) => id !== qId) : [qId, ...list].slice(0, 500);
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(next));
    return next;
  } catch {
    return [];
  }
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function PyqExplorer({ initialExam = "All", onClose, inline = false, bookmarkedIds: externalBookmarks, onToggleBookmark }: PyqExplorerProps) {
  const allQuestions = useMemo<ExplorerQuestion[]>(() => {
    const out: ExplorerQuestion[] = [];
    const seen = new Set<string>();
    for (const ds of ALL_PYQ_DATASETS as any[]) {
      const exam = String(ds.examName || "Other").trim();
      const year = String(ds.year || "").trim();
      const paper = String(ds.paper || "").trim();
      const qs = Array.isArray(ds.questions) ? ds.questions : [];
      qs.forEach((q: any, idx: number) => {
        const m = q.metadata || {};
        const id = String(q.id || `${exam}-${year}-${paper}-${idx + 1}`);
        if (seen.has(id)) return;
        seen.add(id);

        const rawSubject = String(m.subject || q.subject || paper || "General").trim();
        const rawTopic = String(m.topic || q.topic || "General").trim();
        const rawSub = String(m.subtopic || q.subtopic || "").trim();

        let topic = rawTopic;
        let subtopic = rawSub;
        if (!subtopic && rawTopic.includes(">")) {
          const parts = rawTopic.split(">").map((s: string) => s.trim()).filter(Boolean);
          topic = parts[0] || rawTopic;
          subtopic = parts.slice(1).join(" > ");
        }

        const ans =
          typeof m.answerIndex === "number"
            ? m.answerIndex
            : typeof q.answerIndex === "number"
              ? q.answerIndex
              : typeof q.correctAnswer === "number"
                ? q.correctAnswer
                : 0;

        out.push({
          id,
          qNum: idx + 1,
          exam,
          year,
          paper,
          subject: rawSubject || "General",
          topic: topic || "General",
          subtopic: subtopic || "",
          question: String(m.question || q.question || q.title || ""),
          options: Array.isArray(m.options) ? m.options : Array.isArray(q.options) ? q.options : [],
      imageUrl: q.imageUrl,
          answerIndex: ans,
          explanation: String(m.explanation || q.explanation || ""),
        });
      });
    }
    return out;
  }, []);

  const examCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const q of allQuestions) map.set(q.exam, (map.get(q.exam) || 0) + 1);
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
  }, [allQuestions]);

  const validInitialExam = useMemo(() => {
    if (!initialExam || initialExam === "All") return "All";
    const found = examCounts.find(([ex]) => ex.toLowerCase() === initialExam.toLowerCase());
    return found ? found[0] : "All";
  }, [initialExam, examCounts]);

  // Core Filters
  const [selectedExam, setSelectedExam] = useState<string>(validInitialExam);
  const [selectedYear, setSelectedYear] = useState<string>("All");
  const [selectedSubject, setSelectedSubject] = useState<string>("All");
  const [selectedTopic, setSelectedTopic] = useState<string>("All");
  const [selectedSubtopic, setSelectedSubtopic] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Workspace Mode: hub | practice | test
  const [viewMode, setViewMode] = useState<"hub" | "practice" | "test">("hub");
  const [activeSetTitle, setActiveSetTitle] = useState<string>("");
  const [activeQuestions, setActiveQuestions] = useState<ExplorerQuestion[]>([]);

  // Sub-topic Mini-Sets state
  const [miniSetSubject, setMiniSetSubject] = useState<string>("");
  const [miniSetSearch, setMiniSetSearch] = useState<string>("");
  const [collapsedMiniTopics, setCollapsedMiniTopics] = useState<Record<string, boolean>>({});

  // Analysis Matrix state
  const [expandedSubjects, setExpandedSubjects] = useState<Record<string, boolean>>({});

  // Practice View state (List vs 1-by-1 Practice + Filters + Elimination + Bookmarks)
  const [practiceLayout, setPracticeLayout] = useState<"list" | "single">("list");
  const [singleIdx, setSingleIdx] = useState<number>(0);
  const [practiceFilter, setPracticeFilter] = useState<"all" | "unattempted" | "wrong" | "bookmarked">("all");
  const [showAllAnswers, setShowAllAnswers] = useState<boolean>(false);
  const [eliminated, setEliminated] = useState<Record<string, Record<number, boolean>>>({});
  const [page, setPage] = useState<number>(1);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [mistakeIds, setMistakeIds] = useState<string[]>([]);
  const [localBookmarkIds, setLocalBookmarkIds] = useState<string[]>([]);
  const bookmarkIds = externalBookmarks ?? localBookmarkIds;
  const [reportTarget, setReportTarget] = useState<ExplorerQuestion | null>(null);
  const [reportIssue, setReportIssue] = useState<string>("Wrong Answer Key");
  const [reportComment, setReportComment] = useState<string>("");
  const [reportToast, setReportToast] = useState<string | null>(null);

  // Timed Test state
  const [testIdx, setTestIdx] = useState<number>(0);
  const [testAnswers, setTestAnswers] = useState<Record<string, number>>({});
  const [testSubmitted, setTestSubmitted] = useState<boolean>(false);
  const [secondsLeft, setSecondsLeft] = useState<number>(0);

  useEffect(() => {
    setMistakeIds(loadIdList(MISTAKES_KEY));
    setLocalBookmarkIds(loadIdList(BOOKMARKS_KEY));
  }, []);

  useEffect(() => {
    if (viewMode !== "test" || testSubmitted || secondsLeft <= 0) return;
    const t = window.setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          setTestSubmitted(true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(t);
  }, [viewMode, testSubmitted, secondsLeft]);

  // Cascading Pools
  const examPool = useMemo(() => {
    if (selectedExam === "All") return allQuestions;
    return allQuestions.filter((q) => q.exam === selectedExam);
  }, [allQuestions, selectedExam]);

  const yearCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const q of examPool) {
      if (q.year) map.set(q.year, (map.get(q.year) || 0) + 1);
    }
    return Array.from(map.entries()).sort((a, b) => Number(b[0]) - Number(a[0]));
  }, [examPool]);

  const yearPool = useMemo(() => {
    if (selectedYear === "All") return examPool;
    return examPool.filter((q) => q.year === selectedYear);
  }, [examPool, selectedYear]);

  const subjectCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const q of yearPool) map.set(q.subject, (map.get(q.subject) || 0) + 1);
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
  }, [yearPool]);

  const subjectPool = useMemo(() => {
    if (selectedSubject === "All") return yearPool;
    return yearPool.filter((q) => q.subject === selectedSubject);
  }, [yearPool, selectedSubject]);

  const topicCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const q of subjectPool) map.set(q.topic, (map.get(q.topic) || 0) + 1);
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
  }, [subjectPool]);

  const topicPool = useMemo(() => {
    if (selectedTopic === "All") return subjectPool;
    return subjectPool.filter((q) => q.topic === selectedTopic);
  }, [subjectPool, selectedTopic]);

  const subtopicCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const q of topicPool) {
      if (q.subtopic) map.set(q.subtopic, (map.get(q.subtopic) || 0) + 1);
    }
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
  }, [topicPool]);

  const filteredQuestions = useMemo(() => {
    let list = topicPool;
    if (selectedSubtopic !== "All") {
      list = list.filter((q) => q.subtopic === selectedSubtopic);
    }
    const qText = searchQuery.trim().toLowerCase();
    if (qText) {
      list = list.filter(
        (q) =>
          q.question.toLowerCase().includes(qText) ||
          q.subject.toLowerCase().includes(qText) ||
          q.topic.toLowerCase().includes(qText) ||
          q.subtopic.toLowerCase().includes(qText)
      );
    }
    return list;
  }, [topicPool, selectedSubtopic, searchQuery]);

  // Mini-Sets Data
  const miniSetSubjects = useMemo(() => {
    const map = new Map<string, number>();
    for (const q of examPool) map.set(q.subject, (map.get(q.subject) || 0) + 1);
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
  }, [examPool]);

  const activeMiniSubject = useMemo(() => {
    if (miniSetSubject && miniSetSubjects.some(([s]) => s === miniSetSubject)) return miniSetSubject;
    return miniSetSubjects[0]?.[0] || "";
  }, [miniSetSubject, miniSetSubjects]);

  const miniTopicGroups = useMemo(() => {
    const topicMap = new Map<string, Map<string, ExplorerQuestion[]>>();
    const qLower = miniSetSearch.trim().toLowerCase();

    for (const q of examPool) {
      if (q.subject !== activeMiniSubject) continue;
      if (qLower && !q.topic.toLowerCase().includes(qLower) && !q.subtopic.toLowerCase().includes(qLower)) continue;
      if (!topicMap.has(q.topic)) topicMap.set(q.topic, new Map());
      const subKey = q.subtopic || q.topic;
      const subMap = topicMap.get(q.topic)!;
      if (!subMap.has(subKey)) subMap.set(subKey, []);
      subMap.get(subKey)!.push(q);
    }

    return Array.from(topicMap.entries())
      .map(([topic, subMap]) => {
        const subRows = Array.from(subMap.entries())
          .sort((a, b) => b[1].length - a[1].length)
          .map(([label, qs]) => {
            const sets: ExplorerQuestion[][] = [];
            for (let i = 0; i < qs.length; i += MINI_SET_SIZE) {
              sets.push(qs.slice(i, i + MINI_SET_SIZE));
            }
            return { label, total: qs.length, sets };
          });
        const totalQs = subRows.reduce((acc, r) => acc + r.total, 0);
        const totalSets = subRows.reduce((acc, r) => acc + r.sets.length, 0);
        return { topic, totalQs, totalSets, subRows };
      })
      .sort((a, b) => b.totalQs - a.totalQs);
  }, [examPool, activeMiniSubject, miniSetSearch]);

  // Analysis Matrix
  const analysisData = useMemo(() => {
    const years = Array.from(new Set(examPool.map((q) => q.year).filter(Boolean))).sort(
      (a, b) => Number(b) - Number(a)
    );
    const subjMap = new Map<
      string,
      { total: number; byYear: Record<string, number>; topics: Map<string, { total: number; byYear: Record<string, number> }> }
    >();

    for (const q of examPool) {
      if (!subjMap.has(q.subject)) {
        subjMap.set(q.subject, { total: 0, byYear: {}, topics: new Map() });
      }
      const s = subjMap.get(q.subject)!;
      s.total += 1;
      if (q.year) s.byYear[q.year] = (s.byYear[q.year] || 0) + 1;

      if (!s.topics.has(q.topic)) {
        s.topics.set(q.topic, { total: 0, byYear: {} });
      }
      const t = s.topics.get(q.topic)!;
      t.total += 1;
      if (q.year) t.byYear[q.year] = (t.byYear[q.year] || 0) + 1;
    }

    const rows = Array.from(subjMap.entries())
      .sort((a, b) => b[1].total - a[1].total)
      .map(([subject, info]) => ({
        subject,
        total: info.total,
        byYear: info.byYear,
        topics: Array.from(info.topics.entries())
          .sort((a, b) => b[1].total - a[1].total)
          .map(([topic, tInfo]) => ({ topic, total: tInfo.total, byYear: tInfo.byYear })),
      }));

    return { years, rows };
  }, [examPool]);

  const clearAllFilters = () => {
    setSelectedExam("All");
    setSelectedYear("All");
    setSelectedSubject("All");
    setSelectedTopic("All");
    setSelectedSubtopic("All");
    setSearchQuery("");
  };

  const launchPractice = (qs: ExplorerQuestion[], title: string, layout: "list" | "single" = "list") => {
    if (qs.length === 0) return;
    setActiveQuestions(qs);
    setActiveSetTitle(title);
    setPracticeLayout(layout);
    setPracticeFilter("all");
    setShowAllAnswers(false);
    setSingleIdx(0);
    setPage(1);
    setViewMode("practice");
    if (inline) window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const launchTimedTest = (qs: ExplorerQuestion[], title: string) => {
    if (qs.length === 0) return;
    setActiveQuestions(qs);
    setActiveSetTitle(title);
    setTestIdx(0);
    setTestAnswers({});
    setTestSubmitted(false);
    setSecondsLeft(Math.max(5, Math.round(qs.length * 1.2)) * 60);
    setViewMode("test");
    if (inline) window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const launchRandom15 = () => {
    const pool = filteredQuestions.length > 0 ? filteredQuestions : examPool;
    const picked = shuffleArray(pool).slice(0, Math.min(15, pool.length));
    launchTimedTest(picked, `Random ${picked.length} Drill (${selectedExam === "All" ? "All Exams" : selectedExam})`);
  };

  const launchMistakesPractice = () => {
    const idSet = new Set(mistakeIds);
    const qs = allQuestions.filter((q) => idSet.has(q.id));
    if (qs.length === 0) return;
    launchPractice(qs, `Mistakes Notebook (${qs.length} Qs)`);
  };

  const launchBookmarksPractice = () => {
    const idSet = new Set(bookmarkIds);
    const qs = allQuestions.filter((q) => idSet.has(q.id));
    if (qs.length === 0) return;
    launchPractice(qs, `Bookmarked PYQs (${qs.length} Qs)`);
  };

  const handleSelectOption = (q: ExplorerQuestion, optIdx: number) => {
    if (answers[q.id] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
    setRevealed((prev) => ({ ...prev, [q.id]: true }));
    if (optIdx !== q.answerIndex) {
      saveMistakeToStorage(q.id);
      setMistakeIds(loadIdList(MISTAKES_KEY));
    }
  };

  const handleToggleEliminate = (e: React.MouseEvent, qId: string, optIdx: number) => {
    e.stopPropagation();
    setEliminated((prev) => ({
      ...prev,
      [qId]: { ...(prev[qId] || {}), [optIdx]: !prev[qId]?.[optIdx] },
    }));
  };

  const handleToggleBookmark = (qId: string) => {
    if (onToggleBookmark) {
      onToggleBookmark(qId);
    } else {
      setLocalBookmarkIds(toggleBookmarkInStorage(qId));
    }
  };

  const handleReportSubmit = () => {
    if (!reportTarget) return;
    const newReport = {
      id: `rep-${Date.now()}`,
      questionId: reportTarget.id,
      questionText: reportTarget.question || "",
      examName: reportTarget.exam || "PYQ",
      paperTitle: [reportTarget.exam, reportTarget.year, reportTarget.paper].filter(Boolean).join(" "),
      subject: reportTarget.subject || "General",
      topic: reportTarget.topic || "Core",
      issueType: reportIssue,
      comment: reportComment.trim(),
      timestamp: new Date().toLocaleString("en-IN"),
    };
    try {
      const existingRaw = localStorage.getItem(REPORTS_KEY);
      const existing = existingRaw ? JSON.parse(existingRaw) : [];
      const updated = [newReport, ...(Array.isArray(existing) ? existing : [])];
      localStorage.setItem(REPORTS_KEY, JSON.stringify(updated));
    } catch {}
    void fetch("/api/reports", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newReport),
    }).catch(() => {});
    setReportTarget(null);
    setReportComment("");
    setReportIssue("Wrong Answer Key");
    setReportToast("Report submitted to Admin Inbox!");
    window.setTimeout(() => setReportToast(null), 3000);
  };

  const handleResetPracticeSession = () => {
    const nextAnswers = { ...answers };
    const nextRevealed = { ...revealed };
    const nextElim = { ...eliminated };
    for (const q of activeQuestions) {
      delete nextAnswers[q.id];
      delete nextRevealed[q.id];
      delete nextElim[q.id];
    }
    setAnswers(nextAnswers);
    setRevealed(nextRevealed);
    setEliminated(nextElim);
    setShowAllAnswers(false);
    setSingleIdx(0);
    setPage(1);
  };

  // Practice Stats & Filtered Pool
  const bookmarkSet = useMemo(() => new Set(bookmarkIds), [bookmarkIds]);

  const practiceStats = useMemo(() => {
    let attempted = 0;
    let correct = 0;
    let wrong = 0;
    let bookmarked = 0;
    for (const q of activeQuestions) {
      if (bookmarkSet.has(q.id)) bookmarked += 1;
      const a = answers[q.id];
      if (a !== undefined) {
        attempted += 1;
        if (a === q.answerIndex) correct += 1;
        else wrong += 1;
      }
    }
    const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
    return { attempted, correct, wrong, unattempted: activeQuestions.length - attempted, bookmarked, accuracy };
  }, [activeQuestions, answers, bookmarkSet]);

  const visiblePracticeQuestions = useMemo(() => {
    if (practiceFilter === "unattempted") return activeQuestions.filter((q) => answers[q.id] === undefined);
    if (practiceFilter === "wrong") return activeQuestions.filter((q) => answers[q.id] !== undefined && answers[q.id] !== q.answerIndex);
    if (practiceFilter === "bookmarked") return activeQuestions.filter((q) => bookmarkSet.has(q.id));
    return activeQuestions;
  }, [activeQuestions, practiceFilter, answers, bookmarkSet]);

  const totalPages = Math.max(1, Math.ceil(visiblePracticeQuestions.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageQuestions = visiblePracticeQuestions.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);
  const safeSingleIdx = Math.min(singleIdx, Math.max(0, visiblePracticeQuestions.length - 1));

  // Keyboard shortcuts in 1-by-1 Practice mode
  useEffect(() => {
    if (viewMode !== "practice" || practiceLayout !== "single" || visiblePracticeQuestions.length === 0) return;
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      const currQ = visiblePracticeQuestions[safeSingleIdx];
      if (!currQ) return;
      if (e.key === "ArrowRight") {
        setSingleIdx((i) => Math.min(visiblePracticeQuestions.length - 1, i + 1));
      } else if (e.key === "ArrowLeft") {
        setSingleIdx((i) => Math.max(0, i - 1));
      } else {
        const k = e.key.toLowerCase();
        const idxMap: Record<string, number> = { a: 0, b: 1, c: 2, d: 3 };
        if (k in idxMap && currQ.options[idxMap[k]] !== undefined) {
          handleSelectOption(currQ, idxMap[k]);
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [viewMode, practiceLayout, visiblePracticeQuestions, safeSingleIdx, answers]);

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const testScore = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    for (const q of activeQuestions) {
      const a = testAnswers[q.id];
      if (a === undefined) continue;
      if (a === q.answerIndex) correct += 1;
      else wrong += 1;
    }
    const unattempted = activeQuestions.length - correct - wrong;
    const netMarks = Number((correct * 2 - wrong * 0.667).toFixed(2));
    return { correct, wrong, unattempted, netMarks };
  }, [activeQuestions, testAnswers]);

  const handleSubmitTest = () => {
    for (const q of activeQuestions) {
      const a = testAnswers[q.id];
      if (a !== undefined && a !== q.answerIndex) {
        saveMistakeToStorage(q.id);
      }
    }
    setMistakeIds(loadIdList(MISTAKES_KEY));
    setTestSubmitted(true);
  };

  const renderQuestionCard = (q: ExplorerQuestion, displayIndex: number) => {
    const picked = answers[q.id];
    const isShown = showAllAnswers || !!revealed[q.id];
    const isBookmarked = bookmarkSet.has(q.id);
    const qElim = eliminated[q.id] || {};

    return (
      <div key={q.id} className="rounded-2xl border border-border bg-surface p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
            <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-emerald-700 dark:text-emerald-300">
              Q{displayIndex}
            </span>
            {q.year && <span className="rounded bg-background px-2 py-0.5 border border-border">{q.year}</span>}
            <span className="rounded bg-background px-2 py-0.5 border border-border">{q.exam}</span>
            {q.paper && <span className="rounded bg-background px-2 py-0.5 border border-border">{q.paper}</span>}
            <span className="rounded bg-blue-500/10 px-2 py-0.5 text-blue-700 dark:text-blue-300">{q.subject}</span>
            <span className="rounded bg-amber-500/10 px-2 py-0.5 text-amber-700 dark:text-amber-300">{q.topic}</span>
            {q.subtopic && (
              <span className="rounded bg-purple-500/10 px-2 py-0.5 text-purple-700 dark:text-purple-300">
                {q.subtopic}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => handleToggleBookmark(q.id)}
              className={`rounded-lg border px-2.5 py-1 text-[11px] font-bold transition ${
                isBookmarked
                  ? "border-amber-500 bg-amber-500/15 text-amber-700 dark:text-amber-300"
                  : "border-border bg-background text-text-secondary hover:border-amber-500/60"
              }`}
            >
              {isBookmarked ? "\u2605 Saved" : "\u2606 Bookmark"}
            </button>
            <button
              type="button"
              onClick={() => {
                setReportTarget(q);
                setReportIssue("Wrong Answer Key");
                setReportComment("");
              }}
              className="rounded-lg border border-border bg-background px-2.5 py-1 text-[11px] font-bold text-text-secondary transition hover:border-rose-500/60 hover:text-rose-600 dark:hover:text-rose-300"
            >
              \u2691 Report
            </button>
          </div>
        </div>

        <div className="whitespace-pre-line text-sm font-medium leading-relaxed">{q.question}</div>
{q.imageUrl && (
  <img
    src={q.imageUrl}
    alt={q.id || "question-figure"}
    className="mt-3 max-h-80 rounded border border-slate-200 bg-white p-2 object-contain"
  />
)}

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {q.options.map((opt, idx) => {
            const isCorrect = idx === q.answerIndex;
            const isPicked = picked === idx;
            const isEliminated = !!qElim[idx];
            let cls = "border-border bg-background hover:border-emerald-500/60";
            if (isShown) {
              if (isCorrect) cls = "border-emerald-500 bg-emerald-500/15 text-emerald-800 dark:text-emerald-200 font-semibold";
              else if (isPicked) cls = "border-rose-500 bg-rose-500/15 text-rose-800 dark:text-rose-200";
            } else if (isEliminated) {
              cls = "border-border/50 bg-background/40 opacity-45 line-through";
            }

            return (
              <div
                key={idx}
                onClick={() => handleSelectOption(q, idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleSelectOption(q, idx);
                  }
                }}
                className={`flex items-start justify-between gap-2 rounded-xl border px-3 py-2 text-left text-xs transition cursor-pointer ${cls}`}
              >
                <div className="flex items-start gap-2">
                  <span className="font-extrabold uppercase">{String.fromCharCode(97 + idx)})</span>
                  <span>{opt}</span>
                </div>
                {!isShown && (
                  <button
                    type="button"
                    onClick={(e) => handleToggleEliminate(e, q.id, idx)}
                    title={isEliminated ? "Restore option" : "Eliminate option"}
                    className="shrink-0 rounded px-1.5 py-0.5 text-[11px] font-bold text-text-secondary hover:bg-border/50 hover:text-text-primary"
                  >
                    {isEliminated ? "↺" : "×"}
                  </button>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between pt-1">
          <button
            type="button"
            onClick={() => setRevealed((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
            className="text-xs font-bold text-emerald-600 hover:underline dark:text-emerald-400"
          >
            {isShown ? "Hide Answer & Explanation" : "Show Answer"}
          </button>
          {picked !== undefined && (
            <span className={`text-xs font-bold ${picked === q.answerIndex ? "text-emerald-600" : "text-rose-600"}`}>
              {picked === q.answerIndex ? "✓ Correct" : "✗ Saved to Mistakes Notebook"}
            </span>
          )}
        </div>

        {isShown && (
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-3 text-xs leading-relaxed">
            <div className="font-bold text-emerald-700 dark:text-emerald-300 mb-1">
              Correct Answer: ({String.fromCharCode(97 + q.answerIndex)}) {q.options[q.answerIndex] || ""}
            </div>
            {q.explanation && <p className="text-text-secondary whitespace-pre-line">{q.explanation}</p>}
          </div>
        )}
      </div>
    );
  };

  const outerClass = inline
    ? "w-full text-text-primary space-y-5"
    : "fixed inset-0 z-[9990] overflow-y-auto bg-background text-text-primary";

  const innerClass = inline ? "space-y-6" : "mx-auto max-w-7xl space-y-6 px-4 py-5";

  return (
    <div className={outerClass}>
      {/* Top Bar */}
      {(!inline || viewMode !== "hub") ? (
        <div className={`${inline ? "rounded-2xl border border-border bg-surface" : "sticky top-0 z-20 border-b border-border bg-surface/95 backdrop-blur"}`}>
          <div className={`flex flex-wrap items-center justify-between gap-3 px-4 py-3 ${inline ? "" : "mx-auto max-w-7xl"}`}>
            <div className="flex items-center gap-3">
              {viewMode !== "hub" ? (
                <button
                  type="button"
                  onClick={() => setViewMode("hub")}
                  className="rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-bold hover:border-emerald-500"
                >
                  ← Back to Explorer
                </button>
              ) : (
                onClose && (
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-bold hover:border-emerald-500"
                  >
                    ← Paper Cards
                  </button>
                )
              )}
              <div>
                <h2 className="text-sm sm:text-base font-extrabold">
                  {viewMode === "hub" ? "Smart PYQ Explorer & Trend Analysis" : activeSetTitle}
                </h2>
                <p className="text-[11px] text-text-secondary">
                  {allQuestions.length.toLocaleString()} PYQs across {examCounts.length} Exams
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {mistakeIds.length > 0 && viewMode === "hub" && (
                <button
                  type="button"
                  onClick={launchMistakesPractice}
                  className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-1.5 text-xs font-bold text-rose-600 dark:text-rose-300 hover:bg-rose-500/20"
                >
                  Mistakes ({mistakeIds.length})
                </button>
              )}
              {viewMode === "test" && !testSubmitted && (
                <div className="flex items-center gap-2">
                  <span className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-1.5 text-xs font-extrabold text-amber-700 dark:text-amber-300">
                    {formatTime(secondsLeft)}
                  </span>
                  <button
                    type="button"
                    onClick={handleSubmitTest}
                    className="rounded-lg bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                  >
                    Submit Test
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        (mistakeIds.length > 0 || bookmarkIds.length > 0) && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 text-xs">
            <span className="font-semibold text-text-secondary">
              Quick Revision Vault:
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {mistakeIds.length > 0 && (
                <button
                  type="button"
                  onClick={launchMistakesPractice}
                  className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-1 text-xs font-bold text-rose-600 dark:text-rose-300 hover:bg-rose-500/20"
                >
                  Mistakes Notebook ({mistakeIds.length})
                </button>
              )}
              {bookmarkIds.length > 0 && (
                <button
                  type="button"
                  onClick={launchBookmarksPractice}
                  className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-1 text-xs font-bold text-amber-700 dark:text-amber-300 hover:bg-amber-500/20"
                >
                  ★ Bookmarked ({bookmarkIds.length})
                </button>
              )}
            </div>
          </div>
        )
      )}

      <div className={innerClass}>
        {/* ================= HUB MODE ================= */}
        {viewMode === "hub" && (
          <>
            {/* BLOCK 1: 2-COLUMN COMMAND CENTER */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              <div className="lg:col-span-8 rounded-2xl border border-border bg-surface p-4 space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-text-secondary">
                    Filter Questions
                  </span>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search questions by keyword (e.g., Article 21, RBI, Odisha, river)..."
                    className="flex-1 min-w-[220px] rounded-lg border border-border bg-background px-3 py-1.5 text-xs outline-none focus:border-emerald-500"
                  />
                </div>

                {/* EXAM */}
                <div className="flex flex-col sm:flex-row sm:items-start gap-2">
                  <span className="w-16 shrink-0 pt-1 text-[11px] font-bold uppercase text-text-secondary">Exam</span>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedExam("All");
                        setSelectedYear("All");
                        setSelectedSubject("All");
                        setSelectedTopic("All");
                        setSelectedSubtopic("All");
                      }}
                      className={`rounded-lg px-2.5 py-1 text-xs font-semibold border transition ${
                        selectedExam === "All"
                          ? "border-emerald-500 bg-emerald-600 text-white"
                          : "border-border bg-background text-text-secondary hover:border-emerald-500/50"
                      }`}
                    >
                      All Exams
                    </button>
                    {examCounts.map(([exam, count]) => (
                      <button
                        key={exam}
                        type="button"
                        onClick={() => {
                          setSelectedExam(exam);
                          setSelectedYear("All");
                          setSelectedSubject("All");
                          setSelectedTopic("All");
                          setSelectedSubtopic("All");
                        }}
                        className={`rounded-lg px-2.5 py-1 text-xs font-semibold border transition ${
                          selectedExam === exam
                            ? "border-emerald-500 bg-emerald-600 text-white"
                            : "border-border bg-background text-text-secondary hover:border-emerald-500/50"
                        }`}
                      >
                        {exam} <span className="opacity-75 text-[10px]">{count}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* YEAR */}
                <div className="flex flex-col sm:flex-row sm:items-start gap-2">
                  <span className="w-16 shrink-0 pt-1 text-[11px] font-bold uppercase text-text-secondary">Year</span>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedYear("All");
                        setSelectedSubject("All");
                        setSelectedTopic("All");
                        setSelectedSubtopic("All");
                      }}
                      className={`rounded-lg px-2.5 py-1 text-xs font-semibold border transition ${
                        selectedYear === "All"
                          ? "border-emerald-500 bg-emerald-600 text-white"
                          : "border-border bg-background text-text-secondary hover:border-emerald-500/50"
                      }`}
                    >
                      All Years
                    </button>
                    {yearCounts.map(([yr, count]) => (
                      <button
                        key={yr}
                        type="button"
                        onClick={() => {
                          setSelectedYear(yr);
                          setSelectedSubject("All");
                          setSelectedTopic("All");
                          setSelectedSubtopic("All");
                        }}
                        className={`rounded-lg px-2.5 py-1 text-xs font-semibold border transition ${
                          selectedYear === yr
                            ? "border-emerald-500 bg-emerald-600 text-white"
                            : "border-border bg-background text-text-secondary hover:border-emerald-500/50"
                        }`}
                      >
                        {yr} <span className="opacity-75 text-[10px]">{count}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* SUBJECT */}
                <div className="flex flex-col sm:flex-row sm:items-start gap-2">
                  <span className="w-16 shrink-0 pt-1 text-[11px] font-bold uppercase text-text-secondary">Subject</span>
                  <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto pr-1">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedSubject("All");
                        setSelectedTopic("All");
                        setSelectedSubtopic("All");
                      }}
                      className={`rounded-lg px-2.5 py-1 text-xs font-semibold border transition ${
                        selectedSubject === "All"
                          ? "border-emerald-500 bg-emerald-600 text-white"
                          : "border-border bg-background text-text-secondary hover:border-emerald-500/50"
                      }`}
                    >
                      All ({yearPool.length})
                    </button>
                    {subjectCounts.map(([subj, count]) => (
                      <button
                        key={subj}
                        type="button"
                        onClick={() => {
                          setSelectedSubject(subj);
                          setSelectedTopic("All");
                          setSelectedSubtopic("All");
                        }}
                        className={`rounded-lg px-2.5 py-1 text-xs font-semibold border transition ${
                          selectedSubject === subj
                            ? "border-emerald-500 bg-emerald-600 text-white"
                            : "border-border bg-background text-text-secondary hover:border-emerald-500/50"
                        }`}
                      >
                        {subj} <span className="opacity-75 text-[10px]">{count}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right 4 cols */}
              <div className="lg:col-span-4 rounded-2xl border border-border bg-surface p-4 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div>
                    <label className="mb-1 block text-[11px] font-bold uppercase text-text-secondary">Topic</label>
                    <select
                      value={selectedTopic}
                      onChange={(e) => {
                        setSelectedTopic(e.target.value);
                        setSelectedSubtopic("All");
                      }}
                      className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs font-semibold outline-none focus:border-emerald-500"
                    >
                      <option value="All">All topics ({subjectPool.length})</option>
                      {topicCounts.map(([t, c]) => (
                        <option key={t} value={t}>
                          {t} ({c})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-1 block text-[11px] font-bold uppercase text-text-secondary">Sub-topic</label>
                    <select
                      value={selectedSubtopic}
                      disabled={subtopicCounts.length === 0}
                      onChange={(e) => setSelectedSubtopic(e.target.value)}
                      className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs font-semibold outline-none focus:border-emerald-500 disabled:opacity-50"
                    >
                      <option value="All">
                        {subtopicCounts.length > 0 ? `All sub-topics (${subtopicCounts.length})` : "Choose a topic first"}
                      </option>
                      {subtopicCounts.map(([st, c]) => (
                        <option key={st} value={st}>
                          {st} ({c})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-2.5 pt-2 border-t border-border/60">
                  <div>
                    <div className="text-3xl font-black leading-none">{filteredQuestions.length.toLocaleString()}</div>
                    <div className="text-xs text-text-secondary mt-0.5">questions match</div>
                  </div>

                  <button
                    type="button"
                    disabled={filteredQuestions.length === 0}
                    onClick={() =>
                      launchTimedTest(
                        filteredQuestions,
                        `Timed Test: ${selectedExam} · ${selectedSubject} (${filteredQuestions.length} Qs)`
                      )
                    }
                    className="w-full rounded-xl bg-emerald-600 py-2.5 text-xs font-extrabold text-white transition hover:bg-emerald-700 disabled:opacity-40"
                  >
                    Take Timed Test
                  </button>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      disabled={filteredQuestions.length === 0}
                      onClick={launchRandom15}
                      className="rounded-xl border border-border bg-background py-2 text-xs font-bold transition hover:border-emerald-500 disabled:opacity-40"
                    >
                      Random 15
                    </button>
                    <button
                      type="button"
                      disabled={filteredQuestions.length === 0}
                      onClick={() =>
                        launchPractice(
                          filteredQuestions,
                          `Practice: ${selectedExam} · ${selectedSubject} (${filteredQuestions.length} Qs)`
                        )
                      }
                      className="rounded-xl border border-border bg-background py-2 text-xs font-bold transition hover:border-emerald-500 disabled:opacity-40"
                    >
                      View &amp; Practise
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="w-full text-center text-[11px] font-semibold text-text-secondary hover:text-emerald-600 hover:underline"
                  >
                    Clear all filters
                  </button>
                </div>
              </div>
            </div>

            {/* BLOCK 2: SUB-TOPIC MINI-SETS */}
            <div className="rounded-2xl border border-border bg-surface p-4 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-extrabold">Sub-topic Sets</h3>
                  <p className="text-xs text-text-secondary">
                    Short timed sets of up to {MINI_SET_SIZE} questions, grouped by Subject &amp; Topic. Tap any set pill to start.
                  </p>
                </div>
                <input
                  type="text"
                  value={miniSetSearch}
                  onChange={(e) => setMiniSetSearch(e.target.value)}
                  placeholder="Find a sub-topic..."
                  className="w-56 rounded-lg border border-border bg-background px-3 py-1.5 text-xs outline-none focus:border-emerald-500"
                />
              </div>

              <div className="flex gap-1.5 overflow-x-auto pb-1">
                {miniSetSubjects.map(([subj, count]) => (
                  <button
                    key={subj}
                    type="button"
                    onClick={() => setMiniSetSubject(subj)}
                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold border transition ${
                      activeMiniSubject === subj
                        ? "border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                        : "border-border bg-background text-text-secondary hover:border-emerald-500/40"
                    }`}
                  >
                    {subj} <span className="opacity-70">{count}</span>
                  </button>
                ))}
              </div>

              <div className="divide-y divide-border/60 rounded-xl border border-border/70 bg-background/40">
                {miniTopicGroups.slice(0, 20).map((grp) => {
                  const isCollapsed = !!collapsedMiniTopics[grp.topic];
                  return (
                    <div key={grp.topic} className="px-3.5 py-3">
                      <button
                        type="button"
                        onClick={() =>
                          setCollapsedMiniTopics((prev) => ({ ...prev, [grp.topic]: !prev[grp.topic] }))
                        }
                        className="flex w-full items-center justify-between text-left"
                      >
                        <span className="text-xs font-extrabold">
                          <span className="mr-2 text-text-secondary">{isCollapsed ? "▸" : "▾"}</span>
                          {grp.topic}
                        </span>
                        <span className="text-[11px] font-semibold text-text-secondary">
                          {grp.subRows.length} {grp.subRows.length === 1 ? "sub-topic" : "sub-topics"} · {grp.totalSets}{" "}
                          {grp.totalSets === 1 ? "set" : "sets"}
                        </span>
                      </button>

                      {!isCollapsed && (
                        <div className="mt-2.5 divide-y divide-border/40 pl-4">
                          {grp.subRows.map((row) => (
                            <div
                              key={row.label}
                              className="flex flex-wrap items-center justify-between gap-2 py-2"
                            >
                              <div>
                                <div className="text-xs font-bold text-text-primary">{row.label}</div>
                                <div className="text-[11px] text-text-secondary">
                                  {row.total} {row.total === 1 ? "question" : "questions"} · {row.sets.length}{" "}
                                  {row.sets.length === 1 ? "set" : "sets"}
                                </div>
                              </div>
                              <div className="flex flex-wrap items-center gap-1.5">
                                {row.sets.map((setQs, sIdx) => (
                                  <div key={sIdx} className="inline-flex items-center rounded-lg border border-border bg-surface overflow-hidden">
                                    <button
                                      type="button"
                                      onClick={() => launchTimedTest(setQs, `${row.label} — Set ${sIdx + 1}`)}
                                      className="px-2.5 py-1 text-[11px] font-bold hover:bg-emerald-600 hover:text-white transition"
                                      title="Start Timed Set"
                                    >
                                      Set {sIdx + 1} · {setQs.length}
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => launchPractice(setQs, `${row.label} — Set ${sIdx + 1} (Practice)`)}
                                      className="border-l border-border px-2 py-1 text-[10px] font-semibold text-text-secondary hover:bg-emerald-500/15 hover:text-emerald-700 dark:hover:text-emerald-300 transition"
                                      title="Practise with answers"
                                    >
                                      View
                                    </button>
                                  </div>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
                {miniTopicGroups.length === 0 && (
                  <div className="p-4 text-center text-xs text-text-secondary">No topics match your search.</div>
                )}
              </div>
            </div>

            {/* BLOCK 3: INLINE ANALYSIS MATRIX */}
            <div className="rounded-2xl border border-border bg-surface p-4">
              <div className="mb-3">
                <h3 className="text-sm font-extrabold">
                  Analysis — Year-wise Weightage ({selectedExam === "All" ? "All Exams" : selectedExam})
                </h3>
                <p className="text-xs text-text-secondary">
                  Expand ▸ any Subject to see Topic trends. Click any number to practise those exact questions.
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-border text-text-secondary">
                      <th className="sticky left-0 bg-surface py-2 pr-4 font-bold">Subject / Topic</th>
                      <th className="px-2 py-2 text-center font-bold">Total</th>
                      {analysisData.years.map((yr) => (
                        <th key={yr} className="px-2 py-2 text-center font-bold">
                          {yr}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {analysisData.rows.map((row) => {
                      const isOpen = !!expandedSubjects[row.subject];
                      return (
                        <React.Fragment key={row.subject}>
                          <tr className="border-b border-border/60 hover:bg-background/60">
                            <td className="sticky left-0 bg-surface py-2 pr-4 font-bold">
                              <button
                                type="button"
                                onClick={() =>
                                  setExpandedSubjects((prev) => ({ ...prev, [row.subject]: !prev[row.subject] }))
                                }
                                className="mr-1.5 inline-flex h-5 w-5 items-center justify-center rounded hover:bg-border/40"
                              >
                                {isOpen ? "▾" : "▸"}
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  launchPractice(
                                    examPool.filter((q) => q.subject === row.subject),
                                    `${row.subject} (${row.total} Qs)`
                                  )
                                }
                                className="hover:text-emerald-600 hover:underline text-left"
                              >
                                {row.subject}
                              </button>
                            </td>
                            <td className="px-2 py-2 text-center font-extrabold text-emerald-600 dark:text-emerald-400">
                              {row.total}
                            </td>
                            {analysisData.years.map((yr) => {
                              const val = row.byYear[yr] || 0;
                              return (
                                <td key={yr} className="px-2 py-2 text-center">
                                  {val > 0 ? (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        launchPractice(
                                          examPool.filter((q) => q.subject === row.subject && q.year === yr),
                                          `${row.subject} · ${yr} (${val} Qs)`
                                        )
                                      }
                                      className="rounded px-1.5 py-0.5 font-semibold hover:bg-emerald-500/15 hover:text-emerald-600"
                                    >
                                      {val}
                                    </button>
                                  ) : (
                                    <span className="text-text-secondary/40">—</span>
                                  )}
                                </td>
                              );
                            })}
                          </tr>

                          {isOpen &&
                            row.topics.map((t) => (
                              <tr
                                key={`${row.subject}-${t.topic}`}
                                className="border-b border-border/30 bg-background/40 text-[11px]"
                              >
                                <td className="sticky left-0 bg-background/90 py-1.5 pl-8 pr-4 text-text-secondary">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      launchPractice(
                                        examPool.filter((q) => q.subject === row.subject && q.topic === t.topic),
                                        `${row.subject} › ${t.topic} (${t.total} Qs)`
                                      )
                                    }
                                    className="hover:text-emerald-600 hover:underline text-left"
                                  >
                                    {t.topic}
                                  </button>
                                </td>
                                <td className="px-2 py-1.5 text-center font-bold">{t.total}</td>
                                {analysisData.years.map((yr) => {
                                  const val = t.byYear[yr] || 0;
                                  return (
                                    <td key={yr} className="px-2 py-1.5 text-center">
                                      {val > 0 ? (
                                        <button
                                          type="button"
                                          onClick={() =>
                                            launchPractice(
                                              examPool.filter(
                                                (q) => q.subject === row.subject && q.topic === t.topic && q.year === yr
                                              ),
                                              `${t.topic} · ${yr} (${val} Qs)`
                                            )
                                          }
                                          className="rounded px-1 py-0.5 hover:bg-emerald-500/15 hover:text-emerald-600"
                                        >
                                          {val}
                                        </button>
                                      ) : (
                                        <span className="text-text-secondary/30">—</span>
                                      )}
                                    </td>
                                  );
                                })}
                              </tr>
                            ))}
                        </React.Fragment>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {/* ================= PRACTICE MODE (LIST + 1-BY-1) ================= */}
        {viewMode === "practice" && (
          <div className="space-y-4">
            {/* Live Accuracy + Filter Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-surface px-4 py-2.5 text-xs">
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    ["all", `All (${activeQuestions.length})`],
                    ["unattempted", `Unattempted (${practiceStats.unattempted})`],
                    ["wrong", `Wrong (${practiceStats.wrong})`],
                    ["bookmarked", `★ Saved (${practiceStats.bookmarked})`],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setPracticeFilter(key);
                      setPage(1);
                      setSingleIdx(0);
                    }}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-bold border transition ${
                      practiceFilter === key
                        ? "border-emerald-500 bg-emerald-600 text-white"
                        : "border-border bg-background text-text-secondary hover:border-emerald-500/50"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <span className="text-[11px] font-semibold text-text-secondary">
                  Attempted <b className="text-text-primary">{practiceStats.attempted}</b> · Correct{" "}
                  <b className="text-emerald-600">{practiceStats.correct}</b> · Accuracy{" "}
                  <b className="text-emerald-600">{practiceStats.accuracy}%</b>
                </span>
                {practiceStats.attempted > 0 && (
                  <button
                    type="button"
                    onClick={handleResetPracticeSession}
                    className="rounded-lg border border-border bg-background px-2.5 py-1 text-[11px] font-bold text-text-secondary hover:border-rose-500 hover:text-rose-600"
                  >
                    Reset Session
                  </button>
                )}
              </div>
            </div>

            {/* Same-Line Toolbar: Left = Count/Page | Right = List/Practice + Show All + Start Timed Test + Pagination */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-text-secondary">
              <span>
                {practiceLayout === "list" ? (
                  <>
                    Showing <b>{pageQuestions.length}</b> of <b>{visiblePracticeQuestions.length}</b> questions (Page{" "}
                    {safePage} / {totalPages})
                  </>
                ) : (
                  <>
                    Question <b>{visiblePracticeQuestions.length > 0 ? safeSingleIdx + 1 : 0}</b> of{" "}
                    <b>{visiblePracticeQuestions.length}</b>{" "}
                    <span className="hidden sm:inline text-[11px] opacity-75">· Keys: A/B/C/D &amp; ←/→</span>
                  </>
                )}
              </span>

              <div className="flex flex-wrap items-center gap-2">
                {/* List | Practice Toggle */}
                <div className="inline-flex rounded-lg border border-border bg-surface p-0.5 text-[11px] font-bold">
                  <button
                    type="button"
                    onClick={() => setPracticeLayout("list")}
                    className={`rounded-md px-2.5 py-1 transition ${
                      practiceLayout === "list"
                        ? "bg-emerald-600 text-white"
                        : "text-text-secondary hover:text-text-primary"
                    }`}
                  >
                    List
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPracticeLayout("single");
                      setSingleIdx(0);
                    }}
                    className={`rounded-md px-2.5 py-1 transition ${
                      practiceLayout === "single"
                        ? "bg-emerald-600 text-white"
                        : "text-text-secondary hover:text-text-primary"
                    }`}
                  >
                    Practice
                  </button>
                </div>

                {/* Show All / Hide All Answers */}
                {practiceLayout === "list" && (
                  <button
                    type="button"
                    onClick={() => setShowAllAnswers((v) => !v)}
                    className={`rounded-lg border px-2.5 py-1 text-[11px] font-bold transition ${
                      showAllAnswers
                        ? "border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                        : "border-border bg-surface text-text-primary hover:border-emerald-500"
                    }`}
                  >
                    {showAllAnswers ? "Hide All Answers" : "Show All Answers"}
                  </button>
                )}

                {/* Start Timed Test */}
                <button
                  type="button"
                  disabled={visiblePracticeQuestions.length === 0}
                  onClick={() => launchTimedTest(visiblePracticeQuestions, `Timed: ${activeSetTitle}`)}
                  className="rounded-lg bg-emerald-600 px-3 py-1 text-[11px] font-bold text-white hover:bg-emerald-700 disabled:opacity-40"
                >
                  Start Timed Test
                </button>

                {/* Pagination (List mode) */}
                {practiceLayout === "list" && totalPages > 1 && (
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={safePage <= 1}
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      className="rounded-lg border border-border bg-surface px-2.5 py-1 text-[11px] font-bold disabled:opacity-40"
                    >
                      ← Prev
                    </button>
                    <button
                      type="button"
                      disabled={safePage >= totalPages}
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                      className="rounded-lg border border-border bg-surface px-2.5 py-1 text-[11px] font-bold disabled:opacity-40"
                    >
                      Next →
                    </button>
                  </div>
                )}
              </div>
            </div>

            {visiblePracticeQuestions.length === 0 ? (
              <div className="rounded-2xl border border-border bg-surface p-8 text-center text-xs text-text-secondary">
                No questions match the selected filter.
              </div>
            ) : practiceLayout === "list" ? (
              pageQuestions.map((q, idx) => renderQuestionCard(q, (safePage - 1) * PAGE_SIZE + idx + 1))
            ) : (
              <div className="space-y-3">
                {renderQuestionCard(visiblePracticeQuestions[safeSingleIdx], safeSingleIdx + 1)}
                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    disabled={safeSingleIdx <= 0}
                    onClick={() => setSingleIdx((i) => Math.max(0, i - 1))}
                    className="rounded-xl border border-border bg-surface px-4 py-2 text-xs font-bold disabled:opacity-40 hover:border-emerald-500"
                  >
                    ← Previous Question
                  </button>
                  <button
                    type="button"
                    disabled={safeSingleIdx >= visiblePracticeQuestions.length - 1}
                    onClick={() => setSingleIdx((i) => Math.min(visiblePracticeQuestions.length - 1, i + 1))}
                    className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white disabled:opacity-40 hover:bg-emerald-700"
                  >
                    Next Question →
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================= TIMED TEST MODE ================= */}
        {viewMode === "test" && activeQuestions.length > 0 && (
          <div className="space-y-4">
            {testSubmitted ? (
              <div className="rounded-2xl border border-emerald-500/40 bg-surface p-5">
                <h3 className="text-base font-extrabold mb-3">Test Summary</h3>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 text-center">
                  <div className="rounded-xl border border-border bg-background p-3">
                    <div className="text-2xl font-black text-emerald-600">{testScore.correct}</div>
                    <div className="text-[11px] text-text-secondary">Correct (+2)</div>
                  </div>
                  <div className="rounded-xl border border-border bg-background p-3">
                    <div className="text-2xl font-black text-rose-600">{testScore.wrong}</div>
                    <div className="text-[11px] text-text-secondary">Wrong (-0.667)</div>
                  </div>
                  <div className="rounded-xl border border-border bg-background p-3">
                    <div className="text-2xl font-black">{testScore.unattempted}</div>
                    <div className="text-[11px] text-text-secondary">Unattempted</div>
                  </div>
                  <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3">
                    <div className="text-2xl font-black text-emerald-700 dark:text-emerald-300">{testScore.netMarks}</div>
                    <div className="text-[11px] text-text-secondary">Net Score</div>
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <button
                    type="button"
                    onClick={() => launchPractice(activeQuestions, `Review: ${activeSetTitle}`)}
                    className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700"
                  >
                    Review Solutions
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("hub")}
                    className="rounded-xl border border-border bg-background px-4 py-2 text-xs font-bold"
                  >
                    Back to Explorer
                  </button>
                </div>
              </div>
            ) : (
              (() => {
                const q = activeQuestions[testIdx];
                const picked = testAnswers[q.id];
                return (
                  <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                    <div className="lg:col-span-9 rounded-2xl border border-border bg-surface p-5 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-extrabold text-emerald-600">
                          Question {testIdx + 1} of {activeQuestions.length}
                        </span>
                        <span className="text-text-secondary">
                          {q.exam} · {q.year} · {q.subject}
                        </span>
                      </div>

                      <div className="whitespace-pre-line text-sm font-medium leading-relaxed">{q.question}</div>
{q.imageUrl && (
  <img
    src={q.imageUrl}
    alt={q.id || "question-figure"}
    className="mt-3 max-h-80 rounded border border-slate-200 bg-white p-2 object-contain"
  />
)}

                      <div className="space-y-2">
                        {q.options.map((opt, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setTestAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                            className={`flex w-full items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-xs transition ${
                              picked === idx
                                ? "border-emerald-500 bg-emerald-500/15 font-bold"
                                : "border-border bg-background hover:border-emerald-500/50"
                            }`}
                          >
                            <span className="font-extrabold uppercase">{String.fromCharCode(97 + idx)})</span>
                            <span>{opt}</span>
                          </button>
                        ))}
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <button
                          type="button"
                          disabled={testIdx <= 0}
                          onClick={() => setTestIdx((i) => Math.max(0, i - 1))}
                          className="rounded-lg border border-border bg-background px-4 py-2 text-xs font-bold disabled:opacity-40"
                        >
                          ← Previous
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setTestAnswers((prev) => {
                              const copy = { ...prev };
                              delete copy[q.id];
                              return copy;
                            })
                          }
                          className="text-xs font-semibold text-text-secondary hover:underline"
                        >
                          Clear Response
                        </button>
                        <button
                          type="button"
                          disabled={testIdx >= activeQuestions.length - 1}
                          onClick={() => setTestIdx((i) => Math.min(activeQuestions.length - 1, i + 1))}
                          className="rounded-lg bg-emerald-600 px-4 py-2 text-xs font-bold text-white disabled:opacity-40"
                        >
                          Next →
                        </button>
                      </div>
                    </div>

                    <div className="lg:col-span-3 rounded-2xl border border-border bg-surface p-4 space-y-3">
                      <div className="text-xs font-extrabold">Question Palette</div>
                      <div className="grid grid-cols-5 gap-1.5 max-h-72 overflow-y-auto pr-1">
                        {activeQuestions.map((item, idx) => {
                          const answered = testAnswers[item.id] !== undefined;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => setTestIdx(idx)}
                              className={`rounded-lg py-1.5 text-xs font-bold border ${
                                idx === testIdx
                                  ? "border-emerald-600 ring-2 ring-emerald-500/40"
                                  : answered
                                    ? "border-emerald-500 bg-emerald-500/20 text-emerald-800 dark:text-emerald-200"
                                    : "border-border bg-background text-text-secondary"
                              }`}
                            >
                              {idx + 1}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              })()
            )}
          </div>
        )}
      </div>

      {/* Report Toast */}
      {reportToast && (
        <div className="fixed bottom-5 right-5 z-[9999] rounded-xl border border-emerald-500/40 bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow-lg">
          {reportToast}
        </div>
      )}

      {/* Report Question Modal */}
      {reportTarget && (
        <div className="fixed inset-0 z-[9995] flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-border bg-surface p-5 shadow-2xl space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-sm font-extrabold">Report Question Issue</h3>
                <p className="text-[11px] text-text-secondary mt-0.5">
                  {reportTarget.exam} {reportTarget.year} ? {reportTarget.subject}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setReportTarget(null)}
                className="rounded-lg px-2 py-1 text-xs font-bold text-text-secondary hover:bg-background"
              >
                ?
              </button>
            </div>

            <div className="space-y-1.5">
              <label className="block text-[11px] font-bold uppercase text-text-secondary">Issue Type</label>
              <select
                value={reportIssue}
                onChange={(e) => setReportIssue(e.target.value)}
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs font-semibold outline-none focus:border-emerald-500"
              >
                <option value="Wrong Answer Key">Wrong Answer Key</option>
                <option value="Typo / Formatting Issue">Typo / Formatting Issue</option>
                <option value="Wrong Option / Missing Option">Wrong Option / Missing Option</option>
                <option value="Wrong Explanation">Wrong Explanation</option>
                <option value="Wrong Topic / Subject Tag">Wrong Topic / Subject Tag</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-[11px] font-bold uppercase text-text-secondary">
                Details (optional)
              </label>
              <textarea
                rows={3}
                value={reportComment}
                onChange={(e) => setReportComment(e.target.value)}
                placeholder="Mention correct option, source, or exact typo..."
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs outline-none focus:border-emerald-500"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setReportTarget(null)}
                className="rounded-lg border border-border bg-background px-3.5 py-2 text-xs font-bold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleReportSubmit}
                className="rounded-lg bg-rose-600 px-4 py-2 text-xs font-bold text-white hover:bg-rose-700"
              >
                Submit Report
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}