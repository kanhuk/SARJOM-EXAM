"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ALL_EXAM_SYLLABI } from "@/data/examSyllabusCatalog";
import { odishaPoliceSi2023Paper1Questions } from "@/data/odishaPoliceSi2023Paper1";
import { odishaPoliceSi2023Paper2Questions } from "@/data/odishaPoliceSi2023Paper2";
import { opscAgAso2025Paper1Questions } from "@/data/opscAgAso2025Paper1";
import { opscAgAso2025Paper2Questions } from "@/data/opscAgAso2025Paper2";
import { opscAgAso2025Paper3Questions } from "@/data/opscAgAso2025Paper3";
import { opscAso2022Paper1Questions } from "@/data/opscAso2022Paper1";
import { opscAso2022Paper2Questions } from "@/data/opscAso2022Paper2";
import { opscAso2022Paper3Questions } from "@/data/opscAso2022Paper3";
import { opscAso2019Paper1Questions } from "@/data/opscAso2019Paper1";
import { opscAso2019Paper2Questions } from "@/data/opscAso2019Paper2";
import { opscAso2019Paper3Questions } from "@/data/opscAso2019Paper3";

const REAL_CATALOG_PYQ_COUNT = new Set([
  ...opscAso2022Paper1Questions.map((q) => String(q.id)),
  ...opscAso2022Paper2Questions.map((q) => String(q.id)),
  ...opscAso2022Paper3Questions.map((q) => String(q.id)),
  ...opscAso2019Paper1Questions.map((q) => String(q.id)),
  ...opscAso2019Paper2Questions.map((q) => String(q.id)),
  ...opscAso2019Paper3Questions.map((q) => String(q.id)),
  ...opscAgAso2025Paper1Questions.map((q) => String(q.id)),
  ...opscAgAso2025Paper2Questions.map((q) => String(q.id)),
  ...opscAgAso2025Paper3Questions.map((q) => String(q.id)),
  ...odishaPoliceSi2023Paper1Questions.map((q) => String(q.id)),
  ...odishaPoliceSi2023Paper2Questions.map((q) => String(q.id)),
]).size;
import { fetchWithInstantCache } from "@/lib/sarjomCache";

export default function AdminPage() {
  const [stats, setStats] = useState<{
    totalPyqs: number;
    dbPyqs: number;
    dbMocks: number;
    pendingReports: number;
    totalSyllabi: number;
    totalExams: number;
  }>({
    totalPyqs: REAL_CATALOG_PYQ_COUNT,
    dbPyqs: 0,
    dbMocks: 0,
    pendingReports: 0,
    totalSyllabi: ALL_EXAM_SYLLABI.length,
    totalExams: ALL_EXAM_SYLLABI.length,
  });

  useEffect(() => {
    try {
      localStorage.removeItem("sarjom_cache_admin-dashboard-stats");
      localStorage.removeItem("sarjom_cache_admin-dashboard-stats-v2");
    } catch {}
    fetch(`/api/admin/stats?t=${Date.now()}`, { cache: "no-store", credentials: "include" })
      .then((r) => r.json())
      .then((d) => {
        if (d?.success && d.stats) {
          setStats((prev) => ({
            ...d.stats,
            totalPyqs: Math.max(REAL_CATALOG_PYQ_COUNT, Number(d.stats.totalPyqs || 0)),
          }));
        }
      })
      .catch(() => {});
  }, []);

  const groups = [
    {
      title: "PYQ Management",
      description: "Manage verified Previous Year Questions with 4 option-by-option explanations (PYQ archive only).",
      href: "/admin/pyqs",
      icon: "▤",
      badge: `${stats.totalPyqs.toLocaleString("en-IN")} PYQs`,
      accent: "from-emerald-500 to-teal-600",
    },
    {
      title: "Mock Management",
      description: "Create and publish dedicated CBT Mock Test sets completely separate from PYQs.",
      href: "/admin/mocks",
      icon: "✦",
      badge: stats ? `${stats.dbMocks} Mock Sets` : "Loading Mocks...",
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

      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {groups.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#dce8dd] bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9ec8a7] hover:shadow-md"
            >
              <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${item.accent} opacity-75 transition-opacity group-hover:opacity-100`} />
              <div>
                <div className="grid grid-cols-[auto_1fr_auto] items-center gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#eaf5ed] text-base font-bold text-[#176b3c] ring-1 ring-[#d3e8d8] transition group-hover:bg-[#176b3c] group-hover:text-white">
                    {item.icon}
                  </span>
                  <h2 className="px-1 text-center text-base font-extrabold leading-snug text-[#193326] group-hover:text-[#176b3c]">
                    {item.title}
                  </h2>
                  <span className="rounded-full border border-[#d6e8da] bg-[#f1f9f3] px-2.5 py-1 text-[11px] font-bold text-[#176b3c] whitespace-nowrap">
                    {item.badge}
                  </span>
                </div>
                <p className="mt-3.5 text-center text-sm leading-6 text-slate-600">{item.description}</p>
              </div>
              <div className="mt-5 flex items-center justify-center gap-1.5 border-t border-slate-100 pt-3.5 text-xs font-extrabold uppercase tracking-wider text-[#176b3c]">
                <span>Open Workspace</span>
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </div>
            </Link>
          ))}
        </section>
    </div>
  );
}