"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Bookmark, CheckCircle2, XCircle, Sparkles, BookOpen, RotateCcw } from "lucide-react";
import {
  CURRENT_AFFAIRS_ENTRIES,
  type CaCategory,
  type CaPeriod,
  type CurrentAffairsEntry,
} from "@/data/currentAffairsCatalog";

const PERIODS: CaPeriod[] = ["Today", "Yesterday", "This Week", "Monthly"];

const CATEGORIES: CaCategory[] = [
  "All",
  "Odisha",
  "National",
  "Polity & Economy",
  "Science & Environment",
  "Awards & Sports",
];

const SAVED_KEY = "sarjom_ca_saved_v1";
const MISTAKES_KEY = "sarjom_ca_mistakes_v1";

function cleanCopy(text: string): string {
  return text.replace(/[\u2013\u2014-]/g, " ").replace(/\s+/g, " ").trim();
}

export default function CurrentAffairsPage() {
  const [period, setPeriod] = useState<CaPeriod>("Today");
  const [category, setCategory] = useState<CaCategory>("All");
  const [lang, setLang] = useState<"en" | "or">("en");
  const [detailMode, setDetailMode] = useState<"short" | "full">("short");
  const [viewTab, setViewTab] = useState<"feed" | "revision">("feed");
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [mistakeIds, setMistakeIds] = useState<string[]>([]);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});

  useEffect(() => {
    try {
      const rawSaved = localStorage.getItem(SAVED_KEY);
      if (rawSaved) {
        const parsed = JSON.parse(rawSaved);
        if (Array.isArray(parsed)) setSavedIds(parsed.map(String));
      }
      const rawMistakes = localStorage.getItem(MISTAKES_KEY);
      if (rawMistakes) {
        const parsed = JSON.parse(rawMistakes);
        if (Array.isArray(parsed)) setMistakeIds(parsed.map(String));
      }
    } catch {
      // Ignore storage read issues
    }
  }, []);

  function toggleSave(id: string) {
    setSavedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem(SAVED_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage write issues
      }
      return next;
    });
  }

  function handleAnswer(entry: CurrentAffairsEntry, optionIndex: number) {
    setSelectedAnswers((prev) => ({ ...prev, [entry.id]: optionIndex }));
    const isCorrect = optionIndex === entry.quiz.correctAnswer;
    setMistakeIds((prev) => {
      const next = isCorrect
        ? prev.filter((item) => item !== entry.id)
        : prev.includes(entry.id)
        ? prev
        : [...prev, entry.id];
      try {
        localStorage.setItem(MISTAKES_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage write issues
      }
      return next;
    });
  }

  function resetQuizAnswers() {
    setSelectedAnswers({});
  }

  const filteredEntries = useMemo(() => {
    return CURRENT_AFFAIRS_ENTRIES.filter((entry) => {
      if (viewTab === "revision") {
        return savedIds.includes(entry.id) || mistakeIds.includes(entry.id);
      }
      const periodMatches =
        period === "Today" ||
        period === "Monthly" ||
        (period === "Yesterday" && (entry.period === "Today" || entry.period === "Yesterday")) ||
        (period === "This Week" && entry.period !== "Monthly");
      const categoryMatches = category === "All" || entry.category === category;
      return periodMatches && categoryMatches;
    });
  }, [period, category, viewTab, savedIds, mistakeIds]);

  const answeredCount = Object.keys(selectedAnswers).length;
  const correctCount = CURRENT_AFFAIRS_ENTRIES.filter(
    (entry) => selectedAnswers[entry.id] === entry.quiz.correctAnswer
  ).length;

  return (
    <div className="min-h-screen bg-[#f4faf6] text-slate-900 dark:bg-[#09120e] dark:text-slate-100">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-emerald-900/10 bg-white p-6 shadow-xs dark:border-emerald-500/15 dark:bg-[#0e1b15] sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
                SARJOM EXAM CURRENT AFFAIRS
              </p>
              <h1 className="mt-2 font-serif text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
                {lang === "or"
                  ? "ଦୈନିକ ଓ ମାସିକ କରେଣ୍ଟ ଆଫେୟାର୍ସ ଏବଂ ତୁରନ୍ତ ରିଭିଜନ୍"
                  : "Current Affairs Built for Clear Recall and Fast Revision"}
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
                {lang === "or"
                  ? "ସଂକ୍ଷିପ୍ତ ମୁଖ୍ୟ ପଏଣ୍ଟ, ଷ୍ଟାଟିକ୍ ଲିଙ୍କ୍, ମନେ ରଖିବା ସୂତ୍ର ଏବଂ ସଙ୍ଗେ ସଙ୍ଗେ MCQ ଅଭ୍ୟାସ ସହିତ ପ୍ରସ୍ତୁତ।"
                  : "Crisp exam points, static GK anchors, memory hooks, and instant MCQs designed to stay in memory across exams."}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setLang((prev) => (prev === "en" ? "or" : "en"))}
                className="rounded-xl border border-emerald-700/25 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-900 transition hover:bg-emerald-100 dark:border-emerald-500/30 dark:bg-emerald-950/60 dark:text-emerald-200"
              >
                {lang === "en" ? "ଓଡ଼ିଆ (Odia)" : "English"}
              </button>

              <button
                type="button"
                onClick={() => setDetailMode((prev) => (prev === "short" ? "full" : "short"))}
                className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 transition hover:border-emerald-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                {detailMode === "short" ? "Show Full Context" : "Short Points Only"}
              </button>

              <button
                type="button"
                onClick={() => setViewTab((prev) => (prev === "feed" ? "revision" : "feed"))}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  viewTab === "revision"
                    ? "bg-emerald-700 text-white"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-emerald-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                }`}
              >
                Revision List ({savedIds.length + mistakeIds.length})
              </button>
            </div>
          </div>

          {viewTab === "feed" && (
            <div className="mt-6 space-y-4 border-t border-slate-100 pt-5 dark:border-emerald-500/10">
              <div className="flex flex-wrap items-center gap-2">
                {PERIODS.map((item) => {
                  const active = period === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setPeriod(item)}
                      className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                        active
                          ? "bg-emerald-800 text-white dark:bg-emerald-600"
                          : "bg-slate-100 text-slate-700 hover:bg-emerald-100 dark:bg-slate-800 dark:text-slate-300"
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {CATEGORIES.map((cat) => {
                  const active = category === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                        active
                          ? "border-emerald-700 bg-emerald-700/10 text-emerald-900 dark:border-emerald-400 dark:bg-emerald-500/15 dark:text-emerald-200"
                          : "border-slate-200 bg-white text-slate-600 hover:border-emerald-500 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div className="mt-7 grid gap-6 lg:grid-cols-[1.65fr_1fr]">
          <div className="space-y-5">
            {filteredEntries.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-[#0e1b15]">
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                  {viewTab === "revision"
                    ? "No saved items or quiz mistakes in your revision list yet."
                    : "No current affairs entries match this filter right now."}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setViewTab("feed");
                    setPeriod("Monthly");
                    setCategory("All");
                  }}
                  className="mt-4 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-bold text-white"
                >
                  Show All Available Capsules
                </button>
              </div>
            ) : (
              filteredEntries.map((entry) => {
                const isSaved = savedIds.includes(entry.id);
                const isMistake = mistakeIds.includes(entry.id);
                const titleText =
                  lang === "or" ? entry.headlineOdia : cleanCopy(entry.headline);
                const points =
                  lang === "or" ? entry.summaryPointsOdia : entry.summaryPoints.map(cleanCopy);
                const fullText =
                  lang === "or" ? entry.fullContextOdia : cleanCopy(entry.fullContext);

                return (
                  <article
                    key={entry.id}
                    className="rounded-2xl border border-emerald-900/10 bg-white p-6 shadow-xs transition hover:border-emerald-700/30 dark:border-emerald-500/15 dark:bg-[#0e1b15]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                        <span className="rounded-full bg-emerald-100 px-3 py-1 text-emerald-900 dark:bg-emerald-900/60 dark:text-emerald-200">
                          {entry.category}
                        </span>
                        <span className="text-slate-500 dark:text-slate-400">
                          {entry.dateLabel}
                        </span>
                        {isMistake && (
                          <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-900 dark:bg-amber-900/50 dark:text-amber-200">
                            Revise Quiz
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleSave(entry.id)}
                        className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                          isSaved
                            ? "border-emerald-700 bg-emerald-700 text-white"
                            : "border-slate-200 text-slate-700 hover:border-emerald-600 dark:border-slate-700 dark:text-slate-200"
                        }`}
                      >
                        <Bookmark className="h-3.5 w-3.5" />
                        <span>{isSaved ? "Saved" : "Save"}</span>
                      </button>
                    </div>

                    <h2 className="mt-3 font-serif text-xl font-bold leading-snug text-slate-950 dark:text-white">
                      {titleText}
                    </h2>

                    <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                      {points.map((pt, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-700 dark:bg-emerald-400" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>

                    {detailMode === "full" && (
                      <div className="mt-4 rounded-xl bg-slate-50 p-3.5 text-sm leading-relaxed text-slate-700 dark:bg-slate-900/80 dark:text-slate-300">
                        <div className="mb-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          <BookOpen className="h-3.5 w-3.5" />
                          <span>Detailed Context</span>
                        </div>
                        <p>{fullText}</p>
                      </div>
                    )}

                    <div className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs dark:border-emerald-500/10">
                      <div className="rounded-xl bg-emerald-50/90 px-3.5 py-2.5 font-semibold text-emerald-950 dark:bg-emerald-950/50 dark:text-emerald-200">
                        {cleanCopy(entry.staticAnchor)}
                      </div>
                      <div className="flex items-center gap-2 rounded-xl bg-amber-50/90 px-3.5 py-2.5 font-semibold text-amber-950 dark:bg-amber-950/40 dark:text-amber-200">
                        <Sparkles className="h-3.5 w-3.5 shrink-0 text-amber-700 dark:text-amber-300" />
                        <span>{cleanCopy(entry.memoryHook)}</span>
                      </div>
                    </div>
                  </article>
                );
              })
            )}
          </div>

          <aside className="space-y-5 lg:sticky lg:top-20 lg:self-start">
            <div className="rounded-2xl border border-emerald-900/10 bg-white p-5 shadow-xs dark:border-emerald-500/15 dark:bg-[#0e1b15]">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                    INSTANT RECALL QUIZ
                  </p>
                  <h3 className="mt-1 font-serif text-lg font-bold text-slate-950 dark:text-white">
                    Quick Check ({correctCount}/{answeredCount || filteredEntries.length})
                  </h3>
                </div>

                {answeredCount > 0 && (
                  <button
                    type="button"
                    onClick={resetQuizAnswers}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-600 hover:border-emerald-600 dark:border-slate-700 dark:text-slate-300"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>Reset</span>
                  </button>
                )}
              </div>

              <div className="mt-4 space-y-5">
                {filteredEntries.slice(0, 4).map((entry, idx) => {
                  const chosen = selectedAnswers[entry.id];
                  const hasAnswered = chosen !== undefined;
                  const isRight = chosen === entry.quiz.correctAnswer;

                  return (
                    <div
                      key={entry.quiz.id}
                      className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-900/60"
                    >
                      <p className="text-xs font-bold text-slate-900 dark:text-white">
                        Q{idx + 1}. {cleanCopy(entry.quiz.question)}
                      </p>

                      <div className="mt-2.5 space-y-1.5">
                        {entry.quiz.options.map((opt, optIdx) => {
                          let cls =
                            "border-slate-200 bg-white text-slate-700 hover:border-emerald-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200";
                          if (hasAnswered) {
                            if (optIdx === entry.quiz.correctAnswer) {
                              cls =
                                "border-emerald-600 bg-emerald-50 font-semibold text-emerald-950 dark:bg-emerald-950/70 dark:text-emerald-200";
                            } else if (optIdx === chosen) {
                              cls =
                                "border-rose-500 bg-rose-50 font-semibold text-rose-900 dark:bg-rose-950/60 dark:text-rose-200";
                            }
                          }

                          return (
                            <button
                              key={optIdx}
                              type="button"
                              onClick={() => handleAnswer(entry, optIdx)}
                              className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left text-xs transition ${cls}`}
                            >
                              <span>{cleanCopy(opt)}</span>
                              {hasAnswered && optIdx === entry.quiz.correctAnswer && (
                                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                              )}
                              {hasAnswered && optIdx === chosen && optIdx !== entry.quiz.correctAnswer && (
                                <XCircle className="h-3.5 w-3.5 shrink-0 text-rose-600" />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {hasAnswered && (
                        <p className="mt-2.5 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                          <strong className={isRight ? "text-emerald-700 dark:text-emerald-400" : "text-amber-700 dark:text-amber-400"}>
                            {isRight ? "Correct: " : "Key Takeaway: "}
                          </strong>
                          {cleanCopy(entry.quiz.explanation)}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs dark:border-slate-800">
                <Link
                  href="/pyq"
                  className="font-bold text-emerald-800 hover:underline dark:text-emerald-400"
                >
                  Practice Full PYQs →
                </Link>
                <Link
                  href="/mock-test"
                  className="font-bold text-slate-700 hover:underline dark:text-slate-300"
                >
                  Take Mock Test →
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
