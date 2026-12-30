"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";

export interface TriageReportItem {
  id: string;
  title: string;
  description: string;
  status: string;
  metadata?: {
    questionId?: string;
    questionText?: string;
    issueType?: string;
    comment?: string;
    examName?: string;
    subject?: string;
  };
}

export interface SarjomAiTriageModalProps {
  report: TriageReportItem;
  onClose: () => void;
  onApplyToEditor: (
    draftExplanation: string,
    payload?: {
      optionExplanations?: [string, string, string, string];
      question?: string;
      options?: [string, string, string, string];
      correctKey?: "A" | "B" | "C" | "D";
    }
  ) => void;
  onMarkResolved?: (reportId: string) => Promise<void> | void;
}

type TriageVerdict = "likely_valid" | "needs_check" | "likely_invalid";

interface LoadedQuestionContext {
  sourceType: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
  examName: string;
  subject: string;
}

interface TriageResult {
  verdict: TriageVerdict;
  summary: string;
  keyConflictNote: string;
  optionExplanations: [string, string, string, string];
  replyDraft: string;
}

const OPTION_LABELS = ["A", "B", "C", "D"] as const;

function asText(v: unknown): string {
  return typeof v === "string" ? v.trim() : v == null ? "" : String(v).trim();
}

function verdictStyle(verdict: TriageVerdict): { label: string; cls: string } {
  if (verdict === "likely_valid") {
    return {
      label: "Likely Valid Issue",
      cls: "border-emerald-300 bg-emerald-50 text-emerald-900",
    };
  }
  if (verdict === "likely_invalid") {
    return {
      label: "Likely Not an Error",
      cls: "border-slate-300 bg-slate-100 text-slate-800",
    };
  }
  return {
    label: "Needs Manual Check",
    cls: "border-amber-300 bg-amber-50 text-amber-900",
  };
}

