export interface AuthorProfile {
  id: string;
  name: string;
  role: string;
  experienceLabel: string;
  verifiedLabel: string;
  location: string;
  expertise: string[];
  bio: string;
  editorialFocus: string;
  email: string;
}

export const AUTHORS_CATALOG: AuthorProfile[] = [
  {
    id: "priyanshi-sahu",
    name: "Priyanshi Sahu",
    role: "Senior SEO Content Writer and Exam Editor",
    experienceLabel: "4+ Years Experience",
    verifiedLabel: "Verified Academic Editor",
    location: "Odisha, India",
    expertise: [
      "Banking Exams",
      "SSC CGL and CHSL",
      "Odisha and Jharkhand State Exams",
      "PCS Prelims and Mains",
      "Exam Oriented Study Strategy",
    ],
    bio: "Priyanshi Sahu is an SEO content writer and editor with 4 years of experience specializing in Banking, SSC, State Exams, and PCS content with a strong exam oriented approach. She focuses on turning official notifications, complex syllabi, and exam patterns into clear, structured, and high utility study guides for serious aspirants.",
    editorialFocus: "Specializes in exam pattern analysis, syllabus decoding, cutoff trends, and actionable preparation roadmaps.",
    email: "editorial@sarjomexam.in",
  },
  {
    id: "kanhu-hembram",
    name: "Sarjom Exam Admin",
    role: "Platform Administrator and Lead Exam Researcher",
    experienceLabel: "Editorial Lead",
    verifiedLabel: "Verified Platform Desk",
    location: "Rairangpur, Mayurbhanj, Odisha",
    expertise: [
      "OSSC and OPSC",
      "JPSC and JSSC",
      "CBT Mock Architecture",
      "PYQ Analytics",
    ],
    bio: "Sarjom Exam Admin oversees editorial accuracy, official recruitment verification, computer based test design, and structured exam intelligence across state and national competitive examinations.",
    editorialFocus: "Leads official source verification, CBT simulation standards, and state exam coverage.",
    email: "contact@sarjomexam.in",
  },
  {
    id: "sarjom-editorial-desk",
    name: "SARJOM Editorial Desk",
    role: "Recruitment Alerts and Verification Team",
    experienceLabel: "Live Desk",
    verifiedLabel: "Official Source Desk",
    location: "Odisha, India",
    expertise: [
      "Admit Cards and Hall Tickets",
      "Exam Schedules and Shifts",
      "Result and Cut Off Updates",
    ],
    bio: "Tracks real time recruitment notices, examination calendars, admit card instructions, and document verification checklists directly from state and central commission portals.",
    editorialFocus: "Delivers timely, verified examination alerts and step by step candidate checklists.",
    email: "support@sarjomexam.in",
  },
];

export function getAuthorById(authorId?: string | null, fallbackName?: string): AuthorProfile {
  if (authorId) {
    const normalizedId = authorId.trim().toLowerCase();
    const found = AUTHORS_CATALOG.find((a) => a.id === normalizedId);
    if (found) return found;
  }
  if (fallbackName) {
    const lowerName = fallbackName.trim().toLowerCase();
    if (lowerName === "kanhu hembram" || lowerName === "sarjom exam admin") {
      return AUTHORS_CATALOG.find((a) => a.id === "kanhu-hembram") || AUTHORS_CATALOG[0];
    }
    const byName = AUTHORS_CATALOG.find(
      (a) => a.name.toLowerCase() === lowerName,
    );
    if (byName) return byName;
  }
  return AUTHORS_CATALOG[0];
}