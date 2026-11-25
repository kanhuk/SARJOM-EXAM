"use client";


import { supabase } from "@/lib/supabase";
import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Clock, CheckCircle2, HelpCircle, Flag, Award, Play, RotateCcw, Sparkles } from "lucide-react";

type ExamCategory = "OSSC" | "OPSC" | "Odisha Police" | "SSB Odisha" | "SSC" | "Railway" | "UGC NET";
type TestFormat = "Full Mock" | "Sectional" | "Free Demo";
type QuestionStatus = "unvisited" | "answered" | "not_answered" | "review" | "answered_review";

interface MockQuestion {
  id: string;
  section: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

interface MockTestItem {
  id: string;
  title: string;
  exam: ExamCategory;
  format: TestFormat;
  durationMinutes: number;
  positiveMarks: number;
  negativeMarks: number;
  teacherName: string;
  accessLabel: string;
  summary: string;
  questions: MockQuestion[];
}

const EXAM_FILTERS: Array<"All" | ExamCategory> = [
  "All",
  "OSSC",
  "OPSC",
  "Odisha Police",
  "SSB Odisha",
  "SSC",
  "Railway",
  "UGC NET",
];

const FORMAT_FILTERS: Array<"All" | TestFormat> = [
  "All",
  "Free Demo",
  "Full Mock",
  "Sectional",
];

const DEFAULT_MOCK_TESTS: MockTestItem[] = [
  {
    id: "ossc-cgl-gs-demo",
    title: "OSSC CGL General Studies and Current Affairs Practice Set",
    exam: "OSSC",
    format: "Free Demo",
    durationMinutes: 15,
    positiveMarks: 1,
    negativeMarks: 0.25,
    teacherName: "SARJOM Academic Desk",
    accessLabel: "Free Practice",
    summary: "Timed CBT practice covering Odisha polity, geography, general awareness, and numerical reasoning.",
    questions: [
      {
        id: "q1",
        section: "General Studies",
        question: "Which wildlife sanctuary in Mayurbhanj district of Odisha is also part of the Similipal biosphere reserve?",
        options: ["Bhitarkanika", "Similipal", "Satkosia", "Kuldiha"],
        correctIndex: 1,
        explanation: "Similipal is located in Mayurbhanj district and forms the core of the Similipal Biosphere Reserve.",
      },
      {
        id: "q2",
        section: "Polity and Economy",
        question: "Under the Constitution of India, which schedule deals with the allocation of seats in the Council of States (Rajya Sabha)?",
        options: ["Second Schedule", "Fourth Schedule", "Seventh Schedule", "Tenth Schedule"],
        correctIndex: 1,
        explanation: "The Fourth Schedule specifies the number of Rajya Sabha seats allocated to each state and union territory.",
      },
      {
        id: "q3",
        section: "Reasoning",
        question: "If in a certain code codebook, STUDY is written as TUVEZ, how is EXAM written using the same shift rule?",
        options: ["FYBN", "FYBO", "FZBN", "GYBN"],
        correctIndex: 0,
        explanation: "Each letter moves forward by one step in the alphabet: E to F, X to Y, A to B, M to N.",
      },
    ],
  },
  {
    id: "ssb-odisha-clerk-cbt-demo",
    title: "SSB Odisha Junior Assistant and Clerk CBT Practice Drill",
    exam: "SSB Odisha",
    format: "Free Demo",
    durationMinutes: 15,
    positiveMarks: 1,
    negativeMarks: 0.25,
    teacherName: "Odisha Mentor Desk",
    accessLabel: "Free Practice",
    summary: "Timed CBT set covering Odisha general awareness, basic computer concepts, and reasoning speed.",
    questions: [
      {
        id: "s1",
        section: "Computer Basics",
        question: "Which shortcut key is commonly used to paste copied content in standard Windows applications?",
        options: ["Ctrl + C", "Ctrl + V", "Ctrl + X", "Ctrl + Z"],
        correctIndex: 1,
        explanation: "Ctrl + V pastes copied or cut content from the clipboard into the active location.",
      },
      {
        id: "s2",
        section: "General Awareness",
        question: "Which river forms the major deltaic plain of Cuttack and Kendrapara in Odisha?",
        options: ["Mahanadi", "Godavari", "Krishna", "Narmada"],
        correctIndex: 0,
        explanation: "The Mahanadi river system shapes the fertile deltaic plain across central and coastal Odisha.",
      },
    ],
  },
  {
    id: "opsc-prelims-gs-mock",
    title: "OPSC OCS Prelims GS Paper I High Yield Mock",
    exam: "OPSC",
    format: "Full Mock",
    durationMinutes: 20,
    positiveMarks: 2,
    negativeMarks: 0.66,
    teacherName: "Faculty Partner Series",
    accessLabel: "Teacher Series",
    summary: "Concept driven mock test built for OPSC Prelims analytical statements, economy, and environment.",
    questions: [
      {
        id: "p1",
        section: "Economics",
        question: "Which indicator directly measures the final market value of all goods and services produced within domestic territory in a year?",
        options: ["NNP at Factor Cost", "Gross Domestic Product", "Personal Disposable Income", "Net National Income"],
        correctIndex: 1,
        explanation: "Gross Domestic Product measures the market value of final goods and services produced inside domestic borders during a period.",
      },
      {
        id: "p2",
        section: "Environment",
        question: "Bhitarkanika in Odisha is internationally recognized primarily for which ecological feature?",
        options: ["Alpine meadows", "Mangrove ecosystem and saltwater crocodiles", "Cold desert scrub", "Coral atolls"],
        correctIndex: 1,
        explanation: "Bhitarkanika is famous for its rich mangrove diversity and conservation of estuarine saltwater crocodiles.",
      },
    ],
  },
  {
    id: "odisha-police-si-sectional",
    title: "Odisha Police SI Law, GK and Mental Ability Sectional",
    exam: "Odisha Police",
    format: "Sectional",
    durationMinutes: 15,
    positiveMarks: 1,
    negativeMarks: 0.25,
    teacherName: "SARJOM Mentor Panel",
    accessLabel: "Free Practice",
    summary: "Focused sectional drill on constitutional fundamentals, general knowledge, and logical decision making.",
    questions: [
      {
        id: "pol1",
        section: "Constitutional GK",
        question: "Which article of the Constitution of India guarantees equality before law and equal protection of laws?",
        options: ["Article 14", "Article 19", "Article 21", "Article 32"],
        correctIndex: 0,
        explanation: "Article 14 guarantees equality before law and equal protection of laws within the territory of India.",
      },
      {
        id: "pol2",
        section: "Logical Reasoning",
        question: "A candidate walks 10 km north, turns right and walks 6 km, then turns right again and walks 10 km. How far is the candidate from the starting point?",
        options: ["4 km", "6 km", "10 km", "16 km"],
        correctIndex: 1,
        explanation: "North 10 km and south 10 km cancel out vertically, leaving a net displacement of 6 km east.",
      },
    ],
  },
  {
    id: "ugc-net-economics-mock",
    title: "UGC NET Economics Core Theory and Quantitative Mock",
    exam: "UGC NET",
    format: "Full Mock",
    durationMinutes: 20,
    positiveMarks: 2,
    negativeMarks: 0,
    teacherName: "Economics Mentor Desk",
    accessLabel: "Teacher Series",
    summary: "Microeconomics, macroeconomics, and public finance questions structured for UGC NET aspirants.",
    questions: [
      {
        id: "eco1",
        section: "Microeconomics",
        question: "At the point of tangency between an indifference curve and a budget line, consumer equilibrium requires that:",
        options: [
          "Marginal rate of substitution equals price ratio",
          "Average cost equals marginal revenue",
          "Price elasticity equals zero",
          "Total utility is at its minimum",
        ],
        correctIndex: 0,
        explanation: "Consumer equilibrium along a standard budget constraint occurs where MRSxy equals Px divided by Py.",
      },
      {
        id: "eco2",
        section: "Macroeconomics",
        question: "In the IS LM framework, an expansionary monetary policy shifts the:",
        options: ["IS curve to the right", "LM curve to the right", "LM curve to the left", "IS curve to the left"],
        correctIndex: 1,
        explanation: "An increase in money supply lowers interest rates at each income level, shifting the LM curve rightward.",
      },
    ],
  },
];

function resolveExamParam(rawExam: string | null): "All" | ExamCategory {
  if (!rawExam) return "All";
  const normalized = rawExam.trim().toLowerCase();
  if (!normalized) return "All";
  if (normalized.includes("ossc")) return "OSSC";
  if (normalized.includes("opsc")) return "OPSC";
  if (normalized.includes("police")) return "Odisha Police";
  if (normalized.includes("ssb")) return "SSB Odisha";
  if (normalized.includes("ssc")) return "SSC";
  if (normalized.includes("railway") || normalized.includes("rrb")) return "Railway";
  if (normalized.includes("ugc") || normalized.includes("net")) return "UGC NET";
  return "All";
}

function formatTimer(totalSeconds: number) {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function MockTestContent() {
  const searchParams = useSearchParams();
  const examParam = searchParams.get("exam");

  const [tests, setTests] = useState<MockTestItem[]>(DEFAULT_MOCK_TESTS);
  const [selectedExam, setSelectedExam] = useState<"All" | ExamCategory>(() => resolveExamParam(examParam));
  const [selectedFormat, setSelectedFormat] = useState<"All" | TestFormat>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const [activeTest, setActiveTest] = useState<MockTestItem | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [reviewIds, setReviewIds] = useState<Record<string, boolean>>({});
  const [visitedIds, setVisitedIds] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSelectedExam(resolveExamParam(examParam));
  }, [examParam]);

