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
} from "lucide-react";

interface PreviewRow {
  noteId: string;
  title: string;
  previews: Array<{
    sectionIndex: number;
    sectionId: string;
    heading: string;
    locked: boolean;
    brokenTokenIds: string[];
    existingTokens: Array<{ id: string; label: string; question?: string }>;
    suggestion: {
      pyqId: string;
      label: string;
      score: number;
      reason: string;
      question: string;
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
  question: string;
}

type FilterMode = "all" | "suggested" | "broken" | "untagged";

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
  const [status, setStatus] = useState<string>("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<FilterMode>("all");
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [activePreview, setActivePreview] = useState<Record<string, { label: string; question: string } | null>>({});

  // Live PYQ search per section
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
        }
      } finally {
        setSearchingKey((cur) => (cur === secKey ? null : cur));
      }
    }, 250);
  }

  async function runSync(
    mode: "preview" | "apply" | "override",
    sectionEdits?: Array<{
      sectionIndex: number;
      action: "add" | "replace" | "remove" | "lock" | "unlock";
      pyqId?: string;
      targetId?: string;
    }>,
    targetNoteId?: string
  ) {
    setLoading(true);
    setStatus("");
    try {
      const res = await fetch("/api/admin/notes/pyq-sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          mode,
          noteId: targetNoteId || noteId,
          threshold,
          sectionEdits,
        }),
      });
      const json = await res.json();
      if (!json.success) {
        setStatus(json.error || "Sync failed");
        return;
      }
      if (targetNoteId && Array.isArray(json.report) && json.report.length === 1) {
        const updated = json.report[0] as PreviewRow;
        setRows((prev) => prev.map((r) => (r.noteId === updated.noteId ? updated : r)));
      } else {
        setRows(json.report || []);
      }
      if (mode !== "preview") {
        setStatus(mode === "apply" ? "Verified matches applied." : "Manual override saved.");
        onSaved();
      }
    } finally {
      setLoading(false);
    }
  }

  const stats = useMemo(() => {
    let sections = 0;
    let suggested = 0;
    let tagged = 0;
    let broken = 0;
    for (const r of rows) {
      for (const p of r.previews) {
        sections++;
        if (p.suggestion && !p.locked) suggested++;
        if (p.existingTokens.length > 0) tagged++;
        if (p.brokenTokenIds.length > 0) broken += p.brokenTokenIds.length;
      }
    }
    return { notes: rows.length, sections, suggested, tagged, broken };
  }, [rows]);

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return rows.filter((r) => {
      if (q && !r.title.toLowerCase().includes(q)) return false;
      if (filter === "suggested") return r.previews.some((p) => p.suggestion && !p.locked);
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
            : "flex h-full w-full max-w-2xl flex-col bg-white shadow-2xl"
        }
      >
        <div className="flex items-center justify-between border-b px-5 py-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">Notes ↔ PYQ Sync Studio</h2>
            <p className="text-xs text-slate-500">
              Dry-run match, live PYQ search, question preview &amp; auto-sync on publish
            </p>
          </div>
          {!inline && onClose && (
            <button onClick={onClose} className="rounded-lg border px-3 py-1.5 text-xs font-semibold">
              Close
            </button>
          )}
        </div>

        {/* Action Toolbar */}
        <div className="flex flex-wrap items-center gap-2 border-b bg-slate-50 px-5 py-3">
          <label className="text-xs font-semibold text-slate-700">
            Score ≥{" "}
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
            className="inline-flex items-center gap-1.5 rounded-lg border bg-white px-3 py-1.5 text-xs font-semibold hover:bg-slate-100"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} /> Dry-Run Preview
          </button>
          <button
            disabled={loading || stats.suggested === 0}
            onClick={() => void runSync("apply")}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#176b3c] px-3.5 py-1.5 text-xs font-semibold text-white disabled:opacity-50"
          >
            <Sparkles className="h-3.5 w-3.5" /> Apply Verified ({stats.suggested})
          </button>
          {status && <span className="text-xs font-medium text-[#176b3c]">{status}</span>}
        </div>

        {/* Stats + Search + Filter Bar */}
        {rows.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-b bg-white px-5 py-3">
            <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold">
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-slate-700">
                Notes: {stats.notes}
              </span>
              <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[#176b3c]">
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
                  placeholder="Filter notes..."
                  className="w-44 rounded-lg border bg-slate-50 py-1 pl-8 pr-2.5 text-xs focus:bg-white"
                />
              </div>

              {(["all", "suggested", "untagged", "broken"] as FilterMode[]).map((m) => (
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

        {/* Collapsible Notes List */}
        <div className={inline ? "space-y-2.5 p-5" : "flex-1 space-y-2.5 overflow-y-auto p-5"}>
          {rows.length === 0 ? (
            <p className="py-10 text-center text-xs text-slate-500">
              Click <strong>Dry-Run Preview</strong> to scan study notes against the PYQ bank.
            </p>
          ) : filteredRows.length === 0 ? (
            <p className="py-8 text-center text-xs text-slate-500">No notes match this filter.</p>
          ) : (
            filteredRows.map((r) => {
              const isOpen = Boolean(expanded[r.noteId]);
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
                    <div className="flex items-center gap-2">
                      {isOpen ? (
                        <ChevronDown className="h-4 w-4 text-slate-500" />
                      ) : (
                        <ChevronRight className="h-4 w-4 text-slate-500" />
                      )}
                      <span className="text-sm font-bold text-slate-900">{r.title}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold">
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-slate-600">
                        {tagCount}/{r.previews.length} tagged
                      </span>
                      {sugCount > 0 && (
                        <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[#176b3c]">
                          +{sugCount} suggested
                        </span>
                      )}
                      {brokenCount > 0 && (
                        <span className="rounded-full bg-amber-50 px-2 py-0.5 text-amber-700">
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

                        return (
                          <div key={p.sectionId} className="rounded-lg border bg-white p-3 text-xs">
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-semibold text-slate-800">
                                {p.sectionIndex + 1}. {p.heading}
                              </span>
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
                                className="inline-flex items-center gap-1 rounded border bg-white px-2 py-0.5 font-semibold"
                              >
                                {p.locked ? (
                                  <Lock className="h-3 w-3" />
                                ) : (
                                  <Unlock className="h-3 w-3" />
                                )}
                                {p.locked ? "Locked" : "Lock"}
                              </button>
                            </div>

                            {p.brokenTokenIds.length > 0 && (
                              <p className="mt-1 text-amber-700">
                                Warning: broken PYQ IDs → {p.brokenTokenIds.join(", ")}
                              </p>
                            )}

                            {/* Existing Pills with Click/Hover Question Preview */}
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
                                                question: t.question || "Question text not available in local PYQ bank.",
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

                            {/* Suggested Match with Preview + 1-Click Attach */}
                            {p.suggestion && !p.locked && (
                              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-emerald-200 bg-emerald-50/60 px-2.5 py-1.5 text-[#176b3c]">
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
                                              question: p.suggestion!.question,
                                            },
                                    }))
                                  }
                                  className="inline-flex items-center gap-1 text-left hover:underline"
                                >
                                  <Eye className="h-3.5 w-3.5 shrink-0" />
                                  <span>
                                    Suggested: <strong>{p.suggestion.label}</strong> (score{" "}
                                    {p.suggestion.score}, {p.suggestion.reason})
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
                                  className="rounded-md bg-[#176b3c] px-2 py-0.5 text-[11px] font-bold text-white"
                                >
                                  Attach
                                </button>
                              </div>
                            )}

                            {/* Inline PYQ Question Preview Box */}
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
                                <p className="leading-relaxed">{previewBox.question}</p>
                              </div>
                            )}

                            {/* Live PYQ Search Dropdown */}
                            <div className="relative mt-2">
                              <div className="flex items-center gap-2">
                                <div className="relative flex-1">
                                  <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                                  <input
                                    value={pyqQuery[key] || ""}
                                    onChange={(e) => handlePyqSearchChange(key, e.target.value)}
                                    placeholder="Search PYQ by question, topic, exam or ID..."
                                    className="w-full rounded border bg-slate-50 py-1.5 pl-8 pr-2.5 focus:bg-white"
                                  />
                                </div>
                                {searchingKey === key && (
                                  <span className="text-[11px] text-slate-400">Searching...</span>
                                )}
                              </div>

                              {hits.length > 0 && (
                                <div className="mt-1 max-h-52 space-y-1 overflow-y-auto rounded-lg border border-slate-200 bg-white p-1.5 shadow-md">
                                  {hits.map((hit) => (
                                    <button
                                      key={hit.id}
                                      type="button"
                                      onClick={() => {
                                        setPyqQuery((prev) => ({ ...prev, [key]: "" }));
                                        setPyqHits((prev) => ({ ...prev, [key]: [] }));
                                        void runSync(
                                          "override",
                                          [
                                            {
                                              sectionIndex: p.sectionIndex,
                                              action: p.existingTokens.length ? "replace" : "add",
                                              targetId: p.existingTokens[0]?.id,
                                              pyqId: hit.id,
                                            },
                                          ],
                                          r.noteId
                                        );
                                      }}
                                      className="flex w-full items-start justify-between gap-2 rounded-md p-2 text-left hover:bg-emerald-50"
                                    >
                                      <div className="min-w-0 flex-1">
                                        <div className="font-bold text-[#176b3c]">
                                          {hit.label}{" "}
                                          <span className="font-normal text-slate-500">
                                            · {hit.subject} {hit.topic ? `/ ${hit.topic}` : ""}
                                          </span>
                                        </div>
                                        <p className="mt-0.5 line-clamp-2 text-[11px] text-slate-700">
                                          {hit.question}
                                        </p>
                                      </div>
                                      <span className="inline-flex shrink-0 items-center gap-0.5 rounded border border-emerald-200 bg-white px-2 py-0.5 text-[11px] font-semibold text-[#176b3c]">
                                        <Plus className="h-3 w-3" /> Attach
                                      </span>
                                    </button>
                                  ))}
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
