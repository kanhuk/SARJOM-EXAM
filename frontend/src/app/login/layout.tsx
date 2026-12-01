import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Candidate Login",
  description: "Sign in to your SARJOM EXAM candidate dashboard to track mock attempts, bookmarks, and revision progress.",
  robots: "noindex, nofollow",
};

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}