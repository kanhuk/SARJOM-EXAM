import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  User,
  CalendarClock,
  ExternalLink,
  CheckCircle2,
  BookOpen,
  FileText,
  Clock,
  ArrowRight,
  ListOrdered,
  ShieldCheck,
} from "lucide-react";
import {
  EXAM_UPDATES_CATALOG,
  getLatestExamUpdatesSorted,
  type ExamUpdateItem,
} from "@/data/examUpdatesCatalog";
import { getAuthorById } from "@/data/authorsCatalog";
import ArticleShareBar from "./ShareBar";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ slug: string }>;
}

const SITE_BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://sarjomexam.in";

async function getArticleBySlug(slug: string): Promise<ExamUpdateItem | null> {
  const localMatch = EXAM_UPDATES_CATALOG.find((item) => item.slug === slug) ?? null;

  const supabaseUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/^[\uFEFF\s]+|[\s]+$/g, ""));
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (supabaseUrl && supabaseKey) {
    try {
      const endpoint = `${supabaseUrl.replace(/\/+$/, "")}/rest/v1/exam_updates?slug=eq.${encodeURIComponent(slug)}&select=*&limit=1`;
      const res = await fetch(endpoint, {
        headers: {
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
        },
        next: { revalidate: 300 },
      });
      if (res.ok) {
        const rows = (await res.json()) as Array<Record<string, unknown>>;
        const row = rows[0];
        if (row && typeof row.title === "string") {
          return {
            id: String(row.id || localMatch?.id || slug),
            slug: String(row.slug || slug),
            state: (row.state as ExamUpdateItem["state"]) || localMatch?.state || "Odisha",
            authorId: String(row.author_id || localMatch?.authorId || "priyanshi-sahu"),
            examTag: (row.exam_tag as ExamUpdateItem["examTag"]) || localMatch?.examTag || "OSSC",
            kind: (row.kind as ExamUpdateItem["kind"]) || localMatch?.kind || "Notification",
            title: String(row.title),
            authorName: String(row.author_name || localMatch?.authorName || "SARJOM Editorial Desk"),
            publishedOn: String(row.published_on || localMatch?.publishedOn || "November 2026"),
            metaDescription: String(row.meta_description || row.summary || localMatch?.metaDescription || ""),
            summary: String(row.summary || localMatch?.summary || ""),
            syllabusSlug: String(row.syllabus_slug || localMatch?.syllabusSlug || "ossc-cgl"),
            pyqQuery: String(row.pyq_query || localMatch?.pyqQuery || ""),
            officialPortalLabel: String(row.official_portal_label || localMatch?.officialPortalLabel || "Official Portal"),
            officialPortalUrl: String(row.official_portal_url || localMatch?.officialPortalUrl || "https://sarjomexam.in"),
            noticeImageUrl: typeof row.notice_image_url === "string" ? row.notice_image_url : localMatch?.noticeImageUrl,
            noticeImageCaption: typeof row.notice_image_caption === "string" ? row.notice_image_caption : localMatch?.noticeImageCaption,
            overview: Array.isArray(row.overview) ? (row.overview as string[]) : localMatch?.overview ?? [],
            examHighlights: Array.isArray(row.exam_highlights) ? (row.exam_highlights as string[]) : localMatch?.examHighlights ?? [],
            patternNotes: Array.isArray(row.pattern_notes) ? (row.pattern_notes as string[]) : localMatch?.patternNotes ?? [],
            syllabusPoints: Array.isArray(row.syllabus_points) ? (row.syllabus_points as string[]) : localMatch?.syllabusPoints ?? [],
            preparationPlan: Array.isArray(row.preparation_plan) ? (row.preparation_plan as string[]) : localMatch?.preparationPlan ?? [],
            faqs: Array.isArray(row.faqs) ? (row.faqs as ExamUpdateItem["faqs"]) : localMatch?.faqs ?? [],
          };
        }
      }
    } catch {
      // Fall back to static catalog on network or table absence
    }
  }

  return localMatch;
}

