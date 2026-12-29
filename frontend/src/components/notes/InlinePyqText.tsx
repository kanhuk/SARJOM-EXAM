"use client";

import React from "react";
import Link from "next/link";
import { buildPyqDeepLink, parseInlinePyqTokens } from "@/lib/notes-pyq";

export function InlinePyqText({ text }: { text: string }) {
  const parts = parseInlinePyqTokens(text);
  return (
    <>
      {parts.map((part, idx) => {
        if (part.type === "text") {
          return <React.Fragment key={idx}>{part.value}</React.Fragment>;
        }
        return (
          <Link
            key={`${part.pyqId}-${idx}`}
            href={buildPyqDeepLink(part.pyqId)}
            className="ml-1.5 inline-flex items-center gap-1 rounded-full border border-[#176b3c]/35 bg-[#f2f9f4] px-2 py-0.5 align-baseline text-[11px] font-bold text-[#176b3c] transition hover:border-[#176b3c] hover:bg-[#176b3c] hover:text-white"
            title="Open matching PYQ"
          >
            <img
              src="/logo-rounded.png"
              alt=""
              width={14}
              height={14}
              className="h-3.5 w-3.5 shrink-0 rounded-sm object-contain"
             decoding="async" loading="lazy"/>
            <span>{part.label}</span>
            <span aria-hidden="true">→</span>
          </Link>
        );
      })}
    </>
  );
}