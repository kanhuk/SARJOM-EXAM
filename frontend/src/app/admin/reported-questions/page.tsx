"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

type ReportRec = {
  id: string;
  title: string;
  description: string;
  status: string;
  updated_at?: string;
  metadata?: {
    questionId?: string;
    questionText?: string;
    issueType?: string;
    comment?: string;
    examName?: string;
    subject?: string;
  };
};

export default function ReportedQuestionsPage() {
  const [reports, setReports] = useState<ReportRec[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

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

  async function markResolved(id: string) {
    await fetch("/api/admin/reports", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status: "resolved" }),
    });
    await loadReports();
  }

  async function deleteReport(id: string) {
    await fetch(`/api/admin/reports?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    setReports((prev) => prev.filter((r) => r.id !== id));
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.16em] text-[#16804a]">Candidate Feedback Inbox</p>
          <h1 className="mt-1 text-2xl font-black tracking-tight text-[#193326] sm:text-3xl">Reported Questions</h1>
          <p className="mt-1 text-sm text-slate-600">
            Student-submitted answer key or option issues appear here live. Fix the question in PYQ Studio and mark resolved.
          </p>
        </div>
        <div className="flex gap-2">
          <Link
            href="/admin/pyqs"
            className="rounded-xl bg-[#176b3c] px-4 py-2 text-xs font-bold text-white hover:bg-[#135731]"
          >
            Open PYQ Studio →
          </Link>
          <button
            type="button"
            onClick={() => void loadReports()}
            className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700"
          >
            Refresh
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-[#dce8dd] bg-white p-5 sm:p-7">
        {errorMsg && (
          <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-800">
            Database Warning: {errorMsg}
          </div>
        )}
        {loading ? (
          <p className="text-sm text-slate-500">Loading student reports...</p>
        ) : reports.length === 0 ? (
          <p className="text-sm text-slate-600">No reported questions in queue right now.</p>
        ) : (
          <div className="divide-y divide-slate-200">
            {reports.map((rep) => {
              const m = rep.metadata || {};
              const isResolved = rep.status === "resolved";
              return (
                <div key={rep.id} className="flex flex-wrap items-start justify-between gap-4 py-4">
                  <div className="max-w-2xl space-y-1">
                    <div className="flex items-center gap-2">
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
                    <p className="text-xs text-rose-700 font-semibold">Issue: {m.issueType}</p>
                    {m.comment && <p className="text-xs text-slate-600">Student Note: {m.comment}</p>}
                  </div>
                  <div className="flex items-center gap-2">
                    {m.questionId && m.questionId.startsWith("pyq-") && (
                      <Link
                        href={`/admin/pyqs?edit=${encodeURIComponent(m.questionId)}`}
                        className="rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800 hover:bg-emerald-100"
                      >
                        Edit Question Directly
                      </Link>
                    )}
                    {!isResolved && (
                      <button
                        type="button"
                        onClick={() => void markResolved(rep.id)}
                        className="rounded-lg bg-[#176b3c] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#135731]"
                      >
                        Mark Resolved
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => void deleteReport(rep.id)}
                      className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700"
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
    </div>
  );
}