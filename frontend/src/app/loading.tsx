export default function Loading() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 animate-pulse">
      {/* Header Skeleton */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="h-3 w-24 rounded-full bg-slate-200 dark:bg-slate-800" />
          <div className="h-8 w-64 rounded-xl bg-slate-200 dark:bg-slate-800" />
        </div>
        <div className="h-9 w-36 rounded-xl bg-slate-200 dark:bg-slate-800" />
      </div>

      {/* Top Feature Cards Skeleton */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            data-admin-static-card="true"
            className="rounded-[18px] border border-border bg-surface p-5 space-y-3"
          >
            <div className="h-10 w-10 rounded-xl bg-slate-200 dark:bg-slate-800" />
            <div className="h-4 w-28 rounded bg-slate-200 dark:bg-slate-800" />
            <div className="h-3 w-full rounded bg-slate-100 dark:bg-slate-800/70" />
          </div>
        ))}
      </div>

      {/* Main Content Cards Skeleton */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            data-admin-static-card="true"
            className="rounded-[18px] border border-border bg-surface p-5 space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="h-5 w-20 rounded-full bg-slate-200 dark:bg-slate-800" />
              <div className="h-4 w-12 rounded bg-slate-100 dark:bg-slate-800/70" />
            </div>
            <div className="h-5 w-4/5 rounded bg-slate-200 dark:bg-slate-800" />
            <div className="h-3 w-2/3 rounded bg-slate-100 dark:bg-slate-800/70" />
            <div className="pt-2 flex gap-2">
              <div className="h-9 flex-1 rounded-xl bg-slate-200 dark:bg-slate-800" />
              <div className="h-9 flex-1 rounded-xl bg-slate-100 dark:bg-slate-800/70" />
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
