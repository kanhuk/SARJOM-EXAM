import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { User, CalendarClock } from "lucide-react";
import { EXAM_UPDATES_CATALOG, type ExamUpdateItem } from "@/data/examUpdatesCatalog";
import { getAuthorById } from "@/data/authorsCatalog";
import ArticleShareBar from "./ShareBar";

interface PageProps {
  params: Promise<{ slug: string }>;
}

const SITE_BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://sarjomexam.in";

async function getArticleBySlug(slug: string): Promise<ExamUpdateItem | null> {
  const localMatch = EXAM_UPDATES_CATALOG.find((item) => item.slug === slug) ?? null;

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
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
    state: "Odisha",
    authorId: "priyanshi-sahu",
            examTag: (row.exam_tag as ExamUpdateItem["examTag"]) || localMatch?.examTag || "OSSC",
            kind: (row.kind as ExamUpdateItem["kind"]) || localMatch?.kind || "Notification",
            title: String(row.title),
            authorName: String(row.author_name || localMatch?.authorName || "Kanhu Hembram"),
            publishedOn: String(row.published_on || localMatch?.publishedOn || "November 2026"),
            metaDescription: String(row.meta_description || row.summary || localMatch?.metaDescription || ""),
            summary: String(row.summary || localMatch?.summary || ""),
            syllabusSlug: String(row.syllabus_slug || localMatch?.syllabusSlug || "ossc-cgl"),
            pyqQuery: String(row.pyq_query || localMatch?.pyqQuery || ""),
            officialPortalLabel: String(row.official_portal_label || localMatch?.officialPortalLabel || "Official Portal"),
            officialPortalUrl: String(row.official_portal_url || localMatch?.officialPortalUrl || "https://sarjomexam.in"),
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

export default async function ExamUpdateArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = EXAM_UPDATES_CATALOG.filter((item) => item.slug !== article.slug);
  const resolvedAuthor = getAuthorById((article as { authorId?: string }).authorId, article.authorName);
  const articleUrl = `${SITE_BASE_URL}/exams/updates/${article.slug}`;
  const googlePreferredUrl = `https://www.google.com/preferences?q=${encodeURIComponent(`site:sarjomexam.in ${article.examTag}`)}`;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    author: {
      "@type": "Person",
      name: article.authorName,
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
    <main className="mx-auto max-w-4xl px-4 py-10">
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

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 text-xs">
        <Link
          href="/exams"
          className="font-semibold text-text-secondary transition hover:text-primary"
        >
          Back to Exams Hub
        </Link>
        <div className="flex flex-wrap gap-2">
          <Link
            href={`/syllabus/${article.syllabusSlug}`}
            className="rounded-lg border border-border bg-surface px-3 py-1.5 font-semibold text-text-primary hover:border-primary"
          >
            Syllabus
          </Link>
          <Link
            href={`/pyq?exam=${encodeURIComponent(article.pyqQuery)}`}
            className="rounded-lg border border-border bg-surface px-3 py-1.5 font-semibold text-text-primary hover:border-primary"
          >
            PYQs
          </Link>
          <Link
            href={`/mock-test?exam=${encodeURIComponent(article.examTag)}`}
            className="rounded-lg bg-primary px-3 py-1.5 font-bold text-slate-950"
          >
            Start CBT Mock Test
          </Link>
        </div>
      </div>

      <article className="rounded-3xl border border-border bg-surface p-6 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="rounded-lg bg-primary/15 px-3 py-1 font-bold text-primary">
            {(article as { state?: string }).state || "Odisha"} · {article.examTag} · {article.kind}
          </span>
        </div>

        <h1 className="mt-4 text-2xl font-extrabold leading-tight text-text-primary sm:text-4xl">
          {article.title}
        </h1>

        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-border/70 pb-4 text-xs text-text-secondary">
          <Link
            href={`/authors/${resolvedAuthor.id}`}
            className="inline-flex items-center gap-1.5 font-semibold text-text-primary transition hover:text-primary hover:underline"
          >
            <User className="h-3.5 w-3.5 text-primary" />
            <span>{article.authorName || resolvedAuthor.name}</span>
          </Link>
          <span className="inline-flex items-center gap-1.5">
            <CalendarClock className="h-3.5 w-3.5 text-primary" />
            <span>{article.publishedOn}</span>
          </span>
        </div>

        <ArticleShareBar
          title={article.title}
          shareUrl={articleUrl}
          preferredUrl={googlePreferredUrl}
        />

        <p className="mt-5 text-sm leading-relaxed text-text-secondary sm:text-base">
          {article.summary}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-background p-4 text-xs">
          <span className="text-text-secondary">
            Official Source: <strong className="text-text-primary">{article.officialPortalLabel}</strong>
          </span>
          <a
            href={article.officialPortalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-primary underline underline-offset-4"
          >
            Visit Official Website
          </a>
        </div>

                {(article as { noticeImageUrl?: string }).noticeImageUrl && (
          <figure className="mt-6 overflow-hidden rounded-2xl border border-border bg-background p-3 sm:p-4">
            <img
              src={(article as { noticeImageUrl?: string }).noticeImageUrl}
              alt={(article as { noticeImageCaption?: string }).noticeImageCaption || article.title}
              className="mx-auto max-h-[680px] w-auto rounded-xl object-contain"
            />
            <figcaption className="mt-2.5 text-center text-xs text-text-secondary">
              {(article as { noticeImageCaption?: string }).noticeImageCaption || "Official Exam Notice Copy"}
            </figcaption>
          </figure>
        )}
        <section className="mt-8 space-y-4">
          <h2 className="text-xl font-bold text-text-primary">Exam Overview and Context</h2>
          {article.overview.map((para, idx) => (
            <p key={idx} className="text-sm leading-7 text-text-secondary sm:text-base">
              {para}
            </p>
          ))}
        </section>

        <section className="mt-8 space-y-3">
          <h2 className="text-xl font-bold text-text-primary">Key Preparation Highlights</h2>
          <ul className="space-y-2.5 text-sm leading-relaxed text-text-secondary">
            {article.examHighlights.map((point, idx) => (
              <li key={idx} className="rounded-xl border border-border bg-background p-3.5">
                {point}
              </li>
            ))}
          </ul>
        </section>

        <aside
          aria-label="Sponsored Advertisement"
          data-ad-slot="mid-article-slot"
          className="my-8 rounded-2xl border border-dashed border-border bg-background/70 p-5 text-center"
        >
          <p className="text-[11px] font-semibold uppercase tracking-widest text-text-secondary">
            Advertisement
          </p>
          <p className="mt-1 text-xs text-text-secondary">
            AdSense responsive slot ready for this article
          </p>
        </aside>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-text-primary">Exam Pattern and Marking Approach</h2>
          <ul className="space-y-2.5 text-sm leading-relaxed text-text-secondary">
            {article.patternNotes.map((note, idx) => (
              <li key={idx} className="rounded-xl border border-border bg-background p-3.5">
                {note}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-8 space-y-3">
          <h2 className="text-xl font-bold text-text-primary">Core Syllabus Areas</h2>
          <ul className="space-y-2.5 text-sm leading-relaxed text-text-secondary">
            {article.syllabusPoints.map((item, idx) => (
              <li key={idx} className="rounded-xl border border-border bg-background p-3.5">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-8 space-y-3">
          <h2 className="text-xl font-bold text-text-primary">Actionable Preparation Plan</h2>
          <ul className="space-y-2.5 text-sm leading-relaxed text-text-secondary">
            {article.preparationPlan.map((step, idx) => (
              <li key={idx} className="rounded-xl border border-border bg-background p-3.5">
                {step}
              </li>
            ))}
          </ul>
        </section>

        <aside
          aria-label="Sponsored Advertisement"
          data-ad-slot="lower-article-slot"
          className="my-8 rounded-2xl border border-dashed border-border bg-background/70 p-5 text-center"
        >
          <p className="text-[11px] font-semibold uppercase tracking-widest text-text-secondary">
            Advertisement
          </p>
          <p className="mt-1 text-xs text-text-secondary">
            AdSense responsive slot placed with spacing before practice actions
          </p>
        </aside>

        <section className="rounded-2xl border border-primary/30 bg-primary/10 p-6">
          <h2 className="text-lg font-extrabold text-text-primary">
            Move From Reading to Timed Practice
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-text-secondary sm:text-sm">
            Test your readiness with previous year questions, review syllabus units, or start a timed CBT mock test.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href={`/mock-test?exam=${encodeURIComponent(article.examTag)}`}
              className="rounded-xl bg-primary px-4 py-2.5 text-xs font-extrabold text-slate-950 transition hover:opacity-90"
            >
              Start CBT Mock Test
            </Link>
            <Link
              href={`/pyq?exam=${encodeURIComponent(article.pyqQuery)}`}
              className="rounded-xl border border-border bg-surface px-4 py-2.5 text-xs font-bold text-text-primary transition hover:border-primary"
            >
              Practice PYQs
            </Link>
            <Link
              href={`/syllabus/${article.syllabusSlug}`}
              className="rounded-xl border border-border bg-surface px-4 py-2.5 text-xs font-bold text-text-primary transition hover:border-primary"
            >
              Explore Syllabus
            </Link>
          </div>
        </section>

        <section className="mt-8 space-y-4">
          <h2 className="text-xl font-bold text-text-primary">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {article.faqs.map((faq, idx) => (
              <div key={idx} className="rounded-2xl border border-border bg-background p-4">
                <h3 className="text-sm font-bold text-text-primary">{faq.question}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-text-secondary sm:text-sm">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
        <section className="mt-8 rounded-2xl border border-border bg-background p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-primary">
                About the Author
              </p>
              <h2 className="mt-1 text-base font-extrabold text-text-primary sm:text-lg">
                <Link href={`/authors/${resolvedAuthor.id}`} className="transition hover:text-primary hover:underline">
                  {resolvedAuthor.name}
                </Link>
              </h2>
              <p className="text-xs font-semibold text-text-secondary">
                {resolvedAuthor.role} · {resolvedAuthor.experienceLabel}
              </p>
            </div>
            <Link
              href={`/authors/${resolvedAuthor.id}`}
              className="rounded-xl border border-border bg-surface px-3.5 py-2 text-xs font-bold text-primary transition hover:border-primary"
            >
              View All Articles
            </Link>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-text-secondary sm:text-sm">
            {resolvedAuthor.bio}
          </p>
        </section>
      </article>

      <section className="mt-10">
        <h2 className="text-lg font-extrabold text-text-primary">More Exam Guides and Updates</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {relatedArticles.slice(0, 3).map((rel) => (
            <Link
              key={rel.slug}
              href={`/exams/updates/${rel.slug}`}
              className="rounded-2xl border border-border bg-surface p-4 transition hover:border-primary/60"
            >
              <span className="text-[11px] font-bold text-primary">
                {rel.examTag} · {rel.kind}
              </span>
              <h3 className="mt-1.5 text-sm font-bold text-text-primary">{rel.title}</h3>
              <p className="mt-1.5 text-xs text-text-secondary">{rel.publishedOn}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}