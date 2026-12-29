"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

const COMMANDS = [
  { title: "Admin Dashboard Overview", category: "Admin Command", href: "/admin", keywords: "home stats overview" },
  { title: "PYQ Management Studio", category: "Admin Command", href: "/admin/pyqs", keywords: "previous year questions add edit" },
  { title: "Mock Test Management", category: "Admin Command", href: "/admin/mocks", keywords: "cbt mock sets builder" },
  { title: "Reported Questions Inbox", category: "Admin Command", href: "/admin/reported-questions", keywords: "flags errors fix" },
    { title: "Syllabus Management", category: "Admin Command", href: "/admin/syllabus", keywords: "topics curriculum" },
  { title: "Notes Management", category: "Admin Command", href: "/admin/notes", keywords: "notes chapters pyq draft studio" },
  { title: "Exams Management", category: "Admin Command", href: "/admin/exams", keywords: "notifications dates" },
  { title: "Home Page Management", category: "Admin Command", href: "/admin/home-page", keywords: "banner ticker" },
  { title: "Students Corner Analytics", category: "Admin Command", href: "/admin/students-corner", keywords: "candidates metrics" },
  { title: "Live Split-Screen Visual Studio", category: "Site Editing", href: "/site-editing/studio", keywords: "preview inspect live editor" },
  { title: "Colors & Theme Presets", category: "Site Editing", href: "/site-editing/theme", keywords: "palette primary radius" },
  { title: "Text & Announcement Banner", category: "Site Editing", href: "/site-editing/text", keywords: "copy tagline" },
  { title: "Sections & Layout Control", category: "Site Editing", href: "/site-editing/sections", keywords: "toggle hide show" },
  { title: "Responsive Multi-Device Preview", category: "Site Editing", href: "/site-editing/preview", keywords: "mobile tablet desktop" },
  { title: "Design Version History & Rollback", category: "Site Editing", href: "/site-editing/history", keywords: "restore backup" },
];

export default function AdminCommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COMMANDS;
    return COMMANDS.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.keywords.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="hidden items-center gap-1.5 rounded-lg border border-[#dce5dc] bg-[#f8fbf8] px-2.5 py-1.5 text-xs font-semibold text-slate-500 transition hover:border-[#176b3c] hover:text-[#176b3c] md:inline-flex"
      >
        <span>Quick Jump...</span>
        <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-600">
          Ctrl+K
        </kbd>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/45 p-4 pt-20 backdrop-blur-xs"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#dce8dd] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center border-b border-slate-100 px-4 py-3">
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a workspace name (e.g. PYQ, Mock, Visual Studio, Theme)..."
                className="w-full text-sm font-medium text-slate-900 outline-none placeholder:text-slate-400"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg border border-slate-200 px-2 py-1 text-[11px] font-bold text-slate-500"
              >
                ESC
              </button>
            </div>
            <div className="max-h-80 divide-y divide-slate-100 overflow-y-auto">
              {filtered.length === 0 ? (
                <p className="p-6 text-center text-xs text-slate-500">No matching workspace found.</p>
              ) : (
                filtered.map((cmd) => (
                  <button
                    key={cmd.href}
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      setQuery("");
                      router.push(cmd.href);
                    }}
                    className="flex w-full items-center justify-between px-4 py-3 text-left transition hover:bg-[#f1f9f3]"
                  >
                    <div>
                      <p className="text-sm font-bold text-[#193326]">{cmd.title}</p>
                      <p className="text-[11px] font-semibold text-[#16804a]">{cmd.category}</p>
                    </div>
                    <span className="text-xs font-bold text-slate-400">Jump →</span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}