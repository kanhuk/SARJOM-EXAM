"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";

export interface BatchModalEntry {
  id: string;
  formData: Record<string, unknown>;
  rawMetadata: Record<string, unknown>;
}

export interface SarjomAiBatchModalProps {
  entries: BatchModalEntry[];
  onClose: () => void;
  onCompleted: (result: { savedCount: number; failedCount: number }) => Promise<void> | void;
}

type DraftStyle = "auto" | "concise" | "bilingual" | "detailed";

interface RowState {
  id: string;
  examName: string;
  year: string;
  paper: string;
  subject: string;
  topic: string;
  question: string;
  questionOr: string;
  options: [string, string, string, string];
  optionsOr: [string, string, string, string];
  optOverrides: Record<number, string>;
  answerIndex: number;
  answerLabel: string;
  answerText: string;
  existingExp: string;
  formData: Record<string, unknown>;
  draftExp: string;
  draftOpts: [string, string, string, string];
  selected: boolean;
  status: "pending" | "ready" | "skipped" | "saving" | "saved" | "error";
  note: string;
  regenerating: boolean;
}

const OPTION_LABELS = ["A", "B", "C", "D"] as const;

function asStr(v: unknown): string {
  if (v === null || v === undefined) return "";
  if (typeof v === "string" || typeof v === "number" || typeof v === "boolean") {
    return String(v).trim();
  }
  return "";
}

function asFour(val: unknown): [string, string, string, string] {
  if (Array.isArray(val)) {
    return [asStr(val[0]), asStr(val[1]), asStr(val[2]), asStr(val[3])];
  }
  return ["", "", "", ""];
}

function polish(text: string): string {
  return text
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/(\d)\s*[–—]\s*(\d)/g, "$1-$2")
    .replace(/\s*[—–]\s*/g, ", ")
    .replace(/\s+,/g, ",")
    .replace(/,\s*,+/g, ", ")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function buildInitialRows(entries: BatchModalEntry[]): RowState[] {
  return entries.map((entry) => {
    const f = entry.formData || {};
    const m = entry.rawMetadata || {};
    const opts = asFour(Array.isArray(f.options) && f.options.some(Boolean) ? f.options : m.options);
    const optsOr = asFour(
      Array.isArray(f.options_or) && f.options_or.some(Boolean) ? f.options_or : m.options_or
    );
    const rawIdx = typeof f.answerIndex === "number" ? f.answerIndex : Number(m.answerIndex ?? 0);
    const answerIndex = rawIdx >= 0 && rawIdx <= 3 ? rawIdx : 0;
    const answerLabel = OPTION_LABELS[answerIndex];
    const answerText = opts[answerIndex] || optsOr[answerIndex] || "";

    return {
      id: entry.id,
      examName: asStr(f.examName) || asStr(m.examName),
      year: asStr(f.year) || asStr(m.year),
      paper: asStr(f.paper) || asStr(m.paper),
      subject: asStr(f.subject) || asStr(m.subject),
      topic: asStr(f.topic) || asStr(m.topic),
      question: asStr(f.question) || asStr(m.question),
      questionOr: asStr(f.question_or) || asStr(m.question_or),
      options: opts,
      optionsOr: optsOr,
      optOverrides: {},
      answerIndex,
      answerLabel,
      answerText,
      existingExp: asStr(f.explanation) || asStr(m.explanation),
      formData: f,
      draftExp: "",
      draftOpts: ["", "", "", ""],
      selected: false,
      status: "pending",
      note: "",
      regenerating: false,
    };
  });
}

function getEffectiveOptions(row: RowState): [string, string, string, string] {
  return [0, 1, 2, 3].map((idx) =>
    row.optOverrides[idx] !== undefined
      ? row.optOverrides[idx].trim()
      : (row.options[idx] || row.optionsOr[idx] || "").trim()
  ) as [string, string, string, string];
}

function countWords(text: string): number {
  const t = text.trim();
  return t ? t.split(/\s+/).length : 0;
}

