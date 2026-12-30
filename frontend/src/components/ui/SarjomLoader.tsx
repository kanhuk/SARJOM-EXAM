"use client";

import React, { useEffect, useState } from "react";

interface SarjomLoaderProps {
  subtitle?: string;
  headline?: string;
  delayMs?: number;
  fullScreen?: boolean;
}

export function SarjomLoader({
  subtitle = "Thanks for using Sarjom Exam",
  headline = "Let us prepare it for you",
  delayMs = 150,
  fullScreen = true,
}: SarjomLoaderProps) {
  const [visible, setVisible] = useState(delayMs === 0);

  useEffect(() => {
    if (delayMs === 0) return;
    const t = setTimeout(() => setVisible(true), delayMs);
    return () => clearTimeout(t);
  }, [delayMs]);

  if (!visible) return null;

  return (
    <div
      className={
        fullScreen
          ? "fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#06110b] px-6 text-center"
          : "relative flex min-h-[320px] w-full flex-col items-center justify-center overflow-hidden rounded-2xl bg-[#06110b] px-6 py-12 text-center"
      }
      role="status"
      aria-live="polite"
    >
      {/* Ambient Sarjom Emerald Radial Glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 50% at 50% 42%, rgba(23, 107, 60, 0.42) 0%, rgba(16, 62, 36, 0.22) 45%, rgba(6, 17, 11, 0.98) 82%)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center">
        {/* Glowing Sarjom Brand Emblem */}
        <div className="relative mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-400/25 bg-[#0e2a1b]/90 shadow-[0_0_45px_rgba(34,197,94,0.35)]">
          <img src="/brand-logo.png" alt="Sarjom Exam" className="h-12 w-12 object-contain drop-shadow-[0_0_14px_rgba(52,211,153,0.65)]" />
          <span className="pointer-events-none absolute inset-0 animate-ping rounded-2xl border border-emerald-400/20 [animation-duration:2.4s]" />
        </div>

        {/* Subtitle */}
        <p className="text-xs font-medium tracking-wide text-slate-300/80 sm:text-sm">
          {subtitle}
        </p>

        {/* Main Headline */}
        <h2 className="mt-2 text-lg font-bold tracking-tight text-emerald-400 sm:text-2xl">
          {headline}
        </h2>

        {/* 3 Animated Dots */}
        <div className="mt-5 flex items-center gap-2">
          <span className="h-2 w-2 animate-bounce rounded-full bg-emerald-400/90 [animation-delay:-0.3s]" />
          <span className="h-2 w-2 animate-bounce rounded-full bg-emerald-400/70 [animation-delay:-0.15s]" />
          <span className="h-2 w-2 animate-bounce rounded-full bg-emerald-400/50" />
        </div>
      </div>
    </div>
  );
}

