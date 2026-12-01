export interface SiteNavLink {
  label: string;
  href: string;
  highlight?: boolean;
}

export type HomeSectionId = "noticeTicker" | "quickSearch" | "examCatalog" | "preparationTools";

export interface SiteDesignConfig {
  theme: {
    presetName: string;
    primary: string;
    primaryDark: string;
    accent: string;
    bg: string;
    surface: string;
    cardRadius: string;
    fontFamily: string;
    cardElevation: "flat" | "soft" | "elevated";
    sectionSpacing: "compact" | "balanced" | "spacious";
  };
  text: {
    announcementEnabled: boolean;
    announcementText: string;
    announcementLink: string;
    brandTagline: string;
    footerNote: string;
    inlineOverrides: Record<string, string>;
  };
  sections: {
    showNoticeTicker: boolean;
    showQuickSearch: boolean;
    showExamCatalog: boolean;
    showPreparationTools: boolean;
    order: HomeSectionId[];
  };
  seo: {
    homeTitle: string;
    homeDescription: string;
    pyqTitle: string;
    mockTitle: string;
  };
  navigation: {
    ctaLabel: string;
    ctaHref: string;
    extraLinks: SiteNavLink[];
  };
  updatedAt?: string;
}

export const DEFAULT_SITE_DESIGN: SiteDesignConfig = {
  theme: {
    presetName: "Default Theme",
    primary: "#059669",
    primaryDark: "#047857",
    accent: "#047857",
    bg: "#F8FAFC",
    surface: "#FFFFFF",
    cardRadius: "16px",
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif",
    cardElevation: "soft",
    sectionSpacing: "balanced",
  },
  text: {
    announcementEnabled: true,
    announcementText: "OPSC ASO & Odisha Police SI Verified PYQ & CBT Mock Series Now Live!",
    announcementLink: "/pyq",
    brandTagline: "Verified PYQs, Syllabus & CBT Mock Platform",
    footerNote: "Built for serious Odisha & Central Government exam aspirants.",
    inlineOverrides: {},
  },
  sections: {
    showNoticeTicker: true,
    showQuickSearch: true,
    showExamCatalog: true,
    showPreparationTools: true,
    order: ["noticeTicker", "quickSearch", "examCatalog", "preparationTools"],
  },
  seo: {
    homeTitle: "SARJOM EXAM | PYQ Practice, Syllabus & Mock Tests",
    homeDescription: "Competitive exam preparation, verified previous year questions, and CBT mock test platform.",
    pyqTitle: "Previous Year Questions Archive | SARJOM EXAM",
    mockTitle: "CBT Mock Test Simulator | SARJOM EXAM",
  },
  navigation: {
    ctaLabel: "Practice PYQs",
    ctaHref: "/pyq",
    extraLinks: [
      { label: "PYQ Bank", href: "/pyq", highlight: false },
      { label: "CBT Mocks", href: "/mock-test", highlight: true },
      { label: "Syllabus", href: "/syllabus", highlight: false },
    ],
  },
};

export const THEME_PRESETS: Record<string, SiteDesignConfig["theme"]> = {
  "Default Theme": {
    presetName: "Default Theme",
    primary: "#059669",
    primaryDark: "#047857",
    accent: "#047857",
    bg: "#F8FAFC",
    surface: "#FFFFFF",
    cardRadius: "16px",
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif",
    cardElevation: "soft",
    sectionSpacing: "balanced",
  },
  "Emerald Civic": {
    presetName: "Emerald Civic",
    primary: "#059669",
    primaryDark: "#047857",
    accent: "#047857",
    bg: "#F8FAFC",
    surface: "#FFFFFF",
    cardRadius: "16px",
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif",
    cardElevation: "soft",
    sectionSpacing: "balanced",
  },
  "Royal Indigo": {
    presetName: "Royal Indigo",
    primary: "#4F46E5",
    primaryDark: "#3730A3",
    accent: "#4338CA",
    bg: "#F8FAFC",
    surface: "#FFFFFF",
    cardRadius: "16px",
    fontFamily: "'Plus Jakarta Sans', Inter, sans-serif",
    cardElevation: "elevated",
    sectionSpacing: "balanced",
  },
  "Odisha Terracotta": {
    presetName: "Odisha Terracotta",
    primary: "#C2410C",
    primaryDark: "#9A3412",
    accent: "#B45309",
    bg: "#FFFBF5",
    surface: "#FFFFFF",
    cardRadius: "14px",
    fontFamily: "Outfit, Inter, sans-serif",
    cardElevation: "soft",
    sectionSpacing: "spacious",
  },
  "Deep Slate Pro": {
    presetName: "Deep Slate Pro",
    primary: "#0F766E",
    primaryDark: "#115E59",
    accent: "#0D9488",
    bg: "#F1F5F9",
    surface: "#FFFFFF",
    cardRadius: "12px",
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif",
    cardElevation: "flat",
    sectionSpacing: "compact",
  },
};