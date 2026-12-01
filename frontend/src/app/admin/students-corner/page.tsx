"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

export default function StudentsCornerAdminPage() {
  const [stats, setStats] = useState<{
    totalPyqs: number;
    dbPyqs: number;
    pendingReports: number;
    totalSyllabi: number;
    totalExams: number;
  } | null>(null);

  useEffect(() => {
    void fetch("/api/admin/stats", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        if (d.success && d.stats) setStats(d.stats);
      });
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-[.16em] text-[#16804a]">Candidate Readiness</p>
        <h1 className="mt-1 text-2xl font-black tracking-tight text-[#193326] sm:text-3xl">Students Corner Overview</h1>
        <p className="mt-1 text-sm text-slate-600">
          Live snapshot of practice inventory, exam coverage, and student feedback queues.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#dce8dd] bg-white p-5">
          <p className="text-xs font-bold uppercase text-slate-500">Total Practice Questions</p>
          <p className="mt-2 text-3xl font-black text-[#193326]">{stats ? stats.totalPyqs : "—"}</p>
          <p className="mt-1 text-xs text-emerald-700">{stats ? `${stats.dbPyqs} added via Admin Studio` : "Loading..."}</p>
        </div>
        <div className="rounded-2xl border border-[#dce8dd] bg-white p-5">
          <p className="text-xs font-bold uppercase text-slate-500">Covered Exams</p>
          <p className="mt-2 text-3xl font-black text-[#193326]">{stats ? stats.totalExams : "—"}</p>
          <p className="mt-1 text-xs text-slate-500">Odisha & Central Govt Exams</p>
        </div>
        <div className="rounded-2xl border border-[#dce8dd] bg-white p-5">
          <p className="text-xs font-bold uppercase text-slate-500">Published Syllabi</p>
          <p className="mt-2 text-3xl font-black text-[#193326]">{stats ? stats.totalSyllabi : "—"}</p>
          <p className="mt-1 text-xs text-slate-500">Structured Topic Roadmaps</p>
        </div>
        <div className="rounded-2xl border border-[#dce8dd] bg-white p-5">
          <p className="text-xs font-bold uppercase text-slate-500">Open Student Reports</p>
          <p className="mt-2 text-3xl font-black text-amber-700">{stats ? stats.pendingReports : "—"}</p>
          <Link href="/admin/reported-questions" className="mt-1 inline-block text-xs font-bold text-[#176b3c] underline">
            Review Inbox →
          </Link>
        </div>
      </div>
    </div>
  );
}