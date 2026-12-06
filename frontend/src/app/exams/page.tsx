"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  ArrowRight,
  X,
  CheckCircle2,
  Filter,
} from "lucide-react";
import {
  EXAM_UPDATES_CATALOG,
  getLatestExamUpdatesSorted,
  type ExamUpdateItem,
} from "@/data/examUpdatesCatalog";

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
    title: "OSSC CGL Specialist (CGLRE)",
    category: "Odisha State Competitive Exams",
    conductingBody: "Odisha Staff Selection Commission (OSSC)",
    officialPortal: "https://ossc.gov.in/Public/Pages/Login.aspx",
    qualification: "Graduation / Specialist Qualification",
    totalMarks: 150,
    status: "Selection Cycle Active",
    stages: ["Preliminary Exam", "Main Examination", "Document Verification"],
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
    id: "osssc-ri-ari-amin",
    title: "OSSSC Revenue Inspector, ARI, Amin & ICDS Supervisor",
    category: "Odisha State Government Exams",
    conductingBody: "Odisha Sub-ordinate Staff Selection Commission (OSSSC)",
    officialPortal: "https://osssc.gov.in",
    qualification: "Graduation / +2 with Computer Knowledge",
    totalMarks: 180,
    status: "Recruitment Active",
    stages: ["Preliminary Exam", "Main Written Exam", "Computer Skill Test"],
    hasPyq: true
  },
  {
    id: "osssc-forest-guard-forester",
    title: "OSSSC Forest Guard, Forester & Livestock Inspector",
    category: "Odisha State Government Exams",
    conductingBody: "Odisha Sub-ordinate Staff Selection Commission (OSSSC)",
    officialPortal: "https://osssc.gov.in",
    qualification: "10th / +2 Science Pass",
    totalMarks: 150,
    status: "Selection Active",
    stages: ["Written CBT Exam", "Physical Standard (PSM)", "Physical Efficiency (PET)"],
    hasPyq: true
  },
  {
    id: "osssc-peo-ja",
    title: "OSSSC Panchayat Executive Officer (PEO) & Junior Assistant",
    category: "Odisha State Government Exams",
    conductingBody: "Odisha Sub-ordinate Staff Selection Commission (OSSSC)",
    officialPortal: "https://osssc.gov.in",
    qualification: "Higher Secondary (+2) with Computer Knowledge",
    totalMarks: 180,
    status: "Calendar Active",
    stages: ["Written Exam", "Computer Skill Test", "Document Verification"],
    hasPyq: true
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
    id: "opsc-aso",
    title: "OPSC ASO (Assistant Section Officer)",
    category: "Odisha State Government Exams",
    conductingBody: "Odisha Public Service Commission (OPSC)",
    officialPortal: "https://opsc.gov.in",
    qualification: "Bachelor Degree with Computer Knowledge",
    totalMarks: 400,
    status: "Calendar Active",
    stages: ["Written Exam (Paper I, II & III)", "Computer Skill Test", "Document Verification"],
    hasPyq: true
  },
  {
    id: "opsc-ag-aso",
    title: "OPSC AG ASO (Advocate General Office)",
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
    id: "ssc-chsl",
    title: "SSC Combined Higher Secondary Level (SSC CHSL)",
    category: "Staff Selection Commission (SSC)",
    conductingBody: "Staff Selection Commission (SSC)",
    officialPortal: "https://ssc.gov.in",
    qualification: "12th Class (10+2) Pass",
    totalMarks: 360,
    status: "Tier-I Active",
    stages: ["Tier-I CBT", "Tier-II CBT", "Typing / Skill Test"],
    hasPyq: true
  },
  {
    id: "ssc-mts-havaldar",
    title: "SSC Multi-Tasking Staff & Havaldar (SSC MTS)",
    category: "Staff Selection Commission (SSC)",
    conductingBody: "Staff Selection Commission (SSC)",
    officialPortal: "https://ssc.gov.in",
    qualification: "Matriculation (10th Pass)",
    totalMarks: 150,
    status: "Cycle Active",
    stages: ["Session I & II CBT", "PET / PST (Havaldar)"],
    hasPyq: true
  },
  {
    id: "ssc-cpo",
    title: "SSC Sub-Inspector in Delhi Police & CAPFs (SSC CPO)",
    category: "Staff Selection Commission (SSC)",
    conductingBody: "Staff Selection Commission (SSC)",
    officialPortal: "https://ssc.gov.in",
    qualification: "Bachelor Degree",
    totalMarks: 400,
    status: "Tier-I Active",
    stages: ["Paper I CBT", "PST / PET", "Paper II English CBT"],
    hasPyq: true
  },
  {
    id: "ssc-gd",
    title: "SSC Constable (GD) in CAPFs, SSF & Assam Rifles",
    category: "Staff Selection Commission (SSC)",
    conductingBody: "Staff Selection Commission (SSC)",
    officialPortal: "https://ssc.gov.in",
    qualification: "Matriculation (10th Pass)",
    totalMarks: 160,
    status: "Recruitment Active",
    stages: ["CBT Exam (160 Marks)", "PET / PST", "Medical Exam"],
    hasPyq: true
  },
  {
    id: "sbi-po",
    title: "SBI Probationary Officer (SBI PO)",
    category: "Banking, Insurance & Regulatory Bodies",
    conductingBody: "State Bank of India (SBI)",
    officialPortal: "https://sbi.co.in/web/careers",
    qualification: "Graduation in any discipline",
    totalMarks: 250,
    status: "Cycle Active",
    stages: ["Prelims", "Mains (Obj + Desc)", "Interview & Group Exercises"],
    hasPyq: true
  },
  {
    id: "ibps-clerk",
    title: "IBPS Clerk (Customer Service Associate)",
    category: "Banking, Insurance & Regulatory Bodies",
    conductingBody: "Institute of Banking Personnel Selection (IBPS)",
    officialPortal: "https://ibps.in",
    qualification: "Graduation with Local Language",
    totalMarks: 200,
    status: "Cycle Active",
    stages: ["Prelims", "Mains CBT", "Language Proficiency Test"],
    hasPyq: true
  },
  {
    id: "rbi-grade-b",
    title: "RBI Grade B Officer (General)",
    category: "Banking, Insurance & Regulatory Bodies",
    conductingBody: "Reserve Bank of India (RBI)",
    officialPortal: "https://opportunities.rbi.org.in",
    qualification: "Graduation with 60% Marks",
    totalMarks: 375,
    status: "Notification Active",
    stages: ["Phase I CBT", "Phase II (ESI, English & FM)", "Interview"],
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
    id: "rrb-group-d",
    title: "RRB Level 1 (Group D) Recruitment",
    category: "Railway Recruitment Board (RRB)",
    conductingBody: "Railway Recruitment Boards (RRBs)",
    officialPortal: "https://rrbcdg.gov.in",
    qualification: "10th Pass / ITI (NCVT)",
    totalMarks: 100,
    status: "Recruitment Active",
    stages: ["Computer Based Test (CBT)", "Physical Efficiency Test (PET)", "Document Verification"],
    hasPyq: true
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

const STREAM_OPTIONS = [
  { id: "All", label: "All Exam Streams" },
  { id: "Odisha State Government Exams", label: "Odisha State Govt." },
  { id: "Odisha State Competitive Exams", label: "OSSC Specialist" },
  { id: "Jharkhand State Competitive Exams", label: "Jharkhand State" },
  { id: "UPSC & Central Civil Services", label: "UPSC Civil Services" },
  { id: "Staff Selection Commission (SSC)", label: "SSC Exams" },
  { id: "Banking, Insurance & Regulatory Bodies", label: "Banking & IBPS" },
  { id: "Railway Recruitment Board (RRB)", label: "Railways (RRB)" },
  { id: "Defence & Uniformed Services", label: "Defence & Armed Forces" },
  { id: "Teaching & Education Exams", label: "Teaching & TET" },
  { id: "CUET PG & University Entrance", label: "UGC NET & CUET PG" },
  { id: "Engineering, Technical & Medical / PSUs", label: "GATE, OJEE & NEET" },
];

const SHORT_STREAM_TAG: Record<string, string> = {
  "Odisha State Government Exams": "STATE GOVT.",
  "Odisha State Competitive Exams": "OSSC SPECIALIST",
  "Jharkhand State Competitive Exams": "STATE GOVT.",
  "UPSC & Central Civil Services": "UPSC",
  "Staff Selection Commission (SSC)": "SSC",
  "Banking, Insurance & Regulatory Bodies": "BANKING & IBPS",
  "Railway Recruitment Board (RRB)": "RAILWAYS (RRB)",
  "Defence & Uniformed Services": "DEFENCE",
  "Teaching & Education Exams": "TEACHING & TET",
  "CUET PG & University Entrance": "NTA / UGC NET",
  "Engineering, Technical & Medical / PSUs": "TECHNICAL & ENTRANCE",
};

function findLiveUpdateForExam(exam: ExamBlueprint, updates: ExamUpdateItem[]): ExamUpdateItem | null {
  const idSlug = exam.id.toLowerCase();
  const cleanTitle = exam.title.replace(/\s*\(Exam:\s*[^)]+\)/i, "").toLowerCase();

  for (const u of updates) {
    const uSlug = (u.syllabusSlug || u.slug || "").toLowerCase();
    const uTag = (u.examTag || "").toLowerCase();
    const uTitle = (u.title || "").toLowerCase();

    if (uSlug && (uSlug === idSlug || uSlug.includes(idSlug) || idSlug.includes(uSlug))) {
      return u;
    }
    if (idSlug === "opsc-ag-aso" && (uTag.includes("opsc aso") || uTitle.includes("opsc aso"))) {
      return u;
    }
    if (idSlug === "ossc-cgl-specialist" && uTitle.includes("cglre specialist")) {
      return u;
    }
    if (uTag.length >= 4 && cleanTitle.includes(uTag)) {
      return u;
    }
  }
  return null;
}

