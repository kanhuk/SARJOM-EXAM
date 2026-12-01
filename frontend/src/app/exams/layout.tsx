import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Government Exams Directory & Notifications",
  description: "Explore upcoming Odisha and Central Government recruitment exams, eligibility criteria, exam patterns, and preparation resources.",
  robots: "index, follow",
};

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}