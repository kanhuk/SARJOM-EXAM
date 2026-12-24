export interface MistakeReviewRecord { questionId: string; subject?: string; topic?: string; reps?: number; easeFactor?: number; intervalDays?: number; nextReviewAt?: number; lastResult?: "correct" | "wrong" | "skipped"; avgSec?: number; updatedAt?: number; }
export function scheduleNextReview(rec: MistakeReviewRecord, grade: "again" | "hard" | "good" | "easy"): MistakeReviewRecord {
  const now = Date.now(); const prevReps = rec.reps ?? 0; const prevEase = rec.easeFactor ?? 2.5;
  let reps = prevReps; let intervalDays = rec.intervalDays ?? 1; let easeFactor = prevEase;
  if (grade === "again") { reps = 0; intervalDays = 1; easeFactor = Math.max(1.3, prevEase - 0.2); }
  else if (grade === "hard") { reps = Math.max(1, prevReps + 1); intervalDays = prevReps === 0 ? 1 : Math.max(2, Math.round(intervalDays * 1.2)); easeFactor = Math.max(1.3, prevEase - 0.15); }
  else if (grade === "good") { reps = prevReps + 1; intervalDays = reps === 1 ? 1 : reps === 2 ? 6 : Math.round(intervalDays * prevEase); }
  else { reps = prevReps + 1; intervalDays = Math.max(4, Math.round((intervalDays || 3) * prevEase * 1.3)); easeFactor = prevEase + 0.1; }
  return { ...rec, reps, easeFactor, intervalDays, nextReviewAt: now + intervalDays * 86400000, updatedAt: now };
}
export function computeTopicHeatmapScore(stats: { total: number; wrong: number; avgSec?: number; lastAttemptAt?: number }): number {
  if (!stats.total) return 0; const wrongRate = stats.wrong / stats.total;
  const pacePenalty = Math.min(1, Math.max(0, ((stats.avgSec ?? 60) - 45) / 90));
  const daysSince = stats.lastAttemptAt ? (Date.now() - stats.lastAttemptAt) / 86400000 : 7;
  const staleness = Math.min(1, Math.max(0, daysSince / 14));
  return Math.round((wrongRate * 0.55 + pacePenalty * 0.2 + staleness * 0.25) * 100);
}