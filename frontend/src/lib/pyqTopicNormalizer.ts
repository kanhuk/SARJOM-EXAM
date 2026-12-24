export interface CanonicalTopicResolution {
  subject: string;
  topic: string;
  subTopic: string;
}

const ENGLISH_TOPIC_MAP: Record<string, { topic: string; subTopic?: string }> = {
  "one word substitution": { topic: "One Word Substitution" },
  "one-word substitution": { topic: "One Word Substitution" },
  "one-word substitution & vocabulary": { topic: "One Word Substitution", subTopic: "Vocabulary" },
  "one-word substitution, phrasal verbs & negation": { topic: "One Word Substitution", subTopic: "Phrasal Verbs & Negation" },
  "spotting errors": { topic: "Error Spotting" },
  "spot the error": { topic: "Error Spotting" },
  "grammar & error spotting": { topic: "Error Spotting", subTopic: "Grammar" },
  "reading comprehension": { topic: "Reading Comprehension" },
};

const MATH_TOPIC_MAP: Record<string, { topic: string; subTopic?: string }> = {
  "mensuration 2d": { topic: "Mensuration", subTopic: "2D Shapes" },
  "mensuration (2d)": { topic: "Mensuration", subTopic: "2D Shapes" },
  "mensuration 3d": { topic: "Mensuration", subTopic: "3D Solids" },
  "mensuration (3d)": { topic: "Mensuration", subTopic: "3D Solids" },
  "averages": { topic: "Average" },
  "percentages": { topic: "Percentage" },
  "work & time": { topic: "Time & Work" },
};

const REASONING_TOPIC_MAP: Record<string, { topic: string; subTopic?: string }> = {
  "ranking & order": { topic: "Order & Ranking" },
  "order & ranking": { topic: "Order & Ranking" },
  "linear seating arrangement": { topic: "Seating Arrangement", subTopic: "Linear" },
  "linear arrangement": { topic: "Seating Arrangement", subTopic: "Linear" },
  "dice & cubes": { topic: "Cubes & Dice" },
  "statements": { topic: "Statements & Assumptions" },
};

