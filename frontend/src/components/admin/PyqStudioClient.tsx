"use client";

import React, { useEffect, useMemo, useState } from "react";
import { parseRawExamText } from "@/lib/rawQuestionParser";

type SavedPyqRecord = {
  id: string;
  title: string;
  updated_at?: string;
  metadata?: {
    question?: string;
    options?: string[];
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
  examName: "Odisha Police SI",
  year: "2024",
  paper: "Paper 1",
  subject: "General English",
  topic: "Vocabulary",
  question: "",
  options: ["", "", "", ""],
  answerIndex: 0,
  explanation: "",
  optionExplanations: ["", "", "", ""],
};

export default function PyqStudioClient() {
  const [activeTab, setActiveTab] = useState<"single" | "bulk" | "manage">("single");
  const [form, setForm] = useState(EMPTY_FORM);
  const [bulkJson, setBulkJson] = useState("");
  const [rawExamText, setRawExamText] = useState("");
  const [records, setRecords] = useState<SavedPyqRecord[]>([]);
  const [search, setSearch] = useState("");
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
      }
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadRecords().then(() => {
      if (typeof window !== "undefined") {
        const params = new URLSearchParams(window.location.search);
        const editId = params.get("edit");
        if (editId) {
          fetch("/api/admin/pyqs", { cache: "no-store" })
            .then((r) => r.json())
            .then((d) => {
              if (d.success && Array.isArray(d.records)) {
                const target = d.records.find((x: SavedPyqRecord) => x.id === editId);
                if (target) startEdit(target);
              }
            });
        }
      }
    });
  }, []);

  function autoFillOptionExplanations() {
    const correctOpt = form.options[form.answerIndex]?.trim() || "";
    const correctLetter = String.fromCharCode(65 + form.answerIndex);
    const cleanExp = form.explanation.trim();

    const generated = form.options.map((opt, idx) => {
      const cleanOpt = opt.trim() || `Option ${String.fromCharCode(65 + idx)}`;
      if (idx === form.answerIndex) {
        return cleanExp || `Correct answer: Option ${correctLetter} ("${cleanOpt}").`;
      }
      if (cleanExp) {
        const lower = cleanExp.charAt(0).toLowerCase() + cleanExp.slice(1);
        return `Incorrect choice (${cleanOpt}): ${lower}`;
      }
      return `Incorrect choice (${cleanOpt}): the verified answer is Option ${correctLetter} ("${correctOpt}").`;
    });

    setForm((prev) => ({ ...prev, optionExplanations: generated }));
    setBanner({ type: "ok", text: "Draft option explanations auto-filled. You can refine each box before publishing." });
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

      setBanner({
        type: "ok",
        text: form.id
          ? "Question updated and published live!"
          : "New question with 4 option explanations published live!",
      });
      setForm({
        ...EMPTY_FORM,
        examName: form.examName,
        year: form.year,
        paper: form.paper,
        subject: form.subject,
        topic: form.topic,
      });
      await loadRecords();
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
        text: `${data.count} questions imported and published live (auto-filled missing option explanations)!`,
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
    const opts = Array.isArray(m.options) && m.options.length === 4 ? m.options : ["", "", "", ""];
    const optExps =
      Array.isArray(m.optionExplanations) && m.optionExplanations.length === 4
        ? m.optionExplanations
        : ["", "", "", ""];

    setForm({
      id: rec.id,
      examName: m.examName || "Odisha Police SI",
      year: m.year || "2024",
      paper: m.paper || "Paper 1",
      subject: m.subject || "General Studies",
      topic: m.topic || "General",
      question: m.question || rec.title || "",
      options: opts,
      answerIndex: typeof m.answerIndex === "number" ? m.answerIndex : 0,
      explanation: m.explanation || "",
      optionExplanations: optExps,
    });
    setActiveTab("single");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this question from live database?")) return;
    try {
      const res = await fetch(`/api/admin/pyqs?id=${encodeURIComponent(id)}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        setRecords((prev) => prev.filter((r) => r.id !== id));
        setBanner({ type: "ok", text: "Question deleted." });
      }
    } catch {
      setBanner({ type: "err", text: "Delete failed." });
    }
  }

  const filteredRecords = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return records;
    return records.filter((r) => {
      const m = r.metadata || {};
      return (
        (m.question || r.title || "").toLowerCase().includes(q) ||
        (m.examName || "").toLowerCase().includes(q) ||
        (m.subject || "").toLowerCase().includes(q) ||
        (m.topic || "").toLowerCase().includes(q)
      );
    });
  }, [records, search]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.16em] text-[#16804a]">Smart Question Studio</p>
          <h1 className="mt-1 text-2xl font-black tracking-tight text-[#193326] sm:text-3xl">
            PYQ Management Studio
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Add questions with all 4 option-by-option explanations or bulk-paste JSON to publish directly to the live PYQ archive.
          </p>
        </div>

        <div className="flex rounded-xl border border-[#dce8dd] bg-white p-1">
          <button
            type="button"
            onClick={() => setActiveTab("single")}
            className={`rounded-lg px-3.5 py-2 text-xs font-bold transition ${
              activeTab === "single" ? "bg-[#176b3c] text-white" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            + Single Question
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("bulk")}
            className={`rounded-lg px-3.5 py-2 text-xs font-bold transition ${
              activeTab === "bulk" ? "bg-[#176b3c] text-white" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Bulk Paste JSON
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("manage")}
            className={`rounded-lg px-3.5 py-2 text-xs font-bold transition ${
              activeTab === "manage" ? "bg-[#176b3c] text-white" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Live Bank ({records.length})
          </button>
        </div>
      </div>

      {banner && (
        <div
          className={`rounded-xl border px-4 py-3 text-sm font-medium ${
            banner.type === "ok"
              ? "border-emerald-300 bg-emerald-50 text-emerald-900"
              : "border-rose-300 bg-rose-50 text-rose-900"
          }`}
        >
          {banner.text}
        </div>
      )}

      {activeTab === "single" && (
        <form onSubmit={handleSingleSave} className="space-y-5 rounded-2xl border border-[#dce8dd] bg-white p-5 sm:p-7">
          {form.id && (
            <div className="flex items-center justify-between rounded-lg bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-900">
              <span>Editing Question ID: {form.id}</span>
              <button
                type="button"
                onClick={() => setForm(EMPTY_FORM)}
                className="underline hover:text-amber-700"
              >
                Cancel Edit
              </button>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-5">
            <div>
              <label className="block text-xs font-bold text-slate-700">Exam Name</label>
              <input
                type="text"
                value={form.examName}
                onChange={(e) => setForm({ ...form, examName: e.target.value })}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                placeholder="Odisha Police SI"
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
                placeholder="2024"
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
                placeholder="General English"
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
                placeholder="Vocabulary"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700">Question Statement</label>
            <textarea
              rows={3}
              value={form.question}
              onChange={(e) => setForm({ ...form, question: e.target.value })}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              placeholder="Enter complete question text..."
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700">
              Verified Main Explanation (Shown for Correct Answer)
            </label>
            <textarea
              rows={2}
              value={form.explanation}
              onChange={(e) => setForm({ ...form, explanation: e.target.value })}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              placeholder="Explain why the correct answer is right..."
            />
          </div>

          <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Options & Option-by-Option Distractor Explanations
              </p>
              <button
                type="button"
                onClick={autoFillOptionExplanations}
                className="rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800 hover:bg-emerald-100"
              >
                Auto-Fill Draft Reasons
              </button>
            </div>

            {[0, 1, 2, 3].map((idx) => {
              const letter = String.fromCharCode(65 + idx);
              const isCorrect = form.answerIndex === idx;
              return (
                <div
                  key={letter}
                  className={`rounded-xl border p-3 ${
                    isCorrect ? "border-emerald-400 bg-emerald-50/50" : "border-slate-200 bg-white"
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
                      <span>Option {letter} {isCorrect ? "(Correct)" : ""}</span>
                    </label>
                    <input
                      type="text"
                      value={form.options[idx]}
                      onChange={(e) => {
                        const nextOpts = [...form.options];
                        nextOpts[idx] = e.target.value;
                        setForm({ ...form, options: nextOpts });
                      }}
                      className="flex-1 rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                      placeholder={`Enter Option ${letter} text...`}
                      required
                    />
                  </div>
                  <input
                    type="text"
                    value={form.optionExplanations[idx]}
                    onChange={(e) => {
                      const nextExp = [...form.optionExplanations];
                      nextExp[idx] = e.target.value;
                      setForm({ ...form, optionExplanations: nextExp });
                    }}
                    className="mt-2 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-700"
                    placeholder={
                      isCorrect
                        ? `Why Option ${letter} is correct...`
                        : `Why Option ${letter} is incorrect (meaning, opposite, or factual contrast)...`
                    }
                  />
                </div>
              );
            })}
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-[#176b3c] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[#135731] disabled:opacity-50"
            >
              {saving ? "Publishing..." : form.id ? "Update & Publish Question" : "Save & Publish Live"}
            </button>
          </div>
        </form>
      )}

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
                    setBanner({ type: "err", text: "Could not detect questions. Format: 1. Question (A) Opt1 (B) Opt2 (C) Opt3 (D) Opt4 Ans: C" });
                  } else {
                    setBulkJson(JSON.stringify(parsed, null, 2));
                    setBanner({ type: "ok", text: `Converted ${parsed.length} raw questions into structured JSON with 4 option explanations!` });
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
          <p className="text-xs leading-relaxed text-slate-600">
            Paste a JSON array of questions. If <code className="rounded bg-slate-100 px-1">optionExplanations</code> is omitted on any item, the server automatically generates clean fallback reasons so the collapsible tab works on every question.
          </p>
          <textarea
            rows={12}
            value={bulkJson}
            onChange={(e) => setBulkJson(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 p-3 font-mono text-xs"
            placeholder={`[\n  {\n    "examName": "Odisha Police SI",\n    "year": "2024",\n    "paper": "Paper 1",\n    "subject": "General English",\n    "topic": "Antonyms",\n    "question": "Choose the word opposite in meaning to VENAL:",\n    "options": ["vicious", "corrupt", "venial", "noble"],\n    "answerIndex": 3,\n    "explanation": "Venal means open to bribery; noble means having high moral integrity.",\n    "optionExplanations": [\n      "Vicious means cruel or spiteful (opposite: gentle).",\n      "Corrupt means dishonest or open to bribery (a synonym of venal, not its opposite).",\n      "Venial means a minor, pardonable fault (commonly confused homophone).",\n      "Noble means having high moral integrity — the exact opposite of venal."\n    ]\n  }\n]`}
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

      {activeTab === "manage" && (
        <div className="space-y-4 rounded-2xl border border-[#dce8dd] bg-white p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by question, exam, subject, or topic..."
              className="w-full max-w-md rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <button
              type="button"
              onClick={() => void loadRecords()}
              className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              Refresh
            </button>
          </div>

          {loading ? (
            <p className="text-sm text-slate-500">Loading saved questions...</p>
          ) : filteredRecords.length === 0 ? (
            <p className="text-sm text-slate-500">No database-published PYQs found yet. Add one from the Single Question or Bulk Paste tab.</p>
          ) : (
            <div className="divide-y divide-slate-200">
              {filteredRecords.map((rec) => {
                const m = rec.metadata || {};
                return (
                  <div key={rec.id} className="flex flex-wrap items-start justify-between gap-4 py-3.5">
                    <div className="max-w-2xl">
                      <p className="text-xs font-bold text-[#176b3c]">
                        {m.examName} • {m.year} • {m.paper} • {m.subject} ({m.topic})
                      </p>
                      <p className="mt-1 text-sm font-semibold text-slate-900">{m.question || rec.title}</p>
                      <p className="mt-1 text-xs text-slate-500">
                        Answer: Option {String.fromCharCode(65 + (m.answerIndex ?? 0))} •{" "}
                        {Array.isArray(m.optionExplanations) ? "4 Option Explanations Ready" : "Standard"}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => startEdit(rec)}
                        className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleDelete(rec.id)}
                        className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}