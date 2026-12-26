"use client";

import React from "react";

export default function AdminLoading() {
  return (
    <div className="min-h-[70vh] w-full bg-[#f7faf8] text-[#193326]">
      {/* Top hairline progress bar */}
      <div className="sticky top-0 z-40 h-0.5 w-full overflow-hidden bg-[#dce8dd]">
        <div className="h-full w-1/3 animate-pulse rounded-full bg-[#176b3c]" />
      </div>

      <div className="mx-auto max-w-[1600px] space-y-5 px-4 py-6 sm:px-6">
        {/* Compact top bar skeleton */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-28 animate-pulse rounded-lg bg-[#e3eee7]" />
            <div className="h-8 w-24 animate-pulse rounded-lg bg-[#edf4ef]" />
          </div>
          <div className="flex items-center gap-2">
            <div className="h-8 w-36 animate-pulse rounded-lg bg-[#edf4ef]" />
            <div className="h-8 w-20 animate-pulse rounded-lg bg-[#e3eee7]" />
          </div>
        </div>

        {/* Studio header shimmer */}
        <div className="space-y-2 py-2 text-center">
          <div className="mx-auto h-7 w-64 animate-pulse rounded-lg bg-[#dde9e2]" />
          <div className="mx-auto h-4 w-80 animate-pulse rounded-md bg-[#ebf2ed]" />
          <div className="mt-3 flex justify-center gap-2">
            <div className="h-9 w-36 animate-pulse rounded-lg bg-[#176b3c]/15" />
            <div className="h-9 w-28 animate-pulse rounded-lg bg-[#e8f0eb]" />
            <div className="h-9 w-32 animate-pulse rounded-lg bg-[#e8f0eb]" />
          </div>
        </div>

        {/* 2-card workspace shimmer matching PYQ Studio */}
        <div className="rounded-2xl border border-[#dce8dd] bg-white p-5 sm:p-6">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.25fr_1fr]">
            <div className="space-y-3 rounded-2xl border border-[#e2ece6] bg-[#f7fbf8] p-4">
              <div className="h-4 w-36 animate-pulse rounded bg-[#dce8e1]" />
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                <div className="h-8 animate-pulse rounded-lg bg-white" />
                <div className="h-8 animate-pulse rounded-lg bg-white" />
                <div className="h-8 animate-pulse rounded-lg bg-white" />
                <div className="h-8 animate-pulse rounded-lg bg-white" />
              </div>
              <div className="h-44 animate-pulse rounded-xl bg-white" />
            </div>

            <div className="space-y-3 rounded-2xl border border-[#e2ece6] bg-white p-4">
              <div className="h-4 w-44 animate-pulse rounded bg-[#dce8e1]" />
              <div className="h-28 animate-pulse rounded-xl border border-dashed border-[#cfe0d5] bg-[#f9fcfa]" />
              <div className="h-16 animate-pulse rounded-xl bg-[#f3f8f5]" />
              <div className="ml-auto h-9 w-36 animate-pulse rounded-lg bg-[#dce8e1]" />
            </div>
          </div>

          <div className="mt-5 space-y-3 rounded-2xl border border-[#e2ece6] bg-[#f9fcfa] p-4">
            <div className="h-4 w-48 animate-pulse rounded bg-[#dce8e1]" />
            <div className="h-36 animate-pulse rounded-xl bg-white" />
          </div>
        </div>
      </div>
    </div>
  );
}