const ODIA_TOPIC_MAP: Record<string, { topic: string; subTopic?: string }> = {
  "reading comprehension": { topic: "ଅନୁଚ୍ଛେଦ ବୋଧଗମ୍ୟତା" },
  "ଅନୁଚ୍ଛେଦ (reading comprehension)": { topic: "ଅନୁଚ୍ଛେଦ ବୋଧଗମ୍ୟତା" },
  "ଅନୁଚ୍ଛେଦ (comprehension)": { topic: "ଅନୁଚ୍ଛେଦ ବୋଧଗମ୍ୟତା" },
  "ଅନୁଚ୍ଛେଦ ବୋଧଗମ୍ୟତା (comprehension)": { topic: "ଅନୁଚ୍ଛେଦ ବୋଧଗମ୍ୟତା" },
  "ଅନୁଚ୍ଛେଦ ଓ ସାହିତ୍ୟ (comprehension)": { topic: "ଅନୁଚ୍ଛେଦ ବୋଧଗମ୍ୟତା", subTopic: "ସାହିତ୍ୟ" },
  "synonyms": { topic: "ପ୍ରତିଶବ୍ଦ" },
  "ପ୍ରତିଶବ୍ଦ (synonyms)": { topic: "ପ୍ରତିଶବ୍ଦ" },
  "ସମାର୍ଥବୋଧକ ଶବ୍ଦ": { topic: "ପ୍ରତିଶବ୍ଦ" },
  "ସମାନାର୍ଥକ ଶବ୍ଦ": { topic: "ପ୍ରତିଶବ୍ଦ" },
  "ସମାନାର୍ଥବୋଧକ ଶବ୍ଦ": { topic: "ପ୍ରତିଶବ୍ଦ" },
  "ପ୍ରତିଶବ୍ଦ / ସମାର୍ଥବୋଧକ ଶବ୍ଦ": { topic: "ପ୍ରତିଶବ୍ଦ" },
  "idioms & proverbs": { topic: "ରୂଢ଼ି ଓ ପ୍ରବାଦ" },
  "ରୂଢ଼ି ଓ ପ୍ରବାଦ (idioms & proverbs)": { topic: "ରୂଢ଼ି ଓ ପ୍ରବାଦ" },
  "ରୂଢ଼ି ପ୍ରୟୋଗ": { topic: "ରୂଢ଼ି ଓ ପ୍ରବାଦ" },
  "ଲୋକୋକ୍ତି ଓ ଢଗଢମାଳି": { topic: "ରୂଢ଼ି ଓ ପ୍ରବାଦ" },
  "ଲୋକବାଣୀ ଓ ଢଗଢମାଳି": { topic: "ରୂଢ଼ି ଓ ପ୍ରବାଦ" },
  "direct & indirect speech": { topic: "ଉକ୍ତି ପରିବର୍ତ୍ତନ" },
  "ଉକ୍ତି ପରିବର୍ତ୍ତନ (direct & indirect speech)": { topic: "ଉକ୍ତି ପରିବର୍ତ୍ତନ" },
  "ଶୁଦ୍ଧ ଶବ୍ଦ (spelling)": { topic: "ଶୁଦ୍ଧ ବନାନ" },
  "ଶୁଦ୍ଧ ବନାନ (spelling)": { topic: "ଶୁଦ୍ଧ ବନାନ" },
  "ଶୁଦ୍ଧ ଶବ୍ଦ ଚିହ୍ନଟ (spelling & grammar)": { topic: "ଶୁଦ୍ଧ ବନାନ" },
  "ବାକ୍ୟ ଶୁଦ୍ଧି": { topic: "ଶୁଦ୍ଧ ବନାନ", subTopic: "ବାକ୍ୟ ଶୁଦ୍ଧି" },
  "ବାକ୍ୟ ଶୁଦ୍ଧି ଓ ବନାନ": { topic: "ଶୁଦ୍ଧ ବନାନ", subTopic: "ବାକ୍ୟ ଶୁଦ୍ଧି" },
  "କାରକ ଓ ବିଭକ୍ତି": { topic: "ବ୍ୟାକରଣ", subTopic: "କାରକ ଓ ବିଭକ୍ତି" },
  "କାରକ ଓ ସମ୍ବନ୍ଧ ପଦ (syntax & case)": { topic: "ବ୍ୟାକରଣ", subTopic: "କାରକ ଓ ସମ୍ବନ୍ଧ ପଦ" },
  "ସମାସ": { topic: "ବ୍ୟାକରଣ", subTopic: "ସମାସ" },
  "ସନ୍ଧି": { topic: "ବ୍ୟାକରଣ", subTopic: "ସନ୍ଧି" },
  "ସନ୍ଧି ବିଚ୍ଛେଦ": { topic: "ବ୍ୟାକରଣ", subTopic: "ସନ୍ଧି ବିଚ୍ଛେଦ" },
  "ବିପରୀତ ଶବ୍ଦ": { topic: "ବିପରୀତ ଶବ୍ଦ" },
  "ବିପରୀତ ଶବ୍ଦ (antonyms)": { topic: "ବିପରୀତ ଶବ୍ଦ" },
  "ବିପରୀତାର୍ଥବୋଧକ ଶବ୍ଦ": { topic: "ବିପରୀତ ଶବ୍ଦ" },
  "ଏକ ପଦୀକରଣ": { topic: "ଏକପଦୀକରଣ" },
  "ଏକ ପଦରେ ପ୍ରକାଶ": { topic: "ଏକପଦୀକରଣ" },
  "ଏକପଦୀକରଣ": { topic: "ଏକପଦୀକରଣ" },
};


function stripOdiaEnglishParens(label: string): string {
  return label
    .replace(/\s*\([^)]*[A-Za-z][^)]*\)/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