export function SarjomAiTriageModal({
  report,
  onClose,
  onApplyToEditor,
  onMarkResolved,
}: SarjomAiTriageModalProps) {
  const [loading, setLoading] = useState(true);
  const [resolving, setResolving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [context, setContext] = useState<LoadedQuestionContext | null>(null);
  const [result, setResult] = useState<TriageResult | null>(null);
  const [draftExplanation, setDraftExplanation] = useState("");
  const [draftOptionExplanations, setDraftOptionExplanations] = useState<[string, string, string, string]>(["", "", "", ""]);
  const [draftQuestion, setDraftQuestion] = useState("");
  const [draftOptions, setDraftOptions] = useState<[string, string, string, string]>(["", "", "", ""]);
  const [draftCorrectKey, setDraftCorrectKey] = useState<"A" | "B" | "C" | "D">("A");
  const [replyDraft, setReplyDraft] = useState("");
  const [copiedReply, setCopiedReply] = useState(false);

  const abortRef = useRef<AbortController | null>(null);
  const ranRef = useRef(false);

  const runTriage = useCallback(async () => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setError(null);
    setCopiedReply(false);

    const m = report.metadata || {};
    const qId = asText(m.questionId);
    const issueType = asText(m.issueType) || "General Issue";
    const comment = asText(m.comment) || asText(report.description);

    let qCtx: LoadedQuestionContext = {
      sourceType: qId.startsWith("pyq-") ? "pyq" : "custom",
      question: asText(m.questionText) || asText(report.title),
      options: ["", "", "", ""],
      correctIndex: 0,
      explanation: "",
      examName: asText(m.examName) || "General",
      subject: asText(m.subject) || "General",
    };

    try {
      if (qId) {
        const qRes = await fetch(
          `/api/admin/reports/question-fix?questionId=${encodeURIComponent(qId)}`,
          { cache: "no-store", credentials: "include", signal: controller.signal }
        );
        if (qRes.ok) {
          const qData = await qRes.json();
          if (qData?.success && qData?.question) {
            const rawOpts = Array.isArray(qData.question.options) ? qData.question.options : [];
            const idx = Number(qData.question.correctIndex ?? 0);
            qCtx = {
              sourceType: asText(qData.sourceType) || qCtx.sourceType,
              question: asText(qData.question.question) || qCtx.question,
              options: [
                asText(rawOpts[0]),
                asText(rawOpts[1]),
                asText(rawOpts[2]),
                asText(rawOpts[3]),
              ],
              correctIndex: idx >= 0 && idx <= 3 ? idx : 0,
              explanation: asText(qData.question.explanation),
              examName: asText(qData.question.examName) || qCtx.examName,
              subject: asText(qData.question.subject) || qCtx.subject,
            };
          }
        }
      }

      setContext(qCtx);

      if (!qCtx.question) {
        throw new Error("Question text missing on this report.");
      }

      const keyLabel = OPTION_LABELS[qCtx.correctIndex] || "A";
      const keyText = qCtx.options[qCtx.correctIndex] || "";
      const hasOptions = qCtx.options.some(Boolean);
      const correctAnswerStr = hasOptions && keyText ? `${keyLabel}) ${keyText}` : "";

      // Explicit non-PII allowlist only (no report ID, no student name/email/phone)
      const res = await fetch("/api/admin/sarjom-ai/triage-report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        signal: controller.signal,
        body: JSON.stringify({
          examName: qCtx.examName,
          subject: qCtx.subject,
          topic: "",
          question: qCtx.question,
          questionOr: "",
          options: qCtx.options,
          correctAnswer: correctAnswerStr,
          currentExplanation: qCtx.explanation,
          reportReason: issueType,
          reportNote: comment,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data?.success || !data?.triage) {
        throw new Error(data?.error || "Could not prepare report review right now.");
      }

      const t = data.triage;
      const rawOpts = Array.isArray(t?.suggestedFix?.optionExplanations)
        ? t.suggestedFix.optionExplanations
        : [];
      const verdict: TriageVerdict =
        t.verdict === "likely_valid" || t.verdict === "likely_invalid"
          ? t.verdict
          : "needs_check";

      setResult({
        verdict,
        summary: asText(t.summary),
        keyConflictNote: asText(t.keyConflictNote),
        optionExplanations: [
          asText(rawOpts[0]),
          asText(rawOpts[1]),
          asText(rawOpts[2]),
          asText(rawOpts[3]),
        ],
        replyDraft: asText(t.replyDraft),
      });
      setDraftExplanation(asText(t?.suggestedFix?.explanation));
      setDraftOptionExplanations([
        asText(rawOpts[0]),
        asText(rawOpts[1]),
        asText(rawOpts[2]),
        asText(rawOpts[3]),
      ]);
      setReplyDraft(asText(t.replyDraft));
    } catch (err: unknown) {
      if (err instanceof Error && err.name === "AbortError") return;
      setError(err instanceof Error ? err.message : "Could not review this report.");
    } finally {
      if (abortRef.current === controller) {
        setLoading(false);
      }
    }
  }, [report]);

  useEffect(() => {
    if (ranRef.current) return;
    ranRef.current = true;
    void runTriage();
    return () => {
      abortRef.current?.abort();
    };
  }, [runTriage]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !resolving) {
        abortRef.current?.abort();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose, resolving]);

  const handleCopyReply = async () => {
    if (!replyDraft.trim()) return;
    try {
      await navigator.clipboard.writeText(replyDraft.trim());
      setCopiedReply(true);
      setTimeout(() => setCopiedReply(false), 2000);
    } catch {
      setCopiedReply(false);
    }
  };

  const handleMarkResolved = async () => {
    if (!onMarkResolved) return;
    setResolving(true);
    try {
      await onMarkResolved(report.id);
    } finally {
      setResolving(false);
    }
  };

  const m = report.metadata || {};
  const vBadge = result ? verdictStyle(result.verdict) : null;
  const wordCount = draftExplanation.trim() ? draftExplanation.trim().split(/\s+/).length : 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-2.5 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Report Review"
    >
      <div
        data-admin-static-card="true"
        className="flex max-h-[94vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#dce8dd] bg-white shadow-2xl"
      >
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#dce8dd] bg-[#f8fbf8] px-4 py-2.5">
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <span
              data-keep-white="true"
              style={{ color: "#ffffff", backgroundColor: "#176b3c" }}
              className="inline-flex items-center gap-1.5 py-0.5 pl-1 pr-2.5 text-[11px] font-extrabold tracking-wide shadow-xs"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo-rounded.png"
                alt="Sarjom AI"
                width={22} height={22}
                className="h-[22px] w-[22px] shrink-0 rounded-sm object-contain"
              />
              <span>Sarjom AI</span>
            </span>
            <h3 className="text-sm font-black text-[#193326]">Report Review</h3>
            <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-[#176b3c]">
              {[context?.examName || m.examName, context?.subject || m.subject]
                .filter(Boolean)
                .join(" · ") || "General"}
            </span>
            {m.questionId && (
              <span className="truncate text-[11px] font-medium text-slate-500">
                {m.questionId}
              </span>
            )}
          </div>

          <button
            type="button"
            disabled={resolving}
            onClick={() => {
              abortRef.current?.abort();
              onClose();
            }}
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-bold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
          >
            ✕ Close
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-3 overflow-y-auto px-4 py-3">
          {/* Reported Issue Summary */}
          <div className="rounded-xl border border-amber-200 bg-amber-50/75 px-3.5 py-2.5 text-xs text-amber-950">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-extrabold">
                Issue: {asText(m.issueType) || "General Issue"}
              </span>
              <span className="text-[10px] font-semibold text-amber-800">
                Only question details and the scrubbed issue note are sent.
              </span>
            </div>
            {(asText(m.comment) || asText(report.description)) && (
              <p className="mt-1 leading-snug text-amber-900">
                {asText(m.comment) || asText(report.description)}
              </p>
            )}
          </div>

          {context && (
            <div className="rounded-xl border border-[#dce8dd] bg-[#fbfdfb] p-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Source: {context.sourceType.toUpperCase()}
                </span>
                {context.options.some(Boolean) && (
                  <span className="border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-extrabold text-[#176b3c]">
                    Current Key: Option {OPTION_LABELS[context.correctIndex]}
                  </span>
                )}
              </div>
              <p className="mt-1 text-[13px] font-bold leading-snug text-[#193326]">
                {context.question}
              </p>
              {context.options.some(Boolean) && (
                <div className="mt-2 grid gap-1.5 sm:grid-cols-2 lg:grid-cols-4">
                  {OPTION_LABELS.map((label, idx) => (
                    <div
                      key={label}
                      className={`rounded-lg border px-2 py-1 text-xs leading-tight ${
                        idx === context.correctIndex
                          ? "border-emerald-300 bg-emerald-50/90 font-bold text-emerald-950"
                          : "border-slate-200 bg-white text-slate-700"
                      }`}
                    >
                      <span className="mr-1 font-black">{label}.</span>
                      <span>{context.options[idx] || "(blank)"}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {error && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-800">
              {error}
            </div>
          )}

          {loading ? (
            <div
              data-testid="sarjom-triage-logo-loader"
              className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#cfe0d2] bg-[#f8fbf8] py-10 text-center"
            >
              <div className="relative flex h-14 w-14 items-center justify-center">
                <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500/20" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/logo-rounded.png"
                  alt="Sarjom AI"
                  width={40}
                  height={40}
                  className="relative h-10 w-10 rounded-lg object-contain shadow-xs"
                />
              </div>
              <p className="mt-3 text-xs font-extrabold text-[#193326]">
                Sarjom AI is reviewing reported question...</p>
              <p className="mt-0.5 text-[11px] text-slate-500">
                Checking question, options, and current key before suggesting edits.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {error && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-800">
                  {error}
                </div>
              )}
              <div className="space-y-3 rounded-xl border border-[#dce8dd] bg-white p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-[#193326]">
                    Editable Question, Options & Answer Key
                  </span>
                  <div className="flex items-center gap-1.5">
                    {(["A", "B", "C", "D"] as const).map((k) => (
                      <button
                        key={k}
                        type="button"
                        onClick={() => setDraftCorrectKey(k)}
                        className={`rounded-md border px-2 py-0.5 text-[11px] font-extrabold transition ${draftCorrectKey === k ? "border-[#176b3c] bg-[#176b3c] text-white" : "border-slate-300 bg-white text-slate-700 hover:bg-emerald-50"}`}
                      >
                        Key: {k}
                      </button>
                    ))}
                  </div>
                </div>
                <textarea
                  rows={2}
                  value={draftQuestion}
                  onChange={(e) => setDraftQuestion(e.target.value)}
                  placeholder="Question text..."
                  className="w-full rounded-lg border border-slate-300 bg-[#f8fbf8] px-3 py-2 text-xs font-semibold text-[#193326] focus:border-[#176b3c] focus:outline-none"
                />
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {(["A", "B", "C", "D"] as const).map((label, idx) => (
                    <div key={label} className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5">
                      <span className="text-[11px] font-black text-[#176b3c]">{label})</span>
                      <input
                        type="text"
                        value={draftOptions[idx] || ""}
                        onChange={(e) => {
                          const next = [...draftOptions] as [string, string, string, string];
                          next[idx] = e.target.value;
                          setDraftOptions(next);
                        }}
                        placeholder={`Option ${label}`}
                        className="w-full bg-transparent text-xs text-slate-800 focus:outline-none"
                      />
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-xl border border-[#dce8dd] bg-white p-3">
                <label className="mb-1 block text-xs font-extrabold text-[#193326]">
                  Explanation (Editable)
                </label>
                <textarea
                  rows={3}
                  value={draftExplanation}
                  onChange={(e) => setDraftExplanation(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-[#f8fbf8] px-3 py-2 text-xs text-slate-800 focus:border-[#176b3c] focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {draftOptionExplanations.map((optExp, idx) => {
                  const label = ["A", "B", "C", "D"][idx] || String(idx + 1);
                  return (
                    <div key={label} className="rounded-lg border border-[#dce8dd] bg-[#f8fbf8] p-2 text-xs">
                      <label className="mb-1 block font-extrabold text-[#193326]">
                        Option {label} Note (Editable)
                      </label>
                      <input
                        type="text"
                        value={optExp}
                        onChange={(e) => {
                          const next = [...draftOptionExplanations] as [string, string, string, string];
                          next[idx] = e.target.value;
                          setDraftOptionExplanations(next);
                        }}
                        className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-800 focus:border-[#176b3c] focus:outline-none"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#dce8dd] bg-[#f8fbf8] px-4 py-2.5">
          <span className="text-[11px] text-slate-500">{wordCount} words</span>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" disabled={resolving} onClick={onClose} className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-50">Discard</button>
            <button type="button" disabled={loading || resolving} onClick={() => void runTriage()} className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-[#176b3c] hover:bg-emerald-100 disabled:opacity-50"><img src="/logo-rounded.png" alt="" className="h-4 w-4 rounded-xs object-contain" />Re-run Sarjom AI</button>
            {report.status !== "resolved" && onMarkResolved && (<button type="button" disabled={loading || resolving} onClick={() => void handleMarkResolved()} className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-50">{resolving ? "Resolving..." : "Mark Resolved"}</button>)}
            <button type="button" disabled={loading || resolving || !draftExplanation.trim()} onClick={() => void onApplyToEditor(draftExplanation.trim(), { optionExplanations: draftOptionExplanations, question: draftQuestion.trim(), options: draftOptions, correctKey: draftCorrectKey })} data-keep-white="true" style={{ color: "#ffffff" }} className="rounded-lg bg-[#176b3c] px-3.5 py-1.5 text-xs font-extrabold text-white transition hover:bg-[#135731] disabled:cursor-not-allowed disabled:opacity-50">Apply</button>
          </div>
        </div>
      </div>
    </div>
  );
}
