"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { fetchWithInstantCache } from "@/lib/sarjomCache";

export default function AdminPage() {
  const [stats, setStats] = useState<{
    totalPyqs: number;
    dbPyqs: number;
    dbMocks: number;
    pendingReports: number;
    totalSyllabi: number;
    totalExams: number;
  } | null>(null);

  useEffect(() => {
    void fetchWithInstantCache<{ success?: boolean; stats?: typeof stats }>(
      "admin-dashboard-stats",
      () => fetch("/api/admin/stats").then((r) => r.json()),
      30_000,
      (fresh) => {
        if (fresh?.success && fresh.stats) setStats(fresh.stats);
      }
    )
      .then((d) => {
        if (d?.success && d.stats) setStats(d.stats);
      })
      .catch(() => {});
  }, []);

  const groups = [
    {
      title: "PYQ Management",
      description: "Manage verified Previous Year Questions with 4 option-by-option explanations (PYQ archive only).",
      href: "/admin/pyqs",
      icon: "▤",
      badge: stats ? `${stats.totalPyqs} PYQs` : "PYQ Track",
      accent: "from-emerald-500 to-teal-600",
    },
    {
      title: "Mock Management",
      description: "Create and publish dedicated CBT Mock Test sets completely separate from PYQs.",
      href: "/admin/mocks",
      icon: "✦",
      badge: stats ? `${stats.dbMocks} Custom Mocks` : "Mock Track",
      accent: "from-teal-500 to-cyan-600",
    },
    {
      title: "Exams Management",
      description: "Review canonical exam records, blueprints, and publication status.",
      href: "/admin/exams",
      icon: "◎",
      badge: stats ? `${stats.totalExams} Exams` : "Active",
      accent: "from-sky-500 to-blue-600",
    },
    {
      title: "Reported Questions",
      description: "Review student-reported answer key or option issues and mark them resolved.",
      href: "/admin/reported-questions",
      icon: "⚑",
      badge: stats ? `${stats.pendingReports} Pending Reports` : "Live Inbox",
      accent: "from-amber-500 to-orange-600",
    },
    {
      title: "Syllabus Management",
      description: "Add and publish exam syllabi and topic checklists without editing code.",
      href: "/admin/syllabus",
      icon: "▧",
      badge: stats ? `${stats.totalSyllabi} Syllabi` : "Active Studio",
      accent: "from-indigo-500 to-violet-600",
    },
    {
      title: "Home Page Management",
      description: "Review homepage presentation, announcements, and featured exam sections.",
      href: "/admin/home-page",
      icon: "⌂",
      badge: "Site Editor",
      accent: "from-emerald-600 to-green-700",
    },
    {
      title: "Health & JSON Backup",
      description: "Scan question quality, auto-fill missing 4-option explanations, and export/restore database backups.",
      href: "/admin/tools",
      icon: "⚙",
      badge: "Pro Tools",
      accent: "from-emerald-500 to-cyan-600",
    },
    {
      title: "Students Corner",
      description: "Monitor candidate activity, mock attempts, and test readiness.",
      href: "/admin/students-corner",
      icon: "♙",
      badge: "Analytics",
      accent: "from-slate-600 to-slate-800",
    },
  ];

  return (
    <div className="space-y-8">
      <section className="mx-auto max-w-3xl pt-2 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#cfe3d4] bg-[#eaf5ed] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[.18em] text-[#16804a]">
          Administrator Workspace
        </span>
        <h1 className="mt-3 text-3xl font-black tracking-tight text-[#142b20] sm:text-4xl lg:text-5xl">
          Admin Command
        </h1>
        <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
          Manage PYQs, Mock Tests, syllabi, and student reports from separate dedicated workspaces.
        </p>
      </section>

      <section className="rounded-3xl border border-[#dce8dd] bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <div>
            <p className="text-base font-extrabold text-[#193326]">Workspace Overview</p>
            <p className="mt-0.5 text-xs text-slate-500">Select a dedicated module below to manage live platform content.</p>
          </div>
          <Link
            href="/site-editing"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#176b3c] px-4 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-[#135731]"
          >
            <span>Open Visual Site Editor</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {groups.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#e0e9e1] bg-gradient-to-b from-white to-[#f9fcf9] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9ec8a7] hover:shadow-md"
            >
              <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${item.accent} opacity-75 transition-opacity group-hover:opacity-100`} />
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#eaf5ed] text-lg font-bold text-[#176b3c] ring-1 ring-[#d3e8d8] transition group-hover:bg-[#176b3c] group-hover:text-white">
                    {item.icon}
                  </span>
                  <span className="rounded-full border border-[#d6e8da] bg-[#f1f9f3] px-3 py-1 text-[11px] font-bold text-[#176b3c]">
                    {item.badge}
                  </span>
                </div>
                <h2 className="mt-5 text-base font-extrabold text-[#193326] group-hover:text-[#176b3c]">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
              </div>
              <div className="mt-5 flex items-center gap-1.5 border-t border-slate-100 pt-3.5 text-xs font-extrabold uppercase tracking-wider text-[#176b3c]">
                <span>Open Workspace</span>
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}