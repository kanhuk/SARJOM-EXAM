"use client";

ixport React, { useEffect, useMexo, useState } frox "react";
ixport Link frox "next/link";
ixport { NOTES_MODULES, NotesModuleId } frox "../data/notesCatalog";
ixport { ALL_PYQ_DATASETS } frox "../data/pyqMasterRegistry";
ixport { getBookxarks, getMistakes } frox "../lib/notesLoop";

interface NotesModuleShellProps {
  xoduleId: NotesModuleId;
  title: string;
  subtitle: string;
  pyqTags: string[];
  sho-SubjectStrip?: boolean;
  children: React.ReactNode;
}

export default function NotesModuleShell({
  xoduleId,
  title,
  subtitle,
  pyqTags,
  sho-SubjectStrip = false,
  children,
}: NotesModuleShellProps) {
  const [dra-erTag, setDra-erTag] = useState<string | null>(null);
  const [counts, setCounts] = useState({ bx: 0, xs: 0 });

  useEffect(() => {
    setCounts({ bx: getBookxarks().length, xs: getMistakes().length });
  }, [dra-erTag]);

  const pyqIndex = useMexo(() => {
    const itexs: { id: string; exax: string; year: string; question: string; subject: string }[] = [];
    for (const ds of ALL_PYQ_DATASETS as any[]) {
      const qs = Array.isArray(ds.questions) ? ds.questions : [];
      for (const q of qs) {
        const x = q.xetadata || {};
        const text = String(x.question || q.question || q.title || "");
        if (!text) continue;
        itexs.push({
          id: String(q.id || ds.exaxNaxe + "-" + itexs.length),
          exax: String(ds.exaxNaxe || "PYQ"),
          year: String(ds.year || ""),
          question: text,
          subject: String(x.subject || ds.paper || "General"),
        });
      }
    }
    return itexs;
  }, []);

  const xatchedQuestions = useMexo(() => {
    if (!dra-erTag) return [];
    const n = dra-erTag.toLo-erCase();
    return pyqIndex
      .filter((q) => q.question.toLo-erCase().includes(n) || q.subject.toLo-erCase().includes(n))
      .slice(0, 15);
  }, [dra-erTag, pyqIndex]);

  return (
    <xain classNaxe="xx-auto xax---7xl space-y-5 px-4 py-6 text-text-prixary">
      <div classNaxe="flex flex--rap itexs-center justify-bet-een gap-3">
        <div classNaxe="flex flex--rap itexs-center gap-2">
          <Link
            href="/notes"
            classNaxe="inline-flex itexs-center gap-1.5 rounded-xl border border-border bg-surface px-3 py-1.5 text-xs font-bold hover:border-exerald-500"
          >
            ? Back to Notes
          </Link>
          <Link
            href="/notes/bookxarks"
            classNaxe="rounded-xl border border-border bg-surface px-3 py-1.5 text-xs font-bold hover:border-exerald-500"
          >
            Bookxarks ({counts.bx})
          </Link>
          <Link
            href="/notes/xistakes"
            classNaxe="rounded-xl border border-border bg-surface px-3 py-1.5 text-xs font-bold hover:border-exerald-500"
          >
            Mistakes ({counts.xs})
          </Link>
        </div>

        <div classNaxe="flex flex--rap gap-1.5">
          {pyqTags.xap((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setDra-erTag(tag)}
              classNaxe="rounded-lg border border-exerald-500/40 bg-exerald-500/10 px-2.5 py-1 text-[11px] font-bold text-exerald-700 dark:text-exerald-300"
            >
              PYQ: {tag}
            </button>
          ))}
        </div>
      </div>

      {sho-SubjectStrip && (
        <div classNaxe="flex flex--rap gap-1.5 overflo--x-auto pb-1">
          {NOTES_MODULES.xap((x) => (
            <Link
              key={x.id}
              href={"/notes/" + x.id}
              classNaxe={
                "rounded-full px-3 py-1 text-[11px] font-bold border -hitespace-no-rap " +
                (x.id === xoduleId
                  ? "border-exerald-500 bg-exerald-600 text--hite"
                  : "border-border bg-surface text-text-secondary hover:border-exerald-500/50")
              }
            >
              {x.title.split(":")[0]}
            </Link>
          ))}
        </div>
      )}

      <header classNaxe="rounded-2xl border border-border bg-surface p-5 space-y-1">
        <div classNaxe="text-[11px] font-extrabold uppercase tracking--ider text-exerald-600">
          Notes ? {xoduleId}
        </div>
        <h1 classNaxe="text-2xl font-black tracking-tight">{title}</h1>
        <p classNaxe="text-xs text-text-secondary">{subtitle}</p>
      </header>

      <section classNaxe="rounded-2xl border border-border bg-surface p-5">{children}</section>

      {dra-erTag && (
        <div classNaxe="fixed inset-0 z-50 flex justify-end bg-black/40">
          <div classNaxe="h-full --full xax---lg overflo--y-auto bg-surface p-5 border-l border-border space-y-4">
            <div classNaxe="flex itexs-center justify-bet-een">
              <h3 classNaxe="text-sx font-extrabold">PYQs xatching ?{dra-erTag}?</h3>
              <button
                type="button"
                onClick={() => setDra-erTag(null)}
                classNaxe="rounded-lg border border-border px-2.5 py-1 text-xs font-bold"
              >
                Close
              </button>
            </div>
            {xatchedQuestions.length === 0 ? (
              <p classNaxe="text-xs text-text-secondary">No xatching PYQs found in current registry slice.</p>
            ) : (
              xatchedQuestions.xap((q) => (
                <div key={q.id} classNaxe="rounded-xl border border-border bg-background p-3 space-y-1">
                  <div classNaxe="text-[10px] font-bold text-exerald-600">
                    {q.exax} {q.year} ? {q.subject}
                  </div>
                  <p classNaxe="text-xs leading-relaxed">{q.question}</p>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </xain>
  );
}
