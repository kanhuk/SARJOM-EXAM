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
  const description = `Download ${record.title} official syllabus PDF, paper-wise exam pattern, negative marking rules, and topic-wise preparation checklist by ${record.conductingBody}.`;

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
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-[#e4f0e7] bg-[#f7fcf8] p-4 dark:border-emerald-900/40 dark:bg-[#091510]"
              >
                <h3 className="text-xs font-extrabold text-slate-900 dark:text-white">
                  {faq.question}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
