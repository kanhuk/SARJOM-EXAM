const VOCAB_BANK: Record<string, { meaning: string; opposite: string }> = {
  vicious: { meaning: "cruel, violent, or spiteful", opposite: "gentle or kind" },
  corrupt: { meaning: "dishonest or open to bribery (a synonym of venal, not its opposite)", opposite: "honest or upright" },
  venial: { meaning: "a minor, pardonable fault or sin (a commonly confused homophone of venal)", opposite: "unforgivable or grave" },
  noble: { meaning: "having high moral principles and integrity", opposite: "venal or base" },
  instigate: { meaning: "to provoke, incite, or stir up trouble", opposite: "pacify or calm" },
  pacify: { meaning: "to calm down anger or agitation", opposite: "agitate or provoke" },
  pamper: { meaning: "to indulge with excessive care and attention", opposite: "neglect" },
  promise: { meaning: "to assure someone that a specific action will be taken", opposite: "refuse or break a vow" },
  impromptu: { meaning: "done without prior preparation or rehearsal", opposite: "planned or rehearsed" },
  indifferent: { meaning: "having no particular interest, concern, or sympathy", opposite: "enthusiastic or caring" },
  indiscreet: { meaning: "lacking good judgment or tact in speech or behavior", opposite: "prudent or discreet" },
  impertinent: { meaning: "rude and showing a lack of respect", opposite: "polite or respectful" },
  encompass: { meaning: "to surround, include, or cover comprehensively", opposite: "exclude" },
  resist: { meaning: "to withstand or oppose an action or force", opposite: "yield or surrender" },
  scold: { meaning: "to reprimand or rebuke angrily", opposite: "praise or commend" },
  imitate: { meaning: "to copy or follow as a model", opposite: "originate or innovate" },
  aggravate: { meaning: "to make a problem, injury, or offense worse", opposite: "alleviate or soothe" },
  mitigate: { meaning: "to make less severe, serious, or painful", opposite: "intensify or worsen" },
  avoid: { meaning: "to keep away from or prevent from happening", opposite: "confront or face" },
  modify: { meaning: "to make partial or minor changes to something", opposite: "preserve unchanged" },
  vehement: { meaning: "showing strong, passionate, or forceful feeling", opposite: "apathetic or mild" },
  ludicrous: { meaning: "so foolish, unreasonable, or out of place as to be amusing", opposite: "sensible or logical" },
  generous: { meaning: "showing readiness to give more than is necessary", opposite: "stingy or miserly" },
  meticulous: { meaning: "showing great attention to detail; very careful and precise", opposite: "careless or sloppy" },
};

export function getDistractorReason(params: {
  question: string;
  options: string[];
  correctIndex: number;
  wrongIndex: number;
  explanation?: string;
  optionExplanations?: string[];
  subject?: string;
  topic?: string;
}): string {
  const {
    question,
    options,
    correctIndex,
    wrongIndex,
    explanation = "",
    optionExplanations,
    topic = "",
  } = params;

  // 1. Always prioritize custom option-by-option explanation authored on the question card
  if (Array.isArray(optionExplanations) && optionExplanations[wrongIndex]?.trim()) {
    return optionExplanations[wrongIndex].trim();
  }

  const wrongOpt = (options[wrongIndex] || "").trim();
  const correctOpt = (options[correctIndex] || "").trim();
  const correctLetter = String.fromCharCode(65 + correctIndex);
  const qLower = question.toLowerCase();
  const topicLower = topic.toLowerCase();
  const wordKey = wrongOpt.toLowerCase().replace(/[^a-z-]/g, "");
  const cleanExp = explanation.replace(/\[cite:\s*[^\]]+\]/g, "").replace(/\s+/g, " ").trim();

  // 2. Vocabulary / Synonym / Antonym editorial meaning + opposite
  if (VOCAB_BANK[wordKey]) {
    const entry = VOCAB_BANK[wordKey];
    const capitalizedWord = wrongOpt.charAt(0).toUpperCase() + wrongOpt.slice(1);
    const isOppositeQuestion =
      qLower.includes("opposite") || qLower.includes("antonym") || topicLower.includes("antonym");
    if (isOppositeQuestion) {
      return `${capitalizedWord} means ${entry.meaning} (opposite: ${entry.opposite}).`;
    }
    return `${capitalizedWord} means ${entry.meaning}.`;
  }

  // 3. Exact spelling difference explanation
  if (qLower.includes("correctly spelled") || qLower.includes("spelt") || topicLower.includes("spelling")) {
    if (wrongOpt.toLowerCase() === correctOpt.toLowerCase() && wrongOpt !== correctOpt) {
      return `Incorrect capitalization: "${wrongOpt}" uses improper letter case; the standard dictionary spelling is "${correctOpt}".`;
    }
    return `Incorrect spelling: "${wrongOpt}" is a misspelled variant; the correct dictionary spelling is "${correctOpt}".`;
  }

  // 4. Sentence grammar comparison
  if (
    qLower.includes("sentences is correct") ||
    qLower.includes("grammatically") ||
    topicLower.includes("grammar")
  ) {
    const wWords = wrongOpt.split(/\s+/);
    const cWords = correctOpt.split(/\s+/);
    const wDiff = wWords.filter((w) => !cWords.includes(w));
    const cDiff = cWords.filter((w) => !wWords.includes(w));
    if (wDiff.length > 0 && cDiff.length > 0) {
      return `Grammatically incorrect usage of "${wDiff.join(" ")}" instead of "${cDiff.join(" ")}" as in Option ${correctLetter} ("${correctOpt}").`;
    }
  }

  // 5. Factual / Odia / GK / Reasoning concise note so the tab works on 100% of questions
  const isOdia = /[\u0B00-\u0B7F]/.test(question + " " + wrongOpt);
  if (isOdia) {
    return cleanExp
      ? `"${wrongOpt}" ସଠିକ୍ ବିକଳ୍ପ ନୁହେଁ — ${cleanExp}`
      : `"${wrongOpt}" ଭୁଲ୍ ଉତ୍ତର ଅଟେ; ସଠିକ୍ ଉତ୍ତର ହେଉଛି Option ${correctLetter} ("${correctOpt}")।`;
  }

  if (cleanExp) {
    const lowerExp = cleanExp.charAt(0).toLowerCase() + cleanExp.slice(1);
    return `Incorrect choice (${wrongOpt}): ${lowerExp}`;
  }

  return `Incorrect choice (${wrongOpt}): the verified answer is Option ${correctLetter} ("${correctOpt}").`;
}