  useEffect(() => {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!supabaseUrl || !supabaseKey) return;

    let active = true;
    (async () => {
      try {
        const endpoint = `${supabaseUrl.replace(/\/+$/, "")}/rest/v1/mock_tests?select=*`;
        const res = await fetch(endpoint, {
          headers: {
            apikey: supabaseKey,
            Authorization: `Bearer ${supabaseKey}`,
          },
        });
        if (!res.ok) return;
        const rows = (await res.json()) as Array<Record<string, unknown>>;
        if (!active || !Array.isArray(rows) || rows.length === 0) return;

        const parsed: MockTestItem[] = rows
          .filter((r) => typeof r.title === "string" && Array.isArray(r.questions) && (r.questions as unknown[]).length > 0)
          .map((r, idx) => ({
            id: String(r.id || `sb-test-${idx}`),
            title: String(r.title),
            exam: resolveExamParam(String(r.exam || "OSSC")) === "All" ? "OSSC" : (resolveExamParam(String(r.exam || "OSSC")) as ExamCategory),
            format: (r.format as TestFormat) || "Full Mock",
            durationMinutes: Number(r.duration_minutes || 20),
            positiveMarks: Number(r.positive_marks || 1),
            negativeMarks: Number(r.negative_marks || 0.25),
            teacherName: String(r.teacher_name || "SARJOM Faculty"),
            accessLabel: String(r.access_label || "Free Practice"),
            summary: String(r.summary || "Timed CBT practice test."),
            questions: r.questions as MockQuestion[],
          }));

        if (parsed.length > 0) {
          setTests([...parsed, ...DEFAULT_MOCK_TESTS]);
        }
      } catch {
        // Keep local catalog if Supabase is unreachable
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  const filteredTests = useMemo(() => {
    return tests.filter((item) => {
      const matchExam = selectedExam === "All" || item.exam === selectedExam;
      const matchFormat = selectedFormat === "All" || item.format === selectedFormat;
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.exam.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q);
      return matchExam && matchFormat && matchSearch;
    });
  }, [tests, selectedExam, selectedFormat, searchQuery]);

  useEffect(() => {
    if (!activeTest || submitted) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          setSubmitted(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [activeTest, submitted]);

  function startTest(test: MockTestItem) {
    const firstQ = test.questions[0];
    setActiveTest(test);
    setCurrentIndex(0);
    setAnswers({});
    setReviewIds({});
    setVisitedIds(firstQ ? { [firstQ.id]: true } : {});
    setSecondsLeft(test.durationMinutes * 60);
    setSubmitted(false);
  }

  function goToQuestion(index: number, test: MockTestItem) {
    const safeIdx = Math.max(0, Math.min(test.questions.length - 1, index));
    const q = test.questions[safeIdx];
    setCurrentIndex(safeIdx);
    if (q) {
      setVisitedIds((prev) => ({ ...prev, [q.id]: true }));
    }
  }

  function selectOption(questionId: string, optionIdx: number) {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
  }

  function clearResponse(questionId: string) {
    if (submitted) return;
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[questionId];
      return next;
    });
  }

  function toggleReview(questionId: string) {
    if (submitted) return;
    setReviewIds((prev) => ({ ...prev, [questionId]: !prev[questionId] }));
  }

  function getQuestionStatus(qId: string): QuestionStatus {
    const hasAns = typeof answers[qId] === "number";
    const isRev = Boolean(reviewIds[qId]);
    if (hasAns && isRev) return "answered_review";
    if (isRev) return "review";
    if (hasAns) return "answered";
    if (visitedIds[qId]) return "not_answered";
    return "unvisited";
  }

  const evaluation = useMemo(() => {
    if (!activeTest) return null;
    let correct = 0;
    let wrong = 0;
    let unattempted = 0;

    for (const q of activeTest.questions) {
      const chosen = answers[q.id];
      if (typeof chosen !== "number") {
        unattempted += 1;
      } else if (chosen === q.correctIndex) {
        correct += 1;
      } else {
        wrong += 1;
      }
    }

    const rawScore =
      correct * activeTest.positiveMarks - wrong * activeTest.negativeMarks;
    const maxMarks = activeTest.questions.length * activeTest.positiveMarks;
    const attemptedCount = correct + wrong;
    const accuracy =
      attemptedCount > 0 ? Math.round((correct / attemptedCount) * 100) : 0;

    return {
      correct,
      wrong,
      unattempted,
      score: Number(rawScore.toFixed(2)),
      maxMarks,
      accuracy,
    };
  }, [activeTest, answers]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <section className="rounded-3xl border border-border bg-surface p-6 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              SARJOM EXAM CBT ENGINE
            </p>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-text-primary sm:text-4xl">
              Real Exam Mock Tests and Practice Series
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-text-secondary sm:text-base">
              Practice in a timed computer based test interface with question status tracking, negative marking calculation, and instant solution review across state and national exams.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link
              href="/pyq"
              className="rounded-xl border border-border bg-background px-4 py-2.5 text-xs font-semibold text-text-primary transition hover:border-primary/60"
            >
              PYQ Archive
            </Link>
            <Link
              href="/syllabus"
              className="rounded-xl border border-border bg-background px-4 py-2.5 text-xs font-semibold text-text-primary transition hover:border-primary/60"
            >
              Syllabus Blueprints
            </Link>
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-border bg-background p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
              CBT Simulation
            </p>
            <p className="mt-1 text-sm font-semibold text-text-primary">
              Live Countdown, Palette and Review Flags
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-background p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
              Freemium Access
            </p>
            <p className="mt-1 text-sm font-semibold text-text-primary">
              Free Practice Sets plus Mentor Series
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-background p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
              Performance Insights
            </p>
            <p className="mt-1 text-sm font-semibold text-text-primary">
              Accuracy, Net Score and Topic Solutions
            </p>
          </div>
        </div>
      </section>

      {!activeTest ? (
        <section className="mt-8 space-y-6">
          <div className="rounded-2xl border border-border bg-surface p-4 sm:p-5 space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap gap-2">
                {EXAM_FILTERS.map((exam) => {
                  const active = selectedExam === exam;
                  return (
                    <button
                      key={exam}
                      type="button"
                      onClick={() => setSelectedExam(exam)}
                      className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                        active
                          ? "bg-primary text-white"
                          : "border border-border bg-background text-text-secondary hover:text-text-primary"
                      }`}
                    >
                      {exam}
                    </button>
                  );
                })}
              </div>

              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search test or exam..."
                className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-xs text-text-primary outline-none focus:border-primary sm:w-60"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 border-t border-border/70 pt-3">
              <span className="text-xs font-medium text-text-secondary">Format:</span>
              {FORMAT_FILTERS.map((fmt) => {
                const active = selectedFormat === fmt;
                return (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => setSelectedFormat(fmt)}
                    className={`rounded-lg px-3 py-1 text-xs font-medium transition ${
                      active
                        ? "bg-text-primary text-background"
                        : "bg-background text-text-secondary hover:text-text-primary"
                    }`}
                  >
                    {fmt}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {filteredTests.map((test) => (
              <article
                key={test.id}
                className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 transition hover:border-primary/50"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="rounded-lg bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                        {test.exam}
                      </span>
                      <span className="rounded-lg border border-border bg-background px-2.5 py-1 text-xs font-medium text-text-secondary">
                        {test.format}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-background px-3 py-1 text-xs font-semibold text-text-primary border border-border">
                      <Sparkles className="h-3 w-3 text-primary" />
                      {test.accessLabel}
                    </span>
                  </div>

                  <h2 className="mt-4 text-lg font-bold text-text-primary">
                    {test.title}
                  </h2>
                  <p className="mt-2 text-sm text-text-secondary">
                    {test.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-3 text-xs text-text-secondary">
                    <span>Questions: <strong className="text-text-primary">{test.questions.length}</strong></span>
                    <span>Duration: <strong className="text-text-primary">{test.durationMinutes} mins</strong></span>
                    <span>Marking: <strong className="text-text-primary">+{test.positiveMarks} / -{test.negativeMarks}</strong></span>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-border/70 pt-4">
                  <span className="text-xs text-text-secondary">
                    Curated by {test.teacherName}
                  </span>
                  <button
                    type="button"
                    onClick={() => startTest(test)}
                    className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-white transition hover:opacity-95"
                  >
                    <Play className="h-3.5 w-3.5" />
                    Start Test
                  </button>
                </div>
              </article>
            ))}
          </div>

          {filteredTests.length === 0 && (
            <div className="rounded-2xl border border-border bg-surface p-8 text-center">
              <p className="text-sm font-medium text-text-primary">
                No mock tests match the current filter selection.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedExam("All");
                  setSelectedFormat("All");
                  setSearchQuery("");
                }}
                className="mt-3 rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-white"
              >
                Reset Filters
              </button>
            </div>
          )}
        </section>
      ) : (
        <section className="mt-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-surface px-5 py-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                {activeTest.exam} CBT HALL
              </p>
              <h2 className="text-base font-bold text-text-primary sm:text-lg">
                {activeTest.title}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-3.5 py-2 font-mono text-sm font-bold text-text-primary">
                <Clock className="h-4 w-4 text-primary" />
                <span>{formatTimer(secondsLeft)}</span>
              </div>

              {!submitted ? (
                <button
                  type="button"
                  onClick={() => setSubmitted(true)}
                  className="rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-white transition hover:opacity-95"
                >
                  Submit Test
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setActiveTest(null)}
                  className="rounded-xl border border-border bg-background px-4 py-2 text-xs font-semibold text-text-primary transition hover:border-primary/60"
                >
                  All Mock Tests
                </button>
              )}
            </div>
          </div>

          {submitted && evaluation ? (
            <div className="space-y-6">
              <div className="rounded-3xl border border-border bg-surface p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                      <Award className="h-4 w-4" />
                      Test Evaluation Summary
                    </p>
                    <h3 className="mt-1 text-2xl font-bold text-text-primary">
                      Score: {evaluation.score} / {evaluation.maxMarks}
                    </h3>
                  </div>

                  <div className="flex gap-2.5">
                    <button
                      type="button"
                      onClick={() => startTest(activeTest)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-background px-4 py-2 text-xs font-semibold text-text-primary"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Reattempt
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTest(null)}
                      className="rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-white"
                    >
                      Back to Tests
                    </button>
                  </div>
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-4">
                  <div className="rounded-2xl border border-border bg-background p-4">
                    <p className="text-xs text-text-secondary">Accuracy</p>
                    <p className="mt-1 text-xl font-bold text-text-primary">{evaluation.accuracy}%</p>
                  </div>
                  <div className="rounded-2xl border border-border bg-background p-4">
                    <p className="text-xs text-text-secondary">Correct</p>
                    <p className="mt-1 text-xl font-bold text-emerald-600">{evaluation.correct}</p>
                  </div>
                  <div className="rounded-2xl border border-border bg-background p-4">
                    <p className="text-xs text-text-secondary">Incorrect</p>
                    <p className="mt-1 text-xl font-bold text-rose-600">{evaluation.wrong}</p>
                  </div>
                  <div className="rounded-2xl border border-border bg-background p-4">
                    <p className="text-xs text-text-secondary">Unattempted</p>
                    <p className="mt-1 text-xl font-bold text-text-primary">{evaluation.unattempted}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-bold text-text-primary">
                  Question Wise Solutions
                </h3>
                {activeTest.questions.map((q, idx) => {
                  const chosen = answers[q.id];
                  const isCorrect = chosen === q.correctIndex;
                  return (
                    <div
                      key={q.id}
                      className="rounded-2xl border border-border bg-surface p-5"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-primary">
                          Q{idx + 1} · {q.section}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 font-semibold ${
                            typeof chosen !== "number"
                              ? "bg-background text-text-secondary"
                              : isCorrect
                              ? "bg-emerald-500/15 text-emerald-600"
                              : "bg-rose-500/15 text-rose-600"
                          }`}
                        >
                          {typeof chosen !== "number"
                            ? "Unattempted"
                            : isCorrect
                            ? "Correct"
                            : "Incorrect"}
                        </span>
                      </div>

                      <p className="mt-2 text-sm font-semibold text-text-primary">
                        {q.question}
                      </p>

                      <div className="mt-3 grid gap-2 sm:grid-cols-2">
                        {q.options.map((opt, optIdx) => {
                          const isRightOpt = optIdx === q.correctIndex;
                          const isUserOpt = optIdx === chosen;
                          return (
                            <div
                              key={optIdx}
                              className={`rounded-xl border px-3.5 py-2 text-xs ${
                                isRightOpt
                                  ? "border-emerald-500 bg-emerald-500/10 font-semibold text-text-primary"
                                  : isUserOpt
                                  ? "border-rose-500 bg-rose-500/10 text-text-primary"
                                  : "border-border bg-background text-text-secondary"
                              }`}
                            >
                              {String.fromCharCode(65 + optIdx)}. {opt}
                            </div>
                          );
                        })}
                      </div>

                      <p className="mt-3 rounded-xl bg-background p-3 text-xs text-text-secondary">
                        <strong className="text-text-primary">Explanation:</strong> {q.explanation}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
              {(() => {
                const currentQ = activeTest.questions[currentIndex];
                const selectedOpt = answers[currentQ.id];
                const isFlagged = Boolean(reviewIds[currentQ.id]);

                return (
                  <div className="rounded-3xl border border-border bg-surface p-6">
                    <div className="flex items-center justify-between gap-2 border-b border-border/70 pb-3 text-xs">
                      <span className="font-semibold text-primary">
                        Question {currentIndex + 1} of {activeTest.questions.length} · {currentQ.section}
                      </span>
                      <span className="text-text-secondary">
                        +{activeTest.positiveMarks} / -{activeTest.negativeMarks}
                      </span>
                    </div>

                    <p className="mt-4 text-base font-semibold leading-relaxed text-text-primary">
                      {currentQ.question}
                    </p>

                    <div className="mt-5 space-y-2.5">
                      {currentQ.options.map((opt, idx) => {
                        const checked = selectedOpt === idx;
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => selectOption(currentQ.id, idx)}
                            className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition ${
                              checked
                                ? "border-primary bg-primary/10 font-semibold text-text-primary"
                                : "border-border bg-background text-text-secondary hover:border-primary/50 hover:text-text-primary"
                            }`}
                          >
                            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-current text-xs font-bold">
                              {String.fromCharCode(65 + idx)}
                            </span>
                            <span>{opt}</span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-4">
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => toggleReview(currentQ.id)}
                          className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                            isFlagged
                              ? "border-amber-500 bg-amber-500/15 text-amber-600"
                              : "border-border bg-background text-text-secondary hover:text-text-primary"
                          }`}
                        >
                          <Flag className="h-3.5 w-3.5" />
                          {isFlagged ? "Marked for Review" : "Mark for Review"}
                        </button>

                        <button
                          type="button"
                          onClick={() => clearResponse(currentQ.id)}
                          className="rounded-xl border border-border bg-background px-3.5 py-2 text-xs font-semibold text-text-secondary transition hover:text-text-primary"
                        >
                          Clear Response
                        </button>
                      </div>

                      <div className="flex gap-2">
                        <button
                          type="button"
                          disabled={currentIndex === 0}
                          onClick={() => goToQuestion(currentIndex - 1, activeTest)}
                          className="rounded-xl border border-border bg-background px-4 py-2 text-xs font-semibold text-text-primary disabled:opacity-40"
                        >
                          Previous
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (currentIndex < activeTest.questions.length - 1) {
                              goToQuestion(currentIndex + 1, activeTest);
                            } else {
                              setSubmitted(true);
                            }
                          }}
                          className="rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-white transition hover:opacity-95"
                        >
                          {currentIndex < activeTest.questions.length - 1
                            ? "Save and Next"
                            : "Finish and Submit"}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })()}

              <aside className="rounded-3xl border border-border bg-surface p-5 h-fit">
                <h3 className="text-xs font-bold uppercase tracking-wider text-text-secondary">
                  Question Palette
                </h3>

                <div className="mt-4 grid grid-cols-5 gap-2">
                  {activeTest.questions.map((q, idx) => {
                    const st = getQuestionStatus(q.id);
                    const isCurr = idx === currentIndex;
                    const colorClass =
                      st === "answered_review"
                        ? "bg-purple-600 text-white"
                        : st === "answered"
                        ? "bg-emerald-600 text-white"
                        : st === "review"
                        ? "bg-amber-500 text-white"
                        : st === "not_answered"
                        ? "bg-rose-500/15 text-rose-600 border border-rose-500/40"
                        : "bg-background text-text-secondary border border-border";

                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => goToQuestion(idx, activeTest)}
                        className={`h-9 rounded-lg text-xs font-bold transition ${colorClass} ${
                          isCurr ? "ring-2 ring-primary ring-offset-2 ring-offset-surface" : ""
                        }`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5 space-y-2 border-t border-border/70 pt-4 text-xs text-text-secondary">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                    <span>Answered</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Flag className="h-3.5 w-3.5 text-amber-500" />
                    <span>Marked for Review</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <HelpCircle className="h-3.5 w-3.5 text-rose-500" />
                    <span>Visited but Unanswered</span>
                  </div>
                </div>
              </aside>
            </div>
          )}
        </section>
      )}
    </main>
  );
}

export default function MockTestPage() {
  async function requireAuthForMockTest(): Promise<boolean> {
    const { data } = await supabase.auth.getSession();
    if (data.session?.user?.id) return true;
    window.dispatchEvent(new CustomEvent("sarjom:auth-modal", { detail: "login" }));
    return false;
  }
  return (
    <Suspense fallback={<div className="mx-auto max-w-6xl px-4 py-10 text-sm text-text-secondary">Loading CBT engine...</div>}>
      <MockTestContent />
    </Suspense>
  );
}