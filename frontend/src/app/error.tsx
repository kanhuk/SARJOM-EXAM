"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("SARJOM Route Error:", error);
  }, [error]);

  return (
    <main className="mx-auto flex min-h-[60vh] w-full max-w-xl flex-col items-center justify-center px-4 py-12 text-center">
      <div
        data-admin-static-card="true"
        className="w-full rounded-[18px] border border-border bg-surface p-8 space-y-4"
      >
        <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-100 text-xl text-rose-700 dark:bg-rose-500/20 dark:text-rose-300">
          !
        </div>
        <h2 className="text-xl font-black text-text-primary">
          Something went wrong
        </h2>
        <p className="text-sm text-text-secondary">
          This page hit a temporary snag. You can retry loading it or return to the homepage.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => reset()}
            className="rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white transition-colors duration-200 hover:bg-emerald-700 dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="rounded-xl border border-border bg-background px-5 py-2.5 text-xs font-bold text-text-primary transition-colors duration-200 hover:border-emerald-500"
          >
            Go Home
          </Link>
        </div>
      </div>
    </main>
  );
}
