"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

type ReportRec = {
  id: string;
  title: string;
  description: string;
  status: string;
  created_at?: string;
  metadata?: {
    questionId?: string;
    questionText?: string;
    issueType?: string;
    comment?: string;
    examName?: string;
    subject?: string;
    resolvedAt?: string;
    appliedFixSummary?: string;
  };
};

type EditorState = {
  report: ReportRec;
  sourceType: "mock" | "pyq" | "custom";
  parentId: string;
  parentTitle?: string;
  questionId: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
  examName: string;
  subject: string;
};

export default function ReportedQuestionsPage() {
  const [reports, setReports] = useState<ReportRec[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [filterTab, setFilterTab] = useState<"all" | "pending" | "resolved">("all");

  // Pro Inline Editor Drawer State
  const [editorOpen, setEditorOpen] = useState(false);
  const [editorLoading, setEditorLoading] = useState(false);
  const [editorSaving, setEditorSaving] = useState(false);
  const [editorError, setEditorError] = useState<string | null>(null);
  const [editor, setEditor] = useState<EditorState | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  async function loadReports() {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/reports", { cache: "no-store" });
      const data = await res.json();
      if (data.success && Array.isArray(data.records)) {
        setReports(data.records);
        setErrorMsg(null);
      } else {
        setErrorMsg(data.error || "Unable to fetch reported questions.");
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadReports();
  }, []);

  function showToast(msg: string) {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 4000);
  }

  async function openProFixer(rep: ReportRec) {
    const m = rep.metadata || {};
    const qId = (m.questionId || "").trim();
    setEditorOpen(true);
    setEditorLoading(true);
    setEditorError(null);

    try {
      if (qId) {
        const res = await fetch(`/api/admin/reports/question-fix?questionId=${encodeURIComponent(qId)}`, {
          cache: "no-store",
        });
        const data = await res.json();
        if (data.success && data.question) {
          const opts = Array.isArray(data.question.options) ? data.question.options : [];
          setEditor({
            report: rep,
            sourceType: data.sourceType || "mock",
            parentId: data.parentId || "",
            parentTitle: data.parentTitle || "",
            questionId: data.question.id || qId,
            question: data.question.question || m.questionText || "",
            options: [opts[0] || "", opts[1] || "", opts[2] || "", opts[3] || ""],
            correctIndex: Number(data.question.correctIndex ?? 0),
            explanation: data.question.explanation || "",
            examName: data.question.examName || m.examName || "Odisha Police SI",
            subject: data.question.subject || m.subject || "General",
          });
          setEditorLoading(false);
          return;
        }
      }

      // Fallback prefill from report metadata if question ID is custom
      setEditor({
        report: rep,
        sourceType: qId.startsWith("pyq-") ? "pyq" : "custom",
        parentId: qId,
        questionId: qId,
        question: m.questionText || rep.title || "",
        options: ["", "", "", ""],
        correctIndex: 0,
        explanation: "",
        examName: m.examName || "Odisha Police SI",
        subject: m.subject || "General",
      });
    } catch {
      setEditorError("Failed to load question details.");
    } finally {
      setEditorLoading(false);
    }
  }

  async function handleSaveFixAndResolve(e: React.FormEvent) {
    e.preventDefault();
    if (!editor) return;
    setEditorSaving(true);
    setEditorError(null);

    try {
      const res = await fetch("/api/admin/reports/question-fix", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reportId: editor.report.id,
          sourceType: editor.sourceType,
          parentId: editor.parentId,
          questionId: editor.questionId,
          question: editor.question,
          options: editor.options,
          correctIndex: editor.correctIndex,
          explanation: editor.explanation,
          examName: editor.examName,
          subject: editor.subject,
        }),
      });
      const data = await res.json();
      if (!data.success) {
        setEditorError(data.error || "Failed to save question fix.");
        return;
      }

      setEditorOpen(false);
      setEditor(null);
      showToast("Question updated live and report marked Resolved!");
      await loadReports();
    } catch {
      setEditorError("Network error while saving question fix.");
    } finally {
      setEditorSaving(false);
    }
  }

  async function markResolved(id: string) {
    await fetch("/api/admin/reports", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status: "resolved" }),
    });
    showToast("Report marked as Resolved.");
    await loadReports();
  }

  async function deleteReport(id: string) {
    await fetch(`/api/admin/reports?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    setReports((prev) => prev.filter((r) => r.id !== id));
    showToast("Report deleted.");
  }

  const pendingCount = reports.filter((r) => r.status !== "resolved").length;
  const resolvedCount = reports.filter((r) => r.status === "resolved").length;
  const visibleReports = reports.filter((r) => {
    if (filterTab === "pending") return r.status !== "resolved";
    if (filterTab === "resolved") return r.status === "resolved";
    return true;
  });

  return (
    <div className="space-y-6">
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 rounded-xl bg-[#176b3c] px-4 py-3 text-xs font-bold text-white shadow-xl">
          ✓ {toastMsg}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.16em] text-[#16804a]">Candidate Feedback Inbox</p>
          <h1 className="mt-1 text-2xl font-black tracking-tight text-[#193326] sm:text-3xl">Reported Questions</h1>
          <p className="mt-1 text-sm text-slate-600">
            Inspect reported Mock &amp; PYQ questions directly, fix answer keys or options in one click, and auto-resolve.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/admin/mocks"
            className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
          >
            Mock Studio
          </Link>
          <Link
            href="/admin/pyqs"
            className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
          >
            PYQ Studio
          </Link>
          <button
            type="button"
            onClick={() => void loadReports()}
            className="rounded-xl bg-[#176b3c] px-4 py-2 text-xs font-bold text-white hover:bg-[#135731]"
          >
            Refresh
          </button>
        </div>
      </div>

      {/* FILTER TABS */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setFilterTab("all")}
          className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition ${
            filterTab === "all"
              ? "bg-[#193326] text-white"
              : "border border-[#dce8dd] bg-white text-slate-700 hover:bg-slate-50"
          }`}
        >
          All Reports ({reports.length})
        </button>
        <button
          type="button"
          onClick={() => setFilterTab("pending")}
          className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition ${
            filterTab === "pending"
              ? "bg-amber-600 text-white"
              : "border border-[#dce8dd] bg-white text-slate-700 hover:bg-slate-50"
          }`}
        >
          Pending Review ({pendingCount})
        </button>
        <button
          type="button"
          onClick={() => setFilterTab("resolved")}
          className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition ${
            filterTab === "resolved"
              ? "bg-[#176b3c] text-white"
              : "border border-[#dce8dd] bg-white text-slate-700 hover:bg-slate-50"
          }`}
        >
          Resolved ({resolvedCount})
        </button>
      </div>

      <div className="rounded-2xl border border-[#dce8dd] bg-white p-5 sm:p-7">
        {errorMsg && (
          <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-800">
            Database Warning: {errorMsg}
          </div>
        )}
        {loading ? (
          <p className="text-sm text-slate-500">Loading student reports...</p>
        ) : visibleReports.length === 0 ? (
          <p className="text-sm text-slate-600">No reported questions in this view right now.</p>
        ) : (
          <div className="divide-y divide-slate-200">
            {visibleReports.map((rep) => {
              const m = rep.metadata || {};
              const isResolved = rep.status === "resolved";
              return (
                <div key={rep.id} className="flex flex-wrap items-start justify-between gap-4 py-4">
                  <div className="max-w-2xl space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase ${
                          isResolved ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-900"
                        }`}
                      >
                        {isResolved ? "Resolved" : "Pending Review"}
                      </span>
                      <span className="text-xs font-bold text-slate-600">
                        {m.examName} • {m.subject} • ID: {m.questionId || "N/A"}
                      </span>
                    </div>
                    <p className="text-sm font-bold text-slate-900">{m.questionText || rep.title}</p>
                    <p className="text-xs font-semibold text-rose-700">Issue: {m.issueType}</p>
                    {m.comment && (
                      <p className="rounded-lg bg-slate-50 px-2.5 py-1.5 text-xs text-slate-700 border border-slate-200">
                        Student Note: {m.comment}
                      </p>
                    )}
                    {m.appliedFixSummary && (
                      <p className="rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800 border border-emerald-200">
                        ✓ Fix Applied: {m.appliedFixSummary}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => void openProFixer(rep)}
                      className="rounded-lg bg-[#176b3c] px-3.5 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-[#135731]"
                    >
                      Inspect &amp; Fix Question
                    </button>
                    {!isResolved && (
                      <button
                        type="button"
                        onClick={() => void markResolved(rep.id)}
                        className="rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800 hover:bg-emerald-100"
                      >
                        Mark Resolved
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => void deleteReport(rep.id)}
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

      {/* PRO INLINE QUESTION FIXER MODAL */}
      {editorOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#dce8dd] bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#16804a]">
                  Pro Live Question Fixer
                </p>
                <h2 className="text-lg font-black text-[#193326]">
                  Edit Question &amp; Auto-Resolve Report
                </h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  setEditorOpen(false);
                  setEditor(null);
                }}
                className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-bold text-slate-600 hover:bg-slate-100"
              >
                ✕ Close
              </button>
            </div>

            {editorLoading ? (
              <div className="py-12 text-center text-sm font-semibold text-slate-600">
                Fetching original question, options &amp; answer key...
              </div>
            ) : editor ? (
              <form onSubmit={handleSaveFixAndResolve} className="mt-4 space-y-4">
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-950">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-bold">
                    <span>Reported Issue: {editor.report.metadata?.issueType || "General Issue"}</span>
                    <span className="font-mono text-[11px] uppercase text-amber-800">
                      Source: {editor.sourceType.toUpperCase()} ({editor.questionId || "Custom"})
                    </span>
                  </div>
                  {editor.report.metadata?.comment && (
                    <p className="mt-1 text-amber-900">Student Note: {editor.report.metadata.comment}</p>
                  )}
                </div>

                {editorError && (
                  <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-800">
                    {editorError}
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-slate-700">Question Text</label>
                  <textarea
                    rows={3}
                    required
                    value={editor.question}
                    onChange={(e) => setEditor({ ...editor, question: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-[#176b3c] focus:outline-none"
                  />
                </div>

                <div className="space-y-2.5">
                  <label className="block text-xs font-bold text-slate-700">
                    Options (Select the radio button for the Correct Answer Key)
                  </label>
                  {[0, 1, 2, 3].map((idx) => {
                    const letter = String.fromCharCode(65 + idx);
                    const isCorrect = editor.correctIndex === idx;
                    return (
                      <div
                        key={idx}
                        className={`flex items-center gap-2.5 rounded-xl border p-2.5 ${
                          isCorrect ? "border-[#176b3c] bg-emerald-50/70" : "border-slate-200 bg-slate-50/50"
                        }`}
                      >
                        <input
                          type="radio"
                          name="correctAnswerOption"
                          checked={isCorrect}
                          onChange={() => setEditor({ ...editor, correctIndex: idx })}
                          className="h-4 w-4 accent-[#176b3c]"
                        />
                        <span className="w-6 font-mono text-xs font-extrabold text-slate-700">{letter}.</span>
                        <input
                          type="text"
                          required
                          value={editor.options[idx]}
                          onChange={(e) => {
                            const nextOpts: [string, string, string, string] = [...editor.options] as [
                              string,
                              string,
                              string,
                              string
                            ];
                            nextOpts[idx] = e.target.value;
                            setEditor({ ...editor, options: nextOpts });
                          }}
                          className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-900 focus:border-[#176b3c] focus:outline-none"
                        />
                        {isCorrect && (
                          <span className="shrink-0 rounded-md bg-[#176b3c] px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                            Correct
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    Detailed Solution / Explanation
                  </label>
                  <textarea
                    rows={3}
                    value={editor.explanation}
                    onChange={(e) => setEditor({ ...editor, explanation: e.target.value })}
                    placeholder="Add clear explanation for why the selected option is correct..."
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs text-slate-900 focus:border-[#176b3c] focus:outline-none"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 border-t border-slate-200 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setEditorOpen(false);
                      setEditor(null);
                    }}
                    className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={editorSaving}
                    className="rounded-xl bg-[#176b3c] px-5 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#135731] disabled:opacity-60"
                  >
                    {editorSaving ? "Saving & Resolving..." : "Save Fix & Auto-Resolve"}
                  </button>
                </div>
              </form>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}
