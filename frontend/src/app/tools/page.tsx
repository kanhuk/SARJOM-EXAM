import type { Metadata } from "next";
import { StudentToolsClient } from "@/components/tools/StudentToolsClient";

export const metadata: Metadata = {
  title: "Exam Age Eligibility & Negative Marking Calculator 2026 | SARJOM EXAM",
  description:
    "Free interactive tools for OPSC OCS, OPSC ASO, Odisha Police SI, OSSC CGL, UPSC CSE, and SSC aspirants: check category-wise age eligibility, calculate negative marking net score, and plan daily revision.",
  keywords: [
    "OPSC age limit calculator",
    "Odisha Police SI age eligibility",
    "negative marking calculator",
    "UPSC age calculator",
    "SSC CGL score calculator",
    "SARJOM EXAM tools",
  ],
  alternates: { canonical: "https://www.sarjomexam.in/tools" },
};

export default function StudentToolsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "SARJOM EXAM Student Utilities",
    url: "https://www.sarjomexam.in/tools",
    applicationCategory: "EducationalApplication",
    operatingSystem: "Web",
    description:
      "Interactive Age Eligibility Checker, Negative Marking Net Score Calculator, and Exam Countdown Planner for Odisha State and Central Government exams.",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <StudentToolsClient />
    </>
  );
}