function formatLiveStatusBadge(kind: ExamUpdateItem["kind"]): string {
  switch (kind) {
    case "Admit Card":
      return "LIVE · ADMIT CARD OUT";
    case "Notification":
      return "LIVE · NOTIFICATION OUT";
    case "Exam Calendar":
      return "LIVE · EXAM DATE OUT";
    case "Result":
      return "LIVE · RESULT OUT";
    default:
      return "NEW STUDY GUIDE";
  }
}

export default function ExamsPage() {
  const [liveUpdates, setLiveUpdates] = useState<ExamUpdateItem[]>(() =>
    getLatestExamUpdatesSorted(EXAM_UPDATES_CATALOG),
  );

  useEffect(() => {
    let active = true;
    fetch("/api/updates", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (active && data?.success && Array.isArray(data.updates) && data.updates.length > 0) {
          setLiveUpdates(getLatestExamUpdatesSorted(data.updates));
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedScope, setSelectedScope] = useState<"ALL" | "ODISHA" | "JHARKHAND" | "CENTRAL">("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedExamTitle, setSelectedExamTitle] = useState("");
  const [requestSubmitted, setRequestSubmitted] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [userMsg, setUserMsg] = useState("");

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: examDirectory.length };
    for (const exam of examDirectory) {
      counts[exam.category] = (counts[exam.category] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredExams = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return examDirectory.filter((exam) => {
      if (selectedCategory !== "All" && exam.category !== selectedCategory) return false;

      if (selectedScope === "ODISHA") {
        const isOdisha = /odisha|opsc|ossc|osssc|ousssc|ojee/i.test(
          `${exam.title} ${exam.category} ${exam.conductingBody}`,
        );
        if (!isOdisha) return false;
      } else if (selectedScope === "JHARKHAND") {
        const isJh = /jharkhand|jssc|jpsc/i.test(
          `${exam.title} ${exam.category} ${exam.conductingBody}`,
        );
        if (!isJh) return false;
      } else if (selectedScope === "CENTRAL") {
        const isRegional = /odisha|opsc|ossc|osssc|ousssc|ojee|jharkhand|jssc|jpsc/i.test(
          `${exam.title} ${exam.category} ${exam.conductingBody}`,
        );
        if (isRegional) return false;
      }

      if (!q) return true;
      return (
        exam.title.toLowerCase().includes(q) ||
        exam.conductingBody.toLowerCase().includes(q) ||
        exam.qualification.toLowerCase().includes(q) ||
        exam.category.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, selectedScope, searchQuery]);

  const hasActiveFilter =
    selectedCategory !== "All" || selectedScope !== "ALL" || searchQuery.trim().length > 0;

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
      {/* HERO HEADER (CLEAN, NO EXTRA PILL) */}
      <div className="relative overflow-hidden border-b border-border bg-surface/85 px-4 py-10 shadow-xs sm:py-12">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(18,107,61,0.10),transparent_65%)]" />
        <div className="relative z-10 mx-auto max-w-6xl text-center">
          <h1 className="text-2xl font-black tracking-tight text-text-primary sm:text-4xl lg:text-[40px]">
            Competitive Exams Directory &amp; Cut-Offs
          </h1>
          <p className="mx-auto mt-3 max-w-5xl text-sm leading-relaxed text-text-secondary sm:text-[15px] lg:whitespace-nowrap">
            Check eligibility criteria, selection stages, category cut-offs, and direct links to syllabus trackers, PYQs, and mock tests.
          </p>

        </div>
      </div>

      {/* UNIFIED FILTER TOOLBAR + 3-COLUMN GRID */}
      <main className="mx-auto max-w-7xl px-4 pt-7 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-border bg-surface p-3.5 shadow-xs">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-text-secondary" />
              <input
                type="text"
                placeholder="Search by exam name, conducting board, or qualification..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-border bg-background py-2.5 pr-9 pl-10 text-xs font-medium text-text-primary outline-none transition focus:border-[#126b3d] sm:text-sm"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-text-secondary hover:bg-surface hover:text-text-primary"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Stream Category Dropdown */}
            <div className="relative sm:w-64 lg:w-64">
              <Filter className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#126b3d] dark:text-emerald-400" />
              <select
                aria-label="Filter by exam stream"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full cursor-pointer appearance-none rounded-xl border border-border bg-background py-2.5 pr-8 pl-9 text-xs font-extrabold text-text-primary outline-none transition focus:border-[#126b3d]"
              >
                {STREAM_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label} ({categoryCounts[opt.id] || 0})
                  </option>
                ))}
              </select>
              <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-[10px] font-bold text-text-secondary">
                ▼
              </span>
            </div>

            {/* Scope Filter Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: "ALL", label: "All" },
                { id: "ODISHA", label: "Odisha" },
                { id: "JHARKHAND", label: "Jharkhand" },
                { id: "CENTRAL", label: "All India" },
              ].map((sc) => {
                const active = selectedScope === sc.id;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() =>
                      setSelectedScope(sc.id as "ALL" | "ODISHA" | "JHARKHAND" | "CENTRAL")
                    }
                    className={`rounded-xl px-3.5 py-2 text-xs font-extrabold transition ${
                      active
                        ? "bg-[#126b3d] text-white shadow-2xs"
                        : "border border-border bg-background text-text-secondary hover:border-emerald-600 hover:text-text-primary"
                    }`}
                  >
                    {sc.label}
                  </button>
                );
              })}
            </div>
          </div>

{hasActiveFilter && (
            <div className="mt-2.5 flex justify-end border-t border-border/70 pt-2 text-xs">
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setSelectedScope("ALL");
                  setSearchQuery("");
                }}
                className="font-bold text-[#126b3d] hover:underline dark:text-emerald-400"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>

        {/* 3-COLUMN EXAM CARDS */}
        {filteredExams.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-border bg-surface py-16 text-center">
            <p className="text-sm font-semibold text-text-secondary">
              No matching exams found. Try another keyword or reset filters.
            </p>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredExams.map((exam) => {
              const cleanTitle = exam.title.replace(/\s*\(Exam:\s*[^)]+\)/i, "").trim();
              const matchedUpdate = findLiveUpdateForExam(exam, liveUpdates);
              const streamBadge = SHORT_STREAM_TAG[exam.category] || "COMPETITIVE EXAM";

              return (
                <article
                  key={exam.id}
                  className="group flex flex-col justify-between rounded-2xl border border-border bg-surface p-5 shadow-2xs transition hover:-translate-y-0.5 hover:border-emerald-600/60 hover:shadow-md"
                >
                  <div className="flex flex-1 flex-col">
                    {/* Top Row: Real Live Update Pill (ONLY if live update exists) OR Clean Stream Tag */}
                    <div className="flex items-center justify-between gap-2">
                      {matchedUpdate ? (
                        <Link
                          href={`/exams/updates/${encodeURIComponent(matchedUpdate.slug)}`}
                          title={matchedUpdate.title}
                          className="inline-flex items-center gap-1.5 rounded-md bg-[#126b3d] px-2.5 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider text-white transition hover:bg-[#0e5731]"
                        >
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-300" />
                          <span>{formatLiveStatusBadge(matchedUpdate.kind)}</span>
                        </Link>
                      ) : (
                        <span className="rounded-md bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                          {streamBadge}
                        </span>
                      )}

                      <span className="shrink-0 rounded-md border border-border bg-background px-2.5 py-0.5 font-mono text-[11px] font-bold text-text-secondary">
                        {exam.totalMarks} Marks
                      </span>
                    </div>

                    <div className="mt-3 min-h-[64px]">
                      <h2 className="line-clamp-2 text-base font-extrabold leading-snug text-text-primary transition-colors group-hover:text-[#126b3d] dark:group-hover:text-emerald-400">
                        <Link href={`/exams/details?id=${encodeURIComponent(exam.id)}`}>
                          {cleanTitle}
                        </Link>
                      </h2>
                      <p className="mt-1 truncate text-xs font-semibold text-text-secondary">
                        {exam.conductingBody}
                      </p>
                    </div>

                    <div className="mt-3.5 flex flex-1 flex-col justify-between space-y-3 rounded-xl border border-border bg-background/80 p-3.5 text-xs">
                      <div>
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-text-secondary">
                          Minimum Eligibility
                        </span>
                        <p
                          title={exam.qualification}
                          className="mt-0.5 truncate font-bold text-text-primary"
                        >
                          {exam.qualification}
                        </p>
                      </div>

                      <div className="border-t border-border/60 pt-2.5">
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-text-secondary">
                          Selection Process
                        </span>
                        <ol className="mt-1.5 space-y-1">
                          {exam.stages.map((stage, idx) => (
                            <li
                              key={stage}
                              className="flex items-center gap-2 text-[11px] font-bold text-text-primary"
                            >
                              <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#126b3d]/15 font-mono text-[10px] font-extrabold text-[#126b3d] dark:text-emerald-300">
                                {idx + 1}
                              </span>
                              <span className="truncate">
                                {stage.replace(/\s*\(30\/11\/2026\)/, "")}
                              </span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </div>
                  </div>

                  {/* Clean Zero-Overflow Action Footer */}
                  <div className="mt-5 space-y-2 border-t border-border pt-3.5">
                    <Link
                      href={`/exams/details?id=${encodeURIComponent(exam.id)}`}
                      className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#126b3d] px-3.5 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#0e5731]"
                    >
                      <span>View Cut-Offs &amp; Pattern</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>

                    <div className="grid grid-cols-3 gap-1.5">
                      <Link
                        href={`/syllabus/${encodeURIComponent(exam.id)}`}
                        className="flex items-center justify-center rounded-lg border border-border bg-background px-2 py-1.5 text-[11px] font-bold text-text-primary transition hover:border-emerald-600 hover:text-[#126b3d]"
                      >
                        Syllabus
                      </Link>
                      <button
                        type="button"
                        onClick={() => handlePyqClick(exam)}
                        className="flex items-center justify-center rounded-lg border border-border bg-background px-2 py-1.5 text-[11px] font-bold text-text-primary transition hover:border-emerald-600 hover:text-[#126b3d]"
                      >
                        PYQs
                      </button>
                      <Link
                        href={`/mock-test?exam=${encodeURIComponent(cleanTitle)}`}
                        className="flex items-center justify-center rounded-lg border border-border bg-background px-2 py-1.5 text-[11px] font-bold text-text-primary transition hover:border-emerald-600 hover:text-[#126b3d]"
                      >
                        Mock Test
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* COMPACT LINK TO DEDICATED UPDATES HUB */}
        <section className="mt-12 rounded-2xl border border-emerald-600/25 bg-surface p-5 shadow-xs sm:flex sm:items-center sm:justify-between sm:p-6">
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
              LIVE EXAM ALERTS &amp; STUDY GUIDES
            </span>
            <h2 className="mt-1 text-base font-extrabold text-text-primary sm:text-lg">
              Tracking Admit Cards, Exam Dates &amp; Recruitment Notices?
            </h2>
            <p className="mt-1 text-xs text-text-secondary sm:text-sm">
              Visit our dedicated Updates Hub for verified admit card links, exam schedules, results, and preparation roadmaps.
            </p>
          </div>
          <Link
            href="/updates"
            className="mt-4 inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#126b3d] px-4 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-[#059669] sm:mt-0"
          >
            <span>Explore Updates Hub</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </section>
      </main>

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
                Explore 56 Verified PYQ Papers
              </h3>
              <p className="mt-1 text-xs text-text-secondary">
                Solved question papers for{" "}
                <strong className="text-emerald-700 dark:text-emerald-400">
                  {selectedExamTitle}
                </strong>{" "}
                are being prepared by our academic team.
              </p>
            </div>

            {requestSubmitted ? (
              <div className="space-y-2 rounded-xl border border-emerald-600/30 bg-emerald-500/10 p-4 text-center">
                <p className="flex items-center justify-center gap-1.5 text-sm font-bold text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Notification Set Successfully</span>
                </p>
                <p className="text-xs text-text-secondary">
                  We will alert you at <strong className="text-text-primary">{userEmail}</strong> as
                  soon as these papers are published.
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
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#126b3d] py-3 text-xs font-bold text-white shadow-xs transition hover:bg-[#059669]"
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
