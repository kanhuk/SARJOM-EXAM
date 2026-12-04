export interface ToolSeoItem {
  slug: string;
  tabId: string;
  title: string;
  h1: string;
  description: string;
  keywords: string[];
}

export const TOOL_SEO_CATALOG: ToolSeoItem[] = [
  {
    slug: "age-eligibility",
    tabId: "age",
    title: "Odisha & Central Exam Age Eligibility Calculator 2026 (OPSC, OUSSSC, UPSC, SSC)",
    h1: "Exam Age & Attempts Eligibility Calculator",
    description: "Check exact age limit, category relaxation (UR, SEBC, SC/ST, Women), and remaining attempts for OPSC OCS, OPSC ASO, OUSSSC Odisha Police SI, OSSC CGL, UPSC CSE, and SSC CGL.",
    keywords: ["Odisha Police SI age calculator", "OPSC ASO age limit calculator", "OUSSSC age eligibility", "UPSC age and attempts calculator", "OSSC CGL age calculator"],
  },
  {
    slug: "score-calculator",
    tabId: "score",
    title: "Negative Marking & Net Score Calculator (0.25, 0.33, 0.50 Rules)",
    h1: "Exam Score & Negative Marking Calculator",
    description: "Calculate exact net marks, accuracy percentage, and negative marking deductions for OPSC, OSSC, OUSSSC, UPSC Prelims, SSC CGL, and Banking CBT exams.",
    keywords: ["negative marking calculator", "OPSC score calculator", "OSSC net marks calculator", "UPSC prelims score calculator"],
  },
  {
    slug: "answer-key-calculator",
    tabId: "keyparser",
    title: "OSSC, SSC & RRB Answer Key HTML Auto Score Parser 2026",
    h1: "Answer Key HTML Auto Score Calculator",
    description: "Paste your official OSSC, SSC CGL, CHSL, or RRB response sheet HTML to calculate attempted, right, wrong, and net marks instantly in your browser.",
    keywords: ["OSSC answer key score calculator", "SSC answer key marks calculator", "RRB response sheet parser", "HTML answer key checker"],
  },
  {
    slug: "photo-resizer",
    tabId: "photo",
    title: "Odisha Exam Photo & Signature Size Converter in KB (OPSC, OSSC, OUSSSC, UPSC)",
    h1: "Official Photo & Signature Studio (KB & Pixel Resizer)",
    description: "Resize passport photo and signature to exact pixel dimensions and KB limits (20KB–50KB, 10KB–20KB) with Name & Date stamp for OPSC, OSSC, OSSSC, OUSSSC, UPSC, and SSC forms.",
    keywords: ["Odisha exam photo size converter KB", "OPSC photo signature resizer", "OSSC photo size KB", "UPSC photo name date maker"],
  },
  {
    slug: "digital-omr",
    tabId: "omr",
    title: "Interactive Digital OMR Sheet & Auto-Grader (50, 100, 150 Questions)",
    h1: "Digital OMR Practice Sheet & Auto-Grader",
    description: "Practice offline PYQ PDFs on a real 50, 100, or 150-question digital OMR bubble sheet with answer key grading and printable PDF export.",
    keywords: ["online OMR sheet for practice", "digital OMR bubble sheet", "OPSC OMR practice sheet", "UPSC OMR auto grader"],
  },
  {
    slug: "mains-writing-pad",
    tabId: "mains",
    title: "UPSC & OPSC Mains Answer Writing Pad with Word Counter & Timer",
    h1: "Mains Answer Writing & Word Limit Pad",
    description: "Practice 150, 250, and 500-word UPSC CSE and OPSC OCS Mains answers with live word limit pacing, WPM tracker, and countdown timer.",
    keywords: ["UPSC mains answer writing pad", "OPSC OCS mains word counter", "online mains answer timer"],
  },
  {
    slug: "active-recall-flashcards",
    tabId: "flashcards",
    title: "Odisha GK, Polity & Economy Active Recall Flashcards",
    h1: "Active Recall Revision Flashcards",
    description: "Master high-yield Odisha GK, Indian Polity, Economy, and Static facts using spaced-repetition active recall flashcards.",
    keywords: ["Odisha GK flashcards", "OPSC revision flashcards", "UPSC polity active recall cards"],
  },
  {
    slug: "pomodoro-study-timer",
    tabId: "pomodoro",
    title: "Deep-Focus Study Pomodoro Timer with Brown Noise",
    h1: "Deep-Focus Study Timer & Ambient Brown Noise",
    description: "Stay focused during long competitive exam study sessions with 25m, 50m, and 90m Pomodoro blocks and built-in ambient brown noise.",
    keywords: ["study pomodoro timer with brown noise", "exam focus timer", "UPSC study session timer"],
  },
  {
    slug: "typing-test-35-wpm",
    tabId: "typing",
    title: "35 WPM Government Exam Typing Skill Test (OSSC, OSSSC, SSC, High Court)",
    h1: "35 WPM Typing Speed & Accuracy Test",
    description: "Practice official 35 WPM computer skill typing tests with live Net WPM, accuracy percentage, and error tracking for OSSC, OSSSC, and SSC exams.",
    keywords: ["35 WPM typing test online", "OSSC typing skill test", "OSSSC computer typing test", "SSC typing speed test"],
  },
  {
    slug: "quant-speed-drill",
    tabId: "quant",
    title: "60-Second Quant & Mental Math Speed Drill for SSC, Banking & OSSC",
    h1: "Quantitative Aptitude Speed Drill",
    description: "Sharpen your calculation speed for percentages, ratios, squares, and simplifications with 60-second timed arithmetic sprints.",
    keywords: ["quant speed drill", "mental math test for SSC banking", "OSSC arithmetic speed practice"],
  },
  {
    slug: "dv-document-checklist",
    tabId: "dv",
    title: "Odisha & Central Govt Exam Document Verification (DV) Checklist",
    h1: "Document Verification (DV) Folder Checklist",
    description: "Complete printable checklist for SEBC/Caste, Resident, Employment Exchange, Matriculation, and Graduation certificates for OPSC, OSSC, OSSSC, and UPSC DV.",
    keywords: ["Odisha exam DV document checklist", "OSSC document verification list", "OPSC DV certificate checklist"],
  },
  {
    slug: "study-planner",
    tabId: "planner",
    title: "Daily Syllabus & Revision Pace Planner for Competitive Exams",
    h1: "Syllabus Completion & Revision Pace Planner",
    description: "Calculate exact daily study hours and topic targets required to finish your syllabus and 3 revision cycles before exam day.",
    keywords: ["exam study planner calculator", "OPSC syllabus completion planner", "UPSC revision pace calculator"],
  },
];

export function findToolBySlug(slug: string): ToolSeoItem | undefined {
  return TOOL_SEO_CATALOG.find((t) => t.slug === slug);
}