export function SarjomAiBatchModal({ entries, onClose, onCompleted }: SarjomAiBatchModalProps) {
  const [rows, setRows] = useState<RowState[]>(() => buildInitialRows(entries));
  const [mode, setMode] = useState<DraftStyle>("auto");
  const [loading, setLoading] = useState(false);
  const [savingAll, setSavingAll] = useState(false);
  const [bannerError, setBannerError] = useState<string | null>(null);
  const autoRanRef = useRef(false);
  const abortRef = useRef<AbortController | null>(null);

  const runBatchDraft = useCallback(
    async (targetMode: DraftStyle, sourceRows: RowState[]) => {
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      setLoading(true);
      setBannerError(null);

      try {
        const items = sourceRows.map((r) => {
          const effOpts = getEffectiveOptions(r);
          return {
            id: r.id,
            examName: r.examName,
            year: r.year,
            paper: r.paper,
            subject: r.subject,
            topic: r.topic,
            question: r.question,
            questionOr: r.questionOr,
            options: effOpts,
            optionsOr: r.optionsOr,
            correctAnswer: r.answerText
              ? `${r.answerLabel}) ${r.answerText}`
              : r.answerLabel,
            currentExplanation: r.existingExp,
          };
        });

        const res = await fetch("/api/admin/sarjom-ai/batch-fix-pyq", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          signal: controller.signal,
          body: JSON.stringify({ items, mode: targetMode }),
        });

        const data = (await res.json()) as {
          success?: boolean;
          error?: string;
          drafts?: Array<{
            id: string;
            explanation: string;
            optionExplanations: [string, string, string, string];
          }>;
          skipped?: Array<{ id: string; reason: string }>;
        };

        if (!res.ok || !data.success) {
          throw new Error(data.error || "Batch drafting failed.");
        }

        const draftById = new Map((data.drafts || []).map((d) => [d.id, d]));
        const skipById = new Map((data.skipped || []).map((s) => [s.id, s.reason]));

        setRows((prev) =>
          prev.map((row) => {
            if (row.status === "saved") return row;
            const d = draftById.get(row.id);
            if (d) {
              const effOpts = getEffectiveOptions(row);
              const allOptsPresent = effOpts.every((x) => x.length > 0);
              return {
                ...row,
                draftExp: d.explanation,
                draftOpts: d.optionExplanations,
                status: "ready",
                selected: allOptsPresent,
                note: allOptsPresent ? "" : "Fill missing option text before saving.",
              };
            }
            const reason = skipById.get(row.id) || "Skipped by batch check.";
            return {
              ...row,
              status: "skipped",
              selected: false,
              note: reason,
            };
          })
        );
      } catch (err: unknown) {
        if (err instanceof Error && err.name === "AbortError") return;
        setBannerError(err instanceof Error ? err.message : "Could not prepare batch drafts.");
      } finally {
        if (abortRef.current === controller) {
          setLoading(false);
        }
      }
    },
    []
  );

  useEffect(() => {
    if (autoRanRef.current) return;
    autoRanRef.current = true;
    void runBatchDraft("auto", rows);
    return () => {
      abortRef.current?.abort();
    };
  }, [rows, runBatchDraft]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !savingAll) {
        abortRef.current?.abort();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose, savingAll]);

  const regenerateOne = async (rowId: string) => {
    const target = rows.find((r) => r.id === rowId);
    if (!target) return;
    const effOpts = getEffectiveOptions(target);
    if (effOpts.filter(Boolean).length < 2) {
      setRows((prev) =>
        prev.map((r) =>
          r.id === rowId ? { ...r, note: "Add at least 2 options before regenerating." } : r
        )
      );
      return;
    }

    setRows((prev) => prev.map((r) => (r.id === rowId ? { ...r, regenerating: true, note: "" } : r)));
    try {
      const res = await fetch("/api/admin/sarjom-ai/fix-pyq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          id: target.id,
          examName: target.examName,
          year: target.year,
          paper: target.paper,
          subject: target.subject,
          topic: target.topic,
          question: target.question,
          questionOr: target.questionOr,
          options: effOpts,
          optionsOr: target.optionsOr,
          correctAnswer: `${target.answerLabel}) ${effOpts[target.answerIndex] || ""}`.trim(),
          currentExplanation: target.existingExp,
          mode: mode === "concise" ? "en" : mode,
          scope: "full",
        }),
      });
      const data = (await res.json()) as {
        success?: boolean;
        error?: string;
        draft?: { explanation: string; optionExplanations: [string, string, string, string] };
      };
      if (!res.ok || !data.success || !data.draft) {
        throw new Error(data.error || "Could not regenerate.");
      }
      const allOptsPresent = effOpts.every(Boolean);
      setRows((prev) =>
        prev.map((r) =>
          r.id === rowId
            ? {
                ...r,
                draftExp: data.draft!.explanation,
                draftOpts: data.draft!.optionExplanations,
                status: "ready",
                selected: allOptsPresent,
                note: allOptsPresent ? "" : "Fill missing option text before saving.",
                regenerating: false,
              }
            : r
        )
      );
    } catch (err: unknown) {
      setRows((prev) =>
        prev.map((r) =>
          r.id === rowId
            ? {
                ...r,
                regenerating: false,
                note: err instanceof Error ? err.message : "Regenerate failed.",
              }
            : r
        )
      );
    }
  };

  const selectedValidCount = useMemo(
    () =>
      rows.filter(
        (r) =>
          r.selected &&
          r.status !== "saved" &&
          Boolean(r.draftExp.trim()) &&
          r.draftOpts.every((x) => x.trim().length > 0) &&
          getEffectiveOptions(r).every((x) => x.length > 0)
      ).length,
    [rows]
  );

  const readyCount = useMemo(() => rows.filter((r) => r.status === "ready").length, [rows]);

  const handleSaveSelected = async () => {
    const queue = rows.filter(
      (r) =>
        r.selected &&
        r.status !== "saved" &&
        Boolean(r.draftExp.trim()) &&
        r.draftOpts.every((x) => x.trim().length > 0)
    );
    if (queue.length === 0) return;

    setSavingAll(true);
    setBannerError(null);
    let savedCount = 0;
    let failedCount = 0;

    for (const row of queue) {
      const effOpts = getEffectiveOptions(row);
      if (effOpts.some((x) => !x)) {
        failedCount += 1;
        setRows((prev) =>
          prev.map((r) =>
            r.id === row.id
              ? { ...r, status: "error", note: "All 4 options (A-D) are required before saving." }
              : r
          )
        );
        continue;
      }

      setRows((prev) => prev.map((r) => (r.id === row.id ? { ...r, status: "saving", note: "" } : r)));
      try {
        const payload = {
          ...row.formData,
          options: effOpts,
          explanation: polish(row.draftExp),
          optionExplanations: row.draftOpts.map((s) => polish(s)),
        };
        const res = await fetch("/api/admin/pyqs", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify(payload),
        });
        const data = (await res.json()) as { success?: boolean; error?: string };
        if (!res.ok || !data.success) {
          throw new Error(data.error || "Save failed.");
        }
        savedCount += 1;
        setRows((prev) =>
          prev.map((r) =>
            r.id === row.id ? { ...r, status: "saved", selected: false, note: "Saved live." } : r
          )
        );
      } catch (err: unknown) {
        failedCount += 1;
        setRows((prev) =>
          prev.map((r) =>
            r.id === row.id
              ? {
                  ...r,
                  status: "error",
                  note: err instanceof Error ? err.message : "Save failed.",
                }
              : r
          )
        );
      }
    }

    setSavingAll(false);
    if (failedCount === 0 && savedCount > 0) {
      await onCompleted({ savedCount, failedCount: 0 });
    } else if (savedCount > 0) {
      setBannerError(`${savedCount} saved, ${failedCount} need attention below.`);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-2.5 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Batch Explanation Review"
    >
      <div
        data-admin-static-card="true"
        className="flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#dce8dd] bg-white shadow-2xl"
      >
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#dce8dd] bg-[#f8fbf8] px-4 py-2.5">
          <div className="flex flex-wrap items-center gap-2">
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
            <h3 className="text-sm font-black text-[#193326]">
              Batch Explanation Queue ({rows.length} Qs)
            </h3>
            <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-[#176b3c]">
              {readyCount} drafted
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                ["auto", "Auto"],
                ["concise", "Concise"],
                ["bilingual", "EN + OR"],
                ["detailed", "Detailed"],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                disabled={loading || savingAll}
                onClick={() => {
                  setMode(k);
                  void runBatchDraft(k, rows);
                }}
                data-keep-white={mode === k ? "true" : undefined}
                style={mode === k ? { color: "#ffffff" } : undefined}
                className={`rounded-lg px-2 py-1 text-[11px] font-bold transition ${
                  mode === k
                    ? "bg-[#176b3c] text-white"
                    : "border border-[#dce8dd] bg-white text-slate-600 hover:border-[#176b3c]"
                }`}
              >
                {label}
              </button>
            ))}

            <button
              type="button"
              disabled={savingAll}
              onClick={() => {
                abortRef.current?.abort();
                onClose();
              }}
              className="ml-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-bold text-slate-600 hover:bg-slate-50"
            >
              ✕ Close
            </button>
          </div>
        </div>

        {/* Scrollable Queue */}
        <div className="flex-1 space-y-3 overflow-y-auto px-4 py-3">
          {bannerError && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-800">
              {bannerError}
            </div>
          )}

          {loading ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#cfe0d2] bg-[#f8fbf8] py-12 text-center">
              <div className="h-7 w-7 animate-spin border-2 border-[#dce8dd] border-t-[#176b3c]" />
              <p className="mt-3 text-xs font-extrabold text-[#193326]">
                Preparing {rows.length} explanation drafts...
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500">
                Drafts appear here for review before anything publishes.
              </p>
            </div>
          ) : (
            rows.map((row, idx) => {
              const effOpts = getEffectiveOptions(row);
              const isSaved = row.status === "saved";
              const isSkipped = row.status === "skipped";
              return (
                <div
                  key={row.id}
                  data-admin-static-card="true"
                  className={`rounded-xl border p-3 ${
                    isSaved
                      ? "border-emerald-300 bg-emerald-50/40"
                      : isSkipped
                      ? "border-amber-200 bg-amber-50/40"
                      : "border-[#dce8dd] bg-white"
                  }`}
                >
                  {/* Row Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex min-w-0 flex-wrap items-center gap-2">
                      <input
                        type="checkbox"
                        checked={row.selected}
                        disabled={isSaved || isSkipped || savingAll || !row.draftExp.trim()}
                        onChange={(e) => {
                          const checked = e.target.checked;
                          setRows((prev) =>
                            prev.map((r) => (r.id === row.id ? { ...r, selected: checked } : r))
                          );
                        }}
                        className="h-4 w-4 accent-[#176b3c]"
                      />
                      <span className="text-xs font-black text-[#193326]">#{idx + 1}</span>
                      <span className="rounded bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-[#176b3c]">
                        {[row.examName, row.year, row.paper].filter(Boolean).join(" · ")}
                      </span>
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-700">
                        Key: {row.answerLabel}
                      </span>
                      <span className="truncate text-[10px] font-medium text-slate-500">
                        {row.id}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {row.status === "saved" && (
                        <span className="bg-emerald-100 px-2 py-0.5 text-[10px] font-extrabold text-emerald-900">
                          Saved
                        </span>
                      )}
                      {row.status === "saving" && (
                        <span className="bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-700">
                          Saving...
                        </span>
                      )}
                      {row.status === "error" && (
                        <span className="bg-rose-100 px-2 py-0.5 text-[10px] font-extrabold text-rose-800">
                          Retry
                        </span>
                      )}
                      {!isSaved && !isSkipped && (
                        <button
                          type="button"
                          disabled={row.regenerating || savingAll}
                          onClick={() => void regenerateOne(row.id)}
                          className="rounded-lg border border-slate-200 bg-white px-2 py-0.5 text-[10px] font-bold text-slate-600 hover:border-[#176b3c] hover:text-[#176b3c] disabled:opacity-50"
                        >
                          {row.regenerating ? "Drafting..." : "Regenerate"}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Question + Options */}
                  <p className="mt-1.5 text-xs font-bold text-[#193326]">{row.question}</p>
                  <div className="mt-1.5 grid gap-1.5 sm:grid-cols-2 lg:grid-cols-4">
                    {OPTION_LABELS.map((label, optIdx) => {
                      const rawHasVal = Boolean(row.options[optIdx] || row.optionsOr[optIdx]);
                      const isKey = row.answerIndex === optIdx;
                      return (
                        <div
                          key={label}
                          className={`rounded-lg border px-2 py-1 text-[11px] ${
                            isKey
                              ? "border-emerald-300 bg-emerald-50/80 font-bold text-emerald-950"
                              : !effOpts[optIdx]
                              ? "border-amber-300 bg-amber-50 text-amber-900"
                              : "border-slate-200 bg-slate-50/60 text-slate-700"
                          }`}
                        >
                          <span className="mr-1 font-black">{label}.</span>
                          {!rawHasVal ? (
                            <input
                              type="text"
                              value={row.optOverrides[optIdx] ?? ""}
                              onChange={(e) => {
                                const v = e.target.value;
                                setRows((prev) =>
                                  prev.map((r) =>
                                    r.id === row.id
                                      ? { ...r, optOverrides: { ...r.optOverrides, [optIdx]: v } }
                                      : r
                                  )
                                );
                              }}
                              placeholder={`Option ${label}...`}
                              className="w-full rounded border border-amber-300 bg-white px-1 py-0.5 text-[11px] font-medium text-slate-800 outline-none focus:border-[#176b3c]"
                            />
                          ) : (
                            <span>{row.options[optIdx] || row.optionsOr[optIdx]}</span>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {row.note && (
                    <p
                      className={`mt-1.5 text-[11px] font-semibold ${
                        row.status === "saved"
                          ? "text-[#176b3c]"
                          : row.status === "error"
                          ? "text-rose-700"
                          : "text-amber-800"
                      }`}
                    >
                      {row.note}
                    </p>
                  )}

                  {!isSkipped && (
                    <div className="mt-2 space-y-2">
                      <div>
                        <div className="mb-0.5 flex items-center justify-between text-[10px] font-bold text-slate-500">
                          <span>Main Explanation</span>
                          <span>{countWords(row.draftExp)} words</span>
                        </div>
                        <textarea
                          rows={2}
                          disabled={isSaved || savingAll}
                          value={row.draftExp}
                          onChange={(e) => {
                            const val = e.target.value;
                            setRows((prev) =>
                              prev.map((r) => (r.id === row.id ? { ...r, draftExp: val } : r))
                            );
                          }}
                          className="w-full rounded-lg border border-[#cfe0d2] bg-white px-2.5 py-1.5 text-xs leading-snug text-slate-800 outline-none focus:border-[#176b3c]"
                        />
                      </div>
                      <div className="grid gap-1.5 sm:grid-cols-2">
                        {OPTION_LABELS.map((label, optIdx) => (
                          <input
                            key={label}
                            type="text"
                            disabled={isSaved || savingAll}
                            value={row.draftOpts[optIdx]}
                            onChange={(e) => {
                              const val = e.target.value;
                              setRows((prev) =>
                                prev.map((r) => {
                                  if (r.id !== row.id) return r;
                                  const next: [string, string, string, string] = [...r.draftOpts];
                                  next[optIdx] = val;
                                  return { ...r, draftOpts: next };
                                })
                              );
                            }}
                            placeholder={`Option ${label} note...`}
                            className="w-full rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] text-slate-700 outline-none focus:border-[#176b3c]"
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#dce8dd] bg-[#f8fbf8] px-4 py-2.5">
          <div className="flex items-center gap-2 text-[11px] font-medium text-slate-500">
            <span>Review before saving. Unchecked items remain pending.</span>
            <button
              type="button"
              disabled={loading || savingAll || readyCount === 0}
              onClick={() => {
                const pickAll = selectedValidCount < readyCount;
                setRows((prev) =>
                  prev.map((r) => {
                    if (r.status !== "ready") return r;
                    const ok = getEffectiveOptions(r).every(Boolean);
                    return { ...r, selected: pickAll && ok };
                  })
                );
              }}
              className="font-bold text-[#176b3c] hover:underline disabled:opacity-50"
            >
              {selectedValidCount < readyCount ? "Select Ready" : "Clear Selection"}
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={savingAll}
              onClick={() => {
                abortRef.current?.abort();
                onClose();
              }}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              Close
            </button>
            <button
              type="button"
              disabled={loading || savingAll || selectedValidCount === 0}
              onClick={() => void handleSaveSelected()}
              data-keep-white="true"
              style={{ color: "#ffffff" }}
              className="rounded-lg bg-[#176b3c] px-4 py-1.5 text-xs font-extrabold text-white transition hover:bg-[#135731] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {savingAll
                ? "Saving Selected..."
                : `Approve & Save (${selectedValidCount})`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}