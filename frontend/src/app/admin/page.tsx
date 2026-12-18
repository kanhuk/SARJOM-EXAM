"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ALL_EXAM_SYLLABI } from "@/data/examSyllabusCatalog";
import { TOTAL_CATALOG_PYQ_COUNT } from "@/data/pyqMasterRegistry";

const REAL_CATALOG_PYQ_COUNT = TOTAL_CATALOG_PYQ_COUNT;
import { fetchWithInstantCache } from "@/lib/sarjomCache";

const ADMIN_CARD_TONES: Record<string, string> = {
  "/admin/pyqs": "bg-emerald-50 text-[#176b3c] border-emerald-200/80",
  "/admin/mocks": "bg-indigo-50 text-indigo-700 border-indigo-200/80",
  "/admin/exams": "bg-teal-50 text-teal-700 border-teal-200/80",
  "/admin/reported-questions": "bg-amber-50 text-amber-800 border-amber-200/80",
  "/admin/syllabus": "bg-sky-50 text-sky-700 border-sky-200/80",
  "/admin/home-page": "bg-slate-100 text-slate-700 border-slate-200",
  "/admin/tools": "bg-violet-50 text-violet-700 border-violet-200/80",
  "/admin/students-corner": "bg-rose-50 text-rose-700 border-rose-200/80",
};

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
    <div className="space-y-6">
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            data-admin-static-card="true"
            className="group flex flex-col justify-between rounded-2xl border border-[#dce8dd] bg-white p-5 transition-colors hover:border-[#176b3c]/50"
          >
            <div className="flex h-full flex-col justify-between">
              <div>
                <div className="grid grid-cols-[2.25rem_minmax(0,1fr)_2.25rem] items-center gap-2">
                  <span className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border text-sm font-bold ${ADMIN_CARD_TONES[card.href] || "bg-[#edf7f0] text-[#176b3c] border-[#dce8dd]"}`}>
                    {card.icon}
                  </span>
                  <h2 className="truncate text-center text-base font-black text-[#193326]">
                    {card.title}
                  </h2>
                  <span aria-hidden="true" className="h-9 w-9" />
                </div>
                <p className="mt-2.5 text-center text-xs leading-relaxed text-slate-600">
                  {card.description}
                </p>
              </div>
              <div className="mt-4 flex justify-center">
                <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-[#176b3c]">
                  {card.badge}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
}