const COMPUTER_TOPIC_MAP: Record<string, { topic: string; subTopic?: string }> = {
  "ms word": { topic: "MS Office", subTopic: "MS Word" },
  "ms word shortcuts": { topic: "MS Office", subTopic: "MS Word" },
  "ms word & shortcuts": { topic: "MS Office", subTopic: "MS Word" },
  "ms word tables": { topic: "MS Office", subTopic: "MS Word" },
  "ms word proofing": { topic: "MS Office", subTopic: "MS Word" },
  "ms word & page setup": { topic: "MS Office", subTopic: "MS Word" },
  "ms word page setup": { topic: "MS Office", subTopic: "MS Word" },
  "ms word & formatting": { topic: "MS Office", subTopic: "MS Word" },
  "ms word & web": { topic: "MS Office", subTopic: "MS Word" },
  "ms word & file formats": { topic: "MS Office", subTopic: "MS Word" },
  "ms word alignment": { topic: "MS Office", subTopic: "MS Word" },
  "ms word printing": { topic: "MS Office", subTopic: "MS Word" },
  "ms excel": { topic: "MS Office", subTopic: "MS Excel" },
  "ms excel functions": { topic: "MS Office", subTopic: "MS Excel" },
  "ms excel charts": { topic: "MS Office", subTopic: "MS Excel" },
  "ms excel shortcuts": { topic: "MS Office", subTopic: "MS Excel" },
  "ms excel formatting": { topic: "MS Office", subTopic: "MS Excel" },
  "ms excel fundamentals": { topic: "MS Office", subTopic: "MS Excel" },
  "ms excel & tables": { topic: "MS Office", subTopic: "MS Excel" },
  "ms excel cell referencing": { topic: "MS Office", subTopic: "MS Excel" },
  "ms excel formulas": { topic: "MS Office", subTopic: "MS Excel" },
  "ms excel page setup": { topic: "MS Office", subTopic: "MS Excel" },
  "ms powerpoint": { topic: "MS Office", subTopic: "MS PowerPoint" },
  "ms powerpoint shortcuts": { topic: "MS Office", subTopic: "MS PowerPoint" },
  "ms powerpoint views": { topic: "MS Office", subTopic: "MS PowerPoint" },
  "ms powerpoint slides": { topic: "MS Office", subTopic: "MS PowerPoint" },
  "ms powerpoint templates": { topic: "MS Office", subTopic: "MS PowerPoint" },
  "ms powerpoint file formats": { topic: "MS Office", subTopic: "MS PowerPoint" },
  "ms powerpoint & pdf": { topic: "MS Office", subTopic: "MS PowerPoint" },
  "ms access": { topic: "DBMS & SQL", subTopic: "MS Access" },
  "ms access & dbms": { topic: "DBMS & SQL", subTopic: "MS Access" },
  "ms access shortcuts": { topic: "DBMS & SQL", subTopic: "MS Access" },
  "ms access forms": { topic: "DBMS & SQL", subTopic: "MS Access" },
  "ms office": { topic: "MS Office", subTopic: "General" },
  "ms office & function keys": { topic: "MS Office", subTopic: "Shortcuts" },
  "ms office ribbon & accessibility": { topic: "MS Office", subTopic: "General" },
  "ms office & windows shortcuts": { topic: "Shortcuts & OS", subTopic: "MS Office" },
  "windows shortcuts": { topic: "Shortcuts & OS", subTopic: "Windows" },
  "keyboard shortcuts": { topic: "Shortcuts & OS", subTopic: "Keyboard" },
  "windows os": { topic: "Operating Systems", subTopic: "Windows" },
  "windows accessories": { topic: "Operating Systems", subTopic: "Windows" },
  "windows & function keys": { topic: "Operating Systems", subTopic: "Windows" },
  "windows file management": { topic: "Operating Systems", subTopic: "Windows" },
  "operating systems": { topic: "Operating Systems", subTopic: "Core" },
  "operating systems (linux)": { topic: "Operating Systems", subTopic: "Linux" },
  "operating systems (windows)": { topic: "Operating Systems", subTopic: "Windows" },
  "operating systems & security": { topic: "Operating Systems", subTopic: "Security" },
  "operating systems & ai assistants": { topic: "Operating Systems", subTopic: "AI" },
  "operating systems & dos": { topic: "Operating Systems", subTopic: "DOS" },
  "operating systems & data processing": { topic: "Operating Systems", subTopic: "Core" },
  "operating systems & file systems": { topic: "Operating Systems", subTopic: "File Systems" },
  "operating systems & memory management": { topic: "Operating Systems", subTopic: "Memory" },
  "operating systems & browsers": { topic: "Operating Systems", subTopic: "Browsers" },
  "computer networks": { topic: "Computer Networks", subTopic: "Core" },
  "networking": { topic: "Computer Networks", subTopic: "Core" },
  "computer networks (osi model)": { topic: "Computer Networks", subTopic: "OSI Model" },
  "protocols": { topic: "Computer Networks", subTopic: "Protocols" },
  "computer networks & protocols": { topic: "Computer Networks", subTopic: "Protocols" },
  "networking devices": { topic: "Computer Networks", subTopic: "Hardware" },
  "networking hardware": { topic: "Computer Networks", subTopic: "Hardware" },
  "data communication & networking": { topic: "Computer Networks", subTopic: "Core" },
  "data communication & hardware": { topic: "Computer Networks", subTopic: "Hardware" },
  "computer networks & internet": { topic: "Computer Networks", subTopic: "Internet" },
  "computer networks (ip addressing)": { topic: "Computer Networks", subTopic: "IP Addressing" },
  "computer networks (lan)": { topic: "Computer Networks", subTopic: "LAN" },
  "email & internet": { topic: "Internet & Web", subTopic: "Email" },
  "internet & networking": { topic: "Internet & Web", subTopic: "Networking" },
  "internet & web": { topic: "Internet & Web", subTopic: "Web" },
  "web browsers": { topic: "Internet & Web", subTopic: "Browsers" },
  "internet & search engines": { topic: "Internet & Web", subTopic: "Search" },
  "internet & email": { topic: "Internet & Web", subTopic: "Email" },
  "internet & social media": { topic: "Internet & Web", subTopic: "Social Media" },
  "web browsers & internet": { topic: "Internet & Web", subTopic: "Browsers" },
  "internet & digital media": { topic: "Internet & Web", subTopic: "Digital Media" },
  "internet & digital marketing": { topic: "Internet & Web", subTopic: "Digital Marketing" },
  "internet & web fundamentals": { topic: "Internet & Web", subTopic: "Web" },
  "internet & web browsers": { topic: "Internet & Web", subTopic: "Browsers" },
  "internet & domains": { topic: "Internet & Web", subTopic: "Domains" },
  "web technologies": { topic: "Internet & Web", subTopic: "Web Tech" },
  "web tech": { topic: "Internet & Web", subTopic: "Web Tech" },
  "internet": { topic: "Internet & Web", subTopic: "Core" },
  "email & ms outlook": { topic: "Internet & Web", subTopic: "Email" },
  "internet & protocols": { topic: "Internet & Web", subTopic: "Protocols" },
  "internet & domain names": { topic: "Internet & Web", subTopic: "Domains" },
  "html & web design": { topic: "Internet & Web", subTopic: "HTML" },
  "html & web accessibility": { topic: "Internet & Web", subTopic: "HTML" },
  "search engines & seo": { topic: "Internet & Web", subTopic: "Search" },
  "web tools": { topic: "Internet & Web", subTopic: "Web Tech" },
  "internet & e-commerce": { topic: "Internet & Web", subTopic: "E-Commerce" },
  "web technologies & html": { topic: "Internet & Web", subTopic: "HTML" },
  "internet & cyber security": { topic: "Cyber Security", subTopic: "Web" },
  "internet connectivity": { topic: "Internet & Web", subTopic: "Connectivity" },
  "internet fundamentals": { topic: "Internet & Web", subTopic: "Core" },
  "internet & digital communication": { topic: "Internet & Web", subTopic: "Digital Media" },
  "computer hardware": { topic: "Hardware & Memory", subTopic: "Hardware" },
  "hardware": { topic: "Hardware & Memory", subTopic: "Hardware" },
  "computer hardware & printers": { topic: "Hardware & Memory", subTopic: "Peripherals" },
  "computer hardware & cpu": { topic: "Hardware & Memory", subTopic: "CPU" },
  "computer hardware (i/o devices)": { topic: "Hardware & Memory", subTopic: "I/O Devices" },
  "peripherals": { topic: "Hardware & Memory", subTopic: "Peripherals" },
  "input & output devices": { topic: "Hardware & Memory", subTopic: "I/O Devices" },
  "input/output devices": { topic: "Hardware & Memory", subTopic: "I/O Devices" },
  "input devices": { topic: "Hardware & Memory", subTopic: "I/O Devices" },
  "computer hardware & display": { topic: "Hardware & Memory", subTopic: "Display" },
  "display & graphics": { topic: "Hardware & Memory", subTopic: "Display" },
  "computer memory": { topic: "Hardware & Memory", subTopic: "Memory" },
  "memory": { topic: "Hardware & Memory", subTopic: "Memory" },
  "computer memory units": { topic: "Hardware & Memory", subTopic: "Memory Units" },
  "memory units": { topic: "Hardware & Memory", subTopic: "Memory Units" },
  "storage": { topic: "Hardware & Memory", subTopic: "Storage" },
  "storage management": { topic: "Hardware & Memory", subTopic: "Storage" },
  "storage devices": { topic: "Hardware & Memory", subTopic: "Storage" },
  "computer memory & storage": { topic: "Hardware & Memory", subTopic: "Storage" },
  "storage media": { topic: "Hardware & Memory", subTopic: "Storage" },
  "computer architecture": { topic: "Computer Fundamentals", subTopic: "Architecture" },
  "computer fundamentals": { topic: "Computer Fundamentals", subTopic: "Core" },
  "computer fundamentals & booting": { topic: "Computer Fundamentals", subTopic: "Booting" },
  "computer architecture & memory": { topic: "Computer Fundamentals", subTopic: "Architecture" },
  "fundamentals": { topic: "Computer Fundamentals", subTopic: "Core" },
  "computer history": { topic: "Computer Fundamentals", subTopic: "History" },
  "computer generations": { topic: "Computer Fundamentals", subTopic: "History" },
  "history of computing": { topic: "Computer Fundamentals", subTopic: "History" },
  "computer architecture & booting": { topic: "Computer Fundamentals", subTopic: "Booting" },
  "computer fundamentals & memory": { topic: "Computer Fundamentals", subTopic: "Memory" },
  "computer fundamentals & abbreviations": { topic: "Computer Fundamentals", subTopic: "Abbreviations" },
  "computer hardware & abbreviations": { topic: "Computer Fundamentals", subTopic: "Abbreviations" },
  "abbreviations & file formats": { topic: "Computer Fundamentals", subTopic: "File Formats" },
  "abbreviations & data representation": { topic: "Data & Number Systems", subTopic: "Data Representation" },
  "data representation": { topic: "Data & Number Systems", subTopic: "Data Representation" },
  "number systems": { topic: "Data & Number Systems", subTopic: "Number Systems" },
  "boolean logic": { topic: "Data & Number Systems", subTopic: "Boolean Logic" },
  "boolean logic & discrete maths": { topic: "Data & Number Systems", subTopic: "Boolean Logic" },
  "cyber security": { topic: "Cyber Security", subTopic: "Core" },
  "cyber security & privacy": { topic: "Cyber Security", subTopic: "Privacy" },
  "cyber security & web": { topic: "Cyber Security", subTopic: "Web" },
  "network security": { topic: "Cyber Security", subTopic: "Network" },
  "malware & cyber security": { topic: "Cyber Security", subTopic: "Malware" },
  "dbms & sql": { topic: "DBMS & SQL", subTopic: "SQL" },
  "dbms": { topic: "DBMS & SQL", subTopic: "Core" },
  "database (dbms)": { topic: "DBMS & SQL", subTopic: "Core" },
  "database & sql": { topic: "DBMS & SQL", subTopic: "SQL" },
  "dbms & relational algebra": { topic: "DBMS & SQL", subTopic: "Core" },
  "data management": { topic: "DBMS & SQL", subTopic: "Data Management" },
  "database & bi": { topic: "DBMS & SQL", subTopic: "BI" },
  "ai & machine learning": { topic: "AI & Emerging Tech", subTopic: "AI & ML" },
  "ai": { topic: "AI & Emerging Tech", subTopic: "AI & ML" },
  "artificial intelligence & algorithms": { topic: "AI & Emerging Tech", subTopic: "AI & ML" },
  "ai & knowledge representation": { topic: "AI & Emerging Tech", subTopic: "AI & ML" },
  "ai & nlp": { topic: "AI & Emerging Tech", subTopic: "NLP" },
  "ai & data science": { topic: "AI & Emerging Tech", subTopic: "Data Science" },
  "cloud computing": { topic: "AI & Emerging Tech", subTopic: "Cloud" },
  "cloud & virtualization": { topic: "AI & Emerging Tech", subTopic: "Cloud" },
  "cloud productivity tools": { topic: "AI & Emerging Tech", subTopic: "Cloud" },
  "cloud collaboration": { topic: "AI & Emerging Tech", subTopic: "Cloud" },
  "virtual reality": { topic: "AI & Emerging Tech", subTopic: "VR" },
  "programming fundamentals": { topic: "Programming & Software", subTopic: "Fundamentals" },
  "programming languages": { topic: "Programming & Software", subTopic: "Languages" },
  "programming & language translators": { topic: "Programming & Software", subTopic: "Translators" },
  "data structures": { topic: "Programming & Software", subTopic: "Data Structures" },
  "programming & data structures": { topic: "Programming & Software", subTopic: "Data Structures" },
  "programming & flowcharts": { topic: "Programming & Software", subTopic: "Fundamentals" },
  "software": { topic: "Programming & Software", subTopic: "Software" },
  "computer software": { topic: "Programming & Software", subTopic: "Software" },
  "software & utilities": { topic: "Programming & Software", subTopic: "Utilities" },
  "software & ui controls": { topic: "Programming & Software", subTopic: "UI" },
  "software & ui": { topic: "Programming & Software", subTopic: "UI" },
  "software & operating systems": { topic: "Operating Systems", subTopic: "Core" },
  "software & tools": { topic: "Programming & Software", subTopic: "Tools" },
  "software & os": { topic: "Operating Systems", subTopic: "Core" },
  "system software & os": { topic: "Operating Systems", subTopic: "Core" },
  "system software & devices": { topic: "Operating Systems", subTopic: "Devices" },
  "file formats & extensions": { topic: "File Formats", subTopic: "Extensions" },
  "file formats": { topic: "File Formats", subTopic: "Core" },
  "file formats & multimedia": { topic: "File Formats", subTopic: "Multimedia" },
  "e-commerce & e-governance": { topic: "E-Governance & Digital", subTopic: "E-Governance" },
  "e-commerce": { topic: "E-Governance & Digital", subTopic: "E-Commerce" },
  "digital media & communication": { topic: "E-Governance & Digital", subTopic: "Digital Media" },
  "digital communication tools": { topic: "E-Governance & Digital", subTopic: "Digital Media" },
};


