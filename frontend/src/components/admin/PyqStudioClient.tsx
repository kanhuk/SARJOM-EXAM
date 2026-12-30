"use client";

import dynamic from "next/dynamic";
import { PYQ_SUBJECTS, getTopicsForSubject, getSubtopicsForTopic } from "@/lib/pyqTaxonomy";
import { PyqDuplicateDetector } from "@/components/admin/PyqDuplicateDetector";
import { adminTabClass, ADMIN_TAB_ACTIVE } from "@/lib/adminTabStyles";
import { generateSarjomProPdf, type SarjomPdfQuestion } from "@/lib/sarjomPdfGenerator";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { parseRawExamText } from "@/lib/rawQuestionParser";
import { SarjomAiFixModal } from "./SarjomAiFixModal";
import { SarjomAiBatchModal } from "./SarjomAiBatchModal";
const SubjectTopicBankView = dynamic(() => import("@/components/admin/SubjectTopicBankView"), { ssr: false, loading: () => <div className="rounded-2xl border border-[#dce8dd] bg-white p-6 text-xs font-bold text-slate-500">Loading Topic Bank…</div> });
import { ALL_PYQ_DATASETS } from "@/data/pyqMasterRegistry";
import PyqPdfExtractorCard from "@/components/admin/PyqPdfExtractorCard";


