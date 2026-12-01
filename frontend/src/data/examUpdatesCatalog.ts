export type ExamStateGroup = "Odisha" | "Jharkhand" | "All India";
export type ExamUpdateKind = "Admit Card" | "Notification" | "Result" | "Exam Calendar" | "Strategy Guide";

export interface ExamFaqItem {
  question: string;
  answer: string;
}

export interface ExamUpdateItem {
  id: string;
  slug: string;
  state: ExamStateGroup;
  examTag: string;
  kind: ExamUpdateKind;
  title: string;
  shortNotice?: string;
  authorId: string;
  authorName: string;
  publishedOn: string;
  metaDescription: string;
  summary: string;
  syllabusSlug: string;
  pyqQuery: string;
  officialPortalLabel: string;
  officialPortalUrl: string;
  noticeImageUrl?: string;
  noticeImageCaption?: string;
  overview: string[];
  examHighlights: string[];
  patternNotes: string[];
  syllabusPoints: string[];
  preparationPlan: string[];
  faqs: ExamFaqItem[];
}

export const EXAM_UPDATES_CATALOG: ExamUpdateItem[] = [
  {
    id: "opsc-aee-civil-prelims-admit-card-2026",
    slug: "opsc-aee-civil-prelims-admit-card-2026",
    state: "Odisha",
    examTag: "OPSC AEE Civil",
    kind: "Admit Card",
    title: "OPSC AEE (Civil) Prelims Admit Card 2026 Out (Advt. No. 07 of 2026 27), Exam on 29 November 2026",
    shortNotice: "OPSC AEE (Civil) Prelims Admit Card 2026 Out, Exam on 29 November 2026",
    authorId: "priyanshi-sahu",
    authorName: "Priyanshi Sahu",
    publishedOn: "November 26, 2026 04:30 PM IST",
    metaDescription: "Odisha Public Service Commission has released the OPSC AEE Civil Prelims Admit Card 2026 under Advt. No. 07 of 2026 27 for 46 posts scheduled on 29 November 2026.",
    summary: "Odisha Public Service Commission has activated the Admission Certificate download link for the Assistant Executive Engineer (Civil) Preliminary Examination under Advt. No. 07 of 2026 27 for 46 vacancies. The Prelims exam will be held on Sunday, 29 November 2026 from 10:00 AM to 11:30 AM across designated centres in Odisha.",
    syllabusSlug: "opsc-aee-civil",
    pyqQuery: "OPSC AEE Civil",
    officialPortalLabel: "OPSC Official Portal (opsc.gov.in)",
    officialPortalUrl: "https://www.opsc.gov.in",
    overview: [
      "Odisha Public Service Commission has released the Prelims Admission Certificate for Assistant Executive Engineer (Civil) recruitment under Advertisement No. 07 of 2026 27.",
      "The recruitment drive covers 46 Assistant Executive Engineer (Civil) posts in Group A of Odisha Engineering Service under the Water Resources Department.",
      "Candidates who submitted valid online applications can download their hall ticket and check roll number, reporting time, and exam centre venue on opsc.gov.in."
    ],
    examHighlights: [
      "Conducting Authority: Odisha Public Service Commission (OPSC)",
      "Post Name: Assistant Executive Engineer (Civil) Group A",
      "Advertisement Number: 07 of 2026 27",
      "Total Vacancies: 46 Posts",
      "Preliminary Exam Date: Sunday, 29 November 2026",
      "Exam Timing: 10:00 AM to 11:30 AM (90 Minutes)"
    ],
    patternNotes: [
      "Paper I (General Awareness): 100 Questions for 100 Marks (Duration: 1 Hour 30 Minutes).",
      "Paper II (Test of Reasoning and Mental Ability 50 Questions / 50 Marks + Mathematics 10th Standard Level 50 Questions / 50 Marks): Total 100 Questions for 100 Marks (Duration: 1 Hour 30 Minutes).",
      "Paper III (Language: English 100 Questions / 100 Marks + Odia 100 Questions / 100 Marks): Total 200 Questions for 200 Marks (Duration: 2 Hours).",
      "Paper IV (Skill Test in Computer Application Practical): 50 Marks (Duration: 1 Hour, Qualifying in nature for candidates shortlisted after the written test).",
      "All written subjects (Papers I, II, III) are Multiple Choice Type carrying 1 mark per question with 0.25 negative marking for each wrong answer. Questions are set in English except the Odia language paper."
    ],
    syllabusPoints: [
      "Paper I General Awareness (100 Marks): (a) Current National events, (b) Current International events, (c) History of British Rules in India and Freedom Struggle, (d) Indian Constitution, (e) Salient features of World Physical Geography, (f) Physical Geography of India & Odisha, (g) Governance, Transparency & Accountability, e-governance, Role of Civil Service in democracy, Indian Economy and issues relating to Planning, Growth, Development and Employment, Poverty Alleviation, Resource Mobilisation and Inflation, (h) Defence & Indian Armed Forces, (i) Scientific Inventions and use of Science in everyday life, Environmental, Ecology, Biodiversity & Climate change, (j) Important National & International Institutions, Organizations and fora.",
      "Paper II (A) Test of Reasoning & Mental Ability (50 Marks): Verbal (Number Series, Alphabet Series, Direction Sense, Coding-decoding, Number Ranking, Arithmetic Reasoning, Problem of Age Calculation) and Non-Verbal (Non-verbal series, Mirror Images, Cubes & Dice, Grouping Identical Figures, Embedded figures).",
      "Paper II (B) Mathematics 10th Standard Level (50 Marks): Arithmetic, Algebra, Mensuration (2D & 3D), Statistics & Probability.",
      "Paper III (A) English Language (100 Marks): Grammar (Verb, Preposition, Adverb, Subject Verb Agreement, Error Correction / Recognition, Tenses, Fill in the Blanks with Articles, Vocabulary, Synonyms, Antonyms), Comprehension, and Sentence Rearrangement.",
      "Paper III (B) ଓଡିଆ / Odia Language (100 Marks): ବ୍ୟାକରଣ (କ୍ରିୟା, ଭ୍ରମ ସଂଶୋଧନ/ଚିହ୍ନଟ, କାଳ: ଅତୀତ/ବର୍ତ୍ତମାନ/ଭବିଷ୍ୟତ, ଭାଷାଜ୍ଞାନ ପରୀକ୍ଷା: ପ୍ରତିଶବ୍ଦ, ବିପରୀତ ଅର୍ଥବୋଧକ ଶବ୍ଦ, କ୍ରିୟା ବିଶେଷଣ, କର୍ଷା-କ୍ରିୟା ସମ୍ୱନ୍ଧ), ଅନୁଛେଦ, ଏବଂ ବାକ୍ୟ ପୁନର୍ବିନ୍ୟାସ.",
      "Paper IV Skill Test in Computer Application Practical (50 Marks, Qualifying): Windows, MS Office (Word, Excel, Power Point), MS Access, and Usage of Internet Services."
    ],
    preparationPlan: [
      "Download and print two clear copies of the OPSC AEE (Civil) Admission Certificate immediately and verify name, roll number, photograph, and venue address.",
      "Keep an original valid photo identity proof such as Aadhaar Card, Voter ID, Driving Licence, or Passport along with two recent passport size photographs.",
      "Revise high weightage Civil Engineering formulas, IS code provisions, and previous OPSC AEE objective papers in the final days before 29 November 2026.",
      "Plan travel in advance and reach the examination centre at least 45 minutes before the reporting time mentioned on the admit card."
    ],
    faqs: [
      {
        question: "When is the OPSC AEE (Civil) Preliminary Examination 2026 scheduled?",
        answer: "The OPSC Assistant Executive Engineer (Civil) Preliminary Examination is scheduled for Sunday, 29 November 2026 from 10:00 AM to 11:30 AM."
      },
      {
        question: "What details are required to download the OPSC AEE (Civil) Admit Card 2026?",
        answer: "Candidates need their PPSAN or Registration Number along with their Date of Birth on the official OPSC portal opsc.gov.in."
      },
      {
        question: "How many vacancies are covered under OPSC AEE (Civil) Advt. No. 07 of 2026 27?",
        answer: "A total of 46 Assistant Executive Engineer (Civil) Group A vacancies are covered under Advertisement No. 07 of 2026 27."
      }
    ]
  },
    {
    id: "ousssc-cpse-2024-omr-schedule-967",
    slug: "ousssc-cpse-2024-written-exam-schedule-notice-967",
    state: "Odisha",
    examTag: "Odisha Police",
    kind: "Exam Calendar",
    title: "OUSSSC CPSE 2024 OMR Written Exam Schedule Out (Notice No. 967), Exam on 26 and 27 December 2026",
    authorId: "priyanshi-sahu",
    authorName: "Priyanshi Sahu",
    publishedOn: "November 25, 2026 07:06 PM IST",
    metaDescription: "Odisha Uniformed Services Staff Selection Commission (OUSSSC) Notice No. 967 dated 25.11.2026 for Combined Police Service Examination (CPSE) 2024 OMR exam dates, timings, and instructions.",
    summary: "OUSSSC issued Notice No. 967 on 25 November 2026 announcing OMR written exam dates on 26 and 27 December 2026 for CPSE 2024.",
    syllabusSlug: "odisha-police-si",
    pyqQuery: "Odisha Police SI",
    officialPortalLabel: "OUSSSC Official Portal",
    officialPortalUrl: "https://ousssc.odisha.gov.in",
    noticeImageUrl: "/notices/ousssc-cpse-2024-notice-967.jpg",
    noticeImageCaption: "OUSSSC Notice No. 967 dated 25.11.2026 for CPSE 2024 OMR Examination Schedule",
    overview: [
      "Odisha Uniformed Services Staff Selection Commission (OUSSSC), Unit 2, Ashok Nagar, Bhubaneswar, has issued Notice No. 967 dated 25.11.2026 announcing the OMR based written examination schedule for the Combined Police Service Examination (CPSE) 2024.",
      "Paper I and Paper II will be held on 26 December 2026 (Saturday) in two sittings, while Paper III (Technical Paper exclusively for Station Officer Fire Service) will be held on 27 December 2026 (Sunday)."
    ],
    examHighlights: [
      "Paper I (General English and Odia Language): 26.12.2026 (Saturday), 1st Sitting from 10:00 AM to 11:30 AM (90 minutes).",
      "Paper II (General Studies): 26.12.2026 (Saturday), 2nd Sitting from 1:30 PM to 4:30 PM (180 minutes).",
      "Paper III (Technical Paper for Station Officer Fire Service only): 27.12.2026 (Sunday) from 10:00 AM to 1:00 PM (180 minutes).",
      "Admit cards must be downloaded and printed from ousssc.odisha.gov.in as per separate schedule; no admit card is sent by post."
    ],
    patternNotes: [
      "The written examination consists of objective multiple choice questions (MCQs) conducted in OMR mode.",
      "Each correct answer carries 1 mark and each wrong answer carries a negative marking of 0.25 mark, with no mark for unanswered questions.",
      "Carry a printed admit card along with original Aadhaar card (or original EPIC, Driving Licence, PAN card, or Passport) to the examination centre."
    ],
    syllabusPoints: [
      "Paper I: General English and Odia Language comprehension, grammar, and usage.",
      "Paper II: General Studies covering history, polity, geography, economy, current affairs, and general awareness.",
      "Paper III: Technical Paper prescribed specifically for Station Officer Fire Service candidates."
    ],
    preparationPlan: [
      "Practice OMR bubble filling discipline alongside timed objective sets so roll number, booklet number, and circles are marked cleanly without errors.",
      "Revise English and Odia language rules for the morning sitting and General Studies topics for the afternoon sitting on 26 December 2026.",
      "Check ousssc.odisha.gov.in regularly for admit card release and any last minute schedule updates."
    ],
    faqs: [
      {
        question: "What are the exam dates for OUSSSC CPSE 2024 written examination?",
        answer: "Paper I and Paper II are scheduled on 26 December 2026 (Saturday) and Paper III (for Station Officer Fire Service) is scheduled on 27 December 2026 (Sunday) as per Notice No. 967 dated 25.11.2026."
      },
      {
        question: "What is the marking scheme for OUSSSC CPSE 2024 OMR exam?",
        answer: "Each correct answer carries 1 mark, each wrong answer carries 0.25 negative mark, and unanswered questions carry 0 mark."
      }
    ]
  },
{
    id: "opsc-aso-recruitment-2026",
    slug: "opsc-aso-recruitment-2026-notification-apply-online-exam-date",
    state: "Odisha",
    examTag: "OPSC",
    kind: "Notification",
    title: "OPSC ASO Recruitment 2026 Notification Out for 340 Group B Posts, Apply Online by 30 November",
    authorId: "sarjom-editorial-desk",
    authorName: "SARJOM Editorial Desk",
    publishedOn: "November 25, 2026 06:00 PM IST",
    metaDescription: "OPSC Assistant Section Officer (ASO) Recruitment 2026 notification for 340 vacancies, online application last date 30 November 2026, written exam date 17 January 2027, eligibility, and syllabus.",
    summary: "Online applications for 340 OPSC Assistant Section Officer Group B posts close on 30 November 2026, with the written examination scheduled for 17 January 2027.",
    syllabusSlug: "opsc-aso",
    pyqQuery: "OPSC ASO",
    officialPortalLabel: "OPSC Official Portal",
    officialPortalUrl: "https://www.opsc.gov.in",
    overview: [
      "Odisha Public Service Commission (OPSC) has invited online applications under Advertisement No. 15 of 2026 27 for 340 Assistant Section Officer (Group B) vacancies in the Odisha Secretariat Service Cadre under the Home Department.",
      "Eligible graduates aged between 21 and 42 years as of 1 January 2026 who can speak, read, and write Odia should complete their registration on opsc.gov.in before 30 November 2026 up to 5:00 PM. The written examination is scheduled for 17 January 2027."
    ],
    examHighlights: [
      "Total Vacancies: 340 Assistant Section Officer Group B posts including 114 vacancies reserved for women.",
      "Application Window: 9 November 2026 to 30 November 2026 via opsc.gov.in.",
      "Pay Scale: Basic pay of Rs. 35,400 in Level 9 Cell 1 under ORSP Rules 2017 plus allowances.",
      "Selection Stages: Objective Written Examination of 400 marks followed by a qualifying Computer Skill Test of 50 marks."
    ],
    patternNotes: [
      "Written examination comprises three objective papers covering General Awareness, Reasoning and Mental Ability, Mathematics, English, and Odia Language.",
      "Negative marking applies to objective papers, so accuracy and disciplined elimination are essential.",
      "Candidates qualifying the written stage appear for the practical Computer Skill Test."
    ],
    syllabusPoints: [
      "Paper I General Awareness: Current national and international events, Odisha history, geography, polity, economy, and general science.",
      "Paper II Reasoning and Mathematics: Logical reasoning, analytical puzzles, arithmetic, algebra, mensuration, and statistics.",
      "Paper III English and Odia Language: Grammar, comprehension, vocabulary, usage, and precis or translation fundamentals."
    ],
    preparationPlan: [
      "Complete the online application form early and save a clean PDF copy of the submitted application.",
      "Solve previous year OPSC ASO papers to understand exact question weightage across General Awareness, Odia, and Mathematics.",
      "Take weekly full length timed mock tests ahead of the 17 January 2027 exam date."
    ],
    faqs: [
      {
        question: "What is the last date to apply for OPSC ASO Recruitment 2026?",
        answer: "The last date to submit the online application on opsc.gov.in is 30 November 2026 up to 5:00 PM."
      },
      {
        question: "When will the OPSC ASO 2026 written examination be held?",
        answer: "The OPSC ASO written examination is scheduled to be conducted on 17 January 2027."
      }
    ]
  },
  {
    id: "ossc-cgl-specialist-nov-2026",
    slug: "ossc-cgl-specialist-schedule-and-cbt-readiness",
    state: "Odisha",
    examTag: "OSSC",
    kind: "Admit Card",
    title: "OSSC CGLRE Specialist Prelims Admit Card Out, Exam on 30 November 2026",
    authorId: "priyanshi-sahu",
    authorName: "Priyanshi Sahu",
    publishedOn: "November 25, 2026 05:30 PM IST",
    metaDescription: "OSSC CGLRE Specialist 2025 preliminary admit card download steps, 30 November 2026 session timings, exam day instructions, and CBT mock practice.",
    summary: "Download the OSSC CGLRE Specialist preliminary admission letter from ossc.gov.in for the 30 November 2026 Computer Based Recruitment Examination.",
    syllabusSlug: "ossc-cgl",
    pyqQuery: "OSSC CGL Specialist",
    officialPortalLabel: "OSSC Official Portal",
    officialPortalUrl: "https://www.ossc.gov.in",
    overview: [
      "Odisha Staff Selection Commission (OSSC) has released the preliminary admission letter for CGLRE Specialist 2025 (Advt. No. 5919/OSSC) on its official website ossc.gov.in.",
      "The preliminary examination is scheduled for 30 November 2026 in two sessions via Computer Based Recruitment Examination mode. Candidates must download their hall tickets early and verify center address, session slot, and reporting instructions."
    ],
    examHighlights: [
      "Exam Date: 30 November 2026 across two CBT sessions (Morning 9:00 AM to 11:30 AM and Afternoon 2:00 PM to 4:30 PM).",
      "Download hall ticket using registered mobile number, username, or registration number along with date of birth.",
      "Carry printed admission letter and original Aadhaar card or valid government photo ID to the test center."
    ],
    patternNotes: [
      "Objective multiple choice questions test speed, conceptual clarity, and elimination accuracy.",
      "Negative marking rewards disciplined attempting where uncertain guesses are avoided.",
      "Reach the examination venue strictly within the reporting window mentioned on the admit card."
    ],
    syllabusPoints: [
      "General Studies: Indian polity, modern history, geography, economy, and current developments.",
      "Odisha Focus: State geography, cultural heritage, sanctuaries, and administrative facts.",
      "Reasoning and Quantitative Aptitude: Series, coding decoding, percentages, ratios, and data interpretation."
    ],
    preparationPlan: [
      "Attempt timed CBT mock tests in the exact session timing allotted on your admission letter.",
      "Revise short formula sheets, Odisha current affairs, and core general studies notes in the final days.",
      "Keep your admit card printout and original photo ID ready the night before 30 November 2026."
    ],
    faqs: [
      {
        question: "When is the OSSC CGLRE Specialist Preliminary Examination 2026?",
        answer: "The OSSC CGLRE Specialist Preliminary Examination will be held on 30 November 2026 in two CBT sessions."
      },
      {
        question: "Where can I download the OSSC CGLRE Specialist admit card?",
        answer: "Visit ossc.gov.in, open the Whats New section, and log in under the CGLRE Specialist 2025 admission letter link."
      }
    ]
  },
  {
    id: "ossc-chsl-specialist-2026",
    slug: "ossc-chsl-10-plus-2-specialist-recruitment-2026-notification",
    state: "Odisha",
    examTag: "OSSC",
    kind: "Notification",
    title: "OSSC CHSL (10+2) Level Specialist Recruitment 2026 Detailed Advertisement Released",
    authorId: "sarjom-editorial-desk",
    authorName: "SARJOM Editorial Desk",
    publishedOn: "November 25, 2026 05:00 PM IST",
    metaDescription: "OSSC Combined Higher Secondary (10+2) Level Recruitment Examination for Specialist Posts 2026 Advt No 4273/OSSC eligibility, stages, and preparation guide.",
    summary: "Odisha Staff Selection Commission published Advt No 4273/OSSC for Combined Higher Secondary 10+2 Specialist Posts across Odisha government departments.",
    syllabusSlug: "ossc-cgl",
    pyqQuery: "OSSC CHSL",
    officialPortalLabel: "OSSC Official Portal",
    officialPortalUrl: "https://www.ossc.gov.in",
    overview: [
      "Odisha Staff Selection Commission has issued the detailed advertisement (Advt. No. 4273/OSSC) for Combined Higher Secondary (10+2) Level or Equivalent Recruitment Examination for Specialist Posts and Services 2026 under various departments of the Government of Odisha.",
      "Candidates who have passed 10+2 or equivalent qualification with required technical or specialist certificates should review post wise eligibility rules and keep their OSSC OTR profile updated."
    ],
    examHighlights: [
      "Advertisement Reference: Advt. No. 4273/OSSC published on ossc.gov.in.",
      "Qualification: Higher Secondary (10+2) or equivalent along with post specific specialist requirements.",
      "Selection Process: Preliminary Examination, Main Written Examination, and Certificate Verification."
    ],
    patternNotes: [
      "Preliminary stage screens candidates on arithmetic, data interpretation, reasoning, current events, and computer awareness.",
      "Main written stage evaluates domain and technical knowledge relevant to the specialist cadre."
    ],
    syllabusPoints: [
      "Arithmetic and Data Interpretation: Percentages, averages, ratios, tables, and graphs.",
      "Logical Reasoning and General Awareness: Analytical puzzles, Odisha current events, and basic science.",
      "Specialist Domain Knowledge: Trade or stream specific concepts prescribed in the official syllabus."
    ],
    preparationPlan: [
      "Read the complete Advt. No. 4273/OSSC PDF carefully to confirm exact post eligibility and reservation rules.",
      "Build daily practice in arithmetic speed, reasoning, and basic computer awareness.",
      "Use previous year OSSC 10+2 level papers to benchmark accuracy."
    ],
    faqs: [
      {
        question: "What is the advertisement number for OSSC CHSL Specialist 2026?",
        answer: "The detailed advertisement is issued under Advt. No. 4273/OSSC on the official OSSC website ossc.gov.in."
      },
      {
        question: "What is the minimum educational qualification for OSSC CHSL Specialist?",
        answer: "Candidates must have passed Higher Secondary (10+2) or an equivalent examination along with the prescribed specialist qualification for the chosen post."
      }
    ]
  },
  {
    id: "ssb-odisha-junior-assistant-clerk-2026",
    slug: "ssb-odisha-junior-assistant-clerk-admit-card-and-cbt-guide",
    state: "Odisha",
    examTag: "SSB Odisha",
    kind: "Admit Card",
    title: "SSB Odisha Junior Assistant and Junior Clerk Admit Card, Shift Timings and CBT Checklist",
    authorId: "sarjom-editorial-desk",
    authorName: "SARJOM Editorial Desk",
    publishedOn: "November 25, 2026 04:30 PM IST",
    metaDescription: "Complete guide for SSB Odisha Junior Assistant and Junior Clerk CBT admit card download steps, shift schedule, exam hall checklist, and mock practice.",
    summary: "Check admit card download steps, shift timings, exam day document checklist, and timed CBT practice for SSB Odisha Junior Assistant and Junior Clerk.",
    syllabusSlug: "ossc-cgl",
    pyqQuery: "Odisha Junior Assistant",
    officialPortalLabel: "SSB Odisha Official Portal",
    officialPortalUrl: "https://ssbodisha.ac.in",
    overview: [
      "State Selection Board (SSB) Odisha conducts the Computer Based Test for Junior Assistant and Junior Clerk recruitment (883 vacancies) across daily examination shifts. Candidates should verify their exact exam date, shift timing, reporting window, and test center address directly from their hall ticket on ssbodisha.ac.in.",
      "Always check the latest notice board on the official SSB Odisha portal before traveling to your center for any revised shift advisories."
    ],
    examHighlights: [
      "Download your hall ticket from ssbodisha.ac.in using your registration credentials and date of birth.",
      "Verify candidate name, roll number, photograph, signature, exam date, shift timing, and center address.",
      "Carry a printed admit card along with a valid government photo ID proof and passport photographs."
    ],
    patternNotes: [
      "Daily CBT shifts run across scheduled two hour slots with strict gate closing times.",
      "Objective multiple choice sections reward steady speed and disciplined avoidance of guesswork."
    ],
    syllabusPoints: [
      "General Knowledge and Current Affairs: Odisha governance, geography, heritage, and national events.",
      "English and Odia Language Comprehension: Grammar, vocabulary, sentence correction, and passage accuracy.",
      "Mathematics, Reasoning and Computer Basics: Arithmetic, series, MS Office, and internet fundamentals."
    ],
    preparationPlan: [
      "Attempt timed CBT mock tests in the exact shift window allotted on your admit card.",
      "Revise basic computer awareness, Odisha static facts, and grammar rules during final revision.",
      "Keep your printed hall ticket and original photo ID ready one evening prior."
    ],
    faqs: [
      {
        question: "Where can I download the SSB Odisha Junior Assistant and Junior Clerk admit card?",
        answer: "Visit the official SSB Odisha portal at ssbodisha.ac.in and log in with your credentials to download and print the hall ticket."
      },
      {
        question: "What documents must I carry to the SSB Odisha CBT center?",
        answer: "Carry a printed admit card, one valid original government photo ID, and recent passport size photographs."
      }
    ]
  },
  {
    id: "jssc-jtglcce-recruitment-2026",
    slug: "jssc-jtglcce-recruitment-2026-611-posts-notification-guide",
    state: "Jharkhand",
    examTag: "JSSC",
    kind: "Notification",
    title: "JSSC JTGLCCE Recruitment 2026 Notification for 611 Technical Graduate Posts, Eligibility and Pattern",
    authorId: "priyanshi-sahu",
    authorName: "Priyanshi Sahu",
    publishedOn: "November 25, 2026 05:45 PM IST",
    metaDescription: "Jharkhand Staff Selection Commission JSSC JTGLCCE 2026 recruitment details for 611 Technical and Special Qualification Graduate posts, eligibility, syllabus, and CBT strategy.",
    summary: "Complete overview of JSSC Technical and Special Qualification Graduate Level Combined Competitive Examination (JTGLCCE) 2026 vacancies, eligibility, and preparation roadmap.",
    syllabusSlug: "ssc-cgl",
    pyqQuery: "JSSC CGL",
    officialPortalLabel: "JSSC Official Portal",
    officialPortalUrl: "https://jssc.jharkhand.gov.in",
    overview: [
      "Jharkhand Staff Selection Commission (JSSC) conducts the Jharkhand Technical and Special Qualification Graduate Level Combined Competitive Examination (JTGLCCE) to recruit qualified graduates across specialized state cadres including inspectors, statistical supervisors, and technical officers.",
      "Candidates preparing for JSSC graduate level examinations should carefully track official notices on jssc.jharkhand.gov.in and align their study plan across general studies, Jharkhand state knowledge, regional language, and technical subject papers."
    ],
    examHighlights: [
      "Conducting Body: Jharkhand Staff Selection Commission (JSSC), Namkum, Ranchi.",
      "Posts Covered: Technical and special qualification graduate posts across Jharkhand government departments.",
      "Age Relaxation: Upper age relaxation applies to Jharkhand domicile reserved categories as per state rules."
    ],
    patternNotes: [
      "JSSC graduate level examinations evaluate language proficiency, general knowledge including Jharkhand state affairs, and specialized subject mastery.",
      "Negative marking makes careful question selection crucial across objective papers."
    ],
    syllabusPoints: [
      "Jharkhand General Knowledge: History, geography, tribal culture, literature, sports, and development schemes of Jharkhand.",
      "General Studies and Science: Indian polity, economy, everyday science, reasoning, and quantitative aptitude.",
      "Language and Technical Subject: Qualifying language paper and core graduation discipline syllabus."
    ],
    preparationPlan: [
      "Dedicate daily revision time to Jharkhand static GK, Santhali/regional cultural heritage, and state economy.",
      "Practice timed objective mock tests covering reasoning, general science, and quantitative aptitude.",
      "Keep all Jharkhand domicile, caste, and graduation certificates verified in advance."
    ],
    faqs: [
      {
        question: "Which website publishes official JSSC JTGLCCE notices and application links?",
        answer: "All official JSSC notifications, corrigenda, and admit card links are published on jssc.jharkhand.gov.in."
      },
      {
        question: "How important is Jharkhand state GK for JSSC graduate level exams?",
        answer: "Jharkhand history, geography, culture, and current state policies carry substantial weightage and can provide a decisive edge."
      }
    ]
  },
  {
    id: "jssc-sahayak-acharya-revised-result-2026",
    slug: "jssc-sahayak-acharya-revised-result-2026-and-dv-update",
    state: "Jharkhand",
    examTag: "JSSC",
    kind: "Result",
    title: "JSSC Sahayak Acharya Revised Result 2026 and Document Verification Update",
    authorId: "sarjom-editorial-desk",
    authorName: "SARJOM Editorial Desk",
    publishedOn: "November 25, 2026 04:15 PM IST",
    metaDescription: "Jharkhand Sahayak Acharya (Trained Assistant Teacher) revised result 2026 update, certificate verification checklist, and district joining instructions.",
    summary: "Check the latest update on JSSC Sahayak Acharya revised result 2026, certificate verification guidelines, and district education office instructions.",
    syllabusSlug: "ctet",
    pyqQuery: "JSSC Teacher",
    officialPortalLabel: "JSSC Official Portal",
    officialPortalUrl: "https://jssc.jharkhand.gov.in",
    overview: [
      "Following the revised result released by the Jharkhand Staff Selection Commission (JSSC) for Sahayak Acharya recruitment, the School Education and Literacy Department has issued clear instructions to district education superintendents regarding certificate verification and appointment formalities.",
      "Shortlisted candidates whose roll numbers appear in the revised merit list must ensure all academic, teacher training, TET, and reservation documents are verified within the prescribed schedule."
    ],
    examHighlights: [
      "Verify your roll number strictly in the latest revised result PDF on jssc.jharkhand.gov.in.",
      "Keep original marksheets, D.El.Ed or B.Ed certificates, JTET/CTET certificates, and local resident certificates ready.",
      "Follow district wise verification notices issued by the District Superintendent of Education."
    ],
    patternNotes: [
      "Final appointment and salary release depend on successful verification of original credentials against application records.",
      "Carry self attested photocopies along with original certificates and valid photo ID."
    ],
    syllabusPoints: [
      "Document Verification File: Matriculation, Intermediate, Graduation, Teacher Training, and TET certificates.",
      "Category and Domicile Records: Valid Jharkhand local resident certificate and caste or EWS certificate in prescribed format."
    ],
    preparationPlan: [
      "Download and save multiple copies of the JSSC revised result PDF and score/notice sheet.",
      "Arrange all original documents in chronological order inside a dedicated verification folder.",
      "Monitor both jssc.jharkhand.gov.in and your allotted district portal for reporting dates."
    ],
    faqs: [
      {
        question: "Where can candidates check the JSSC Sahayak Acharya revised result?",
        answer: "Candidates can check the revised result notice and roll number list on the official JSSC portal at jssc.jharkhand.gov.in."
      },
      {
        question: "What is required after selection in the JSSC revised result list?",
        answer: "Selected candidates must complete certificate verification with original educational, training, TET, and Jharkhand domicile documents."
      }
    ]
  },
  {
    id: "jpsc-civil-services-mains-and-updates-2026",
    slug: "jpsc-combined-civil-services-exam-and-recruitment-updates-2026",
    state: "Jharkhand",
    examTag: "JPSC",
    kind: "Exam Calendar",
    title: "JPSC Combined Civil Services and State Recruitment Updates 2026, Syllabus and Strategy",
    authorId: "sarjom-editorial-desk",
    authorName: "SARJOM Editorial Desk",
    publishedOn: "November 25, 2026 03:30 PM IST",
    metaDescription: "Jharkhand Public Service Commission JPSC Combined Civil Services exam updates, Jharkhand specific GS paper weightage, and preparation strategy.",
    summary: "Review JPSC Combined Civil Services exam structure, Jharkhand specific paper weightage, and answer writing plus objective mock strategy.",
    syllabusSlug: "upsc-cse",
    pyqQuery: "JPSC Civil Services",
    officialPortalLabel: "JPSC Official Portal",
    officialPortalUrl: "https://www.jpsc.gov.in",
    overview: [
      "Jharkhand Public Service Commission (JPSC) conducts the Combined Civil Services Examination along with specialized state recruitments across administrative, forest, medical, and technical services.",
      "For JPSC Civil Services aspirants, dedicated command over Jharkhand history, CNT and SPT tenancy acts, tribal governance, and state economy is essential alongside national general studies."
    ],
    examHighlights: [
      "Official Portal: Check press releases, examination calendars, and OTR notices directly on jpsc.gov.in.",
      "Prelims Structure: Two objective papers including a dedicated paper focused heavily on Jharkhand state subjects.",
      "Mains and Interview: Descriptive papers followed by personality test for final merit."
    ],
    patternNotes: [
      "Prelims GS Paper II tests Jharkhand history, movement, society, culture, land laws, and state policies in depth.",
      "Structured descriptive answers with clear headings and factual precision score well in Mains."
    ],
    syllabusPoints: [
      "Jharkhand History and Governance: Traditional governance systems, tribal movements, and state formation.",
      "Land Laws and State Economy: CNT Act, SPT Act, industrial policy, minerals, and welfare schemes.",
      "National General Studies: Indian polity, economy, geography, environment, and science and technology."
    ],
    preparationPlan: [
      "Keep your JPSC One Time Registration (OTR) profile accurate with updated email and mobile details.",
      "Practice objective general studies tests weekly to maintain accuracy and speed.",
      "Prepare concise state specific notes covering Jharkhand policies, census figures, and administrative bodies."
    ],
    faqs: [
      {
        question: "Where are official JPSC press releases and exam calendars published?",
        answer: "All official press releases, recruitment advertisements, and exam calendars are published on jpsc.gov.in."
      },
      {
        question: "What makes JPSC Civil Services preparation distinct from central exams?",
        answer: "JPSC places high weightage on Jharkhand history, traditional governance, land tenancy laws, and state specific economic development."
      }
    ]
  },
  {
    id: "odisha-police-si-pattern",
    slug: "odisha-police-si-cbt-and-mental-ability-roadmap",
    state: "Odisha",
    examTag: "Odisha Police",
    kind: "Strategy Guide",
    title: "Odisha Police SI CBT and Mental Ability Preparation Roadmap",
    authorId: "sarjom-editorial-desk",
    authorName: "SARJOM Editorial Desk",
    publishedOn: "November 25, 2026 02:30 PM IST",
    metaDescription: "Preparation roadmap for Odisha Police SI written examination covering constitutional awareness, general knowledge, and mental ability.",
    summary: "Align constitutional basics, general knowledge, and reasoning speed with sectional CBT drills.",
    syllabusSlug: "odisha-police-si",
    pyqQuery: "Odisha Police SI",
    officialPortalLabel: "Odisha Police Recruitment Portal",
    officialPortalUrl: "https://ousssc.odisha.gov.in/",
    overview: [
      "Preparing for Odisha Police Sub Inspector recruitment requires steady accuracy in general studies alongside sharp logical and mental ability problem solving.",
      "Pairing written exam readiness with early physical fitness consistency keeps preparation balanced across selection stages."
    ],
    examHighlights: [
      "Prioritize clarity on Indian constitution basics, civic structure, and general awareness.",
      "Build speed with daily reasoning and mental ability drills under a strict timer.",
      "Check official notifications for stage requirements, eligibility rules, and schedule updates."
    ],
    patternNotes: [
      "Balanced performance across sections prevents bottlenecks during timed computer based tests.",
      "Regular sectional tests help identify slow question types early."
    ],
    syllabusPoints: [
      "General Knowledge and Current Affairs: National and Odisha events, governance, and basic science.",
      "Constitutional and Legal Awareness: Fundamental rights, duties, and basic legal principles.",
      "Logical and Mental Ability: Analytical reasoning, spatial sense, number logic, and decision making."
    ],
    preparationPlan: [
      "Alternate between topic practice and timed sectional drills every week.",
      "Keep concise notes on constitutional articles, committees, and recent Odisha developments.",
      "Review every missed reasoning pattern immediately so the same logic does not trip you up again."
    ],
    faqs: [
      {
        question: "How should I balance written exam study and physical preparation?",
        answer: "Fix a dedicated daily slot for physical fitness and keep core academic hours protected for structured syllabus and mock practice."
      },
      {
        question: "Which topics need regular revision for Odisha Police SI?",
        answer: "Constitutional fundamentals, general awareness, Odisha facts, and core reasoning patterns benefit most from frequent revision."
      }
    ]
  },
  {
    id: "ugc-net-economics-guide",
    slug: "ugc-net-economics-core-theory-and-practice-plan",
    state: "All India",
    examTag: "UGC NET",
    kind: "Strategy Guide",
    title: "UGC NET Economics Core Theory and Quantitative Practice Plan",
    authorId: "sarjom-editorial-desk",
    authorName: "SARJOM Editorial Desk",
    publishedOn: "November 25, 2026 01:15 PM IST",
    metaDescription: "Study guide for UGC NET Economics covering microeconomics, macroeconomics, public finance, econometrics, and objective mock practice.",
    summary: "Pair microeconomics, macroeconomics, and public finance concepts with timed objective mock tests.",
    syllabusSlug: "ugc-net-economics",
    pyqQuery: "UGC NET Economics",
    officialPortalLabel: "UGC NET Official Portal",
    officialPortalUrl: "https://ugcnet.nta.nic.in",
    overview: [
      "UGC NET Economics demands deep conceptual command across microeconomics, macroeconomics, international trade, public finance, growth, and quantitative methods.",
      "Connecting theoretical models and graphical/mathematical relationships with objective mock practice builds exam confidence."
    ],
    examHighlights: [
      "Focus on core economic relationships, equilibrium conditions, and policy transmission mechanisms.",
      "Practice assertion reason, match the following, and analytical multiple choice formats.",
      "Revisit foundational definitions and models frequently so concepts stay sharp."
    ],
    patternNotes: [
      "Objective questions test exact conditions, assumptions, and comparative statics across economic models.",
      "Careful reading of assumptions prevents common traps in micro and macro questions."
    ],
    syllabusPoints: [
      "Microeconomics and Macroeconomics: Consumer theory, market structures, IS LM, inflation, and business cycles.",
      "Public Economics and International Trade: Taxation, market failure, trade theories, and balance of payments.",
      "Statistics, Econometrics and Indian Economy: Regression basics, index numbers, growth, and development indicators."
    ],
    preparationPlan: [
      "Cover one core unit at a time with structured notes and solved objective questions.",
      "Take timed mock tests regularly to improve question reading speed and concept recall.",
      "Maintain a dedicated summary sheet of curves, formulas, and key economists or policy milestones."
    ],
    faqs: [
      {
        question: "How do I cover the wide UGC NET Economics syllabus without feeling overwhelmed?",
        answer: "Break the syllabus into core pillars, finish high weightage units first, and reinforce every topic with objective practice questions."
      },
      {
        question: "Where can I practice economics mock tests on SARJOM EXAM?",
        answer: "Open the CBT Mock Test section and select the UGC NET mock test to practice timed questions and review explanations."
      }
    ]
  }
];

export function parsePublishedTimestamp(publishedOn?: string): number {
  if (!publishedOn) return 0;
  const raw = publishedOn.trim();
  // Handle ISO YYYY-MM-DD
  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) {
    const t = Date.parse(raw + "T23:59:59+05:30");
    return Number.isNaN(t) ? 0 : t;
  }
  // Strip trailing IST and parse "Month DD, YYYY HH:MM AM/PM"
  const cleaned = raw.replace(/\s+IST$/i, "").trim();
  const parsed = Date.parse(cleaned + " GMT+0530");
  if (!Number.isNaN(parsed)) return parsed;
  const fallback = Date.parse(cleaned);
  return Number.isNaN(fallback) ? Date.now() : fallback;
}

export function getLatestExamUpdatesSorted(items: ExamUpdateItem[] = EXAM_UPDATES_CATALOG): ExamUpdateItem[] {
  return [...items].sort(
    (a, b) => parsePublishedTimestamp(b.publishedOn) - parsePublishedTimestamp(a.publishedOn),
  );
}