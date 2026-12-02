"use client";

import React, { useEffect, useMemo, useState } from "react";
import { parseRawExamText } from "@/lib/rawQuestionParser";

type SavedPyqRecord = {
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

const EMPTY_FORM = {
  id: "",
  examName: "OPSC ASO",
  year: "2022",
  paper: "Paper 1",
  subject: "General Awareness",
  topic: "Indian Polity",
  question: "",
  question_or: "",
  options: ["", "", "", ""],
  options_or: ["", "", "", ""],
  answerIndex: 0,
  explanation: "",
  optionExplanations: ["", "", "", ""],
};

const PAGE_SIZE = 25;

export default function PyqStudioClient() {
  const [activeTab, setActiveTab] = useState<"manage" | "single" | "bulk">("manage");
  const [form, setForm] = useState(EMPTY_FORM);
  const [showBilingualFields, setShowBilingualFields] = useState(false);
  const [showLivePreview, setShowLivePreview] = useState(true);
  const [bulkJson, setBulkJson] = useState("");
  const [rawExamText, setRawExamText] = useState("");
  const [records, setRecords] = useState<SavedPyqRecord[]>([]);

  // Pro-Advance Filter & Pagination State
  const [search, setSearch] = useState("");
  const [examFilter, setExamFilter] = useState("ALL");
  const [yearFilter, setYearFilter] = useState("ALL");
  const [paperFilter, setPaperFilter] = useState("ALL");
  const [subjectFilter, setSubjectFilter] = useState("ALL");
  const [auditFilter, setAuditFilter] = useState<"ALL" | "MISSING_EXP" | "EDITED_DB" | "BILINGUAL">("ALL");
  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [banner, setBanner] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  async function loadRecords() {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/pyqs", { cache: "no-store" });
      const data = await res.json();
      if (data.success && Array.isArray(data.records)) {
        setRecords(data.records);
        return data.records as SavedPyqRecord[];
      }
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
    return [];
  }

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
  }, []);

  // Reset pagination whenever filters change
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

  async function handleSingleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setBanner(null);

    try {
      const res = await fetch("/api/admin/pyqs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to save question.");
      }

      const wasEditing = Boolean(form.id);
      setBanner({
        type: "ok",
        text: wasEditing
          ? `Question "${form.id}" updated and synced live to student PYQ bank!`
          : "New question with all 4 option explanations published live!",
      });

      const savedId = (data.records?.[0]?.id as string) || form.id;
      const updatedRecords = await loadRecords();

      if (wasEditing) {
        // Keep user on Manage tab if they came from existing PYQ edit, or stay updated
        setForm(EMPTY_FORM);
        setShowBilingualFields(false);
        setActiveTab("manage");
        if (savedId && updatedRecords.length > 0) {
          setSearch(savedId);
        }
      } else {
        setForm({
          ...EMPTY_FORM,
          examName: form.examName,
          year: form.year,
          paper: form.paper,
          subject: form.subject,
          topic: form.topic,
        });
      }
    } catch (err) {
      setBanner({
        type: "err",
        text: err instanceof Error ? err.message : "Could not save question.",
      });
    } finally {
      setSaving(false);
    }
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

  function startEdit(rec: SavedPyqRecord) {
    const m = rec.metadata || {};
    const opts = Array.isArray(m.options) && m.options.length === 4 ? [...m.options] : ["", "", "", ""];
    const optsOr =
      Array.isArray(m.options_or) && m.options_or.length === 4 ? [...m.options_or] : ["", "", "", ""];
    const optExps =
      Array.isArray(m.optionExplanations) && m.optionExplanations.length === 4
        ? [...m.optionExplanations]
        : ["", "", "", ""];

    const hasOdia = Boolean(m.question_or || optsOr.some((x) => x.trim()));
    setShowBilingualFields(hasOdia);

    setForm({
      id: rec.id,
      examName: m.examName || "OPSC ASO",
      year: m.year || "2022",
      paper: m.paper || "Paper 1",
      subject: m.subject || "General Awareness",
      topic: m.topic || "General",
      question: m.question || rec.title || "",
      question_or: m.question_or || "",
      options: opts,
      options_or: optsOr,
      answerIndex: typeof m.answerIndex === "number" ? m.answerIndex : 0,
      explanation: m.explanation || "",
      optionExplanations: optExps,
    });
    setActiveTab("single");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function duplicateToNew(rec: SavedPyqRecord) {
    const m = rec.metadata || {};
    const opts = Array.isArray(m.options) && m.options.length === 4 ? [...m.options] : ["", "", "", ""];
    const optsOr =
      Array.isArray(m.options_or) && m.options_or.length === 4 ? [...m.options_or] : ["", "", "", ""];
    const optExps =
      Array.isArray(m.optionExplanations) && m.optionExplanations.length === 4
        ? [...m.optionExplanations]
        : ["", "", "", ""];

    setShowBilingualFields(Boolean(m.question_or || optsOr.some((x) => x.trim())));
    setForm({
      id: "",
      examName: m.examName || "OPSC ASO",
      year: m.year || "2022",
      paper: m.paper || "Paper 1",
      subject: m.subject || "General Awareness",
      topic: m.topic || "General",
      question: m.question || rec.title || "",
      question_or: m.question_or || "",
      options: opts,
      options_or: optsOr,
      answerIndex: typeof m.answerIndex === "number" ? m.answerIndex : 0,
      explanation: m.explanation || "",
      optionExplanations: optExps,
    });
    setActiveTab("single");
    setBanner({
      type: "ok",
      text: "Cloned question into a new draft. Modify and click 'Save & Publish Live' to add as a new item.",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete/Reset this question from live database?")) return;
    try {
      const res = await fetch(`/api/admin/pyqs?id=${encodeURIComponent(id)}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        await loadRecords();
        setBanner({ type: "ok", text: "Database record removed (catalog items revert to default if applicable)." });
      }
    } catch {
      setBanner({ type: "err", text: "Delete failed." });
    }
  }

  // Dynamic Filter Dropdown Options
  const filterOptions = useMemo(() => {
    const exams = new Set<string>();
    const years = new Set<string>();
    const papers = new Set<string>();
    const subjects = new Set<string>();

    records.forEach((r) => {
      const m = r.metadata || {};
      if (m.examName) exams.add(m.examName);
      if (m.year) years.add(m.year);
      if (m.paper) papers.add(m.paper);
      if (m.subject) subjects.add(m.subject);
    });

    return {
      exams: Array.from(exams).sort(),
      years: Array.from(years).sort((a, b) => b.localeCompare(a)),
      papers: Array.from(papers).sort(),
      subjects: Array.from(subjects).sort(),
    };
  }, [records]);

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

  const totalPages = Math.max(1, Math.ceil(filteredRecords.length / PAGE_SIZE));
  const paginatedRecords = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filteredRecords.slice(start, start + PAGE_SIZE);
  }, [filteredRecords, page]);

  // Previous/Next question navigation while editing an existing PYQ
  const currentEditIndex = useMemo(() => {
    if (!form.id) return -1;
    return filteredRecords.findIndex((r) => r.id === form.id);
  }, [form.id, filteredRecords]);

  return (
    <div className="space-y-6">
      {/* Top Studio Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.16em] text-[#16804a]">Smart Question Studio</p>
          <h1 className="mt-1 text-2xl font-black tracking-tight text-[#193326] sm:text-3xl">
            PYQ Management Studio
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Search, audit, edit any existing PYQ across all exams & years, or publish new bilingual questions with 4-option explanations.
          </p>
        </div>

        <div className="flex flex-wrap rounded-xl border border-[#dce8dd] bg-white p-1 shadow-xs">
          <button
            type="button"
            onClick={() => setActiveTab("manage")}
            className={`rounded-lg px-3.5 py-2 text-xs font-bold transition ${
              activeTab === "manage" ? "bg-[#176b3c] text-white shadow-xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Existing PYQ Bank ({records.length})
          </button>
          <button
            type="button"
            onClick={() => {
              if (!form.id) setForm(EMPTY_FORM);
              setActiveTab("single");
            }}
            className={`rounded-lg px-3.5 py-2 text-xs font-bold transition ${
              activeTab === "single" ? "bg-[#176b3c] text-white shadow-xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            {form.id ? "Editing Existing PYQ" : "+ Add New PYQ"}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("bulk")}
            className={`rounded-lg px-3.5 py-2 text-xs font-bold transition ${
              activeTab === "bulk" ? "bg-[#176b3c] text-white shadow-xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Bulk Paste JSON
          </button>
        </div>
      </div>

      {banner && (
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
      {activeTab === "manage" && (
        <div className="space-y-4 rounded-2xl border border-[#dce8dd] bg-white p-5 sm:p-6">
          {/* Multi-Faceted Filter Bar */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
            <div className="lg:col-span-2">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Search Question / ID / Option
              </label>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Type keyword, question text, or ID (e.g. opsc-aso-2019)..."
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#176b3c] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">Exam</label>
              <select
                value={examFilter}
                onChange={(e) => setExamFilter(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm"
              >
                <option value="ALL">All Exams ({records.length})</option>
                {filterOptions.exams.map((ex) => (
                  <option key={ex} value={ex}>
                    {ex}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">Year</label>
              <select
                value={yearFilter}
                onChange={(e) => setYearFilter(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm"
              >
                <option value="ALL">All Years</option>
                {filterOptions.years.map((yr) => (
                  <option key={yr} value={yr}>
                    {yr}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">Paper</label>
              <select
                value={paperFilter}
                onChange={(e) => setPaperFilter(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm"
              >
                <option value="ALL">All Papers</option>
                {filterOptions.papers.map((pp) => (
                  <option key={pp} value={pp}>
                    {pp}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">Subject</label>
              <select
                value={subjectFilter}
                onChange={(e) => setSubjectFilter(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm"
              >
                <option value="ALL">All Subjects</option>
                {filterOptions.subjects.map((sub) => (
                  <option key={sub} value={sub}>
                    {sub}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Quality Audit Pills + Refresh / Reset */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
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

          {/* Results Summary Bar */}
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
            <div className="divide-y divide-slate-200">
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
                    className="flex flex-col justify-between gap-4 py-4 transition hover:bg-slate-50/70 sm:flex-row sm:items-start"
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
                          <span className="truncate max-w-xl text-slate-500">
                            <strong>Exp:</strong> {m.explanation}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => startEdit(rec)}
                        className="rounded-lg bg-[#176b3c] px-3.5 py-1.5 text-xs font-bold text-white shadow-xs transition hover:bg-[#135731]"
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
                      {rec.source === "database" && (
                        <button
                          type="button"
                          onClick={() => void handleDelete(rec.id)}
                          className="rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100"
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Pagination Controls */}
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
      )}

      {/* TAB 2: FULL QUESTION EDITOR (EXISTING + NEW) WITH LIVE STUDENT PREVIEW */}
      {activeTab === "single" && (
        <div className="grid gap-6 lg:grid-cols-12">
          <form
            onSubmit={handleSingleSave}
            className={`space-y-5 rounded-2xl border border-[#dce8dd] bg-white p-5 sm:p-7 ${
              showLivePreview ? "lg:col-span-7" : "lg:col-span-12"
            }`}
          >
            {/* Active Edit Context Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                {form.id ? (
                  <>
                    <span className="rounded bg-amber-100 px-2 py-0.5 font-bold text-amber-900">
                      EDITING EXISTING PYQ
                    </span>
                    <span className="font-mono font-semibold text-slate-700">{form.id}</span>
                  </>
                ) : (
                  <span className="rounded bg-emerald-100 px-2 py-0.5 font-bold text-emerald-900">
                    CREATING NEW PYQ
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {form.id && currentEditIndex > 0 && (
                  <button
                    type="button"
                    onClick={() => startEdit(filteredRecords[currentEditIndex - 1])}
                    className="rounded border border-slate-300 bg-white px-2.5 py-1 font-bold text-slate-700 hover:bg-slate-100"
                  >
                    ← Prev Q
                  </button>
                )}
                {form.id && currentEditIndex >= 0 && currentEditIndex < filteredRecords.length - 1 && (
                  <button
                    type="button"
                    onClick={() => startEdit(filteredRecords[currentEditIndex + 1])}
                    className="rounded border border-slate-300 bg-white px-2.5 py-1 font-bold text-slate-700 hover:bg-slate-100"
                  >
                    Next Q →
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setShowBilingualFields((v) => !v)}
                  className={`rounded border px-2.5 py-1 font-bold ${
                    showBilingualFields
                      ? "border-indigo-300 bg-indigo-50 text-indigo-800"
                      : "border-slate-300 bg-white text-slate-700"
                  }`}
                >
                  {showBilingualFields ? "Hide Odia Fields" : "+ Bilingual Odia Fields"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowLivePreview((v) => !v)}
                  className="rounded border border-slate-300 bg-white px-2.5 py-1 font-bold text-slate-700 hover:bg-slate-100"
                >
                  {showLivePreview ? "Hide Preview" : "Show Live Preview"}
                </button>
                {form.id && (
                  <button
                    type="button"
                    onClick={() => {
                      setForm(EMPTY_FORM);
                      setShowBilingualFields(false);
                    }}
                    className="font-bold text-rose-700 underline hover:text-rose-900"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>
            </div>

            {/* Metadata Grid */}
            <div className="grid gap-3 sm:grid-cols-5">
              <div>
                <label className="block text-xs font-bold text-slate-700">Exam Name</label>
                <input
                  type="text"
                  value={form.examName}
                  onChange={(e) => setForm({ ...form, examName: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  placeholder="OPSC ASO"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700">Year</label>
                <input
                  type="text"
                  value={form.year}
                  onChange={(e) => setForm({ ...form, year: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  placeholder="2022"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700">Paper</label>
                <input
                  type="text"
                  value={form.paper}
                  onChange={(e) => setForm({ ...form, paper: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  placeholder="Paper 1"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700">Subject</label>
                <input
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  placeholder="General Awareness"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700">Topic</label>
                <input
                  type="text"
                  value={form.topic}
                  onChange={(e) => setForm({ ...form, topic: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  placeholder="Indian Polity"
                  required
                />
              </div>
            </div>

            {/* Question Statement (English + Optional Odia) */}
            <div>
              <label className="block text-xs font-bold text-slate-700">
                Question Statement (Supports Multi-Line Passage + Question)
              </label>
              <textarea
                rows={4}
                value={form.question}
                onChange={(e) => setForm({ ...form, question: e.target.value })}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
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
                  className="mt-1 w-full rounded-lg border border-indigo-200 bg-white px-3 py-2 text-sm"
                  placeholder="ଓଡ଼ିଆ ପ୍ରଶ୍ନ ଲେଖନ୍ତୁ..."
                />
              </div>
            )}

            {/* Main Verified Explanation */}
            <div>
              <label className="block text-xs font-bold text-slate-700">
                Verified Main Explanation (Displayed in Solution Card)
              </label>
              <textarea
                rows={3}
                value={form.explanation}
                onChange={(e) => setForm({ ...form, explanation: e.target.value })}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                placeholder="Explain the exact rule, formula, or historical/constitutional fact..."
              />
            </div>

            {/* All 4 Options + Option-by-Option Distractor Explanations */}
            <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Options (A–D) & Individual Option Explanations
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
                    className={`space-y-2 rounded-xl border p-3 ${
                      isCorrect ? "border-emerald-400 bg-emerald-50/60" : "border-slate-200 bg-white"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-slate-800">
                        <input
                          type="radio"
                          name="correctOption"
                          checked={isCorrect}
                          onChange={() => setForm({ ...form, answerIndex: idx })}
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
                        className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
                        placeholder={`Enter Option ${letter} text...`}
                        required
                      />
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
                        className="w-full rounded-lg border border-indigo-200 bg-indigo-50/30 px-3 py-1.5 text-xs text-slate-800"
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
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-700"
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

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="button"
                onClick={() => setActiveTab("manage")}
                className="rounded-xl border border-slate-300 px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
              >
                ← Back to Existing PYQ Bank
              </button>
              <button
                type="submit"
                disabled={saving}
                className="rounded-xl bg-[#176b3c] px-6 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#135731] disabled:opacity-50"
              >
                {saving
                  ? "Syncing Live..."
                  : form.id
                  ? "Save Changes & Publish Live"
                  : "Save & Publish New PYQ"}
              </button>
            </div>
          </form>

          {/* LIVE STUDENT SOLUTION PREVIEW PANEL */}
          {showLivePreview && (
            <div className="lg:col-span-5">
              <div className="sticky top-6 space-y-4 rounded-2xl border border-slate-800 bg-[#0d131f] p-5 text-slate-100 shadow-lg">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                    Live Student Solution Preview
                  </span>
                  <span className="rounded bg-slate-800 px-2 py-0.5 text-[11px] text-slate-300">
                    {form.examName} · {form.year} · {form.paper}
                  </span>
                </div>

                <div className="text-xs text-slate-400">
                  {form.subject} • <span className="text-slate-300">{form.topic}</span>
                </div>

                <div className="whitespace-pre-line text-sm font-semibold leading-relaxed text-white">
                  {form.question.trim() || "Your question preview will appear here as you type..."}
                </div>

                <div className="space-y-2">
                  {[0, 1, 2, 3].map((idx) => {
                    const letter = String.fromCharCode(65 + idx);
                    const isCorrect = form.answerIndex === idx;
                    return (
                      <div
                        key={letter}
                        className={`flex items-center justify-between rounded-lg border px-3 py-2 text-xs ${
                          isCorrect
                            ? "border-emerald-500/60 bg-emerald-950/50 text-emerald-200 font-semibold"
                            : "border-slate-800 bg-slate-900/60 text-slate-300"
                        }`}
                      >
                        <span>
                          {letter}. {form.options[idx]?.trim() || `Option ${letter}`}
                        </span>
                        {isCorrect && (
                          <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                            Official Key
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="rounded-xl border border-emerald-800/50 bg-emerald-950/30 p-3.5 text-xs">
                  <p className="font-bold text-emerald-400">Verified Explanation:</p>
                  <p className="mt-1 whitespace-pre-line leading-relaxed text-slate-200">
                    {form.explanation.trim() || "Add a verified explanation to preview it here."}
                  </p>
                </div>

                <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-900/80 p-3.5 text-xs">
                  <p className="font-bold uppercase tracking-wider text-slate-400">
                    WHY OTHER OPTIONS ARE INCORRECT (3)
                  </p>
                  {[0, 1, 2, 3]
                    .filter((idx) => idx !== form.answerIndex)
                    .map((idx) => {
                      const letter = String.fromCharCode(65 + idx);
                      return (
                        <div key={letter} className="border-t border-slate-800/80 pt-2">
                          <p className="font-bold text-slate-200">
                            Option {letter}: {form.options[idx]?.trim() || `Option ${letter}`}
                          </p>
                          <p className="mt-0.5 text-slate-400">
                            {form.optionExplanations[idx]?.trim() ||
                              "Enter specific distractor reasoning for this option."}
                          </p>
                        </div>
                      );
                    })}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: BULK JSON IMPORT */}
      {activeTab === "bulk" && (
        <div className="space-y-4 rounded-2xl border border-[#dce8dd] bg-white p-5 sm:p-7">
          <div className="space-y-3 rounded-xl border border-emerald-200 bg-emerald-50/40 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-bold text-[#193326]">Step 1: Paste Raw PDF / Exam Text (Auto-Convert to JSON)</p>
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
                className="rounded-lg bg-[#176b3c] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#135731]"
              >
                Auto-Parse Raw Text → JSON
              </button>
            </div>
            <textarea
              rows={6}
              value={rawExamText}
              onChange={(e) => setRawExamText(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white p-3 text-xs"
              placeholder={"1. Which article deals with Supreme Court original jurisdiction?\n(A) Article 124 (B) Article 131 (C) Article 136 (D) Article 143\nAns: B\nExp: Article 131 grants original jurisdiction in federal disputes."}
            />
          </div>
          <p className="text-sm font-bold text-[#193326]">Step 2: Review Structured JSON & Publish</p>
          <textarea
            rows={12}
            value={bulkJson}
            onChange={(e) => setBulkJson(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 p-3 font-mono text-xs"
            placeholder={`[\n  {\n    "examName": "OPSC ASO",\n    "year": "2022",\n    "paper": "Paper 1",\n    "subject": "General Awareness",\n    "topic": "Indian Polity",\n    "question": "Sample question text...",\n    "options": ["Opt A", "Opt B", "Opt C", "Opt D"],\n    "answerIndex": 1,\n    "explanation": "Verified explanation..."\n  }\n]`}
          />
          <div className="flex justify-end">
            <button
              type="button"
              disabled={saving || !bulkJson.trim()}
              onClick={handleBulkImport}
              className="rounded-xl bg-[#176b3c] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[#135731] disabled:opacity-50"
            >
              {saving ? "Importing..." : "Import & Publish All"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
