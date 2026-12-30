"use client";

import { adminTabClass } from "@/lib/adminTabStyles";
import { AdminNoticeBanner } from "@/components/admin/AdminNoticeBanner";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Printer } from "lucide-react";
import { parseRawExamText } from "@/lib/rawQuestionParser";
import { generateSarjomProPdf } from "@/lib/sarjomPdfGenerator";
import { PYQ_SUBJECTS, getTopicsForSubject, getSubtopicsForTopic } from "@/lib/pyqTaxonomy";

type MockQuestionItem = {
  id?: string;
  question?: string;
  question_or?: string;
  options?: string[];
  options_or?: string[];
  correctIndex?: number;
  correctAnswer?: number;
  answerIndex?: number;
  subject?: string;
  topic?: string;
  explanation?: string;
  optionExplanations?: string[];
};

type SavedMock = {
  id: string;
  title: string;
  description: string;
  source?: string;
  metadata?: {
    exam?: string;
    tab?: string;
    subject?: string;
    questionsCount?: number;
    durationMinutes?: number;
    positiveMarks?: number;
    negativeMarks?: number;
    questions?: MockQuestionItem[];
  };
};

function formatCleanText(val: string | undefined): string {
  if (!val) return "";
  return val
    .replace(/\$?(\d+)\s*\^\s*\{\\circ\}\s*(\d+)\s*\\prime\s*([NSEW])\$?/g, "$1°$2'$3")
    .replace(/\^\{\\circ\}|\\circ/g, "°")
    .replace(/\\prime/g, "'")
    .replace(/\$\$([^$]+)\$\$/g, "$1").replace(/\$([^$]+)\$/g, "$1")
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, "$1/$2")
    .replace(/\\times/g, "×")
    .replace(/\\div/g, "÷")
    .trim();
}

function resolveAnswerIndex(q: Record<string, unknown>): number {
  const raw =
    q.correctIndex ??
    q.answerIndex ??
    q.correctAnswer ??
    q.correct_answer ??
    q.correctOptionIndex ??
    q.ansIndex ??
    q.answer;

  if (typeof raw === "number" && Number.isFinite(raw)) {
    return raw >= 0 && raw <= 3 ? raw : 0;
  }
  if (typeof raw === "string") {
    const trimmed = raw.trim().toUpperCase();
    if (/^[0-3]$/.test(trimmed)) return Number(trimmed);
    const letterMap: Record<string, number> = { A: 0, B: 1, C: 2, D: 3 };
    if (trimmed in letterMap) return letterMap[trimmed];
    const match = trimmed.match(/\(?([A-D])\)?/);
    if (match && match[1] in letterMap) return letterMap[match[1]];
  }
  return 0;
}

