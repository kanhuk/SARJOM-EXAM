"use client";

import { AdminNoticeBanner } from "@/components/admin/AdminNoticeBanner";
import { adminTabClass } from "@/lib/adminTabStyles";
import * as syllabusCatalogMod from "@/data/examSyllabusCatalog";
import type { ExamSyllabusRecord } from "@/data/examSyllabusCatalog";
import { ALL_EXAM_SYLLABI } from "@/data/examSyllabusCatalog";
import React, { useEffect, useMemo, useState } from "react";

type SyllabusRec = {
  id: string;
  title: string;
  description: string;
  state_code?: string;
  source?: "database" | "catalog";
  metadata?: {
    examName?: string;
    conductingBody?: string;
    summary?: string;
    papersCount?: number;
    topics?: string[];
  };
};

type SyllabusTab = "manage" | "editor" | "json";

function shortBodyLabel(raw: string): string {
  const s = (raw || "").trim();
  if (!s) return "General";
  const paren = s.match(/\(([A-Za-z0-9/ &.-]{2,20})\)\s*$/);
  if (paren) return paren[1].trim();
  const map: Array<[RegExp, string]> = [
    [/odisha public service commission/i, "OPSC"],
    [/odisha sub-?ordinate staff selection/i, "OSSSC"],
    [/odisha uniformed services/i, "OUSSSC"],
    [/odisha staff selection commission/i, "OSSC"],
    [/union public service commission/i, "UPSC"],
    [/staff selection commission/i, "SSC"],
    [/national testing agency/i, "NTA"],
    [/institute of banking personnel/i, "IBPS"],
    [/railway recruitment/i, "RRB"],
    [/state bank of india/i, "SBI"],
    [/reserve bank of india/i, "RBI"],
    [/national bank for agriculture/i, "NABARD"],
    [/small industries development bank/i, "SIDBI"],
    [/indian armed forces/i, "Defence"],
    [/gate committee|iisc/i, "GATE"],
    [/ojee committee/i, "OJEE"],
    [/kendriya vidyalaya|navodaya/i, "KVS/NVS"],
    [/board of secondary education.*odisha/i, "BSE Odisha"],
  ];
  for (const [re, short] of map) {
    if (re.test(s)) return short;
  }
  return s.length > 22 ? s.slice(0, 20).trim() + "…" : s;
}

function shortExamLabel(raw: string): string {
  return (raw || "")
    .replace(/\s*[-–—|:]\s*syllabus\b.*$/i, "")
    .replace(/\bsyllabus\s*20\d{2}\b.*$/i, "")
    .replace(/\s*\((?:Prelims?|Mains?|Tier-?[I123]+|CBT|OMR|CGLRE)\)/gi, "")
    .replace(/\s+Examination$/i, "")
    .trim();
}

