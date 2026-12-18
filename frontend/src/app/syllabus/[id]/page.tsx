import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { findSyllabusByParam } from "@/lib/syllabusSeo";
import { ALL_EXAM_SYLLABI } from "@/data/examSyllabusCatalog";
import { buildCandidateFaqs } from "@/lib/examSeoEngine";
import { SyllabusInteractiveClient } from "@/components/syllabus/SyllabusInteractiveClient";

export function generateStaticParams() {
  return ALL_EXAM_SYLLABI.map((item) => ({
    id: item.slug || item.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const record = findSyllabusByParam(id);
  if (!record) return {};

  const slug = record.slug || record.id;
  const canonicalUrl = `https://www.sarjomexam.in/syllabus/${encodeURIComponent(slug)}`;
  const title = `${record.title} Syllabus 2026: Exam Pattern, Negative Marking & PDF`;
  const hasBody = record.title.toLowerCase().includes(record.conductingBody.toLowerCase());
  const description = hasBody
    ? `Download ${record.title} official syllabus PDF, paper-wise exam pattern, negative marking rules, and topic-wise preparation checklist.`
    : `Download ${record.title} official syllabus PDF, paper-wise exam pattern, negative marking rules, and topic-wise preparation checklist by ${record.conductingBody}.`;

  return {
    title,
    description,
    keywords: [
      `${record.title} syllabus`,
      `${record.title} exam pattern`,
      `${record.title} negative marking`,
      `${record.conductingBody} syllabus 2026`,
      "SARJOM EXAM",
    ],
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "SARJOM EXAM",
      type: "article",
    },
  };
}

export default async function SyllabusDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const record = findSyllabusByParam(id);

  if (!record) {
    notFound();
  }

  const slug = record.slug || record.id;
  const canonicalUrl = `https://www.sarjomexam.in/syllabus/${encodeURIComponent(slug)}`;
  const faqs = buildCandidateFaqs(record);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.sarjomexam.in" },
          { "@type": "ListItem", position: 2, name: "Syllabus", item: "https://www.sarjomexam.in/syllabus" },
          { "@type": "ListItem", position: 3, name: record.title, item: canonicalUrl },
        ],
      },
      {
        "@type": "Course",
        name: `${record.title} Syllabus & Exam Pattern`,
        description: record.description,
        provider: {
          "@type": "Organization",
          name: "SARJOM EXAM",
          sameAs: "https://www.sarjomexam.in",
        },
        url: canonicalUrl,
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SyllabusInteractiveClient record={record} />
      <section className="mx-auto max-w-5xl px-4 pb-16 sm:px-6">
        <div className="rounded-3xl border border-[#d6e8da] bg-white p-6 shadow-2xs dark:border-emerald-900/40 dark:bg-[#0d1c16]">
          <h2 className="text-sm font-black text-slate-900 dark:text-white">
            Frequently Asked Questions — {record.title}
          </h2>
          <div className="mt-4 flex flex-col gap-2.5">
            {faqs.map((faq, idx) => (
              <details
                key={idx}
                className="group rounded-xl border border-border bg-background/60 transition open:border-[#176b3c]/40 open:bg-surface"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-3.5 text-sm font-bold text-text-primary hover:bg-emerald-500/[0.05] [&::-webkit-details-marker]:hidden">
                  <span>{faq.question}</span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-xs text-text-secondary transition-transform duration-200 group-open:rotate-180 group-open:text-[#176b3c]"
                  >
                    ▼
                  </span>
                </summary>
                <div className="border-t border-border/70 px-4 py-3 text-sm leading-relaxed text-text-secondary">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
