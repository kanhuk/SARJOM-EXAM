"use client";


import { EXAM_UPDATES_CATALOG, getLatestExamUpdatesSorted } from "@/data/examUpdatesCatalog";
import { CURRENT_AFFAIRS_ENTRIES } from "@/data/currentAffairsCatalog";
import "./homepage-premium.css";

import { useEffect, useState } from "react";
import Link from "next/link";
import * as syllabusMod from "@/data/examSyllabusCatalog";
import * as mockMod from "@/data/mockCatalog";
import { motion, useReducedMotion } from "framer-motion";
import { getContent } from "@/lib/api";
import { HomepageLiveSandbox } from "@/components/HomepageLiveSandbox";
import { StickyPrepStack } from "@/components/StickyPrepStack";
import { CategoryExamStack } from "@/components/CategoryExamStack";

type SearchResponse = {
  success?: boolean;
  found?: boolean;
  answer?: string;
  error?: string;
  message?: string;
};

type TickerItem = {
  id: string;
  title: string;
  category: "exam" | "admit-card" | "answer-key" | "result" | "deadline" | "pyq";
  label: string;
  link: string;
  source?: string;
};

function mapKindToTickerCategory(kind: string): TickerItem["category"] {
  const lower = kind.toLowerCase();
  if (lower.includes("admit")) return "admit-card";
  if (lower.includes("result")) return "result";
  if (lower.includes("answer")) return "answer-key";
  if (lower.includes("calendar") || lower.includes("schedule")) return "deadline";
  if (lower.includes("strategy") || lower.includes("guide")) return "pyq";
  return "exam";
}

function getNoticeCategoryColors(label: string) {
  const upper = label.toUpperCase();
  if (upper.includes("ADMIT")) {
    return {
      pillStyle: "border-emerald-500/40 bg-emerald-500/10 hover:bg-emerald-500/20",
      badgeStyle: "bg-emerald-600 text-white",
      textStyle: "text-emerald-950 dark:text-emerald-100",
    };
  }
  if (upper.includes("NOTIFICATION")) {
    return {
      pillStyle: "border-blue-500/40 bg-blue-500/10 hover:bg-blue-500/20",
      badgeStyle: "bg-blue-600 text-white",
      textStyle: "text-blue-950 dark:text-blue-100",
    };
  }
  if (upper.includes("CALENDAR") || upper.includes("SCHEDULE") || upper.includes("DATE")) {
    return {
      pillStyle: "border-amber-500/40 bg-amber-500/10 hover:bg-amber-500/20",
      badgeStyle: "bg-amber-600 text-white",
      textStyle: "text-amber-950 dark:text-amber-100",
    };
  }
  if (upper.includes("RESULT")) {
    return {
      pillStyle: "border-purple-500/40 bg-purple-500/10 hover:bg-purple-500/20",
      badgeStyle: "bg-purple-600 text-white",
      textStyle: "text-purple-950 dark:text-purple-100",
    };
  }
  return {
    pillStyle: "border-teal-500/40 bg-teal-500/10 hover:bg-teal-500/20",
    badgeStyle: "bg-teal-600 text-white",
    textStyle: "text-teal-950 dark:text-teal-100",
  };
}

const initialNotices: TickerItem[] = getLatestExamUpdatesSorted(EXAM_UPDATES_CATALOG).map((item) => {
  const shortLine = item.shortNotice && item.shortNotice.trim() ? item.shortNotice.trim() : item.title;
  const cat = mapKindToTickerCategory(item.kind);
  return {
    id: item.id,
    title: shortLine,
    category: cat,
    label: item.kind.toUpperCase(),
    link: `/exams/updates/${item.slug}`,
    source: `${item.state} · ${item.examTag}`,
  };
});

const popularCoreExams = [
  "Odisha Police SI",
  "OSSC CGL", "CUET PG",
  "OPSC ASO",
  "UPSC CSE",
  "SSC CGL",
  "UGC NET",
];

