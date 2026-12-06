"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  TrendingUp,
  CheckCircle2,
  AlertTriangle,
  ArrowUpRight,
  Sparkles,
  Calculator,
} from "lucide-react";

interface CutoffBenchmark {
  id: string;
  label: string;
  maxMarks: number;
  urCutoff: number;
  sebcCutoff: number;
  scCutoff: number;
  stCutoff: number;
  syllabusSlug: string;
}

const CUTOFF_BENCHMARKS: CutoffBenchmark[] = [
  {
    id: "opsc-aso",
    label: "OPSC ASO (Written — 400 Marks)",
    maxMarks: 400,
    urCutoff: 276.5,
    sebcCutoff: 268.0,
    scCutoff: 238.5,
    stCutoff: 198.0,
    syllabusSlug: "opsc-aso",
  },
  {
    id: "ossc-cgl",
    label: "OSSC CGL Prelims (150 Marks)",
    maxMarks: 150,
    urCutoff: 96.25,
    sebcCutoff: 92.5,
    scCutoff: 81.0,
    stCutoff: 71.5,
    syllabusSlug: "ossc-cgl",
  },
  {
    id: "odisha-police-si",
    label: "Odisha Police SI (Paper I & II — 300 Marks)",
    maxMarks: 300,
    urCutoff: 194.0,
    sebcCutoff: 185.0,
    scCutoff: 162.0,
    stCutoff: 148.0,
    syllabusSlug: "odisha-police-si",
  },
  {
    id: "opsc-ocs",
    label: "OPSC OCS Prelims GS-I (200 Marks)",
    maxMarks: 200,
    urCutoff: 98.5,
    sebcCutoff: 94.0,
    scCutoff: 82.5,
    stCutoff: 72.0,
    syllabusSlug: "opsc-ocs",
  },
  {
    id: "upsc-cse",
    label: "UPSC CSE Prelims GS-I (200 Marks)",
    maxMarks: 200,
    urCutoff: 88.0,
    sebcCutoff: 84.5,
    scCutoff: 74.0,
    stCutoff: 69.5,
    syllabusSlug: "upsc-cse",
  },
  {
    id: "ssc-cgl",
    label: "SSC CGL Tier-I (200 Marks)",
    maxMarks: 200,
    urCutoff: 146.5,
    sebcCutoff: 138.0,
    scCutoff: 121.0,
    stCutoff: 112.5,
    syllabusSlug: "ssc-cgl",
  },
];

function AnimatedStatCounter({
  target,
  suffix = "+",
  label,
  sublabel,
}: {
  target: number;
  suffix?: string;
  label: string;
  sublabel: string;
}) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLDivElement | null>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !startedRef.current) {
          startedRef.current = true;
          const duration = 1100;
          const start = performance.now();
          const tick = (now: number) => {
            const progress = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(Math.round(eased * target));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div
      ref={ref}
      className="rounded-2xl border border-[#d6e8da] bg-[#f7fcf8] p-4 text-center transition-transform duration-200 hover:-translate-y-0.5 dark:border-emerald-900/40 dark:bg-[#091510]"
    >
      <div className="text-2xl font-black tracking-tight text-[#176b3c] dark:text-emerald-400 sm:text-3xl">
        {value.toLocaleString("en-IN")}
        {suffix}
      </div>
      <div className="mt-1 text-xs font-extrabold text-text-primary dark:text-white">{label}</div>
      <div className="mt-0.5 text-[11px] font-medium text-slate-500">{sublabel}</div>
    </div>
  );
}

