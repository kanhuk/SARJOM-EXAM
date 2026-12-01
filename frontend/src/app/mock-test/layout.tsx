import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Online CBT Mock Test Series & Rank Analysis",
  description: "Attempt full-length and subject-wise CBT mock tests for Odisha Police SI, OPSC ASO, and OSSC exams with instant scorecards.",
  robots: "index, follow",
};

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}