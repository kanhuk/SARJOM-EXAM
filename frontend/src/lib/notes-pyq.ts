export interface NotePyqRef {
  pyqId: string;
  label: string;
  exam?: string;
}

export interface NoteSection {
  id: string;
  heading: string;
  subTopic?: string;
  body: string;
  keyPoints?: string[];
  trapNote?: string;
  pyqRefs?: NotePyqRef[];
}

export interface NoteDocument {
  id: string;
  slug: string;
  subject: string;
  chapter: string;
  topic: string;
  subTopic?: string;
  examTags: string[];
  language: "en" | "or" | "bilingual";
  status: "draft" | "published";
  summary: string;
  sources: string[];
  sections: NoteSection[];
  updatedAt?: string;
}

export const ALL_EXAM_SUBJECTS = [
  "Polity",
  "History",
  "Geography",
  "Economics",
  "English Grammar",
  "Odia",
  "General Science",
  "Environment",
  "Current Affairs",
  "Reasoning & Quant",
] as const;

export function buildPyqDeepLink(pyqId: string, exam?: string): string {
  const params = new URLSearchParams();
  if (pyqId) params.set("q", pyqId);
  if (exam) params.set("exam", exam);
  params.set("focus", "1");
  return `/pyq?${params.toString()}`;
}

export function parseInlinePyqTokens(text: string): Array<
  | { type: "text"; value: string }
  | { type: "pyq"; pyqId: string; label: string }
> {
  const parts: Array<
    | { type: "text"; value: string }
    | { type: "pyq"; pyqId: string; label: string }
  > = [];
  const regex = /\[\[pyq:([^|\]]+)\|([^\]]+)\]\]/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push({ type: "text", value: text.slice(lastIndex, match.index) });
    }
    parts.push({
      type: "pyq",
      pyqId: match[1].trim(),
      label: match[2].trim(),
    });
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push({ type: "text", value: text.slice(lastIndex) });
  }
  return parts;
}

