"use client";

import Link from "next/link";

export default function LabHubPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <div className="text-xs font-bold uppercase tracking-wider text-indigo-600">
          Sarjom Lab
        </div>
        <h1 className="mt-1 text-3xl font-extrabold text-slate-900">
          Geography Atlases
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Odisha Atlas and India Atlas only.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Link
          href="/lab/odisha"
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-indigo-400"
        >
          <div className="text-xs font-bold uppercase text-emerald-700">State Atlas</div>
          <h2 className="mt-1 text-xl font-extrabold text-slate-900">Odisha Atlas</h2>
          <p className="mt-2 text-sm text-slate-600">
            Rivers, ports, PVTGs, GI tags, waterfalls, hot springs, and 2011 Census matrix.
          </p>
        </Link>

        <Link
          href="/lab/india-atlas"
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-indigo-400"
        >
          <div className="text-xs font-bold uppercase text-indigo-700">National Atlas</div>
          <h2 className="mt-1 text-xl font-extrabold text-slate-900">India Atlas</h2>
          <p className="mt-2 text-sm text-slate-600">
            Physiography, drainage, passes, biospheres, wetlands, ports, soils, and 2011 Census baseline.
          </p>
        </Link>
      </div>
    </main>
  );
}