function normalizeKey(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function getCatalogTopics(rec: ExamSyllabusRecord): string[] {
  const out: string[] = [];
  for (const paper of rec.metadata?.papers || []) {
    for (const unit of paper.units || []) {
      for (const topic of unit.topics || []) {
        const clean = String(topic || "").trim();
        if (clean) out.push(clean);
      }
    }
  }
  return out;
}

function getCatalogSourceList(): ExamSyllabusRecord[] {
  const mod = syllabusCatalogMod as Record<string, unknown>;
  const candidates = [
    mod.EXAM_SYLLABUS_CATALOG,
    mod.examSyllabusCatalog,
    mod.SYLLABUS_CATALOG,
    mod.default,
  ];
  for (const c of candidates) {
    if (Array.isArray(c)) return c as ExamSyllabusRecord[];
  }
  for (const val of Object.values(mod)) {
    if (Array.isArray(val) && val.length > 0 && typeof val[0] === "object" && val[0] !== null && "title" in val[0]) {
      return val as ExamSyllabusRecord[];
    }
  }
  return [];
}

function mapCatalogRecord(rec: ExamSyllabusRecord): SyllabusRec {
  const topics = getCatalogTopics(rec);
  const body = String(rec.conductingBody || "Official").trim();
  const stateCode = String(rec.stateCode || "").trim().toUpperCase();
  return {
    id: rec.id,
    title: rec.title.trim(),
    description: rec.description.trim(),
    state_code: stateCode || undefined,
    source: "catalog",
    metadata: {
      examName: rec.title.trim(),
      conductingBody: body,
      summary: rec.description.trim(),
      papersCount: rec.metadata?.papers?.length || 0,
      topics,
    },
  };
}

export default function SyllabusAdminPage() {
  const catalogRecords = useMemo(() => {
    const byKey = new Map<string, SyllabusRec>();
    for (const raw of ALL_EXAM_SYLLABI) {
      const mapped = mapCatalogRecord(raw);
      const key = normalizeKey(mapped.title || mapped.id);
      const existing = byKey.get(key);
      const nextScore = (mapped.metadata?.topics?.length || 0) + (mapped.metadata?.papersCount || 0) * 5;
      const prevScore = existing
        ? (existing.metadata?.topics?.length || 0) + (existing.metadata?.papersCount || 0) * 5
        : -1;
      if (!existing || nextScore > prevScore) {
        byKey.set(key, mapped);
      }
    }
    return Array.from(byKey.values());
  }, []);

  const [dbRecords, setDbRecords] = useState<SyllabusRec[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<SyllabusTab>("manage");

  // Cascading filters: Bodies -> Exams -> Search -> State -> Source
  const [bodyFilter, setBodyFilter] = useState("ALL");
  const [examFilter, setExamFilter] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [stateFilter, setStateFilter] = useState("ALL");
  const [sourceFilter, setSourceFilter] = useState<"ALL" | "database" | "catalog">("ALL");

  // Editor form state
  const [examName, setExamName] = useState("");
  const [conductingBody, setConductingBody] = useState("OPSC");
  const [stateCode, setStateCode] = useState("OD");
  const [summary, setSummary] = useState("");
  const [topicsText, setTopicsText] = useState("");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [copiedJson, setCopiedJson] = useState(false);

  async function loadSyllabi() {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/syllabus", { cache: "no-store" });
      const data = await res.json();
      if (data.success && Array.isArray(data.records)) {
        setDbRecords(
          (data.records as SyllabusRec[]).map((r) => ({
            ...r,
            source: "database",
          }))
        );
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadSyllabi();
  }, []);

  const records = useMemo(() => {
    const merged: SyllabusRec[] = [];
    const seen = new Set<string>();

    for (const rec of dbRecords) {
      const key = normalizeKey(rec.metadata?.examName || rec.title || rec.id);
      if (key) seen.add(key);
      merged.push(rec);
    }

    for (const rec of catalogRecords) {
      const key = normalizeKey(rec.metadata?.examName || rec.title || rec.id);
      if (key && seen.has(key)) continue;
      if (key) seen.add(key);
      merged.push(rec);
    }

    return merged;
  }, [dbRecords, catalogRecords]);

  function startEdit(rec: SyllabusRec) {
    const topics = rec.metadata?.topics || [];
    setExamName(shortExamLabel(rec.metadata?.examName || rec.title || ""));
    setConductingBody(shortBodyLabel(rec.metadata?.conductingBody || "OPSC"));
    setStateCode((rec.state_code || "OD").toUpperCase());
    setSummary(rec.metadata?.summary || rec.description || "");
    setTopicsText(topics.join("\n"));
    setMsg({
      ok: true,
      text: `Loaded "${shortExamLabel(rec.title)}" into editor. Save to publish a Live DB override.`,
    });
    setActiveTab("editor");
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMsg(null);
    try {
      const res = await fetch("/api/admin/syllabus", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ examName, conductingBody, stateCode, summary, topicsText }),
      });
      const data = await res.json();
      if (data.success) {
        setMsg({ ok: true, text: "Syllabus published live!" });
        setExamName("");
        setSummary("");
        setTopicsText("");
        setActiveTab("manage");
        await loadSyllabi();
      } else {
        setMsg({ ok: false, text: data.error || "Save failed." });
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    await fetch(`/api/admin/syllabus?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    setDbRecords((prev) => prev.filter((r) => r.id !== id));
  }

  const bodyOptions = useMemo(() => {
    const set = new Set<string>();
    for (const r of records) {
      const b = shortBodyLabel(r.metadata?.conductingBody || "");
      if (b) set.add(b);
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [records]);

  const examOptions = useMemo(() => {
    const set = new Set<string>();
    for (const r of records) {
      const b = shortBodyLabel(r.metadata?.conductingBody || "");
      if (bodyFilter !== "ALL" && b !== bodyFilter) continue;
      const eName = shortExamLabel(r.metadata?.examName || r.title || "");
      if (eName) set.add(eName);
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [records, bodyFilter]);

  const stateOptions = useMemo(() => {
    const set = new Set<string>();
    for (const r of records) {
      const s = (r.state_code || "").trim().toUpperCase();
      if (s) set.add(s);
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [records]);

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return records.filter((r) => {
      const source = r.source || "database";
      const body = shortBodyLabel(r.metadata?.conductingBody || "");
      const exam = shortExamLabel(r.metadata?.examName || r.title || "");
      const state = (r.state_code || "").trim().toUpperCase();
      if (sourceFilter !== "ALL" && source !== sourceFilter) return false;
      if (bodyFilter !== "ALL" && body !== bodyFilter) return false;
      if (examFilter !== "ALL" && exam !== examFilter) return false;
      if (stateFilter !== "ALL" && state !== stateFilter) return false;
      if (!q) return true;
      const topics = (r.metadata?.topics || []).join(" ");
      const hay = `${r.title} ${r.description || ""} ${body} ${r.metadata?.summary || ""} ${topics}`.toLowerCase();
      return hay.includes(q);
    });
  }, [records, bodyFilter, examFilter, searchQuery, stateFilter, sourceFilter]);

  const jsonExport = useMemo(() => JSON.stringify(filteredRecords, null, 2), [filteredRecords]);

  async function handleCopyJson() {
    if (typeof navigator === "undefined" || !navigator.clipboard) return;
    await navigator.clipboard.writeText(jsonExport);
    setCopiedJson(true);
    setTimeout(() => setCopiedJson(false), 2000);
  }

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-2xl font-black tracking-tight text-[#193326] sm:text-3xl">Syllabus Management</h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Synced with the public syllabus directory, catalog bodies, exams, and live database overrides.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#dce8dd] pb-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("manage")}
              className={adminTabClass(activeTab === "manage", "primary")}
            >
              Manage Syllabi ({records.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("editor")}
              className={adminTabClass(activeTab === "editor", "create")}
            >
              + Publish New Syllabus
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("json")}
              className={adminTabClass(activeTab === "json", "tool")}
            >
              JSON Snapshot
            </button>
          </div>
        </div>
      </div>

      <AdminNoticeBanner tone={msg?.ok ? "ok" : "err"} text={msg?.text} onClose={() => setMsg(null)} />

      {activeTab === "editor" && (
        <form
          onSubmit={handleSave}
          data-admin-static-card="true"
          className="space-y-4 rounded-2xl border border-[#dce8dd] bg-white p-5 sm:p-7"
        >
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-bold text-slate-700">Exam Name</label>
              <input
                type="text"
                value={examName}
                onChange={(e) => setExamName(e.target.value)}
                placeholder="e.g. OPSC ASO 2026"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700">Conducting Body</label>
              <input
                type="text"
                value={conductingBody}
                onChange={(e) => setConductingBody(e.target.value)}
                placeholder="OPSC / OSSC / OSSSC"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700">State Code</label>
              <input
                type="text"
                value={stateCode}
                onChange={(e) => setStateCode(e.target.value)}
                placeholder="OD"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700">Exam Pattern & Summary</label>
            <input
              type="text"
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Brief pattern overview (e.g. Paper I GS, Paper II Reasoning & Math, Paper III Language)..."
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700">Syllabus Topics (One per line)</label>
            <textarea
              rows={6}
              value={topicsText}
              onChange={(e) => setTopicsText(e.target.value)}
              placeholder={"General Awareness & Current Affairs\nHistory & Geography of Odisha\nIndian Polity & Economy\nLogical Reasoning & Quantitative Aptitude"}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              required
            />
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("manage")}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-teal-700 px-6 py-2.5 text-sm font-bold text-white hover:bg-teal-800 disabled:opacity-60"
            >
              {saving ? "Publishing..." : "Publish Syllabus Live"}
            </button>
          </div>
        </form>
      )}

      {activeTab === "json" && (
        <div
          data-admin-static-card="true"
          className="space-y-3 rounded-2xl border border-[#dce8dd] bg-white p-5 sm:p-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-bold text-[#193326]">
              Filtered Syllabus JSON ({filteredRecords.length} records)
            </h2>
            <button
              type="button"
              onClick={() => void handleCopyJson()}
              className="rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-1.5 text-xs font-bold text-indigo-700 hover:bg-indigo-100"
            >
              {copiedJson ? "Copied JSON" : "Copy JSON"}
            </button>
          </div>
          <pre className="max-h-[420px] overflow-auto rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-800">
            {jsonExport}
          </pre>
        </div>
      )}

      {activeTab === "manage" && (
        <div className="space-y-4">
          <div
            data-admin-static-card="true"
            className="grid gap-3 rounded-2xl border border-[#dce8dd] bg-white p-4 sm:grid-cols-2 lg:grid-cols-6"
          >
            <select
              aria-label="Filter by Conducting Body"
              value={bodyFilter}
              onChange={(e) => {
                setBodyFilter(e.target.value);
                setExamFilter("ALL");
              }}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 outline-none focus:border-[#176b3c]"
            >
              <option value="ALL">All Bodies ({bodyOptions.length})</option>
              {bodyOptions.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by Exam"
              value={examFilter}
              onChange={(e) => setExamFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 outline-none focus:border-[#176b3c]"
            >
              <option value="ALL">All Exams ({examOptions.length})</option>
              {examOptions.map((ex) => (
                <option key={ex} value={ex}>
                  {ex}
                </option>
              ))}
            </select>

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search exam, body, or topic..."
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800 outline-none focus:border-[#176b3c] focus:bg-white lg:col-span-2"
            />

            <select
              aria-label="Filter by State"
              value={stateFilter}
              onChange={(e) => setStateFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 outline-none focus:border-[#176b3c]"
            >
              <option value="ALL">All States</option>
              {stateOptions.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>

            <div className="flex items-center gap-2">
              <select
                aria-label="Filter by Source"
                value={sourceFilter}
                onChange={(e) => setSourceFilter(e.target.value as "ALL" | "database" | "catalog")}
                className="min-w-[120px] flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 outline-none focus:border-[#176b3c]"
              >
                <option value="ALL">All Sources</option>
                <option value="database">Live DB ({dbRecords.length})</option>
                <option value="catalog">Catalog ({catalogRecords.length})</option>
              </select>
              <button
                type="button"
                onClick={() => {
                  setBodyFilter("ALL");
                  setExamFilter("ALL");
                  setSearchQuery("");
                  setStateFilter("ALL");
                  setSourceFilter("ALL");
                  void loadSyllabi();
                }}
                className="shrink-0 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
              >
                Reset
              </button>
            </div>
          </div>

          <div
            data-admin-static-card="true"
            className="rounded-2xl border border-[#dce8dd] bg-white p-5 sm:p-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-bold text-[#193326]">
                Syllabi ({filteredRecords.length}
                {filteredRecords.length !== records.length ? ` of ${records.length}` : ""})
              </h2>
              <span className="text-xs font-semibold text-slate-500">
                {dbRecords.length} Live DB · {catalogRecords.length} Catalog
              </span>
            </div>

            {loading && dbRecords.length === 0 && catalogRecords.length === 0 ? (
              <p className="mt-3 text-xs text-slate-500">Loading syllabi...</p>
            ) : filteredRecords.length === 0 ? (
              <p className="mt-3 text-xs text-slate-500">No matching syllabi found.</p>
            ) : (
              <div className="mt-3 divide-y divide-slate-200">
                {filteredRecords.map((rec) => {
                  const topics = rec.metadata?.topics || [];
                  const papersCount = rec.metadata?.papersCount || 0;
                  const isDb = rec.source === "database";
                  return (
                    <div
                      key={rec.id}
                      data-admin-static-card="true"
                      className="flex flex-wrap items-start justify-between gap-3 py-3.5"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-sm font-bold text-slate-900">{shortExamLabel(rec.title)}</p>
                          <span
                            className={
                              isDb
                                ? "rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-[#176b3c]"
                                : "rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600"
                            }
                          >
                            {isDb ? "Live DB" : "Catalog"}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {shortBodyLabel(rec.metadata?.conductingBody || "General")}
                          {rec.state_code ? ` · ${rec.state_code}` : ""}
                          {papersCount > 0 ? ` · ${papersCount} papers` : ""} · {topics.length} topics
                        </p>
                        {topics.length > 0 && (
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {topics.slice(0, 6).map((t, idx) => (
                              <span
                                key={`${rec.id}-${idx}`}
                                className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-700"
                              >
                                {t}
                              </span>
                            ))}
                            {topics.length > 6 && (
                              <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-[#176b3c]">
                                +{topics.length - 6} more
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                          {isDb && (
                          <button
                            type="button"
                            onClick={() => void handleDelete(rec.id)}
                            className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100"
                          >
                            Delete
                          </button>
                        )}
                      
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => startEdit(rec)}
                          className="rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-xs font-bold text-amber-800 hover:bg-amber-100"
                        >
                          Edit
                        </button>
                      </div></div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
