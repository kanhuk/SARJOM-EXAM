"use client";

import { AdminNoticeBanner } from "@/components/admin/AdminNoticeBanner";
import React, { useEffect, useState } from "react";

type SyllabusRec = {
  id: string;
  title: string;
  description: string;
  state_code?: string;
  metadata?: {
    examName?: string;
    conductingBody?: string;
    summary?: string;
    topics?: string[];
  };
};

export default function SyllabusAdminPage() {
  const [records, setRecords] = useState<SyllabusRec[]>([]);
  const [examName, setExamName] = useState("");
  const [conductingBody, setConductingBody] = useState("OPSC");
  const [stateCode, setStateCode] = useState("OD");
  const [summary, setSummary] = useState("");
  const [topicsText, setTopicsText] = useState("");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  async function loadSyllabi() {
    const res = await fetch("/api/admin/syllabus", { cache: "no-store" });
    const data = await res.json();
    if (data.success && Array.isArray(data.records)) {
      setRecords(data.records);
    }
  }

  useEffect(() => {
    void loadSyllabi();
  }, []);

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
    setRecords((prev) => prev.filter((r) => r.id !== id));
  }

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-2xl font-black tracking-tight text-[#193326] sm:text-3xl">Syllabus Management</h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Add or publish new exam syllabi and topic lists directly to the live platform without touching code.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-start gap-2 border-b border-[#dce8dd] pb-3">
          <span className="rounded-xl bg-[#176b3c] px-4 py-2 text-xs font-bold text-white shadow-xs">
            + Publish New Syllabus
          </span>
          <a
            href="/syllabus"
            target="_blank"
            rel="noreferrer"
            className="rounded-xl border border-[#dce8dd] bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-[#f0f7f1] hover:text-[#176b3c]"
          >
            View Live Syllabus Page ↗
          </a>
        </div>
      </div>

      <AdminNoticeBanner tone={msg?.ok ? "ok" : "err"} text={msg?.text} onClose={() => setMsg(null)} />

      <form onSubmit={handleSave} className="space-y-4 rounded-2xl border border-[#dce8dd] bg-white p-5 sm:p-7">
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

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="rounded-xl bg-[#176b3c] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#135731]"
          >
            {saving ? "Publishing..." : "Publish Syllabus Live"}
          </button>
        </div>
      </form>

      <div className="rounded-2xl border border-[#dce8dd] bg-white p-5 sm:p-7">
        <h2 className="text-sm font-bold text-[#193326]">Database-Published Syllabi ({records.length})</h2>
        {records.length === 0 ? (
          <p className="mt-2 text-xs text-slate-500">No custom syllabi added yet above.</p>
        ) : (
          <div className="mt-3 divide-y divide-slate-200">
            {records.map((rec) => (
              <div key={rec.id} className="flex items-center justify-between py-3">
                <div>
                  <p className="text-sm font-bold text-slate-900">{rec.title}</p>
                  <p className="text-xs text-slate-500">
                    {rec.metadata?.conductingBody} • {(rec.metadata?.topics || []).length} topics
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => void handleDelete(rec.id)}
                  className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}