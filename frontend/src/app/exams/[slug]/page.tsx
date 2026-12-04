import type { Metadata } from "next";
import { redirect, notFound } from "next/navigation";
import { findSyllabusByParam } from "@/lib/syllabusSeo";
import { ALL_EXAM_SYLLABI } from "@/data/examSyllabusCatalog";
import { buildCandidateFaqs } from "@/lib/examSeoEngine";

export function generateStaticParams() {
  return ALL_EXAM_SYLLABI.map((item) => ({
    slug: item.slug || item.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const record = findSyllabusByParam(slug);
  if (!record) return {};

  const cleanSlug = record.slug || record.id;
  const canonicalUrl = `https://www.sarjomexam.in/exams/${encodeURIComponent(cleanSlug)}`;
  const title = `${record.title} 2026: Eligibility, Exam Pattern, Cut-Off & Selection Process`;
  const description = `Check ${record.title} eligibility criteria, paper-wise exam pattern, negative marking, and previous year category-wise cut-off trends on SARJOM EXAM.`;

  return {
    title,
    description,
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

export default async function ExamCleanSlugRedirectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const record = findSyllabusByParam(slug);
  if (!record) {
    notFound();
  }
  const faqs = buildCandidateFaqs(record);
  const canonicalUrl = `https://www.sarjomexam.in/exams/${encodeURIComponent(record.slug || record.id)}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.sarjomexam.in" },
          { "@type": "ListItem", position: 2, name: "Exams", item: "https://www.sarjomexam.in/exams" },
          { "@type": "ListItem", position: 3, name: record.title, item: canonicalUrl },
        ],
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

  // Serve rich JSON-LD & redirect seamlessly to unified blueprint view
  redirect(`/exams/details?id=${encodeURIComponent(record.id)}`);
}