export function HomepageLiveSandbox() {
  const [examIdx, setExamIdx] = useState(0);
  const [category, setCategory] = useState<"UR" | "SEBC" | "SC" | "ST">("UR");
  const [expectedScore, setExpectedScore] = useState(282);

  const prediction = useMemo(() => {
    const bench = CUTOFF_BENCHMARKS[examIdx] || CUTOFF_BENCHMARKS[0];
    const cutoff =
      category === "UR"
        ? bench.urCutoff
        : category === "SEBC"
          ? bench.sebcCutoff
          : category === "SC"
            ? bench.scCutoff
            : bench.stCutoff;
    const safeScore = Math.max(0, Math.min(bench.maxMarks, expectedScore));
    const margin = safeScore - cutoff;

    let probability = 50;
    if (margin >= 15) probability = 96;
    else if (margin >= 5) probability = 86;
    else if (margin >= 0) probability = 72;
    else if (margin >= -8) probability = 44;
    else probability = 18;

    const status =
      margin >= 5
        ? ("safe" as const)
        : margin >= -5
          ? ("borderline" as const)
          : ("boost" as const);

    return { bench, cutoff, safeScore, margin, probability, status };
  }, [examIdx, category, expectedScore]);

  return (
    <section aria-label="Interactive Cutoff Predictor and Platform Metrics" className="mt-10">
      <div className="rounded-3xl border border-[#d6e8da] bg-surface p-6 shadow-xs dark:border-emerald-900/50 dark:bg-[#0d1c16] sm:p-8">
        {/* Animated Trust Counters */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <AnimatedStatCounter target={57} label="Exam Blueprints" sublabel="Odisha & Central Govt" />
          <AnimatedStatCounter target={10000} label="Verified PYQs" sublabel="Shift-Wise Question Bank" />
          <AnimatedStatCounter target={120} label="CBT Mock Sets" sublabel="Real Exam Interface" />
          <AnimatedStatCounter target={12} suffix="" label="Prep Utilities" sublabel="Photo, OMR, Typing & Calculators" />
        </div>

        {/* 30-Second Live Cutoff & Qualifying Probability Sandbox */}
        <div className="mt-7 border-t border-slate-100 pt-7 dark:border-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#176b3c] dark:text-emerald-400">
                <Sparkles className="h-3.5 w-3.5" /> CUTOFF &amp; SCORE BENCHMARK
              </span>
              <h2 className="mt-1 text-xl font-black tracking-tight text-text-primary dark:text-white sm:text-2xl">
                30-Second Live Cutoff &amp; Qualifying Probability Predictor
              </h2>
            </div>
            <Link
              href="/tools"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#c7e0ce] bg-[#f4faf5] px-3.5 py-2 text-xs font-extrabold text-[#176b3c] transition-colors hover:bg-[#e6f4ea] dark:border-emerald-800/60 dark:bg-[#091510] dark:text-emerald-300"
            >
              <Calculator className="h-3.5 w-3.5" /> Open All 12 Tools <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-5 grid gap-4 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <div>
                <label className="block text-xs font-extrabold text-text-secondary dark:text-slate-300">
                  1. Choose Target Examination
                </label>
                <select
                  value={examIdx}
                  onChange={(e) => {
                    const idx = Number(e.target.value);
                    setExamIdx(idx);
                    const nextBench = CUTOFF_BENCHMARKS[idx];
                    if (nextBench) setExpectedScore(Math.round(nextBench.urCutoff + 5));
                  }}
                  className="mt-1.5 w-full rounded-xl border border-border bg-[#f7fcf8] px-3.5 py-2.5 text-sm font-bold text-text-primary outline-none focus:border-[#176b3c] dark:border-slate-700 dark:bg-[#091510] dark:text-white"
                >
                  {CUTOFF_BENCHMARKS.map((b, i) => (
                    <option key={b.id} value={i}>
                      {b.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-extrabold text-text-secondary dark:text-slate-300">
                    2. Category
                  </label>
                  <div className="mt-1.5 grid grid-cols-4 gap-1.5">
                    {(["UR", "SEBC", "SC", "ST"] as const).map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCategory(cat)}
                        className={`rounded-xl py-2 text-xs font-extrabold transition-all ${
                          category === cat
                            ? "bg-[#176b3c] text-white shadow-xs"
                            : "border border-border bg-[#f7fcf8] text-text-secondary hover:border-[#176b3c] dark:border-slate-700 dark:bg-[#091510] dark:text-slate-300"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-extrabold">
                    <span className="text-text-secondary dark:text-slate-300">3. Expected Marks</span>
                    <span className="text-[#176b3c] dark:text-emerald-400">
                      {prediction.safeScore} / {prediction.bench.maxMarks}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={prediction.bench.maxMarks}
                    step={0.5}
                    value={prediction.safeScore}
                    onChange={(e) => setExpectedScore(Number(e.target.value))}
                    className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-[#176b3c] dark:bg-slate-800"
                  />
                </div>
              </div>
            </div>

            {/* Live Result Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#d6e8da] bg-[#f7fcf8] p-5 dark:border-emerald-900/40 dark:bg-[#091510] lg:col-span-5">
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                  <span>Previous {category} Benchmark</span>
                  <span className="font-black text-text-primary dark:text-white">
                    {prediction.cutoff} / {prediction.bench.maxMarks}
                  </span>
                </div>

                <div className="mt-3 flex items-baseline justify-between">
                  <span className="text-xs font-extrabold uppercase text-slate-500">
                    Qualifying Probability
                  </span>
                  <span className="text-3xl font-black text-[#176b3c] dark:text-emerald-400">
                    {prediction.probability}%
                  </span>
                </div>

                <div className="mt-2.5 h-3 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <motion.div
                    initial={false}
                    animate={{ width: `${prediction.probability}%` }}
                    transition={{ type: "spring", stiffness: 260, damping: 26 }}
                    className={`h-full rounded-full ${
                      prediction.status === "safe"
                        ? "bg-[#176b3c]"
                        : prediction.status === "borderline"
                          ? "bg-amber-500"
                          : "bg-rose-500"
                    }`}
                  />
                </div>

                <div className="mt-3 flex items-center gap-1.5 text-xs font-extrabold">
                  {prediction.status === "safe" ? (
                    <span className="inline-flex items-center gap-1 text-[#176b3c] dark:text-emerald-400">
                      <CheckCircle2 className="h-4 w-4" /> +{prediction.margin.toFixed(1)} marks above last cut-off
                    </span>
                  ) : prediction.status === "borderline" ? (
                    <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400">
                      <TrendingUp className="h-4 w-4" /> Borderline zone ({prediction.margin.toFixed(1)} marks)
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-rose-600 dark:text-rose-400">
                      <AlertTriangle className="h-4 w-4" /> Need +{Math.abs(prediction.margin).toFixed(1)} more marks
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-4 flex gap-2 border-t border-border/70 pt-3 dark:border-slate-800">
                <Link
                  href={`/syllabus/${encodeURIComponent(prediction.bench.syllabusSlug)}`}
                  className="flex-1 rounded-xl bg-[#176b3c] py-2 text-center text-xs font-extrabold text-white hover:bg-[#125630]"
                >
                  View Syllabus
                </Link>
                <Link
                  href="/mock-test"
                  className="flex-1 rounded-xl border border-border bg-surface py-2 text-center text-xs font-extrabold text-text-primary hover:border-[#176b3c] dark:border-slate-700 dark:bg-[#0f221a] dark:text-slate-200"
                >
                  Practice Mock
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* 12-Tool Prep Studio Quick Launcher */}
        <div className="mt-7 border-t border-slate-100 pt-6 dark:border-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#176b3c] dark:text-emerald-400">
              ASPIRANT PREP STUDIO · 12 UTILITIES
            </span>
            <Link
              href="/tools"
              className="font-mono text-xs font-extrabold text-[#176b3c] hover:underline dark:text-emerald-300"
            >
              Launch Full Studio →
            </Link>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
            {[
              { label: "Age & Attempts", sub: "OPSC · UPSC · SSC", href: "/tools?tab=age" },
              { label: "Photo & Sign", sub: "Exact KB & Stamp", href: "/tools?tab=photo" },
              { label: "Answer Key HTML", sub: "Auto Score Parser", href: "/tools?tab=keyparser" },
              { label: "Digital OMR", sub: "150-Q Bubble Sheet", href: "/tools?tab=omr" },
              { label: "Typing Test", sub: "35 WPM Skill Drill", href: "/tools?tab=typing" },
              { label: "Recall Cards", sub: "Spaced Revision", href: "/tools?tab=flashcards" },
            ].map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="group rounded-2xl border border-[#d6e8da] bg-[#f7fcf8] p-3 transition hover:-translate-y-0.5 hover:border-[#176b3c] dark:border-emerald-900/40 dark:bg-[#091510]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-text-primary group-hover:text-[#176b3c] dark:text-white dark:group-hover:text-emerald-300">
                    {tool.label}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 transition group-hover:text-[#176b3c]" />
                </div>
                <p className="mt-1 font-mono text-[10px] font-semibold text-slate-500">{tool.sub}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
