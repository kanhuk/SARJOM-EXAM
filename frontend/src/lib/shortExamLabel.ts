const SHORT_MAP: Record<string, string> = {
  "opsc-oas-ocs": "OPSC OAS",
  "opsc-ocs": "OPSC OAS",
  "opsc-aso": "OPSC ASO",
  "opsc-ag-aso": "OPSC AG ASO",
  "odisha-police-si": "ODISHA POLICE SI",
  "ossc-combined-police-si": "ODISHA POLICE SI",
  "ossc-cgl": "OSSC CGL",
  "cuet-pg": "CUET PG",
  "ossc-cgl-specialist": "OSSC CGL SPECIALIST",
  "ossc-je": "OSSC JE",
  "osssc-ri-ari-amin": "OSSSC RI ARI AMIN",
  "osssc-forest-guard-forester": "OSSSC FOREST GUARD",
  "osssc-peo-ja": "OSSSC PEO JA",
  "osssc-cre": "OSSSC CRE",
  "opsc-ojs": "OPSC OJS",
  "opsc-pgt": "OPSC PGT",
  "opsc-aee-civil": "OPSC AEE CIVIL",
  "otet-osstet-odisha": "OTET OSSTET",
  "odisha-osstet": "ODISHA OSSTET",
  "odisha-junior-regular-teacher": "OJT REGULAR",
  "odisha-ct-deled": "ODISHA CT DELED",
  "odisha-bed-entrance": "ODISHA BED",
  "ojee-odisha": "OJEE",
  "ojee": "OJEE",
  "upsc-cse": "UPSC CSE",
  "nda-na": "UPSC NDA NA",
  "cds": "UPSC CDS",
  "agniveer-vayu-army": "AGNIVEER",
  "ugc-net-econ": "UGC NET ECONOMICS",
  "ugc-net-education": "UGC NET EDUCATION",
  "cuet-pg-eco": "CUET PG ECONOMICS",
  "central-university-bed": "CUET BED",
  "ignou-bed-entrance": "IGNOU BED",
  "ctet": "CTET",
  "kvs-nvs-recruitment": "KVS NVS",
  "gate": "GATE",
  "neet-ug": "NEET UG",
  "ssc-cgl": "SSC CGL",
  "ssc-chsl": "SSC CHSL",
  "ssc-mts-havaldar": "SSC MTS",
  "ssc-cpo": "SSC CPO",
  "ssc-gd": "SSC GD",
  "ssc-je": "SSC JE",
  "ssc-stenographer": "SSC STENOGRAPHER",
  "ssc-selection-post": "SSC SELECTION POST",
  "ibps-po": "IBPS PO",
  "ibps-clerk": "IBPS CLERK",
  "ibps-rrb-po": "IBPS RRB PO",
  "ibps-rrb-clerk": "IBPS RRB CLERK",
  "sbi-po": "SBI PO",
  "sbi-clerk": "SBI CLERK",
  "rbi-grade-b": "RBI GRADE B",
  "rbi-assistant": "RBI ASSISTANT",
  "nabard-grade-a": "NABARD GRADE A",
  "idbi-jam-executive": "IDBI JAM",
  "sidbi-grade-a": "SIDBI GRADE A",
  "rrb-ntpc": "RRB NTPC",
  "rrb-group-d": "RRB GROUP D",
  "rrb-alp": "RRB ALP",
  "rrb-je": "RRB JE",
};

export function toShortExamLabel(raw?: string | null): string {
  if (!raw) return "";
  const cleaned = String(raw).replace(/\s*—\s*Syllabus$/i, "").trim();
  const key = cleaned.toLowerCase();
  if (SHORT_MAP[key]) return SHORT_MAP[key];

  if (key.includes("odisha police") && key.includes("si")) return "ODISHA POLICE SI";
  if (key.includes("opsc") && key.includes("ag") && key.includes("aso")) return "OPSC AG ASO";
  if (key.includes("opsc") && key.includes("aso")) return "OPSC ASO";
  if (key.includes("opsc") && (key.includes("oas") || key.includes("ocs") || key.includes("civil services"))) return "OPSC OAS";
  if (key.includes("ossc") && key.includes("cgl")) return "OSSC CGL";
  if (key.includes("ugc net") && key.includes("economics")) return "UGC NET ECONOMICS";
  if (key.includes("upsc") && key.includes("civil services")) return "UPSC CSE";

  const codeMatch = cleaned.match(/\(Code\s+(\d+)\)/i);
  const netMatch = cleaned.match(/^UGC NET\s+(.+?)\s*\(Code\s+\d+\)/i);
  if (netMatch && codeMatch) {
    return `UGC NET ${netMatch[1].trim().toUpperCase()} (${codeMatch[1]})`;
  }

  return cleaned
    .replace(/\s*\([^)]*\)/g, "")
    .replace(/\b(Examination|Exam|Recruitment|Entrance|Test|Programme|Program|Posts|Level)\b/gi, "")
    .replace(/\s+/g, " ")
    .trim()
    .toUpperCase();
}