async function getAllMergedUpdates(): Promise<ExamUpdateItem[]> {
  const merged = new Map<string, ExamUpdateItem>();
  for (const item of EXAM_UPDATES_CATALOG) {
    merged.set(item.slug, item);
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/^[\uFEFF\s]+|[\s]+$/g, "").replace(/\/+$/, "");
  const supabaseKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "").trim();

  if (supabaseUrl && supabaseKey) {
    try {
      const headers: Record<string, string> = { apikey: supabaseKey };
      if (supabaseKey.startsWith("eyJ")) headers.Authorization = `Bearer ${supabaseKey}`;

      const res = await fetch(`${supabaseUrl}/rest/v1/exam_updates?select=*`, {
        headers,
        cache: "no-store",
      });
      if (res.ok) {
        const rows = (await res.json()) as Array<Record<string, unknown>>;
        rows.forEach((row, idx) => {
          if (typeof row.title !== "string" || !row.title.trim()) return;
          const slug = String(row.slug || `update-${idx}`);
          const localMatch = merged.get(slug);
          merged.set(slug, {
            id: String(row.id || localMatch?.id || slug),
            slug,
            state: (row.state as ExamUpdateItem["state"]) || localMatch?.state || "Odisha",
            authorId: String(row.author_id || localMatch?.authorId || "priyanshi-sahu"),
            examTag: (row.exam_tag as ExamUpdateItem["examTag"]) || localMatch?.examTag || "OPSC ASO",
            kind: (row.kind as ExamUpdateItem["kind"]) || localMatch?.kind || "Notification",
            title: String(row.title),
            shortNotice: typeof row.short_notice === "string" ? row.short_notice : localMatch?.shortNotice,
            authorName: String(row.author_name || localMatch?.authorName || "SARJOM Editorial Desk"),
            publishedOn: String(row.published_on || localMatch?.publishedOn || "December 2026"),
            metaDescription: String(row.meta_description || row.summary || localMatch?.metaDescription || ""),
            summary: String(row.summary || localMatch?.summary || ""),
            syllabusSlug: String(row.syllabus_slug || localMatch?.syllabusSlug || "opsc-aso"),
            pyqQuery: String(row.pyq_query || localMatch?.pyqQuery || "OPSC ASO"),
            officialPortalLabel: String(row.official_portal_label || localMatch?.officialPortalLabel || "OPSC Official Portal"),
            officialPortalUrl: String(row.official_portal_url || localMatch?.officialPortalUrl || "https://www.opsc.gov.in"),
            noticeImageUrl: typeof row.notice_image_url === "string" ? row.notice_image_url : localMatch?.noticeImageUrl,
            noticeImageCaption: typeof row.notice_image_caption === "string" ? row.notice_image_caption : localMatch?.noticeImageCaption,
            overview: Array.isArray(row.overview) ? (row.overview as string[]) : localMatch?.overview ?? [],
            examHighlights: Array.isArray(row.exam_highlights) ? (row.exam_highlights as string[]) : localMatch?.examHighlights ?? [],
            patternNotes: Array.isArray(row.pattern_notes) ? (row.pattern_notes as string[]) : localMatch?.patternNotes ?? [],
            syllabusPoints: Array.isArray(row.syllabus_points) ? (row.syllabus_points as string[]) : localMatch?.syllabusPoints ?? [],
            preparationPlan: Array.isArray(row.preparation_plan) ? (row.preparation_plan as string[]) : localMatch?.preparationPlan ?? [],
            faqs: Array.isArray(row.faqs) ? (row.faqs as ExamUpdateItem["faqs"]) : localMatch?.faqs ?? [],
          });
        });
      }
    } catch {
      // Fallback to static catalog
    }
  }

  return getLatestExamUpdatesSorted(Array.from(merged.values()));
}