const GK_PREFIX_RULES: Array<{ match: RegExp; topic: string; subTopic?: string }> = [
  { match: /^odisha budget\b/i, topic: "Odisha Economy & Budget" },
  { match: /^odisha economic survey\b/i, topic: "Odisha Economy & Budget" },
  { match: /^odisha geography\b/i, topic: "Odisha Geography" },
  { match: /^odisha history\b|^ancient odisha|^medieval odisha|^modern odisha/i, topic: "Odisha History & Culture" },
  { match: /^fundamental rights\b/i, topic: "Indian Polity & Constitution", subTopic: "Fundamental Rights" },
  { match: /^indian constitution\b|^constitutional /i, topic: "Indian Polity & Constitution" },
  { match: /^general science\b/i, topic: "General Science" },
  { match: /^current affairs\b/i, topic: "Current Affairs" },
];

const EXTRA_ENGLISH_MAP: Record<string, { topic: string; subTopic?: string }> = {
  "spotting errors": { topic: "Error Spotting" },
  "spot the error": { topic: "Error Spotting" },
  "grammar & error spotting": { topic: "Error Spotting", subTopic: "Grammar" },
  "one-word substitution": { topic: "One Word Substitution" },
  "one word substitution & vocabulary": { topic: "One Word Substitution", subTopic: "Vocabulary" },
  "idioms & proverbs": { topic: "Idioms & Phrases" },
  "spelling correction": { topic: "Spelling" },
  "spelling & vocabulary": { topic: "Spelling", subTopic: "Vocabulary" },
};

