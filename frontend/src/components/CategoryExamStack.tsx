import { useEffect, useState } from "react";
"use client";

import Link from "next/link";
import { BookOpen, CheckSquare, PlayCircle, ArrowRight } from "lucide-react";
import type { ExamSyllabusRecord } from "@/data/examSyllabusCatalog";

const CORE_CATEGORIES = [
  {
    key: "Odisha State Government Exams",
    filterKey: "Odisha",
    code: "ODISHA",
  },
  {
    key: "UPSC & Central Civil Services",
    filterKey: "UPSC",
    code: "UPSC",
  },
  {
    key: "SSC & Central Recruitment Exams",
    filterKey: "SSC",
    code: "SSC",
  },
  {
    key: "Banking & Insurance Exams",
    filterKey: "Banking",
    code: "BANKING",
  },
  {
    key: "Railways & Defence Services",
    filterKey: "Railway",
    code: "RAILWAYS & DEFENCE",
  },
  {
    key: "Teaching & Higher Education",
    filterKey: "UGC",
    code: "TEACHING & PG",
  },
];

function classifyExam(item: ExamSyllabusRecord): string | null {
  const hay = `${item.category} ${item.title} ${item.conductingBody} ${item.stateCode}`.toLowerCase();
  if (hay.includes("odisha") || hay.includes("opsc") || hay.includes("ossc") || hay.includes("osssc") || hay.includes("oprb")) {
    return "Odisha State Government Exams";
  }
  if (hay.includes("upsc") || hay.includes("civil services") || hay.includes("capf") || hay.includes("epfo") || hay.includes("indian economic") || hay.includes("combined geo")) {
    return "UPSC & Central Civil Services";
  }
  if (hay.includes("ssc") || hay.includes("staff selection")) {
    return "SSC & Central Recruitment Exams";
  }
  if (hay.includes("bank") || hay.includes("ibps") || hay.includes("sbi") || hay.includes("rbi") || hay.includes("lic") || hay.includes("insurance")) {
    return "Banking & Insurance Exams";
  }
  if (hay.includes("rail") || hay.includes("rrb") || hay.includes("defence") || hay.includes("defense") || hay.includes("nda") || hay.includes("cds") || hay.includes("afcat") || hay.includes("agniveer")) {
    return "Railways & Defence Services";
  }
  if (hay.includes("teach") || hay.includes("net") || hay.includes("tet") || hay.includes("cuet") || hay.includes("ugc")) {
    return "Teaching & Higher Education";
  }
  return null;
}

function shortBoard(body: string, stateCode: string): string {
  const m = body?.match(/(([^)]+))/);
  if (m && m[1] && m[1].length <= 14) return m[1];
  if (body && body.length <= 16) return body;
  return stateCode || "OFFICIAL";
}

