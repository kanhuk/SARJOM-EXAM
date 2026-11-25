import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  MapPin,
  Mail,
  BookOpen,
  Award,
  CheckCircle2,
  Briefcase,
  ArrowUpRight,
} from "lucide-react";
import { AUTHORS_CATALOG, getAuthorById } from "@/data/authorsCatalog";
import {
  EXAM_UPDATES_CATALOG,
  getLatestExamUpdatesSorted,
} from "@/data/examUpdatesCatalog";

interface PageProps {
  params: Promise<{ authorId: string }>;
}

export function generateStaticParams() {
  return AUTHORS_CATALOG.map((author) => ({ authorId: author.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { authorId } = await params;
  const author = AUTHORS_CATALOG.find((a) => a.id === authorId);
  if (!author) {
    return {
      title: "Author Not Found | SARJOM EXAM",
    };
  }
  return {
    title: `${author.name} (${author.role}) | SARJOM EXAM`,
    description: author.bio,
  };
}

export default async function AuthorProfilePage({ params }: PageProps) {
  const { authorId } = await params;
  const author = AUTHORS_CATALOG.find((a) => a.id === authorId);

  if (!author) {
    notFound();
  }

  const allSortedArticles = getLatestExamUpdatesSorted(EXAM_UPDATES_CATALOG);
  const authoredArticles = allSortedArticles.filter(
    (item) =>
      item.authorId === author.id ||
      getAuthorById(item.authorId, item.authorName).id === author.id,
  );

  const initials = author.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: author.name,
    jobTitle: author.role,
    description: author.bio,
    knowsAbout: author.expertise,
    worksFor: {
      "@type": "Organization",
      name: "SARJOM EXAM",
    },
  };

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 text-xs">
        <Link
          href="/exams"
          className="font-semibold text-text-secondary transition hover:text-primary"
        >
          Back to Exams Hub
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <span className="font-medium text-text-secondary">Editorial Team:</span>
          {AUTHORS_CATALOG.map((other) => (
            <Link
              key={other.id}
              href={`/authors/${other.id}`}
              className={`rounded-lg px-3 py-1.5 font-semibold transition ${
                other.id === author.id
                  ? "bg-primary font-bold text-slate-950"
                  : "border border-border bg-surface text-text-primary hover:border-primary"
              }`}
            >
              {other.name}
            </Link>
          ))}
        </div>
      </div>

      <section className="rounded-3xl border border-border bg-surface p-6 sm:p-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4 sm:gap-5">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-primary/30 bg-primary/15 text-xl font-extrabold text-primary sm:h-20 sm:w-20 sm:text-2xl">
              {initials}
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600/15 px-3 py-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>{author.verifiedLabel}</span>
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-primary/15 px-3 py-1 text-[11px] font-bold text-primary">
                  <Briefcase className="h-3.5 w-3.5" />
                  <span>{author.experienceLabel}</span>
                </span>
              </div>

              <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-text-primary sm:text-4xl">
                {author.name}
              </h1>
              <p className="mt-1 text-sm font-semibold text-primary sm:text-base">
                {author.role}
              </p>

              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-text-secondary">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-primary" />
                  <span>{author.location}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5 text-primary" />
                  <span>{author.email}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-text-primary">
                  <BookOpen className="h-3.5 w-3.5 text-primary" />
                  <span>{authoredArticles.length} Published Articles</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-border bg-background p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-text-secondary">
            About the Author
          </p>
          <p className="mt-2 text-sm leading-7 text-text-primary sm:text-base">
            {author.bio}
          </p>
          <p className="mt-3 flex items-center gap-2 text-xs font-medium text-text-secondary">
            <Award className="h-4 w-4 shrink-0 text-primary" />
            <span>{author.editorialFocus}</span>
          </p>
        </div>

        <div className="mt-6">
          <p className="text-xs font-bold uppercase tracking-wider text-text-secondary">
            Core Exam Domains and Specialization
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {author.expertise.map((area) => (
              <span
                key={area}
                className="rounded-xl border border-border bg-background px-3.5 py-1.5 text-xs font-semibold text-text-primary"
              >
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-10 space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              PUBLISHED ARTICLES AND GUIDES
            </p>
            <h2 className="mt-1 text-xl font-extrabold text-text-primary sm:text-2xl">
              Articles Published by {author.name} ({authoredArticles.length})
            </h2>
          </div>
          <Link
            href="/mock-test"
            className="rounded-xl bg-primary px-4 py-2 text-xs font-extrabold text-slate-950 transition hover:opacity-90"
          >
            Practice CBT Mock Tests
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {authoredArticles.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-5 transition hover:border-primary/50"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded-lg bg-slate-900 px-2.5 py-1 font-bold text-white">
                      {item.state}
                    </span>
                    <span className="rounded-lg bg-primary/15 px-2.5 py-1 font-bold text-primary">
                      {item.examTag} · {item.kind}
                    </span>
                  </div>
                  <span className="text-text-secondary">{item.publishedOn}</span>
                </div>

                <h3 className="mt-3 text-base font-bold leading-snug text-text-primary">
                  <Link
                    href={`/exams/updates/${item.slug}`}
                    className="transition hover:text-primary"
                  >
                    {item.title}
                  </Link>
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-text-secondary">
                  {item.summary}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-2 border-t border-border/70 pt-3 text-xs font-semibold">
                <Link
                  href={`/exams/updates/${item.slug}`}
                  className="inline-flex items-center gap-1 rounded-lg border border-border bg-background px-3 py-1.5 font-bold text-primary hover:border-primary"
                >
                  <span>Read Full Article</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href={`/syllabus/${item.syllabusSlug}`}
                  className="rounded-lg border border-border bg-background px-3 py-1.5 text-text-primary hover:border-primary"
                >
                  Syllabus
                </Link>
                <Link
                  href={`/mock-test?exam=${encodeURIComponent(item.examTag)}`}
                  className="rounded-lg bg-primary px-3 py-1.5 font-bold text-slate-950"
                >
                  Mock Test
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}