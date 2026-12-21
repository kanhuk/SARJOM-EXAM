"use client";

import Link from "next/link";
import {
  Compass,
  BookOpen,
  CheckSquare,
  PlayCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  ShieldCheck,
} from "lucide-react";

const STACK_STEPS = [
  {
    step: 1,
    topPx: 88,
    zIndex: 10,
    kicker: "STAGE 01 · VERIFIED NOTIFICATIONS & ELIGIBILITY",
    title: "Explore 57+ Official Exam Blueprints",
    desc: "Verify age limits, educational qualification, negative marking rules, and category-wise previous year cut-offs for OPSC, OSSC, OSSSC, UPSC, SSC, and Banking before you start.",
    ctaLabel: "Open Exam Directory",
    ctaHref: "/exams",
    Icon: Compass,
    previewTitle: "OPSC ASO (Secretariat) · Blueprint Preview",
    previewItems: [
      { label: "Age Limit (UR / SEBC / SC-ST)", value: "21–38 Yrs (+5 Yrs Relax)" },
      { label: "Written Marking Scheme", value: "400 Marks · -0.25 Negative" },
      { label: "Last UR Qualifying Cut-Off", value: "276.5 / 400 (69.1%)" },
    ],
  },
  {
    step: 2,
    topPx: 108,
    zIndex: 20,
    kicker: "STAGE 02 · TOPIC-BY-TOPIC MASTERY",
    title: "Track Your Syllabus with Live Progress Rings",
    desc: "Break down massive syllabi into paper-wise units. Tick off completed topics with auto-saved browser progress and see your exact completion ring fill up in real time.",
    ctaLabel: "Explore Interactive Syllabi",
    ctaHref: "/syllabus",
    Icon: BookOpen,
    previewTitle: "OPSC OCS Prelims · Unit Tracker Preview",
    previewItems: [
      { label: "History of India & Odisha Heritage", value: "Completed ✓" },
      { label: "Indian Polity & Panchayati Raj", value: "Completed ✓" },
      { label: "Economy, Budget & Social Sector", value: "In Progress · 68%" },
    ],
  },
  {
    step: 3,
    topPx: 128,
    zIndex: 30,
    kicker: "STAGE 03 · AUTHENTIC SHIFT PAPERS",
    title: "Practice 10,000+ Shift-Wise Verified PYQs",
    desc: "Solve actual questions asked in previous Odisha State and Central recruitment shifts with instant answer verification, detailed explanations, and zero clutter.",
    ctaLabel: "Practice Shift PYQs",
    ctaHref: "/pyq",
    Icon: CheckSquare,
    previewTitle: "Odisha Police SI · Verified PYQ Preview",
    previewItems: [
      { label: "Question Bank Coverage", value: "2018 – 2025 Shift Papers" },
      { label: "Instant Answer & Explanation", value: "1-Click Reveal Mode" },
      { label: "Subject Filter", value: "Odisha GK · Polity · Reasoning" },
    ],
  },
  {
    step: 4,
    topPx: 148,
    zIndex: 40,
    kicker: "STAGE 04 · REAL CBT INTERFACE & CALCULATORS",
    title: "Attempt Timed CBT Mocks & Cut-Off Tools",
    desc: "Simulate real exam pressure with countdown timers, negative marking accuracy analytics, age eligibility checks, and revision pace planners.",
    ctaLabel: "Launch CBT Mock & Tools",
    ctaHref: "/mock-test",
    Icon: PlayCircle,
    previewTitle: "Live Mock & Student Utilities Preview",
    previewItems: [
      { label: "Net Score & Accuracy Simulator", value: "+1 / -0.25 & +2 / -0.66" },
      { label: "Age & Qualifying Marks Checker", value: "OTET · CTET · OPSC · SSC" },
      { label: "Revision Pace Countdown", value: "Auto Weekly Unit Target" },
    ],
  },
];

export function StickyPrepStack() {
  return (
    <section aria-labelledby="stack-toolkit-heading" className="mt-10">
      <div className="sarjom-section-meta mx-auto max-w-3xl text-center">
        <span className="sarjom-kicker-sm">HOW TO PREPARE · 4-STEP SYSTEM</span>
        <h2 id="stack-toolkit-heading">Your Complete Preparation Toolkit</h2>
        <p className="mt-2 text-sm leading-relaxed text-text-secondary">
          Scroll through each stage—check official eligibility, tick off your syllabus topic by topic, solve real shift PYQs, and benchmark your score in timed CBT mocks.
        </p>
      </div>

      <div className="relative mt-8 flex flex-col gap-10 pb-8">
        {STACK_STEPS.map(
          ({ step, topPx, zIndex, kicker, title, desc, ctaLabel, ctaHref, Icon, previewTitle, previewItems }) => (
            <article
              key={step}
              style={{ top: `${topPx}px`, zIndex }}
              className="sticky rounded-3xl border border-[#c5dfcc] bg-surface p-6 shadow-[0_-10px_30px_-15px_rgba(15,23,42,0.14),0_12px_32px_-12px_rgba(23,107,60,0.12)] transition-shadow duration-300 dark:border-emerald-900/70 dark:bg-[#0d1c16] sm:p-8"
            >
              <div className="grid items-center gap-6 lg:grid-cols-12">
                {/* Left Narrative Column */}
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#176b3c] text-sm font-black text-white shadow-xs">
                      {step}
                    </span>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#176b3c] dark:text-emerald-400">
                      {kicker}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-black tracking-tight text-slate-900 dark:text-white sm:text-2xl">
                    {title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {desc}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <Link
                      href={ctaHref}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#176b3c] px-4 py-2.5 text-xs font-extrabold text-white shadow-xs transition-transform hover:-translate-y-0.5 hover:bg-[#125630]"
                    >
                      <Icon className="h-4 w-4" />
                      <span>{ctaLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>

                {/* Right Live Mini-UI Preview Box */}
                <div className="rounded-2xl border border-[#d6e8da] bg-[#f6fbf7] p-4 dark:border-emerald-900/50 dark:bg-[#08130e] sm:p-5 lg:col-span-5">
                  <div className="flex items-center justify-between border-b border-slate-200/70 pb-2.5 dark:border-slate-800">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-800 dark:text-slate-200">
                      <ShieldCheck className="h-4 w-4 text-[#176b3c] dark:text-emerald-400" />
                      {previewTitle}
                    </span>
                    <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[10px] font-extrabold text-[#176b3c] dark:bg-emerald-950 dark:text-emerald-300">
                      LIVE
                    </span>
                  </div>

                  <div className="mt-3 space-y-2.5">
                    {previewItems.map((row) => (
                      <div
                        key={row.label}
                        className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/70 bg-surface px-3 py-2 text-xs dark:border-slate-800 dark:bg-[#0d1c16]"
                      >
                        <span className="font-semibold text-slate-600 dark:text-slate-400">
                          {row.label}
                        </span>
                        <span className="inline-flex items-center gap-1 font-extrabold text-[#176b3c] dark:text-emerald-400">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                          {row.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 flex items-center justify-between text-[11px] font-semibold text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" /> Updated for 2026 Cycle
                    </span>
                    <span>SARJOM Verified</span>
                  </div>
                </div>
              </div>
            </article>
          )
        )}
      </div>
    </section>
  );
}
