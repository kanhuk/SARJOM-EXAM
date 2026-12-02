"use client";

import React, { useEffect, useState } from "react";
import { parseRawExamText } from "@/lib/rawQuestionParser";

type SavedMock = {
  id: string;
  title: string;
  description: string;
  source?: string;
  metadata?: {
    exam?: string;
    tab?: string;
    subject?: string;
    questionsCount?: number;
    durationMinutes?: number;
    positiveMarks?: number;
    negativeMarks?: number;
    questions?: unknown[];
  };
};

export default function MockManagementPage() {
  const [editingId, setEditingId] = useState("");
  const [title, setTitle] = useState("");
  const [exam, setExam] = useState("Odisha Police SI");
  const [tab, setTab] = useState("full");
  const [subject, setSubject] = useState("General Studies");
  const [durationMinutes, setDurationMinutes] = useState(60);
  const [positiveMarks, setPositiveMarks] = useState(1);
  const [negativeMarks, setNegativeMarks] = useState(0.25);
  const [rawText, setRawText] = useState("");
  const [questionsJson, setQuestionsJson] = useState("");
  const [mocks, setMocks] = useState<SavedMock[]>([]);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  async function loadMocks() {
    const res = await fetch("/api/admin/mocks", { cache: "no-store" });
    const data = await res.json();
    if (data.success && Array.isArray(data.records)) {
      setMocks(data.records);
    }
  }

  useEffect(() => {
    void loadMocks();
  }, []);

  function startEditMock(m: SavedMock) {
    const meta = m.metadata || {};
    setEditingId(m.id);
    setTitle(m.title || "");
    setExam(meta.exam || "Odisha Police SI");
    setTab(meta.tab || "full");
    setSubject(meta.subject || "General Studies");
    setDurationMinutes(meta.durationMinutes || 60);
    setPositiveMarks(meta.positiveMarks ?? 1);
    setNegativeMarks(meta.negativeMarks ?? 0.25);
    setQuestionsJson(JSON.stringify(meta.questions || [], null, 2));
    setMsg({ ok: true, text: `Loaded "${m.title}" into editor. Modify questions or append new ones below and click Publish.` });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function cloneMock(m: SavedMock) {
    const meta = m.metadata || {};
    setEditingId("");
    setTitle(`${m.title} (Copy)`);
    setExam(meta.exam || "Odisha Police SI");
    setTab(meta.tab || "full");
    setSubject(meta.subject || "General Studies");
    setDurationMinutes(meta.durationMinutes || 60);
    setPositiveMarks(meta.positiveMarks ?? 1);
    setNegativeMarks(meta.negativeMarks ?? 0.25);
    setQuestionsJson(JSON.stringify(meta.questions || [], null, 2));
    setMsg({ ok: true, text: `Cloned "${m.title}" as a new Mock Set! Edit title/questions and click Publish.` });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetForm() {
    setEditingId("");
    setTitle("");
    setRawText("");
    setQuestionsJson("");
  }

  function handleAutoParse(append = false) {
    const parsed = parseRawExamText(rawText, {
      examName: exam,
      year: "2026",
      paper: title || "Mock Test",
      subject,
      topic: "Mock Practice",
    });
    if (parsed.length === 0) {
      setMsg({ ok: false, text: "No valid questions detected. Format: 1. Question (A) ... (B) ... (C) ... (D) ... Ans: B" });
      return;
    }

    if (append && questionsJson.trim()) {
      try {
        const existing = JSON.parse(questionsJson);
        const merged = Array.isArray(existing) ? [...existing, ...parsed] : parsed;
        setQuestionsJson(JSON.stringify(merged, null, 2));
        setRawText("");
        setMsg({ ok: true, text: `Appended ${parsed.length} new questions (Total: ${merged.length} questions)!` });
        return;
      } catch {
        // fallback to replace
      }
    }

    setQuestionsJson(JSON.stringify(parsed, null, 2));
    setMsg({ ok: true, text: `Parsed ${parsed.length} mock questions with 4 option-by-option explanations!` });
  }

  async function handlePublish(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMsg(null);
    try {
      const questions = JSON.parse(questionsJson);
      const res = await fetch("/api/admin/mocks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingId || undefined,
          title,
          exam,
          tab,
          subject,
          durationMinutes,
          positiveMarks,
          negativeMarks,
          questions,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || "Failed to publish mock test.");
      setMsg({
        ok: true,
        text: editingId
          ? `Updated "${title}" and published live override to /mock-test!`
          : `New Mock Test "${title}" published directly to /mock-test!`,
      });
      resetForm();
      await loadMocks();
    } catch (err) {
      setMsg({ ok: false, text: err instanceof Error ? err.message : "Invalid JSON." });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    await fetch(`/api/admin/mocks?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    await loadMocks();
  }

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-2xl font-black tracking-tight text-[#193326] sm:text-3xl">Mock Management</h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Create new CBT Mock Test sets or edit any existing mock paper smartly—completely separate from PYQs.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-start gap-2 border-b border-[#dce8dd] pb-3">
          <button
            type="button"
            onClick={() => {
              resetForm();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="rounded-xl bg-[#176b3c] px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-[#135731]"
          >
            + Create New Mock Set
          </button>
          <button
            type="button"
            onClick={() => void loadMocks()}
            className="rounded-xl border border-[#dce8dd] bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-[#f0f7f1] hover:text-[#176b3c]"
          >
            Refresh Mock Bank
          </button>
        </div>
      </div>

      {msg && (
        <div
          className={`rounded-xl border px-4 py-3 text-sm font-semibold ${
            msg.ok ? "border-emerald-300 bg-emerald-50 text-emerald-900" : "border-rose-300 bg-rose-50 text-rose-900"
          }`}
        >
          {msg.text}
        </div>
      )}

      <form onSubmit={handlePublish} className="space-y-4 rounded-2xl border border-[#dce8dd] bg-white p-5 sm:p-7">
        {editingId && (
          <div className="flex items-center justify-between rounded-lg bg-amber-50 px-3 py-2 text-xs font-bold text-amber-900">
            <span>Editing Existing Mock Paper ID: {editingId}</span>
            <button type="button" onClick={resetForm} className="underline">
              Cancel Edit / Create New
            </button>
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-xs font-bold text-slate-700">Mock Test Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. OPSC ASO Full Mock Test 01"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700">Target Exam</label>
            <input
              type="text"
              value={exam}
              onChange={(e) => setExam(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700">Mock Category</label>
            <select
              value={tab}
              onChange={(e) => setTab(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            >
              <option value="full">Full Mock Test</option>
              <option value="subject">Subject-Wise Mock</option>
              <option value="chapter">Chapter-Wise Mock</option>
              <option value="topic">Topic-Wise Mini Mock</option>
            </select>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-4">
          <div>
            <label className="block text-xs font-bold text-slate-700">Primary Subject</label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700">Duration (Minutes)</label>
            <input
              type="number"
              value={durationMinutes}
              onChange={(e) => setDurationMinutes(Number(e.target.value))}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700">Positive Marks</label>
            <input
              type="number"
              step="0.25"
              value={positiveMarks}
              onChange={(e) => setPositiveMarks(Number(e.target.value))}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700">Negative Marks</label>
            <input
              type="number"
              step="0.05"
              value={negativeMarks}
              onChange={(e) => setNegativeMarks(Number(e.target.value))}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="space-y-2 rounded-xl border border-emerald-200 bg-emerald-50/40 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="text-xs font-bold text-[#193326]">
              Smart Raw Text Parser (Convert or Append Questions with 4 Option Explanations)
            </label>
            <div className="flex gap-2">
              {questionsJson.trim() && (
                <button
                  type="button"
                  onClick={() => handleAutoParse(true)}
                  className="rounded-lg border border-[#176b3c] bg-white px-3 py-1.5 text-xs font-bold text-[#176b3c] hover:bg-emerald-50"
                >
                  + Append to Existing
                </button>
              )}
              <button
                type="button"
                onClick={() => handleAutoParse(false)}
                className="rounded-lg bg-[#176b3c] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#135731]"
              >
                Auto-Parse Raw Text →
              </button>
            </div>
          </div>
          <textarea
            rows={5}
            value={rawText}
            onChange={(e) => setRawText(e.target.value)}
            placeholder={"1. Who was the first Chief Minister of Odisha?\n(A) Harekrushna Mahatab (B) Nabakrushna Choudhury (C) Biju Patnaik (D) Nandini Satpathy\nAns: A\nExp: Dr. Harekrushna Mahatab served as the first Chief Minister of Odisha."}
            className="w-full rounded-lg border border-slate-300 bg-white p-3 text-xs"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700">Mock Paper Questions JSON (Edit directly or via parser above)</label>
          <textarea
            rows={10}
            value={questionsJson}
            onChange={(e) => setQuestionsJson(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 p-3 font-mono text-xs"
            required
          />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="rounded-xl bg-[#176b3c] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#135731]"
          >
            {saving ? "Publishing Mock..." : editingId ? "Save Changes & Publish Override" : "Publish Mock Test Live"}
          </button>
        </div>
      </form>

      <div className="rounded-2xl border border-[#dce8dd] bg-white p-5 sm:p-7">
        <h2 className="text-sm font-bold text-[#193326]">All Mock Papers ({mocks.length}) — Click Edit to Modify Any Paper</h2>
        <div className="mt-3 divide-y divide-slate-200">
          {mocks.map((m) => (
            <div key={m.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-sm font-bold text-slate-900">{m.title}</p>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                      m.source === "catalog" ? "bg-slate-100 text-slate-600" : "bg-emerald-100 text-emerald-800"
                    }`}
                  >
                    {m.source === "catalog" ? "Default Catalog" : "Live DB Override"}
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  {m.metadata?.exam} • {m.metadata?.questionsCount ?? (m.metadata?.questions?.length || 0)} Qs •{" "}
                  {m.metadata?.durationMinutes} mins
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => startEditMock(m)}
                  className="rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800 hover:bg-emerald-100"
                >
                  Edit Paper & Questions
                </button>
                <button
                  type="button"
                  onClick={() => cloneMock(m)}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                >
                  Clone Set
                </button>
                {m.source !== "catalog" && (
                  <button
                    type="button"
                    onClick={() => void handleDelete(m.id)}
                    className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700"
                  >
                    Revert / Delete
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}