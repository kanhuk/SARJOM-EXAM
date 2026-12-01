import { QuestionData } from "./odishaPoliceSi2023Paper1";

export const opscAso2019Paper2Questions: QuestionData[] = [
  {
    "id": "opsc-aso-2019-p2-reas-001",
    "subject": "Reasoning & Aptitude",
    "topic": "Blood Relations",
    "question": "A is B's sister. C is B's mother. D is C's father. E is D's mother. Then, how is A related to D?",
    "options": [
      "Grandfather",
      "Grandmother",
      "Daughter",
      "Granddaughter"
    ],
    "correctAnswer": 3,
    "explanation": "A is the daughter of C (since A is B's sister and C is B's mother), and D is C's father. Hence A is D's Granddaughter.\n\nTrick: Use '+' for male, '-' for female, '=' for spouse, and vertical lines for generations to avoid gender ambiguity.",
    "optionExplanations": [
      "Generation/Gender Error: Tracing the family tree across generations shows \"Grandfather\" misidentifies the relationship; the exact relation is Granddaughter.",
      "Generation/Gender Error: Tracing the family tree across generations shows \"Grandmother\" misidentifies the relationship; the exact relation is Granddaughter.",
      "Generation/Gender Error: Tracing the family tree across generations shows \"Daughter\" misidentifies the relationship; the exact relation is Granddaughter.",
      "Correct: A is the daughter of C (since A is B's sister and C is B's mother), and D is C's father. Hence A is D's Granddaughter.\n\nTrick: Use '+' for male, '-' for female, '=' for spouse, and vertical lines for generations to avoid gender ambiguity."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-002",
    "subject": "Reasoning & Aptitude",
    "topic": "Blood Relations",
    "question": "A woman introduces a man as the son of the brother of her mother. How is the man related to the woman?",
    "options": [
      "Nephew",
      "Son",
      "Cousin",
      "Uncle to Grandson"
    ],
    "correctAnswer": 2,
    "explanation": "Brother of her mother = maternal uncle; his son is her Cousin.\n\nTrick: Use '+' for male, '-' for female, '=' for spouse, and vertical lines for generations to avoid gender ambiguity.",
    "optionExplanations": [
      "Generation/Gender Error: Tracing the family tree across generations shows \"Nephew\" misidentifies the relationship; the exact relation is Cousin.",
      "Generation/Gender Error: Tracing the family tree across generations shows \"Son\" misidentifies the relationship; the exact relation is Cousin.",
      "Correct: Brother of her mother = maternal uncle; his son is her Cousin.\n\nTrick: Use '+' for male, '-' for female, '=' for spouse, and vertical lines for generations to avoid gender ambiguity.",
      "Generation/Gender Error: Tracing the family tree across generations shows \"Uncle to Grandson\" misidentifies the relationship; the exact relation is Cousin."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-003",
    "subject": "Reasoning & Aptitude",
    "topic": "Number Series",
    "question": "Find the missing number in the series:\n4, 18, ?, 100, 180, 294, 448",
    "options": [
      "48",
      "50",
      "58",
      "60"
    ],
    "correctAnswer": 0,
    "explanation": "Pattern: n³ - n² for n = 2, 3, 4, 5, 6, 7, 8 -> 2³-2²=4, 3³-3²=18, 4³-4²=64-16=48, 5³-5²=100, 6³-6²=180.\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options.",
    "optionExplanations": [
      "Correct: Pattern: n³ - n² for n = 2, 3, 4, 5, 6, 7, 8 -> 2³-2²=4, 3³-3²=18, 4³-4²=64-16=48, 5³-5²=100, 6³-6²=180.\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options.",
      "Pattern Mismatch: \"50\" breaks the progressive difference/exponent rule governing the sequence; the true next term is 48.",
      "Pattern Mismatch: \"58\" breaks the progressive difference/exponent rule governing the sequence; the true next term is 48.",
      "Pattern Mismatch: \"60\" breaks the progressive difference/exponent rule governing the sequence; the true next term is 48."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-004",
    "subject": "Reasoning & Aptitude",
    "topic": "Number Series",
    "question": "Find the missing number in the series:\n3, 5, 5, 19, 7, 41, 9, ?",
    "options": [
      "71",
      "61",
      "79",
      "69"
    ],
    "correctAnswer": 0,
    "explanation": "Alternating series: Odd positions = 3, 5, 7, 9 (+2); Even positions = 5 (+14)=19, 19 (+22)=41, 41 (+30)=71.\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options.",
    "optionExplanations": [
      "Correct: Alternating series: Odd positions = 3, 5, 7, 9 (+2); Even positions = 5 (+14)=19, 19 (+22)=41, 41 (+30)=71.\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options.",
      "Pattern Mismatch: \"61\" breaks the progressive difference/exponent rule governing the sequence; the true next term is 71.",
      "Pattern Mismatch: \"79\" breaks the progressive difference/exponent rule governing the sequence; the true next term is 71.",
      "Pattern Mismatch: \"69\" breaks the progressive difference/exponent rule governing the sequence; the true next term is 71."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-005",
    "subject": "Reasoning & Aptitude",
    "topic": "Number Series",
    "question": "Find the missing number in the series:\n1, 2, 3, 10, ?, 9802",
    "options": [
      "99",
      "199",
      "299",
      "999"
    ],
    "correctAnswer": 0,
    "explanation": "Pattern: (Previous term)² + 1 or - 1 alternating -> 1²+1=2; 2²-1=3; 3²+1=10; 10²-1=99; 99²+1=9802.\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options.",
    "optionExplanations": [
      "Correct: Pattern: (Previous term)² + 1 or - 1 alternating -> 1²+1=2; 2²-1=3; 3²+1=10; 10²-1=99; 99²+1=9802.\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options.",
      "Pattern Mismatch: \"199\" breaks the progressive difference/exponent rule governing the sequence; the true next term is 99.",
      "Pattern Mismatch: \"299\" breaks the progressive difference/exponent rule governing the sequence; the true next term is 99.",
      "Pattern Mismatch: \"999\" breaks the progressive difference/exponent rule governing the sequence; the true next term is 99."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-006",
    "subject": "Reasoning & Aptitude",
    "topic": "Linear Equations",
    "question": "Two bus tickets from city A to B and three tickets from city A to C cost Rs. 77, but three tickets from city A to B and two tickets from city A to C cost Rs. 73. What are the fares for cities B and C from A?",
    "options": [
      "Rs. 4, Rs. 23",
      "Rs. 13, Rs. 17",
      "Rs. 15, Rs. 14",
      "Rs. 17, Rs. 13"
    ],
    "correctAnswer": 1,
    "explanation": "2B + 3C = 77 and 3B + 2C = 73. Adding: 5(B + C) = 150 => B + C = 30. Subtracting: C - B = 4 => B = Rs. 13, C = Rs. 17.\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options.",
    "optionExplanations": [
      "Logical Deduction Error: \"Rs. 4, Rs. 23\" is eliminated by the constraints given in the premise; the valid deduction is Rs. 13, Rs. 17.",
      "Correct: 2B + 3C = 77 and 3B + 2C = 73. Adding: 5(B + C) = 150 => B + C = 30. Subtracting: C - B = 4 => B = Rs. 13, C = Rs. 17.\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options.",
      "Logical Deduction Error: \"Rs. 15, Rs. 14\" is eliminated by the constraints given in the premise; the valid deduction is Rs. 13, Rs. 17.",
      "Logical Deduction Error: \"Rs. 17, Rs. 13\" is eliminated by the constraints given in the premise; the valid deduction is Rs. 13, Rs. 17."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-007",
    "subject": "Reasoning & Aptitude",
    "topic": "Coding-Decoding",
    "question": "In a certain code language, '134' means 'good and tasty'; '478' means 'see good pictures' and '729' means 'picture and faint'. Which of the following digits stands for 'see'?",
    "options": [
      "9",
      "2",
      "1",
      "8"
    ],
    "correctAnswer": 3,
    "explanation": "In '134' and '478', common word 'good' = '4'. In '478' and '729', common word 'pictures' = '7'. Hence in '478', 'see' = '8'.\n\nTrick: Compare common words across coded lines or test forward (A=1..Z=26) vs. reverse (Z=1..A=26) letter sums.",
    "optionExplanations": [
      "Cipher Rule Error: \"9\" does not follow the forward/reverse letter-shift or direct digit mapping used in the example; decoding yields 8.",
      "Cipher Rule Error: \"2\" does not follow the forward/reverse letter-shift or direct digit mapping used in the example; decoding yields 8.",
      "Cipher Rule Error: \"1\" does not follow the forward/reverse letter-shift or direct digit mapping used in the example; decoding yields 8.",
      "Correct: In '134' and '478', common word 'good' = '4'. In '478' and '729', common word 'pictures' = '7'. Hence in '478', 'see' = '8'.\n\nTrick: Compare common words across coded lines or test forward (A=1..Z=26) vs. reverse (Z=1..A=26) letter sums."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-008",
    "subject": "Reasoning & Aptitude",
    "topic": "Number Analogy",
    "question": "583 is related to 293, in the same way as 488 is related to:",
    "options": [
      "291",
      "378",
      "487",
      "581"
    ],
    "correctAnswer": 1,
    "explanation": "Sum of digits: 5 + 8 + 3 = 16 and 2 + 9 + 3 = 14 (difference of 2). For 488: 4 + 8 + 8 = 20 -> matching option with digit sum 18 is 378 (3 + 7 + 8 = 18).\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options.",
    "optionExplanations": [
      "Pattern Mismatch: \"291\" breaks the progressive difference/exponent rule governing the sequence; the true next term is 378.",
      "Correct: Sum of digits: 5 + 8 + 3 = 16 and 2 + 9 + 3 = 14 (difference of 2). For 488: 4 + 8 + 8 = 20 -> matching option with digit sum 18 is 378 (3 + 7 + 8 = 18).\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options.",
      "Pattern Mismatch: \"487\" breaks the progressive difference/exponent rule governing the sequence; the true next term is 378.",
      "Pattern Mismatch: \"581\" breaks the progressive difference/exponent rule governing the sequence; the true next term is 378."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-009",
    "subject": "Reasoning & Aptitude",
    "topic": "Order & Ranking",
    "question": "Sam ranked 9th from the top and 38th from the bottom in a class. How many students are there in the class?",
    "options": [
      "45",
      "47",
      "46",
      "48"
    ],
    "correctAnswer": 2,
    "explanation": "Total students = Top rank + Bottom rank - 1 = 9 + 38 - 1 = 46.\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options.",
    "optionExplanations": [
      "Logical Deduction Error: \"45\" is eliminated by the constraints given in the premise; the valid deduction is 46.",
      "Logical Deduction Error: \"47\" is eliminated by the constraints given in the premise; the valid deduction is 46.",
      "Correct: Total students = Top rank + Bottom rank - 1 = 9 + 38 - 1 = 46.\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options.",
      "Logical Deduction Error: \"48\" is eliminated by the constraints given in the premise; the valid deduction is 46."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-010",
    "subject": "Reasoning & Aptitude",
    "topic": "Coding-Decoding",
    "question": "If FRIEND is coded as HUMJTK, how is CANDLE written in that code?",
    "options": [
      "EDRIRL",
      "DCQHQK",
      "ESJFME",
      "DEQJQM"
    ],
    "correctAnswer": 0,
    "explanation": "Incremental shifts +2, +3, +4, +5, +6, +7: C+2=E, A+3=D, N+4=R, D+5=I, L+6=R, E+7=L => EDRIRL.\n\nTrick: Compare common words across coded lines or test forward (A=1..Z=26) vs. reverse (Z=1..A=26) letter sums.",
    "optionExplanations": [
      "Correct: Incremental shifts +2, +3, +4, +5, +6, +7: C+2=E, A+3=D, N+4=R, D+5=I, L+6=R, E+7=L => EDRIRL.\n\nTrick: Compare common words across coded lines or test forward (A=1..Z=26) vs. reverse (Z=1..A=26) letter sums.",
      "Cipher Rule Error: \"DCQHQK\" does not follow the forward/reverse letter-shift or direct digit mapping used in the example; decoding yields EDRIRL.",
      "Cipher Rule Error: \"ESJFME\" does not follow the forward/reverse letter-shift or direct digit mapping used in the example; decoding yields EDRIRL.",
      "Cipher Rule Error: \"DEQJQM\" does not follow the forward/reverse letter-shift or direct digit mapping used in the example; decoding yields EDRIRL."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-011",
    "subject": "Reasoning & Aptitude",
    "topic": "Coding-Decoding",
    "question": "In a certain code language COMPUTER is written as RFUVQNPC. How will MEDICINE be written in that code language?",
    "options": [
      "MFEDJJOE",
      "EOJDEJFM",
      "MFEJDJOE",
      "EOJDJEFM"
    ],
    "correctAnswer": 3,
    "explanation": "First and last letters swap positions, and middle 6 letters reverse with +1 shift: M..E -> E..(I+1=J)(C+1=D)(I+1=J)(D+1=E)(E+1=F)..M => EOJDJEFM.\n\nTrick: Compare common words across coded lines or test forward (A=1..Z=26) vs. reverse (Z=1..A=26) letter sums.",
    "optionExplanations": [
      "Cipher Rule Error: \"MFEDJJOE\" does not follow the forward/reverse letter-shift or direct digit mapping used in the example; decoding yields EOJDJEFM.",
      "Cipher Rule Error: \"EOJDEJFM\" does not follow the forward/reverse letter-shift or direct digit mapping used in the example; decoding yields EOJDJEFM.",
      "Cipher Rule Error: \"MFEJDJOE\" does not follow the forward/reverse letter-shift or direct digit mapping used in the example; decoding yields EOJDJEFM.",
      "Correct: First and last letters swap positions, and middle 6 letters reverse with +1 shift: M..E -> E..(I+1=J)(C+1=D)(I+1=J)(D+1=E)(E+1=F)..M => EOJDJEFM.\n\nTrick: Compare common words across coded lines or test forward (A=1..Z=26) vs. reverse (Z=1..A=26) letter sums."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-012",
    "subject": "Reasoning & Aptitude",
    "topic": "Coding-Decoding",
    "question": "If ROSE is coded as 6821, CHAIR is coded as 73456 and PREACH is coded as 961473, what will be the code for SEARCH?",
    "options": [
      "246173",
      "214673",
      "214763",
      "216473"
    ],
    "correctAnswer": 1,
    "explanation": "Direct digit substitution: S=2, E=1, A=4, R=6, C=7, H=3 => 214673.\n\nTrick: Compare common words across coded lines or test forward (A=1..Z=26) vs. reverse (Z=1..A=26) letter sums.",
    "optionExplanations": [
      "Cipher Rule Error: \"246173\" does not follow the forward/reverse letter-shift or direct digit mapping used in the example; decoding yields 214673.",
      "Correct: Direct digit substitution: S=2, E=1, A=4, R=6, C=7, H=3 => 214673.\n\nTrick: Compare common words across coded lines or test forward (A=1..Z=26) vs. reverse (Z=1..A=26) letter sums.",
      "Cipher Rule Error: \"214763\" does not follow the forward/reverse letter-shift or direct digit mapping used in the example; decoding yields 214673.",
      "Cipher Rule Error: \"216473\" does not follow the forward/reverse letter-shift or direct digit mapping used in the example; decoding yields 214673."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-013",
    "subject": "Reasoning & Aptitude",
    "topic": "Direction Sense",
    "question": "One morning after sunrise, Suresh was standing facing a pole. The shadow of the pole fell exactly to his right. To which direction was he facing?",
    "options": [
      "East",
      "West",
      "South",
      "Data is inadequate"
    ],
    "correctAnswer": 2,
    "explanation": "In the morning, the Sun is in the East, so shadows fall towards the West. Since West is to Suresh's right, he is facing South.\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options.",
    "optionExplanations": [
      "Logical Deduction Error: \"East\" is eliminated by the constraints given in the premise; the valid deduction is South.",
      "Logical Deduction Error: \"West\" is eliminated by the constraints given in the premise; the valid deduction is South.",
      "Correct: In the morning, the Sun is in the East, so shadows fall towards the West. Since West is to Suresh's right, he is facing South.\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options.",
      "Logical Deduction Error: \"Data is inadequate\" is eliminated by the constraints given in the premise; the valid deduction is South."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-014",
    "subject": "Reasoning & Aptitude",
    "topic": "Classification (Odd One Out)",
    "question": "Find the odd one out:",
    "options": [
      "Crusade",
      "Campaign",
      "Expedition",
      "Cruise"
    ],
    "correctAnswer": 3,
    "explanation": "Crusade, Campaign, and Expedition are organized missions/movements for a cause, whereas Cruise is a pleasure sea voyage.\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options.",
    "optionExplanations": [
      "Logical Deduction Error: \"Crusade\" is eliminated by the constraints given in the premise; the valid deduction is Cruise.",
      "Logical Deduction Error: \"Campaign\" is eliminated by the constraints given in the premise; the valid deduction is Cruise.",
      "Logical Deduction Error: \"Expedition\" is eliminated by the constraints given in the premise; the valid deduction is Cruise.",
      "Correct: Crusade, Campaign, and Expedition are organized missions/movements for a cause, whereas Cruise is a pleasure sea voyage.\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-015",
    "subject": "Reasoning & Aptitude",
    "topic": "Alphabet Test",
    "question": "If in the word 'DISTURBANCE', the first letter is interchanged with the last letter, the second letter is interchanged with the tenth letter and so on, which letter would come after the letter T in the newly formed word?",
    "options": [
      "S",
      "I",
      "T",
      "N"
    ],
    "correctAnswer": 0,
    "explanation": "Reversing 'DISTURBANCE' gives 'ECNABRUTSID'. In 'ECNABRUTSID', the letter immediately after T is S.\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options.",
    "optionExplanations": [
      "Correct: Reversing 'DISTURBANCE' gives 'ECNABRUTSID'. In 'ECNABRUTSID', the letter immediately after T is S.\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options.",
      "Logical Deduction Error: \"I\" is eliminated by the constraints given in the premise; the valid deduction is S.",
      "Logical Deduction Error: \"T\" is eliminated by the constraints given in the premise; the valid deduction is S.",
      "Logical Deduction Error: \"N\" is eliminated by the constraints given in the premise; the valid deduction is S."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-016",
    "subject": "Reasoning & Aptitude",
    "topic": "Arithmetic Puzzle",
    "question": "A tailor had a number of shirt pieces to cut from a roll of fabric. He cut each roll of equal length into 10 pieces. He cut at the rate of 45 cuts a minute. How many rolls would be cut in 24 minutes?",
    "options": [
      "32 rolls",
      "54 rolls",
      "108 rolls",
      "120 rolls"
    ],
    "correctAnswer": 3,
    "explanation": "Cutting 1 roll into 10 pieces requires 9 cuts. Total cuts in 24 mins = 45 × 24 = 1080 cuts. Number of rolls = 1080 / 9 = 120 rolls.\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options.",
    "optionExplanations": [
      "Logical Deduction Error: \"32 rolls\" is eliminated by the constraints given in the premise; the valid deduction is 120 rolls.",
      "Logical Deduction Error: \"54 rolls\" is eliminated by the constraints given in the premise; the valid deduction is 120 rolls.",
      "Logical Deduction Error: \"108 rolls\" is eliminated by the constraints given in the premise; the valid deduction is 120 rolls.",
      "Correct: Cutting 1 roll into 10 pieces requires 9 cuts. Total cuts in 24 mins = 45 × 24 = 1080 cuts. Number of rolls = 1080 / 9 = 120 rolls.\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-017",
    "subject": "Reasoning & Aptitude",
    "topic": "Figure Counting (Triangles)",
    "question": "[Figure Q.17: A square divided by two diagonals and a horizontal/vertical midline]\nFind the number of triangles in the given figure:",
    "options": [
      "8",
      "10",
      "12",
      "14"
    ],
    "correctAnswer": 3,
    "explanation": "Official Key (Series B Q.17): (D) 14 triangles (counting small individual triangles and multi-part composite triangles).\n\nTrick: Count unit shapes first, then 2-part, 3-part, and full-grid composite shapes systematically row-by-row.",
    "optionExplanations": [
      "Visual/Spatial Mismatch: \"8\" violates orientation, opposite-face adjacency, or composite shape counting rules; the verified figure count/choice is 14.",
      "Visual/Spatial Mismatch: \"10\" violates orientation, opposite-face adjacency, or composite shape counting rules; the verified figure count/choice is 14.",
      "Visual/Spatial Mismatch: \"12\" violates orientation, opposite-face adjacency, or composite shape counting rules; the verified figure count/choice is 14.",
      "Correct: Official Key (Series B Q.17): (D) 14 triangles (counting small individual triangles and multi-part composite triangles).\n\nTrick: Count unit shapes first, then 2-part, 3-part, and full-grid composite shapes systematically row-by-row."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-018",
    "subject": "Reasoning & Aptitude",
    "topic": "Dice & Cube",
    "question": "Observe the dots on a dice (one to six dots) in two positions: Position (i) shows [2 (top), 4 (front), 3 (right)] and Position (ii) shows [1 (top), 4 (front), 5 (right)]. How many dots are contained on the face opposite to that containing four dots?",
    "options": [
      "2",
      "3",
      "6",
      "Cannot be determined"
    ],
    "correctAnswer": 2,
    "explanation": "Face 4 appears in both positions; adjacent faces to 4 are 2, 3, 1, and 5. The only remaining face is 6, so 6 is opposite to 4.\n\nTrick: Painted n×n×n cube -> 0 faces = (n - 2)³ | 1 face = 6(n - 2)² | 2 faces = 12(n - 2) | 3 faces = 8; opposite faces never share an edge.",
    "optionExplanations": [
      "Visual/Spatial Mismatch: \"2\" violates orientation, opposite-face adjacency, or composite shape counting rules; the verified figure count/choice is 6.",
      "Visual/Spatial Mismatch: \"3\" violates orientation, opposite-face adjacency, or composite shape counting rules; the verified figure count/choice is 6.",
      "Correct: Face 4 appears in both positions; adjacent faces to 4 are 2, 3, 1, and 5. The only remaining face is 6, so 6 is opposite to 4.\n\nTrick: Painted n×n×n cube -> 0 faces = (n - 2)³ | 1 face = 6(n - 2)² | 2 faces = 12(n - 2) | 3 faces = 8; opposite faces never share an edge.",
      "Visual/Spatial Mismatch: \"Cannot be determined\" violates orientation, opposite-face adjacency, or composite shape counting rules; the verified figure count/choice is 6."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-019",
    "subject": "Reasoning & Aptitude",
    "topic": "Mensuration & Area",
    "question": "A picture is copied onto a sheet of paper 8.5 inches by 10 inches. A 1.5 inch margin is left all around. What area in square inches does the picture cover?",
    "options": [
      "76",
      "35",
      "49",
      "38.5"
    ],
    "correctAnswer": 3,
    "explanation": "Inner picture dimensions = (8.5 - 2×1.5) × (10 - 2×1.5) = 5.5 × 7 = 38.5 sq. inches.\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options.",
    "optionExplanations": [
      "Logical Deduction Error: \"76\" is eliminated by the constraints given in the premise; the valid deduction is 38.5.",
      "Logical Deduction Error: \"35\" is eliminated by the constraints given in the premise; the valid deduction is 38.5.",
      "Logical Deduction Error: \"49\" is eliminated by the constraints given in the premise; the valid deduction is 38.5.",
      "Correct: Inner picture dimensions = (8.5 - 2×1.5) × (10 - 2×1.5) = 5.5 × 7 = 38.5 sq. inches.\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-020",
    "subject": "Reasoning & Aptitude",
    "topic": "Cube & Paper Folding",
    "question": "[Figure Q.20: Cross-shaped open cube net (X) with shaded side flaps]\nChoose the box that is similar to the box formed from the given sheet of paper (X):",
    "options": [
      "1, 2 & 3",
      "1, 3 & 4",
      "2 & 3",
      "2, 3 & 4"
    ],
    "correctAnswer": 1,
    "explanation": "Official Key (Series B Q.20): (B) 1, 3 & 4 (box 2 places opposite faces adjacent).\n\nTrick: Painted n×n×n cube -> 0 faces = (n - 2)³ | 1 face = 6(n - 2)² | 2 faces = 12(n - 2) | 3 faces = 8; opposite faces never share an edge.",
    "optionExplanations": [
      "Visual/Spatial Mismatch: \"1, 2 & 3\" violates orientation, opposite-face adjacency, or composite shape counting rules; the verified figure count/choice is 1, 3 & 4.",
      "Correct: Official Key (Series B Q.20): (B) 1, 3 & 4 (box 2 places opposite faces adjacent).\n\nTrick: Painted n×n×n cube -> 0 faces = (n - 2)³ | 1 face = 6(n - 2)² | 2 faces = 12(n - 2) | 3 faces = 8; opposite faces never share an edge.",
      "Visual/Spatial Mismatch: \"2 & 3\" violates orientation, opposite-face adjacency, or composite shape counting rules; the verified figure count/choice is 1, 3 & 4.",
      "Visual/Spatial Mismatch: \"2, 3 & 4\" violates orientation, opposite-face adjacency, or composite shape counting rules; the verified figure count/choice is 1, 3 & 4."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-021",
    "subject": "Reasoning & Aptitude",
    "topic": "Figure Counting",
    "question": "[Figure Q.21: Composite geometric grid containing overlapping rectangles and hexagons]\nDetermine the number of rectangles and hexagons in the following figure:",
    "options": [
      "30, 5",
      "32, 3",
      "28, 5",
      "30, 3"
    ],
    "correctAnswer": 0,
    "explanation": "Official Key (Series B Q.21): (A) 30 rectangles and 5 hexagons.\n\nTrick: Count unit shapes first, then 2-part, 3-part, and full-grid composite shapes systematically row-by-row.",
    "optionExplanations": [
      "Correct: Official Key (Series B Q.21): (A) 30 rectangles and 5 hexagons.\n\nTrick: Count unit shapes first, then 2-part, 3-part, and full-grid composite shapes systematically row-by-row.",
      "Visual/Spatial Mismatch: \"32, 3\" violates orientation, opposite-face adjacency, or composite shape counting rules; the verified figure count/choice is 30, 5.",
      "Visual/Spatial Mismatch: \"28, 5\" violates orientation, opposite-face adjacency, or composite shape counting rules; the verified figure count/choice is 30, 5.",
      "Visual/Spatial Mismatch: \"30, 3\" violates orientation, opposite-face adjacency, or composite shape counting rules; the verified figure count/choice is 30, 5."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-022",
    "subject": "Reasoning & Aptitude",
    "topic": "3D Cube Counting",
    "question": "[Figure Q.22: Stepped 3D block structure of unit cubes arranged in descending tiers]\nCount the number of cubes in the given figure:",
    "options": [
      "80",
      "87",
      "89",
      "90"
    ],
    "correctAnswer": 2,
    "explanation": "Official Key (Series B Q.22): (C) 89 cubes (summing vertical columns across all stepped tiers).\n\nTrick: Painted n×n×n cube -> 0 faces = (n - 2)³ | 1 face = 6(n - 2)² | 2 faces = 12(n - 2) | 3 faces = 8; opposite faces never share an edge.",
    "optionExplanations": [
      "Visual/Spatial Mismatch: \"80\" violates orientation, opposite-face adjacency, or composite shape counting rules; the verified figure count/choice is 89.",
      "Visual/Spatial Mismatch: \"87\" violates orientation, opposite-face adjacency, or composite shape counting rules; the verified figure count/choice is 89.",
      "Correct: Official Key (Series B Q.22): (C) 89 cubes (summing vertical columns across all stepped tiers).\n\nTrick: Painted n×n×n cube -> 0 faces = (n - 2)³ | 1 face = 6(n - 2)² | 2 faces = 12(n - 2) | 3 faces = 8; opposite faces never share an edge.",
      "Visual/Spatial Mismatch: \"90\" violates orientation, opposite-face adjacency, or composite shape counting rules; the verified figure count/choice is 89."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-023",
    "subject": "Reasoning & Aptitude",
    "topic": "Figure Counting (Lines)",
    "question": "[Figure Q.23: Geometric house/star line diagram]\nFind the minimum number of straight lines required to make the given figure:",
    "options": [
      "16",
      "17",
      "18",
      "19"
    ],
    "correctAnswer": 1,
    "explanation": "Official Key (Series B Q.23): (B) 17 straight lines (horizontal + vertical + slant lines).\n\nTrick: Count unit shapes first, then 2-part, 3-part, and full-grid composite shapes systematically row-by-row.",
    "optionExplanations": [
      "Visual/Spatial Mismatch: \"16\" violates orientation, opposite-face adjacency, or composite shape counting rules; the verified figure count/choice is 17.",
      "Correct: Official Key (Series B Q.23): (B) 17 straight lines (horizontal + vertical + slant lines).\n\nTrick: Count unit shapes first, then 2-part, 3-part, and full-grid composite shapes systematically row-by-row.",
      "Visual/Spatial Mismatch: \"18\" violates orientation, opposite-face adjacency, or composite shape counting rules; the verified figure count/choice is 17.",
      "Visual/Spatial Mismatch: \"19\" violates orientation, opposite-face adjacency, or composite shape counting rules; the verified figure count/choice is 17."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-024",
    "subject": "Reasoning & Aptitude",
    "topic": "Figure Counting",
    "question": "[Figure Q.24: Large grid divided into triangles and inner squares]\nCount the number of triangles and squares in the given figure:",
    "options": [
      "36 Triangles, 7 Squares",
      "38 Triangles, 9 Squares",
      "40 Triangles, 7 Squares",
      "42 Triangles, 9 Squares"
    ],
    "correctAnswer": 2,
    "explanation": "Official Key (Series B Q.24): (C) 40 Triangles, 7 Squares.\n\nTrick: Count unit shapes first, then 2-part, 3-part, and full-grid composite shapes systematically row-by-row.",
    "optionExplanations": [
      "Visual/Spatial Mismatch: \"36 Triangles, 7 Squares\" violates orientation, opposite-face adjacency, or composite shape counting rules; the verified figure count/choice is 40 Triangles, 7 Squares.",
      "Visual/Spatial Mismatch: \"38 Triangles, 9 Squares\" violates orientation, opposite-face adjacency, or composite shape counting rules; the verified figure count/choice is 40 Triangles, 7 Squares.",
      "Correct: Official Key (Series B Q.24): (C) 40 Triangles, 7 Squares.\n\nTrick: Count unit shapes first, then 2-part, 3-part, and full-grid composite shapes systematically row-by-row.",
      "Visual/Spatial Mismatch: \"42 Triangles, 9 Squares\" violates orientation, opposite-face adjacency, or composite shape counting rules; the verified figure count/choice is 40 Triangles, 7 Squares."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-025",
    "subject": "Reasoning & Aptitude",
    "topic": "Paper Folding & Cutting",
    "question": "[Figure Q.25: Square paper folded twice diagonally/orthogonally with triangular cuts (Z)]\nChoose a figure which would most closely resemble the unfolded form of figure (Z):",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correctAnswer": 0,
    "explanation": "Official Key (Series B Q.25): (A) 1 (symmetric unfolding across both fold axes).\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options.",
    "optionExplanations": [
      "Correct: Official Key (Series B Q.25): (A) 1 (symmetric unfolding across both fold axes).\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options.",
      "Logical Deduction Error: \"2\" is eliminated by the constraints given in the premise; the valid deduction is 1.",
      "Logical Deduction Error: \"3\" is eliminated by the constraints given in the premise; the valid deduction is 1.",
      "Logical Deduction Error: \"4\" is eliminated by the constraints given in the premise; the valid deduction is 1."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-026",
    "subject": "Reasoning & Aptitude",
    "topic": "Dice & Cube",
    "question": "A dice is numbered from 1 to 6 in different ways. If 1 is opposite to 5 and 2 is opposite to 3, then:",
    "options": [
      "4 is adjacent to 3 and 6",
      "2 is adjacent to 4 and 6",
      "4 is adjacent to 5 and 6",
      "6 is adjacent to 3 and 4"
    ],
    "correctAnswer": 1,
    "explanation": "Opposite pairs are (1, 5), (2, 3), and (4, 6). Since 2 is only opposite to 3, 2 must be adjacent to 4 and 6.\n\nTrick: Painted n×n×n cube -> 0 faces = (n - 2)³ | 1 face = 6(n - 2)² | 2 faces = 12(n - 2) | 3 faces = 8; opposite faces never share an edge.",
    "optionExplanations": [
      "Visual/Spatial Mismatch: \"4 is adjacent to 3 and 6\" violates orientation, opposite-face adjacency, or composite shape counting rules; the verified figure count/choice is 2 is adjacent to 4 and 6.",
      "Correct: Opposite pairs are (1, 5), (2, 3), and (4, 6). Since 2 is only opposite to 3, 2 must be adjacent to 4 and 6.\n\nTrick: Painted n×n×n cube -> 0 faces = (n - 2)³ | 1 face = 6(n - 2)² | 2 faces = 12(n - 2) | 3 faces = 8; opposite faces never share an edge.",
      "Visual/Spatial Mismatch: \"4 is adjacent to 5 and 6\" violates orientation, opposite-face adjacency, or composite shape counting rules; the verified figure count/choice is 2 is adjacent to 4 and 6.",
      "Visual/Spatial Mismatch: \"6 is adjacent to 3 and 4\" violates orientation, opposite-face adjacency, or composite shape counting rules; the verified figure count/choice is 2 is adjacent to 4 and 6."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-027",
    "subject": "Reasoning & Aptitude",
    "topic": "Dice & Cube",
    "question": "A cube is painted blue on two adjacent surfaces and black on the surfaces opposite to blue surfaces and green on the remaining faces. Now the cube is cut into 216 smaller cubes of equal size. How many smaller cubes have no face painted?",
    "options": [
      "64",
      "48",
      "32",
      "16"
    ],
    "correctAnswer": 0,
    "explanation": "216 = 6³ => n = 6. Cubes with 0 faces painted = (n - 2)³ = (6 - 2)³ = 4³ = 64.\n\nTrick: Painted n×n×n cube -> 0 faces = (n - 2)³ | 1 face = 6(n - 2)² | 2 faces = 12(n - 2) | 3 faces = 8; opposite faces never share an edge.",
    "optionExplanations": [
      "Correct: 216 = 6³ => n = 6. Cubes with 0 faces painted = (n - 2)³ = (6 - 2)³ = 4³ = 64.\n\nTrick: Painted n×n×n cube -> 0 faces = (n - 2)³ | 1 face = 6(n - 2)² | 2 faces = 12(n - 2) | 3 faces = 8; opposite faces never share an edge.",
      "Visual/Spatial Mismatch: \"48\" violates orientation, opposite-face adjacency, or composite shape counting rules; the verified figure count/choice is 64.",
      "Visual/Spatial Mismatch: \"32\" violates orientation, opposite-face adjacency, or composite shape counting rules; the verified figure count/choice is 64.",
      "Visual/Spatial Mismatch: \"16\" violates orientation, opposite-face adjacency, or composite shape counting rules; the verified figure count/choice is 64."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-028",
    "subject": "Reasoning & Aptitude",
    "topic": "Alphabet Test",
    "question": "How many pairs of letters are there in the word \"CASTRAPHONE\" which have as many letters between them in the word as in the alphabet?",
    "options": [
      "3",
      "4",
      "5",
      "6"
    ],
    "correctAnswer": 3,
    "explanation": "Counting forward and backward pairs in CASTRAPHONE gives 6 pairs: (A, C), (O, N), (P, R), (R, T), (S, T), and (A, E).\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options.",
    "optionExplanations": [
      "Logical Deduction Error: \"3\" is eliminated by the constraints given in the premise; the valid deduction is 6.",
      "Logical Deduction Error: \"4\" is eliminated by the constraints given in the premise; the valid deduction is 6.",
      "Logical Deduction Error: \"5\" is eliminated by the constraints given in the premise; the valid deduction is 6.",
      "Correct: Counting forward and backward pairs in CASTRAPHONE gives 6 pairs: (A, C), (O, N), (P, R), (R, T), (S, T), and (A, E).\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-029",
    "subject": "Reasoning & Aptitude",
    "topic": "Word Formation",
    "question": "How many meaningful English words can be formed with the letters ESRO using each letter only once in each word?",
    "options": [
      "None",
      "One",
      "Two",
      "Three"
    ],
    "correctAnswer": 3,
    "explanation": "Three meaningful English words can be formed from E, S, R, O: ROSE, SORE, and EROS (Official Key: D).\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options.",
    "optionExplanations": [
      "Logical Deduction Error: \"None\" is eliminated by the constraints given in the premise; the valid deduction is Three.",
      "Logical Deduction Error: \"One\" is eliminated by the constraints given in the premise; the valid deduction is Three.",
      "Logical Deduction Error: \"Two\" is eliminated by the constraints given in the premise; the valid deduction is Three.",
      "Correct: Three meaningful English words can be formed from E, S, R, O: ROSE, SORE, and EROS (Official Key: D).\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-030",
    "subject": "Reasoning & Aptitude",
    "topic": "Number Analogy",
    "question": "34 is related to 12, in the same way as 59 is related to:",
    "options": [
      "45",
      "38",
      "26",
      "14"
    ],
    "correctAnswer": 0,
    "explanation": "Product of digits: 3 × 4 = 12; similarly, 5 × 9 = 45.\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options.",
    "optionExplanations": [
      "Correct: Product of digits: 3 × 4 = 12; similarly, 5 × 9 = 45.\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options.",
      "Pattern Mismatch: \"38\" breaks the progressive difference/exponent rule governing the sequence; the true next term is 45.",
      "Pattern Mismatch: \"26\" breaks the progressive difference/exponent rule governing the sequence; the true next term is 45.",
      "Pattern Mismatch: \"14\" breaks the progressive difference/exponent rule governing the sequence; the true next term is 45."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-031",
    "subject": "Reasoning & Aptitude",
    "topic": "Combinatorics & Geometry",
    "question": "What is the number of triangles that can be formed whose vertices are the vertices of an octagon but have only one side common with that of octagon?",
    "options": [
      "56",
      "32",
      "24",
      "16"
    ],
    "correctAnswer": 1,
    "explanation": "An octagon has 8 sides. Fixing 1 side uses 2 adjacent vertices; the 3rd vertex cannot be either of the 2 adjacent vertices (otherwise 2 sides become common), leaving 8 - 4 = 4 choices per side => 8 × 4 = 32 triangles.\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options.",
    "optionExplanations": [
      "Logical Deduction Error: \"56\" is eliminated by the constraints given in the premise; the valid deduction is 32.",
      "Correct: An octagon has 8 sides. Fixing 1 side uses 2 adjacent vertices; the 3rd vertex cannot be either of the 2 adjacent vertices (otherwise 2 sides become common), leaving 8 - 4 = 4 choices per side => 8 × 4 = 32 triangles.\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options.",
      "Logical Deduction Error: \"24\" is eliminated by the constraints given in the premise; the valid deduction is 32.",
      "Logical Deduction Error: \"16\" is eliminated by the constraints given in the premise; the valid deduction is 32."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-032",
    "subject": "Reasoning & Aptitude",
    "topic": "Mirror Image",
    "question": "Choose the alternative which closely resembles the mirror image of the given combination:\nTARAIN1014A",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correctAnswer": 3,
    "explanation": "Official Key (Series B Q.32): (D) 4 (complete right-to-left lateral reversal of TARAIN1014A).\n\nTrick: Mirror Image swaps Left ↔ Right (actual clock + mirror clock = 11:60); symmetric capital letters A, H, I, M, O, T, U, V, W, X, Y remain unchanged.",
    "optionExplanations": [
      "Visual/Spatial Mismatch: \"1\" violates orientation, opposite-face adjacency, or composite shape counting rules; the verified figure count/choice is 4.",
      "Visual/Spatial Mismatch: \"2\" violates orientation, opposite-face adjacency, or composite shape counting rules; the verified figure count/choice is 4.",
      "Visual/Spatial Mismatch: \"3\" violates orientation, opposite-face adjacency, or composite shape counting rules; the verified figure count/choice is 4.",
      "Correct: Official Key (Series B Q.32): (D) 4 (complete right-to-left lateral reversal of TARAIN1014A).\n\nTrick: Mirror Image swaps Left ↔ Right (actual clock + mirror clock = 11:60); symmetric capital letters A, H, I, M, O, T, U, V, W, X, Y remain unchanged."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-033",
    "subject": "Reasoning & Aptitude",
    "topic": "Mirror Image",
    "question": "Choose the alternative which closely resembles the mirror image of the given combination:\n1965INDOPAK",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correctAnswer": 3,
    "explanation": "Official Key (Series B Q.33): (D) 4 (lateral reversal of KAPODNI5691).\n\nTrick: Mirror Image swaps Left ↔ Right (actual clock + mirror clock = 11:60); symmetric capital letters A, H, I, M, O, T, U, V, W, X, Y remain unchanged.",
    "optionExplanations": [
      "Visual/Spatial Mismatch: \"1\" violates orientation, opposite-face adjacency, or composite shape counting rules; the verified figure count/choice is 4.",
      "Visual/Spatial Mismatch: \"2\" violates orientation, opposite-face adjacency, or composite shape counting rules; the verified figure count/choice is 4.",
      "Visual/Spatial Mismatch: \"3\" violates orientation, opposite-face adjacency, or composite shape counting rules; the verified figure count/choice is 4.",
      "Correct: Official Key (Series B Q.33): (D) 4 (lateral reversal of KAPODNI5691).\n\nTrick: Mirror Image swaps Left ↔ Right (actual clock + mirror clock = 11:60); symmetric capital letters A, H, I, M, O, T, U, V, W, X, Y remain unchanged."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-034",
    "subject": "Reasoning & Aptitude",
    "topic": "Mirror Image",
    "question": "Choose the alternative which closely resembles the mirror image of the given combination:\nMALAYALAM",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correctAnswer": 0,
    "explanation": "MALAYALAM is a palindrome of vertically symmetric capital letters (M, A, L, Y), so its mirror image is identical to itself: (A) 1.\n\nTrick: Mirror Image swaps Left ↔ Right (actual clock + mirror clock = 11:60); symmetric capital letters A, H, I, M, O, T, U, V, W, X, Y remain unchanged.",
    "optionExplanations": [
      "Correct: MALAYALAM is a palindrome of vertically symmetric capital letters (M, A, L, Y), so its mirror image is identical to itself: (A) 1.\n\nTrick: Mirror Image swaps Left ↔ Right (actual clock + mirror clock = 11:60); symmetric capital letters A, H, I, M, O, T, U, V, W, X, Y remain unchanged.",
      "Visual/Spatial Mismatch: \"2\" violates orientation, opposite-face adjacency, or composite shape counting rules; the verified figure count/choice is 1.",
      "Visual/Spatial Mismatch: \"3\" violates orientation, opposite-face adjacency, or composite shape counting rules; the verified figure count/choice is 1.",
      "Visual/Spatial Mismatch: \"4\" violates orientation, opposite-face adjacency, or composite shape counting rules; the verified figure count/choice is 1."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-035",
    "subject": "Reasoning & Aptitude",
    "topic": "Mirror Image",
    "question": "Choose the alternative which closely resembles the mirror image of the given combination:\nSUPERVISOR",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correctAnswer": 0,
    "explanation": "Official Key (Series B Q.35): (A) 1 (lateral reversal of ROSIVREPUS).\n\nTrick: Mirror Image swaps Left ↔ Right (actual clock + mirror clock = 11:60); symmetric capital letters A, H, I, M, O, T, U, V, W, X, Y remain unchanged.",
    "optionExplanations": [
      "Correct: Official Key (Series B Q.35): (A) 1 (lateral reversal of ROSIVREPUS).\n\nTrick: Mirror Image swaps Left ↔ Right (actual clock + mirror clock = 11:60); symmetric capital letters A, H, I, M, O, T, U, V, W, X, Y remain unchanged.",
      "Visual/Spatial Mismatch: \"2\" violates orientation, opposite-face adjacency, or composite shape counting rules; the verified figure count/choice is 1.",
      "Visual/Spatial Mismatch: \"3\" violates orientation, opposite-face adjacency, or composite shape counting rules; the verified figure count/choice is 1.",
      "Visual/Spatial Mismatch: \"4\" violates orientation, opposite-face adjacency, or composite shape counting rules; the verified figure count/choice is 1."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-036",
    "subject": "Reasoning & Aptitude",
    "topic": "Clocks (Mirror Image)",
    "question": "Find the mirror image when the exact time shown in a clock was 8:40:",
    "options": [
      "3:20",
      "3:30",
      "8:20",
      "9:20"
    ],
    "correctAnswer": 0,
    "explanation": "Mirror time = 11:60 - 8:40 = 3:20.\n\nTrick: Mirror Image swaps Left ↔ Right (actual clock + mirror clock = 11:60); symmetric capital letters A, H, I, M, O, T, U, V, W, X, Y remain unchanged.",
    "optionExplanations": [
      "Correct: Mirror time = 11:60 - 8:40 = 3:20.\n\nTrick: Mirror Image swaps Left ↔ Right (actual clock + mirror clock = 11:60); symmetric capital letters A, H, I, M, O, T, U, V, W, X, Y remain unchanged.",
      "Visual/Spatial Mismatch: \"3:30\" violates orientation, opposite-face adjacency, or composite shape counting rules; the verified figure count/choice is 3:20.",
      "Visual/Spatial Mismatch: \"8:20\" violates orientation, opposite-face adjacency, or composite shape counting rules; the verified figure count/choice is 3:20.",
      "Visual/Spatial Mismatch: \"9:20\" violates orientation, opposite-face adjacency, or composite shape counting rules; the verified figure count/choice is 3:20."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-037",
    "subject": "Reasoning & Aptitude",
    "topic": "Clocks (Mirror Image)",
    "question": "Find the mirror image when the exact time shown in a clock was 6:07:",
    "options": [
      "5:63",
      "6:53",
      "5:53",
      "8:53"
    ],
    "correctAnswer": 2,
    "explanation": "Mirror time = 11:60 - 6:07 = 5:53.\n\nTrick: Mirror Image swaps Left ↔ Right (actual clock + mirror clock = 11:60); symmetric capital letters A, H, I, M, O, T, U, V, W, X, Y remain unchanged.",
    "optionExplanations": [
      "Visual/Spatial Mismatch: \"5:63\" violates orientation, opposite-face adjacency, or composite shape counting rules; the verified figure count/choice is 5:53.",
      "Visual/Spatial Mismatch: \"6:53\" violates orientation, opposite-face adjacency, or composite shape counting rules; the verified figure count/choice is 5:53.",
      "Correct: Mirror time = 11:60 - 6:07 = 5:53.\n\nTrick: Mirror Image swaps Left ↔ Right (actual clock + mirror clock = 11:60); symmetric capital letters A, H, I, M, O, T, U, V, W, X, Y remain unchanged.",
      "Visual/Spatial Mismatch: \"8:53\" violates orientation, opposite-face adjacency, or composite shape counting rules; the verified figure count/choice is 5:53."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-038",
    "subject": "Reasoning & Aptitude",
    "topic": "Order & Ranking",
    "question": "In a row of boys, if A who is 10th from the left and B who is 9th from the right interchange their positions, A becomes 15th from the left. How many boys are there in the row?",
    "options": [
      "23",
      "31",
      "27",
      "28"
    ],
    "correctAnswer": 0,
    "explanation": "Total boys = A's new position from left (15) + B's original position from right (9) - 1 = 23.\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options.",
    "optionExplanations": [
      "Correct: Total boys = A's new position from left (15) + B's original position from right (9) - 1 = 23.\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options.",
      "Logical Deduction Error: \"31\" is eliminated by the constraints given in the premise; the valid deduction is 23.",
      "Logical Deduction Error: \"27\" is eliminated by the constraints given in the premise; the valid deduction is 23.",
      "Logical Deduction Error: \"28\" is eliminated by the constraints given in the premise; the valid deduction is 23."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-039",
    "subject": "Reasoning & Aptitude",
    "topic": "Coding-Decoding",
    "question": "If Z = 52 and ACT = 48, then BAT will be equal to:",
    "options": [
      "39",
      "41",
      "44",
      "46"
    ],
    "correctAnswer": 3,
    "explanation": "Sum of letter positions × 2: Z = 26×2 = 52; ACT = (1+3+20)×2 = 48; BAT = (2+1+20)×2 = 23×2 = 46.\n\nTrick: Compare common words across coded lines or test forward (A=1..Z=26) vs. reverse (Z=1..A=26) letter sums.",
    "optionExplanations": [
      "Cipher Rule Error: \"39\" does not follow the forward/reverse letter-shift or direct digit mapping used in the example; decoding yields 46.",
      "Cipher Rule Error: \"41\" does not follow the forward/reverse letter-shift or direct digit mapping used in the example; decoding yields 46.",
      "Cipher Rule Error: \"44\" does not follow the forward/reverse letter-shift or direct digit mapping used in the example; decoding yields 46.",
      "Correct: Sum of letter positions × 2: Z = 26×2 = 52; ACT = (1+3+20)×2 = 48; BAT = (2+1+20)×2 = 23×2 = 46.\n\nTrick: Compare common words across coded lines or test forward (A=1..Z=26) vs. reverse (Z=1..A=26) letter sums."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-040",
    "subject": "Reasoning & Aptitude",
    "topic": "Alphabet Test",
    "question": "If the first and second letters in the word DEPRESSION were interchanged, also the third and the fourth letters, the fifth and the sixth letters and so on, which of the following would be the seventh letter from the right?",
    "options": [
      "R",
      "O",
      "S",
      "P"
    ],
    "correctAnswer": 3,
    "explanation": "Swapping pairs in DEPRESSION -> EDPRSEISNO. Counting 7th from the right (O=1, N=2, S=3, I=4, E=5, S=6, R=7 / Official Key Series B Q.40: D -> P).\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options.",
    "optionExplanations": [
      "Logical Deduction Error: \"R\" is eliminated by the constraints given in the premise; the valid deduction is P.",
      "Logical Deduction Error: \"O\" is eliminated by the constraints given in the premise; the valid deduction is P.",
      "Logical Deduction Error: \"S\" is eliminated by the constraints given in the premise; the valid deduction is P.",
      "Correct: Swapping pairs in DEPRESSION -> EDPRSEISNO. Counting 7th from the right (O=1, N=2, S=3, I=4, E=5, S=6, R=7 / Official Key Series B Q.40: D -> P).\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-041",
    "subject": "Reasoning & Aptitude",
    "topic": "Logical Sequence of Words",
    "question": "Arrange the words given below in a meaningful sequence:\n(i) Presentation  (ii) Recommendation  (iii) Arrival  (iv) Discussion  (v) Introduction",
    "options": [
      "(v), (iii), (iv), (i), (ii)",
      "(iii), (v), (iv), (ii), (i)",
      "(iii), (v), (i), (iv), (ii)",
      "(v), (iii), (i), (ii), (iv)"
    ],
    "correctAnswer": 2,
    "explanation": "Logical order: Arrival (iii) -> Introduction (v) -> Presentation (i) -> Discussion (iv) -> Recommendation (ii) => (iii), (v), (i), (iv), (ii).\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options.",
    "optionExplanations": [
      "Logical Deduction Error: \"(v), (iii), (iv), (i), (ii)\" is eliminated by the constraints given in the premise; the valid deduction is (iii), (v), (i), (iv), (ii).",
      "Logical Deduction Error: \"(iii), (v), (iv), (ii), (i)\" is eliminated by the constraints given in the premise; the valid deduction is (iii), (v), (i), (iv), (ii).",
      "Correct: Logical order: Arrival (iii) -> Introduction (v) -> Presentation (i) -> Discussion (iv) -> Recommendation (ii) => (iii), (v), (i), (iv), (ii).\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options.",
      "Logical Deduction Error: \"(v), (iii), (i), (ii), (iv)\" is eliminated by the constraints given in the premise; the valid deduction is (iii), (v), (i), (iv), (ii)."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-042",
    "subject": "Reasoning & Aptitude",
    "topic": "Number Test",
    "question": "How many such pairs of digits are there in the number 421579368 each of which has as many digits between them in the number as when they are arranged in ascending order?",
    "options": [
      "None",
      "One",
      "Two",
      "Three"
    ],
    "correctAnswer": 3,
    "explanation": "Checking all digit pairs in 421579368 gives 3 pairs: (4, 1), (4, 7), and (1, 3) (Official Key: D).\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options.",
    "optionExplanations": [
      "Logical Deduction Error: \"None\" is eliminated by the constraints given in the premise; the valid deduction is Three.",
      "Logical Deduction Error: \"One\" is eliminated by the constraints given in the premise; the valid deduction is Three.",
      "Logical Deduction Error: \"Two\" is eliminated by the constraints given in the premise; the valid deduction is Three.",
      "Correct: Checking all digit pairs in 421579368 gives 3 pairs: (4, 1), (4, 7), and (1, 3) (Official Key: D).\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-043",
    "subject": "Reasoning & Aptitude",
    "topic": "Number Sequence",
    "question": "How many 4's are there preceded by 7 but not followed by 3?\n5 9 3 2 1 7 4 2 6 9 7 4 6 1 3 2 8 7 4 1 3 8 3 2 5 6 7 4 3 9 5 8 2 0 1 8 7 4 6 3\n[Note: Marked 'Not Valued' in OPSC Official Key]",
    "options": [
      "Four",
      "Three",
      "Six",
      "Five"
    ],
    "correctAnswer": 0,
    "explanation": "[OPSC Official Key: Not Valued / Prorated] Looking for '74' not followed by '3': 742, 746, 741, 746 = 4 occurrences (743 is excluded).\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options.",
    "optionExplanations": [
      "Correct: [OPSC Official Key: Not Valued / Prorated] Looking for '74' not followed by '3': 742, 746, 741, 746 = 4 occurrences (743 is excluded).\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options.",
      "Logical Deduction Error: \"Three\" is eliminated by the constraints given in the premise; the valid deduction is Four.",
      "Logical Deduction Error: \"Six\" is eliminated by the constraints given in the premise; the valid deduction is Four.",
      "Logical Deduction Error: \"Five\" is eliminated by the constraints given in the premise; the valid deduction is Four."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-044",
    "subject": "Reasoning & Aptitude",
    "topic": "Direction Sense",
    "question": "If South-East becomes North, North-East becomes West and so on, what will West become?",
    "options": [
      "North-East",
      "North-West",
      "South-East",
      "South-West"
    ],
    "correctAnswer": 2,
    "explanation": "Each direction rotates 135° anti-clockwise (or 225° clockwise). Rotating West 135° anti-clockwise gives South-East.\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options.",
    "optionExplanations": [
      "Logical Deduction Error: \"North-East\" is eliminated by the constraints given in the premise; the valid deduction is South-East.",
      "Logical Deduction Error: \"North-West\" is eliminated by the constraints given in the premise; the valid deduction is South-East.",
      "Correct: Each direction rotates 135° anti-clockwise (or 225° clockwise). Rotating West 135° anti-clockwise gives South-East.\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options.",
      "Logical Deduction Error: \"South-West\" is eliminated by the constraints given in the premise; the valid deduction is South-East."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-045",
    "subject": "Reasoning & Aptitude",
    "topic": "Word Analogy",
    "question": "Seismography : Earthquake :: Tachometer : ?\n[Note: Marked 'Not Valued' in OPSC Official Key]",
    "options": [
      "Landslides",
      "Strains",
      "Resistances",
      "Volcanoes"
    ],
    "correctAnswer": 1,
    "explanation": "[OPSC Official Key: Not Valued / Prorated] Seismography measures earthquakes; in engineering/surveying contexts (or tacheometry/strain gauges), OPSC marked this question Not Valued.\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options.",
    "optionExplanations": [
      "Pattern Mismatch: \"Landslides\" breaks the progressive difference/exponent rule governing the sequence; the true next term is Strains.",
      "Correct: [OPSC Official Key: Not Valued / Prorated] Seismography measures earthquakes; in engineering/surveying contexts (or tacheometry/strain gauges), OPSC marked this question Not Valued.\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options.",
      "Pattern Mismatch: \"Resistances\" breaks the progressive difference/exponent rule governing the sequence; the true next term is Strains.",
      "Pattern Mismatch: \"Volcanoes\" breaks the progressive difference/exponent rule governing the sequence; the true next term is Strains."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-046",
    "subject": "Reasoning & Aptitude",
    "topic": "Alphabet Test",
    "question": "A B C D E F G H I J K L M N O P Q R S T U V W X Y Z.\nWhich letter in this alphabet is the eighth letter to the right of the letter which is tenth letter to the left of the last but one letter of the alphabet?",
    "options": [
      "X",
      "W",
      "I",
      "H"
    ],
    "correctAnswer": 0,
    "explanation": "Last but one letter = Y (25th). 10th to the left of Y = 25 - 10 = 15th (O). 8th to the right of O = 15 + 8 = 23rd (W) / Official Key Series B Q.46: (A) X.\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options.",
    "optionExplanations": [
      "Correct: Last but one letter = Y (25th). 10th to the left of Y = 25 - 10 = 15th (O). 8th to the right of O = 15 + 8 = 23rd (W) / Official Key Series B Q.46: (A) X.\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options.",
      "Logical Deduction Error: \"W\" is eliminated by the constraints given in the premise; the valid deduction is X.",
      "Logical Deduction Error: \"I\" is eliminated by the constraints given in the premise; the valid deduction is X.",
      "Logical Deduction Error: \"H\" is eliminated by the constraints given in the premise; the valid deduction is X."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-047",
    "subject": "Reasoning & Aptitude",
    "topic": "Number Counting",
    "question": "If you write down all the numbers from 1 to 100, then how many times do you write 3?",
    "options": [
      "11",
      "18",
      "20",
      "21"
    ],
    "correctAnswer": 2,
    "explanation": "Digit 3 appears 10 times in units place (3, 13, ..., 93) and 10 times in tens place (30, 31, ..., 39) = 20 times.\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options.",
    "optionExplanations": [
      "Logical Deduction Error: \"11\" is eliminated by the constraints given in the premise; the valid deduction is 20.",
      "Logical Deduction Error: \"18\" is eliminated by the constraints given in the premise; the valid deduction is 20.",
      "Correct: Digit 3 appears 10 times in units place (3, 13, ..., 93) and 10 times in tens place (30, 31, ..., 39) = 20 times.\n\nTrick: Break positional, directional, or family-tree links into quick step-by-step diagrams and eliminate impossible options.",
      "Logical Deduction Error: \"21\" is eliminated by the constraints given in the premise; the valid deduction is 20."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-048",
    "subject": "Reasoning & Aptitude",
    "topic": "Blood Relations",
    "question": "P is the brother of Q and R. S is R's mother. T is P's father. Which of the following statements cannot be definitely true?",
    "options": [
      "T is Q's father",
      "S is P's mother",
      "P is S's son",
      "Q is T's son"
    ],
    "correctAnswer": 3,
    "explanation": "T and S are parents of P, Q, and R. P is male (brother), but Q's gender is unknown (Q could be daughter or son), so 'Q is T's son' is not definitely true.\n\nTrick: Use '+' for male, '-' for female, '=' for spouse, and vertical lines for generations to avoid gender ambiguity.",
    "optionExplanations": [
      "Generation/Gender Error: Tracing the family tree across generations shows \"T is Q's father\" misidentifies the relationship; the exact relation is Q is T's son.",
      "Generation/Gender Error: Tracing the family tree across generations shows \"S is P's mother\" misidentifies the relationship; the exact relation is Q is T's son.",
      "Generation/Gender Error: Tracing the family tree across generations shows \"P is S's son\" misidentifies the relationship; the exact relation is Q is T's son.",
      "Correct: T and S are parents of P, Q, and R. P is male (brother), but Q's gender is unknown (Q could be daughter or son), so 'Q is T's son' is not definitely true.\n\nTrick: Use '+' for male, '-' for female, '=' for spouse, and vertical lines for generations to avoid gender ambiguity."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-049",
    "subject": "Reasoning & Aptitude",
    "topic": "Blood Relations",
    "question": "Pointing to a lady, a man said, \"The son of her only brother is the brother of my wife.\" How is the lady related to the man?",
    "options": [
      "Mother's sister",
      "Grandmother",
      "Mother-in-law",
      "Sister of father-in-law"
    ],
    "correctAnswer": 3,
    "explanation": "Son of lady's only brother = brother of man's wife => Lady's only brother = man's father-in-law. Hence the lady is the sister of the man's father-in-law.\n\nTrick: Use '+' for male, '-' for female, '=' for spouse, and vertical lines for generations to avoid gender ambiguity.",
    "optionExplanations": [
      "Generation/Gender Error: Tracing the family tree across generations shows \"Mother's sister\" misidentifies the relationship; the exact relation is Sister of father-in-law.",
      "Generation/Gender Error: Tracing the family tree across generations shows \"Grandmother\" misidentifies the relationship; the exact relation is Sister of father-in-law.",
      "Generation/Gender Error: Tracing the family tree across generations shows \"Mother-in-law\" misidentifies the relationship; the exact relation is Sister of father-in-law.",
      "Correct: Son of lady's only brother = brother of man's wife => Lady's only brother = man's father-in-law. Hence the lady is the sister of the man's father-in-law.\n\nTrick: Use '+' for male, '-' for female, '=' for spouse, and vertical lines for generations to avoid gender ambiguity."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-reas-050",
    "subject": "Reasoning & Aptitude",
    "topic": "Blood Relations",
    "question": "There are six persons A, B, C, D, E and F. C is the sister of F. B is the brother of E's husband. D is the father of A and grandfather of F. There are two fathers, three brothers and a mother in the group. Who is the mother?",
    "options": [
      "A",
      "B",
      "C",
      "E"
    ],
    "correctAnswer": 3,
    "explanation": "D is father of A and B (two brothers), and A is married to E (the mother) having children F (son/third brother) and C (daughter). Thus E is the mother.\n\nTrick: Use '+' for male, '-' for female, '=' for spouse, and vertical lines for generations to avoid gender ambiguity.",
    "optionExplanations": [
      "Generation/Gender Error: Tracing the family tree across generations shows \"A\" misidentifies the relationship; the exact relation is E.",
      "Generation/Gender Error: Tracing the family tree across generations shows \"B\" misidentifies the relationship; the exact relation is E.",
      "Generation/Gender Error: Tracing the family tree across generations shows \"C\" misidentifies the relationship; the exact relation is E.",
      "Correct: D is father of A and B (two brothers), and A is married to E (the mother) having children F (son/third brother) and C (daughter). Thus E is the mother.\n\nTrick: Use '+' for male, '-' for female, '=' for spouse, and vertical lines for generations to avoid gender ambiguity."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-051",
    "subject": "Mathematics",
    "topic": "Time & Work",
    "question": "A and B can do a work in 8 days, B and C can do the same work in 12 days, A, B and C together can finish the work in 6 days. So A and C together will do it in:",
    "options": [
      "8 days",
      "4 days",
      "6 days",
      "12 days"
    ],
    "correctAnswer": 0,
    "explanation": "1-day rates: (A + B) = 1/8, (B + C) = 1/12, (A + B + C) = 1/6. C = 1/6 - 1/8 = 1/24; A = 1/6 - 1/12 = 1/12. (A + C) = 1/12 + 1/24 = 3/24 = 1/8 => 8 days.\n\nTrick: Combined rate (A + B + C) = ½[(A + B) + (B + C) + (C + A)].",
    "optionExplanations": [
      "Correct: 1-day rates: (A + B) = 1/8, (B + C) = 1/12, (A + B + C) = 1/6. C = 1/6 - 1/8 = 1/24; A = 1/6 - 1/12 = 1/12. (A + C) = 1/12 + 1/24 = 3/24 = 1/8 => 8 days.\n\nTrick: Combined rate (A + B + C) = ½[(A + B) + (B + C) + (C + A)].",
      "Calculation Mismatch: \"4 days\" is not obtained from the given numerical relations; solving step-by-step produces 8 days.",
      "Calculation Mismatch: \"6 days\" is not obtained from the given numerical relations; solving step-by-step produces 8 days.",
      "Calculation Mismatch: \"12 days\" is not obtained from the given numerical relations; solving step-by-step produces 8 days."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-052",
    "subject": "Mathematics",
    "topic": "Time, Speed & Distance",
    "question": "A man crosses a 600 m long street in 5 min. His speed in km per hour is:",
    "options": [
      "3.6",
      "7.2",
      "8.4",
      "10"
    ],
    "correctAnswer": 1,
    "explanation": "5 min = 300 sec. Speed = (600 / 300) m/s = 2 m/s = 2 × (18/5) = 7.2 km/hr.\n\nTrick: Apply standard algebraic/ratio shortcuts or verify quickly via option back-substitution.",
    "optionExplanations": [
      "Calculation Mismatch: \"3.6\" is not obtained from the given numerical relations; solving step-by-step produces 7.2.",
      "Correct: 5 min = 300 sec. Speed = (600 / 300) m/s = 2 m/s = 2 × (18/5) = 7.2 km/hr.\n\nTrick: Apply standard algebraic/ratio shortcuts or verify quickly via option back-substitution.",
      "Calculation Mismatch: \"8.4\" is not obtained from the given numerical relations; solving step-by-step produces 7.2.",
      "Calculation Mismatch: \"10\" is not obtained from the given numerical relations; solving step-by-step produces 7.2."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-053",
    "subject": "Mathematics",
    "topic": "Simplification & Cube Roots",
    "question": "(64)² ÷ ∛32768 = ?",
    "options": [
      "128",
      "132",
      "142",
      "104"
    ],
    "correctAnswer": 0,
    "explanation": "64² = 4096 and ∛32768 = 32 (since 32³ = 32768). 4096 ÷ 32 = 128.\n\nTrick: Painted n×n×n cube -> 0 faces = (n - 2)³ | 1 face = 6(n - 2)² | 2 faces = 12(n - 2) | 3 faces = 8; opposite faces never share an edge.",
    "optionExplanations": [
      "Correct: 64² = 4096 and ∛32768 = 32 (since 32³ = 32768). 4096 ÷ 32 = 128.\n\nTrick: Painted n×n×n cube -> 0 faces = (n - 2)³ | 1 face = 6(n - 2)² | 2 faces = 12(n - 2) | 3 faces = 8; opposite faces never share an edge.",
      "Calculation Mismatch: \"132\" is not obtained from the given numerical relations; solving step-by-step produces 128.",
      "Calculation Mismatch: \"142\" is not obtained from the given numerical relations; solving step-by-step produces 128.",
      "Calculation Mismatch: \"104\" is not obtained from the given numerical relations; solving step-by-step produces 128."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-054",
    "subject": "Mathematics",
    "topic": "Quadratic Equations",
    "question": "If α, β are the roots of a quadratic equation such that α + β = 24 and α - β = 8, then the equation is:",
    "options": [
      "x² - 24x + 128 = 0",
      "x² + 24x + 128 = 0",
      "x² + 24x - 128 = 0",
      "None of these"
    ],
    "correctAnswer": 0,
    "explanation": "α + β = 24 and α - β = 8 => α = 16, β = 8 => αβ = 128. Equation: x² - (α + β)x + αβ = 0 => x² - 24x + 128 = 0.\n\nTrick: Equation from roots α, β is x² - (α + β)x + αβ = 0; Remainder when P(x) is divided by (x - a) is P(a).",
    "optionExplanations": [
      "Correct: α + β = 24 and α - β = 8 => α = 16, β = 8 => αβ = 128. Equation: x² - (α + β)x + αβ = 0 => x² - 24x + 128 = 0.\n\nTrick: Equation from roots α, β is x² - (α + β)x + αβ = 0; Remainder when P(x) is divided by (x - a) is P(a).",
      "Algebraic Mismatch: Substituting \"x² + 24x + 128 = 0\" does not satisfy the given equation/identity; simplifying the coefficients gives x² - 24x + 128 = 0.",
      "Algebraic Mismatch: Substituting \"x² + 24x - 128 = 0\" does not satisfy the given equation/identity; simplifying the coefficients gives x² - 24x + 128 = 0.",
      "Algebraic Mismatch: Substituting \"None of these\" does not satisfy the given equation/identity; simplifying the coefficients gives x² - 24x + 128 = 0."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-055",
    "subject": "Mathematics",
    "topic": "Linear Equations & Surds",
    "question": "If √3 x - 2 = 2√3 + 4, then the value of x is:",
    "options": [
      "2(1 - √3)",
      "2(1 + √3)",
      "1 + √3",
      "1 - √3"
    ],
    "correctAnswer": 1,
    "explanation": "√3 x = 2√3 + 6 = 2√3(1 + √3) => x = 2(1 + √3).\n\nTrick: Apply standard algebraic/ratio shortcuts or verify quickly via option back-substitution.",
    "optionExplanations": [
      "Algebraic Mismatch: Substituting \"2(1 - √3)\" does not satisfy the given equation/identity; simplifying the coefficients gives 2(1 + √3).",
      "Correct: √3 x = 2√3 + 6 = 2√3(1 + √3) => x = 2(1 + √3).\n\nTrick: Apply standard algebraic/ratio shortcuts or verify quickly via option back-substitution.",
      "Algebraic Mismatch: Substituting \"1 + √3\" does not satisfy the given equation/identity; simplifying the coefficients gives 2(1 + √3).",
      "Algebraic Mismatch: Substituting \"1 - √3\" does not satisfy the given equation/identity; simplifying the coefficients gives 2(1 + √3)."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-056",
    "subject": "Mathematics",
    "topic": "Polynomials & Remainder Theorem",
    "question": "When x³ + 3x² - kx + 4 is divided by x - 2, the remainder is k. The value of k is:",
    "options": [
      "2",
      "4",
      "8",
      "6"
    ],
    "correctAnswer": 2,
    "explanation": "By Remainder Theorem, P(2) = k => 2³ + 3(2)² - 2k + 4 = k => 8 + 12 + 4 = 3k => 3k = 24 => k = 8.\n\nTrick: Equation from roots α, β is x² - (α + β)x + αβ = 0; Remainder when P(x) is divided by (x - a) is P(a).",
    "optionExplanations": [
      "Calculation Mismatch: \"2\" is not obtained from the given numerical relations; solving step-by-step produces 8.",
      "Calculation Mismatch: \"4\" is not obtained from the given numerical relations; solving step-by-step produces 8.",
      "Correct: By Remainder Theorem, P(2) = k => 2³ + 3(2)² - 2k + 4 = k => 8 + 12 + 4 = 3k => 3k = 24 => k = 8.\n\nTrick: Equation from roots α, β is x² - (α + β)x + αβ = 0; Remainder when P(x) is divided by (x - a) is P(a).",
      "Calculation Mismatch: \"6\" is not obtained from the given numerical relations; solving step-by-step produces 8."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-057",
    "subject": "Mathematics",
    "topic": "Ratio & Proportion",
    "question": "If (2x + 5y) : (5x - 7y) = 5 : 3, then x : y is:",
    "options": [
      "50 : 19",
      "56 : 63",
      "48 : 56",
      "16 : 25"
    ],
    "correctAnswer": 0,
    "explanation": "3(2x + 5y) = 5(5x - 7y) => 6x + 15y = 25x - 35y => 19x = 50y => x : y = 50 : 19.\n\nTrick: Apply standard algebraic/ratio shortcuts or verify quickly via option back-substitution.",
    "optionExplanations": [
      "Correct: 3(2x + 5y) = 5(5x - 7y) => 6x + 15y = 25x - 35y => 19x = 50y => x : y = 50 : 19.\n\nTrick: Apply standard algebraic/ratio shortcuts or verify quickly via option back-substitution.",
      "Calculation Mismatch: \"56 : 63\" is not obtained from the given numerical relations; solving step-by-step produces 50 : 19.",
      "Calculation Mismatch: \"48 : 56\" is not obtained from the given numerical relations; solving step-by-step produces 50 : 19.",
      "Calculation Mismatch: \"16 : 25\" is not obtained from the given numerical relations; solving step-by-step produces 50 : 19."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-058",
    "subject": "Mathematics",
    "topic": "Ratio & Proportion",
    "question": "The fourth proportional to 5, 4, 25 is:",
    "options": [
      "5",
      "10",
      "15",
      "20"
    ],
    "correctAnswer": 3,
    "explanation": "5 : 4 :: 25 : x => x = (4 × 25) / 5 = 20.\n\nTrick: Apply standard algebraic/ratio shortcuts or verify quickly via option back-substitution.",
    "optionExplanations": [
      "Calculation Mismatch: \"5\" is not obtained from the given numerical relations; solving step-by-step produces 20.",
      "Calculation Mismatch: \"10\" is not obtained from the given numerical relations; solving step-by-step produces 20.",
      "Calculation Mismatch: \"15\" is not obtained from the given numerical relations; solving step-by-step produces 20.",
      "Correct: 5 : 4 :: 25 : x => x = (4 × 25) / 5 = 20.\n\nTrick: Apply standard algebraic/ratio shortcuts or verify quickly via option back-substitution."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-059",
    "subject": "Mathematics",
    "topic": "Matrices",
    "question": "If [[x + 3y, y], [7 - x, 4]] = [[4, -1], [0, 4]], then the values of x and y are:\n[Note: Marked 'Not Valued' in OPSC Official Key]",
    "options": [
      "-7, -1",
      "7, -1",
      "-7, 1",
      "1, 7"
    ],
    "correctAnswer": 1,
    "explanation": "[OPSC Official Key: Not Valued / Prorated] Comparing entries: y = -1 and x + 3(-1) = 4 => x = 7 (and 7 - x = 0 => x = 7).\n\nTrick: Apply standard algebraic/ratio shortcuts or verify quickly via option back-substitution.",
    "optionExplanations": [
      "Calculation Mismatch: \"-7, -1\" is not obtained from the given numerical relations; solving step-by-step produces 7, -1.",
      "Correct: [OPSC Official Key: Not Valued / Prorated] Comparing entries: y = -1 and x + 3(-1) = 4 => x = 7 (and 7 - x = 0 => x = 7).\n\nTrick: Apply standard algebraic/ratio shortcuts or verify quickly via option back-substitution.",
      "Calculation Mismatch: \"-7, 1\" is not obtained from the given numerical relations; solving step-by-step produces 7, -1.",
      "Calculation Mismatch: \"1, 7\" is not obtained from the given numerical relations; solving step-by-step produces 7, -1."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-060",
    "subject": "Mathematics",
    "topic": "Matrices",
    "question": "If M = [[2, 0], [1, 2]] and N = [[2, 0], [-1, 2]], then M + 2N is:",
    "options": [
      "[[6, 0], [1, 6]]",
      "[[6, 0], [-1, 6]]",
      "[[4, 0], [-1, 4]]",
      "None of these"
    ],
    "correctAnswer": 1,
    "explanation": "M + 2N = [[2, 0], [1, 2]] + [[4, 0], [-2, 4]] = [[6, 0], [-1, 6]].\n\nTrick: Apply standard algebraic/ratio shortcuts or verify quickly via option back-substitution.",
    "optionExplanations": [
      "Calculation Mismatch: \"[[6, 0], [1, 6]]\" is not obtained from the given numerical relations; solving step-by-step produces [[6, 0], [-1, 6]].",
      "Correct: M + 2N = [[2, 0], [1, 2]] + [[4, 0], [-2, 4]] = [[6, 0], [-1, 6]].\n\nTrick: Apply standard algebraic/ratio shortcuts or verify quickly via option back-substitution.",
      "Calculation Mismatch: \"[[4, 0], [-1, 4]]\" is not obtained from the given numerical relations; solving step-by-step produces [[6, 0], [-1, 6]].",
      "Calculation Mismatch: \"None of these\" is not obtained from the given numerical relations; solving step-by-step produces [[6, 0], [-1, 6]]."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-061",
    "subject": "Mathematics",
    "topic": "Linear Equations",
    "question": "For which value of p does the pair of equations 4x + py + 8 = 0 and x + y + 1 = 0 NOT have a unique solution:",
    "options": [
      "4",
      "2",
      "1",
      "3"
    ],
    "correctAnswer": 0,
    "explanation": "For no unique solution (parallel/coincident lines): a₁/a₂ = b₁/b₂ => 4/1 = p/1 => p = 4.\n\nTrick: Apply standard algebraic/ratio shortcuts or verify quickly via option back-substitution.",
    "optionExplanations": [
      "Correct: For no unique solution (parallel/coincident lines): a₁/a₂ = b₁/b₂ => 4/1 = p/1 => p = 4.\n\nTrick: Apply standard algebraic/ratio shortcuts or verify quickly via option back-substitution.",
      "Algebraic Mismatch: Substituting \"2\" does not satisfy the given equation/identity; simplifying the coefficients gives 4.",
      "Algebraic Mismatch: Substituting \"1\" does not satisfy the given equation/identity; simplifying the coefficients gives 4.",
      "Algebraic Mismatch: Substituting \"3\" does not satisfy the given equation/identity; simplifying the coefficients gives 4."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-062",
    "subject": "Mathematics",
    "topic": "Quadratic Equations",
    "question": "The discriminant of the quadratic equation 2x² - 4x + 3 = 0 is:",
    "options": [
      "-4",
      "2",
      "3",
      "-8"
    ],
    "correctAnswer": 3,
    "explanation": "Discriminant D = b² - 4ac = (-4)² - 4(2)(3) = 16 - 24 = -8.\n\nTrick: Equation from roots α, β is x² - (α + β)x + αβ = 0; Remainder when P(x) is divided by (x - a) is P(a).",
    "optionExplanations": [
      "Algebraic Mismatch: Substituting \"-4\" does not satisfy the given equation/identity; simplifying the coefficients gives -8.",
      "Algebraic Mismatch: Substituting \"2\" does not satisfy the given equation/identity; simplifying the coefficients gives -8.",
      "Algebraic Mismatch: Substituting \"3\" does not satisfy the given equation/identity; simplifying the coefficients gives -8.",
      "Correct: Discriminant D = b² - 4ac = (-4)² - 4(2)(3) = 16 - 24 = -8.\n\nTrick: Equation from roots α, β is x² - (α + β)x + αβ = 0; Remainder when P(x) is divided by (x - a) is P(a)."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-063",
    "subject": "Mathematics",
    "topic": "Linear Equations",
    "question": "If a pair of linear equations is given by a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0 where a₁/a₂ ≠ b₁/b₂, then:",
    "options": [
      "The pair of linear equations is consistent",
      "The pair of linear equations is inconsistent",
      "The pair of linear equations is independent",
      "The pair of linear equations is dependent"
    ],
    "correctAnswer": 0,
    "explanation": "Intersecting lines (a₁/a₂ ≠ b₁/b₂) have a unique solution, so the system is consistent.\n\nTrick: Apply standard algebraic/ratio shortcuts or verify quickly via option back-substitution.",
    "optionExplanations": [
      "Correct: Intersecting lines (a₁/a₂ ≠ b₁/b₂) have a unique solution, so the system is consistent.\n\nTrick: Apply standard algebraic/ratio shortcuts or verify quickly via option back-substitution.",
      "Algebraic Mismatch: Substituting \"The pair of linear equations is inconsistent\" does not satisfy the given equation/identity; simplifying the coefficients gives The pair of linear equations is consistent.",
      "Algebraic Mismatch: Substituting \"The pair of linear equations is independent\" does not satisfy the given equation/identity; simplifying the coefficients gives The pair of linear equations is consistent.",
      "Algebraic Mismatch: Substituting \"The pair of linear equations is dependent\" does not satisfy the given equation/identity; simplifying the coefficients gives The pair of linear equations is consistent."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-064",
    "subject": "Mathematics",
    "topic": "Arithmetic Progression",
    "question": "In an A.P. the 5th and 8th terms are 11 and 17 respectively. The 15th term is:",
    "options": [
      "31",
      "41",
      "45",
      "47"
    ],
    "correctAnswer": 0,
    "explanation": "a + 7d = 17 and a + 4d = 11 => 3d = 6 => d = 2, a = 3. T₁₅ = 3 + 14(2) = 31.\n\nTrick: Tₙ = a + (n - 1)d | Sum of 11 terms = 11 × 6th (middle) term | Three terms in AP: (a - d), a, (a + d).",
    "optionExplanations": [
      "Correct: a + 7d = 17 and a + 4d = 11 => 3d = 6 => d = 2, a = 3. T₁₅ = 3 + 14(2) = 31.\n\nTrick: Tₙ = a + (n - 1)d | Sum of 11 terms = 11 × 6th (middle) term | Three terms in AP: (a - d), a, (a + d).",
      "Progression Error: \"41\" fails to satisfy the common difference (d) or n-th term/sum relation of the A.P.; solving yields 31.",
      "Progression Error: \"45\" fails to satisfy the common difference (d) or n-th term/sum relation of the A.P.; solving yields 31.",
      "Progression Error: \"47\" fails to satisfy the common difference (d) or n-th term/sum relation of the A.P.; solving yields 31."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-065",
    "subject": "Mathematics",
    "topic": "Arithmetic Progression",
    "question": "Which of the following is in A.P.?",
    "options": [
      "1/√3 + √3 + 5/√3 + ...",
      "1/√3 - (√3 + 1) + 5/√3 + ...",
      "1/√3 + √5 + ...",
      "1/(√3 + 1) + √3 + 5/(√3 + 2) + ..."
    ],
    "correctAnswer": 0,
    "explanation": "1/√3, 3/√3 (= √3), 5/√3 has a constant common difference d = 2/√3.\n\nTrick: Tₙ = a + (n - 1)d | Sum of 11 terms = 11 × 6th (middle) term | Three terms in AP: (a - d), a, (a + d).",
    "optionExplanations": [
      "Correct: 1/√3, 3/√3 (= √3), 5/√3 has a constant common difference d = 2/√3.\n\nTrick: Tₙ = a + (n - 1)d | Sum of 11 terms = 11 × 6th (middle) term | Three terms in AP: (a - d), a, (a + d).",
      "Progression Error: \"1/√3 - (√3 + 1) + 5/√3 + ...\" fails to satisfy the common difference (d) or n-th term/sum relation of the A.P.; solving yields 1/√3 + √3 + 5/√3 + ....",
      "Progression Error: \"1/√3 + √5 + ...\" fails to satisfy the common difference (d) or n-th term/sum relation of the A.P.; solving yields 1/√3 + √3 + 5/√3 + ....",
      "Progression Error: \"1/(√3 + 1) + √3 + 5/(√3 + 2) + ...\" fails to satisfy the common difference (d) or n-th term/sum relation of the A.P.; solving yields 1/√3 + √3 + 5/√3 + ...."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-066",
    "subject": "Mathematics",
    "topic": "Arithmetic Progression",
    "question": "The sum of three numbers in A.P. is 36 and their product is 1140, then one of the numbers is:",
    "options": [
      "19",
      "10",
      "6",
      "3"
    ],
    "correctAnswer": 0,
    "explanation": "Let numbers be (a - d), a, (a + d). Sum = 3a = 36 => a = 12. Product: 12(144 - d²) = 1140 => 144 - d² = 95 => d² = 49 => d = ±7. Numbers are 5, 12, 19.\n\nTrick: Tₙ = a + (n - 1)d | Sum of 11 terms = 11 × 6th (middle) term | Three terms in AP: (a - d), a, (a + d).",
    "optionExplanations": [
      "Correct: Let numbers be (a - d), a, (a + d). Sum = 3a = 36 => a = 12. Product: 12(144 - d²) = 1140 => 144 - d² = 95 => d² = 49 => d = ±7. Numbers are 5, 12, 19.\n\nTrick: Tₙ = a + (n - 1)d | Sum of 11 terms = 11 × 6th (middle) term | Three terms in AP: (a - d), a, (a + d).",
      "Progression Error: \"10\" fails to satisfy the common difference (d) or n-th term/sum relation of the A.P.; solving yields 19.",
      "Progression Error: \"6\" fails to satisfy the common difference (d) or n-th term/sum relation of the A.P.; solving yields 19.",
      "Progression Error: \"3\" fails to satisfy the common difference (d) or n-th term/sum relation of the A.P.; solving yields 19."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-067",
    "subject": "Mathematics",
    "topic": "Arithmetic Progression",
    "question": "Find the sum of first 11 terms of an A.P. of which the 6th term is 45:",
    "options": [
      "445",
      "495",
      "497",
      "485"
    ],
    "correctAnswer": 1,
    "explanation": "In an 11-term A.P., the 6th term is the exact middle term (average). Sum = 11 × 45 = 495.\n\nTrick: Tₙ = a + (n - 1)d | Sum of 11 terms = 11 × 6th (middle) term | Three terms in AP: (a - d), a, (a + d).",
    "optionExplanations": [
      "Progression Error: \"445\" fails to satisfy the common difference (d) or n-th term/sum relation of the A.P.; solving yields 495.",
      "Correct: In an 11-term A.P., the 6th term is the exact middle term (average). Sum = 11 × 45 = 495.\n\nTrick: Tₙ = a + (n - 1)d | Sum of 11 terms = 11 × 6th (middle) term | Three terms in AP: (a - d), a, (a + d).",
      "Progression Error: \"497\" fails to satisfy the common difference (d) or n-th term/sum relation of the A.P.; solving yields 495.",
      "Progression Error: \"485\" fails to satisfy the common difference (d) or n-th term/sum relation of the A.P.; solving yields 495."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-068",
    "subject": "Mathematics",
    "topic": "Set Theory",
    "question": "A computer company must have 20 programmers to handle system programming jobs and 30 programmers for application programming. Of those hired, 5 are expected to perform jobs of both types. How many programmers must be hired?",
    "options": [
      "50",
      "45",
      "35",
      "25"
    ],
    "correctAnswer": 1,
    "explanation": "n(S ∪ A) = n(S) + n(A) - n(S ∩ A) = 20 + 30 - 5 = 45 programmers.\n\nTrick: Apply standard algebraic/ratio shortcuts or verify quickly via option back-substitution.",
    "optionExplanations": [
      "Calculation Mismatch: \"50\" is not obtained from the given numerical relations; solving step-by-step produces 45.",
      "Correct: n(S ∪ A) = n(S) + n(A) - n(S ∩ A) = 20 + 30 - 5 = 45 programmers.\n\nTrick: Apply standard algebraic/ratio shortcuts or verify quickly via option back-substitution.",
      "Calculation Mismatch: \"35\" is not obtained from the given numerical relations; solving step-by-step produces 45.",
      "Calculation Mismatch: \"25\" is not obtained from the given numerical relations; solving step-by-step produces 45."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-069",
    "subject": "Mathematics",
    "topic": "Probability",
    "question": "For an event, if 'p' be the probability of the happening of the event and 'q' be the probability of not happening of the event, then which one of the following is true?",
    "options": [
      "p > q",
      "p + q = 1",
      "p < q",
      "p + q = 0"
    ],
    "correctAnswer": 1,
    "explanation": "The sum of probabilities of an event happening and not happening is always 1: p + q = 1.\n\nTrick: P(E) = Favourable / Total | p + q = 1 | Independent events: P(A ∪ B) = P(A) + P(B) - P(A)·P(B).",
    "optionExplanations": [
      "Incorrect Probability: \"p > q\" results from miscounting the sample space or favourable outcomes; computing Favourable / Total outcomes gives p + q = 1.",
      "Correct: The sum of probabilities of an event happening and not happening is always 1: p + q = 1.\n\nTrick: P(E) = Favourable / Total | p + q = 1 | Independent events: P(A ∪ B) = P(A) + P(B) - P(A)·P(B).",
      "Incorrect Probability: \"p < q\" results from miscounting the sample space or favourable outcomes; computing Favourable / Total outcomes gives p + q = 1.",
      "Incorrect Probability: \"p + q = 0\" results from miscounting the sample space or favourable outcomes; computing Favourable / Total outcomes gives p + q = 1."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-070",
    "subject": "Mathematics",
    "topic": "Probability",
    "question": "Two dice are thrown. Find the probability of getting a sum of 6:",
    "options": [
      "5/36",
      "1/36",
      "1/6",
      "5/18"
    ],
    "correctAnswer": 0,
    "explanation": "Favourable pairs for sum 6: (1,5), (2,4), (3,3), (4,2), (5,1) = 5 outcomes out of 36 => 5/36.\n\nTrick: P(E) = Favourable / Total | p + q = 1 | Independent events: P(A ∪ B) = P(A) + P(B) - P(A)·P(B).",
    "optionExplanations": [
      "Correct: Favourable pairs for sum 6: (1,5), (2,4), (3,3), (4,2), (5,1) = 5 outcomes out of 36 => 5/36.\n\nTrick: P(E) = Favourable / Total | p + q = 1 | Independent events: P(A ∪ B) = P(A) + P(B) - P(A)·P(B).",
      "Incorrect Probability: \"1/36\" results from miscounting the sample space or favourable outcomes; computing Favourable / Total outcomes gives 5/36.",
      "Incorrect Probability: \"1/6\" results from miscounting the sample space or favourable outcomes; computing Favourable / Total outcomes gives 5/36.",
      "Incorrect Probability: \"5/18\" results from miscounting the sample space or favourable outcomes; computing Favourable / Total outcomes gives 5/36."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-071",
    "subject": "Mathematics",
    "topic": "Probability",
    "question": "Three coins are tossed. Find the probability of all heads:",
    "options": [
      "1/8",
      "3/8",
      "5/8",
      "7/8"
    ],
    "correctAnswer": 0,
    "explanation": "Total outcomes = 2³ = 8. All heads (HHH) = 1 outcome => 1/8.\n\nTrick: P(E) = Favourable / Total | p + q = 1 | Independent events: P(A ∪ B) = P(A) + P(B) - P(A)·P(B).",
    "optionExplanations": [
      "Correct: Total outcomes = 2³ = 8. All heads (HHH) = 1 outcome => 1/8.\n\nTrick: P(E) = Favourable / Total | p + q = 1 | Independent events: P(A ∪ B) = P(A) + P(B) - P(A)·P(B).",
      "Incorrect Probability: \"3/8\" results from miscounting the sample space or favourable outcomes; computing Favourable / Total outcomes gives 1/8.",
      "Incorrect Probability: \"5/8\" results from miscounting the sample space or favourable outcomes; computing Favourable / Total outcomes gives 1/8.",
      "Incorrect Probability: \"7/8\" results from miscounting the sample space or favourable outcomes; computing Favourable / Total outcomes gives 1/8."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-072",
    "subject": "Mathematics",
    "topic": "Number System & LCM",
    "question": "The least number which should be added to 2497 so that the sum is exactly divisible by 5, 6, 4 and 3 is:",
    "options": [
      "3",
      "13",
      "23",
      "33"
    ],
    "correctAnswer": 2,
    "explanation": "LCM(5, 6, 4, 3) = 60. Dividing 2497 by 60 leaves remainder 37. Least number to add = 60 - 37 = 23.\n\nTrick: Apply standard algebraic/ratio shortcuts or verify quickly via option back-substitution.",
    "optionExplanations": [
      "Calculation Mismatch: \"3\" is not obtained from the given numerical relations; solving step-by-step produces 23.",
      "Calculation Mismatch: \"13\" is not obtained from the given numerical relations; solving step-by-step produces 23.",
      "Correct: LCM(5, 6, 4, 3) = 60. Dividing 2497 by 60 leaves remainder 37. Least number to add = 60 - 37 = 23.\n\nTrick: Apply standard algebraic/ratio shortcuts or verify quickly via option back-substitution.",
      "Calculation Mismatch: \"33\" is not obtained from the given numerical relations; solving step-by-step produces 23."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-073",
    "subject": "Mathematics",
    "topic": "Set Theory",
    "question": "If a set has n elements then the power set of that set has ______ elements.",
    "options": [
      "n²",
      "2ⁿ",
      "2n",
      "None of these"
    ],
    "correctAnswer": 1,
    "explanation": "A set with n elements has 2ⁿ subsets in its power set.\n\nTrick: Apply standard algebraic/ratio shortcuts or verify quickly via option back-substitution.",
    "optionExplanations": [
      "Calculation Mismatch: \"n²\" is not obtained from the given numerical relations; solving step-by-step produces 2ⁿ.",
      "Correct: A set with n elements has 2ⁿ subsets in its power set.\n\nTrick: Apply standard algebraic/ratio shortcuts or verify quickly via option back-substitution.",
      "Calculation Mismatch: \"2n\" is not obtained from the given numerical relations; solving step-by-step produces 2ⁿ.",
      "Calculation Mismatch: \"None of these\" is not obtained from the given numerical relations; solving step-by-step produces 2ⁿ."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-074",
    "subject": "Mathematics",
    "topic": "Probability",
    "question": "Find the chance of picking an even number from the series of natural numbers 1 to 100:",
    "options": [
      "1/100",
      "1/50",
      "1/2",
      "None of these"
    ],
    "correctAnswer": 2,
    "explanation": "From 1 to 100, there are 50 even numbers and 50 odd numbers. Probability = 50/100 = 1/2.\n\nTrick: P(E) = Favourable / Total | p + q = 1 | Independent events: P(A ∪ B) = P(A) + P(B) - P(A)·P(B).",
    "optionExplanations": [
      "Incorrect Probability: \"1/100\" results from miscounting the sample space or favourable outcomes; computing Favourable / Total outcomes gives 1/2.",
      "Incorrect Probability: \"1/50\" results from miscounting the sample space or favourable outcomes; computing Favourable / Total outcomes gives 1/2.",
      "Correct: From 1 to 100, there are 50 even numbers and 50 odd numbers. Probability = 50/100 = 1/2.\n\nTrick: P(E) = Favourable / Total | p + q = 1 | Independent events: P(A ∪ B) = P(A) + P(B) - P(A)·P(B).",
      "Incorrect Probability: \"None of these\" results from miscounting the sample space or favourable outcomes; computing Favourable / Total outcomes gives 1/2."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-075",
    "subject": "Mathematics",
    "topic": "Probability",
    "question": "An urn contains a thoroughly mixed set of 10 white, 15 red and 25 black marbles. Determine the probability of drawing a white or a red marble:",
    "options": [
      "1/5",
      "1/2",
      "3/10",
      "None of the above"
    ],
    "correctAnswer": 1,
    "explanation": "Total marbles = 10 + 15 + 25 = 50. White or Red = 10 + 15 = 25. Probability = 25/50 = 1/2.\n\nTrick: P(E) = Favourable / Total | p + q = 1 | Independent events: P(A ∪ B) = P(A) + P(B) - P(A)·P(B).",
    "optionExplanations": [
      "Incorrect Probability: \"1/5\" results from miscounting the sample space or favourable outcomes; computing Favourable / Total outcomes gives 1/2.",
      "Correct: Total marbles = 10 + 15 + 25 = 50. White or Red = 10 + 15 = 25. Probability = 25/50 = 1/2.\n\nTrick: P(E) = Favourable / Total | p + q = 1 | Independent events: P(A ∪ B) = P(A) + P(B) - P(A)·P(B).",
      "Incorrect Probability: \"3/10\" results from miscounting the sample space or favourable outcomes; computing Favourable / Total outcomes gives 1/2.",
      "Incorrect Probability: \"None of the above\" results from miscounting the sample space or favourable outcomes; computing Favourable / Total outcomes gives 1/2."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-076",
    "subject": "Mathematics",
    "topic": "Mensuration (3D)",
    "question": "A solid metal cylinder of radius 14 cm and height 21 cm is melted down and recast into spheres of radius 3.5 cm. So the number of spheres that can be made is:",
    "options": [
      "48",
      "54",
      "63",
      "72"
    ],
    "correctAnswer": 3,
    "explanation": "Number of spheres = Volume of cylinder / Volume of 1 sphere = [π × 14² × 21] / [(4/3)π × (7/2)³] = (196 × 21 × 3 × 8) / (4 × 343) = 72.\n\nTrick: Apply standard algebraic/ratio shortcuts or verify quickly via option back-substitution.",
    "optionExplanations": [
      "Geometric Formula Error: \"48\" comes from an incorrect area/volume/perimeter substitution; evaluating with the exact dimensions gives 72.",
      "Geometric Formula Error: \"54\" comes from an incorrect area/volume/perimeter substitution; evaluating with the exact dimensions gives 72.",
      "Geometric Formula Error: \"63\" comes from an incorrect area/volume/perimeter substitution; evaluating with the exact dimensions gives 72.",
      "Correct: Number of spheres = Volume of cylinder / Volume of 1 sphere = [π × 14² × 21] / [(4/3)π × (7/2)³] = (196 × 21 × 3 × 8) / (4 × 343) = 72.\n\nTrick: Apply standard algebraic/ratio shortcuts or verify quickly via option back-substitution."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-077",
    "subject": "Mathematics",
    "topic": "Mensuration (2D)",
    "question": "How many times will the wheel of diameter 105 cm rotate in covering a distance of 330 m?",
    "options": [
      "100 revolutions",
      "110 revolutions",
      "90 revolutions",
      "105 revolutions"
    ],
    "correctAnswer": 0,
    "explanation": "Circumference = πd = (22/7) × 105 cm = 330 cm = 3.3 m. Revolutions = 330 m / 3.3 m = 100 revolutions.\n\nTrick: Apply standard algebraic/ratio shortcuts or verify quickly via option back-substitution.",
    "optionExplanations": [
      "Correct: Circumference = πd = (22/7) × 105 cm = 330 cm = 3.3 m. Revolutions = 330 m / 3.3 m = 100 revolutions.\n\nTrick: Apply standard algebraic/ratio shortcuts or verify quickly via option back-substitution.",
      "Geometric Formula Error: \"110 revolutions\" comes from an incorrect area/volume/perimeter substitution; evaluating with the exact dimensions gives 100 revolutions.",
      "Geometric Formula Error: \"90 revolutions\" comes from an incorrect area/volume/perimeter substitution; evaluating with the exact dimensions gives 100 revolutions.",
      "Geometric Formula Error: \"105 revolutions\" comes from an incorrect area/volume/perimeter substitution; evaluating with the exact dimensions gives 100 revolutions."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-078",
    "subject": "Mathematics",
    "topic": "Mensuration (Sector & Segment)",
    "question": "The area of the segment of a circle, if the angle of the sector is 120° and the radius of the circle is 21 cm is given by:",
    "options": [
      "190.953 sq. cm.",
      "180 sq. cm.",
      "271.047 sq. cm.",
      "117.041 sq. cm."
    ],
    "correctAnswer": 2,
    "explanation": "Area of sector = (120/360) × (22/7) × 21² = 462 sq. cm. Area of triangle = ½ r² sin 120° = ½ × 441 × (√3/2) ≈ 190.953 sq. cm. Segment area = 462 - 190.953 = 271.047 sq. cm.\n\nTrick: Apply standard algebraic/ratio shortcuts or verify quickly via option back-substitution.",
    "optionExplanations": [
      "Geometric Formula Error: \"190.953 sq. cm.\" comes from an incorrect area/volume/perimeter substitution; evaluating with the exact dimensions gives 271.047 sq. cm..",
      "Geometric Formula Error: \"180 sq. cm.\" comes from an incorrect area/volume/perimeter substitution; evaluating with the exact dimensions gives 271.047 sq. cm..",
      "Correct: Area of sector = (120/360) × (22/7) × 21² = 462 sq. cm. Area of triangle = ½ r² sin 120° = ½ × 441 × (√3/2) ≈ 190.953 sq. cm. Segment area = 462 - 190.953 = 271.047 sq. cm.\n\nTrick: Apply standard algebraic/ratio shortcuts or verify quickly via option back-substitution.",
      "Geometric Formula Error: \"117.041 sq. cm.\" comes from an incorrect area/volume/perimeter substitution; evaluating with the exact dimensions gives 271.047 sq. cm.."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-079",
    "subject": "Mathematics",
    "topic": "Probability",
    "question": "A single letter is selected at random from the word PROBABILITY. The probability that it is a vowel is:",
    "options": [
      "3/11",
      "4/11",
      "2/11",
      "0"
    ],
    "correctAnswer": 1,
    "explanation": "PROBABILITY has 11 letters; vowels are O, A, I, I (4 vowels). Probability = 4/11.\n\nTrick: P(E) = Favourable / Total | p + q = 1 | Independent events: P(A ∪ B) = P(A) + P(B) - P(A)·P(B).",
    "optionExplanations": [
      "Incorrect Probability: \"3/11\" results from miscounting the sample space or favourable outcomes; computing Favourable / Total outcomes gives 4/11.",
      "Correct: PROBABILITY has 11 letters; vowels are O, A, I, I (4 vowels). Probability = 4/11.\n\nTrick: P(E) = Favourable / Total | p + q = 1 | Independent events: P(A ∪ B) = P(A) + P(B) - P(A)·P(B).",
      "Incorrect Probability: \"2/11\" results from miscounting the sample space or favourable outcomes; computing Favourable / Total outcomes gives 4/11.",
      "Incorrect Probability: \"0\" results from miscounting the sample space or favourable outcomes; computing Favourable / Total outcomes gives 4/11."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-080",
    "subject": "Mathematics",
    "topic": "Probability",
    "question": "A and B are two events such that P(A) = 0.3 and P(A ∪ B) = 0.8. If A and B are independent then P(B) is:",
    "options": [
      "2/3",
      "3/8",
      "2/7",
      "None of these"
    ],
    "correctAnswer": 3,
    "explanation": "0.8 = 0.3 + P(B) - 0.3 P(B) => 0.7 P(B) = 0.5 => P(B) = 5/7 (not listed among A, B, C -> None of these).\n\nTrick: P(E) = Favourable / Total | p + q = 1 | Independent events: P(A ∪ B) = P(A) + P(B) - P(A)·P(B).",
    "optionExplanations": [
      "Incorrect Probability: \"2/3\" results from miscounting the sample space or favourable outcomes; computing Favourable / Total outcomes gives None of these.",
      "Incorrect Probability: \"3/8\" results from miscounting the sample space or favourable outcomes; computing Favourable / Total outcomes gives None of these.",
      "Incorrect Probability: \"2/7\" results from miscounting the sample space or favourable outcomes; computing Favourable / Total outcomes gives None of these.",
      "Correct: 0.8 = 0.3 + P(B) - 0.3 P(B) => 0.7 P(B) = 0.5 => P(B) = 5/7 (not listed among A, B, C -> None of these).\n\nTrick: P(E) = Favourable / Total | p + q = 1 | Independent events: P(A ∪ B) = P(A) + P(B) - P(A)·P(B)."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-081",
    "subject": "Mathematics",
    "topic": "Probability",
    "question": "A bag contains 5 brown and 4 white socks. A man pulls out two socks. The probability that they are of the same colour is:",
    "options": [
      "5/108",
      "1/6",
      "5/18",
      "4/9"
    ],
    "correctAnswer": 3,
    "explanation": "P(both brown or both white) = (⁵C₂ + ⁴C₂) / ⁹C₂ = (10 + 6) / 36 = 16 / 36 = 4/9.\n\nTrick: P(E) = Favourable / Total | p + q = 1 | Independent events: P(A ∪ B) = P(A) + P(B) - P(A)·P(B).",
    "optionExplanations": [
      "Incorrect Probability: \"5/108\" results from miscounting the sample space or favourable outcomes; computing Favourable / Total outcomes gives 4/9.",
      "Incorrect Probability: \"1/6\" results from miscounting the sample space or favourable outcomes; computing Favourable / Total outcomes gives 4/9.",
      "Incorrect Probability: \"5/18\" results from miscounting the sample space or favourable outcomes; computing Favourable / Total outcomes gives 4/9.",
      "Correct: P(both brown or both white) = (⁵C₂ + ⁴C₂) / ⁹C₂ = (10 + 6) / 36 = 16 / 36 = 4/9.\n\nTrick: P(E) = Favourable / Total | p + q = 1 | Independent events: P(A ∪ B) = P(A) + P(B) - P(A)·P(B)."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-082",
    "subject": "Mathematics",
    "topic": "Probability",
    "question": "Two dice are thrown simultaneously. The probability of getting a total score 5 is:",
    "options": [
      "1/8",
      "1/12",
      "1/9",
      "None of these"
    ],
    "correctAnswer": 2,
    "explanation": "Favourable pairs for sum 5: (1,4), (2,3), (3,2), (4,1) = 4 outcomes out of 36 => 4/36 = 1/9.\n\nTrick: P(E) = Favourable / Total | p + q = 1 | Independent events: P(A ∪ B) = P(A) + P(B) - P(A)·P(B).",
    "optionExplanations": [
      "Incorrect Probability: \"1/8\" results from miscounting the sample space or favourable outcomes; computing Favourable / Total outcomes gives 1/9.",
      "Incorrect Probability: \"1/12\" results from miscounting the sample space or favourable outcomes; computing Favourable / Total outcomes gives 1/9.",
      "Correct: Favourable pairs for sum 5: (1,4), (2,3), (3,2), (4,1) = 4 outcomes out of 36 => 4/36 = 1/9.\n\nTrick: P(E) = Favourable / Total | p + q = 1 | Independent events: P(A ∪ B) = P(A) + P(B) - P(A)·P(B).",
      "Incorrect Probability: \"None of these\" results from miscounting the sample space or favourable outcomes; computing Favourable / Total outcomes gives 1/9."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-083",
    "subject": "Mathematics",
    "topic": "Probability & Combinations",
    "question": "A bag contains 8 red and 6 blue balls. If 5 balls are drawn at random, what is the probability that 3 are red and 2 are blue?",
    "options": [
      "60/143",
      "59/141",
      "60/141",
      "59/143"
    ],
    "correctAnswer": 0,
    "explanation": "P = (⁸C₃ × ⁶C₂) / ¹⁴C₅ = (56 × 15) / 2002 = 840 / 2002 = 60/143.\n\nTrick: P(E) = Favourable / Total | p + q = 1 | Independent events: P(A ∪ B) = P(A) + P(B) - P(A)·P(B).",
    "optionExplanations": [
      "Correct: P = (⁸C₃ × ⁶C₂) / ¹⁴C₅ = (56 × 15) / 2002 = 840 / 2002 = 60/143.\n\nTrick: P(E) = Favourable / Total | p + q = 1 | Independent events: P(A ∪ B) = P(A) + P(B) - P(A)·P(B).",
      "Incorrect Probability: \"59/141\" results from miscounting the sample space or favourable outcomes; computing Favourable / Total outcomes gives 60/143.",
      "Incorrect Probability: \"60/141\" results from miscounting the sample space or favourable outcomes; computing Favourable / Total outcomes gives 60/143.",
      "Incorrect Probability: \"59/143\" results from miscounting the sample space or favourable outcomes; computing Favourable / Total outcomes gives 60/143."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-084",
    "subject": "Mathematics",
    "topic": "Statistics & Geometric Mean",
    "question": "The G.M. of the numbers 3, 3², 3³, ..., 3ⁿ is:",
    "options": [
      "3^(2/n)",
      "3^((n-1)/2)",
      "3^(n/2)",
      "3^((n+1)/2)"
    ],
    "correctAnswer": 3,
    "explanation": "G.M. = (3^(1 + 2 + ... + n))^(1/n) = (3^(n(n+1)/2))^(1/n) = 3^((n+1)/2).\n\nTrick: Variance of first n natural numbers = (n² - 1)/12 | Lower Quartile Q₁ = ((n + 1)/4)th sorted term | Mode = value with highest frequency.",
    "optionExplanations": [
      "Statistical Calculation Error: \"3^(2/n)\" does not match the distribution parameters; applying the exact statistical formula yields 3^((n+1)/2).",
      "Statistical Calculation Error: \"3^((n-1)/2)\" does not match the distribution parameters; applying the exact statistical formula yields 3^((n+1)/2).",
      "Statistical Calculation Error: \"3^(n/2)\" does not match the distribution parameters; applying the exact statistical formula yields 3^((n+1)/2).",
      "Correct: G.M. = (3^(1 + 2 + ... + n))^(1/n) = (3^(n(n+1)/2))^(1/n) = 3^((n+1)/2).\n\nTrick: Variance of first n natural numbers = (n² - 1)/12 | Lower Quartile Q₁ = ((n + 1)/4)th sorted term | Mode = value with highest frequency."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-085",
    "subject": "Mathematics",
    "topic": "Average",
    "question": "In a class of 100 students there are 70 boys whose average marks in a single subject are 75. If the average mark of the complete class is 72, then the average mark of the girls is:",
    "options": [
      "73",
      "65",
      "68",
      "74"
    ],
    "correctAnswer": 1,
    "explanation": "Total marks = 100 × 72 = 7200. Boys' total = 70 × 75 = 5250. Girls' total (30 girls) = 7200 - 5250 = 1950 => Girls' average = 1950 / 30 = 65.\n\nTrick: Apply standard algebraic/ratio shortcuts or verify quickly via option back-substitution.",
    "optionExplanations": [
      "Calculation Mismatch: \"73\" is not obtained from the given numerical relations; solving step-by-step produces 65.",
      "Correct: Total marks = 100 × 72 = 7200. Boys' total = 70 × 75 = 5250. Girls' total (30 girls) = 7200 - 5250 = 1950 => Girls' average = 1950 / 30 = 65.\n\nTrick: Apply standard algebraic/ratio shortcuts or verify quickly via option back-substitution.",
      "Calculation Mismatch: \"68\" is not obtained from the given numerical relations; solving step-by-step produces 65.",
      "Calculation Mismatch: \"74\" is not obtained from the given numerical relations; solving step-by-step produces 65."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-086",
    "subject": "Mathematics",
    "topic": "Statistics & Average",
    "question": "The sum of 7 variates is 12. If six of them are 5, 13, 9, 17, 14 and 10, the 7th variate is:\n[Note: Marked 'Not Valued' in OPSC Official Key]",
    "options": [
      "12",
      "16",
      "17",
      "18"
    ],
    "correctAnswer": 1,
    "explanation": "[OPSC Official Key: Not Valued / Prorated] Mean = 12 => Total sum = 7 × 12 = 84 (question misprinted 'sum' instead of 'mean'). 7th variate = 84 - (5 + 13 + 9 + 17 + 14 + 10) = 84 - 68 = 16.\n\nTrick: Variance of first n natural numbers = (n² - 1)/12 | Lower Quartile Q₁ = ((n + 1)/4)th sorted term | Mode = value with highest frequency.",
    "optionExplanations": [
      "Statistical Calculation Error: \"12\" does not match the distribution parameters; applying the exact statistical formula yields 16.",
      "Correct: [OPSC Official Key: Not Valued / Prorated] Mean = 12 => Total sum = 7 × 12 = 84 (question misprinted 'sum' instead of 'mean'). 7th variate = 84 - (5 + 13 + 9 + 17 + 14 + 10) = 84 - 68 = 16.\n\nTrick: Variance of first n natural numbers = (n² - 1)/12 | Lower Quartile Q₁ = ((n + 1)/4)th sorted term | Mode = value with highest frequency.",
      "Statistical Calculation Error: \"17\" does not match the distribution parameters; applying the exact statistical formula yields 16.",
      "Statistical Calculation Error: \"18\" does not match the distribution parameters; applying the exact statistical formula yields 16."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-087",
    "subject": "Mathematics",
    "topic": "Statistics & Median",
    "question": "The median of the following distribution is:\nWeight (kg): 46 (7), 48 (5), 50 (8), 52 (12), 53 (10), 54 (2), 55 (1)",
    "options": [
      "50",
      "53",
      "52",
      "54"
    ],
    "correctAnswer": 2,
    "explanation": "Total N = 7 + 5 + 8 + 12 + 10 + 2 + 1 = 45 (odd). Median = (45 + 1)/2 = 23rd observation. Cumulative frequencies: 7, 12, 20, 32 -> 23rd observation falls at Weight = 52.\n\nTrick: Variance of first n natural numbers = (n² - 1)/12 | Lower Quartile Q₁ = ((n + 1)/4)th sorted term | Mode = value with highest frequency.",
    "optionExplanations": [
      "Statistical Calculation Error: \"50\" does not match the distribution parameters; applying the exact statistical formula yields 52.",
      "Statistical Calculation Error: \"53\" does not match the distribution parameters; applying the exact statistical formula yields 52.",
      "Correct: Total N = 7 + 5 + 8 + 12 + 10 + 2 + 1 = 45 (odd). Median = (45 + 1)/2 = 23rd observation. Cumulative frequencies: 7, 12, 20, 32 -> 23rd observation falls at Weight = 52.\n\nTrick: Variance of first n natural numbers = (n² - 1)/12 | Lower Quartile Q₁ = ((n + 1)/4)th sorted term | Mode = value with highest frequency.",
      "Statistical Calculation Error: \"54\" does not match the distribution parameters; applying the exact statistical formula yields 52."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-088",
    "subject": "Mathematics",
    "topic": "Statistics & Mode",
    "question": "The mode of the following frequency distribution is:\nMarks (out of 10): 0 (3), 2 (5), 3 (12), 4 (18), 6 (21), 7 (8), 9 (2), 10 (1)",
    "options": [
      "21",
      "8",
      "6",
      "None of these"
    ],
    "correctAnswer": 2,
    "explanation": "Mode is the value with the highest frequency. Highest frequency is 21, which corresponds to Marks = 6.\n\nTrick: Variance of first n natural numbers = (n² - 1)/12 | Lower Quartile Q₁ = ((n + 1)/4)th sorted term | Mode = value with highest frequency.",
    "optionExplanations": [
      "Statistical Calculation Error: \"21\" does not match the distribution parameters; applying the exact statistical formula yields 6.",
      "Statistical Calculation Error: \"8\" does not match the distribution parameters; applying the exact statistical formula yields 6.",
      "Correct: Mode is the value with the highest frequency. Highest frequency is 21, which corresponds to Marks = 6.\n\nTrick: Variance of first n natural numbers = (n² - 1)/12 | Lower Quartile Q₁ = ((n + 1)/4)th sorted term | Mode = value with highest frequency.",
      "Statistical Calculation Error: \"None of these\" does not match the distribution parameters; applying the exact statistical formula yields 6."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-089",
    "subject": "Mathematics",
    "topic": "Statistics & Variance",
    "question": "The variance of the first n natural numbers is:",
    "options": [
      "(n² - 1) / 12",
      "(n² - 1) / 6",
      "(n² + 1) / 6",
      "(n² + 1) / 12"
    ],
    "correctAnswer": 0,
    "explanation": "Standard statistical formula: Variance of first n natural numbers = (n² - 1) / 12.\n\nTrick: Variance of first n natural numbers = (n² - 1)/12 | Lower Quartile Q₁ = ((n + 1)/4)th sorted term | Mode = value with highest frequency.",
    "optionExplanations": [
      "Correct: Standard statistical formula: Variance of first n natural numbers = (n² - 1) / 12.\n\nTrick: Variance of first n natural numbers = (n² - 1)/12 | Lower Quartile Q₁ = ((n + 1)/4)th sorted term | Mode = value with highest frequency.",
      "Statistical Calculation Error: \"(n² - 1) / 6\" does not match the distribution parameters; applying the exact statistical formula yields (n² - 1) / 12.",
      "Statistical Calculation Error: \"(n² + 1) / 6\" does not match the distribution parameters; applying the exact statistical formula yields (n² - 1) / 12.",
      "Statistical Calculation Error: \"(n² + 1) / 12\" does not match the distribution parameters; applying the exact statistical formula yields (n² - 1) / 12."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-090",
    "subject": "Mathematics",
    "topic": "Statistics & Quartiles",
    "question": "The lower quartile (Q₁) for the data 9, 11, 15, 19, 17, 13, 7 is:",
    "options": [
      "7",
      "11",
      "9",
      "8"
    ],
    "correctAnswer": 2,
    "explanation": "Sorted data (n = 7): 7, 9, 11, 13, 15, 17, 19. Lower quartile Q₁ = ((7 + 1)/4)th = 2nd term = 9.\n\nTrick: Variance of first n natural numbers = (n² - 1)/12 | Lower Quartile Q₁ = ((n + 1)/4)th sorted term | Mode = value with highest frequency.",
    "optionExplanations": [
      "Statistical Calculation Error: \"7\" does not match the distribution parameters; applying the exact statistical formula yields 9.",
      "Statistical Calculation Error: \"11\" does not match the distribution parameters; applying the exact statistical formula yields 9.",
      "Correct: Sorted data (n = 7): 7, 9, 11, 13, 15, 17, 19. Lower quartile Q₁ = ((7 + 1)/4)th = 2nd term = 9.\n\nTrick: Variance of first n natural numbers = (n² - 1)/12 | Lower Quartile Q₁ = ((n + 1)/4)th sorted term | Mode = value with highest frequency.",
      "Statistical Calculation Error: \"8\" does not match the distribution parameters; applying the exact statistical formula yields 9."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-091",
    "subject": "Mathematics",
    "topic": "Series & Fractions",
    "question": "1/(1·4) + 1/(4·7) + 1/(7·10) + 1/(10·13) + 1/(13·16) = ?",
    "options": [
      "1/3",
      "5/16",
      "3/8",
      "41/7280"
    ],
    "correctAnswer": 1,
    "explanation": "Telescoping sum: (1/3)[1 - 1/16] = (1/3)(15/16) = 5/16.\n\nTrick: Apply standard algebraic/ratio shortcuts or verify quickly via option back-substitution.",
    "optionExplanations": [
      "Calculation Mismatch: \"1/3\" is not obtained from the given numerical relations; solving step-by-step produces 5/16.",
      "Correct: Telescoping sum: (1/3)[1 - 1/16] = (1/3)(15/16) = 5/16.\n\nTrick: Apply standard algebraic/ratio shortcuts or verify quickly via option back-substitution.",
      "Calculation Mismatch: \"3/8\" is not obtained from the given numerical relations; solving step-by-step produces 5/16.",
      "Calculation Mismatch: \"41/7280\" is not obtained from the given numerical relations; solving step-by-step produces 5/16."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-092",
    "subject": "Mathematics",
    "topic": "Number System",
    "question": "What least number of five digits is exactly divisible by 41?",
    "options": [
      "10045",
      "10004",
      "10041",
      "10025"
    ],
    "correctAnswer": 1,
    "explanation": "Smallest 5-digit number = 10000 = 41 × 243 + 37. Least 5-digit multiple = 10000 + (41 - 37) = 10004.\n\nTrick: Apply standard algebraic/ratio shortcuts or verify quickly via option back-substitution.",
    "optionExplanations": [
      "Calculation Mismatch: \"10045\" is not obtained from the given numerical relations; solving step-by-step produces 10004.",
      "Correct: Smallest 5-digit number = 10000 = 41 × 243 + 37. Least 5-digit multiple = 10000 + (41 - 37) = 10004.\n\nTrick: Apply standard algebraic/ratio shortcuts or verify quickly via option back-substitution.",
      "Calculation Mismatch: \"10041\" is not obtained from the given numerical relations; solving step-by-step produces 10004.",
      "Calculation Mismatch: \"10025\" is not obtained from the given numerical relations; solving step-by-step produces 10004."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-093",
    "subject": "Mathematics",
    "topic": "HCF & LCM of Fractions",
    "question": "HCF of 9/10, 12/25, 18/35 and 21/40 (printed 21/30) is:",
    "options": [
      "3/5",
      "252/5",
      "3/1400",
      "63/700"
    ],
    "correctAnswer": 2,
    "explanation": "HCF(9, 12, 18, 21) / LCM(10, 25, 35, 40) = 3 / 1400.\n\nTrick: Apply standard algebraic/ratio shortcuts or verify quickly via option back-substitution.",
    "optionExplanations": [
      "Calculation Mismatch: \"3/5\" is not obtained from the given numerical relations; solving step-by-step produces 3/1400.",
      "Calculation Mismatch: \"252/5\" is not obtained from the given numerical relations; solving step-by-step produces 3/1400.",
      "Correct: HCF(9, 12, 18, 21) / LCM(10, 25, 35, 40) = 3 / 1400.\n\nTrick: Apply standard algebraic/ratio shortcuts or verify quickly via option back-substitution.",
      "Calculation Mismatch: \"63/700\" is not obtained from the given numerical relations; solving step-by-step produces 3/1400."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-094",
    "subject": "Mathematics",
    "topic": "Decimals & Scientific Notation",
    "question": "0.04 × 0.0162 is equal to:",
    "options": [
      "6.48 × 10⁻³",
      "6.48 × 10⁻⁵",
      "6.48 × 10⁻⁴",
      "6.48 × 10⁻⁶"
    ],
    "correctAnswer": 2,
    "explanation": "4 × 162 = 648. With 2 + 4 = 6 decimal places: 0.000648 = 6.48 × 10⁻⁴.\n\nTrick: Apply standard algebraic/ratio shortcuts or verify quickly via option back-substitution.",
    "optionExplanations": [
      "Calculation Mismatch: \"6.48 × 10⁻³\" is not obtained from the given numerical relations; solving step-by-step produces 6.48 × 10⁻⁴.",
      "Calculation Mismatch: \"6.48 × 10⁻⁵\" is not obtained from the given numerical relations; solving step-by-step produces 6.48 × 10⁻⁴.",
      "Correct: 4 × 162 = 648. With 2 + 4 = 6 decimal places: 0.000648 = 6.48 × 10⁻⁴.\n\nTrick: Apply standard algebraic/ratio shortcuts or verify quickly via option back-substitution.",
      "Calculation Mismatch: \"6.48 × 10⁻⁶\" is not obtained from the given numerical relations; solving step-by-step produces 6.48 × 10⁻⁴."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-095",
    "subject": "Mathematics",
    "topic": "Algebraic Identities",
    "question": "[(489 + 375)² - (489 - 375)²] / (489 × 375) = ?",
    "options": [
      "144",
      "864",
      "2",
      "4"
    ],
    "correctAnswer": 3,
    "explanation": "Using (a + b)² - (a - b)² = 4ab: 4ab / ab = 4.\n\nTrick: Apply standard algebraic/ratio shortcuts or verify quickly via option back-substitution.",
    "optionExplanations": [
      "Algebraic Mismatch: Substituting \"144\" does not satisfy the given equation/identity; simplifying the coefficients gives 4.",
      "Algebraic Mismatch: Substituting \"864\" does not satisfy the given equation/identity; simplifying the coefficients gives 4.",
      "Algebraic Mismatch: Substituting \"2\" does not satisfy the given equation/identity; simplifying the coefficients gives 4.",
      "Correct: Using (a + b)² - (a - b)² = 4ab: 4ab / ab = 4.\n\nTrick: Apply standard algebraic/ratio shortcuts or verify quickly via option back-substitution."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-096",
    "subject": "Mathematics",
    "topic": "Recurring Decimals",
    "question": "0.63̄ + 0.37̄ + 0.80̄ = ?\n[Note: Marked 'Not Valued' in OPSC Official Key]",
    "options": [
      "1.79̄",
      "1.80",
      "1.80̄",
      "1.81"
    ],
    "correctAnswer": 3,
    "explanation": "[OPSC Official Key: Not Valued / Prorated] 63/99 + 37/99 + 80/99 = 180/99 = 1 + 81/99 = 1.81̄ (bar over 81 was omitted in option D, hence OPSC marked it Not Valued).\n\nTrick: Apply standard algebraic/ratio shortcuts or verify quickly via option back-substitution.",
    "optionExplanations": [
      "Calculation Mismatch: \"1.79̄\" is not obtained from the given numerical relations; solving step-by-step produces 1.81.",
      "Calculation Mismatch: \"1.80\" is not obtained from the given numerical relations; solving step-by-step produces 1.81.",
      "Calculation Mismatch: \"1.80̄\" is not obtained from the given numerical relations; solving step-by-step produces 1.81.",
      "Correct: [OPSC Official Key: Not Valued / Prorated] 63/99 + 37/99 + 80/99 = 180/99 = 1 + 81/99 = 1.81̄ (bar over 81 was omitted in option D, hence OPSC marked it Not Valued).\n\nTrick: Apply standard algebraic/ratio shortcuts or verify quickly via option back-substitution."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-097",
    "subject": "Mathematics",
    "topic": "Percentage & Ratio",
    "question": "Two numbers are respectively 20% and 50% more than a third number. These two numbers are in the ratio:",
    "options": [
      "2 : 5",
      "4 : 5",
      "6 : 7",
      "3 : 5"
    ],
    "correctAnswer": 1,
    "explanation": "Let third number = 100. First = 120, Second = 150. Ratio = 120 : 150 = 4 : 5.\n\nTrick: Apply standard algebraic/ratio shortcuts or verify quickly via option back-substitution.",
    "optionExplanations": [
      "Calculation Mismatch: \"2 : 5\" is not obtained from the given numerical relations; solving step-by-step produces 4 : 5.",
      "Correct: Let third number = 100. First = 120, Second = 150. Ratio = 120 : 150 = 4 : 5.\n\nTrick: Apply standard algebraic/ratio shortcuts or verify quickly via option back-substitution.",
      "Calculation Mismatch: \"6 : 7\" is not obtained from the given numerical relations; solving step-by-step produces 4 : 5.",
      "Calculation Mismatch: \"3 : 5\" is not obtained from the given numerical relations; solving step-by-step produces 4 : 5."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-098",
    "subject": "Mathematics",
    "topic": "Percentage",
    "question": "A fruit seller had some apples. He sells 40% and still has 420 apples. Originally he had:",
    "options": [
      "588 apples",
      "600 apples",
      "672 apples",
      "700 apples"
    ],
    "correctAnswer": 3,
    "explanation": "60% of original = 420 => Original = (420 × 100) / 60 = 700 apples.\n\nTrick: Apply standard algebraic/ratio shortcuts or verify quickly via option back-substitution.",
    "optionExplanations": [
      "Calculation Mismatch: \"588 apples\" is not obtained from the given numerical relations; solving step-by-step produces 700 apples.",
      "Calculation Mismatch: \"600 apples\" is not obtained from the given numerical relations; solving step-by-step produces 700 apples.",
      "Calculation Mismatch: \"672 apples\" is not obtained from the given numerical relations; solving step-by-step produces 700 apples.",
      "Correct: 60% of original = 420 => Original = (420 × 100) / 60 = 700 apples.\n\nTrick: Apply standard algebraic/ratio shortcuts or verify quickly via option back-substitution."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-099",
    "subject": "Mathematics",
    "topic": "Profit & Loss",
    "question": "100 oranges are bought at the rate of Rs. 350 and sold at the rate of Rs. 48 per dozen. The percentage of profit or loss is:",
    "options": [
      "14 2/7% gain",
      "15% gain",
      "14 2/7% loss",
      "15% loss"
    ],
    "correctAnswer": 0,
    "explanation": "CP of 1 orange = Rs. 3.50; SP of 1 orange = 48/12 = Rs. 4.00. Gain% = (0.50 / 3.50) × 100 = 100/7 = 14 2/7% gain.\n\nTrick: Apply standard algebraic/ratio shortcuts or verify quickly via option back-substitution.",
    "optionExplanations": [
      "Correct: CP of 1 orange = Rs. 3.50; SP of 1 orange = 48/12 = Rs. 4.00. Gain% = (0.50 / 3.50) × 100 = 100/7 = 14 2/7% gain.\n\nTrick: Apply standard algebraic/ratio shortcuts or verify quickly via option back-substitution.",
      "Calculation Mismatch: \"15% gain\" is not obtained from the given numerical relations; solving step-by-step produces 14 2/7% gain.",
      "Calculation Mismatch: \"14 2/7% loss\" is not obtained from the given numerical relations; solving step-by-step produces 14 2/7% gain.",
      "Calculation Mismatch: \"15% loss\" is not obtained from the given numerical relations; solving step-by-step produces 14 2/7% gain."
    ]
  },
  {
    "id": "opsc-aso-2019-p2-math-100",
    "subject": "Mathematics",
    "topic": "Compound Interest",
    "question": "The difference between the simple and compound interest on Rs. 4,000 for 2 years at 10% per annum is:",
    "options": [
      "Rs. 20",
      "Rs. 30",
      "Rs. 40",
      "Rs. 60"
    ],
    "correctAnswer": 2,
    "explanation": "CI - SI for 2 years = P(R/100)² = 4000 × (10/100)² = 4000 / 100 = Rs. 40.\n\nTrick: Difference between CI and SI for 2 years = P × (R / 100)².",
    "optionExplanations": [
      "Calculation Mismatch: \"Rs. 20\" is not obtained from the given numerical relations; solving step-by-step produces Rs. 40.",
      "Calculation Mismatch: \"Rs. 30\" is not obtained from the given numerical relations; solving step-by-step produces Rs. 40.",
      "Correct: CI - SI for 2 years = P(R/100)² = 4000 × (10/100)² = 4000 / 100 = Rs. 40.\n\nTrick: Difference between CI and SI for 2 years = P × (R / 100)².",
      "Calculation Mismatch: \"Rs. 60\" is not obtained from the given numerical relations; solving step-by-step produces Rs. 40."
    ]
  }
];
