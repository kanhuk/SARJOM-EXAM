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
  "UGC NET",
  "OPSC ASO",
  "UPSC CSE",
  "OSSC CGL",
];

const workspaces = [
  {
    idx: "01",
    title: "Exam Directory",
    desc: "Official notifications, eligibility standards, and examination calendar timelines across national and state bodies.",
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
    desc: "Stage-wise topic breakdowns, official unit structures, and structured subject weightage trees.",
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
    desc: "Verified previous year question papers, timed examination modes, and instant answer evaluations.",
    href: "/pyq",
    action: "Start practice",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

const plannedWorkspaces = [
  {
    status: "COMING SOON",
    statusClass: "status-planned",
    title: "Question Pattern Analytics",
    desc: "Historical unit weightage and recurring topic density across recent examination cycles.",
  },
  {
    status: "COMING SOON",
    statusClass: "status-dev",
    title: "Sectional Practice Tests",
    desc: "Unit-wise timed modules with real-time accuracy calculation and step-by-step explanations.",
  },
  {
    status: "COMING SOON",
    statusClass: "status-dev",
    title: "Structured Revision Queue",
    desc: "Automated schedule designed to systematically revise high-yield syllabus units before exam day.",
  },
];

export default function HomePage() {
  const prefersReducedMotion = useReducedMotion();
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SearchResponse | null>(null);
  const [tickerItems, setTickerItems] = useState<TickerItem[]>(initialNotices);
  const [activeCategory, setActiveCategory] = useState<"all" | "odisha" | "upsc" | "central" | "defence_teaching">("all");

  useEffect(() => {
    let active = true;

    async function loadLiveNotices() {
      try {
        const res = await fetch("/api/live-notices", { cache: "no-store" });
        if (!res.ok) return;
        const data = await res.json();
        const rawList = Array.isArray(data?.notices) ? data.notices : [];

        const mapped: TickerItem[] = rawList.map((n: any, idx: number) => {
          const catText = String(n.category || "Notification");
          const upper = catText.toUpperCase();
          return {
            id: String(n.id || `live-${idx}`),
            title: String(n.title || "Official Notification"),
            category: catText,
            label: upper,
            link: String(n.link || "/exams"),
            source: n.source ? String(n.source) : undefined,
          };
        });

        if (active && mapped.length > 0) {
          setTickerItems(mapped);
        }
      } catch {}
    }

    // void loadLiveNotices();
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
          <span className="sarjom-kicker-sm">UPSC, OPSC OAS, Defence, SSC, Banking, Railway &amp; CUET PG</span>

          <h1 className="sarjom-core-heading">
            <span className="sarjom-muted-line">Target Your Exam,</span>
            <span className="sarjom-electric-text">
              Structure Your <span className="highlight-accent">Preparation</span>
            </span>
          </h1>

          <p className="sarjom-descriptor">
            Verified official syllabus blueprints, timed CBT previous year papers, and timely recruitment updates in one calm, focused study workspace.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/pyq"
              className="rounded-xl bg-[#126b3d] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#059669]"
            >
              Start PYQ Practice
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
              href="/syllabus/opsc-aso"
              className="rounded-lg border border-border bg-surface px-3 py-1 font-semibold text-text-primary transition hover:border-primary"
            >
              OPSC ASO Syllabus
            </Link>
          </div>

          {loading && (
            <div className="mt-5 flex items-center gap-2 font-mono text-xs text-text-secondary">
              <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-primary" />
              <span>Searching verified records...</span>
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
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-2xl border border-border bg-surface/90 px-4 py-3.5 shadow-sm backdrop-blur-sm">
              <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                PYQ ARCHIVE
              </div>
              <div className="mt-1 text-base font-extrabold text-text-primary sm:text-lg">
                Shift-Wise Papers
              </div>
              <p className="mt-0.5 text-xs text-text-secondary">
                Verified questions with solutions
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-surface/90 px-4 py-3.5 shadow-sm backdrop-blur-sm">
              <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                SYLLABUS HUB
              </div>
              <div className="mt-1 text-base font-extrabold text-text-primary sm:text-lg">
                2026 Blueprints
              </div>
              <p className="mt-0.5 text-xs text-text-secondary">
                Topic-by-topic official breakdown
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-surface/90 px-4 py-3.5 shadow-sm backdrop-blur-sm">
              <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                CBT ENGINE
              </div>
              <div className="mt-1 text-base font-extrabold text-text-primary sm:text-lg">
                Real Exam Timer
              </div>
              <p className="mt-0.5 text-xs text-text-secondary">
                Accurate negative marking mode
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-surface/90 px-4 py-3.5 shadow-sm backdrop-blur-sm">
              <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                EXAM ALERTS
              </div>
              <div className="mt-1 text-base font-extrabold text-text-primary sm:text-lg">
                Odisha &amp; Central
              </div>
              <p className="mt-0.5 text-xs text-text-secondary">
                UPSC, OPSC, Defence, SSC &amp; RRB
              </p>
            </div>
          </div>
        </section>

        {/* EXAM CATEGORY HUB */}
        <section aria-labelledby="exam-hub-heading" className="mt-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="sarjom-section-meta mb-0">
              <span className="sarjom-kicker-sm">ALL EXAM STREAMS</span>
              <h2 id="exam-hub-heading">Explore Exam Categories</h2>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Exam stream filter">
              {[
                { id: "all", label: "All Streams" },
                { id: "odisha", label: "Odisha State" },
                { id: "upsc", label: "UPSC & Civil Services" },
                { id: "central", label: "SSC, Banking & Railway" },
                { id: "defence_teaching", label: "Defence, Teaching & PG" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === tab.id}
                  onClick={() => setActiveCategory(tab.id as any)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                    activeCategory === tab.id
                      ? "bg-[#126b3d] text-white shadow-sm"
                      : "border border-border bg-surface text-text-primary hover:border-emerald-600"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                stream: "upsc",
                badge: "UPSC CIVIL SERVICES",
                title: "UPSC CSE (IAS / IPS / IFS)",
                desc: "Prelims GS Paper-I & CSAT, Mains GS I–IV, Essay blueprints, and topic-wise PYQs.",
                syllabusHref: "/syllabus/upsc-cse",
                pyqHref: "/pyq?exam=UPSC+CSE",
              },
              {
                stream: "upsc",
                badge: "ALL UPSC EXAMS",
                title: "UPSC CAPF, EPFO, IES & CMS",
                desc: "Assistant Commandant (CAPF), EPFO EO/AO, Engineering Services, and Combined Geo-Scientist.",
                syllabusHref: "/syllabus",
                pyqHref: "/pyq?exam=UPSC",
              },
              {
                stream: "odisha",
                badge: "ODISHA STATE",
                title: "OPSC OAS & ASO",
                desc: "Odisha Civil Services (OAS) & Assistant Section Officer prelims/mains syllabi & PYQs.",
                syllabusHref: "/syllabus/opsc-ag-aso",
                pyqHref: "/pyq?exam=OPSC",
              },
              {
                stream: "odisha",
                badge: "ODISHA STATE",
                title: "Odisha Police SI & OSSC CGL",
                desc: "Sub-Inspector CBT papers, OSSC Specialist posts blueprints, and OSSSC RI/ARI/Amin.",
                syllabusHref: "/syllabus/odisha-police-si",
                pyqHref: "/pyq?exam=Odisha+Police+SI",
              },
              {
                stream: "defence_teaching",
                badge: "DEFENCE EXAMS",
                title: "NDA, CDS, AFCAT & Agniveer",
                desc: "UPSC NDA & CDS Maths/GAT/English, IAF AFCAT, and Armed Forces CBT practice papers.",
                syllabusHref: "/syllabus",
                pyqHref: "/pyq?exam=Defence",
              },
              {
                stream: "central",
                badge: "SSC EXAMS",
                title: "SSC CGL, CHSL & MTS",
                desc: "Tier-I & Tier-II Quant, Reasoning, English & GS verified shift-wise question banks.",
                syllabusHref: "/syllabus",
                pyqHref: "/pyq?exam=SSC+CGL",
              },
              {
                stream: "central",
                badge: "BANKING",
                title: "IBPS PO/Clerk & SBI Exams",
                desc: "Prelims speed drills, Mains DI/Reasoning puzzles, and Banking Awareness sets.",
                syllabusHref: "/syllabus",
                pyqHref: "/pyq?exam=Banking",
              },
              {
                stream: "central",
                badge: "RAILWAY (RRB)",
                title: "RRB NTPC, Group D & ALP",
                desc: "CBT-1 & CBT-2 General Science, Mathematics, and official railway shift papers.",
                syllabusHref: "/syllabus",
                pyqHref: "/pyq?exam=Railway",
              },
              {
                stream: "defence_teaching",
                badge: "TEACHING & ENTRANCE",
                title: "UGC NET, CTET & CUET PG",
                desc: "NET Paper-1 & subject PYQs, Teaching Aptitude, and CUET PG domain entrance prep.",
                syllabusHref: "/syllabus/ugc-net-econ",
                pyqHref: "/pyq?exam=UGC+NET",
              },
            ]
              .filter((card) => activeCategory === "all" || card.stream === activeCategory)
              .map((card) => (
                <div
                  key={card.title}
                  className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-5 shadow-sm transition hover:border-emerald-600/50"
                >
                  <div>
                    <span className="inline-block rounded-md bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                      {card.badge}
                    </span>
                    <h3 className="mt-2.5 text-base font-extrabold text-text-primary">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-text-secondary">
                      {card.desc}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border pt-3 text-xs font-semibold">
                    <Link
                      href={card.syllabusHref}
                      className="rounded-lg border border-border bg-background px-2.5 py-1.5 text-text-primary transition hover:border-emerald-600"
                    >
                      Syllabus
                    </Link>
                    <Link
                      href={card.pyqHref}
                      className="rounded-lg bg-[#126b3d] px-2.5 py-1.5 text-white transition hover:bg-[#059669]"
                    >
                      PYQ Practice
                    </Link>
                    <Link
                      href="/mock-test"
                      className="rounded-lg border border-border bg-background px-2.5 py-1.5 text-text-primary transition hover:border-emerald-600"
                    >
                      Mock Test
                    </Link>
                  </div>
                </div>
              ))}
          </div>
        </section>

        {/* ACTIVE WORKSPACES */}
        <section className="mt-8">
          <div className="sarjom-section-meta">
            <span className="sarjom-kicker-sm">START PREPARING</span>
            <h2>Active Workspaces</h2>
          </div>

          <div>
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

        {/* ROADMAP SECTION */}
        <section className="mt-12">
          <div className="sarjom-section-meta">
            <span className="sarjom-kicker-sm">THE ROAD AHEAD</span>
            <h2>Upcoming Modules</h2>
          </div>

          <div className="sarjom-roadmap-grid">
            {plannedWorkspaces.map((item) => (
              <div key={item.title} className="sarjom-roadmap-card">
                <span className={`sarjom-status-pill ${item.statusClass}`}>
                  {item.status}
                </span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FREQUENTLY ASKED QUESTIONS */}
        <section aria-labelledby="faq-heading" className="mt-12">
          <div className="sarjom-section-meta">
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
                SARJOM EXAM provides verified Previous Year Questions (PYQs), official syllabi, and CBT mock tests across UPSC Exams (CSE IAS, CAPF, EPFO, IES, CDS, NDA), Odisha State Exams (OPSC OAS, ASO, Odisha Police SI, OSSC CGL), Defence Exams (NDA, CDS, AFCAT, Agniveer), SSC CGL, Banking (IBPS/SBI), Railway (RRB NTPC/Group D), Teaching Exams (UGC NET, CTET, OTET), and CUET PG Entrance.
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
                Yes, candidates can browse structured exam syllabi, filter shift-wise PYQs, and attempt timed CBT mock tests directly on SARJOM EXAM.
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