export default function MockManagementPage() {
  const [activeTab, setActiveTab] = useState<"manage" | "editor" | "generator" | "sync" | "print">("manage");

  const [editingId, setEditingId] = useState("");
  const [title, setTitle] = useState("");
  const [exam, setExam] = useState("Odisha Police SI");
  const [tab, setTab] = useState("full");
  const [subject, setSubject] = useState("General Studies");
  const [durationMinutes, setDurationMinutes] = useState(60);
  const [positiveMarks, setPositiveMarks] = useState(1);
  const [negativeMarks, setNegativeMarks] = useState(0.25);
  const [rawText, setRawText] = useState("");
  const [questionsJson, setQuestionsJson] = useState("");

  const [mocks, setMocks] = useState<SavedMock[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [syncingGithub, setSyncingGithub] = useState(false);
  const [stagedCount, setStagedCount] = useState<{ pyq: number; mock: number }>({ pyq: 0, mock: 0 });
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  // Filters for Existing Mock Papers tab
  const [search, setSearch] = useState("");
  const [examFilter, setExamFilter] = useState("ALL");
  const [categoryFilter, setCategoryFilter] = useState("ALL");

  // Print tab states (Exact match with PYQ Print System)
  const [selectedPrintMockId, setSelectedPrintMockId] = useState("");
  const [printMode, setPrintMode] = useState<"with_answers" | "questions_only">("with_answers");
  const [genSubject, setGenSubject] = useState("ALL");
  const [genTopicMode, setGenTopicMode] = useState<"all" | "existing" | "custom">("all");
  const [genTopic, setGenTopic] = useState("");
  const [genSubtopicMode, setGenSubtopicMode] = useState<"all" | "existing" | "custom">("all");
  const [genSubtopic, setGenSubtopic] = useState("");
  const [genOdiaOnly, setGenOdiaOnly] = useState(false);
  const [genEnglishOnly, setGenEnglishOnly] = useState(false);
  const [genYearFrom, setGenYearFrom] = useState(2018);
  const [genYearTo, setGenYearTo] = useState(2026);
  const [genCount, setGenCount] = useState(25);
  const [genBilingual, setGenBilingual] = useState(false);
  const [genLoading, setGenLoading] = useState(false);
  const [genQuality, setGenQuality] = useState<{ total: number; duplicateCount: number; missingOptionsCount: number; missingExplanationCount: number; bilingualCount: number } | null>(null);
  const [printLang, setPrintLang] = useState<"bilingual" | "en" | "or">("bilingual");

  const loadMocks = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/mocks", { cache: "no-store" });
      const data = await res.json();
      if (data.success && Array.isArray(data.records)) {
        setMocks(data.records);
        if (data.records.length > 0) {
          setSelectedPrintMockId((prev) =>
            prev && data.records.some((r: SavedMock) => r.id === prev) ? prev : data.records[0].id
          );
        }
      }
    } finally {
      setLoading(false);
    }
  }, []);

  const refreshStagedCount = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/sync-to-github", { credentials: "include" });
      const data = await res.json();
      if (data?.success) {
        setStagedCount({ pyq: Number(data.pyqCount || 0), mock: Number(data.mockCount || 0) });
      }
    } catch {}
  }, []);

  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem("sarjom_mock_builder_draft");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          window.sessionStorage.removeItem("sarjom_mock_builder_draft");
          setQuestionsJson(JSON.stringify(parsed, null, 2));
          setTitle((prev) => prev || "Topic Bank Mock Set");
          setActiveTab("editor");
          setMsg({ ok: true, text: `Loaded ${parsed.length} PYQs from Subject & Topic Bank into Editor.` });
        }
      }
    } catch {}
  }, []);

  useEffect(() => {
    void loadMocks();
    void refreshStagedCount();
  }, [loadMocks, refreshStagedCount]);

  const examOptions = useMemo(() => {
    const set = new Set<string>();
    mocks.forEach((m) => {
      if (m.metadata?.exam) set.add(m.metadata.exam);
    });
    return Array.from(set).sort();
  }, [mocks]);

  const filteredMocks = useMemo(() => {
    return mocks.filter((m) => {
      const mExam = m.metadata?.exam || "";
      const mTab = m.metadata?.tab || "full";
      const mSubject = m.metadata?.subject || "";
      if (examFilter !== "ALL" && mExam !== examFilter) return false;
      if (categoryFilter !== "ALL" && mTab !== categoryFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        const hay = `${m.title} ${mExam} ${mSubject}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [mocks, examFilter, categoryFilter, search]);

  const selectedPrintMock = useMemo(() => {
    return mocks.find((m) => m.id === selectedPrintMockId) || mocks[0] || null;
  }, [mocks, selectedPrintMockId]);

  const printableQuestions = useMemo(() => {
    return Array.isArray(selectedPrintMock?.metadata?.questions)
      ? selectedPrintMock!.metadata!.questions!
      : [];
  }, [selectedPrintMock]);

  const hasMultipleSubjects = useMemo(() => {
    const subs = new Set(
      printableQuestions
        .map((q) => (q.subject || "").trim().toLowerCase())
        .filter(Boolean)
    );
    return subs.size > 1;
  }, [printableQuestions]);

  const parsedJsonCount = useMemo(() => {
    if (!questionsJson.trim()) return null;
    try {
      const arr = JSON.parse(questionsJson);
      return Array.isArray(arr) ? arr.length : null;
    } catch {
      return -1;
    }
  }, [questionsJson]);

  function resetForm() {
    setEditingId("");
    setTitle("");
    setRawText("");
    setQuestionsJson("");
  }

  function startEditMock(m: SavedMock) {
    const meta = m.metadata || {};
    setEditingId(m.id);
    setTitle(m.title || "");
    setExam(meta.exam || "Odisha Police SI");
    setTab(meta.tab || "full");
    setSubject(meta.subject || "General Studies");
    setDurationMinutes(meta.durationMinutes || 60);
    setPositiveMarks(meta.positiveMarks ?? 1);
    setNegativeMarks(meta.negativeMarks ?? 0.25);
    setQuestionsJson(JSON.stringify(meta.questions || [], null, 2));
    setMsg({ ok: true, text: `Loaded "${m.title}" into editor. Modify questions or append new ones below and click Publish.` });
    setActiveTab("editor");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function cloneMock(m: SavedMock) {
    const meta = m.metadata || {};
    setEditingId("");
    setTitle(`${m.title} (Copy)`);
    setExam(meta.exam || "Odisha Police SI");
    setTab(meta.tab || "full");
    setSubject(meta.subject || "General Studies");
    setDurationMinutes(meta.durationMinutes || 60);
    setPositiveMarks(meta.positiveMarks ?? 1);
    setNegativeMarks(meta.negativeMarks ?? 0.25);
    setQuestionsJson(JSON.stringify(meta.questions || [], null, 2));
    setMsg({ ok: true, text: `Cloned "${m.title}" as a new Mock Set! Edit title/questions and click Publish.` });
    setActiveTab("editor");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleAutoParse(append = false) {
    const parsed = parseRawExamText(rawText, {
      examName: exam,
      year: "2026",
      paper: title || "Mock Test",
      subject,
      topic: "Mock Practice",
    });
    if (parsed.length === 0) {
      setMsg({ ok: false, text: "No valid questions detected. Format: 1. Question (A) ... (B) ... (C) ... (D) ... Ans: B" });
      return;
    }

    if (append && questionsJson.trim()) {
      try {
        const existing = JSON.parse(questionsJson);
        const merged = Array.isArray(existing) ? [...existing, ...parsed] : parsed;
        setQuestionsJson(JSON.stringify(merged, null, 2));
        setRawText("");
        setMsg({ ok: true, text: `Appended ${parsed.length} new questions (Total: ${merged.length} questions)!` });
        return;
      } catch {
        // fallback to replace
      }
    }

    setQuestionsJson(JSON.stringify(parsed, null, 2));
    setMsg({ ok: true, text: `Parsed ${parsed.length} mock questions with 4 option-by-option explanations!` });
  }

  async function handleAutoGenerateMock() {
    setGenLoading(true);
    setMsg(null);
    try {
      const res = await fetch("/api/admin/mocks/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          action: "generate",
          subject: genSubject,
          topic: genTopicMode === "all" ? "" : genTopic,
          subtopic: genSubtopicMode === "all" ? "" : genSubtopic,
          odiaOnly: genOdiaOnly,
          englishOnly: genEnglishOnly,
          yearFrom: genYearFrom,
          yearTo: genYearTo,
          count: genCount,
          preferBilingual: genBilingual,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || "Auto-generate failed.");
      const qs = Array.isArray(data.questions) ? data.questions : [];
      setQuestionsJson(JSON.stringify(qs, null, 2));
      setGenQuality(data.quality || null);
      if (!title.trim()) {
        setTitle(`${exam} - ${genSubject === "ALL" ? "Mixed" : genSubject} Mock (${qs.length}Q)`);
      }
      setMsg({
        ok: true,
        text: `Generated ${qs.length} non-repeating PYQs from ${Number(data.bankCount || 0).toLocaleString("en-IN")} bank items. Review & click Publish.`,
      });
      setActiveTab("editor");
    } catch (err) {
      setMsg({ ok: false, text: err instanceof Error ? err.message : "Auto-generate failed." });
    } finally {
      setGenLoading(false);
    }
  }

  async function handleQualityGateCheck() {
    try {
      const parsed = JSON.parse(questionsJson);
      if (!Array.isArray(parsed)) throw new Error("Questions JSON must be an array.");
      const res = await fetch("/api/admin/mocks/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ action: "audit", questions: parsed }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || "Audit failed.");
      setGenQuality(data.quality || null);
      const q = data.quality;
      setMsg({
        ok: Boolean(q?.readyToPublish),
        text: `Quality Gate: ${q.total} Qs · ${q.duplicateCount} duplicates · ${q.missingOptionsCount} bad options · ${q.missingExplanationCount} missing exp.`,
      });
    } catch (err) {
      setMsg({ ok: false, text: err instanceof Error ? err.message : "Invalid JSON." });
    }
  }

  async function handlePublish(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMsg(null);
    try {
      const questions = JSON.parse(questionsJson);
      const res = await fetch("/api/admin/mocks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingId || undefined,
          title,
          exam,
          tab,
          subject,
          durationMinutes,
          positiveMarks,
          negativeMarks,
          questions,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || "Failed to publish mock test.");
      setMsg({
        ok: true,
        text: editingId
          ? `Updated "${title}" and published live override to /mock-test!`
          : `New Mock Test "${title}" published directly to /mock-test!`,
      });
      resetForm();
      await loadMocks();
      await refreshStagedCount();
      setActiveTab("manage");
    } catch (err) {
      setMsg({ ok: false, text: err instanceof Error ? err.message : "Invalid JSON." });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    await fetch(`/api/admin/mocks?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    await loadMocks();
    await refreshStagedCount();
  }

  async function handleSyncGithub() {
    setMsg({
      ok: false,
      text: "Disabled: Supabase is now your primary live database. Use Health & JSON Backup (/admin/tools) for safe backups.",
    });
  }

  async function triggerPrintPdf() {
    if (typeof window === "undefined" || !selectedPrintMock) return;
    const qs = selectedPrintMock.metadata?.questions || [];
    const distinctSubjects = new Set(qs.map((q) => (q.subject || "").trim().toLowerCase()).filter(Boolean));
    const showSubjectTag = distinctSubjects.size > 1;
    await generateSarjomProPdf({
      preview: true,
      filename: `${selectedPrintMock.title}-SARJOM-EXAM`,
      badgeLabel: "MOCK PRACTICE PAPER",
      subtitle: `Odisha & Central Govt. CBT Mock Archive · Duration: ${selectedPrintMock.metadata?.durationMinutes || 60} Mins · +${selectedPrintMock.metadata?.positiveMarks ?? 1} / -${selectedPrintMock.metadata?.negativeMarks ?? 0.25}`,
      titleLabel: selectedPrintMock.metadata?.subject || selectedPrintMock.title,
      topicLabel: selectedPrintMock.title,
      examSourceLabel: selectedPrintMock.metadata?.exam || "Competitive Exam",
      modeLabel: printWithAnswers ? "Solved + Explanations" : "Practice Test Sheet",
      withAnswers: printWithAnswers,
      questions: qs.map((q, index) => {
        const rawAns = q.answerIndex ?? q.correctAnswer ?? 0;
        const ansIdx = typeof rawAns === "number" ? rawAns : 0;
        const optsEn = Array.isArray(q.options) ? q.options : [];
        const optsOr = Array.isArray(q.options_or) ? q.options_or : [];
        const mergedOpts = [0, 1, 2, 3].map((i) => {
          const en = optsEn[i] || "";
          const or = optsOr[i] || "";
          if (printLang === "or") return or || en;
          if (printLang === "bilingual" && en && or) return `${en} / ${or}`;
          return en || or;
        }).filter(Boolean);
        const qText =
          printLang === "or"
            ? q.question_or || q.question || ""
            : printLang === "bilingual" && q.question && q.question_or
              ? `${q.question} | ${q.question_or}`
              : q.question || q.question_or || "";
        return {
          number: index + 1,
          examBadge: showSubjectTag && q.subject ? q.subject : "",
          topicBadge: q.topic || "",
          question: qText,
          options: mergedOpts,
          answerIndex: ansIdx,
          explanation: q.explanation || "Verified official answer key.",
        };
      }),
    });
  }

    const printWithAnswers = printMode === "with_answers";
return (
    <div className="space-y-6">
      {/* PRINT-ONLY PRO A4 WORKSHEET STYLES (100% Exact Copy of SubjectTopicBankView.tsx) */}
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
          .no-print {
            display: none !important;
          }
          .print-only-block {
            display: block !important;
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
            border: 1.5px solid #176b3c !important;
            background: #f2f9f4 !important;
            padding: 0 5mm !important;
            font-size: 8.5pt !important;
            color: #334155 !important;
            display: flex !important;
            justify-content: space-between !important;
            align-items: center !important;
            z-index: 9999 !important;
          }
        }
      `}</style>

      <div className="no-print space-y-4">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-2xl font-black tracking-tight text-[#193326] sm:text-3xl">Mock Management</h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Create new CBT Mock Test sets or edit any existing mock paper smartly
          </p>
        </div>

        {/* Clean Tab Bar matching PYQ Studio + Print Tab on the right */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#dce8dd] pb-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("manage")}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                adminTabClass(activeTab === "manage", "primary")
              }`}
            >
              Existing Mock Papers ({mocks.length})
            </button>

            <button
              type="button"
              onClick={() => {
                if (activeTab !== "editor") {
                  resetForm();
                }
                setActiveTab("editor");
              }}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                adminTabClass(activeTab === "editor", editingId ? "warn" : "create")
              }`}
            >
              {editingId ? "Editing Mock Paper" : "+ Add New Mock Set"}
            </button>

            <button
                type="button"
                onClick={() => setActiveTab("generator")}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                  adminTabClass(activeTab === "generator", "tool")
                }`}
              >
                Auto Generator
              </button>
              <button
              type="button"
              onClick={() => setActiveTab("sync")}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                adminTabClass(activeTab === "sync", "sync")
              }`}
            >
              Sync to GitHub {stagedCount.mock > 0 ? `(${stagedCount.mock} Staged)` : ""}
            </button>
          </div>

          {/* Right side Print Tab & Refresh */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("print")}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
                adminTabClass(activeTab === "print", "tool")
              }`}
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print Mock Paper</span>
            </button>

            <button
              type="button"
              onClick={() => {
                void loadMocks();
                void refreshStagedCount();
              }}
              className="rounded-xl border border-[#dce8dd] bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-[#f0f7f1] hover:text-[#176b3c]"
            >
              {loading ? "Refreshing..." : "Refresh Mock Bank"}
            </button>
          </div>
        </div>
      </div>

      <div className="no-print">
        <AdminNoticeBanner tone={msg?.ok ? "ok" : "err"} text={msg?.text} onClose={() => setMsg(null)} />
      </div>

      {/* TAB 1: EXISTING MOCK PAPERS */}
      {activeTab === "manage" && (
        <div className="space-y-4">
          {/* Separate Search & Filter Card */}
          <div data-admin-static-card="true" className="rounded-2xl border border-[#dce8dd] bg-white p-4 sm:p-5">
            <div className="grid gap-3 sm:grid-cols-4">
              <div className="sm:col-span-2">
                <label className="block text-[11px] font-bold uppercase tracking-wide text-slate-500">
                  Search Mock Paper
                </label>
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by mock title, exam, or subject..."
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-[#176b3c] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wide text-slate-500">
                  Target Exam
                </label>
                <select
                  value={examFilter}
                  onChange={(e) => setExamFilter(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-[#176b3c] focus:outline-none"
                >
                  <option value="ALL">All Exams</option>
                  {examOptions.map((ex) => (
                    <option key={ex} value={ex}>
                      {ex}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wide text-slate-500">
                  Mock Category
                </label>
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-[#176b3c] focus:outline-none"
                >
                  <option value="ALL">All Categories</option>
                  <option value="full">Full Mock Test</option>
                  <option value="subject">Subject-Wise Mock</option>
                  <option value="chapter">Chapter-Wise Mock</option>
                  <option value="topic">Topic-Wise Mini Mock</option>
                </select>
              </div>
            </div>
          </div>

          {/* Separate Mock Papers List Card */}
          <div data-admin-static-card="true" className="space-y-4 rounded-2xl border border-[#dce8dd] bg-white p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-base font-bold text-[#193326]">
                  All Mock Papers ({filteredMocks.length} of {mocks.length})
                </h2>
                <p className="text-xs text-slate-500">
                  Click Edit Paper & Questions or Clone Set to open any paper in the Mock Editor.
                </p>
              </div>
              {(search || examFilter !== "ALL" || categoryFilter !== "ALL") && (
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setExamFilter("ALL");
                    setCategoryFilter("ALL");
                  }}
                  className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100"
                >
                  Reset Filters
                </button>
              )}
            </div>

            {filteredMocks.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
                <p className="text-sm font-bold text-slate-700">No mock papers found for this filter.</p>
                <button
                  type="button"
                  onClick={() => {
                    resetForm();
                    setActiveTab("editor");
                  }}
                  className="mt-3 rounded-xl bg-teal-700 px-4 py-2 text-xs font-bold text-white hover:bg-teal-800"
                >
                  + Create First Mock Set
                </button>
              </div>
            ) : (
              <div className="divide-y divide-slate-200">
                {filteredMocks.map((m) => (
                  <div key={m.id} className="flex flex-wrap items-center justify-between gap-3 py-3.5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-sm font-bold text-slate-900">{m.title}</p>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                            m.source === "catalog" ? "bg-slate-100 text-slate-600" : "bg-emerald-100 text-emerald-800"
                          }`}
                        >
                          {m.source === "catalog" ? "Default Catalog" : "Live DB Override"}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {m.metadata?.exam} • {m.metadata?.subject || "General"} •{" "}
                        {m.metadata?.questionsCount ?? (m.metadata?.questions?.length || 0)} Qs •{" "}
                        {m.metadata?.durationMinutes} mins
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => startEditMock(m)}
                        className="rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800 hover:bg-emerald-100"
                      >
                        Edit Paper & Questions
                      </button>
                      <button
                        type="button"
                        onClick={() => cloneMock(m)}
                        className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                      >
                        Clone Set
                      </button>
                      {m.source !== "catalog" && (
                        <button
                          type="button"
                          onClick={() => void handleDelete(m.id)}
                          className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100"
                        >
                          Revert / Delete
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: ADD / EDIT MOCK EDITOR */}
      {activeTab === "generator" && (
        <div data-admin-static-card="true" className="space-y-4 rounded-2xl border border-[#dce8dd] bg-white p-5 sm:p-6">
          <div>
            <h2 className="text-base font-black text-[#193326]">Blueprint Auto-Mock Generator</h2>
            <p className="text-xs text-slate-500">Full subject ya existing/new topic-subtopic se mock draft banayein; Odia select karne par Odia-only output lock rahega.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-500">Subject (Full Subject)</label>
              <select
                value={genSubject}
                onChange={(e) => {
                  const val = e.target.value;
                  setGenSubject(val);
                  setGenTopic("");
                  setGenSubtopic("");
                  setGenTopicMode("all");
                  setGenSubtopicMode("all");
                }}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs"
              >
                <option value="ALL">All Subjects</option>
                {PYQ_SUBJECTS.map((subj) => (
                  <option key={subj} value={subj}>{subj}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-500">Topic</label>
              <select
                value={genTopicMode}
                onChange={(e) => {
                  const mode = e.target.value as "all" | "existing" | "custom";
                  setGenTopicMode(mode);
                  if (mode === "all") { setGenTopic(""); setGenSubtopicMode("all"); setGenSubtopic(""); }
                }}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs"
              >
                <option value="all">Full Subject (All Topics)</option>
                <option value="existing">Pick Existing Topic</option>
                <option value="custom">+ Add New Topic</option>
              </select>
              {genTopicMode === "existing" && (
                <select
                  value={genTopic}
                  onChange={(e) => { setGenTopic(e.target.value); setGenSubtopic(""); }}
                  className="mt-1.5 w-full rounded-lg border border-emerald-300 bg-emerald-50/40 px-3 py-2 text-xs"
                >
                  <option value="">Select topic...</option>
                  {(genSubject !== "ALL" ? getTopicsForSubject(genSubject) : []).map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              )}
              {genTopicMode === "custom" && (
                <input
                  value={genTopic}
                  onChange={(e) => setGenTopic(e.target.value)}
                  placeholder="Type new topic name..."
                  className="mt-1.5 w-full rounded-lg border border-indigo-300 px-3 py-2 text-xs"
                />
              )}
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-500">Subtopic</label>
              <select
                value={genSubtopicMode}
                onChange={(e) => {
                  const mode = e.target.value as "all" | "existing" | "custom";
                  setGenSubtopicMode(mode);
                  if (mode === "all") setGenSubtopic("");
                }}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs"
              >
                <option value="all">All Subtopics</option>
                <option value="existing">Pick Existing Subtopic</option>
                <option value="custom">+ Add New Subtopic</option>
              </select>
              {genSubtopicMode === "existing" && (
                <select
                  value={genSubtopic}
                  onChange={(e) => setGenSubtopic(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-emerald-300 bg-emerald-50/40 px-3 py-2 text-xs"
                >
                  <option value="">Select subtopic...</option>
                  {(genSubject !== "ALL" && genTopic ? getSubtopicsForTopic(genSubject, genTopic) : []).map((st) => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
              )}
              {genSubtopicMode === "custom" && (
                <input
                  value={genSubtopic}
                  onChange={(e) => setGenSubtopic(e.target.value)}
                  placeholder="Type new subtopic name..."
                  className="mt-1.5 w-full rounded-lg border border-indigo-300 px-3 py-2 text-xs"
                />
              )}
            </div>
            <div className="space-y-2">
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500">Year Range &amp; Count</label>
                <div className="mt-1 flex items-center gap-1.5">
                  <input type="number" value={genYearFrom} onChange={(e) => setGenYearFrom(Number(e.target.value) || 0)} className="w-16 rounded-lg border border-slate-300 px-2 py-1.5 text-xs" />
                  <input type="number" value={genYearTo} onChange={(e) => setGenYearTo(Number(e.target.value) || 0)} className="w-16 rounded-lg border border-slate-300 px-2 py-1.5 text-xs" />
                  <input type="number" min={5} max={300} value={genCount} onChange={(e) => setGenCount(Number(e.target.value) || 25)} className="w-full rounded-lg border border-slate-300 px-2 py-1.5 text-xs" />
                </div>
              </div>
              <div className="flex flex-wrap gap-3 text-xs font-semibold text-slate-700">
                <label className="flex items-center gap-1.5">
                  <input type="checkbox" checked={genOdiaOnly} onChange={(e) => setGenOdiaOnly(e.target.checked)} className="accent-[#176b3c]" />
                  Odia Only
                </label>
                <label className="flex items-center gap-1.5">
                  <input type="checkbox" checked={genBilingual} onChange={(e) => setGenBilingual(e.target.checked)} className="accent-[#176b3c]" />
                  EN+OR
                </label>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" disabled={genLoading} onClick={() => void handleAutoGenerateMock()} className="rounded-xl bg-[#176b3c] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#135731] disabled:opacity-60">
              {genLoading ? "Generating..." : "Generate Non-Repeating Draft"}
            </button>
            <button type="button" disabled={!questionsJson.trim()} onClick={() => void handleQualityGateCheck()} className="rounded-xl border border-indigo-300 bg-indigo-50 px-4 py-2.5 text-xs font-bold text-indigo-800 hover:bg-indigo-100 disabled:opacity-50">
              Run Quality Gate
            </button>
          </div>
          {genQuality && (
            <div className="flex flex-wrap gap-2 text-xs font-bold">
              <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">Total: {genQuality.total}</span>
              <span className={`rounded-full px-3 py-1 ${genQuality.duplicateCount ? "bg-rose-100 text-rose-800" : "bg-emerald-50 text-[#176b3c]"}`}>Duplicates: {genQuality.duplicateCount}</span>
              <span className={`rounded-full px-3 py-1 ${genQuality.missingOptionsCount ? "bg-rose-100 text-rose-800" : "bg-emerald-50 text-[#176b3c]"}`}>Bad Options: {genQuality.missingOptionsCount}</span>
              <span className="rounded-full bg-amber-50 px-3 py-1 text-amber-800">Missing Exp: {genQuality.missingExplanationCount}</span>
              <span className="rounded-full bg-indigo-50 px-3 py-1 text-indigo-800">Bilingual: {genQuality.bilingualCount}</span>
            </div>
          )}
        </div>
      )}

      {activeTab === "editor" && (
        <form data-admin-static-card="true" onSubmit={handlePublish} className="space-y-4 rounded-2xl border border-[#dce8dd] bg-white p-5 sm:p-7">
          {editingId && (
            <div className="flex items-center justify-between rounded-lg bg-amber-50 px-3 py-2 text-xs font-bold text-amber-900">
              <span>Editing Existing Mock Paper ID: {editingId}</span>
              <button type="button" onClick={resetForm} className="underline">
                Cancel Edit / Switch to New
              </button>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-bold text-slate-700">Mock Test Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. OPSC ASO Full Mock Test 01"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700">Target Exam</label>
              <input
                type="text"
                value={exam}
                onChange={(e) => setExam(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700">Mock Category</label>
              <select
                value={tab}
                onChange={(e) => setTab(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              >
                <option value="full">Full Mock Test</option>
                <option value="subject">Subject-Wise Mock</option>
                <option value="chapter">Chapter-Wise Mock</option>
                <option value="topic">Topic-Wise Mini Mock</option>
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-4">
            <div>
              <label className="block text-xs font-bold text-slate-700">Primary Subject</label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700">Duration (Minutes)</label>
              <input
                type="number"
                value={durationMinutes}
                onChange={(e) => setDurationMinutes(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700">Positive Marks</label>
              <input
                type="number"
                step="0.25"
                value={positiveMarks}
                onChange={(e) => setPositiveMarks(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700">Negative Marks</label>
              <input
                type="number"
                step="0.05"
                value={negativeMarks}
                onChange={(e) => setNegativeMarks(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="space-y-2 rounded-xl border border-emerald-200 bg-emerald-50/40 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-xs font-bold text-[#193326]">
                Smart Raw Text Parser (Convert or Append Questions with 4 Option Explanations)
              </label>
              <div className="flex gap-2">
                {questionsJson.trim() && (
                  <button
                    type="button"
                    onClick={() => handleAutoParse(true)}
                    className="rounded-lg border border-[#176b3c] bg-white px-3 py-1.5 text-xs font-bold text-[#176b3c] hover:bg-emerald-50"
                  >
                    + Append to Existing
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => handleAutoParse(false)}
                  className="rounded-lg border border-teal-300 bg-teal-50 px-3 py-1.5 text-xs font-bold text-teal-900 hover:bg-teal-100"
                >
                  Auto-Parse Raw Text →
                </button>
              </div>
            </div>
            <textarea
              rows={5}
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              placeholder={"1. Who was the first Chief Minister of Odisha?\n(A) Harekrushna Mahatab (B) Nabakrushna Choudhury (C) Biju Patnaik (D) Nandini Satpathy\nAns: A\nExp: Dr. Harekrushna Mahatab served as the first Chief Minister of Odisha."}
              className="w-full rounded-lg border border-slate-300 bg-white p-3 text-xs"
            />
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label className="block text-xs font-bold text-slate-700">
                Mock Paper Questions JSON (Edit directly or via parser above)
              </label>
              {parsedJsonCount !== null && (
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    parsedJsonCount >= 0 ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-700"
                  }`}
                >
                  {parsedJsonCount >= 0 ? `Valid JSON: ${parsedJsonCount} Questions ? ${+(parsedJsonCount * (Number(positiveMarks) || 0)).toFixed(2)} Marks` : "Invalid JSON Syntax"}
                </span>
              )}
            </div>
            <textarea
              rows={12}
              value={questionsJson}
              onChange={(e) => setQuestionsJson(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 p-3 font-mono text-xs"
              required
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={() => setActiveTab("manage")}
              className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              ← Back to Existing Mocks
            </button>
            <button
              type="submit"
              disabled={saving || parsedJsonCount === -1}
              className="rounded-xl bg-teal-700 px-6 py-2.5 text-sm font-bold text-white hover:bg-teal-800 disabled:opacity-50"
            >
              {saving ? "Publishing Mock..." : editingId ? "Save Changes & Publish Override" : "Publish Mock Test Live"}
            </button>
          </div>
        </form>
      )}

      {/* TAB 3: SYNC TO GITHUB */}
      {activeTab === "sync" && (
        <div data-admin-static-card="true" className="space-y-4 rounded-2xl border border-[#dce8dd] bg-white p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-bold text-[#193326]">GitHub Repository Sync & Backup</h2>
              <p className="mt-1 text-xs text-slate-600">
                Sync live Supabase mock tests directly into your codebase (`syncedAdminMockBank.ts`) for zero-latency static delivery and permanent Git backup.
              </p>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-bold text-emerald-900">
              Staged Mocks: {stagedCount.mock} • Staged PYQs: {stagedCount.pyq}
            </div>
          </div>

          <div className="pt-2">
            <button
              type="button"
              disabled={syncingGithub}
              onClick={() => void handleSyncGithub()}
              className="rounded-xl bg-sky-700 px-5 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-sky-800 disabled:opacity-60"
            >
              {syncingGithub ? "Syncing to GitHub..." : "Sync Staged Mocks & PYQs to GitHub"}
            </button>
          </div>
        </div>
      )}

      {/* TAB 4: PRINT MOCK PAPER WORKSHEET (100% Exact Match with SubjectTopicBankView Print System) */}
      {activeTab === "print" && (
        <div className="space-y-5">
          {/* Top Navigation & Print Toolbar matching SubjectTopicBankView */}
          <div
            data-admin-static-card="true"
            className="no-print flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#dce8dd] bg-white p-4 shadow-xs"
          >
            <div className="flex flex-wrap items-center gap-3">
              <div>
                <h2 className="text-base font-black text-[#193326]">
                  {selectedPrintMock ? selectedPrintMock.title : "Print Mock Worksheet"}
                </h2>
                <p className="text-xs text-slate-500">
                  {printableQuestions.length} Questions · {selectedPrintMock?.metadata?.exam || "Mock Test"} ·{" "}
                  {selectedPrintMock?.metadata?.durationMinutes || 60} mins
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                aria-label="Select Mock Paper to Print"
                value={selectedPrintMock?.id || ""}
                onChange={(e) => setSelectedPrintMockId(e.target.value)}
                className="rounded-xl border border-[#dce8dd] bg-[#f8fbf8] px-3 py-2 text-xs font-bold text-[#193326] outline-none focus:border-[#176b3c]"
              >
                {mocks.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.title} ({m.metadata?.questions?.length ?? m.metadata?.questionsCount ?? 0} Qs)
                  </option>
                ))}
              </select>

              <select
                aria-label="Language Mode"
                value={printLang}
                onChange={(e) => setPrintLang(e.target.value as "bilingual" | "en" | "or")}
                className="rounded-xl border border-[#dce8dd] bg-[#f8fbf8] px-3 py-2 text-xs font-bold text-slate-700 outline-none focus:border-[#176b3c]"
              >
                <option value="bilingual">Lang: Bilingual (EN + OR)</option>
                <option value="en">Lang: English Only</option>
                <option value="or">Lang: Odia Only</option>
              </select>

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
                disabled={!selectedPrintMock}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-700 px-3.5 py-2 text-xs font-extrabold text-white shadow-xs hover:bg-indigo-800 disabled:opacity-50"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Print as PDF</span>
              </button>
            </div>
          </div>

          {/* PRINTABLE WORKSHEET CONTAINER (100% Exact Match with SubjectTopicBankView) */}
          {!selectedPrintMock ? (
            <div
              data-admin-static-card="true"
              className="rounded-2xl border border-[#dce8dd] bg-white p-8 text-center text-sm text-slate-500"
            >
              No mock paper available to print yet.
            </div>
          ) : (
            <div
              id="sarjom-topic-print-sheet"
              data-admin-static-card="true"
              className="relative rounded-2xl border border-[#dce8dd] bg-white"
            >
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

              {/* Running Bottom Footer on Every Page */}
              <div className="sarjom-print-footer">
                <span className="font-black tracking-wide text-[#176b3c]">
                  @SARJOM EXAM (Mock Practice Bank)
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

              {/* Pro Branded Masthead Header (Page 1 Print Only) */}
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
                          CBT MOCK TEST SHEET
                        </span>
                      </div>
                      <p className="text-[10.5px] font-semibold text-slate-600">
                        Odisha &amp; Central Govt. Competitive Exams · Official Mock Practice &amp; Solved Archive
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 text-right text-[10px] leading-snug text-slate-700">
                    <div className="text-xs font-black text-[#176b3c]">sarjomexam.in</div>
                    <div>
                      Total Questions: <span className="font-extrabold">{printableQuestions.length}</span>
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
                    Paper: <span className="text-[#176b3c]">{selectedPrintMock.title}</span>
                    {"  •  "}
                    Subject: <span className="text-[#176b3c]">{selectedPrintMock.metadata?.subject || "General"}</span>
                  </div>
                  <div>
                    Exam: <span className="text-[#176b3c]">{selectedPrintMock.metadata?.exam || "General"}</span>
                    {"  •  "}
                    Time: <span className="text-[#176b3c]">{selectedPrintMock.metadata?.durationMinutes || 60} mins</span>
                    {"  •  "}
                    Marks: <span className="text-[#176b3c]">+{selectedPrintMock.metadata?.positiveMarks ?? 1} / -{selectedPrintMock.metadata?.negativeMarks ?? 0.25}</span>
                  </div>
                </div>

                {/* Candidate Assessment Bar (Practice Mode Only) */}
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
                      <span className="inline-block w-12 border-b border-slate-500 align-bottom" /> / {printableQuestions.length}
                    </span>
                  </div>
                )}
              </div>

              {printableQuestions.length === 0 ? (
                <div className="p-8 text-center text-sm text-slate-500">
                  This mock paper has no questions added yet.
                </div>
              ) : (
                <div className="print-questions-stack divide-y divide-slate-200 print:divide-y-0">
                  {printableQuestions.map((q, index) => {
                  const ansIdx = resolveAnswerIndex(q as Record<string, unknown>);
                  const correctLetter = String.fromCharCode(65 + ansIdx);
                  const optsEn = Array.isArray(q.options) ? q.options : [];
                  const optsOr = Array.isArray(q.options_or) ? q.options_or : [];

                  return (
                    <div key={q.id || index} className="print-question-card border-b border-slate-200/80 bg-transparent px-2 py-4 last:border-b-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-md bg-[#176b3c] px-2 py-0.5 text-[11px] font-extrabold text-white">
                            Q{index + 1}
                          </span>
                          {hasMultipleSubjects && q.subject && (
                            <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10.5px] font-bold text-[#176b3c]">
                              {q.subject}
                            </span>
                          )}
                          {q.topic && (
                            <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10.5px] font-semibold text-slate-600">
                              {q.topic}
                            </span>
                          )}
                        </div>
                      </div>

                      {(printLang === "en" || printLang === "bilingual") && q.question && (
                        <p className="print-question-text mt-2.5 whitespace-pre-line text-sm font-bold leading-relaxed text-slate-900">
                          {formatCleanText(q.question)}
                        </p>
                      )}
                      {(printLang === "or" || printLang === "bilingual") && q.question_or && (
                        <p className="mt-1 whitespace-pre-line text-xs font-medium text-slate-700">
                          {formatCleanText(q.question_or)}
                        </p>
                      )}

                      <div className="print-options-grid mt-2 grid gap-1.5 sm:grid-cols-2">
                        {[0, 1, 2, 3].map((oIdx) => {
                          const letter = String.fromCharCode(65 + oIdx);
                          const isCorrect = oIdx === ansIdx && printMode === "with_answers";
                          const enOpt = formatCleanText(optsEn[oIdx]);
                          const orOpt = formatCleanText(optsOr[oIdx]);
                          let displayOpt = enOpt;
                          if (printLang === "or") displayOpt = orOpt || enOpt;
                          else if (printLang === "bilingual") {
                            displayOpt = orOpt && enOpt ? `${enOpt} / ${orOpt}` : enOpt || orOpt;
                          }

                          return (
                            <div
                              key={oIdx}
                              className={`print-option-item rounded-lg border px-3 py-1.5 text-xs ${
                                isCorrect
                                  ? "print-option-correct border-emerald-400 bg-emerald-50 font-bold text-emerald-950"
                                  : "border-transparent bg-transparent text-slate-800"
                              }`}
                            >
                              <span className="font-extrabold">({letter})</span> {displayOpt}
                            </div>
                          );
                        })}
                      </div>

                      {printMode === "with_answers" && (
                        <div className="print-exp-box mt-2.5 rounded-xl border border-emerald-200/80 bg-[#f6fbf7] px-3 py-2 text-xs text-slate-700">
                          <span className="font-extrabold text-[#176b3c]">
                            Verified Key ({correctLetter}):
                          </span>{" "}
                          {formatCleanText(q.explanation || "Verified official answer key.")}
                        </div>
                      )}
                    </div>
                  );
                })}
                </div>
              )}

              {/* End-of-Sheet Answer Key Summary Grid (Shown when printing Practice Sheet Only) */}
              {printableQuestions.length > 0 && printMode === "questions_only" && (
                <div className="hidden rounded-xl break-before-page border-2 border-[#176b3c] bg-[#f8fbf8] p-4 print-only-block">
                  <div className="mb-2 flex items-center justify-between border-b border-slate-300 pb-1.5">
                    <h3 className="text-xs font-black uppercase tracking-wider text-[#176b3c]">
                      SARJOM EXAM — OFFICIAL ANSWER KEY ({printableQuestions.length} QUESTIONS)
                    </h3>
                    <span className="text-[10px] font-bold text-slate-600">
                      Verified Official Key · https://sarjomexam.in
                    </span>
                  </div>
                  <div className="grid grid-cols-5 gap-1.5 text-[10pt] print:grid-cols-5">
                    {printableQuestions.map((q, i) => {
                      const ansIdx = resolveAnswerIndex(q as Record<string, unknown>);
                      const letter = String.fromCharCode(65 + ansIdx);
                      return (
                        <div
                          key={q.id || i}
                          className="rounded border border-slate-200 bg-white px-2 py-1 text-center font-bold text-slate-800"
                        >
                          Q{i + 1}: <span className="text-[#176b3c]">{letter}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
