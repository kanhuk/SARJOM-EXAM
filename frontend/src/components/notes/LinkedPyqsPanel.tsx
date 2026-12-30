"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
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
  practiceHref,
  practiceLabel,
}: {
  subject: string;
  topic: string;
  subtopic?: string;
  practiceHref?: string;
  practiceLabel?: string;
}) {
  const [data, setData] = useState<LinkedPyqResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});

  useEffect(() => {
    let active = true;
    setLoading(true);
    setExpanded(false);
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

  if (loading || !data || !data.success || data.totalCount === 0 || data.questions.length === 0) {
    return null;
  }

  const breakdownEntries = Object.entries(data.examBreakdown || {})
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4);

  const matchLabel =
    data.matchLevel === "subtopic"
      ? "Sub-topic match"
      : data.matchLevel === "topic"
        ? "Topic PYQs"
        : subject;

  const pyqsHref = `/pyqs?subject=${encodeURIComponent(subject)}`;

  return (
      <div className="rounded-2xl border border-slate-200/80 bg-white px-4 py-3.5 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-900">
              <span className="h-2 w-2 rounded-full bg-[#176b3c]" />
              {data.totalCount} PYQs
            </span>
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
              {matchLabel}
            </span>
            {practiceHref && practiceLabel && (
              <Link
                href={practiceHref}
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 transition hover:text-[#176b3c]"
              >
                <span>{practiceLabel}</span>
                <ExternalLink className="h-3 w-3" />
              </Link>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#176b3c] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-[#135831]"
            >
              {expanded ? "Hide" : `Solve (${data.questions.length})`}
              {expanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
            </button>

            <Link
              href={pyqsHref}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-[#176b3c]/40 hover:text-[#176b3c]"
            >
              CBT
              <ExternalLink className="h-3 w-3" />
            </Link>
          </div>
        </div>

      {expanded && (
        <div className="mt-3 space-y-3">
          {breakdownEntries.length > 0 && (
            <div className="flex flex-wrap gap-1.5 text-[11px] text-slate-500">
              {breakdownEntries.map(([exam, count]) => (
                <span key={exam} className="rounded bg-slate-100/80 px-2 py-0.5">
                  {exam} {count}
                </span>
              ))}
            </div>
          )}

          {data.questions.map((q, idx) => {
            const chosen = selectedAnswers[q.id];
            const answered = typeof chosen === "number";
            const isCorrect = answered && chosen === q.answerIndex;

            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200/90 bg-slate-50/40 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
                  <span>
                    Q{idx + 1} · {q.examName} {q.year}
                    {q.paper ? ` · ${q.paper}` : ""}
                  </span>
                  {q.subtopic && <span>{q.subtopic}</span>}
                </div>

                <p className="mt-1.5 text-sm font-medium leading-relaxed text-slate-900">
                  {q.question}
                </p>

                <div className="mt-2.5 grid gap-1.5 sm:grid-cols-2">
                  {q.options.map((opt, oi) => {
                    const isPicked = chosen === oi;
                    const isRightOpt = oi === q.answerIndex;
                    let cls =
                      "border-slate-200/90 bg-white text-slate-700 hover:border-slate-300";
                    if (answered) {
                      if (isRightOpt) {
                        cls = "border-emerald-500/60 bg-emerald-50/70 text-emerald-950 font-medium";
                      } else if (isPicked && !isRightOpt) {
                        cls = "border-rose-300 bg-rose-50/70 text-rose-900";
                      } else {
                        cls = "border-slate-100 bg-white/60 text-slate-400";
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
                        <span className="font-semibold">{String.fromCharCode(65 + oi)}.</span>
                        <span className="flex-1">{opt}</span>
                        {answered && isRightOpt && (
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                        )}
                        {answered && isPicked && !isRightOpt && (
                          <XCircle className="h-3.5 w-3.5 shrink-0 text-rose-500" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {answered && (
                  <div className="mt-2.5 border-l-2 border-slate-300 pl-3 text-xs leading-relaxed text-slate-600">
                    <span className="font-semibold text-slate-900">
                      {isCorrect ? "Correct. " : `Ans ${String.fromCharCode(65 + q.answerIndex)}. `}
                    </span>
                    {q.explanation || "Explanation not available yet."}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}