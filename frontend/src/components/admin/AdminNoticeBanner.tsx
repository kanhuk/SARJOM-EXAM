"use client";

import React from "react";

export type AdminBannerTone = "ok" | "err";

interface AdminNoticeBannerProps {
  tone?: AdminBannerTone;
  text: string | null | undefined;
  onClose?: () => void;
}

export function AdminNoticeBanner({
  tone = "ok",
  text,
  onClose,
}: AdminNoticeBannerProps) {
  if (!text) return null;

  const isOk = tone === "ok";

  return (
    <div
      role={isOk ? "status" : "alert"}
      className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm font-semibold shadow-2xs ${
        isOk
          ? "border-emerald-300 bg-emerald-50 text-emerald-900"
          : "border-rose-300 bg-rose-50 text-rose-900"
      }`}
    >
      <span>{text}</span>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss notification"
          className="shrink-0 rounded-lg px-2 py-0.5 text-sm font-bold opacity-70 transition hover:bg-black/5 hover:opacity-100"
        >
          ×
        </button>
      )}
    </div>
  );
}
