"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  BellPlus,
  Search,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Pencil,
  Trash2,
  Sparkles,
  RefreshCw,
} from "lucide-react";
import type { ExamStateGroup, ExamUpdateItem, ExamUpdateKind } from "@/data/examUpdatesCatalog";

type AdminUpdateRow = ExamUpdateItem & { source?: "supabase" | "catalog" };

const EMPTY_FORM = {
  id: "",
  slug: "",
  state: "Odisha" as ExamStateGroup,
  kind: "Notification" as ExamUpdateKind,
  examTag: "",
  title: "",
  shortNotice: "",
  authorId: "priyanshi-sahu",
  publishedOn: "",
  summary: "",
  metaDescription: "",
  syllabusSlug: "",
  pyqQuery: "",
  officialPortalLabel: "Official Commission Portal",
  officialPortalUrl: "https://www.opsc.gov.in",
  examHighlightsText:
    "Conducting Authority: Odisha Public Service Commission (OPSC)\nPost Name: \nAdvertisement No.: \nTotal Vacancies: \nExam / Last Date: ",
  overviewText: "",
  patternNotesText: "",
  syllabusPointsText: "",
  preparationPlanText: "",
  faqsText: "",
};

export default function AdminUpdatesStudioPage() {
  const [updates, setUpdates] = useState<AdminUpdateRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");
  const [rawNoticePaste, setRawNoticePaste] = useState("");
  const [form, setForm] = useState(EMPTY_FORM);
  const [activeTab, setActiveTab] = useState<"publish" | "list">("publish");
  const [statusMsg, setStatusMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  async function fetchUpdates() {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/updates", { cache: "no-store" });
      const data = await res.json();
      if (data.success && Array.isArray(data.updates)) {
        setUpdates(data.updates);
      }
    } catch {
      // Keep existing
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void fetchUpdates();
  }, []);

  const filteredList = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return updates;
    return updates.filter(
      (u) =>
        u.title.toLowerCase().includes(q) ||
        u.examTag.toLowerCase().includes(q) ||
        u.state.toLowerCase().includes(q) ||
        u.kind.toLowerCase().includes(q),
    );
  }, [updates, search]);

  function sanitizeHumanProse(text: string): string {
    return text
      .replace(/\s*[—–]\s*/g, ", ")
      .replace(/\s+-\s+/g, ", ")
      .replace(/,\s*,/g, ",");
  }

  function handleSmartParseNotice() {
    const raw = rawNoticePaste.trim();
    if (!raw) return;

    // 1-Click Structured Section Parser ([STATE], [TYPE], [EXAM_TAG], [TITLE], etc.)
    if (/^\[(STATE|TYPE|EXAM_TAG|TITLE|TICKER|SUMMARY|HIGHLIGHTS|OVERVIEW|PATTERN|SYLLABUS|CHECKLIST|FAQS|SYLLABUS_SLUG|PORTAL_NAME|PORTAL_URL)\]/im.test(raw)) {
      const sections: Record<string, string[]> = {};
      let currentKey = "";
      for (const line of raw.split(/\r?\n/)) {
        const match = line.trim().match(/^\[([A-Z_]+)\]$/);
        if (match) {
          currentKey = match[1];
          sections[currentKey] = [];
        } else if (currentKey) {
          sections[currentKey].push(line);
        }
      }
      const getSec = (k: string) => sanitizeHumanProse((sections[k] || []).join("\n").trim());

      setForm((prev) => ({
        ...prev,
        state: (getSec("STATE") as ExamStateGroup) || prev.state,
        kind: (getSec("TYPE") as ExamUpdateKind) || prev.kind,
        examTag: getSec("EXAM_TAG") || prev.examTag,
        title: getSec("TITLE") || prev.title,
        shortNotice: getSec("TICKER") || prev.shortNotice,
        summary: getSec("SUMMARY") || prev.summary,
        examHighlightsText: getSec("HIGHLIGHTS") || prev.examHighlightsText,
        overviewText: getSec("OVERVIEW") || prev.overviewText,
        patternNotesText: getSec("PATTERN") || prev.patternNotesText,
        syllabusPointsText: getSec("SYLLABUS") || prev.syllabusPointsText,
        preparationPlanText: getSec("CHECKLIST") || prev.preparationPlanText,
        faqsText: getSec("FAQS") || prev.faqsText,
        syllabusSlug: getSec("SYLLABUS_SLUG") || prev.syllabusSlug,
        officialPortalLabel: getSec("PORTAL_NAME") || prev.officialPortalLabel,
        officialPortalUrl: getSec("PORTAL_URL") || prev.officialPortalUrl,
      }));
      setStatusMsg({ type: "ok", text: "Auto-filled all sections from structured block! Review and click Publish Update." });
      return;
    }

    const lines = raw
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);

    const firstLine = lines[0] || "";
    const lower = raw.toLowerCase();

    let detectedState: ExamStateGroup = "Odisha";
    if (/jharkhand|jpsc|jssc/i.test(lower)) detectedState = "Jharkhand";
    else if (/upsc|ssc|ibps|rrb|ugc net|nta|all india/i.test(lower)) detectedState = "All India";

    let detectedKind: ExamUpdateKind = "Notification";
    if (/admit card|hall ticket|admission certificate/i.test(lower)) detectedKind = "Admit Card";
    else if (/result|merit list|cut off|cutoff|scorecard/i.test(lower)) detectedKind = "Result";
    else if (/exam date|schedule|calendar|time table/i.test(lower)) detectedKind = "Exam Calendar";
    else if (/syllabus|preparation|strategy/i.test(lower)) detectedKind = "Strategy Guide";

    let detectedTag = "OSSC";
    const tagMatch = raw.match(/\b(OPSC ASO|OPSC OCS|OPSC AEE|OSSC CGL|Odisha Police|OSSSC|JPSC|JSSC|UPSC CSE|SSC CGL|UGC NET|IBPS PO|RRB NTPC)\b/i);
    if (tagMatch) detectedTag = tagMatch[1];

    const keyValueLines = lines.filter((l) => l.includes(":") && l.indexOf(":") < 38);
    const bodyParas = lines.filter((l) => !l.includes(":") && l.length > 35).slice(0, 4);

    setForm((prev) => ({
      ...prev,
      state: detectedState,
      kind: detectedKind,
      examTag: detectedTag,
      title: firstLine.slice(0, 160),
      shortNotice: firstLine.slice(0, 110),
      summary: bodyParas[0] || firstLine,
      pyqQuery: detectedTag,
      examHighlightsText:
        keyValueLines.length > 0 ? keyValueLines.join("\n") : prev.examHighlightsText,
      overviewText: bodyParas.join("\n") || firstLine,
    }));

    setStatusMsg({
      type: "ok",
      text: "Auto-filled fields from pasted notice text! Review details and click Publish Update.",
    });
  }

  function handleEditItem(item: AdminUpdateRow) {
    setActiveTab("publish");
    setForm({
      id: item.id,
      slug: item.slug,
      state: item.state,
      kind: item.kind,
      examTag: item.examTag,
      title: item.title,
      shortNotice: item.shortNotice || item.title,
      authorId: item.authorId || "sarjom-editorial-desk",
      publishedOn: item.publishedOn,
      summary: item.summary,
      metaDescription: item.metaDescription,
      syllabusSlug: item.syllabusSlug,
      pyqQuery: item.pyqQuery,
      officialPortalLabel: item.officialPortalLabel,
      officialPortalUrl: item.officialPortalUrl,
      examHighlightsText: item.examHighlights.join("\n"),
      overviewText: item.overview.join("\n"),
      patternNotesText: item.patternNotes.join("\n"),
      syllabusPointsText: item.syllabusPoints.join("\n"),
      preparationPlanText: item.preparationPlan.join("\n"),
      faqsText: item.faqs.map((f) => `Q: ${f.question}\nA: ${f.answer}`).join("\n\n"),
    });
    setStatusMsg({ type: "ok", text: `Loaded "${item.examTag}" for editing.` });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setStatusMsg(null);

    try {
      const res = await fetch("/api/admin/updates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: form.id || undefined,
          slug: form.slug || undefined,
          state: form.state,
          kind: form.kind,
          examTag: form.examTag,
          title: form.title,
          shortNotice: form.shortNotice,
          authorId: form.authorId,
          publishedOn: form.publishedOn,
          summary: form.summary,
          metaDescription: form.metaDescription,
          syllabusSlug: form.syllabusSlug,
          pyqQuery: form.pyqQuery,
          officialPortalLabel: form.officialPortalLabel,
          officialPortalUrl: form.officialPortalUrl,
          examHighlights: form.examHighlightsText,
          overview: form.overviewText,
          patternNotes: form.patternNotesText,
          syllabusPoints: form.syllabusPointsText,
          preparationPlan: form.preparationPlanText,
          faqs: form.faqsText,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setStatusMsg({ type: "err", text: data.error || "Failed to publish update." });
      } else {
        setStatusMsg({
          type: "ok",
          text: `Published live! It is now synced across Homepage Live Ticker, /updates, and /exams/updates/${data.slug}`,
        });
        setForm(EMPTY_FORM);
        setRawNoticePaste("");
        await fetchUpdates();
        setActiveTab("list");
      }
    } catch {
      setStatusMsg({ type: "err", text: "Network error while publishing update." });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(slug: string) {
    if (!window.confirm("Remove this Supabase update?")) return;
    try {
      const res = await fetch(`/api/admin/updates?slug=${encodeURIComponent(slug)}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        setStatusMsg({ type: "ok", text: "Update removed." });
        await fetchUpdates();
      } else {
        setStatusMsg({ type: "err", text: data.error || "Delete failed." });
      }
    } catch {
      setStatusMsg({ type: "err", text: "Delete failed." });
    }
  }

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-2xl font-black tracking-tight text-[#193326] sm:text-3xl">
            Exam Updates &amp; Alerts
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Publish notifications, admit cards, exam calendars, results, and study guides live across the portal.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-start gap-2 border-b border-[#dce8dd] pb-3">
          <button
            type="button"
            onClick={() => setActiveTab("publish")}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
              activeTab === "publish"
                ? "bg-[#176b3c] text-white shadow-xs"
                : "border border-[#dce8dd] bg-white text-slate-700 hover:bg-[#f0f7f1] hover:text-[#176b3c]"
            }`}
          >
            {form.slug ? "Edit Exam Update" : "+ Publish Update"}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("list")}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
              activeTab === "list"
                ? "bg-[#176b3c] text-white shadow-xs"
                : "border border-[#dce8dd] bg-white text-slate-700 hover:bg-[#f0f7f1] hover:text-[#176b3c]"
            }`}
          >
            Published Updates ({updates.length})
          </button>
        </div>
      </div>

      {statusMsg && (
        <div
          className={`flex items-center gap-2.5 rounded-2xl border p-4 text-sm font-semibold ${
            statusMsg.type === "ok"
              ? "border-emerald-300 bg-emerald-50 text-emerald-900"
              : "border-rose-300 bg-rose-50 text-rose-900"
          }`}
        >
          {statusMsg.type === "ok" ? (
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
          ) : (
            <AlertCircle className="h-5 w-5 shrink-0 text-rose-600" />
          )}
          <span>{statusMsg.text}</span>
        </div>
      )}

      {activeTab === "publish" ? (
        <div className="space-y-6">
          <div className="rounded-2xl border border-[#dce7dd] bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#16804a]">
                <Sparkles className="h-4 w-4" />
                <span>Quick Paste Official Notice Auto-Fill</span>
              </div>
              <button
                type="button"
                onClick={handleSmartParseNotice}
                className="rounded-xl bg-[#176b3c] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#125730]"
              >
                Auto-Fill Form
              </button>
            </div>
            <textarea
              rows={3}
              value={rawNoticePaste}
              onChange={(e) => setRawNoticePaste(e.target.value)}
              placeholder="Paste raw official notice text here (Headline + Key: Value lines + Paragraphs) and click Auto-Fill Form..."
              className="mt-3 w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-800 outline-none focus:border-[#176b3c] focus:bg-white"
            />
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-2xl border border-[#dfe8df] bg-white p-6 shadow-xs"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="flex items-center gap-2 text-lg font-extrabold text-[#193326]">
                <BellPlus className="h-5 w-5 text-[#176b3c]" />
                <span>{form.slug ? "Edit Exam Update" : "Publish New Exam Update"}</span>
              </h2>
              {form.slug && (
                <button
                  type="button"
                  onClick={() => setForm(EMPTY_FORM)}
                  className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-50"
                >
                  + Switch to New Post
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">State / Region</label>
                <select
                  value={form.state}
                  onChange={(e) => setForm({ ...form, state: e.target.value as ExamStateGroup })}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-800 outline-none focus:border-[#176b3c]"
                >
                  <option value="Odisha">Odisha</option>
                  <option value="Jharkhand">Jharkhand</option>
                  <option value="All India">All India</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">Update Type</label>
                <select
                  value={form.kind}
                  onChange={(e) => setForm({ ...form, kind: e.target.value as ExamUpdateKind })}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-800 outline-none focus:border-[#176b3c]"
                >
                  <option value="Notification">Notification</option>
                  <option value="Admit Card">Admit Card</option>
                  <option value="Exam Calendar">Exam Calendar</option>
                  <option value="Result">Result</option>
                  <option value="Strategy Guide">Strategy Guide</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Exam Tag (Links Timeline)
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Odisha Police, OPSC ASO"
                  value={form.examTag}
                  onChange={(e) => setForm({ ...form, examTag: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-semibold text-slate-800 outline-none focus:border-[#176b3c]"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">
                Full Headline Title *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. OPSC ASO Result 2026 Out, Download Merit List PDF"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-semibold text-slate-800 outline-none focus:border-[#176b3c]"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Short Ticker Headline (Homepage Marquee)
                </label>
                <input
                  type="text"
                  placeholder="Short 1-line notice for top scrolling ticker"
                  value={form.shortNotice}
                  onChange={(e) => setForm({ ...form, shortNotice: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 outline-none focus:border-[#176b3c]"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">Author</label>
                <select
                  value={form.authorId}
                  onChange={(e) => setForm({ ...form, authorId: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-800 outline-none focus:border-[#176b3c]"
                >
                  <option value="priyanshi-sahu">Priyanshi Sahu (Senior Exam Editor)</option>
                  <option value="sarjom-editorial-desk">SARJOM Editorial Desk (Live Alerts)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">
                Executive Summary (Intro Callout) *
              </label>
              <textarea
                rows={3}
                required
                placeholder="Concise 2-3 line summary of the announcement..."
                value={form.summary}
                onChange={(e) => setForm({ ...form, summary: e.target.value })}
                className="w-full rounded-xl border border-slate-200 p-3 text-sm text-slate-800 outline-none focus:border-[#176b3c]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">
                Key Highlights Table Rows (One &ldquo;Label: Value&rdquo; per line)
              </label>
              <textarea
                rows={5}
                value={form.examHighlightsText}
                onChange={(e) => setForm({ ...form, examHighlightsText: e.target.value })}
                className="w-full rounded-xl border border-slate-200 p-3 font-mono text-xs text-slate-800 outline-none focus:border-[#176b3c]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">
                Detailed Overview Paragraphs (One paragraph per line)
              </label>
              <textarea
                rows={4}
                placeholder="Explain the recruitment notice, dates, and instructions in clear paragraphs..."
                value={form.overviewText}
                onChange={(e) => setForm({ ...form, overviewText: e.target.value })}
                className="w-full rounded-xl border border-slate-200 p-3 text-sm text-slate-800 outline-none focus:border-[#176b3c]"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Exam Pattern &amp; Selection Notes (One point per line)
                </label>
                <textarea
                  rows={3}
                  value={form.patternNotesText}
                  onChange={(e) => setForm({ ...form, patternNotesText: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 p-3 text-xs text-slate-800 outline-none focus:border-[#176b3c]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Important Syllabus Topics (One topic per line)
                </label>
                <textarea
                  rows={3}
                  value={form.syllabusPointsText}
                  onChange={(e) => setForm({ ...form, syllabusPointsText: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 p-3 text-xs text-slate-800 outline-none focus:border-[#176b3c]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Step-by-Step Candidate Checklist (One step per line)
                </label>
                <textarea
                  rows={3}
                  value={form.preparationPlanText}
                  onChange={(e) => setForm({ ...form, preparationPlanText: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 p-3 text-xs text-slate-800 outline-none focus:border-[#176b3c]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  FAQs (Format: Q: Question + newline + A: Answer, blank line between FAQs)
                </label>
                <textarea
                  rows={3}
                  placeholder={"Q: When is the exam scheduled?\nA: The exam is scheduled on..."}
                  value={form.faqsText}
                  onChange={(e) => setForm({ ...form, faqsText: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 p-3 text-xs text-slate-800 outline-none focus:border-[#176b3c]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">Syllabus Slug</label>
                <input
                  type="text"
                  placeholder="e.g. opsc-aso"
                  value={form.syllabusSlug}
                  onChange={(e) => setForm({ ...form, syllabusSlug: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-800 outline-none focus:border-[#176b3c]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Official Portal Name
                </label>
                <input
                  type="text"
                  value={form.officialPortalLabel}
                  onChange={(e) => setForm({ ...form, officialPortalLabel: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-800 outline-none focus:border-[#176b3c]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Official Portal URL
                </label>
                <input
                  type="url"
                  value={form.officialPortalUrl}
                  onChange={(e) => setForm({ ...form, officialPortalUrl: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-800 outline-none focus:border-[#176b3c]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="w-full rounded-xl bg-[#176b3c] py-3.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-[#125730] disabled:opacity-50"
            >
              {saving ? "Publishing Live..." : "Publish Update Live Across Portal"}
            </button>
          </form>
        </div>
      ) : (
        <div className="rounded-2xl border border-[#dfe8df] bg-white p-5 shadow-xs sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-base font-extrabold text-[#193326]">
                Published Updates ({filteredList.length})
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                All live notices, admit cards, and exam calendars synced with homepage ticker.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Filter by exam, state, or type..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-56 rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-800 outline-none focus:border-[#176b3c] focus:bg-white"
                />
              </div>
              <button
                type="button"
                onClick={() => void fetchUpdates()}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Refresh</span>
              </button>
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {loading ? (
              <p className="col-span-full py-8 text-center text-xs text-slate-500">Loading updates...</p>
            ) : filteredList.length === 0 ? (
              <p className="col-span-full py-8 text-center text-xs text-slate-500">No updates match your filter.</p>
            ) : (
              filteredList.map((item) => (
                <div
                  key={item.slug}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#fafcfa] p-4 transition hover:border-[#176b3c]/50"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-1.5 text-[10px] font-bold uppercase">
                      <span className="rounded bg-emerald-100 px-2 py-0.5 text-[#176b3c]">
                        {item.state} · {item.examTag} · {item.kind}
                      </span>
                      <span className="text-slate-400">
                        {item.source === "supabase" ? "LIVE DB" : "CATALOG"}
                      </span>
                    </div>
                    <h3 className="mt-2 text-sm font-extrabold leading-snug text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      By {item.authorName} · {item.publishedOn}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center gap-2 border-t border-slate-200/80 pt-2.5 text-xs font-bold">
                    <button
                      type="button"
                      onClick={() => handleEditItem(item)}
                      className="inline-flex items-center gap-1 rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-[#176b3c] hover:bg-[#176b3c] hover:text-white"
                    >
                      <Pencil className="h-3 w-3" />
                      <span>Edit / Clone</span>
                    </button>
                    <Link
                      href={`/exams/updates/${item.slug}`}
                      target="_blank"
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-slate-700 hover:bg-slate-50"
                    >
                      <span>View Live</span>
                      <ExternalLink className="h-3 w-3" />
                    </Link>
                    {item.source === "supabase" && (
                      <button
                        type="button"
                        onClick={() => void handleDelete(item.slug)}
                        className="ml-auto inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-rose-600 hover:bg-rose-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
