export interface TimelineEvent {
  year: string;
  title: string;
  category: "Act / Constitutional" | "Movement" | "Governor-General / Policy" | "Social Reform" | "Revolt";
  cause: string;
  effect: string;
  trap: string;
  pyqQuery: string;
}

export interface EnvConvention {
  year: string;
  name: string;
  focus: string;
  indiaLink: string;
  pyqQuery: string;
}

export interface RecallCard {
  id: string;
  domain: "Geography" | "Modern History" | "Environment";
  prompt: string;
  answer: string;
  hint: string;
  pyqQuery: string;
}

export const MODERN_TIMELINE: TimelineEvent[] = [
  {
    year: "1498",
    title: "Vasco da Gama lands at Calicut",
    category: "Governor-General / Policy",
    cause: "Search for direct sea route to Indian spices bypassing Ottoman-controlled land routes.",
    effect: "Portuguese establish Cartaz system, Goa HQ (Albuquerque, 1510), and European maritime entry.",
    trap: "Francisco de Almeida introduced the Blue Water Policy, NOT Albuquerque.",
    pyqQuery: "Portuguese",
  },
  {
    year: "1757",
    title: "Battle of Plassey & Battle of Buxar (1764)",
    category: "Governor-General / Policy",
    cause: "Misuse of Dastaks (1717 Farrukhsiyar Farman) and Bengal Nawab Siraj-ud-Daulah's confrontation.",
    effect: "Treaty of Allahabad (1765) grants EIC Diwani rights of Bengal, Bihar, and Orissa.",
    trap: "Diwani rights came after Buxar (1764) via Treaty of Allahabad (1765), NOT Plassey.",
    pyqQuery: "Buxar",
  },
  {
    year: "1773",
    title: "Regulating Act",
    category: "Act / Constitutional",
    cause: "Company financial crisis and parliamentary oversight demand.",
    effect: "Governor of Bengal elevated to Governor-General (Warren Hastings); Supreme Court at Calcutta (1774).",
    trap: "Did not create a pan-India legislative council.",
    pyqQuery: "Regulating Act",
  },
  {
    year: "1793",
    title: "Permanent Settlement (Cornwallis)",
    category: "Governor-General / Policy",
    cause: "Need for fixed, predictable land revenue in Bengal, Bihar, and Orissa.",
    effect: "Zamindars made hereditary owners subject to Sunset Law; Ryotwari (Munro, 1820) & Mahalwari (Holt Mackenzie, 1822) followed elsewhere.",
    trap: "Permanent Settlement covered ~19% of British India; Ryotwari covered the largest area (~51%).",
    pyqQuery: "Permanent Settlement",
  },
  {
    year: "1828",
    title: "Brahmo Samaj & Abolition of Sati (1829)",
    category: "Social Reform",
    cause: "Raja Ram Mohan Roy's campaign against orthodox rituals, idolatry, and Sati.",
    effect: "Lord William Bentinck passed Regulation XVII (1829) banning Sati; sparked 19th-century Indian Renaissance.",
    trap: "Brahmo Samaj did NOT believe in the infallibility of the Vedas (Arya Samaj did).",
    pyqQuery: "Brahmo Samaj",
  },
  {
    year: "1855",
    title: "Santhal Hul (Rebellion)",
    category: "Revolt",
    cause: "Exploitation by Dikus (moneylenders, zamindars) and colonial revenue courts in Damin-i-Koh.",
    effect: "Led by Sidhu and Kanhu Murmu; resulted in Santhal Parganas Tenancy protection.",
    trap: "Santhal Hul (1855–56) happened BEFORE the Revolt of 1857; Munda Ulgulan (Birsa Munda) was 1899–1900.",
    pyqQuery: "Santhal",
  },
  {
    year: "1857",
    title: "Revolt of 1857 & GoI Act 1858",
    category: "Revolt",
    cause: "Doctrine of Lapse (Dalhousie), economic drain, and greased Enfield cartridges.",
    effect: "Crown rule replaces Company rule; Secretary of State & Viceroy (Lord Canning) created; Peel Commission reorganized army.",
    trap: "Board of Control was abolished in 1858, NOT 1919.",
    pyqQuery: "1857",
  },
  {
    year: "1885",
    title: "Foundation of Indian National Congress",
    category: "Movement",
    cause: "Rise of political associations, Ilbert Bill controversy (1883), and A. O. Hume's initiative.",
    effect: "First session at Bombay presided by W. C. Bonnerjee (72 delegates); Moderate phase begins.",
    trap: "Lord Dufferin was Viceroy in 1885 (NOT Lord Ripon).",
    pyqQuery: "Indian National Congress",
  },
  {
    year: "1905",
    title: "Partition of Bengal & Swadeshi Movement",
    category: "Movement",
    cause: "Lord Curzon's divide-and-rule administrative partition of Bengal.",
    effect: "Boycott of foreign goods, National Education Council, Surat Split (1907); partition annulled in 1911 (Delhi Durbar).",
    trap: "Swadeshi resolution was formally adopted at the Calcutta Session (1906, Dadabhai Naoroji), NOT Surat.",
    pyqQuery: "Swadeshi",
  },
  {
    year: "1909",
    title: "Indian Councils Act (Morley-Minto)",
    category: "Act / Constitutional",
    cause: "Moderate demands and Swadeshi pressure.",
    effect: "Separate electorates introduced for Muslims; Satyendra Prasad Sinha became first Indian in Viceroy's Executive Council.",
    trap: "Diarchy in provinces came in 1919, NOT 1909.",
    pyqQuery: "1909",
  },
  {
    year: "1917",
    title: "Champaran, Kheda & Ahmedabad (Early Gandhian Satyagrahas)",
    category: "Movement",
    cause: "Tinkathia indigo system (Champaran), crop failure revenue (Kheda), plague bonus (Ahmedabad).",
    effect: "Established Satyagraha and mass mobilization; Rajkumar Shukla invited Gandhi to Champaran.",
    trap: "Chronology: Champaran (1917) -> Ahmedabad Mill Strike (Feb–Mar 1918) -> Kheda (Mar–Jun 1918).",
    pyqQuery: "Champaran",
  },
  {
    year: "1919",
    title: "Rowlatt Act, Jallianwala Bagh & GoI Act 1919",
    category: "Act / Constitutional",
    cause: "Wartime repression + Montagu-Chelmsford constitutional reforms.",
    effect: "Provincial diarchy (Transferred vs Reserved); bicameralism at Centre; Hunter Committee on Jallianwala Bagh.",
    trap: "Dyarchy at the Centre was proposed in 1935, NOT 1919.",
    pyqQuery: "1919",
  },
  {
    year: "1920",
    title: "Non-Cooperation & Khilafat Movement",
    category: "Movement",
    cause: "Punjab wrongs, Khilafat issue, and Swaraj demand.",
    effect: "Boycott of courts/schools/foreign cloth; withdrawn by Gandhi after Chauri Chaura incident (Feb 1922); Swaraj Party formed (1923).",
    trap: "Nagpur Session (Dec 1920) reorganized Congress on linguistic lines.",
    pyqQuery: "Non-Cooperation",
  },
  {
    year: "1930",
    title: "Civil Disobedience Movement & Dandi March",
    category: "Movement",
    cause: "Purna Swaraj resolution (Lahore, Dec 1929) and Salt Tax monopoly.",
    effect: "Dandi March (12 Mar–6 Apr 1930), Inchudi Salt Satyagraha (Odisha), Gandhi-Irwin Pact (1931), Poona Pact (1932).",
    trap: "Gandhi attended ONLY the 2nd Round Table Conference (1931); B. R. Ambedkar attended all three.",
    pyqQuery: "Civil Disobedience",
  },
  {
    year: "1935",
    title: "Government of India Act 1935",
    category: "Act / Constitutional",
    cause: "Simon Commission, Round Table Conferences, and White Paper.",
    effect: "Provincial autonomy, Federal Court (1937), RBI framework, 3 legislative lists, Burma separated.",
    trap: "All-India Federation never came into operation because princely states did not join.",
    pyqQuery: "1935",
  },
  {
    year: "1942",
    title: "Cripps Mission & Quit India Movement",
    category: "Movement",
    cause: "WWII Japanese advance and failure of Cripps' Dominion Status offer.",
    effect: "'Do or Die' call (8 Aug 1942, Gowalia Tank); underground radio (Usha Mehta), parallel governments (Ballia, Tamluk, Satara); Eram massacre in Odisha.",
    trap: "Muslim League, Hindu Mahasabha, and CPI did NOT support the Quit India Movement.",
    pyqQuery: "Quit India",
  },
  {
    year: "1946",
    title: "Cabinet Mission Plan & Independence (1947)",
    category: "Act / Constitutional",
    cause: "Post-war INA trials, RIN Mutiny, and urgent transfer of power.",
    effect: "Rejected Pakistan initially, formed Constituent Assembly & Interim Government; Mountbatten Plan (3 June 1947) led to Indian Independence Act 1947.",
    trap: "Cabinet Mission members: Pethick-Lawrence, Stafford Cripps, A. V. Alexander (NOT Attlee).",
    pyqQuery: "Cabinet Mission",
  },
];