export function generateStaticParams() {
  return EXAM_UPDATES_CATALOG.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) {
    return {
      title: "Exam Update Not Found | SARJOM EXAM",
    };
  }
  return {
    title: `${article.title} | SARJOM EXAM`,
    description: article.metaDescription,
  };
}

function parseHighlightRows(highlights: string[]): Array<{ label: string; value: string }> {
  return highlights.map((line, idx) => {
    const colonIdx = line.indexOf(":");
    if (colonIdx > 0 && colonIdx < 42) {
      return {
        label: line.slice(0, colonIdx).trim(),
        value: line.slice(colonIdx + 1).trim(),
      };
    }
    const lower = line.toLowerCase();
    let inferredLabel = `Update Point ${idx + 1}`;
    if (lower.startsWith("paper ")) {
      inferredLabel = line.split("(")[0].trim();
    } else if (lower.includes("admit card")) {
      inferredLabel = "Admit Card Instruction";
    } else if (lower.includes("negative marking") || lower.includes("mark")) {
      inferredLabel = "Marking Scheme";
    } else if (lower.includes("vacancy") || lower.includes("post")) {
      inferredLabel = "Vacancy Details";
    } else if (lower.includes("exam date") || lower.includes("schedule")) {
      inferredLabel = "Exam Schedule";
    }
    return {
      label: inferredLabel,
      value: line.trim(),
    };
  });
}