const EXTRA_MATH_MAP: Record<string, { topic: string; subTopic?: string }> = {
  "averages": { topic: "Average" },
  "percentages": { topic: "Percentage" },
  "work & time": { topic: "Time & Work" },
  "time, speed & distance": { topic: "Speed, Distance & Time" },
  "mensuration 2d": { topic: "Mensuration", subTopic: "2D Shapes" },
  "mensuration (2d)": { topic: "Mensuration", subTopic: "2D Shapes" },
  "mensuration 3d": { topic: "Mensuration", subTopic: "3D Solids" },
  "mensuration (3d)": { topic: "Mensuration", subTopic: "3D Solids" },
  "lcm & hcf": { topic: "HCF & LCM" },
  "mixture & alligation": { topic: "Alligation & Mixtures" },
  "mixtures & alligation": { topic: "Alligation & Mixtures" },
};

const EXTRA_REASONING_MAP: Record<string, { topic: string; subTopic?: string }> = {
  "ranking & order": { topic: "Order & Ranking" },
  "linear seating arrangement": { topic: "Seating Arrangement", subTopic: "Linear" },
  "linear arrangement": { topic: "Seating Arrangement", subTopic: "Linear" },
  "square seating arrangement": { topic: "Seating Arrangement", subTopic: "Square Table" },
  "square table seating arrangement": { topic: "Seating Arrangement", subTopic: "Square Table" },
  "square table seating puzzle": { topic: "Seating Arrangement", subTopic: "Square Table" },
  "circular seating arrangement": { topic: "Seating Arrangement", subTopic: "Circular" },
  "parallel row seating arrangement": { topic: "Seating Arrangement", subTopic: "Parallel Row" },
  "dice & cubes": { topic: "Cubes & Dice" },
  "statements": { topic: "Statements & Assumptions" },
  "odd one out (classification)": { topic: "Classification" },
};