export const ENV_CONVENTIONS: EnvConvention[] = [
  {
    year: "1971",
    name: "Ramsar Convention",
    focus: "Conservation and wise use of wetlands.",
    indiaLink: "Chilika Lake & Keoladeo were India's first Ramsar sites.",
    pyqQuery: "Ramsar",
  },
  {
    year: "1972",
    name: "Stockholm Conference (UNCHE)",
    focus: "First major UN conference on human environment; UNEP set up.",
    indiaLink: "Triggered Wildlife Protection Act 1972 and 42nd Amendment Art. 48A/51A(g).",
    pyqQuery: "Stockholm",
  },
  {
    year: "1987",
    name: "Montreal Protocol",
    focus: "Phasing out ozone-depleting substances (CFCs/HCFCs).",
    indiaLink: "Kigali Amendment targets HFC phase-down.",
    pyqQuery: "Montreal",
  },
  {
    year: "1992",
    name: "Rio Earth Summit (UNCED)",
    focus: "UNFCCC, CBD, UNCCD, Agenda 21, Forest Principles.",
    indiaLink: "Biological Diversity Act aligns with CBD obligations.",
    pyqQuery: "CBD",
  },
  {
    year: "2015",
    name: "Paris Agreement",
    focus: "Limiting warming well below 2°C (aiming 1.5°C) via NDCs.",
    indiaLink: "Updated NDCs include non-fossil capacity and emissions intensity targets.",
    pyqQuery: "Paris Agreement",
  },
];

export const LAB_RECALL_CARDS: RecallCard[] = [
  {
    id: "rc-1",
    domain: "Geography",
    prompt: "Which river forms the delta bordering Bhitarkanika & Gahirmatha in Odisha?",
    answer: "Brahmani and Baitarani river systems (with Mahanadi basin nearby).",
    hint: "East-flowing Odisha deltaic rivers.",
    pyqQuery: "Bhitarkanika",
  },
  {
    id: "rc-2",
    domain: "Modern History",
    prompt: "Differentiate 1919 vs 1935 Acts on dyarchy.",
    answer: "1919 introduced dyarchy in provinces; 1935 abolished provincial dyarchy (autonomy) and proposed it at the Centre.",
    hint: "Check which level got autonomy in 1935.",
    pyqQuery: "1935",
  },
  {
    id: "rc-3",
    domain: "Environment",
    prompt: "Which treaty specifically targets ozone-depleting substances rather than GHGs directly?",
    answer: "Montreal Protocol (1987).",
    hint: "CFC phase-out.",
    pyqQuery: "Montreal",
  },
];