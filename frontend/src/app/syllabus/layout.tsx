import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Official Exam Syllabus 2026 & Interactive Topic Checklists | OPSC, OSSC, OSSSC, UPSC, SSC",
  description:
    "Download official syllabus PDFs, exam pattern, negative marking schemes, and interactive topic-wise checklists for OPSC ASO, OSSC CGL, Odisha Police SI, OSSSC, UPSC CSE, and SSC CGL on SARJOM EXAM.",
  keywords: [
    "OPSC ASO syllabus",
    "OSSC CGL syllabus",
    "Odisha Police SI syllabus",
    "UPSC CSE syllabus 2026",
    "OSSSC syllabus PDF",
    "SSC CGL syllabus",
    "Odisha govt exam syllabus",
    "SARJOM EXAM syllabus",
  ],
  alternates: {
    canonical: "/syllabus",
  },
  openGraph: {
    type: "website",
    url: "https://www.sarjomexam.in/syllabus",
    siteName: "SARJOM EXAM",
    title: "Official Exam Syllabus 2026 & Topic Checklists | SARJOM EXAM",
    description:
      "Track unit-wise syllabus progress, check exam patterns, and print official syllabus PDFs for Odisha State & Central Govt exams.",
  },
  robots: "index, follow",
};

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