export default async function ExamUpdateArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const allSorted = await getAllMergedUpdates();
  const sameExamTimeline = allSorted.filter(
    (item) => item.examTag.toLowerCase() === article.examTag.toLowerCase()
  );
  const latestForThisExam = sameExamTimeline[0];
  const hasNewerUpdate = latestForThisExam && latestForThisExam.slug !== article.slug;
  const relatedArticles = allSorted.filter((item) => item.slug !== article.slug);
  const resolvedAuthor = getAuthorById(article.authorId, article.authorName);
  const articleUrl = `${SITE_BASE_URL}/exams/updates/${article.slug}`;
  const googlePreferredUrl = `https://www.google.com/preferences?q=${encodeURIComponent(`site:sarjomexam.in ${article.examTag}`)}`;
  const highlightRows = parseHighlightRows(article.examHighlights);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    author: {
      "@type": "Person",
      name: resolvedAuthor.name,
    },
    publisher: {
      "@type": "Organization",
      name: "SARJOM EXAM",
    },
  };

  const faqJsonLd =
    article.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: article.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      {/* BREADCRUMB BAR */}
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center justify-between gap-3 text-xs">
        <ol className="flex flex-wrap items-center gap-2 text-text-secondary">
          <li>
            <Link href="/" className="font-semibold hover:text-emerald-700 dark:hover:text-emerald-400">
              Home
            </Link>
          </li>
          <li>/</li>
          <li>
            <Link href="/updates" className="font-semibold hover:text-emerald-700 dark:hover:text-emerald-400">
              Updates &amp; Guides
            </Link>
          </li>
          <li>/</li>
          <li className="font-bold text-text-primary">{article.examTag}</li>
        </ol>

        <Link
          href="/updates"
          className="font-bold text-emerald-700 hover:underline dark:text-emerald-400"
        >
          ← All Exam Updates
        </Link>
      </nav>

      {/* TWO-COLUMN EDITORIAL LAYOUT */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* MAIN ARTICLE COLUMN (8 COLS) */}
        <article className="rounded-3xl border border-border bg-surface p-6 shadow-sm sm:p-9 lg:col-span-8">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-md !bg-slate-900 px-2.5 py-1 font-mono text-[11px] font-bold uppercase !text-white">
              {article.state}
            </span>
            <span className="rounded-md bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] font-extrabold uppercase text-emerald-700 dark:text-emerald-300">
              {article.examTag} · {article.kind}
            </span>
          </div>

          <h1 className="mt-4 text-2xl font-extrabold leading-tight text-text-primary sm:text-4xl">
            {article.title}
          </h1>

          {/* AUTHOR & DATE META */}
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-border/80 pb-4 text-xs text-text-secondary">
            <Link
              href={`/authors/${resolvedAuthor.id}`}
              className="inline-flex items-center gap-1.5 font-bold text-text-primary transition hover:text-emerald-700 hover:underline dark:hover:text-emerald-400"
            >
              <User className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" />
              <span>By {resolvedAuthor.name}</span>
            </Link>
            <span className="inline-flex items-center gap-1.5">
              <CalendarClock className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" />
              <span>Updated: {article.publishedOn}</span>
            </span>
            <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span className="font-semibold">{resolvedAuthor.verifiedLabel}</span>
            </span>
          </div>

          <ArticleShareBar
            title={article.title}
            shareUrl={articleUrl}
            preferredUrl={googlePreferredUrl}
          />

          {/* EXECUTIVE SUMMARY CALLOUT */}
          <div className="mt-6 rounded-2xl border-l-4 border-[#126b3d] bg-emerald-500/5 p-4 sm:p-5">
            <p className="text-sm leading-relaxed text-text-primary sm:text-[15px]">
              {article.summary}
            </p>
          </div>

          {/* OFFICIAL PORTAL QUICK BAR */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-background p-4 text-xs">
            <span className="text-text-secondary">
              Official Source: <strong className="text-text-primary">{article.officialPortalLabel}</strong>
            </span>
            <a
              href={article.officialPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#126b3d] px-3.5 py-2 font-bold text-white transition hover:bg-[#059669]"
            >
              <span>Visit Official Website</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* AUTO-LINKED NEWER UPDATE ALERT (IF RESULT/ADMIT CARD RELEASED LATER) */}
          {hasNewerUpdate && (
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 text-xs">
              <div>
                <span className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                  NEW UPDATE AVAILABLE FOR {article.examTag}
                </span>
                <p className="mt-0.5 font-bold text-text-primary">{latestForThisExam.title}</p>
              </div>
              <Link
                href={`/exams/updates/${latestForThisExam.slug}`}
                className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-amber-600 px-3.5 py-2 font-bold text-white transition hover:bg-amber-700"
              >
                <span>View Latest ({latestForThisExam.kind})</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}

          {/* CONNECTED EXAM LIFECYCLE TIMELINE (AUTO-GROUPED BY EXAM TAG) */}
          {sameExamTimeline.length > 1 && (
            <section className="mt-6 rounded-2xl border border-border bg-background/80 p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  {article.examTag}: Complete Recruitment Timeline ({sameExamTimeline.length} UPDATES)
                </span>
              </div>
              <ol className="mt-3 space-y-2 border-l-2 border-emerald-600/40 pl-4">
                {sameExamTimeline.map((stepItem) => {
                  const isCurrent = stepItem.slug === article.slug;
                  return (
                    <li key={stepItem.slug} className="relative">
                      <span
                        className={`absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full ${
                          isCurrent ? "bg-[#126b3d] ring-4 ring-emerald-500/20" : "bg-border"
                        }`}
                      />
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        {isCurrent ? (
                          <span className="font-extrabold text-emerald-700 dark:text-emerald-300">
                            [{stepItem.kind}] {stepItem.title} (Currently Viewing)
                          </span>
                        ) : (
                          <Link
                            href={`/exams/updates/${stepItem.slug}`}
                            className="font-bold text-text-primary transition hover:text-emerald-700 hover:underline dark:hover:text-emerald-400"
                          >
                            [{stepItem.kind}] {stepItem.title}
                          </Link>
                        )}
                        <span className="text-[11px] text-text-secondary">{stepItem.publishedOn}</span>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </section>
          )}

          {article.noticeImageUrl && (
            <figure className="mt-6 overflow-hidden rounded-2xl border border-border bg-background p-3 sm:p-4">
              <img
                src={article.noticeImageUrl}
                alt={article.noticeImageCaption || article.title}
                className="mx-auto max-h-[680px] w-auto rounded-xl object-contain"
              />
              <figcaption className="mt-2.5 text-center text-xs text-text-secondary">
                {article.noticeImageCaption || "Official Exam Notice Copy"}
              </figcaption>
            </figure>
          )}

          {/* SECTION 1: OVERVIEW */}
          <section id="overview" className="mt-8 scroll-mt-24 space-y-4">
            <h2 className="border-b border-border pb-2 text-xl font-extrabold text-text-primary">
              {article.examTag} Recruitment &amp; Exam Overview
            </h2>
            {article.overview.map((para, idx) => (
              <p key={idx} className="text-sm leading-7 text-text-secondary sm:text-[15px]">
                {para}
              </p>
            ))}
          </section>

          {/* SECTION 2: STRUCTURED KEY HIGHLIGHTS TABLE */}
          {highlightRows.length > 0 && (
            <section id="highlights-table" className="mt-8 scroll-mt-24">
              <h2 className="text-xl font-extrabold text-text-primary">
                {article.examTag} {article.kind} 2026: Key Highlights
              </h2>
              <p className="mt-1.5 text-xs text-text-secondary sm:text-sm">
                Check the essential details, important dates, and official examination summary in the table below:
              </p>
              <div className="mt-4 overflow-hidden rounded-2xl border border-border">
                <div className="w-full overflow-x-auto"><table className="w-full border-collapse text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[#126b3d] text-white">
                      <th className="w-2/5 px-4 py-3 font-bold">Particulars</th>
                      <th className="px-4 py-3 font-bold">Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border bg-background/60">
                    {highlightRows.map((row, idx) => (
                      <tr key={idx} className="odd:bg-surface even:bg-background/50">
                        <td className="px-4 py-3 font-bold text-text-primary">{row.label}</td>
                        <td className="px-4 py-3 text-text-secondary">{row.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table></div>
              </div>
            </section>
          )}

          {/* SECTION 3: EXAM PATTERN & MARKING SCHEME */}
          {article.patternNotes.length > 0 && (
            <section id="exam-pattern" className="mt-8 scroll-mt-24 space-y-3">
              <h2 className="border-b border-border pb-2 text-xl font-extrabold text-text-primary">
                Exam Pattern &amp; Selection Process
              </h2>
              <ul className="space-y-2.5 text-sm leading-relaxed text-text-secondary">
                {article.patternNotes.map((note, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 rounded-xl border border-border bg-background/70 p-3.5"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* SECTION 4: DEDICATED SYLLABUS & PROGRESS CHECKLIST LINK (ZERO DUPLICATION) */}
          <section id="syllabus" className="mt-8 scroll-mt-24 rounded-2xl border border-[#cde3d2] bg-[#f3faf5] p-5 dark:border-emerald-900/50 dark:bg-emerald-950/30">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e3f4e8] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#176b3c] dark:bg-emerald-950 dark:text-emerald-300">
                  <BookOpen className="h-3 w-3" />
                  Official Curriculum &amp; Checklist
                </span>
                <h2 className="mt-2 text-lg font-extrabold text-text-primary">
                  {article.examTag} Complete Unit-Wise Syllabus &amp; PDF
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-text-secondary sm:text-sm">
                  Track your topic-by-topic preparation progress, check the paper-wise marking scheme, and save an official A4 syllabus checklist.
                </p>
              </div>
              <Link
                href={`/syllabus/${encodeURIComponent(article.syllabusSlug)}`}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#176b3c] px-4 py-3 text-xs font-extrabold text-white shadow-xs transition hover:bg-[#125530]"
              >
                <span>Open Syllabus &amp; Tracker</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </section>

          {/* SECTION 5: STEP-BY-STEP PREPARATION & EXAM DAY GUIDE */}
          {article.preparationPlan.length > 0 && (
            <section id="preparation-plan" className="mt-8 scroll-mt-24 space-y-3">
              <h2 className="border-b border-border pb-2 text-xl font-extrabold text-text-primary">
                Step-by-Step Preparation &amp; Candidate Checklist
              </h2>
              <ol className="space-y-3">
                {article.preparationPlan.map((step, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 rounded-xl border border-border bg-background/70 p-4 text-sm leading-relaxed text-text-secondary"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#126b3d] font-mono text-xs font-extrabold text-white">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* DIRECT PRACTICE CALLOUT */}
          <section className="mt-8 rounded-2xl border border-emerald-600/30 bg-emerald-500/10 p-6">
            <h2 className="text-lg font-extrabold text-text-primary">
              Start Practicing for {article.examTag}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-text-secondary sm:text-sm">
              Solve previous year question papers, review the complete subject-wise syllabus, or take a full-length timed mock test.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href={`/mock-test?exam=${encodeURIComponent(article.examTag)}`}
                className="rounded-xl bg-[#126b3d] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#059669]"
              >
                Attempt Mock Test
              </Link>
              <Link
                href={`/pyq?exam=${encodeURIComponent(article.pyqQuery)}`}
                className="rounded-xl border border-border bg-surface px-4 py-2.5 text-xs font-bold text-text-primary transition hover:border-emerald-600"
              >
                Practice PYQs
              </Link>
              <Link
                href={`/syllabus/${article.syllabusSlug}`}
                className="rounded-xl border border-border bg-surface px-4 py-2.5 text-xs font-bold text-text-primary transition hover:border-emerald-600"
              >
                Explore Full Syllabus
              </Link>
            </div>
          </section>

          {/* SECTION 6: FAQS */}
          {article.faqs.length > 0 && (
            <section id="faqs" className="mt-8 scroll-mt-24 space-y-3">
              <h2 className="border-b border-border pb-2 text-xl font-extrabold text-text-primary">
                Frequently Asked Questions (FAQs)
              </h2>
              <div className="space-y-3">
                {article.faqs.map((faq, idx) => (
                  <details
                    key={idx}
                    open={idx === 0}
                    className="group rounded-2xl border border-border bg-background/80 p-4"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold text-text-primary">
                      <span>{faq.question}</span>
                      <span className="font-mono text-base font-bold text-emerald-700 transition-transform group-open:rotate-45 dark:text-emerald-400">
                        +
                      </span>
                    </summary>
                    <p className="mt-2.5 text-xs leading-relaxed text-text-secondary sm:text-sm">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* AUTHOR BIO CARD */}
          <section className="mt-8 rounded-2xl border border-border bg-background p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
                  ABOUT THE AUTHOR
                </p>
                <h2 className="mt-1 text-base font-extrabold text-text-primary sm:text-lg">
                  <Link
                    href={`/authors/${resolvedAuthor.id}`}
                    className="transition hover:text-emerald-700 hover:underline dark:hover:text-emerald-400"
                  >
                    {resolvedAuthor.name}
                  </Link>
                </h2>
                <p className="text-xs font-semibold text-text-secondary">
                  {resolvedAuthor.role} · {resolvedAuthor.experienceLabel}
                </p>
              </div>
              <Link
                href={`/authors/${resolvedAuthor.id}`}
                className="rounded-xl border border-border bg-surface px-3.5 py-2 text-xs font-bold text-emerald-700 transition hover:border-emerald-600 dark:text-emerald-400"
              >
                View All Articles
              </Link>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-text-secondary sm:text-sm">
              {resolvedAuthor.bio}
            </p>
          </section>
        </article>

        {/* STICKY RIGHT SIDEBAR (4 COLS) */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="sticky top-24 space-y-6">
            {/* ON THIS PAGE (TABLE OF CONTENTS) */}
            <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
              <div className="flex items-center gap-2 font-mono text-xs font-extrabold uppercase tracking-wider text-text-primary">
                <ListOrdered className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                <span>On This Page</span>
              </div>
              <ul className="mt-3 space-y-2 border-l-2 border-border pl-3 text-xs font-semibold text-text-secondary">
                <li>
                  <a href="#overview" className="block hover:text-emerald-700 dark:hover:text-emerald-400">
                    1. Recruitment &amp; Exam Overview
                  </a>
                </li>
                {highlightRows.length > 0 && (
                  <li>
                    <a href="#highlights-table" className="block hover:text-emerald-700 dark:hover:text-emerald-400">
                      2. Key Highlights &amp; Dates Table
                    </a>
                  </li>
                )}
                {article.patternNotes.length > 0 && (
                  <li>
                    <a href="#exam-pattern" className="block hover:text-emerald-700 dark:hover:text-emerald-400">
                      3. Exam Pattern &amp; Selection
                    </a>
                  </li>
                )}
                {article.syllabusPoints.length > 0 && (
                  <li>
                    <a href="#syllabus" className="block hover:text-emerald-700 dark:hover:text-emerald-400">
                      4. Important Syllabus Topics
                    </a>
                  </li>
                )}
                {article.preparationPlan.length > 0 && (
                  <li>
                    <a href="#preparation-plan" className="block hover:text-emerald-700 dark:hover:text-emerald-400">
                      5. Step-by-Step Preparation Guide
                    </a>
                  </li>
                )}
                {article.faqs.length > 0 && (
                  <li>
                    <a href="#faqs" className="block hover:text-emerald-700 dark:hover:text-emerald-400">
                      6. Frequently Asked Questions
                    </a>
                  </li>
                )}
              </ul>
            </div>

            {/* QUICK STUDY LINKS */}
            <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
              <h3 className="font-mono text-xs font-extrabold uppercase tracking-wider text-text-primary">
                {article.examTag} Study Toolkit
              </h3>
              <div className="mt-3 space-y-2.5 text-xs font-bold">
                <Link
                  href={`/syllabus/${article.syllabusSlug}`}
                  className="flex items-center justify-between rounded-xl border border-border bg-background px-3.5 py-2.5 text-text-primary transition hover:border-emerald-600"
                >
                  <span className="inline-flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                    <span>Complete Syllabus</span>
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href={`/pyq?exam=${encodeURIComponent(article.pyqQuery)}`}
                  className="flex items-center justify-between rounded-xl border border-border bg-background px-3.5 py-2.5 text-text-primary transition hover:border-emerald-600"
                >
                  <span className="inline-flex items-center gap-2">
                    <FileText className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                    <span>Previous Year Papers</span>
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href={`/mock-test?exam=${encodeURIComponent(article.examTag)}`}
                  className="flex items-center justify-between rounded-xl bg-[#126b3d] px-3.5 py-2.5 text-white shadow-sm transition hover:bg-[#059669]"
                >
                  <span className="inline-flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    <span>Attempt Timed Mock Test</span>
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* RECENT UPDATES SIDEBAR */}
            <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <h3 className="font-mono text-xs font-extrabold uppercase tracking-wider text-text-primary">
                  Recent Exam Updates
                </h3>
                <Link
                  href="/updates"
                  className="text-[11px] font-bold text-emerald-700 hover:underline dark:text-emerald-400"
                >
                  View All
                </Link>
              </div>
              <div className="mt-3 divide-y divide-border">
                {relatedArticles.slice(0, 5).map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/exams/updates/${rel.slug}`}
                    className="group block py-3 first:pt-1 last:pb-1"
                  >
                    <span className="font-mono text-[10px] font-bold uppercase text-emerald-700 dark:text-emerald-400">
                      {rel.state} · {rel.kind}
                    </span>
                    <p className="mt-0.5 line-clamp-2 text-xs font-bold leading-snug text-text-primary group-hover:text-emerald-700 dark:group-hover:text-emerald-400">
                      {rel.title}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