export function CategoryExamStack() {
  const [syllabi, setSyllabi] = useState<ExamSyllabusRecord[]>([]);

  useEffect(() => {
    let active = true;
    fetch("/api/syllabus")
      .then((res) => res.json())
      .then((json) => {
        if (!active || !Array.isArray(json?.records)) return;
        const mapped: ExamSyllabusRecord[] = json.records.map((r: any) => ({
          id: String(r.id || "").replace(/^syllabus-/, ""),
          title: r.title || r.metadata?.examName || "",
          conductingBody: r.metadata?.conductingBody || "",
          state: r.metadata?.stateCode || "",
          overview: r.metadata?.summary || r.description || "",
          sections: r.metadata?.topics || [],
        }));
        setSyllabi(mapped);
      })
      .catch(() => {});
    return () => { active = false; };
  }, []);

  const groupedMap = new Map<string, ExamSyllabusRecord[]>();
  for (const item of syllabi) {
    const cat = classifyExam(item);
    if (!cat) continue;
    const list = groupedMap.get(cat) ?? [];
    list.push(item);
    groupedMap.set(cat, list);
  }

  const orderedGroups = CORE_CATEGORIES
    .map((c, idx) => ({
      step: idx + 1,
      code: c.code,
      filterKey: c.filterKey,
      title: c.key,
      exams: groupedMap.get(c.key) ?? [],
    }))
    .filter((g) => g.exams.length > 0);

  return (
    <section aria-label="Exam Categories" className="mt-4">
      <div className="flex flex-col gap-4 pb-2">
        {orderedGroups.map((group) => {
          const topFour = group.exams.slice(0, 4);
          return (
            <article
              key={group.title}
              className="rounded-3xl border border-[#c5dfcc] bg-surface p-4 shadow-sm transition-shadow duration-200 hover:shadow-md dark:border-emerald-900/70 dark:bg-[#0d1c16] sm:p-5"
            >
              {/* Clean Category Header without redundant subtitles */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#176b3c] text-xs font-black text-white shadow-xs">
                    {group.step}
                  </span>
                  <span className="rounded-md bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#176b3c] dark:text-emerald-400">
                    {group.code}
                  </span>
                  <h3 className="text-base font-black tracking-tight text-text-primary dark:text-white sm:text-lg">
                    {group.title}
                  </h3>
                </div>

                <Link
                  href={`/exams?q=${encodeURIComponent(group.filterKey)}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#c5dfcc] bg-[#f4faf5] px-3.5 py-1 font-mono text-[11px] font-extrabold text-[#176b3c] transition hover:bg-[#176b3c] hover:text-white dark:border-emerald-800/70 dark:bg-emerald-950/70 dark:text-emerald-300 dark:hover:bg-emerald-700 dark:hover:text-white"
                >
                  <span>View All {group.exams.length} Exams</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              {/* 1 Clean Row of Top 4 Exams */}
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                {topFour.map((item) => {
                  const examName = item.metadata?.examName || item.title;
                  const board = shortBoard(item.conductingBody, item.stateCode);
                  const stagesText =
                    Array.isArray(item.stages) && item.stages.length > 0
                      ? item.stages.join(" • ")
                      : "Prelims • Mains • Final Selection";

                  return (
                    <div
                      key={item.id}
                      className="group flex flex-col justify-between rounded-2xl border border-[#dfeee3] bg-[#f8fcf9] p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#176b3c]/70 hover:bg-surface dark:border-emerald-900/40 dark:bg-[#08130e] dark:hover:bg-[#0b1913]"
                    >
                      <div>
                        <span className="inline-block rounded-md bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#176b3c] dark:text-emerald-300">
                          {board}
                        </span>
                        <h4 className="mt-1.5 text-sm font-extrabold leading-snug text-text-primary group-hover:text-[#176b3c] dark:text-white dark:group-hover:text-emerald-400">
                          {examName}
                        </h4>
                        <p className="mt-0.5 line-clamp-2 text-[11px] leading-relaxed text-text-secondary dark:text-slate-400">
                          {stagesText}
                        </p>
                      </div>

                      <div className="mt-2.5 grid grid-cols-3 gap-1 border-t border-border/70 pt-2 text-center text-[10.5px] font-extrabold dark:border-slate-800">
                        <Link
                          href={`/syllabus/${item.slug}`}
                          className="inline-flex items-center justify-center gap-1 rounded-lg border border-border bg-surface py-1 text-text-primary transition hover:border-[#176b3c] hover:text-[#176b3c] dark:border-slate-700 dark:bg-[#0d1c16] dark:text-slate-200"
                        >
                          <BookOpen className="h-3 w-3" /> Syllabus
                        </Link>
                        <Link
                          href={`/pyq?exam=${encodeURIComponent(examName)}`}
                          className="inline-flex items-center justify-center gap-1 rounded-lg bg-[#176b3c] py-1 text-white transition hover:bg-[#125630]"
                        >
                          <CheckSquare className="h-3 w-3" /> PYQs
                        </Link>
                        <Link
                          href="/mock-test"
                          className="inline-flex items-center justify-center gap-1 rounded-lg border border-border bg-surface py-1 text-text-primary transition hover:border-[#176b3c] hover:text-[#176b3c] dark:border-slate-700 dark:bg-[#0d1c16] dark:text-slate-200"
                        >
                          <PlayCircle className="h-3 w-3" /> Mock
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
