import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Previous Year Questions (PYQ) Bank with Solutions",
  description: "Practice verified OPSC, OSSC, Odisha Police SI, and UPSC Previous Year Question Papers with detailed option-by-option explanations.",
  robots: "index, follow",
};

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}