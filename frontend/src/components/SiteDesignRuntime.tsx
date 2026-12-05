"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { DEFAULT_SITE_DESIGN, type SiteDesignConfig } from "@/lib/siteDesign";
import { fetchWithInstantCache } from "@/lib/sarjomCache";

export default function SiteDesignRuntime() {
  const pathname = usePathname();
  const [design, setDesign] = useState<SiteDesignConfig>(DEFAULT_SITE_DESIGN);
  const [dismissed, setDismissed] = useState(false);
  const [inspectMode, setInspectMode] = useState(false);

  const isAdminArea = pathname.startsWith("/admin") || pathname.startsWith("/site-editing") || pathname.startsWith("/dashboard");

  const applyInlineOverrides = useCallback((overrides?: Record<string, string>) => {
    if (!overrides || typeof overrides !== "object") return;
    const entries = Object.entries(overrides);
    if (entries.length === 0) return;

    const candidates = document.querySelectorAll("h1, h2, h3, p, span, a, button");
    candidates.forEach((el) => {
      const htmlEl = el as HTMLElement;
      const current = (htmlEl.innerText || "").trim();
      if (!current) return;
      const orig = htmlEl.dataset.sarjomOrigText || current;
      if (overrides[orig] && overrides[orig] !== current) {
        if (!htmlEl.dataset.sarjomOrigText) htmlEl.dataset.sarjomOrigText = current;
        htmlEl.innerText = overrides[orig];
      }
    });
  }, []);

  const applyDesignTokens = useCallback(
    (d: SiteDesignConfig) => {
      const root = document.documentElement;
      if (d.theme?.primary) root.style.setProperty("--primary", d.theme.primary.toLowerCase() === "#16804a" ? "#126b3d" : d.theme.primary);
      if (d.theme?.primaryDark) root.style.setProperty("--primary-dark", d.theme.primaryDark);
      if (d.theme?.accent) root.style.setProperty("--accent", d.theme.accent);
      const isDark = root.classList.contains("dark");
      if (isDark) {
        root.style.removeProperty("--bg");
        root.style.removeProperty("--surface");
        document.body.style.removeProperty("background-color");
      } else {
        if (d.theme?.bg) root.style.setProperty("--bg", d.theme.bg);
        if (d.theme?.surface) root.style.setProperty("--surface", d.theme.surface);
        if (d.theme?.bg) document.body.style.backgroundColor = d.theme.bg;
      }
      if (d.theme?.cardRadius) root.style.setProperty("--sarjom-card-radius", d.theme.cardRadius);
      if (d.theme?.fontFamily) {
        root.style.setProperty("--font-sans", d.theme.fontFamily);
        document.body.style.fontFamily = d.theme.fontFamily;
      }

      // Apply dynamic SEO title & meta description per route
      if (d.seo) {
        if (pathname === "/" && d.seo.homeTitle) document.title = d.seo.homeTitle;
        else if (pathname.startsWith("/pyq") && d.seo.pyqTitle) document.title = d.seo.pyqTitle;
        else if (pathname.startsWith("/mock-test") && d.seo.mockTitle) document.title = d.seo.mockTitle;

        if (pathname === "/" && d.seo.homeDescription) {
          const metaDesc = document.querySelector('meta[name="description"]');
          if (metaDesc) metaDesc.setAttribute("content", d.seo.homeDescription);
        }
      }

      applyInlineOverrides(d.text?.inlineOverrides);
    },
    [pathname, applyInlineOverrides]
  );

  useEffect(() => {
    if (isAdminArea) return;
    let active = true;
    void fetchWithInstantCache<{ success?: boolean; design?: SiteDesignConfig }>(
      "site-design-public",
      () => fetch("/api/site-design").then((r) => r.json()),
      45_000,
      (fresh) => {
        if (!active || !fresh?.success || !fresh.design) return;
        setDesign(fresh.design);
        applyDesignTokens(fresh.design);
      }
    )
      .then((data) => {
        if (!active || !data?.success || !data.design) return;
        setDesign(data.design);
        applyDesignTokens(data.design);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [isAdminArea, pathname, applyDesignTokens]);

  // Listen for real-time postMessage updates from /site-editing/studio iframe
  useEffect(() => {
    if (isAdminArea) return;
    function onMessage(event: MessageEvent) {
      if (event.origin !== window.location.origin) return;
      const payload = event.data;
      if (!payload || typeof payload !== "object") return;

      if (payload.type === "SARJOM_PREVIEW_DESIGN" && payload.design) {
        const next = payload.design as SiteDesignConfig;
        setDesign(next);
        setDismissed(false);
        applyDesignTokens(next);
      } else if (payload.type === "SARJOM_INSPECT_MODE") {
        setInspectMode(Boolean(payload.enabled));
      }
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [isAdminArea, applyDesignTokens]);

  // Interactive Click-to-Edit & Double-Click Inline Text Editor inside preview iframe
  useEffect(() => {
    if (!inspectMode || isAdminArea) return;
    let lastEl: HTMLElement | null = null;

    function onMouseOver(e: MouseEvent) {
      const target = e.target as HTMLElement | null;
      if (!target || target === document.body || target === document.documentElement) return;
      if (lastEl && lastEl.contentEditable !== "true") lastEl.style.outline = "";
      lastEl = target;
      target.style.outline = "2px dashed #059669";
      target.style.outlineOffset = "2px";
    }

    function onDblClick(e: MouseEvent) {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      e.preventDefault();
      e.stopPropagation();

      const origText = (target.dataset.sarjomOrigText || target.innerText || "").trim();
      if (!origText) return;
      target.dataset.sarjomOrigText = origText;
      target.contentEditable = "true";
      target.style.outline = "2px solid #059669";
      target.style.backgroundColor = "rgba(16, 185, 129, 0.08)";
      target.focus();

      const finishEdit = () => {
        target.contentEditable = "false";
        target.style.backgroundColor = "";
        target.style.outline = "";
        const updatedText = (target.innerText || "").trim();
        if (updatedText && updatedText !== origText) {
          window.parent?.postMessage(
            {
              type: "SARJOM_INLINE_TEXT_SAVE",
              origText,
              updatedText,
            },
            window.location.origin
          );
        }
        target.removeEventListener("blur", finishEdit);
      };

      target.addEventListener("blur", finishEdit);
    }

    function onClick(e: MouseEvent) {
      const target = e.target as HTMLElement | null;
      if (!target || target.contentEditable === "true") return;
      e.preventDefault();
      e.stopPropagation();

      const tag = target.tagName.toLowerCase();
      let sectionHint: "theme" | "text" | "sections" = "theme";
      if (["h1", "h2", "h3", "p", "span", "a"].includes(tag)) sectionHint = "text";
      if (["section", "article", "main"].includes(tag)) sectionHint = "sections";

      window.parent?.postMessage(
        {
          type: "SARJOM_INSPECT_SELECT",
          tab: sectionHint,
          tag,
          sampleText: (target.innerText || "").slice(0, 80).trim(),
        },
        window.location.origin
      );
    }

    document.addEventListener("mouseover", onMouseOver, true);
    document.addEventListener("dblclick", onDblClick, true);
    document.addEventListener("click", onClick, true);
    return () => {
      if (lastEl) lastEl.style.outline = "";
      document.removeEventListener("mouseover", onMouseOver, true);
      document.removeEventListener("dblclick", onDblClick, true);
      document.removeEventListener("click", onClick, true);
    };
  }, [inspectMode, isAdminArea]);

  if (isAdminArea || dismissed || !design.text.announcementEnabled || !design.text.announcementText) {
    return null;
  }

  return (
    <div
      style={{ backgroundColor: design.theme.primaryDark }}
      className="relative z-40 flex items-center justify-center gap-3 px-4 py-2 text-center text-xs font-semibold text-white sm:text-sm"
    >
      <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider">
        LIVE
      </span>
      <Link href={design.text.announcementLink || "/pyq"} className="hover:underline">
        {design.text.announcementText} →
      </Link>
      <button
        type="button"
        aria-label="Close announcement"
        onClick={() => setDismissed(true)}
        className="ml-2 rounded px-1.5 py-0.5 text-white/80 hover:bg-white/10 hover:text-white"
      >
        ✕
      </button>
    </div>
  );
}