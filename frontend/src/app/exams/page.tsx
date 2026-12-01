"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { EXAM_UPDATES_CATALOG, getLatestExamUpdatesSorted } from "@/data/examUpdatesCatalog";
import { motion, useReducedMotion } from "framer-motion";
import { Search, ArrowLeft, ArrowRight, Sparkles, X, CheckCircle2 } from "lucide-react";

type ExamBlueprint = {
  id: string;
  title: string;
  category: string;
  conductingBody: string;
  officialPortal: string;
  qualification: string;
  totalMarks: number;
  status: string;
  stages: string[];
  hasPyq: boolean;
};

const examDirectory: ExamBlueprint[] = [
    {
    id: "jssc-jtglcce",
    title: "JSSC JTGLCCE & Graduate Level Recruitment 2026",
    category: "Jharkhand State Competitive Exams",
    conductingBody: "Jharkhand Staff Selection Commission (JSSC)",
    officialPortal: "https://jssc.jharkhand.gov.in",
    qualification: "Graduation / Technical Degree",
    totalMarks: 300,
    status: "Notification Active",
    stages: ["Written CBT Exam", "Document Verification"],
    hasPyq: true
  },
  {
    id: "jpsc-civil-services",
    title: "JPSC Combined Civil Services Examination",
    category: "Jharkhand State Competitive Exams",
    conductingBody: "Jharkhand Public Service Commission (JPSC)",
    officialPortal: "https://www.jpsc.gov.in",
    qualification: "Bachelor Degree",
    totalMarks: 1050,
    status: "Calendar Active",
    stages: ["Prelims", "Mains", "Interview"],
    hasPyq: true
  },{
    id: "ossc-cgl-specialist",
    title: "OSSC CGL Specialist 2025 (Exam: 30/11/2026)",
    category: "Odisha State Competitive Exams",
    conductingBody: "Odisha Staff Selection Commission (OSSC)",
    officialPortal: "https://ossc.gov.in/Public/Pages/Login.aspx",
    qualification: "Graduation / Specialist Qualification",
    totalMarks: 150,
    status: "Admit Card Out • Exam 30/11/2026",
    stages: ["Preliminary Exam (30/11/2026)", "Main Examination", "Document Verification"],
    hasPyq: true
  },
  {
    id: "nda-na",
    title: "NDA & NA (National Defence Academy)",
    category: "Defence & Uniformed Services",
    conductingBody: "Union Public Service Commission (UPSC)",
    officialPortal: "https://upsc.gov.in",
    qualification: "12th Class Pass",
    totalMarks: 900,
    status: "Applications Open",
    stages: ["Written Examination", "SSB Interview", "Medical Examination"],
    hasPyq: true
  },
  {
    id: "cds",
    title: "CDS (Combined Defence Services)",
    category: "Defence & Uniformed Services",
    conductingBody: "Union Public Service Commission (UPSC)",
    officialPortal: "https://upsc.gov.in",
    qualification: "Graduation",
    totalMarks: 300,
    status: "Notification Active",
    stages: ["Written Examination", "SSB Interview", "Medical Board"],
    hasPyq: false
  },
  {
    id: "agniveer-vayu-army",
    title: "Agniveer Vayu / Army / Navy Recruitment",
    category: "Defence & Uniformed Services",
    conductingBody: "Ministry of Defence / Indian Armed Forces",
    officialPortal: "https://agnipathvayu.cdac.in",
    qualification: "10th / 12th Pass",
    totalMarks: 100,
    status: "Active Recruitment",
    stages: ["Online CEE", "Physical Fitness Test", "Medical Exam"],
    hasPyq: false
  },
  {
    id: "gate",
    title: "GATE (Graduate Aptitude Test in Engineering)",
    category: "Engineering, Technical & Medical / PSUs",
    conductingBody: "Indian Institute of Science (IISc) & IITs",
    officialPortal: "https://gate2026.iisc.ac.in",
    qualification: "Bachelor Degree in Engineering",
    totalMarks: 100,
    status: "Registration Open",
    stages: ["Computer Based Test (CBT)"],
    hasPyq: true
  },
  {
    id: "ojee",
    title: "OJEE (Odisha Joint Entrance Examination)",
    category: "Engineering, Technical & Medical / PSUs",
    conductingBody: "OJEE Committee, Government of Odisha",
    officialPortal: "https://ojee.nic.in",
    qualification: "12th / Diploma / Graduate",
    totalMarks: 400,
    status: "Applications Open",
    stages: ["Computer Based Test (CBT)", "Counseling"],
    hasPyq: false
  },
  {
    id: "neet-ug",
    title: "NEET UG (Medical Entrance Examination)",
    category: "Engineering, Technical & Medical / PSUs",
    conductingBody: "National Testing Agency (NTA)",
    officialPortal: "https://neet.nta.nic.in",
    qualification: "12th Pass with PCB",
    totalMarks: 720,
    status: "Cycle Active",
    stages: ["OMR Test", "Counseling"],
    hasPyq: false
  },
  {
    id: "central-university-bed",
    title: "Central University B.Ed Entrance (CUET B.Ed)",
    category: "Teaching & Education Exams",
    conductingBody: "National Testing Agency (NTA)",
    officialPortal: "https://pgcuet.samarth.ac.in",
    qualification: "Bachelor / Master Degree with 50% Marks",
    totalMarks: 400,
    status: "Applications Open",
    stages: ["Computer Based Test (CBT)", "Counseling"],
    hasPyq: false
  },
  {
    id: "ctet",
    title: "Central Teacher Eligibility Test (CTET)",
    category: "Teaching & Education Exams",
    conductingBody: "Central Board of Secondary Education (CBSE)",
    officialPortal: "https://ctet.nic.in",
    qualification: "Senior Secondary / Graduation with B.Ed",
    totalMarks: 150,
    status: "Applications Open",
    stages: ["Paper I", "Paper II"],
    hasPyq: true
  },
  {
    id: "kvs-nvs-recruitment",
    title: "KVS & NVS Teacher Recruitment (PRT / TGT / PGT)",
    category: "Teaching & Education Exams",
    conductingBody: "Kendriya Vidyalaya Sangathan & Navodaya Samiti",
    officialPortal: "https://kvsangathan.nic.in",
    qualification: "Graduation / Post Graduation with B.Ed",
    totalMarks: 180,
    status: "Notification Expected",
    stages: ["CBT Written Exam", "Interview"],
    hasPyq: false
  },
  {
    id: "odisha-junior-regular-teacher",
    title: "Odisha Junior & Regular Teacher Recruitment",
    category: "Teaching & Education Exams",
    conductingBody: "Odisha Sub-ordinate Staff Selection Commission",
    officialPortal: "https://osssc.gov.in",
    qualification: "+2 CT / Graduation with B.Ed & OTET",
    totalMarks: 150,
    status: "Active Recruitment",
    stages: ["CBRE Exam"],
    hasPyq: false
  },
  {
    id: "ugc-net-education",
    title: "UGC NET Education JRF",
    category: "Teaching & Education Exams",
    conductingBody: "National Testing Agency (NTA) & UGC",
    officialPortal: "https://ugcnet.nta.nic.in",
    qualification: "Master Degree in Education (M.Ed)",
    totalMarks: 300,
    status: "Cycle Active",
    stages: ["Paper 1", "Paper 2"],
    hasPyq: true
  },
  {
    id: "ignou-bed-entrance",
    title: "IGNOU B.Ed Entrance Examination",
    category: "Teaching & Education Exams",
    conductingBody: "Indira Gandhi National Open University",
    officialPortal: "https://ignou.ac.in",
    qualification: "Bachelor / Master Degree with 50% Marks",
    totalMarks: 100,
    status: "Applications Open",
    stages: ["Entrance Test", "Counseling"],
    hasPyq: false
  },
  {
    id: "odisha-ct-deled",
    title: "Odisha CT / D.El.Ed Entrance Examination",
    category: "Teaching & Education Exams",
    conductingBody: "Directorate of Teacher Education, Odisha",
    officialPortal: "https://samsodisha.gov.in",
    qualification: "12th with 50% Marks",
    totalMarks: 100,
    status: "Applications Open",
    stages: ["CBT Test", "Counseling"],
    hasPyq: false
  },
  {
    id: "odisha-bed-entrance",
    title: "Odisha B.Ed Entrance Examination",
    category: "Teaching & Education Exams",
    conductingBody: "Higher Education Department, Odisha",
    officialPortal: "https://samsodisha.gov.in",
    qualification: "Bachelor / Master Degree with 50% Marks",
    totalMarks: 100,
    status: "Applications Open",
    stages: ["CBT Test", "Counseling"],
    hasPyq: true
  },
  {
    id: "odisha-osstet",
    title: "Odisha Secondary School Teacher Eligibility Test",
    category: "Teaching & Education Exams",
    conductingBody: "Board of Secondary Education (BSE), Odisha",
    officialPortal: "https://bseodisha.ac.in",
    qualification: "Graduation with B.Ed",
    totalMarks: 150,
    status: "Notification Expected",
    stages: ["Written Examination"],
    hasPyq: false
  },
  {
    id: "opsc-ag-aso",
    title: "OPSC Assistant Section Officer (Advocate General)",
    category: "Odisha State Government Exams",
    conductingBody: "Odisha Public Service Commission (OPSC)",
    officialPortal: "https://opsc.gov.in",
    qualification: "Bachelor Degree",
    totalMarks: 400,
    status: "Applications Open",
    stages: ["Written Exam", "Skill Test"],
    hasPyq: true
  },
  {
    id: "odisha-police-si",
    title: "Odisha Police Sub Inspector",
    category: "Odisha State Government Exams",
    conductingBody: "Odisha Uniformed Services Commission",
    officialPortal: "https://ousssc.odisha.gov.in/",
    qualification: "Bachelor Degree",
    totalMarks: 300,
    status: "Notification Out",
    stages: ["CBT Exam", "PST & PET"],
    hasPyq: true
  },
  {
    id: "opsc-ocs",
    title: "OPSC Odisha Civil Services (OCS)",
    category: "Odisha State Government Exams",
    conductingBody: "Odisha Public Service Commission (OPSC)",
    officialPortal: "https://opsc.gov.in",
    qualification: "Bachelor Degree",
    totalMarks: 2000,
    status: "Exam Calendar Active",
    stages: ["Prelims", "Mains", "Interview"],
    hasPyq: true
  },
  {
    id: "upsc-cse",
    title: "UPSC Civil Services Examination (IAS / IPS)",
    category: "UPSC & Central Civil Services",
    conductingBody: "Union Public Service Commission",
    officialPortal: "https://upsc.gov.in",
    qualification: "Graduate in any discipline",
    totalMarks: 2025,
    status: "Prelims Active",
    stages: ["Prelims", "Mains", "Interview"],
    hasPyq: true
  },
  {
    id: "cuet-pg-eco",
    title: "CUET PG Economics (COQP10)",
    category: "CUET PG & University Entrance",
    conductingBody: "National Testing Agency (NTA)",
    officialPortal: "https://pgcuet.samarth.ac.in",
    qualification: "Bachelor Degree in Economics",
    totalMarks: 400,
    status: "Admissions Open",
    stages: ["Computer Based Test"],
    hasPyq: true
  },
  {
    id: "ugc-net-econ",
    title: "UGC NET Economics JRF",
    category: "CUET PG & University Entrance",
    conductingBody: "NTA & UGC",
    officialPortal: "https://ugcnet.nta.nic.in",
    qualification: "Master Degree in Economics",
    totalMarks: 300,
    status: "Cycle Active",
    stages: ["Paper 1", "Paper 2"],
    hasPyq: true
  },
  {
    id: "ssc-cgl",
    title: "SSC CGL (Combined Graduate Level)",
    category: "Staff Selection Commission (SSC)",
    conductingBody: "Staff Selection Commission",
    officialPortal: "https://ssc.nic.in",
    qualification: "Bachelor Degree",
    totalMarks: 390,
    status: "Tier-1 Active",
    stages: ["Tier-I", "Tier-II"],
    hasPyq: true
  },
  {
    id: "ibps-po",
    title: "IBPS PO / Management Trainee",
    category: "Banking, Insurance & Regulatory Bodies",
    conductingBody: "Institute of Banking Personnel Selection",
    officialPortal: "https://ibps.in",
    qualification: "Graduation",
    totalMarks: 225,
    status: "Mains Active",
    stages: ["Prelims", "Mains", "Interview"],
    hasPyq: false
  },
  {
    id: "rrb-ntpc",
    title: "RRB NTPC (Non-Technical Popular Categories)",
    category: "Railway Recruitment Board (RRB)",
    conductingBody: "Ministry of Railways",
    officialPortal: "https://rrbcdg.gov.in",
    qualification: "12th Pass or Graduation",
    totalMarks: 120,
    status: "CBT Scheduled",
    stages: ["CBT 1", "CBT 2"],
    hasPyq: false
  }
];

