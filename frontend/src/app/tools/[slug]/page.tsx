import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TOOL_SEO_CATALOG, findToolBySlug } from "@/data/toolSeoCatalog";
import { StudentToolsClient } from "@/components/tools/StudentToolsClient";

export function generateStaticParams() {
  return TOOL_SEO_CATALOG.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = findToolBySlug(slug);
  if (!tool) return {};

  const canonical = `https://www.sarjomexam.in/tools/${tool.slug}`;
  return {
    title: `${tool.title} | SARJOM EXAM`,
    description: tool.description,
    keywords: [...tool.keywords, "SARJOM EXAM", "Odisha govt exam tools"],
    alternates: { canonical },
    openGraph: {
      title: tool.title,
      description: tool.description,
      url: canonical,
      siteName: "SARJOM EXAM",
      type: "website",
    },
  };
}

export default async function ToolLandingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = findToolBySlug(slug);
  if (!tool) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: tool.h1,
    description: tool.description,
    applicationCategory: "EducationalApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
    provider: { "@type": "Organization", name: "SARJOM EXAM", url: "https://www.sarjomexam.in" },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <StudentToolsClient initialTab={tool.tabId} />
    </>
  );
}
