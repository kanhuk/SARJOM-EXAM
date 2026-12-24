"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { supabase } from "@/lib/supabase";
import { resolveExamRankScope, type ExamRankScope } from "@/lib/examRankScope";

type LeaderboardRow = {
  rank: number;
  candidateName: string;
  netScore: number;
  maxMarks: number;
  accuracy: number;
  timeSeconds: number;
  isCurrentUser?: boolean;
};

type LiveRankResponse = {
  success: boolean;
  attemptNumber?: number;
  scope: ExamRankScope;
  rank: number;
  totalCandidates: number;
  percentile: number;
  leaderboard: LeaderboardRow[];
};

type Props = {
  paperId: string;
  paperTitle: string;
  exam: string;
  netScore: number;
  maxMarks: number;
  accuracy: number;
  timeSeconds: number;
};

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}m ${s}s`;
}

export default function LiveRankPanel({
  paperId,
  paperTitle,
  exam,
  netScore,
  maxMarks,
  accuracy,
  timeSeconds,
}: Props) {
  const fallbackScope = useMemo(() => resolveExamRankScope(exam), [exam]);
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<LiveRankResponse | null>(null);
  const submittedKeyRef = useRef<string>("");

  useEffect(() => {
    const attemptKey = `sarjom_rank_${paperId}_${netScore}_${timeSeconds}`;
    if (submittedKeyRef.current === attemptKey) return;
    submittedKeyRef.current = attemptKey;

    let active = true;

    async function submitAndFetchRank() {
      setLoading(true);
      try {
        let clientAttemptId = attemptKey;
        try {
          const existingId = window.sessionStorage.getItem(attemptKey);
          if (existingId) {
            clientAttemptId = existingId;
          } else {
            clientAttemptId = `${attemptKey}_${Date.now()}`;
            window.sessionStorage.setItem(attemptKey, clientAttemptId);
          }
        } catch {}

        const { data: authData } = await supabase.auth.getUser();
        const user = authData?.user;
        const rawEmailName = user?.email
          ? user.email
              .split("@")[0]
              .replace(/[._+0-9-]+/g, " ")
              .trim()
              .replace(/\b\w/g, (c) => c.toUpperCase())
          : "";
        const metaName =
          (user?.user_metadata?.full_name as string | undefined) ||
          (user?.user_metadata?.name as string | undefined) ||
          rawEmailName ||
          "Aspirant";

        const res = await fetch("/api/mock-attempts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            clientAttemptId,
            mode: "MOCK",
            paperId,
            paperTitle,
            exam,
            candidateName: metaName,
            userId: user?.id ?? null,
            netScore,
            maxMarks,
            accuracy,
            timeSeconds,
          }),
          cache: "no-store",
        });

        const json = (await res.json()) as LiveRankResponse;
        if (active && json?.success) {
          setData(json);
        }
      } catch {
        // Keep graceful fallback UI
      } finally {
        if (active) setLoading(false);
      }
    }

    void submitAndFetchRank();
    return () => {
      active = false;
    };
  }, [paperId, paperTitle, exam, netScore, maxMarks, accuracy, timeSeconds]);

  const scope = data?.scope ?? fallbackScope;
  const rank = data?.rank ?? 1;
  const totalCandidates = data?.totalCandidates ?? 1;
  const percentile = data?.percentile ?? 100;
  const leaderboard = data?.leaderboard ?? [];

  return (
    <div className="rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-50/80 via-surface to-surface p-4 sm:p-5 shadow-sm dark:from-emerald-950/35 dark:via-surface dark:to-surface">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3.5">
        <div>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-bold tracking-wider ${
              scope.level === "state"
                ? "border border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-400/40 dark:bg-amber-500/15 dark:text-amber-300"
                : "border border-sky-300 bg-sky-50 text-sky-800 dark:border-sky-400/40 dark:bg-sky-500/15 dark:text-sky-300"
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse" />
            {scope.badgeText}{data?.attemptNumber ? ` · ATTEMPT #${data.attemptNumber}` : ""}
          </span>
          <h3 className="mt-2 text-lg sm:text-xl font-extrabold text-text-primary">
            Live {scope.rankLabel} &amp; Percentile
          </h3>
          <p className="font-mono text-xs text-text-secondary">
            Real-time ranking among {exam} aspirants on SARJOM EXAM
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="rounded-xl border border-emerald-300/80 bg-emerald-50/80 px-4 py-2 text-center dark:border-emerald-400/30 dark:bg-emerald-500/10">
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
              {scope.shortRankLabel}
            </p>
            <p className="font-mono text-2xl font-black text-text-primary">
              {loading ? "..." : `#${rank}`}
              <span className="text-xs font-normal text-text-secondary"> / {totalCandidates}</span>
            </p>
          </div>

          <div className="rounded-xl border border-amber-300/80 bg-amber-50/80 px-4 py-2 text-center dark:border-amber-400/30 dark:bg-amber-500/10">
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
              Percentile
            </p>
            <p className="font-mono text-2xl font-black text-amber-700 dark:text-amber-300">
              {loading ? "..." : `${percentile}%`}
            </p>
          </div>
        </div>
      </div>

      {leaderboard.length > 0 && (
        <div className="mt-4">
          <p className="mb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-text-secondary">
            Top Performers ({scope.level === "state" ? `${scope.stateName} Merit List` : "All-India Merit List"})
          </p>
          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full text-left font-mono text-xs">
              <thead className="bg-background text-[11px] uppercase text-text-secondary dark:bg-slate-900/80 dark:text-slate-400">
                <tr>
                  <th className="px-3.5 py-2.5">Rank</th>
                  <th className="px-3.5 py-2.5">Candidate</th>
                  <th className="px-3.5 py-2.5">Score</th>
                  <th className="px-3.5 py-2.5">Accuracy</th>
                  <th className="px-3.5 py-2.5">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {leaderboard.map((row) => (
                  <tr
                    key={`${row.rank}-${row.candidateName}-${row.timeSeconds}`}
                    className={
                      row.isCurrentUser
                        ? "bg-emerald-50/90 font-bold text-emerald-900 dark:bg-emerald-500/15 dark:text-emerald-200"
                        : "bg-surface text-text-secondary dark:bg-slate-950/30 dark:text-slate-300"
                    }
                  >
                    <td className="px-3.5 py-2.5 font-black">
                      {row.rank === 1 ? "🥇 #1" : row.rank === 2 ? "🥈 #2" : row.rank === 3 ? "🥉 #3" : `#${row.rank}`}
                    </td>
                    <td className="px-3.5 py-2.5">
                      {row.candidateName}{" "}
                      {row.isCurrentUser && (
                        <span className="ml-1.5 rounded bg-emerald-500/20 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800 dark:bg-emerald-500/30 dark:text-emerald-200">
                          YOU
                        </span>
                      )}
                    </td>
                    <td className="px-3.5 py-2.5 font-bold text-text-primary">
                      {row.netScore.toFixed(2)} / {row.maxMarks}
                    </td>
                    <td className="px-3.5 py-2.5">{row.accuracy}%</td>
                    <td className="px-3.5 py-2.5 text-text-secondary">{formatDuration(row.timeSeconds)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}