"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  Lock,
  Unlock,
  Sparkles,
  Trash2,
  Plus,
  RefreshCw,
  ChevronDown,
  ChevronRight,
  Search,
  Eye,
  Database,
  CheckCircle2,
} from "lucide-react";

type MatchType =
  | "exact_subtopic"
  | "exact_subj_subtopic"
  | "topic_subtopic"
  | "exact_topic"
  | "keyword";

interface PreviewRow {
  noteId: string;
  title: string;
  subject?: string;
  topic?: string;
  previews: Array<{
    sectionIndex: number;
    sectionId: string;
    heading: string;
    subTopic?: string;
    locked: boolean;
    brokenTokenIds: string[];
    existingTokens: Array<{ id: string; label: string; question?: string }>;
    suggestion: {
      pyqId: string;
      label: string;
      score: number;
      reason: string;
      matchType: MatchType;
      matchCount: number;
      question: string;
      pyqSubject: string;
      pyqTopic: string;
      pyqSubtopic: string;
    } | null;
  }>;
}

interface PyqSearchHit {
  id: string;
  label: string;
  examName: string;
  year: string;
  subject: string;
  topic: string;
  subtopic?: string;
  question: string;
}

type FilterMode = "all" | "exact" | "suggested" | "tagged" | "untagged" | "broken";

function matchBadge(t: MatchType) {
  if (t === "exact_subtopic") {
    return { text: "Exact Subtopic", cls: "border-emerald-300 bg-emerald-50 text-[#176b3c]" };
  }
  if (t === "exact_subj_subtopic") {
    return { text: "Subject + Subtopic", cls: "border-emerald-200 bg-emerald-50/70 text-[#176b3c]" };
  }
  if (t === "topic_subtopic") {
    return { text: "Topic + Subtopic", cls: "border-teal-200 bg-teal-50 text-teal-800" };
  }
  if (t === "exact_topic") {
    return { text: "Exact Topic", cls: "border-blue-200 bg-blue-50 text-blue-800" };
  }
  return { text: "Keyword Fallback", cls: "border-amber-200 bg-amber-50 text-amber-800" };
}