const SUBJECT_ALIAS_MAP: Array<{ match: RegExp; subject: string }> = [
  { match: /^(english|english language|general english)$/i, subject: "English" },
  { match: /^(general knowledge|general studies|general awareness)$/i, subject: "General Knowledge" },
  { match: /^(reasoning|reasoning & aptitude)$/i, subject: "Reasoning" },
  { match: /^(mathematics|quantitative aptitude)$/i, subject: "Mathematics" },
  { match: /^(computer awareness|computer knowledge|basic computer literacy)$/i, subject: "Computer Knowledge" },
];

const SOCIOLOGY_TOPIC_MAP: Record<string, { topic: string; subTopic?: string }> = {
  "research methodology": { topic: "Research Methods" },
  "research methods": { topic: "Research Methods" },
  "sociological perspectives": { topic: "Sociological Theory" },
  "sociological thinkers & concepts": { topic: "Sociological Theory", subTopic: "Thinkers" },
};

export function normalizeSubjectAlias(subjectInput: string | undefined): string {
  const raw = String(subjectInput || "General").replace(/\s+/g, " ").trim() || "General";
  for (const entry of SUBJECT_ALIAS_MAP) {
    if (entry.match.test(raw)) return entry.subject;
  }
  return raw;
}

function normKey(val: string | undefined): string {
  return String(val || "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

export function resolveCanonicalTopic(
  subjectInput: string | undefined,
  topicInput: string | undefined,
  questionText?: string
): CanonicalTopicResolution {
  const subject = normalizeSubjectAlias(subjectInput);
  const rawTopic = String(topicInput || "").trim();
  const key = normKey(rawTopic);
  const subjKey = subject.toLowerCase();

  /* SPLIT_HIERARCHY_TOPIC */
  if (rawTopic && /(?:->|\u203A|\s+>\s+)/.test(rawTopic)) {
    const parts = rawTopic
      .split(/\s*(?:->|\u203A)\s*|\s+>\s+/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (parts.length >= 2) {
      const first = parts[0];
      const isSameAsSubject =
        first.toLowerCase() === subjKey ||
        normalizeSubjectAlias(first).toLowerCase() === subjKey;
      if (isSameAsSubject) {
        if (parts.length >= 3) {
          return { subject, topic: parts[1], subTopic: parts.slice(2).join(" \u203A ") };
        }
        return { subject, topic: parts[1], subTopic: "" };
      }
      return { subject, topic: first, subTopic: parts.slice(1).join(" \u203A ") };
    }
  }

  if (subjKey.includes("english") && EXTRA_ENGLISH_MAP[key]) {
    const hit = EXTRA_ENGLISH_MAP[key];
    return { subject, topic: hit.topic, subTopic: hit.subTopic || "" };
  }
  if (subjKey.includes("english") && ENGLISH_TOPIC_MAP[key]) {
    const hit = ENGLISH_TOPIC_MAP[key];
    return { subject, topic: hit.topic, subTopic: hit.subTopic || "" };
  }

  if (subjKey.includes("math") && EXTRA_MATH_MAP[key]) {
    const hit = EXTRA_MATH_MAP[key];
    return { subject, topic: hit.topic, subTopic: hit.subTopic || "" };
  }
  if (subjKey.includes("math") && MATH_TOPIC_MAP[key]) {
    const hit = MATH_TOPIC_MAP[key];
    return { subject, topic: hit.topic, subTopic: hit.subTopic || "" };
  }

  if (subjKey.includes("reason") && EXTRA_REASONING_MAP[key]) {
    const hit = EXTRA_REASONING_MAP[key];
    return { subject, topic: hit.topic, subTopic: hit.subTopic || "" };
  }
  if (subjKey.includes("reason") && REASONING_TOPIC_MAP[key]) {
    const hit = REASONING_TOPIC_MAP[key];
    return { subject, topic: hit.topic, subTopic: hit.subTopic || "" };
  }

  if (subjKey.includes("computer") && COMPUTER_TOPIC_MAP[key]) {
    const hit = COMPUTER_TOPIC_MAP[key];
    return { subject, topic: hit.topic, subTopic: hit.subTopic || "" };
  }

  if (subjKey.includes("sociology") && SOCIOLOGY_TOPIC_MAP[key]) {
    const hit = SOCIOLOGY_TOPIC_MAP[key];
    return { subject, topic: hit.topic, subTopic: hit.subTopic || "" };
  }

  if (/ official set$/i.test(rawTopic)) {
    return { subject, topic: "Official Sets", subTopic: rawTopic };
  }

  if ((subjKey.includes("odia") || subjKey.includes("oriya")) && ODIA_TOPIC_MAP[key]) {
    const hit = ODIA_TOPIC_MAP[key];
    return { subject, topic: hit.topic, subTopic: hit.subTopic || "" };
  }

  if (subjKey.includes("general") || subjKey.includes("gk") || subjKey.includes("studies")) {
    for (const rule of GK_PREFIX_RULES) {
      if (rule.match.test(rawTopic)) {
        return { subject, topic: rule.topic, subTopic: rule.subTopic || rawTopic };
      }
    }
    const budgetMatch = rawTopic.match(/^(Odisha Budget)s+d{4}(?:-d{2,4})?$/i);
    if (budgetMatch) {
      return { subject, topic: budgetMatch[1], subTopic: rawTopic };
    }
  }

  if (rawTopic) {
    const cleanTopic = /odia|oriya|ଓଡ଼ିଆ/i.test(subject) ? stripOdiaEnglishParens(rawTopic) : rawTopic;
  return { subject, topic: cleanTopic || rawTopic, subTopic: "" };
  }

  const fallback = String(questionText || "").trim().slice(0, 48);
  return { subject, topic: fallback || "Uncategorized", subTopic: "" };
}
