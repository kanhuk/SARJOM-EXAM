"use client";

import React from "react";

export const REPORT_ISSUE_TYPES = [
  "Wrong Answer Key",
  "Typo / Spelling",
  "Wrong Explanation",
  "Incomplete Question",
] as const;

interface ReportQuestionModalProps {
  open: boolean;
  exam?: string;
  subject?: string;
  questionText?: string;
  issueType: string;
  onIssueTypeChange: (issueType: string) => void;
  comment: string;
  onCommentChange: (comment: string) => void;
  onClose: () => void;
  onSubmit: () => void;
}

export default function ReportQuestionModal({
  open,
  exam,
  subject,
  questionText,
  issueType,
  onIssueTypeChange,
  comment,
  onCommentChange,
  onClose,
  onSubmit,
}: ReportQuestionModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[10001] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
              Review Desk
            </p>
            <h3 className="font-mono text-sm font-black text-slate-900 dark:text-slate-100">
              {"\u2691"} Report Question
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-2 py-1 text-xs font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {"\u2715"}
          </button>
        </div>

        <div className="mt-4 space-y-3.5">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/60">
            <p className="font-mono text-[10px] font-bold text-slate-500 dark:text-slate-400">
              {exam || "Test"} {"\u2022"} {subject || "General"}
            </p>
            <p className="mt-1 text-xs font-medium text-slate-700 line-clamp-2 dark:text-slate-200">
              {questionText || "Selected Question"}
            </p>
          </div>

          <div>
            <label className="mb-1.5 block font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Select Issue Type
            </label>
            <div className="grid grid-cols-2 gap-2">
              {REPORT_ISSUE_TYPES.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => onIssueTypeChange(type)}
                  className={`rounded-lg border px-2.5 py-2 text-left font-mono text-[11px] font-bold transition ${
                    issueType === type
                      ? "border-rose-500 bg-rose-50 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300"
                      : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1.5 block font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Comment / Details
            </label>
            <textarea
              value={comment}
              onChange={(e) => onCommentChange(e.target.value)}
              rows={3}
              placeholder="Write what looks wrong..."
              className="w-full rounded-xl border border-slate-200 bg-white p-3 text-xs text-slate-900 outline-none focus:border-rose-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-4 py-2 font-mono text-xs font-bold text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={onSubmit}
              className="rounded-xl bg-rose-600 px-4 py-2 font-mono text-xs font-bold text-white transition hover:bg-rose-700"
            >
              Submit Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