export default function ExamsPage() {
  const [selectedUpdateState, setSelectedUpdateState] = useState<"All" | "Odisha" | "Jharkhand" | "All India">("All");
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedExamTitle, setSelectedExamTitle] = useState("");
  const [requestSubmitted, setRequestSubmitted] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [userMsg, setUserMsg] = useState("");

  const categories = [
    { id: "All", label: "All Exam Streams", code: "ALL" },
    { id: "Odisha State Government Exams", label: "Odisha State Govt.", code: "OD" },
    { id: "Odisha State Competitive Exams", label: "OSSC Specialist", code: "OSSC" },
    { id: "Jharkhand State Competitive Exams", label: "Jharkhand State", code: "JH" },
    { id: "UPSC & Central Civil Services", label: "UPSC Civil Services", code: "UPSC" },
    { id: "Staff Selection Commission (SSC)", label: "SSC Exams", code: "SSC" },
    { id: "Banking, Insurance & Regulatory Bodies", label: "Banking & IBPS", code: "IBPS" },
    { id: "Railway Recruitment Board (RRB)", label: "Railways (RRB)", code: "RRB" },
    { id: "Defence & Uniformed Services", label: "Defence & Armed Forces", code: "DEF" },
    { id: "Teaching & Education Exams", label: "Teaching & TET", code: "TET" },
    { id: "CUET PG & University Entrance", label: "UGC NET & CUET PG", code: "NTA" },
    { id: "Engineering, Technical & Medical / PSUs", label: "GATE, OJEE & NEET", code: "ENG" },
  ];

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: examDirectory.length };
    for (const exam of examDirectory) {
      counts[exam.category] = (counts[exam.category] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredExams = useMemo(() => {
    return examDirectory.filter((exam) => {
      const matchesCategory = selectedCategory === "All" || exam.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        exam.title.toLowerCase().includes(q) ||
        exam.conductingBody.toLowerCase().includes(q) ||
        exam.qualification.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handlePyqClick = (exam: ExamBlueprint) => {
    if (exam.hasPyq) {
      window.location.href = `/pyq?exam=${encodeURIComponent(exam.title)}`;
    } else {
      setSelectedExamTitle(exam.title);
      setRequestSubmitted(false);
      setUserEmail("");
      setUserMsg("");
      setModalOpen(true);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRequestSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-background pb-24 text-text-primary transition-colors">
      {/* HERO HEADER */}
      <div className="relative overflow-hidden border-b border-border bg-surface/85 px-4 py-12 shadow-sm sm:py-14">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(18,107,61,0.10),transparent_65%)]" />
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <Link
            href="/"
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-600/30 bg-emerald-500/10 px-4 py-1.5 font-mono text-xs font-bold tracking-wider text-emerald-700 transition hover:bg-emerald-500/20 dark:text-emerald-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>BACK TO HOME</span>
          </Link>

          <h1 className="text-3xl font-extrabold tracking-tight text-text-primary sm:text-5xl">
            Competitive Exams &amp; Recruitment Directory
          </h1>
          <p className="mx-auto mt-3.5 max-w-2xl text-sm leading-relaxed text-text-secondary sm:text-base">
            Explore complete exam patterns, eligibility criteria, stage-wise selection processes, and syllabus details across Odisha State, Jharkhand, and All-India competitive examinations.
          </p>

          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-border bg-background/90 px-5 py-2.5 shadow-sm">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-600" />
              <span className="text-xs font-bold text-text-primary">
                {examDirectory.length} Competitive Exams
              </span>
            </div>
            <span className="text-border">|</span>
            <div className="flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" />
              <span className="text-xs font-bold text-text-primary">
                Official Pattern, Mock Tests &amp; Solved PYQs
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* SPLIT-RAIL EXAM EXPLORER */}
      <div className="mx-auto mt-8 max-w-7xl px-4">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* LEFT STREAM RAIL */}
          <aside
            aria-label="Examination categories"
            className="flex gap-2 overflow-x-auto pb-1 lg:col-span-4 lg:flex-col lg:overflow-visible lg:pb-0 xl:col-span-3"
          >
            {categories.map((cat) => {
              const count = categoryCounts[cat.id] || 0;
              if (count === 0 && cat.id !== "All") return null;
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`flex shrink-0 items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition ${
                    isSelected
                      ? "border-[#126b3d] bg-[#126b3d] text-white shadow-sm"
                      : "border-border bg-surface text-text-primary hover:border-emerald-600/60"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] font-extrabold tracking-wider ${
                        isSelected
                          ? "!bg-white/20 !text-white"
                          : "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                      }`}
                    >
                      {cat.code}
                    </span>
                    <span className="text-xs font-bold sm:text-[13px]">{cat.label}</span>
                  </div>
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-bold ${
                      isSelected
                        ? "!bg-black/25 !text-white"
                        : "bg-background text-text-secondary"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </aside>

          {/* RIGHT SEARCH + EXAM CARDS */}
          <div className="lg:col-span-8 xl:col-span-9">
            <div className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-3.5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary" />
                <input
                  type="text"
                  placeholder="Search by exam name, conducting board, or qualification..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-xl border border-border bg-background py-2.5 pl-10 pr-4 text-sm text-text-primary outline-none transition placeholder:text-text-secondary focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/15"
                />
              </div>
              <div className="shrink-0 px-1 text-right font-mono text-xs font-bold text-text-secondary">
                Showing {filteredExams.length} {filteredExams.length === 1 ? "Exam" : "Exams"}
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
              {filteredExams.length === 0 ? (
                <div className="col-span-full rounded-2xl border border-border bg-surface py-16 text-center">
                  <p className="text-sm font-semibold text-text-secondary">
                    No matching exams found. Try another keyword or select &ldquo;All Exam Streams&rdquo;.
                  </p>
                </div>
              ) : (
                filteredExams.map((exam) => (
                  <motion.article
                    key={exam.id}
                    initial={{ opacity: 1, y: 0 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                    className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-600/60 hover:shadow-md"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-md bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                          {exam.status}
                        </span>
                        <span className="rounded-md border border-border bg-background px-2.5 py-0.5 font-mono text-[11px] font-bold text-text-secondary">
                          Total Marks: {exam.totalMarks}
                        </span>
                      </div>

                      <h3 className="mt-3 text-lg font-extrabold leading-snug text-text-primary transition-colors group-hover:text-emerald-700 dark:group-hover:text-emerald-400">
                        {exam.title}
                      </h3>
                      <p className="mt-1 text-xs font-semibold text-text-secondary">
                        {exam.conductingBody}
                      </p>

                      <div className="mt-4 space-y-2.5 rounded-xl border border-border bg-background/80 p-3.5 text-xs">
                        <div className="flex items-start justify-between gap-3">
                          <span className="shrink-0 text-text-secondary">Eligibility:</span>
                          <span className="text-right font-bold text-text-primary">
                            {exam.qualification}
                          </span>
                        </div>
                        <div className="border-t border-border/60 pt-2">
                          <span className="block text-[11px] text-text-secondary">Selection Process:</span>
                          <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                            {exam.stages.map((stage, idx) => (
                              <span key={stage} className="inline-flex items-center gap-1.5">
                                <span className="rounded-md border border-border bg-surface px-2 py-0.5 text-[11px] font-bold text-text-primary">
                                  {stage}
                                </span>
                                {idx < exam.stages.length - 1 && (
                                  <span className="text-text-secondary">→</span>
                                )}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 grid grid-cols-3 gap-2 border-t border-border pt-4">
                      <Link
                        href={`/exams/details?id=${exam.id}`}
                        className="flex items-center justify-center rounded-xl border border-border bg-background px-2.5 py-2 text-center text-xs font-bold text-text-primary transition hover:border-emerald-600"
                      >
                        Exam Details
                      </Link>
                      <Link
                        href={`/mock-test?exam=${encodeURIComponent(exam.title)}`}
                        className="flex items-center justify-center rounded-xl border border-border bg-background px-2.5 py-2 text-center text-xs font-bold text-text-primary transition hover:border-emerald-600"
                      >
                        Mock Test
                      </Link>
                      <button
                        type="button"
                        onClick={() => handlePyqClick(exam)}
                        className="flex items-center justify-center gap-1 rounded-xl bg-[#126b3d] px-2.5 py-2 text-center text-xs font-bold text-white shadow-sm transition hover:bg-[#059669]"
                      >
                        <span>PYQs</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </motion.article>
                ))
              )}
            </div>
          </div>
        </div>

        {/* OFFICIAL EXAM UPDATES & GUIDES */}
        <section className="mt-14 rounded-3xl border border-border bg-surface p-6 shadow-sm sm:p-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
              OFFICIAL ALERTS &amp; PREPARATION GUIDES
            </p>
            <h2 className="mt-1 text-xl font-extrabold text-text-primary sm:text-2xl">
              Latest Exam Notifications, Admit Cards &amp; Study Plans
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              Stay updated with verified recruitment announcements, admit card download notices, answer keys, and subject-wise preparation strategies.
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              {(["All", "Odisha", "Jharkhand", "All India"] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setSelectedUpdateState(st)}
                  className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                    selectedUpdateState === st
                      ? "bg-[#126b3d] text-white shadow-sm"
                      : "border border-border bg-background text-text-secondary hover:border-emerald-600 hover:text-text-primary"
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-7 grid gap-4 md:grid-cols-2">
            {getLatestExamUpdatesSorted(EXAM_UPDATES_CATALOG).filter(
              (item) => selectedUpdateState === "All" || item.state === selectedUpdateState,
            ).map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-border bg-background p-5 transition hover:border-emerald-600/50"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded-lg bg-slate-900 px-2.5 py-1 font-bold text-white">
                        {item.state}
                      </span>
                      <span className="rounded-lg bg-emerald-500/10 px-2.5 py-1 font-bold text-emerald-700 dark:text-emerald-300">
                        {item.examTag} · {item.kind}
                      </span>
                    </div>
                    <span className="text-text-secondary">{item.publishedOn}</span>
                  </div>
                  <h3 className="mt-3 text-base font-bold text-text-primary">
                    <Link href={`/exams/updates/${item.slug}`} className="transition hover:text-emerald-700 dark:hover:text-emerald-400">
                      {item.title}
                    </Link>
                  </h3>
                  <p className="mt-1 text-[11px] font-medium text-text-secondary">
                    By{" "}
                    <Link href={`/authors/${item.authorId}`} className="font-semibold text-emerald-700 hover:underline dark:text-emerald-400">
                      {item.authorName}
                    </Link>
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-text-secondary">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-2 border-t border-border/70 pt-3 text-xs font-semibold">
                  <Link
                    href={`/exams/updates/${item.slug}`}
                    className="rounded-lg border border-border bg-surface px-3 py-1.5 font-bold text-emerald-700 hover:border-emerald-600 dark:text-emerald-400"
                  >
                    Read Full Update
                  </Link>
                  <Link
                    href={`/syllabus/${item.syllabusSlug}`}
                    className="rounded-lg border border-border bg-surface px-3 py-1.5 text-text-primary hover:border-emerald-600"
                  >
                    Syllabus
                  </Link>
                  <Link
                    href={`/pyq?exam=${encodeURIComponent(item.pyqQuery)}`}
                    className="rounded-lg border border-border bg-surface px-3 py-1.5 text-text-primary hover:border-emerald-600"
                  >
                    PYQs
                  </Link>
                  <Link
                    href={`/mock-test?exam=${encodeURIComponent(item.examTag)}`}
                    className="rounded-lg bg-[#126b3d] px-3 py-1.5 font-bold text-white hover:bg-[#059669]"
                  >
                    Mock Test
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-md rounded-2xl border border-border bg-surface p-6 text-text-primary shadow-2xl">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-lg p-1 text-text-secondary transition hover:bg-background hover:text-text-primary"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-6 text-center">
              <span className="rounded-full border border-amber-500/30 bg-amber-500/15 px-3 py-1 text-xs font-bold uppercase text-amber-700 dark:text-amber-300">
                Paper Update Alert
              </span>
              <h3 className="mt-3 text-xl font-extrabold text-text-primary">
                Previous Papers Coming Soon
              </h3>
              <p className="mt-1 text-xs text-text-secondary">
                Solved question papers for <strong className="text-emerald-700 dark:text-emerald-400">{selectedExamTitle}</strong> are being prepared by our academic team.
              </p>
            </div>

            {requestSubmitted ? (
              <div className="space-y-2 rounded-xl border border-emerald-600/30 bg-emerald-500/10 p-4 text-center">
                <p className="flex items-center justify-center gap-1.5 text-sm font-bold text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Notification Set Successfully</span>
                </p>
                <p className="text-xs text-text-secondary">
                  We will alert you at <strong className="text-text-primary">{userEmail}</strong> as soon as these papers are published.
                </p>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="mt-3 rounded-xl bg-[#126b3d] px-4 py-2 text-xs font-bold text-white"
                >
                  Close Window
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-text-secondary">
                    Your Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="aspirant@example.com"
                    value={userEmail}
                    onChange={(e) => setUserEmail(e.target.value)}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-text-primary outline-none focus:border-emerald-600"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-text-secondary">
                    Which Year or Shift Paper Do You Need?
                  </label>
                  <textarea
                    rows={3}
                    placeholder="E.g., Please upload 2023 and 2024 solved papers..."
                    value={userMsg}
                    onChange={(e) => setUserMsg(e.target.value)}
                    className="w-full resize-none rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-text-primary outline-none focus:border-emerald-600"
                  />
                </div>
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#126b3d] py-3 text-xs font-bold text-white shadow-sm transition hover:bg-[#059669]"
                >
                  <span>Notify Me When Available</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
