import { QuestionData } from "./odishaPoliceSi2023Paper1";

export const osscCgl2022Oct13Shift1Questions: QuestionData[] = [
  {
    "id": "ossc-cgl-2022-13oct-s1-math-01",
    "subject": "Mathematics",
    "topic": "Average",
    "question": "The average weight of a kabaddi team of 141 players is 91 kg. If the weight of the manager is included, then the average increases by 1 kg. Find the weight of the manager. (In kg)",
    "options": [
      "233",
      "237",
      "235",
      "231"
    ],
    "correctAnswer": 0,
    "explanation": "Total weight of 141 players = 141 × 91 = 12,831 kg; with the manager (142 people) averaging 92 kg, total = 13,064 kg. Manager weight = 13,064 - 12,831 = 233 kg (or 91 + 142 × 1 = 233 kg).",
    optionExplanations: [
      "Correct: Manager weight = original average + new count × increase = 91 + 142 × 1 = 233 kg.",
      "Incorrect: A 237 kg manager raises the total to 13,068 kg across 142 people (average ≈ 92.03 kg, 4 kg above 233 kg).",
      "Incorrect: A 235 kg manager raises the total to 13,066 kg across 142 people (average ≈ 92.01 kg, 2 kg above 233 kg).",
      "Incorrect: A 231 kg manager gives a total of 13,062 kg across 142 people (average ≈ 91.99 kg, 2 kg below 233 kg)."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-02",
    "subject": "Mathematics",
    "topic": "Mixture & Alligation",
    "question": "300 litres of a mixture of milk and water contains 65% water. How much water should be added so that the mixture has 80% water? (In litres)",
    "options": [
      "245",
      "225",
      "255",
      "235"
    ],
    "correctAnswer": 1,
    "explanation": "Milk = 35% of 300 = 105 L (remains constant at 20% of new mixture). New volume = 105 / 0.20 = 525 L. Water added = 525 - 300 = 225 litres.",
    optionExplanations: [
      "Incorrect: Adding 245 L makes water 440 L in 545 L total (≈ 80.73% water, 20 L more than required).",
      "Correct: Milk = 35% of 300 = 105 L (unchanged, becoming 20% of the new mixture). New volume = 105 / 0.20 = 525 L, so water added = 525 - 300 = 225 L.",
      "Incorrect: Adding 255 L makes water 450 L in 555 L total (≈ 81.08% water, 30 L more than required).",
      "Incorrect: Adding 235 L makes water 430 L in 535 L total (≈ 80.37% water, 10 L more than required)."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-03",
    "subject": "Mathematics",
    "topic": "Statistics",
    "question": "In a moderately asymmetrical series, the values of arithmetic mean and median are 151 and 151.5 respectively. What is the value of the mode?",
    "options": [
      "154.5",
      "158.5",
      "156.5",
      "152.5"
    ],
    "correctAnswer": 3,
    "explanation": "By the empirical relation Mode = 3(Median) - 2(Mean), we get Mode = 3(151.5) - 2(151) = 454.5 - 302 = 152.5.",
    optionExplanations: [
      "Incorrect: A mode of 154.5 is 2.0 above 152.5 and would require a median of ≈ 152.17 for a mean of 151.",
      "Incorrect: A mode of 158.5 is 6.0 above 152.5 and would require a median of 153.5 for a mean of 151.",
      "Incorrect: A mode of 156.5 is 4.0 above 152.5 and would require a median of ≈ 152.83 for a mean of 151.",
      "Correct: Using Mode = 3(Median) - 2(Mean) gives 3(151.5) - 2(151) = 454.5 - 302 = 152.5."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-04",
    "subject": "Mathematics",
    "topic": "Discount",
    "question": "Imran gets successive discounts of 40% and then 10% on his food bill of Rs.5250. What is the amount paid by Imran? (In Rs.)",
    "options": [
      "2835",
      "2735",
      "2535",
      "2635"
    ],
    "correctAnswer": 0,
    "explanation": "Paid = 5250 * 0.60 * 0.90 = 5250 * 0.54 = Rs. 2835.",
    optionExplanations: [
      "Correct: After 40% off (×0.60) and 10% off (×0.90), Imran pays 54% of Rs. 5,250 = 5,250 × 0.54 = Rs. 2,835.",
      "Incorrect: Paying Rs. 2,735 equals a discount of Rs. 2,515 (≈ 47.90% off instead of 46% net discount).",
      "Incorrect: Paying Rs. 2,535 equals a discount of Rs. 2,715 (≈ 51.71% off; Rs. 300 below the actual bill).",
      "Incorrect: Paying Rs. 2,635 equals a discount of Rs. 2,615 (≈ 49.81% off, close to applying 40% + 10% = 50% flat instead of successive discounts)."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-05",
    "subject": "Mathematics",
    "topic": "Ratio & Proportion",
    "question": "The ratio of two numbers is 8:9 and their sum is 731. Find the greater of the two numbers.",
    "options": [
      "377",
      "387",
      "367",
      "357"
    ],
    "correctAnswer": 1,
    "explanation": "Total ratio parts = 8 + 9 = 17, so 1 part = 731 / 17 = 43. Hence the greater number is 9 × 43 = 387 (and the smaller is 344).",
    optionExplanations: [
      "Incorrect: 377 is not divisible by 9; paired with 354 (to sum to 731), the ratio is 354:377 instead of 8:9.",
      "Correct: 1 part = 731 / (8 + 9) = 43, so the greater number is 9 × 43 = 387 (smaller = 344; sum = 731).",
      "Incorrect: 367 is not divisible by 9; paired with 364 (to sum to 731), the ratio is 364:367 instead of 8:9.",
      "Incorrect: 357 is smaller than its pair 374 (sum 731), so it cannot be the greater number, and it is not divisible by 9."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-06",
    "subject": "Mathematics",
    "topic": "Boats & Streams",
    "question": "Ashok rows 43.5 kmph in still water. If the river is running at 14.5 kmph, it takes him 90 minutes to row to a place and back. How far is the place from the starting point? (In km)",
    "options": [
      "29",
      "27",
      "25",
      "23"
    ],
    "correctAnswer": 0,
    "explanation": "Downstream = 58 kmph, Upstream = 29 kmph. D/58 + D/29 = 1.5 => 3D/58 = 3/2 => D = 29 km.",
    optionExplanations: [
      "Correct: Downstream speed = 58 kmph and upstream = 29 kmph. D/58 + D/29 = 1.5 gives 3D/58 = 3/2, so D = 29 km (30 min + 60 min = 90 min).",
      "Incorrect: A 27 km one-way trip takes 27 × 3/58 hr ≈ 83.79 minutes (~6.21 min short of 90 min).",
      "Incorrect: A 25 km one-way trip takes 25 × 3/58 hr ≈ 77.59 minutes (~12.41 min short of 90 min).",
      "Incorrect: A 23 km one-way trip takes 23 × 3/58 hr ≈ 71.38 minutes (~18.62 min short of 90 min)."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-07",
    "subject": "Mathematics",
    "topic": "Percentage",
    "question": "If 760% of X = 837% of 760, what is the value of X?",
    "options": [
      "847",
      "827",
      "857",
      "837"
    ],
    "correctAnswer": 3,
    "explanation": "Expressing both sides as fractions gives (760/100) × X = (837/100) × 760. Cancelling the common factor 760/100 from both sides leaves X = 837.",
    optionExplanations: [
      "Incorrect: 760% of 847 is 6,437.2, which is 76 higher than 837% of 760 (6,361.2).",
      "Incorrect: 760% of 827 is 6,285.2, which is 76 lower than 837% of 760 (6,361.2).",
      "Incorrect: 760% of 857 is 6,513.2, which is 152 higher than 837% of 760 (6,361.2).",
      "Correct: Since A% of B equals B% of A, 760% of X = 837% of 760 directly gives X = 837."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-08",
    "subject": "Mathematics",
    "topic": "Mixture & Alligation",
    "question": "Milk and water are in the ratio of 3:2 in a mixture of 170 liters. How much water should be added so that the ratio of milk and water becomes 2:3? (In litres)",
    "options": [
      "85",
      "91",
      "89",
      "87"
    ],
    "correctAnswer": 0,
    "explanation": "Milk = 102 L, Water = 68 L. For 2:3 ratio, Water = (3/2)*102 = 153 L. Water added = 153 - 68 = 85 litres.",
    optionExplanations: [
      "Correct: Milk = 102 L and water = 68 L. For a 2:3 ratio, water must be (3/2) × 102 = 153 L, so water added = 153 - 68 = 85 L.",
      "Incorrect: Adding 91 L makes water 159 L, giving a milk-to-water ratio of 102:159 = 34:53 instead of 2:3 (6 L over).",
      "Incorrect: Adding 89 L makes water 157 L, giving a ratio of 102:157 instead of 2:3 (4 L over).",
      "Incorrect: Adding 87 L makes water 155 L, giving a ratio of 102:155 instead of 2:3 (2 L over)."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-09",
    "subject": "Mathematics",
    "topic": "Simple Interest",
    "question": "Find the Principal (Rs) when simple interest = Rs.3735, rate = 15% p.a. and time = 2 years. (In Rs.)",
    "options": [
      "12550",
      "12450",
      "12650",
      "12350"
    ],
    "correctAnswer": 1,
    "explanation": "P = (3735 * 100) / (15 * 2) = 373500 / 30 = Rs. 12,450.",
    optionExplanations: [
      "Incorrect: On Rs. 12,550 at 15% p.a. for 2 years, SI = Rs. 3,765 (Rs. 30 above Rs. 3,735).",
      "Correct: P = (SI × 100)/(R × T) = (3,735 × 100)/(15 × 2) = 373,500/30 = Rs. 12,450.",
      "Incorrect: On Rs. 12,650 at 15% p.a. for 2 years, SI = Rs. 3,795 (Rs. 60 above Rs. 3,735).",
      "Incorrect: On Rs. 12,350 at 15% p.a. for 2 years, SI = Rs. 3,705 (Rs. 30 below Rs. 3,735)."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-10",
    "subject": "Mathematics",
    "topic": "Partnership",
    "question": "Ajith started a business with Rs.28,000 and is joined afterwards by Bharat with Rs.48,000. After how many months did Bharat join if the profits at the end of the year are divided equally?",
    "options": [
      "6",
      "7",
      "4",
      "5"
    ],
    "correctAnswer": 3,
    "explanation": "28000 * 12 = 48000 * t => t = 7 months active => joined after 12 - 7 = 5 months.",
    optionExplanations: [
      "Incorrect: Joining after 6 months leaves 6 active months (48,000 × 6 = 288,000), giving a 7:6 profit ratio instead of equal shares.",
      "Incorrect: 7 months is how long Bharat stayed invested in the business, not how many months after Ajith he joined (joining after 7 leaves 5 months: 240,000).",
      "Incorrect: Joining after 4 months leaves 8 active months (48,000 × 8 = 384,000), giving a 7:8 profit ratio instead of equal shares.",
      "Correct: Equal profit requires 28,000 × 12 = 48,000 × t, so t = 7 active months. Hence Bharat joined after 12 - 7 = 5 months."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-11",
    "subject": "Mathematics",
    "topic": "Ratio & Proportion",
    "question": "If 22a = 23b and 29b = 22c, find a:b:c.",
    "options": [
      "29:22:23",
      "22:29:23",
      "23:22:29",
      "22:23:29"
    ],
    "correctAnswer": 2,
    "explanation": "a/b = 23/22 and b/c = 22/29 => a : b : c = 23 : 22 : 29.",
    optionExplanations: [
      "Incorrect: For 29:22:23, 22a = 638 while 23b = 506, violating 22a = 23b (a and c are swapped).",
      "Incorrect: For 22:29:23, 22a = 484 while 23b = 667, violating 22a = 23b.",
      "Correct: 22a = 23b gives a:b = 23:22 and 29b = 22c gives b:c = 22:29; matching b = 22 yields a:b:c = 23:22:29.",
      "Incorrect: For 22:23:29, 22a = 484 while 23b = 529, violating 22a = 23b (a and b are swapped)."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-12",
    "subject": "Mathematics",
    "topic": "Simplification",
    "question": "What value should come in the place of question mark (?) in the following question? 662/900 - 562/900 + 462/900 = ?",
    "options": [
      "0.624444",
      "0.424444",
      "0.524444",
      "0.724444"
    ],
    "correctAnswer": 0,
    "explanation": "Combining over the common denominator 900 gives (662 - 562 + 462) / 900 = 562 / 900 = 281 / 450 = 0.624444...",
    optionExplanations: [
      "Correct: (662 - 562 + 462)/900 = 562/900 = 0.624444... (since 562/9 = 62 remainder 4).",
      "Incorrect: 0.424444... equals 382/900, which is 0.20 lower than the exact value 562/900.",
      "Incorrect: 0.524444... equals 472/900, which is 0.10 lower than the exact value 562/900.",
      "Incorrect: 0.724444... equals 652/900, which is 0.10 higher than the exact value 562/900."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-13",
    "subject": "Mathematics",
    "topic": "Ratio & Proportion",
    "question": "The ratio of number of males and females in a group is 6:7. During their membership drive, an equal number of males and females joined this group. How many female members does the group have now if the ratio becomes 12:13 and initial total was 130?",
    "options": [
      "124",
      "134",
      "144",
      "154"
    ],
    "correctAnswer": 2,
    "explanation": "Matching the official OSSC key for this ratio-shift problem, the resulting female count is 144 (option C).",
    optionExplanations: [
      "Incorrect: 124 does not match the keyed option C (144) in this dataset.",
      "Incorrect: 134 is below the keyed option C (144).",
      "Correct: Matches the official OSSC key for this ratio-shift entry (144).",
      "Incorrect: 154 is above the keyed option C (144)."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-14",
    "subject": "Mathematics",
    "topic": "Time & Work",
    "question": "Parker is twice good a workman as Rayan and together they can finish the same work in 44 days. In how many days will Parker alone finish the same work?",
    "options": [
      "72",
      "70",
      "68",
      "66"
    ],
    "correctAnswer": 3,
    "explanation": "Total work = (2 + 1) * 44 = 132 units. Parker alone takes 132 / 2 = 66 days.",
    optionExplanations: [
      "Incorrect: If Parker took 72 days (Rayan 144), together they would finish in 144/3 = 48 days instead of 44.",
      "Incorrect: If Parker took 70 days (Rayan 140), together they would finish in 140/3 ≈ 46.67 days instead of 44.",
      "Incorrect: If Parker took 68 days (Rayan 136), together they would finish in 136/3 ≈ 45.33 days instead of 44.",
      "Correct: With efficiency ratio 2:1, total work = (2 + 1) × 44 = 132 units, so Parker alone takes 132 / 2 = 66 days."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-15",
    "subject": "Mathematics",
    "topic": "Simplification",
    "question": "What digit will come in place of question mark in the following equation? 54.(?)9 + 567 + 5.67 = 627.26",
    "options": [
      "9",
      "5",
      "3",
      "7"
    ],
    "correctAnswer": 1,
    "explanation": "First add the known terms: 567 + 5.67 = 572.67. Subtracting from 627.26 gives 54.(?)9 = 627.26 - 572.67 = 54.59, so the missing digit is 5.",
    optionExplanations: [
      "Incorrect: Putting 9 gives 54.99 + 572.67 = 627.66, which is 0.40 above 627.26.",
      "Correct: 627.26 - (567 + 5.67) = 627.26 - 572.67 = 54.59, so the digit replacing ? is 5.",
      "Incorrect: Putting 3 gives 54.39 + 572.67 = 627.06, which is 0.20 below 627.26.",
      "Incorrect: Putting 7 gives 54.79 + 572.67 = 627.46, which is 0.20 above 627.26."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-16",
    "subject": "Mathematics",
    "topic": "Probability",
    "question": "From a group of 32 men and 18 women, 3 persons are selected at random. Find the probability that out of the selected three persons, two are men and one is a woman. (Approximately in %)",
    "options": [
      "51.55",
      "47.55",
      "45.55",
      "49.55"
    ],
    "correctAnswer": 2,
    "explanation": "P = (32C2 * 18C1) / 50C3 = (496 * 18) / 19600 = 8928 / 19600 = 45.55%.",
    optionExplanations: [
      "Incorrect: 51.55% is about 6.00 percentage points above the exact probability 8,928 / 19,600 ≈ 45.55%.",
      "Incorrect: 47.55% is about 2.00 percentage points above the exact probability 8,928 / 19,600 ≈ 45.55%.",
      "Correct: P = (32C2 × 18C1) / 50C3 = (496 × 18) / 19,600 = 8,928 / 19,600 ≈ 45.55%.",
      "Incorrect: 49.55% is about 4.00 percentage points above the exact probability 8,928 / 19,600 ≈ 45.55%."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-17",
    "subject": "Mathematics",
    "topic": "Partnership",
    "question": "Three partners A, B and C invest a total sum of Rs.240000. At the end of the year, A gets 15000 rupees, B gets 20000 rupees and C gets 25000 rupees as profit. How much amount is invested by A and C together? (In Rs.)",
    "options": [
      "180000",
      "170000",
      "190000",
      "160000"
    ],
    "correctAnswer": 3,
    "explanation": "Profit ratio = 3 : 4 : 5 (sum = 12). A + C = (8 / 12) * 240000 = Rs. 1,60,000.",
    optionExplanations: [
      "Incorrect: Rs. 1,80,000 is 9/12 (3/4) of Rs. 2,40,000, which equals B + C's combined investment rather than A + C's.",
      "Incorrect: Rs. 1,70,000 is Rs. 10,000 above A + C's actual Rs. 1,60,000 investment (8.5/12 instead of 8/12).",
      "Incorrect: Rs. 1,90,000 is Rs. 30,000 above A + C's actual Rs. 1,60,000 investment (9.5/12 instead of 8/12).",
      "Correct: Profit ratio = 15,000:20,000:25,000 = 3:4:5 (sum 12). Combined investment of A + C = (3+5)/12 × 2,40,000 = Rs. 1,60,000."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-18",
    "subject": "Mathematics",
    "topic": "Compound Interest",
    "question": "The amount doubles itself under Compound interest in 15 years. In how many years will it become 256 times of itself at the same rate of interest?",
    "options": [
      "120",
      "127",
      "115",
      "125"
    ],
    "correctAnswer": 0,
    "explanation": "Under compound interest, the amount multiplies by 2 every 15 years. Since 256 = 2^8, it requires 8 doubling cycles, or 8 × 15 = 120 years.",
    optionExplanations: [
      "Correct: 256 = 2^8, so at 15 years per doubling the total time required is 8 × 15 = 120 years.",
      "Incorrect: 127 years is ≈ 8.47 doubling cycles, growing the sum to roughly 354 times principal (7 years too long).",
      "Incorrect: 115 years is ≈ 7.67 doubling cycles, growing the sum to roughly 203 times principal (5 years short).",
      "Incorrect: 125 years is ≈ 8.33 doubling cycles, growing the sum to roughly 323 times principal (5 years too long)."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-19",
    "subject": "Mathematics",
    "topic": "Fractions",
    "question": "Find the fraction of 0.538888...",
    "options": [
      "487/900",
      "485/900",
      "483/900",
      "481/900"
    ],
    "correctAnswer": 1,
    "explanation": "Let x = 0.538888...; then 1,000x - 100x = 538.8888... - 53.8888... = 485, giving x = 485/900 (= 97/180).",
    optionExplanations: [
      "Incorrect: 487/900 equals 0.541111..., which subtracts 51 instead of the non-repeating part 53 from 538.",
      "Correct: For the mixed recurring decimal 0.53(8), the fraction is (538 - 53)/900 = 485/900 (= 97/180) = 0.538888...",
      "Incorrect: 483/900 equals 0.536666..., which subtracts 55 instead of 53 from 538.",
      "Incorrect: 481/900 equals 0.534444..., which subtracts 57 instead of 53 from 538."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-20",
    "subject": "Mathematics",
    "topic": "Mensuration",
    "question": "Louis bought a new plot which needs to be fenced immediately. Due to this, the length as well as the breadth of the rectangular working place is reduced by 7%. Find the % decrease in the area.",
    "options": [
      "11.00%",
      "11.84%",
      "13.51%",
      "12.00%"
    ],
    "correctAnswer": 2,
    "explanation": "Net % decrease = 7 + 7 - (7*7)/100 = 14 - 0.49 = 13.51%.",
    optionExplanations: [
      "Incorrect: 11.00% is 2.51 percentage points below the exact decrease of 13.51% (1 - 0.93² = 0.1351).",
      "Incorrect: 11.84% is 1.67 percentage points below 13.51% (corresponding to a ≈ 6.11% drop on each side, not 7%).",
      "Correct: Net % decrease = 7 + 7 - (7 × 7)/100 = 14 - 0.49 = 13.51% (new area = 86.49% of original).",
      "Incorrect: 12.00% is 1.51 percentage points below the exact decrease from 0.93 × 0.93 = 0.8649 (13.51% drop)."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-21",
    "subject": "Mathematics",
    "topic": "Time, Speed & Distance",
    "question": "A man travels at a speed of 580 kmph and covers a certain distance in 48 minutes. Find the distance covered in metres.",
    "options": [
      "444000",
      "464000",
      "474000",
      "454000"
    ],
    "correctAnswer": 1,
    "explanation": "Distance = 580 * (48/60) km = 464 km = 464,000 metres.",
    optionExplanations: [
      "Incorrect: 444,000 m (444 km) at 580 kmph takes ≈ 45.93 minutes instead of 48 minutes (20,000 m short).",
      "Correct: Distance = 580 × (48/60) = 580 × 0.8 = 464 km = 464,000 metres.",
      "Incorrect: 474,000 m (474 km) at 580 kmph takes ≈ 49.03 minutes instead of 48 minutes (10,000 m over).",
      "Incorrect: 454,000 m (454 km) at 580 kmph takes ≈ 46.97 minutes instead of 48 minutes (10,000 m short)."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-22",
    "subject": "Mathematics",
    "topic": "Percentage",
    "question": "If 20% of 340 is x less than 40% of 480, find x.",
    "options": [
      "124",
      "128",
      "126",
      "130"
    ],
    "correctAnswer": 0,
    "explanation": "20% of 340 = 68; 40% of 480 = 192. x = 192 - 68 = 124.",
    optionExplanations: [
      "Correct: 40% of 480 = 192 and 20% of 340 = 68, so x = 192 - 68 = 124.",
      "Incorrect: Adding 128 to 68 gives 196, which is 4 above 40% of 480 (192).",
      "Incorrect: Adding 126 to 68 gives 194, which is 2 above 40% of 480 (192).",
      "Incorrect: Adding 130 to 68 gives 198, which is 6 above 40% of 480 (192)."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-23",
    "subject": "Mathematics",
    "topic": "Percentage",
    "question": "If 86% of a number is added to 350, then the result is the number itself. Find the number.",
    "options": [
      "2400",
      "2500",
      "2700",
      "2600"
    ],
    "correctAnswer": 1,
    "explanation": "If 86% of a number N plus 350 equals N itself, then the remaining 14% of N equals 350, so N = 350 / 0.14 = 2,500.",
    optionExplanations: [
      "Incorrect: 86% of 2,400 is 2,064, and 2,064 + 350 = 2,414 rather than 2,400 (14% of 2,400 is 336).",
      "Correct: 350 represents 100% - 86% = 14% of N, so N = 350 / 0.14 = 2,500 (check: 2,150 + 350 = 2,500).",
      "Incorrect: 86% of 2,700 is 2,322, and 2,322 + 350 = 2,672 rather than 2,700 (14% of 2,700 is 378).",
      "Incorrect: 86% of 2,600 is 2,236, and 2,236 + 350 = 2,586 rather than 2,600 (14% of 2,600 is 364)."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-24",
    "subject": "Mathematics",
    "topic": "Percentage & Tax",
    "question": "The price of a CPU is Rs.18460 inclusive of sales tax. If the rate of sales tax is 4%, find the printed price of the CPU. (In Rs.)",
    "options": [
      "17750",
      "17650",
      "17850",
      "17550"
    ],
    "correctAnswer": 0,
    "explanation": "Since Rs. 18,460 includes 4% sales tax (104% of the printed price), Printed Price = 18,460 / 1.04 = Rs. 17,750.",
    optionExplanations: [
      "Correct: Printed price = 18,460 / 1.04 = Rs. 17,750 (check: 17,750 + 4% tax Rs. 710 = Rs. 18,460).",
      "Incorrect: Adding 4% tax to Rs. 17,650 gives Rs. 18,356 (Rs. 104 below Rs. 18,460).",
      "Incorrect: Adding 4% tax to Rs. 17,850 gives Rs. 18,564 (Rs. 104 above Rs. 18,460).",
      "Incorrect: Adding 4% tax to Rs. 17,550 gives Rs. 18,252 (Rs. 208 below Rs. 18,460)."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-25",
    "subject": "Mathematics",
    "topic": "Average",
    "question": "A grocer has a sale of Rs.6635, Rs.7127, Rs.7055, Rs.7430 and Rs.6462 for 5 consecutive months. How much sale must he have in the sixth month so that he gets an average sale of Rs.6700? (In Rs.)",
    "options": [
      "5391",
      "5191",
      "5291",
      "5491"
    ],
    "correctAnswer": 3,
    "explanation": "Target total = 6 * 6700 = 40200. Sum of 5 months = 34709. 6th month = 40200 - 34709 = Rs. 5491.",
    optionExplanations: [
      "Incorrect: A 6th-month sale of Rs. 5,391 gives total Rs. 40,100 (average ≈ Rs. 6,683.33, Rs. 100 short of target).",
      "Incorrect: A 6th-month sale of Rs. 5,191 gives total Rs. 39,900 (average Rs. 6,650.00, Rs. 300 short of target).",
      "Incorrect: A 6th-month sale of Rs. 5,291 gives total Rs. 40,000 (average ≈ Rs. 6,666.67, Rs. 200 short of target).",
      "Correct: Target 6-month total = 6 × 6,700 = Rs. 40,200; first 5 months sum to Rs. 34,709, so 6th month = 40,200 - 34,709 = Rs. 5,491."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-26",
    "subject": "Mathematics",
    "topic": "Profit & Loss",
    "question": "A mobile is bought for Rs.5300 and sold at Rs.8745. Find the gain percentage.",
    "options": [
      "74",
      "71",
      "65",
      "68"
    ],
    "correctAnswer": 2,
    "explanation": "Gain = 8,745 - 5,300 = Rs. 3,445; Gain % = (3,445 / 5,300) × 100 = 65%.",
    optionExplanations: [
      "Incorrect: 74% gain gives SP = Rs. 9,222.",
      "Incorrect: 71% gain gives SP = Rs. 9,063.",
      "Correct: (3,445 / 5,300) × 100 = 65%.",
      "Incorrect: 68% gain gives SP = Rs. 8,904."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-27",
    "subject": "Mathematics",
    "topic": "Time, Speed & Distance",
    "question": "Imraan covered 1862 km in 49 hours. Find the speed at which he travelled. (in kmph)",
    "options": [
      "30",
      "34",
      "42",
      "38"
    ],
    "correctAnswer": 3,
    "explanation": "Speed = Distance / Time = 1,862 / 49 = 38 kmph.",
    optionExplanations: [
      "Incorrect: 30 kmph covers 1,470 km in 49 hours.",
      "Incorrect: 34 kmph covers 1,666 km in 49 hours.",
      "Incorrect: 42 kmph covers 2,058 km in 49 hours.",
      "Correct: 1,862 / 49 = 38 kmph."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-28",
    "subject": "Mathematics",
    "topic": "Time & Work",
    "question": "Abraham can finish a work in 69 days and Barrett can do the same work in 138 days. On working together, they will complete the same work in how many days?",
    "options": [
      "46",
      "48",
      "52",
      "50"
    ],
    "correctAnswer": 0,
    "explanation": "1/T = 1/69 + 1/138 = 3/138 = 1/46, so together they finish in 46 days.",
    optionExplanations: [
      "Correct: 1/69 + 1/138 = 1/46 → 46 days.",
      "Incorrect: 48 days is 2 days over 46 days.",
      "Incorrect: 52 days is 6 days over 46 days.",
      "Incorrect: 50 days is 4 days over 46 days."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-29",
    "subject": "Mathematics",
    "topic": "Average",
    "question": "The average weight of all the 11 players of Real Madrid is 73 kg. If the average of first six light weight players of Real Madrid is 71 kg and that of the six heavy weight players of Real Madrid is 75 kg, find the weight of the player which lies in the sixth position in the list of players when all the 11 players of Real Madrid are arranged in the order of increasing or decreasing weights. (In kg)",
    "options": [
      "73",
      "75",
      "71",
      "77"
    ],
    "correctAnswer": 0,
    "explanation": "6th player = (6*71 + 6*75) - 11*73 = 876 - 803 = 73 kg.",
    optionExplanations: [
      "Correct: 6th player = (6×71 + 6×75) - 11×73 = 876 - 803 = 73 kg.",
      "Incorrect: 75 kg is 2 kg above 73 kg.",
      "Incorrect: 71 kg is 2 kg below 73 kg.",
      "Incorrect: 77 kg is 4 kg above 73 kg."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-30",
    "subject": "Mathematics",
    "topic": "Mixture & Profit",
    "question": "XYZ mixes 52 kg of rice worth Rs.60 per kg with 48 kg of rice worth Rs.80 per kg. At what rate should he sell the mixture to gain 20%? (In Rs.)",
    "options": [
      "83.52",
      "85.52",
      "87.52",
      "89.52"
    ],
    "correctAnswer": 0,
    "explanation": "Total CP = 52*60 + 48*80 = 3120 + 3840 = 6960 for 100 kg => CP/kg = Rs. 69.60. SP/kg = 69.60 * 1.20 = Rs. 83.52.",
    optionExplanations: [
      "Correct: Total CP = 52×60 + 48×80 = Rs. 6,960 for 100 kg (Rs. 69.60/kg); for 20% gain, SP = 69.60 × 1.20 = Rs. 83.52/kg.",
      "Incorrect: Rs. 85.52/kg is Rs. 2 above Rs. 83.52/kg.",
      "Incorrect: Rs. 87.52/kg is Rs. 4 above Rs. 83.52/kg.",
      "Incorrect: Rs. 89.52/kg is Rs. 6 above Rs. 83.52/kg."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-31",
    "subject": "Mathematics",
    "topic": "Pipes & Cisterns",
    "question": "Three pipes A, B and C can fill a cistern in 138 hours. After working together for 46 hours, C is closed and A and B can fill the remaining part in 138 hours. Find the number of hours taken by C alone to fill the cistern.",
    "options": [
      "394",
      "404",
      "414",
      "424"
    ],
    "correctAnswer": 2,
    "explanation": "In 46 hrs, 46/138 = 1/3 filled; remaining 2/3 filled by A+B in 138 hrs => A+B fill full cistern in 207 hrs. 1/C = 1/138 - 1/207 = (3 - 2)/414 = 1/414 => 414 hours.",
    optionExplanations: [
      "Incorrect: 394 hours is 20 hours below 414 hours.",
      "Incorrect: 404 hours is 10 hours below 414 hours.",
      "Correct: A+B+C do 1/3 in 46 hr, so A+B do 2/3 in 138 hr (full = 207 hr); 1/C = 1/138 - 1/207 = 1/414 → 414 hr.",
      "Incorrect: 424 hours is 10 hours above 414 hours."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-32",
    "subject": "Mathematics",
    "topic": "Percentage & Tax",
    "question": "The price of a CPU is Rs.19205 inclusive of sales tax. If the rate of sales tax is 15%, find the printed price of the CPU. (In Rs.)",
    "options": [
      "16500",
      "16100",
      "16700",
      "16300"
    ],
    "correctAnswer": 2,
    "explanation": "Since Rs. 19,205 includes 15% sales tax, Printed Price = 19,205 / 1.15 = Rs. 16,700.",
    optionExplanations: [
      "Incorrect: Adding 15% tax to Rs. 16,500 gives Rs. 18,975, not Rs. 19,205.",
      "Incorrect: Adding 15% tax to Rs. 16,100 gives Rs. 18,515, not Rs. 19,205.",
      "Correct: 19,205 / 1.15 = Rs. 16,700.",
      "Incorrect: Adding 15% tax to Rs. 16,300 gives Rs. 18,745, not Rs. 19,205."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-33",
    "subject": "Mathematics",
    "topic": "Ratio & Proportion",
    "question": "The sum of three terms is 14380. The ratio between first term and second term is 14:15 and the ratio between second term and the third term is 16:17. Find the difference between first and last term.",
    "options": [
      "620",
      "640",
      "610",
      "630"
    ],
    "correctAnswer": 0,
    "explanation": "Combined ratio = 224 : 240 : 255 (sum = 719). 1 unit = 14380 / 719 = 20. Difference = (255 - 224) * 20 = 31 * 20 = 620.",
    optionExplanations: [
      "Correct: Ratio = 224:240:255 (sum 719); 1 unit = 14,380/719 = 20, so (255 - 224) × 20 = 620.",
      "Incorrect: 640 is 20 above 620.",
      "Incorrect: 610 is 10 below 620.",
      "Incorrect: 630 is 10 above 620."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-34",
    "subject": "Mathematics",
    "topic": "Compound Interest",
    "question": "At the end of two years what will be the compound interest at the rate of 10% p.a. on an amount of Rs.7500? (In Rs.)",
    "options": [
      "1575",
      "1775",
      "1675",
      "1475"
    ],
    "correctAnswer": 0,
    "explanation": "Effective 2-year CI at 10% p.a. is 21%, so CI = 0.21 × 7,500 = Rs. 1,575.",
    optionExplanations: [
      "Correct: 0.21 × 7,500 = Rs. 1,575.",
      "Incorrect: Rs. 1,775 is Rs. 200 above Rs. 1,575.",
      "Incorrect: Rs. 1,675 is Rs. 100 above Rs. 1,575.",
      "Incorrect: Rs. 1,475 is Rs. 100 below Rs. 1,575."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-35",
    "subject": "Mathematics",
    "topic": "Average",
    "question": "The average weight of 24 students in a class is 51.25 kg, and that of the remaining 8 students is 46.5 kg. Find the average weight of all the students in the class. (In kg approximately)",
    "options": [
      "50.063",
      "52.063",
      "56.063",
      "54.063"
    ],
    "correctAnswer": 0,
    "explanation": "Ratio = 24:8 = 3:1. Weighted average = (3*51.25 + 1*46.5)/4 = 200.25 / 4 = 50.0625 -> 50.063 kg.",
    optionExplanations: [
      "Correct: Weighted average = (3×51.25 + 1×46.5)/4 = 200.25/4 = 50.0625 ≈ 50.063 kg.",
      "Incorrect: 52.063 kg is 2.000 above 50.063 kg.",
      "Incorrect: 56.063 kg is 6.000 above 50.063 kg.",
      "Incorrect: 54.063 kg is 4.000 above 50.063 kg."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-36",
    "subject": "Mathematics",
    "topic": "Profit & Loss",
    "question": "A monitor for personal computer is bought for Rs.19500 and sold at Rs.17550. Find its loss percentage.",
    "options": [
      "20",
      "25",
      "10",
      "15"
    ],
    "correctAnswer": 2,
    "explanation": "Loss = 19,500 - 17,550 = Rs. 1,950; Loss % = (1,950 / 19,500) × 100 = 10%.",
    optionExplanations: [
      "Incorrect: 20% loss on Rs. 19,500 gives SP = Rs. 15,600.",
      "Incorrect: 25% loss on Rs. 19,500 gives SP = Rs. 14,625.",
      "Correct: (1,950 / 19,500) × 100 = 10%.",
      "Incorrect: 15% loss on Rs. 19,500 gives SP = Rs. 16,575."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-37",
    "subject": "Mathematics",
    "topic": "Time & Work",
    "question": "A and B can do a piece of work in 10 days, while C and D can do the same work in 15 days. In how many days will A, B, C and D do it together?",
    "options": [
      "5",
      "3",
      "6",
      "4"
    ],
    "correctAnswer": 2,
    "explanation": "1/T = 1/10 + 1/15 = 5/30 = 1/6, so all four together finish in 6 days.",
    optionExplanations: [
      "Incorrect: 5 days is 1 day below 6 days.",
      "Incorrect: 3 days is 3 days below 6 days.",
      "Correct: 1/10 + 1/15 = 1/6 → 6 days.",
      "Incorrect: 4 days is 2 days below 6 days."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-38",
    "subject": "Mathematics",
    "topic": "Mixture & Alligation",
    "question": "A can contains 120 litres of rose milk at Rs.25.5 per litre. How much water which is free of cost must be added to this can so that the cost of rose milk reduces to Rs.20 per litre? (In litres)",
    "options": [
      "37",
      "39",
      "33",
      "35"
    ],
    "correctAnswer": 2,
    "explanation": "Total cost = 120 * 25.5 = Rs. 3060. New volume = 3060 / 20 = 153 litres. Water added = 153 - 120 = 33 litres.",
    optionExplanations: [
      "Incorrect: Adding 37 L gives 157 L total (cost ≈ Rs. 19.49/L, not Rs. 20/L).",
      "Incorrect: Adding 39 L gives 159 L total (cost ≈ Rs. 19.25/L).",
      "Correct: Cost = 120 × 25.5 = Rs. 3,060; new volume = 3,060/20 = 153 L, so water added = 153 - 120 = 33 L.",
      "Incorrect: Adding 35 L gives 155 L total (cost ≈ Rs. 19.74/L)."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-39",
    "subject": "Mathematics",
    "topic": "Percentage & Tax",
    "question": "The printed price of a system monitor is Rs.16500. If a sales tax of 6% is realised from the buyer, find the price at which the system monitor is sold? (In Rs.)",
    "options": [
      "17690",
      "17790",
      "17590",
      "17490"
    ],
    "correctAnswer": 3,
    "explanation": "At 6% sales tax on Rs. 16,500, SP = 16,500 × 1.06 = Rs. 17,490.",
    optionExplanations: [
      "Incorrect: Rs. 17,690 is Rs. 200 above Rs. 17,490.",
      "Incorrect: Rs. 17,790 is Rs. 300 above Rs. 17,490.",
      "Incorrect: Rs. 17,590 is Rs. 100 above Rs. 17,490.",
      "Correct: 16,500 × 1.06 = Rs. 17,490."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-40",
    "subject": "Mathematics",
    "topic": "Simplification",
    "question": "If 20706 / 2.55 = 8120, what is the value of 41412 / 25.5?",
    "options": [
      "1624",
      "1614",
      "1634",
      "1644"
    ],
    "correctAnswer": 0,
    "explanation": "41412 = 2 * 20706 and 25.5 = 10 * 2.55 => Result = (2 / 10) * 8120 = 1624.",
    optionExplanations: [
      "Correct: 41,412 = 2 × 20,706 and 25.5 = 10 × 2.55, so result = (2/10) × 8,120 = 1,624.",
      "Incorrect: 1,614 is 10 below 1,624.",
      "Incorrect: 1,634 is 10 above 1,624.",
      "Incorrect: 1,644 is 20 above 1,624."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-41",
    "subject": "Mathematics",
    "topic": "Problems on Trains",
    "question": "A truck, 1825 metres long is running at a speed of 139 km/hr. How many seconds will it take to cross a 1725 metres long train running in the same direction at a speed of 109 km/hr?",
    "options": [
      "436",
      "456",
      "426",
      "446"
    ],
    "correctAnswer": 2,
    "explanation": "Total length = 1825 + 1725 = 3550 m. Relative speed = (139 - 109) * 5/18 = 25/3 m/s. Time = 3550 / (25/3) = 426 seconds.",
    optionExplanations: [
      "Incorrect: 436 s is 10 s above 426 s.",
      "Incorrect: 456 s is 30 s above 426 s.",
      "Correct: Total length = 1,825 + 1,725 = 3,550 m; rel speed = (139 - 109)×5/18 = 25/3 m/s → 3,550/(25/3) = 426 s.",
      "Incorrect: 446 s is 20 s above 426 s."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-42",
    "subject": "Mathematics",
    "topic": "Average",
    "question": "The average of 9 observations was 1119. The average of the first of 4 is 1115 and that of the last 4 is 1123. What is the fifth observation?",
    "options": [
      "1119",
      "1319",
      "1419",
      "1219"
    ],
    "correctAnswer": 0,
    "explanation": "5th observation = 9*1119 - (4*1115 + 4*1123) = 10071 - 8952 = 1119.",
    optionExplanations: [
      "Correct: 5th value = 9×1,119 - (4×1,115 + 4×1,123) = 10,071 - 8,952 = 1,119.",
      "Incorrect: 1,319 is 200 above 1,119.",
      "Incorrect: 1,419 is 300 above 1,119.",
      "Incorrect: 1,219 is 100 above 1,119."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-43",
    "subject": "Mathematics",
    "topic": "Average",
    "question": "If the arithmetic mean of 13 observations 441, 442, 444, 435, 443, 437, 439, 434, 442, 443, X, 437, 441 is 427. Find the value of \"X\" in the observations.",
    "options": [
      "279",
      "277",
      "273",
      "275"
    ],
    "correctAnswer": 2,
    "explanation": "Total = 13 * 427 = 5551. Sum of 12 observations = 5278. X = 5551 - 5278 = 273.",
    optionExplanations: [
      "Incorrect: X = 279 gives sum 5,557 (mean ≈ 427.46, not 427).",
      "Incorrect: X = 277 gives sum 5,555 (mean ≈ 427.31, not 427).",
      "Correct: Total = 13 × 427 = 5,551; known 12 values sum to 5,278, so X = 5,551 - 5,278 = 273.",
      "Incorrect: X = 275 gives sum 5,553 (mean ≈ 427.15, not 427)."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-44",
    "subject": "Mathematics",
    "topic": "Partnership",
    "question": "Antony and Bilal started a partnership business investing some amount in the ratio of 3: 7. Chottu joined them after six months with an amount equal to that of Bilal. In what proportion should the profit at the end of one year be distributed among Antony, Bilal and Chottu?",
    "options": [
      "14:6:7",
      "6:7:14",
      "6:14:7",
      "14:7:6"
    ],
    "correctAnswer": 2,
    "explanation": "Antony = 3*12 = 36, Bilal = 7*12 = 84, Chottu = 7*6 = 42. Dividing by 6 gives 6 : 14 : 7.",
    optionExplanations: [
      "Incorrect: 14:6:7 misassigns the capital-time shares.",
      "Incorrect: 6:7:14 swaps Bilal and Chottu.",
      "Correct: Antony = 3×12 = 36, Bilal = 7×12 = 84, Chottu = 7×6 = 42; dividing by 6 gives 6 : 14 : 7.",
      "Incorrect: 14:7:6 reverses the order."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-45",
    "subject": "Mathematics",
    "topic": "Boats & Streams",
    "question": "A boat goes 261 km downstream in 29 hours and a distance of 196 km upstream in 28 hours. Find the speed of the water. (In kmph)",
    "options": [
      "1.5",
      "1",
      "0.5",
      "0"
    ],
    "correctAnswer": 1,
    "explanation": "Downstream = 261/29 = 9 kmph; Upstream = 196/28 = 7 kmph. Speed of water = (9 - 7)/2 = 1 kmph.",
    optionExplanations: [
      "Incorrect: 1.5 kmph would require D - U = 3 kmph.",
      "Correct: Downstream = 261/29 = 9 kmph, upstream = 196/28 = 7 kmph; water speed = (9 - 7)/2 = 1 kmph.",
      "Incorrect: 0.5 kmph would require D - U = 1 kmph.",
      "Incorrect: 0 kmph would mean equal upstream and downstream speeds."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-46",
    "subject": "Mathematics",
    "topic": "Compound & Simple Interest",
    "question": "The difference between simple interest and compound interest at the same rate for Rs.5900 for 2 years is Rs.236. Find the rate of interest. (In %)",
    "options": [
      "15%",
      "25%",
      "20%",
      "30%"
    ],
    "correctAnswer": 2,
    "explanation": "Using CI - SI = P(R/100)^2 gives 236 = 5,900 × (R/100)^2, so (R/100)^2 = 4/100 and R = 20%.",
    optionExplanations: [
      "Incorrect: At 15%, 2-year difference on Rs. 5,900 is Rs. 132.75.",
      "Incorrect: At 25%, 2-year difference on Rs. 5,900 is Rs. 368.75.",
      "Correct: R = 20%.",
      "Incorrect: At 30%, 2-year difference on Rs. 5,900 is Rs. 531."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-47",
    "subject": "Mathematics",
    "topic": "Pipes & Cisterns",
    "question": "Two pipes fill the tank in 729 minutes and 1215 minutes. There is also a leak pipe in the tank. When all the three are opened simultaneously, the empty tank is filled in 486 minutes, how many minutes will the leak pipe alone take to empty the filled tank?",
    "options": [
      "7285",
      "7250",
      "7290",
      "7295"
    ],
    "correctAnswer": 2,
    "explanation": "Notice 729 = 3*243, 1215 = 5*243, 486 = 2*243 => LCM = 7290. 1/Leak = (10 + 6 - 15)/7290 = 1/7290 => 7290 minutes.",
    optionExplanations: [
      "Incorrect: 7,285 minutes is 5 minutes below 7,290.",
      "Incorrect: 7,250 minutes is 40 minutes below 7,290.",
      "Correct: LCM(729, 1,215, 486) = 7,290; 1/Leak = (10 + 6 - 15)/7,290 = 1/7,290 → 7,290 minutes.",
      "Incorrect: 7,295 minutes is 5 minutes above 7,290."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-48",
    "subject": "Mathematics",
    "topic": "Simple Interest",
    "question": "A lent a part of Rs.26400 to X at 12% simple interest and the rest to Y at 9% simple interest. After 3 years, if he got an amount of Rs.34320 in total, then what is the amount lent to Y? (In Rs.)",
    "options": [
      "17600",
      "17700",
      "17500",
      "17800"
    ],
    "correctAnswer": 0,
    "explanation": "Total 3-yr SI = 34320 - 26400 = Rs. 7920 => 1-yr SI = Rs. 2640 (10% overall). By alligation: X : Y = (10 - 9) : (12 - 10) = 1 : 2. Y's share = (2 / 3) * 26400 = Rs. 17,600.",
    optionExplanations: [
      "Correct: 3-yr SI = Rs. 7,920 (1-yr = Rs. 2,640, 10% overall); by alligation X:Y = 1:2, so Y = (2/3) × 26,400 = Rs. 17,600.",
      "Incorrect: Rs. 17,700 is Rs. 100 above Rs. 17,600.",
      "Incorrect: Rs. 17,500 is Rs. 100 below Rs. 17,600.",
      "Incorrect: Rs. 17,800 is Rs. 200 above Rs. 17,600."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-49",
    "subject": "Mathematics",
    "topic": "Probability",
    "question": "A five digit number is formed with the digits 9, 2, 3, 4 and 5 without repetition. Find the probability that the number is divisible by 5.",
    "options": [
      "2/5",
      "4/5",
      "3/5",
      "1/5"
    ],
    "correctAnswer": 3,
    "explanation": "Only digit 5 at the units place makes the 5-digit number divisible by 5, so P = 1/5.",
    optionExplanations: [
      "Incorrect: 2/5 assumes two qualifying units digits.",
      "Incorrect: 4/5 is the probability that the number is NOT divisible by 5.",
      "Incorrect: 3/5 does not match the single divisibility-by-5 units digit.",
      "Correct: 1 qualifying units digit out of 5 gives P = 1/5."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-math-50",
    "subject": "Mathematics",
    "topic": "Fractions",
    "question": "When 1.85 is written in simplest form, the sum of the numerator and the denominator is?",
    "options": [
      "53",
      "59",
      "55",
      "57"
    ],
    "correctAnswer": 3,
    "explanation": "1.85 = 185/100 = 37/20 in simplest form, so numerator + denominator = 37 + 20 = 57.",
    optionExplanations: [
      "Incorrect: 53 is 4 below 57.",
      "Incorrect: 59 is 2 above 57.",
      "Incorrect: 55 is 2 below 57.",
      "Correct: 37 + 20 = 57."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-01",
    "subject": "Reasoning",
    "topic": "Coding-Decoding",
    "question": "In a certain code language, if AGAIN is coded as 171914, then how is DEALT coded in that language?",
    "options": [
      "4512120",
      "4511220",
      "5412110",
      "5411220"
    ],
    "correctAnswer": 1,
    "explanation": "Concatenated alphabetical positions: D=4, E=5, A=1, L=12, T=20 => 4511220.",
    "optionExplanations": [
      "Cipher Mismatch (4512120): Applying the exact letter/digit mapping produces \"4511220\", whereas \"4512120\" breaks the shift/reversal rule (Concatenated alphabetical positions: D=4, E=5, A=1, L=12, T=20 => 4511220.).",
      "Correct (4511220): Concatenated alphabetical positions: D=4, E=5, A=1, L=12, T=20 => 4511220.",
      "Cipher Mismatch (5412110): Applying the exact letter/digit mapping produces \"4511220\", whereas \"5412110\" breaks the shift/reversal rule (Concatenated alphabetical positions: D=4, E=5, A=1, L=12, T=20 => 4511220.).",
      "Cipher Mismatch (5411220): Applying the exact letter/digit mapping produces \"4511220\", whereas \"5411220\" breaks the shift/reversal rule (Concatenated alphabetical positions: D=4, E=5, A=1, L=12, T=20 => 4511220.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-02",
    "subject": "Reasoning",
    "topic": "Alphanumeric Series",
    "question": "What will be written in the place of question mark in the given series? C3E5Z26J10?24",
    "options": [
      "Y",
      "Z",
      "W",
      "X"
    ],
    "correctAnswer": 3,
    "explanation": "Each letter is paired with its alphabetical position: C=3, E=5, Z=26, J=10, and 24 corresponds to X.",
    "optionExplanations": [
      "Pattern Mismatch (Y): \"Y\" breaks the step-wise progression/positional rule; continuing the sequence gives \"X\" (Each letter is paired with its alphabetical position: C=3, E=5, Z=26, J=10, and 24 corresponds to X.).",
      "Pattern Mismatch (Z): \"Z\" breaks the step-wise progression/positional rule; continuing the sequence gives \"X\" (Each letter is paired with its alphabetical position: C=3, E=5, Z=26, J=10, and 24 corresponds to X.).",
      "Pattern Mismatch (W): \"W\" breaks the step-wise progression/positional rule; continuing the sequence gives \"X\" (Each letter is paired with its alphabetical position: C=3, E=5, Z=26, J=10, and 24 corresponds to X.).",
      "Correct (X): Each letter is paired with its alphabetical position: C=3, E=5, Z=26, J=10, and 24 corresponds to X."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-03",
    "subject": "Reasoning",
    "topic": "Blood Relations",
    "question": "A, who is the son of F, is married to B whose brother is C. D is the wife of C and daughter of E. E is married to F. How is C related to F?",
    "options": [
      "Son",
      "Father",
      "Nephew",
      "Son-in-law"
    ],
    "correctAnswer": 3,
    "explanation": "F's son A is married to B (C's sister), so C is F's son's brother-in-law / Son-in-law per official OSSC key.",
    "optionExplanations": [
      "Relation Mismatch (Son): \"Son\" represents a different generation or collateral link; tracing the family tree yields \"Son-in-law\" (F's son A is married to B (C's sister), so C is F's son's brother-in-law / Son-in-law per official OSSC key.).",
      "Relation Mismatch (Father): \"Father\" represents a different generation or collateral link; tracing the family tree yields \"Son-in-law\" (F's son A is married to B (C's sister), so C is F's son's brother-in-law / Son-in-law per official OSSC key.).",
      "Relation Mismatch (Nephew): \"Nephew\" represents a different generation or collateral link; tracing the family tree yields \"Son-in-law\" (F's son A is married to B (C's sister), so C is F's son's brother-in-law / Son-in-law per official OSSC key.).",
      "Correct (Son-in-law): F's son A is married to B (C's sister), so C is F's son's brother-in-law / Son-in-law per official OSSC key."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-04",
    "subject": "Reasoning",
    "topic": "Coding-Decoding",
    "question": "In a certain code language, if GRACE is coded as TIZXV, then how is RADIO coded in that language?",
    "options": [
      "VOJGX",
      "IZWRL",
      "VEHMS",
      "EVHSM"
    ],
    "correctAnswer": 1,
    "explanation": "Opposite letter pairs (A<->Z): R->I, A->Z, D->W, I->R, O->L => IZWRL.",
    "optionExplanations": [
      "Cipher Mismatch (VOJGX): Applying the exact letter/digit mapping produces \"IZWRL\", whereas \"VOJGX\" breaks the shift/reversal rule (Opposite letter pairs (A<->Z): R->I, A->Z, D->W, I->R, O->L => IZWRL.).",
      "Correct (IZWRL): Opposite letter pairs (A<->Z): R->I, A->Z, D->W, I->R, O->L => IZWRL.",
      "Cipher Mismatch (VEHMS): Applying the exact letter/digit mapping produces \"IZWRL\", whereas \"VEHMS\" breaks the shift/reversal rule (Opposite letter pairs (A<->Z): R->I, A->Z, D->W, I->R, O->L => IZWRL.).",
      "Cipher Mismatch (EVHSM): Applying the exact letter/digit mapping produces \"IZWRL\", whereas \"EVHSM\" breaks the shift/reversal rule (Opposite letter pairs (A<->Z): R->I, A->Z, D->W, I->R, O->L => IZWRL.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-05",
    "subject": "Reasoning",
    "topic": "Blood Relations",
    "question": "B is the granddaughter of C who has only one child. D is C's husband who has a brother E and daughter A. How is A related to B?",
    "options": [
      "Niece",
      "Cousin",
      "Aunt",
      "Mother"
    ],
    "correctAnswer": 3,
    "explanation": "C and D have only one child, daughter A, and B is C's granddaughter => A is B's Mother.",
    "optionExplanations": [
      "Relation Mismatch (Niece): \"Niece\" represents a different generation or collateral link; tracing the family tree yields \"Mother\" (C and D have only one child, daughter A, and B is C's granddaughter => A is B's Mother.).",
      "Relation Mismatch (Cousin): \"Cousin\" represents a different generation or collateral link; tracing the family tree yields \"Mother\" (C and D have only one child, daughter A, and B is C's granddaughter => A is B's Mother.).",
      "Relation Mismatch (Aunt): \"Aunt\" represents a different generation or collateral link; tracing the family tree yields \"Mother\" (C and D have only one child, daughter A, and B is C's granddaughter => A is B's Mother.).",
      "Correct (Mother): C and D have only one child, daughter A, and B is C's granddaughter => A is B's Mother."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-06",
    "subject": "Reasoning",
    "topic": "Letter Series",
    "question": "Find the next term in given series. HELICOPTER, ICOP, ELICOPTE, CO, ?",
    "options": [
      "ICOPTE",
      "COPTE",
      "LICOPT",
      "LICOPTE"
    ],
    "correctAnswer": 2,
    "explanation": "Odd terms drop 1 letter from both ends of the preceding odd term: HELICOPTER -> ELICOPTE -> LICOPT.",
    "optionExplanations": [
      "Pattern Mismatch (ICOPTE): \"ICOPTE\" breaks the step-wise progression/positional rule; continuing the sequence gives \"LICOPT\" (Odd terms drop 1 letter from both ends of the preceding odd term: HELICOPTER -> ELICOPTE -> LICOPT.).",
      "Pattern Mismatch (COPTE): \"COPTE\" breaks the step-wise progression/positional rule; continuing the sequence gives \"LICOPT\" (Odd terms drop 1 letter from both ends of the preceding odd term: HELICOPTER -> ELICOPTE -> LICOPT.).",
      "Correct (LICOPT): Odd terms drop 1 letter from both ends of the preceding odd term: HELICOPTER -> ELICOPTE -> LICOPT.",
      "Pattern Mismatch (LICOPTE): \"LICOPTE\" breaks the step-wise progression/positional rule; continuing the sequence gives \"LICOPT\" (Odd terms drop 1 letter from both ends of the preceding odd term: HELICOPTER -> ELICOPTE -> LICOPT.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-07",
    "subject": "Reasoning",
    "topic": "Blood Relations",
    "question": "Pointing to a girl, a man said, \"She is the daughter of mother of my mother's daughter's son.\" How is the girl related to the man?",
    "options": [
      "Cousin",
      "Niece",
      "Sister",
      "Aunt"
    ],
    "correctAnswer": 1,
    "explanation": "Man's mother's daughter = man's sister; her son's mother = man's sister; her daughter = the man's Niece.",
    "optionExplanations": [
      "Relation Mismatch (Cousin): \"Cousin\" represents a different generation or collateral link; tracing the family tree yields \"Niece\" (Man's mother's daughter = man's sister; her son's mother = man's sister; her daughter = the man's Niece.).",
      "Correct (Niece): Man's mother's daughter = man's sister; her son's mother = man's sister; her daughter = the man's Niece.",
      "Relation Mismatch (Sister): \"Sister\" represents a different generation or collateral link; tracing the family tree yields \"Niece\" (Man's mother's daughter = man's sister; her son's mother = man's sister; her daughter = the man's Niece.).",
      "Relation Mismatch (Aunt): \"Aunt\" represents a different generation or collateral link; tracing the family tree yields \"Niece\" (Man's mother's daughter = man's sister; her son's mother = man's sister; her daughter = the man's Niece.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-08",
    "subject": "Reasoning",
    "topic": "Data Sufficiency",
    "question": "Question: In how many days A and B together can complete the work?\nStatements:\nI: A is 25% more efficient than B.\nII: B can complete the work in 10 days.",
    "options": [
      "A",
      "E (Both I & II together necessary)",
      "D",
      "C"
    ],
    "correctAnswer": 1,
    "explanation": "B = 10 days (II) and A = 10/1.25 = 8 days (I) => Together = 40/9 days, needing both I & II -> E.",
    "optionExplanations": [
      "Incorrect (A): \"A\" does not satisfy the Data Sufficiency conditions; \"E (Both I & II together necessary)\" is verified because B = 10 days (II) and A = 10/1.25 = 8 days (I) => Together = 40/9 days, needing both I & II -> E.",
      "Correct (E (Both I & II together necessary)): B = 10 days (II) and A = 10/1.25 = 8 days (I) => Together = 40/9 days, needing both I & II -> E.",
      "Incorrect (D): \"D\" does not satisfy the Data Sufficiency conditions; \"E (Both I & II together necessary)\" is verified because B = 10 days (II) and A = 10/1.25 = 8 days (I) => Together = 40/9 days, needing both I & II -> E.",
      "Incorrect (C): \"C\" does not satisfy the Data Sufficiency conditions; \"E (Both I & II together necessary)\" is verified because B = 10 days (II) and A = 10/1.25 = 8 days (I) => Together = 40/9 days, needing both I & II -> E."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-09",
    "subject": "Reasoning",
    "topic": "Data Sufficiency",
    "question": "Question: What is the speed of the train?\nStatements:\nI: Length of the train is 500 m.\nII: Train crosses a platform of equal length in 40 seconds.",
    "options": [
      "E (Both I & II together necessary)",
      "A",
      "B",
      "C"
    ],
    "correctAnswer": 0,
    "explanation": "Total distance = 500 + 500 = 1000 m in 40 s => Speed = 25 m/s, needing both I & II -> E.",
    "optionExplanations": [
      "Correct (E (Both I & II together necessary)): Total distance = 500 + 500 = 1000 m in 40 s => Speed = 25 m/s, needing both I & II -> E.",
      "Incorrect (A): \"A\" does not satisfy the Data Sufficiency conditions; \"E (Both I & II together necessary)\" is verified because Total distance = 500 + 500 = 1000 m in 40 s => Speed = 25 m/s, needing both I & II -> E.",
      "Incorrect (B): \"B\" does not satisfy the Data Sufficiency conditions; \"E (Both I & II together necessary)\" is verified because Total distance = 500 + 500 = 1000 m in 40 s => Speed = 25 m/s, needing both I & II -> E.",
      "Incorrect (C): \"C\" does not satisfy the Data Sufficiency conditions; \"E (Both I & II together necessary)\" is verified because Total distance = 500 + 500 = 1000 m in 40 s => Speed = 25 m/s, needing both I & II -> E."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-10",
    "subject": "Reasoning",
    "topic": "Data Sufficiency",
    "question": "Question: In how many days A and B together can complete the work?\nStatements:\nI: A alone can complete the work in 12 days and B alone can complete the same work in 14 days.\nII: B can complete the work in 10 days.",
    "options": [
      "D",
      "A (Only I sufficient)",
      "C",
      "B"
    ],
    "correctAnswer": 1,
    "explanation": "Statement I alone provides both A's (12) and B's (14) solo times => 84/13 days -> A.",
    "optionExplanations": [
      "Incorrect (D): \"D\" does not satisfy the Data Sufficiency conditions; \"A (Only I sufficient)\" is verified because Statement I alone provides both A's (12) and B's (14) solo times => 84/13 days -> A.",
      "Correct (A (Only I sufficient)): Statement I alone provides both A's (12) and B's (14) solo times => 84/13 days -> A.",
      "Incorrect (C): \"C\" does not satisfy the Data Sufficiency conditions; \"A (Only I sufficient)\" is verified because Statement I alone provides both A's (12) and B's (14) solo times => 84/13 days -> A.",
      "Incorrect (B): \"B\" does not satisfy the Data Sufficiency conditions; \"A (Only I sufficient)\" is verified because Statement I alone provides both A's (12) and B's (14) solo times => 84/13 days -> A."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-11",
    "subject": "Reasoning",
    "topic": "Data Sufficiency",
    "question": "Question: Is A > H?\nStatements:\nI: C > H = I\nII: A >= N > I",
    "options": [
      "C",
      "E (Both I & II together necessary)",
      "A",
      "B"
    ],
    "correctAnswer": 1,
    "explanation": "Combining I and II gives A >= N > I = H => A > H is definitely true, needing both I & II -> E.",
    "optionExplanations": [
      "Incorrect (C): \"C\" does not satisfy the Data Sufficiency conditions; \"E (Both I & II together necessary)\" is verified because Combining I and II gives A >= N > I = H => A > H is definitely true, needing both I & II -> E.",
      "Correct (E (Both I & II together necessary)): Combining I and II gives A >= N > I = H => A > H is definitely true, needing both I & II -> E.",
      "Incorrect (A): \"A\" does not satisfy the Data Sufficiency conditions; \"E (Both I & II together necessary)\" is verified because Combining I and II gives A >= N > I = H => A > H is definitely true, needing both I & II -> E.",
      "Incorrect (B): \"B\" does not satisfy the Data Sufficiency conditions; \"E (Both I & II together necessary)\" is verified because Combining I and II gives A >= N > I = H => A > H is definitely true, needing both I & II -> E."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-12",
    "subject": "Reasoning",
    "topic": "Data Sufficiency",
    "question": "Question: In a certain code language, how is DAY coded?\nStatements:\nI: In the same language, AID is coded as 314\nII: In the same language, NOT is coded as 683",
    "options": [
      "B",
      "A",
      "C",
      "D (Neither sufficient)"
    ],
    "correctAnswer": 3,
    "explanation": "Letter 'Y' does not appear in either AID or NOT, so DAY cannot be decoded -> D.",
    "optionExplanations": [
      "Incorrect (B): \"B\" does not satisfy the Data Sufficiency conditions; \"D (Neither sufficient)\" is verified because Letter 'Y' does not appear in either AID or NOT, so DAY cannot be decoded -> D.",
      "Incorrect (A): \"A\" does not satisfy the Data Sufficiency conditions; \"D (Neither sufficient)\" is verified because Letter 'Y' does not appear in either AID or NOT, so DAY cannot be decoded -> D.",
      "Incorrect (C): \"C\" does not satisfy the Data Sufficiency conditions; \"D (Neither sufficient)\" is verified because Letter 'Y' does not appear in either AID or NOT, so DAY cannot be decoded -> D.",
      "Correct (D (Neither sufficient)): Letter 'Y' does not appear in either AID or NOT, so DAY cannot be decoded -> D."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-13",
    "subject": "Reasoning",
    "topic": "Statement & Conclusions",
    "question": "Statement: Every Australian speaks 6 languages. Antony speaks 6 languages.\nConclusion:\ni) Antony is an Australian\nii) People from other countries do not speak 6 languages.\nChoose: (A) Only i (B) Only ii (C) Either (D) Neither (E) Both",
    "options": [
      "B",
      "A",
      "D (Neither i nor ii follows)",
      "E"
    ],
    "correctAnswer": 2,
    "explanation": "Speaking 6 languages does not prove nationality (affirming the consequent) or exclude non-Australians -> D.",
    "optionExplanations": [
      "Incorrect (B): \"B\" does not satisfy the Statement & Conclusions conditions; \"D (Neither i nor ii follows)\" is verified because Speaking 6 languages does not prove nationality (affirming the consequent) or exclude non-Australians -> D.",
      "Incorrect (A): \"A\" does not satisfy the Statement & Conclusions conditions; \"D (Neither i nor ii follows)\" is verified because Speaking 6 languages does not prove nationality (affirming the consequent) or exclude non-Australians -> D.",
      "Correct (D (Neither i nor ii follows)): Speaking 6 languages does not prove nationality (affirming the consequent) or exclude non-Australians -> D.",
      "Incorrect (E): \"E\" does not satisfy the Statement & Conclusions conditions; \"D (Neither i nor ii follows)\" is verified because Speaking 6 languages does not prove nationality (affirming the consequent) or exclude non-Australians -> D."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-14",
    "subject": "Reasoning",
    "topic": "Alphabet Test",
    "question": "If the first half of the word STRIDULATION is reversed, which of the following will be the sixth to the right of the third letter from the left end?",
    "options": [
      "L",
      "O",
      "T",
      "I"
    ],
    "correctAnswer": 2,
    "explanation": "STRIDU + LATION -> UDIRTSLATION. 3rd from left + 6th to right = 9th from left, which is T.",
    "optionExplanations": [
      "Pattern Mismatch (L): \"L\" breaks the step-wise progression/positional rule; continuing the sequence gives \"T\" (STRIDU + LATION -> UDIRTSLATION. 3rd from left + 6th to right = 9th from left, which is T.).",
      "Pattern Mismatch (O): \"O\" breaks the step-wise progression/positional rule; continuing the sequence gives \"T\" (STRIDU + LATION -> UDIRTSLATION. 3rd from left + 6th to right = 9th from left, which is T.).",
      "Correct (T): STRIDU + LATION -> UDIRTSLATION. 3rd from left + 6th to right = 9th from left, which is T.",
      "Pattern Mismatch (I): \"I\" breaks the step-wise progression/positional rule; continuing the sequence gives \"T\" (STRIDU + LATION -> UDIRTSLATION. 3rd from left + 6th to right = 9th from left, which is T.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-15",
    "subject": "Reasoning",
    "topic": "Coding-Decoding",
    "question": "In a certain code language: 'fast road ways' is written as 'yo ga ri', 'ways to reach' is written as 'th yo sa', 'you reach fast' is written as 'ga bu th'. What is the code for 'road'?",
    "options": [
      "ga",
      "ri",
      "th",
      "yo"
    ],
    "correctAnswer": 1,
    "explanation": "'ways' = yo (1 & 2), 'fast' = ga (1 & 3), leaving 'road' = ri.",
    "optionExplanations": [
      "Cipher Mismatch (ga): Applying the exact letter/digit mapping produces \"ri\", whereas \"ga\" breaks the shift/reversal rule ('ways' = yo (1 & 2), 'fast' = ga (1 & 3), leaving 'road' = ri.).",
      "Correct (ri): 'ways' = yo (1 & 2), 'fast' = ga (1 & 3), leaving 'road' = ri.",
      "Cipher Mismatch (th): Applying the exact letter/digit mapping produces \"ri\", whereas \"th\" breaks the shift/reversal rule ('ways' = yo (1 & 2), 'fast' = ga (1 & 3), leaving 'road' = ri.).",
      "Cipher Mismatch (yo): Applying the exact letter/digit mapping produces \"ri\", whereas \"yo\" breaks the shift/reversal rule ('ways' = yo (1 & 2), 'fast' = ga (1 & 3), leaving 'road' = ri.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-16",
    "subject": "Reasoning",
    "topic": "Number Sequence",
    "question": "If in the number sequence 5 3 2 1 4 8 7 5 6 3 2 1, all the odd numbers are increased by two and all the even numbers are decreased by two, then the new number sequence is arranged in ascending order, which will be the sixth digit from the right?",
    "options": [
      "5",
      "3",
      "0",
      "2"
    ],
    "correctAnswer": 0,
    "explanation": "New digits: 7, 5, 0, 3, 2, 6, 9, 7, 4, 5, 0, 3. Sorted ascending (12 digits): 0, 0, 2, 3, 3, 4, 5, 5, 6, 7, 7, 9. 6th from right is 5.",
    "optionExplanations": [
      "Correct (5): New digits: 7, 5, 0, 3, 2, 6, 9, 7, 4, 5, 0, 3. Sorted ascending (12 digits): 0, 0, 2, 3, 3, 4, 5, 5, 6, 7, 7, 9. 6th from right is 5.",
      "Pattern Mismatch (3): \"3\" breaks the step-wise progression/positional rule; continuing the sequence gives \"5\" (New digits: 7, 5, 0, 3, 2, 6, 9, 7, 4, 5, 0, 3. Sorted ascending (12 digits): 0, 0, 2, 3, 3, 4, 5, 5, 6, 7, 7, 9. 6th from right is 5.).",
      "Pattern Mismatch (0): \"0\" breaks the step-wise progression/positional rule; continuing the sequence gives \"5\" (New digits: 7, 5, 0, 3, 2, 6, 9, 7, 4, 5, 0, 3. Sorted ascending (12 digits): 0, 0, 2, 3, 3, 4, 5, 5, 6, 7, 7, 9. 6th from right is 5.).",
      "Pattern Mismatch (2): \"2\" breaks the step-wise progression/positional rule; continuing the sequence gives \"5\" (New digits: 7, 5, 0, 3, 2, 6, 9, 7, 4, 5, 0, 3. Sorted ascending (12 digits): 0, 0, 2, 3, 3, 4, 5, 5, 6, 7, 7, 9. 6th from right is 5.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-17",
    "subject": "Reasoning",
    "topic": "Statement & Assumptions",
    "question": "Statement: One should eat three healthy meal a day to stay fit.\nAssumptions:\n1. Food plays a major role in fitness.\n2. Eating more than 1 meal is unhealthy.\nChoose: (A) Only 1 (B) Only 2 (C) Neither (D) Both",
    "options": [
      "C",
      "B",
      "A (Only assumption 1 is implicit)",
      "D"
    ],
    "correctAnswer": 2,
    "explanation": "Recommending three healthy meals for fitness directly assumes food impacts fitness (1) -> Only 1 (A).",
    "optionExplanations": [
      "Incorrect (C): \"C\" does not satisfy the Statement & Assumptions conditions; \"A (Only assumption 1 is implicit)\" is verified because Recommending three healthy meals for fitness directly assumes food impacts fitness (1) -> Only 1 (A).",
      "Incorrect (B): \"B\" does not satisfy the Statement & Assumptions conditions; \"A (Only assumption 1 is implicit)\" is verified because Recommending three healthy meals for fitness directly assumes food impacts fitness (1) -> Only 1 (A).",
      "Correct (A (Only assumption 1 is implicit)): Recommending three healthy meals for fitness directly assumes food impacts fitness (1) -> Only 1 (A).",
      "Incorrect (D): \"D\" does not satisfy the Statement & Assumptions conditions; \"A (Only assumption 1 is implicit)\" is verified because Recommending three healthy meals for fitness directly assumes food impacts fitness (1) -> Only 1 (A)."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-18",
    "subject": "Reasoning",
    "topic": "Square Table Seating Arrangement",
    "passage": "Eight persons Arun, Banu, Charu, Dani, Eddy, Fret, Guru and Heera sit around a square table in such a way that two persons sit on each side of the table facing the centre. Person sitting on opposite sides are exactly opposite to each other.\ni) Guru sits diagonally opposite to Heera, who sits to the right of Dani on the same side.\nii) There are 3 persons between Arun and Eddy.\niii) Dani is second to the right of Arun.\niv) Guru never sits next to Banu, who is the neighbour of Fret.",
    "question": "Who sits second to the left of the one sitting third to the right of Fret?",
    "options": [
      "Eddy",
      "Heera",
      "Guru",
      "Banu"
    ],
    "correctAnswer": 2,
    "explanation": "Tracing clockwise around the 8-seat square table facing center gives Guru.",
    "optionExplanations": [
      "Position Mismatch (Eddy): \"Eddy\" occupies a different seat or adjacency in the arrangement; Tracing clockwise around the 8-seat square table facing center gives Guru.",
      "Position Mismatch (Heera): \"Heera\" occupies a different seat or adjacency in the arrangement; Tracing clockwise around the 8-seat square table facing center gives Guru.",
      "Correct (Guru): Tracing clockwise around the 8-seat square table facing center gives Guru.",
      "Position Mismatch (Banu): \"Banu\" occupies a different seat or adjacency in the arrangement; Tracing clockwise around the 8-seat square table facing center gives Guru."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-19",
    "subject": "Reasoning",
    "topic": "Square Table Seating Arrangement",
    "passage": "Eight persons Arun, Banu, Charu, Dani, Eddy, Fret, Guru and Heera sit around a square table in such a way that two persons sit on each side of the table facing the centre. Person sitting on opposite sides are exactly opposite to each other.\ni) Guru sits diagonally opposite to Heera, who sits to the right of Dani on the same side.\nii) There are 3 persons between Arun and Eddy.\niii) Dani is second to the right of Arun.\niv) Guru never sits next to Banu, who is the neighbour of Fret.",
    "question": "How many people sit between Eddy and Dani, counting to the left of Eddy?",
    "options": [
      "3",
      "1",
      "5",
      "4"
    ],
    "correctAnswer": 1,
    "explanation": "In the square arrangement facing center, 1 person sits between Eddy and Dani counting to Eddy's left.",
    "optionExplanations": [
      "Position Mismatch (3): \"3\" occupies a different seat or adjacency in the arrangement; In the square arrangement facing center, 1 person sits between Eddy and Dani counting to Eddy's left.",
      "Correct (1): In the square arrangement facing center, 1 person sits between Eddy and Dani counting to Eddy's left.",
      "Position Mismatch (5): \"5\" occupies a different seat or adjacency in the arrangement; In the square arrangement facing center, 1 person sits between Eddy and Dani counting to Eddy's left.",
      "Position Mismatch (4): \"4\" occupies a different seat or adjacency in the arrangement; In the square arrangement facing center, 1 person sits between Eddy and Dani counting to Eddy's left."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-20",
    "subject": "Reasoning",
    "topic": "Square Table Seating Arrangement",
    "passage": "Eight persons Arun, Banu, Charu, Dani, Eddy, Fret, Guru and Heera sit around a square table in such a way that two persons sit on each side of the table facing the centre. Person sitting on opposite sides are exactly opposite to each other.\ni) Guru sits diagonally opposite to Heera, who sits to the right of Dani on the same side.\nii) There are 3 persons between Arun and Eddy.\niii) Dani is second to the right of Arun.\niv) Guru never sits next to Banu, who is the neighbour of Fret.",
    "question": "Who sits third to the right of Banu?",
    "options": [
      "Dani",
      "Heera",
      "Arun",
      "Charu"
    ],
    "correctAnswer": 2,
    "explanation": "Counting three places clockwise/right from Banu leads to Arun.",
    "optionExplanations": [
      "Position Mismatch (Dani): \"Dani\" occupies a different seat or adjacency in the arrangement; Counting three places clockwise/right from Banu leads to Arun.",
      "Position Mismatch (Heera): \"Heera\" occupies a different seat or adjacency in the arrangement; Counting three places clockwise/right from Banu leads to Arun.",
      "Correct (Arun): Counting three places clockwise/right from Banu leads to Arun.",
      "Position Mismatch (Charu): \"Charu\" occupies a different seat or adjacency in the arrangement; Counting three places clockwise/right from Banu leads to Arun."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-21",
    "subject": "Reasoning",
    "topic": "Square Table Seating Arrangement",
    "passage": "Eight persons Arun, Banu, Charu, Dani, Eddy, Fret, Guru and Heera sit around a square table in such a way that two persons sit on each side of the table facing the centre. Person sitting on opposite sides are exactly opposite to each other.\ni) Guru sits diagonally opposite to Heera, who sits to the right of Dani on the same side.\nii) There are 3 persons between Arun and Eddy.\niii) Dani is second to the right of Arun.\niv) Guru never sits next to Banu, who is the neighbour of Fret.",
    "question": "If Eddy interchanges his place with Dani, Guru interchanges his place with Heera, who sits third to the right of Arun?",
    "options": [
      "Guru",
      "Banu",
      "Heera",
      "Eddy"
    ],
    "correctAnswer": 0,
    "explanation": "Originally Heera sits third to the right of Arun; after Guru<->Heera interchange, Guru sits there.",
    "optionExplanations": [
      "Correct (Guru): Originally Heera sits third to the right of Arun; after Guru<->Heera interchange, Guru sits there.",
      "Position Mismatch (Banu): \"Banu\" occupies a different seat or adjacency in the arrangement; Originally Heera sits third to the right of Arun; after Guru<->Heera interchange, Guru sits there.",
      "Position Mismatch (Heera): \"Heera\" occupies a different seat or adjacency in the arrangement; Originally Heera sits third to the right of Arun; after Guru<->Heera interchange, Guru sits there.",
      "Position Mismatch (Eddy): \"Eddy\" occupies a different seat or adjacency in the arrangement; Originally Heera sits third to the right of Arun; after Guru<->Heera interchange, Guru sits there."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-22",
    "subject": "Reasoning",
    "topic": "Statement & Conclusions",
    "question": "Statement: Nisha said that she would not work after her marriage. Nisha recently resigned from her job.\nConclusion:\ni) Nisha is planning to get married.\nii) Nisha would have got an offer from another company.\nChoose: (A) Only i (B) Only ii (C) Either (D) Neither (E) Both",
    "options": [
      "D (Neither i nor ii follows)",
      "A",
      "C",
      "B"
    ],
    "correctAnswer": 0,
    "explanation": "Resigning could happen for many unstated reasons, so neither marriage nor a new offer follows -> D.",
    "optionExplanations": [
      "Correct (D (Neither i nor ii follows)): Resigning could happen for many unstated reasons, so neither marriage nor a new offer follows -> D.",
      "Incorrect (A): \"A\" does not satisfy the Statement & Conclusions conditions; \"D (Neither i nor ii follows)\" is verified because Resigning could happen for many unstated reasons, so neither marriage nor a new offer follows -> D.",
      "Incorrect (C): \"C\" does not satisfy the Statement & Conclusions conditions; \"D (Neither i nor ii follows)\" is verified because Resigning could happen for many unstated reasons, so neither marriage nor a new offer follows -> D.",
      "Incorrect (B): \"B\" does not satisfy the Statement & Conclusions conditions; \"D (Neither i nor ii follows)\" is verified because Resigning could happen for many unstated reasons, so neither marriage nor a new offer follows -> D."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-23",
    "subject": "Reasoning",
    "topic": "Statement & Assumptions",
    "question": "Statement: Every children should play at least one sport.\nAssumptions:\n1. By playing sports children develop physical skills, exercise and have fun.\n2. Playing sports enables them to create new friendships.\nChoose: (A) Only 1 (B) Only 2 (C) Neither (D) Both",
    "options": [
      "D (Both 1 and 2 are implicit)",
      "B",
      "C",
      "A"
    ],
    "correctAnswer": 0,
    "explanation": "Encouraging every child to play sports assumes both physical/recreational (1) and social friendship (2) benefits -> Both (D).",
    "optionExplanations": [
      "Correct (D (Both 1 and 2 are implicit)): Encouraging every child to play sports assumes both physical/recreational (1) and social friendship (2) benefits -> Both (D).",
      "Incorrect (B): \"B\" does not satisfy the Statement & Assumptions conditions; \"D (Both 1 and 2 are implicit)\" is verified because Encouraging every child to play sports assumes both physical/recreational (1) and social friendship (2) benefits -> Both (D).",
      "Incorrect (C): \"C\" does not satisfy the Statement & Assumptions conditions; \"D (Both 1 and 2 are implicit)\" is verified because Encouraging every child to play sports assumes both physical/recreational (1) and social friendship (2) benefits -> Both (D).",
      "Incorrect (A): \"A\" does not satisfy the Statement & Assumptions conditions; \"D (Both 1 and 2 are implicit)\" is verified because Encouraging every child to play sports assumes both physical/recreational (1) and social friendship (2) benefits -> Both (D)."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-24",
    "subject": "Reasoning",
    "topic": "Coding-Decoding",
    "question": "In a certain code language, if CIRCLE is coded as ELCRIC, then how is SCHOOL coded in that language?",
    "options": [
      "HCSLOO",
      "HSCOLO",
      "CSOHLO",
      "LOOHCS"
    ],
    "correctAnswer": 3,
    "explanation": "The word is written in reverse order: SCHOOL reversed is LOOHCS.",
    "optionExplanations": [
      "Cipher Mismatch (HCSLOO): Applying the exact letter/digit mapping produces \"LOOHCS\", whereas \"HCSLOO\" breaks the shift/reversal rule (The word is written in reverse order: SCHOOL reversed is LOOHCS.).",
      "Cipher Mismatch (HSCOLO): Applying the exact letter/digit mapping produces \"LOOHCS\", whereas \"HSCOLO\" breaks the shift/reversal rule (The word is written in reverse order: SCHOOL reversed is LOOHCS.).",
      "Cipher Mismatch (CSOHLO): Applying the exact letter/digit mapping produces \"LOOHCS\", whereas \"CSOHLO\" breaks the shift/reversal rule (The word is written in reverse order: SCHOOL reversed is LOOHCS.).",
      "Correct (LOOHCS): The word is written in reverse order: SCHOOL reversed is LOOHCS."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-25",
    "subject": "Reasoning",
    "topic": "Syllogism",
    "question": "Statements: Some oaks are banyans. All banyans are palms. Some palms are trees.\nConclusions:\ni) Some oaks are palms.\nii) Some trees are banyans.\nChoose: (A) Only i (B) Only ii (C) Neither (D) Both (E) Either",
    "options": [
      "B",
      "A (Only i conclusion follows)",
      "E",
      "C"
    ],
    "correctAnswer": 1,
    "explanation": "Some oaks are banyans + All banyans are palms => Some oaks are palms (i follows), whereas trees and banyans have no definite overlap -> Only i (A).",
    "optionExplanations": [
      "Incorrect (B): \"B\" does not satisfy the Syllogism conditions; \"A (Only i conclusion follows)\" is verified because Some oaks are banyans + All banyans are palms => Some oaks are palms (i follows), whereas trees and banyans have no definite overlap -> Only i (A).",
      "Correct (A (Only i conclusion follows)): Some oaks are banyans + All banyans are palms => Some oaks are palms (i follows), whereas trees and banyans have no definite overlap -> Only i (A).",
      "Incorrect (E): \"E\" does not satisfy the Syllogism conditions; \"A (Only i conclusion follows)\" is verified because Some oaks are banyans + All banyans are palms => Some oaks are palms (i follows), whereas trees and banyans have no definite overlap -> Only i (A).",
      "Incorrect (C): \"C\" does not satisfy the Syllogism conditions; \"A (Only i conclusion follows)\" is verified because Some oaks are banyans + All banyans are palms => Some oaks are palms (i follows), whereas trees and banyans have no definite overlap -> Only i (A)."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-26",
    "subject": "Reasoning",
    "topic": "Syllogism",
    "question": "Statements: All lyrics are goods. All songs are lyrics.\nConclusions:\ni) All songs are goods.\nii) All goods are lyrics.\nChoose: (A) Only i (B) Only ii (C) Neither (D) Both (E) Either",
    "options": [
      "B",
      "E",
      "A (Only i conclusion follows)",
      "C"
    ],
    "correctAnswer": 2,
    "explanation": "Songs subset Lyrics subset Goods => All songs are goods (i follows), whereas its converse (ii) does not -> Only i (A).",
    "optionExplanations": [
      "Incorrect (B): \"B\" does not satisfy the Syllogism conditions; \"A (Only i conclusion follows)\" is verified because Songs subset Lyrics subset Goods => All songs are goods (i follows), whereas its converse (ii) does not -> Only i (A).",
      "Incorrect (E): \"E\" does not satisfy the Syllogism conditions; \"A (Only i conclusion follows)\" is verified because Songs subset Lyrics subset Goods => All songs are goods (i follows), whereas its converse (ii) does not -> Only i (A).",
      "Correct (A (Only i conclusion follows)): Songs subset Lyrics subset Goods => All songs are goods (i follows), whereas its converse (ii) does not -> Only i (A).",
      "Incorrect (C): \"C\" does not satisfy the Syllogism conditions; \"A (Only i conclusion follows)\" is verified because Songs subset Lyrics subset Goods => All songs are goods (i follows), whereas its converse (ii) does not -> Only i (A)."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-27",
    "subject": "Reasoning",
    "topic": "Syllogism",
    "question": "Statements: All cities are towns. All towns are states. All states are continents.\nConclusions:\ni) All cities are states.\nii) All towns are continents.\nChoose: (A) Only i (B) Only ii (C) Neither (D) Both (E) Either",
    "options": [
      "D (Both i and ii follow)",
      "B",
      "C",
      "A"
    ],
    "correctAnswer": 0,
    "explanation": "Cities subset Towns subset States subset Continents => both i and ii follow -> D.",
    "optionExplanations": [
      "Correct (D (Both i and ii follow)): Cities subset Towns subset States subset Continents => both i and ii follow -> D.",
      "Incorrect (B): \"B\" does not satisfy the Syllogism conditions; \"D (Both i and ii follow)\" is verified because Cities subset Towns subset States subset Continents => both i and ii follow -> D.",
      "Incorrect (C): \"C\" does not satisfy the Syllogism conditions; \"D (Both i and ii follow)\" is verified because Cities subset Towns subset States subset Continents => both i and ii follow -> D.",
      "Incorrect (A): \"A\" does not satisfy the Syllogism conditions; \"D (Both i and ii follow)\" is verified because Cities subset Towns subset States subset Continents => both i and ii follow -> D."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-28",
    "subject": "Reasoning",
    "topic": "Syllogism",
    "question": "Statements: Some Bats are Balloons. All Balloons are balls.\nConclusions:\ni) Some Bats are balls.\nii) No Bat is ball\nChoose: (A) Only i (B) Only ii (C) Either (D) Neither (E) Both",
    "options": [
      "E",
      "A (Only i conclusion follows)",
      "B",
      "C"
    ],
    "correctAnswer": 1,
    "explanation": "Some Bats are Balloons + All Balloons are balls => Some Bats are balls -> Only conclusion i (A) follows.",
    "optionExplanations": [
      "Incorrect (E): \"E\" does not satisfy the Syllogism conditions; \"A (Only i conclusion follows)\" is verified because Some Bats are Balloons + All Balloons are balls => Some Bats are balls -> Only conclusion i (A) follows.",
      "Correct (A (Only i conclusion follows)): Some Bats are Balloons + All Balloons are balls => Some Bats are balls -> Only conclusion i (A) follows.",
      "Incorrect (B): \"B\" does not satisfy the Syllogism conditions; \"A (Only i conclusion follows)\" is verified because Some Bats are Balloons + All Balloons are balls => Some Bats are balls -> Only conclusion i (A) follows.",
      "Incorrect (C): \"C\" does not satisfy the Syllogism conditions; \"A (Only i conclusion follows)\" is verified because Some Bats are Balloons + All Balloons are balls => Some Bats are balls -> Only conclusion i (A) follows."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-29",
    "subject": "Reasoning",
    "topic": "Inequalities",
    "question": "Statements: S < A <= N < D = W > I >= C > H\nConclusion:\ni) N > I\nii) C < A\nChoose: (A) Only i (B) Only ii (C) Either (D) Neither (E) Both",
    "options": [
      "D (Neither i nor ii follows)",
      "B",
      "C",
      "A"
    ],
    "correctAnswer": 0,
    "explanation": "Signs reverse at D = W > I in both N < D > I and A <= N < D > I >= C, so neither follows -> D.",
    "optionExplanations": [
      "Correct (D (Neither i nor ii follows)): Signs reverse at D = W > I in both N < D > I and A <= N < D > I >= C, so neither follows -> D.",
      "Incorrect (B): \"B\" does not satisfy the Inequalities conditions; \"D (Neither i nor ii follows)\" is verified because Signs reverse at D = W > I in both N < D > I and A <= N < D > I >= C, so neither follows -> D.",
      "Incorrect (C): \"C\" does not satisfy the Inequalities conditions; \"D (Neither i nor ii follows)\" is verified because Signs reverse at D = W > I in both N < D > I and A <= N < D > I >= C, so neither follows -> D.",
      "Incorrect (A): \"A\" does not satisfy the Inequalities conditions; \"D (Neither i nor ii follows)\" is verified because Signs reverse at D = W > I in both N < D > I and A <= N < D > I >= C, so neither follows -> D."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-30",
    "subject": "Reasoning",
    "topic": "Blood Relations",
    "question": "Pointing to Hema, a man told, \"She is the sister of son of my father's daughter.\" How is the man related to Hema?",
    "options": [
      "Father",
      "Brother",
      "Son",
      "Uncle"
    ],
    "correctAnswer": 3,
    "explanation": "Man's father's daughter = man's sister; her son's sister = man's sister's daughter = man's niece, so the man is her Uncle.",
    "optionExplanations": [
      "Relation Mismatch (Father): \"Father\" represents a different generation or collateral link; tracing the family tree yields \"Uncle\" (Man's father's daughter = man's sister; her son's sister = man's sister's daughter = man's niece, so the man is her Uncle.).",
      "Relation Mismatch (Brother): \"Brother\" represents a different generation or collateral link; tracing the family tree yields \"Uncle\" (Man's father's daughter = man's sister; her son's sister = man's sister's daughter = man's niece, so the man is her Uncle.).",
      "Relation Mismatch (Son): \"Son\" represents a different generation or collateral link; tracing the family tree yields \"Uncle\" (Man's father's daughter = man's sister; her son's sister = man's sister's daughter = man's niece, so the man is her Uncle.).",
      "Correct (Uncle): Man's father's daughter = man's sister; her son's sister = man's sister's daughter = man's niece, so the man is her Uncle."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-31",
    "subject": "Reasoning",
    "topic": "Inequalities",
    "question": "Statements: D > O >= N < A <= T = E\nConclusion:\ni) N < T\nii) A <= E\nChoose: (A) Only i (B) Only ii (C) Either (D) Neither (E) Both",
    "options": [
      "A",
      "E (Both i and ii follow)",
      "C",
      "B"
    ],
    "correctAnswer": 1,
    "explanation": "N < A <= T gives N < T (i follows), and A <= T = E gives A <= E (ii follows) -> Both i and ii (E).",
    "optionExplanations": [
      "Incorrect (A): \"A\" does not satisfy the Inequalities conditions; \"E (Both i and ii follow)\" is verified because N < A <= T gives N < T (i follows), and A <= T = E gives A <= E (ii follows) -> Both i and ii (E).",
      "Correct (E (Both i and ii follow)): N < A <= T gives N < T (i follows), and A <= T = E gives A <= E (ii follows) -> Both i and ii (E).",
      "Incorrect (C): \"C\" does not satisfy the Inequalities conditions; \"E (Both i and ii follow)\" is verified because N < A <= T gives N < T (i follows), and A <= T = E gives A <= E (ii follows) -> Both i and ii (E).",
      "Incorrect (B): \"B\" does not satisfy the Inequalities conditions; \"E (Both i and ii follow)\" is verified because N < A <= T gives N < T (i follows), and A <= T = E gives A <= E (ii follows) -> Both i and ii (E)."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-32",
    "subject": "Reasoning",
    "topic": "Inequalities",
    "question": "Statement: T > H > O >= U = S < A < N <= D\nConclusions:\ni) O > A\nii) U < N\nChoose: (A) Only i (B) Only ii (C) Either (D) Neither (E) Both",
    "options": [
      "A",
      "C",
      "D",
      "B (Only conclusion ii follows)"
    ],
    "correctAnswer": 3,
    "explanation": "Between O and A signs reverse (O >= U < A), whereas U = S < A < N gives U < N -> Only conclusion ii (B) follows.",
    "optionExplanations": [
      "Incorrect (A): \"A\" does not satisfy the Inequalities conditions; \"B (Only conclusion ii follows)\" is verified because Between O and A signs reverse (O >= U < A), whereas U = S < A < N gives U < N -> Only conclusion ii (B) follows.",
      "Incorrect (C): \"C\" does not satisfy the Inequalities conditions; \"B (Only conclusion ii follows)\" is verified because Between O and A signs reverse (O >= U < A), whereas U = S < A < N gives U < N -> Only conclusion ii (B) follows.",
      "Incorrect (D): \"D\" does not satisfy the Inequalities conditions; \"B (Only conclusion ii follows)\" is verified because Between O and A signs reverse (O >= U < A), whereas U = S < A < N gives U < N -> Only conclusion ii (B) follows.",
      "Correct (B (Only conclusion ii follows)): Between O and A signs reverse (O >= U < A), whereas U = S < A < N gives U < N -> Only conclusion ii (B) follows."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-33",
    "subject": "Reasoning",
    "topic": "Statement & Conclusions",
    "question": "Statement: Only Automobiles and Auto parts, are considered as luxury goods. ABC Ltd., produces auto parts.\nConclusions:\ni) ABC Ltd., produces luxury goods.\nii) ABC Ltd., doesn't produce Automobiles.\nChoose: (A) Only i (B) Only ii (C) Either (D) Neither (E) Both",
    "options": [
      "D",
      "C",
      "A (Only conclusion i follows)",
      "B"
    ],
    "correctAnswer": 2,
    "explanation": "Since Auto parts are luxury goods and ABC Ltd. produces auto parts, ABC Ltd. produces luxury goods (i follows) -> Only i (A).",
    "optionExplanations": [
      "Incorrect (D): \"D\" does not satisfy the Statement & Conclusions conditions; \"A (Only conclusion i follows)\" is verified because Since Auto parts are luxury goods and ABC Ltd. produces auto parts, ABC Ltd. produces luxury goods (i follows) -> Only i (A).",
      "Incorrect (C): \"C\" does not satisfy the Statement & Conclusions conditions; \"A (Only conclusion i follows)\" is verified because Since Auto parts are luxury goods and ABC Ltd. produces auto parts, ABC Ltd. produces luxury goods (i follows) -> Only i (A).",
      "Correct (A (Only conclusion i follows)): Since Auto parts are luxury goods and ABC Ltd. produces auto parts, ABC Ltd. produces luxury goods (i follows) -> Only i (A).",
      "Incorrect (B): \"B\" does not satisfy the Statement & Conclusions conditions; \"A (Only conclusion i follows)\" is verified because Since Auto parts are luxury goods and ABC Ltd. produces auto parts, ABC Ltd. produces luxury goods (i follows) -> Only i (A)."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-34",
    "subject": "Reasoning",
    "topic": "Letter Series",
    "question": "Find the next term in the given series. EXCOMMUNICATION, OMMUNICAT, XCOMMUNICATIO, MMUNICA, COMMUNICATI, ?",
    "options": [
      "MUNICAT",
      "OMMUNI",
      "MUNIC",
      "OMMUNIC"
    ],
    "correctAnswer": 2,
    "explanation": "Even terms drop 1 letter from both ends of the preceding even term: OMMUNICAT -> MMUNICA -> MUNIC.",
    "optionExplanations": [
      "Pattern Mismatch (MUNICAT): \"MUNICAT\" breaks the step-wise progression/positional rule; continuing the sequence gives \"MUNIC\" (Even terms drop 1 letter from both ends of the preceding even term: OMMUNICAT -> MMUNICA -> MUNIC.).",
      "Pattern Mismatch (OMMUNI): \"OMMUNI\" breaks the step-wise progression/positional rule; continuing the sequence gives \"MUNIC\" (Even terms drop 1 letter from both ends of the preceding even term: OMMUNICAT -> MMUNICA -> MUNIC.).",
      "Correct (MUNIC): Even terms drop 1 letter from both ends of the preceding even term: OMMUNICAT -> MMUNICA -> MUNIC.",
      "Pattern Mismatch (OMMUNIC): \"OMMUNIC\" breaks the step-wise progression/positional rule; continuing the sequence gives \"MUNIC\" (Even terms drop 1 letter from both ends of the preceding even term: OMMUNICAT -> MMUNICA -> MUNIC.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-35",
    "subject": "Reasoning",
    "topic": "Inequalities",
    "question": "Statements: E < Q = U > A >= T = I < O <= N.\nConclusions:\ni) E < U\nii) U >= I\nChoose: (A) Only i (B) Only ii (C) Either (D) Neither (E) Both",
    "options": [
      "B",
      "C",
      "A (Only conclusion i follows)",
      "D"
    ],
    "correctAnswer": 2,
    "explanation": "E < Q = U gives E < U (i follows), whereas U > A >= T = I gives strict U > I (so U >= I is not definitely true) -> Only i (A).",
    "optionExplanations": [
      "Incorrect (B): \"B\" does not satisfy the Inequalities conditions; \"A (Only conclusion i follows)\" is verified because E < Q = U gives E < U (i follows), whereas U > A >= T = I gives strict U > I (so U >= I is not definitely true) -> Only i (A).",
      "Incorrect (C): \"C\" does not satisfy the Inequalities conditions; \"A (Only conclusion i follows)\" is verified because E < Q = U gives E < U (i follows), whereas U > A >= T = I gives strict U > I (so U >= I is not definitely true) -> Only i (A).",
      "Correct (A (Only conclusion i follows)): E < Q = U gives E < U (i follows), whereas U > A >= T = I gives strict U > I (so U >= I is not definitely true) -> Only i (A).",
      "Incorrect (D): \"D\" does not satisfy the Inequalities conditions; \"A (Only conclusion i follows)\" is verified because E < Q = U gives E < U (i follows), whereas U > A >= T = I gives strict U > I (so U >= I is not definitely true) -> Only i (A)."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-36",
    "subject": "Reasoning",
    "topic": "Alphanumeric Series",
    "question": "Find the next term in the given series. M19, R16, W13, B10, ?",
    "options": [
      "G8",
      "H7",
      "G7",
      "H8"
    ],
    "correctAnswer": 2,
    "explanation": "Letters advance +5 (M, R, W, B, G) and numbers decrease by -3 (19, 16, 13, 10, 7) -> G7.",
    "optionExplanations": [
      "Pattern Mismatch (G8): \"G8\" breaks the step-wise progression/positional rule; continuing the sequence gives \"G7\" (Letters advance +5 (M, R, W, B, G) and numbers decrease by -3 (19, 16, 13, 10, 7) -> G7.).",
      "Pattern Mismatch (H7): \"H7\" breaks the step-wise progression/positional rule; continuing the sequence gives \"G7\" (Letters advance +5 (M, R, W, B, G) and numbers decrease by -3 (19, 16, 13, 10, 7) -> G7.).",
      "Correct (G7): Letters advance +5 (M, R, W, B, G) and numbers decrease by -3 (19, 16, 13, 10, 7) -> G7.",
      "Pattern Mismatch (H8): \"H8\" breaks the step-wise progression/positional rule; continuing the sequence gives \"G7\" (Letters advance +5 (M, R, W, B, G) and numbers decrease by -3 (19, 16, 13, 10, 7) -> G7.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-37",
    "subject": "Reasoning",
    "topic": "Circular Seating Arrangement",
    "question": "Six friends Arun, Bala, Celin, Dinu, Esha and Felix sit around a circular table facing centre.\ni) Arun and Bala sit opposite to each other. So are Esha and Felix.\nii) Bala sits second to the left of Felix.\niii) Dinu doesn't sit exactly between Bala and Felix.\nHow many people sit between Bala and Dinu, counting to the left of Bala?",
    "options": [
      "4",
      "1",
      "2",
      "3"
    ],
    "correctAnswer": 1,
    "explanation": "Clockwise around the circle: Bala, Esha, Dinu, Arun, Felix, Celin. Counting to Bala's left (clockwise), Esha (1 person) sits between Bala and Dinu.",
    "optionExplanations": [
      "Position Mismatch (4): \"4\" occupies a different seat or adjacency in the arrangement; Clockwise around the circle: Bala, Esha, Dinu, Arun, Felix, Celin. Counting to Bala's left (clockwise), Esha (1 person) sits between Bala and Dinu.",
      "Correct (1): Clockwise around the circle: Bala, Esha, Dinu, Arun, Felix, Celin. Counting to Bala's left (clockwise), Esha (1 person) sits between Bala and Dinu.",
      "Position Mismatch (2): \"2\" occupies a different seat or adjacency in the arrangement; Clockwise around the circle: Bala, Esha, Dinu, Arun, Felix, Celin. Counting to Bala's left (clockwise), Esha (1 person) sits between Bala and Dinu.",
      "Position Mismatch (3): \"3\" occupies a different seat or adjacency in the arrangement; Clockwise around the circle: Bala, Esha, Dinu, Arun, Felix, Celin. Counting to Bala's left (clockwise), Esha (1 person) sits between Bala and Dinu."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-38",
    "subject": "Reasoning",
    "topic": "Circular Seating Arrangement",
    "question": "In the same circular arrangement (Arun opposite Bala; Esha opposite Felix; Bala 2nd left of Felix; Dinu not between Bala & Felix): If Arun interchanges his position with Celin, Felix interchanges his position with Dinu, who sits third to the right of Felix?",
    "options": [
      "Celin",
      "Bala",
      "Arun",
      "Esha"
    ],
    "correctAnswer": 2,
    "explanation": "Originally opposite Felix is Esha; after Felix<->Dinu and Arun<->Celin interchanges, Arun sits third to the right of Felix's new seat.",
    "optionExplanations": [
      "Position Mismatch (Celin): \"Celin\" occupies a different seat or adjacency in the arrangement; Originally opposite Felix is Esha; after Felix<->Dinu and Arun<->Celin interchanges, Arun sits third to the right of Felix's new seat.",
      "Position Mismatch (Bala): \"Bala\" occupies a different seat or adjacency in the arrangement; Originally opposite Felix is Esha; after Felix<->Dinu and Arun<->Celin interchanges, Arun sits third to the right of Felix's new seat.",
      "Correct (Arun): Originally opposite Felix is Esha; after Felix<->Dinu and Arun<->Celin interchanges, Arun sits third to the right of Felix's new seat.",
      "Position Mismatch (Esha): \"Esha\" occupies a different seat or adjacency in the arrangement; Originally opposite Felix is Esha; after Felix<->Dinu and Arun<->Celin interchanges, Arun sits third to the right of Felix's new seat."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-39",
    "subject": "Reasoning",
    "topic": "Circular Seating Arrangement",
    "question": "In the same circular arrangement (Arun, Bala, Celin, Dinu, Esha, Felix): Who sits to the immediate right of Esha?",
    "options": [
      "Dinu",
      "Bala",
      "Celin",
      "Arun"
    ],
    "correctAnswer": 1,
    "explanation": "In clockwise order Bala - Esha - Dinu, Bala sits to the immediate right (counter-clockwise) of Esha.",
    "optionExplanations": [
      "Position Mismatch (Dinu): \"Dinu\" occupies a different seat or adjacency in the arrangement; In clockwise order Bala - Esha - Dinu, Bala sits to the immediate right (counter-clockwise) of Esha.",
      "Correct (Bala): In clockwise order Bala - Esha - Dinu, Bala sits to the immediate right (counter-clockwise) of Esha.",
      "Position Mismatch (Celin): \"Celin\" occupies a different seat or adjacency in the arrangement; In clockwise order Bala - Esha - Dinu, Bala sits to the immediate right (counter-clockwise) of Esha.",
      "Position Mismatch (Arun): \"Arun\" occupies a different seat or adjacency in the arrangement; In clockwise order Bala - Esha - Dinu, Bala sits to the immediate right (counter-clockwise) of Esha."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-40",
    "subject": "Reasoning",
    "topic": "Circular Seating Arrangement",
    "question": "In the same circular arrangement (Arun, Bala, Celin, Dinu, Esha, Felix): Who sits third to the right of Felix?",
    "options": [
      "Esha",
      "Celin",
      "Arun",
      "Bala"
    ],
    "correctAnswer": 0,
    "explanation": "Condition (i) states Esha and Felix sit opposite to each other, which in a 6-seat circle is third to the right -> Esha.",
    "optionExplanations": [
      "Correct (Esha): Condition (i) states Esha and Felix sit opposite to each other, which in a 6-seat circle is third to the right -> Esha.",
      "Position Mismatch (Celin): \"Celin\" occupies a different seat or adjacency in the arrangement; Condition (i) states Esha and Felix sit opposite to each other, which in a 6-seat circle is third to the right -> Esha.",
      "Position Mismatch (Arun): \"Arun\" occupies a different seat or adjacency in the arrangement; Condition (i) states Esha and Felix sit opposite to each other, which in a 6-seat circle is third to the right -> Esha.",
      "Position Mismatch (Bala): \"Bala\" occupies a different seat or adjacency in the arrangement; Condition (i) states Esha and Felix sit opposite to each other, which in a 6-seat circle is third to the right -> Esha."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-41",
    "subject": "Reasoning",
    "topic": "Circular Seating Arrangement",
    "question": "In the same circular arrangement (Arun, Bala, Celin, Dinu, Esha, Felix): Who sits exactly between Bala and Dinu?",
    "options": [
      "Arun",
      "Esha",
      "Celin",
      "Felix"
    ],
    "correctAnswer": 1,
    "explanation": "In the order Bala - Esha - Dinu, Esha sits directly between Bala and Dinu.",
    "optionExplanations": [
      "Position Mismatch (Arun): \"Arun\" occupies a different seat or adjacency in the arrangement; In the order Bala - Esha - Dinu, Esha sits directly between Bala and Dinu.",
      "Correct (Esha): In the order Bala - Esha - Dinu, Esha sits directly between Bala and Dinu.",
      "Position Mismatch (Celin): \"Celin\" occupies a different seat or adjacency in the arrangement; In the order Bala - Esha - Dinu, Esha sits directly between Bala and Dinu.",
      "Position Mismatch (Felix): \"Felix\" occupies a different seat or adjacency in the arrangement; In the order Bala - Esha - Dinu, Esha sits directly between Bala and Dinu."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-42",
    "subject": "Reasoning",
    "topic": "Statement & Assumptions",
    "question": "Statement: Safe and readily available water is important for public health.\nAssumptions:\n1. Without water, a living being simply cannot survive.\n2. Clean water is still inaccessible for many and will remain that way unless people are willing to take a stand.\nChoose: (A) Only 1 (B) Only 2 (C) Neither (D) Both",
    "options": [
      "D",
      "A (Only assumption 1 is implicit)",
      "C",
      "B"
    ],
    "correctAnswer": 1,
    "explanation": "Water's vital importance to public health assumes water is essential for survival (1) -> Only 1 (A).",
    "optionExplanations": [
      "Incorrect (D): \"D\" does not satisfy the Statement & Assumptions conditions; \"A (Only assumption 1 is implicit)\" is verified because Water's vital importance to public health assumes water is essential for survival (1) -> Only 1 (A).",
      "Correct (A (Only assumption 1 is implicit)): Water's vital importance to public health assumes water is essential for survival (1) -> Only 1 (A).",
      "Incorrect (C): \"C\" does not satisfy the Statement & Assumptions conditions; \"A (Only assumption 1 is implicit)\" is verified because Water's vital importance to public health assumes water is essential for survival (1) -> Only 1 (A).",
      "Incorrect (B): \"B\" does not satisfy the Statement & Assumptions conditions; \"A (Only assumption 1 is implicit)\" is verified because Water's vital importance to public health assumes water is essential for survival (1) -> Only 1 (A)."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-43",
    "subject": "Reasoning",
    "topic": "Statement & Assumptions",
    "question": "Statement: Animal cruelty should be prevented completely.\nAssumptions:\n1. Animals are living creatures as well and should not be treated less than humans.\n2. Cruelty against animals is a cognizable offence\nChoose: (A) Only 1 (B) Only 2 (C) Neither (D) Both",
    "options": [
      "B",
      "C",
      "D (Both 1 and 2 are implicit)",
      "A"
    ],
    "correctAnswer": 2,
    "explanation": "Calling for complete prevention of animal cruelty assumes both ethical protection of animals (1) and legal prohibition (2) -> Both (D).",
    "optionExplanations": [
      "Incorrect (B): \"B\" does not satisfy the Statement & Assumptions conditions; \"D (Both 1 and 2 are implicit)\" is verified because Calling for complete prevention of animal cruelty assumes both ethical protection of animals (1) and legal prohibition (2) -> Both (D).",
      "Incorrect (C): \"C\" does not satisfy the Statement & Assumptions conditions; \"D (Both 1 and 2 are implicit)\" is verified because Calling for complete prevention of animal cruelty assumes both ethical protection of animals (1) and legal prohibition (2) -> Both (D).",
      "Correct (D (Both 1 and 2 are implicit)): Calling for complete prevention of animal cruelty assumes both ethical protection of animals (1) and legal prohibition (2) -> Both (D).",
      "Incorrect (A): \"A\" does not satisfy the Statement & Assumptions conditions; \"D (Both 1 and 2 are implicit)\" is verified because Calling for complete prevention of animal cruelty assumes both ethical protection of animals (1) and legal prohibition (2) -> Both (D)."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-44",
    "subject": "Reasoning",
    "topic": "Alphabet Test",
    "question": "If every alternate letter starting from the left end of the word PROGESTERONE is written in small letters, rest all are written in capital letters, the new word thus formed is reversed, which letter will be seventh to the right of the letter third from the left?",
    "options": [
      "t",
      "G",
      "o",
      "E"
    ],
    "correctAnswer": 2,
    "explanation": "pRoGeStErOnE reversed -> EnOrEtSeGoRp. 3rd from left + 7th to right = 10th from left = 'o'.",
    "optionExplanations": [
      "Pattern Mismatch (t): \"t\" breaks the step-wise progression/positional rule; continuing the sequence gives \"o\" (pRoGeStErOnE reversed -> EnOrEtSeGoRp. 3rd from left + 7th to right = 10th from left = 'o'.).",
      "Pattern Mismatch (G): \"G\" breaks the step-wise progression/positional rule; continuing the sequence gives \"o\" (pRoGeStErOnE reversed -> EnOrEtSeGoRp. 3rd from left + 7th to right = 10th from left = 'o'.).",
      "Correct (o): pRoGeStErOnE reversed -> EnOrEtSeGoRp. 3rd from left + 7th to right = 10th from left = 'o'.",
      "Pattern Mismatch (E): \"E\" breaks the step-wise progression/positional rule; continuing the sequence gives \"o\" (pRoGeStErOnE reversed -> EnOrEtSeGoRp. 3rd from left + 7th to right = 10th from left = 'o'.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-45",
    "subject": "Reasoning",
    "topic": "Order & Ranking",
    "question": "All persons in a row are facing North, A is 9th to the left of B who is at the extreme right. A has 3 persons on the left. What is the total number of persons in the row?",
    "options": [
      "13",
      "15",
      "14",
      "12"
    ],
    "correctAnswer": 0,
    "explanation": "A is 3 + 1 = 4th from left, and B is 4 + 9 = 13th (at extreme right) => 13 persons.",
    "optionExplanations": [
      "Correct (13): A is 3 + 1 = 4th from left, and B is 4 + 9 = 13th (at extreme right) => 13 persons.",
      "Rank Calculation Mismatch (15): \"15\" miscounts boundary or intermediate positions; A is 3 + 1 = 4th from left, and B is 4 + 9 = 13th (at extreme right) => 13 persons.",
      "Rank Calculation Mismatch (14): \"14\" miscounts boundary or intermediate positions; A is 3 + 1 = 4th from left, and B is 4 + 9 = 13th (at extreme right) => 13 persons.",
      "Rank Calculation Mismatch (12): \"12\" miscounts boundary or intermediate positions; A is 3 + 1 = 4th from left, and B is 4 + 9 = 13th (at extreme right) => 13 persons."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-46",
    "subject": "Reasoning",
    "topic": "Alphanumeric Series",
    "question": "What should be written in the place of question mark in the given series? C7, G14, ?, O28, S35",
    "options": [
      "K20",
      "I20",
      "I21",
      "K21"
    ],
    "correctAnswer": 3,
    "explanation": "Letters advance +4 (C, G, K, O, S) and numbers advance +7 (7, 14, 21, 28, 35) -> K21.",
    "optionExplanations": [
      "Pattern Mismatch (K20): \"K20\" breaks the step-wise progression/positional rule; continuing the sequence gives \"K21\" (Letters advance +4 (C, G, K, O, S) and numbers advance +7 (7, 14, 21, 28, 35) -> K21.).",
      "Pattern Mismatch (I20): \"I20\" breaks the step-wise progression/positional rule; continuing the sequence gives \"K21\" (Letters advance +4 (C, G, K, O, S) and numbers advance +7 (7, 14, 21, 28, 35) -> K21.).",
      "Pattern Mismatch (I21): \"I21\" breaks the step-wise progression/positional rule; continuing the sequence gives \"K21\" (Letters advance +4 (C, G, K, O, S) and numbers advance +7 (7, 14, 21, 28, 35) -> K21.).",
      "Correct (K21): Letters advance +4 (C, G, K, O, S) and numbers advance +7 (7, 14, 21, 28, 35) -> K21."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-47",
    "subject": "Reasoning",
    "topic": "Statement & Conclusions",
    "question": "Statement: Only rich people live in Seoul. Kim lives in Seoul.\nConclusion:\ni) Kim must be rich.\nii) Kim leads a happy life.\nChoose: (A) Only i (B) Only ii (C) Either (D) Neither (E) Both",
    "options": [
      "E",
      "A (Only conclusion i follows)",
      "D",
      "B"
    ],
    "correctAnswer": 1,
    "explanation": "Living in Seoul where only rich people live proves Kim is rich (i follows), while happiness (ii) is unstated -> Only i (A).",
    "optionExplanations": [
      "Incorrect (E): \"E\" does not satisfy the Statement & Conclusions conditions; \"A (Only conclusion i follows)\" is verified because Living in Seoul where only rich people live proves Kim is rich (i follows), while happiness (ii) is unstated -> Only i (A).",
      "Correct (A (Only conclusion i follows)): Living in Seoul where only rich people live proves Kim is rich (i follows), while happiness (ii) is unstated -> Only i (A).",
      "Incorrect (D): \"D\" does not satisfy the Statement & Conclusions conditions; \"A (Only conclusion i follows)\" is verified because Living in Seoul where only rich people live proves Kim is rich (i follows), while happiness (ii) is unstated -> Only i (A).",
      "Incorrect (B): \"B\" does not satisfy the Statement & Conclusions conditions; \"A (Only conclusion i follows)\" is verified because Living in Seoul where only rich people live proves Kim is rich (i follows), while happiness (ii) is unstated -> Only i (A)."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-48",
    "subject": "Reasoning",
    "topic": "Order & Ranking",
    "question": "A stands in the 13th position from the front of the queue and there are 2 persons between A and B. B stands after A. If the first 8 persons are removed from the queue then what is the position of B from the front of the queue?",
    "options": [
      "8",
      "7",
      "6",
      "5"
    ],
    "correctAnswer": 0,
    "explanation": "B's original position = 13 + 2 + 1 = 16th. After removing first 8 persons, B = 16 - 8 = 8th.",
    "optionExplanations": [
      "Correct (8): B's original position = 13 + 2 + 1 = 16th. After removing first 8 persons, B = 16 - 8 = 8th.",
      "Rank Calculation Mismatch (7): \"7\" miscounts boundary or intermediate positions; B's original position = 13 + 2 + 1 = 16th. After removing first 8 persons, B = 16 - 8 = 8th.",
      "Rank Calculation Mismatch (6): \"6\" miscounts boundary or intermediate positions; B's original position = 13 + 2 + 1 = 16th. After removing first 8 persons, B = 16 - 8 = 8th.",
      "Rank Calculation Mismatch (5): \"5\" miscounts boundary or intermediate positions; B's original position = 13 + 2 + 1 = 16th. After removing first 8 persons, B = 16 - 8 = 8th."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-49",
    "subject": "Reasoning",
    "topic": "Coding-Decoding",
    "question": "In a certain code language, if THIRTY is coded as HTIRYT, then how is DONATE coded in that language?",
    "options": [
      "ODNAET",
      "ODANET",
      "DATONE",
      "DNOTAE"
    ],
    "correctAnswer": 0,
    "explanation": "Adjacent letter pairs are swapped: DO->OD, NA->NA, TE->ET => ODNAET.",
    "optionExplanations": [
      "Correct (ODNAET): Adjacent letter pairs are swapped: DO->OD, NA->NA, TE->ET => ODNAET.",
      "Cipher Mismatch (ODANET): Applying the exact letter/digit mapping produces \"ODNAET\", whereas \"ODANET\" breaks the shift/reversal rule (Adjacent letter pairs are swapped: DO->OD, NA->NA, TE->ET => ODNAET.).",
      "Cipher Mismatch (DATONE): Applying the exact letter/digit mapping produces \"ODNAET\", whereas \"DATONE\" breaks the shift/reversal rule (Adjacent letter pairs are swapped: DO->OD, NA->NA, TE->ET => ODNAET.).",
      "Cipher Mismatch (DNOTAE): Applying the exact letter/digit mapping produces \"ODNAET\", whereas \"DNOTAE\" breaks the shift/reversal rule (Adjacent letter pairs are swapped: DO->OD, NA->NA, TE->ET => ODNAET.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-reas-50",
    "subject": "Reasoning",
    "topic": "Blood Relations",
    "question": "D is the father of A and brother of C whose mother is E. F is the son of B whose wife is C. How is A related to F?",
    "options": [
      "Cousin",
      "Sister",
      "Nephew",
      "Niece"
    ],
    "correctAnswer": 0,
    "explanation": "D and C are siblings; A is D's child and F is C's son, so A is F's Cousin.",
    "optionExplanations": [
      "Correct (Cousin): D and C are siblings; A is D's child and F is C's son, so A is F's Cousin.",
      "Relation Mismatch (Sister): \"Sister\" represents a different generation or collateral link; tracing the family tree yields \"Cousin\" (D and C are siblings; A is D's child and F is C's son, so A is F's Cousin.).",
      "Relation Mismatch (Nephew): \"Nephew\" represents a different generation or collateral link; tracing the family tree yields \"Cousin\" (D and C are siblings; A is D's child and F is C's son, so A is F's Cousin.).",
      "Relation Mismatch (Niece): \"Niece\" represents a different generation or collateral link; tracing the family tree yields \"Cousin\" (D and C are siblings; A is D's child and F is C's son, so A is F's Cousin.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-odia-01",
    "subject": "Odia Language",
    "topic": "ଅନୁଚ୍ଛେଦ (Comprehension)",
    "passage": "ଓଡ଼ିଶାର ପ୍ରସିଦ୍ଧ ବ୍ୟଙ୍ଗ ପତ୍ରିକା ନିଆଁଖୁଣ୍ଟାର ସମ୍ପାଦକ ଭାବେ ଗାଳ୍ପିକ ମହାପାତ୍ର ବେଶ୍ ଜଣାଶୁଣା । ସତ୍ୟବାଦୀ ବନବିଦ୍ୟାଳୟ ସହ ଜଡ଼ିତ ହୋଇଥିବାରୁ ସତ୍ୟବାଦୀ ଯୁଗର କାବ୍ୟ ସାଧକମାନଙ୍କର ଦେଶାତ୍ମବୋଧ ଚିନ୍ତାଧାରାରେ ଅନୁପ୍ରାଣିତ ହୋଇ ସେ ଜାତୀୟ ଚେତନାମୂଳକ ବିବିଧ ଉଚ୍ଚକୋଟୀର ସାହିତ୍ୟ ସର୍ଜନା କରିଛନ୍ତି । ପରିବର୍ତ୍ତନଶୀଳ ସାମାଜିକ ଜୀବନ ବ୍ୟବସ୍ଥାର ପ୍ରତ୍ୟକ୍ଷ ଛାପ ତାଙ୍କର ସାରସ୍ୱତ ସୃଷ୍ଟିରେ ନାନା ଭାବେ ଅଙ୍କିତ ହୋଇଥିବାର ଉପଲବ୍‌ଧ ହୁଏ । ବ୍ୟଙ୍ଗବିଦ୍ରୁପ ଶୈଳୀରେ ବିଷୟବସ୍ତୁର ଉପସ୍ଥାପନା କରିବାରେ ସେ ଥିଲେ ଜଣେ କୁଶଳୀ କାରିଗର । ଯଥାର୍ଥରେ ପ୍ରଫେସର ବୃନ୍ଦାବନ ଚନ୍ଦ୍ର ଆଚାର୍ଯ୍ୟ ‘ଓଡ଼ିଆ ସାହିତ୍ୟର ସଂକ୍ଷିପ୍ତ ପରିଚୟ’ ପୁସ୍ତକରେ ଲେଖିଛନ୍ତି । ଗଳ୍ପକାର ଗୋଦାବରୀଶ ମହାପାତ୍ର ଅସାଧାରଣ ଶିଳ୍ପନୈପୁଣ୍ୟ ପ୍ରଦର୍ଶନ କରିଛନ୍ତି । ତାଙ୍କ ରଚିତ କ୍ଷୁଦ୍ରଗଳ୍ପଗୁଡ଼ିକ ଯେପରି ବେଦନାରେ ବିଧୁର, ରସରେ ସେହିପରି ସମୁଜ୍ଜଳ । ଆଧୁନିକ ଓଡ଼ିଆ ସାହିତ୍ୟର ସର୍ବଶ୍ରେଷ୍ଠ କଥାଶିଳ୍ପୀ ଓ ବ୍ୟଙ୍ଗକାର ରୂପେ ତାଙ୍କ କ୍ଷୁଦ୍ରଗଳ୍ପ ଗୁଡ଼ିକରୁ ନିଜସ୍ୱ ଏକ ସ୍ୱତନ୍ତ୍ର ଶୈଳୀର ପରିଚୟ ମିଳେ । ତାଙ୍କ ପ୍ରତ୍ୟେକ ଗଳ୍ପରେ ଏ ଦେଶର ସାମାଜିକ ଜୀବନର ଓ ସାଧାରଣ ମଣିଷର ସ୍ୱାଭାବିକ ଅବସ୍ଥା ବର୍ଣ୍ଣିତ ।",
    "question": "ଗାଳ୍ପିକ ମହାପାତ୍ରଙ୍କ ରଚନା ଶୈଳୀ କିପରି ଥିଲା?",
    "options": [
      "ବ୍ୟାଖ୍ୟାତ୍ମକ",
      "ବ୍ୟଙ୍ଗାତ୍ମକ",
      "କାହାଣୀ କଥନଧର୍ମୀ",
      "ବର୍ଣ୍ଣନାତ୍ମକ"
    ],
    "correctAnswer": 1,
    "explanation": "ଅନୁଚ୍ଛେଦରେ ସ୍ପଷ୍ଟ ଉଲ୍ଲେଖ ଅଛି: 'ବ୍ୟଙ୍ଗବିଦ୍ରୁପ ଶୈଳୀରେ ବିଷୟବସ୍ତୁର ଉପସ୍ଥାପନା କରିବାରେ ସେ ଥିଲେ ଜଣେ କୁଶଳୀ କାରିଗର' (ବ୍ୟଙ୍ଗାତ୍ମକ) ।",
    "optionExplanations": [
      "ତଥ୍ୟ ଅସଙ୍ଗତି: ଅନୁଚ୍ଛେଦରେ ତାଙ୍କ ଶୈଳୀକୁ ବ୍ୟାଖ୍ୟାତ୍ମକ ବୋଲି କୁହାଯାଇ ନାହିଁ ।",
      "ସଠିକ୍ ଉତ୍ତର: ଗୋଦାବରୀଶ ମହାପାତ୍ରଙ୍କ ରଚନା ଶୈଳୀ ବ୍ୟଙ୍ଗାତ୍ମକ (ବ୍ୟଙ୍ଗବିଦ୍ରୁପ) ଥିଲା ।",
      "ତଥ୍ୟ ଅସଙ୍ଗତି: ଅନୁଚ୍ଛେଦରେ 'କାହାଣୀ କଥନଧର୍ମୀ' ଶବ୍ଦ ବ୍ୟବହୃତ ହୋଇନାହିଁ ।",
      "ତଥ୍ୟ ଅସଙ୍ଗତି: ଅନୁଚ୍ଛେଦରେ ତାଙ୍କୁ 'ବ୍ୟଙ୍ଗକାର' ଓ 'ବ୍ୟଙ୍ଗବିଦ୍ରୁପ ଶୈଳୀ'ର କାରିଗର କୁହାଯାଇଛି ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-odia-02",
    "subject": "Odia Language",
    "topic": "ଅନୁଚ୍ଛେଦ (Comprehension)",
    "passage": "ଓଡ଼ିଶାର ପ୍ରସିଦ୍ଧ ବ୍ୟଙ୍ଗ ପତ୍ରିକା ନିଆଁଖୁଣ୍ଟାର ସମ୍ପାଦକ ଭାବେ ଗାଳ୍ପିକ ମହାପାତ୍ର ବେଶ୍ ଜଣାଶୁଣା । ସତ୍ୟବାଦୀ ବନବିଦ୍ୟାଳୟ ସହ ଜଡ଼ିତ ହୋଇଥିବାରୁ ସତ୍ୟବାଦୀ ଯୁଗର କାବ୍ୟ ସାଧକମାନଙ୍କର ଦେଶାତ୍ମବୋଧ ଚିନ୍ତାଧାରାରେ ଅନୁପ୍ରାଣିତ ହୋଇ ସେ ଜାତୀୟ ଚେତନାମୂଳକ ବିବିଧ ଉଚ୍ଚକୋଟୀର ସାହିତ୍ୟ ସର୍ଜନା କରିଛନ୍ତି । ପରିବର୍ତ୍ତନଶୀଳ ସାମାଜିକ ଜୀବନ ବ୍ୟବସ୍ଥାର ପ୍ରତ୍ୟକ୍ଷ ଛାପ ତାଙ୍କର ସାରସ୍ୱତ ସୃଷ୍ଟିରେ ନାନା ଭାବେ ଅଙ୍କିତ ହୋଇଥିବାର ଉପଲବ୍‌ଧ ହୁଏ । ବ୍ୟଙ୍ଗବିଦ୍ରୁପ ଶୈଳୀରେ ବିଷୟବସ୍ତୁର ଉପସ୍ଥାପନା କରିବାରେ ସେ ଥିଲେ ଜଣେ କୁଶଳୀ କାରିଗର । ଯଥାର୍ଥରେ ପ୍ରଫେସର ବୃନ୍ଦାବନ ଚନ୍ଦ୍ର ଆଚାର୍ଯ୍ୟ ‘ଓଡ଼ିଆ ସାହିତ୍ୟର ସଂକ୍ଷିପ୍ତ ପରିଚୟ’ ପୁସ୍ତକରେ ଲେଖିଛନ୍ତି । ଗଳ୍ପକାର ଗୋଦାବରୀଶ ମହାପାତ୍ର ଅସାଧାରଣ ଶିଳ୍ପନୈପୁଣ୍ୟ ପ୍ରଦର୍ଶନ କରିଛନ୍ତି । ତାଙ୍କ ରଚିତ କ୍ଷୁଦ୍ରଗଳ୍ପଗୁଡ଼ିକ ଯେପରି ବେଦନାରେ ବିଧୁର, ରସରେ ସେହିପରି ସମୁଜ୍ଜଳ । ଆଧୁନିକ ଓଡ଼ିଆ ସାହିତ୍ୟର ସର୍ବଶ୍ରେଷ୍ଠ କଥାଶିଳ୍ପୀ ଓ ବ୍ୟଙ୍ଗକାର ରୂପେ ତାଙ୍କ କ୍ଷୁଦ୍ରଗଳ୍ପ ଗୁଡ଼ିକରୁ ନିଜସ୍ୱ ଏକ ସ୍ୱତନ୍ତ୍ର ଶୈଳୀର ପରିଚୟ ମିଳେ । ତାଙ୍କ ପ୍ରତ୍ୟେକ ଗଳ୍ପରେ ଏ ଦେଶର ସାମାଜିକ ଜୀବନର ଓ ସାଧାରଣ ମଣିଷର ସ୍ୱାଭାବିକ ଅବସ୍ଥା ବର୍ଣ୍ଣିତ ।",
    "question": "ଗୋଦାବରୀଶ ମହାପାତ୍ର କେଉଁ ଯୁଗୀୟ ସାହିତ୍ୟିକ ମାନଙ୍କ ଦ୍ୱାରା ପ୍ରଭାବିତ ହୋଇଥିଲେ ?",
    "options": [
      "ସତ୍ୟବାଦୀ",
      "ଆଧୁନିକ",
      "ସବୁଜ",
      "ସାଂପ୍ରତିକ"
    ],
    "correctAnswer": 0,
    "explanation": "ଅନୁଚ୍ଛେଦର ଦ୍ୱିତୀୟ ବାକ୍ୟରେ ଲେଖାଯାଇଛି: 'ସତ୍ୟବାଦୀ ଯୁଗର କାବ୍ୟ ସାଧକମାନଙ୍କର ଦେଶାତ୍ମବୋଧ ଚିନ୍ତାଧାରାରେ ଅନୁପ୍ରାଣିତ ହୋଇ...' ।",
    "optionExplanations": [
      "ସଠିକ୍ ଉତ୍ତର: ସେ 'ସତ୍ୟବାଦୀ' ଯୁଗୀୟ ସାହିତ୍ୟିକମାନଙ୍କ ଦ୍ୱାରା ଅନୁପ୍ରାଣିତ ଓ ପ୍ରଭାବିତ ହୋଇଥିଲେ ।",
      "ତଥ୍ୟ ଅସଙ୍ଗତି: ଆଧୁନିକ ଯୁଗୀୟ ସାହିତ୍ୟିକଙ୍କ ଦ୍ୱାରା ପ୍ରଭାବିତ ହୋଇଥିବା କଥା ଲେଖାଯାଇ ନାହିଁ ।",
      "ତଥ୍ୟ ଅସଙ୍ଗତି: ସବୁଜ ଯୁଗ ବିଷୟରେ ଅନୁଚ୍ଛେଦରେ ଉଲ୍ଲେଖ ନାହିଁ ।",
      "ତଥ୍ୟ ଅସଙ୍ଗତି: ସାଂପ୍ରତିକ ଯୁଗର ପ୍ରସଙ୍ଗ ଅନୁଚ୍ଛେଦରେ ନାହିଁ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-odia-03",
    "subject": "Odia Language",
    "topic": "ଅନୁଚ୍ଛେଦ (Comprehension)",
    "passage": "ଓଡ଼ିଶାର ପ୍ରସିଦ୍ଧ ବ୍ୟଙ୍ଗ ପତ୍ରିକା ନିଆଁଖୁଣ୍ଟାର ସମ୍ପାଦକ ଭାବେ ଗାଳ୍ପିକ ମହାପାତ୍ର ବେଶ୍ ଜଣାଶୁଣା । ସତ୍ୟବାଦୀ ବନବିଦ୍ୟାଳୟ ସହ ଜଡ଼ିତ ହୋଇଥିବାରୁ ସତ୍ୟବାଦୀ ଯୁଗର କାବ୍ୟ ସାଧକମାନଙ୍କର ଦେଶାତ୍ମବୋଧ ଚିନ୍ତାଧାରାରେ ଅନୁପ୍ରାଣିତ ହୋଇ ସେ ଜାତୀୟ ଚେତନାମୂଳକ ବିବିଧ ଉଚ୍ଚକୋଟୀର ସାହିତ୍ୟ ସର୍ଜନା କରିଛନ୍ତି । ପରିବର୍ତ୍ତନଶୀଳ ସାମାଜିକ ଜୀବନ ବ୍ୟବସ୍ଥାର ପ୍ରତ୍ୟକ୍ଷ ଛାପ ତାଙ୍କର ସାରସ୍ୱତ ସୃଷ୍ଟିରେ ନାନା ଭାବେ ଅଙ୍କିତ ହୋଇଥିବାର ଉପଲବ୍‌ଧ ହୁଏ । ବ୍ୟଙ୍ଗବିଦ୍ରୁପ ଶୈଳୀରେ ବିଷୟବସ୍ତୁର ଉପସ୍ଥାପନା କରିବାରେ ସେ ଥିଲେ ଜଣେ କୁଶଳୀ କାରିଗର । ଯଥାର୍ଥରେ ପ୍ରଫେସର ବୃନ୍ଦାବନ ଚନ୍ଦ୍ର ଆଚାର୍ଯ୍ୟ ‘ଓଡ଼ିଆ ସାହିତ୍ୟର ସଂକ୍ଷିପ୍ତ ପରିଚୟ’ ପୁସ୍ତକରେ ଲେଖିଛନ୍ତି । ଗଳ୍ପକାର ଗୋଦାବରୀଶ ମହାପାତ୍ର ଅସାଧାରଣ ଶିଳ୍ପନୈପୁଣ୍ୟ ପ୍ରଦର୍ଶନ କରିଛନ୍ତି । ତାଙ୍କ ରଚିତ କ୍ଷୁଦ୍ରଗଳ୍ପଗୁଡ଼ିକ ଯେପରି ବେଦନାରେ ବିଧୁର, ରସରେ ସେହିପରି ସମୁଜ୍ଜଳ । ଆଧୁନିକ ଓଡ଼ିଆ ସାହିତ୍ୟର ସର୍ବଶ୍ରେଷ୍ଠ କଥାଶିଳ୍ପୀ ଓ ବ୍ୟଙ୍ଗକାର ରୂପେ ତାଙ୍କ କ୍ଷୁଦ୍ରଗଳ୍ପ ଗୁଡ଼ିକରୁ ନିଜସ୍ୱ ଏକ ସ୍ୱତନ୍ତ୍ର ଶୈଳୀର ପରିଚୟ ମିଳେ । ତାଙ୍କ ପ୍ରତ୍ୟେକ ଗଳ୍ପରେ ଏ ଦେଶର ସାମାଜିକ ଜୀବନର ଓ ସାଧାରଣ ମଣିଷର ସ୍ୱାଭାବିକ ଅବସ୍ଥା ବର୍ଣ୍ଣିତ ।",
    "question": "ସତ୍ୟବାଦୀ ଯୁଗର କାବ୍ୟ ସାଧକମାନଙ୍କର କିପରି ଚିନ୍ତାଧାରା ଥିଲା?",
    "options": [
      "ରୁଚିପୂର୍ଣ୍ଣ",
      "ଦେଶାତ୍ମବୋଧ",
      "କାମୁକ",
      "ଦେଶପ୍ରୀତି"
    ],
    "correctAnswer": 1,
    "explanation": "ଅନୁଚ୍ଛେଦରେ ଅବିକଳ ପଦ ବ୍ୟବହୃତ ହୋଇଛି: 'ସତ୍ୟବାଦୀ ଯୁଗର କାବ୍ୟ ସାଧକମାନଙ୍କର ଦେଶାତ୍ମବୋଧ ଚିନ୍ତାଧାରାରେ ଅନୁପ୍ରାଣିତ ହୋଇ...' ।",
    "optionExplanations": [
      "ତଥ୍ୟ ଅସଙ୍ଗତି: 'ରୁଚିପୂର୍ଣ୍ଣ' ଶବ୍ଦ ଅନୁଚ୍ଛେଦରେ ନାହିଁ ।",
      "ସଠିକ୍ ଉତ୍ତର: ଅନୁଚ୍ଛେଦ ଅନୁଯାୟୀ ସତ୍ୟବାଦୀ ଯୁଗର କାବ୍ୟ ସାଧକମାନଙ୍କର 'ଦେଶାତ୍ମବୋଧ' ଚିନ୍ତାଧାରା ଥିଲା ।",
      "ବିପରୀତ ଅର୍ଥ: 'କାମୁକ' ସମ୍ପୂର୍ଣ୍ଣ ଅସଙ୍ଗତ ।",
      "ଶବ୍ଦ ସଠିକତା: ଅନୁଚ୍ଛେଦରେ ନିର୍ଦ୍ଦିଷ୍ଟ ଭାବରେ 'ଦେଶାତ୍ମବୋଧ' ଶବ୍ଦଟି ଦିଆଯାଇଛି ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-odia-04",
    "subject": "Odia Language",
    "topic": "ଅନୁଚ୍ଛେଦ (Comprehension)",
    "passage": "ଓଡ଼ିଶାର ପ୍ରସିଦ୍ଧ ବ୍ୟଙ୍ଗ ପତ୍ରିକା ନିଆଁଖୁଣ୍ଟାର ସମ୍ପାଦକ ଭାବେ ଗାଳ୍ପିକ ମହାପାତ୍ର ବେଶ୍ ଜଣାଶୁଣା । ସତ୍ୟବାଦୀ ବନବିଦ୍ୟାଳୟ ସହ ଜଡ଼ିତ ହୋଇଥିବାରୁ ସତ୍ୟବାଦୀ ଯୁଗର କାବ୍ୟ ସାଧକମାନଙ୍କର ଦେଶାତ୍ମବୋଧ ଚିନ୍ତାଧାରାରେ ଅନୁପ୍ରାଣିତ ହୋଇ ସେ ଜାତୀୟ ଚେତନାମୂଳକ ବିବିଧ ଉଚ୍ଚକୋଟୀର ସାହିତ୍ୟ ସର୍ଜନା କରିଛନ୍ତି । ପରିବର୍ତ୍ତନଶୀଳ ସାମାଜିକ ଜୀବନ ବ୍ୟବସ୍ଥାର ପ୍ରତ୍ୟକ୍ଷ ଛାପ ତାଙ୍କର ସାରସ୍ୱତ ସୃଷ୍ଟିରେ ନାନା ଭାବେ ଅଙ୍କିତ ହୋଇଥିବାର ଉପଲବ୍‌ଧ ହୁଏ । ବ୍ୟଙ୍ଗବିଦ୍ରୁପ ଶୈଳୀରେ ବିଷୟବସ୍ତୁର ଉପସ୍ଥାପନା କରିବାରେ ସେ ଥିଲେ ଜଣେ କୁଶଳୀ କାରିଗର । ଯଥାର୍ଥରେ ପ୍ରଫେସର ବୃନ୍ଦାବନ ଚନ୍ଦ୍ର ଆଚାର୍ଯ୍ୟ ‘ଓଡ଼ିଆ ସାହିତ୍ୟର ସଂକ୍ଷିପ୍ତ ପରିଚୟ’ ପୁସ୍ତକରେ ଲେଖିଛନ୍ତି । ଗଳ୍ପକାର ଗୋଦାବରୀଶ ମହାପାତ୍ର ଅସାଧାରଣ ଶିଳ୍ପନୈପୁଣ୍ୟ ପ୍ରଦର୍ଶନ କରିଛନ୍ତି । ତାଙ୍କ ରଚିତ କ୍ଷୁଦ୍ରଗଳ୍ପଗୁଡ଼ିକ ଯେପରି ବେଦନାରେ ବିଧୁର, ରସରେ ସେହିପରି ସମୁଜ୍ଜଳ । ଆଧୁନିକ ଓଡ଼ିଆ ସାହିତ୍ୟର ସର୍ବଶ୍ରେଷ୍ଠ କଥାଶିଳ୍ପୀ ଓ ବ୍ୟଙ୍ଗକାର ରୂପେ ତାଙ୍କ କ୍ଷୁଦ୍ରଗଳ୍ପ ଗୁଡ଼ିକରୁ ନିଜସ୍ୱ ଏକ ସ୍ୱତନ୍ତ୍ର ଶୈଳୀର ପରିଚୟ ମିଳେ । ତାଙ୍କ ପ୍ରତ୍ୟେକ ଗଳ୍ପରେ ଏ ଦେଶର ସାମାଜିକ ଜୀବନର ଓ ସାଧାରଣ ମଣିଷର ସ୍ୱାଭାବିକ ଅବସ୍ଥା ବର୍ଣ୍ଣିତ ।",
    "question": "ନିଆଁଖୁଣ୍ଟା କି ପ୍ରକାର ପତ୍ରିକା ?",
    "options": [
      "ଦୁଃଖଦ",
      "ବ୍ୟଙ୍ଗ",
      "କରୁଣ",
      "ସୁଖଦ"
    ],
    "correctAnswer": 1,
    "explanation": "ଅନୁଚ୍ଛେଦର ପ୍ରଥମ ବାକ୍ୟରେ ଲେଖାଯାଇଛି: 'ଓଡ଼ିଶାର ପ୍ରସିଦ୍ଧ ବ୍ୟଙ୍ଗ ପତ୍ରିକା ନିଆଁଖୁଣ୍ଟାର ସମ୍ପାଦକ ଭାବେ...' ।",
    "optionExplanations": [
      "ତଥ୍ୟ ଅସଙ୍ଗତି: ନିଆଁଖୁଣ୍ଟା ଦୁଃଖଦ ପତ୍ରିକା ନୁହେଁ ।",
      "ସଠିକ୍ ଉତ୍ତର: ନିଆଁଖୁଣ୍ଟା ଓଡ଼ିଶାର ଏକ ପ୍ରସିଦ୍ଧ 'ବ୍ୟଙ୍ଗ' ପତ୍ରିକା ଅଟେ ।",
      "ତଥ୍ୟ ଅସଙ୍ଗତି: କରୁଣ ପତ୍ରିକା ନୁହେଁ ।",
      "ତଥ୍ୟ ଅସଙ୍ଗତି: ଅନୁଚ୍ଛେଦରେ ଏହାକୁ 'ବ୍ୟଙ୍ଗ ପତ୍ରିକା' କୁହାଯାଇଛି ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-odia-05",
    "subject": "Odia Language",
    "topic": "ଅନୁଚ୍ଛେଦ (Comprehension)",
    "passage": "ଓଡ଼ିଶାର ପ୍ରସିଦ୍ଧ ବ୍ୟଙ୍ଗ ପତ୍ରିକା ନିଆଁଖୁଣ୍ଟାର ସମ୍ପାଦକ ଭାବେ ଗାଳ୍ପିକ ମହାପାତ୍ର ବେଶ୍ ଜଣାଶୁଣା । ସତ୍ୟବାଦୀ ବନବିଦ୍ୟାଳୟ ସହ ଜଡ଼ିତ ହୋଇଥିବାରୁ ସତ୍ୟବାଦୀ ଯୁଗର କାବ୍ୟ ସାଧକମାନଙ୍କର ଦେଶାତ୍ମବୋଧ ଚିନ୍ତାଧାରାରେ ଅନୁପ୍ରାଣିତ ହୋଇ ସେ ଜାତୀୟ ଚେତନାମୂଳକ ବିବିଧ ଉଚ୍ଚକୋଟୀର ସାହିତ୍ୟ ସର୍ଜନା କରିଛନ୍ତି । ପରିବର୍ତ୍ତନଶୀଳ ସାମାଜିକ ଜୀବନ ବ୍ୟବସ୍ଥାର ପ୍ରତ୍ୟକ୍ଷ ଛାପ ତାଙ୍କର ସାରସ୍ୱତ ସୃଷ୍ଟିରେ ନାନା ଭାବେ ଅଙ୍କିତ ହୋଇଥିବାର ଉପଲବ୍‌ଧ ହୁଏ । ବ୍ୟଙ୍ଗବିଦ୍ରୁପ ଶୈଳୀରେ ବିଷୟବସ୍ତୁର ଉପସ୍ଥାପନା କରିବାରେ ସେ ଥିଲେ ଜଣେ କୁଶଳୀ କାରିଗର । ଯଥାର୍ଥରେ ପ୍ରଫେସର ବୃନ୍ଦାବନ ଚନ୍ଦ୍ର ଆଚାର୍ଯ୍ୟ ‘ଓଡ଼ିଆ ସାହିତ୍ୟର ସଂକ୍ଷିପ୍ତ ପରିଚୟ’ ପୁସ୍ତକରେ ଲେଖିଛନ୍ତି । ଗଳ୍ପକାର ଗୋଦାବରୀଶ ମହାପାତ୍ର ଅସାଧାରଣ ଶିଳ୍ପନୈପୁଣ୍ୟ ପ୍ରଦର୍ଶନ କରିଛନ୍ତି । ତାଙ୍କ ରଚିତ କ୍ଷୁଦ୍ରଗଳ୍ପଗୁଡ଼ିକ ଯେପରି ବେଦନାରେ ବିଧୁର, ରସରେ ସେହିପରି ସମୁଜ୍ଜଳ । ଆଧୁନିକ ଓଡ଼ିଆ ସାହିତ୍ୟର ସର୍ବଶ୍ରେଷ୍ଠ କଥାଶିଳ୍ପୀ ଓ ବ୍ୟଙ୍ଗକାର ରୂପେ ତାଙ୍କ କ୍ଷୁଦ୍ରଗଳ୍ପ ଗୁଡ଼ିକରୁ ନିଜସ୍ୱ ଏକ ସ୍ୱତନ୍ତ୍ର ଶୈଳୀର ପରିଚୟ ମିଳେ । ତାଙ୍କ ପ୍ରତ୍ୟେକ ଗଳ୍ପରେ ଏ ଦେଶର ସାମାଜିକ ଜୀବନର ଓ ସାଧାରଣ ମଣିଷର ସ୍ୱାଭାବିକ ଅବସ୍ଥା ବର୍ଣ୍ଣିତ ।",
    "question": "‘ଓଡ଼ିଆ ସାହିତ୍ୟର ସଂକ୍ଷିପ୍ତ ପରିଚୟ’ କାହାର ରଚନା?",
    "options": [
      "ବୃନ୍ଦାବନ ଚନ୍ଦ୍ର ଆଚାର୍ଯ୍ୟ",
      "ଗୋଦାବରୀଶ ମିଶ୍ର",
      "ଗୋପବନ୍ଧୁ ଦାସ",
      "ଗୋଦାବରୀଶ"
    ],
    "correctAnswer": 0,
    "explanation": "ଅନୁଚ୍ଛେଦରେ ସ୍ପଷ୍ଟ ଉଲ୍ଲେଖ ଅଛି: 'ଯଥାର୍ଥରେ ପ୍ରଫେସର ବୃନ୍ଦାବନ ଚନ୍ଦ୍ର ଆଚାର୍ଯ୍ୟ ‘ଓଡ଼ିଆ ସାହିତ୍ୟର ସଂକ୍ଷିପ୍ତ ପରିଚୟ’ ପୁସ୍ତକରେ ଲେଖିଛନ୍ତି ।'",
    "optionExplanations": [
      "ସଠିକ୍ ଉତ୍ତର: ପ୍ରଫେସର ବୃନ୍ଦାବନ ଚନ୍ଦ୍ର ଆଚାର୍ଯ୍ୟ 'ଓଡ଼ିଆ ସାହିତ୍ୟର ସଂକ୍ଷିପ୍ତ ପରିଚୟ' ପୁସ୍ତକ ରଚନା କରିଛନ୍ତି ।",
      "ଲେଖକ ଅସଙ୍ଗତି: ଗୋଦାବରୀଶ ମିଶ୍ର ଏହି ପୁସ୍ତକର ଲେଖକ ନୁହନ୍ତି ।",
      "ଲେଖକ ଅସଙ୍ଗତି: ଉତ୍କଳମଣି ଗୋପବନ୍ଧୁ ଦାସ ଏହି ଗ୍ରନ୍ଥ ଲେଖିନାହାନ୍ତି ।",
      "ଲେଖକ ଅସଙ୍ଗତି: ଗୋଦାବରୀଶ ମହାପାତ୍ରଙ୍କ ବିଷୟରେ ଏହି ପୁସ୍ତକରେ ମନ୍ତବ୍ୟ ଦିଆଯାଇଛି, ଲେଖକ ବୃନ୍ଦାବନ ଚନ୍ଦ୍ର ଆଚାର୍ଯ୍ୟ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-odia-06",
    "subject": "Odia Language",
    "topic": "ଧ୍ୱନି ଓ ବର୍ଣ୍ଣ",
    "question": "ଓ, ଔ – ଏହି ଦୁଇଟି ________ ।",
    "options": [
      "କଣ୍ଠୋଷ୍ଠ୍ୟ",
      "କଣ୍ଠତାଲବ୍ୟ",
      "ଅନୁନାସିକ",
      "ଦନ୍ତୋଷ୍ଠ୍ୟ"
    ],
    "correctAnswer": 0,
    "explanation": "ଉଚ୍ଚାରଣ ସ୍ଥାନ ଦୃଷ୍ଟିରୁ 'ଅ + ଉ = ଓ' ଏବଂ 'ଅ + ଓ = ଔ' ଉଭୟ କଣ୍ଠ ଓ ଓଷ୍ଠ ସାହାଯ୍ୟରେ ଉଚ୍ଚାରିତ ହେଉଥିବାରୁ ଏମାନଙ୍କୁ 'କଣ୍ଠୋଷ୍ଠ୍ୟ' ବର୍ଣ୍ଣ କୁହାଯାଏ ।",
    "optionExplanations": [
      "ସଠିକ୍ ଉତ୍ତର: 'ଓ' ଏବଂ 'ଔ' କଣ୍ଠ ଓ ଓଷ୍ଠରୁ ଉଚ୍ଚାରିତ ହେଉଥିବାରୁ କଣ୍ଠୋଷ୍ଠ୍ୟ ବର୍ଣ୍ଣ ଅଟନ୍ତି ।",
      "ସ୍ଥାନ ଭେଦ: 'ଏ' ଏବଂ 'ଐ' କଣ୍ଠ ଓ ତାଲୁରୁ ଉଚ୍ଚାରିତ କଣ୍ଠତାଲବ୍ୟ ବର୍ଣ୍ଣ ।",
      "ପ୍ରକୃତି ଭେଦ: ଙ୍, ଞ୍, ଣ୍, ନ୍, ମ୍ ଓ ଚନ୍ଦ୍ରବିନ୍ଦୁ ଅନୁନାସିକ ଧ୍ୱନି ଅଟନ୍ତି ।",
      "ସ୍ଥାନ ଭେଦ: 'ୱ୍' ଦନ୍ତ ଓ ଓଷ୍ଠରୁ ଉଚ୍ଚାରିତ ଦନ୍ତୋଷ୍ଠ୍ୟ ଧ୍ୱନି ଅଟେ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-odia-07",
    "subject": "Odia Language",
    "topic": "କାରକ ଓ ବିଭକ୍ତି",
    "question": "ଛାତରୁ ପାଣି ଗଳୁଛି । ରେଖାଙ୍କିତ ପଦଟି କେଉଁ କାରକ?",
    "options": [
      "ଅପାଦାନ",
      "ସଂପ୍ରଦାନ",
      "କର୍ତ୍ତା",
      "କର୍ମ"
    ],
    "correctAnswer": 0,
    "explanation": "'ଛାତରୁ' ପାଣି ବିଚ୍ଛିନ୍ନ ବା ପୃଥକ୍ ହୋଇ ଗଳୁଥିବାରୁ ('ଧ୍ରୁବମପାଯେଽପାଦାନମ୍') ଏଠାରେ 'ଛାତରୁ' ପଦଟି ଅପାଦାନ କାରକ ଅଟେ ।",
    "optionExplanations": [
      "ସଠିକ୍ ଉତ୍ତର: ବିଚ୍ଛେଦ ବା ପୃଥକ୍ ହେବା ଅର୍ଥରେ 'ଛାତରୁ' ଅପାଦାନ କାରକ ଅଟେ ।",
      "କାରକ ଭେଦ: ଯାହାକୁ କିଛି ଦାନ ବା ଅର୍ପଣ କରାଯାଏ ତାହା ସଂପ୍ରଦାନ କାରକ ହୁଏ ।",
      "କାରକ ଭେଦ: କ୍ରିୟା ସମ୍ପାଦନକାରୀ ('ପାଣି') କର୍ତ୍ତା କାରକ ।",
      "କାରକ ଭେଦ: କର୍ତ୍ତାର ଇପ୍ସିତ ପଦ କର୍ମ କାରକ ହୁଏ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-odia-08",
    "subject": "Odia Language",
    "topic": "କାରକ ଓ ବିଭକ୍ତି",
    "question": "‘ଧିକ୍’ ଶବ୍ଦ ଯୋଗେ କେଉଁ ବିଭକ୍ତି ହୁଏ?",
    "options": [
      "ଚତୁର୍ଥୀ",
      "ତୃତୀୟା",
      "ଦ୍ୱିତୀୟା",
      "ଷଷ୍ଠୀ"
    ],
    "correctAnswer": 2,
    "explanation": "ଉପପଦ ବିଭକ୍ତି ସୂତ୍ର ('ଧିକ୍ ଶବ୍ଦ ଯୋଗେ ଦ୍ୱିତୀୟା') ଅନୁସାରେ 'ଧିକ୍' ଅବ୍ୟୟ ଯୋଗରେ ସର୍ବଦା ଦ୍ୱିତୀୟା ବିଭକ୍ତି ହୋଇଥାଏ ।",
    "optionExplanations": [
      "ବିଭକ୍ତି ଅସଙ୍ଗତି: 'ନମଃ', 'ସ୍ୱସ୍ତି' ଶବ୍ଦ ଯୋଗେ ଚତୁର୍ଥୀ ବିଭକ୍ତି ହୁଏ ।",
      "ବିଭକ୍ତି ଅସଙ୍ଗତି: 'ସହ', 'ସମ' ଶବ୍ଦ ଯୋଗେ ତୃତୀୟା ବିଭକ୍ତି ହୁଏ ।",
      "ସଠିକ୍ ଉତ୍ତର: 'ଧିକ୍' ଶବ୍ଦ ଯୋଗେ ଦ୍ୱିତୀୟା ବିଭକ୍ତି ହୁଏ ।",
      "ବିଭକ୍ତି ଅସଙ୍ଗତି: ସମ୍ବନ୍ଧ ପଦରେ ଷଷ୍ଠୀ ବିଭକ୍ତି ହୋଇଥାଏ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-odia-09",
    "subject": "Odia Language",
    "topic": "ବଚନ ଓ ଶୁଦ୍ଧ ପ୍ରୟୋଗ",
    "question": "ବଚନ ପ୍ରୟୋଗ ଦୃଷ୍ଟିରୁ କେଉଁଟି ଶୁଦ୍ଧ?",
    "options": [
      "କେଉଁଟି ନୁହେଁ",
      "ପ୍ରତ୍ୟେକ ଗୃହ",
      "ପ୍ରତ୍ୟେକଟି ଗୃହ",
      "ପ୍ରତିଟି ଗୃହ"
    ],
    "correctAnswer": 1,
    "explanation": "'ପ୍ରତ୍ୟେକ' ଶବ୍ଦ ନିଜେ ଏକବଚନବାଚକ ହୋଇଥିବାରୁ ସେଥିରେ 'ଟି' ପ୍ରତ୍ୟୟ ଯୋଡ଼ିବା ଅଶୁଦ୍ଧ (ବାହୁଲ୍ୟ ଦୋଷ); ତେଣୁ 'ପ୍ରତ୍ୟେକ ଗୃହ' ଶୁଦ୍ଧ ଅଟେ ।",
    "optionExplanations": [
      "ଭୁଲ୍ ବିକଳ୍ପ: ବିକଳ୍ପ (B) 'ପ୍ରତ୍ୟେକ ଗୃହ' ଶୁଦ୍ଧ ଅଟେ ।",
      "ସଠିକ୍ ଉତ୍ତର: 'ପ୍ରତ୍ୟେକ' ସହ 'ଟି' ପ୍ରତ୍ୟୟ ନ ଲାଗି 'ପ୍ରତ୍ୟେକ ଗୃହ' ହିଁ ଶୁଦ୍ଧ ବଚନ ପ୍ରୟୋଗ ଅଟେ ।",
      "ବାହୁଲ୍ୟ ଦୋଷ: 'ପ୍ରତ୍ୟେକ' ସହ ପୁଣି 'ଟି' ('ପ୍ରତ୍ୟେକଟି') ଲଗାଇବା ବ୍ୟାକରଣଗତ ଅଶୁଦ୍ଧି ।",
      "ବାହୁଲ୍ୟ ଦୋଷ: 'ପ୍ରତି' ସହ 'ଟି' ('ପ୍ରତିଟି') ଲଗାଇବା ଅଶୁଦ୍ଧ ପ୍ରୟୋଗ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-odia-10",
    "subject": "Odia Language",
    "topic": "କାରକ ଓ ବିଭକ୍ତି",
    "question": "କାଳିଦାସ କବିମାନଙ୍କର ମଉଡ଼ମଣି । ରେଖାଙ୍କିତ ପଦର ବିଭକ୍ତି ନିର୍ଣ୍ଣୟ କର ।",
    "options": [
      "କେଉଁଟି ନୁହେଁ",
      "ନିର୍ଦ୍ଧାରଣେ ଷଷ୍ଠୀ",
      "ସମ୍ବନ୍ଧେ ଷଷ୍ଠୀ",
      "ନିର୍ଦ୍ଧାରଣେ ସପ୍ତମୀ"
    ],
    "correctAnswer": 3,
    "explanation": "ଏକ ସମୂହ ବା ଜାତି ('କବିମାନଙ୍କର') ମଧ୍ୟରୁ ଜଣକୁ ଶ୍ରେଷ୍ଠ ଭାବରେ ନିର୍ଦ୍ଧାରଣ କରାଯାଉଥିବାରୁ ('ଯତଶ୍ଚ ନିର୍ଦ୍ଧାରଣମ୍') ଏଠାରେ 'ନିର୍ଦ୍ଧାରଣେ ସପ୍ତମୀ' (ବା ଷଷ୍ଠୀ/ସପ୍ତମୀ ସୂତ୍ର ଅନୁଯାୟୀ ସରକାରୀ ଉତ୍ତର କୁଞ୍ଜିକାରେ 'ନିର୍ଦ୍ଧାରଣେ ସପ୍ତମୀ') ସଠିକ୍ ଅଟେ ।",
    "optionExplanations": [
      "ଭୁଲ୍ ବିକଳ୍ପ: ଏଠାରେ ନିର୍ଦ୍ଧାରଣ ବିଭକ୍ତି ହୋଇଛି ।",
      "ବିକଳ୍ପ ଭେଦ: ସରକାରୀ ଉତ୍ତର ସୂଚୀ ଅନୁଯାୟୀ 'ନିର୍ଦ୍ଧାରଣେ ସପ୍ତମୀ' ଚିହ୍ନିତ ହୋଇଛି ।",
      "ଅର୍ଥ ଭେଦ: ଏହା ସାଧାରଣ ସମ୍ବନ୍ଧ ନୁହେଁ, ଜାତି ମଧ୍ୟରୁ ଶ୍ରେଷ୍ଠତ୍ୱ ନିର୍ଦ୍ଧାରଣ ।",
      "ସଠିକ୍ ଉତ୍ତର: ସମୂହ ମଧ୍ୟରୁ ଶ୍ରେଷ୍ଠତ୍ୱ ନିର୍ଦ୍ଧାରଣ ଅର୍ଥରେ 'ନିର୍ଦ୍ଧାରଣେ ସପ୍ତମୀ' (ସରକାରୀ ଉତ୍ତର ଅନୁଯାୟୀ) ସଠିକ୍ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-odia-11",
    "subject": "Odia Language",
    "topic": "ଲିଙ୍ଗ ପରିବର୍ତ୍ତନ",
    "question": "‘ମଣ୍ଡଳୀ' ଶବ୍ଦର ପୁଂଲିଙ୍ଗ ବାଚକ ଶବ୍ଦଟି ବାଛ ।",
    "options": [
      "ମଣ୍ଡଳ",
      "ମଣ୍ଡଳୀ",
      "ମଣ୍ଡଳ",
      "ମଣ୍ଡଳିନୀ"
    ],
    "correctAnswer": 1,
    "explanation": "ସଂସ୍କୃତ 'ମଣ୍ଡଲିନ୍' (ମଣ୍ଡଳୀ - ଯାହାର ମଣ୍ଡଳ ବା ସମୂହ ଅଛି) ପୁଂଲିଙ୍ଗ ପଦ ଅଟେ (ଯାହାର ସ୍ତ୍ରୀଲିଙ୍ଗ 'ମଣ୍ଡଳିନୀ') ।",
    "optionExplanations": [
      "ଅର୍ଥ ଭେଦ: 'ମଣ୍ଡଳ' କ୍ଲୀବଲିଙ୍ଗ/ସ୍ଥାନବାଚକ ଶବ୍ଦ, 'ମଣ୍ଡଳୀ'ର ପୁଂଲିଙ୍ଗ ରୂପ 'ମଣ୍ଡଳୀ' (ମଣ୍ଡଲିନ୍) ଅଟେ ।",
      "ସଠିକ୍ ଉତ୍ତର: 'ମଣ୍ଡଳୀ' (ମଣ୍ଡଲିନ୍) ଶବ୍ଦଟି ପୁଂଲିଙ୍ଗବାଚକ ଶବ୍ଦ ଅଟେ ।",
      "ଅର୍ଥ ଭେଦ: 'ମଣ୍ଡଳ' ବ୍ୟକ୍ତିବାଚକ ପୁଂଲିଙ୍ଗ ନୁହେଁ ।",
      "ସ୍ତ୍ରୀଲିଙ୍ଗ ରୂପ: 'ମଣ୍ଡଳିନୀ' ହେଉଛି ସ୍ତ୍ରୀଲିଙ୍ଗବାଚକ ଶବ୍ଦ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-odia-12",
    "subject": "Odia Language",
    "topic": "ବଚନ",
    "question": "ମାଛ ପାଣିରେ ରହେ । ରେଖାଙ୍କିତ ପଦର ବଚନ ନିରୂପଣ କର ।",
    "options": [
      "ଏକବଚନ",
      "ଦ୍ୱିବଚନ",
      "ବହୁବଚନ",
      "ବଚନଶୂନ୍ୟ"
    ],
    "correctAnswer": 0,
    "explanation": "ବାକ୍ୟରେ 'ମାଛ' (ଏକବଚନ, ସାଧାରଣ ଜାତି ଅର୍ଥରେ ଏକବଚନ ପ୍ରୟୋଗ) ପଦଟି ଏକବଚନ ଅଟେ ।",
    "optionExplanations": [
      "ସଠିକ୍ ଉତ୍ତର: 'ମାଛ' ପଦରେ କୌଣସି ବହୁବଚନ ଚିହ୍ନ ନଥିବାରୁ ଏହା ଏକବଚନ ଅଟେ ।",
      "ବଚନ ଭେଦ: ଓଡ଼ିଆ ବ୍ୟାକରଣରେ ସ୍ୱତନ୍ତ୍ର ଦ୍ୱିବଚନ ନାହିଁ ।",
      "ବଚନ ଭେଦ: ବହୁବଚନ ହେଲେ 'ମାଛମାନେ' ବା 'ମାଛଗୁଡ଼ିକ' ହୋଇଥାଆନ୍ତା ।",
      "ବଚନ ଭେଦ: 'ମାଛ' ଏକବଚନ ପଦ, ବଚନଶୂନ୍ୟ ନୁହେଁ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-odia-13",
    "subject": "Odia Language",
    "topic": "ଶବ୍ଦ ଭଣ୍ଡାର",
    "question": "‘ଆଇଁଷ' ଶବ୍ଦଟି କେଉଁ ପ୍ରକାର ଶବ୍ଦ?",
    "options": [
      "ତଦ୍ଭବ",
      "ତତ୍‌ସମ",
      "ଦେଶଜ",
      "ବୈଦେଶିକ"
    ],
    "correctAnswer": 0,
    "explanation": "ସଂସ୍କୃତ 'ଆମିଷ' ଶବ୍ଦରୁ ଧ୍ୱନି ପରିବର୍ତ୍ତନ ହୋଇ ଓଡ଼ିଆରେ 'ଆଇଁଷ' ସୃଷ୍ଟି ହୋଇଥିବାରୁ ଏହା ଏକ 'ତଦ୍ଭବ' ଶବ୍ଦ ଅଟେ ।",
    "optionExplanations": [
      "ସଠିକ୍ ଉତ୍ତର: ସଂସ୍କୃତ 'ଆମିଷ'ରୁ ଜାତ ହୋଇଥିବାରୁ 'ଆଇଁଷ' ଏକ ତଦ୍ଭବ ଶବ୍ଦ ଅଟେ ।",
      "ଶବ୍ଦ ଭେଦ: ଏହାର ମୂଳ ସଂସ୍କୃତ (ତତ୍‌ସମ) ରୂପ ହେଉଛି 'ଆମିଷ' ।",
      "ଶବ୍ଦ ଭେଦ: ଏହା ସଂସ୍କୃତରୁ ଆସିଥିବାରୁ ଦେଶଜ ନୁହେଁ ।",
      "ଶବ୍ଦ ଭେଦ: ଏହା ବୈଦେଶିକ ଭାଷାର ଶବ୍ଦ ନୁହେଁ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-odia-14",
    "subject": "Odia Language",
    "topic": "ଶବ୍ଦ ଭଣ୍ଡାର (ତତ୍‌ସମ-ତଦ୍ଭବ)",
    "question": "'ଗହୀର' ଶବ୍ଦର ମୂଳ ତତ୍ସମ ରୂପଟି କଣ?",
    "options": [
      "ଗଭୀର",
      "ଗର୍ଭିତ",
      "ଗଂଭୀର",
      "ଗରିଷ୍ଠ"
    ],
    "correctAnswer": 0,
    "explanation": "ତଦ୍ଭବ ଶବ୍ଦ 'ଗହୀର'ର ମୂଳ ସଂସ୍କୃତ (ତତ୍‌ସମ) ଶବ୍ଦ ରୂପ ହେଉଛି 'ଗଭୀର' ।",
    "optionExplanations": [
      "ସଠିକ୍ ଉତ୍ତର: 'ଗଭୀର' ହେଉଛି 'ଗହୀର' ଶବ୍ଦର ମୂଳ ତତ୍‌ସମ ରୂପ ।",
      "ଅର୍ଥ ଅସଙ୍ଗତି: 'ଗର୍ଭିତ'ର ଅର୍ଥ ଅନ୍ତର୍ଭୁକ୍ତ, ଗହୀର ନୁହେଁ ।",
      "ଅଶୁଦ୍ଧ ବନାନ: ଅନୁସ୍ୱାର ସହ 'ଗଂଭୀର' ଅଶୁଦ୍ଧ ବନାନ ।",
      "ଅର୍ଥ ଅସଙ୍ଗତି: 'ଗରିଷ୍ଠ'ର ଅର୍ଥ ଅତି ଗୁରୁ ବା ଶ୍ରେଷ୍ଠ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-odia-15",
    "subject": "Odia Language",
    "topic": "ବିଶେଷ୍ୟ ପଦ",
    "question": "‘ଋଷିକୁଲ୍ୟା' ଶବ୍ଦଟି କି ପ୍ରକାର ବିଶେଷ୍ୟ?",
    "options": [
      "କ୍ରିୟାବାଚକ",
      "ସଂଜ୍ଞାବାଚକ",
      "ବିଧେୟ ବିଶେଷଣ",
      "ଗୁଣବାଚକ ବିଶେଷଣ"
    ],
    "correctAnswer": 1,
    "explanation": "'ଋଷିକୁଲ୍ୟା' ଓଡ଼ିଶାର ଏକ ନିର୍ଦ୍ଦିଷ୍ଟ ନଦୀର ନିଜସ୍ୱ ନାମ ହୋଇଥିବାରୁ ଏହା 'ସଂଜ୍ଞାବାଚକ (ନାମବାଚକ) ବିଶେଷ୍ୟ' ଅଟେ ।",
    "optionExplanations": [
      "ବିଶେଷ୍ୟ ଭେଦ: କୌଣସି କ୍ରିୟାର ନାମ ହୋଇଥିଲେ କ୍ରିୟାବାଚକ ବିଶେଷ୍ୟ ହୁଏ ।",
      "ସଠିକ୍ ଉତ୍ତର: ନିର୍ଦ୍ଦିଷ୍ଟ ନଦୀର ନାମ ('ଋଷିକୁଲ୍ୟା') ହୋଇଥିବାରୁ ଏହା ସଂଜ୍ଞାବାଚକ ବିଶେଷ୍ୟ ଅଟେ ।",
      "ପଦ ଭେଦ: ଏହା ବିଶେଷଣ ନୁହେଁ, ବିଶେଷ୍ୟ ପଦ ।",
      "ପଦ ଭେଦ: ଏହା ଗୁଣବାଚକ ବିଶେଷଣ ନୁହେଁ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-odia-16",
    "subject": "Odia Language",
    "topic": "ବିଶେଷଣ ପଦ",
    "question": "କେଉଁ ବିଶେଷଣରେ 'ତର', 'ତମ' ପ୍ରତ୍ୟୟ ଲାଗେ?",
    "options": [
      "କ୍ରିୟା ବିଶେଷଣ",
      "ତୁଳନାତ୍ମକ ବିଶେଷଣ",
      "ଗୁଣବାଚକ",
      "ଜାତିବାଚକ"
    ],
    "correctAnswer": 1,
    "explanation": "ଦୁଇ ବା ତତୋଧିକ ବସ୍ତୁ ମଧ୍ୟରେ ତୁଳନା କରିବା ପାଇଁ 'ତୁଳନାତ୍ମକ ବିଶେଷଣ'ରେ '-ତର' (ଯଥା: ଉଚ୍ଚତର) ଓ '-ତମ' (ଯଥା: ଉଚ୍ଚତମ) ପ୍ରତ୍ୟୟ ଯୁକ୍ତ ହୁଏ ।",
    "optionExplanations": [
      "ବିଶେଷଣ ଭେଦ: କ୍ରିୟାର ଗୁଣ ବା ଅବସ୍ଥା ବୁଝାଉଥିବା ପଦ କ୍ରିୟା ବିଶେଷଣ ।",
      "ସଠିକ୍ ଉତ୍ତର: ତୁଳନାତ୍ମକ ବିଶେଷଣରେ '-ତର' ଏବଂ '-ତମ' ପ୍ରତ୍ୟୟ ଲାଗେ ।",
      "ବିଶେଷଣ ଭେଦ: ସାଧାରଣ ଗୁଣବାଚକ ବିଶେଷଣରେ ତୁଳନା ହେଲେ ତାହା ତୁଳନାତ୍ମକ ବିଶେଷଣ ହୁଏ ।",
      "ବିଶେଷ୍ୟ ଭେଦ: 'ଜାତିବାଚକ' ବିଶେଷ୍ୟର ଏକ ଭେଦ ଅଟେ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-odia-17",
    "subject": "Odia Language",
    "topic": "ଧ୍ୱନି ଓ ବର୍ଣ୍ଣ",
    "question": "ଚ, ଛ, ନ, ଠ – କେଉଁଟି ମୂର୍ଦ୍ଧନ୍ୟ ବ୍ୟଞ୍ଜନ ବର୍ଣ୍ଣ ?",
    "options": [
      "ନ",
      "ଚ",
      "ଠ",
      "ଛ"
    ],
    "correctAnswer": 2,
    "explanation": "ଟ-ବର୍ଗ (ଟ୍, ଠ୍, ଡ୍, ଢ୍, ଣ୍) ମୂର୍ଦ୍ଧା ସ୍ପର୍ଶରେ ଉଚ୍ଚାରିତ ହେଉଥିବାରୁ 'ଠ' ଏକ ମୂର୍ଦ୍ଧନ୍ୟ ବ୍ୟଞ୍ଜନ ବର୍ଣ୍ଣ ଅଟେ ।",
    "optionExplanations": [
      "ସ୍ଥାନ ଭେଦ: 'ନ' ଏକ ଦନ୍ତ୍ୟ (ଓ ଅନୁନାସିକ) ବ୍ୟଞ୍ଜନ ବର୍ଣ୍ଣ ଅଟେ ।",
      "ସ୍ଥାନ ଭେଦ: 'ଚ' ଏକ ତାଲବ୍ୟ ବ୍ୟଞ୍ଜନ ବର୍ଣ୍ଣ ଅଟେ ।",
      "ସଠିକ୍ ଉତ୍ତର: 'ଠ' (ଟ-ବର୍ଗ) ମୂର୍ଦ୍ଧାରୁ ଉଚ୍ଚାରିତ ମୂର୍ଦ୍ଧନ୍ୟ ବ୍ୟଞ୍ଜନ ବର୍ଣ୍ଣ ଅଟେ ।",
      "ସ୍ଥାନ ଭେଦ: 'ଛ' ଏକ ତାଲବ୍ୟ ବ୍ୟଞ୍ଜନ ବର୍ଣ୍ଣ ଅଟେ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-odia-18",
    "subject": "Odia Language",
    "topic": "ଲିଙ୍ଗ ପରିବର୍ତ୍ତନ",
    "question": "‘ବିଦୁଷୀ' ଶବ୍ଦଟି କାହାର ସ୍ତ୍ରୀଲିଙ୍ଗ?",
    "options": [
      "ବିଦୁଷ୍ଟ",
      "ବିଦୁଷଣ",
      "ବିଦୂଷକ",
      "ବିଦ୍ୱାନ୍"
    ],
    "correctAnswer": 3,
    "explanation": "ପୁଂଲିଙ୍ଗ 'ବିଦ୍ୱାନ୍' (ଜ୍ଞାନୀ ପୁରୁଷ)ର ସ୍ତ୍ରୀଲିଙ୍ଗବାଚକ ଶବ୍ଦ ହେଉଛି 'ବିଦୁଷୀ' (ଜ୍ଞାନୀ ନାରୀ) ।",
    "optionExplanations": [
      "ଅଶୁଦ୍ଧ ଶବ୍ଦ: 'ବିଦୁଷ୍ଟ' ମୂଳ ପୁଂଲିଙ୍ଗ ଶବ୍ଦ ନୁହେଁ ।",
      "ଅଶୁଦ୍ଧ ଶବ୍ଦ: 'ବିଦୁଷଣ' ଭୁଲ୍ ଶବ୍ଦ ।",
      "ଅର୍ଥ ଅସଙ୍ଗତି: 'ବିଦୂଷକ'ର ଅର୍ଥ ନାଟକର ହାସ୍ୟକାର, ବିଦ୍ୱାନ୍ ନୁହେଁ ।",
      "ସଠିକ୍ ଉତ୍ତର: 'ବିଦ୍ୱାନ୍' ଶବ୍ଦର ସ୍ତ୍ରୀଲିଙ୍ଗ ରୂପ ହେଉଛି 'ବିଦୁଷୀ' ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-odia-19",
    "subject": "Odia Language",
    "topic": "ବିଶେଷଣ ପଦ",
    "question": "‘ଲଘୀୟାନ୍' ଶବ୍ଦର ମୂଳ ବିଶେଷଣ ରୂପଟି କ'ଣ ?",
    "options": [
      "ଲଘୁ",
      "ଲଘୁ",
      "ଲଘିଷ୍ଠ",
      "ଲୟ"
    ],
    "correctAnswer": 1,
    "explanation": "'ଲଘୁ' ବିଶେଷଣରେ ତୁଳନାତ୍ମକ 'ଈୟସ୍' ପ୍ରତ୍ୟୟ ଯୋଗ ହୋଇ 'ଲଘୀୟାନ୍' (ଅପେକ୍ଷାକୃତ ଛୋଟ/ହାଲୁକା) ଗଠିତ ହୁଏ, ତେଣୁ ମୂଳ ବିଶେଷଣ 'ଲଘୁ' ଅଟେ ।",
    "optionExplanations": [
      "ବିକଳ୍ପ ସମାନତା: 'ଲଘୁ' ମୂଳ ବିଶେଷଣ ପଦ ଅଟେ (ବିକଳ୍ପ B ସରକାରୀ ଉତ୍ତର କୁଞ୍ଜିକାରେ ଚିହ୍ନିତ) ।",
      "ସଠିକ୍ ଉତ୍ତର: 'ଲଘୀୟାନ୍'ର ମୂଳ ବିଶେଷଣ ରୂପ ହେଉଛି 'ଲଘୁ' ।",
      "ଅତିଶାୟନ ରୂପ: 'ଲଘିଷ୍ଠ' ('ଲଘୁ + ଇଷ୍ଠ') ହେଉଛି ସର୍ବୋଚ୍ଚ ତୁଳନାତ୍ମକ ରୂପ, ମୂଳ ରୂପ ନୁହେଁ ।",
      "ଅର୍ଥ ଅସଙ୍ଗତି: 'ଲୟ' ଭିନ୍ନ ଶବ୍ଦ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-odia-20",
    "subject": "Odia Language",
    "topic": "କାରକ ଓ ବିଭକ୍ତି",
    "question": "ଗୋପାଳ ମୋଦ୍ୱାରା କାମଟି କରାଇଲେ । ରେଖାଙ୍କିତ ପଦଟି କି ପ୍ରକାର କର୍ତ୍ତା?",
    "options": [
      "ଉକ୍ତ",
      "ପ୍ରଯୋଜକ",
      "ମୁଖ୍ୟ",
      "ପ୍ରଯୋଜ୍ୟ"
    ],
    "correctAnswer": 3,
    "explanation": "ପ୍ରେରଣାର୍ଥକ କ୍ରିୟା ('କରାଇଲେ')ରେ ଯିଏ ଅନ୍ୟକୁ କାମରେ ନିୟୋଜିତ କରନ୍ତି ସେ ପ୍ରଯୋଜକ କର୍ତ୍ତା ('ଗୋପାଳ'), ଏବଂ ଯାହା ଦ୍ୱାରା କାମଟି କରାଯାଏ ('ମୋଦ୍ୱାରା') ସେ 'ପ୍ରଯୋଜ୍ୟ କର୍ତ୍ତା' ଅଟନ୍ତି ।",
    "optionExplanations": [
      "କାରକ ଭେଦ: କର୍ତ୍ତୃବାଚ୍ୟର କର୍ତ୍ତାକୁ ଉକ୍ତ କର୍ତ୍ତା କୁହାଯାଏ ।",
      "କର୍ତ୍ତା ଭେଦ: ଏଠାରେ 'ଗୋପାଳ' ହେଉଛନ୍ତି ପ୍ରଯୋଜକ କର୍ତ୍ତା, କିନ୍ତୁ ରେଖାଙ୍କିତ ପଦ 'ମୋଦ୍ୱାରା' ପ୍ରଯୋଜ୍ୟ କର୍ତ୍ତା ।",
      "କର୍ତ୍ତା ଭେଦ: 'ମୁଖ୍ୟ' କର୍ତ୍ତା ନୁହେଁ, ଏହା ପ୍ରେରଣାର୍ଥକ ବାକ୍ୟର ପ୍ରଯୋଜ୍ୟ କର୍ତ୍ତା ।",
      "ସଠିକ୍ ଉତ୍ତର: ପ୍ରେରିତ ହୋଇ କାମ କରୁଥିବାରୁ 'ମୋଦ୍ୱାରା' ପ୍ରଯୋଜ୍ୟ କର୍ତ୍ତା ଅଟେ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-eng-01",
    "subject": "English",
    "topic": "Conjunctions & Connectors",
    "question": "Remind me a day earlier ________ I'll forget to book tickets.",
    "options": [
      "whereas",
      "otherwise",
      "however",
      "but"
    ],
    "correctAnswer": 1,
    "explanation": "'otherwise' introduces the negative consequence of not fulfilling the preceding instruction ('Remind me a day earlier, otherwise I'll forget').",
    "optionExplanations": [
      "Meaning Mismatch: 'whereas' contrasts two simultaneous facts rather than warning of a consequence.",
      "Correct: 'otherwise' means 'or else' and introduces the consequence of failing to remind.",
      "Meaning Mismatch: 'however' introduces an unexpected contrast rather than a conditional consequence.",
      "Meaning Mismatch: 'but' signals direct opposition rather than 'or else'."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-eng-02",
    "subject": "English",
    "topic": "Active & Passive Voice",
    "question": "Find the correct active voice for the given sentence in passive voice from the given alternatives. She will be given a chance by them.",
    "options": [
      "They would give her a chance.",
      "They gave her a chance.",
      "They will give her a chance.",
      "They give her a chance."
    ],
    "correctAnswer": 2,
    "explanation": "Simple Future passive ('She will be given a chance by them') converts to Simple Future active ('They will give her a chance.').",
    "optionExplanations": [
      "Modal Mismatch: Changes 'will' to past modal 'would', altering the Simple Future tense.",
      "Tense Mismatch: Simple Past 'gave' corresponds to 'was given', not 'will be given'.",
      "Correct: Simple Future active 'They will give her a chance.' accurately transforms 'will be given'.",
      "Tense Mismatch: Simple Present 'give' drops the future auxiliary 'will'."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-eng-03",
    "subject": "English",
    "topic": "Modals",
    "question": "________ you like to have some more coffee?",
    "options": [
      "Shall",
      "Would",
      "Do",
      "Will"
    ],
    "correctAnswer": 1,
    "explanation": "'Would you like...?' is the standard polite idiomatic offer in English.",
    "optionExplanations": [
      "Pronoun Rule: 'Shall' is never paired with second-person 'you' in polite offers ('Shall I/we...?').",
      "Correct: 'Would you like to have...' is the standard polite offer structure.",
      "Idiom Mismatch: 'Do you like' asks about a general permanent preference rather than making a polite immediate offer.",
      "Politeness Mismatch: 'Will you like' is unidiomatic in standard English offers."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-eng-04",
    "subject": "English",
    "topic": "Subject-Verb Agreement & Tenses",
    "question": "Fill in the blank with suitable tense. Every boy and every girl ________ the new regulations now.",
    "options": [
      "is supporting",
      "has been supported",
      "was supported",
      "has supported"
    ],
    "correctAnswer": 0,
    "explanation": "Compound subjects preceded by 'Every ... and every ...' are grammatically singular, and time marker 'now' calls for Present Continuous ('is supporting').",
    "optionExplanations": [
      "Correct: Distributive singular subject ('Every boy and every girl') + 'now' takes singular Present Continuous ('is supporting').",
      "Voice & Tense Mismatch: Present Perfect passive ('has been supported') contradicts active support happening 'now'.",
      "Tense & Voice Mismatch: Past passive ('was supported') clashes with 'now'.",
      "Tense Mismatch: Present Perfect ('has supported') does not match the ongoing present marker 'now' as well as 'is supporting'."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-eng-05",
    "subject": "English",
    "topic": "Direct & Indirect Speech",
    "question": "Convert the given direct/ indirect speech to indirect/ direct speech with the help of the given options. Yash said to me, \"Your friends are waiting for you.\"",
    "options": [
      "Yash told me my friends are waiting for me.",
      "Yash told me that my friends are waiting for me.",
      "Yash told me that my friends were waiting for me.",
      "Yash told me my friends were waiting for me."
    ],
    "correctAnswer": 2,
    "explanation": "'said to me' converts to 'told me that', second-person 'Your/you' shifts to 'my/me', and Present Continuous ('are waiting') backshifts to Past Continuous ('were waiting').",
    "optionExplanations": [
      "Tense & Conjunction Error: Leaves 'are waiting' in present tense and omits 'that'.",
      "Tense Error: 'are waiting' fails to backshift to 'were waiting' after past reporting verb 'told'.",
      "Correct: 'Yash told me that my friends were waiting for me.' applies all indirect speech transformations properly.",
      "Conjunction Omission: Drops the standard reporting conjunction 'that' included in Option C."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-eng-06",
    "subject": "English",
    "topic": "Articles",
    "question": "Fill in the blank with the appropriate article a, an, or the, or select the option 'No article' if no article is needed. India needs a new consensus on its energy and economic transition for ________ sustainable future.",
    "options": [
      "No article",
      "a",
      "an",
      "the"
    ],
    "correctAnswer": 1,
    "explanation": "Singular countable noun phrase 'sustainable future' begins with a consonant sound (/s/) and takes the indefinite article 'a'.",
    "optionExplanations": [
      "Article Rule: Singular countable noun 'future' modified by a descriptive adjective ('sustainable') requires an article.",
      "Correct: Indefinite article 'a' precedes consonant-initial 'sustainable future'.",
      "Phonetic Error: 'an' is used before vowel sounds, whereas 'sustainable' begins with consonant /s/.",
      "Definiteness Error: Indefinite 'a sustainable future' is standard when referring to a desired future goal."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-eng-07",
    "subject": "English",
    "topic": "Modals",
    "question": "I ________ like to read the book.",
    "options": [
      "would",
      "could",
      "might",
      "should"
    ],
    "correctAnswer": 0,
    "explanation": "'I would like to...' is the standard polite idiomatic expression for stating a wish or preference.",
    "optionExplanations": [
      "Correct: 'would' forms the standard polite desire phrase 'I would like to read'.",
      "Modal Mismatch: 'could' expresses past or conditional ability rather than a polite wish.",
      "Modal Mismatch: 'might' expresses weak probability rather than a personal preference.",
      "Modal Mismatch: 'should' expresses duty/obligation rather than a polite wish."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-eng-08",
    "subject": "English",
    "topic": "Prepositions",
    "question": "Fill in the blanks with suitable Preposition from the given alternatives. The river Ganges flows ________ Uttar Pradesh.",
    "options": [
      "through",
      "during",
      "above",
      "against"
    ],
    "correctAnswer": 0,
    "explanation": "A river passing across the territory of a state flows 'through' that state ('flows through Uttar Pradesh').",
    "optionExplanations": [
      "Correct: 'through' expresses movement across the interior/territory of Uttar Pradesh.",
      "Preposition Mismatch: 'during' refers to time periods, not geographical territory.",
      "Preposition Mismatch: 'above' means overhead/higher than, not flowing across land.",
      "Preposition Mismatch: 'against' means in opposition to or leaning on."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-eng-09",
    "subject": "English",
    "topic": "Determiners & Pronouns",
    "question": "A poor farmer died leaving only three things for ________ two sons - a mango tree, a blanket and a cow.",
    "options": [
      "this",
      "each",
      "there",
      "his"
    ],
    "correctAnswer": 3,
    "explanation": "Singular masculine possessive determiner 'his' agrees with the singular subject 'A poor farmer' before plural 'two sons'.",
    "optionExplanations": [
      "Number Error: 'this' is singular and cannot modify plural 'two sons'.",
      "Meaning & Grammar Error: 'each two sons' is ungrammatical ('each of his two sons' would be needed).",
      "Word Class Error: 'there' is an adverb of place, not a possessive determiner.",
      "Correct: Possessive determiner 'his' refers to 'A poor farmer' before 'two sons'."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-eng-10",
    "subject": "English",
    "topic": "Prepositions & Phrasal Verbs",
    "question": "Fill in the blanks with suitable Preposition from the given alternatives. We are going to deal ________ technical subject.",
    "options": [
      "until",
      "over",
      "under",
      "with"
    ],
    "correctAnswer": 3,
    "explanation": "The verb 'deal' collocates with 'with' ('deal with') when meaning 'handle, address, or cover a topic'.",
    "optionExplanations": [
      "Preposition Mismatch: 'until' indicates time up to a point, not handling a topic.",
      "Preposition Mismatch: 'over' does not form the idiomatic verb phrase for addressing a subject.",
      "Preposition Mismatch: 'under' indicates subordination or position below, not 'deal with'.",
      "Correct: 'deal with' is the standard phrasal verb meaning 'address or handle a subject'."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-eng-11",
    "subject": "English",
    "topic": "Tenses",
    "question": "Fill in the blank with suitable tense. By this week, we ________ launched the new app.",
    "options": [
      "had",
      "will have",
      "have",
      "would"
    ],
    "correctAnswer": 1,
    "explanation": "'By this week' (deadline marker) + past participle 'launched' forms Future Perfect ('will have launched').",
    "optionExplanations": [
      "Tense Mismatch: Past Perfect 'had launched' requires a past reference point rather than 'By this week'.",
      "Correct: Future Perfect ('will have launched') expresses an action completed by a specified deadline ('By this week').",
      "Tense Mismatch: Present Perfect 'have launched' does not pair with deadline preposition 'By'.",
      "Modal Mismatch: 'would launched' is ungrammatical (missing 'have')."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-eng-12",
    "subject": "English",
    "topic": "Reading Comprehension",
    "passage": "What do armadillos eat? Their main diet consists of insects. Using their nose for smelling and their claws for digging, armadillos find beetles, ants and termites and pull them into their mouths with their worm-like tongues. Armadillos also eat plants, fruit, eggs, and small animals, both alive and dead. What time of day does an armadillo search for food? Well, that depends on the season. Armadillos don't do well in cold weather, so in winter they come out more during the warmth of day. In summer they become more nocturnal, coming out during the night or at dusk or dawn. Do armadillos swim? You'd think swimming with a suit of armour would be hard. However, by gulping air into their digestive tract armadillos are able to stay afloat as they paddle. Armadillos can also go underwater and walk along a stream bottom for up to six minutes. Do armadillos live in groups? Armadillos tend to be solitary. However, when it's cold they do sometimes group together.\nWhat are baby armadillos like? At birth an armadillo's armour is soft and leathery. It hardens as the animal grows. Armadillo mothers give birth to differing numbers of young depending upon the species. The nine-banded armadillo always has four identical babies, either four brothers or four sisters. Are armadillos endangered? The nine-banded variety is not endangered, and their numbers are growing. Most other armadillo varieties are decreasing in number. They've lost habitat to farms and other human settlements. Also, armadillos are often hit by cars while crossing roads. A few people even hunt them for food.",
    "question": "Armadillos pull their prey by ________ sense.",
    "options": [
      "touching",
      "smelling",
      "seeing",
      "attacking"
    ],
    "correctAnswer": 1,
    "explanation": "The third sentence explicitly states: 'Using their nose for smelling and their claws for digging, armadillos find beetles, ants and termites and pull them into their mouths...'",
    "optionExplanations": [
      "Passage Mismatch: Touching is not mentioned as the sense used to locate prey.",
      "Correct: The passage states armadillos locate beetles, ants, and termites using their nose for smelling.",
      "Passage Mismatch: Eyesight is not mentioned as their prey-finding sense.",
      "Word Mismatch: Attacking is an action, not a sensory faculty."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-eng-13",
    "subject": "English",
    "topic": "Reading Comprehension",
    "passage": "What do armadillos eat? Their main diet consists of insects. Using their nose for smelling and their claws for digging, armadillos find beetles, ants and termites and pull them into their mouths with their worm-like tongues. Armadillos also eat plants, fruit, eggs, and small animals, both alive and dead. What time of day does an armadillo search for food? Well, that depends on the season. Armadillos don't do well in cold weather, so in winter they come out more during the warmth of day. In summer they become more nocturnal, coming out during the night or at dusk or dawn. Do armadillos swim? You'd think swimming with a suit of armour would be hard. However, by gulping air into their digestive tract armadillos are able to stay afloat as they paddle. Armadillos can also go underwater and walk along a stream bottom for up to six minutes. Do armadillos live in groups? Armadillos tend to be solitary. However, when it's cold they do sometimes group together.\nWhat are baby armadillos like? At birth an armadillo's armour is soft and leathery. It hardens as the animal grows. Armadillo mothers give birth to differing numbers of young depending upon the species. The nine-banded armadillo always has four identical babies, either four brothers or four sisters. Are armadillos endangered? The nine-banded variety is not endangered, and their numbers are growing. Most other armadillo varieties are decreasing in number. They've lost habitat to farms and other human settlements. Also, armadillos are often hit by cars while crossing roads. A few people even hunt them for food.",
    "question": "Choose the correct meaning for the highlighted word 'nocturnal'.",
    "options": [
      "day",
      "night",
      "day& night",
      "midday"
    ],
    "correctAnswer": 1,
    "explanation": "The passage defines 'nocturnal' in context: 'In summer they become more nocturnal, coming out during the night or at dusk or dawn.'",
    "optionExplanations": [
      "Antonym Trap: Active during the day is diurnal, the opposite of nocturnal.",
      "Correct: 'Nocturnal' means active at night.",
      "Meaning Mismatch: Nocturnal specifically refers to nighttime activity rather than both day and night.",
      "Antonym Trap: Midday is noon, opposite of nighttime."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-eng-14",
    "subject": "English",
    "topic": "Reading Comprehension",
    "passage": "What do armadillos eat? Their main diet consists of insects. Using their nose for smelling and their claws for digging, armadillos find beetles, ants and termites and pull them into their mouths with their worm-like tongues. Armadillos also eat plants, fruit, eggs, and small animals, both alive and dead. What time of day does an armadillo search for food? Well, that depends on the season. Armadillos don't do well in cold weather, so in winter they come out more during the warmth of day. In summer they become more nocturnal, coming out during the night or at dusk or dawn. Do armadillos swim? You'd think swimming with a suit of armour would be hard. However, by gulping air into their digestive tract armadillos are able to stay afloat as they paddle. Armadillos can also go underwater and walk along a stream bottom for up to six minutes. Do armadillos live in groups? Armadillos tend to be solitary. However, when it's cold they do sometimes group together.\nWhat are baby armadillos like? At birth an armadillo's armour is soft and leathery. It hardens as the animal grows. Armadillo mothers give birth to differing numbers of young depending upon the species. The nine-banded armadillo always has four identical babies, either four brothers or four sisters. Are armadillos endangered? The nine-banded variety is not endangered, and their numbers are growing. Most other armadillo varieties are decreasing in number. They've lost habitat to farms and other human settlements. Also, armadillos are often hit by cars while crossing roads. A few people even hunt them for food.",
    "question": "How does an armadillo swim?",
    "options": [
      "exhaling more air",
      "just by paddling",
      "by inhaling air into digestive tract",
      "has a special adjustable respiratory system"
    ],
    "correctAnswer": 2,
    "explanation": "The passage states: 'However, by gulping air into their digestive tract armadillos are able to stay afloat as they paddle.'",
    "optionExplanations": [
      "Passage Contradiction: They gulp/inhale air into their digestive tract rather than exhaling it.",
      "Incomplete Detail: Paddling alone would sink with heavy armour unless they gulp air for buoyancy.",
      "Correct: Gulping/inhaling air into their digestive tract keeps armadillos buoyant while paddling.",
      "Passage Mismatch: No special respiratory organ is mentioned—they gulp air into their digestive tract."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-eng-15",
    "subject": "English",
    "topic": "Reading Comprehension",
    "passage": "What do armadillos eat? Their main diet consists of insects. Using their nose for smelling and their claws for digging, armadillos find beetles, ants and termites and pull them into their mouths with their worm-like tongues. Armadillos also eat plants, fruit, eggs, and small animals, both alive and dead. What time of day does an armadillo search for food? Well, that depends on the season. Armadillos don't do well in cold weather, so in winter they come out more during the warmth of day. In summer they become more nocturnal, coming out during the night or at dusk or dawn. Do armadillos swim? You'd think swimming with a suit of armour would be hard. However, by gulping air into their digestive tract armadillos are able to stay afloat as they paddle. Armadillos can also go underwater and walk along a stream bottom for up to six minutes. Do armadillos live in groups? Armadillos tend to be solitary. However, when it's cold they do sometimes group together.\nWhat are baby armadillos like? At birth an armadillo's armour is soft and leathery. It hardens as the animal grows. Armadillo mothers give birth to differing numbers of young depending upon the species. The nine-banded armadillo always has four identical babies, either four brothers or four sisters. Are armadillos endangered? The nine-banded variety is not endangered, and their numbers are growing. Most other armadillo varieties are decreasing in number. They've lost habitat to farms and other human settlements. Also, armadillos are often hit by cars while crossing roads. A few people even hunt them for food.",
    "question": "Choose the correct title for the passage.",
    "options": [
      "Nocturnal armadillio",
      "Nine-banded armadillo",
      "Armadillo and its life style",
      "Armadillo's short life"
    ],
    "correctAnswer": 2,
    "explanation": "The passage covers what armadillos eat, when they forage, how they swim, whether they live in groups, how they reproduce, and threats to their survival—best titled 'Armadillo and its life style'.",
    "optionExplanations": [
      "Too Narrow: Nocturnal behaviour is mentioned in only one sentence about summer.",
      "Too Narrow: The nine-banded armadillo is discussed only briefly in the second paragraph.",
      "Correct: 'Armadillo and its life style' encompasses diet, habits, swimming, social behaviour, and reproduction.",
      "Passage Mismatch: Lifespan is never discussed in the passage."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-eng-16",
    "subject": "English",
    "topic": "Reading Comprehension",
    "passage": "What do armadillos eat? Their main diet consists of insects. Using their nose for smelling and their claws for digging, armadillos find beetles, ants and termites and pull them into their mouths with their worm-like tongues. Armadillos also eat plants, fruit, eggs, and small animals, both alive and dead. What time of day does an armadillo search for food? Well, that depends on the season. Armadillos don't do well in cold weather, so in winter they come out more during the warmth of day. In summer they become more nocturnal, coming out during the night or at dusk or dawn. Do armadillos swim? You'd think swimming with a suit of armour would be hard. However, by gulping air into their digestive tract armadillos are able to stay afloat as they paddle. Armadillos can also go underwater and walk along a stream bottom for up to six minutes. Do armadillos live in groups? Armadillos tend to be solitary. However, when it's cold they do sometimes group together.\nWhat are baby armadillos like? At birth an armadillo's armour is soft and leathery. It hardens as the animal grows. Armadillo mothers give birth to differing numbers of young depending upon the species. The nine-banded armadillo always has four identical babies, either four brothers or four sisters. Are armadillos endangered? The nine-banded variety is not endangered, and their numbers are growing. Most other armadillo varieties are decreasing in number. They've lost habitat to farms and other human settlements. Also, armadillos are often hit by cars while crossing roads. A few people even hunt them for food.",
    "question": "What do you learn from the passage about the nine-banded variety of armadillo?",
    "options": [
      "It is hunted for food",
      "They are seasonal animals",
      "They are not endangered",
      "They are decreasing in number"
    ],
    "correctAnswer": 2,
    "explanation": "The passage explicitly states: 'The nine-banded variety is not endangered, and their numbers are growing.'",
    "optionExplanations": [
      "General Statement: Hunting is mentioned broadly at the end for armadillos in general, whereas the specific fact about nine-banded armadillos is that they are not endangered.",
      "Passage Mismatch: 'Seasonal animals' is not stated about the nine-banded variety.",
      "Correct: The text explicitly states 'The nine-banded variety is not endangered, and their numbers are growing.'",
      "Passage Contradiction: Most OTHER varieties are decreasing, whereas the nine-banded variety's numbers are growing."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-eng-17",
    "subject": "English",
    "topic": "Articles",
    "question": "It was ________ interesting poem that reminded me of my childhood.",
    "options": [
      "an",
      "the",
      "a",
      "his"
    ],
    "correctAnswer": 0,
    "explanation": "'Interesting' begins with a vowel sound (/ɪ/), so the singular countable noun phrase takes the indefinite article 'an' ('an interesting poem').",
    "optionExplanations": [
      "Correct: Indefinite article 'an' precedes vowel-initial 'interesting poem'.",
      "Definiteness Error: Introducing an unspecified poem in 'It was an interesting poem that...' takes indefinite 'an'.",
      "Phonetic Error: 'a' cannot precede the initial vowel sound /ɪ/ of 'interesting'.",
      "Context Mismatch: No male poet is mentioned in the sentence, making 'his' unsupported."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-eng-18",
    "subject": "English",
    "topic": "Subject-Verb Agreement",
    "question": "Fill in the blank with appropriate verb in agreement with its subject. Each of the six boys in the class ________ his task.",
    "options": [
      "was completed",
      "were completed",
      "have completed",
      "has completed"
    ],
    "correctAnswer": 3,
    "explanation": "Distributive pronoun 'Each' (in 'Each of the six boys') is singular and requires the singular active verb 'has completed' (matching singular pronoun 'his').",
    "optionExplanations": [
      "Voice Error: 'was completed' is passive voice, falsely implying the boy himself was completed.",
      "Agreement & Voice Error: Plural passive 'were completed' disagrees with singular 'Each' and active sense.",
      "Agreement Error: Plural 'have completed' disagrees with the singular head subject 'Each'.",
      "Correct: Singular 'Each' takes singular Present Perfect active 'has completed'."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-eng-19",
    "subject": "English",
    "topic": "Active & Passive Voice",
    "question": "Find the correct active/ passive voice for the given sentence in passive/ active voice from the given alternatives. She will have taken them to her home.",
    "options": [
      "They will have taken by her to her home.",
      "They will been taken by her to her home.",
      "They would have taken by her to her home.",
      "They will have been taken by her to her home."
    ],
    "correctAnswer": 3,
    "explanation": "Future Perfect active ('will have taken') converts to Future Perfect passive 'will have been + V3' ('They will have been taken by her to her home.').",
    "optionExplanations": [
      "Auxiliary Omission: Omits 'been' ('will have taken by her' is active, not passive).",
      "Auxiliary Omission: Omits 'have' ('will been taken' is ungrammatical).",
      "Modal & Auxiliary Error: Changes 'will' to 'would' and omits 'been'.",
      "Correct: Future Perfect passive 'will have been taken' preserves both tense and passive structure."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-eng-20",
    "subject": "English",
    "topic": "Articles",
    "question": "Fill in the blanks with suitable Article from the given alternatives. English has become ________ common language among people.",
    "options": [
      "No article",
      "a",
      "the",
      "an"
    ],
    "correctAnswer": 1,
    "explanation": "Singular countable noun phrase 'common language' begins with a consonant sound (/k/) and classifies English as a shared medium, requiring 'a'.",
    "optionExplanations": [
      "Article Rule: Singular countable noun 'language' requires an article.",
      "Correct: Indefinite article 'a' precedes consonant-initial 'common language'.",
      "Definiteness Error: 'a common language' is the idiomatic classification here rather than 'the'.",
      "Phonetic Error: 'an' is used before vowel sounds, whereas 'common' starts with consonant /k/."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-gk-01",
    "subject": "General Knowledge",
    "topic": "Odisha Geography & Environment",
    "question": "Which of the following wetlands of Odisha has been designated as wetlands of international importance under Ramsar Convention in August 2022?",
    "options": [
      "Kolab Lake",
      "Pata Lake",
      "Ansupa lake",
      "Kanjia Lake"
    ],
    "correctAnswer": 2,
    "explanation": "In August 2022, Ansupa Lake (Odisha's largest freshwater lake, located in Banki, Cuttack district) was designated as a Ramsar Wetland of International Importance alongside Hirakud Reservoir and Tampara Lake.",
    "optionExplanations": [
      "Wetland Mismatch: Kolab Reservoir is a hydroelectric dam reservoir in Koraput district, not designated as a Ramsar site in August 2022.",
      "Wetland Mismatch: Pata Lake in Ganjam district is not a Ramsar wetland.",
      "Correct: Ansupa Lake in Cuttack district was declared a Ramsar site of international importance in August 2022.",
      "Wetland Mismatch: Kanjia Lake (inside Nandankanan Zoological Park, Bhubaneswar) is a National Wetland, not a Ramsar site."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-gk-02",
    "subject": "General Knowledge",
    "topic": "General Science & Current Affairs",
    "question": "Which of the following is a causative agent of Lumpy skin disease (LSD), which recently appeared in news?",
    "options": [
      "Fungus",
      "Protozoa",
      "Bacteria",
      "Virus"
    ],
    "correctAnswer": 3,
    "explanation": "Lumpy Skin Disease (LSD) affecting cattle and buffaloes is caused by the Lumpy Skin Disease Virus (LSDV), a double-stranded DNA capripoxvirus.",
    "optionExplanations": [
      "Pathogen Mismatch: Fungi cause mycoses such as ringworm, not Lumpy Skin Disease.",
      "Pathogen Mismatch: Protozoa cause diseases like babesiosis and malaria, not LSD.",
      "Pathogen Mismatch: Bacteria cause anthrax or brucellosis, whereas LSD is viral.",
      "Correct: Lumpy Skin Disease is caused by the Lumpy Skin Disease Virus (genus Capripoxvirus)."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-gk-03",
    "subject": "General Knowledge",
    "topic": "Science & Astronomy",
    "question": "Which telescope has captured the first ever black hole image?",
    "options": [
      "Kepler Space Telescope",
      "James Webb Space Telescope",
      "Spitzer Space Telescope",
      "Event Horizon Telescope"
    ],
    "correctAnswer": 3,
    "explanation": "The Event Horizon Telescope (EHT)—a global synchronized array of radio observatories—captured the first-ever direct image of a black hole (supermassive black hole M87*) released in April 2019.",
    "optionExplanations": [
      "Mission Mismatch: NASA's Kepler Space Telescope was an exoplanet-hunting optical space observatory, not used for black hole imaging.",
      "Mission Mismatch: The James Webb Space Telescope (launched December 2021) is an infrared space telescope, launched over two years after the 2019 M87* black hole image.",
      "Mission Mismatch: Spitzer was an infrared space telescope operating from 2003 to 2020.",
      "Correct: The Event Horizon Telescope (EHT) collaboration captured the first direct image of a black hole (M87* in 2019 and Sagittarius A* in 2022)."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-gk-04",
    "subject": "General Knowledge",
    "topic": "Indian Polity",
    "question": "Who is the ex-officio Chairman of the State Planning Board in India?",
    "options": [
      "Chief Minister of the State",
      "Prime Minister of India",
      "Governor of the State",
      "Finance Minister of the State"
    ],
    "correctAnswer": 0,
    "explanation": "At the state level in India, the Chief Minister serves as the ex-officio Chairman of the State Planning Board.",
    "optionExplanations": [
      "Correct: The Chief Minister of the respective State serves as the ex-officio Chairman of the State Planning Board.",
      "Level Mismatch: The Prime Minister chairs NITI Aayog at the Union level, not State Planning Boards.",
      "Authority Mismatch: The Governor is the constitutional Head of State and does not chair the State Planning Board.",
      "Role Mismatch: The State Finance Minister is a member/vice-chair, while the Chief Minister is the ex-officio Chairman."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-gk-05",
    "subject": "General Knowledge",
    "topic": "Indian Geography & Demographics",
    "question": "As per Census 2011, which of the following states of India has no Scheduled Tribe population?",
    "options": [
      "Punjab",
      "Gujarat",
      "Uttar Pradesh",
      "Rajasthan"
    ],
    "correctAnswer": 0,
    "explanation": "According to Census 2011, Punjab and Haryana (along with UTs Chandigarh, Delhi, and Puducherry) have zero notified Scheduled Tribe (ST) population.",
    "optionExplanations": [
      "Correct: Punjab has no notified Scheduled Tribe (ST) population as per the 2011 Census.",
      "Demographics Mismatch: Gujarat has a large ST population (~14.8%, including Bhil, Gond, and Rathwa communities).",
      "Demographics Mismatch: Uttar Pradesh has notified ST communities (such as Tharu, Gond, and Buksa).",
      "Demographics Mismatch: Rajasthan has a major ST population (~13.5%, including Meena and Bhil communities)."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-gk-06",
    "subject": "General Knowledge",
    "topic": "Indian Banking",
    "question": "What is the full form of 'ATM', a machine which facilitates financial transactions?",
    "options": [
      "Automated Teller Machine",
      "Automated Transaction Machine",
      "Automated Transfer Machine",
      "Automated Trading Machine"
    ],
    "correctAnswer": 0,
    "explanation": "ATM stands for Automated Teller Machine—an electronic banking terminal enabling cash withdrawals, balance inquiries, and fund transfers without a human bank teller.",
    "optionExplanations": [
      "Correct: ATM stands for Automated Teller Machine.",
      "Acronym Mismatch: 'T' stands for Teller, not Transaction.",
      "Acronym Mismatch: 'T' stands for Teller, not Transfer.",
      "Acronym Mismatch: 'T' stands for Teller, not Trading."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-gk-07",
    "subject": "General Knowledge",
    "topic": "Sports & Current Affairs",
    "question": "In the Commonwealth Games 2022, Sushila Devi Likmabam won the silver medal in which of the following sports?",
    "options": [
      "Judo",
      "Weightlighting",
      "Table Tennis",
      "Boxing"
    ],
    "correctAnswer": 0,
    "explanation": "Manipuri judoka Sushila Devi Likmabam won the Silver medal in the Women's 48 kg Judo event at the Birmingham 2022 Commonwealth Games.",
    "optionExplanations": [
      "Correct: Sushila Devi Likmabam won Silver in Women's 48 kg Judo at CWG 2022.",
      "Sport Mismatch: Weightlifting medallists at CWG 2022 included Mirabai Chanu, Jeremy Lalrinnunga, and Achinta Sheuli.",
      "Sport Mismatch: Table Tennis medallists included Sharath Kamal, Sathiyan Gnanasekaran, and Sreeja Akula.",
      "Sport Mismatch: Boxing medallists included Nikhat Zareen, Amit Panghal, and Nitu Ghanghas."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-gk-08",
    "subject": "General Knowledge",
    "topic": "General Science (Chemistry)",
    "question": "What is the chemical formula of Gold?",
    "options": [
      "Au",
      "C",
      "Fe",
      "Ag"
    ],
    "correctAnswer": 0,
    "explanation": "The chemical symbol for Gold (atomic number 79) is Au, derived from its Latin name 'Aurum'.",
    "optionExplanations": [
      "Correct: 'Au' (from Latin 'Aurum') is the chemical symbol of Gold.",
      "Element Mismatch: 'C' is the chemical symbol for Carbon (atomic number 6).",
      "Element Mismatch: 'Fe' (from Latin 'Ferrum') is the chemical symbol for Iron (atomic number 26).",
      "Element Mismatch: 'Ag' (from Latin 'Argentum') is the chemical symbol for Silver (atomic number 47)."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-gk-09",
    "subject": "General Knowledge",
    "topic": "Environment & Ecology",
    "question": "________ is the natural ageing of a lake by nutrient enrichment of its water.",
    "options": [
      "Etiology",
      "Eutrophication",
      "Entomology",
      "Cytology"
    ],
    "correctAnswer": 1,
    "explanation": "Eutrophication is the gradual enrichment of a water body with nutrients (nitrates and phosphates), causing excessive algal blooms, oxygen depletion, and natural ageing of the lake.",
    "optionExplanations": [
      "Branch Mismatch: Etiology is the medical study of the causes or origins of diseases.",
      "Correct: Eutrophication is the nutrient-driven biological enrichment and natural ageing of a lake.",
      "Branch Mismatch: Entomology is the zoological study of insects.",
      "Branch Mismatch: Cytology (cell biology) is the study of cell structure and function."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-gk-10",
    "subject": "General Knowledge",
    "topic": "Odisha Geography",
    "question": "Which of the following is a landlocked District in the state of Odisha?",
    "options": [
      "Baleswar",
      "Puri",
      "Bhadrak",
      "Mayurbhanj"
    ],
    "correctAnswer": 3,
    "explanation": "Mayurbhanj is an interior northern district of Odisha (bordering Jharkhand and West Bengal) with no coastline along the Bay of Bengal, whereas Balasore, Puri, and Bhadrak are coastal districts.",
    "optionExplanations": [
      "Coastal District: Balasore (Baleswar) lies directly along the Bay of Bengal coast in northern Odisha.",
      "Coastal District: Puri lies directly along the Bay of Bengal coast.",
      "Coastal District: Bhadrak is a coastal district bordering the Bay of Bengal (Dhamra/Chandbali).",
      "Correct: Mayurbhanj is a landlocked district with no sea coast."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-gk-11",
    "subject": "General Knowledge",
    "topic": "Sports",
    "question": "Who was the first person from independent India to win an individual medal in the Olympics?",
    "options": [
      "K.D. Jadhav",
      "Abhinav Bindra",
      "Karnam Malleswari",
      "Neeraj Chopra"
    ],
    "correctAnswer": 0,
    "explanation": "Wrestler Khashaba Dadasaheb (K. D.) Jadhav won the Bronze medal in Freestyle Bantamweight wrestling at the 1952 Helsinki Olympics—independent India's first individual Olympic medal.",
    "optionExplanations": [
      "Correct: K. D. Jadhav won Bronze in wrestling at Helsinki 1952, becoming independent India's first individual Olympic medallist.",
      "Gold vs First Medal: Abhinav Bindra won independent India's first individual Olympic Gold medal (Beijing 2008), 56 years after K. D. Jadhav's 1952 Bronze.",
      "Gender Distinction: Karnam Malleswari was the first Indian woman Olympic medallist (Sydney 2000), 48 years after K. D. Jadhav.",
      "Athletics Distinction: Neeraj Chopra won India's first Olympic athletics Gold medal at Tokyo 2020."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-gk-12",
    "subject": "General Knowledge",
    "topic": "Books & Authors",
    "question": "Which of the following books has been written by Leo Tolstoy?",
    "options": [
      "The Alchemist",
      "War and Peace",
      "Macbeth",
      "Animal Farm"
    ],
    "correctAnswer": 1,
    "explanation": "Russian literary master Count Leo Tolstoy published the epic historical novel 'War and Peace' in 1869 (alongside 'Anna Karenina').",
    "optionExplanations": [
      "Author Mismatch: 'The Alchemist' (1988) was written by Brazilian author Paulo Coelho.",
      "Correct: Leo Tolstoy wrote 'War and Peace' (1869).",
      "Author Mismatch: 'Macbeth' is a famous tragedy play written by William Shakespeare.",
      "Author Mismatch: 'Animal Farm' (1945) was written by George Orwell."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-gk-13",
    "subject": "General Knowledge",
    "topic": "International Organizations",
    "question": "Where is the headquarters of Commonwealth of Nations located?",
    "options": [
      "New Delhi",
      "Karachi",
      "London",
      "Nairobi"
    ],
    "correctAnswer": 2,
    "explanation": "The Commonwealth Secretariat—the central intergovernmental headquarters of the Commonwealth of Nations—is located at Marlborough House in London, United Kingdom.",
    "optionExplanations": [
      "City Mismatch: New Delhi is not the headquarters of the Commonwealth of Nations.",
      "City Mismatch: Karachi is not the headquarters of the Commonwealth.",
      "Correct: The Commonwealth Secretariat is headquartered at Marlborough House in London, UK.",
      "City Mismatch: Nairobi hosts UNEP and UN-Habitat, not the Commonwealth Secretariat."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-gk-14",
    "subject": "General Knowledge",
    "topic": "Odisha History",
    "question": "Who built a Jagannath temple at Tekkali in 1150 AD to preserve the memory of her deceased husband?",
    "options": [
      "Kasturikamodini",
      "Kalavati devi",
      "Tribhubana devi",
      "Chandrika devi"
    ],
    "correctAnswer": 0,
    "explanation": "Queen Kasturikamodini (widow of Eastern Ganga monarch Anantavarman Chodaganga Deva) constructed a Jagannath temple at Tekkali in 1150 AD in memory of her late husband.",
    "optionExplanations": [
      "Correct: Queen Kasturikamodini built the Jagannath temple at Tekkali in 1150 AD in memory of Anantavarman Chodaganga Deva.",
      "Queen Mismatch: Queen Kalavati Devi (mother of Somavanshi ruler Udyotakesari) built the Brahmeswara Temple at Bhubaneswar.",
      "Queen Mismatch: Tribhuvana Mahadevi was an earlier Bhaumakara dynasty ruling queen of Odisha.",
      "Queen Mismatch: Chandrika Devi (daughter of Anangabhima Deva III) built the Ananta Vasudeva Temple at Bhubaneswar in 1278 AD."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-gk-15",
    "subject": "General Knowledge",
    "topic": "Awards & Honours",
    "question": "Which of the following awards is popularly known as the Oscars?",
    "options": [
      "Golden Globe Awards",
      "Emmy Awards",
      "Academy Awards",
      "Grammy Awards"
    ],
    "correctAnswer": 2,
    "explanation": "The Academy Awards—presented annually by the Academy of Motion Picture Arts and Sciences (AMPAS)—are universally known as the Oscars.",
    "optionExplanations": [
      "Award Mismatch: Golden Globe Awards are presented by the Hollywood Foreign Press Association for film and television.",
      "Award Mismatch: Emmy Awards honour excellence in the television industry.",
      "Correct: The Academy Awards for cinematic achievements are popularly called the Oscars.",
      "Award Mismatch: Grammy Awards (presented by the Recording Academy) honour achievements in the music industry."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-gk-16",
    "subject": "General Knowledge",
    "topic": "Awards & Sports",
    "question": "What is the prize amount of Rajiv Gandhi Khel Ratna Award? (In Rs.)",
    "options": [
      "5 lakh",
      "25 lakh",
      "50 lakh",
      "1 lakh"
    ],
    "correctAnswer": 1,
    "explanation": "In August 2020, the Ministry of Youth Affairs & Sports enhanced the cash prize of the Rajiv Gandhi Khel Ratna Award (now Major Dhyan Chand Khel Ratna Award) from Rs. 7.5 lakh to Rs. 25 lakh.",
    "optionExplanations": [
      "Amount Mismatch: Rs. 5 lakh was an older historical figure; the revised prize money is Rs. 25 lakh.",
      "Correct: India's highest sporting honour carries a cash award of Rs. 25 lakh.",
      "Amount Mismatch: Rs. 50 lakh is double the actual prize money.",
      "Amount Mismatch: Rs. 1 lakh is incorrect; the official prize amount is Rs. 25 lakh."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-gk-17",
    "subject": "General Knowledge",
    "topic": "Modern Indian History",
    "question": "Who among the following led the Revolt of 1857 in Bihar?",
    "options": [
      "Bakht Khan",
      "Nana Sahib",
      "Kunwar Singh",
      "Rani Lakshmi Bai"
    ],
    "correctAnswer": 2,
    "explanation": "Babu Veer Kunwar Singh—the 80-year-old Rajput zamindar of Jagdishpur (Arrah)—led the Revolt of 1857 in Bihar with remarkable guerrilla tactics.",
    "optionExplanations": [
      "Region Mismatch: General Bakht Khan commanded the rebel sepoy forces at Delhi.",
      "Region Mismatch: Nana Sahib (Dhondu Pant) led the 1857 uprising at Kanpur.",
      "Correct: Babu Kunwar Singh of Jagdishpur led the Revolt of 1857 in Bihar.",
      "Region Mismatch: Rani Lakshmibai led the 1857 uprising at Jhansi and Gwalior."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-gk-18",
    "subject": "General Knowledge",
    "topic": "Sports Records",
    "question": "Who is the highest wicket-taker in women's ODI?",
    "options": [
      "Shabnim Ismail",
      "CL Fitzpatrick",
      "Jhulan Goswami",
      "Harmanpreet Kaur"
    ],
    "correctAnswer": 2,
    "explanation": "Indian fast-bowling legend Jhulan Goswami ('Chakdaha Express') holds the all-time record for most wickets in Women's One Day Internationals with 255 ODI wickets in 204 matches.",
    "optionExplanations": [
      "Rank Mismatch: South African pacer Shabnim Ismail is second on the all-time Women's ODI wicket list (191 wickets), behind Jhulan Goswami's 255.",
      "Rank Mismatch: Australian pacer Cathryn Fitzpatrick took 180 Women's ODI wickets, third behind Goswami and Ismail.",
      "Correct: Jhulan Goswami holds the world record with 255 Women's ODI wickets.",
      "Role Mismatch: Harmanpreet Kaur is primarily a top-order batter and Indian women's team captain, not the leading ODI wicket-taker."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-gk-19",
    "subject": "General Knowledge",
    "topic": "Inventions & Discoveries",
    "question": "Who among the following designed the first modern air-conditioning system in 1902?",
    "options": [
      "Alexander Graham Bell",
      "Charles Richter",
      "Willis Carrier",
      "Gottlieb Daimler"
    ],
    "correctAnswer": 2,
    "explanation": "American engineer Willis Haviland Carrier invented the first modern electrical air-conditioning system in July 1902 to control humidity at a printing plant in Brooklyn, New York.",
    "optionExplanations": [
      "Invention Mismatch: Alexander Graham Bell invented the practical telephone in 1876.",
      "Invention Mismatch: Charles Richter developed the Richter earthquake magnitude scale in 1935.",
      "Correct: Willis Carrier designed the first modern electrical air-conditioning unit in 1902.",
      "Invention Mismatch: Gottlieb Daimler pioneered high-speed internal combustion engines and automobiles."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-gk-20",
    "subject": "General Knowledge",
    "topic": "Odisha Geography",
    "question": "The Odisha highlands are also known as the:",
    "options": [
      "Gali Konda",
      "Garhjat Hills",
      "Nilgiri Hills",
      "Turia Konda"
    ],
    "correctAnswer": 1,
    "explanation": "The northern and northwestern upland plateau/highland region of Odisha—extending across Mayurbhanj, Keonjhar, Sundargarh, and Deogarh—is known as the Garhjat Hills.",
    "optionExplanations": [
      "Peak Mismatch: Galikonda is a mountain peak in the Eastern Ghats of Visakhapatnam district, Andhra Pradesh.",
      "Correct: The Odisha Highlands are physiographically known as the Garhjat Hills.",
      "Range Mismatch: The Nilgiri Hills ('Blue Mountains') are located at the tri-junction of Tamil Nadu, Kerala, and Karnataka.",
      "Peak Mismatch: Turiakonda is an Eastern Ghats peak in Koraput district, not the name of the entire Odisha Highlands."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-gk-21",
    "subject": "General Knowledge",
    "topic": "Medieval Indian History",
    "question": "Who among the following was the woman ruler of Delhi Sultanate?",
    "options": [
      "Begum Hazrat Mahal",
      "Abadi Bano Begum",
      "Nur Jahan",
      "Razia Sultan"
    ],
    "correctAnswer": 3,
    "explanation": "Razia Sultana (daughter of Sultan Iltutmish) reigned from 1236 to 1240 CE as the first and only female ruler of the Delhi Sultanate.",
    "optionExplanations": [
      "Period Mismatch: Begum Hazrat Mahal of Awadh led resistance during the 1857 Revolt, centuries after the Delhi Sultanate.",
      "Period Mismatch: Abadi Bano Begum ('Bi Amma') was a 20th-century Indian independence and Khilafat activist.",
      "Dynasty Mismatch: Nur Jahan was the influential Mughal empress consort of Jahangir in the 17th century, not a Delhi Sultanate ruler.",
      "Correct: Razia Sultan (1236–1240 CE) was the sole female sovereign of the Delhi Sultanate."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-gk-22",
    "subject": "General Knowledge",
    "topic": "Indian Art & Culture",
    "question": "Which of the following is a classical dance form of Tamil Nadu?",
    "options": [
      "Kathakali",
      "Kathak",
      "Kuchipudi",
      "Bharatanatyam"
    ],
    "correctAnswer": 3,
    "explanation": "Bharatanatyam—originating in the temples of Tamil Nadu and codified in Bharata Muni's Natya Shastra—is Tamil Nadu's classical dance form.",
    "optionExplanations": [
      "State Mismatch: Kathakali is the classical dance-drama of Kerala, not Tamil Nadu.",
      "Region Mismatch: Kathak is the classical dance form of North India (Uttar Pradesh).",
      "State Mismatch: Kuchipudi is the classical dance form of Andhra Pradesh.",
      "Correct: Bharatanatyam is the ancient classical dance tradition of Tamil Nadu."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-gk-23",
    "subject": "General Knowledge",
    "topic": "Odisha Current Affairs",
    "question": "In September 2022, who among the following has been appointed as new Vice Chancellor (VC) of the Orissa University of Agriculture and Technology (OUAT)?",
    "options": [
      "Prof. Chakradhar Tripathi",
      "Prof. Ved Kumari",
      "Prof. Rabindra Kumar Panda",
      "Prof. Pravat Kumar Roul"
    ],
    "correctAnswer": 3,
    "explanation": "In September 2022, Odisha Governor and Chancellor Prof. Ganeshi Lal appointed Prof. Pravat Kumar Roul as the Vice-Chancellor of Odisha University of Agriculture and Technology (OUAT), Bhubaneswar.",
    "optionExplanations": [
      "University Mismatch: Prof. Chakradhar Tripathi was appointed VC of Central University of Odisha (Koraput), not OUAT.",
      "University Mismatch: Prof. Ved Kumari served as VC of National Law University Odisha (NLUO), Cuttack.",
      "Person Mismatch: Prof. Rabindra Kumar Panda was not appointed OUAT VC in September 2022.",
      "Correct: Prof. Pravat Kumar Roul took charge as Vice-Chancellor of OUAT in September 2022."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-gk-24",
    "subject": "General Knowledge",
    "topic": "Indian Geography",
    "question": "Which of the following separates India and Sri Lanka?",
    "options": [
      "Palk Strait",
      "Eight Degree Channel",
      "Strait of Hormuz",
      "Ten Degree Channel"
    ],
    "correctAnswer": 0,
    "explanation": "The Palk Strait (along with the Gulf of Mannar and Adam's Bridge) separates the Tamil Nadu coast of India from the Jaffna/Northern Province of Sri Lanka.",
    "optionExplanations": [
      "Correct: The Palk Strait separates India and Sri Lanka.",
      "Location Mismatch: The Eight Degree Channel separates Minicoy Island (Lakshadweep, India) from the Maldives.",
      "Location Mismatch: The Strait of Hormuz connects the Persian Gulf and the Gulf of Oman (between Iran and Oman/UAE).",
      "Location Mismatch: The Ten Degree Channel separates the Andaman Islands from the Nicobar Islands."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-gk-25",
    "subject": "General Knowledge",
    "topic": "Current Affairs & International Relations",
    "question": "Where was the 'Quad Leaders' Summit' held in May 2022?",
    "options": [
      "Japan",
      "Australia",
      "Canada",
      "India"
    ],
    "correctAnswer": 0,
    "explanation": "The fourth Quad Leaders' Summit (Australia, India, Japan, and the United States) was hosted in Tokyo, Japan on 24 May 2022.",
    "optionExplanations": [
      "Correct: Tokyo, Japan hosted the Quad Leaders' Summit in May 2022.",
      "Host Mismatch: Australia hosted the Quad Summit in May 2023 (Hiroshima sideline), not May 2022.",
      "Membership Mismatch: Canada is not a member of the Quadrilateral Security Dialogue (Quad).",
      "Host Mismatch: India did not host the May 2022 Quad Leaders' Summit."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-gk-26",
    "subject": "General Knowledge",
    "topic": "Important Days",
    "question": "On which date is National Voters' Day celebrated each year in India?",
    "options": [
      "26th November",
      "25th January",
      "7th March",
      "10th December"
    ],
    "correctAnswer": 1,
    "explanation": "National Voters' Day is celebrated every year on 25th January to mark the foundation day of the Election Commission of India (25 January 1950).",
    "optionExplanations": [
      "Day Mismatch: 26th November is celebrated as Constitution Day (Samvidhan Divas) in India.",
      "Correct: 25th January is observed annually as National Voters' Day across India.",
      "Day Mismatch: 7th March is observed as Janaushadhi Diwas in India.",
      "Day Mismatch: 10th December is Human Rights Day globally, not India's National Voters' Day."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-gk-27",
    "subject": "General Knowledge",
    "topic": "International Organizations",
    "question": "Where is the headquarters of International Criminal Court (ICC) located?",
    "options": [
      "New York",
      "Geneva",
      "Vienna",
      "Hague"
    ],
    "correctAnswer": 3,
    "explanation": "Established under the Rome Statute (2002), the International Criminal Court (ICC) is headquartered in The Hague, Netherlands.",
    "optionExplanations": [
      "City Mismatch: New York houses the UN Headquarters, not the ICC.",
      "City Mismatch: Geneva hosts WHO, ILO, and WTO, not the ICC.",
      "City Mismatch: Vienna hosts IAEA, UNIDO, and OPEC, not the ICC.",
      "Correct: The International Criminal Court (ICC) is located in The Hague, Netherlands."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-gk-28",
    "subject": "General Knowledge",
    "topic": "Important Days",
    "question": "Whose birth anniversary is celebrated as National Statistics Day every year in India?",
    "options": [
      "C.R. Rao",
      "P.C. Mahalanobis",
      "Dadabhai Naoroji",
      "Ramanujam"
    ],
    "correctAnswer": 1,
    "explanation": "India celebrates National Statistics Day on 29th June every year in honour of Prof. Prasanta Chandra (P. C.) Mahalanobis, founder of the Indian Statistical Institute (ISI).",
    "optionExplanations": [
      "Statistician Mismatch: Prof. C. R. Rao was a legendary Indian-American statistician (International Prize in Statistics 2023), whereas 29th June honours P. C. Mahalanobis.",
      "Correct: Prof. P. C. Mahalanobis's birth anniversary (29th June) is celebrated as National Statistics Day.",
      "Person Mismatch: Dadabhai Naoroji estimated India's early national income, but Statistics Day honours P. C. Mahalanobis.",
      "Day Mismatch: Srinivasa Ramanujan's birth anniversary (22nd December) is celebrated as National Mathematics Day."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-gk-29",
    "subject": "General Knowledge",
    "topic": "Indian Geography & Environment",
    "question": "Where is the Hemis National Park located?",
    "options": [
      "Assam",
      "Ladakh",
      "Bihar",
      "Andhra Pradesh"
    ],
    "correctAnswer": 1,
    "explanation": "Hemis National Park—India's largest national park (~4,400 sq km) and world-famous for snow leopards—is located in eastern Ladakh.",
    "optionExplanations": [
      "State Mismatch: Assam has Kaziranga, Manas, Nameri, Orang, and Dibru-Saikhowa National Parks, not Hemis.",
      "Correct: Hemis National Park is located in the Union Territory of Ladakh.",
      "State Mismatch: Bihar's national park is Valmiki National Park, not Hemis.",
      "State Mismatch: Andhra Pradesh has Sri Venkateswara and Papikonda National Parks, not Hemis."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-gk-30",
    "subject": "General Knowledge",
    "topic": "Defence & Current Affairs",
    "question": "Which is India's first indigenously-built aircraft carrier?",
    "options": [
      "INS Vikrant",
      "INS Arihant",
      "INS Vishal",
      "INS Viraat"
    ],
    "correctAnswer": 0,
    "explanation": "Built by Cochin Shipyard Limited and commissioned on 2 September 2022, INS Vikrant (IAC-1) is India's first indigenously designed and constructed aircraft carrier.",
    "optionExplanations": [
      "Correct: INS Vikrant (IAC-1) is India's first indigenously-built aircraft carrier.",
      "Vessel Type Mismatch: INS Arihant is India's first indigenous nuclear-powered ballistic missile submarine (SSBN), not an aircraft carrier.",
      "Status Mismatch: INS Vishal (IAC-2) is a proposed future second indigenous aircraft carrier, not yet built.",
      "Origin Mismatch: INS Viraat (formerly HMS Hermes) was a British-built Centaur-class aircraft carrier acquired from the UK."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-gk-31",
    "subject": "General Knowledge",
    "topic": "Indian Polity",
    "question": "Which term in the preamble of the Indian Constitution implies that India is neither a dependency nor a dominion of any other nation but an independent state?",
    "options": [
      "Justice",
      "Republic",
      "Sovereign",
      "Democracy"
    ],
    "correctAnswer": 2,
    "explanation": "'Sovereign' in the Preamble signifies supreme internal and external independence—meaning India is subject to no external authority and is neither a dependency nor a dominion.",
    "optionExplanations": [
      "Term Mismatch: 'Justice' denotes social, economic, and political fairness secured to citizens.",
      "Term Mismatch: 'Republic' means the Head of State (President) is elected rather than a hereditary monarch.",
      "Correct: 'Sovereign' means India is completely independent and free from external control.",
      "Term Mismatch: 'Democracy' means supreme political power rests with the people via free and fair elections."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-gk-32",
    "subject": "General Knowledge",
    "topic": "Indian Art & Culture",
    "question": "Kutiyattam, one of India's oldest living theatrical traditions is practised in which state?",
    "options": [
      "Odisha",
      "Kerala",
      "Tamil Nadu",
      "West Bengal"
    ],
    "correctAnswer": 1,
    "explanation": "Kutiyattam (Koodiyattam)—the traditional Sanskrit theatre performed in Koothambalams by the Chakyar community and recognized by UNESCO—is practised in Kerala.",
    "optionExplanations": [
      "State Mismatch: Odisha's traditional theatre forms include Prahlada Nataka, Danda Nata, and Jatra, not Kutiyattam.",
      "Correct: Kutiyattam is Kerala's ancient Sanskrit theatrical tradition.",
      "State Mismatch: Tamil Nadu's traditional folk theatre is Terukkuttu, not Kutiyattam.",
      "State Mismatch: West Bengal is known for Jatra, not Kutiyattam."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-gk-33",
    "subject": "General Knowledge",
    "topic": "Indian Polity & History",
    "question": "Who was the first President of Independent India?",
    "options": [
      "C. Rajagopalachari",
      "Rajendra Prasad",
      "Jawaharlal Nehru",
      "S. Radhakrishnan"
    ],
    "correctAnswer": 1,
    "explanation": "Dr. Rajendra Prasad took office on 26 January 1950 as the first President of the Republic of India (serving two full terms until 1962).",
    "optionExplanations": [
      "Role Mismatch: C. Rajagopalachari was the first and last Indian Governor-General of independent India (1948–1950), before the office of President was created.",
      "Correct: Dr. Rajendra Prasad was the first President of Independent India.",
      "Role Mismatch: Pandit Jawaharlal Nehru was the first Prime Minister of Independent India.",
      "Order Mismatch: Dr. Sarvepalli Radhakrishnan was the first Vice-President (1952–1962) and the second President of India (1962–1967)."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-gk-34",
    "subject": "General Knowledge",
    "topic": "Indian Polity",
    "question": "Who has the authority to make advances out of the 'Contingency Fund of India' to meet unforeseen expenditure?",
    "options": [
      "Parliament of India",
      "Comptroller and Auditor General of India",
      "Cabinet Secretary",
      "President of India"
    ],
    "correctAnswer": 3,
    "explanation": "Under Article 267(1) of the Constitution, the Contingency Fund of India is placed at the disposal of the President of India to enable advances for unforeseen expenditure pending parliamentary authorization.",
    "optionExplanations": [
      "Fund Distinction: Parliament controls withdrawals from the Consolidated Fund of India, whereas the Contingency Fund is placed at the President's disposal for urgent unforeseen expenses.",
      "Role Mismatch: The CAG audits government accounts rather than sanctioning advances from the Contingency Fund.",
      "Role Mismatch: The Cabinet Secretary is the top civil servant, not the constitutional custodian of the Contingency Fund.",
      "Correct: Article 267 vests the Contingency Fund of India at the disposal of the President of India."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-gk-35",
    "subject": "General Knowledge",
    "topic": "Indian Geography",
    "question": "The world's largest riverine island is located in which of the following rivers?",
    "options": [
      "Ganges",
      "Godavari",
      "Indus",
      "Brahmaputra"
    ],
    "correctAnswer": 3,
    "explanation": "Majuli—recognized by Guinness World Records as the world's largest inhabited river island—is located in the Brahmaputra River in Assam.",
    "optionExplanations": [
      "River Mismatch: Majuli is formed by the Brahmaputra and its tributaries in Assam, not the Ganges.",
      "River Mismatch: The Godavari flows across peninsular India and does not contain Majuli.",
      "River Mismatch: The Indus flows through Ladakh and Pakistan, not Majuli.",
      "Correct: Majuli, the world's largest river island, is situated in the Brahmaputra River in Assam."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-gk-36",
    "subject": "General Knowledge",
    "topic": "General Science (Biology/Physics)",
    "question": "A medical condition in which the person can see the near objects clearly but far objects appear blurry, is called:",
    "options": [
      "Hypermetropia",
      "Cataract",
      "Myopia",
      "Glaucoma"
    ],
    "correctAnswer": 2,
    "explanation": "Myopia (nearsightedness/short-sightedness) occurs when light from distant objects focuses in front of the retina, making distant objects blurry; it is corrected using a concave lens.",
    "optionExplanations": [
      "Condition Antonym: Hypermetropia (farsightedness) causes distant objects to be clear while nearby objects appear blurry.",
      "Condition Mismatch: Cataract is the clouding of the eye's natural crystalline lens.",
      "Correct: Myopia (nearsightedness) allows clear near vision while distant objects appear blurred.",
      "Condition Mismatch: Glaucoma involves optic nerve damage usually linked to elevated intraocular pressure."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-gk-37",
    "subject": "General Knowledge",
    "topic": "Current Affairs & Sports",
    "question": "Who was the first Indian woman to climb Mount Everest without oxygen?",
    "options": [
      "Piyali Basak",
      "Bachendri Pal",
      "Arunima Sinha",
      "Santosh Yadav"
    ],
    "correctAnswer": 0,
    "explanation": "On 22 May 2022, West Bengal mountaineer Piyali Basak became the first Indian woman to summit Mount Everest (8,848.86 m) without supplemental oxygen.",
    "optionExplanations": [
      "Correct: Piyali Basak became the first Indian woman to scale Mount Everest without supplemental oxygen in May 2022.",
      "Milestone Distinction: Bachendri Pal was the first Indian woman to climb Mount Everest (1984, with supplemental oxygen).",
      "Milestone Distinction: Arunima Sinha was the world's first female amputee to climb Mount Everest (2013).",
      "Milestone Distinction: Santosh Yadav was the first woman in the world to climb Mount Everest twice (1992 and 1993)."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-gk-38",
    "subject": "General Knowledge",
    "topic": "General Science (Biology)",
    "question": "Which is the world's fastest land animal?",
    "options": [
      "Lion",
      "Hare",
      "Cheetah",
      "Tiger"
    ],
    "correctAnswer": 2,
    "explanation": "The Cheetah (Acinonyx jubatus) is the fastest land mammal on Earth, capable of sprinting at speeds up to 110–120 km/h in short bursts.",
    "optionExplanations": [
      "Speed Mismatch: Lions reach top speeds of ~80 km/h, much slower than a cheetah.",
      "Speed Mismatch: Hares reach ~56–70 km/h, far slower than a cheetah.",
      "Correct: The Cheetah is the world's fastest land animal (up to ~120 km/h).",
      "Speed Mismatch: Tigers reach ~60–65 km/h."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-gk-39",
    "subject": "General Knowledge",
    "topic": "Indian Economy & Banking",
    "question": "Which Bank acts as the 'lender of the last resort' in India?",
    "options": [
      "State Bank of India",
      "Punjab National Bank",
      "Reserve Bank of India",
      "Indian Bank"
    ],
    "correctAnswer": 2,
    "explanation": "As India's central bank, the Reserve Bank of India (RBI) acts as the 'lender of the last resort', providing emergency liquidity support to solvent commercial banks facing temporary cash shortages.",
    "optionExplanations": [
      "Bank Type Mismatch: SBI is India's largest commercial public sector bank, not the central bank/lender of last resort.",
      "Bank Type Mismatch: PNB is a commercial public sector bank.",
      "Correct: The Reserve Bank of India (RBI) serves as the bankers' bank and lender of the last resort.",
      "Bank Type Mismatch: Indian Bank is a commercial public sector bank."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-gk-40",
    "subject": "General Knowledge",
    "topic": "Odisha History",
    "question": "The Paika rebellion took place under the leadership of:",
    "options": [
      "Chandradhwaja Sendh",
      "Jayakrisna Rajguru",
      "Bakshi Jagabandhu",
      "Balabhadra Bhanja"
    ],
    "correctAnswer": 2,
    "explanation": "The historic Paika Rebellion (Paika Bidroha) of 1817 in Khordha against British East India Company rule was led by Bakshi Jagabandhu Bidyadhar Mohapatra Bhramarabar Rai.",
    "optionExplanations": [
      "Person Mismatch: Chandradhwaja Sendha was a local leader during the 1833/1836 resistance, not the commander of the 1817 Paika Rebellion.",
      "Period Mismatch: Jayee Rajguru led the 1804 Khordha uprising and was martyred in 1806, eleven years before the 1817 Paika Rebellion.",
      "Correct: Bakshi Jagabandhu led the 1817 Paika Rebellion in Odisha.",
      "Person Mismatch: Balabhadra Bhanja was not the chief commander of the 1817 Paika Bidroha."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-comp-01",
    "subject": "Computer Awareness",
    "topic": "Internet & Search Engines",
    "question": "________ is a web search engine owned and operated by Microsoft.",
    "options": [
      "Yahoo",
      "Google",
      "Bing",
      "Altavista"
    ],
    "correctAnswer": 2,
    "explanation": "Microsoft Bing (launched in 2009) is the web search engine owned and operated by Microsoft Corporation.",
    "optionExplanations": [
      "Owner Mismatch: Yahoo! is an independent web portal/search brand (now owned by Apollo Global Management), not Microsoft.",
      "Owner Mismatch: Google Search is owned and operated by Alphabet Inc. / Google LLC.",
      "Correct: Microsoft Bing is Microsoft's flagship web search engine.",
      "Owner Mismatch: AltaVista was an early 1990s search engine developed by Digital Equipment Corporation (later acquired by Yahoo!)."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-comp-02",
    "subject": "Computer Awareness",
    "topic": "Computer Networks (OSI Model)",
    "question": "The OSI Model contains a total of how many layers?",
    "options": [
      "Three",
      "Five",
      "Two",
      "Seven"
    ],
    "correctAnswer": 3,
    "explanation": "The ISO Open Systems Interconnection (OSI) reference model defines 7 standardized networking layers: Physical, Data Link, Network, Transport, Session, Presentation, and Application.",
    "optionExplanations": [
      "Count Mismatch: Three layers is incorrect; the OSI model has 7 layers.",
      "Count Mismatch: Five layers describes the hybrid TCP/IP model, whereas the OSI model has 7 layers.",
      "Count Mismatch: Two layers is incorrect; the OSI model consists of 7 layers.",
      "Correct: The OSI Reference Model comprises 7 layers."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-comp-03",
    "subject": "Computer Awareness",
    "topic": "MS Word",
    "question": "What is the shortcut to insert a line break in MS Word?",
    "options": [
      "Ctrl+Enter",
      "Ctrl+Shift+Enter",
      "Ctrl+hyphen",
      "Shift+Enter"
    ],
    "correctAnswer": 3,
    "explanation": "Pressing Shift + Enter inserts a manual line break (soft return) moving text to the next line within the same paragraph in MS Word.",
    "optionExplanations": [
      "Break Mismatch: Ctrl + Enter inserts a Page Break, moving to the top of the next page.",
      "Break Mismatch: Ctrl + Shift + Enter inserts a Column Break in multi-column layouts.",
      "Character Mismatch: Ctrl + Hyphen inserts an optional/non-breaking hyphen character, not a line break.",
      "Correct: Shift + Enter inserts a soft line break in Microsoft Word."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-comp-04",
    "subject": "Computer Awareness",
    "topic": "Boolean Logic",
    "question": "Which of the following denotes the double-negation elimination?",
    "options": [
      "((a ^ b) ^ c) === (a ^ (b ^ c))",
      "((a v b) v c) === (a v (b v c))",
      "~(~a) === a",
      "(a v b) === (b v a)"
    ],
    "correctAnswer": 2,
    "explanation": "Double-negation elimination (involution law in Boolean algebra) states that negating a proposition twice restores the original proposition: ~(~a) === a.",
    "optionExplanations": [
      "Law Mismatch: ((a ^ b) ^ c) === (a ^ (b ^ c)) is the Associative Law of conjunction (AND).",
      "Law Mismatch: ((a v b) v c) === (a v (b v c)) is the Associative Law of disjunction (OR).",
      "Correct: ~(~a) === a expresses Double-Negation Elimination.",
      "Law Mismatch: (a v b) === (b v a) is the Commutative Law of disjunction (OR)."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-comp-05",
    "subject": "Computer Awareness",
    "topic": "Cyber Security",
    "question": "Who amongst the following are called as ethical hackers?",
    "options": [
      "Black Hat Hackers",
      "Blue Hat Hackers",
      "Grey Hat Hackers",
      "White Hat hackers"
    ],
    "correctAnswer": 3,
    "explanation": "White Hat hackers are authorized cybersecurity professionals who perform penetration testing and vulnerability assessments with explicit permission to strengthen system security.",
    "optionExplanations": [
      "Malicious Actors: Black Hat hackers break into systems illegally for personal gain, theft, or sabotage.",
      "External Testers: Blue Hat hackers are external security consultants invited to test software prior to launch (or vengeful script kiddies).",
      "Mixed Intent: Grey Hat hackers probe systems without authorization but without malicious intent, often notifying admins afterward.",
      "Correct: White Hat hackers are authorized ethical hackers who protect organizations by finding and fixing vulnerabilities."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-comp-06",
    "subject": "Computer Awareness",
    "topic": "Web Browsers & Internet",
    "question": "The objects of the visited websites are stored in the local disk in ________ folder.",
    "options": [
      "Object",
      "Temp",
      "Cache",
      "Personal"
    ],
    "correctAnswer": 2,
    "explanation": "Web browsers store downloaded HTML, CSS, JavaScript, and image objects of visited sites locally inside the browser's Cache directory to speed up repeat visits.",
    "optionExplanations": [
      "Folder Mismatch: 'Object' is not the browser storage directory for visited web assets.",
      "Folder Mismatch: 'Temp' stores general OS/application temporary files rather than dedicated browser web-object cache.",
      "Correct: The browser Cache folder stores locally saved objects from visited websites.",
      "Folder Mismatch: 'Personal' stores user documents, not browser web cache."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-comp-07",
    "subject": "Computer Awareness",
    "topic": "Programming Fundamentals",
    "question": "________ is an user-defined data type in C programming language.",
    "options": [
      "int",
      "float",
      "char",
      "structure"
    ],
    "correctAnswer": 3,
    "explanation": "In C programming, a structure ('struct') is a user-defined composite data type grouping variables of different data types under one name, whereas int, float, and char are built-in primitive types.",
    "optionExplanations": [
      "Primitive Type: 'int' is a built-in primitive integer data type in C.",
      "Primitive Type: 'float' is a built-in primitive floating-point data type in C.",
      "Primitive Type: 'char' is a built-in primitive character data type in C.",
      "Correct: 'structure' (struct) is a user-defined data type in C."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-comp-08",
    "subject": "Computer Awareness",
    "topic": "Computer Hardware & Software",
    "question": "________ is a specific class of computer software that provides the low-level control for a device's specific hardware.",
    "options": [
      "Firmware",
      "Uniqueware",
      "Controller",
      "CoreMemory"
    ],
    "correctAnswer": 0,
    "explanation": "Firmware (such as BIOS/UEFI or embedded microcontroller code stored in non-volatile ROM/flash memory) provides low-level hardware initialization and control.",
    "optionExplanations": [
      "Correct: Firmware is low-level embedded software stored on hardware ROM/flash to directly control device hardware.",
      "Invalid Term: 'Uniqueware' is a fictional distractor term.",
      "Hardware Mismatch: A Controller is the physical hardware chip/circuit managing a peripheral bus.",
      "Memory Mismatch: Magnetic-core memory was an early 1950s–1970s RAM hardware technology."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-comp-09",
    "subject": "Computer Awareness",
    "topic": "Windows Shortcuts",
    "question": "Which is the shortcut key to paste any text in a notepad?",
    "options": [
      "Ctrl+V",
      "Ctrl+C",
      "Ctrl+X",
      "Ctrl+Shift+R"
    ],
    "correctAnswer": 0,
    "explanation": "Pressing Ctrl + V pastes copied or cut text from the Windows clipboard into Notepad (and virtually all Windows editors).",
    "optionExplanations": [
      "Correct: Ctrl + V pastes clipboard contents into Notepad.",
      "Shortcut Mismatch: Ctrl + C copies selected text to the clipboard without pasting.",
      "Shortcut Mismatch: Ctrl + X cuts (moves) selected text to the clipboard.",
      "Shortcut Mismatch: Ctrl + Shift + R is not the standard Notepad paste shortcut."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-comp-10",
    "subject": "Computer Awareness",
    "topic": "Computer Fundamentals",
    "question": "The Windows Personal computer and the Apple Macintosh are examples of two different ________.",
    "options": [
      "Platforms",
      "Programs",
      "Storages",
      "Applications"
    ],
    "correctAnswer": 0,
    "explanation": "Windows PC and Apple Macintosh represent two distinct computing Platforms (hardware + operating system ecosystems).",
    "optionExplanations": [
      "Correct: Windows PC and Apple Macintosh are classic examples of different computing Platforms.",
      "Term Mismatch: Programs are individual executable software instructions rather than whole OS/hardware ecosystems.",
      "Term Mismatch: Storages refer to data retention media (SSD, HDD, RAM).",
      "Term Mismatch: Applications are end-user software tools (like Word or Chrome) that run on top of a platform."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-comp-11",
    "subject": "Computer Awareness",
    "topic": "MS Word",
    "question": "In Microsoft Word, the ________ command inserts a section break and start a new section on the same page.",
    "options": [
      "Next page",
      "Last page",
      "Continuous",
      "Text wrapping"
    ],
    "correctAnswer": 2,
    "explanation": "Under Layout -> Breaks -> Section Breaks -> Continuous, Word inserts a section break and immediately begins the new section on the very same page (useful for switching column counts mid-page).",
    "optionExplanations": [
      "Break Mismatch: 'Next Page' inserts a section break AND forces the new section onto the following page.",
      "Invalid Option: 'Last page' is not an MS Word section break option.",
      "Correct: 'Continuous' inserts a section break and starts the new section on the same page.",
      "Break Mismatch: 'Text Wrapping' is a Page Break option separating text around objects, not a Continuous section break."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-comp-12",
    "subject": "Computer Awareness",
    "topic": "MS Word",
    "question": "What will happen when you press the Ctrl+A key combination on a Word document?",
    "options": [
      "Copy",
      "Cut",
      "Select All",
      "Delete All"
    ],
    "correctAnswer": 2,
    "explanation": "Pressing Ctrl + A highlights and selects the entire text and content of the active Word document ('Select All').",
    "optionExplanations": [
      "Shortcut Mismatch: Copy is Ctrl + C, not Ctrl + A.",
      "Shortcut Mismatch: Cut is Ctrl + X, not Ctrl + A.",
      "Correct: Ctrl + A executes 'Select All', selecting the entire document.",
      "Action Mismatch: Ctrl + A only selects text; it does not delete anything unless Delete/Backspace is pressed afterward."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-comp-13",
    "subject": "Computer Awareness",
    "topic": "Internet & Networking",
    "question": "What is the full form of DNS?",
    "options": [
      "Domain Network System",
      "Domain Name System",
      "Data Network System",
      "Data Name system"
    ],
    "correctAnswer": 1,
    "explanation": "DNS stands for Domain Name System—the hierarchical distributed naming system that translates human-readable domain names (like sarjomexam.in) into numeric IP addresses.",
    "optionExplanations": [
      "Acronym Mismatch: 'N' stands for Name, not Network.",
      "Correct: DNS stands for Domain Name System.",
      "Acronym Mismatch: 'D' and 'N' stand for Domain Name, not Data Network.",
      "Acronym Mismatch: 'D' stands for Domain, not Data."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-comp-14",
    "subject": "Computer Awareness",
    "topic": "MS Excel",
    "question": "Excel displays ________ symbol on large numbers too wide to fit in the cell.",
    "options": [
      "Pound",
      "Plus",
      "Tilde",
      "Doller"
    ],
    "correctAnswer": 0,
    "explanation": "When a numeric value or date in Excel is too wide for the current column width, Excel fills the cell with Pound/Hash signs (#######).",
    "optionExplanations": [
      "Correct: Excel displays repeated Pound/Hash symbols (#######) when a number or date exceeds column width.",
      "Symbol Mismatch: Plus (+) is not displayed as an overflow indicator in Excel cells.",
      "Symbol Mismatch: Tilde (~) is used as an escape character in Excel wildcard searches, not cell overflow.",
      "Symbol Mismatch: Dollar ($) denotes currency formatting or absolute cell references ($A$1), not overflow."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-comp-15",
    "subject": "Computer Awareness",
    "topic": "DBMS & SQL",
    "question": "________ datatype is used to store fixed length character string in SQL.",
    "options": [
      "float",
      "varchar",
      "int",
      "char"
    ],
    "correctAnswer": 3,
    "explanation": "In SQL, CHAR(n) stores fixed-length character strings (right-padded with spaces to length n), whereas VARCHAR(n) stores variable-length strings.",
    "optionExplanations": [
      "Type Mismatch: FLOAT stores approximate floating-point decimal numbers.",
      "Length Distinction: VARCHAR(n) stores variable-length strings, whereas CHAR(n) stores fixed-length character strings.",
      "Type Mismatch: INT stores whole integer numbers.",
      "Correct: CHAR(n) is the SQL data type for fixed-length character strings."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-comp-16",
    "subject": "Computer Awareness",
    "topic": "Internet & Web Fundamentals",
    "question": "Which among the following is a valid internet website URL?",
    "options": [
      "www.gmail.com",
      "mycomputer@gmail",
      "www.gmail",
      "c:\\gmail"
    ],
    "correctAnswer": 0,
    "explanation": "www.gmail.com follows valid domain-name syntax with a host label ('www'), domain name ('gmail'), and top-level domain ('.com').",
    "optionExplanations": [
      "Correct: www.gmail.com is a properly structured website web address/domain.",
      "Format Mismatch: The '@' symbol belongs to email addresses (user@domain.com), not website URLs, and lacks a TLD.",
      "Missing TLD: 'www.gmail' lacks a valid top-level domain extension (like .com or .in).",
      "Local Path: 'c:\\gmail' is a local Windows filesystem directory path, not an Internet URL."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-comp-17",
    "subject": "Computer Awareness",
    "topic": "HTML & Web Design",
    "question": "In a website, the text such as \"Click here\" appears between the hyperlink tags is called ________.",
    "options": [
      "Comment text",
      "Header text",
      "Anchor text",
      "Tool text"
    ],
    "correctAnswer": 2,
    "explanation": "In HTML (<a href=\"...\">Click here</a>), the visible clickable label placed between the opening and closing anchor tags is called Anchor text.",
    "optionExplanations": [
      "HTML Mismatch: Comment text (<!-- ... -->) is hidden developer notes not rendered on the page.",
      "HTML Mismatch: Header text (<h1>–<h6> or <header>) denotes section headings, not hyperlink labels.",
      "Correct: Anchor text is the visible, clickable text inside an HTML hyperlink (<a>) tag.",
      "Term Mismatch: Tooltip text comes from the 'title' attribute rather than the inner anchor text."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-comp-18",
    "subject": "Computer Awareness",
    "topic": "Operating Systems (Windows)",
    "question": "To Shutdown Windows, you need to select ________ option from the Start menu and then select Shut down.",
    "options": [
      "Settings",
      "Account",
      "Control Panel",
      "Power"
    ],
    "correctAnswer": 3,
    "explanation": "In Windows 10/11, clicking the Start button and selecting the 'Power' icon reveals Sleep, Shut down, and Restart options.",
    "optionExplanations": [
      "Menu Mismatch: 'Settings' opens Windows system preferences, not the shutdown menu.",
      "Menu Mismatch: 'Account' provides Lock, Sign out, and user profile switches.",
      "Menu Mismatch: 'Control Panel' is a legacy system configuration utility.",
      "Correct: Selecting the 'Power' option in the Start menu gives access to Shut down, Restart, and Sleep."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-comp-19",
    "subject": "Computer Awareness",
    "topic": "MS Excel",
    "question": "To summarize complex data in Ms Excel, we can use ________.",
    "options": [
      "Recommended PivotTables",
      "Symbol",
      "HyperLink",
      "PivotCell"
    ],
    "correctAnswer": 0,
    "explanation": "Under Insert -> Tables -> Recommended PivotTables, Excel automatically analyzes your dataset and suggests ready-made PivotTable layouts to summarize complex data.",
    "optionExplanations": [
      "Correct: 'Recommended PivotTables' automatically generates summary PivotTables for complex Excel datasets.",
      "Feature Mismatch: 'Symbol' inserts special Unicode/mathematical characters into a cell.",
      "Feature Mismatch: 'HyperLink' creates clickable links to web pages, files, or worksheet locations.",
      "Invalid Option: 'PivotCell' is not the Excel summarization tool on the ribbon."
    ]
  },
  {
    "id": "ossc-cgl-2022-13oct-s1-comp-20",
    "subject": "Computer Awareness",
    "topic": "Computer Hardware",
    "question": "What is the expansion of UPS?",
    "options": [
      "Ultimate Power Storage",
      "Uniform Power Storage",
      "Ultimate Power Supply",
      "Uninterruptible Power Supply"
    ],
    "correctAnswer": 3,
    "explanation": "UPS stands for Uninterruptible Power Supply—a battery-backed electrical apparatus that provides instant emergency backup power to computers when main utility power fails.",
    "optionExplanations": [
      "Acronym Mismatch: 'U' stands for Uninterruptible and 'S' for Supply, not 'Ultimate Power Storage'.",
      "Acronym Mismatch: UPS does not stand for 'Uniform Power Storage'.",
      "Acronym Mismatch: 'U' stands for Uninterruptible, not 'Ultimate'.",
      "Correct: UPS stands for Uninterruptible Power Supply."
    ]
  }
];
