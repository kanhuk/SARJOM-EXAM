import type { Metadata } from "next";
import PyqStudioClient from "@/components/admin/PyqStudioClient";

export default function Page() {
  return <PyqStudioClient />;
}

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "PYQ & Mock Studio",
    description: "Manage PYQ and Mock questions with option-by-option explanations on SARJOM EXAM.",
    openGraph: {
      title: "PYQ & Mock Studio | SARJOM EXAM",
      description: "Manage PYQ and Mock questions on SARJOM EXAM.",
      url: "https://www.sarjomexam.in/admin/pyqs",
    },
  };
}