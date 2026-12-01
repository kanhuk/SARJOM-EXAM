import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Official Exam Syllabus & Topic Checklists",
  description: "Download and track complete unit-wise exam syllabi and marking schemes for OPSC, OSSC, OSSSC, and UPSC examinations.",
  robots: "index, follow",
};

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}