"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Flame,
  HelpCircle,
  XCircle,
} from "lucide-react";

type LinkedPyq = {
  id: string;
  examName: string;
  year: string;
  paper: string;
  subject: string;
  topic: string;
  subtopic: string;
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
};

type LinkedPyqResponse = {
  success: boolean;
  matchLevel?: "subtopic" | "topic" | "subject" | "none";
  totalCount: number;
  examBreakdown?: Record<string, number>;
  questions: LinkedPyq[];
};

export function LinkedPyqsPanel({
  subject,
  topic,
  subtopic,
}: {
  subject: string;
  topic: string;
  subtopic?: string;
}) {
  const [data, setData] = useState<LinkedPyqResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});

  useEffect(() => {
    let active = true;
    setLoading(true);
    setSelectedAnswers({});
    const params = new URLSearchParams({
      subject: subject || "",
      topic: topic || "",
      subtopic: subtopic || "",
      limit: "6",
    });

    void fetch(`/api/notes/linked-pyqs?${params.toString()}`, { cache: "no-store" })
      .then((res) => res.json())
      .then((json: LinkedPyqResponse) => {
        if (!active) return;
        setData(json && json.success ? json : { success: false, totalCount: 0, questions: [] });
      })
      .catch(() => {
        if (!active) return;
        setData({ success: false, totalCount: 0, questions: [] });
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [subject, topic, subtopic]);

  if (loading) {
    return (
      <div className="h-14 animate-pulse rounded-2xl border border-[#dce8dd] bg-[#f7fbf8]" />
    );
  }

  if (!data || !data.success || data.totalCount === 0 || data.questions.length === 0) {
    return null;
  }

  const breakdownEntries = Object.entries(data.examBreakdown || {})
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4);

  const matchLabel =
    data.matchLevel === "subtopic"
      ? "Exact sub-topic match"
      : data.matchLevel === "topic"
        ? "Topic-level PYQs"
        : `${subject} PYQs`;

  const pyqsHref = `/pyqs?subject=${encodeURIComponent(subject)}`;

  return (
    <section className="rounded-2xl border border-[#cce0d0] bg-gradient-to-br from-[#f2f9f4] via-white to-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#176b3c] px-2.5 py-0.5 text-[11px] font-extrabold text-white">
              <Flame className="h-3.5 w-3.5" />
              {data.totalCount} Real PYQs
            </span>
            <span className="text-xs font-bold text-slate-600">{matchLabel}</span>
          </div>
          {breakdownEntries.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold text-slate-600">
              {breakdownEntries.map(([exam, count]) => (
                <span
                  key={exam}
                  className="rounded-md border border-[#dce8dd] bg-white px-2 py-0.5"
                >
                  {exam}: {count}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="inline-flex items-center gap-1 rounded-xl border border-[#176b3c]/35 bg-white px-3.5 py-2 text-xs font-extrabold text-[#176b3c] transition hover:bg-[#edf7f0]"
          >
            <HelpCircle className="h-3.5 w-3.5" />
            {expanded ? "Hide PYQs" : `Preview & Solve (${data.questions.length})`}
            {expanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>

          <Link
            href={pyqsHref}
            className="inline-flex items-center gap-1 rounded-xl bg-[#176b3c] px-3.5 py-2 text-xs font-extrabold text-white transition hover:bg-[#125530]"
          >
            Practice All
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {expanded && (
        <div className="mt-4 space-y-3 border-t border-[#dce8dd] pt-4">
          {data.questions.map((q, idx) => {
            const chosen = selectedAnswers[q.id];
            const answered = typeof chosen === "number";
            const isCorrect = answered && chosen === q.answerIndex;

            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold text-slate-500">
                  <span>
                    Q{idx + 1}. {q.examName} {q.year}
                    {q.paper ? ` • ${q.paper}` : ""}
                  </span>
                  {q.subtopic && (
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                      {q.subtopic}
                    </span>
                  )}
                </div>

                <p className="mt-2 text-sm font-semibold leading-relaxed text-slate-900">
                  {q.question}
                </p>

                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {q.options.map((opt, oi) => {
                    const isPicked = chosen === oi;
                    const isRightOpt = oi === q.answerIndex;
                    let cls =
                      "border-slate-200 bg-slate-50/70 text-slate-800 hover:border-[#176b3c]/50 hover:bg-[#f7fbf8]";
                    if (answered) {
                      if (isRightOpt) {
                        cls = "border-emerald-400 bg-emerald-50 text-emerald-950 font-bold";
                      } else if (isPicked && !isRightOpt) {
                        cls = "border-rose-300 bg-rose-50 text-rose-900";
                      } else {
                        cls = "border-slate-100 bg-slate-50/40 text-slate-400";
                      }
                    }

                    return (
                      <button
                        key={oi}
                        type="button"
                        disabled={answered}
                        onClick={() =>
                          setSelectedAnswers((prev) => ({ ...prev, [q.id]: oi }))
                        }
                        className={`flex items-start gap-2 rounded-lg border px-3 py-2 text-left text-xs transition ${cls}`}
                      >
                        <span className="font-extrabold">
                          {String.fromCharCode(65 + oi)}.
                        </span>
                        <span className="flex-1">{opt}</span>
                        {answered && isRightOpt && (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                        )}
                        {answered && isPicked && !isRightOpt && (
                          <XCircle className="h-4 w-4 shrink-0 text-rose-500" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {answered && (
                  <div
                    className={`mt-3 rounded-lg border px-3 py-2 text-xs leading-relaxed ${
                      isCorrect
                        ? "border-emerald-200 bg-emerald-50/80 text-emerald-950"
                        : "border-amber-200 bg-amber-50/90 text-amber-950"
                    }`}
                  >
                    <span className="font-extrabold">
                      {isCorrect ? "Correct! " : `Answer: ${String.fromCharCode(65 + q.answerIndex)}. `}
                    </span>
                    {q.explanation || "Explanation not available for this question yet."}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}