"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BellRing, ArrowUpRight } from "lucide-react";
import {
  EXAM_UPDATES_CATALOG,
  getLatestExamUpdatesSorted,
  type ExamUpdateItem,
} from "@/data/examUpdatesCatalog";

interface LiveNoticeFeedProps {
  limit?: number;
  stateFilter?: "All" | "Odisha" | "Jharkhand" | "All India";
}

export default function LiveNoticeFeed({
  limit = 6,
  stateFilter = "All",
}: LiveNoticeFeedProps) {
  const [items, setItems] = useState<ExamUpdateItem[]>(() =>
    getLatestExamUpdatesSorted(EXAM_UPDATES_CATALOG),
  );

  useEffect(() => {
    const supabaseUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/^[\uFEFF\s]+|[\s]+$/g, ""));
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!supabaseUrl || !supabaseKey) return;

    let active = true;
    (async () => {
      try {
        const endpoint = `${supabaseUrl.replace(/\/+$/, "")}/rest/v1/exam_updates?select=*`;
        const res = await fetch(endpoint, {
          headers: {
            apikey: supabaseKey,
            Authorization: `Bearer ${supabaseKey}`,
          },
        });
        if (!res.ok) return;
        const rows = (await res.json()) as Array<Record<string, unknown>>;
        if (!active || !Array.isArray(rows) || rows.length === 0) return;

        const mergedBySlug = new Map<string, ExamUpdateItem>();
        for (const baseItem of EXAM_UPDATES_CATALOG) {
          mergedBySlug.set(baseItem.slug, baseItem);
        }

        rows.forEach((r, idx) => {
          if (typeof r.title !== "string" || !r.title.trim()) return;
          const slug = String(r.slug || `update-${idx}`);
          const fallback = mergedBySlug.get(slug);
          mergedBySlug.set(slug, {
            id: String(r.id || fallback?.id || slug),
            slug,
            state: (r.state as ExamUpdateItem["state"]) || fallback?.state || "Odisha",
            examTag: String(r.exam_tag || fallback?.examTag || "OSSC"),
            kind: (r.kind as ExamUpdateItem["kind"]) || fallback?.kind || "Notification",
            title: String(r.title),
            authorId: String(r.author_id || fallback?.authorId || "sarjom-editorial-desk"),
            authorName: String(r.author_name || fallback?.authorName || "SARJOM Editorial Desk"),
            publishedOn: String(r.published_on || fallback?.publishedOn || "November 25, 2026 06:00 PM IST"),
            metaDescription: String(r.meta_description || r.summary || fallback?.metaDescription || ""),
            summary: String(r.summary || fallback?.summary || ""),
            syllabusSlug: String(r.syllabus_slug || fallback?.syllabusSlug || "ossc-cgl"),
            pyqQuery: String(r.pyq_query || fallback?.pyqQuery || ""),
            officialPortalLabel: String(r.official_portal_label || fallback?.officialPortalLabel || "Official Portal"),
            officialPortalUrl: String(r.official_portal_url || fallback?.officialPortalUrl || "https://sarjomexam.in"),
            overview: Array.isArray(r.overview) ? (r.overview as string[]) : fallback?.overview ?? [],
            examHighlights: Array.isArray(r.exam_highlights) ? (r.exam_highlights as string[]) : fallback?.examHighlights ?? [],
            patternNotes: Array.isArray(r.pattern_notes) ? (r.pattern_notes as string[]) : fallback?.patternNotes ?? [],
            syllabusPoints: Array.isArray(r.syllabus_points) ? (r.syllabus_points as string[]) : fallback?.syllabusPoints ?? [],
            preparationPlan: Array.isArray(r.preparation_plan) ? (r.preparation_plan as string[]) : fallback?.preparationPlan ?? [],
            faqs: Array.isArray(r.faqs) ? (r.faqs as ExamUpdateItem["faqs"]) : fallback?.faqs ?? [],
          });
        });

        setItems(getLatestExamUpdatesSorted(Array.from(mergedBySlug.values())));
      } catch {
        // Keep local latest-first items on error
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  const visibleItems = items
    .filter((entry) => stateFilter === "All" || entry.state === stateFilter)
    .slice(0, limit);

  return (
    <section
      aria-label="Live Exam Notices"
      className="rounded-3xl border border-border bg-surface p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 pb-3.5">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-primary/15 text-primary">
            <BellRing className="h-4 w-4" />
          </span>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-primary">
              LIVE NOTICE STREAM
            </p>
            <h2 className="text-base font-extrabold text-text-primary sm:text-lg">
              Latest Exam Updates and Guides First
            </h2>
          </div>
        </div>

        <Link
          href="/updates"
          className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
        >
          <span>All Updates</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <ul className="mt-4 divide-y divide-border/70">
        {visibleItems.map((notice, index) => (
          <li key={notice.id} className="py-3 first:pt-1 last:pb-1">
            <Link
              href={`/exams/updates/${notice.slug}`}
              className="group flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                  {index === 0 && (
                    <span className="rounded bg-emerald-600 px-1.5 py-0.5 font-bold text-white">
                      LATEST
                    </span>
                  )}
                  <span className="rounded bg-primary/15 px-2 py-0.5 font-bold text-primary">
                    {notice.state} · {notice.examTag} · {notice.kind}
                  </span>
                  <span className="text-text-secondary">{notice.publishedOn}</span>
                </div>
                <p className="mt-1 truncate text-sm font-bold text-text-primary transition group-hover:text-primary">
                  {notice.title}
                </p>
              </div>
              <span className="shrink-0 text-xs font-bold text-primary">
                Open Update
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}