const workspaces = [
  {
    idx: "01",
    title: "Exam Directory",
    desc: "Latest recruitment notifications, eligibility criteria, and official exam calendars for Odisha and Central Government exams.",
    href: "/exams",
    action: "Explore exams",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    idx: "02",
    title: "Syllabus Explorer",
    desc: "Detailed subject-wise syllabus, exam pattern, and topic weightage so you know exactly what to study.",
    href: "/syllabus",
    action: "Browse syllabus",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  },
  {
    idx: "03",
    title: "Study Center",
    desc: "Real previous year question papers and timed practice tests with instant answers and detailed solutions.",
    href: "/pyq",
    action: "Start practice",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

export default function HomePage() {
  const prefersReducedMotion = useReducedMotion();
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SearchResponse | null>(null);
  const [tickerItems, setTickerItems] = useState<TickerItem[]>(initialNotices);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [hubFilter, setHubFilter] = useState<string>("");
  const [siteConfig, setSiteConfig] = useState<{
    announcementEnabled?: boolean;
    announcementBadge?: string;
    announcementText?: string;
    announcementLink?: string;
    featuredExamTag?: string;
    heroKicker?: string;
    heroSubtitle?: string;
    primaryCtaLabel?: string;
    primaryCtaLink?: string;
    priorityLinks?: Array<{ label: string; href: string }>;
    showNoticeTicker?: boolean;
    showPriorityStrip?: boolean;
    showTrustCounters?: boolean;
  } | null>(null);

  useEffect(() => {
    fetch("/api/site-config", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        if (d?.success && d.config) setSiteConfig(d.config);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    let active = true;

    async function syncLiveUpdates() {
      const supabaseUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/^[\uFEFF\s]+|[\s]+$/g, ""));
      const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
      if (!supabaseUrl || !supabaseKey) return;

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

        const merged = new Map(EXAM_UPDATES_CATALOG.map((item) => [item.slug, item]));
        rows.forEach((r, idx) => {
          if (typeof r.title !== "string" || !r.title.trim()) return;
          const slug = String(r.slug || `update-${idx}`);
          const base = merged.get(slug);
          merged.set(slug, {
            id: String(r.id || base?.id || slug),
            slug,
            state: (r.state as "Odisha" | "Jharkhand" | "All India") || base?.state || "Odisha",
            examTag: String(r.exam_tag || base?.examTag || "OSSC"),
            kind: (r.kind as "Admit Card" | "Notification" | "Result" | "Exam Calendar" | "Strategy Guide") || base?.kind || "Notification",
            title: String(r.title),
            shortNotice: typeof r.short_notice === "string" ? r.short_notice : base?.shortNotice,
            authorId: String(r.author_id || base?.authorId || "sarjom-editorial-desk"),
            authorName: String(r.author_name || base?.authorName || "SARJOM Editorial Desk"),
            publishedOn: String(r.published_on || base?.publishedOn || "November 26, 2026 06:00 PM IST"),
            metaDescription: String(r.meta_description || r.summary || base?.metaDescription || ""),
            summary: String(r.summary || base?.summary || ""),
            syllabusSlug: String(r.syllabus_slug || base?.syllabusSlug || "ossc-cgl"),
            pyqQuery: String(r.pyq_query || base?.pyqQuery || ""),
            officialPortalLabel: String(r.official_portal_label || base?.officialPortalLabel || "Official Portal"),
            officialPortalUrl: String(r.official_portal_url || base?.officialPortalUrl || "https://sarjomexam.in"),
            overview: Array.isArray(r.overview) ? (r.overview as string[]) : base?.overview ?? [],
            examHighlights: Array.isArray(r.exam_highlights) ? (r.exam_highlights as string[]) : base?.examHighlights ?? [],
            patternNotes: Array.isArray(r.pattern_notes) ? (r.pattern_notes as string[]) : base?.patternNotes ?? [],
            syllabusPoints: Array.isArray(r.syllabus_points) ? (r.syllabus_points as string[]) : base?.syllabusPoints ?? [],
            preparationPlan: Array.isArray(r.preparation_plan) ? (r.preparation_plan as string[]) : base?.preparationPlan ?? [],
            faqs: Array.isArray(r.faqs) ? (r.faqs as Array<{ question: string; answer: string }>) : base?.faqs ?? [],
          });
        });

        const sorted = getLatestExamUpdatesSorted(Array.from(merged.values()));
        const syncedTicker: TickerItem[] = sorted.map((item) => {
          const shortLine = item.shortNotice && item.shortNotice.trim() ? item.shortNotice.trim() : item.title;
          const cat = mapKindToTickerCategory(item.kind);
          return {
            id: item.id,
            title: shortLine,
            category: cat,
            label: item.kind.toUpperCase(),
            link: `/exams/updates/${item.slug}`,
            source: item.examTag,
          };
        });

        if (active && syncedTicker.length > 0) {
          setTickerItems(syncedTicker);
        }
      } catch {
        // Keep initial sorted catalog notices
      }
    }

    void syncLiveUpdates();
    return () => {
      active = false;
    };
  }, []);

  async function executeSearch(searchTerm: string) {
    const clean = searchTerm.trim();
    if (!clean) return;

    setLoading(true);
    setResult(null);

    const qLower = clean.toLowerCase();
    const builtInGuides: Record<string, string> = {
      "odisha police si": "Odisha Police Sub-Inspector (SI): Paper I (Odia & English) & Paper II (General Studies) syllabus blueprints, full mock tests, and shift-wise PYQs are live.",
      "ugc net": "UGC NET (Code 01 Economics & Paper 1): All 10 official units, JRF/Assistant Professor syllabus, and shift-wise CBT PYQs are ready to practice.",
      "opsc aso": "OPSC Assistant Section Officer (ASO): Objective written exam syllabus (GA, Reasoning, Quant, English, Odia) and full/subject mock tests are live.",
      "opsc oas": "OPSC Odisha Civil Services (OAS): Prelims (GS I & CSAT), Mains General Studies I–II, Odisha GK syllabus, and full prelims mock tests are available.",
      "ossc cgl": "OSSC CGL Specialist (CGLRE): Preliminary General Awareness, Odisha GK, Quantitative Aptitude, Reasoning, and subject mock tests are live.",
      "upsc cse": "UPSC Civil Services (IAS / IPS): Prelims GS Paper I (Polity, Economy, History, Geography) & Mains GS Papers I–IV + Essay blueprints are live.",
      "upsc": "UPSC All Exams (CSE IAS/IPS, CAPF AC, EPFO EO/AO, IES/ISS, CMS, CDS, NDA): Official syllabi, GS/aptitude papers, and shift-wise PYQs are available.",
      "defence": "Defence Exams (NDA, CDS, AFCAT & Agniveer): Mathematics, General Ability Test (GAT), English, General Knowledge, and CBT practice sets are available.",
      "ssc cgl": "SSC CGL, CHSL & MTS: Tier-I & Tier-II Quantitative Aptitude, Reasoning, English Comprehension, and General Awareness shift-wise PYQs and CBT mocks are live.",
      "banking": "Banking Exams (IBPS PO/Clerk, SBI PO, RRB Officer): Prelims & Mains Reasoning, Quantitative Aptitude, English, and Banking Awareness practice sets are ready.",
      "railway": "Railway Recruitment (RRB NTPC, Group D & ALP): CBT-1 & CBT-2 Mathematics, General Intelligence, General Science, and previous shift papers are available.",
      "cuet pg": "CUET PG Entrance: Domain-specific postgraduate entrance syllabus blueprints (Economics, Sociology, Political Science, General Paper) and past papers are live.",
      "teaching": "Teaching Exams (UGC NET, CTET, OTET/OSSTET): Child Development & Pedagogy, Teaching Aptitude, Paper-1 & Subject-specific PYQs are available.",
    };

    const rawSyl = Object.values(syllabusMod).find((v) => Array.isArray(v) || (v && typeof v === "object"));
    const syllabusList = Array.isArray(rawSyl) ? rawSyl : Object.values(rawSyl || {});
    const rawMock = Object.values(mockMod).find((v) => Array.isArray(v) || (v && typeof v === "object"));
    const mockList = Array.isArray(rawMock) ? rawMock : Object.values(rawMock || {});

    const localSyllabi = syllabusList.filter((item: any) =>
      JSON.stringify(item).toLowerCase().includes(qLower)
    );
    const localMocks = mockList.filter((item: any) =>
      JSON.stringify(item).toLowerCase().includes(qLower)
    );

    let apiRecords: any[] = [];
    try {
      const res = await fetch(`/api/content?q=${encodeURIComponent(clean)}`, { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        const rawRecords = Array.isArray(data?.records) ? data.records : [];
        apiRecords = rawRecords.filter((item: any) =>
          JSON.stringify(item).toLowerCase().includes(qLower)
        );
      }
    } catch {}

    const totalHits = localSyllabi.length + localMocks.length + apiRecords.length;
    const presetKey = Object.keys(builtInGuides).find(
      (k) => qLower.includes(k) || k.includes(qLower)
    );

    if (totalHits > 0) {
      const topTitles = [
        ...localSyllabi.slice(0, 2).map((x: any) => x.title || x.name),
        ...localMocks.slice(0, 2).map((x: any) => x.title),
        ...apiRecords.slice(0, 2).map((x: any) => x.title),
      ].filter(Boolean);

      setResult({
        found: true,
        answer: `Found ${totalHits} verified item(s) for "${clean}" (${localSyllabi.length} Syllabi, ${localMocks.length} Mock Tests${apiRecords.length ? `, ${apiRecords.length} Live Records` : ""}): ${topTitles.join(" • ")}.`,
      });
    } else if (presetKey) {
      setResult({
        found: true,
        answer: builtInGuides[presetKey],
      });
    } else {
      setResult({
        found: false,
        message: `No exact matches found for "${clean}". Try searching OPSC ASO, OPSC OAS, Odisha Police SI, OSSC CGL, UPSC CSE, UGC NET, SSC CGL, Banking, Railway, Defence, or CUET PG.`,
      });
    }

    setLoading(false);
  }

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    await executeSearch(query);
  }

  function handlePillClick(val: string) {
    setQuery(val);
    void executeSearch(val);
  }

  function getBadgeClass(cat: string) {
    switch (cat) {
      case "pyq":
        return "bg-primary/15 text-primary border border-primary/40";
      case "exam":
        return "bg-sky-500/15 text-sky-800 dark:text-sky-300 border border-sky-500/40";
      case "admit-card":
        return "bg-amber-400/15 text-amber-800 dark:text-amber-300 border border-amber-400/40";
      case "answer-key":
        return "bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border border-emerald-500/40";
      case "result":
        return "bg-violet-500/15 text-violet-800 dark:text-violet-300 border border-violet-500/40";
      default:
        return "bg-slate-700/50 text-slate-200 border border-slate-600";
    }
  }

  const displayNotices = [...tickerItems, ...tickerItems];

  return (
    <main id="main-content" className="sarjom-viewport">
      <div>
        {/* PINNED ADMIN ANNOUNCEMENT BANNER */}
        {siteConfig?.announcementEnabled && siteConfig?.announcementText && (
          <div className="mb-3 flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-2.5 text-center text-xs sm:text-sm">
            <span className="rounded-md bg-[#126b3d] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
              {siteConfig.announcementBadge || "LIVE"}
            </span>
            <Link
              href={siteConfig.announcementLink || "/pyq"}
              className="font-bold text-emerald-950 hover:underline dark:text-emerald-100"
            >
              {siteConfig.announcementText} →
            </Link>
            {siteConfig.featuredExamTag && (
              <span className="rounded-full border border-amber-500/40 bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-bold text-amber-900 dark:text-amber-200">
                ★ {siteConfig.featuredExamTag}
              </span>
            )}
          </div>
        )}

        {/* HERO SECTION */}
        <header className="sarjom-hero-matrix !pt-3 !pb-4 sm:!pt-4 sm:!pb-5 !bg-transparent !border-0 !shadow-none">

          <h1 className="sarjom-core-heading">
            <span className="sarjom-muted-line">Target Your Exam,</span>
            <span className="sarjom-electric-text">
              Structure Your <span className="highlight-accent">Preparation</span>
            </span>
          </h1>

          <p className="sarjom-descriptor">{siteConfig?.heroSubtitle || "Complete official syllabus, authentic previous year question papers, and full-length mock tests with timely exam alerts—built for serious aspirants."}</p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={siteConfig?.primaryCtaLink || "/pyq"}
              className="rounded-xl bg-[#126b3d] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#059669]"
            >
              {siteConfig?.primaryCtaLabel || "Start PYQ Practice"}
            </Link>
            <Link
              href="/syllabus"
              className="rounded-xl border border-border bg-surface/90 px-5 py-3 text-sm font-semibold text-text-primary transition hover:border-[#10B981] hover:text-[#059669]"
            >
              Explore Syllabus
            </Link>
          </div>

          {loading && (
            <div className="mt-5 flex items-center gap-2 font-mono text-xs text-text-secondary">
              <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-primary" />
              <span>Finding matching exams and papers...</span>
            </div>
          )}

          {result && (
            <div className="mt-5 w-full max-w-2xl rounded-2xl border border-border bg-surface p-4 text-left shadow-lg">
              <div className="flex items-center justify-between border-b border-border pb-2.5">
                <div className="flex items-center gap-2 font-mono text-xs font-bold text-primary">
                  <span className="h-2 w-2 rounded-full bg-primary" />
                  <span>SEARCH RESULT</span>
                </div>
                <button
                  type="button"
                  onClick={() => setResult(null)}
                  className="font-mono text-xs text-text-secondary hover:text-text-primary"
                >
                  Close ✕
                </button>
              </div>

              {result.found ? (
                <div className="mt-3 text-sm leading-relaxed text-text-primary">
                  <p>{result.answer || result.message}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                  <Link
                    href={`/pyq?q=${encodeURIComponent(query || "Odisha")}`}
                    className="rounded-lg bg-[#126b3d] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#059669]"
                  >
                    Open PYQ Practice
                  </Link>
                  <Link
                    href="/syllabus"
                    className="rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-semibold text-text-primary hover:border-primary"
                  >
                    Browse Syllabus
                  </Link>
                </div>
                </div>
              ) : (
                <div className="mt-3 flex items-start gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/15 font-mono text-xs font-bold text-primary">
                    i
                  </span>
                  <div>
                    <h4 className="text-sm font-bold text-text-primary">No exact matches found</h4>
                    <p className="mt-0.5 text-xs text-text-secondary">
                      {result.message || "Try searching with an official exam name or syllabus topic."}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </header>

        {/* TRUST COUNTER BAR */}
        <CategoryExamStack />

        {/* ACTIVE WORKSPACES — BOOK-PAGE STICKY STACKING CARDS */}
        <StickyPrepStack />

        

        

        

        {/* LATEST EXAM NOTIFICATIONS FEED — COMPACT BULLETIN STRIP */}
        <section aria-labelledby="latest-updates-heading" className="mt-10">
          <div className="rounded-3xl border border-[#c5dfcc] bg-surface p-4 shadow-sm dark:border-emerald-900/70 dark:bg-[#0d1c16] sm:p-5">
            {/* Header Row */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#176b3c]" />
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#176b3c] dark:text-emerald-400">
                      LIVE BULLETIN
                    </span>
                    <h2 id="latest-updates-heading" className="text-base font-black tracking-tight text-text-primary dark:text-white sm:text-lg">
                      Latest Exam Updates &amp; Notices
                    </h2>
                  </div>
                </div>
              </div>

              <Link
                href="/updates"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#c5dfcc] bg-[#f4faf5] px-3.5 py-1 font-mono text-[11px] font-extrabold text-[#176b3c] transition hover:bg-[#176b3c] hover:text-white dark:border-emerald-800/70 dark:bg-emerald-950/70 dark:text-emerald-300 dark:hover:bg-emerald-700 dark:hover:text-white"
              >
                <span>All Updates ({tickerItems.length})</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            {/* Compact 5-Row Scannable Bulletin List */}
            <div className="mt-2.5 divide-y divide-slate-100 dark:divide-slate-800/80">
              {tickerItems.slice(0, 5).map((notice) => {
                const palette = getNoticeCategoryColors(notice.label);
                return (
                  <Link
                    key={`bulletin-${notice.id}`}
                    href={notice.link}
                    className="group flex flex-col justify-between gap-2 rounded-xl px-2.5 py-2.5 transition hover:bg-[#f4faf5] dark:hover:bg-[#08130e] sm:flex-row sm:items-center sm:gap-4"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className={`shrink-0 rounded-md px-2 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider ${palette.badgeStyle}`}>
                        {notice.label}
                      </span>
                      <span className="truncate text-xs font-bold text-text-primary group-hover:text-[#176b3c] dark:text-slate-100 dark:group-hover:text-emerald-400 sm:text-[13.5px]">
                        {notice.title}
                      </span>
                    </div>

                    <div className="flex shrink-0 items-center justify-between gap-3 pl-0.5 sm:justify-end sm:pl-0">
                      {notice.source && (
                        <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-text-secondary dark:bg-slate-800 dark:text-slate-300">
                          {notice.source}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] font-extrabold text-[#176b3c] transition-transform group-hover:translate-x-0.5 dark:text-emerald-400">
                        <span>Read</span>
                        <span aria-hidden="true">→</span>
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <HomepageLiveSandbox />

        {/* FREQUENTLY ASKED QUESTIONS */}
        <section aria-labelledby="faq-heading" className="mt-12">
          <div className="sarjom-section-meta mx-auto max-w-2xl text-center">
            <span className="sarjom-kicker-sm">ASPIRANT GUIDE</span>
            <h2 id="faq-heading">Frequently Asked Questions</h2>
          </div>

          <div className="mt-4 space-y-3">
            <details className="group rounded-2xl border border-border bg-surface px-5 py-4 transition open:border-emerald-700/40">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-text-primary sm:text-base">
                <span>What exams are covered on SARJOM EXAM?</span>
                <span className="font-mono text-lg font-bold text-emerald-700 transition-transform group-open:rotate-45 dark:text-emerald-400">
                  +
                </span>
              </summary>
              <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                SARJOM EXAM offers authentic Previous Year Question Papers (PYQs), updated syllabi, and full-length mock tests for UPSC (CSE IAS, CAPF, EPFO, IES, CDS, NDA), Odisha State Exams (OPSC OAS, ASO, Odisha Police SI, OSSC CGL), Defence (NDA, CDS, AFCAT, Agniveer), SSC CGL, Banking (IBPS & SBI), Railways (RRB NTPC & Group D), Teaching (UGC NET, CTET, OTET), and CUET PG Entrance.
              </p>
            </details>

            <details className="group rounded-2xl border border-border bg-surface px-5 py-4 transition open:border-emerald-700/40">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-text-primary sm:text-base">
                <span>Are previous year question papers and syllabus PDFs free to practice?</span>
                <span className="font-mono text-lg font-bold text-emerald-700 transition-transform group-open:rotate-45 dark:text-emerald-400">
                  +
                </span>
              </summary>
              <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                Yes, aspirants can explore complete exam syllabi, practice shift-wise previous year question papers, and take timed online mock tests directly on SARJOM EXAM.
              </p>
            </details>

            <details className="group rounded-2xl border border-border bg-surface px-5 py-4 transition open:border-emerald-700/40">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-text-primary sm:text-base">
                <span>Does SARJOM EXAM provide official exam notifications and admit card updates?</span>
                <span className="font-mono text-lg font-bold text-emerald-700 transition-transform group-open:rotate-45 dark:text-emerald-400">
                  +
                </span>
              </summary>
              <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                Yes, the live exam updates feed tracks official recruitment notifications, exam schedules, admit cards, and answer keys across Odisha and Central Government exams.
              </p>
            </details>
          </div>
        </section>
      </div>
    
        <section className="mx-auto mt-10 max-w-6xl px-4 pb-12 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-emerald-900/10 bg-surface p-6 shadow-xs dark:border-emerald-500/15 dark:bg-[#0e1b15] sm:p-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
                  DAILY BRIEFING AND RECALL
                </p>
                <h2 className="mt-1.5 font-serif text-2xl font-bold text-slate-950 dark:text-white">
                  Today&apos;s Current Affairs
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  Key Odisha and national points with static GK links and instant practice MCQs.
                </p>
              </div>
              <Link
                href="/current-affairs"
                className="rounded-xl bg-emerald-800 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-900 dark:bg-emerald-600 dark:hover:bg-emerald-500"
              >
                Open Full Page and Quiz
              </Link>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {CURRENT_AFFAIRS_ENTRIES.slice(0, 3).map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-slate-100 bg-[#f7fbf9] p-4 dark:border-emerald-500/10 dark:bg-slate-900/50"
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-bold">
                    <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-emerald-900 dark:bg-emerald-900/60 dark:text-emerald-200">
                      {item.category}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400">{item.dateLabel}</span>
                  </div>
                  <h3 className="mt-3 font-serif text-base font-bold leading-snug text-slate-900 dark:text-white">
                    {item.headline}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.summaryPoints[0]}
                  </p>
                  <p className="mt-3 text-[11px] font-semibold text-emerald-800 dark:text-emerald-400">
                    {item.memoryHook}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>
  );
}
