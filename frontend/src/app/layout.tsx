import { SpeedInsights } from "@vercel/speed-insights/next";
﻿import Script from "next/script";
import dynamic from "next/dynamic";
import type { Metadata } from "next";
import { Inter, Roboto_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LanguageProvider } from "@/components/language/LanguageProvider";
import PyqThemeScope from "@/components/PyqThemeScope";
import SiteDesignRuntime from "@/components/SiteDesignRuntime";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
const AuthModal = dynamic(() => import("@/components/AuthModal"));
import "./globals.css";
import ScrollToTop from "@/components/ScrollToTop";
const GlobalCommandSearch = dynamic(() => import("@/components/GlobalCommandSearch"));

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const robotoMono = Roboto_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  other: { "google-adsense-account": "ca-pub-4028405880527185" }, icons: { icon: "/favicon.png", shortcut: "/favicon.png", apple: "/favicon.png" },
  metadataBase: new URL("https://www.sarjomexam.in"),
  title: {
    default: "SARJOM EXAM | PYQ Practice, Syllabus & Mock Tests",
    template: "%s | SARJOM EXAM",
  },
  description: "Competitive exam preparation, previous year questions, and syllabus practice platform.",
  openGraph: {
    type: "website",
    url: "https://www.sarjomexam.in",
    siteName: "SARJOM EXAM",
    title: "SARJOM EXAM | PYQ Practice, Syllabus & Mock Tests",
    description: "Competitive exam preparation, previous year questions, and syllabus practice platform.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${robotoMono.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased overflow-x-hidden">
            {process.env.NEXT_PUBLIC_ENABLE_ADS === "true" && (
  <Script id="adsense-init" strategy="afterInteractive">{`
  (function(){
    var loaded = false;
    function loadAds(){
      if(loaded) return;
      loaded = true;
      var s = document.createElement("script");
      s.async = true;
      s.crossOrigin = "anonymous";
      s.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4028405880527185";
      document.head.appendChild(s);
    }
    ["scroll","mousemove","touchstart","keydown"].forEach(function(evt){
      window.addEventListener(evt, loadAds, { once: true, passive: true });
    });
    setTimeout(loadAds, 4500);
  })();
`}</Script>
)}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "EducationalOrganization",
                "@id": "https://www.sarjomexam.in/#organization",
                name: "SARJOM EXAM",
                alternateName: ["Sarjom Exam", "sarjomexam.in"],
                url: "https://www.sarjomexam.in",
                logo: {
                  "@type": "ImageObject",
                  url: "https://www.sarjomexam.in/brand-logo.png",
                  width: 512,
                  height: 512,
                },
                description:
                  "Competitive exam preparation portal providing verified Previous Year Questions (PYQs), official exam syllabi, and CBT mock tests for Odisha and Central Government exams.",
                areaServed: "IN",
              },
              {
                "@type": "WebSite",
                "@id": "https://www.sarjomexam.in/#website",
                url: "https://www.sarjomexam.in",
                name: "SARJOM EXAM",
                publisher: { "@id": "https://www.sarjomexam.in/#organization" },
              },
              {
                "@type": "FAQPage",
                "@id": "https://www.sarjomexam.in/#faq",
                mainEntity: [
                  {
                    "@type": "Question",
                    name: "What exams are covered on SARJOM EXAM?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "SARJOM EXAM provides verified Previous Year Questions (PYQs), official syllabi, and CBT mock tests across UPSC Exams (CSE IAS, CAPF, EPFO, IES, CDS, NDA), Odisha State Exams (OPSC OAS, ASO, Odisha Police SI, OSSC CGL), Defence Exams (NDA, CDS, AFCAT, Agniveer), SSC CGL, Banking (IBPS/SBI), Railway (RRB NTPC/Group D), Teaching Exams (UGC NET, CTET, OTET), and CUET PG Entrance.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "Are previous year question papers and syllabus PDFs free to practice?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "Yes, candidates can browse structured exam syllabi, filter shift-wise PYQs, and attempt timed CBT mock tests directly on SARJOM EXAM.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "Does SARJOM EXAM provide official exam notifications and admit card updates?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "Yes, the live exam updates feed tracks official recruitment notifications, exam schedules, admit cards, and answer keys across Odisha and Central Government exams.",
                    },
                  },
                ],
              },
              {
                "@type": "ItemList",
                "@id": "https://www.sarjomexam.in/#workspaces",
                name: "SARJOM EXAM Preparation Modules",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Exam Directory", url: "https://www.sarjomexam.in/exams" },
                  { "@type": "ListItem", position: 2, name: "Syllabus Explorer", url: "https://www.sarjomexam.in/syllabus" },
                  { "@type": "ListItem", position: 3, name: "PYQ Practice Archive", url: "https://www.sarjomexam.in/pyq" },
                  { "@type": "ListItem", position: 4, name: "CBT Mock Tests", url: "https://www.sarjomexam.in/mock-test" },
                ],
              },
            ],
          }),
        }}
      />
              <div aria-hidden="true" className="ambient-orbs-layer">
          <span className="ambient-orb ambient-orb--emerald-top" />
          <span className="ambient-orb ambient-orb--blue-right" />
          <span className="ambient-orb ambient-orb--emerald-bottom" />
        </div>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <PyqThemeScope />
          <LanguageProvider>
            <SiteDesignRuntime />
            <Header />
            {children}
            <Footer />
            <AuthModal />
          </LanguageProvider>
        </ThemeProvider>
        <ScrollToTop />
          <GlobalCommandSearch />
        <SpeedInsights />
      </body>
    </html>
  );
}
