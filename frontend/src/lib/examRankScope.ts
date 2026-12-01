export type ExamRankScope = {
  level: "state" | "central";
  stateName?: string;
  rankLabel: string;
  shortRankLabel: string;
  badgeText: string;
};

const STATE_RULES: Array<{ state: string; patterns: RegExp[] }> = [
  {
    state: "Odisha",
    patterns: [/\bodisha\b/i, /\bopsc\b/i, /\bossc\b/i, /\bosssc\b/i, /\botet\b/i, /\bosstet\b/i, /\boavs\b/i, /\boptcl\b/i, /\bomc\b/i],
  },
  {
    state: "Bihar",
    patterns: [/\bbihar\b/i, /\bbpsc\b/i, /\bbssc\b/i, /\bbtet\b/i],
  },
  {
    state: "West Bengal",
    patterns: [/\bwest bengal\b/i, /\bwbcs\b/i, /\bwbpsc\b/i, /\bwbssc\b/i, /\bwbp\b/i],
  },
  {
    state: "Jharkhand",
    patterns: [/\bjharkhand\b/i, /\bjpsc\b/i, /\bjssc\b/i, /\bjtet\b/i],
  },
  {
    state: "Chhattisgarh",
    patterns: [/\bchhattisgarh\b/i, /\bcgpsc\b/i, /\bcgvyapam\b/i],
  },
  {
    state: "Uttar Pradesh",
    patterns: [/\buttar pradesh\b/i, /\buppsc\b/i, /\bupsssc\b/i, /\buptet\b/i],
  },
  {
    state: "Madhya Pradesh",
    patterns: [/\bmadhya pradesh\b/i, /\bmppsc\b/i, /\bmpesb\b/i],
  },
  {
    state: "Rajasthan",
    patterns: [/\brajasthan\b/i, /\brpsc\b/i, /\brsmssb\b/i],
  },
  {
    state: "Maharashtra",
    patterns: [/\bmaharashtra\b/i, /\bmpsc\b/i],
  },
];

export function resolveExamRankScope(examTitle: string, stateCode?: string | null): ExamRankScope {
  const cleanTitle = String(examTitle || "").trim();
  const code = String(stateCode || "").trim().toUpperCase();

  if (code === "OD" || code === "OR") {
    return {
      level: "state",
      stateName: "Odisha",
      rankLabel: "Odisha State Rank",
      shortRankLabel: "Odisha Rank",
      badgeText: "STATE LEVEL • ODISHA",
    };
  }

  for (const rule of STATE_RULES) {
    if (rule.patterns.some((rx) => rx.test(cleanTitle))) {
      return {
        level: "state",
        stateName: rule.state,
        rankLabel: `${rule.state} State Rank`,
        shortRankLabel: `${rule.state} Rank`,
        badgeText: `STATE LEVEL • ${rule.state.toUpperCase()}`,
      };
    }
  }

  return {
    level: "central",
    rankLabel: "All-India Rank (AIR)",
    shortRankLabel: "AIR",
    badgeText: "CENTRAL GOVT • ALL INDIA",
  };
}