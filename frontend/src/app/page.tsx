"use client";


import { EXAM_UPDATES_CATALOG, getLatestExamUpdatesSorted } from "@/data/examUpdatesCatalog";
import "./homepage-premium.css";

import { useEffect, useState } from "react";
import Link from "next/link";
import * as syllabusMod from "@/data/examSyllabusCatalog";
import * as mockMod from "@/data/mockCatalog";
import { motion, useReducedMotion } from "framer-motion";
import { getContent } from "@/lib/api";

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
        return "bg-sky-500/15 text-sky-300 border border-sky-500/40";
      case "admit-card":
        return "bg-amber-400/15 text-amber-300 border border-amber-400/40";
      case "answer-key":
        return "bg-emerald-500/15 text-emerald-300 border border-emerald-500/40";
      case "result":
        return "bg-violet-500/15 text-violet-300 border border-violet-500/40";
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

        {/* LIVE NOTICES CONTINUOUS MARQUEE STRIP */}
        <div className="sarjom-live-rail mb-6">
          <div className="sarjom-live-label" aria-label="Notification">
            <span className="sarjom-live-pulse" />
            <span className="sarjom-live-word">Notification</span>
          </div>

          <div className="sarjom-live-window group" aria-label="Latest LIVE UPDATES">
            <div className="sarjom-live-track sarjom-marquee-active group-hover:[animation-play-state:paused]">
              {displayNotices.map((item, idx) => {
  const palette = getNoticeCategoryColors(item.label);
  const content = (
    <>
      <span
        className={`rounded-md px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide ${palette.badgeStyle}`}
      >
        {item.label}
      </span>
      <span className={`font-semibold ${palette.textStyle}`}>{item.title}</span>
    </>
  );

  return item.link.startsWith("http") ? (
    <a
      key={`${item.id}-${idx}`}
      data-category={item.category || "Notification"}
      href={item.link}
      target="_blank"
      rel="noopener noreferrer"
      className={`sarjom-live-item inline-flex items-center gap-2 rounded-full border px-3 py-1 transition ${palette.pillStyle}`}
    >
      {content}
    </a>
  ) : (
    <Link
      key={`${item.id}-${idx}`}
      data-category={item.category || "Notification"}
      href={item.link}
      className={`sarjom-live-item inline-flex items-center gap-2 rounded-full border px-3 py-1 transition ${palette.pillStyle}`}
    >
      {content}
    </Link>
  );
})}
            </div>
          </div>
        </div>

        {/* HERO SECTION */}
        <header className="sarjom-hero-matrix">
          <span className="sarjom-kicker-sm">{siteConfig?.heroKicker || "UPSC, OPSC OAS, Defence, SSC, Banking, Railway & CUET PG"}</span>

          <h1 className="sarjom-core-heading">
            <span className="sarjom-muted-line">Target Your Exam,</span>
            <span className="sarjom-electric-text">
              Structure Your <span className="highlight-accent">Preparation</span>
            </span>
          </h1>

          <p className="sarjom-descriptor">{siteConfig?.heroSubtitle || "Complete official syllabus, authentic previous year question papers, and full-length mock tests with timely exam alerts—built for serious aspirants."}</p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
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

          <form onSubmit={handleSearch} className="sarjom-omni-bar">
            <span className="sarjom-search-icon">⌕</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search exam name, syllabus topic, or question paper..."
              className="sarjom-omni-field"
              aria-label="Search examinations and papers"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="font-mono text-xs text-text-secondary transition hover:text-text-primary"
              >
                Clear
              </button>
            )}
            <button
              type="submit"
              className="rounded-xl bg-[#126b3d] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#059669]"
            >
              Search
            </button>
          </form>

          <div className="sarjom-quick-strip">
            <span className="sarjom-strip-head">POPULAR:</span>
            {popularCoreExams.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => handlePillClick(item)}
                className="sarjom-speed-pill"
              >
                {item}
              </button>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs">
            <span className="font-mono text-[11px] uppercase tracking-wider text-text-secondary">
              Priority Focus:
            </span>
            <Link
              href="/exams/details?id=ossc-cgl-specialist"
              className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-semibold text-emerald-700 transition hover:bg-emerald-500/20 dark:text-emerald-300"
            >
              OSSC CGL Specialist Blueprint
            </Link>
            <Link
              href="/pyq?exam=UGC+NET"
              className="rounded-lg border border-border bg-surface px-3 py-1 font-semibold text-text-primary transition hover:border-primary"
            >
              UGC NET Dec 2026 PYQs
            </Link>
            <Link
              href="/syllabus/opsc-ag-aso"
              className="rounded-lg border border-border bg-surface px-3 py-1 font-semibold text-text-primary transition hover:border-primary"
            >
              OPSC ASO Syllabus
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
        <section aria-label="Platform highlights" className="mt-6">
          <div className="grid grid-cols-2 divide-y divide-border rounded-2xl border border-border bg-surface/90 shadow-sm sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            <div className="px-4 py-3 text-center">
              <div className="text-sm font-extrabold text-text-primary sm:text-base">8+ Exam Streams</div>
              <p className="mt-0.5 text-[11px] text-text-secondary">Odisha State &amp; All-India Boards</p>
            </div>
            <div className="px-4 py-3 text-center">
              <div className="text-sm font-extrabold text-text-primary sm:text-base">2026 Syllabus</div>
              <p className="mt-0.5 text-[11px] text-text-secondary">Stage-wise updated topic trees</p>
            </div>
            <div className="px-4 py-3 text-center">
              <div className="text-sm font-extrabold text-text-primary sm:text-base">Shift-Wise PYQs</div>
              <p className="mt-0.5 text-[11px] text-text-secondary">Authentic solved question papers</p>
            </div>
            <div className="px-4 py-3 text-center">
              <div className="text-sm font-extrabold text-text-primary sm:text-base">Real Exam Timer</div>
              <p className="mt-0.5 text-[11px] text-text-secondary">Negative marking &amp; rank analysis</p>
            </div>
          </div>
        </section>

        {/* EXAM CATEGORY HUB */}
        <section aria-labelledby="exam-hub-heading" className="mt-10">
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <div className="sarjom-section-meta mb-0 text-center">
              <span className="sarjom-kicker-sm">CHOOSE YOUR TARGET EXAM</span>
              <h2 id="exam-hub-heading">Prepare for State & National Competitive Exams</h2>
              <p className="mt-2.5 text-center text-sm leading-relaxed text-text-secondary">
                Every competitive exam demands a focused strategy tailored to its pattern and syllabus. Choose your exam stream below to explore the latest syllabus, solve actual previous year papers, and take full-length mock tests.
              </p>
            </div>
            <Link
              href="/exams"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 transition hover:underline dark:text-emerald-400"
            >
              <span>View Full Exam Directory</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* LEFT MASTER STREAM RAIL */}
            <aside
              aria-label="Exam streams"
              className="flex gap-2 overflow-x-auto pb-1 lg:col-span-4 lg:flex-col lg:overflow-visible lg:pb-0 xl:col-span-3"
            >
              {[
                { id: "all", label: "All Exam Streams", code: "ALL", count: 14 },
                { id: "odisha", label: "Odisha State Govt.", code: "OD", count: 3 },
                { id: "upsc", label: "UPSC & Civil Services", code: "UPSC", count: 2 },
                { id: "ssc", label: "SSC Exams", code: "SSC", count: 2 },
                { id: "banking", label: "Banking & Insurance", code: "IBPS", count: 2 },
                { id: "railway", label: "Railways (RRB)", code: "RRB", count: 1 },
                { id: "defence", label: "Defence & Police", code: "DEF", count: 2 },
                { id: "teaching", label: "Teaching & CUET PG", code: "NTA", count: 2 },
              ].map((stream) => {
                const isSelected = activeCategory === stream.id;
                return (
                  <button
                    key={stream.id}
                    type="button"
                    onClick={() => setActiveCategory(stream.id)}
                    className={`flex shrink-0 items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition ${
                      isSelected
                        ? "border-[#126b3d] bg-[#126b3d] text-white shadow-sm"
                        : "border-border bg-surface text-text-primary hover:border-emerald-600/60"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] font-extrabold tracking-wider ${
                          isSelected
                            ? "!bg-white/20 !text-white"
                            : "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                        }`}
                      >
                        {stream.code}
                      </span>
                      <span className="text-xs font-bold sm:text-[13px]">{stream.label}</span>
                    </div>
                    <span
                      className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-bold ${
                        isSelected
                          ? "!bg-black/25 !text-white"
                          : "bg-background text-text-secondary"
                      }`}
                    >
                      {stream.count}
                    </span>
                  </button>
                );
              })}
            </aside>

            {/* RIGHT EXAM CARDS WORKSPACE */}
            <div className="lg:col-span-8 xl:col-span-9">
              <div className="mb-3.5 flex flex-col gap-2.5 rounded-2xl border border-border bg-surface/80 p-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2 px-1">
                  <span className="h-2 w-2 rounded-full bg-emerald-600" />
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-text-secondary">
                    Syllabus • Previous Papers • Mock Tests
                  </span>
                </div>
                <input
                  type="search"
                  value={hubFilter}
                  onChange={(e) => setHubFilter(e.target.value)}
                  placeholder="Filter exam (OAS, CGL, NET)..."
                  aria-label="Filter exam cards"
                  className="w-full rounded-xl border border-border bg-background px-3 py-1.5 text-xs text-text-primary placeholder:text-text-secondary focus:border-emerald-600 focus:outline-none sm:w-52"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {[
                  {
                    stream: "odisha",
                    board: "OPSC",
                    status: "2026 Updated",
                    title: "OPSC OAS (Civil Services)",
                    stages: "Prelims (GS & CSAT) • Mains • Interview",
                    syllabusHref: "/syllabus/opsc-ocs",
                    pyqHref: "/pyq?exam=OPSC+OAS",
                  },
                  {
                    stream: "odisha",
                    board: "OPSC",
                    status: "2026 Updated",
                    title: "OPSC ASO (Secretariat)",
                    stages: "Written CBT • Skill Test • Document Verification",
                    syllabusHref: "/syllabus/opsc-aso",
                    pyqHref: "/pyq?exam=OPSC+ASO",
                  },
                  {
                    stream: "odisha",
                    board: "OSSC / OSSSC",
                    status: "Latest Pattern",
                    title: "OSSC CGL & OSSSC RI/ARI",
                    stages: "Prelims • Mains Specialist • Computer Test",
                    syllabusHref: "/syllabus/ossc-cgl-specialist",
                    pyqHref: "/pyq?exam=OSSC+CGL",
                  },
                  {
                    stream: "upsc",
                    board: "UPSC",
                    status: "Prelims & Mains",
                    title: "UPSC CSE (IAS / IPS / IFS)",
                    stages: "Prelims GS & CSAT • Mains GS I–IV • Essay",
                    syllabusHref: "/syllabus/upsc-cse",
                    pyqHref: "/pyq?exam=UPSC+CSE",
                  },
                  {
                    stream: "upsc",
                    board: "UPSC ALLIED",
                    status: "Papers Available",
                    title: "UPSC CAPF, EPFO, IES & CMS",
                    stages: "Assistant Commandant • EO/AO • Engineering & Geo",
                    syllabusHref: "/syllabus",
                    pyqHref: "/pyq?exam=UPSC",
                  },
                  {
                    stream: "ssc",
                    board: "SSC",
                    status: "All Shifts Added",
                    title: "SSC CGL & Selection Post",
                    stages: "Tier-I Qualifying • Tier-II Quant, Reasoning, GS, Eng",
                    syllabusHref: "/syllabus",
                    pyqHref: "/pyq?exam=SSC+CGL",
                  },
                  {
                    stream: "ssc",
                    board: "SSC",
                    status: "Practice Live",
                    title: "SSC CHSL, MTS & CPO",
                    stages: "Computer Based Exam • Descriptive / PET",
                    syllabusHref: "/syllabus",
                    pyqHref: "/pyq?exam=SSC",
                  },
                  {
                    stream: "banking",
                    board: "IBPS / SBI",
                    status: "Prelims & Mains",
                    title: "IBPS PO, Clerk & SBI PO",
                    stages: "Prelims Sectional Timer • Mains DI & Banking GA",
                    syllabusHref: "/syllabus",
                    pyqHref: "/pyq?exam=Banking",
                  },
                  {
                    stream: "banking",
                    board: "RRB / RBI",
                    status: "Updated Series",
                    title: "IBPS RRB Officer & RBI Grade B",
                    stages: "Prelims • Mains • Financial & Economic Issues",
                    syllabusHref: "/syllabus",
                    pyqHref: "/pyq?exam=IBPS+RRB",
                  },
                  {
                    stream: "railway",
                    board: "RRB",
                    status: "All Shifts Added",
                    title: "RRB NTPC, Group D & ALP",
                    stages: "CBT-1 • CBT-2 • General Science & Mathematics",
                    syllabusHref: "/syllabus",
                    pyqHref: "/pyq?exam=Railway",
                  },
                  {
                    stream: "defence",
                    board: "OPRB / STATE",
                    status: "Complete Series",
                    title: "Odisha Police SI & Constable",
                    stages: "Paper-I Odia/English • Paper-II General Studies",
                    syllabusHref: "/syllabus/odisha-police-si",
                    pyqHref: "/pyq?exam=Odisha+Police+SI",
                  },
                  {
                    stream: "defence",
                    board: "UPSC / IAF",
                    status: "Papers Available",
                    title: "NDA, CDS, AFCAT & Agniveer",
                    stages: "Maths • General Ability (GAT) • English • AFSB/SSB",
                    syllabusHref: "/syllabus",
                    pyqHref: "/pyq?exam=Defence",
                  },
                  {
                    stream: "teaching",
                    board: "NTA UGC",
                    status: "Paper 1 & 2",
                    title: "UGC NET (JRF & Asst. Professor)",
                    stages: "Paper-1 Teaching/Research • Paper-2 Subject CBT",
                    syllabusHref: "/syllabus/ugc-net-econ",
                    pyqHref: "/pyq?exam=UGC+NET",
                  },
                  {
                    stream: "teaching",
                    board: "NTA / TET",
                    status: "2026 Admissions",
                    title: "CUET PG, CTET & OTET/OSSTET",
                    stages: "PG Domain Entrance • Child Pedagogy & Subject",
                    syllabusHref: "/syllabus",
                    pyqHref: "/pyq?exam=CUET+PG",
                  },
                ]
                  .filter((card) => activeCategory === "all" || card.stream === activeCategory)
                  .filter((card) => {
                    if (!hubFilter.trim()) return true;
                    const q = hubFilter.toLowerCase();
                    return (
                      card.title.toLowerCase().includes(q) ||
                      card.board.toLowerCase().includes(q) ||
                      card.stages.toLowerCase().includes(q)
                    );
                  })
                  .map((card) => (
                    <article
                      key={card.title}
                      className="group flex flex-col justify-between rounded-2xl border border-border bg-surface p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-600/60"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-md bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                            {card.board}
                          </span>
                          <span className="font-mono text-[10px] font-semibold text-text-secondary">
                            ● {card.status}
                          </span>
                        </div>
                        <h3 className="mt-2.5 text-[15px] font-extrabold leading-snug text-text-primary group-hover:text-emerald-700 dark:group-hover:text-emerald-400">
                          {card.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                          {card.stages}
                        </p>
                      </div>

                      <div className="mt-4 grid grid-cols-3 gap-1.5 border-t border-border pt-3 text-center text-[11px] font-bold">
                        <Link
                          href={card.syllabusHref}
                          className="rounded-lg border border-border bg-background py-1.5 text-text-primary transition hover:border-emerald-600"
                        >
                          Syllabus
                        </Link>
                        <Link
                          href={card.pyqHref}
                          className="rounded-lg bg-[#126b3d] py-1.5 text-white transition hover:bg-[#059669]"
                        >
                          PYQs
                        </Link>
                        <Link
                          href="/mock-test"
                          className="rounded-lg border border-border bg-background py-1.5 text-text-primary transition hover:border-emerald-600"
                        >
                          Mock
                        </Link>
                      </div>
                    </article>
                  ))}
              </div>
            </div>
          </div>
        </section>

        {/* ACTIVE WORKSPACES */}
        <section className="mt-8">
          <div className="sarjom-section-meta mx-auto max-w-3xl text-center">
            <span className="sarjom-kicker-sm">HOW TO PREPARE</span>
            <h2>Your Complete Preparation Toolkit</h2>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              Cracking competitive exams becomes much simpler when your preparation follows a clear path. Check official exam dates and eligibility, master the exact syllabus topic by topic, and sharpen your speed with real previous year papers.
            </p>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
            {workspaces.map((ws) => (
              <div key={ws.href}>
                <Link href={ws.href} className="sarjom-bento-tile h-full">
                  <div className="sarjom-tile-top">
                    <div className="sarjom-icon-badge">{ws.icon}</div>
                    <span className="sarjom-tile-num">{ws.idx}</span>
                  </div>
                  <h3>{ws.title}</h3>
                  <p>{ws.desc}</p>
                  <div className="sarjom-tile-footer">
                    <span>{ws.action}</span>
                    <span className="sarjom-arrow">→</span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* PREPARATION METHODOLOGY GUIDE */}
        <section aria-labelledby="methodology-heading" className="mt-12 rounded-2xl border border-border bg-surface/85 p-6 shadow-sm sm:p-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="sarjom-kicker-sm">WHY SARJOM EXAM</span>
            <h2 id="methodology-heading" className="mt-1 text-xl font-extrabold text-text-primary sm:text-2xl">
              Everything You Need to Crack Your Next Exam
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-[15px]">
              Aspirants often waste valuable time searching across scattered websites for updated syllabi, reliable previous year papers, and authentic exam updates. SARJOM EXAM brings everything together in one clean, focused platform—covering Odisha State exams (OPSC OAS, ASO, Odisha Police SI, OSSC CGL) along with UPSC, SSC, Banking, Railways, Defence, Teaching, and CUET PG.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-[15px]">
              Practicing on a real exam-like test interface with negative marking and live timers builds the speed, accuracy, and confidence needed on exam day. Whether you are revising a specific topic or taking a full-length mock test, every resource here is crafted to help you score higher.
            </p>
          </div>
        </section>

        {/* LATEST EXAM NOTIFICATIONS FEED */}
        <section aria-labelledby="latest-updates-heading" className="mt-12">
          <div className="mx-auto max-w-3xl text-center">
            <span className="sarjom-kicker-sm">OFFICIAL ALERTS &amp; DEADLINES</span>
            <h2 id="latest-updates-heading">Latest Exam Notifications &amp; Updates</h2>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              Track verified recruitment notices, admit card releases, exam schedules, and result announcements across State and Central boards.
            </p>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3.5 md:grid-cols-3">
            {tickerItems.slice(0, 3).map((notice) => {
              const palette = getNoticeCategoryColors(notice.label);
              return (
                <Link
                  key={`card-${notice.id}`}
                  href={notice.link}
                  className="group flex flex-col justify-between rounded-2xl border border-border bg-surface p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-600/60"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className={`rounded-md px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${palette.badgeStyle}`}>
                        {notice.label}
                      </span>
                      {notice.source && (
                        <span className="font-mono text-[10px] font-semibold text-text-secondary">
                          {notice.source}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2.5 line-clamp-2 text-sm font-bold leading-snug text-text-primary group-hover:text-emerald-700 dark:group-hover:text-emerald-400">
                      {notice.title}
                    </h3>
                  </div>
                  <div className="mt-3 flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                    <span>Read official update</span>
                    <span aria-hidden="true">→</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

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
    </main>
  );
}
