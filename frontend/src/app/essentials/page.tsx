import Link from "next/link";

const MODULES = [
  {
    title: "India Atlas (2D)",
    badge: "Live",
    href: "/essentials/india-atlas",
    description:
      "Interactive clickable map for states, rivers, national parks, and mountain passes with crisp exam notes and direct PYQ links.",
    active: true,
  },
  {
    title: "World Atlas",
    badge: "Phase 2",
    href: "#",
    description: "Straits, seas, choke points, deserts, and places in news mapped for Prelims.",
    active: false,
  },
  {
    title: "History Timelines",
    badge: "Phase 2",
    href: "#",
    description: "Ancient, Medieval, and Modern India (1498–1950) year-by-year cause-and-effect cards.",
    active: false,
  },
  {
    title: "Environment & COP Matrix",
    badge: "Phase 2",
    href: "#",
    description: "Summits, Ramsar sites, conventions, and treaties from 1945 to COP31 in one view.",
    active: false,
  },
];

export default function EssentialsHubPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
            Sarjom Essentials
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
            Visual Maps & Quick Revision
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Lightweight, fast-loading visual modules linked directly to your PYQ bank. Click any pin, revise key facts, and practise matching questions instantly.
          </p>
        </div>
        <Link
          href="/pyq"
          className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          ← Back to PYQs
        </Link>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {MODULES.map((m) => (
          <div
            key={m.title}
            className={`flex flex-col justify-between rounded-2xl border p-6 transition ${
              m.active
                ? "border-indigo-200 bg-white shadow-sm hover:border-indigo-400 hover:shadow-md"
                : "border-slate-200 bg-slate-50/70 opacity-80"
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-lg font-semibold text-slate-900">{m.title}</h2>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    m.active
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-slate-200 text-slate-600"
                  }`}
                >
                  {m.badge}
                </span>
              </div>
              <p className="mt-2 text-sm text-slate-600">{m.description}</p>
            </div>

            <div className="mt-5">
              {m.active ? (
                <Link
                  href={m.href}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
                >
                  Open {m.title} →
                </Link>
              ) : (
                <span className="text-xs font-medium text-slate-400">Coming soon</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}