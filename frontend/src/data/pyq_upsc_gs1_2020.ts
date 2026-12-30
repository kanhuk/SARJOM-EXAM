export interface ImportedPyqQuestion {
  id: string;
  number: number;
  exam: "UPSC CSE Prelims";
  paper: "GS Paper I";
  year: 2020;
  answerKeySetB: string;
  needsReview?: boolean;
  metadata: {
    subject: string;
    question: string;
    source: string;
  };
}

export const UPSC_GS1_2020_KEY_SET_B: Record<number, string> = {
  "1": "d",
  "2": "d",
  "3": "d",
  "4": "d",
  "5": "b",
  "6": "a",
  "7": "c",
  "8": "d",
  "9": "a",
  "10": "d",
  "11": "c",
  "12": "b",
  "13": "b",
  "14": "d",
  "15": "d",
  "16": "c",
  "17": "d",
  "18": "d",
  "19": "c",
  "20": "d",
  "21": "b",
  "22": "a",
  "23": "b",
  "24": "a",
  "25": "d",
  "26": "d",
  "27": "d",
  "28": "d",
  "29": "a",
  "30": "c",
  "31": "b",
  "32": "b",
  "33": "d",
  "34": "d",
  "35": "b",
  "36": "d",
  "37": "d",
  "38": "d",
  "39": "a",
  "40": "c",
  "41": "b",
  "42": "b",
  "43": "a",
  "44": "c",
  "45": "c",
  "46": "a",
  "47": "b",
  "48": "a",
  "49": "a",
  "50": "a",
  "51": "c",
  "52": "d",
  "53": "b",
  "54": "b",
  "55": "c",
  "56": "c",
  "57": "a",
  "58": "b",
  "59": "c",
  "60": "c",
  "61": "a/b",
  "62": "a",
  "63": "d",
  "64": "a",
  "65": "a",
  "66": "a",
  "67": "a",
  "68": "d",
  "69": "c",
  "70": "d",
  "71": "c",
  "72": "a",
  "73": "d",
  "74": "b",
  "75": "a",
  "76": "b",
  "77": "a",
  "78": "c",
  "79": "d",
  "80": "c",
  "81": "b",
  "82": "d",
  "83": "a",
  "84": "a/d",
  "85": "b",
  "86": "c",
  "87": "b",
  "88": "b",
  "89": "b",
  "90": "b",
  "91": "b",
  "92": "a",
  "93": "c",
  "94": "a",
  "95": "a",
  "96": "d",
  "97": "a",
  "98": "a",
  "99": "d",
  "100": "d"
};

export const UPSC_GS1_2020_QUESTIONS: ImportedPyqQuestion[] = Array.from({ length: 100 }, (_, i) => {
  const num = i + 1;
  const ans = UPSC_GS1_2020_KEY_SET_B[num] || "";
  return {
    id: "upsc-gs1-2020-q" + num,
    number: num,
    exam: "UPSC CSE Prelims",
    paper: "GS Paper I",
    year: 2020,
    answerKeySetB: ans,
    needsReview: num === 31 || ans.includes("/"),
    metadata: {
      subject: "General Studies",
      question: "UPSC CSE Prelims 2020 GS Paper I - Q" + num + " (Verify statement text from Preplord PDF)",
      source: "Preplord-UPSC-GS1-2020.pdf + GS Paper-I (2020)-1.pdf (Set-B)",
    },
  };
});

export const PYQ_UPSC_GS1_2020_DATASET = {
  examName: "UPSC CSE Prelims",
  paper: "GS Paper I",
  year: 2020,
  questions: UPSC_GS1_2020_QUESTIONS,
};
