"use client";

import { AdminNoticeBanner } from "@/components/admin/AdminNoticeBanner";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ALL_EXAM_SYLLABI } from "@/data/examSyllabusCatalog";

type Exam = {
  id: string;
  title: string;
  description?: string;
  officialUrl?: string;
  officialSource?: string;
  stateCode?: string;
  status?: string;
  updatedAt?: string;
  metadata?: Record<string, unknown>;
};

type FormState = {
  id?: string;
  title: string;
  name: string;
  description: string;
  officialUrl: string;
  officialSource: string;
  stateCode: string;
  status: "published" | "draft";
  reason: string;
  conductingBody: string;
  qualification: string;
  totalMarks: string;
  stages: string;
  pattern: string;
  markDistribution: string;
  cutoffs: string;
  verificationStatus: string;
  lastVerifiedAt: string;
};

const emptyForm: FormState = {
  title: "",
  name: "",
  description: "",
  officialUrl: "",
  officialSource: "",
  stateCode: "OD",
  status: "published",
  reason: "",
  conductingBody: "",
  qualification: "",
  totalMarks: "",
  stages: '["Written Exam", "Document Verification"]',
  pattern:
    '[\n  {"paper":"Paper 1","subject":"General Studies","questions":100,"marks":100,"duration":"120 minutes","negative":"0.25"}\n]',
  markDistribution:
    '[\n  {"section":"General Awareness","marks":"50","keyTopics":"History, Polity, Economy, Current Affairs"}\n]',
  cutoffs:
    '[\n  {"year":"2025","category":"UR","marks":"—","notes":"Add verified cutoff marks"}\n]',
  verificationStatus: "verified",
  lastVerifiedAt: new Date().toISOString().slice(0, 10),
};

function jsonText(value: unknown, fallback: string) {
  return JSON.stringify(value ?? JSON.parse(fallback), null, 2);
}

function asText(value: unknown) {
  return typeof value === "string" ? value : "";
}

function inferAuthority(exam: Exam): string {
  if (exam.officialSource && exam.officialSource.trim()) return exam.officialSource.trim();
  const meta = exam.metadata ?? {};
  const bp =
    meta.blueprint && typeof meta.blueprint === "object"
      ? (meta.blueprint as Record<string, unknown>)
      : {};
  const body = asText(bp.conductingBody) || asText(meta.conductingBody);
  if (body) return body;

  const key = `${exam.id} ${exam.title}`.toLowerCase();
  if (key.includes("opsc")) return "OPSC (Odisha Public Service Commission)";
  if (key.includes("ossc")) return "OSSC (Odisha Staff Selection Commission)";
  if (key.includes("osssc")) return "OSSSC (Odisha Sub-ordinate Staff Selection)";
  if (key.includes("odisha-police") || key.includes("otet") || key.includes("osstet") || key.includes("ojee"))
    return "Odisha State Board / Recruitment";
  if (key.includes("ugc-net") || key.includes("cuet") || key.includes("neet")) return "NTA (National Testing Agency)";
  if (key.includes("upsc") || key.includes("nda") || key.includes("cds")) return "UPSC (Union Public Service Commission)";
  if (key.includes("ssc")) return "SSC (Staff Selection Commission)";
  if (key.includes("ibps") || key.includes("sbi") || key.includes("rbi") || key.includes("nabard"))
    return "Banking & Financial Recruitment";
  if (key.includes("rrb")) return "RRB (Railway Recruitment Board)";
  return "Canonical Board Record";
}

function isOdishaExam(exam: Exam): boolean {
  if ((exam.stateCode || "").toUpperCase() === "OD") return true;
  const key = `${exam.id} ${exam.title} ${exam.officialSource || ""}`.toLowerCase();
  return /odisha|opsc|ossc|osssc|otet|osstet|ojee/.test(key);
}


function jsonValid(raw: string): boolean {
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed);
  } catch {
    return false;
  }
}

const PAGE_SIZE = 20;