export function NotePyqSyncDrawer({
  noteId,
  inline = false,
  onClose,
  onSaved,
}: {
  noteId?: string;
  inline?: boolean;
  onClose?: () => void;
  onSaved: () => void;
}) {
  const [threshold, setThreshold] = useState(4);
  const [loading, setLoading] = useState(false);
  const [rows, setRows] = useState<PreviewRow[]>([]);
  const [bankInfo, setBankInfo] = useState<{ source: string; count: number; warning?: string } | null>(null);
  const [status, setStatus] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<FilterMode>("all");
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [activePreview, setActivePreview] = useState<
    Record<string, { label: string; meta?: string; question: string } | null>
  >({});

  const [pyqQuery, setPyqQuery] = useState<Record<string, string>>({});
  const [pyqHits, setPyqHits] = useState<Record<string, PyqSearchHit[]>>({});
  const [searchingKey, setSearchingKey] = useState<string | null>(null);
  const timersRef = useRef<Record<string, ReturnType<typeof setTimeout>>>({});

  function handlePyqSearchChange(secKey: string, val: string) {
    setPyqQuery((prev) => ({ ...prev, [secKey]: val }));
    if (timersRef.current[secKey]) clearTimeout(timersRef.current[secKey]);
    const trimmed = val.trim();
    if (trimmed.length < 2) {
      setPyqHits((prev) => ({ ...prev, [secKey]: [] }));
      return;
    }
    timersRef.current[secKey] = setTimeout(async () => {
      setSearchingKey(secKey);
      try {
        const res = await fetch(`/api/admin/notes/pyq-sync?q=${encodeURIComponent(trimmed)}`, {
          credentials: "include",
        });
        const json = await res.json();
        if (json.success && Array.isArray(json.results)) {
          setPyqHits((prev) => ({ ...prev, [secKey]: json.results }));
          if (typeof json.bankCount === "number") {
            setBankInfo({
              source: json.bankSource || "supabase",
              count: json.bankCount,
              warning: json.warning,
            });
          }
        }
      } catch {
        setPyqHits((prev) => ({ ...prev, [secKey]: [] }));
      } finally {
        setSearchingKey((cur) => (cur === secKey ? null : cur));
      }
    }, 250);
  }

  async function runSync(
    mode: "preview" | "apply" | "apply-exact" | "override",
    sectionEdits?: Array<{
      sectionIndex: number;
      action: "add" | "replace" | "remove" | "lock" | "unlock";
      pyqId?: string;
      targetId?: string;
    }>,
    targetNoteId?: string,
    forceRefresh = false
  ) {
    setLoading(true);
    setStatus("");
    setError("");
    try {
      const res = await fetch("/api/admin/notes/pyq-sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          mode,
          noteId: targetNoteId || noteId,
          threshold,
          forceRefresh,
          sectionEdits,
        }),
      });
      const raw = await res.text();
      let json: {
        success?: boolean;
        error?: string;
        bankSource?: string;
        bankCount?: number;
        warning?: string;
        report?: PreviewRow[];
      } = {};
      try {
        json = JSON.parse(raw);
      } catch {
        setError(`API returned non-JSON (${res.status}). Check server terminal.`);
        return;
      }
      if (!res.ok || !json.success) {
        setError(json.error || `Sync failed (HTTP ${res.status})`);
        return;
      }
      if (typeof json.bankCount === "number") {
        setBankInfo({
          source: json.bankSource || "supabase",
          count: json.bankCount,
          warning: json.warning,
        });
      }
      const nextRows = Array.isArray(json.report) ? json.report : [];
      if (targetNoteId && nextRows.length === 1) {
        setRows((prev) => prev.map((r) => (r.noteId === nextRows[0].noteId ? nextRows[0] : r)));
      } else {
        setRows(nextRows);
      }
      if (mode === "preview") {
        setStatus(
          `Scanned ${nextRows.length} note${nextRows.length === 1 ? "" : "s"} against ${(json.bankCount ?? 0).toLocaleString("en-IN")} PYQs.`
        );
      } else if (mode === "apply-exact") {
        setStatus("Exact Subject/Topic/Subtopic matches applied.");
        onSaved();
      } else if (mode === "apply") {
        setStatus("All suggested matches applied.");
        onSaved();
      } else {
        setStatus("Manual override saved.");
        onSaved();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Network error while syncing.");
    } finally {
      setLoading(false);
    }
  }

  const stats = useMemo(() => {
    let sections = 0;
    let exact = 0;
    let suggested = 0;
    let tagged = 0;
    let broken = 0;
    for (const r of rows) {
      for (const p of r.previews) {
        sections++;
        if (p.suggestion && !p.locked) {
          suggested++;
          if (p.suggestion.matchType !== "keyword") exact++;
        }
        if (p.existingTokens.length > 0) tagged++;
        if (p.brokenTokenIds.length > 0) broken += p.brokenTokenIds.length;
      }
    }
    return { notes: rows.length, sections, exact, suggested, tagged, broken };
  }, [rows]);

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return rows.filter((r) => {
      const hay = `${r.title} ${r.subject || ""} ${r.topic || ""}`.toLowerCase();
      if (q && !hay.includes(q)) return false;
      if (filter === "exact") {
        return r.previews.some((p) => p.suggestion && !p.locked && p.suggestion.matchType !== "keyword");
      }
      if (filter === "suggested") return r.previews.some((p) => p.suggestion && !p.locked);
      if (filter === "tagged") return r.previews.some((p) => p.existingTokens.length > 0);
      if (filter === "broken") return r.previews.some((p) => p.brokenTokenIds.length > 0);
      if (filter === "untagged") return r.previews.some((p) => p.existingTokens.length === 0);
      return true;
    });
  }, [rows, search, filter]);

  function toggleAll(open: boolean) {
    const next: Record<string, boolean> = {};
    for (const r of filteredRows) next[r.noteId] = open;
    setExpanded(next);
  }

  return (
    <div className={inline ? "w-full" : "fixed inset-0 z-50 flex justify-end bg-slate-900/40"}>
      <div
        className={
          inline
            ? "flex w-full flex-col overflow-hidden rounded-2xl border border-[#dce8dd] bg-white shadow-xs"
            : "flex h-full w-full max-w-3xl flex-col bg-white shadow-2xl"
        }
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b px-5 py-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">Notes ↔ PYQ Sync Studio</h2>
            <p className="text-xs text-slate-500">
              Structured Subject → Topic → Subtopic matching across the live Supabase PYQ bank
            </p>
          </div>
          <div className="flex items-center gap-2">
            {bankInfo && (
              <span
                title={bankInfo.warning || "Live PYQ bank loaded"}
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
                  bankInfo.source === "supabase"
                    ? "border-emerald-200 bg-emerald-50 text-[#176b3c]"
                    : "border-amber-200 bg-amber-50 text-amber-800"
                }`}
              >
                <Database className="h-3 w-3" />
                {bankInfo.count.toLocaleString("en-IN")} PYQs ({bankInfo.source})
              </span>
            )}
            {!inline && onClose && (
              <button onClick={onClose} className="rounded-lg border px-3 py-1.5 text-xs font-semibold">
                Close
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 border-b bg-slate-50 px-5 py-3">
          <label className="text-xs font-semibold text-slate-700" title="Used only for same-subject keyword fallback">
            Fallback Score ≥{" "}
            <input
              type="number"
              min={1}
              max={15}
              value={threshold}
              onChange={(e) => setThreshold(Number(e.target.value) || 4)}
              className="ml-1 w-14 rounded border bg-white px-2 py-1 text-xs"
            />
          </label>
          <button
            disabled={loading}
            onClick={() => void runSync("preview")}
            className="inline-flex items-center gap-1.5 rounded-lg border bg-white px-3 py-1.5 text-xs font-semibold hover:bg-slate-100 disabled:opacity-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} /> Dry-Run Preview
          </button>
          <button
            disabled={loading}
            onClick={() => void runSync("preview", undefined, undefined, true)}
            className="inline-flex items-center gap-1.5 rounded-lg border bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 disabled:opacity-50"
            title="Reload latest PYQs from Supabase"
          >
            Refresh Bank
          </button>
          <button
            disabled={loading || stats.exact === 0}
            onClick={() => void runSync("apply-exact")}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#176b3c] px-3.5 py-1.5 text-xs font-semibold text-white disabled:opacity-50"
          >
            <CheckCircle2 className="h-3.5 w-3.5" /> Apply Exact ({stats.exact})
          </button>
          <button
            disabled={loading || stats.suggested === 0}
            onClick={() => void runSync("apply")}
            className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-[#176b3c] hover:bg-emerald-100 disabled:opacity-50"
          >
            <Sparkles className="h-3.5 w-3.5" /> Apply All ({stats.suggested})
          </button>
          {status && <span className="text-xs font-medium text-[#176b3c]">{status}</span>}
          {error && (
            <span className="rounded-md border border-rose-200 bg-rose-50 px-2.5 py-1 text-xs font-medium text-rose-700">
              {error}
            </span>
          )}
          {bankInfo?.warning && !error && (
            <span className="rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-800">
              {bankInfo.warning}
            </span>
          )}
        </div>

        {rows.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-b bg-white px-5 py-3">
            <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold">
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-slate-700">
                Notes: {stats.notes}
              </span>
              <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[#176b3c]">
                Exact Tags: {stats.exact}
              </span>
              <span className="rounded-full bg-teal-50 px-2.5 py-1 text-teal-800">
                Suggested: {stats.suggested}
              </span>
              <span className="rounded-full bg-blue-50 px-2.5 py-1 text-blue-700">
                Tagged: {stats.tagged}/{stats.sections}
              </span>
              {stats.broken > 0 && (
                <span className="rounded-full bg-amber-50 px-2.5 py-1 text-amber-700">
                  Broken: {stats.broken}
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Filter notes/subject/topic..."
                  className="w-48 rounded-lg border bg-slate-50 py-1 pl-8 pr-2.5 text-xs focus:bg-white"
                />
              </div>

              {(["all", "exact", "suggested", "tagged", "untagged", "broken"] as FilterMode[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setFilter(m)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-bold capitalize ${
                    filter === m
                      ? "bg-[#176b3c] text-white"
                      : "border bg-white text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {m}
                </button>
              ))}

              <button
                type="button"
                onClick={() => toggleAll(true)}
                className="rounded-lg border px-2 py-1 text-[11px] font-semibold text-slate-600 hover:bg-slate-50"
              >
                Expand All
              </button>
              <button
                type="button"
                onClick={() => toggleAll(false)}
                className="rounded-lg border px-2 py-1 text-[11px] font-semibold text-slate-600 hover:bg-slate-50"
              >
                Collapse
              </button>
            </div>
          </div>
        )}

        <div className={inline ? "space-y-2.5 p-5" : "flex-1 space-y-2.5 overflow-y-auto p-5"}>
          {rows.length === 0 ? (
            <p className="py-10 text-center text-xs text-slate-500">
              Click <strong>Dry-Run Preview</strong> to match study notes against all Supabase PYQs by Subject, Topic &amp; Subtopic.
            </p>
          ) : filteredRows.length === 0 ? (
            <p className="py-8 text-center text-xs text-slate-500">No notes match this filter.</p>
          ) : (
            filteredRows.map((r) => {
              const isOpen = Boolean(expanded[r.noteId]);
              const exactCount = r.previews.filter(
                (p) => p.suggestion && !p.locked && p.suggestion.matchType !== "keyword"
              ).length;
              const sugCount = r.previews.filter((p) => p.suggestion && !p.locked).length;
              const tagCount = r.previews.filter((p) => p.existingTokens.length > 0).length;
              const brokenCount = r.previews.reduce((acc, p) => acc + p.brokenTokenIds.length, 0);

              return (
                <div key={r.noteId} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                  <button
                    type="button"
                    onClick={() =>
                      setExpanded((prev) => ({ ...prev, [r.noteId]: !prev[r.noteId] }))
                    }
                    className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left hover:bg-slate-50"
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      {isOpen ? (
                        <ChevronDown className="h-4 w-4 shrink-0 text-slate-500" />
                      ) : (
                        <ChevronRight className="h-4 w-4 shrink-0 text-slate-500" />
                      )}
                      <div className="min-w-0">
                        <div className="truncate text-sm font-bold text-slate-900">{r.title}</div>
                        {(r.subject || r.topic) && (
                          <div className="truncate text-[11px] text-slate-500">
                            {r.subject || "—"} &rsaquo; {r.topic || "—"}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex shrink-0 flex-wrap items-center gap-1.5 text-[11px] font-semibold">
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-slate-600">
                        {tagCount}/{r.previews.length} tagged
                      </span>
                      {exactCount > 0 && (
                        <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[#176b3c]">
                          +{exactCount} exact
                        </span>
                      )}
                      {sugCount > exactCount && (
                        <span className="rounded-full bg-amber-50 px-2 py-0.5 text-amber-700">
                          +{sugCount - exactCount} kw
                        </span>
                      )}
                      {brokenCount > 0 && (
                        <span className="rounded-full bg-rose-50 px-2 py-0.5 text-rose-700">
                          {brokenCount} broken
                        </span>
                      )}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="space-y-2.5 border-t bg-slate-50/60 p-4">
                      {r.previews.map((p) => {
                        const key = `${r.noteId}:${p.sectionIndex}`;
                        const hits = pyqHits[key] || [];
                        const previewBox = activePreview[key];
                        const badge = p.suggestion ? matchBadge(p.suggestion.matchType) : null;

                        return (
                          <div key={p.sectionId} className="rounded-lg border bg-white p-3 text-xs">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <div className="font-semibold text-slate-800">
                                  {p.sectionIndex + 1}. {p.heading}
                                </div>
                                {p.subTopic && (
                                  <div className="mt-0.5 text-[11px] text-slate-500">
                                    Subtopic tag: <span className="font-medium text-slate-700">{p.subTopic}</span>
                                  </div>
                                )}
                              </div>
                              <button
                                onClick={() =>
                                  void runSync(
                                    "override",
                                    [
                                      {
                                        sectionIndex: p.sectionIndex,
                                        action: p.locked ? "unlock" : "lock",
                                      },
                                    ],
                                    r.noteId
                                  )
                                }
                                className="inline-flex shrink-0 items-center gap-1 rounded border bg-white px-2 py-0.5 font-semibold"
                              >
                                {p.locked ? <Lock className="h-3 w-3" /> : <Unlock className="h-3 w-3" />}
                                {p.locked ? "Locked" : "Lock"}
                              </button>
                            </div>

                            {p.brokenTokenIds.length > 0 && (
                              <p className="mt-1 text-rose-700">
                                Broken PYQ IDs (not in Supabase bank) → {p.brokenTokenIds.join(", ")}
                              </p>
                            )}

                            <div className="mt-2 flex flex-wrap gap-1.5">
                              {p.existingTokens.map((t) => (
                                <span
                                  key={t.id}
                                  title={t.question || "No question text found"}
                                  className="inline-flex items-center gap-1.5 rounded-full border bg-slate-50 px-2.5 py-0.5 font-medium"
                                >
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setActivePreview((prev) => ({
                                        ...prev,
                                        [key]:
                                          prev[key]?.label === t.label
                                            ? null
                                            : {
                                                label: t.label,
                                                question:
                                                  t.question || "Question text not found in PYQ bank.",
                                              },
                                      }))
                                    }
                                    className="inline-flex items-center gap-1 hover:text-[#176b3c]"
                                  >
                                    <Eye className="h-3 w-3 text-slate-400" />
                                    {t.label}
                                  </button>
                                  <button
                                    onClick={() =>
                                      void runSync(
                                        "override",
                                        [
                                          {
                                            sectionIndex: p.sectionIndex,
                                            action: "remove",
                                            targetId: t.id,
                                          },
                                        ],
                                        r.noteId
                                      )
                                    }
                                    title="Remove"
                                  >
                                    <Trash2 className="h-3 w-3 text-rose-600" />
                                  </button>
                                </span>
                              ))}
                            </div>

                            {p.suggestion && !p.locked && badge && (
                              <div className={`mt-2 flex flex-wrap items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5 ${badge.cls}`}>
                                <button
                                  type="button"
                                  title={p.suggestion.question}
                                  onClick={() =>
                                    setActivePreview((prev) => ({
                                      ...prev,
                                      [key]:
                                        prev[key]?.label === p.suggestion?.label
                                          ? null
                                          : {
                                              label: p.suggestion!.label,
                                              meta: `${p.suggestion!.pyqSubject} > ${p.suggestion!.pyqTopic} > ${p.suggestion!.pyqSubtopic || "—"}`,
                                              question: p.suggestion!.question,
                                            },
                                    }))
                                  }
                                  className="inline-flex flex-1 items-start gap-1.5 text-left hover:underline"
                                >
                                  <Eye className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                                  <span>
                                    <span className="mr-1.5 rounded border border-current/25 bg-white/70 px-1.5 py-0.5 text-[10px] font-bold">
                                      {badge.text} · {p.suggestion.matchCount} PYQs
                                    </span>
                                    <strong>{p.suggestion.label}</strong>{" "}
                                    <span className="opacity-80">
                                      ({p.suggestion.pyqSubtopic || p.suggestion.pyqTopic})
                                    </span>
                                  </span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    void runSync(
                                      "override",
                                      [
                                        {
                                          sectionIndex: p.sectionIndex,
                                          action: "add",
                                          pyqId: p.suggestion!.pyqId,
                                        },
                                      ],
                                      r.noteId
                                    )
                                  }
                                  className="shrink-0 rounded-md bg-[#176b3c] px-2.5 py-1 text-[11px] font-bold text-white"
                                >
                                  Attach
                                </button>
                              </div>
                            )}

                            {previewBox && (
                              <div className="mt-2 rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-[11px] text-slate-700">
                                <div className="mb-1 flex items-center justify-between font-bold text-slate-900">
                                  <span>{previewBox.label}</span>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setActivePreview((prev) => ({ ...prev, [key]: null }))
                                    }
                                    className="text-slate-400 hover:text-slate-700"
                                  >
                                    Hide
                                  </button>
                                </div>
                                {previewBox.meta && (
                                  <p className="mb-1 text-[10px] font-semibold text-[#176b3c]">
                                    {previewBox.meta}
                                  </p>
                                )}
                                <p className="leading-relaxed">{previewBox.question}</p>
                              </div>
                            )}

                            <div className="relative mt-2">
                              <div className="flex items-center gap-2">
                                <div className="relative flex-1">
                                  <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                                  <input
                                    value={pyqQuery[key] || ""}
                                    onChange={(e) => handlePyqSearchChange(key, e.target.value)}
                                    placeholder="Search all 10,285 PYQs by question, topic, subtopic, exam or ID..."
                                    className="w-full rounded border bg-slate-50 py-1.5 pl-8 pr-2.5 focus:bg-white"
                                  />
                                </div>
                                {searchingKey === key && (
                                  <span className="text-[11px] text-slate-400">Searching...</span>
                                )}
                              </div>

                              {hits.length > 0 && (
                                <div className="mt-1 max-h-52 space-y-1 overflow-y-auto rounded-lg border border-slate-200 bg-white p-1.5 shadow-md">
                                  {hits.map((hit) => {
                                    const firstToken = p.existingTokens[0];
                                    const alreadyAttached = p.existingTokens.some((t) => t.id === hit.id);
                                    const applyHit = (action: "add" | "replace") => {
                                      setPyqQuery((prev) => ({ ...prev, [key]: "" }));
                                      setPyqHits((prev) => ({ ...prev, [key]: [] }));
                                      void runSync(
                                        "override",
                                        [
                                          {
                                            sectionIndex: p.sectionIndex,
                                            action,
                                            ...(action === "replace" && firstToken
                                              ? { targetId: firstToken.id }
                                              : {}),
                                            pyqId: hit.id,
                                          },
                                        ],
                                        r.noteId
                                      );
                                    };

                                    return (
                                      <div
                                        key={hit.id}
                                        className="flex w-full items-start justify-between gap-2 rounded-md p-2 text-left hover:bg-emerald-50/70"
                                      >
                                        <div className="min-w-0 flex-1">
                                          <div className="font-bold text-[#176b3c]">
                                            {hit.label}{" "}
                                            <span className="font-normal text-slate-500">
                                              · {hit.subject}
                                              {hit.topic ? ` > ${hit.topic}` : ""}
                                              {hit.subtopic ? ` > ${hit.subtopic}` : ""}
                                            </span>
                                          </div>
                                          <p className="mt-0.5 line-clamp-2 text-[11px] text-slate-700">
                                            {hit.question}
                                          </p>
                                        </div>
                                        <div className="flex shrink-0 items-center gap-1.5 pt-0.5">
                                          <button
                                            type="button"
                                            disabled={loading || alreadyAttached}
                                            onClick={() => applyHit("add")}
                                            title={alreadyAttached ? "Already attached to this section" : "Add alongside existing PYQs"}
                                            className="inline-flex items-center gap-0.5 rounded border border-emerald-200 bg-white px-2 py-1 text-[11px] font-semibold text-[#176b3c] hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-50"
                                          >
                                            <Plus className="h-3 w-3" /> {alreadyAttached ? "Added" : "Add"}
                                          </button>
                                          {firstToken && (
                                            <button
                                              type="button"
                                              disabled={loading || alreadyAttached}
                                              onClick={() => applyHit("replace")}
                                              title={`Replace ${firstToken.label}`}
                                              className="inline-flex items-center gap-0.5 rounded border border-amber-200 bg-amber-50 px-2 py-1 text-[11px] font-semibold text-amber-800 hover:bg-amber-100 disabled:cursor-not-allowed disabled:opacity-50"
                                            >
                                              <RefreshCw className="h-3 w-3" /> Replace
                                            </button>
                                          )}
                                        </div>
                                      </div>
                                    );
                                  })}
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
