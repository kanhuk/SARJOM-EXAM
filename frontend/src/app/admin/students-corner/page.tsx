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
      <div className="space-y-4">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-2xl font-black tracking-tight text-[#193326] sm:text-3xl">Students Corner Overview</h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Live snapshot of practice inventory, exam coverage, and student feedback queues.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-start gap-2 border-b border-[#dce8dd] pb-3">
          <Link href="/admin/pyqs" className="rounded-xl bg-[#176b3c] px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-[#135731]">
            PYQ Studio
          </Link>
          <Link href="/admin/mocks" className="rounded-xl border border-[#dce8dd] bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-[#f0f7f1] hover:text-[#176b3c]">
            Mock Studio
          </Link>
          <Link href="/admin/syllabus" className="rounded-xl border border-[#dce8dd] bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-[#f0f7f1] hover:text-[#176b3c]">
            Syllabus Studio
          </Link>
          <Link href="/admin/reported-questions" className="rounded-xl border border-[#dce8dd] bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-[#f0f7f1] hover:text-[#176b3c]">
            Reported Questions
          </Link>
        </div>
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