type SavedPyqRecord = {
  id: string;
  title: string;
  source?: "database" | "catalog";
  updated_at?: string;
  metadata?: {
    question?: string;
    question_or?: string;
    imageUrl?: string;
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

type FormState = {
  id: string;
  examName: string;
  year: string;
  paper: string;
  subject: string;
  topic: string;
  subtopic: string;
  question: string;
  question_or: string;
  imageUrl: string;
  options: string[];
  options_or: string[];
  answerIndex: number;
  explanation: string;
  optionExplanations: string[];
};

const EMPTY_FORM: FormState = {
  id: "",
  examName: "OPSC ASO",
  year: "2022",
  paper: "Paper 1",
  subject: "General Awareness",
  topic: "Indian Polity",
  subtopic: "",
  question: "",
  question_or: "",
  imageUrl: "",
  options: ["", "", "", ""],
  options_or: ["", "", "", ""],
  answerIndex: 0,
  explanation: "",
  optionExplanations: ["", "", "", ""],
};

const PAGE_SIZE = 25;

function getLocalCatalogFallback(): SavedPyqRecord[] {
  const pack = (list: any[], examName: string, year: string, paper: string): SavedPyqRecord[] =>
    list.map((q) => ({
      id: String(q.id),
      title: String(q.question || ""),
      source: "catalog",
      metadata: {
        question: String(q.question || ""),
        ...(q.question_or ? { question_or: String(q.question_or) } : {}),
        options: Array.isArray(q.options) ? q.options : [],
      imageUrl: q.imageUrl,
        ...(Array.isArray(q.options_or) ? { options_or: q.options_or } : {}),
        answerIndex: Number(q.answerIndex ?? q.correctAnswer ?? 0),
        examName,
        year,
        paper,
        subject: String(q.subject || "General"),
        topic: String(q.topic || "General"),
        explanation: String(q.explanation || ""),
        optionExplanations: Array.isArray(q.optionExplanations) ? q.optionExplanations : [],
      },
    }));

  return ALL_PYQ_DATASETS.flatMap((ds) => pack(ds.questions, ds.examName, ds.year, ds.paper));
}

function recordToForm(rec: SavedPyqRecord): FormState {
  const m = rec.metadata || {};
  const opts = Array.isArray(m.options) && m.options.length > 0 && m.options.length <= 4 ? [0, 1, 2, 3].map((i) => (m.options?.[i] != null ? String(m.options[i]) : "")) : ["", "", "", ""];
  const optsOr =
    Array.isArray(m.options_or) && m.options_or.length === 4 ? [...m.options_or] : ["", "", "", ""];
  const optExps =
    Array.isArray(m.optionExplanations) && m.optionExplanations.length === 4
      ? [...m.optionExplanations]
      : ["", "", "", ""];

  return {
    id: rec.id,
    examName: m.examName || "OPSC ASO",
    year: m.year || "2022",
    paper: m.paper || "Paper 1",
    subject: m.subject || "General Awareness",
    topic: m.topic || "General",
    subtopic: String((m as Record<string, unknown>).subtopic || ""),
    question: m.question || rec.title || "",
    question_or: m.question_or || "",
    imageUrl: m.imageUrl || "",
    options: opts,
    options_or: optsOr,
    answerIndex: typeof m.answerIndex === "number" ? m.answerIndex : 0,
    explanation: m.explanation || "",
    optionExplanations: optExps,
  };
}


function inferMetaFromText(text: string) {
  const clean = String(text || "");
  const yearMatch = clean.match(/\b(19\d{2}|20\d{2})\b/);
  const paperMatch = clean.match(/\b(paper\s*[-:]?\s*(?:i|ii|iii|iv|v|1|2|3|4)|gs[-\s]?[1-4]|prelims|mains)\b/i);
  const examMatch = clean.match(/\b(OPSC\s*ASO|OPSC\s*OCS|UPSC\s*CSE|SSC\s*CGL|SSC\s*CHSL|RBI\s*Grade\s*B|SBI\s*PO|IBPS\s*PO|OAS|OSSC|OSSSC)\b/i);
  const subjects = [
    "General Awareness",
    "Indian Polity",
    "Indian History",
    "Geography",
    "Indian Economy",
    "General Science",
    "Environment",
    "Current Affairs",
    "Reasoning",
    "Quantitative Aptitude",
    "English",
    "Odia",
  ];
  const foundSubject = subjects.find((s) => new RegExp(s.replace(/\s+/g, "\\s+"), "i").test(clean)) || "";
  return {
    examName: examMatch ? examMatch[0].toUpperCase().replace(/\s+/g, " ") : "",
    year: yearMatch ? yearMatch[1] : "",
    paper: paperMatch ? paperMatch[0].replace(/\s+/g, " ").replace(/^paper/i, "Paper") : "",
    subject: foundSubject,
  };
}

function mergeSmartForm<T extends { examName: string; year: string; paper: string; subject: string; topic: string }>(
  prev: T,
  incoming: Partial<{ examName: string; year: string; paper: string; subject: string; topic: string }>,
  locked: Record<string, boolean>
): T {
  const next = { ...prev };
  (["examName", "year", "paper", "subject", "topic"] as const).forEach((k) => {
    const val = String(incoming[k] || "").trim();
    const isDefault =
      (k === "examName" && (!prev[k] || prev[k] === "OPSC ASO")) ||
      (k === "year" && (!prev[k] || prev[k] === "2022")) ||
      (k === "paper" && (!prev[k] || prev[k] === "Paper 1")) ||
      (k === "subject" && (!prev[k] || prev[k] === "General Awareness")) ||
      (k === "topic" && !prev[k]);
    if (val && (!locked[k] || isDefault)) {
      (next as Record<string, string>)[k] = val;
    }
  });
  return next;
}

function parseBulkJsonStatus(raw: string): { valid: boolean; count: number } {
  if (!raw.trim()) return { valid: false, count: 0 };
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return { valid: true, count: parsed.length };
    return { valid: false, count: 0 };
  } catch {
    return { valid: false, count: 0 };
  }
}

export default function PyqStudioClient() {
  const [activeTab, setActiveTab] = useState<"manage" | "topic-bank" | "single" | "bulk" | "duplicates">("manage");
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [originalSnapshot, setOriginalSnapshot] = useState<string>(JSON.stringify(EMPTY_FORM));
  const [showBilingualFields, setShowBilingualFields] = useState(false);
  const [showLivePreview, setShowLivePreview] = useState(true);
  const [previewTheme, setPreviewTheme] = useState<"light" | "dark">("light");
  const [previewLang, setPreviewLang] = useState<"en" | "or">("en");

  const [bulkJson, setBulkJson] = useState("");
  const [lockedMetaFields, setLockedMetaFields] = useState<Record<string, boolean>>({});
  const [rawExamText, setRawExamText] = useState("");
  const [records, setRecords] = useState<SavedPyqRecord[]>(() => getLocalCatalogFallback());

  // Pro-Advance Filter & Pagination State
  const [search, setSearch] = useState("");
  const [examFilter, setExamFilter] = useState("ALL");
  const [yearFilter, setYearFilter] = useState("ALL");
  const [paperFilter, setPaperFilter] = useState("ALL");
  const [subjectFilter, setSubjectFilter] = useState("ALL");
  const [auditFilter, setAuditFilter] = useState<"ALL" | "MISSING_EXP" | "EDITED_DB" | "BILINGUAL">("ALL");
  const [examSort, setExamSort] = useState<"count" | "pending" | "alpha">("count");
  const [aiFixRecord, setAiFixRecord] = useState<SavedPyqRecord | null>(null);
  const [batchAiOpen, setBatchAiOpen] = useState(false);
  const [batchAuditLoading, setBatchAuditLoading] = useState(false);
  const [batchAuditResult, setBatchAuditResult] = useState<{
    dryRun?: boolean;
    candidateCount?: number;
    fixedCount?: number;
    subtopicFixedCount?: number;
    samples?: Array<{ id: string; subject: string; topic: string; oldSubtopic: string; newSubtopic: string; needsExp: boolean }>;
  } | null>(null);
  const [pyqPdfMode, setPyqPdfMode] = useState<"with_answers" | "questions_only">("with_answers");
  const [exportingPdf, setExportingPdf] = useState(false);
  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [syncingGithub, setSyncingGithub] = useState(false);
  const [stagedCount, setStagedCount] = useState<{ pyq: number; mock: number }>({ pyq: 0, mock: 0 });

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
    void refreshStagedCount();
  }, [refreshStagedCount, records.length]);

  async function runBatchAudit(dryRun: boolean) {
    setBatchAuditLoading(true);
    setBanner(null);
    try {
      const res = await fetch("/api/admin/health-backup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          action: dryRun ? "preview_autofix" : "autofix_explanations",
          limit: 200,
          normalizeSubtopics: true,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || "Batch audit failed.");
      setBatchAuditResult(data);
      setBanner({
        type: "ok",
        text: dryRun
          ? `Dry-run found ${data.candidateCount} PYQs needing explanation/subtopic cleanup.`
          : `Updated ${data.fixedCount} PYQs (${data.subtopicFixedCount} subtopics normalized).`,
      });
      if (!dryRun) await loadRecords();
    } catch (err) {
      setBanner({ type: "err", text: err instanceof Error ? err.message : "Batch audit failed." });
    } finally {
      setBatchAuditLoading(false);
    }
  }

  const handleSyncAndClearSupabase = async () => {
    if (syncingGithub) return;
    setSyncingGithub(true);
    setBanner(null);
    try {
      /* disabled: Supabase is primary live DB */ alert("Disabled: Supabase is now your primary live database."); return; const res = await fetch("/api/admin/sync-to-github", {
        method: "POST",
        credentials: "include",
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "GitHub sync failed.");
      }
      setBanner({
        type: "ok",
        text: data.message || "Synced to GitHub & cleared Supabase staging!",
      });
      await refreshStagedCount();
    } catch (err) {
      setBanner({
        type: "err",
        text: err instanceof Error ? err.message : "Failed to sync to GitHub.",
      });
    } finally {
      setSyncingGithub(false);
    }
  };
  const [banner, setBanner] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const isDirty = useMemo(() => JSON.stringify(form) !== originalSnapshot, [form, originalSnapshot]);

  // Quality readiness check
  const qualityStatus = useMemo(() => {
    const checks = [
      Boolean(form.question.trim()),
      form.options.every((o) => Boolean(o.trim())),
      Boolean(form.explanation.trim()),
      form.optionExplanations.every((e) => Boolean(e.trim())),
    ];
    const passed = checks.filter(Boolean).length;
    return {
      score: Math.round((passed / checks.length) * 100),
      missingCount: checks.length - passed,
    };
  }, [form]);

  const loadRecords = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/pyqs", { cache: "no-store", credentials: "include" });
      const data = await res.json();
      if (data.success && Array.isArray(data.records) && data.records.length > 0) {
        setRecords(data.records);
        return data.records as SavedPyqRecord[];
      }
      const fallback = getLocalCatalogFallback();
      setRecords(fallback);
      return fallback;
    } catch {
      const fallback = getLocalCatalogFallback();
      setRecords(fallback);
      return fallback;
    } finally {
      setLoading(false);
    }
  }, []);

  const startEdit = useCallback((rec: SavedPyqRecord) => {
    const nextForm = recordToForm(rec);
    const hasOdia = Boolean(nextForm.question_or || nextForm.options_or.some((x) => x.trim()));
    setShowBilingualFields(hasOdia);
    setPreviewLang("en");
    setForm(nextForm);
    setOriginalSnapshot(JSON.stringify(nextForm));
    setActiveTab("single");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    void loadRecords().then((loaded) => {
      if (typeof window !== "undefined") {
        const params = new URLSearchParams(window.location.search);
        const editId = params.get("edit");
        if (editId && loaded.length > 0) {
          const target = loaded.find((x) => x.id === editId);
          if (target) startEdit(target);
        }
      }
    });
  }, [loadRecords, startEdit]);

  useEffect(() => {
    setPage(1);
  }, [search, examFilter, yearFilter, paperFilter, subjectFilter, auditFilter]);

  function autoFillOptionExplanations() {
    const correctOpt = form.options[form.answerIndex]?.trim() || "";
    const correctLetter = String.fromCharCode(65 + form.answerIndex);
    const cleanExp = form.explanation.trim();

    const generated = form.options.map((opt, idx) => {
      const cleanOpt = opt.trim() || `Option ${String.fromCharCode(65 + idx)}`;
      if (idx === form.answerIndex) {
        return cleanExp
          ? `Correct: ${cleanExp}`
          : `Correct: Option ${correctLetter} ("${cleanOpt}") is the verified answer.`;
      }
      return `Incorrect: "${cleanOpt}" does not match the verified factual or grammatical criteria; Option ${correctLetter} ("${correctOpt}") is correct.`;
    });

    setForm((prev) => ({ ...prev, optionExplanations: generated }));
    setBanner({
      type: "ok",
      text: "Draft option-by-option explanations generated. You can refine each option box below before saving.",
    });
  }

  function swapOptions(idxA: number, idxB: number) {
    setForm((prev) => {
      const nextOpts = [...prev.options];
      const nextOptsOr = [...prev.options_or];
      const nextExps = [...prev.optionExplanations];

      [nextOpts[idxA], nextOpts[idxB]] = [nextOpts[idxB], nextOpts[idxA]];
      [nextOptsOr[idxA], nextOptsOr[idxB]] = [nextOptsOr[idxB], nextOptsOr[idxA]];
      [nextExps[idxA], nextExps[idxB]] = [nextExps[idxB], nextExps[idxA]];

      let nextAns = prev.answerIndex;
      if (prev.answerIndex === idxA) nextAns = idxB;
      else if (prev.answerIndex === idxB) nextAns = idxA;

      return {
        ...prev,
        options: nextOpts,
        options_or: nextOptsOr,
        optionExplanations: nextExps,
        answerIndex: nextAns,
      };
    });
  }

  // Cascading Filter Dropdown Options (Exam -> Year -> Paper -> Subject) with Live Counts
  const filterOptions = useMemo(() => {
    const examMap = new Map<string, number>();
    records.forEach((r) => {
      const ex = r.metadata?.examName;
      if (ex) examMap.set(ex, (examMap.get(ex) || 0) + 1);
    });

    const afterExam = examFilter === "ALL"
      ? records
      : records.filter((r) => r.metadata?.examName === examFilter);

    const yearMap = new Map<string, number>();
    afterExam.forEach((r) => {
      const yr = r.metadata?.year;
      if (yr) yearMap.set(yr, (yearMap.get(yr) || 0) + 1);
    });

    const afterYear = yearFilter === "ALL"
      ? afterExam
      : afterExam.filter((r) => r.metadata?.year === yearFilter);

    const paperMap = new Map<string, number>();
    afterYear.forEach((r) => {
      const pp = r.metadata?.paper;
      if (pp) paperMap.set(pp, (paperMap.get(pp) || 0) + 1);
    });

    const afterPaper = paperFilter === "ALL"
      ? afterYear
      : afterYear.filter((r) => r.metadata?.paper === paperFilter);

    const subjectMap = new Map<string, number>();
    afterPaper.forEach((r) => {
      const sub = r.metadata?.subject;
      if (sub) subjectMap.set(sub, (subjectMap.get(sub) || 0) + 1);
    });

    return {
      exams: Array.from(examMap.keys()).sort((a, b) => a.localeCompare(b)),
      years: Array.from(yearMap.keys()).sort((a, b) => b.localeCompare(a)),
      papers: Array.from(paperMap.keys()).sort((a, b) => a.localeCompare(b)),
      subjects: Array.from(subjectMap.keys()).sort((a, b) => a.localeCompare(b)),
      examCounts: Object.fromEntries(examMap),
      yearCounts: Object.fromEntries(yearMap),
      paperCounts: Object.fromEntries(paperMap),
      subjectCounts: Object.fromEntries(subjectMap),
      yearTotal: afterExam.length,
      paperTotal: afterYear.length,
      subjectTotal: afterPaper.length,
    };
  }, [records, examFilter, yearFilter, paperFilter]);

  const examGroups = useMemo(() => {
    type YearAcc = { year: string; total: number; complete: number; papers: Set<string> };
    type ExamAcc = { exam: string; total: number; complete: number; papers: Set<string>; years: Map<string, YearAcc> };
    const map = new Map<string, ExamAcc>();
    for (const r of records) {
      const m = r.metadata || {};
      const exam = String(m.examName || "Uncategorized").trim() || "Uncategorized";
      const year = String(m.year || "Unknown").trim() || "Unknown";
      const paper = String(m.paper || "General").trim() || "General";
      const hasExp = Boolean(String(m.explanation || "").trim());
      const hasOptExp =
        Array.isArray(m.optionExplanations) &&
        m.optionExplanations.length === 4 &&
        m.optionExplanations.every((x) => String(x || "").trim().length > 0);
      const isComplete = hasExp && hasOptExp;

      if (!map.has(exam)) map.set(exam, { exam, total: 0, complete: 0, papers: new Set<string>(), years: new Map<string, YearAcc>() });
      const eg = map.get(exam)!;
      eg.total += 1;
      if (isComplete) eg.complete += 1;
      eg.papers.add(paper);

      if (!eg.years.has(year)) eg.years.set(year, { year, total: 0, complete: 0, papers: new Set<string>() });
      const yg = eg.years.get(year)!;
      yg.total += 1;
      if (isComplete) yg.complete += 1;
      yg.papers.add(paper);
    }

    return Array.from(map.values())
      .map((eg) => ({
        exam: eg.exam,
        total: eg.total,
        complete: eg.complete,
        paperCount: eg.papers.size,
        years: Array.from(eg.years.values())
          .map((yg) => ({ year: yg.year, total: yg.total, complete: yg.complete, paperCount: yg.papers.size }))
          .sort((a, b) => b.year.localeCompare(a.year)),
      }))
      .sort((a, b) => b.total - a.total || a.exam.localeCompare(b.exam));
  }, [records]);

  const isAllOverview =
    examFilter === "ALL" &&
    yearFilter === "ALL" &&
    paperFilter === "ALL" &&
    subjectFilter === "ALL" &&
    auditFilter === "ALL" &&
    !search.trim();

  const examOverviewStats = useMemo(() => {
    let total = 0;
    let complete = 0;
    for (const eg of examGroups) {
      total += eg.total;
      complete += eg.complete;
    }
    const pending = Math.max(0, total - complete);
    const pct = total
      ? complete === total
        ? 100
        : Math.min(99.9, Number(((complete / total) * 100).toFixed(1)))
      : 0;
    return { examCount: examGroups.length, total, complete, pending, pct };
  }, [examGroups]);

  const sortedExamGroups = useMemo(() => {
    const list = [...examGroups];
    if (examSort === "pending") {
      return list.sort((a, b) => (b.total - b.complete) - (a.total - a.complete) || b.total - a.total);
    }
    if (examSort === "alpha") {
      return list.sort((a, b) => a.exam.localeCompare(b.exam));
    }
    return list.sort((a, b) => b.total - a.total || a.exam.localeCompare(b.exam));
  }, [examGroups, examSort]);

  const filteredRecords = useMemo(() => {
    const q = search.trim().toLowerCase();
    return records.filter((r) => {
      const m = r.metadata || {};
      if (examFilter !== "ALL" && m.examName !== examFilter) return false;
      if (yearFilter !== "ALL" && m.year !== yearFilter) return false;
      if (paperFilter !== "ALL" && m.paper !== paperFilter) return false;
      if (subjectFilter !== "ALL" && m.subject !== subjectFilter) return false;

      if (auditFilter === "MISSING_EXP") {
        const hasAll4 =
          Array.isArray(m.optionExplanations) &&
          m.optionExplanations.length === 4 &&
          m.optionExplanations.every((x) => String(x || "").trim().length > 0);
        if (hasAll4 && (m.explanation || "").trim().length > 0) return false;
      } else if (auditFilter === "EDITED_DB") {
        if (r.source !== "database") return false;
      } else if (auditFilter === "BILINGUAL") {
        if (!m.question_or && !(Array.isArray(m.options_or) && m.options_or.length > 0)) return false;
      }

      if (!q) return true;
      return (
        r.id.toLowerCase().includes(q) ||
        (m.question || r.title || "").toLowerCase().includes(q) ||
        (m.question_or || "").toLowerCase().includes(q) ||
        (m.examName || "").toLowerCase().includes(q) ||
        (m.subject || "").toLowerCase().includes(q) ||
        (m.topic || "").toLowerCase().includes(q) ||
        (Array.isArray(m.options) && m.options.some((o) => String(o).toLowerCase().includes(q)))
      );
    });
  }, [records, search, examFilter, yearFilter, paperFilter, subjectFilter, auditFilter]);

  const currentEditIndex = useMemo(() => {
    if (!form.id) return -1;
    return filteredRecords.findIndex((r) => r.id === form.id);
  }, [form.id, filteredRecords]);

  const saveQuestion = useCallback(
    async (advanceToNext: boolean) => {
      setSaving(true);
      setBanner(null);

      try {
        const res = await fetch("/api/admin/pyqs", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify(form),
        });
        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(data.error || "Failed to save question.");
        }

        const wasEditing = Boolean(form.id);
        const savedId = (data.records?.[0]?.id as string) || form.id;
        setOriginalSnapshot(JSON.stringify(form));

        const updatedList = await loadRecords();

        if (wasEditing && advanceToNext) {
          const nextRec =
            currentEditIndex >= 0 && currentEditIndex < filteredRecords.length - 1
              ? updatedList.find((r) => r.id === filteredRecords[currentEditIndex + 1].id) ||
                filteredRecords[currentEditIndex + 1]
              : null;

          if (nextRec) {
            startEdit(nextRec);
            setBanner({
              type: "ok",
              text: `Saved "${savedId}" live! Loaded next question (${nextRec.id}).`,
            });
            return;
          }
        }

        if (wasEditing) {
          setBanner({
            type: "ok",
            text: `Question "${savedId}" saved & synced live to student PYQ bank!`,
          });
        } else {
          setBanner({
            type: "ok",
            text: "New question with all 4 option explanations published live!",
          });
          const resetNew: FormState = {
            ...EMPTY_FORM,
            examName: form.examName,
            year: form.year,
            paper: form.paper,
            subject: form.subject,
            topic: form.topic,
            subtopic: form.subtopic,
          };
          setForm(resetNew);
          setOriginalSnapshot(JSON.stringify(resetNew));
        }
      } catch (err) {
        setBanner({
          type: "err",
          text: err instanceof Error ? err.message : "Could not save question.",
        });
      } finally {
        setSaving(false);
      }
    },
    [form, loadRecords, currentEditIndex, filteredRecords, startEdit]
  );

  // Keyboard shortcut: Ctrl+S / Cmd+S to save while in editor
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s" && activeTab === "single") {
        e.preventDefault();
        if (!saving) void saveQuestion(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeTab, saving, saveQuestion]);

  async function handleSingleSave(e: React.FormEvent) {
    e.preventDefault();
    await saveQuestion(false);
  }

  async function handleBulkImport() {
    setSaving(true);
    setBanner(null);

    try {
      const parsed = JSON.parse(bulkJson);
      const items = Array.isArray(parsed) ? parsed : [parsed];
      const res = await fetch("/api/admin/pyqs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ items }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Bulk import failed.");
      }

      setBanner({
        type: "ok",
        text: `${data.count} questions imported and published live!`,
      });
      setBulkJson("");
      await loadRecords();
    } catch (err) {
      setBanner({
        type: "err",
        text: err instanceof Error ? err.message : "Invalid JSON format.",
      });
    } finally {
      setSaving(false);
    }
  }

  function duplicateToNew(rec: SavedPyqRecord) {
    const cloned = { ...recordToForm(rec), id: "" };
    setShowBilingualFields(Boolean(cloned.question_or || cloned.options_or.some((x) => x.trim())));
    setForm(cloned);
    setOriginalSnapshot(JSON.stringify(EMPTY_FORM));
    setActiveTab("single");
    setBanner({
      type: "ok",
      text: "Cloned question into a new draft. Modify and click 'Save & Publish New PYQ'.",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete/Reset this question from live database?")) return;
    try {
      const res = await fetch(`/api/admin/pyqs?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
        credentials: "include",
      });
      const data = await res.json();
      if (data.success) {
        await loadRecords();
        setBanner({ type: "ok", text: "Database override removed." });
      }
    } catch {
      setBanner({ type: "err", text: "Delete failed." });
    }
  }

  const totalPages = Math.max(1, Math.ceil(filteredRecords.length / PAGE_SIZE));
  const paginatedRecords = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filteredRecords.slice(start, start + PAGE_SIZE);
  }, [filteredRecords, page]);

  const activePreviewQuestion =
    previewLang === "or" && form.question_or.trim() ? form.question_or : form.question;
  const activePreviewOptions =
    previewLang === "or" && form.options_or.some((o) => o.trim()) ? form.options_or : form.options;

  async function handlePrintFilteredPyqPdf() {
    if (typeof window === "undefined" || filteredRecords.length === 0) return;
    setExportingPdf(true);
    try {
      const cleanAscii = (v: unknown) =>
        String(v ?? "")
          .split(String.fromCharCode(36))
          .join("")
          .replace(/[^\x20-\x7E]/g, " ")
          .replace(/\s+/g, " ")
          .trim();

      const examPart = examFilter === "ALL" ? "All-Exams" : examFilter;
      const yearPart = yearFilter === "ALL" ? "All-Years" : yearFilter;
      const paperPart = paperFilter === "ALL" ? "All-Papers" : paperFilter;
      const subjectPart = subjectFilter === "ALL" ? "All-Subjects" : subjectFilter;

      const questions: SarjomPdfQuestion[] = filteredRecords.map((rec, i) => {
        const m = rec.metadata || {};
        const opts = Array.isArray(m.options) ? m.options : [];
        return {
          number: i + 1,
          examBadge: cleanAscii([m.examName, m.year, m.paper].filter(Boolean).join(" | ") || "PYQ"),
          topicBadge: cleanAscii([m.subject, m.topic].filter(Boolean).join(" · ") || "General"),
          question: cleanAscii(m.question || rec.title || ""),
          options: opts.map((o) => cleanAscii(o)),
          answerIndex: Number(m.answerIndex ?? 0),
          explanation: cleanAscii(m.explanation || "Verified official answer key."),
        };
      });

      await generateSarjomProPdf({
        filename: cleanAscii(`PYQ-${examPart}-${yearPart}-${paperPart}-${subjectPart}-SARJOM-EXAM`),
        badgeLabel: "EXAM-WISE PYQ BANK",
        subtitle: "Previous Year Question Bank · Filter-Wise Solved & Practice PDF",
        titleLabel: cleanAscii(subjectFilter === "ALL" ? "Existing PYQ Bank" : subjectFilter),
        topicLabel: cleanAscii(`Exam: ${examFilter === "ALL" ? "All" : examFilter} · Year: ${yearFilter === "ALL" ? "All" : yearFilter}`),
        subTopicLabel: cleanAscii(`Paper: ${paperFilter === "ALL" ? "All" : paperFilter}`),
        examSourceLabel: cleanAscii(`${filteredRecords.length} Filtered PYQs`),
        modeLabel: pyqPdfMode === "with_answers" ? "Questions + Answer Key & Exp" : "Practice Sheet Only",
        withAnswers: pyqPdfMode === "with_answers",
        preview: true,
        questions,
      });
    } finally {
      setExportingPdf(false);
    }
  }

  return (
    <div className="space-y-2.5">
      {/* Top Studio Header — Compact Centered Heading + Same-Line Sync Slot */}
      <div className="space-y-1.5">
        <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-[1fr_auto_1fr]">
          <div className="hidden sm:block" aria-hidden="true" />
          <div className="text-center">
            <h1 className="text-2xl font-black leading-tight tracking-tight text-[#193326] sm:text-3xl">
              PYQ Management
            </h1>
            <p className="mt-0.5 text-xs text-slate-600 sm:text-sm">
              Manage, audit, and publish PYQs across every exam and subject.
            </p>
          </div>
          <div className="flex justify-center sm:justify-end" id="pyq-studio-sync-slot">
            
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[#dce8dd] pb-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setActiveTab("manage")}
            className={`h-9 whitespace-nowrap rounded-xl px-3.5 text-xs font-bold transition ${
              adminTabClass(activeTab === "manage", "primary")
            }`}
          >
            Existing PYQ Bank ({records.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("duplicates")}
            className={`h-9 whitespace-nowrap rounded-xl px-3.5 text-xs font-bold transition ${
              adminTabClass(activeTab === "duplicates", "warn")
            }`}
          >
            Duplicates
          </button>

          {form.id && (
            <button
              type="button"
              onClick={() => setActiveTab("single")}
              className={`h-9 whitespace-nowrap rounded-xl px-3.5 text-xs font-bold transition ${
                adminTabClass(activeTab === "single" && Boolean(form.id), "warn")
              }`}
            >
              ✎ Editing: {form.id}
            </button>
          )}
          <button
            type="button"
            onClick={() => setActiveTab("bulk")}
            className={`h-9 whitespace-nowrap rounded-xl px-3.5 text-xs font-bold transition ${
              adminTabClass(activeTab === "bulk", "create")
            }`}
          >
            Add New PYQ
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("topic-bank")}
            className={`ml-8 ${adminTabClass(activeTab === "topic-bank", "tool")}`}
          >
            Subject &amp; Topic Bank
          </button>
          </div>


          {(activeTab === "manage" || activeTab === "topic-bank") && (
            <div className="ml-auto flex shrink-0 items-center gap-2">
              <select
                aria-label="PDF Print Mode"
                value={pyqPdfMode}
                onChange={(e) => setPyqPdfMode(e.target.value as "with_answers" | "questions_only")}
                className="h-9 rounded-xl border border-[#dce8dd] bg-[#f8fbf8] px-2.5 text-xs font-bold text-slate-700 outline-none focus:border-[#176b3c]"
              >
                <option value="with_answers">PYQ+ Key + Exp</option>
                <option value="questions_only">PYQ only</option>
              </select>
              <button
                type="button"
                disabled={exportingPdf || (activeTab === "manage" && filteredRecords.length === 0)}
                onClick={() => { if (activeTab === "topic-bank") { window.dispatchEvent(new CustomEvent("sarjom:topic-bank-print", { detail: { mode: pyqPdfMode } })); } else { void handlePrintFilteredPyqPdf(); } }}
                className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl bg-indigo-700 px-3.5 text-xs font-extrabold text-white shadow-xs transition hover:bg-indigo-800 disabled:opacity-60"
              >
                
                <span>{exportingPdf ? "Generating PDF..." : "Print as PDF"}</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {banner && activeTab !== "bulk" && (
        <div
          className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm font-medium ${
            banner.type === "ok"
              ? "border-emerald-300 bg-emerald-50 text-emerald-900"
              : "border-rose-300 bg-rose-50 text-rose-900"
          }`}
        >
          <span>{banner.text}</span>
          <button
            type="button"
            onClick={() => setBanner(null)}
            className="text-xs font-bold opacity-70 hover:opacity-100"
          >
            ✕
          </button>
        </div>
      )}

      {/* TAB 1: EXISTING PYQ BANK & FULL FILTER/SEARCH */}
      {batchAiOpen && (
        <div data-admin-static-card="true" className="space-y-3 rounded-2xl border border-indigo-200 bg-indigo-50/40 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-black text-[#193326]">Batch Explanation & Subtopic Normalizer</h3>
              <p className="text-xs text-slate-600">Preview missing 4-option explanations & canonical subtopics before applying (max 200/batch).</p>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" disabled={batchAuditLoading} onClick={() => void runBatchAudit(true)} className="rounded-xl border border-indigo-300 bg-white px-3 py-1.5 text-xs font-bold text-indigo-800 hover:bg-indigo-50 disabled:opacity-60">
                {batchAuditLoading ? "Scanning..." : "Dry-Run Audit"}
              </button>
              <button type="button" disabled={batchAuditLoading} onClick={() => void runBatchAudit(false)} className="rounded-xl bg-[#176b3c] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#135731] disabled:opacity-60">
                Apply Batch (200)
              </button>
              <button type="button" onClick={() => setBatchAiOpen(false)} className="rounded-xl border px-2.5 py-1.5 text-xs font-semibold text-slate-600">
                Close
              </button>
            </div>
          </div>
          {batchAuditResult && (
            <div className="rounded-xl border border-indigo-100 bg-white p-3 text-xs">
              <div className="font-bold text-slate-800">
                Candidates: {batchAuditResult.candidateCount ?? 0} · Updated: {batchAuditResult.fixedCount ?? 0} · Subtopics Fixed: {batchAuditResult.subtopicFixedCount ?? 0}
              </div>
              {Array.isArray(batchAuditResult.samples) && batchAuditResult.samples.length > 0 && (
                <div className="mt-2 max-h-40 space-y-1 overflow-y-auto font-mono text-[11px] text-slate-600">
                  {batchAuditResult.samples.slice(0, 10).map((sm) => (
                    <div key={sm.id}>
                      {sm.id}: {sm.subject} &gt; {sm.topic} | sub: "{sm.oldSubtopic}" -&gt; "{sm.newSubtopic}" | exp:{sm.needsExp ? "YES" : "ok"}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {activeTab === "duplicates" && (
        <PyqDuplicateDetector onMerged={() => void loadRecords()} />
      )}

      {activeTab === "topic-bank" && (
        <SubjectTopicBankView records={records} onEditRecord={startEdit} />
      )}

      {activeTab === "manage" && (
        <div className="space-y-4">
          {/* Separate Search & Filter Card */}
          <div data-admin-static-card="true" className="space-y-2.5 rounded-2xl border border-[#dce8dd] bg-white p-3.5 sm:p-4">
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-6">
            <div className="lg:col-span-2">
              <label className="block truncate text-center text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Search Question / ID / Option
              </label>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Type keyword, question text, or ID (e.g. opsc-aso-2019)..."
                className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs focus:border-[#176b3c] focus:outline-none"
              />
            </div>

            <div>
              <label className="block truncate text-center text-[10px] font-bold uppercase tracking-wider text-slate-500">Exam</label>
              <select
                value={examFilter}
                onChange={(e) => {
                  setExamFilter(e.target.value);
                  setYearFilter("ALL");
                  setPaperFilter("ALL");
                  setSubjectFilter("ALL");
                }}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs"
              >
                <option value="ALL">All Exams ({records.length})</option>
                {filterOptions.exams.map((ex) => (
                  <option key={ex} value={ex}>
                    {ex} ({filterOptions.examCounts[ex] || 0})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block truncate text-center text-[10px] font-bold uppercase tracking-wider text-slate-500">Year</label>
              <select
                value={yearFilter}
                onChange={(e) => {
                  setYearFilter(e.target.value);
                  setPaperFilter("ALL");
                  setSubjectFilter("ALL");
                }}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs"
              >
                <option value="ALL">All Years ({filterOptions.yearTotal})</option>
                {filterOptions.years.map((yr) => (
                  <option key={yr} value={yr}>
                    {yr} ({filterOptions.yearCounts[yr] || 0})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block truncate text-center text-[10px] font-bold uppercase tracking-wider text-slate-500">Paper</label>
              <select
                value={paperFilter}
                onChange={(e) => {
                  setPaperFilter(e.target.value);
                  setSubjectFilter("ALL");
                }}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs"
              >
                <option value="ALL">All Papers ({filterOptions.paperTotal})</option>
                {filterOptions.papers.map((pp) => (
                  <option key={pp} value={pp}>
                    {pp} ({filterOptions.paperCounts[pp] || 0})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block truncate text-center text-[10px] font-bold uppercase tracking-wider text-slate-500">Subject</label>
              <select
                value={subjectFilter}
                onChange={(e) => setSubjectFilter(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs"
              >
                <option value="ALL">All Subjects ({filterOptions.subjectTotal})</option>
                {filterOptions.subjects.map((sub) => (
                  <option key={sub} value={sub}>
                    {sub} ({filterOptions.subjectCounts[sub] || 0})
                  </option>
                ))}
              </select>
            </div>
          </div><div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: "ALL", label: "All Questions" },
                  { id: "EDITED_DB", label: "Live Synced (DB)" },
                  { id: "BILINGUAL", label: "Bilingual (EN + OR)" },
                  { id: "MISSING_EXP", label: "Needs Explanation Audit" },
                ] as const
              ).map((pill) => (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => setAuditFilter(pill.id)}
                  className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                    auditFilter === pill.id
                      ? "bg-[#176b3c] text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              {(search ||
                examFilter !== "ALL" ||
                yearFilter !== "ALL" ||
                paperFilter !== "ALL" ||
                subjectFilter !== "ALL" ||
                auditFilter !== "ALL") && (
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setExamFilter("ALL");
                    setYearFilter("ALL");
                    setPaperFilter("ALL");
                    setSubjectFilter("ALL");
                    setAuditFilter("ALL");
                  }}
                  className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-50"
                >
                  Clear Filters
                </button>
              )}
              <button
                type="button"
                onClick={() => void loadRecords()}
                className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
              >
                Refresh Bank
              </button>
            </div>
          </div>
          </div>

          {!isAllOverview && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#dce8dd] bg-[#f8fbf8] px-3.5 py-2 text-xs">
              <div className="flex flex-wrap items-center gap-1.5 font-semibold text-slate-700">
                <button
                  type="button"
                  onClick={() => {
                    setExamFilter("ALL");
                    setYearFilter("ALL");
                    setPaperFilter("ALL");
                    setSubjectFilter("ALL");
                    setAuditFilter("ALL");
                    setSearch("");
                  }}
                  className="rounded-lg border border-[#cfe0d2] bg-white px-2.5 py-1 font-bold text-[#176b3c] hover:bg-[#edf7f0]"
                >
                  ← All Exams
                </button>
                {examFilter !== "ALL" && (
                  <>
                    <span className="text-slate-400">/</span>
                    <span className="rounded-md bg-emerald-50 px-2 py-0.5 font-extrabold text-[#176b3c]">{examFilter}</span>
                  </>
                )}
                {yearFilter !== "ALL" && (
                  <>
                    <span className="text-slate-400">/</span>
                    <span className="rounded-md bg-slate-200/70 px-2 py-0.5 font-bold text-slate-800">{yearFilter}</span>
                  </>
                )}
              </div>
              {examFilter !== "ALL" && (
                <div className="flex flex-wrap items-center gap-1">
                  <button
                    type="button"
                    onClick={() => { setYearFilter("ALL"); setPaperFilter("ALL"); }}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${yearFilter === "ALL" ? "bg-[#176b3c] text-white" : "border border-slate-200 bg-white text-slate-600"}`}
                  >
                    All Years
                  </button>
                  {(examGroups.find((g) => g.exam === examFilter)?.years || []).map((yg) => (
                    <button
                      key={yg.year}
                      type="button"
                      onClick={() => { setYearFilter(yg.year); setPaperFilter("ALL"); }}
                      className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${yearFilter === yg.year ? "bg-[#176b3c] text-white" : "border border-slate-200 bg-white text-slate-600 hover:border-[#176b3c]"}`}
                    >
                      {yg.year} ({yg.total})
                    </button>
                  ))}
                </div>
              )}
                          {(() => {
                const pendingEligible = filteredRecords.filter((r) => {
                  const meta = r.metadata || {};
                  const hasMain = Boolean(String(meta.explanation || "").trim());
                  const hasAllOpts =
                    Array.isArray(meta.optionExplanations) &&
                    meta.optionExplanations.length === 4 &&
                    meta.optionExplanations.every((x) => String(x || "").trim().length > 0);
                  const isFig = /\[\s*figure\s+required\s*\]/i.test(String(meta.question || r.title || "")) || /visual\s+pending/i.test(String(meta.explanation || ""));
                  return !(hasMain && hasAllOpts) && !isFig;
                });
                if (pendingEligible.length === 0) return null;
                const batchSize = Math.min(5, pendingEligible.length);
                return (
                  <button
                    type="button"
                    onClick={() => setBatchAiOpen(true)}
                    data-keep-white="true"
                    style={{ color: "#ffffff" }}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#176b3c] px-2.5 py-1 text-[11px] font-extrabold text-white transition hover:bg-[#135731]"
                  >
                    <img src="/logo-rounded.png" alt="" width={18} height={18} className="h-[18px] w-[18px] shrink-0 rounded-sm object-contain" /><span>Batch Draft {batchSize} Pending</span>
                  </button>
                );
              })()}
            </div>
          )}

          {isAllOverview ? (
            <div className="space-y-3">
              {/* Compact Live Health Strip + Quick Sort Pills */}
              <div
                data-admin-static-card="true"
                className="flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-[#dce8dd] bg-white px-4 py-2.5 text-xs"
              >
                <div className="flex flex-wrap items-center gap-2 font-semibold text-slate-600">
                  <span className="font-extrabold text-[#193326]">
                    {examOverviewStats.examCount} {examOverviewStats.examCount === 1 ? "Exam" : "Exams"}
                  </span>
                  <span className="text-slate-300">·</span>
                  <span>{examOverviewStats.total.toLocaleString("en-IN")} PYQs</span>
                  <span className="text-slate-300">·</span>
                  <span className={examOverviewStats.pending === 0 ? "font-bold text-[#176b3c]" : "font-bold text-amber-700"}>
                    {examOverviewStats.pct}% Complete
                  </span>
                  {examOverviewStats.pending > 0 ? (
                    <button
                      type="button"
                      onClick={() => {
                        setExamFilter("ALL");
                        setYearFilter("ALL");
                        setPaperFilter("ALL");
                        setSubjectFilter("ALL");
                        setAuditFilter("MISSING_EXP");
                      }}
                      className="inline-flex items-center gap-1 border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-800 transition hover:bg-amber-500 hover:text-white"
                    >
                      <span>{examOverviewStats.pending.toLocaleString("en-IN")} Pending Audit →</span>
                    </button>
                  ) : (
                    <span className="border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-extrabold text-[#176b3c]">
                      100% Audited
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1">
                  {(
                    [
                      ["count", "Most Qs"],
                      ["pending", "Pending First"],
                      ["alpha", "A–Z"],
                    ] as const
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setExamSort(key)}
                      className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                        examSort === key
                          ? "bg-[#176b3c] text-white"
                          : "border border-[#dce8dd] bg-[#f8fbf8] text-slate-600 hover:border-[#176b3c] hover:text-[#176b3c]"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 3x3 Pro Exam Grid */}
              <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {sortedExamGroups.map((eg) => {
                  const pending = Math.max(0, eg.total - eg.complete);
                  const isFull = eg.total > 0 && pending === 0;
                  const pct = eg.total ? (isFull ? 100 : Math.min(99, Math.floor((eg.complete / eg.total) * 100))) : 0;
                  return (
                    <div
                      key={eg.exam}
                      data-admin-static-card="true"
                      className="flex flex-col justify-between rounded-2xl border border-[#dce8dd] bg-white p-4 transition hover:border-[#176b3c]/50"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h2 className="text-base font-black text-[#193326]">{eg.exam}</h2>
                            <p className="mt-0.5 text-[11px] font-medium text-slate-500">
                              {eg.years.length} {eg.years.length === 1 ? "year" : "years"} · {eg.paperCount}{" "}
                              {eg.paperCount === 1 ? "paper" : "papers"}
                            </p>
                          </div>
                          <span className="border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-extrabold text-[#176b3c]">
                            {eg.total.toLocaleString("en-IN")} Qs
                          </span>
                        </div>

                        <div className="mt-3">
                          <div className="mb-1 flex items-center justify-between text-[10px] font-bold text-slate-500">
                            <span>Explanation Coverage</span>
                            <span className={isFull ? "text-[#176b3c]" : "text-amber-700"}>{pct}%</span>
                          </div>
                          <div className="h-1.5 w-full overflow-hidden bg-slate-100">
                            <div
                              className={`h-full rounded-full ${isFull ? "bg-[#176b3c]" : "bg-amber-500"}`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>

                        <div className="mt-3.5 flex flex-wrap gap-1.5">
                          {eg.years.map((yg) => {
                            const yrFull = yg.total > 0 && yg.complete === yg.total;
                            return (
                              <button
                                key={yg.year}
                                type="button"
                                onClick={() => {
                                  setExamFilter(eg.exam);
                                  setYearFilter(yg.year);
                                  setPaperFilter("ALL");
                                  setSubjectFilter("ALL");
                                }}
                                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-bold transition ${
                                  yrFull
                                    ? "border-emerald-200 bg-[#f3faf5] text-[#176b3c] hover:bg-[#176b3c] hover:text-white"
                                    : "border-amber-200 bg-amber-50/70 text-amber-900 hover:bg-amber-500 hover:text-white"
                                }`}
                              >
                                <span>{yg.year}</span>
                                <span className="opacity-75">({yg.total})</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                        <span className="text-[11px] font-semibold text-slate-500">
                          {eg.complete.toLocaleString("en-IN")}/{eg.total.toLocaleString("en-IN")} complete
                        </span>
                        <div className="flex items-center gap-1.5">
                          {pending > 0 && (
                            <button
                              type="button"
                              onClick={() => {
                                setExamFilter(eg.exam);
                                setYearFilter("ALL");
                                setPaperFilter("ALL");
                                setSubjectFilter("ALL");
                                setAuditFilter("MISSING_EXP");
                              }}
                              className="rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1.5 text-xs font-bold text-amber-800 transition hover:bg-amber-500 hover:text-white"
                            >
                              Fix {pending} Pending
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => {
                              setExamFilter(eg.exam);
                              setYearFilter("ALL");
                              setPaperFilter("ALL");
                              setSubjectFilter("ALL");
                            }}
                            className="rounded-lg bg-[#176b3c] px-3 py-1.5 text-xs font-bold text-white transition hover:bg-[#135731]"
                          >
                            View All Years →
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <>
          {/* Separate Question Bank List Card */}
          <div data-admin-static-card="true" className="space-y-4 rounded-2xl border border-[#dce8dd] bg-white p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <span>
              Showing <strong className="text-slate-800">{paginatedRecords.length}</strong> of{" "}
              <strong className="text-slate-800">{filteredRecords.length}</strong> matching questions
            </span>
            <span>
              Page <strong className="text-slate-800">{page}</strong> of{" "}
              <strong className="text-slate-800">{totalPages}</strong>
            </span>
          </div>

          {loading ? (
            <div className="py-12 text-center text-sm text-slate-500">Loading complete PYQ bank...</div>
          ) : paginatedRecords.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 py-10 text-center text-sm text-slate-500">
              No questions matched your current filter. Try clearing filters or searching another keyword.
            </div>
          ) : (
            <div className="divide-y divide-slate-200 bg-white">
              {paginatedRecords.map((rec) => {
                const m = rec.metadata || {};
                const ansIdx = typeof m.answerIndex === "number" ? m.answerIndex : 0;
                const ansLetter = String.fromCharCode(65 + ansIdx);
                const ansText = Array.isArray(m.options) ? m.options[ansIdx] : "";
                const hasAll4Exp =
                  Array.isArray(m.optionExplanations) &&
                  m.optionExplanations.length === 4 &&
                  m.optionExplanations.every((x) => String(x || "").trim().length > 0);

                return (
                  <div
                    key={rec.id}
                    className="pyq-fast-card flex flex-col justify-between gap-4 py-5 sm:flex-row sm:items-start"
                  >
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                        <span className="rounded bg-emerald-100 px-2 py-0.5 text-emerald-900">
                          {m.examName || "PYQ"} • {m.year || "—"} • {m.paper || "—"}
                        </span>
                        <span className="rounded bg-slate-100 px-2 py-0.5 text-slate-700">
                          {m.subject || "General"} · {m.topic || "Core"}
                        </span>
                        {m.question_or && (
                          <span className="rounded bg-indigo-100 px-2 py-0.5 text-indigo-800">Bilingual EN+OR</span>
                        )}
                        <span
                          className={`rounded px-2 py-0.5 ${
                            hasAll4Exp ? "bg-teal-50 text-teal-800" : "bg-amber-100 text-amber-900"
                          }`}
                        >
                          {hasAll4Exp ? "4/4 Option Explanations" : "Needs Option Explanations"}
                        </span>
                        <span className="font-mono text-[10px] font-normal text-slate-400">{rec.id}</span>
                      </div>

                      <p className="whitespace-pre-line text-sm font-semibold text-slate-900 line-clamp-3">
                        {m.question || rec.title}
                      </p>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
                        <span>
                          <strong className="text-emerald-700">Key ({ansLetter}):</strong> {ansText}
                        </span>
                        {m.explanation && (
                          <span className="max-w-xl truncate text-slate-500">
                            <strong>Exp:</strong> {m.explanation}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      {(() => {
                        const hasMain = Boolean(String(m.explanation || "").trim());
                        const hasAllOpts =
                          Array.isArray(m.optionExplanations) &&
                          m.optionExplanations.length === 4 &&
                          m.optionExplanations.every((x) => String(x || "").trim().length > 0);
                        const needsAiFix = !(hasMain && hasAllOpts);
                        return (
                          <button
                            type="button"
                            onClick={() => setAiFixRecord(rec)}
                            className={
                              needsAiFix
                                ? "inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1.5 text-xs font-extrabold text-amber-900 transition hover:bg-amber-500 hover:text-white"
                                : "inline-flex items-center gap-1.5 rounded-lg border border-[#cfe0d2] bg-[#f8fbf8] px-2.5 py-1.5 text-xs font-bold text-[#176b3c] transition hover:bg-[#edf7f0]"
                            }
                          >
                            <img
                            src="/logo-rounded.png"
                            alt=""
                            width={18} height={18}
                            className="h-[18px] w-[18px] shrink-0 rounded-sm object-contain"
                          />
                            <span>{needsAiFix ? "Fix by Sarjom AI" : "Sarjom AI"}</span>
                          </button>
                        );
                      })()}
                      <button
                        type="button"
                        onClick={() => startEdit(rec)}
                        className="rounded-lg border border-emerald-300 bg-emerald-50 px-3.5 py-1.5 text-xs font-bold text-emerald-900 transition hover:bg-emerald-100"
                      >
                        Edit Full Question
                      </button>
                      <button
                        type="button"
                        onClick={() => duplicateToNew(rec)}
                        title="Clone as a new question"
                        className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                      >
                        Clone
                      </button>
                      <button
                          type="button"
                          onClick={() => void handleDelete(rec.id)}
                          className="rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100"
                        >
                          Delete
                        </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {totalPages > 1 && (
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="rounded-lg border border-slate-300 px-3.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
              >
                ← Previous 25
              </button>

              <div className="flex flex-wrap items-center gap-1">
                {Array.from({ length: Math.min(10, totalPages) }, (_, idx) => {
                  let pageNum = idx + 1;
                  if (totalPages > 10 && page > 5) {
                    pageNum = Math.min(totalPages - 9 + idx, page - 4 + idx);
                  }
                  return (
                    <button
                      key={pageNum}
                      type="button"
                      onClick={() => setPage(pageNum)}
                      className={`h-8 min-w-[2rem] rounded-lg px-2 text-xs font-bold ${
                        page === pageNum
                          ? "bg-[#176b3c] text-white"
                          : "border border-slate-200 text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="rounded-lg border border-slate-300 px-3.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
              >
                Next 25 →
              </button>
            </div>
          )}
        </div>
            </>
          )}
        </div>
      )}

      {/* TAB 2: PRO-ADVANCE FULL QUESTION EDITOR + HIGH-CONTRAST LIVE PREVIEW */}
      {activeTab === "single" && (
        <div className="grid gap-6 lg:grid-cols-12">
          <form
            onSubmit={handleSingleSave}
            data-admin-static-card="true" className={`space-y-5 rounded-2xl border border-[#dce8dd] bg-white p-5 sm:p-6 ${
              showLivePreview ? "lg:col-span-7" : "lg:col-span-12"
            }`}
          >
            {/* Top Status & Quick Navigation Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                {form.id ? (
                  <>
                    <span className="rounded bg-amber-100 px-2 py-0.5 font-bold text-amber-900">
                      EDITING PYQ
                    </span>
                    <span className="font-mono font-semibold text-slate-700">{form.id}</span>
                  </>
                ) : (
                  <span className="rounded bg-emerald-100 px-2 py-0.5 font-bold text-emerald-900">
                    NEW PYQ DRAFT
                  </span>
                )}

                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    qualityStatus.score === 100
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-amber-100 text-amber-800"
                  }`}
                >
                  Quality: {qualityStatus.score}%
                </span>

                {isDirty && (
                  <span className="bg-rose-100 px-2.5 py-0.5 text-[11px] font-bold text-rose-700">
                    ● Unsaved Changes
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {form.id && currentEditIndex > 0 && (
                  <button
                    type="button"
                    onClick={() => startEdit(filteredRecords[currentEditIndex - 1])}
                    className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 font-bold text-slate-700 hover:bg-slate-100"
                  >
                    ← Prev
                  </button>
                )}
                {form.id && currentEditIndex >= 0 && currentEditIndex < filteredRecords.length - 1 && (
                  <button
                    type="button"
                    onClick={() => startEdit(filteredRecords[currentEditIndex + 1])}
                    className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 font-bold text-slate-700 hover:bg-slate-100"
                  >
                    Next →
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setShowBilingualFields((v) => !v)}
                  className={`rounded-lg border px-2.5 py-1 font-bold ${
                    showBilingualFields
                      ? "border-indigo-300 bg-indigo-50 text-indigo-800"
                      : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {showBilingualFields ? "Hide Odia" : "+ Bilingual Odia"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowLivePreview((v) => !v)}
                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 font-bold text-slate-700 hover:bg-slate-100"
                >
                  {showLivePreview ? "Hide Preview" : "Live Preview"}
                </button>
              </div>
            </div>

            {/* Clean 2-Row Metadata Grid (No Truncated Text!) */}
            <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/50 p-3.5">
              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="block truncate text-center text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Exam Name
                  </label>
                  <input
                    type="text"
                    list="exam-suggestions"
                    value={form.examName}
                    onChange={(e) => { setForm({ ...form, examName: e.target.value }); setLockedMetaFields((p) => ({ ...p, examName: true })); }}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900"
                    placeholder="OPSC ASO"
                    required
                  />
                  <datalist id="exam-suggestions">
                    {filterOptions.exams.map((ex) => (
                      <option key={ex} value={ex} />
                    ))}
                  </datalist>
                </div>

                <div>
                  <label className="block truncate text-center text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Exam Year
                  </label>
                  <input
                    type="text"
                    value={form.year}
                    onChange={(e) => { setForm({ ...form, year: e.target.value }); setLockedMetaFields((p) => ({ ...p, year: true })); }}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900"
                    placeholder="2022"
                    required
                  />
                </div>

                <div>
                  <label className="block truncate text-center text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Paper / Shift
                  </label>
                  <input
                    type="text"
                    value={form.paper}
                    onChange={(e) => { setForm({ ...form, paper: e.target.value }); setLockedMetaFields((p) => ({ ...p, paper: true })); }}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900"
                    placeholder="Paper 1"
                    required
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block truncate text-center text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Subject
                  </label>
                  <input
                    type="text"
                    list="subject-suggestions"
                    value={form.subject}
                    onChange={(e) => { setForm({ ...form, subject: e.target.value }); setLockedMetaFields((p) => ({ ...p, subject: true })); }}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 min-w-0 truncate"
                    placeholder="General Awareness"
                    required
                  />
                  <datalist id="subject-suggestions">
                      {Array.from(new Set([...PYQ_SUBJECTS, ...records.map((r: any) => String(r.metadata?.subject || r.subject || "")).filter(Boolean)])).map((sb) => (
                        <option key={sb} value={sb} />
                      ))}
                    </datalist>
                </div>

                <div>
                  <label className="block truncate text-center text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Topic / Chapter
                  </label>
                  <input
                    type="text"
                    list="topic-suggestions"
                    value={form.topic}
                    onChange={(e) => { setForm({ ...form, topic: e.target.value }); setLockedMetaFields((p) => ({ ...p, topic: true })); }}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900"
                    placeholder="Indian Economy & Current Affairs"
                    required
                  />
                  <datalist id="topic-suggestions">
                      {Array.from(new Set([...getTopicsForSubject(form.subject), ...records.filter((r: any) => !form.subject || (r.metadata?.subject || r.subject) === form.subject).map((r: any) => String(r.metadata?.topic || r.topic || "")).filter(Boolean)])).map((tp) => (
                        <option key={tp} value={tp} />
                      ))}
                    </datalist>
                </div>
                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                    Sub-topic
                  </label>
                  <input
                    type="text"
                    list="subtopic-suggestions"
                    value={form.subtopic}
                    onChange={(e) => setForm({ ...form, subtopic: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900"
                    placeholder="Select or type sub-topic"
                  />
                  <datalist id="subtopic-suggestions">
                    {Array.from(new Set([...getSubtopicsForTopic(form.subject, form.topic), ...records.filter((r: any) => (!form.topic || (r.metadata?.topic || r.topic) === form.topic)).map((r: any) => String(r.metadata?.subtopic || "")).filter(Boolean)])).map((st) => (
                      <option key={st} value={st} />
                    ))}
                  </datalist>
                </div>
              </div>
            </div>

            {/* Question Statement */}
            <div>
              <div className="flex items-center justify-between">
                <label className="block text-xs font-bold text-slate-700">
                  Question Statement (Supports Multi-Line Passage + Question)
                </label>
                <span className="text-[11px] text-slate-400">{form.question.length} chars</span>
              </div>
              <textarea
                rows={4}
                value={form.question}
                onChange={(e) => setForm({ ...form, question: e.target.value })}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm leading-relaxed text-slate-900 focus:border-[#176b3c] focus:outline-none"
                placeholder="Enter complete question text (or passage followed by Question: ...)..."
                required
              />
            </div>

            {showBilingualFields && (
              <div className="rounded-xl border border-indigo-200 bg-indigo-50/40 p-3.5">
                <label className="block text-xs font-bold text-indigo-900">
                  Odia Question Translation (Optional — Bilingual Mode)
                </label>
                <textarea
                  rows={3}
                  value={form.question_or}
                  onChange={(e) => setForm({ ...form, question_or: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-indigo-200 bg-white px-3 py-2 text-sm text-slate-900"
                  placeholder="ଓଡ଼ିଆ ପ୍ରଶ୍ନ ଲେଖନ୍ତୁ..."
                />
              </div>
            )}

            {/* Verified Main Explanation */}
            <div>
              <label className="block text-xs font-bold text-slate-700">
                Verified Main Explanation (Shown in Solution Card)
              </label>
              <textarea
                rows={3}
                value={form.explanation}
                onChange={(e) => setForm({ ...form, explanation: e.target.value })}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm leading-relaxed text-slate-900 focus:border-[#176b3c] focus:outline-none"
                placeholder="Explain the exact rule, formula, or historical/constitutional fact..."
              />
            </div>

            {/* All 4 Options + Individual Option Distractor Explanations + Reorder Arrows */}
            <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Options (A–D) &amp; Individual Option Explanations
                </p>
                <button
                  type="button"
                  onClick={autoFillOptionExplanations}
                  className="rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800 hover:bg-emerald-100"
                >
                  Auto-Fill Missing Option Reasons
                </button>
              </div>

              {[0, 1, 2, 3].map((idx) => {
                const letter = String.fromCharCode(65 + idx);
                const isCorrect = form.answerIndex === idx;
                return (
                  <div
                    key={letter}
                    className={`space-y-2 rounded-xl border p-3.5 transition ${
                      isCorrect
                        ? "border-emerald-500 bg-emerald-50/70 shadow-2xs"
                        : "border-slate-200 bg-white"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <label className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 text-xs font-bold text-slate-800">
                        <input
                          type="radio"
                          name="correctOption"
                          checked={isCorrect}
                          onChange={() => setForm({ ...form, answerIndex: idx })}
                          className="accent-[#176b3c]"
                        />
                        <span>
                          Option {letter} {isCorrect ? "✓ (Official Key)" : ""}
                        </span>
                      </label>
                      <input
                        type="text"
                        value={form.options[idx]}
                        onChange={(e) => {
                          const nextOpts = [...form.options];
                          nextOpts[idx] = e.target.value;
                          setForm({ ...form, options: nextOpts });
                        }}
                        className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-900"
                        placeholder={`Enter Option ${letter} text...`}
                        required
                      />
                      <div className="flex shrink-0 items-center gap-1">
                        {idx > 0 && (
                          <button
                            type="button"
                            onClick={() => swapOptions(idx, idx - 1)}
                            title="Move option up"
                            className="rounded border border-slate-200 bg-slate-50 px-1.5 py-1 text-[11px] font-bold text-slate-600 hover:bg-slate-200"
                          >
                            ↑
                          </button>
                        )}
                        {idx < 3 && (
                          <button
                            type="button"
                            onClick={() => swapOptions(idx, idx + 1)}
                            title="Move option down"
                            className="rounded border border-slate-200 bg-slate-50 px-1.5 py-1 text-[11px] font-bold text-slate-600 hover:bg-slate-200"
                          >
                            ↓
                          </button>
                        )}
                      </div>
                    </div>

                    {showBilingualFields && (
                      <input
                        type="text"
                        value={form.options_or[idx]}
                        onChange={(e) => {
                          const nextOr = [...form.options_or];
                          nextOr[idx] = e.target.value;
                          setForm({ ...form, options_or: nextOr });
                        }}
                        className="w-full rounded-lg border border-indigo-200 bg-indigo-50/30 px-3 py-1.5 text-xs text-slate-900"
                        placeholder={`ଓଡ଼ିଆ ବିକଳ୍ପ ${letter} (Optional)...`}
                      />
                    )}

                    <textarea
                      rows={2}
                      value={form.optionExplanations[idx]}
                      onChange={(e) => {
                        const nextExp = [...form.optionExplanations];
                        nextExp[idx] = e.target.value;
                        setForm({ ...form, optionExplanations: nextExp });
                      }}
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs leading-relaxed text-slate-800 focus:border-[#176b3c] focus:bg-white focus:outline-none"
                      placeholder={
                        isCorrect
                          ? `Why Option ${letter} is correct...`
                          : `Specific factual/grammatical reason why Option ${letter} is incorrect...`
                      }
                    />
                  </div>
                );
              })}
            </div>

            {/* Action Footer Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab("manage")}
                  className="rounded-xl border border-slate-300 px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
                >
                  ← Back to Bank
                </button>
                {isDirty && (
                  <button
                    type="button"
                    onClick={() => setForm(JSON.parse(originalSnapshot))}
                    className="rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-bold text-amber-900 hover:bg-amber-100"
                  >
                    Reset Changes
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="submit"
                  disabled={saving}
                  title="Shortcut: Ctrl + S"
                  className="rounded-xl border border-[#176b3c] bg-white px-4 py-2 text-xs font-bold text-[#176b3c] transition hover:bg-[#f0f7f1] disabled:opacity-50"
                >
                  {saving ? "Syncing..." : form.id ? "Save Live (Ctrl+S)" : "Save & Publish"}
                </button>

                {form.id && currentEditIndex >= 0 && currentEditIndex < filteredRecords.length - 1 && (
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => void saveQuestion(true)}
                    className="rounded-xl bg-teal-700 px-5 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-teal-800 disabled:opacity-50"
                  >
                    {saving ? "Saving..." : "Save & Next Question →"}
                  </button>
                )}
              </div>
            </div>
          </form>

          {/* HIGH-CONTRAST LIVE STUDENT SOLUTION PREVIEW PANEL (LIGHT + DARK TOGGLE) */}
          {showLivePreview && (
            <div className="lg:col-span-5">
              <div
                data-admin-static-card="true" className={`sticky top-6 space-y-4 rounded-2xl border p-5 shadow-md transition ${
                  previewTheme === "dark"
                    ? "border-slate-800 bg-[#0d131f] text-slate-100"
                    : "border-[#dce8dd] bg-white text-slate-900"
                }`}
              >
                {/* Preview Top Controls */}
                <div
                  className={`flex flex-wrap items-center justify-between gap-2 border-b pb-3 ${
                    previewTheme === "dark" ? "border-slate-800" : "border-slate-200"
                  }`}
                >
                  <span
                    className={`text-[11px] font-extrabold uppercase tracking-wider ${
                      previewTheme === "dark" ? "text-emerald-400" : "text-[#176b3c]"
                    }`}
                  >
                    Live Student Preview
                  </span>

                  <div className="flex items-center gap-1.5">
                    {(form.question_or.trim() || form.options_or.some((o) => o.trim())) && (
                      <button
                        type="button"
                        onClick={() => setPreviewLang((l) => (l === "en" ? "or" : "en"))}
                        className={`rounded-md border px-2 py-0.5 text-[10px] font-bold ${
                          previewTheme === "dark"
                            ? "border-indigo-500/40 bg-indigo-950/60 text-indigo-300"
                            : "border-indigo-200 bg-indigo-50 text-indigo-800"
                        }`}
                      >
                        {previewLang === "en" ? "EN → ଓଡ଼ିଆ" : "ଓଡ଼ିଆ → EN"}
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => setPreviewTheme((t) => (t === "light" ? "dark" : "light"))}
                      className={`rounded-md border px-2 py-0.5 text-[10px] font-bold ${
                        previewTheme === "dark"
                          ? "border-slate-700 bg-slate-800 text-slate-200"
                          : "border-slate-300 bg-slate-100 text-slate-700"
                      }`}
                    >
                      {previewTheme === "light" ? "☀ Light View" : "☾ Dark View"}
                    </button>
                  </div>
                </div>

                {/* Exam / Subject Tag */}
                <div className="mt-1 flex flex-wrap items-center justify-center gap-2">
    <button type="button" onClick={() => {  const parsed = parseRawExamText(rawExamText, form);  if (parsed.length > 0) setBulkJson(JSON.stringify(parsed, null, 2));}} className="rounded-lg bg-[#176b3c] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-[#125630] whitespace-nowrap">Convert to JSON</button>
  <button
                    type="button"
                    onClick={() => {
                      const parsed = parseRawExamText(rawExamText, {
                        examName: form.examName,
                        year: form.year,
                        paper: form.paper,
                        subject: form.subject,
                        topic: form.topic,
                      });
                      if (parsed.length === 0) {
                        setBanner({
                          type: "err",
                          text: "Could not detect questions. Format: 1. Question (A) Opt1 (B) Opt2 (C) Opt3 (D) Opt4 Ans: C",
                        });
                      } else {
                        setBulkJson(JSON.stringify(parsed, null, 2));
                        setBanner({
                          type: "ok",
                          text: `Converted ${parsed.length} raw questions into structured JSON with 4 option explanations!`,
                        });
                      }
                    }}
                    className="rounded-lg border border-teal-300 bg-teal-50 px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap text-teal-900 transition hover:bg-teal-100"
                  >
                    Convert to JSON
                  </button>
    <button
                    type="button"
                    onClick={() => {
                      try {
                        setBulkJson(JSON.stringify(JSON.parse(bulkJson), null, 2));
                        setBanner({ type: "ok", text: "Formatted JSON." });
                      } catch {
                        setBanner({ type: "err", text: "Invalid JSON to format." });
                      }
                    }}
                    className="rounded-lg border border-[#cfe0d5] bg-white px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap text-[#193326] hover:bg-[#f2f8f4]"
                  >
                    Format JSON
                  </button>
    <button type="button" onClick={() => { setRawExamText(""); setBulkJson(""); }} className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-[#5d7368] hover:text-[#193326] whitespace-nowrap">Clear</button>
  </div>
</div>
</div>
          )}
        </div>
      )}

      {/* TAB 3: BULK JSON IMPORT */}
      {activeTab === "bulk" && (
        <div data-admin-static-card="true" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-5 items-start w-full">
            {/* Card 1: Smart Paste Text / JSON */}
            <div className="relative min-w-0 h-fit flex flex-col space-y-2.5 rounded-2xl border border-[#dce8dd] bg-white p-4 sm:p-5">
              {banner && (
                <div
                  data-bulk-center-notice="true"
                  className="absolute inset-0 z-30 flex items-center justify-center rounded-2xl bg-white/70 p-4 backdrop-blur-[2px]"
                >
                  <div
                    role={banner.type === "ok" ? "status" : "alert"}
                    className={`flex max-w-md items-center justify-between gap-3 rounded-xl border px-5 py-3.5 text-sm font-semibold shadow-xl ${
                      banner.type === "ok"
                        ? "border-emerald-300 bg-emerald-50 text-emerald-900"
                        : "border-rose-300 bg-rose-50 text-rose-900"
                    }`}
                  >
                    <span>{banner.text}</span>
                    <button
                      type="button"
                      onClick={() => setBanner(null)}
                      aria-label="Close notice"
                      className="shrink-0 rounded-lg px-2 py-0.5 text-sm font-bold opacity-70 transition hover:bg-black/5 hover:opacity-100"
                    >
                      ×
                    </button>
                  </div>
                </div>
              )}
              <div className="space-y-3">
                <div className="relative flex flex-col items-center text-center gap-1.5">
  <div>
    <p className="text-sm font-bold text-[#193326]">Paste Text / JSON</p>
    </div>
  <div className="mt-1"></div>
</div>
                <div className="grid grid-cols-2 gap-2 xl:grid-cols-4">
                  <input
                    list="exam-suggestions"
                    value={form.examName}
                    onChange={(e) => { setForm({ ...form, examName: e.target.value }); setLockedMetaFields((p) => ({ ...p, examName: true })); }}
                    placeholder="Target Exam (e.g. OPSC ASO)"
                    className="min-w-0 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800 outline-none focus:border-[#176b3c]"
                  />
                  <input
                    value={form.year}
                    onChange={(e) => { setForm({ ...form, year: e.target.value }); setLockedMetaFields((p) => ({ ...p, year: true })); }}
                    placeholder="Year (e.g. 2022)"
                    className="min-w-0 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800 outline-none focus:border-[#176b3c]"
                  />
                  <input
                    value={form.paper}
                    onChange={(e) => { setForm({ ...form, paper: e.target.value }); setLockedMetaFields((p) => ({ ...p, paper: true })); }}
                    placeholder="Paper (e.g. Paper 1)"
                    className="min-w-0 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800 outline-none focus:border-[#176b3c]"
                  />
                  <input
                    list="subject-suggestions"
                    value={form.subject}
                    onChange={(e) => { setForm({ ...form, subject: e.target.value }); setLockedMetaFields((p) => ({ ...p, subject: true })); }}
                    placeholder="Subject (e.g. General Studies)"
                    className="min-w-0 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800 outline-none focus:border-[#176b3c]"
                  />
                </div>
                <textarea
                  rows={5}
                  value={rawExamText}
                  onChange={(e) => setRawExamText(e.target.value)}
                  onPaste={(e) => {
                    const raw = e.clipboardData.getData("text");
                    const trimmed = raw.trim();
                    if (trimmed.startsWith("[") || trimmed.startsWith("{")) {
                      try {
                        const parsedJson = JSON.parse(trimmed);
                        e.preventDefault();
                        const arr = Array.isArray(parsedJson) ? parsedJson : [parsedJson];
                        setBulkJson(JSON.stringify(arr, null, 2));
                        setBanner({ type: "ok", text: `Loaded ${arr.length} JSON questions into review.` });
                        return;
                      } catch {}
                    }
                    const converted = parseRawExamText(raw, {
                      examName: form.examName,
                      year: form.year,
                      paper: form.paper,
                      subject: form.subject,
                      topic: form.topic,
                    });
                    if (converted.length > 0) {
                      setBulkJson(JSON.stringify(converted, null, 2));
                      const inferred = inferMetaFromText(raw);
                      const firstItem = converted[0] || {};
                      setForm((prev) => mergeSmartForm(prev, { ...inferred, ...firstItem }, lockedMetaFields));
                      setBanner({ type: "ok", text: `Auto-converted ${converted.length} pasted questions & synced metadata.` });
                    }
                  }}
                  className="w-full rounded-xl border border-slate-300 bg-white p-3 text-xs text-slate-800 outline-none focus:border-[#176b3c]"
                  placeholder={"1. Which article deals with Supreme Court original jurisdiction?\n(A) Article 124 (B) Article 131 (C) Article 136 (D) Article 143\nAns: B\nExp: Article 131 grants original jurisdiction in federal disputes."}
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const parsed = parseRawExamText(rawExamText, {
                        examName: form.examName,
                        year: form.year,
                        paper: form.paper,
                        subject: form.subject,
                        topic: form.topic,
                      });
                      if (parsed.length === 0) {
                        setBanner({
                          type: "err",
                          text: "Could not detect questions. Format: 1. Question (A) Opt1 (B) Opt2 (C) Opt3 (D) Opt4 Ans: C",
                        });
                      } else {
                        setBulkJson(JSON.stringify(parsed, null, 2));
                        setBanner({
                          type: "ok",
                          text: `Converted ${parsed.length} raw questions into structured JSON with 4 option explanations!`,
                        });
                      }
                    }}
                    className="rounded-lg bg-[#176b3c] px-3 py-1 font-semibold text-white hover:bg-[#125630]"
                  >
                    Convert to JSON
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      try {
                        setBulkJson(JSON.stringify(JSON.parse(bulkJson), null, 2));
                        setBanner({ type: "ok", text: "Formatted JSON." });
                      } catch {
                        setBanner({ type: "err", text: "Invalid JSON to format." });
                      }
                    }}
                    className="rounded-lg border border-[#cfe0d5] bg-white px-2.5 py-1 font-semibold text-[#193326] hover:bg-[#f2f8f4]"
                  >
                    Format JSON
                  </button>
                  <button
                    type="button"
                    onClick={() => { setRawExamText(""); setBulkJson(""); }}
                    className="rounded-lg px-2 py-1 font-medium text-[#5d7368] hover:text-[#193326]"
                  >
                    Clear
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      const sample = [
                        {
                          examName: form.examName || "OPSC ASO",
                          year: form.year || "2022",
                          paper: form.paper || "Paper 1",
                          subject: form.subject || "General Awareness",
                          topic: form.topic || "Indian Polity",
                          question: "Exact question text",
                          options: ["Option A", "Option B", "Option C", "Option D"],
                          answerIndex: 0,
                          explanation: "Verified explanation (50+ chars) confirming the correct answer with key facts.",
                          optionExplanations: [
                            "Correct: Specific reason why Option A is right.",
                            "Incorrect: Specific factual/grammatical reason why Option B is wrong.",
                            "Incorrect: Specific factual/grammatical reason why Option C is wrong.",
                            "Incorrect: Specific factual/grammatical reason why Option D is wrong.",
                          ],
                        },
                      ];
                      const prompt = [
                        "Convert every MCQ from the attached PDF/image into a valid JSON array ONLY (no markdown fences, no extra text).",
                        "Use this exact object schema for each question:",
                        JSON.stringify(sample, null, 2),
                        "Rules: options must have exactly 4 strings; answerIndex must be 0, 1, 2, or 3; preserve exact numbers/dates; explanation must be verified and at least 50 characters; optionExplanations MUST have exactly 4 unique strings aligned with options [A, B, C, D] - put \"Correct: ...\" at answerIndex and a specific, fact-based \"Incorrect: ...\" explanation for EACH of the other 3 options (no generic/repeated fallback lines); do not include meta-text like \"wait,\", \"let's verify\", or \"according to the image\".",
                      ].join("\n\n");
                      try {
                        await navigator.clipboard.writeText(prompt);
                        setBanner({ type: "ok", text: "Copied JSON format prompt to clipboard." });
                      } catch {
                        setBanner({ type: "err", text: "Could not copy prompt automatically." });
                      }
                    }}
                    className="rounded-lg border border-[#cfe0d5] bg-[#f4faf6] px-2.5 py-1 font-semibold text-[#176b3c] hover:bg-[#e6f3ea]"
                  >
                    Copy JSON Prompt
                  </button>
                </div>
              </div>
            </div>

            {/* Card 2: PDF & Answer Key Extractor */}
            <div className="min-w-0 h-fit rounded-2xl border border-[#dce8dd] bg-[#fbfdfb] p-4 sm:p-5">
              <PyqPdfExtractorCard
                examName={form.examName}
                year={form.year}
                paper={form.paper}
                subject={form.subject}
                onQuestionsExtracted={(items) => {
                  setBulkJson(JSON.stringify(items, null, 2));
                  const first = Array.isArray(items) ? items[0] : null;
                  const fromText = inferMetaFromText(JSON.stringify(items?.slice?.(0, 2) || []));
                  setForm((prev) => mergeSmartForm(prev, { ...fromText, ...(first || {}) }, lockedMetaFields));
                }}
                onStatusBanner={(banner) => setBanner(banner)}
              />
            </div>
          </div>

          {/* Bottom Dock: Review & Publish */}
          <div className="space-y-2.5 rounded-2xl border border-[#dce8dd] bg-white p-4 sm:p-5">
            <div className="flex flex-col items-center justify-center gap-2 text-center">
  <p className="text-sm font-bold text-[#193326]">Review Questions (JSON)</p>
              {bulkJson.trim() && (() => {
                const st = parseBulkJsonStatus(bulkJson);
                return st.valid ? (
                  <span className="border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-[#176b3c]">
                    Valid JSON ({st.count} {st.count === 1 ? "question" : "questions"} ready)
                  </span>
                ) : (
                  <span className="border border-rose-200 bg-rose-50 px-2.5 py-0.5 text-xs font-bold text-rose-700">
                    Invalid JSON Array
                  </span>
                );
              })()}
            </div>
            <textarea
              rows={10}
              value={bulkJson}
              onChange={(e) => {
                const nextJson = e.target.value;
                setBulkJson(nextJson);
                try {
                  const parsed = JSON.parse(nextJson);
                  const first = Array.isArray(parsed) ? parsed[0] : parsed;
                  if (first && typeof first === "object") {
                    setForm((prev) => mergeSmartForm(prev, first, lockedMetaFields));
                  }
                } catch {}
              }}
              className="min-h-[240px] w-full rounded-xl border border-slate-200 bg-[#fbfdfb] p-3.5 font-mono text-xs leading-relaxed text-slate-800 outline-none focus:border-[#176b3c]"
              placeholder={`[\n  {\n    "examName": "OPSC ASO",\n    "year": "2022",\n    "paper": "Paper 1",\n    "subject": "General Awareness",\n    "topic": "Indian Polity",\n    "question": "Sample question text...",\n    "options": ["Opt A", "Opt B", "Opt C", "Opt D"],\n    "answerIndex": 1,\n    "explanation": "Verified explanation...",\n    "optionExplanations": [\n      "Incorrect: Why Option A is wrong...",\n      "Correct: Why Option B is right...",\n      "Incorrect: Why Option C is wrong...",\n      "Incorrect: Why Option D is wrong..."\n    ]\n  }\n]`}
            />
            <div className="flex justify-center">
              <button
                type="button"
                disabled={saving || !parseBulkJsonStatus(bulkJson).valid}
                onClick={handleBulkImport}
                className="rounded-lg bg-[#176b3c] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#125630] disabled:opacity-50"
              >
                {saving ? "Importing..." : "Import & Publish All"}
              </button>
            </div>
          </div>
        </div>
      )}
      {aiFixRecord && (() => {
        const isIncomplete = (r: SavedPyqRecord) => {
          const meta = r.metadata || {};
          const hasMain = Boolean(String(meta.explanation || "").trim());
          const hasAllOpts =
            Array.isArray(meta.optionExplanations) &&
            meta.optionExplanations.length === 4 &&
            meta.optionExplanations.every((x) => String(x || "").trim().length > 0);
          return !(hasMain && hasAllOpts);
        };
        const curIdx = filteredRecords.findIndex((r) => r.id === aiFixRecord.id);
        const pendingCandidates = [
          ...(curIdx >= 0 ? filteredRecords.slice(curIdx + 1) : []),
          ...(curIdx > 0 ? filteredRecords.slice(0, curIdx) : []),
        ].filter((r) => r.id !== aiFixRecord.id && isIncomplete(r));
        const nextPending = pendingCandidates[0] || null;

        return (
          <SarjomAiFixModal
            key={aiFixRecord.id}
            formData={recordToForm(aiFixRecord) as unknown as Record<string, unknown>}
            rawMetadata={(aiFixRecord.metadata || {}) as Record<string, unknown>}
            hasNextPending={Boolean(nextPending)}
            pendingRemaining={pendingCandidates.length + 1}
            onClose={() => setAiFixRecord(null)}
            onOpenFullEdit={() => {
              const target = aiFixRecord;
              setAiFixRecord(null);
              startEdit(target);
            }}
            onApproved={async (savedId, advanceNext) => {
              const updated = await loadRecords();
              if (advanceNext && nextPending) {
                const refreshed = updated.find((r) => r.id === nextPending.id) || nextPending;
                setAiFixRecord(refreshed);
                setBanner({
                  type: "ok",
                  text: `Saved "${savedId}". Next pending: ${refreshed.id}`,
                });
                return;
              }
              setAiFixRecord(null);
              setBanner({
                type: "ok",
                text: `Explanation approved & saved for "${savedId}".`,
              });
            }}
          />
        );
      })()}
      {batchAiOpen && (() => {
        const eligibleBatch = filteredRecords
          .filter((r) => {
            const meta = r.metadata || {};
            const hasMain = Boolean(String(meta.explanation || "").trim());
            const hasAllOpts =
              Array.isArray(meta.optionExplanations) &&
              meta.optionExplanations.length === 4 &&
              meta.optionExplanations.every((x) => String(x || "").trim().length > 0);
            const isFig =
              /\[\s*figure\s+required\s*\]/i.test(String(meta.question || r.title || "")) ||
              /visual\s+pending/i.test(String(meta.explanation || ""));
            return !(hasMain && hasAllOpts) && !isFig;
          })
          .slice(0, 5)
          .map((r) => ({
            id: r.id,
            formData: recordToForm(r) as unknown as Record<string, unknown>,
            rawMetadata: (r.metadata || {}) as Record<string, unknown>,
          }));

        if (eligibleBatch.length === 0) return null;
        return (
          <SarjomAiBatchModal
            entries={eligibleBatch}
            onClose={() => setBatchAiOpen(false)}
            onCompleted={async ({ savedCount }) => {
              setBatchAiOpen(false);
              await loadRecords();
              setBanner({
                type: "ok",
                text: `Batch approved: ${savedCount} explanations saved live.`,
              });
            }}
          />
        );
      })()}
    </div>
  );
}
