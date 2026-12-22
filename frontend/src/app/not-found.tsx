import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-[72vh] flex items-center justify-center px-4 py-20">
      <div className="w-full max-w-lg rounded-[20px] border border-[var(--border)] bg-[var(--surface)] p-10 text-center shadow-[0_8px_30px_-12px_rgba(15,36,26,0.08)]">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-[var(--primary-dark)] dark:border-emerald-800/60 dark:bg-emerald-950/40 dark:text-emerald-400">
          Error 404
        </span>

        <h1 className="mt-5 text-3xl font-bold tracking-tight text-[var(--text-primary)]">
          Page not found
        </h1>

        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-[var(--text-secondary)]">
          The page you are looking for may have been moved, renamed, or is temporarily unavailable.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="btn-primary-soft inline-flex items-center justify-center px-6 py-2.5 text-sm font-semibold"
          >
            Back to Home
          </Link>
          <Link
            href="/exams"
            className="btn-outline-soft inline-flex items-center justify-center px-6 py-2.5 text-sm font-semibold"
          >
            Explore Exams
          </Link>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-[var(--border)] pt-5 text-xs font-medium text-[var(--text-secondary)]">
          <Link href="/pyq" className="transition-colors hover:text-[var(--primary)]">
            PYQs
          </Link>
          <Link href="/mock-test" className="transition-colors hover:text-[var(--primary)]">
            Mock Tests
          </Link>
          <Link href="/syllabus" className="transition-colors hover:text-[var(--primary)]">
            Syllabus
          </Link>
          <Link href="/updates" className="transition-colors hover:text-[var(--primary)]">
            Updates
          </Link>
        </div>
      </div>
    </main>
  );
}