export const STARTER_NOTES: NoteDocument[] = [
{
    id: "starter-polity-fr",
    slug: "polity-fundamental-rights-art-21",
    subject: "Polity",
    chapter: "Fundamental Rights",
    topic: "Article 21 & Right to Privacy",
    subTopic: "Due Process & Puttaswamy",
    examTags: ["OPSC", "Odisha Police SI", "OAS", "UPSC"],
    language: "bilingual",
    status: "published",
    summary: "Protection of life and personal liberty with landmark cases and PYQ hooks.",
    sources: ["Indian Polity Notes", "Odisha Exam Compendium"],
    sections: [
      {
        id: "sec-1",
        heading: "Core Scope & Due Process Shift",
        subTopic: "Maneka Gandhi Case",
        body: "Article 21 applies to both citizens and foreigners. After Maneka Gandhi (1978), procedure must be fair, just, and reasonable. [[pyq:si-2024-art21|PYQ · Odisha Police SI 2024]]",
        trapNote: "Not suspended during National Emergency (44th Amendment, Article 359).",
      },
      {
        id: "sec-2",
        heading: "Right to Privacy (Puttaswamy Verdict)",
        subTopic: "9-Judge Bench",
        body: "Recognised as an intrinsic part of Article 21 by a 9-judge bench in 2017. [[pyq:ocs-2023-privacy|PYQ · OPSC OCS 2023]]",
      },
    ],
  },
{
    id: "starter-history-1857",
    slug: "history-revolt-1857-odisha",
    subject: "History",
    chapter: "Modern India",
    topic: "1857 Revolt & Odisha Context",
    subTopic: "Sambalpur & Khordha",
    examTags: ["OSSC", "OSSSC", "Odisha Police SI"],
    language: "bilingual",
    status: "published",
    summary: "Key leaders, causes, and regional resistance across Sambalpur and Khordha.",
    sources: ["Spectrum Summary", "Odisha History Notes"],
    sections: [
      {
        id: "sec-1",
        heading: "Regional Leadership",
        subTopic: "Veer Surendra Sai",
        body: "Veer Surendra Sai led prolonged resistance in Sambalpur alongside Chakra Bisoi in Kandhamal. [[pyq:ossc-2024-1857|PYQ · OSSC 2024]]",
        trapNote: "Distinguish Paika Rebellion (1817) from the 1857 uprising.",
      },
    ],
  },
{
    id: "starter-grammar-voice",
    slug: "english-grammar-active-passive-exceptions",
    subject: "English Grammar",
    chapter: "Voice",
    topic: "Prepositional Exceptions in Passive Voice",
    subTopic: "Non-By Verbs",
    examTags: ["OSSC CGL", "RI/ARI", "Odisha Police SI"],
    language: "en",
    status: "published",
    summary: "Verbs that take prepositions other than 'by' in passive construction.",
    sources: ["Standard Grammar Notes"],
    sections: [
      {
        id: "sec-1",
        heading: "High-Frequency Verb Pairs",
        subTopic: "Known to / Satisfied with",
        body: "Known to, satisfied with, contained in, surprised at, married to. [[pyq:si-2024-voice|PYQ · Odisha Police SI 2024]]",
        trapNote: "Avoid 'by' with 'know' or 'satisfy' in error-spotting questions.",
      },
    ],
  },
{
    id: "starter-opsc-aso-reasoning-cd",
    slug: "opsc-aso-reasoning-coding-decoding",
    subject: "Reasoning & Quant",
    chapter: "OPSC ASO Reasoning (2015-2025)",
    topic: "Coding-Decoding & Letter Shifts",
    subTopic: "Word-to-Number & Forward/Reverse Shift",
    examTags: ["OPSC ASO 2015", "OPSC ASO 2019", "OPSC ASO 2022", "OPSC AG ASO 2025"],
    language: "en",
    status: "published",
    summary: "High-frequency OPSC ASO Reasoning rules for positional sums, opposite pairs, and consonant/vowel codes.",
    sources: ["OPSC ASO Paper 2 Audits (2015, 2019, 2022, 2025)"],
    sections: [
      {
        id: "sec-cd-1",
        heading: "Positional Value & Opposite-Letter Codes",
        subTopic: "A=1..Z=26 & Reverse Sum",
        body: "Check direct alphabetical sum first, then reverse-alphabet sum (27 - pos) and vowel-only offsets. [[pyq:opsc-aso-2022-p2-cd|PYQ · OPSC ASO 2022]]",
        trapNote: "In word-to-number codes, verify whether constants are added per letter or once to the total.",
      },
      {
        id: "sec-cd-2",
        heading: "Multi-Year Trend Across ASO Papers",
        subTopic: "2015 vs 2019 vs 2022 vs 2025",
        body: "Coding-decoding remains a top-weightage Paper 2 pillar across all cycles including AG ASO 2025. [[pyq:opsc-ag-aso-2025-p2-cd|PYQ · OPSC AG ASO 2025]]",
      },
    ],
  },
{
    id: "starter-opsc-aso-reasoning-dice",
    slug: "opsc-aso-reasoning-cubes-dice",
    subject: "Reasoning & Quant",
    chapter: "OPSC ASO Reasoning (2015-2025)",
    topic: "Cubes, Dice & Painted Solids",
    subTopic: "Opposite Faces & Corner Removal",
    examTags: ["OPSC ASO 2015", "OPSC ASO 2019", "OPSC ASO 2022", "OPSC AG ASO 2025"],
    language: "en",
    status: "published",
    summary: "Rotated dice comparison, open-dice folding, and painted-cube face counts for OPSC ASO.",
    sources: ["OPSC ASO Paper 2 Audits (2015, 2019, 2022, 2025)"],
    sections: [
      {
        id: "sec-dice-1",
        heading: "Common-Face Rotation Rule",
        subTopic: "1 Common vs 2 Common Faces",
        body: "When one face matches across two views, read clockwise from that face to pair opposites. [[pyq:opsc-ag-aso-2025-p2-dice|PYQ · OPSC AG ASO 2025]]",
        trapNote: "Always check whether unpainted bottom faces or removed corner columns are excluded in 2022-style solids.",
      },
    ],
  },
{
    id: "starter-opsc-aso-reasoning-blood",
    slug: "opsc-aso-reasoning-blood-relations",
    subject: "Reasoning & Quant",
    chapter: "OPSC ASO Reasoning (2015-2025)",
    topic: "Blood Relations & Family Trees",
    subTopic: "Pointing Statements & Generation Gaps",
    examTags: ["OPSC ASO 2019", "OPSC ASO 2022"],
    language: "en",
    status: "published",
    summary: "Generation-level diagramming for maternal/paternal chains and introductory statements.",
    sources: ["OPSC ASO 2019 & 2022 Paper 2 Audits"],
    sections: [
      {
        id: "sec-br-1",
        heading: "Anchor-First Decoding",
        subTopic: "My ... Phrase Split",
        body: "Start from the speaker's anchor ('my mother's brother') and map gender only when explicitly stated or inferable. [[pyq:opsc-aso-2019-p2-br|PYQ · OPSC ASO 2019]]",
        trapNote: "Never assume a cousin's or spouse's gender from name alone.",
      },
    ],
  },
{
    id: "complete-opsc-aso-eng-rc",
    slug: "opsc-aso-english-reading-comprehension",
    subject: "English Grammar",
    chapter: "OPSC ASO English (Paper 3)",
    topic: "Reading Comprehension & Core Sentence Meaning",
    subTopic: "Inference, Tone & Elimination",
    examTags: ["OPSC ASO 2015", "OPSC ASO 2019", "OPSC ASO 2022", "OPSC AG ASO 2025"],
    language: "en",
    status: "published",
    summary: "Complete Paper 3 guide for passage inference, central-claim questions, and sentence-meaning PYQs without outside assumptions.",
    sources: ["OPSC ASO Paper 3 Audits (2015, 2019, 2022, 2025)"],
    sections: [
      {
        id: "sec-rc-1",
        heading: "1. Direct vs Inferred Meaning (Core Concept)",
        subTopic: "Textual Boundary Rule",
        body: "In OPSC ASO Paper 3, reading comprehension and sentence-meaning questions test whether you can separate what the author explicitly states from what is merely plausible in general life. A valid inference must be strictly forced by the premises in the passage; extreme qualifiers like 'always', 'never', 'only', or 'completely' are usually traps unless the passage itself uses absolute framing. [[pyq:opsc-aso-2019-p3-en-026|PYQ · OPSC ASO 2019]]",
        keyPoints: [
          "Read the question stem first to decide between factual recall, inference, or author's attitude.",
          "Eliminate choices that introduce new entities (e.g., policy names, budgets) absent from the text.",
          "For single-sentence meaning questions, paraphrase the metaphor into plain prose before checking options."
        ],
        trapNote: "Outside general knowledge is the #1 trap in ASO RC: a true real-world statement can still be wrong if unsupported by the passage."
      },
      {
        id: "sec-rc-2",
        heading: "2. Multi-Paragraph Passage Strategy & Revision Sheet",
        subTopic: "Paragraph Role Mapping",
        body: "Treat longer passages (common in 2015, 2019, 2022, and AG ASO 2025 sets) as a chain of functions: opening hook, contrast/problem, evidence, and conclusion. Spend 10 seconds tagging each paragraph's role so detail questions map directly to their paragraph instead of re-reading the entire passage.",
        keyPoints: [
          "Contrast markers (however, yet, although, rather) usually carry the examiner's favourite question.",
          "Keep vocabulary-in-context anchored to the immediate clause, not dictionary defaults."
        ],
        trapNote: "Do not confuse a cited counter-argument with the author's final stand. [[pyq:upsc-2026-csat-q8|PYQ · UPSC CSE Prelims 2026]]"
      }
    ]
  },
{
    id: "complete-opsc-aso-eng-grammar",
    slug: "opsc-aso-english-grammar-voice-prepositions",
    subject: "English Grammar",
    chapter: "OPSC ASO English (Paper 3)",
    topic: "Voice, Prepositional Exceptions & Error Spotting",
    subTopic: "Non-By Passives & Agreement",
    examTags: ["OPSC ASO 2015", "OPSC ASO 2019", "OPSC ASO 2022", "OPSC AG ASO 2025"],
    language: "en",
    status: "published",
    summary: "Full grammar note covering passive-voice preposition shifts, subject-verb traps, and high-yield error-spotting rules.",
    sources: ["OPSC ASO Paper 3 Grammar Notes"],
    sections: [
      {
        id: "sec-gr-1",
        heading: "1. Passive Voice Preposition Shifts",
        subTopic: "Verb + Fixed Preposition",
        body: "Standard textbook rules teach 'by + agent' for passive voice, but competitive exams heavily test verbs that pair with other prepositions in passive structures: known to, satisfied with, contained in, surprised at, astonished at, vexed with (a person) / at (a thing), and married to. Always preserve tense, aspect, and modal polarity when converting active to passive. [[pyq:si-2024-voice|PYQ · Odisha Police SI 2024]]",
        keyPoints: [
          "Active: 'The facts surprised us.' -> Passive: 'We were surprised at the facts.'",
          "Active: 'This book contains five chapters.' -> Passive: 'Five chapters are contained in this book.'",
          "Imperative requests use 'requested to' or 'advised to' rather than mechanical 'let' when tone matters."
        ],
        trapNote: "Changing tense (e.g., past simple to present perfect) during voice conversion is an instant elimination."
      },
      {
        id: "sec-gr-2",
        heading: "2. Subject-Verb Agreement & Modifier Traps",
        subTopic: "Proximity vs Head Noun",
        body: "Intervening prepositional phrases ('along with', 'as well as', 'in addition to') do not change the grammatical number of the subject. In correlative pairs ('neither...nor', 'either...or', 'not only...but also'), the verb agrees with the nearer subject. For dangling participles, verify that the logical doer immediately follows the comma.",
        keyPoints: [
          "Singular head + 'as well as' + plural noun -> singular verb.",
          "Check pronoun antecedent number ('each', 'every', 'none' context) before fixing verb tense."
        ],
        trapNote: "Never rely on ear-feel for collective nouns; check whether the sentence stresses unity or individual action. [[pyq:pyq-d7eca341-cf3d-493b-954d-27caa560ba43|PYQ · UPSC CSE Prelims 2023]]"
      }
    ]
  },
{
    id: "complete-polity-historical-framing",
    slug: "polity-historical-background-making-of-constitution",
    subject: "Polity",
    chapter: "Indian Polity · Historical Background & Framing",
    topic: "Acts, Constituent Assembly & Salient Features",
    subTopic: "1773-1947 Acts & Borrowed Features",
    examTags: ["OPSC", "OPSC ASO", "Odisha Police SI", "UPSC"],
    language: "bilingual",
    status: "published",
    summary: "Complete exam note covering Company Rule vs Crown Rule acts, Constituent Assembly committees, and borrowed constitutional features.",
    sources: ["Indian Polity Notes", "Exam Compendium"],
    sections: [
      {
        id: "sec-pol-hist-1",
        heading: "1. Company Rule (1773-1858) vs Crown Rule (1858-1947)",
        subTopic: "Regulating Act to Independence Act",
        body: "The Regulating Act of 1773 designated the Governor of Bengal as Governor-General of Bengal and created the Supreme Court at Calcutta. Charter Act 1833 centralised law-making under the Governor-General of India, while Charter Act 1853 introduced open competition for civil services. Under Crown Rule, GOI Act 1909 introduced communal representation, GOI Act 1919 introduced dyarchy in provinces, and GOI Act 1935 established provincial autonomy, a federal court, and bicameralism in six provinces. [[pyq:si-2024-acts|PYQ · Odisha Police SI 2024]]",
        keyPoints: [
          "1909 = Morley-Minto (separate electorate for Muslims); 1919 = Montagu-Chelmsford (dyarchy).",
          "1935 Act forms the structural skeleton of the 1950 Constitution."
        ],
        trapNote: "Dyarchy was abolished in provinces by GOI Act 1935 and proposed at the Centre (never implemented)."
      },
      {
        id: "sec-pol-hist-2",
        heading: "2. Constituent Assembly, Committees & Key Features",
        subTopic: "Drafting Committee & Sources",
        body: "Dr. Sachchidananda Sinha was temporary president; Dr. Rajendra Prasad was elected President, and B.N. Rau served as Constitutional Advisor. The Drafting Committee (7 members, chaired by Dr. B.R. Ambedkar) prepared the draft. Major features blend rigidity and flexibility, parliamentary system (UK), judicial review/FRs (US), DPSP (Ireland), and federation with strong Centre (Canada).",
        keyPoints: [
          "Adopted on 26 November 1949; commenced on 26 January 1950.",
          "42nd Amendment (1976) is known as the Mini-Constitution."
        ],
        trapNote: "Do not confuse Cabinet Mission Plan (1946) with Cripps Mission (1942). [[pyq:pyq-1c1db8c3-1505-4e55-8234-0cee0a8f0807|PYQ · UPSC CSE Prelims 2023]]"
      }
    ]
  },
{
    id: "complete-polity-preamble-citizenship",
    slug: "polity-preamble-union-citizenship",
    subject: "Polity",
    chapter: "Indian Polity · Preamble, Union & Citizenship",
    topic: "Preamble, Articles 1-11 & Amendment Power",
    subTopic: "Kesavananda Bharati & Citizenship Modes",
    examTags: ["OPSC", "OPSC ASO", "UPSC"],
    language: "bilingual",
    status: "published",
    summary: "Preamble keywords, amendability doctrine, reorganization of states, and acquisition/termination of citizenship.",
    sources: ["Indian Polity Notes"],
    sections: [
      {
        id: "sec-pol-pre-1",
        heading: "1. Preamble & Basic Structure Doctrine",
        subTopic: "42nd Amendment (1976)",
        body: "Based on Nehru's Objectives Resolution, the Preamble declares India a sovereign, socialist, secular, democratic republic ensuring justice, liberty, equality, and fraternity. Amended only once (42nd Amendment, 1976) adding socialist, secular, and integrity. In Kesavananda Bharati (1973), the Supreme Court held the Preamble is part of the Constitution and amendable under Article 368 without altering its basic structure. [[pyq:ocs-2023-preamble|PYQ · OPSC OCS 2023]]",
        keyPoints: [
          "Berubari Union (1960): earlier held not part of Constitution; overruled in 1973.",
          "Justice order: Social, Economic, Political."
        ],
        trapNote: "Preamble is neither a source of power to the legislature nor a prohibition upon its powers."
      },
      {
        id: "sec-pol-cit-1",
        heading: "2. Articles 1-4 (States) & Citizenship Act, 1955",
        subTopic: "Article 3 & Single Citizenship",
        body: "Parliament can alter state boundaries or form new states under Article 3 by simple majority (not treated as constitutional amendment under Article 368). Citizenship is acquired by birth, descent, registration, naturalisation, or incorporation of territory, and lost by renunciation, termination, or deprivation.",
        keyPoints: [
          "President's prior recommendation is required before introducing an Article 3 bill.",
          "OCI cardholders do not get voting rights or Article 16 public employment parity."
        ],
        trapNote: "Cession of Indian territory to a foreign state requires a constitutional amendment (Article 368). [[pyq:upsc-2022-gs1-q13|PYQ · UPSC CSE Prelims 2022]]"
      }
    ]
  },
{
    id: "complete-polity-fr-dpsp-fd",
    slug: "polity-fundamental-rights-dpsp-duties",
    subject: "Polity",
    chapter: "Indian Polity · FR, DPSP & Fundamental Duties",
    topic: "Articles 12-51A, Writs & Conflicts",
    subTopic: "FR vs DPSP & Verma Committee",
    examTags: ["OPSC", "OPSC ASO", "Odisha Police SI", "UPSC"],
    language: "bilingual",
    status: "published",
    summary: "Complete synthesis of Fundamental Rights (Part III), DPSP (Part IV), and Fundamental Duties (Part IVA) with exam traps.",
    sources: ["Indian Polity Notes"],
    sections: [
      {
        id: "sec-pol-fr-1",
        heading: "1. Fundamental Rights & Writ Jurisdiction",
        subTopic: "Articles 14, 19, 21, 32",
        body: "Articles 15, 16, 19, 29, and 30 belong only to citizens; Articles 14, 20, 21, 21A, 22, 23, 24, 25-28 apply to both citizens and foreigners. Article 32 empowers the Supreme Court to issue five writs (Habeas Corpus, Mandamus, Prohibition, Certiorari, Quo-Warranto). High Courts have wider writ scope under Article 226 (also for non-FR legal rights). [[pyq:si-2024-art21|PYQ · Odisha Police SI 2024]]",
        keyPoints: [
          "Articles 20 and 21 cannot be suspended even during National Emergency.",
          "Right to Property moved from Art. 19(1)(f)/31 to Art. 300A (44th Amendment, 1978)."
        ],
        trapNote: "Mandamus cannot be issued against the President, Governors, or private individuals/contracts."
      },
      {
        id: "sec-pol-dpsp-1",
        heading: "2. DPSP & 11 Fundamental Duties",
        subTopic: "Socialist, Gandhian, Liberal-Intellectual",
        body: "DPSPs are non-justiciable directives guiding governance. Key amendments: 42nd (Art. 39A, 43A, 48A), 44th (Art. 38), 86th (Art. 45 early childhood + 11th duty under Art. 51A(k)), and 97th (Art. 43B cooperative societies). Fundamental Duties were added on Swaran Singh Committee recommendations.",
        keyPoints: [
          "Art. 40: Village Panchayats; Art. 44: Uniform Civil Code; Art. 50: Separation of judiciary from executive.",
          "Fundamental Duties are enforceable only via parliamentary legislation."
        ],
        trapNote: "Swaran Singh Committee had recommended penalty/punishment for non-compliance, which was not adopted. [[pyq:pyq-a47e9022-9315-425d-946f-78957d9fca82|PYQ · UPSC CSE Prelims 2023]]"
      }
    ]
  },
{
    id: "complete-polity-union-state-exec",
    slug: "polity-president-parliament-governor",
    subject: "Polity",
    chapter: "Indian Polity · Union & State Executive/Legislature",
    topic: "President, Ordinance, Parliament & Governor",
    subTopic: "Vetoes, Money Bills & Anti-Defection",
    examTags: ["OPSC", "OPSC ASO", "UPSC"],
    language: "bilingual",
    status: "published",
    summary: "Executive powers, veto types, legislative procedures, parliamentary committees, and Governor's discretionary powers.",
    sources: ["Indian Polity Notes"],
    sections: [
      {
        id: "sec-pol-exec-1",
        heading: "1. President, Vetoes & Ordinance Power",
        subTopic: "Articles 52-78 & 123",
        body: "Electoral college includes elected MPs and elected MLAs of States and UTs of Delhi & Puducherry (nominated members and MLCs excluded). President holds absolute, suspensive, and pocket veto (no pocket veto on Constitutional Amendment Bills under 24th Amendment). Ordinances under Article 123 have co-extensive force with Parliament laws and must be approved within 6 weeks of reassembly.",
        keyPoints: [
          "Money Bill (Art. 110): introduced only in Lok Sabha with President's prior recommendation.",
          "Joint sitting (Art. 108) does not apply to Money Bills or Constitutional Amendment Bills."
        ],
        trapNote: "Governor has no suspensive-override equivalent if reserving a bill for President's consideration (Art. 201). [[pyq:pyq-83825fe1-8f3b-42e7-8c2c-bccfbac97ca4|PYQ · UPSC CSE Prelims 2023]]"
      },
      {
        id: "sec-pol-parl-1",
        heading: "2. Parliamentary Devices & 10th Schedule",
        subTopic: "Motions & Anti-Defection",
        body: "No-confidence motion requires 50 members' support and lies only in Lok Sabha. Under the 10th Schedule (52nd & 91st Amendments), disqualification is decided by the Presiding Officer (subject to judicial review per Kihoto Hollohan). PAC (22 members, all from Parliament, chaired by Opposition) and Estimates Committee (30 members, Lok Sabha only) are key financial committees.",
        keyPoints: [
          "Zero Hour is an Indian innovation (not mentioned in Rules of Procedure).",
          "Independent members are disqualified if they join any political party after election."
        ],
        trapNote: "Merger protection requires at least two-thirds of the legislature party members to agree. [[pyq:upsc-2022-gs1-q20|PYQ · UPSC CSE Prelims 2022]]"
      }
    ]
  },
{
    id: "complete-polity-judiciary-federalism",
    slug: "polity-judiciary-centre-state-panchayati-raj",
    subject: "Polity",
    chapter: "Indian Polity · Judiciary, Federalism & Local Govt",
    topic: "Supreme Court, Tribunals, 73rd/74th Amendments",
    subTopic: "Collegium, Schedules & Finance Commission",
    examTags: ["OPSC", "OPSC ASO", "Odisha Police SI", "UPSC"],
    language: "bilingual",
    status: "published",
    summary: "Judicial review, federal relations, constitutional bodies, and Panchayati Raj / Municipalities provisions.",
    sources: ["Indian Polity Notes"],
    sections: [
      {
        id: "sec-pol-jud-1",
        heading: "1. Supreme Court, High Courts & Federal Balance",
        subTopic: "Articles 124-147 & 245-263",
        body: "Original jurisdiction covers Centre-State/inter-state disputes; advisory jurisdiction under Article 143 is non-binding. Seventh Schedule divides subjects into Union, State, and Concurrent Lists (residuary powers rest with Parliament under Art. 248). Sarkaria and Punchhi Commissions examined Centre-State relations.",
        keyPoints: [
          "Finance Commission (Art. 280) is quasi-judicial and constituted every 5 years.",
          "Inter-State Council (Art. 263) is established by the President."
        ],
        trapNote: "CAG audits Union and State accounts, but does not audit local bodies directly in the same manner as state budgets. [[pyq:upsc-2026-csat-q44|PYQ · UPSC CSE Prelims 2026]]"
      },
      {
        id: "sec-pol-pri-1",
        heading: "2. Panchayati Raj (73rd) & Municipalities (74th)",
        subTopic: "11th & 12th Schedules",
        body: "Constitutionalised in 1992 (effective 1993). Gram Sabha is the mandatory foundation; state election commissions conduct panchayat/municipal polls, and state finance commissions review revenue sharing. PESA Act (1996) extends Part IX to Scheduled Areas.",
        keyPoints: [
          "11th Schedule: 29 subjects; 12th Schedule: 18 subjects.",
          "Mandatory reservation for SCs/STs in proportion to population and at least one-third (many states 50%) for women."
        ],
        trapNote: "If dissolved before term, fresh elections must occur within 6 months; reconstituted body serves only the remainder term. [[pyq:pyq-0aa88837-97d4-4bc1-92f3-502476466282|PYQ · UPSC CSE Prelims 2023]]"
      }
    ]
  },
{
    id: "complete-polity-emergency-provisions",
    slug: "polity-emergency-provisions-352-356-360",
    subject: "Polity",
    chapter: "Indian Polity · Emergency Provisions",
    topic: "National, State & Financial Emergency",
    subTopic: "Articles 352, 356, 358, 359 & 360",
    examTags: ["OPSC", "OPSC ASO", "Odisha Police SI", "UPSC"],
    language: "bilingual",
    status: "published",
    summary: "Complete breakdown of Part XVIII emergency triggers, parliamentary approvals, fundamental-rights impact, and revocations.",
    sources: ["Indian Polity Notes"],
    sections: [
      {
        id: "sec-pol-em-1",
        heading: "1. National Emergency (Art. 352) vs President's Rule (Art. 356)",
        subTopic: "Approval, Duration & Federal Impact",
        body: "National Emergency can be proclaimed on grounds of war, external aggression, or armed rebellion (substituted for internal disturbance by the 44th Amendment, 1978) on written cabinet advice. Both Houses must approve within 1 month; once approved, it lasts 6 months and can be extended indefinitely in 6-month blocks. President's Rule (Art. 356 / Art. 365) requires approval within 2 months and runs in 6-month intervals up to 3 years (subject to 44th Amendment conditions). [[pyq:opsc-aso-2019-p1-em|PYQ · OPSC ASO 2019]]",
        keyPoints: [
          "Statutory resolution for discontinuing National Emergency requires simple majority in Lok Sabha only (1/10th MPs can requisition a special sitting).",
          "During President's Rule, the High Court's powers are not suspended."
        ],
        trapNote: "Financial Emergency (Art. 360) has never been proclaimed in India; approval window is 2 months with no maximum duration."
      },
      {
        id: "sec-pol-em-2",
        heading: "2. Effect on Fundamental Rights (Articles 358 & 359)",
        subTopic: "Automatic vs Presidential Suspension",
        body: "Article 358 automatically suspends Article 19 only during external National Emergency (war or external aggression), not armed rebellion. Article 359 authorises the President to suspend enforcement of specified Fundamental Rights by order, except Articles 20 and 21 (44th Amendment). [[pyq:si-2024-art21|PYQ · Odisha Police SI 2024]]",
        keyPoints: [
          "Laws made during Art. 358 operation lose immunity after emergency ends except for things already done."
        ],
        trapNote: "Do not treat Art. 358 and Art. 359 as identical; Art. 358 is restricted to Art. 19 and external emergency."
      }
    ]
  },
{
    id: "complete-polity-amendments-master",
    slug: "polity-constitutional-amendments-master",
    subject: "Polity",
    chapter: "Indian Polity · Amendment of the Constitution",
    topic: "Article 368 Procedure & Landmark Amendments",
    subTopic: "1st to 106th-Style Checkpoints",
    examTags: ["OPSC", "OPSC ASO", "Odisha Police SI", "UPSC"],
    language: "bilingual",
    status: "published",
    summary: "Amendment mechanics, three parliamentary majorities, no joint sitting rule, and high-yield constitutional amendments.",
    sources: ["Indian Polity Notes"],
    sections: [
      {
        id: "sec-pol-amd-1",
        heading: "1. Article 368 Mechanics & Key Constraints",
        subTopic: "Special Majority & State Ratification",
        body: "A Constitutional Amendment Bill can be introduced in either House of Parliament by a Minister or private member without prior President's recommendation. It must pass in each House by a special majority (majority of total membership + two-thirds of members present and voting). Provisions affecting federalism also require ratification by half of the states by simple majority. [[pyq:ocs-2023-amd368|PYQ · OPSC OCS 2023]]",
        keyPoints: [
          "No provision for a joint sitting (Art. 108) in case of deadlock on an amendment bill.",
          "24th Amendment made President's assent mandatory."
        ],
        trapNote: "Simple-majority changes (like Art. 2, 3, citizenship, or Fifth/Sixth Schedule tweaks) are not deemed amendments under Art. 368."
      },
      {
        id: "sec-pol-amd-2",
        heading: "2. High-Yield Amendment Revision Sheet",
        subTopic: "Exam Quick-Recall",
        body: "42nd (1976): Preamble words, Fundamental Duties, tribunals. 44th (1978): Right to Property to Art. 300A, armed rebellion, Art. 20/21 protection. 52nd (1985): 10th Schedule. 61st (1989): voting age 21 to 18. 73rd & 74th (1992): Panchayats & Municipalities. 86th (2002): Art. 21A & 11th duty. 91st (2003): council-of-ministers cap (15%). 97th (2011): cooperatives. 101st (2016): GST.",
        keyPoints: [
          "99th Amendment (NJAC) was struck down by the Supreme Court in 2015."
        ],
        trapNote: "Verify exact year vs commencement date for 73rd/74th (enacted 1992, effective 1993). [[pyq:upsc-2024-gs1-q6|PYQ · UPSC CSE Prelims 2024]]"
      }
    ]
  },
{
    id: "complete-polity-bodies-comparison",
    slug: "polity-constitutional-non-constitutional-bodies",
    subject: "Polity",
    chapter: "Indian Polity · Constitutional & Non-Constitutional Bodies",
    topic: "ECI, UPSC/OPSC, CAG, Finance Commission & Statutory Bodies",
    subTopic: "Appointment, Tenure & Removal Matrix",
    examTags: ["OPSC", "OPSC ASO", "Odisha Police SI", "UPSC"],
    language: "bilingual",
    status: "published",
    summary: "Comparative exam notes for constitutional bodies (Arts. 280, 315, 324, 148, 76) and non-constitutional bodies (NITI, NHRC, CVC, CIC, Lokpal).",
    sources: ["Indian Polity Notes"],
    sections: [
      {
        id: "sec-pol-bod-1",
        heading: "1. Constitutional Bodies (High-Frequency Traps)",
        subTopic: "ECI, CAG, UPSC/SPSC, Finance Commission",
        body: "Election Commission (Art. 324): CEC can be removed like a SC judge; other Election Commissioners only on CEC's recommendation. CAG (Art. 148): 6 years or 65 years; ineligible for further office under Union/State after retirement. Finance Commission (Art. 280): 5 years, advisory recommendations. UPSC/SPSC (Art. 315): SPSC members are appointed by Governor but removed only by President. [[pyq:opsc-aso-2022-p1-bodies|PYQ · OPSC ASO 2022]]",
        keyPoints: [
          "Attorney General (Art. 76) holds office during the pleasure of the President and is not a full-time government servant."
        ],
        trapNote: "Governor cannot remove SPSC chairperson or members; only the President can after SC inquiry."
      },
      {
        id: "sec-pol-bod-2",
        heading: "2. Non-Constitutional & Statutory Bodies",
        subTopic: "NITI Aayog, NHRC, CVC, CIC, Lokpal",
        body: "NITI Aayog is an executive think-tank (not constitutional or statutory), chaired by the Prime Minister. NHRC, CVC, CIC, and Lokpal are statutory bodies whose members are typically appointed via multi-member selection committees and can be removed by the President (often following SC inquiry where prescribed).",
        keyPoints: [
          "Check post-retirement re-employment bars separately for each commission in recent amendments."
        ],
        trapNote: "Do not classify NITI Aayog as a statutory body. [[pyq:pyq-2f86c617-778b-4b8e-aaaf-41f584b7fbe2|PYQ · UPSC CSE Prelims 2023]]"
      }
    ]
  },
{
    slug: "laxmikanth-01-historical-background",
    id: "laxmikanth-01-historical-background",
    examTags: ["UPSC", "State PCS", "OPSC"],
    language: "en",
    status: "published",
    sources: ["M. Laxmikanth - Indian Polity"],
    subject: "Polity",
    chapter: "Part 1: Constitutional Framework",
    topic: "Historical Background",
    subTopic: "Part 1",
    summary: "1773 Regulating Act to 1947 Independence Act",
    sections: [
      {
        id: "laxmikanth-01-historical-background-overview",
        heading: "Core Provisions & Exam Hooks",
        subTopic: "Part 1",
        body: "1773 Regulating Act to 1947 Independence Act. Revise articles, committees, and landmark cases alongside PYQs.",
        trapNote: "Check exact constitutional articles, amendments, and exceptions before marking statements."
      }
    ]
  },
{
    slug: "laxmikanth-02-making-of-the-constitution",
    id: "laxmikanth-02-making-of-the-constitution",
    examTags: ["UPSC", "State PCS", "OPSC"],
    language: "en",
    status: "published",
    sources: ["M. Laxmikanth - Indian Polity"],
    subject: "Polity",
    chapter: "Part 1: Constitutional Framework",
    topic: "Making of the Constitution",
    subTopic: "Part 1",
    summary: "Constituent Assembly, committees, drafting & adoption",
    sections: [
      {
        id: "laxmikanth-02-making-of-the-constitution-overview",
        heading: "Core Provisions & Exam Hooks",
        subTopic: "Part 1",
        body: "Constituent Assembly, committees, drafting & adoption. Revise articles, committees, and landmark cases alongside PYQs.",
        trapNote: "Check exact constitutional articles, amendments, and exceptions before marking statements. [[pyq:upsc-2023-p1-q14|PYQ · UPSC CSE Prelims 2023]]"
      }
    ]
  },
{
    slug: "laxmikanth-03-concept-of-the-constitution",
    id: "laxmikanth-03-concept-of-the-constitution",
    examTags: ["UPSC", "State PCS", "OPSC"],
    language: "en",
    status: "published",
    sources: ["M. Laxmikanth - Indian Polity"],
    subject: "Polity",
    chapter: "Part 1: Constitutional Framework",
    topic: "Concept of the Constitution",
    subTopic: "Part 1",
    summary: "Constitutionalism, written vs unwritten, organs",
    sections: [
      {
        id: "laxmikanth-03-concept-of-the-constitution-overview",
        heading: "Core Provisions & Exam Hooks",
        subTopic: "Part 1",
        body: "Constitutionalism, written vs unwritten, organs. Revise articles, committees, and landmark cases alongside PYQs.",
        trapNote: "Check exact constitutional articles, amendments, and exceptions before marking statements."
      }
    ]
  },
{
    slug: "laxmikanth-04-salient-features-of-the-constitution",
    id: "laxmikanth-04-salient-features-of-the-constitution",
    examTags: ["UPSC", "State PCS", "OPSC"],
    language: "en",
    status: "published",
    sources: ["M. Laxmikanth - Indian Polity"],
    subject: "Polity",
    chapter: "Part 1: Constitutional Framework",
    topic: "Salient Features of the Constitution",
    subTopic: "Part 1",
    summary: "Blend of rigidity & flexibility, federal with unitary bias",
    sections: [
      {
        id: "laxmikanth-04-salient-features-of-the-constitution-overview",
        heading: "Core Provisions & Exam Hooks",
        subTopic: "Part 1",
        body: "Blend of rigidity & flexibility, federal with unitary bias. Revise articles, committees, and landmark cases alongside PYQs.",
        trapNote: "Check exact constitutional articles, amendments, and exceptions before marking statements."
      }
    ]
  },
{
    slug: "laxmikanth-05-preamble-of-the-constitution",
    id: "laxmikanth-05-preamble-of-the-constitution",
    examTags: ["UPSC", "State PCS", "OPSC"],
    language: "en",
    status: "published",
    sources: ["M. Laxmikanth - Indian Polity"],
    subject: "Polity",
    chapter: "Part 1: Constitutional Framework",
    topic: "Preamble of the Constitution",
    subTopic: "Part 1",
    summary: "Sovereign, Socialist, Secular, Democratic, Republic & amendments",
    sections: [
      {
        id: "laxmikanth-05-preamble-of-the-constitution-overview",
        heading: "Core Provisions & Exam Hooks",
        subTopic: "Part 1",
        body: "Sovereign, Socialist, Secular, Democratic, Republic & amendments. Revise articles, committees, and landmark cases alongside PYQs.",
        trapNote: "Check exact constitutional articles, amendments, and exceptions before marking statements."
      }
    ]
  },
{
    slug: "laxmikanth-06-union-and-its-territory",
    id: "laxmikanth-06-union-and-its-territory",
    examTags: ["UPSC", "State PCS", "OPSC"],
    language: "en",
    status: "published",
    sources: ["M. Laxmikanth - Indian Polity"],
    subject: "Polity",
    chapter: "Part 1: Constitutional Framework",
    topic: "Union and its Territory",
    subTopic: "Part 1",
    summary: "Articles 1-4, state reorganisation & commissions",
    sections: [
      {
        id: "laxmikanth-06-union-and-its-territory-overview",
        heading: "Core Provisions & Exam Hooks",
        subTopic: "Part 1",
        body: "Articles 1-4, state reorganisation & commissions. Revise articles, committees, and landmark cases alongside PYQs.",
        trapNote: "Check exact constitutional articles, amendments, and exceptions before marking statements."
      }
    ]
  },
{
    slug: "laxmikanth-07-citizenship",
    id: "laxmikanth-07-citizenship",
    examTags: ["UPSC", "State PCS", "OPSC"],
    language: "en",
    status: "published",
    sources: ["M. Laxmikanth - Indian Polity"],
    subject: "Polity",
    chapter: "Part 1: Constitutional Framework",
    topic: "Citizenship",
    subTopic: "Part 1",
    summary: "Articles 5-11, Citizenship Act 1955 & OCI",
    sections: [
      {
        id: "laxmikanth-07-citizenship-overview",
        heading: "Core Provisions & Exam Hooks",
        subTopic: "Part 1",
        body: "Articles 5-11, Citizenship Act 1955 & OCI. Revise articles, committees, and landmark cases alongside PYQs.",
        trapNote: "Check exact constitutional articles, amendments, and exceptions before marking statements."
      }
    ]
  },
{
    slug: "laxmikanth-08-fundamental-rights",
    id: "laxmikanth-08-fundamental-rights",
    examTags: ["UPSC", "State PCS", "OPSC"],
    language: "en",
    status: "published",
    sources: ["M. Laxmikanth - Indian Polity"],
    subject: "Polity",
    chapter: "Part 1: Constitutional Framework",
    topic: "Fundamental Rights",
    subTopic: "Part 1",
    summary: "Articles 12-35, writs & exceptions",
    sections: [
      {
        id: "laxmikanth-08-fundamental-rights-overview",
        heading: "Core Provisions & Exam Hooks",
        subTopic: "Part 1",
        body: "Articles 12-35, writs & exceptions. Revise articles, committees, and landmark cases alongside PYQs.",
        trapNote: "Check exact constitutional articles, amendments, and exceptions before marking statements."
      }
    ]
  },
{
    slug: "laxmikanth-09-directive-principles-of-state-policy",
    id: "laxmikanth-09-directive-principles-of-state-policy",
    examTags: ["UPSC", "State PCS", "OPSC"],
    language: "en",
    status: "published",
    sources: ["M. Laxmikanth - Indian Polity"],
    subject: "Polity",
    chapter: "Part 1: Constitutional Framework",
    topic: "Directive Principles of State Policy",
    subTopic: "Part 1",
    summary: "Articles 36-51, socialist, Gandhian & liberal principles",
    sections: [
      {
        id: "laxmikanth-09-directive-principles-of-state-policy-overview",
        heading: "Core Provisions & Exam Hooks",
        subTopic: "Part 1",
        body: "Articles 36-51, socialist, Gandhian & liberal principles. Revise articles, committees, and landmark cases alongside PYQs.",
        trapNote: "Check exact constitutional articles, amendments, and exceptions before marking statements."
      }
    ]
  },
{
    slug: "laxmikanth-10-fundamental-duties",
    id: "laxmikanth-10-fundamental-duties",
    examTags: ["UPSC", "State PCS", "OPSC"],
    language: "en",
    status: "published",
    sources: ["M. Laxmikanth - Indian Polity"],
    subject: "Polity",
    chapter: "Part 1: Constitutional Framework",
    topic: "Fundamental Duties",
    subTopic: "Part 1",
    summary: "Article 51A, Swaran Singh Committee & 86th Amendment",
    sections: [
      {
        id: "laxmikanth-10-fundamental-duties-overview",
        heading: "Core Provisions & Exam Hooks",
        subTopic: "Part 1",
        body: "Article 51A, Swaran Singh Committee & 86th Amendment. Revise articles, committees, and landmark cases alongside PYQs.",
        trapNote: "Check exact constitutional articles, amendments, and exceptions before marking statements."
      }
    ]
  },
{
    slug: "laxmikanth-11-amendment-of-the-constitution",
    id: "laxmikanth-11-amendment-of-the-constitution",
    examTags: ["UPSC", "State PCS", "OPSC"],
    language: "en",
    status: "published",
    sources: ["M. Laxmikanth - Indian Polity"],
    subject: "Polity",
    chapter: "Part 1: Constitutional Framework",
    topic: "Amendment of the Constitution",
    subTopic: "Part 1",
    summary: "Article 368 & types of majorities",
    sections: [
      {
        id: "laxmikanth-11-amendment-of-the-constitution-overview",
        heading: "Core Provisions & Exam Hooks",
        subTopic: "Part 1",
        body: "Article 368 & types of majorities. Revise articles, committees, and landmark cases alongside PYQs.",
        trapNote: "Check exact constitutional articles, amendments, and exceptions before marking statements."
      }
    ]
  },
{
    slug: "laxmikanth-12-basic-structure-of-the-constitution",
    id: "laxmikanth-12-basic-structure-of-the-constitution",
    examTags: ["UPSC", "State PCS", "OPSC"],
    language: "en",
    status: "published",
    sources: ["M. Laxmikanth - Indian Polity"],
    subject: "Polity",
    chapter: "Part 1: Constitutional Framework",
    topic: "Basic Structure of the Constitution",
    subTopic: "Part 1",
    summary: "Kesavananda Bharati & judicial evolution",
    sections: [
      {
        id: "laxmikanth-12-basic-structure-of-the-constitution-overview",
        heading: "Core Provisions & Exam Hooks",
        subTopic: "Part 1",
        body: "Kesavananda Bharati & judicial evolution. Revise articles, committees, and landmark cases alongside PYQs.",
        trapNote: "Check exact constitutional articles, amendments, and exceptions before marking statements."
      }
    ]
  },
{
    slug: "laxmikanth-13-parliamentary-system",
    id: "laxmikanth-13-parliamentary-system",
    examTags: ["UPSC", "State PCS", "OPSC"],
    language: "en",
    status: "published",
    sources: ["M. Laxmikanth - Indian Polity"],
    subject: "Polity",
    chapter: "Part 2: System of Government",
    topic: "Parliamentary System",
    subTopic: "Part 2",
    summary: "Features, merits, demerits & Indian vs British model",
    sections: [
      { id: "ps1", heading: "Features & British vs Indian Model", subTopic: "Core System", body: "Nominal vs real executive, majority party rule, collective responsibility (Art. 75).", trapNote: "PM can be from either House." }
    ]
  },
{
    slug: "laxmikanth-14-federal-system",
    id: "laxmikanth-14-federal-system",
    examTags: ["UPSC", "State PCS", "OPSC"],
    language: "en",
    status: "published",
    sources: ["M. Laxmikanth - Indian Polity"],
    subject: "Polity",
    chapter: "Part 2: System of Government",
    topic: "Federal System",
    subTopic: "Part 2",
    summary: "Federal vs unitary features & dual polity",
    sections: [
      { id: "fs1", heading: "Federal vs Unitary Features", subTopic: "Structure", body: "Dual polity, division of powers, integrated judiciary, All-India Services.", trapNote: "Federation word is not in the Constitution." }
    ]
  },
{
    slug: "laxmikanth-15-centre-state-relations",
    id: "laxmikanth-15-centre-state-relations",
    examTags: ["UPSC", "State PCS", "OPSC"],
    language: "en",
    status: "published",
    sources: ["M. Laxmikanth - Indian Polity"],
    subject: "Polity",
    chapter: "Part 2: System of Government",
    topic: "Centre-State Relations",
    subTopic: "Part 2",
    summary: "Legislative, administrative & financial relations",
    sections: [
      { id: "cs1", heading: "Legislative, Administrative & Financial", subTopic: "Arts. 245-293", body: "Seventh Schedule lists, grants-in-aid (Arts. 275 & 282), Sarkaria & Punchhi.", trapNote: "Art. 249 lets Rajya Sabha enable State List law." }
    ]
  },
{
    slug: "laxmikanth-16-inter-state-relations",
    id: "laxmikanth-16-inter-state-relations",
    examTags: ["UPSC", "State PCS", "OPSC"],
    language: "en",
    status: "published",
    sources: ["M. Laxmikanth - Indian Polity"],
    subject: "Polity",
    chapter: "Part 2: System of Government",
    topic: "Inter-State Relations",
    subTopic: "Part 2",
    summary: "Inter-State Council, river water disputes & zonal councils",
    sections: [
      { id: "is1", heading: "Councils, Disputes & Trade", subTopic: "Coordination", body: "Inter-State Council (Art. 263), Zonal Councils, river water disputes (Art. 262).", trapNote: "Zonal Councils are statutory, not constitutional." }
    ]
  },
{
    slug: "laxmikanth-17-emergency-provisions",
    id: "laxmikanth-17-emergency-provisions",
    examTags: ["UPSC", "State PCS", "OPSC"],
    language: "en",
    status: "published",
    sources: ["M. Laxmikanth - Indian Polity"],
    subject: "Polity",
    chapter: "Part 2: System of Government",
    topic: "Emergency Provisions",
    subTopic: "Part 2",
    summary: "National, President's Rule & Financial Emergency",
    sections: [
      { id: "ep1", heading: "National, State & Financial Emergency", subTopic: "Arts. 352-360", body: "Arts. 352, 356, 360; 44th Amendment safeguards.", trapNote: "Arts. 20 & 21 cannot be suspended under Art. 359." }
    ]
  },
{
    slug: "laxmikanth-18-president",
    id: "laxmikanth-18-president",
    examTags: ["UPSC", "State PCS", "OPSC"],
    language: "en",
    status: "published",
    sources: ["M. Laxmikanth - Indian Polity"],
    subject: "Polity",
    chapter: "Part 3: Central Government",
    topic: "President",
    subTopic: "Part 3",
    summary: "Election, powers, ordinances & impeachment",
    sections: [
      {
        id: "laxmikanth-18-president-overview",
        heading: "Core Provisions & Exam Hooks",
        subTopic: "Part 3",
        body: "Election, powers, ordinances & impeachment. Revise articles, committees, and landmark cases alongside PYQs.",
        trapNote: "Check exact constitutional articles, amendments, and exceptions before marking statements. [[pyq:pyq-10987147-ea68-4438-a7e4-076d54b18c32|PYQ · UPSC CSE Prelims 2023]]"
      }
    ]
  },
{
    slug: "laxmikanth-19-vice-president",
    id: "laxmikanth-19-vice-president",
    examTags: ["UPSC", "State PCS", "OPSC"],
    language: "en",
    status: "published",
    sources: ["M. Laxmikanth - Indian Polity"],
    subject: "Polity",
    chapter: "Part 3: Central Government",
    topic: "Vice-President",
    subTopic: "Part 3",
    summary: "Election, removal & Rajya Sabha role",
    sections: [
      {
        id: "laxmikanth-19-vice-president-overview",
        heading: "Core Provisions & Exam Hooks",
        subTopic: "Part 3",
        body: "Election, removal & Rajya Sabha role. Revise articles, committees, and landmark cases alongside PYQs.",
        trapNote: "Check exact constitutional articles, amendments, and exceptions before marking statements. [[pyq:upsc-2024-gs1-q18|PYQ · UPSC CSE Prelims 2024]]"
      }
    ]
  },
{
    slug: "laxmikanth-20-prime-minister",
    id: "laxmikanth-20-prime-minister",
    examTags: ["UPSC", "State PCS", "OPSC"],
    language: "en",
    status: "published",
    sources: ["M. Laxmikanth - Indian Polity"],
    subject: "Polity",
    chapter: "Part 3: Central Government",
    topic: "Prime Minister",
    subTopic: "Part 3",
    summary: "Appointment, oath & relationship with President",
    sections: [
      {
        id: "laxmikanth-20-prime-minister-overview",
        heading: "Core Provisions & Exam Hooks",
        subTopic: "Part 3",
        body: "Appointment, oath & relationship with President. Revise articles, committees, and landmark cases alongside PYQs.",
        trapNote: "Check exact constitutional articles, amendments, and exceptions before marking statements."
      }
    ]
  },
{
    slug: "laxmikanth-21-central-council-of-ministers",
    id: "laxmikanth-21-central-council-of-ministers",
    examTags: ["UPSC", "State PCS", "OPSC"],
    language: "en",
    status: "published",
    sources: ["M. Laxmikanth - Indian Polity"],
    subject: "Polity",
    chapter: "Part 3: Central Government",
    topic: "Central Council of Ministers",
    subTopic: "Part 3",
    summary: "Cabinet vs Council of Ministers & collective responsibility",
    sections: [
      {
        id: "laxmikanth-21-central-council-of-ministers-overview",
        heading: "Core Provisions & Exam Hooks",
        subTopic: "Part 3",
        body: "Cabinet vs Council of Ministers & collective responsibility. Revise articles, committees, and landmark cases alongside PYQs.",
        trapNote: "Check exact constitutional articles, amendments, and exceptions before marking statements."
      }
    ]
  },
{
    slug: "laxmikanth-22-cabinet-committees",
    id: "laxmikanth-22-cabinet-committees",
    examTags: ["UPSC", "State PCS", "OPSC"],
    language: "en",
    status: "published",
    sources: ["M. Laxmikanth - Indian Polity"],
    subject: "Polity",
    chapter: "Part 3: Central Government",
    topic: "Cabinet Committees",
    subTopic: "Part 3",
    summary: "Types, functions & super-cabinet role",
    sections: [
      {
        id: "laxmikanth-22-cabinet-committees-overview",
        heading: "Core Provisions & Exam Hooks",
        subTopic: "Part 3",
        body: "Types, functions & super-cabinet role. Revise articles, committees, and landmark cases alongside PYQs.",
        trapNote: "Check exact constitutional articles, amendments, and exceptions before marking statements."
      }
    ]
  },
{
    slug: "laxmikanth-23-parliament",
    id: "laxmikanth-23-parliament",
    examTags: ["UPSC", "State PCS", "OPSC"],
    language: "en",
    status: "published",
    sources: ["M. Laxmikanth - Indian Polity"],
    subject: "Polity",
    chapter: "Part 3: Central Government",
    topic: "Parliament",
    subTopic: "Part 3",
    summary: "Lok Sabha, Rajya Sabha, sessions, bills & budget",
    sections: [
      {
        id: "laxmikanth-23-parliament-overview",
        heading: "Core Provisions & Exam Hooks",
        subTopic: "Part 3",
        body: "Lok Sabha, Rajya Sabha, sessions, bills & budget. Revise articles, committees, and landmark cases alongside PYQs.",
        trapNote: "Check exact constitutional articles, amendments, and exceptions before marking statements."
      }
    ]
  },
{
    slug: "laxmikanth-24-parliamentary-committees",
    id: "laxmikanth-24-parliamentary-committees",
    examTags: ["UPSC", "State PCS", "OPSC"],
    language: "en",
    status: "published",
    sources: ["M. Laxmikanth - Indian Polity"],
    subject: "Polity",
    chapter: "Part 3: Central Government",
    topic: "Parliamentary Committees",
    subTopic: "Part 3",
    summary: "PAC, Estimates Committee, PUC & DRSCs",
    sections: [
      {
        id: "laxmikanth-24-parliamentary-committees-overview",
        heading: "Core Provisions & Exam Hooks",
        subTopic: "Part 3",
        body: "PAC, Estimates Committee, PUC & DRSCs. Revise articles, committees, and landmark cases alongside PYQs.",
        trapNote: "Check exact constitutional articles, amendments, and exceptions before marking statements."
      }
    ]
  },
{
    slug: "laxmikanth-25-parliamentary-forums",
    id: "laxmikanth-25-parliamentary-forums",
    examTags: ["UPSC", "State PCS", "OPSC"],
    language: "en",
    status: "published",
    sources: ["M. Laxmikanth - Indian Polity"],
    subject: "Polity",
    chapter: "Part 3: Central Government",
    topic: "Parliamentary Forums",
    subTopic: "Part 3",
    summary: "Objectives, composition & functions",
    sections: [
      {
        id: "laxmikanth-25-parliamentary-forums-overview",
        heading: "Core Provisions & Exam Hooks",
        subTopic: "Part 3",
        body: "Objectives, composition & functions. Revise articles, committees, and landmark cases alongside PYQs.",
        trapNote: "Check exact constitutional articles, amendments, and exceptions before marking statements. [[pyq:pyq-d4376cc8-cc2c-41d2-a698-01087fadf409|PYQ · UPSC CSE Prelims 2023]]"
      }
    ]
  },
{
    slug: "laxmikanth-26-supreme-court",
    id: "laxmikanth-26-supreme-court",
    examTags: ["UPSC", "State PCS", "OPSC"],
    language: "en",
    status: "published",
    sources: ["M. Laxmikanth - Indian Polity"],
    subject: "Polity",
    chapter: "Part 3: Central Government",
    topic: "Supreme Court",
    subTopic: "Part 3",
    summary: "Jurisdiction, independence & collegium",
    sections: [
      {
        id: "laxmikanth-26-supreme-court-overview",
        heading: "Core Provisions & Exam Hooks",
        subTopic: "Part 3",
        body: "Jurisdiction, independence & collegium. Revise articles, committees, and landmark cases alongside PYQs.",
        trapNote: "Check exact constitutional articles, amendments, and exceptions before marking statements."
      }
    ]
  },
{
    slug: "laxmikanth-27-judicial-review-judicial-activism-pil",
    id: "laxmikanth-27-judicial-review-judicial-activism-pil",
    examTags: ["UPSC", "State PCS", "OPSC"],
    language: "en",
    status: "published",
    sources: ["M. Laxmikanth - Indian Polity"],
    subject: "Polity",
    chapter: "Part 3: Central Government",
    topic: "Judicial Review, Judicial Activism & PIL",
    subTopic: "Part 3",
    summary: "Scope, locus standi & checks and balances",
    sections: [
      {
        id: "laxmikanth-27-judicial-review-judicial-activism-pil-overview",
        heading: "Core Provisions & Exam Hooks",
        subTopic: "Part 3",
        body: "Scope, locus standi & checks and balances. Revise articles, committees, and landmark cases alongside PYQs.",
        trapNote: "Check exact constitutional articles, amendments, and exceptions before marking statements."
      }
    ]
  },
{
    slug: "laxmikanth-28-governor",
    id: "laxmikanth-28-governor",
    examTags: ["UPSC", "State PCS", "OPSC"],
    language: "en",
    status: "published",
    sources: ["M. Laxmikanth - Indian Polity"],
    subject: "Polity",
    chapter: "Part 4: State Government",
    topic: "Governor",
    subTopic: "Part 4",
    summary: "Appointment, discretionary powers & ordinances",
    sections: [
      {
        id: "laxmikanth-28-governor-overview",
        heading: "Core Provisions & Exam Hooks",
        subTopic: "Part 4",
        body: "Appointment, discretionary powers & ordinances. Revise articles, committees, and landmark cases alongside PYQs.",
        trapNote: "Check exact constitutional articles, amendments, and exceptions before marking statements."
      }
    ]
  },
{
    slug: "laxmikanth-29-chief-minister",
    id: "laxmikanth-29-chief-minister",
    examTags: ["UPSC", "State PCS", "OPSC"],
    language: "en",
    status: "published",
    sources: ["M. Laxmikanth - Indian Polity"],
    subject: "Polity",
    chapter: "Part 4: State Government",
    topic: "Chief Minister",
    subTopic: "Part 4",
    summary: "Powers & duties toward Governor and legislature",
    sections: [
      {
        id: "laxmikanth-29-chief-minister-overview",
        heading: "Core Provisions & Exam Hooks",
        subTopic: "Part 4",
        body: "Powers & duties toward Governor and legislature. Revise articles, committees, and landmark cases alongside PYQs.",
        trapNote: "Check exact constitutional articles, amendments, and exceptions before marking statements."
      }
    ]
  },
{
    slug: "laxmikanth-30-state-council-of-ministers",
    id: "laxmikanth-30-state-council-of-ministers",
    examTags: ["UPSC", "State PCS", "OPSC"],
    language: "en",
    status: "published",
    sources: ["M. Laxmikanth - Indian Polity"],
    subject: "Polity",
    chapter: "Part 4: State Government",
    topic: "State Council of Ministers",
    subTopic: "Part 4",
    summary: "Composition, responsibility & cabinet",
    sections: [
      {
        id: "laxmikanth-30-state-council-of-ministers-overview",
        heading: "Core Provisions & Exam Hooks",
        subTopic: "Part 4",
        body: "Composition, responsibility & cabinet. Revise articles, committees, and landmark cases alongside PYQs.",
        trapNote: "Check exact constitutional articles, amendments, and exceptions before marking statements."
      }
    ]
  },
{
    slug: "laxmikanth-31-state-legislature",
    id: "laxmikanth-31-state-legislature",
    examTags: ["UPSC", "State PCS", "OPSC"],
    language: "en",
    status: "published",
    sources: ["M. Laxmikanth - Indian Polity"],
    subject: "Polity",
    chapter: "Part 4: State Government",
    topic: "State Legislature",
    subTopic: "Part 4",
    summary: "Vidhan Sabha, Vidhan Parishad & legislative procedure",
    sections: [
      {
        id: "laxmikanth-31-state-legislature-overview",
        heading: "Core Provisions & Exam Hooks",
        subTopic: "Part 4",
        body: "Vidhan Sabha, Vidhan Parishad & legislative procedure. Revise articles, committees, and landmark cases alongside PYQs.",
        trapNote: "Check exact constitutional articles, amendments, and exceptions before marking statements."
      }
    ]
  },
{
    slug: "laxmikanth-32-high-court",
    id: "laxmikanth-32-high-court",
    examTags: ["UPSC", "State PCS", "OPSC"],
    language: "en",
    status: "published",
    sources: ["M. Laxmikanth - Indian Polity"],
    subject: "Polity",
    chapter: "Part 4: State Government",
    topic: "High Court",
    subTopic: "Part 4",
    summary: "Jurisdiction, writs & transfer of judges",
    sections: [
      {
        id: "laxmikanth-32-high-court-overview",
        heading: "Core Provisions & Exam Hooks",
        subTopic: "Part 4",
        body: "Jurisdiction, writs & transfer of judges. Revise articles, committees, and landmark cases alongside PYQs.",
        trapNote: "Check exact constitutional articles, amendments, and exceptions before marking statements."
      }
    ]
  },
{
    slug: "laxmikanth-33-subordinate-courts",
    id: "laxmikanth-33-subordinate-courts",
    examTags: ["UPSC", "State PCS", "OPSC"],
    language: "en",
    status: "published",
    sources: ["M. Laxmikanth - Indian Polity"],
    subject: "Polity",
    chapter: "Part 4: State Government",
    topic: "Subordinate Courts",
    subTopic: "Part 4",
    summary: "District judges, NALSA & Lok Adalats",
    sections: [
      {
        id: "laxmikanth-33-subordinate-courts-overview",
        heading: "Core Provisions & Exam Hooks",
        subTopic: "Part 4",
        body: "District judges, NALSA & Lok Adalats. Revise articles, committees, and landmark cases alongside PYQs.",
        trapNote: "Check exact constitutional articles, amendments, and exceptions before marking statements."
      }
    ]
  },
{
    slug: "laxmikanth-34-tribunals-consumer-commissions-lok-adalat",
    id: "laxmikanth-34-tribunals-consumer-commissions-lok-adalat",
    examTags: ["UPSC", "State PCS", "OPSC"],
    language: "en",
    status: "published",
    sources: ["M. Laxmikanth - Indian Polity"],
    subject: "Polity",
    chapter: "Part 4: State Government",
    topic: "Tribunals, Consumer Commissions & Lok Adalat",
    subTopic: "Part 4",
    summary: "Article 323A/323B, CAT & dispute forums",
    sections: [
      {
        id: "laxmikanth-34-tribunals-consumer-commissions-lok-adalat-overview",
        heading: "Core Provisions & Exam Hooks",
        subTopic: "Part 4",
        body: "Article 323A/323B, CAT & dispute forums. Revise articles, committees, and landmark cases alongside PYQs.",
        trapNote: "Check exact constitutional articles, amendments, and exceptions before marking statements."
      }
    ]
  },
{
    slug: "laxmikanth-35-panchayati-raj",
    id: "laxmikanth-35-panchayati-raj",
    examTags: ["UPSC", "State PCS", "OPSC"],
    language: "en",
    status: "published",
    sources: ["M. Laxmikanth - Indian Polity"],
    subject: "Polity",
    chapter: "Part 5: Local Government, UTs & Special Areas",
    topic: "Panchayati Raj",
    subTopic: "Part 5",
    summary: "73rd Amendment, Gram Sabha & committees",
    sections: [
      {
        id: "laxmikanth-35-panchayati-raj-overview",
        heading: "Core Provisions & Exam Hooks",
        subTopic: "Part 5",
        body: "73rd Amendment, Gram Sabha & committees. Revise articles, committees, and landmark cases alongside PYQs.",
        trapNote: "Check exact constitutional articles, amendments, and exceptions before marking statements."
      }
    ]
  },
{
    slug: "laxmikanth-36-municipalities",
    id: "laxmikanth-36-municipalities",
    examTags: ["UPSC", "State PCS", "OPSC"],
    language: "en",
    status: "published",
    sources: ["M. Laxmikanth - Indian Polity"],
    subject: "Polity",
    chapter: "Part 5: Local Government, UTs & Special Areas",
    topic: "Municipalities",
    subTopic: "Part 5",
    summary: "74th Amendment & urban local bodies",
    sections: [
      {
        id: "laxmikanth-36-municipalities-overview",
        heading: "Core Provisions & Exam Hooks",
        subTopic: "Part 5",
        body: "74th Amendment & urban local bodies. Revise articles, committees, and landmark cases alongside PYQs.",
        trapNote: "Check exact constitutional articles, amendments, and exceptions before marking statements. [[pyq:upsc-2024-gs1-q4|PYQ · UPSC CSE Prelims 2024]]"
      }
    ]
  },
{
    slug: "laxmikanth-37-union-territories",
    id: "laxmikanth-37-union-territories",
    examTags: ["UPSC", "State PCS", "OPSC"],
    language: "en",
    status: "published",
    sources: ["M. Laxmikanth - Indian Polity"],
    subject: "Polity",
    chapter: "Part 5: Local Government, UTs & Special Areas",
    topic: "Union Territories",
    subTopic: "Part 5",
    summary: "Administration, Delhi provisions & advisory committees",
    sections: [
      {
        id: "laxmikanth-37-union-territories-overview",
        heading: "Core Provisions & Exam Hooks",
        subTopic: "Part 5",
        body: "Administration, Delhi provisions & advisory committees. Revise articles, committees, and landmark cases alongside PYQs.",
        trapNote: "Check exact constitutional articles, amendments, and exceptions before marking statements."
      }
    ]
  },
{
    slug: "laxmikanth-38-scheduled-and-tribal-areas",
    id: "laxmikanth-38-scheduled-and-tribal-areas",
    examTags: ["UPSC", "State PCS", "OPSC"],
    language: "en",
    status: "published",
    sources: ["M. Laxmikanth - Indian Polity"],
    subject: "Polity",
    chapter: "Part 5: Local Government, UTs & Special Areas",
    topic: "Scheduled and Tribal Areas",
    subTopic: "Part 5",
    summary: "Fifth & Sixth Schedules & TAC",
    sections: [
      {
        id: "laxmikanth-38-scheduled-and-tribal-areas-overview",
        heading: "Core Provisions & Exam Hooks",
        subTopic: "Part 5",
        body: "Fifth & Sixth Schedules & TAC. Revise articles, committees, and landmark cases alongside PYQs.",
        trapNote: "Check exact constitutional articles, amendments, and exceptions before marking statements."
      }
    ]
  },
{
    slug: "laxmikanth-39-special-provisions-for-states",
    id: "laxmikanth-39-special-provisions-for-states",
    examTags: ["UPSC", "State PCS", "OPSC"],
    language: "en",
    status: "published",
    sources: ["M. Laxmikanth - Indian Polity"],
    subject: "Polity",
    chapter: "Part 5: Local Government, UTs & Special Areas",
    topic: "Special Provisions for States",
    subTopic: "Part 5",
    summary: "Article 371 series & asymmetric federalism",
    sections: [
      {
        id: "laxmikanth-39-special-provisions-for-states-overview",
        heading: "Core Provisions & Exam Hooks",
        subTopic: "Part 5",
        body: "Article 371 series & asymmetric federalism. Revise articles, committees, and landmark cases alongside PYQs.",
        trapNote: "Check exact constitutional articles, amendments, and exceptions before marking statements."
      }
    ]
  },
{
    slug: "laxmikanth-40-election-commission",
    id: "laxmikanth-40-election-commission",
    examTags: ["UPSC", "State PCS", "OPSC"],
    language: "en",
    status: "published",
    sources: ["M. Laxmikanth - Indian Polity"],
    subject: "Polity",
    chapter: "Part 6: Constitutional Bodies",
    topic: "Election Commission",
    subTopic: "Part 6",
    summary: "Article 324, independence & powers",
    sections: [
      {
        id: "laxmikanth-40-election-commission-overview",
        heading: "Core Provisions & Exam Hooks",
        subTopic: "Part 6",
        body: "Article 324, independence & powers. Revise articles, committees, and landmark cases alongside PYQs.",
        trapNote: "Check exact constitutional articles, amendments, and exceptions before marking statements."
      }
    ]
  },
{
    slug: "laxmikanth-41-upsc-state-pscs",
    id: "laxmikanth-41-upsc-state-pscs",
    examTags: ["UPSC", "State PCS", "OPSC"],
    language: "en",
    status: "published",
    sources: ["M. Laxmikanth - Indian Polity"],
    subject: "Polity",
    chapter: "Part 6: Constitutional Bodies",
    topic: "UPSC & State PSCs",
    subTopic: "Part 6",
    summary: "Composition, removal & advisory functions",
    sections: [
      {
        id: "laxmikanth-41-upsc-state-pscs-overview",
        heading: "Core Provisions & Exam Hooks",
        subTopic: "Part 6",
        body: "Composition, removal & advisory functions. Revise articles, committees, and landmark cases alongside PYQs.",
        trapNote: "Check exact constitutional articles, amendments, and exceptions before marking statements."
      }
    ]
  },
{
    slug: "laxmikanth-42-finance-commission-gst-council",
    id: "laxmikanth-42-finance-commission-gst-council",
    examTags: ["UPSC", "State PCS", "OPSC"],
    language: "en",
    status: "published",
    sources: ["M. Laxmikanth - Indian Polity"],
    subject: "Polity",
    chapter: "Part 6: Constitutional Bodies",
    topic: "Finance Commission & GST Council",
    subTopic: "Part 6",
    summary: "Tax devolution, grants & cooperative federalism",
    sections: [
      {
        id: "laxmikanth-42-finance-commission-gst-council-overview",
        heading: "Core Provisions & Exam Hooks",
        subTopic: "Part 6",
        body: "Tax devolution, grants & cooperative federalism. Revise articles, committees, and landmark cases alongside PYQs.",
        trapNote: "Check exact constitutional articles, amendments, and exceptions before marking statements."
      }
    ]
  },
{
    slug: "laxmikanth-43-ncsc-ncst-ncbc-linguistic-minorities",
    id: "laxmikanth-43-ncsc-ncst-ncbc-linguistic-minorities",
    examTags: ["UPSC", "State PCS", "OPSC"],
    language: "en",
    status: "published",
    sources: ["M. Laxmikanth - Indian Polity"],
    subject: "Polity",
    chapter: "Part 6: Constitutional Bodies",
    topic: "NCSC, NCST, NCBC & Linguistic Minorities",
    subTopic: "Part 6",
    summary: "Constitutional safeguards & special officers",
    sections: [
      {
        id: "laxmikanth-43-ncsc-ncst-ncbc-linguistic-minorities-overview",
        heading: "Core Provisions & Exam Hooks",
        subTopic: "Part 6",
        body: "Constitutional safeguards & special officers. Revise articles, committees, and landmark cases alongside PYQs.",
        trapNote: "Check exact constitutional articles, amendments, and exceptions before marking statements."
      }
    ]
  },
{
    slug: "laxmikanth-44-cag-attorney-general-advocate-general",
    id: "laxmikanth-44-cag-attorney-general-advocate-general",
    examTags: ["UPSC", "State PCS", "OPSC"],
    language: "en",
    status: "published",
    sources: ["M. Laxmikanth - Indian Polity"],
    subject: "Polity",
    chapter: "Part 6: Constitutional Bodies",
    topic: "CAG, Attorney General & Advocate General",
    subTopic: "Part 6",
    summary: "Audit oversight & law officers",
    sections: [
      {
        id: "laxmikanth-44-cag-attorney-general-advocate-general-overview",
        heading: "Core Provisions & Exam Hooks",
        subTopic: "Part 6",
        body: "Audit oversight & law officers. Revise articles, committees, and landmark cases alongside PYQs.",
        trapNote: "Check exact constitutional articles, amendments, and exceptions before marking statements."
      }
    ]
  },
{
    slug: "laxmikanth-45-non-constitutional-bodies",
    id: "laxmikanth-45-non-constitutional-bodies",
    examTags: ["UPSC", "State PCS", "OPSC"],
    language: "en",
    status: "published",
    sources: ["M. Laxmikanth - Indian Polity"],
    subject: "Polity",
    chapter: "Part 7: Non-Constitutional Bodies & Other Dimensions",
    topic: "Non-Constitutional Bodies",
    subTopic: "Part 7",
    summary: "NITI Aayog, NHRC, SHRC, CIC, CVC, CBI, Lokpal, NCW, NCPCR",
    sections: [
      {
        id: "laxmikanth-45-non-constitutional-bodies-overview",
        heading: "Core Provisions & Exam Hooks",
        subTopic: "Part 7",
        body: "NITI Aayog, NHRC, SHRC, CIC, CVC, CBI, Lokpal, NCW, NCPCR. Revise articles, committees, and landmark cases alongside PYQs.",
        trapNote: "Check exact constitutional articles, amendments, and exceptions before marking statements."
      }
    ]
  },
{
    slug: "laxmikanth-46-co-operative-societies-official-language-public-services",
    id: "laxmikanth-46-co-operative-societies-official-language-public-services",
    examTags: ["UPSC", "State PCS", "OPSC"],
    language: "en",
    status: "published",
    sources: ["M. Laxmikanth - Indian Polity"],
    subject: "Polity",
    chapter: "Part 7: Non-Constitutional Bodies & Other Dimensions",
    topic: "Co-operative Societies, Official Language & Public Services",
    subTopic: "Part 7",
    summary: "97th Amendment, Eighth Schedule & All-India Services",
    sections: [
      {
        id: "laxmikanth-46-co-operative-societies-official-language-public-services-overview",
        heading: "Core Provisions & Exam Hooks",
        subTopic: "Part 7",
        body: "97th Amendment, Eighth Schedule & All-India Services. Revise articles, committees, and landmark cases alongside PYQs.",
        trapNote: "Check exact constitutional articles, amendments, and exceptions before marking statements. [[pyq:upsc-2026-csat-q12|PYQ · UPSC CSE Prelims 2026]]"
      }
    ]
  },
{
    slug: "laxmikanth-47-political-parties-elections-anti-defection",
    id: "laxmikanth-47-political-parties-elections-anti-defection",
    examTags: ["UPSC", "State PCS", "OPSC"],
    language: "en",
    status: "published",
    sources: ["M. Laxmikanth - Indian Polity"],
    subject: "Polity",
    chapter: "Part 7: Non-Constitutional Bodies & Other Dimensions",
    topic: "Political Parties, Elections & Anti-Defection",
    subTopic: "Part 7",
    summary: "Tenth Schedule, RPA & pressure groups",
    sections: [
      {
        id: "laxmikanth-47-political-parties-elections-anti-defection-overview",
        heading: "Core Provisions & Exam Hooks",
        subTopic: "Part 7",
        body: "Tenth Schedule, RPA & pressure groups. Revise articles, committees, and landmark cases alongside PYQs.",
        trapNote: "Check exact constitutional articles, amendments, and exceptions before marking statements."
      }
    ]
  },
{
    slug: "laxmikanth-48-working-of-the-constitution-appendices",
    id: "laxmikanth-48-working-of-the-constitution-appendices",
    examTags: ["UPSC", "State PCS", "OPSC"],
    language: "en",
    status: "published",
    sources: ["M. Laxmikanth - Indian Polity"],
    subject: "Polity",
    chapter: "Part 7: Non-Constitutional Bodies & Other Dimensions",
    topic: "Working of the Constitution & Appendices",
    subTopic: "Part 7",
    summary: "National integration, landmark cases & constitutional articles",
    sections: [
      {
        id: "laxmikanth-48-working-of-the-constitution-appendices-overview",
        heading: "Core Provisions & Exam Hooks",
        subTopic: "Part 7",
        body: "National integration, landmark cases & constitutional articles. Revise articles, committees, and landmark cases alongside PYQs.",
        trapNote: "Check exact constitutional articles, amendments, and exceptions before marking statements."
      }
    ]
  }
];