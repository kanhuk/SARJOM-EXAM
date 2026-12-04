import type { Metadata } from "next";
import { findSyllabusByParam } from "@/lib/syllabusSeo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const item = findSyllabusByParam(id);

  if (!item) {
    return {
      title: "Exam Syllabus & Pattern | SARJOM EXAM",
      description:
        "Official exam syllabus breakdown, selection stages, and subject structure on SARJOM EXAM.",
      alternates: {
        canonical: `/syllabus/${encodeURIComponent(id)}`,
      },
    };
  }

  const canonicalSlug = item.slug || item.id;
  const cleanTitle = item.title.replace(/\s*[—–-]\s*Syllabus\s*$/i, "").trim();
  const title = `${cleanTitle} Syllabus 2026 & Exam Pattern — Download PDF | SARJOM EXAM`;
  const description = `Complete ${item.title} (${item.conductingBody}) syllabus, paper-wise exam pattern, negative marking, selection stages (${item.stages.join(" → ")}), and printable PDF checklist.`;

  return {
    title,
    description,
    keywords: [
      `${item.title} syllabus`,
      `${item.title} exam pattern`,
      `${item.title} syllabus PDF`,
      `${item.conductingBody} syllabus`,
      "SARJOM EXAM",
    ],
    alternates: {
      canonical: `/syllabus/${encodeURIComponent(canonicalSlug)}`,
    },
    openGraph: {
      type: "article",
      url: `https://www.sarjomexam.in/syllabus/${encodeURIComponent(canonicalSlug)}`,
      siteName: "SARJOM EXAM",
      title,
      description,
    },
  };
}

export default function SyllabusDetailLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