export default function ExamsManagementPage() {
  const [exams, setExams] = useState<Exam[]>([]);
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"all" | "odisha" | "central" | "drafts">("all");
  const [page, setPage] = useState(1);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [editing, setEditing] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const handleDelete = async (exam: Exam) => {
    const ok = window.confirm(`Delete "${exam.title}" (${exam.id})?\nThis cannot be undone.`);
    if (!ok) return;
    setError("");
    setNotice("");
    try {
      const res = await fetch(`/api/admin/exams?id=${encodeURIComponent(exam.id)}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.error || "Could not delete exam record.");
        return;
      }
      setNotice(`Deleted exam "${exam.id}".`);
      await loadExams();
    } catch {
      setError("Network error while deleting exam.");
    }
  };


  const loadExams = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/admin/exams", {
        credentials: "same-origin",
        cache: "no-store",
      });
      const result = await response.json();
      if (!response.ok || result.success !== true) throw new Error(result.error || "Could not load exams.");
      setExams(Array.isArray(result.exams) ? result.exams : []);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load exams.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadExams();
  }, [loadExams]);

  useEffect(() => {
    setPage(1);
  }, [query, activeTab]);

  const odishaCount = useMemo(() => exams.filter(isOdishaExam).length, [exams]);
  const draftsCount = useMemo(() => exams.filter((e) => e.status === "draft").length, [exams]);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return exams.filter((exam) => {
      if (activeTab === "odisha" && !isOdishaExam(exam)) return false;
      if (activeTab === "central" && isOdishaExam(exam)) return false;
      if (activeTab === "drafts" && exam.status !== "draft") return false;
      if (!term) return true;
      return [exam.id, exam.title, exam.description, inferAuthority(exam), exam.stateCode, exam.status].some(
        (v) => typeof v === "string" && v.toLowerCase().includes(term)
      );
    });
  }, [exams, query, activeTab]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = useMemo(
    () => filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE),
    [filtered, safePage]
  );

  function beginCreate() {
    setForm(emptyForm);
    setEditing(false);
    setShowForm(true);
    setError("");
    setNotice("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function beginEdit(exam: Exam) {
    const meta = exam.metadata ?? {};
    const bp =
      meta.blueprint && typeof meta.blueprint === "object"
        ? (meta.blueprint as Record<string, unknown>)
        : {};
    const verification =
      bp.verification && typeof bp.verification === "object"
        ? (bp.verification as Record<string, unknown>)
        : {};

    // Match against ALL_EXAM_SYLLABI to pre-fill real pattern, stages, weightage, qualification & description
    const catalogMatch = ALL_EXAM_SYLLABI.find(
      (s: any) =>
        String(s.slug || s.id || "").toLowerCase() === exam.id.toLowerCase() ||
        String(s.title || s.examName || "").toLowerCase() === (exam.title || "").toLowerCase()
    ) as Record<string, any> | undefined;

    const catalogStages = Array.isArray(catalogMatch?.stages)
      ? catalogMatch.stages.map((st: any) => (typeof st === "string" ? st : st.stageName || st.title || JSON.stringify(st)))
      : undefined;

    const catalogPattern = Array.isArray(catalogMatch?.stages)
      ? catalogMatch.stages.flatMap((st: any) =>
          Array.isArray(st.papers)
            ? st.papers.map((p: any) => ({
                paper: p.paperName || p.title || st.stageName || "Paper",
                subject: p.subjects || p.subject || p.paperName || "General",
                questions: p.questions ?? 100,
                marks: p.marks ?? 100,
                duration: p.duration || "120 minutes",
                negative: p.negativeMarking || "As per notification",
              }))
            : []
        )
      : undefined;

    const catalogDistribution = Array.isArray(catalogMatch?.stages)
      ? catalogMatch.stages.flatMap((st: any) =>
          Array.isArray(st.papers)
            ? st.papers.flatMap((p: any) =>
                Array.isArray(p.subjects)
                  ? p.subjects.map((sub: any) => ({
                      section: sub.name || sub.subject || "Subject",
                      marks: String(sub.marks || p.marks || "—"),
                      keyTopics: Array.isArray(sub.topics) ? sub.topics.slice(0, 5).join(", ") : "",
                    }))
                  : []
              )
            : []
        )
      : undefined;

    const resolvedPattern =
      Array.isArray(bp.pattern) && bp.pattern.length > 0
        ? bp.pattern
        : catalogPattern && catalogPattern.length > 0
        ? catalogPattern
        : JSON.parse(emptyForm.pattern);

    const resolvedDistribution =
      Array.isArray(bp.markDistribution) && bp.markDistribution.length > 0
        ? bp.markDistribution
        : catalogDistribution && catalogDistribution.length > 0
        ? catalogDistribution
        : JSON.parse(emptyForm.markDistribution);

    const resolvedStages =
      Array.isArray(bp.stages) && bp.stages.length > 0
        ? bp.stages
        : catalogStages && catalogStages.length > 0
        ? catalogStages
        : ["Written Exam", "Document Verification"];

    const resolvedTotalMarks =
      bp.totalMarks != null
        ? String(bp.totalMarks)
        : catalogMatch?.totalMarks != null
        ? String(catalogMatch.totalMarks)
        : "";

    setForm({
      ...emptyForm,
      id: exam.id,
      title: exam.title ?? "",
      name: asText(meta.name) || exam.title,
      description: exam.description || asText(catalogMatch?.overview) || asText(catalogMatch?.description) || "",
      officialUrl: exam.officialUrl || asText(catalogMatch?.officialUrl) || "",
      officialSource: inferAuthority(exam),
      stateCode: exam.stateCode || (isOdishaExam(exam) ? "OD" : "IN"),
      status: exam.status === "draft" ? "draft" : "published",
      reason: "",
      conductingBody: asText(bp.conductingBody) || asText(catalogMatch?.conductingBody) || inferAuthority(exam),
      qualification: asText(bp.qualification) || asText(catalogMatch?.eligibility) || asText(catalogMatch?.qualification) || "",
      totalMarks: resolvedTotalMarks,
      stages: JSON.stringify(resolvedStages, null, 2),
      pattern: JSON.stringify(resolvedPattern, null, 2),
      markDistribution: JSON.stringify(resolvedDistribution, null, 2),
      cutoffs: jsonText(bp.cutoffs, emptyForm.cutoffs),
      verificationStatus: asText(verification.status) || "verified",
      lastVerifiedAt: asText(verification.lastVerifiedAt) || new Date().toISOString().slice(0, 10),
    });
    setEditing(true);
    setShowForm(true);
    setError("");
    setNotice("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function parseArray(value: string, label: string) {
    let parsed: unknown;
    try {
      parsed = JSON.parse(value);
    } catch {
      throw new Error(`${label} must contain valid JSON.`);
    }
    if (!Array.isArray(parsed)) throw new Error(`${label} must be a JSON array.`);
    return parsed;
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");
    try {
      const pattern = parseArray(form.pattern, "Exam pattern");
      const markDistribution = parseArray(form.markDistribution, "Syllabus / weightage");
      const stages = parseArray(form.stages, "Selection stages");
      const cutoffs = parseArray(form.cutoffs, "Cutoff archive");
      const totalMarks = form.totalMarks.trim() ? Number(form.totalMarks) : undefined;
      if (totalMarks !== undefined && (!Number.isFinite(totalMarks) || totalMarks < 0))
        throw new Error("Total marks must be a valid non-negative number.");

      const payload = {
        ...form,
        blueprint: {
          conductingBody: form.conductingBody,
          qualification: form.qualification,
          totalMarks,
          stages,
          pattern,
          markDistribution,
          cutoffs,
          verification: {
            status: form.verificationStatus,
            lastVerifiedAt: form.lastVerifiedAt || undefined,
          },
        },
      };
      const response = await fetch("/api/admin/exams", {
        method: editing ? "PATCH" : "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok || result.success !== true) throw new Error(result.error || "Could not save exam.");
      setNotice(
        form.status === "published"
          ? `"${form.title}" saved and published live!`
          : `"${form.title}" saved as draft.`
      );
      setShowForm(false);
      setForm(emptyForm);
      await loadExams();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not save exam.");
    } finally {
      setSaving(false);
    }
  }

  const field =
    "mt-1.5 w-full rounded-xl border border-[#dce5dc] bg-white px-3.5 py-2.5 text-sm text-[#193326] outline-none focus:border-[#39885b]";
  const label = "text-xs font-bold text-slate-700";

  return (
    <div className="space-y-6">
      <header className="space-y-4">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-2xl font-black tracking-tight text-[#193326] sm:text-3xl">Exams Management</h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Create, edit, and publish exam blueprints, patterns, selection stages, and cutoffs live.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-start gap-2 border-b border-[#dce8dd] pb-3">
          {(
            [
              { id: "all", label: `All Exams (${exams.length})` },
              { id: "odisha", label: `Odisha State (${odishaCount})` },
              { id: "central", label: `Central / All-India (${exams.length - odishaCount})` },
              { id: "drafts", label: `Drafts (${draftsCount})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveTab(tab.id);
                setShowForm(false);
              }}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                activeTab === tab.id && !showForm
                  ? "bg-[#176b3c] text-white shadow-xs"
                  : "border border-[#dce8dd] bg-white text-slate-700 hover:bg-[#f0f7f1] hover:text-[#176b3c]"
              }`}
            >
              {tab.label}
            </button>
          ))}
          <button
            type="button"
            onClick={beginCreate}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
              showForm
                ? "bg-[#176b3c] text-white shadow-xs"
                : "border border-[#176b3c] bg-[#edf7f0] text-[#176b3c] hover:bg-[#176b3c] hover:text-white"
            }`}
          >
            + Create &amp; Publish Exam
          </button>
        </div>
      </header>

      <AdminNoticeBanner tone="err" text={error} onClose={() => setError("")} />
      <AdminNoticeBanner tone="ok" text={notice} onClose={() => setNotice("")} />

      {showForm && (
        <section className="rounded-2xl border border-[#dce8dd] bg-white p-5 shadow-xs sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-lg font-extrabold text-[#193326]">
                {editing ? `Edit & Publish: ${form.title}` : "Create & Publish New Exam"}
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                All fields are editable and can be published live immediately.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-xl border border-slate-300 px-3.5 py-2 text-xs font-bold text-slate-700"
            >
              Cancel
            </button>
          </div>
          <form onSubmit={submit} className="mt-5 grid gap-4 md:grid-cols-2">
            <label className={label}>
              Exam title *
              <input
                required
                maxLength={250}
                className={field}
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
            </label>
            <label className={label}>
              URL Slug / Exam ID (optional)
              <input
                maxLength={100}
                disabled={editing}
                className={`${field} font-mono ${editing ? "bg-slate-100 text-slate-500" : ""}`}
                value={form.id || ""}
                onChange={(e) => setForm({ ...form, id: e.target.value.toLowerCase().replace(/[^a-z0-9-]+/g, "-") })}
                placeholder="e.g. opsc-ocs (auto-generated if blank)"
              />
            </label>
            <label className={label}>
              Publication Status
              <select
                className={field}
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value as "published" | "draft" })}
              >
                <option value="published">Published Live</option>
                <option value="draft">Save as Draft</option>
              </select>
            </label>
            <label className={label}>
              Conducting body
              <input
                maxLength={250}
                className={field}
                value={form.conductingBody}
                onChange={(e) => setForm({ ...form, conductingBody: e.target.value })}
              />
            </label>
            <label className={label}>
              Official source name
              <input
                maxLength={250}
                className={field}
                value={form.officialSource}
                onChange={(e) => setForm({ ...form, officialSource: e.target.value })}
              />
            </label>
            <label className={label}>
              Qualification / eligibility
              <input
                maxLength={2000}
                className={field}
                value={form.qualification}
                onChange={(e) => setForm({ ...form, qualification: e.target.value })}
              />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className={label}>
                Total marks
                <input
                  type="number"
                  min="0"
                  step="any"
                  className={field}
                  value={form.totalMarks}
                  onChange={(e) => setForm({ ...form, totalMarks: e.target.value })}
                />
              </label>
              <label className={label}>
                State / Region
                <select
                  className={field}
                  value={form.stateCode}
                  onChange={(e) => setForm({ ...form, stateCode: e.target.value })}
                >
                  <option value="OD">OD ? Odisha State</option>
                  <option value="IN">IN ? Central / All-India</option>
                </select>
              </label>
            </div>
            <label className={`${label} md:col-span-2`}>
              Description
              <textarea
                rows={2}
                maxLength={4000}
                className={field}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
            </label>
            <label className={label}>
              Official notification URL
              <input
                type="url"
                className={field}
                value={form.officialUrl}
                onChange={(e) => setForm({ ...form, officialUrl: e.target.value })}
                placeholder="https://…"
              />
            </label>
            <label className={label}>
              Verification status
              <select
                className={field}
                value={form.verificationStatus}
                onChange={(e) => setForm({ ...form, verificationStatus: e.target.value })}
              >
                <option value="verified">Verified by admin</option>
                <option value="pending">Pending review</option>
                <option value="unverified">Unverified</option>
              </select>
            </label>
            <label className={label}>
              Exam pattern — JSON array
              <textarea
                required
                rows={7}
                spellCheck={false}
                className={`${field} font-mono text-xs leading-relaxed`}
                value={form.pattern}
                onChange={(e) => setForm({ ...form, pattern: e.target.value })}
              />
            </label>
            <label className={label}>
              Syllabus / weightage — JSON array
              <textarea
                required
                rows={7}
                spellCheck={false}
                className={`${field} font-mono text-xs leading-relaxed`}
                value={form.markDistribution}
                onChange={(e) => setForm({ ...form, markDistribution: e.target.value })}
              />
            </label>
            <label className={label}>
              Selection stages — JSON array
              <textarea
                required
                rows={6}
                spellCheck={false}
                className={`${field} font-mono text-xs leading-relaxed`}
                value={form.stages}
                onChange={(e) => setForm({ ...form, stages: e.target.value })}
              />
            </label>
            <label className={label}>
              Cutoff archive — JSON array
              <textarea
                required
                rows={6}
                spellCheck={false}
                className={`${field} font-mono text-xs leading-relaxed`}
                value={form.cutoffs}
                onChange={(e) => setForm({ ...form, cutoffs: e.target.value })}
              />
            </label>
            <div className="flex gap-3 md:col-span-2">
              <button
                type="submit"
                disabled={saving}
                className="rounded-xl bg-[#176b3c] px-6 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#135731] disabled:opacity-50"
              >
                {saving
                  ? "Publishing…"
                  : form.status === "published"
                  ? "Save & Publish Live"
                  : "Save Draft"}
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="rounded-xl border border-slate-300 px-5 py-2.5 text-xs font-bold text-slate-700"
              >
                Cancel
              </button>
            </div>
          </form>
        </section>
      )}

      {/* EXAM RECORDS TABLE WITH SEARCH & PAGINATION */}
      {!showForm && (
      <section className="overflow-hidden rounded-2xl border border-[#dce8dd] bg-white shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-4 sm:p-5">
          <div>
            <h2 className="text-sm font-extrabold text-[#193326]">
              Exam Blueprint Repository ({filtered.length})
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Showing {pageItems.length} of {filtered.length} exams · Page {safePage} of {totalPages}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <input
              aria-label="Search exams"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search exam, board, or slug..."
              className="w-56 rounded-xl border border-[#dce8dd] bg-[#f8fbf8] px-3.5 py-2 text-xs font-medium outline-none focus:border-[#176b3c] focus:bg-white"
            />
            <button
              type="button"
              onClick={() => void loadExams()}
              className="rounded-xl border border-[#dce8dd] bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-[#f0f7f1]"
            >
              Refresh
            </button>
          </div>
        </div>

        {loading ? (
          <p className="p-6 text-sm text-slate-500">Loading exams…</p>
        ) : pageItems.length === 0 ? (
          <p className="p-8 text-center text-sm text-slate-500">No matching exam records found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="bg-[#f7faf6] text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-5 py-3">Exam &amp; Slug</th>
                  <th className="px-5 py-3">Conducting Authority</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {pageItems.map((exam) => (
                  <tr key={exam.id} className="align-middle hover:bg-[#f8fcf9]">
                    <td className="px-5 py-3.5">
                      <p className="font-bold text-[#193326]">{exam.title}</p>
                      <p className="mt-0.5 font-mono text-[11px] text-slate-400">{exam.id}</p>
                    </td>
                    <td className="px-5 py-3.5 text-xs font-semibold text-slate-700">
                      {inferAuthority(exam)}
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          exam.status === "draft"
                            ? "bg-amber-100 text-amber-800"
                            : "bg-emerald-50 text-[#176b3c] border border-emerald-200"
                        }`}
                      >
                        {(exam.status || "published") === "draft" ? "Draft" : "Published"}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => beginEdit(exam)}
                          className="rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-[#176b3c] transition hover:bg-[#176b3c] hover:text-white"
                        >
                          {exam.status === "draft" ? "Edit & Publish" : "Edit"}
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleDelete(exam)}
                          className="rounded-lg border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-bold text-red-700 transition hover:bg-red-600 hover:text-white"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {totalPages > 1 && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 bg-[#fafcfa] px-5 py-3">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="rounded-xl border border-[#dce8dd] bg-white px-3.5 py-1.5 text-xs font-bold text-slate-700 disabled:opacity-40"
            >
              ← Previous
            </button>
            <span className="text-xs font-bold text-slate-600">
              Page {safePage} of {totalPages}
            </span>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="rounded-xl border border-[#dce8dd] bg-white px-3.5 py-1.5 text-xs font-bold text-slate-700 disabled:opacity-40"
            >
              Next →
            </button>
          </div>
        )}
      </section>
      )}
    </div>
  );
}
