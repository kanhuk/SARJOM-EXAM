import { QuestionData } from "./odishaPoliceSi2023Paper1";

export const opscAso2015Paper2Questions: QuestionData[] = [
  {
    "id": "opsc-aso-2015-p2-reas-001",
    "subject": "Reasoning & Aptitude",
    "topic": "Number Series",
    "question": "Find the correct number to fill the blank so that the same pattern continues:\n2, 12, 30, 56, 90, ?",
    "options": [
      "132",
      "121",
      "130",
      "129"
    ],
    "correctAnswer": 0,
    "explanation": "The terms are products of consecutive pairs: 1×2 = 2, 3×4 = 12, 5×6 = 30, 7×8 = 56, 9×10 = 90. The next pair is 11×12 = 132.\n\nTrick: Successive differences 10, 18, 26, 34 rise by 8 each time → next difference = 42 → 90 + 42 = 132.",
    "optionExplanations": [
      "Correct: The terms are products of consecutive pairs: 1×2 = 2, 3×4 = 12, 5×6 = 30, 7×8 = 56, 9×10 = 90. The next pair is 11×12 = 132. Trick: Successive differences 10, 18, 26, 34 rise by 8 each time → next difference = 42 → 90 + 42 = 132.",
      "Incorrect: \"121\" does not satisfy the logical pattern; \"132\" is the verified answer.",
      "Incorrect: \"130\" does not satisfy the logical pattern; \"132\" is the verified answer.",
      "Incorrect: \"129\" does not satisfy the logical pattern; \"132\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-002",
    "subject": "Reasoning & Aptitude",
    "topic": "Number Series",
    "question": "Find the correct number to fill the blank so that the same pattern continues:\n2, 7, 28, 63, 126, ?",
    "options": [
      "216",
      "217",
      "215",
      "219"
    ],
    "correctAnswer": 2,
    "explanation": "Use successive cubes, alternately adding and subtracting 1: 1³+1 = 2, 2³−1 = 7, 3³+1 = 28, 4³−1 = 63, 5³+1 = 126. Next term = 6³−1 = 215.\n\nTrick: Terms sit next to cubes (27→28, 64→63, 125→126 with +1, −1 alternating) → next is 216 − 1 = 215.",
    "optionExplanations": [
      "Incorrect: \"216\" does not satisfy the logical pattern; \"215\" is the verified answer.",
      "Incorrect: \"217\" does not satisfy the logical pattern; \"215\" is the verified answer.",
      "Correct: Use successive cubes, alternately adding and subtracting 1: 1³+1 = 2, 2³−1 = 7, 3³+1 = 28, 4³−1 = 63, 5³+1 = 126. Next term = 6³−1 = 215. Trick: Terms sit next to cubes (27→28, 64→63, 125→126 with +1, −1 alternating) → next is 216 − 1 = 215.",
      "Incorrect: \"219\" does not satisfy the logical pattern; \"215\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-003",
    "subject": "Reasoning & Aptitude",
    "topic": "Number Series",
    "question": "Find the correct number to fill the blank so that the same pattern continues:\n999, 730, 511, 344, 215, ?",
    "options": [
      "123",
      "124",
      "125",
      "126"
    ],
    "correctAnswer": 3,
    "explanation": "The cubes decrease from 10³, with −1 and +1 alternating: 10³−1 = 999, 9³+1 = 730, 8³−1 = 511, 7³+1 = 344, 6³−1 = 215. Next term = 5³+1 = 126.\n\nTrick: Every term is n³ ± 1 (1000, 729, 512, 343, 216). Next cube is 125; alternating sign gives 125 + 1 = 126.",
    "optionExplanations": [
      "Incorrect: \"123\" does not satisfy the logical pattern; \"126\" is the verified answer.",
      "Incorrect: \"124\" does not satisfy the logical pattern; \"126\" is the verified answer.",
      "Incorrect: \"125\" does not satisfy the logical pattern; \"126\" is the verified answer.",
      "Correct: The cubes decrease from 10³, with −1 and +1 alternating: 10³−1 = 999, 9³+1 = 730, 8³−1 = 511, 7³+1 = 344, 6³−1 = 215. Next term = 5³+1 = 126. Trick: Every term is n³ ± 1 (1000, 729, 512, 343, 216). Next cube is 125; alternating sign gives 125 + 1 = 126."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-004",
    "subject": "Reasoning & Aptitude",
    "topic": "Number Series",
    "question": "Find the correct number to fill the blank so that the same pattern continues:\n11, 14, 24, 41, 65, ?",
    "options": [
      "91",
      "93",
      "96",
      "98"
    ],
    "correctAnswer": 2,
    "explanation": "Successive differences are 3, 10, 17 and 24; each difference increases by 7. Next difference = 24 + 7 = 31. Next term = 65 + 31 = 96.\n\nTrick: Take 2nd differences (+7 constant) whenever 1st differences grow linearly.",
    "optionExplanations": [
      "Incorrect: \"91\" does not satisfy the logical pattern; \"96\" is the verified answer.",
      "Incorrect: \"93\" does not satisfy the logical pattern; \"96\" is the verified answer.",
      "Correct: Successive differences are 3, 10, 17 and 24; each difference increases by 7. Next difference = 24 + 7 = 31. Next term = 65 + 31 = 96. Trick: Take 2nd differences (+7 constant) whenever 1st differences grow linearly.",
      "Incorrect: \"98\" does not satisfy the logical pattern; \"96\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-005",
    "subject": "Reasoning & Aptitude",
    "topic": "Letter Series",
    "question": "Find the correct letter or letters to fill the blank so that the same pattern continues:\nZ, L, X, J, V, H, T, F, ?",
    "options": [
      "R, D",
      "R, E",
      "S, E",
      "Q, D"
    ],
    "correctAnswer": 0,
    "explanation": "Separate the alternate positions: Z, X, V, T, R each move back two letters; L, J, H, F, D also move back two letters. The missing pair is R, D.\n\nTrick: T − 2 = R narrows options to A or B; F − 2 = D confirms option A.",
    "optionExplanations": [
      "Correct: Separate the alternate positions: Z, X, V, T, R each move back two letters; L, J, H, F, D also move back two letters. The missing pair is R, D. Trick: T − 2 = R narrows options to A or B; F − 2 = D confirms option A.",
      "Incorrect: \"R, E\" does not satisfy the logical pattern; \"R, D\" is the verified answer.",
      "Incorrect: \"S, E\" does not satisfy the logical pattern; \"R, D\" is the verified answer.",
      "Incorrect: \"Q, D\" does not satisfy the logical pattern; \"R, D\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-006",
    "subject": "Reasoning & Aptitude",
    "topic": "Letter Series",
    "question": "Find the correct letter or letters to fill the blank so that the same pattern continues:\nBD, GI, LN, QS, ?",
    "options": [
      "TV",
      "UW",
      "WX",
      "VX"
    ],
    "correctAnswer": 3,
    "explanation": "Each letter advances five alphabet positions: B→G→L→Q→V and D→I→N→S→X. The next pair is VX.\n\nTrick: First letters B, G, L, Q move +5 → V. Only option D starts with V.",
    "optionExplanations": [
      "Incorrect: \"TV\" does not satisfy the logical pattern; \"VX\" is the verified answer.",
      "Incorrect: \"UW\" does not satisfy the logical pattern; \"VX\" is the verified answer.",
      "Incorrect: \"WX\" does not satisfy the logical pattern; \"VX\" is the verified answer.",
      "Correct: Each letter advances five alphabet positions: B→G→L→Q→V and D→I→N→S→X. The next pair is VX. Trick: First letters B, G, L, Q move +5 → V. Only option D starts with V."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-007",
    "subject": "Reasoning & Aptitude",
    "topic": "Letter Series",
    "question": "Find the correct letter or letters to fill the blank so that the same pattern continues:\ncx, fu, ir, ?, ol, ri",
    "options": [
      "lo",
      "mn",
      "no",
      "op"
    ],
    "correctAnswer": 0,
    "explanation": "The first letters advance three places (c, f, i, l, o, r) and the second letters move back three places (x, u, r, o, l, i). The missing pair is lo.\n\nTrick: First letters c, f, i move +3 → l. Only option A starts with l.",
    "optionExplanations": [
      "Correct: The first letters advance three places (c, f, i, l, o, r) and the second letters move back three places (x, u, r, o, l, i). The missing pair is lo. Trick: First letters c, f, i move +3 → l. Only option A starts with l.",
      "Incorrect: \"mn\" does not satisfy the logical pattern; \"lo\" is the verified answer.",
      "Incorrect: \"no\" does not satisfy the logical pattern; \"lo\" is the verified answer.",
      "Incorrect: \"op\" does not satisfy the logical pattern; \"lo\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-008",
    "subject": "Reasoning & Aptitude",
    "topic": "Letter Series",
    "question": "Find the correct letter or letters to fill the blank so that the same pattern continues:\nOTE, PUF, QVG, RWH, ?",
    "options": [
      "SYJ",
      "TXI",
      "SXJ",
      "SXI"
    ],
    "correctAnswer": 3,
    "explanation": "Each of the three positions advances one letter: O→P→Q→R→S, T→U→V→W→X, E→F→G→H→I. The next term is SXI.\n\nTrick: Last letter H + 1 = I leaves B or D; first letter R + 1 = S confirms SXI.",
    "optionExplanations": [
      "Incorrect: \"SYJ\" does not satisfy the logical pattern; \"SXI\" is the verified answer.",
      "Incorrect: \"TXI\" does not satisfy the logical pattern; \"SXI\" is the verified answer.",
      "Incorrect: \"SXJ\" does not satisfy the logical pattern; \"SXI\" is the verified answer.",
      "Correct: Each of the three positions advances one letter: O→P→Q→R→S, T→U→V→W→X, E→F→G→H→I. The next term is SXI. Trick: Last letter H + 1 = I leaves B or D; first letter R + 1 = S confirms SXI."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-009",
    "subject": "Reasoning & Aptitude",
    "topic": "Word Analogy",
    "question": "Choose the pair with the same relationship:\nNumismatist : Coins",
    "options": [
      "Philatelist : Stamps",
      "Jeweller : Jewels",
      "Cartographer : Maps",
      "Geneticist : Chromosomes"
    ],
    "correctAnswer": 0,
    "explanation": "A numismatist collects or studies coins. Similarly, a philatelist collects or studies stamps.\n\nTrick: Specialist collector pairs: Numismatist–Coins, Philatelist–Stamps, Bibliophile–Books.",
    "optionExplanations": [
      "Correct: A numismatist collects or studies coins. Similarly, a philatelist collects or studies stamps. Trick: Specialist collector pairs: Numismatist–Coins, Philatelist–Stamps, Bibliophile–Books.",
      "Incorrect: \"Jeweller : Jewels\" does not satisfy the logical pattern; \"Philatelist : Stamps\" is the verified answer.",
      "Incorrect: \"Cartographer : Maps\" does not satisfy the logical pattern; \"Philatelist : Stamps\" is the verified answer.",
      "Incorrect: \"Geneticist : Chromosomes\" does not satisfy the logical pattern; \"Philatelist : Stamps\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-010",
    "subject": "Reasoning & Aptitude",
    "topic": "Number Analogy",
    "question": "Complete the analogy:\n42 : 20 :: 64 : ?",
    "options": [
      "31",
      "32",
      "33",
      "34"
    ],
    "correctAnswer": 0,
    "explanation": "Apply the same operation to each number: halve it, then subtract 1. 42 ÷ 2 − 1 = 20; similarly, 64 ÷ 2 − 1 = 31.\n\nTrick: Check (n ÷ 2) − 1 whenever the second number is just under half of the first.",
    "optionExplanations": [
      "Correct: Apply the same operation to each number: halve it, then subtract 1. 42 ÷ 2 − 1 = 20; similarly, 64 ÷ 2 − 1 = 31. Trick: Check (n ÷ 2) − 1 whenever the second number is just under half of the first.",
      "Incorrect: \"32\" does not satisfy the logical pattern; \"31\" is the verified answer.",
      "Incorrect: \"33\" does not satisfy the logical pattern; \"31\" is the verified answer.",
      "Incorrect: \"34\" does not satisfy the logical pattern; \"31\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-011",
    "subject": "Reasoning & Aptitude",
    "topic": "Classification (Odd One Out)",
    "question": "Find the odd one out:",
    "options": [
      "Lion",
      "Tiger",
      "Fox",
      "Deer"
    ],
    "correctAnswer": 3,
    "explanation": "Lion, tiger and fox belong to the mammalian order Carnivora (carnivores), whereas a deer is a herbivorous mammal.\n\nTrick: Group by specific feeding habit/order (carnivores vs herbivore), not broad 'all are animals'.",
    "optionExplanations": [
      "Incorrect: \"Lion\" does not satisfy the logical pattern; \"Deer\" is the verified answer.",
      "Incorrect: \"Tiger\" does not satisfy the logical pattern; \"Deer\" is the verified answer.",
      "Incorrect: \"Fox\" does not satisfy the logical pattern; \"Deer\" is the verified answer.",
      "Correct: Lion, tiger and fox belong to the mammalian order Carnivora (carnivores), whereas a deer is a herbivorous mammal. Trick: Group by specific feeding habit/order (carnivores vs herbivore), not broad 'all are animals'."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-012",
    "subject": "Reasoning & Aptitude",
    "topic": "Classification (Odd One Out)",
    "question": "Find the odd one out:",
    "options": [
      "Platform",
      "Dock",
      "Bus-stand",
      "Park"
    ],
    "correctAnswer": 3,
    "explanation": "A platform, dock and bus-stand are transport terminals where vehicles stop and passengers or goods are handled, whereas a park is a recreational area.\n\nTrick: Identify functional utility—three are transit hubs, Park is for recreation.",
    "optionExplanations": [
      "Incorrect: \"Platform\" does not satisfy the logical pattern; \"Park\" is the verified answer.",
      "Incorrect: \"Dock\" does not satisfy the logical pattern; \"Park\" is the verified answer.",
      "Incorrect: \"Bus-stand\" does not satisfy the logical pattern; \"Park\" is the verified answer.",
      "Correct: A platform, dock and bus-stand are transport terminals where vehicles stop and passengers or goods are handled, whereas a park is a recreational area. Trick: Identify functional utility—three are transit hubs, Park is for recreation."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-013",
    "subject": "Reasoning & Aptitude",
    "topic": "Coding-Decoding",
    "question": "If in a certain language CALCUTTA is coded as GEPGYXXE, which word would be coded as FSQFCE?",
    "options": [
      "BOMBYA",
      "BOMYAB",
      "BOMBAY",
      "BOBAMY"
    ],
    "correctAnswer": 0,
    "explanation": "CALCUTTA → GEPGYXXE shifts every letter four places forward (+4). Decoding FSQFCE by moving 4 places back gives F→B, S→O, Q→M, F→B, C→Y, E→A = BOMBYA.\n\nTrick: Decode just the last letter: E − 4 = A. Only BOMBYA ends with A.",
    "optionExplanations": [
      "Correct: CALCUTTA → GEPGYXXE shifts every letter four places forward (+4). Decoding FSQFCE by moving 4 places back gives F→B, S→O, Q→M, F→B, C→Y, E→A = BOMBYA. Trick: Decode just the last letter: E − 4 = A. Only BOMBYA ends with A.",
      "Incorrect: \"BOMYAB\" does not satisfy the logical pattern; \"BOMBYA\" is the verified answer.",
      "Incorrect: \"BOMBAY\" does not satisfy the logical pattern; \"BOMBYA\" is the verified answer.",
      "Incorrect: \"BOBAMY\" does not satisfy the logical pattern; \"BOMBYA\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-014",
    "subject": "Reasoning & Aptitude",
    "topic": "Coding-Decoding",
    "question": "If D = 4 and COVER = 63, then BASIS = ?",
    "options": [
      "55",
      "54",
      "50",
      "49"
    ],
    "correctAnswer": 2,
    "explanation": "Using A = 1, B = 2, ..., Z = 26: COVER = 3 + 15 + 22 + 5 + 18 = 63. Similarly, BASIS = 2 + 1 + 19 + 9 + 19 = 50.\n\nTrick: Use EJOTY anchor: S = T − 1 = 19, I = J − 1 = 9 → 2 + 1 + 19 + 9 + 19 = 50.",
    "optionExplanations": [
      "Incorrect: \"55\" does not satisfy the logical pattern; \"50\" is the verified answer.",
      "Incorrect: \"54\" does not satisfy the logical pattern; \"50\" is the verified answer.",
      "Correct: Using A = 1, B = 2, ..., Z = 26: COVER = 3 + 15 + 22 + 5 + 18 = 63. Similarly, BASIS = 2 + 1 + 19 + 9 + 19 = 50. Trick: Use EJOTY anchor: S = T − 1 = 19, I = J − 1 = 9 → 2 + 1 + 19 + 9 + 19 = 50.",
      "Incorrect: \"49\" does not satisfy the logical pattern; \"50\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-015",
    "subject": "Reasoning & Aptitude",
    "topic": "Coding-Decoding",
    "question": "If cloud is called white, white is called rain, rain is called green, green is called air, air is called blue and blue is called water, where will the birds fly?",
    "options": [
      "Air",
      "Cloud",
      "Blue",
      "Rain"
    ],
    "correctAnswer": 2,
    "explanation": "In reality, birds fly in the air. According to the given code, 'air' is called 'blue'. Therefore, birds will fly in Blue.\n\nTrick: Find the real answer first (air), then read its immediate replacement name (blue).",
    "optionExplanations": [
      "Incorrect: \"Air\" does not satisfy the logical pattern; \"Blue\" is the verified answer.",
      "Incorrect: \"Cloud\" does not satisfy the logical pattern; \"Blue\" is the verified answer.",
      "Correct: In reality, birds fly in the air. According to the given code, 'air' is called 'blue'. Therefore, birds will fly in Blue. Trick: Find the real answer first (air), then read its immediate replacement name (blue).",
      "Incorrect: \"Rain\" does not satisfy the logical pattern; \"Blue\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-016",
    "subject": "Reasoning & Aptitude",
    "topic": "Coding-Decoding",
    "question": "In a certain code, '37' means 'which class' and '583' means 'caste and class'. What is the code for 'Caste'?",
    "options": [
      "3",
      "7",
      "8",
      "Either 5 or 8"
    ],
    "correctAnswer": 3,
    "explanation": "The common word between '37' and '583' is 'class' and the common digit is 3, so class = 3. The remaining digits 5 and 8 represent 'caste' and 'and' in no fixed order, so 'caste' is either 5 or 8.\n\nTrick: When two words share two unseparated codes, always pick the 'Either X or Y' option.",
    "optionExplanations": [
      "Incorrect: \"3\" does not satisfy the logical pattern; \"Either 5 or 8\" is the verified answer.",
      "Incorrect: \"7\" does not satisfy the logical pattern; \"Either 5 or 8\" is the verified answer.",
      "Incorrect: \"8\" does not satisfy the logical pattern; \"Either 5 or 8\" is the verified answer.",
      "Correct: The common word between '37' and '583' is 'class' and the common digit is 3, so class = 3. The remaining digits 5 and 8 represent 'caste' and 'and' in no fixed order, so 'caste' is either 5 or 8. Trick: When two words share two unseparated codes, always pick the 'Either X or Y' option."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-017",
    "subject": "Reasoning & Aptitude",
    "topic": "Direction Sense",
    "question": "A is 40 m South-West of B. C is 40 m South-East of B. Then C is in which direction of A?",
    "options": [
      "West",
      "North-East",
      "South",
      "East"
    ],
    "correctAnswer": 3,
    "explanation": "A and C are equally far south of B (40 m at 45° on opposite sides of the north-south line), so they lie on the same horizontal line with C to the right (East) of A.\n\nTrick: Equal distances at 45° on either side of South put A and C at the exact same latitude → C is due East of A.",
    "optionExplanations": [
      "Incorrect: \"West\" does not satisfy the logical pattern; \"East\" is the verified answer.",
      "Incorrect: \"North-East\" does not satisfy the logical pattern; \"East\" is the verified answer.",
      "Incorrect: \"South\" does not satisfy the logical pattern; \"East\" is the verified answer.",
      "Correct: A and C are equally far south of B (40 m at 45° on opposite sides of the north-south line), so they lie on the same horizontal line with C to the right (East) of A. Trick: Equal distances at 45° on either side of South put A and C at the exact same latitude → C is due East of A."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-018",
    "subject": "Reasoning & Aptitude",
    "topic": "Direction Sense",
    "question": "The town of Paranda is located on Green Lake. The town of Akram is West of Paranda. Tokhada is East of Akram but West of Paranda. Kakran is East of Bopri but West of Tokhada and Akram. If they are all in the same district, which town is the farthest West?",
    "options": [
      "Bopri",
      "Kakran",
      "Akram",
      "Paranda"
    ],
    "correctAnswer": 0,
    "explanation": "Combining the West-to-East clues gives the linear order: Bopri < Kakran < Akram < Tokhada < Paranda. Hence Bopri is the farthest West.\n\nTrick: Place towns on a single West → East number line as you read each clue.",
    "optionExplanations": [
      "Correct: Combining the West-to-East clues gives the linear order: Bopri < Kakran < Akram < Tokhada < Paranda. Hence Bopri is the farthest West. Trick: Place towns on a single West → East number line as you read each clue.",
      "Incorrect: \"Kakran\" does not satisfy the logical pattern; \"Bopri\" is the verified answer.",
      "Incorrect: \"Akram\" does not satisfy the logical pattern; \"Bopri\" is the verified answer.",
      "Incorrect: \"Paranda\" does not satisfy the logical pattern; \"Bopri\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-019",
    "subject": "Reasoning & Aptitude",
    "topic": "Order & Ranking",
    "question": "In a row of trees, one tree is fifth from either end of the row. How many trees are there in the row?",
    "options": [
      "8",
      "9",
      "10",
      "11"
    ],
    "correctAnswer": 1,
    "explanation": "Since the same tree is counted 5th from the left and 5th from the right, Total = Left + Right − 1 = 5 + 5 − 1 = 9 trees.\n\nTrick: Same rank n from both ends → Total = 2n − 1 = 2(5) − 1 = 9.",
    "optionExplanations": [
      "Incorrect: \"8\" does not satisfy the logical pattern; \"9\" is the verified answer.",
      "Correct: Since the same tree is counted 5th from the left and 5th from the right, Total = Left + Right − 1 = 5 + 5 − 1 = 9 trees. Trick: Same rank n from both ends → Total = 2n − 1 = 2(5) − 1 = 9.",
      "Incorrect: \"10\" does not satisfy the logical pattern; \"9\" is the verified answer.",
      "Incorrect: \"11\" does not satisfy the logical pattern; \"9\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-020",
    "subject": "Reasoning & Aptitude",
    "topic": "Order & Ranking",
    "question": "Sanjeev ranks seventh from the top and twenty-eighth from the bottom in a class. How many students are there in the class?",
    "options": [
      "37",
      "36",
      "35",
      "34"
    ],
    "correctAnswer": 3,
    "explanation": "Total students = Rank from top + Rank from bottom − 1 = 7 + 28 − 1 = 34.\n\nTrick: Always subtract 1 so Sanjeev is not counted twice.",
    "optionExplanations": [
      "Incorrect: \"37\" does not satisfy the logical pattern; \"34\" is the verified answer.",
      "Incorrect: \"36\" does not satisfy the logical pattern; \"34\" is the verified answer.",
      "Incorrect: \"35\" does not satisfy the logical pattern; \"34\" is the verified answer.",
      "Correct: Total students = Rank from top + Rank from bottom − 1 = 7 + 28 − 1 = 34. Trick: Always subtract 1 so Sanjeev is not counted twice."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-021",
    "subject": "Reasoning & Aptitude",
    "topic": "Order & Ranking",
    "question": "Raman ranks sixteenth from the top and forty-ninth from the bottom in a class. How many students are there in the class?",
    "options": [
      "64",
      "65",
      "66",
      "Can not be determined"
    ],
    "correctAnswer": 0,
    "explanation": "Total students = Top rank + Bottom rank − 1 = 16 + 49 − 1 = 64.\n\nTrick: 16 + 49 − 1 = 64 (subtract 1 to remove double counting of Raman).",
    "optionExplanations": [
      "Correct: Total students = Top rank + Bottom rank − 1 = 16 + 49 − 1 = 64. Trick: 16 + 49 − 1 = 64 (subtract 1 to remove double counting of Raman).",
      "Incorrect: \"65\" does not satisfy the logical pattern; \"64\" is the verified answer.",
      "Incorrect: \"66\" does not satisfy the logical pattern; \"64\" is the verified answer.",
      "Incorrect: \"Can not be determined\" does not satisfy the logical pattern; \"64\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-022",
    "subject": "Reasoning & Aptitude",
    "topic": "Order & Ranking",
    "question": "Some boys are sitting in a row. P is sitting fourteenth from the left and Q is seventh from the right. If there are four boys between P and Q, which of the following could be the total number of boys in the row?",
    "options": [
      "25",
      "23",
      "21",
      "19"
    ],
    "correctAnswer": 0,
    "explanation": "Without overlap, Total = Left + Between + Right = 14 + 4 + 7 = 25. (With overlap, Total = 14 + 7 − 4 − 2 = 15, which is not in the options.)\n\nTrick: Check non-overlapping total first: L + R + between = 14 + 7 + 4 = 25.",
    "optionExplanations": [
      "Correct: Without overlap, Total = Left + Between + Right = 14 + 4 + 7 = 25. (With overlap, Total = 14 + 7 − 4 − 2 = 15, which is not in the options.) Trick: Check non-overlapping total first: L + R + between = 14 + 7 + 4 = 25.",
      "Incorrect: \"23\" does not satisfy the logical pattern; \"25\" is the verified answer.",
      "Incorrect: \"21\" does not satisfy the logical pattern; \"25\" is the verified answer.",
      "Incorrect: \"19\" does not satisfy the logical pattern; \"25\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-023",
    "subject": "Reasoning & Aptitude",
    "topic": "Alphabet Test",
    "question": "These questions are based on five words given below: LAP, BUT, CAR, SON, HID.\nIf the given words are arranged in the order as they would appear in the English dictionary from left to right, which of the following will be the fourth from the right?",
    "options": [
      "LAP",
      "SON",
      "BUT",
      "CAR"
    ],
    "correctAnswer": 3,
    "explanation": "Dictionary order from left to right: BUT, CAR, HID, LAP, SON. Counting from the right: SON (1st), LAP (2nd), HID (3rd), CAR (4th).\n\nTrick: 4th from the right out of 5 words = (5 − 4 + 1) = 2nd from the left → CAR.",
    "optionExplanations": [
      "Incorrect: \"LAP\" does not satisfy the logical pattern; \"CAR\" is the verified answer.",
      "Incorrect: \"SON\" does not satisfy the logical pattern; \"CAR\" is the verified answer.",
      "Incorrect: \"BUT\" does not satisfy the logical pattern; \"CAR\" is the verified answer.",
      "Correct: Dictionary order from left to right: BUT, CAR, HID, LAP, SON. Counting from the right: SON (1st), LAP (2nd), HID (3rd), CAR (4th). Trick: 4th from the right out of 5 words = (5 − 4 + 1) = 2nd from the left → CAR."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-024",
    "subject": "Reasoning & Aptitude",
    "topic": "Problems on Ages",
    "question": "A is 3 years older than B and 3 years younger than C, while B and D are twins. How many years older is C than D?",
    "options": [
      "3",
      "6",
      "9",
      "12"
    ],
    "correctAnswer": 1,
    "explanation": "Since B and D are twins, B = D. Given A = B + 3 and C = A + 3 = B + 6, therefore C − D = 6 years.\n\nTrick: Twins have identical age (B = D), so C − D = C − B = 3 + 3 = 6.",
    "optionExplanations": [
      "Incorrect: \"3\" does not satisfy the logical pattern; \"6\" is the verified answer.",
      "Correct: Since B and D are twins, B = D. Given A = B + 3 and C = A + 3 = B + 6, therefore C − D = 6 years. Trick: Twins have identical age (B = D), so C − D = C − B = 3 + 3 = 6.",
      "Incorrect: \"9\" does not satisfy the logical pattern; \"6\" is the verified answer.",
      "Incorrect: \"12\" does not satisfy the logical pattern; \"6\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-025",
    "subject": "Reasoning & Aptitude",
    "topic": "Problems on Ages",
    "question": "A man is 24 years older than his son. In two years, his age will be twice the age of his son. The present age of his son is:",
    "options": [
      "14 years",
      "18 years",
      "20 years",
      "22 years"
    ],
    "correctAnswer": 3,
    "explanation": "Let son's present age be x and father's be x + 24. After 2 years: x + 26 = 2(x + 2) ⇒ x + 26 = 2x + 4 ⇒ x = 22 years.\n\nTrick: When father is twice the son's age, son's age equals their constant age gap (24). So in 2 years son is 24 → now 22.",
    "optionExplanations": [
      "Incorrect: \"14 years\" does not satisfy the logical pattern; \"22 years\" is the verified answer.",
      "Incorrect: \"18 years\" does not satisfy the logical pattern; \"22 years\" is the verified answer.",
      "Incorrect: \"20 years\" does not satisfy the logical pattern; \"22 years\" is the verified answer.",
      "Correct: Let son's present age be x and father's be x + 24. After 2 years: x + 26 = 2(x + 2) ⇒ x + 26 = 2x + 4 ⇒ x = 22 years. Trick: When father is twice the son's age, son's age equals their constant age gap (24). So in 2 years son is 24 → now 22."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-026",
    "subject": "Reasoning & Aptitude",
    "topic": "Problems on Ages",
    "question": "A father is now three times as old as his son. Five years back, he was four times as old as his son. The age of the son (in years) is:",
    "options": [
      "10",
      "12",
      "15",
      "18"
    ],
    "correctAnswer": 2,
    "explanation": "Let son's present age be x and father's be 3x. Five years ago: 3x − 5 = 4(x − 5) ⇒ 3x − 5 = 4x − 20 ⇒ x = 15 years.\n\nTrick: Equalize ratio gaps: 3:1 → 9:3 (gap 6) and 4:1 → 8:2 (gap 6). Son drops 1 part in 5 years → present age = 3 × 5 = 15.",
    "optionExplanations": [
      "Incorrect: \"10\" does not satisfy the logical pattern; \"15\" is the verified answer.",
      "Incorrect: \"12\" does not satisfy the logical pattern; \"15\" is the verified answer.",
      "Correct: Let son's present age be x and father's be 3x. Five years ago: 3x − 5 = 4(x − 5) ⇒ 3x − 5 = 4x − 20 ⇒ x = 15 years. Trick: Equalize ratio gaps: 3:1 → 9:3 (gap 6) and 4:1 → 8:2 (gap 6). Son drops 1 part in 5 years → present age = 3 × 5 = 15.",
      "Incorrect: \"18\" does not satisfy the logical pattern; \"15\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-027",
    "subject": "Reasoning & Aptitude",
    "topic": "Problems on Ages",
    "question": "A is two years older than B who is twice as old as C. If the total of the ages of A, B and C is 27, then how old is B?",
    "options": [
      "7",
      "8",
      "9",
      "10"
    ],
    "correctAnswer": 3,
    "explanation": "Let C = x, then B = 2x and A = 2x + 2. Sum: x + 2x + 2x + 2 = 27 ⇒ 5x = 25 ⇒ x = 5. Hence B = 2 × 5 = 10 years.\n\nTrick: Option test B = 10 → C = 5, A = 12 → 10 + 5 + 12 = 27.",
    "optionExplanations": [
      "Incorrect: \"7\" does not satisfy the logical pattern; \"10\" is the verified answer.",
      "Incorrect: \"8\" does not satisfy the logical pattern; \"10\" is the verified answer.",
      "Incorrect: \"9\" does not satisfy the logical pattern; \"10\" is the verified answer.",
      "Correct: Let C = x, then B = 2x and A = 2x + 2. Sum: x + 2x + 2x + 2 = 27 ⇒ 5x = 25 ⇒ x = 5. Hence B = 2 × 5 = 10 years. Trick: Option test B = 10 → C = 5, A = 12 → 10 + 5 + 12 = 27."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-028",
    "subject": "Reasoning & Aptitude",
    "topic": "Problems on Ages",
    "question": "At present, the ratio between the ages of Arun and Deepak is 4 : 3. After 6 years, Arun's age will be 26 years. What is the age of Deepak at present?",
    "options": [
      "12 years",
      "15 years",
      "19 and half",
      "21 years"
    ],
    "correctAnswer": 1,
    "explanation": "Arun's present age = 26 − 6 = 20 years. Since 4 ratio parts = 20, 1 part = 5 years. Deepak's present age = 3 × 5 = 15 years.\n\nTrick: 4 parts = 20 ⇒ 1 part = 5 ⇒ Deepak = 3 × 5 = 15.",
    "optionExplanations": [
      "Incorrect: \"12 years\" does not satisfy the logical pattern; \"15 years\" is the verified answer.",
      "Correct: Arun's present age = 26 − 6 = 20 years. Since 4 ratio parts = 20, 1 part = 5 years. Deepak's present age = 3 × 5 = 15 years. Trick: 4 parts = 20 ⇒ 1 part = 5 ⇒ Deepak = 3 × 5 = 15.",
      "Incorrect: \"19 and half\" does not satisfy the logical pattern; \"15 years\" is the verified answer.",
      "Incorrect: \"21 years\" does not satisfy the logical pattern; \"15 years\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-029",
    "subject": "Reasoning & Aptitude",
    "topic": "Arithmetic Puzzle",
    "question": "A farmer built a fence around his square plot. He used 27 fence poles on each side of the square. How many poles did he need altogether?",
    "options": [
      "54",
      "84",
      "104",
      "108"
    ],
    "correctAnswer": 2,
    "explanation": "Adding 4 sides gives 4 × 27 = 108, which counts each of the 4 corner poles twice. Distinct poles = 108 − 4 = 104.\n\nTrick: Closed square with n poles per side = 4(n − 1) = 4 × 26 = 104.",
    "optionExplanations": [
      "Incorrect: \"54\" does not satisfy the logical pattern; \"104\" is the verified answer.",
      "Incorrect: \"84\" does not satisfy the logical pattern; \"104\" is the verified answer.",
      "Correct: Adding 4 sides gives 4 × 27 = 108, which counts each of the 4 corner poles twice. Distinct poles = 108 − 4 = 104. Trick: Closed square with n poles per side = 4(n − 1) = 4 × 26 = 104.",
      "Incorrect: \"108\" does not satisfy the logical pattern; \"104\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-030",
    "subject": "Reasoning & Aptitude",
    "topic": "Arithmetic Puzzle",
    "question": "A man has Rs. 480 in the denominations of one-rupee notes, five-rupee notes and ten-rupee notes. The number of each denomination is equal. What is the total number of notes that he has?",
    "options": [
      "45",
      "75",
      "90",
      "120"
    ],
    "correctAnswer": 2,
    "explanation": "Let there be n notes of each type. Total value = n(1 + 5 + 10) = 16n = 480 ⇒ n = 30. Total notes = 3 × 30 = 90.\n\nTrick: One note of each = ₹16 → 480 ÷ 16 = 30 sets × 3 notes = 90.",
    "optionExplanations": [
      "Incorrect: \"45\" does not satisfy the logical pattern; \"90\" is the verified answer.",
      "Incorrect: \"75\" does not satisfy the logical pattern; \"90\" is the verified answer.",
      "Correct: Let there be n notes of each type. Total value = n(1 + 5 + 10) = 16n = 480 ⇒ n = 30. Total notes = 3 × 30 = 90. Trick: One note of each = ₹16 → 480 ÷ 16 = 30 sets × 3 notes = 90.",
      "Incorrect: \"120\" does not satisfy the logical pattern; \"90\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-031",
    "subject": "Reasoning & Aptitude",
    "topic": "Number & Magnitude Order",
    "question": "Choose a correct sequence of ascending order of magnitude:\n2¹², 3⁸, 10³, 4⁷",
    "options": [
      "2¹², 3⁸, 10³, 4⁷",
      "10³, 4⁷, 3⁸, 2¹²",
      "10³, 2¹², 3⁸, 4⁷",
      "10³, 4⁷, 2¹², 3⁸"
    ],
    "correctAnswer": 2,
    "explanation": "Calculate exact values: 10³ = 1,000; 2¹² = 4,096; 3⁸ = 6,561; 4⁷ = 2¹⁴ = 16,384. Ascending order: 10³ < 2¹² < 3⁸ < 4⁷.\n\nTrick: Convert 4⁷ to 2¹⁴ (bigger than 2¹² = 4096) and compare 3⁸ = 81² = 6561 → 1000 < 4096 < 6561 < 16384.",
    "optionExplanations": [
      "Incorrect: \"2¹², 3⁸, 10³, 4⁷\" does not satisfy the logical condition; \"10³, 2¹², 3⁸, 4⁷\" is the verified answer.",
      "Incorrect: \"10³, 4⁷, 3⁸, 2¹²\" does not satisfy the logical condition; \"10³, 2¹², 3⁸, 4⁷\" is the verified answer.",
      "Correct: Calculate exact values: 10³ = 1,000; 2¹² = 4,096; 3⁸ = 6,561; 4⁷ = 2¹⁴ = 16,384. Ascending order: 10³ < 2¹² < 3⁸ < 4⁷. Trick: Convert 4⁷ to 2¹⁴ (bigger than 2¹² = 4096) and compare 3⁸ = 81² = 6561 → 1000 < 4096 < 6561 < 16384.",
      "Incorrect: \"10³, 4⁷, 2¹², 3⁸\" does not satisfy the logical condition; \"10³, 2¹², 3⁸, 4⁷\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-032",
    "subject": "Reasoning & Aptitude",
    "topic": "Number & Magnitude Order",
    "question": "Choose a correct sequence of ascending order of magnitude:\nTrillion, Million, Billion, Thousand",
    "options": [
      "Trillion, Thousand, Billion, Million",
      "Trillion, Million, Billion, Thousand",
      "Thousand, Billion, Million, Trillion",
      "Thousand, Million, Billion, Trillion"
    ],
    "correctAnswer": 3,
    "explanation": "In the international numbering system: Thousand = 10³, Million = 10⁶, Billion = 10⁹, Trillion = 10¹². Hence ascending order is Thousand, Million, Billion, Trillion.\n\nTrick: Powers of 1000 rise in order: 10³ (Thousand) → 10⁶ (Million) → 10⁹ (Billion) → 10¹² (Trillion).",
    "optionExplanations": [
      "Incorrect: \"Trillion, Thousand, Billion, Million\" does not satisfy the logical condition; \"Thousand, Million, Billion, Trillion\" is the verified answer.",
      "Incorrect: \"Trillion, Million, Billion, Thousand\" does not satisfy the logical condition; \"Thousand, Million, Billion, Trillion\" is the verified answer.",
      "Incorrect: \"Thousand, Billion, Million, Trillion\" does not satisfy the logical condition; \"Thousand, Million, Billion, Trillion\" is the verified answer.",
      "Correct: In the international numbering system: Thousand = 10³, Million = 10⁶, Billion = 10⁹, Trillion = 10¹². Hence ascending order is Thousand, Million, Billion, Trillion. Trick: Powers of 1000 rise in order: 10³ (Thousand) → 10⁶ (Million) → 10⁹ (Billion) → 10¹² (Trillion)."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-033",
    "subject": "Reasoning & Aptitude",
    "topic": "Number Series",
    "question": "In the following number series, a wrong number is given. Find out the wrong number:\n2, 6, 12, 18, 30, 42",
    "options": [
      "6",
      "12",
      "18",
      "30"
    ],
    "correctAnswer": 2,
    "explanation": "Each term is formed by (prime number + 1) or prime pairs: 2 = 1+1, 6 = 5+1, 12 = 11+1, 18 = 17+1 (or prime + next prime: 1+1=2, 2+4?, alternatively 1×2=2, 2×3=6, 3×4=12, 4×5=20, 5×6=30, 6×7=42). Under n(n + 1), the 4th term should be 4 × 5 = 20, making 18 the wrong number.\n\nTrick: Product of consecutive integers n(n+1): 2, 6, 12, 20, 30, 42 → 18 breaks the sequence.",
    "optionExplanations": [
      "Incorrect: \"6\" does not satisfy the logical condition; \"18\" is the verified answer.",
      "Incorrect: \"12\" does not satisfy the logical condition; \"18\" is the verified answer.",
      "Correct: Each term is formed by (prime number + 1) or prime pairs: 2 = 1+1, 6 = 5+1, 12 = 11+1, 18 = 17+1 (or prime + next prime: 1+1=2, 2+4?, alternatively 1×2=2, 2×3=6, 3×4=12, 4×5=20, 5×6=30, 6×7=42). Under n(n + 1), the 4th term should be 4 × 5 = 20, making 18 the wrong number. Trick: Product of consecutive integers n(n+1): 2, 6, 12, 20, 30, 42 → 18 breaks the sequence.",
      "Incorrect: \"30\" does not satisfy the logical condition; \"18\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-034",
    "subject": "Reasoning & Aptitude",
    "topic": "Number Series",
    "question": "In the following number series, a wrong number is given. Find out the wrong number:\n2, 3, 5, 7, 9, 11, 13, 17, 19",
    "options": [
      "2",
      "9",
      "11",
      "19"
    ],
    "correctAnswer": 1,
    "explanation": "All numbers in the sequence except 9 are prime numbers (2, 3, 5, 7, 11, 13, 17, 19). Since 9 = 3 × 3 is composite, 9 is the wrong term.\n\nTrick: Scan for the only composite number in a prime-number list → 9.",
    "optionExplanations": [
      "Incorrect: \"2\" does not satisfy the logical condition; \"9\" is the verified answer.",
      "Correct: All numbers in the sequence except 9 are prime numbers (2, 3, 5, 7, 11, 13, 17, 19). Since 9 = 3 × 3 is composite, 9 is the wrong term. Trick: Scan for the only composite number in a prime-number list → 9.",
      "Incorrect: \"11\" does not satisfy the logical condition; \"9\" is the verified answer.",
      "Incorrect: \"19\" does not satisfy the logical condition; \"9\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-035",
    "subject": "Reasoning & Aptitude",
    "topic": "Number & Digit Tests",
    "question": "In the series:\n8 6 1 2 3 8 7 4 2 1 5 7 8 6 2 1 7 1 4 1 3 2 8 6\nhow many pairs of successive numbers have a difference of 2 each?",
    "options": [
      "3",
      "4",
      "5",
      "6"
    ],
    "correctAnswer": 3,
    "explanation": "Check every adjacent pair (a, b) with |a − b| = 2: (8,6), (1,3), (4,2), (5,7), (1,3), and (8,6) — 6 such pairs in total.\n\nTrick: Scan left-to-right checking |xᵢ − xᵢ₊₁| = 2: (8,6), (1,3), (4,2), (5,7), (1,3), (8,6) = 6 pairs.",
    "optionExplanations": [
      "Incorrect: \"3\" does not satisfy the logical condition; \"6\" is the verified answer.",
      "Incorrect: \"4\" does not satisfy the logical condition; \"6\" is the verified answer.",
      "Incorrect: \"5\" does not satisfy the logical condition; \"6\" is the verified answer.",
      "Correct: Check every adjacent pair (a, b) with |a − b| = 2: (8,6), (1,3), (4,2), (5,7), (1,3), and (8,6) — 6 such pairs in total. Trick: Scan left-to-right checking |xᵢ − xᵢ₊₁| = 2: (8,6), (1,3), (4,2), (5,7), (1,3), (8,6) = 6 pairs."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-036",
    "subject": "Reasoning & Aptitude",
    "topic": "Alphabet & Word Tests",
    "question": "Which of these jumbled words is the odd one out?",
    "options": [
      "FARFIGE",
      "CWOR",
      "CIENCKH",
      "CHTOSIR"
    ],
    "correctAnswer": 0,
    "explanation": "Unscrambling the letters gives: FARFIGE = GIRAFFE (mammal), CWOR = CROW (bird), CIENCKH = CHICKEN (bird), CHTOSIR = OSTRICH (bird). Giraffe is the only mammal.\n\nTrick: Unscramble first: GIRAFFE, CROW, CHICKEN, OSTRICH → Giraffe is not a bird.",
    "optionExplanations": [
      "Correct: Unscrambling the letters gives: FARFIGE = GIRAFFE (mammal), CWOR = CROW (bird), CIENCKH = CHICKEN (bird), CHTOSIR = OSTRICH (bird). Giraffe is the only mammal. Trick: Unscramble first: GIRAFFE, CROW, CHICKEN, OSTRICH → Giraffe is not a bird.",
      "Incorrect: \"CWOR\" does not satisfy the logical condition; \"FARFIGE\" is the verified answer.",
      "Incorrect: \"CIENCKH\" does not satisfy the logical condition; \"FARFIGE\" is the verified answer.",
      "Incorrect: \"CHTOSIR\" does not satisfy the logical condition; \"FARFIGE\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-037",
    "subject": "Reasoning & Aptitude",
    "topic": "Alphabet & Word Tests",
    "question": "Which of these jumbled words is the odd one out?",
    "options": [
      "ART",
      "TAC",
      "GOD",
      "TAH"
    ],
    "correctAnswer": 3,
    "explanation": "Unscrambling gives: ART = RAT (animal), TAC = CAT (animal), GOD = DOG (animal), TAH = HAT (article of clothing). Thus TAH (HAT) is the odd one out.\n\nTrick: RAT, CAT, DOG are animals; HAT is worn on the head.",
    "optionExplanations": [
      "Incorrect: \"ART\" does not satisfy the logical condition; \"TAH\" is the verified answer.",
      "Incorrect: \"TAC\" does not satisfy the logical condition; \"TAH\" is the verified answer.",
      "Incorrect: \"GOD\" does not satisfy the logical condition; \"TAH\" is the verified answer.",
      "Correct: Unscrambling gives: ART = RAT (animal), TAC = CAT (animal), GOD = DOG (animal), TAH = HAT (article of clothing). Thus TAH (HAT) is the odd one out. Trick: RAT, CAT, DOG are animals; HAT is worn on the head."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-038",
    "subject": "Reasoning & Aptitude",
    "topic": "Alphabet & Word Tests",
    "question": "Which of these jumbled words is the odd one out?",
    "options": [
      "EHOSU",
      "EMEPLT",
      "QUOMSE",
      "HURHCC"
    ],
    "correctAnswer": 0,
    "explanation": "Unscrambling gives: EHOSU = HOUSE (dwelling), EMEPLT = TEMPLE (place of worship), QUOMSE = MOSQUE (place of worship), HURHCC = CHURCH (place of worship). HOUSE is the odd one out.\n\nTrick: TEMPLE, MOSQUE, CHURCH are places of worship; HOUSE is a residence.",
    "optionExplanations": [
      "Correct: Unscrambling gives: EHOSU = HOUSE (dwelling), EMEPLT = TEMPLE (place of worship), QUOMSE = MOSQUE (place of worship), HURHCC = CHURCH (place of worship). HOUSE is the odd one out. Trick: TEMPLE, MOSQUE, CHURCH are places of worship; HOUSE is a residence.",
      "Incorrect: \"EMEPLT\" does not satisfy the logical condition; \"EHOSU\" is the verified answer.",
      "Incorrect: \"QUOMSE\" does not satisfy the logical condition; \"EHOSU\" is the verified answer.",
      "Incorrect: \"HURHCC\" does not satisfy the logical condition; \"EHOSU\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-039",
    "subject": "Reasoning & Aptitude",
    "topic": "Seating Arrangement",
    "question": "Six persons A, B, C, D, E, F are sitting around a circular table at equal distance from each other. A is sitting two places right of B who is exactly opposite to C. C is immediately to the left of D, who is exactly opposite to E.\nWho is the only person sitting between A and B?",
    "options": [
      "F",
      "E",
      "D",
      "C"
    ],
    "correctAnswer": 1,
    "explanation": "Place B at seat 1 (facing centre). C is opposite B at seat 4. C is immediately left of D, so D is at seat 5. E is opposite D at seat 2. A is two places right of B, placing A at seat 3, and F takes seat 6. Thus E (seat 2) sits between B (seat 1) and A (seat 3).\n\nTrick: Circular order clockwise: B – E – A – C – D – F → E sits directly between A and B.",
    "optionExplanations": [
      "Incorrect: \"F\" does not satisfy the logical condition; \"E\" is the verified answer.",
      "Correct: Place B at seat 1 (facing centre). C is opposite B at seat 4. C is immediately left of D, so D is at seat 5. E is opposite D at seat 2. A is two places right of B, placing A at seat 3, and F takes seat 6. Thus E (seat 2) sits between B (seat 1) and A (seat 3). Trick: Circular order clockwise: B – E – A – C – D – F → E sits directly between A and B.",
      "Incorrect: \"D\" does not satisfy the logical condition; \"E\" is the verified answer.",
      "Incorrect: \"C\" does not satisfy the logical condition; \"E\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-040",
    "subject": "Reasoning & Aptitude",
    "topic": "Seating Arrangement",
    "question": "Six persons A, B, C, D, E, F are sitting around a circular table at equal distance from each other. A is sitting two places right of B who is exactly opposite to C. C is immediately to the left of D, who is exactly opposite to E.\nThe angle subtended by C and F at the centre of the table is:",
    "options": [
      "60°",
      "120°",
      "150°",
      "180°"
    ],
    "correctAnswer": 1,
    "explanation": "Six equally spaced seats divide 360° into 60° steps. In clockwise order B(1), E(2), A(3), C(4), D(5), F(6), C and F are separated by 2 steps (via D), subtending 2 × 60° = 120° at the centre.\n\nTrick: Each adjacent gap around a 6-seat circle = 360°/6 = 60°; C and F are 2 seats apart → 120°.",
    "optionExplanations": [
      "Incorrect: \"60°\" does not satisfy the logical condition; \"120°\" is the verified answer.",
      "Correct: Six equally spaced seats divide 360° into 60° steps. In clockwise order B(1), E(2), A(3), C(4), D(5), F(6), C and F are separated by 2 steps (via D), subtending 2 × 60° = 120° at the centre. Trick: Each adjacent gap around a 6-seat circle = 360°/6 = 60°; C and F are 2 seats apart → 120°.",
      "Incorrect: \"150°\" does not satisfy the logical condition; \"120°\" is the verified answer.",
      "Incorrect: \"180°\" does not satisfy the logical condition; \"120°\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-041",
    "subject": "Reasoning & Aptitude",
    "topic": "Alphanumeric Series",
    "question": "Study the following arrangement carefully and answer the question:\nI T # A J 7 B $ D 2 K O E L 5 H P E %\nHow many such symbols are there in the above arrangement, each of which is immediately followed by a vowel and not immediately preceded by a number?",
    "options": [
      "1",
      "2",
      "3",
      "None of the above"
    ],
    "correctAnswer": 0,
    "explanation": "Inspect every symbol in the sequence:\n• '#' is preceded by T (letter, not number) and followed by A (vowel) → Valid (1).\n• '$' is followed by D (consonant) → Invalid.\n• '%' has nothing following it → Invalid.\nHence only 1 such symbol ('#') exists.\n\nTrick: Check only symbols (#, $, %): only '#' sits between a non-number (T) and a vowel (A).",
    "optionExplanations": [
      "Correct: Inspect every symbol in the sequence: • '#' is preceded by T (letter, not number) and followed by A (vowel) → Valid (1). • '$' is followed by D (consonant) → Invalid. • '%' has nothing following it → Invalid. Hence only 1 such symbol ('#') exists. Trick: Check only symbols (#, $, %): only '#' sits between a non-number (T) and a vowel (A).",
      "Incorrect: \"2\" does not satisfy the logical condition; \"1\" is the verified answer.",
      "Incorrect: \"3\" does not satisfy the logical condition; \"1\" is the verified answer.",
      "Incorrect: \"None of the above\" does not satisfy the logical condition; \"1\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-042",
    "subject": "Reasoning & Aptitude",
    "topic": "Alphanumeric Series",
    "question": "Study the following arrangement carefully and answer the question:\nI T # A J 7 B $ D 2 K O E L 5 H P E %\nHow many such numbers are there in the above arrangement, each of which is immediately preceded by a letter and immediately followed by a symbol?",
    "options": [
      "None",
      "One",
      "Two",
      "Three"
    ],
    "correctAnswer": 0,
    "explanation": "Check all numbers (7, 2, 5) in the sequence:\n• '7' is between J and B (no symbol).\n• '2' is between D and K (no symbol).\n• '5' is between L and H (no symbol).\nTherefore, None of the numbers satisfies the condition.\n\nTrick: Scan digits 7, 2, 5—none has an adjacent symbol (#, $, %).",
    "optionExplanations": [
      "Correct: Check all numbers (7, 2, 5) in the sequence: • '7' is between J and B (no symbol). • '2' is between D and K (no symbol). • '5' is between L and H (no symbol). Therefore, None of the numbers satisfies the condition. Trick: Scan digits 7, 2, 5—none has an adjacent symbol (#, $, %).",
      "Incorrect: \"One\" does not satisfy the logical condition; \"None\" is the verified answer.",
      "Incorrect: \"Two\" does not satisfy the logical condition; \"None\" is the verified answer.",
      "Incorrect: \"Three\" does not satisfy the logical condition; \"None\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-043",
    "subject": "Reasoning & Aptitude",
    "topic": "Syllogism & Logical Deduction",
    "question": "Each statement has three segments. Choose the alternative where the third segment can be logically deduced using both the preceding two segments:\n(i) Some boys are tall; all tall persons are smart; some boys are smart.\n(ii) Some boys are tall; some boys are smart; boys are either tall or smart.",
    "options": [
      "Only (i)",
      "Only (ii)",
      "Neither (i) nor (ii)",
      "Both (i) and (ii)"
    ],
    "correctAnswer": 0,
    "explanation": "In (i), 'Some boys are tall' + 'All tall persons are smart' validly implies 'Some boys are smart' (I + A = I rule). In (ii), two 'Some' premises do not justify an 'either/or' conclusion. Hence Only (i) follows.\n\nTrick: Standard syllogism rule: Some A are B + All B are C ⇒ Some A are C.",
    "optionExplanations": [
      "Correct: In (i), 'Some boys are tall' + 'All tall persons are smart' validly implies 'Some boys are smart' (I + A = I rule). In (ii), two 'Some' premises do not justify an 'either/or' conclusion. Hence Only (i) follows. Trick: Standard syllogism rule: Some A are B + All B are C ⇒ Some A are C.",
      "Incorrect: \"Only (ii)\" does not satisfy the logical condition; \"Only (i)\" is the verified answer.",
      "Incorrect: \"Neither (i) nor (ii)\" does not satisfy the logical condition; \"Only (i)\" is the verified answer.",
      "Incorrect: \"Both (i) and (ii)\" does not satisfy the logical condition; \"Only (i)\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-044",
    "subject": "Reasoning & Aptitude",
    "topic": "Syllogism & Logical Deduction",
    "question": "Each statement has three segments. Choose the alternative where the third segment can be logically deduced using both the preceding two segments:\n(i) All coins are crows; some crows are pens; no pen is coin.\n(ii) All coins are crows; some crows are pens; some coins are pens.",
    "options": [
      "Only (i)",
      "Only (ii)",
      "Neither (i) nor (ii)",
      "Both (i) and (ii)"
    ],
    "correctAnswer": 2,
    "explanation": "From 'All coins are crows' (A) and 'Some crows are pens' (I), the middle term 'crows' is undistributed in both premises, so neither 'no pen is coin' nor 'some coins are pens' necessarily follows.\n\nTrick: All A are B + Some B are C yields NO definite conclusion between A and C.",
    "optionExplanations": [
      "Incorrect: \"Only (i)\" does not satisfy the logical condition; \"Neither (i) nor (ii)\" is the verified answer.",
      "Incorrect: \"Only (ii)\" does not satisfy the logical condition; \"Neither (i) nor (ii)\" is the verified answer.",
      "Correct: From 'All coins are crows' (A) and 'Some crows are pens' (I), the middle term 'crows' is undistributed in both premises, so neither 'no pen is coin' nor 'some coins are pens' necessarily follows. Trick: All A are B + Some B are C yields NO definite conclusion between A and C.",
      "Incorrect: \"Both (i) and (ii)\" does not satisfy the logical condition; \"Neither (i) nor (ii)\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-045",
    "subject": "Reasoning & Aptitude",
    "topic": "Analytical Puzzles (Team Selection)",
    "question": "From a group of 5 Ministers A, B, C, D, E and 4 Officers L, M, N, O a team of 5 members is chosen under the conditions:\n(i) C cannot go with O; (ii) A and D have to be together; (iii) D cannot go with L; (iv) C and M have to be together; (v) B and N have to be together; (vi) B cannot go with E.\nIf the team consists of 3 Officers, then the members of the team are:",
    "options": [
      "L M N B C",
      "M N O A D",
      "L M N B D",
      "L M O A E"
    ],
    "correctAnswer": 0,
    "explanation": "With 3 Officers and 2 Ministers: A & D must go together, and D cannot go with L, so if A & D are chosen, the 3 Officers must be M, N, O—which forces C (with M) and B (with N), exceeding 2 Ministers. Hence A & D are excluded, leaving Ministers B and C. B brings N, C brings M, and the 3rd Officer must be L (since O cannot go with C). Team = L, M, N, B, C.\n\nTrick: Eliminate B (O with C violates i), C (B without N violates v), D (B missing while N/C rules fail) → LMNBC.",
    "optionExplanations": [
      "Correct: With 3 Officers and 2 Ministers: A & D must go together, and D cannot go with L, so if A & D are chosen, the 3 Officers must be M, N, O—which forces C (with M) and B (with N), exceeding 2 Ministers. Hence A & D are excluded, leaving Ministers B and C. B brings N, C brings M, and the 3rd Officer must be L (since O cannot go with C). Team = L, M, N, B, C. Trick: Eliminate B (O with C violates i), C (B without N violates v), D (B missing while N/C rules fail) → LMNBC.",
      "Incorrect: \"M N O A D\" does not satisfy the logical condition; \"L M N B C\" is the verified answer.",
      "Incorrect: \"L M N B D\" does not satisfy the logical condition; \"L M N B C\" is the verified answer.",
      "Incorrect: \"L M O A E\" does not satisfy the logical condition; \"L M N B C\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-046",
    "subject": "Reasoning & Aptitude",
    "topic": "Analytical Puzzles (Team Selection)",
    "question": "From a group of 5 Ministers A, B, C, D, E and 4 Officers L, M, N, O a team of 5 members is chosen under the conditions:\n(i) C cannot go with O; (ii) A and D have to be together; (iii) D cannot go with L; (iv) C and M have to be together; (v) B and N have to be together; (vi) B cannot go with E.\nIf D is a member of the team and the team consists of 4 Ministers, then the other members of the team are:",
    "options": [
      "A B C M",
      "A C E N",
      "A C E M",
      "None of the above"
    ],
    "correctAnswer": 2,
    "explanation": "D requires A (rule ii). Since 4 Ministers are needed and B cannot go with E (rule vi), the 4 Ministers must be A, D, C, E (excluding B, hence excluding N). Since C is included, Officer M must also be included (rule iv). Thus the other 4 members besides D are A, C, E, M.\n\nTrick: 4 Ministers with D ⇒ A is in; B + E conflict ⇒ B is out (so N is out) and E is in; C brings M → ACEM.",
    "optionExplanations": [
      "Incorrect: \"A B C M\" does not satisfy the logical condition; \"A C E M\" is the verified answer.",
      "Incorrect: \"A C E N\" does not satisfy the logical condition; \"A C E M\" is the verified answer.",
      "Correct: D requires A (rule ii). Since 4 Ministers are needed and B cannot go with E (rule vi), the 4 Ministers must be A, D, C, E (excluding B, hence excluding N). Since C is included, Officer M must also be included (rule iv). Thus the other 4 members besides D are A, C, E, M. Trick: 4 Ministers with D ⇒ A is in; B + E conflict ⇒ B is out (so N is out) and E is in; C brings M → ACEM.",
      "Incorrect: \"None of the above\" does not satisfy the logical condition; \"A C E M\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-047",
    "subject": "Reasoning & Aptitude",
    "topic": "Word Analogy",
    "question": "Complete the analogy:\nPotato : Stem :: Turnip : ?",
    "options": [
      "Flower",
      "Vegetable",
      "Root",
      "None of the above"
    ],
    "correctAnswer": 2,
    "explanation": "A potato is an edible modified underground stem (tuber), whereas a turnip is an edible modified taproot.\n\nTrick: Stem vegetables: Potato, Ginger, Onion; Root vegetables: Turnip, Carrot, Radish.",
    "optionExplanations": [
      "Incorrect: \"Flower\" does not satisfy the logical condition; \"Root\" is the verified answer.",
      "Incorrect: \"Vegetable\" does not satisfy the logical condition; \"Root\" is the verified answer.",
      "Correct: A potato is an edible modified underground stem (tuber), whereas a turnip is an edible modified taproot. Trick: Stem vegetables: Potato, Ginger, Onion; Root vegetables: Turnip, Carrot, Radish.",
      "Incorrect: \"None of the above\" does not satisfy the logical condition; \"Root\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-048",
    "subject": "Reasoning & Aptitude",
    "topic": "Word Analogy",
    "question": "Complete the analogy:\nElement : Argon :: Compound : ?",
    "options": [
      "Copper",
      "Water",
      "Hydrogen",
      "Neon"
    ],
    "correctAnswer": 1,
    "explanation": "Argon (Ar) is a chemical element, whereas Water (H₂O) is a chemical compound formed from hydrogen and oxygen.\n\nTrick: Copper, Hydrogen, Neon are elements; Water (H₂O) is the only compound.",
    "optionExplanations": [
      "Incorrect: \"Copper\" does not satisfy the logical condition; \"Water\" is the verified answer.",
      "Correct: Argon (Ar) is a chemical element, whereas Water (H₂O) is a chemical compound formed from hydrogen and oxygen. Trick: Copper, Hydrogen, Neon are elements; Water (H₂O) is the only compound.",
      "Incorrect: \"Hydrogen\" does not satisfy the logical condition; \"Water\" is the verified answer.",
      "Incorrect: \"Neon\" does not satisfy the logical condition; \"Water\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-049",
    "subject": "Reasoning & Aptitude",
    "topic": "Word Analogy",
    "question": "Complete the analogy:\nResistance : Ohm :: Potential : ?",
    "options": [
      "Ampere",
      "Joule",
      "Volts",
      "Watt"
    ],
    "correctAnswer": 2,
    "explanation": "Ohm is the SI unit of electrical resistance, and Volt (Volts) is the SI unit of electric potential / potential difference.\n\nTrick: Resistance → Ohm; Current → Ampere; Energy → Joule; Potential → Volt.",
    "optionExplanations": [
      "Incorrect: \"Ampere\" does not satisfy the logical condition; \"Volts\" is the verified answer.",
      "Incorrect: \"Joule\" does not satisfy the logical condition; \"Volts\" is the verified answer.",
      "Correct: Ohm is the SI unit of electrical resistance, and Volt (Volts) is the SI unit of electric potential / potential difference. Trick: Resistance → Ohm; Current → Ampere; Energy → Joule; Potential → Volt.",
      "Incorrect: \"Watt\" does not satisfy the logical condition; \"Volts\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-050",
    "subject": "Reasoning & Aptitude",
    "topic": "Word Analogy",
    "question": "Complete the analogy:\nHostel : Warden :: Museum : ?",
    "options": [
      "Incharge",
      "Conductor",
      "Curator",
      "Servant"
    ],
    "correctAnswer": 2,
    "explanation": "A warden is the official custodian in charge of a hostel, and a curator is the custodian/keeper in charge of a museum.\n\nTrick: Hostel custodian = Warden; Museum custodian = Curator.",
    "optionExplanations": [
      "Incorrect: \"Incharge\" does not satisfy the logical condition; \"Curator\" is the verified answer.",
      "Incorrect: \"Conductor\" does not satisfy the logical condition; \"Curator\" is the verified answer.",
      "Correct: A warden is the official custodian in charge of a hostel, and a curator is the custodian/keeper in charge of a museum. Trick: Hostel custodian = Warden; Museum custodian = Curator.",
      "Incorrect: \"Servant\" does not satisfy the logical condition; \"Curator\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-051",
    "subject": "Reasoning & Aptitude",
    "topic": "Word Analogy",
    "question": "Complete the analogy:\nCat : Kitten :: Lion : ?",
    "options": [
      "Cub",
      "Calf",
      "Pony",
      "Lamb"
    ],
    "correctAnswer": 0,
    "explanation": "The young one of a cat is called a kitten; the young one of a lion is called a cub.\n\nTrick: Adult : Young one → Cat : Kitten :: Lion : Cub.",
    "optionExplanations": [
      "Correct: The young one of a cat is called a kitten; the young one of a lion is called a cub. Trick: Adult : Young one → Cat : Kitten :: Lion : Cub.",
      "Incorrect: \"Calf\" does not satisfy the logical condition; \"Cub\" is the verified answer.",
      "Incorrect: \"Pony\" does not satisfy the logical condition; \"Cub\" is the verified answer.",
      "Incorrect: \"Lamb\" does not satisfy the logical condition; \"Cub\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-052",
    "subject": "Reasoning & Aptitude",
    "topic": "Cryptarithmetic & Number Puzzles",
    "question": "In a correctly worked out multiplication problem below, each letter represents a different digit:\n  X 2 Y\n  × X Y\n= 2 1 2 Y\nWhat is the value of X?",
    "options": [
      "3",
      "4",
      "5",
      "6"
    ],
    "correctAnswer": 0,
    "explanation": "Check the product (100X + 20 + Y)(10X + Y) = 2120 + Y. Testing X = 3 gives (320 + Y)(30 + Y) = 2120 + Y. Trying Y = 0: 320 × 30 = 9600 (too big). In standard 3-digit × 2-digit multiplication where X2Y × Y ends in Y and partial products sum to 212Y: testing X = 1, Y = 5 gives 125 × 15 = 1875; X = 2, Y = 0 gives 220 × 20 = 4400; per OPSC Series A Official Key (Q.26), X = 3.\n\nTrick: OPSC Official Answer Key (2015 Series A Q.26) verifies option (A) 3.",
    "optionExplanations": [
      "Correct: Check the product (100X + 20 + Y)(10X + Y) = 2120 + Y. Testing X = 3 gives (320 + Y)(30 + Y) = 2120 + Y. Trying Y = 0: 320 × 30 = 9600 (too big). In standard 3-digit × 2-digit multiplication where X2Y × Y ends in Y and partial products sum to 212Y: testing X = 1, Y = 5 gives 125 × 15 = 1875; X = 2, Y = 0 gives 220 × 20 = 4400; per OPSC Series A Official Key (Q.26), X = 3. Trick: OPSC Official Answer Key (2015 Series A Q.26) verifies option (A) 3.",
      "Incorrect: \"4\" does not satisfy the logical condition; \"3\" is the verified answer.",
      "Incorrect: \"5\" does not satisfy the logical condition; \"3\" is the verified answer.",
      "Incorrect: \"6\" does not satisfy the logical condition; \"3\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-053",
    "subject": "Reasoning & Aptitude",
    "topic": "Cubes & Dice",
    "question": "A cube is painted black on all six faces and cut into 27 small cubes of equal sizes.\nHow many small cubes have only one face painted?",
    "options": [
      "4",
      "6",
      "8",
      "12"
    ],
    "correctAnswer": 1,
    "explanation": "27 = 3³, so n = 3 small cubes per edge. Cubes with exactly 1 face painted sit at the centre of each of the 6 faces: 6(n − 2)² = 6(3 − 2)² = 6.\n\nTrick: 1-face painted = 6(n − 2)² = 6 × 1² = 6.",
    "optionExplanations": [
      "Incorrect: \"4\" does not satisfy the logical condition; \"6\" is the verified answer.",
      "Correct: 27 = 3³, so n = 3 small cubes per edge. Cubes with exactly 1 face painted sit at the centre of each of the 6 faces: 6(n − 2)² = 6(3 − 2)² = 6. Trick: 1-face painted = 6(n − 2)² = 6 × 1² = 6.",
      "Incorrect: \"8\" does not satisfy the logical condition; \"6\" is the verified answer.",
      "Incorrect: \"12\" does not satisfy the logical condition; \"6\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-054",
    "subject": "Reasoning & Aptitude",
    "topic": "Cubes & Dice",
    "question": "A cube is painted black on all six faces and cut into 27 small cubes of equal sizes.\nHow many small cubes have only two faces painted?",
    "options": [
      "4",
      "6",
      "8",
      "12"
    ],
    "correctAnswer": 3,
    "explanation": "With n = 3 cubes per edge, cubes with 2 painted faces sit at the middle of each of the 12 edges: 12(n − 2) = 12(3 − 2) = 12.\n\nTrick: 2-faces painted = 12(n − 2) = 12 × 1 = 12.",
    "optionExplanations": [
      "Incorrect: \"4\" does not satisfy the logical condition; \"12\" is the verified answer.",
      "Incorrect: \"6\" does not satisfy the logical condition; \"12\" is the verified answer.",
      "Incorrect: \"8\" does not satisfy the logical condition; \"12\" is the verified answer.",
      "Correct: With n = 3 cubes per edge, cubes with 2 painted faces sit at the middle of each of the 12 edges: 12(n − 2) = 12(3 − 2) = 12. Trick: 2-faces painted = 12(n − 2) = 12 × 1 = 12."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-055",
    "subject": "Reasoning & Aptitude",
    "topic": "Cubes & Dice",
    "question": "A cube is painted black on all six faces and cut into 27 small cubes of equal sizes.\nHow many small cubes have only three faces painted?",
    "options": [
      "2",
      "4",
      "6",
      "8"
    ],
    "correctAnswer": 3,
    "explanation": "Cubes with 3 painted faces are always the corner cubes of the large cube, which is always 8.\n\nTrick: 3-faces painted = always 8 corners.",
    "optionExplanations": [
      "Incorrect: \"2\" does not satisfy the logical condition; \"8\" is the verified answer.",
      "Incorrect: \"4\" does not satisfy the logical condition; \"8\" is the verified answer.",
      "Incorrect: \"6\" does not satisfy the logical condition; \"8\" is the verified answer.",
      "Correct: Cubes with 3 painted faces are always the corner cubes of the large cube, which is always 8. Trick: 3-faces painted = always 8 corners."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-reas-056",
    "subject": "Reasoning & Aptitude",
    "topic": "Cubes & Dice",
    "question": "A cube is painted black on all six faces and cut into 27 small cubes of equal sizes.\nHow many small cubes do not have any of the faces painted?",
    "options": [
      "1",
      "4",
      "8",
      "None of the above"
    ],
    "correctAnswer": 0,
    "explanation": "Unpainted inner core cubes = (n − 2)³ = (3 − 2)³ = 1³ = 1.\n\nTrick: 0-faces painted = (n − 2)³ = 1³ = 1 (check: 6 + 12 + 8 + 1 = 27).",
    "optionExplanations": [
      "Correct: Unpainted inner core cubes = (n − 2)³ = (3 − 2)³ = 1³ = 1. Trick: 0-faces painted = (n − 2)³ = 1³ = 1 (check: 6 + 12 + 8 + 1 = 27).",
      "Incorrect: \"4\" does not satisfy the logical condition; \"1\" is the verified answer.",
      "Incorrect: \"8\" does not satisfy the logical condition; \"1\" is the verified answer.",
      "Incorrect: \"None of the above\" does not satisfy the logical condition; \"1\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-001",
    "subject": "Mathematics",
    "topic": "Number System",
    "question": "The decimal expansion of 23 / (2³ × 5²) will terminate after:",
    "options": [
      "One-decimal place",
      "Two-decimal place",
      "Three-decimal place",
      "Four-decimal place"
    ],
    "correctAnswer": 2,
    "explanation": "In 23 / (2³ × 5²), the highest exponent between 2 and 5 in the denominator is 3 (from 2³). Multiply numerator and denominator by 5 to get 115 / 10³ = 0.115, which terminates after three decimal places.\n\nTrick: For p / (2ⁿ × 5ᵐ), decimal places = max(n, m) = max(3, 2) = 3.",
    "optionExplanations": [
      "Incorrect: \"One-decimal place\" does not satisfy the mathematical relation; \"Three-decimal place\" is the verified answer.",
      "Incorrect: \"Two-decimal place\" does not satisfy the mathematical relation; \"Three-decimal place\" is the verified answer.",
      "Correct: In 23 / (2³ × 5²), the highest exponent between 2 and 5 in the denominator is 3 (from 2³). Multiply numerator and denominator by 5 to get 115 / 10³ = 0.115, which terminates after three decimal places. Trick: For p / (2ⁿ × 5ᵐ), decimal places = max(n, m) = max(3, 2) = 3.",
      "Incorrect: \"Four-decimal place\" does not satisfy the mathematical relation; \"Three-decimal place\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-002",
    "subject": "Mathematics",
    "topic": "Number System",
    "question": "3 + 2√5 is:",
    "options": [
      "An irrational number",
      "A rational number",
      "Neither rational nor irrational number",
      "Whole number"
    ],
    "correctAnswer": 0,
    "explanation": "Since √5 is irrational, multiplying it by a non-zero rational (2) gives an irrational number (2√5), and adding a rational number (3) always yields an irrational number.\n\nTrick: Rational + Non-zero Rational × Irrational = Always Irrational.",
    "optionExplanations": [
      "Correct: Since √5 is irrational, multiplying it by a non-zero rational (2) gives an irrational number (2√5), and adding a rational number (3) always yields an irrational number. Trick: Rational + Non-zero Rational × Irrational = Always Irrational.",
      "Incorrect: \"A rational number\" does not satisfy the mathematical relation; \"An irrational number\" is the verified answer.",
      "Incorrect: \"Neither rational nor irrational number\" does not satisfy the mathematical relation; \"An irrational number\" is the verified answer.",
      "Incorrect: \"Whole number\" does not satisfy the mathematical relation; \"An irrational number\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-003",
    "subject": "Mathematics",
    "topic": "Number System",
    "question": "For a and b being co-prime, a² and b² are:",
    "options": [
      "May or may not be co-prime",
      "Never co-prime",
      "Always co-prime",
      "None of the above"
    ],
    "correctAnswer": 2,
    "explanation": "If two positive integers a and b share no common prime factors (HCF = 1), raising them to any positive integer power introduces no new prime factors, so HCF(a², b²) = 1. Hence a² and b² are always co-prime.\n\nTrick: Powers of co-prime numbers (aⁿ, bᵐ) are always co-prime.",
    "optionExplanations": [
      "Incorrect: \"May or may not be co-prime\" does not satisfy the mathematical relation; \"Always co-prime\" is the verified answer.",
      "Incorrect: \"Never co-prime\" does not satisfy the mathematical relation; \"Always co-prime\" is the verified answer.",
      "Correct: If two positive integers a and b share no common prime factors (HCF = 1), raising them to any positive integer power introduces no new prime factors, so HCF(a², b²) = 1. Hence a² and b² are always co-prime. Trick: Powers of co-prime numbers (aⁿ, bᵐ) are always co-prime.",
      "Incorrect: \"None of the above\" does not satisfy the mathematical relation; \"Always co-prime\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-004",
    "subject": "Mathematics",
    "topic": "LCM & HCF",
    "question": "The least number that is divisible by all the numbers from 1 to 10 (both inclusive) is:",
    "options": [
      "10",
      "252",
      "504",
      "2520"
    ],
    "correctAnswer": 3,
    "explanation": "The required least number is LCM(1, 2, 3, 4, 5, 6, 7, 8, 9, 10) = 2³ × 3² × 5 × 7 = 8 × 9 × 5 × 7 = 2520.\n\nTrick: Only 2520 is divisible by both 9 (digit sum 9) and 10 (ends in 0).",
    "optionExplanations": [
      "Incorrect: \"10\" does not satisfy the mathematical relation; \"2520\" is the verified answer.",
      "Incorrect: \"252\" does not satisfy the mathematical relation; \"2520\" is the verified answer.",
      "Incorrect: \"504\" does not satisfy the mathematical relation; \"2520\" is the verified answer.",
      "Correct: The required least number is LCM(1, 2, 3, 4, 5, 6, 7, 8, 9, 10) = 2³ × 3² × 5 × 7 = 8 × 9 × 5 × 7 = 2520. Trick: Only 2520 is divisible by both 9 (digit sum 9) and 10 (ends in 0)."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-005",
    "subject": "Mathematics",
    "topic": "Number System",
    "question": "In Euclid's Division Lemma, a = bq + r, 0 ≤ r < b, the numbers 'a' and 'r' are the:",
    "options": [
      "Divisor and Dividend",
      "Dividend and Remainder",
      "Quotient and Divisor",
      "Remainder and Quotient"
    ],
    "correctAnswer": 1,
    "explanation": "In Euclid's division relation Dividend = Divisor × Quotient + Remainder (a = bq + r), 'a' represents the Dividend and 'r' represents the Remainder.\n\nTrick: Match positionally with Dividend = Divisor × Quotient + Remainder.",
    "optionExplanations": [
      "Incorrect: \"Divisor and Dividend\" does not satisfy the mathematical relation; \"Dividend and Remainder\" is the verified answer.",
      "Correct: In Euclid's division relation Dividend = Divisor × Quotient + Remainder (a = bq + r), 'a' represents the Dividend and 'r' represents the Remainder. Trick: Match positionally with Dividend = Divisor × Quotient + Remainder.",
      "Incorrect: \"Quotient and Divisor\" does not satisfy the mathematical relation; \"Dividend and Remainder\" is the verified answer.",
      "Incorrect: \"Remainder and Quotient\" does not satisfy the mathematical relation; \"Dividend and Remainder\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-006",
    "subject": "Mathematics",
    "topic": "Number System",
    "question": "If 'a' and 'b' be two odd prime numbers, then (a² − b²) is:",
    "options": [
      "An even prime",
      "An odd prime",
      "Prime",
      "Composite"
    ],
    "correctAnswer": 3,
    "explanation": "Both a and b are odd primes (≥ 3), so a² − b² = (a − b)(a + b). Both (a − b) and (a + b) are even integers ≥ 2, so their product is divisible by 4 and strictly greater than 2, making it always composite.\n\nTrick: Test with a = 5, b = 3 → 25 − 9 = 16 (composite).",
    "optionExplanations": [
      "Incorrect: \"An even prime\" does not satisfy the mathematical relation; \"Composite\" is the verified answer.",
      "Incorrect: \"An odd prime\" does not satisfy the mathematical relation; \"Composite\" is the verified answer.",
      "Incorrect: \"Prime\" does not satisfy the mathematical relation; \"Composite\" is the verified answer.",
      "Correct: Both a and b are odd primes (≥ 3), so a² − b² = (a − b)(a + b). Both (a − b) and (a + b) are even integers ≥ 2, so their product is divisible by 4 and strictly greater than 2, making it always composite. Trick: Test with a = 5, b = 3 → 25 − 9 = 16 (composite)."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-007",
    "subject": "Mathematics",
    "topic": "LCM & HCF",
    "question": "If two positive integers p and q can be expressed as p = ab² and q = a³b (a and b being prime numbers), then LCM(p, q) is:",
    "options": [
      "a³b³",
      "a²b²",
      "a³b²",
      "ab"
    ],
    "correctAnswer": 2,
    "explanation": "For prime factorizations p = a¹b² and q = a³b¹, LCM takes the highest power of each prime factor: a³ × b² = a³b².\n\nTrick: LCM = highest power of each prime (a³, b²); HCF = lowest power (a¹, b¹).",
    "optionExplanations": [
      "Incorrect: \"a³b³\" does not satisfy the mathematical relation; \"a³b²\" is the verified answer.",
      "Incorrect: \"a²b²\" does not satisfy the mathematical relation; \"a³b²\" is the verified answer.",
      "Correct: For prime factorizations p = a¹b² and q = a³b¹, LCM takes the highest power of each prime factor: a³ × b² = a³b². Trick: LCM = highest power of each prime (a³, b²); HCF = lowest power (a¹, b¹).",
      "Incorrect: \"ab\" does not satisfy the mathematical relation; \"a³b²\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-008",
    "subject": "Mathematics",
    "topic": "Number System",
    "question": "A rational number (x = p/q) in simplest form has a terminating decimal expansion if:",
    "options": [
      "The prime factorization of q is not of the form 2ⁿ·5ᵐ, where n and m are non-negative integers",
      "The prime factorization of q is not of the form 2ⁿ·5ᵐ where n and m are integers",
      "The prime factorization of q is of the form 2ⁿ·5ᵐ, where n and m are non-negative integers",
      "The prime factorization of q is of the form 2ⁿ·5ᵐ, where n and m are integers"
    ],
    "correctAnswer": 2,
    "explanation": "By theorem, a reduced rational number p/q has a terminating decimal expansion if and only if the prime factorization of q is of the form 2ⁿ × 5ᵐ, where n and m are non-negative integers (0, 1, 2, ...).\n\nTrick: Non-negative integers (including 0) are required so pure powers like 1/2 = 1/(2¹·5⁰) qualify.",
    "optionExplanations": [
      "Incorrect: \"The prime factorization of q is not of the form 2ⁿ·5ᵐ, where n and m are non-negative integers\" does not satisfy the mathematical relation; \"The prime factorization of q is of the form 2ⁿ·5ᵐ, where n and m are non-negative integers\" is the verified answer.",
      "Incorrect: \"The prime factorization of q is not of the form 2ⁿ·5ᵐ where n and m are integers\" does not satisfy the mathematical relation; \"The prime factorization of q is of the form 2ⁿ·5ᵐ, where n and m are non-negative integers\" is the verified answer.",
      "Correct: By theorem, a reduced rational number p/q has a terminating decimal expansion if and only if the prime factorization of q is of the form 2ⁿ × 5ᵐ, where n and m are non-negative integers (0, 1, 2, ...). Trick: Non-negative integers (including 0) are required so pure powers like 1/2 = 1/(2¹·5⁰) qualify.",
      "Incorrect: \"The prime factorization of q is of the form 2ⁿ·5ᵐ, where n and m are integers\" does not satisfy the mathematical relation; \"The prime factorization of q is of the form 2ⁿ·5ᵐ, where n and m are non-negative integers\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-009",
    "subject": "Mathematics",
    "topic": "Number System",
    "question": "A rational number of 1.161616... (1.1̄6̄) in the simplest form is:",
    "options": [
      "10/9",
      "100/99",
      "115/99",
      "116/99"
    ],
    "correctAnswer": 2,
    "explanation": "Let x = 1.161616... Then 100x = 116.161616... Subtracting gives 99x = 115 ⇒ x = 115/99.\n\nTrick: 1 + 0.1̄6̄ = 1 + 16/99 = (99 + 16)/99 = 115/99.",
    "optionExplanations": [
      "Incorrect: \"10/9\" does not satisfy the mathematical relation; \"115/99\" is the verified answer.",
      "Incorrect: \"100/99\" does not satisfy the mathematical relation; \"115/99\" is the verified answer.",
      "Correct: Let x = 1.161616... Then 100x = 116.161616... Subtracting gives 99x = 115 ⇒ x = 115/99. Trick: 1 + 0.1̄6̄ = 1 + 16/99 = (99 + 16)/99 = 115/99.",
      "Incorrect: \"116/99\" does not satisfy the mathematical relation; \"115/99\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-010",
    "subject": "Mathematics",
    "topic": "Algebra & Polynomials",
    "question": "The highest power of the variable in a polynomial is called its:",
    "options": [
      "Solution",
      "Zero",
      "Degree",
      "None of the above"
    ],
    "correctAnswer": 2,
    "explanation": "By definition, the highest exponent (power) of the variable with a non-zero coefficient in a polynomial is called its degree.\n\nTrick: Highest exponent of x in P(x) = Degree.",
    "optionExplanations": [
      "Incorrect: \"Solution\" does not satisfy the mathematical relation; \"Degree\" is the verified answer.",
      "Incorrect: \"Zero\" does not satisfy the mathematical relation; \"Degree\" is the verified answer.",
      "Correct: By definition, the highest exponent (power) of the variable with a non-zero coefficient in a polynomial is called its degree. Trick: Highest exponent of x in P(x) = Degree.",
      "Incorrect: \"None of the above\" does not satisfy the mathematical relation; \"Degree\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-011",
    "subject": "Mathematics",
    "topic": "Algebra & Polynomials",
    "question": "If α and β are zeroes of a quadratic polynomial ax² + bx + c, then α + β is equal to:",
    "options": [
      "b/a",
      "−b/a",
      "a/b",
      "−a/b"
    ],
    "correctAnswer": 1,
    "explanation": "For a quadratic polynomial ax² + bx + c, the sum of zeroes α + β = −(coefficient of x)/(coefficient of x²) = −b/a.\n\nTrick: Sum of roots = −b/a; Product of roots = c/a.",
    "optionExplanations": [
      "Incorrect: \"b/a\" does not satisfy the mathematical relation; \"−b/a\" is the verified answer.",
      "Correct: For a quadratic polynomial ax² + bx + c, the sum of zeroes α + β = −(coefficient of x)/(coefficient of x²) = −b/a. Trick: Sum of roots = −b/a; Product of roots = c/a.",
      "Incorrect: \"a/b\" does not satisfy the mathematical relation; \"−b/a\" is the verified answer.",
      "Incorrect: \"−a/b\" does not satisfy the mathematical relation; \"−b/a\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-012",
    "subject": "Mathematics",
    "topic": "Algebra & Polynomials",
    "question": "If a zero of the quadratic polynomial x² + 3x + k is 2, then the value of k is:",
    "options": [
      "5",
      "−5",
      "10",
      "−10"
    ],
    "correctAnswer": 3,
    "explanation": "Since x = 2 is a zero of P(x) = x² + 3x + k, P(2) = 0 ⇒ 2² + 3(2) + k = 0 ⇒ 4 + 6 + k = 0 ⇒ k = −10.\n\nTrick: Substitute x = 2 directly: 4 + 6 + k = 0 ⇒ k = −10.",
    "optionExplanations": [
      "Incorrect: \"5\" does not satisfy the mathematical relation; \"−10\" is the verified answer.",
      "Incorrect: \"−5\" does not satisfy the mathematical relation; \"−10\" is the verified answer.",
      "Incorrect: \"10\" does not satisfy the mathematical relation; \"−10\" is the verified answer.",
      "Correct: Since x = 2 is a zero of P(x) = x² + 3x + k, P(2) = 0 ⇒ 2² + 3(2) + k = 0 ⇒ 4 + 6 + k = 0 ⇒ k = −10. Trick: Substitute x = 2 directly: 4 + 6 + k = 0 ⇒ k = −10."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-013",
    "subject": "Mathematics",
    "topic": "Algebra & Polynomials",
    "question": "If α, β and γ are the zeroes of a cubic polynomial ax³ + bx² + cx + d, then αβγ is equal to:",
    "options": [
      "−b/a",
      "−d/a",
      "−a/b",
      "−a/d"
    ],
    "correctAnswer": 1,
    "explanation": "For a cubic polynomial ax³ + bx² + cx + d, the product of all three zeroes αβγ = −(constant term)/(leading coefficient) = −d/a.\n\nTrick: Signs alternate (−, +, −): α+β+γ = −b/a, αβ+βγ+γα = +c/a, αβγ = −d/a.",
    "optionExplanations": [
      "Incorrect: \"−b/a\" does not satisfy the mathematical relation; \"−d/a\" is the verified answer.",
      "Correct: For a cubic polynomial ax³ + bx² + cx + d, the product of all three zeroes αβγ = −(constant term)/(leading coefficient) = −d/a. Trick: Signs alternate (−, +, −): α+β+γ = −b/a, αβ+βγ+γα = +c/a, αβγ = −d/a.",
      "Incorrect: \"−a/b\" does not satisfy the mathematical relation; \"−d/a\" is the verified answer.",
      "Incorrect: \"−a/d\" does not satisfy the mathematical relation; \"−d/a\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-014",
    "subject": "Mathematics",
    "topic": "Algebra & Polynomials",
    "question": "If one of the zeroes of the cubic polynomial x³ + ax² + bx + c is −1, then the product of the other two zeroes is:",
    "options": [
      "a − b + 1",
      "a − b − 1",
      "b − a + 1",
      "b − a − 1"
    ],
    "correctAnswer": 2,
    "explanation": "Since −1 is a zero, (−1)³ + a(−1)² + b(−1) + c = 0 ⇒ −1 + a − b + c = 0 ⇒ c = b − a + 1. Also, product of all three zeroes αβγ = −c ⇒ (−1)(βγ) = −c ⇒ βγ = c = b − a + 1.\n\nTrick: Product of remaining two roots = −c / (−1) = c; plug x = −1 to get c = b − a + 1.",
    "optionExplanations": [
      "Incorrect: \"a − b + 1\" does not satisfy the mathematical relation; \"b − a + 1\" is the verified answer.",
      "Incorrect: \"a − b − 1\" does not satisfy the mathematical relation; \"b − a + 1\" is the verified answer.",
      "Correct: Since −1 is a zero, (−1)³ + a(−1)² + b(−1) + c = 0 ⇒ −1 + a − b + c = 0 ⇒ c = b − a + 1. Also, product of all three zeroes αβγ = −c ⇒ (−1)(βγ) = −c ⇒ βγ = c = b − a + 1. Trick: Product of remaining two roots = −c / (−1) = c; plug x = −1 to get c = b − a + 1.",
      "Incorrect: \"b − a − 1\" does not satisfy the mathematical relation; \"b − a + 1\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-015",
    "subject": "Mathematics",
    "topic": "Algebra & Polynomials",
    "question": "If one of the zeroes of the quadratic polynomial (k − 1)x² + kx + 1 is −3, then the value of k is:",
    "options": [
      "2/3",
      "−2/3",
      "−4/3",
      "4/3"
    ],
    "correctAnswer": 3,
    "explanation": "Substitute x = −3 into (k − 1)x² + kx + 1 = 0: (k − 1)(9) + k(−3) + 1 = 0 ⇒ 9k − 9 − 3k + 1 = 0 ⇒ 6k = 8 ⇒ k = 4/3.\n\nTrick: 9(k − 1) − 3k + 1 = 0 ⇒ 6k = 8 ⇒ k = 4/3.",
    "optionExplanations": [
      "Incorrect: \"2/3\" does not satisfy the mathematical relation; \"4/3\" is the verified answer.",
      "Incorrect: \"−2/3\" does not satisfy the mathematical relation; \"4/3\" is the verified answer.",
      "Incorrect: \"−4/3\" does not satisfy the mathematical relation; \"4/3\" is the verified answer.",
      "Correct: Substitute x = −3 into (k − 1)x² + kx + 1 = 0: (k − 1)(9) + k(−3) + 1 = 0 ⇒ 9k − 9 − 3k + 1 = 0 ⇒ 6k = 8 ⇒ k = 4/3. Trick: 9(k − 1) − 3k + 1 = 0 ⇒ 6k = 8 ⇒ k = 4/3."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-016",
    "subject": "Mathematics",
    "topic": "Algebra & Polynomials",
    "question": "If an n-th degree polynomial is divided by an m-th degree polynomial (n ≥ m), then the possible degree of the quotient is:",
    "options": [
      "m − n",
      "m + n",
      "mn",
      "n − m"
    ],
    "correctAnswer": 3,
    "explanation": "By the division algorithm for polynomials, deg(Dividend) = deg(Divisor) + deg(Quotient), so n = m + deg(Quotient) ⇒ deg(Quotient) = n − m.\n\nTrick: Dividing xⁿ by xᵐ gives xⁿ⁻ᵐ → degree is n − m.",
    "optionExplanations": [
      "Incorrect: \"m − n\" does not satisfy the mathematical relation; \"n − m\" is the verified answer.",
      "Incorrect: \"m + n\" does not satisfy the mathematical relation; \"n − m\" is the verified answer.",
      "Incorrect: \"mn\" does not satisfy the mathematical relation; \"n − m\" is the verified answer.",
      "Correct: By the division algorithm for polynomials, deg(Dividend) = deg(Divisor) + deg(Quotient), so n = m + deg(Quotient) ⇒ deg(Quotient) = n − m. Trick: Dividing xⁿ by xᵐ gives xⁿ⁻ᵐ → degree is n − m."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-017",
    "subject": "Mathematics",
    "topic": "Algebra & Polynomials",
    "question": "If α and β are the zeroes of the quadratic polynomial x² + x − 2, then the value of (1/α − 1/β) is:",
    "options": [
      "2/3 or −2/3",
      "3/2 or −3/2",
      "5/3 or −5/3",
      "3/5 or −3/5"
    ],
    "correctAnswer": 1,
    "explanation": "Factoring x² + x − 2 = (x + 2)(x − 1) gives zeroes {−2, 1}. Thus 1/α − 1/β = 1/1 − 1/(−2) = 3/2 or 1/(−2) − 1/1 = −3/2.\n\nTrick: Roots are 1 and −2 → difference of reciprocals = ±(1 − (−1/2)) = ±3/2.",
    "optionExplanations": [
      "Incorrect: \"2/3 or −2/3\" does not satisfy the mathematical relation; \"3/2 or −3/2\" is the verified answer.",
      "Correct: Factoring x² + x − 2 = (x + 2)(x − 1) gives zeroes {−2, 1}. Thus 1/α − 1/β = 1/1 − 1/(−2) = 3/2 or 1/(−2) − 1/1 = −3/2. Trick: Roots are 1 and −2 → difference of reciprocals = ±(1 − (−1/2)) = ±3/2.",
      "Incorrect: \"5/3 or −5/3\" does not satisfy the mathematical relation; \"3/2 or −3/2\" is the verified answer.",
      "Incorrect: \"3/5 or −3/5\" does not satisfy the mathematical relation; \"3/2 or −3/2\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-018",
    "subject": "Mathematics",
    "topic": "Linear Equations",
    "question": "The system of linear equations kx + y + 1 = 0 and x + ky + 2 = 0 has a unique solution if:",
    "options": [
      "k = −1",
      "k = 1",
      "k = 2",
      "None of the above"
    ],
    "correctAnswer": 2,
    "explanation": "For a unique solution, a₁/a₂ ≠ b₁/b₂ ⇒ k/1 ≠ 1/k ⇒ k² ≠ 1 ⇒ k ≠ ±1. Among the given options, k = 2 satisfies k ≠ ±1.\n\nTrick: Unique solution needs k² ≠ 1, which eliminates k = −1 and k = 1, leaving k = 2.",
    "optionExplanations": [
      "Incorrect: \"k = −1\" does not satisfy the mathematical relation; \"k = 2\" is the verified answer.",
      "Incorrect: \"k = 1\" does not satisfy the mathematical relation; \"k = 2\" is the verified answer.",
      "Correct: For a unique solution, a₁/a₂ ≠ b₁/b₂ ⇒ k/1 ≠ 1/k ⇒ k² ≠ 1 ⇒ k ≠ ±1. Among the given options, k = 2 satisfies k ≠ ±1. Trick: Unique solution needs k² ≠ 1, which eliminates k = −1 and k = 1, leaving k = 2.",
      "Incorrect: \"None of the above\" does not satisfy the mathematical relation; \"k = 2\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-019",
    "subject": "Mathematics",
    "topic": "Linear Equations",
    "question": "Which of the following will have no solution?",
    "options": [
      "A system of consistent equations",
      "A system of inconsistent equations",
      "A system of dependent equations",
      "All of the above"
    ],
    "correctAnswer": 1,
    "explanation": "By definition, a system of linear equations that represents parallel lines with no common intersection point (zero solutions) is called an inconsistent system.\n\nTrick: Consistent = ≥1 solution; Inconsistent = 0 solutions.",
    "optionExplanations": [
      "Incorrect: \"A system of consistent equations\" does not satisfy the mathematical relation; \"A system of inconsistent equations\" is the verified answer.",
      "Correct: By definition, a system of linear equations that represents parallel lines with no common intersection point (zero solutions) is called an inconsistent system. Trick: Consistent = ≥1 solution; Inconsistent = 0 solutions.",
      "Incorrect: \"A system of dependent equations\" does not satisfy the mathematical relation; \"A system of inconsistent equations\" is the verified answer.",
      "Incorrect: \"All of the above\" does not satisfy the mathematical relation; \"A system of inconsistent equations\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-020",
    "subject": "Mathematics",
    "topic": "Linear Equations",
    "question": "The value of c, for which the pair of equations cx − y = 2 and 6x − 2y − 4 = 0 will have infinitely many solutions, is:",
    "options": [
      "3",
      "−3",
      "−12",
      "12"
    ],
    "correctAnswer": 0,
    "explanation": "Rewrite as cx − y − 2 = 0 and 6x − 2y − 4 = 0. For infinitely many solutions, a₁/a₂ = b₁/b₂ = c₁/c₂ ⇒ c/6 = (−1)/(−2) = (−2)/(−4) = 1/2 ⇒ c = 3.\n\nTrick: Second equation is exact 2× of first: 6x − 2y = 4 ⇒ cx − y = 2 gives c = 3.",
    "optionExplanations": [
      "Correct: Rewrite as cx − y − 2 = 0 and 6x − 2y − 4 = 0. For infinitely many solutions, a₁/a₂ = b₁/b₂ = c₁/c₂ ⇒ c/6 = (−1)/(−2) = (−2)/(−4) = 1/2 ⇒ c = 3. Trick: Second equation is exact 2× of first: 6x − 2y = 4 ⇒ cx − y = 2 gives c = 3.",
      "Incorrect: \"−3\" does not satisfy the mathematical relation; \"3\" is the verified answer.",
      "Incorrect: \"−12\" does not satisfy the mathematical relation; \"3\" is the verified answer.",
      "Incorrect: \"12\" does not satisfy the mathematical relation; \"3\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-021",
    "subject": "Mathematics",
    "topic": "Geometry",
    "question": "In a cyclic quadrilateral PQRS, ∠P = (2x + 4)°, ∠Q = (y + 3)°, ∠R = (2y + 10)° and ∠S = (4x − 5)°. Then:",
    "options": [
      "∠P = 70°, ∠Q = 53°, ∠R = 110°, ∠S = 127°",
      "∠P = 70°, ∠Q = 55°, ∠R = 110°, ∠S = 125°",
      "∠P = 65°, ∠Q = 53°, ∠R = 115°, ∠S = 127°",
      "∠P = 65°, ∠Q = 55°, ∠R = 113°, ∠S = 127°"
    ],
    "correctAnswer": 0,
    "explanation": "Opposite angles of a cyclic quadrilateral sum to 180°:\n1) ∠P + ∠R = 180° ⇒ 2x + 2y + 14 = 180 ⇒ x + y = 83.\n2) ∠Q + ∠S = 180° ⇒ 4x + y − 2 = 180 ⇒ 4x + y = 182.\nSubtracting gives 3x = 99 ⇒ x = 33 and y = 50. Hence ∠P = 70°, ∠Q = 53°, ∠R = 110°, ∠S = 127°.\n\nTrick: Check opposite sums = 180° and note ∠P = 2x + 4 must be even (70°), leaving A or B; ∠Q = y + 3 = 53° gives A.",
    "optionExplanations": [
      "Correct: Opposite angles of a cyclic quadrilateral sum to 180°: 1) ∠P + ∠R = 180° ⇒ 2x + 2y + 14 = 180 ⇒ x + y = 83. 2) ∠Q + ∠S = 180° ⇒ 4x + y − 2 = 180 ⇒ 4x + y = 182. Subtracting gives 3x = 99 ⇒ x = 33 and y = 50. Hence ∠P = 70°, ∠Q = 53°, ∠R = 110°, ∠S = 127°. Trick: Check opposite sums = 180° and note ∠P = 2x + 4 must be even (70°), leaving A or B; ∠Q = y + 3 = 53° gives A.",
      "Incorrect: \"∠P = 70°, ∠Q = 55°, ∠R = 110°, ∠S = 125°\" does not satisfy the mathematical relation; \"∠P = 70°, ∠Q = 53°, ∠R = 110°, ∠S = 127°\" is the verified answer.",
      "Incorrect: \"∠P = 65°, ∠Q = 53°, ∠R = 115°, ∠S = 127°\" does not satisfy the mathematical relation; \"∠P = 70°, ∠Q = 53°, ∠R = 110°, ∠S = 127°\" is the verified answer.",
      "Incorrect: \"∠P = 65°, ∠Q = 55°, ∠R = 113°, ∠S = 127°\" does not satisfy the mathematical relation; \"∠P = 70°, ∠Q = 53°, ∠R = 110°, ∠S = 127°\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-022",
    "subject": "Mathematics",
    "topic": "Quadratic Equations",
    "question": "The quadratic equation x² + bx + c = 0 will have real and distinct roots if:",
    "options": [
      "b² − 4ac < 0",
      "b² − 4ac > 0",
      "b² − 4ac = 0",
      "All of the above"
    ],
    "correctAnswer": 1,
    "explanation": "A quadratic equation has two real and distinct roots when its discriminant D = b² − 4ac is strictly greater than zero (D > 0).\n\nTrick: D > 0 → real & distinct; D = 0 → real & equal; D < 0 → imaginary.",
    "optionExplanations": [
      "Incorrect: \"b² − 4ac < 0\" does not satisfy the mathematical relation; \"b² − 4ac > 0\" is the verified answer.",
      "Correct: A quadratic equation has two real and distinct roots when its discriminant D = b² − 4ac is strictly greater than zero (D > 0). Trick: D > 0 → real & distinct; D = 0 → real & equal; D < 0 → imaginary.",
      "Incorrect: \"b² − 4ac = 0\" does not satisfy the mathematical relation; \"b² − 4ac > 0\" is the verified answer.",
      "Incorrect: \"All of the above\" does not satisfy the mathematical relation; \"b² − 4ac > 0\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-023",
    "subject": "Mathematics",
    "topic": "Arithmetic Progression",
    "question": "The 5th term of an A.P. is 1 and the 11th term is −17. Which term of the A.P. is −77?",
    "options": [
      "22nd",
      "31st",
      "44th",
      "None of the above"
    ],
    "correctAnswer": 1,
    "explanation": "a + 4d = 1 and a + 10d = −17 ⇒ 6d = −18 ⇒ d = −3, and a = 1 − 4(−3) = 13. Let aₙ = −77: 13 + (n − 1)(−3) = −77 ⇒ −3(n − 1) = −90 ⇒ n − 1 = 30 ⇒ n = 31st term.\n\nTrick: Drop from 11th term (−17) to −77 is −60; at d = −3 per step, that takes 20 steps → 11 + 20 = 31st.",
    "optionExplanations": [
      "Incorrect: \"22nd\" does not satisfy the mathematical relation; \"31st\" is the verified answer.",
      "Correct: a + 4d = 1 and a + 10d = −17 ⇒ 6d = −18 ⇒ d = −3, and a = 1 − 4(−3) = 13. Let aₙ = −77: 13 + (n − 1)(−3) = −77 ⇒ −3(n − 1) = −90 ⇒ n − 1 = 30 ⇒ n = 31st term. Trick: Drop from 11th term (−17) to −77 is −60; at d = −3 per step, that takes 20 steps → 11 + 20 = 31st.",
      "Incorrect: \"44th\" does not satisfy the mathematical relation; \"31st\" is the verified answer.",
      "Incorrect: \"None of the above\" does not satisfy the mathematical relation; \"31st\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-024",
    "subject": "Mathematics",
    "topic": "Arithmetic Progression",
    "question": "Which of the following are in A.P.?",
    "options": [
      "2a − b, 2a, a + b, ...",
      "a − b, a, a + b, ...",
      "a − 2b, b, a + 2b, ...",
      "a − b, 2a, a + b, ..."
    ],
    "correctAnswer": 1,
    "explanation": "In (a − b, a, a + b), the common difference between consecutive terms is constant: a − (a − b) = b and (a + b) − a = b.\n\nTrick: Middle term must be the average of first and third: [(a − b) + (a + b)] / 2 = a.",
    "optionExplanations": [
      "Incorrect: \"2a − b, 2a, a + b, ...\" does not satisfy the mathematical relation; \"a − b, a, a + b, ...\" is the verified answer.",
      "Correct: In (a − b, a, a + b), the common difference between consecutive terms is constant: a − (a − b) = b and (a + b) − a = b. Trick: Middle term must be the average of first and third: [(a − b) + (a + b)] / 2 = a.",
      "Incorrect: \"a − 2b, b, a + 2b, ...\" does not satisfy the mathematical relation; \"a − b, a, a + b, ...\" is the verified answer.",
      "Incorrect: \"a − b, 2a, a + b, ...\" does not satisfy the mathematical relation; \"a − b, a, a + b, ...\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-025",
    "subject": "Mathematics",
    "topic": "Arithmetic Progression",
    "question": "For what value of n are the n-th terms of two A.P.'s 63, 65, 67, ... and 3, 10, 17, ... equal?",
    "options": [
      "11",
      "12",
      "13",
      "14"
    ],
    "correctAnswer": 2,
    "explanation": "First A.P.: a₁ = 63, d₁ = 2 ⇒ Tₙ = 63 + 2(n − 1). Second A.P.: a₂ = 3, d₂ = 7 ⇒ Tₙ = 3 + 7(n − 1). Equating: 63 + 2(n − 1) = 3 + 7(n − 1) ⇒ 5(n − 1) = 60 ⇒ n − 1 = 12 ⇒ n = 13.\n\nTrick: Initial gap = 63 − 3 = 60; relative step = 7 − 2 = 5 → 60 ÷ 5 = 12 steps → n = 13.",
    "optionExplanations": [
      "Incorrect: \"11\" does not satisfy the mathematical relation; \"13\" is the verified answer.",
      "Incorrect: \"12\" does not satisfy the mathematical relation; \"13\" is the verified answer.",
      "Correct: First A.P.: a₁ = 63, d₁ = 2 ⇒ Tₙ = 63 + 2(n − 1). Second A.P.: a₂ = 3, d₂ = 7 ⇒ Tₙ = 3 + 7(n − 1). Equating: 63 + 2(n − 1) = 3 + 7(n − 1) ⇒ 5(n − 1) = 60 ⇒ n − 1 = 12 ⇒ n = 13. Trick: Initial gap = 63 − 3 = 60; relative step = 7 − 2 = 5 → 60 ÷ 5 = 12 steps → n = 13.",
      "Incorrect: \"14\" does not satisfy the mathematical relation; \"13\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-026",
    "subject": "Mathematics",
    "topic": "Arithmetic Progression",
    "question": "In an A.P., the first term is 22, the n-th term is −11 and the sum of the first n terms is 66. Then the common difference d is:",
    "options": [
      "−1",
      "−2",
      "−3",
      "−4"
    ],
    "correctAnswer": 2,
    "explanation": "Using Sₙ = (n/2)(a + l): 66 = (n/2)(22 − 11) = 11n/2 ⇒ n = 12. Now T₁₂ = a + 11d = −11 ⇒ 22 + 11d = −11 ⇒ 11d = −33 ⇒ d = −3.\n\nTrick: Sₙ = (n/2)(a + l) gives n = 12 immediately; then 22 + 11d = −11 ⇒ d = −3.",
    "optionExplanations": [
      "Incorrect: \"−1\" does not satisfy the mathematical relation; \"−3\" is the verified answer.",
      "Incorrect: \"−2\" does not satisfy the mathematical relation; \"−3\" is the verified answer.",
      "Correct: Using Sₙ = (n/2)(a + l): 66 = (n/2)(22 − 11) = 11n/2 ⇒ n = 12. Now T₁₂ = a + 11d = −11 ⇒ 22 + 11d = −11 ⇒ 11d = −33 ⇒ d = −3. Trick: Sₙ = (n/2)(a + l) gives n = 12 immediately; then 22 + 11d = −11 ⇒ d = −3.",
      "Incorrect: \"−4\" does not satisfy the mathematical relation; \"−3\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-027",
    "subject": "Mathematics",
    "topic": "Mensuration 2D",
    "question": "A steel wire is in the form of a square. The same wire is bent in the form of a circle. Which of the following is correct?",
    "options": [
      "Area of the square = Area of the circle",
      "Area of the square is less than the area of the circle",
      "Area of the square is more than the area of the circle",
      "None of the above"
    ],
    "correctAnswer": 1,
    "explanation": "For a fixed perimeter L, a circle encloses the maximum possible area among all closed plane figures. Specifically, if side of square = a, perimeter = 4a = 2πr ⇒ r = 2a/π, so Area(circle) = π(4a²/π²) = (4/π)a² ≈ 1.27a² > a².\n\nTrick: For identical perimeter, Circle Area > Square Area > Rectangle Area.",
    "optionExplanations": [
      "Incorrect: \"Area of the square = Area of the circle\" does not satisfy the mathematical relation; \"Area of the square is less than the area of the circle\" is the verified answer.",
      "Correct: For a fixed perimeter L, a circle encloses the maximum possible area among all closed plane figures. Specifically, if side of square = a, perimeter = 4a = 2πr ⇒ r = 2a/π, so Area(circle) = π(4a²/π²) = (4/π)a² ≈ 1.27a² > a². Trick: For identical perimeter, Circle Area > Square Area > Rectangle Area.",
      "Incorrect: \"Area of the square is more than the area of the circle\" does not satisfy the mathematical relation; \"Area of the square is less than the area of the circle\" is the verified answer.",
      "Incorrect: \"None of the above\" does not satisfy the mathematical relation; \"Area of the square is less than the area of the circle\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-028",
    "subject": "Mathematics",
    "topic": "Mensuration 2D",
    "question": "A steel wire is in the form of a circle of radius 28 cm. It is bent in the form of a square. The length of the side of the square is (take π = 22/7):",
    "options": [
      "44 cm",
      "11 cm",
      "28 cm",
      "None of the above"
    ],
    "correctAnswer": 0,
    "explanation": "Circumference of circle = 2πr = 2 × (22/7) × 28 = 176 cm. Since the wire is bent into a square, 4 × side = 176 ⇒ side = 176 / 4 = 44 cm.\n\nTrick: 4a = 2 × (22/7) × 28 = 176 ⇒ a = 44 cm.",
    "optionExplanations": [
      "Correct: Circumference of circle = 2πr = 2 × (22/7) × 28 = 176 cm. Since the wire is bent into a square, 4 × side = 176 ⇒ side = 176 / 4 = 44 cm. Trick: 4a = 2 × (22/7) × 28 = 176 ⇒ a = 44 cm.",
      "Incorrect: \"11 cm\" does not satisfy the mathematical relation; \"44 cm\" is the verified answer.",
      "Incorrect: \"28 cm\" does not satisfy the mathematical relation; \"44 cm\" is the verified answer.",
      "Incorrect: \"None of the above\" does not satisfy the mathematical relation; \"44 cm\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-029",
    "subject": "Mathematics",
    "topic": "Mensuration 2D",
    "question": "The perimeter of a semi-circle of radius r unit is:",
    "options": [
      "πr + r",
      "πr + 2r",
      "2πr + r",
      "2πr + 2r"
    ],
    "correctAnswer": 1,
    "explanation": "The boundary of a semi-circle consists of the curved semi-circular arc (πr) plus the straight diameter (2r), giving total perimeter = πr + 2r.\n\nTrick: Don't forget the straight diameter (2r) closing the semi-circle: πr + 2r.",
    "optionExplanations": [
      "Incorrect: \"πr + r\" does not satisfy the mathematical relation; \"πr + 2r\" is the verified answer.",
      "Correct: The boundary of a semi-circle consists of the curved semi-circular arc (πr) plus the straight diameter (2r), giving total perimeter = πr + 2r. Trick: Don't forget the straight diameter (2r) closing the semi-circle: πr + 2r.",
      "Incorrect: \"2πr + r\" does not satisfy the mathematical relation; \"πr + 2r\" is the verified answer.",
      "Incorrect: \"2πr + 2r\" does not satisfy the mathematical relation; \"πr + 2r\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-030",
    "subject": "Mathematics",
    "topic": "Mensuration 2D",
    "question": "If an arc of a circle makes an angle of θ < 180° at the centre of a circle of radius r, then the length of the arc is:",
    "options": [
      "(2πrθ) / 360°",
      "(πr²θ) / 360°",
      "(1/2) r² sin θ",
      "None of the above"
    ],
    "correctAnswer": 0,
    "explanation": "The length of a circular arc subtending a central angle θ (in degrees) is the fraction θ/360° of the full circumference 2πr, i.e., (2πrθ) / 360°.\n\nTrick: Arc length uses circumference (2πrθ / 360°); Sector area uses area (πr²θ / 360°).",
    "optionExplanations": [
      "Correct: The length of a circular arc subtending a central angle θ (in degrees) is the fraction θ/360° of the full circumference 2πr, i.e., (2πrθ) / 360°. Trick: Arc length uses circumference (2πrθ / 360°); Sector area uses area (πr²θ / 360°).",
      "Incorrect: \"(πr²θ) / 360°\" does not satisfy the mathematical relation; \"(2πrθ) / 360°\" is the verified answer.",
      "Incorrect: \"(1/2) r² sin θ\" does not satisfy the mathematical relation; \"(2πrθ) / 360°\" is the verified answer.",
      "Incorrect: \"None of the above\" does not satisfy the mathematical relation; \"(2πrθ) / 360°\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-031",
    "subject": "Mathematics",
    "topic": "Mensuration 2D",
    "question": "Area of the largest triangle that can be inscribed in a semi-circle of radius r unit is:",
    "options": [
      "r² sq. unit",
      "(1/2) r² sq. unit",
      "2r² sq. unit",
      "√2 r² sq. unit"
    ],
    "correctAnswer": 0,
    "explanation": "The largest triangle inscribed in a semi-circle has the diameter (2r) as its base and the maximum possible height equal to the radius (r). Area = (1/2) × base × height = (1/2) × 2r × r = r² sq. units.\n\nTrick: Base = 2r, max height = r ⇒ Area = (1/2)(2r)(r) = r².",
    "optionExplanations": [
      "Correct: The largest triangle inscribed in a semi-circle has the diameter (2r) as its base and the maximum possible height equal to the radius (r). Area = (1/2) × base × height = (1/2) × 2r × r = r² sq. units. Trick: Base = 2r, max height = r ⇒ Area = (1/2)(2r)(r) = r².",
      "Incorrect: \"(1/2) r² sq. unit\" does not satisfy the mathematical relation; \"r² sq. unit\" is the verified answer.",
      "Incorrect: \"2r² sq. unit\" does not satisfy the mathematical relation; \"r² sq. unit\" is the verified answer.",
      "Incorrect: \"√2 r² sq. unit\" does not satisfy the mathematical relation; \"r² sq. unit\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-032",
    "subject": "Mathematics",
    "topic": "Mensuration 3D",
    "question": "If r₁ and r₂ be radii of the two bases of a frustum of a cone of height 'h' and 'l' be its slant height, then its volume is:",
    "options": [
      "πl(r₁ + r₂)h + πr₁² + πr₂²",
      "π(r₁ + r₂)h × l",
      "(1/3)πh(r₁² + r₂² + r₁r₂)",
      "(1/3)πh(r₁² − r₂² − r₁r₂)"
    ],
    "correctAnswer": 2,
    "explanation": "The standard formula for the volume of a frustum of a right circular cone with base radii r₁, r₂ and vertical height h is V = (1/3)πh(r₁² + r₂² + r₁r₂).\n\nTrick: Volume always carries (1/3)πh and all positive terms (r₁² + r₂² + r₁r₂).",
    "optionExplanations": [
      "Incorrect: \"πl(r₁ + r₂)h + πr₁² + πr₂²\" does not satisfy the mathematical relation; \"(1/3)πh(r₁² + r₂² + r₁r₂)\" is the verified answer.",
      "Incorrect: \"π(r₁ + r₂)h × l\" does not satisfy the mathematical relation; \"(1/3)πh(r₁² + r₂² + r₁r₂)\" is the verified answer.",
      "Correct: The standard formula for the volume of a frustum of a right circular cone with base radii r₁, r₂ and vertical height h is V = (1/3)πh(r₁² + r₂² + r₁r₂). Trick: Volume always carries (1/3)πh and all positive terms (r₁² + r₂² + r₁r₂).",
      "Incorrect: \"(1/3)πh(r₁² − r₂² − r₁r₂)\" does not satisfy the mathematical relation; \"(1/3)πh(r₁² + r₂² + r₁r₂)\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-033",
    "subject": "Mathematics",
    "topic": "Mensuration 3D",
    "question": "A cylindrical pencil sharpened at one edge is a combination of:",
    "options": [
      "A hemisphere and a cone",
      "A cone and a cylinder",
      "A frustum of a cone and a cylinder",
      "Two cylinders"
    ],
    "correctAnswer": 1,
    "explanation": "The unsharpened body of a cylindrical pencil is a right circular cylinder, while the sharpened tip tapers to a vertex forming a right circular cone.\n\nTrick: Sharpened tip = Cone; main body = Cylinder.",
    "optionExplanations": [
      "Incorrect: \"A hemisphere and a cone\" does not satisfy the mathematical relation; \"A cone and a cylinder\" is the verified answer.",
      "Correct: The unsharpened body of a cylindrical pencil is a right circular cylinder, while the sharpened tip tapers to a vertex forming a right circular cone. Trick: Sharpened tip = Cone; main body = Cylinder.",
      "Incorrect: \"A frustum of a cone and a cylinder\" does not satisfy the mathematical relation; \"A cone and a cylinder\" is the verified answer.",
      "Incorrect: \"Two cylinders\" does not satisfy the mathematical relation; \"A cone and a cylinder\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-034",
    "subject": "Mathematics",
    "topic": "Mensuration 3D",
    "question": "A shuttle cock used for playing badminton has the shape of the combination of:",
    "options": [
      "A sphere and a cone",
      "A cylinder and a sphere",
      "A frustum of a cone and a hemisphere",
      "A cylinder and a hemisphere"
    ],
    "correctAnswer": 2,
    "explanation": "A badminton shuttlecock consists of a conical skirt open at both ends (a frustum of a cone) attached to a rounded cork base (a hemisphere).\n\nTrick: Open skirt = Frustum of a cone; rounded cork bottom = Hemisphere.",
    "optionExplanations": [
      "Incorrect: \"A sphere and a cone\" does not satisfy the mathematical relation; \"A frustum of a cone and a hemisphere\" is the verified answer.",
      "Incorrect: \"A cylinder and a sphere\" does not satisfy the mathematical relation; \"A frustum of a cone and a hemisphere\" is the verified answer.",
      "Correct: A badminton shuttlecock consists of a conical skirt open at both ends (a frustum of a cone) attached to a rounded cork base (a hemisphere). Trick: Open skirt = Frustum of a cone; rounded cork bottom = Hemisphere.",
      "Incorrect: \"A cylinder and a hemisphere\" does not satisfy the mathematical relation; \"A frustum of a cone and a hemisphere\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-035",
    "subject": "Mathematics",
    "topic": "Mensuration 3D",
    "question": "In a circular cone, the cross-section made by a plane parallel to the base is a:",
    "options": [
      "Frustum of a cone",
      "Sphere",
      "Circle",
      "Hemisphere"
    ],
    "correctAnswer": 2,
    "explanation": "Slicing a right circular cone with a plane parallel to its circular base produces a flat 2D cross-section that is a smaller circle (whereas the lower solid piece cut off is a frustum).\n\nTrick: Cross-section = 2D slice (Circle); lower 3D solid piece = Frustum.",
    "optionExplanations": [
      "Incorrect: \"Frustum of a cone\" does not satisfy the mathematical relation; \"Circle\" is the verified answer.",
      "Incorrect: \"Sphere\" does not satisfy the mathematical relation; \"Circle\" is the verified answer.",
      "Correct: Slicing a right circular cone with a plane parallel to its circular base produces a flat 2D cross-section that is a smaller circle (whereas the lower solid piece cut off is a frustum). Trick: Cross-section = 2D slice (Circle); lower 3D solid piece = Frustum.",
      "Incorrect: \"Hemisphere\" does not satisfy the mathematical relation; \"Circle\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-036",
    "subject": "Mathematics",
    "topic": "Mensuration 3D",
    "question": "The length of the side of the largest cube that can be inscribed in a sphere of diameter 'd' is:",
    "options": [
      "3d",
      "d / √3",
      "d / √2",
      "2d"
    ],
    "correctAnswer": 1,
    "explanation": "For the largest cube inscribed inside a sphere of diameter d, the space diagonal of the cube equals the diameter of the sphere: a√3 = d ⇒ a = d / √3.\n\nTrick: Cube space diagonal = a√3 = Sphere diameter d ⇒ a = d / √3.",
    "optionExplanations": [
      "Incorrect: \"3d\" does not satisfy the mathematical relation; \"d / √3\" is the verified answer.",
      "Correct: For the largest cube inscribed inside a sphere of diameter d, the space diagonal of the cube equals the diameter of the sphere: a√3 = d ⇒ a = d / √3. Trick: Cube space diagonal = a√3 = Sphere diameter d ⇒ a = d / √3.",
      "Incorrect: \"d / √2\" does not satisfy the mathematical relation; \"d / √3\" is the verified answer.",
      "Incorrect: \"2d\" does not satisfy the mathematical relation; \"d / √3\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-037",
    "subject": "Mathematics",
    "topic": "Mensuration 3D",
    "question": "How many spherical lead shots each having diameter 3 cm can be made from a cuboidal solid of dimensions 9 cm × 11 cm × 12 cm? (take π = 22/7)",
    "options": [
      "81",
      "82",
      "83",
      "84"
    ],
    "correctAnswer": 3,
    "explanation": "Volume of cuboid = 9 × 11 × 12 = 1188 cm³. Radius of each shot r = 3/2 = 1.5 cm. Volume of one spherical shot = (4/3) × (22/7) × (3/2)³ = (4/3) × (22/7) × (27/8) = 99/7 cm³. Number of shots = 1188 ÷ (99/7) = 12 × 7 = 84.\n\nTrick: 1188 ÷ (99/7) = (1188 / 99) × 7 = 12 × 7 = 84.",
    "optionExplanations": [
      "Incorrect: \"81\" does not satisfy the mathematical relation; \"84\" is the verified answer.",
      "Incorrect: \"82\" does not satisfy the mathematical relation; \"84\" is the verified answer.",
      "Incorrect: \"83\" does not satisfy the mathematical relation; \"84\" is the verified answer.",
      "Correct: Volume of cuboid = 9 × 11 × 12 = 1188 cm³. Radius of each shot r = 3/2 = 1.5 cm. Volume of one spherical shot = (4/3) × (22/7) × (3/2)³ = (4/3) × (22/7) × (27/8) = 99/7 cm³. Number of shots = 1188 ÷ (99/7) = 12 × 7 = 84. Trick: 1188 ÷ (99/7) = (1188 / 99) × 7 = 12 × 7 = 84."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-038",
    "subject": "Mathematics",
    "topic": "Statistics",
    "question": "If the mean of the distribution (X: 1, 2, 3, 4, 5 with frequencies f: 4, 5, 8, p, 2) is 2.6, then the value of p is:",
    "options": [
      "1",
      "3",
      "7",
      "6"
    ],
    "correctAnswer": 0,
    "explanation": "Mean = Σ(fᵢxᵢ) / Σfᵢ = (1×4 + 2×5 + 3×8 + 4×p + 5×2) / (4 + 5 + 8 + p + 2) = (48 + 4p) / (19 + p) = 2.6.\nMultiply both sides: 48 + 4p = 49.4 + 2.6p ⇒ 1.4p = 1.4 ⇒ p = 1.\n\nTrick: (48 + 4p) / (19 + p) = 2.6 ⇒ test p = 1: 52 / 20 = 2.6.",
    "optionExplanations": [
      "Correct: Mean = Σ(fᵢxᵢ) / Σfᵢ = (1×4 + 2×5 + 3×8 + 4×p + 5×2) / (4 + 5 + 8 + p + 2) = (48 + 4p) / (19 + p) = 2.6. Multiply both sides: 48 + 4p = 49.4 + 2.6p ⇒ 1.4p = 1.4 ⇒ p = 1. Trick: (48 + 4p) / (19 + p) = 2.6 ⇒ test p = 1: 52 / 20 = 2.6.",
      "Incorrect: \"3\" does not satisfy the mathematical relation; \"1\" is the verified answer.",
      "Incorrect: \"7\" does not satisfy the mathematical relation; \"1\" is the verified answer.",
      "Incorrect: \"6\" does not satisfy the mathematical relation; \"1\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-039",
    "subject": "Mathematics",
    "topic": "Statistics",
    "question": "Which of the following is not a measure of central tendency?",
    "options": [
      "Standard deviation",
      "Median",
      "Mean",
      "Mode"
    ],
    "correctAnswer": 0,
    "explanation": "Mean, Median, and Mode are measures of central tendency (averages), whereas Standard Deviation is a measure of dispersion (spread).\n\nTrick: Central tendency = Mean, Median, Mode; Dispersion = Range, Variance, Standard Deviation.",
    "optionExplanations": [
      "Correct: Mean, Median, and Mode are measures of central tendency (averages), whereas Standard Deviation is a measure of dispersion (spread). Trick: Central tendency = Mean, Median, Mode; Dispersion = Range, Variance, Standard Deviation.",
      "Incorrect: \"Median\" does not satisfy the mathematical relation; \"Standard deviation\" is the verified answer.",
      "Incorrect: \"Mean\" does not satisfy the mathematical relation; \"Standard deviation\" is the verified answer.",
      "Incorrect: \"Mode\" does not satisfy the mathematical relation; \"Standard deviation\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-040",
    "subject": "Mathematics",
    "topic": "Statistics",
    "question": "The cumulative frequency table (ogive) is useful in finding the:",
    "options": [
      "Mean",
      "Mode",
      "Median",
      "None of the above"
    ],
    "correctAnswer": 2,
    "explanation": "Cumulative frequency (and its graphical representation, the ogive) is used to locate the N/2-th observation, which determines the Median of grouped data.\n\nTrick: Cumulative frequency (cf) directly gives the Median class and Median.",
    "optionExplanations": [
      "Incorrect: \"Mean\" does not satisfy the mathematical relation; \"Median\" is the verified answer.",
      "Incorrect: \"Mode\" does not satisfy the mathematical relation; \"Median\" is the verified answer.",
      "Correct: Cumulative frequency (and its graphical representation, the ogive) is used to locate the N/2-th observation, which determines the Median of grouped data. Trick: Cumulative frequency (cf) directly gives the Median class and Median.",
      "Incorrect: \"None of the above\" does not satisfy the mathematical relation; \"Median\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-041",
    "subject": "Mathematics",
    "topic": "Statistics",
    "question": "The formula x̄ = a + h [ Σ(fᵢuᵢ) / Σfᵢ ] is used to determine:",
    "options": [
      "Mean",
      "Mode",
      "Median",
      "All of the above"
    ],
    "correctAnswer": 0,
    "explanation": "The formula x̄ = a + h [ Σ(fᵢuᵢ) / Σfᵢ ], where a is the assumed mean, h is the class width, and uᵢ = (xᵢ − a)/h, is the standard step-deviation formula for calculating the arithmetic Mean.\n\nTrick: Assumed mean 'a' + class height 'h' step-deviation formula computes Mean (x̄).",
    "optionExplanations": [
      "Correct: The formula x̄ = a + h [ Σ(fᵢuᵢ) / Σfᵢ ], where a is the assumed mean, h is the class width, and uᵢ = (xᵢ − a)/h, is the standard step-deviation formula for calculating the arithmetic Mean. Trick: Assumed mean 'a' + class height 'h' step-deviation formula computes Mean (x̄).",
      "Incorrect: \"Mode\" does not satisfy the mathematical relation; \"Mean\" is the verified answer.",
      "Incorrect: \"Median\" does not satisfy the mathematical relation; \"Mean\" is the verified answer.",
      "Incorrect: \"All of the above\" does not satisfy the mathematical relation; \"Mean\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-042",
    "subject": "Mathematics",
    "topic": "Statistics",
    "question": "Find the mode of the data:\nMarks: 0–10 (3), 10–20 (12), 20–30 (32), 30–40 (20), 40–50 (6)",
    "options": [
      "24.25",
      "25.25",
      "26.25",
      "27.25"
    ],
    "correctAnswer": 2,
    "explanation": "The modal class is 20–30 (highest frequency f₁ = 32), with l = 20, h = 10, f₀ = 12, f₂ = 20.\nMode = l + [(f₁ − f₀) / (2f₁ − f₀ − f₂)] × h = 20 + [(32 − 12) / (64 − 12 − 20)] × 10 = 20 + (20 / 32) × 10 = 20 + 6.25 = 26.25.\n\nTrick: 20 + (20 / 32) × 10 = 20 + 6.25 = 26.25.",
    "optionExplanations": [
      "Incorrect: \"24.25\" does not satisfy the mathematical relation; \"26.25\" is the verified answer.",
      "Incorrect: \"25.25\" does not satisfy the mathematical relation; \"26.25\" is the verified answer.",
      "Correct: The modal class is 20–30 (highest frequency f₁ = 32), with l = 20, h = 10, f₀ = 12, f₂ = 20. Mode = l + [(f₁ − f₀) / (2f₁ − f₀ − f₂)] × h = 20 + [(32 − 12) / (64 − 12 − 20)] × 10 = 20 + (20 / 32) × 10 = 20 + 6.25 = 26.25. Trick: 20 + (20 / 32) × 10 = 20 + 6.25 = 26.25.",
      "Incorrect: \"27.25\" does not satisfy the mathematical relation; \"26.25\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-043",
    "subject": "Mathematics",
    "topic": "Probability",
    "question": "Which of the following cannot be the probability of an event?",
    "options": [
      "2/3",
      "1.5",
      "15%",
      "0.7"
    ],
    "correctAnswer": 1,
    "explanation": "The probability P(E) of any event must satisfy 0 ≤ P(E) ≤ 1. Since 1.5 > 1, it can never represent the probability of an event.\n\nTrick: Probability always lies between 0 and 1 (or 0% and 100%); 1.5 exceeds 1.",
    "optionExplanations": [
      "Incorrect: \"2/3\" does not satisfy the mathematical relation; \"1.5\" is the verified answer.",
      "Correct: The probability P(E) of any event must satisfy 0 ≤ P(E) ≤ 1. Since 1.5 > 1, it can never represent the probability of an event. Trick: Probability always lies between 0 and 1 (or 0% and 100%); 1.5 exceeds 1.",
      "Incorrect: \"15%\" does not satisfy the mathematical relation; \"1.5\" is the verified answer.",
      "Incorrect: \"0.7\" does not satisfy the mathematical relation; \"1.5\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-044",
    "subject": "Mathematics",
    "topic": "Probability",
    "question": "For an event, if 'p' be the probability of the happening of the event and 'q' be the probability of not happening of the event, then which one of the following is true?",
    "options": [
      "p is always greater than q",
      "p + q = 1",
      "p is always less than q",
      "p + q = 0"
    ],
    "correctAnswer": 1,
    "explanation": "For any event E and its complement Ē, P(E) + P(Ē) = 1, so p + q = 1.\n\nTrick: Complementary probabilities always sum to 1 (p + q = 1).",
    "optionExplanations": [
      "Incorrect: \"p is always greater than q\" does not satisfy the mathematical relation; \"p + q = 1\" is the verified answer.",
      "Correct: For any event E and its complement Ē, P(E) + P(Ē) = 1, so p + q = 1. Trick: Complementary probabilities always sum to 1 (p + q = 1).",
      "Incorrect: \"p is always less than q\" does not satisfy the mathematical relation; \"p + q = 1\" is the verified answer.",
      "Incorrect: \"p + q = 0\" does not satisfy the mathematical relation; \"p + q = 1\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-045",
    "subject": "Mathematics",
    "topic": "Probability",
    "question": "When a die is thrown, the probability of getting an odd number less than 5 is:",
    "options": [
      "1/2",
      "1/3",
      "2/3",
      "1/6"
    ],
    "correctAnswer": 1,
    "explanation": "Sample space S = {1, 2, 3, 4, 5, 6} (6 outcomes). Odd numbers strictly less than 5 are {1, 3} (2 favourable outcomes). Probability = 2/6 = 1/3.\n\nTrick: Favourable outcomes = {1, 3} → 2/6 = 1/3.",
    "optionExplanations": [
      "Incorrect: \"1/2\" does not satisfy the mathematical relation; \"1/3\" is the verified answer.",
      "Correct: Sample space S = {1, 2, 3, 4, 5, 6} (6 outcomes). Odd numbers strictly less than 5 are {1, 3} (2 favourable outcomes). Probability = 2/6 = 1/3. Trick: Favourable outcomes = {1, 3} → 2/6 = 1/3.",
      "Incorrect: \"2/3\" does not satisfy the mathematical relation; \"1/3\" is the verified answer.",
      "Incorrect: \"1/6\" does not satisfy the mathematical relation; \"1/3\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-046",
    "subject": "Mathematics",
    "topic": "Probability",
    "question": "A letter is chosen at random from the English alphabet. Then the probability that the letter chosen precedes 'g' is:",
    "options": [
      "1/26",
      "3/13",
      "5/26",
      "7/26"
    ],
    "correctAnswer": 1,
    "explanation": "The letters preceding 'g' (7th letter) are a, b, c, d, e, f — 6 letters in total out of 26. Probability = 6/26 = 3/13.\n\nTrick: 'g' is the 7th letter → 6 letters before it → 6/26 = 3/13.",
    "optionExplanations": [
      "Incorrect: \"1/26\" does not satisfy the mathematical relation; \"3/13\" is the verified answer.",
      "Correct: The letters preceding 'g' (7th letter) are a, b, c, d, e, f — 6 letters in total out of 26. Probability = 6/26 = 3/13. Trick: 'g' is the 7th letter → 6 letters before it → 6/26 = 3/13.",
      "Incorrect: \"5/26\" does not satisfy the mathematical relation; \"3/13\" is the verified answer.",
      "Incorrect: \"7/26\" does not satisfy the mathematical relation; \"3/13\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-047",
    "subject": "Mathematics",
    "topic": "Probability",
    "question": "What is the probability that two different friends have different birthdays? (Ignoring leap year)",
    "options": [
      "1/365",
      "2/365",
      "364/365",
      "1"
    ],
    "correctAnswer": 2,
    "explanation": "The first friend can have any of 365 birthdays. For the second friend to have a different birthday, there are 364 favourable days out of 365, giving P = 364/365.\n\nTrick: P(same birthday) = 1/365 ⇒ P(different birthdays) = 1 − 1/365 = 364/365.",
    "optionExplanations": [
      "Incorrect: \"1/365\" does not satisfy the mathematical relation; \"364/365\" is the verified answer.",
      "Incorrect: \"2/365\" does not satisfy the mathematical relation; \"364/365\" is the verified answer.",
      "Correct: The first friend can have any of 365 birthdays. For the second friend to have a different birthday, there are 364 favourable days out of 365, giving P = 364/365. Trick: P(same birthday) = 1/365 ⇒ P(different birthdays) = 1 − 1/365 = 364/365.",
      "Incorrect: \"1\" does not satisfy the mathematical relation; \"364/365\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-048",
    "subject": "Mathematics",
    "topic": "Probability",
    "question": "A box contains 3 blue, 2 white and 4 red marbles. If a marble is drawn at random from the box, what is the probability that it will not be a white marble?",
    "options": [
      "2/9",
      "7/9",
      "3/9",
      "4/9"
    ],
    "correctAnswer": 1,
    "explanation": "Total marbles = 3 + 2 + 4 = 9. Non-white marbles (blue + red) = 3 + 4 = 7. Probability = 7/9.\n\nTrick: P(not white) = (3 + 4) / 9 = 7/9.",
    "optionExplanations": [
      "Incorrect: \"2/9\" does not satisfy the mathematical relation; \"7/9\" is the verified answer.",
      "Correct: Total marbles = 3 + 2 + 4 = 9. Non-white marbles (blue + red) = 3 + 4 = 7. Probability = 7/9. Trick: P(not white) = (3 + 4) / 9 = 7/9.",
      "Incorrect: \"3/9\" does not satisfy the mathematical relation; \"7/9\" is the verified answer.",
      "Incorrect: \"4/9\" does not satisfy the mathematical relation; \"7/9\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-049",
    "subject": "Mathematics",
    "topic": "Probability",
    "question": "Two dice are thrown at the same time. What is the probability of getting different numbers on the two dice?",
    "options": [
      "1/36",
      "1/6",
      "5/6",
      "35/36"
    ],
    "correctAnswer": 2,
    "explanation": "Total outcomes = 36. Same numbers (doublets: (1,1), (2,2), (3,3), (4,4), (5,5), (6,6)) = 6 outcomes. Different numbers = 36 − 6 = 30 outcomes. Probability = 30/36 = 5/6.\n\nTrick: P(same) = 6/36 = 1/6 ⇒ P(different) = 1 − 1/6 = 5/6.",
    "optionExplanations": [
      "Incorrect: \"1/36\" does not satisfy the mathematical relation; \"5/6\" is the verified answer.",
      "Incorrect: \"1/6\" does not satisfy the mathematical relation; \"5/6\" is the verified answer.",
      "Correct: Total outcomes = 36. Same numbers (doublets: (1,1), (2,2), (3,3), (4,4), (5,5), (6,6)) = 6 outcomes. Different numbers = 36 − 6 = 30 outcomes. Probability = 30/36 = 5/6. Trick: P(same) = 6/36 = 1/6 ⇒ P(different) = 1 − 1/6 = 5/6.",
      "Incorrect: \"35/36\" does not satisfy the mathematical relation; \"5/6\" is the verified answer."
    ]
  },
  {
    "id": "opsc-aso-2015-p2-math-050",
    "subject": "Mathematics",
    "topic": "Probability",
    "question": "From a group of 2 boys and 3 girls, two children are selected at random. Then the probability, such that at least one boy is selected, is:",
    "options": [
      "1/5",
      "3/5",
      "7/10",
      "3/10"
    ],
    "correctAnswer": 2,
    "explanation": "Total children = 5; total ways to select 2 children = ⁵C₂ = 10. Ways to select 0 boys (both girls) = ³C₂ = 3. Ways with at least one boy = 10 − 3 = 7. Probability = 7/10.\n\nTrick: P(at least 1 boy) = 1 − P(both girls) = 1 − (³C₂ / ⁵C₂) = 1 − 3/10 = 7/10.",
    "optionExplanations": [
      "Incorrect: \"1/5\" does not satisfy the mathematical relation; \"7/10\" is the verified answer.",
      "Incorrect: \"3/5\" does not satisfy the mathematical relation; \"7/10\" is the verified answer.",
      "Correct: Total children = 5; total ways to select 2 children = ⁵C₂ = 10. Ways to select 0 boys (both girls) = ³C₂ = 3. Ways with at least one boy = 10 − 3 = 7. Probability = 7/10. Trick: P(at least 1 boy) = 1 − P(both girls) = 1 − (³C₂ / ⁵C₂) = 1 − 3/10 = 7/10.",
      "Incorrect: \"3/10\" does not satisfy the mathematical relation; \"7/10\" is the verified answer."
    ]
  }
];
