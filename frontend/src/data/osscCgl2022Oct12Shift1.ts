import { QuestionData } from "./odishaPoliceSi2023Paper1";

export const osscCgl2022Oct12Shift1Questions: QuestionData[] = [
  {
    "id": "ossc-cgl-2022-12oct-s1-math-01",
    "subject": "Mathematics",
    "topic": "Probability",
    "question": "A five digit number is formed with the digits 4, 5, 6, 7 and 8 without repetition. Find the probability that the number is divisible by 5.",
    "options": [
      "1/5",
      "4/5",
      "3/5",
      "2/5"
    ],
    "correctAnswer": 0,
    "explanation": "Only digit 5 at units place makes the number divisible by 5 => P = 1/5.",
    optionExplanations: [
      "Correct: Only 5 at the units place makes the number divisible by 5 (1 choice out of 5 digits), giving 4!/5! = 24/120 = 1/5.",
      "Incorrect: 4/5 (96/120) is the probability that the number is NOT divisible by 5 (ending in 4, 6, 7, or 8).",
      "Incorrect: 3/5 (72/120) gives the probability of forming an even number (ending in 4, 6, or 8), not a multiple of 5.",
      "Incorrect: 2/5 (48/120) would require two qualifying units digits (such as 0 and 5), but only 5 is in the given set."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-02",
    "subject": "Mathematics",
    "topic": "Profit & Loss",
    "question": "An article is bought for Rs.27000 and sold at a loss of 20%. Find its selling price. (In Rs.)",
    "options": [
      "24600",
      "22600",
      "23600",
      "21600"
    ],
    "correctAnswer": 3,
    "explanation": "At a 20% loss on CP = Rs. 27,000, the loss amount is 0.20 × 27,000 = Rs. 5,400, so SP = 27,000 - 5,400 = Rs. 21,600.",
    optionExplanations: [
      "Incorrect: Rs. 24,600 gives a loss of Rs. 2,400 (~8.89%), which is Rs. 3,000 above the 20% loss selling price.",
      "Incorrect: Rs. 22,600 gives a loss of Rs. 4,400 (~16.30%), which is Rs. 1,000 above the required Rs. 21,600.",
      "Incorrect: Rs. 23,600 gives a loss of Rs. 3,400 (~12.59%), which is Rs. 2,000 above the required Rs. 21,600.",
      "Correct: With a 20% loss on Rs. 27,000, SP = 27,000 × 0.80 = Rs. 21,600 (loss of Rs. 5,400)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-03",
    "subject": "Mathematics",
    "topic": "Percentage & Tax",
    "question": "The price of a CPU is Rs.19323 inclusive of sales tax. If the rate of sales tax is 13%, find the printed price of the CPU. (In Rs.)",
    "options": [
      "17200",
      "17300",
      "17100",
      "17000"
    ],
    "correctAnswer": 2,
    "explanation": "Since Rs. 19,323 includes 13% sales tax (113% of printed price), Printed Price = 19,323 / 1.13 = Rs. 17,100.",
    optionExplanations: [
      "Incorrect: Adding 13% tax to Rs. 17,200 gives Rs. 19,436 (Rs. 113 higher than Rs. 19,323).",
      "Incorrect: Adding 13% tax to Rs. 17,300 gives Rs. 19,549 (Rs. 226 higher than Rs. 19,323).",
      "Correct: Printed price = 19,323 / 1.13 = Rs. 17,100 (check: 17,100 + 13% tax Rs. 2,223 = Rs. 19,323).",
      "Incorrect: Adding 13% tax to Rs. 17,000 gives Rs. 19,210 (Rs. 113 lower than Rs. 19,323)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-04",
    "subject": "Mathematics",
    "topic": "Percentage & Venn Diagram",
    "question": "In a competitive examination, 66% candidates passed in section A and 51% in section B, while 8% failed in both the sections. If 450 students passed in both the sections, find the total number of candidates who appeared in the competitive examination.",
    "options": [
      "1900",
      "1800",
      "2000",
      "1700"
    ],
    "correctAnswer": 1,
    "explanation": "Passed at least one = 92%. Both = 66 + 51 - 92 = 25% of Total = 450 => Total = 450 / 0.25 = 1800.",
    optionExplanations: [
      "Incorrect: If total candidates were 1,900, 25% passing both would be 475 students, not 450.",
      "Correct: Passed at least one section = 100% - 8% = 92%; passed both = 66% + 51% - 92% = 25%. Total = 450 / 0.25 = 1,800.",
      "Incorrect: If total candidates were 2,000, 25% passing both would be 500 students, not 450.",
      "Incorrect: If total candidates were 1,700, 25% passing both would be 425 students, not 450."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-05",
    "subject": "Mathematics",
    "topic": "Mixture & Alligation",
    "question": "A bucket contains liquid A and B in the ratio 14:15. 116 litres of the mixture is taken out and filled with 116 litres of B. Now the ratio changes to 7:8. Find the quantity of liquid B initially. (In litres)",
    "options": [
      "1800",
      "1700",
      "1600",
      "1900"
    ],
    "correctAnswer": 0,
    "explanation": "After removing 116 L (56 A, 60 B), remaining = 29x. (14x)/(15x + 116) = 7/8 => 112x = 105x + 812 => x = 116. Initial B = 15*116 + 60 = 1740 + 60 = 1800 litres.",
    optionExplanations: [
      "Correct: Removing 116 L takes 56 L of A and 60 L of B (14:15). Setting (14x)/(15x + 116) = 7/8 gives x = 116, so initial B = 15×116 + 60 = 1,800 L.",
      "Incorrect: 1,700 is not divisible by 15 (the B-ratio part) and falls 100 L short of the required 1,800 L (1,740 L is only the remaining B before adding back 60 L).",
      "Incorrect: 1,600 is not divisible by 15 and is 200 L below the true initial quantity of liquid B (1,800 L).",
      "Incorrect: 1,900 is not divisible by 15 and is 100 L above the true initial quantity of liquid B (1,800 L)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-06",
    "subject": "Mathematics",
    "topic": "Simplification",
    "question": "0.169 x 0.0267 is equal to:",
    "options": [
      "0.0045023",
      "0.0045123",
      "0.0045223",
      "0.0045323"
    ],
    "correctAnswer": 1,
    "explanation": "169 * 267 = 45123; 3 + 4 = 7 decimal places => 0.0045123.",
    optionExplanations: [
      "Incorrect: 0.0045023 corresponds to a product of 45,023, which is 100 less than the actual value 169 × 267 = 45,123.",
      "Correct: 169 × 267 = 45,123, and with 3 + 4 = 7 decimal places the product is 0.0045123.",
      "Incorrect: 0.0045223 corresponds to a product of 45,223, which is 100 more than 169 × 267 = 45,123.",
      "Incorrect: 0.0045323 corresponds to a product of 45,323, which is 200 more than 169 × 267 = 45,123."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-07",
    "subject": "Mathematics",
    "topic": "Average",
    "question": "Kishanth is on a 9 day trip with his college mates. He had decided to keep his average expense for 9 days at Rs.239. However, at the end of eighth day he realized that his expenses on first eight days were Rs.194, Rs.200, Rs.224, Rs.226, Rs.186, Rs.210, Rs.214, and Rs.212 respectively. How much should he spend on the 9th day to ensure that he meets his targeted average expense? (in Rs.)",
    "options": [
      "465",
      "495",
      "475",
      "485"
    ],
    "correctAnswer": 3,
    "explanation": "Target total = 9 * 239 = 2151. Sum of 8 days = 1666. 9th day = 2151 - 1666 = Rs. 485.",
    optionExplanations: [
      "Incorrect: Spending Rs. 465 gives a 9-day total of 1,666 + 465 = Rs. 2,131 (average ~Rs. 236.78, Rs. 20 short of target).",
      "Incorrect: Spending Rs. 495 gives a 9-day total of 1,666 + 495 = Rs. 2,161 (average ~Rs. 240.11, Rs. 10 above target).",
      "Incorrect: Spending Rs. 475 gives a 9-day total of 1,666 + 475 = Rs. 2,141 (average ~Rs. 237.89, Rs. 10 short of target).",
      "Correct: Target 9-day total = 9 × 239 = Rs. 2,151; first 8 days sum to Rs. 1,666, so 9th day = 2,151 - 1,666 = Rs. 485."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-08",
    "subject": "Mathematics",
    "topic": "Percentage",
    "question": "What is 15% of 40% of 45% of 60% of 45000?",
    "options": [
      "739",
      "749",
      "719",
      "729"
    ],
    "correctAnswer": 3,
    "explanation": "0.15 * 0.40 * 0.45 * 0.60 * 45000 = 0.0162 * 45000 = 729.",
    optionExplanations: [
      "Incorrect: 739 is 10 above the exact product (729) and is not divisible by 9, even though both 45% and 45,000 contain factor 9.",
      "Incorrect: 749 is 20 above 729 and fails the divisibility-by-9 check (7 + 4 + 9 = 20).",
      "Incorrect: 719 is 10 below 729 and fails the divisibility-by-9 check (7 + 1 + 9 = 17).",
      "Correct: 60% of 45,000 = 27,000; 45% of 27,000 = 12,150; 40% of 12,150 = 4,860; 15% of 4,860 = 729."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-09",
    "subject": "Mathematics",
    "topic": "Mixture & Alligation",
    "question": "Milk and water are in the ratio of 3:2 in a mixture of 130 litres. How much water should be added so that the ratio of milk and water becomes 2:3? (In litres)",
    "options": [
      "65",
      "67",
      "69",
      "71"
    ],
    "correctAnswer": 0,
    "explanation": "Milk = 78 L, Water = 52 L. For 2:3 ratio, Water = (3/2)*78 = 117 L. Water added = 117 - 52 = 65 litres.",
    optionExplanations: [
      "Correct: Milk = 78 L and water = 52 L. For a 2:3 ratio, water must be (3/2) × 78 = 117 L, so water added = 117 - 52 = 65 L.",
      "Incorrect: Adding 67 L makes water 119 L, giving a milk-to-water ratio of 78:119 (2 L over the required 65 L).",
      "Incorrect: Adding 69 L makes water 121 L, giving a milk-to-water ratio of 78:121 (4 L over the required 65 L).",
      "Incorrect: Adding 71 L makes water 123 L, giving a milk-to-water ratio of 78:123 = 26:41 rather than 2:3."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-10",
    "subject": "Mathematics",
    "topic": "Average",
    "question": "The average weight of a kabaddi team of 139 players is 89 kg. If the weight of the manager is included, then the average increases by 1 kg. Find the weight of the manager. (In kg)",
    "options": [
      "219",
      "239",
      "229",
      "249"
    ],
    "correctAnswer": 2,
    "explanation": "Total weight of 139 players = 139 × 89 = 12,371 kg; with the manager (140 people) at 90 kg average, total = 12,600 kg. Manager weight = 12,600 - 12,371 = 229 kg (or 89 + 140 × 1 = 229 kg).",
    optionExplanations: [
      "Incorrect: A 219 kg manager gives total 12,590 kg across 140 people (average ~89.93 kg, 10 kg short of 90 kg average).",
      "Incorrect: A 239 kg manager gives total 12,610 kg across 140 people (average ~90.07 kg, 10 kg above required).",
      "Correct: Manager weight = original average + new count × increase = 89 + 140 × 1 = 229 kg.",
      "Incorrect: A 249 kg manager gives total 12,620 kg across 140 people (average ~90.14 kg, 20 kg above required)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-11",
    "subject": "Mathematics",
    "topic": "Time & Work",
    "question": "A, B and C can complete a piece of work in 735, 490 and 1470 days respectively. Working together, they will complete the same work in how many days?",
    "options": [
      "235",
      "265",
      "245",
      "255"
    ],
    "correctAnswer": 2,
    "explanation": "Notice 735 = 3*245, 490 = 2*245, 1470 = 6*245 => LCM = 1470. Rates = 2 + 3 + 1 = 6. Time = 1470 / 6 = 245 days.",
    optionExplanations: [
      "Incorrect: At a combined rate of 6 units/day (out of 1,470 total), 235 days finishes only 1,410 units (60 units short).",
      "Incorrect: At 6 units/day, 265 days produces 1,590 units (120 units over the 1,470-unit total work).",
      "Correct: LCM(735, 490, 1470) = 1,470 units; daily rates are 2 + 3 + 1 = 6 units/day, so time = 1,470 / 6 = 245 days.",
      "Incorrect: At 6 units/day, 255 days produces 1,530 units (60 units over the 1,470-unit total work)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-12",
    "subject": "Mathematics",
    "topic": "Time & Work",
    "question": "A can do a piece of work in 210 days and B can do the same work in 525 days. With the help of C, they finished the work in 105 days. Working alone, C can do the same work in how many days?",
    "options": [
      "320",
      "350",
      "340",
      "330"
    ],
    "correctAnswer": 1,
    "explanation": "1/C = 1/105 - 1/210 - 1/525 = (10 - 5 - 2)/1050 = 3/1050 = 1/350 => 350 days.",
    optionExplanations: [
      "Incorrect: With total work = LCM(105, 210, 525) = 1,050 units, C does 3 units/day; 320 days finishes only 960 units.",
      "Correct: Rates are A+B+C = 10, A = 5, B = 2 units/day (of 1,050), so C = 3 units/day and finishes alone in 1,050 / 3 = 350 days.",
      "Incorrect: At 3 units/day, 340 days finishes 1,020 units (30 units short of 1,050).",
      "Incorrect: At 3 units/day, 330 days finishes 990 units (60 units short of 1,050)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-13",
    "subject": "Mathematics",
    "topic": "Simple Interest",
    "question": "Find the simple interest on Rs.12400 at 25% per annum for 6 months. (In Rs.)",
    "options": [
      "1660",
      "1550",
      "1770",
      "1440"
    ],
    "correctAnswer": 1,
    "explanation": "SI = (12400 * 25 * 0.5) / 100 = 124 * 12.5 = Rs. 1550.",
    optionExplanations: [
      "Incorrect: Rs. 1,660 is Rs. 110 higher than Rs. 1,550 and corresponds to ~26.77% p.a. over 6 months.",
      "Correct: For T = 6 months = 0.5 year, SI = (12,400 × 25 × 0.5) / 100 = 124 × 12.5 = Rs. 1,550.",
      "Incorrect: Rs. 1,770 is Rs. 220 higher than Rs. 1,550 and corresponds to ~28.55% p.a. over 6 months.",
      "Incorrect: Rs. 1,440 is Rs. 110 lower than Rs. 1,550 and corresponds to ~23.23% p.a. over 6 months."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-14",
    "subject": "Mathematics",
    "topic": "Mixture & Alligation",
    "question": "A can contains 96 litres of rose milk at Rs.19.5 per litre. How much water which is free of cost must be added to this can so that the cost of rose milk reduces to Rs.16 per litre? (In litres)",
    "options": [
      "21",
      "23",
      "27",
      "25"
    ],
    "correctAnswer": 0,
    "explanation": "Total cost = 96 * 19.5 = Rs. 1872. New volume = 1872 / 16 = 117 litres. Water added = 117 - 96 = 21 litres.",
    optionExplanations: [
      "Correct: Total cost = 96 × 19.5 = Rs. 1,872; at Rs. 16/L the volume must be 1,872 / 16 = 117 L, so water added = 117 - 96 = 21 L.",
      "Incorrect: Adding 23 L makes total volume 119 L, lowering the cost to 1,872 / 119 ≈ Rs. 15.73/L instead of Rs. 16/L.",
      "Incorrect: Adding 27 L makes total volume 123 L, lowering the cost to 1,872 / 123 ≈ Rs. 15.22/L instead of Rs. 16/L.",
      "Incorrect: Adding 25 L makes total volume 121 L, lowering the cost to 1,872 / 121 ≈ Rs. 15.47/L instead of Rs. 16/L."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-15",
    "subject": "Mathematics",
    "topic": "Average",
    "question": "If the arithmetic mean of 13 observations 413, 414, 416, 407, 415, 409, 411, 406, 414, 415, X, 409, 413 is 401. Find the value of \"X\" in the observations.",
    "options": [
      "277",
      "273",
      "271",
      "275"
    ],
    "correctAnswer": 2,
    "explanation": "Total = 13 * 401 = 5213. Sum of known 12 numbers = 4942. X = 5213 - 4942 = 271.",
    optionExplanations: [
      "Incorrect: X = 277 gives total 4,942 + 277 = 5,219, yielding a mean of ~401.46 rather than 401.",
      "Incorrect: X = 273 gives total 4,942 + 273 = 5,215, yielding a mean of ~401.15 rather than 401.",
      "Correct: Required total = 13 × 401 = 5,213; known 12 values sum to 4,942, so X = 5,213 - 4,942 = 271.",
      "Incorrect: X = 275 gives total 4,942 + 275 = 5,217, yielding a mean of ~401.31 rather than 401."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-16",
    "subject": "Mathematics",
    "topic": "Ratio & Proportion",
    "question": "Rs.1092 is divided among 2 men, 6 women and 8 boys so that the shares of a man, a woman and a boy are in the ratio 3: 2: 1. Then, how much does a man get? (In Rs.)",
    "options": [
      "122",
      "124",
      "120",
      "126"
    ],
    "correctAnswer": 3,
    "explanation": "Total units = 2(3) + 6(2) + 8(1) = 26. 1 unit = 1092 / 26 = 42. One man's share = 3 * 42 = Rs. 126.",
    optionExplanations: [
      "Incorrect: Rs. 122 is not divisible by 3 (a man's share is 3 units) and scales the 26-unit total to Rs. 1,057.33 instead of Rs. 1,092.",
      "Incorrect: Rs. 124 is not divisible by 3 and scales the 26-unit total to Rs. 1,074.67 instead of Rs. 1,092.",
      "Incorrect: Rs. 120 sets 1 unit = Rs. 40, giving total 26 × 40 = Rs. 1,040 (Rs. 52 short of Rs. 1,092).",
      "Correct: Total units = 2(3) + 6(2) + 8(1) = 26, so 1 unit = 1,092 / 26 = Rs. 42 and one man's share = 3 × 42 = Rs. 126."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-17",
    "subject": "Mathematics",
    "topic": "Time & Work",
    "question": "A can do a piece of work in 339 days while B can do it in 226 days. In how many days can they complete it, if they work together?",
    "options": [
      "143.6",
      "131.6",
      "139.6",
      "135.6"
    ],
    "correctAnswer": 3,
    "explanation": "Notice 339 = 3*113, 226 = 2*113. 1/T = 1/339 + 1/226 = 5/678 => T = 678 / 5 = 135.6 days.",
    optionExplanations: [
      "Incorrect: At a combined rate of 5 units/day (of LCM 678), 143.6 days covers 718 units (8 days above the required 135.6).",
      "Incorrect: At 5 units/day, 131.6 days covers only 658 units (4 days short of 135.6).",
      "Incorrect: At 5 units/day, 139.6 days covers 698 units (4 days above 135.6).",
      "Correct: With 339 = 3×113 and 226 = 2×113, LCM = 678 and combined rate = 2 + 3 = 5 units/day, so time = 678 / 5 = 135.6 days."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-18",
    "subject": "Mathematics",
    "topic": "Simple Interest",
    "question": "A lent a part of Rs.25600 to X at 8% simple interest and the rest to Y at 4% at simple interest. After 5 years, if he got an amount of Rs.33280 in total, then what is the amount lent to Y? (In Rs.)",
    "options": [
      "12700",
      "12900",
      "13000",
      "12800"
    ],
    "correctAnswer": 3,
    "explanation": "Total 5-yr SI = 33280 - 25600 = Rs. 7680 => 1-yr SI = Rs. 1536 (6% overall). By alligation: X : Y = (6 - 4) : (8 - 6) = 1 : 1 => Y = Rs. 12,800.",
    optionExplanations: [
      "Incorrect: If Y = Rs. 12,700 and X = Rs. 12,900, 5-year SI = 5,160 + 2,540 = Rs. 7,700 (Rs. 20 above Rs. 7,680).",
      "Incorrect: If Y = Rs. 12,900 and X = Rs. 12,700, 5-year SI = 5,080 + 2,580 = Rs. 7,660 (Rs. 20 below Rs. 7,680).",
      "Incorrect: If Y = Rs. 13,000 and X = Rs. 12,600, 5-year SI = 5,040 + 2,600 = Rs. 7,640 (Rs. 40 below Rs. 7,680).",
      "Correct: 1-year SI = (33,280 - 25,600)/5 = Rs. 1,536 (6% overall). Alligation gives X:Y = (6-4):(8-6) = 1:1, so Y = Rs. 12,800."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-19",
    "subject": "Mathematics",
    "topic": "Mixture & Profit",
    "question": "XYZ mixes 46 kg of rice worth Rs.50 per kg with 54 kg of rice worth Rs.70 per kg. At what rate should he sell the mixture to gain 20%? (In Rs.)",
    "options": [
      "78.96",
      "76.96",
      "72.96",
      "74.96"
    ],
    "correctAnswer": 2,
    "explanation": "Total CP = 46*50 + 54*70 = 2300 + 3780 = 6080 for 100 kg => CP/kg = Rs. 60.80. SP/kg = 60.80 * 1.20 = Rs. 72.96.",
    optionExplanations: [
      "Incorrect: Selling at Rs. 78.96/kg against CP Rs. 60.80/kg yields a ~29.87% profit, not 20%.",
      "Incorrect: Selling at Rs. 76.96/kg against CP Rs. 60.80/kg yields a ~26.58% profit, not 20%.",
      "Correct: Total CP = 46×50 + 54×70 = Rs. 6,080 for 100 kg (Rs. 60.80/kg). For 20% gain, SP = 60.80 × 1.20 = Rs. 72.96/kg.",
      "Incorrect: Selling at Rs. 74.96/kg against CP Rs. 60.80/kg yields a ~23.29% profit, not 20%."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-20",
    "subject": "Mathematics",
    "topic": "Time & Work",
    "question": "Ashton is twice good a workman as Brogan and together they can finish the same work in 40 days. In how many days will Ashton alone finish the same work?",
    "options": [
      "60",
      "66",
      "64",
      "62"
    ],
    "correctAnswer": 0,
    "explanation": "Total work = (2 + 1) * 40 = 120 units. Ashton alone takes 120 / 2 = 60 days.",
    optionExplanations: [
      "Correct: With efficiencies 2:1 (Ashton:Brogan), total work = (2 + 1) × 40 = 120 units, so Ashton alone takes 120 / 2 = 60 days.",
      "Incorrect: If Ashton took 66 days (Brogan 132), together they would take 132 / 3 = 44 days instead of 40.",
      "Incorrect: If Ashton took 64 days (Brogan 128), together they would take 128 / 3 ≈ 42.67 days instead of 40.",
      "Incorrect: If Ashton took 62 days (Brogan 124), together they would take 124 / 3 ≈ 41.33 days instead of 40."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-21",
    "subject": "Mathematics",
    "topic": "Mensuration",
    "question": "Vikram bought a new plot which needs to be fenced immediately. Due to this, the length as well as the breadth of the rectangular working place is reduced by 8%. Find the % decrease in the area.",
    "options": [
      "12.00%",
      "11.84%",
      "11.00%",
      "15.36%"
    ],
    "correctAnswer": 3,
    "explanation": "Net % decrease = 8 + 8 - (8*8)/100 = 16 - 0.64 = 15.36%.",
    optionExplanations: [
      "Incorrect: 12.00% understates the true area drop by 3.36 percentage points; two 8% cuts give 1 - 0.92² = 0.1536 (15.36%).",
      "Incorrect: 11.84% is 3.52 percentage points below the exact result from 8 + 8 - (8×8)/100 = 15.36%.",
      "Incorrect: 11.00% is 4.36 percentage points below the exact decrease of 15.36% (0.92 × 0.92 = 0.8464).",
      "Correct: Net % decrease = 8 + 8 - (8×8)/100 = 16 - 0.64 = 15.36% (new area = 84.64% of original)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-22",
    "subject": "Mathematics",
    "topic": "Average",
    "question": "If the average of three consecutive even numbers is 262, find the largest of these numbers.",
    "options": [
      "266",
      "264",
      "260",
      "262"
    ],
    "correctAnswer": 1,
    "explanation": "Middle even number = 262, so the three numbers are 260, 262, 264 => largest = 264.",
    optionExplanations: [
      "Incorrect: If 266 were the largest, the three consecutive even numbers would be 262, 264, 266 with average 264 (not 262).",
      "Correct: For three consecutive even numbers, the average equals the middle term (262), so the set is 260, 262, 264 and the largest is 264.",
      "Incorrect: 260 is the smallest of the three consecutive even numbers (260, 262, 264), not the largest.",
      "Incorrect: 262 is the middle number (the average itself), not the largest."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-23",
    "subject": "Mathematics",
    "topic": "Probability",
    "question": "From a group of 30 men and 20 women, 3 persons are selected at random. Find the probability that out of the selected three persons, two are men and one is a woman. (Approximately in %)",
    "options": [
      "42.35",
      "44.35",
      "46.35",
      "40.35"
    ],
    "correctAnswer": 1,
    "explanation": "P = (30C2 × 20C1) / 50C3 = (435 × 20) / 19,600 = 8,700 / 19,600 = 87/196 ≈ 44.39%; the closest given option is 44.35%.",
    optionExplanations: [
      "Incorrect: 42.35% is ~2.04 percentage points below the exact probability 87/196 ≈ 44.39%.",
      "Correct: (30C2 × 20C1) / 50C3 = 8,700 / 19,600 ≈ 44.39%; 44.35% is the closest given option (within 0.04 percentage points).",
      "Incorrect: 46.35% is ~1.96 percentage points above the exact probability 87/196 ≈ 44.39%.",
      "Incorrect: 40.35% is ~4.04 percentage points below the exact probability 87/196 ≈ 44.39%."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-24",
    "subject": "Mathematics",
    "topic": "Time, Speed & Distance",
    "question": "A person cycles from hostel to college at a speed of 20 kmph and reaches 14.5 minutes late. If he cycles at a speed of 24 kmph and reaches early by 14.5 minutes, find the distance between hostel and college. (In km)",
    "options": [
      "56",
      "57",
      "55",
      "58"
    ],
    "correctAnswer": 3,
    "explanation": "Time diff = 29 min = 29/60 hr. Distance = (20*24 / 4) * (29/60) = 120 * (29/60) = 58 km.",
    optionExplanations: [
      "Incorrect: A 56 km distance creates a time difference of 56×(1/20 - 1/24)×60 = 28 minutes, not 29 minutes.",
      "Incorrect: A 57 km distance creates a time difference of 28.5 minutes instead of 29 minutes.",
      "Incorrect: A 55 km distance creates a time difference of 27.5 minutes instead of 29 minutes.",
      "Correct: Total time difference = 14.5 + 14.5 = 29 min (29/60 hr). Distance = (20×24)/(24-20) × 29/60 = 120 × 29/60 = 58 km."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-25",
    "subject": "Mathematics",
    "topic": "Simplification",
    "question": "What value should come in the place of question mark (?) in the following question? 652/900 - 552/900 + 452/900 = ?",
    "options": [
      "0.5133333",
      "0.7133333",
      "0.4133333",
      "0.6133333"
    ],
    "correctAnswer": 3,
    "explanation": "(652 - 552 + 452) / 900 = 552 / 900 = 0.6133333...",
    optionExplanations: [
      "Incorrect: 0.5133333 equals 462/900 (0.10 lower than the exact sum 552/900).",
      "Incorrect: 0.7133333 equals 642/900 (0.10 higher than the exact sum 552/900).",
      "Incorrect: 0.4133333 equals 372/900 (0.20 lower than the exact sum 552/900).",
      "Correct: Combining over the common denominator 900 gives (652 - 552 + 452)/900 = 552/900 = 46/75 = 0.6133333..."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-26",
    "subject": "Mathematics",
    "topic": "Partnership",
    "question": "Ashok, Bharat, Chand enter into a partnership. Ashok contributes one-third of the whole capital while Bharat contributes as much as the contribution of Ashok and Chand together. If the profit at the end of the year is Rs.96,000, how much would Chand receive? (in Rs.)",
    "options": [
      "16000",
      "42000",
      "14000",
      "28000"
    ],
    "correctAnswer": 0,
    "explanation": "A = 1/3, B = 1/2, C = 1/6. Chand's share = 96000 / 6 = Rs. 16,000.",
    optionExplanations: [
      "Correct: Since A = 1/3 and B = A + C with A + B + C = 1, we get 2B = 1 so B = 1/2 and C = 1 - 1/3 - 1/2 = 1/6. Chand's share = 96,000 / 6 = Rs. 16,000.",
      "Incorrect: Rs. 42,000 is 7/16 of Rs. 96,000 (Rs. 26,000 above Chand's share); for comparison, Ashok gets Rs. 32,000 and Bharat gets Rs. 48,000.",
      "Incorrect: Rs. 14,000 is Rs. 2,000 below Chand's actual 1/6 share (96,000 / 6 = Rs. 16,000).",
      "Incorrect: Rs. 28,000 is 7/24 of the profit (Rs. 12,000 above Chand's Rs. 16,000 share)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-27",
    "subject": "Mathematics",
    "topic": "Statistics",
    "question": "In a moderately asymmetrical series, the values of arithmetic mean and median are 147 and 147.5 respectively. What is the value of the mode?",
    "options": [
      "154.5",
      "150.5",
      "148.5",
      "152.5"
    ],
    "correctAnswer": 2,
    "explanation": "By the empirical relation Mode = 3(Median) - 2(Mean), we get Mode = 3(147.5) - 2(147) = 442.5 - 294 = 148.5.",
    optionExplanations: [
      "Incorrect: A mode of 154.5 is 6 above the empirical value 148.5 and would require a median of 149.5 for a mean of 147.",
      "Incorrect: A mode of 150.5 is 2 above 148.5 (corresponding to a median of about 148.17 when the mean is 147).",
      "Correct: Using Mode = 3(Median) - 2(Mean) gives 3(147.5) - 2(147) = 442.5 - 294 = 148.5.",
      "Incorrect: A mode of 152.5 is 4 above 148.5 (corresponding to a median of about 148.83 when the mean is 147)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-28",
    "subject": "Mathematics",
    "topic": "Time, Speed & Distance",
    "question": "Q completes a journey in 63 hours. She travels first half of the journey at the rate of 60 kmph and second half at the rate of 66 kmph. Find the total distance of the entire journey. (In km)",
    "options": [
      "3960",
      "3760",
      "4060",
      "3860"
    ],
    "correctAnswer": 0,
    "explanation": "D/(2*60) + D/(2*66) = 63 => (D/2) * (126 / 3960) = 63 => D = 3960 km.",
    optionExplanations: [
      "Correct: Average speed for equal halves = (2 × 60 × 66)/(60 + 66) = 440/7 kmph. Total distance = 63 × (440/7) = 3,960 km (33 hr + 30 hr = 63 hr).",
      "Incorrect: Covering 3,760 km (1,880 km each half) takes 1,880/60 + 1,880/66 ≈ 59.82 hours, about 3.18 hours short of 63 hours.",
      "Incorrect: Covering 4,060 km (2,030 km each half) takes 2,030/60 + 2,030/66 ≈ 64.59 hours, about 1.59 hours over 63 hours.",
      "Incorrect: Covering 3,860 km (1,930 km each half) takes 1,930/60 + 1,930/66 ≈ 61.41 hours, about 1.59 hours short of 63 hours."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-29",
    "subject": "Mathematics",
    "topic": "Percentage & Tax",
    "question": "The printed price of a system monitor is Rs.14500. If a sales tax of 6% is realised from the buyer, find the price at which the system monitor is sold? (In Rs.)",
    "options": [
      "15370",
      "16370",
      "17370",
      "18370"
    ],
    "correctAnswer": 0,
    "explanation": "At 6% sales tax on Rs. 14,500, tax = 0.06 × 14,500 = Rs. 870. Therefore, selling price = 14,500 + 870 = Rs. 15,370.",
    optionExplanations: [
      "Correct: 6% tax on Rs. 14,500 is Rs. 870, so the final selling price is 14,500 + 870 = Rs. 15,370.",
      "Incorrect: Rs. 16,370 adds Rs. 1,870 (~12.90% tax), which is Rs. 1,000 above the 6% tax selling price.",
      "Incorrect: Rs. 17,370 adds Rs. 2,870 (~19.79% tax), which is Rs. 2,000 above the 6% tax selling price.",
      "Incorrect: Rs. 18,370 adds Rs. 3,870 (~26.69% tax), which is Rs. 3,000 above the 6% tax selling price."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-30",
    "subject": "Mathematics",
    "topic": "Partnership",
    "question": "Two persons A and B invested in a business with Rs.154000 and Rs.110000 respectively. They agreed that 40% of the profit should be divided equally among them and rest should be divided between them according to their investment. If A got 2520 rupee more than B, then find the total profit. (In Rs.)",
    "options": [
      "25205",
      "25200",
      "25225",
      "25215"
    ],
    "correctAnswer": 1,
    "explanation": "Investment ratio = 154 : 110 = 7 : 5. Difference in 60% profit = (2/12) * 0.60 * P = 0.10 * P = 2520 => P = Rs. 25,200.",
    optionExplanations: [
      "Incorrect: A total profit of Rs. 25,205 gives A an advantage of 0.10 × 25,205 = Rs. 2,520.50 rather than Rs. 2,520.",
      "Correct: Investment ratio is 154:110 = 7:5. The equal 40% share cancels out, so A's extra share on the remaining 60% is (2/12) × 0.60P = 0.10P = 2,520, giving P = Rs. 25,200.",
      "Incorrect: A total profit of Rs. 25,225 gives A an advantage of 0.10 × 25,225 = Rs. 2,522.50 rather than Rs. 2,520.",
      "Incorrect: A total profit of Rs. 25,215 gives A an advantage of 0.10 × 25,215 = Rs. 2,521.50 rather than Rs. 2,520."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-31",
    "subject": "Mathematics",
    "topic": "Percentage",
    "question": "If 74% of a number is added to 364, then the result is the number itself. Find the number.",
    "options": [
      "1500",
      "1400",
      "1600",
      "1300"
    ],
    "correctAnswer": 1,
    "explanation": "If 74% of N plus 364 equals N, then the remaining 26% of N equals 364. Thus N = 364 / 0.26 = 1,400.",
    optionExplanations: [
      "Incorrect: 74% of 1,500 is 1,110, and 1,110 + 364 = 1,474 (not 1,500; 26% of 1,500 is 390).",
      "Correct: 364 represents 100% - 74% = 26% of the number, so N = 364 / 0.26 = 1,400 (check: 1,036 + 364 = 1,400).",
      "Incorrect: 74% of 1,600 is 1,184, and 1,184 + 364 = 1,548 (not 1,600; 26% of 1,600 is 416).",
      "Incorrect: 74% of 1,300 is 962, and 962 + 364 = 1,326 (not 1,300; 26% of 1,300 is 338)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-32",
    "subject": "Mathematics",
    "topic": "Discount",
    "question": "Anwar gets a discount of 20% on his purchase bill of Rs.9700. What is the total discount he got? (In Rs.)",
    "options": [
      "1640",
      "1940",
      "1740",
      "1840"
    ],
    "correctAnswer": 1,
    "explanation": "A 20% discount on a purchase bill of Rs. 9,700 equals (20/100) × 9,700 = 0.20 × 9,700 = Rs. 1,940.",
    optionExplanations: [
      "Incorrect: Rs. 1,640 is only about 16.91% of Rs. 9,700 (Rs. 300 below the 20% discount).",
      "Correct: Discount = 20% of Rs. 9,700 = 0.20 × 9,700 = Rs. 1,940.",
      "Incorrect: Rs. 1,740 is only about 17.94% of Rs. 9,700 (Rs. 200 below the 20% discount).",
      "Incorrect: Rs. 1,840 is only about 18.97% of Rs. 9,700 (Rs. 100 below the 20% discount)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-33",
    "subject": "Mathematics",
    "topic": "Ratio & Proportion",
    "question": "Three numbers are in the ratio 26:27:28. The smallest number is 1924. Find the difference between the smallest and the largest number.",
    "options": [
      "118",
      "138",
      "148",
      "128"
    ],
    "correctAnswer": 2,
    "explanation": "26x = 1924 => x = 74. Difference = (28 - 26) * 74 = 2 * 74 = 148.",
    optionExplanations: [
      "Incorrect: A difference of 118 for 2 ratio parts means 1 part = 59, making the smallest number 26 × 59 = 1,534 instead of 1,924.",
      "Incorrect: A difference of 138 gives 1 part = 69, making the smallest number 26 × 69 = 1,794 instead of 1,924.",
      "Correct: 26x = 1,924 gives x = 74. Difference between largest (28x) and smallest (26x) = 2 × 74 = 148.",
      "Incorrect: A difference of 128 gives 1 part = 64, making the smallest number 26 × 64 = 1,664 instead of 1,924."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-34",
    "subject": "Mathematics",
    "topic": "Ratio & Proportion",
    "question": "If 19a = 20b and 23b = 19c, find a:b:c.",
    "options": [
      "20:19:23",
      "19:20:23",
      "23:20:19",
      "20:23:19"
    ],
    "correctAnswer": 0,
    "explanation": "a/b = 20/19 and b/c = 19/23 => a : b : c = 20 : 19 : 23.",
    optionExplanations: [
      "Correct: 19a = 20b gives a:b = 20:19, and 23b = 19c gives b:c = 19:23. Since b is 19 in both, a:b:c = 20:19:23.",
      "Incorrect: With 19:20:23, 19a = 361 while 20b = 400, violating 19a = 20b (a and b are swapped).",
      "Incorrect: With 23:20:19, 19a = 437 != 400 = 20b and 23b = 460 != 361 = 19c (the ratio is reversed).",
      "Incorrect: With 20:23:19, 19a = 380 != 460 = 20b and 23b = 529 != 361 = 19c (b and c are swapped)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-35",
    "subject": "Mathematics",
    "topic": "Partnership",
    "question": "Akash started a business with Rs.21,000 and is joined afterwards by Bala with Rs.36,000. After how many months did Bala join if the profits at the end of the year are divided equally?",
    "options": [
      "4",
      "7",
      "5",
      "6"
    ],
    "correctAnswer": 2,
    "explanation": "21000 * 12 = 36000 * t => t = 7 months active => joined after 12 - 7 = 5 months.",
    optionExplanations: [
      "Incorrect: Joining after 4 months means Bala invests for 8 months (36,000 × 8 = 288,000), exceeding Akash's 21,000 × 12 = 252,000.",
      "Incorrect: 7 months is the duration Bala stayed active in the business, not how many months after Akash he joined (joining after 7 leaves only 5 months: 180,000).",
      "Correct: Equal profit requires 21,000 × 12 = 36,000 × t, so t = 7 active months. Thus Bala joined after 12 - 7 = 5 months.",
      "Incorrect: Joining after 6 months leaves 6 active months (36,000 × 6 = 216,000), yielding a 7:6 profit ratio instead of equal shares."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-36",
    "subject": "Mathematics",
    "topic": "Profit & Loss",
    "question": "By selling a table for Rs.2380, a shopkeeper loses 30%. At what price should he sell it to gain 30%? (In Rs.)",
    "options": [
      "4620",
      "4520",
      "4720",
      "4420"
    ],
    "correctAnswer": 3,
    "explanation": "At 30% loss, Rs. 2,380 is 70% of CP, so CP = 2,380 / 0.70 = Rs. 3,400. To gain 30%, SP = 3,400 × 1.30 = Rs. 4,420.",
    optionExplanations: [
      "Incorrect: Selling at Rs. 4,620 on CP Rs. 3,400 yields a profit of Rs. 1,220 (~35.88%), which is Rs. 200 above 30% gain.",
      "Incorrect: Selling at Rs. 4,520 on CP Rs. 3,400 yields a profit of Rs. 1,120 (~32.94%), which is Rs. 100 above 30% gain.",
      "Incorrect: Selling at Rs. 4,720 on CP Rs. 3,400 yields a profit of Rs. 1,320 (~38.82%), which is Rs. 300 above 30% gain.",
      "Correct: CP = 2,380 / 0.70 = Rs. 3,400, so selling price for 30% gain = 3,400 × 1.30 = Rs. 4,420."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-37",
    "subject": "Mathematics",
    "topic": "Compound & Simple Interest",
    "question": "The difference between simple interest and compound interest at the same rate for Rs.6100 for 2 years is Rs.61. Find the rate of interest.",
    "options": [
      "20%",
      "15%",
      "10%",
      "5%"
    ],
    "correctAnswer": 2,
    "explanation": "61 = 6100 * (R/100)^2 => (R/100)^2 = 1/100 => R = 10%.",
    optionExplanations: [
      "Incorrect: At 20% p.a., the 2-year CI - SI difference on Rs. 6,100 is 6,100 × (0.20)^2 = Rs. 244, not Rs. 61.",
      "Incorrect: At 15% p.a., the 2-year CI - SI difference on Rs. 6,100 is 6,100 × (0.15)^2 = Rs. 137.25, not Rs. 61.",
      "Correct: For 2 years, CI - SI = P(R/100)^2, so 61 = 6,100 × (R/100)^2 gives (R/100)^2 = 1/100 and R = 10%.",
      "Incorrect: At 5% p.a., the 2-year CI - SI difference on Rs. 6,100 is 6,100 × (0.05)^2 = Rs. 15.25, not Rs. 61."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-38",
    "subject": "Mathematics",
    "topic": "Compound & Simple Interest",
    "question": "Simple interest on a sum at 20% per annum for 2 years is Rs.480. Find the amount under compound interest on the same sum for the same period and same rate of interest. (In Rs.)",
    "options": [
      "1748",
      "1758",
      "1738",
      "1728"
    ],
    "correctAnswer": 3,
    "explanation": "40% of P = 480 => P = Rs. 1200. CI Amount = 1200 * (1.2)^2 = 1200 * 1.44 = Rs. 1728.",
    optionExplanations: [
      "Incorrect: Rs. 1,748 is Rs. 20 above the compound amount Rs. 1,728 (the 2-year CI - SI difference is Rs. 48 on SI amount Rs. 1,680, not Rs. 68).",
      "Incorrect: Rs. 1,758 is Rs. 30 above Rs. 1,728, implying a CI - SI difference of Rs. 78 instead of Rs. 48.",
      "Incorrect: Rs. 1,738 is Rs. 10 above Rs. 1,728, implying a CI - SI difference of Rs. 58 instead of Rs. 48.",
      "Correct: SI = 40% of P = 480 gives P = Rs. 1,200. Compound amount = 1,200 × (1.20)^2 = 1,200 × 1.44 = Rs. 1,728."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-39",
    "subject": "Mathematics",
    "topic": "Simplification",
    "question": "85/8 divided by 2 is:",
    "options": [
      "5.3125",
      "5.5125",
      "5.4125",
      "5.2125"
    ],
    "correctAnswer": 0,
    "explanation": "Dividing the fraction 85/8 by 2 multiplies the denominator by 2: (85/8) / 2 = 85/16 = 5 + 5/16 = 5.3125.",
    optionExplanations: [
      "Correct: (85/8) / 2 = 85/16 = 5.3125 (check: 5.3125 × 16 = 85).",
      "Incorrect: 5.5125 × 16 = 88.2, which is 0.20 above the exact quotient 5.3125.",
      "Incorrect: 5.4125 × 16 = 86.6, which is 0.10 above the exact quotient 5.3125.",
      "Incorrect: 5.2125 × 16 = 83.4, which is 0.10 below the exact quotient 5.3125."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-40",
    "subject": "Mathematics",
    "topic": "Average",
    "question": "If the average marks of three classes of 70, 75 and 80 students are 70, 75, 80 respectively, find the average marks of all the students. (Approximately)",
    "options": [
      "77.22",
      "81.22",
      "75.22",
      "79.22"
    ],
    "correctAnswer": 2,
    "explanation": "Ratio = 14:15:16 (sum = 45). Weighted average = (14*70 + 15*75 + 16*80)/45 = (980 + 1125 + 1280)/45 = 3385 / 45 = 75.22.",
    optionExplanations: [
      "Incorrect: An overall average of 77.22 requires about 17,375 total marks across 225 students, 450 above the actual 16,925.",
      "Incorrect: 81.22 exceeds even the highest class average (80), which is impossible for a weighted mean.",
      "Correct: Ratio of students is 14:15:16 (sum 45), so weighted average = (14×70 + 15×75 + 16×80)/45 = 3,385/45 = 677/9 ≈ 75.22.",
      "Incorrect: An overall average of 79.22 requires about 17,825 total marks across 225 students, 900 above the actual 16,925."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-41",
    "subject": "Mathematics",
    "topic": "Fractions",
    "question": "Find the fraction of 0.4686868...",
    "options": [
      "463/990",
      "462/990",
      "465/990",
      "464/990"
    ],
    "correctAnswer": 3,
    "explanation": "Let x = 0.4686868...; then 1,000x - 10x = 468.6868... - 4.6868... = 464, so x = 464/990 (= 232/495).",
    optionExplanations: [
      "Incorrect: 463/990 equals 0.4676767..., subtracting 5 instead of the non-repeating digit 4 from 468.",
      "Incorrect: 462/990 equals 0.4666666... (7/15), subtracting 6 instead of 4 from 468.",
      "Incorrect: 465/990 equals 0.4696969..., subtracting 3 instead of 4 from 468.",
      "Correct: For a mixed recurring decimal 0.4(68), the fraction is (468 - 4)/990 = 464/990 = 0.4686868..."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-42",
    "subject": "Mathematics",
    "topic": "Time, Speed & Distance",
    "question": "A train travels from Dwarka to Amristar at a speed of 78 km/hr and returns at a speed of 80 km/hr. If it takes 158 hours for total travel, then find the distance between Dwarka to Amristar. (In km)",
    "options": [
      "6440",
      "6140",
      "6240",
      "6340"
    ],
    "correctAnswer": 2,
    "explanation": "D/78 + D/80 = 158 => D * (158 / 6240) = 158 => D = 6240 km.",
    optionExplanations: [
      "Incorrect: A one-way distance of 6,440 km gives total travel time 6,440×(1/78 + 1/80) ≈ 163.06 hours, not 158 hours.",
      "Incorrect: A one-way distance of 6,140 km gives total travel time 6,140×(1/78 + 1/80) ≈ 155.47 hours, not 158 hours.",
      "Correct: D/78 + D/80 = 158 simplifies to D × (158/6,240) = 158, giving D = 6,240 km (80 hr + 78 hr = 158 hr).",
      "Incorrect: A one-way distance of 6,340 km gives total travel time 6,340×(1/78 + 1/80) ≈ 160.53 hours, not 158 hours."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-43",
    "subject": "Mathematics",
    "topic": "Time & Work",
    "question": "A and B can do a work in 540 days, B and C can do it in 180 days, A and C can do it in 108 days. In what time A, B and C together can do the work? (in days)",
    "options": [
      "130",
      "140",
      "110",
      "120"
    ],
    "correctAnswer": 3,
    "explanation": "LCM(540, 180, 108) = 540. 2(A+B+C) = 1 + 3 + 5 = 9 => A+B+C = 4.5. Time = 540 / 4.5 = 120 days.",
    optionExplanations: [
      "Incorrect: At the combined rate of 4.5 units/day (of LCM 540), 130 days completes 585 units (45 units over the required work).",
      "Incorrect: At 4.5 units/day, 140 days completes 630 units (90 units over the required 540 units).",
      "Incorrect: At 4.5 units/day, 110 days completes only 495 units (45 units short of 540).",
      "Correct: With total work = LCM(540, 180, 108) = 540, 2(A+B+C) = 1 + 3 + 5 = 9, so A+B+C = 4.5 units/day and time = 540/4.5 = 120 days."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-44",
    "subject": "Mathematics",
    "topic": "Percentage",
    "question": "If 20% of 320 is x less than 40% of 460, find x?",
    "options": [
      "120",
      "126",
      "124",
      "122"
    ],
    "correctAnswer": 0,
    "explanation": "First compute both percentages: 20% of 320 = 64 and 40% of 460 = 184. Therefore, x = 184 - 64 = 120.",
    optionExplanations: [
      "Correct: 40% of 460 = 184 and 20% of 320 = 64, so 64 is 184 - 64 = 120 less than 184.",
      "Incorrect: Adding 126 to 64 gives 190, which is 6 more than 40% of 460 (184).",
      "Incorrect: Adding 124 to 64 gives 188, which is 4 more than 40% of 460 (184).",
      "Incorrect: Adding 122 to 64 gives 186, which is 2 more than 40% of 460 (184)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-45",
    "subject": "Mathematics",
    "topic": "Boats & Streams",
    "question": "Arjun rows 40.5 kmph in still water. If the river is running at 13.5 kmph, it takes him 90 minutes to row to a place and back. How far is the place? (In km)",
    "options": [
      "21",
      "27",
      "25",
      "23"
    ],
    "correctAnswer": 1,
    "explanation": "Downstream = 54 kmph, Upstream = 27 kmph. D/54 + D/27 = 1.5 => 3D/54 = 3/2 => D = 27 km.",
    optionExplanations: [
      "Incorrect: A 21 km one-way trip takes 21/54 + 21/27 = 7/6 hr (70 min), which is 20 minutes short of 90 minutes.",
      "Correct: Downstream speed = 54 kmph and upstream = 27 kmph. D/54 + D/27 = 1.5 gives 3D/54 = 3/2, so D = 27 km (30 min + 60 min = 90 min).",
      "Incorrect: A 25 km one-way trip takes 25/18 hr ≈ 83.33 min, which is about 6.67 minutes short of 90 minutes.",
      "Incorrect: A 23 km one-way trip takes 23/18 hr ≈ 76.67 min, which is about 13.33 minutes short of 90 minutes."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-46",
    "subject": "Mathematics",
    "topic": "Mixture & Alligation",
    "question": "260 litres of a mixture of milk and water contains 55% water. How much water should be added so that the mixture has 70% water? (In litres)",
    "options": [
      "130",
      "140",
      "135",
      "145"
    ],
    "correctAnswer": 0,
    "explanation": "Milk = 45% of 260 = 117 L (becomes 30% of new mixture). New volume = 117 / 0.30 = 390 L. Water added = 390 - 260 = 130 litres.",
    optionExplanations: [
      "Correct: Milk = 45% of 260 = 117 L (unchanged). For 70% water (30% milk), total volume = 117/0.30 = 390 L, so water added = 390 - 260 = 130 L.",
      "Incorrect: Adding 140 L gives 283 L water in 400 L total = 70.75% water (10 L too much).",
      "Incorrect: Adding 135 L gives 278 L water in 395 L total ≈ 70.38% water (5 L too much).",
      "Incorrect: Adding 145 L gives 288 L water in 405 L total ≈ 71.11% water (15 L too much)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-47",
    "subject": "Mathematics",
    "topic": "Time, Speed & Distance",
    "question": "Alvin covered 1620 km in 60 hours. Find the speed at which he travelled. (in kmph)",
    "options": [
      "29",
      "25",
      "23",
      "27"
    ],
    "correctAnswer": 3,
    "explanation": "Using Speed = Distance / Time for 1,620 km covered in 60 hours gives Speed = 1,620 / 60 = 162 / 6 = 27 kmph.",
    optionExplanations: [
      "Incorrect: Travelling at 29 kmph for 60 hours covers 1,740 km, which is 120 km more than 1,620 km.",
      "Incorrect: Travelling at 25 kmph for 60 hours covers 1,500 km, which is 120 km less than 1,620 km.",
      "Incorrect: Travelling at 23 kmph for 60 hours covers 1,380 km, which is 240 km less than 1,620 km.",
      "Correct: Speed = 1,620 km / 60 hr = 27 kmph (check: 27 × 60 = 1,620 km)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-48",
    "subject": "Mathematics",
    "topic": "Average",
    "question": "The average of 11 numbers is 114.9. If the average of first six is 114.3 and that of the last six is 115.5, then the sixth number is:",
    "options": [
      "112.9",
      "110.9",
      "114.9",
      "116.9"
    ],
    "correctAnswer": 2,
    "explanation": "6th number = (6*114.3 + 6*115.5) - 11*114.9 = 1378.8 - 1263.9 = 114.9.",
    optionExplanations: [
      "Incorrect: 112.9 is 2.0 below the symmetric midpoint 114.9 (since 114.3 and 115.5 are each 0.6 away from 114.9).",
      "Incorrect: 110.9 is 4.0 below the exact 6th number 114.9 (1,378.8 - 1,263.9 = 114.9).",
      "Correct: 6th number = (6×114.3 + 6×115.5) - 11×114.9 = 1,378.8 - 1,263.9 = 114.9.",
      "Incorrect: 116.9 is 2.0 above the exact 6th number 114.9 (combined deviation of first and last six cancels to 0)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-49",
    "subject": "Mathematics",
    "topic": "Fractions & Algebra",
    "question": "A fraction is greater than twice its reciprocal by 71/91. What is the fraction?",
    "options": [
      "15/9",
      "17/11",
      "13/7",
      "14/9"
    ],
    "correctAnswer": 2,
    "explanation": "For 13/7: 13/7 - 2*(7/13) = 13/7 - 14/13 = (169 - 98) / 91 = 71/91.",
    optionExplanations: [
      "Incorrect: 15/9 (= 5/3) minus twice its reciprocal (6/5) equals (25 - 18)/15 = 7/15 ≈ 0.4667, not 71/91 (≈ 0.7802).",
      "Incorrect: 17/11 minus twice its reciprocal (22/17) equals (289 - 242)/187 = 47/187 ≈ 0.2513, not 71/91.",
      "Correct: 13/7 - 2(7/13) = 13/7 - 14/13 = (169 - 98)/91 = 71/91.",
      "Incorrect: 14/9 minus twice its reciprocal (18/14 = 9/7) equals (98 - 81)/63 = 17/63 ≈ 0.2698, not 71/91."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-math-50",
    "subject": "Mathematics",
    "topic": "Compound Interest",
    "question": "Akbar left a will of Rs.44100 for his two sons whose ages are 14 and 15 years. They must get equal amounts when they are 17 years at 10% compound interest. Find the present share of the younger son. (In Rs.)",
    "options": [
      "20500",
      "21000",
      "21750",
      "21500"
    ],
    "correctAnswer": 1,
    "explanation": "Younger (14 yrs) compounds for 3 yrs, elder (15 yrs) for 2 yrs => P1 : P2 = 10 : 11. Younger's share = (10 / 21) * 44100 = Rs. 21,000.",
    optionExplanations: [
      "Incorrect: Rs. 20,500 grows to Rs. 27,285.50 in 3 years while the elder's Rs. 23,600 grows to Rs. 28,556 in 2 years (not equal).",
      "Correct: Younger (3 yrs) and elder (2 yrs) satisfy P1(1.1)^3 = P2(1.1)^2, so P1:P2 = 10:11. Younger's share = (10/21) × 44,100 = Rs. 21,000 (both reach Rs. 27,951).",
      "Incorrect: Rs. 21,750 grows to Rs. 28,949.25 in 3 years while the elder's Rs. 22,350 grows to Rs. 27,043.50 in 2 years (not equal).",
      "Incorrect: Rs. 21,500 grows to Rs. 28,616.50 in 3 years while the elder's Rs. 22,600 grows to Rs. 27,346 in 2 years (not equal)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-01",
    "subject": "Reasoning",
    "topic": "Order & Ranking",
    "question": "All persons in a row are facing North, A is 11th to the left of B who is at the extreme right. A has 2 persons on the left. What is the total number of persons in the row?",
    "options": [
      "15",
      "17",
      "16",
      "14"
    ],
    "correctAnswer": 3,
    "explanation": "A is 2 + 1 = 3rd from left, and B is 3 + 11 = 14th (at extreme right) => 14 persons.",
    "optionExplanations": [
      "Rank Calculation Mismatch (15): \"15\" miscounts boundary or intermediate positions; A is 2 + 1 = 3rd from left, and B is 3 + 11 = 14th (at extreme right) => 14 persons.",
      "Rank Calculation Mismatch (17): \"17\" miscounts boundary or intermediate positions; A is 2 + 1 = 3rd from left, and B is 3 + 11 = 14th (at extreme right) => 14 persons.",
      "Rank Calculation Mismatch (16): \"16\" miscounts boundary or intermediate positions; A is 2 + 1 = 3rd from left, and B is 3 + 11 = 14th (at extreme right) => 14 persons.",
      "Correct (14): A is 2 + 1 = 3rd from left, and B is 3 + 11 = 14th (at extreme right) => 14 persons."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-02",
    "subject": "Reasoning",
    "topic": "Statement & Assumptions",
    "question": "Statement: Malathi scored more marks in English compared to all other subjects\nAssumptions:\n1. English question paper was easy\n2. Malathi loves to learn all languages.\nChoose: (A) Only 1 (B) Only 2 (C) Neither (D) Both",
    "options": [
      "A (Only assumption 1 is implicit)",
      "C",
      "D",
      "B"
    ],
    "correctAnswer": 0,
    "explanation": "Per the official OSSC answer key, Assumption 1 is keyed as implicit -> A.",
    "optionExplanations": [
      "Correct (A (Only assumption 1 is implicit)): Per the official OSSC answer key, Assumption 1 is keyed as implicit -> A.",
      "Incorrect (C): \"C\" does not satisfy the Statement & Assumptions conditions; \"A (Only assumption 1 is implicit)\" is verified because Per the official OSSC answer key, Assumption 1 is keyed as implicit -> A.",
      "Incorrect (D): \"D\" does not satisfy the Statement & Assumptions conditions; \"A (Only assumption 1 is implicit)\" is verified because Per the official OSSC answer key, Assumption 1 is keyed as implicit -> A.",
      "Incorrect (B): \"B\" does not satisfy the Statement & Assumptions conditions; \"A (Only assumption 1 is implicit)\" is verified because Per the official OSSC answer key, Assumption 1 is keyed as implicit -> A."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-03",
    "subject": "Reasoning",
    "topic": "Statement & Assumptions",
    "question": "Statement: Healthy eating promotes optimal mental and physical well-being.\nAssumptions:\n1. Food is what fuels you and delivers the calories and nutrients your body needs to function.\n2. All foods contain calories, but not all foods are nutrient-dense.\nChoose: (A) Only 1 (B) Only 2 (C) Neither (D) Both",
    "options": [
      "B",
      "A (Only assumption 1 is implicit)",
      "D",
      "C"
    ],
    "correctAnswer": 1,
    "explanation": "Healthy eating promoting well-being directly assumes food supplies essential calories and nutrients (1) -> Only 1 (A).",
    "optionExplanations": [
      "Incorrect (B): \"B\" does not satisfy the Statement & Assumptions conditions; \"A (Only assumption 1 is implicit)\" is verified because Healthy eating promoting well-being directly assumes food supplies essential calories and nutrients (1) -> Only 1 (A).",
      "Correct (A (Only assumption 1 is implicit)): Healthy eating promoting well-being directly assumes food supplies essential calories and nutrients (1) -> Only 1 (A).",
      "Incorrect (D): \"D\" does not satisfy the Statement & Assumptions conditions; \"A (Only assumption 1 is implicit)\" is verified because Healthy eating promoting well-being directly assumes food supplies essential calories and nutrients (1) -> Only 1 (A).",
      "Incorrect (C): \"C\" does not satisfy the Statement & Assumptions conditions; \"A (Only assumption 1 is implicit)\" is verified because Healthy eating promoting well-being directly assumes food supplies essential calories and nutrients (1) -> Only 1 (A)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-04",
    "subject": "Reasoning",
    "topic": "Statement & Conclusions",
    "question": "Statement: Ameen divides all his property among his four children.\nConclusions:\ni) Ameen has only four children.\nii) Ameen will not take any share from his property.\nChoose: (A) Only i (B) Only ii (C) Either (D) Neither (E) Both",
    "options": [
      "D",
      "C",
      "A",
      "B (Only conclusion ii follows)"
    ],
    "correctAnswer": 3,
    "explanation": "Dividing 'all his property' among his four children leaves zero share for Ameen himself (ii follows) -> Only conclusion ii (B).",
    "optionExplanations": [
      "Incorrect (D): \"D\" does not satisfy the Statement & Conclusions conditions; \"B (Only conclusion ii follows)\" is verified because Dividing 'all his property' among his four children leaves zero share for Ameen himself (ii follows) -> Only conclusion ii (B).",
      "Incorrect (C): \"C\" does not satisfy the Statement & Conclusions conditions; \"B (Only conclusion ii follows)\" is verified because Dividing 'all his property' among his four children leaves zero share for Ameen himself (ii follows) -> Only conclusion ii (B).",
      "Incorrect (A): \"A\" does not satisfy the Statement & Conclusions conditions; \"B (Only conclusion ii follows)\" is verified because Dividing 'all his property' among his four children leaves zero share for Ameen himself (ii follows) -> Only conclusion ii (B).",
      "Correct (B (Only conclusion ii follows)): Dividing 'all his property' among his four children leaves zero share for Ameen himself (ii follows) -> Only conclusion ii (B)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-05",
    "subject": "Reasoning",
    "topic": "Inequalities",
    "question": "Statements: S < I <= L = V > E >= R\nConclusion:\ni) L > R\nii) V > S\nChoose: (A) Only i (B) Only ii (C) Either (D) Neither (E) Both",
    "options": [
      "B",
      "A",
      "C",
      "E (Both i and ii follow)"
    ],
    "correctAnswer": 3,
    "explanation": "L = V > E >= R gives L > R (i follows), and V = L >= I > S gives V > S (ii follows) -> Both i and ii (E).",
    "optionExplanations": [
      "Incorrect (B): \"B\" does not satisfy the Inequalities conditions; \"E (Both i and ii follow)\" is verified because L = V > E >= R gives L > R (i follows), and V = L >= I > S gives V > S (ii follows) -> Both i and ii (E).",
      "Incorrect (A): \"A\" does not satisfy the Inequalities conditions; \"E (Both i and ii follow)\" is verified because L = V > E >= R gives L > R (i follows), and V = L >= I > S gives V > S (ii follows) -> Both i and ii (E).",
      "Incorrect (C): \"C\" does not satisfy the Inequalities conditions; \"E (Both i and ii follow)\" is verified because L = V > E >= R gives L > R (i follows), and V = L >= I > S gives V > S (ii follows) -> Both i and ii (E).",
      "Correct (E (Both i and ii follow)): L = V > E >= R gives L > R (i follows), and V = L >= I > S gives V > S (ii follows) -> Both i and ii (E)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-06",
    "subject": "Reasoning",
    "topic": "Coding-Decoding",
    "question": "In a certain code language, if ACTOR is coded as 13201518, then how is DANCE coded in that language?",
    "options": [
      "412435",
      "412425",
      "411425",
      "411435"
    ],
    "correctAnswer": 3,
    "explanation": "Concatenated alphabetical positions: D=4, A=1, N=14, C=3, E=5 => 411435.",
    "optionExplanations": [
      "Cipher Mismatch (412435): Applying the exact letter/digit mapping produces \"411435\", whereas \"412435\" breaks the shift/reversal rule (Concatenated alphabetical positions: D=4, A=1, N=14, C=3, E=5 => 411435.).",
      "Cipher Mismatch (412425): Applying the exact letter/digit mapping produces \"411435\", whereas \"412425\" breaks the shift/reversal rule (Concatenated alphabetical positions: D=4, A=1, N=14, C=3, E=5 => 411435.).",
      "Cipher Mismatch (411425): Applying the exact letter/digit mapping produces \"411435\", whereas \"411425\" breaks the shift/reversal rule (Concatenated alphabetical positions: D=4, A=1, N=14, C=3, E=5 => 411435.).",
      "Correct (411435): Concatenated alphabetical positions: D=4, A=1, N=14, C=3, E=5 => 411435."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-07",
    "subject": "Reasoning",
    "topic": "Alphanumeric Series",
    "question": "What will be written in the place of question mark in the given series? Y25M13Q17D4?12",
    "options": [
      "N",
      "L",
      "K",
      "M"
    ],
    "correctAnswer": 1,
    "explanation": "Each letter is paired with its alphabetical position: Y=25, M=13, Q=17, D=4, and 12 corresponds to L.",
    "optionExplanations": [
      "Pattern Mismatch (N): \"N\" breaks the step-wise progression/positional rule; continuing the sequence gives \"L\" (Each letter is paired with its alphabetical position: Y=25, M=13, Q=17, D=4, and 12 corresponds to L.).",
      "Correct (L): Each letter is paired with its alphabetical position: Y=25, M=13, Q=17, D=4, and 12 corresponds to L.",
      "Pattern Mismatch (K): \"K\" breaks the step-wise progression/positional rule; continuing the sequence gives \"L\" (Each letter is paired with its alphabetical position: Y=25, M=13, Q=17, D=4, and 12 corresponds to L.).",
      "Pattern Mismatch (M): \"M\" breaks the step-wise progression/positional rule; continuing the sequence gives \"L\" (Each letter is paired with its alphabetical position: Y=25, M=13, Q=17, D=4, and 12 corresponds to L.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-08",
    "subject": "Reasoning",
    "topic": "Inequalities",
    "question": "Statement: T > H > U <= R < S = D < A <= Y\nConclusions:\ni) T > R\nii) D < Y\nChoose: (A) Only i (B) Only ii (C) Either (D) Neither (E) Both",
    "options": [
      "C",
      "D",
      "B (Only conclusion ii follows)",
      "A"
    ],
    "correctAnswer": 2,
    "explanation": "Between T and R signs reverse (T > U <= R), whereas D < A <= Y gives D < Y -> Only conclusion ii (B) follows.",
    "optionExplanations": [
      "Incorrect (C): \"C\" does not satisfy the Inequalities conditions; \"B (Only conclusion ii follows)\" is verified because Between T and R signs reverse (T > U <= R), whereas D < A <= Y gives D < Y -> Only conclusion ii (B) follows.",
      "Incorrect (D): \"D\" does not satisfy the Inequalities conditions; \"B (Only conclusion ii follows)\" is verified because Between T and R signs reverse (T > U <= R), whereas D < A <= Y gives D < Y -> Only conclusion ii (B) follows.",
      "Correct (B (Only conclusion ii follows)): Between T and R signs reverse (T > U <= R), whereas D < A <= Y gives D < Y -> Only conclusion ii (B) follows.",
      "Incorrect (A): \"A\" does not satisfy the Inequalities conditions; \"B (Only conclusion ii follows)\" is verified because Between T and R signs reverse (T > U <= R), whereas D < A <= Y gives D < Y -> Only conclusion ii (B) follows."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-09",
    "subject": "Reasoning",
    "topic": "Statement & Conclusions",
    "question": "Statement: \"In our school, kids are allowed to drink only hot water during Winter\", said a caretaker of a school.\nConclusion:\ni) Drinking hot water is good for the kids during Winter.\nii) The school doesn't have the facility to provide cold water.\nChoose: (A) Only i (B) Only ii (C) Either (D) Neither (E) Both",
    "options": [
      "E",
      "A (Only conclusion i follows)",
      "D",
      "B"
    ],
    "correctAnswer": 1,
    "explanation": "Mandating hot water in winter reflects health benefit for children (i follows), not lack of cold water (ii) -> Only i (A).",
    "optionExplanations": [
      "Incorrect (E): \"E\" does not satisfy the Statement & Conclusions conditions; \"A (Only conclusion i follows)\" is verified because Mandating hot water in winter reflects health benefit for children (i follows), not lack of cold water (ii) -> Only i (A).",
      "Correct (A (Only conclusion i follows)): Mandating hot water in winter reflects health benefit for children (i follows), not lack of cold water (ii) -> Only i (A).",
      "Incorrect (D): \"D\" does not satisfy the Statement & Conclusions conditions; \"A (Only conclusion i follows)\" is verified because Mandating hot water in winter reflects health benefit for children (i follows), not lack of cold water (ii) -> Only i (A).",
      "Incorrect (B): \"B\" does not satisfy the Statement & Conclusions conditions; \"A (Only conclusion i follows)\" is verified because Mandating hot water in winter reflects health benefit for children (i follows), not lack of cold water (ii) -> Only i (A)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-10",
    "subject": "Reasoning",
    "topic": "Statement & Assumptions",
    "question": "Statement: Children should be often taken to history films.\nAssumptions:\n1. Children should only focus on study related activities.\n2. Watching history films, modern students learn more about culture, social relations, customs, etc.,\nChoose: (A) Only 1 (B) Only 2 (C) Neither (D) Both",
    "options": [
      "C",
      "A",
      "D",
      "B (Only assumption 2 is implicit)"
    ],
    "correctAnswer": 3,
    "explanation": "Recommending history films assumes students learn culture, social relations, and customs from them (2) -> Only 2 (B).",
    "optionExplanations": [
      "Incorrect (C): \"C\" does not satisfy the Statement & Assumptions conditions; \"B (Only assumption 2 is implicit)\" is verified because Recommending history films assumes students learn culture, social relations, and customs from them (2) -> Only 2 (B).",
      "Incorrect (A): \"A\" does not satisfy the Statement & Assumptions conditions; \"B (Only assumption 2 is implicit)\" is verified because Recommending history films assumes students learn culture, social relations, and customs from them (2) -> Only 2 (B).",
      "Incorrect (D): \"D\" does not satisfy the Statement & Assumptions conditions; \"B (Only assumption 2 is implicit)\" is verified because Recommending history films assumes students learn culture, social relations, and customs from them (2) -> Only 2 (B).",
      "Correct (B (Only assumption 2 is implicit)): Recommending history films assumes students learn culture, social relations, and customs from them (2) -> Only 2 (B)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-11",
    "subject": "Reasoning",
    "topic": "Letter Series",
    "question": "Find the next term in the given series. RATIONALISATION, IONALISAT, ATIONALISATIO, ONALISA, TIONALISATI, ?",
    "options": [
      "IONALISA",
      "NALIS",
      "NALISAT",
      "IONALIS"
    ],
    "correctAnswer": 1,
    "explanation": "Even terms drop 1 letter from both ends of the preceding even term: IONALISAT -> ONALISA -> NALIS.",
    "optionExplanations": [
      "Pattern Mismatch (IONALISA): \"IONALISA\" breaks the step-wise progression/positional rule; continuing the sequence gives \"NALIS\" (Even terms drop 1 letter from both ends of the preceding even term: IONALISAT -> ONALISA -> NALIS.).",
      "Correct (NALIS): Even terms drop 1 letter from both ends of the preceding even term: IONALISAT -> ONALISA -> NALIS.",
      "Pattern Mismatch (NALISAT): \"NALISAT\" breaks the step-wise progression/positional rule; continuing the sequence gives \"NALIS\" (Even terms drop 1 letter from both ends of the preceding even term: IONALISAT -> ONALISA -> NALIS.).",
      "Pattern Mismatch (IONALIS): \"IONALIS\" breaks the step-wise progression/positional rule; continuing the sequence gives \"NALIS\" (Even terms drop 1 letter from both ends of the preceding even term: IONALISAT -> ONALISA -> NALIS.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-12",
    "subject": "Reasoning",
    "topic": "Inequalities",
    "question": "Statement: C > H >= I = P < O <= T < L < E\nConclusion:\ni) H > O\nii) O < L\nChoose: (A) Only i (B) Only ii (C) Either (D) Neither (E) Both",
    "options": [
      "B (Only conclusion ii follows)",
      "C",
      "D",
      "A"
    ],
    "correctAnswer": 0,
    "explanation": "Between H and O signs reverse (H >= I = P < O), whereas O <= T < L gives O < L -> Only conclusion ii (B) follows.",
    "optionExplanations": [
      "Correct (B (Only conclusion ii follows)): Between H and O signs reverse (H >= I = P < O), whereas O <= T < L gives O < L -> Only conclusion ii (B) follows.",
      "Incorrect (C): \"C\" does not satisfy the Inequalities conditions; \"B (Only conclusion ii follows)\" is verified because Between H and O signs reverse (H >= I = P < O), whereas O <= T < L gives O < L -> Only conclusion ii (B) follows.",
      "Incorrect (D): \"D\" does not satisfy the Inequalities conditions; \"B (Only conclusion ii follows)\" is verified because Between H and O signs reverse (H >= I = P < O), whereas O <= T < L gives O < L -> Only conclusion ii (B) follows.",
      "Incorrect (A): \"A\" does not satisfy the Inequalities conditions; \"B (Only conclusion ii follows)\" is verified because Between H and O signs reverse (H >= I = P < O), whereas O <= T < L gives O < L -> Only conclusion ii (B) follows."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-13",
    "subject": "Reasoning",
    "topic": "Data Sufficiency",
    "question": "Question: What is the average age of six members?\nStatements:\nI: The sum of age of six members is 192 years.\nII: The average age of first three members is 45 and the average age of last three members is 40.",
    "options": [
      "C (Either I alone or II alone sufficient)",
      "A",
      "D",
      "E"
    ],
    "correctAnswer": 0,
    "explanation": "From I alone, Avg = 192/6 = 32; from II alone, Avg = (3*45 + 3*40)/6 = 42.5 -> Either I or II (C).",
    "optionExplanations": [
      "Correct (C (Either I alone or II alone sufficient)): From I alone, Avg = 192/6 = 32; from II alone, Avg = (3*45 + 3*40)/6 = 42.5 -> Either I or II (C).",
      "Incorrect (A): \"A\" does not satisfy the Data Sufficiency conditions; \"C (Either I alone or II alone sufficient)\" is verified because From I alone, Avg = 192/6 = 32; from II alone, Avg = (3*45 + 3*40)/6 = 42.5 -> Either I or II (C).",
      "Incorrect (D): \"D\" does not satisfy the Data Sufficiency conditions; \"C (Either I alone or II alone sufficient)\" is verified because From I alone, Avg = 192/6 = 32; from II alone, Avg = (3*45 + 3*40)/6 = 42.5 -> Either I or II (C).",
      "Incorrect (E): \"E\" does not satisfy the Data Sufficiency conditions; \"C (Either I alone or II alone sufficient)\" is verified because From I alone, Avg = 192/6 = 32; from II alone, Avg = (3*45 + 3*40)/6 = 42.5 -> Either I or II (C)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-14",
    "subject": "Reasoning",
    "topic": "Data Sufficiency",
    "question": "Question: What is the three digit number?\nStatements:\nI: The three digit number is divisible by 6.\nII: The three digit number is divisible by 5.",
    "options": [
      "C",
      "D (Neither sufficient)",
      "E",
      "A"
    ],
    "correctAnswer": 1,
    "explanation": "Any multiple of 30 (e.g., 120, 150, 180) satisfies both I and II, leaving no unique number -> D.",
    "optionExplanations": [
      "Incorrect (C): \"C\" does not satisfy the Data Sufficiency conditions; \"D (Neither sufficient)\" is verified because Any multiple of 30 (e.g., 120, 150, 180) satisfies both I and II, leaving no unique number -> D.",
      "Correct (D (Neither sufficient)): Any multiple of 30 (e.g., 120, 150, 180) satisfies both I and II, leaving no unique number -> D.",
      "Incorrect (E): \"E\" does not satisfy the Data Sufficiency conditions; \"D (Neither sufficient)\" is verified because Any multiple of 30 (e.g., 120, 150, 180) satisfies both I and II, leaving no unique number -> D.",
      "Incorrect (A): \"A\" does not satisfy the Data Sufficiency conditions; \"D (Neither sufficient)\" is verified because Any multiple of 30 (e.g., 120, 150, 180) satisfies both I and II, leaving no unique number -> D."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-15",
    "subject": "Reasoning",
    "topic": "Data Sufficiency",
    "question": "Question: What is the rate of interest?\nStatements:\nI: Sum doubles itself in 10 years in simple interest.\nII: Amount is invested for 5 years.",
    "options": [
      "A (Only I sufficient)",
      "B",
      "C",
      "D"
    ],
    "correctAnswer": 0,
    "explanation": "From Statement I alone, R = 100 / 10 = 10% p.a. -> A.",
    "optionExplanations": [
      "Correct (A (Only I sufficient)): From Statement I alone, R = 100 / 10 = 10% p.a. -> A.",
      "Incorrect (B): \"B\" does not satisfy the Data Sufficiency conditions; \"A (Only I sufficient)\" is verified because From Statement I alone, R = 100 / 10 = 10% p.a. -> A.",
      "Incorrect (C): \"C\" does not satisfy the Data Sufficiency conditions; \"A (Only I sufficient)\" is verified because From Statement I alone, R = 100 / 10 = 10% p.a. -> A.",
      "Incorrect (D): \"D\" does not satisfy the Data Sufficiency conditions; \"A (Only I sufficient)\" is verified because From Statement I alone, R = 100 / 10 = 10% p.a. -> A."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-16",
    "subject": "Reasoning",
    "topic": "Data Sufficiency",
    "question": "Question: What is the age of Rima's father who is as old as Rima's mother?\nStatements:\nI: Rima's mother is 25 years old when she got married and she was born a year later.\nII: Rima is 15 years old.",
    "options": [
      "B",
      "E (Both I & II together necessary)",
      "D",
      "A"
    ],
    "correctAnswer": 1,
    "explanation": "Mother's age at Rima's birth = 25 + 1 = 26 (I); current age = 26 + 15 = 41 = Father's age (II), needing both I & II -> E.",
    "optionExplanations": [
      "Incorrect (B): \"B\" does not satisfy the Data Sufficiency conditions; \"E (Both I & II together necessary)\" is verified because Mother's age at Rima's birth = 25 + 1 = 26 (I); current age = 26 + 15 = 41 = Father's age (II), needing both I & II -> E.",
      "Correct (E (Both I & II together necessary)): Mother's age at Rima's birth = 25 + 1 = 26 (I); current age = 26 + 15 = 41 = Father's age (II), needing both I & II -> E.",
      "Incorrect (D): \"D\" does not satisfy the Data Sufficiency conditions; \"E (Both I & II together necessary)\" is verified because Mother's age at Rima's birth = 25 + 1 = 26 (I); current age = 26 + 15 = 41 = Father's age (II), needing both I & II -> E.",
      "Incorrect (A): \"A\" does not satisfy the Data Sufficiency conditions; \"E (Both I & II together necessary)\" is verified because Mother's age at Rima's birth = 25 + 1 = 26 (I); current age = 26 + 15 = 41 = Father's age (II), needing both I & II -> E."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-17",
    "subject": "Reasoning",
    "topic": "Data Sufficiency",
    "question": "Question: What is the code for 'are' in the given code language?\nStatements:\nI: In the same code language, 'who are you' is written as 'ki pa sa'.\nII: In the same code language, 'where are you' is written as 'ti sa pa'.",
    "options": [
      "C",
      "B",
      "A",
      "D (Neither sufficient)"
    ],
    "correctAnswer": 3,
    "explanation": "Both 'are' and 'you' are common to I and II, so 'are' could be either 'sa' or 'pa' -> D.",
    "optionExplanations": [
      "Incorrect (C): \"C\" does not satisfy the Data Sufficiency conditions; \"D (Neither sufficient)\" is verified because Both 'are' and 'you' are common to I and II, so 'are' could be either 'sa' or 'pa' -> D.",
      "Incorrect (B): \"B\" does not satisfy the Data Sufficiency conditions; \"D (Neither sufficient)\" is verified because Both 'are' and 'you' are common to I and II, so 'are' could be either 'sa' or 'pa' -> D.",
      "Incorrect (A): \"A\" does not satisfy the Data Sufficiency conditions; \"D (Neither sufficient)\" is verified because Both 'are' and 'you' are common to I and II, so 'are' could be either 'sa' or 'pa' -> D.",
      "Correct (D (Neither sufficient)): Both 'are' and 'you' are common to I and II, so 'are' could be either 'sa' or 'pa' -> D."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-18",
    "subject": "Reasoning",
    "topic": "Syllogism",
    "question": "Statements: Some oaks are banyans. All banyans are palms. All oaks are trees.\nConclusions:\ni) Some oaks are palms.\nii) Some trees are banyans.\nChoose: (A) Only i (B) Only ii (C) Neither (D) Both (E) Either",
    "options": [
      "D (Both i and ii follow)",
      "B",
      "A",
      "C"
    ],
    "correctAnswer": 0,
    "explanation": "Some oaks are banyans + All banyans are palms => Some oaks are palms (i), and All oaks are trees + Some oaks are banyans => Some trees are banyans (ii) -> Both (D).",
    "optionExplanations": [
      "Correct (D (Both i and ii follow)): Some oaks are banyans + All banyans are palms => Some oaks are palms (i), and All oaks are trees + Some oaks are banyans => Some trees are banyans (ii) -> Both (D).",
      "Incorrect (B): \"B\" does not satisfy the Syllogism conditions; \"D (Both i and ii follow)\" is verified because Some oaks are banyans + All banyans are palms => Some oaks are palms (i), and All oaks are trees + Some oaks are banyans => Some trees are banyans (ii) -> Both (D).",
      "Incorrect (A): \"A\" does not satisfy the Syllogism conditions; \"D (Both i and ii follow)\" is verified because Some oaks are banyans + All banyans are palms => Some oaks are palms (i), and All oaks are trees + Some oaks are banyans => Some trees are banyans (ii) -> Both (D).",
      "Incorrect (C): \"C\" does not satisfy the Syllogism conditions; \"D (Both i and ii follow)\" is verified because Some oaks are banyans + All banyans are palms => Some oaks are palms (i), and All oaks are trees + Some oaks are banyans => Some trees are banyans (ii) -> Both (D)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-19",
    "subject": "Reasoning",
    "topic": "Syllogism",
    "question": "Statements: Some Bats are balls. Some balls are Balloons.\nConclusions:\ni) Some Bats are Balloons.\nii) Some balls are Bats.\nChoose: (A) Only i (B) Only ii (C) Neither (D) Both (E) Either",
    "options": [
      "C",
      "A",
      "B (Only ii conclusion follows)",
      "E"
    ],
    "correctAnswer": 2,
    "explanation": "'Some Bats are balls' converts directly to 'Some balls are Bats' -> Only conclusion ii (B) follows.",
    "optionExplanations": [
      "Incorrect (C): \"C\" does not satisfy the Syllogism conditions; \"B (Only ii conclusion follows)\" is verified because 'Some Bats are balls' converts directly to 'Some balls are Bats' -> Only conclusion ii (B) follows.",
      "Incorrect (A): \"A\" does not satisfy the Syllogism conditions; \"B (Only ii conclusion follows)\" is verified because 'Some Bats are balls' converts directly to 'Some balls are Bats' -> Only conclusion ii (B) follows.",
      "Correct (B (Only ii conclusion follows)): 'Some Bats are balls' converts directly to 'Some balls are Bats' -> Only conclusion ii (B) follows.",
      "Incorrect (E): \"E\" does not satisfy the Syllogism conditions; \"B (Only ii conclusion follows)\" is verified because 'Some Bats are balls' converts directly to 'Some balls are Bats' -> Only conclusion ii (B) follows."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-20",
    "subject": "Reasoning",
    "topic": "Syllogism",
    "question": "Statements: All cities are towns. Some towns are states. No state is continent.\nConclusions:\ni) Some cities are states.\nii) No city is continent.\nChoose: (A) Only i (B) Only ii (C) Neither (D) Both (E) Either",
    "options": [
      "A",
      "C (Neither i nor ii follows)",
      "B",
      "D"
    ],
    "correctAnswer": 1,
    "explanation": "Neither cities-states nor cities-continents has a definite relation -> Neither i nor ii (C) follows.",
    "optionExplanations": [
      "Incorrect (A): \"A\" does not satisfy the Syllogism conditions; \"C (Neither i nor ii follows)\" is verified because Neither cities-states nor cities-continents has a definite relation -> Neither i nor ii (C) follows.",
      "Correct (C (Neither i nor ii follows)): Neither cities-states nor cities-continents has a definite relation -> Neither i nor ii (C) follows.",
      "Incorrect (B): \"B\" does not satisfy the Syllogism conditions; \"C (Neither i nor ii follows)\" is verified because Neither cities-states nor cities-continents has a definite relation -> Neither i nor ii (C) follows.",
      "Incorrect (D): \"D\" does not satisfy the Syllogism conditions; \"C (Neither i nor ii follows)\" is verified because Neither cities-states nor cities-continents has a definite relation -> Neither i nor ii (C) follows."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-21",
    "subject": "Reasoning",
    "topic": "Syllogism",
    "question": "Statements: Some songs are lyrics. Some lyrics are goods.\nConclusions:\ni) Some songs are goods.\nii) Some lyrics are songs.\nChoose: (A) Only i (B) Only ii (C) Neither (D) Both (E) Either",
    "options": [
      "B (Only ii conclusion follows)",
      "C",
      "E",
      "A"
    ],
    "correctAnswer": 0,
    "explanation": "'Some songs are lyrics' converts directly to 'Some lyrics are songs' -> Only conclusion ii (B) follows.",
    "optionExplanations": [
      "Correct (B (Only ii conclusion follows)): 'Some songs are lyrics' converts directly to 'Some lyrics are songs' -> Only conclusion ii (B) follows.",
      "Incorrect (C): \"C\" does not satisfy the Syllogism conditions; \"B (Only ii conclusion follows)\" is verified because 'Some songs are lyrics' converts directly to 'Some lyrics are songs' -> Only conclusion ii (B) follows.",
      "Incorrect (E): \"E\" does not satisfy the Syllogism conditions; \"B (Only ii conclusion follows)\" is verified because 'Some songs are lyrics' converts directly to 'Some lyrics are songs' -> Only conclusion ii (B) follows.",
      "Incorrect (A): \"A\" does not satisfy the Syllogism conditions; \"B (Only ii conclusion follows)\" is verified because 'Some songs are lyrics' converts directly to 'Some lyrics are songs' -> Only conclusion ii (B) follows."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-22",
    "subject": "Reasoning",
    "topic": "Blood Relations",
    "question": "Pointing to a lady, a woman said, \"She is the daughter-in-law of wife of my husband's father.\" How is the lady related to the woman's husband?",
    "options": [
      "Sister-in-law",
      "Mother",
      "Aunt",
      "Cousin"
    ],
    "correctAnswer": 0,
    "explanation": "Wife of woman's husband's father = husband's mother; her daughter-in-law (other than the speaker) = husband's brother's wife = husband's Sister-in-law.",
    "optionExplanations": [
      "Correct (Sister-in-law): Wife of woman's husband's father = husband's mother; her daughter-in-law (other than the speaker) = husband's brother's wife = husband's Sister-in-law.",
      "Relation Mismatch (Mother): \"Mother\" represents a different generation or collateral link; tracing the family tree yields \"Sister-in-law\" (Wife of woman's husband's father = husband's mother; her daughter-in-law (other than the speaker) = husband's brother's wife = husband's Sister-in-law.).",
      "Relation Mismatch (Aunt): \"Aunt\" represents a different generation or collateral link; tracing the family tree yields \"Sister-in-law\" (Wife of woman's husband's father = husband's mother; her daughter-in-law (other than the speaker) = husband's brother's wife = husband's Sister-in-law.).",
      "Relation Mismatch (Cousin): \"Cousin\" represents a different generation or collateral link; tracing the family tree yields \"Sister-in-law\" (Wife of woman's husband's father = husband's mother; her daughter-in-law (other than the speaker) = husband's brother's wife = husband's Sister-in-law.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-23",
    "subject": "Reasoning",
    "topic": "Statement & Assumptions",
    "question": "Statement: One should strictly avoid wasting food.\nAssumptions:\n1. Anything, except food, can be wasted.\n2. When we waste food, we waste the labour, effort, investment and precious resources that go into producing it.\nChoose: (A) Only 1 (B) Only 2 (C) Neither (D) Both",
    "options": [
      "A",
      "B (Only assumption 2 is implicit)",
      "D",
      "C"
    ],
    "correctAnswer": 1,
    "explanation": "Urging against food waste assumes wasting food wastes the labour and resources used to produce it (2) -> Only 2 (B).",
    "optionExplanations": [
      "Incorrect (A): \"A\" does not satisfy the Statement & Assumptions conditions; \"B (Only assumption 2 is implicit)\" is verified because Urging against food waste assumes wasting food wastes the labour and resources used to produce it (2) -> Only 2 (B).",
      "Correct (B (Only assumption 2 is implicit)): Urging against food waste assumes wasting food wastes the labour and resources used to produce it (2) -> Only 2 (B).",
      "Incorrect (D): \"D\" does not satisfy the Statement & Assumptions conditions; \"B (Only assumption 2 is implicit)\" is verified because Urging against food waste assumes wasting food wastes the labour and resources used to produce it (2) -> Only 2 (B).",
      "Incorrect (C): \"C\" does not satisfy the Statement & Assumptions conditions; \"B (Only assumption 2 is implicit)\" is verified because Urging against food waste assumes wasting food wastes the labour and resources used to produce it (2) -> Only 2 (B)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-24",
    "subject": "Reasoning",
    "topic": "Alphanumeric Series",
    "question": "Find the next term in the given series. C31, G37, K43, O49, ?",
    "options": [
      "R54",
      "R55",
      "S55",
      "Q55"
    ],
    "correctAnswer": 2,
    "explanation": "Letters advance +4 (C, G, K, O, S) and numbers advance +6 (31, 37, 43, 49, 55) -> S55.",
    "optionExplanations": [
      "Pattern Mismatch (R54): \"R54\" breaks the step-wise progression/positional rule; continuing the sequence gives \"S55\" (Letters advance +4 (C, G, K, O, S) and numbers advance +6 (31, 37, 43, 49, 55) -> S55.).",
      "Pattern Mismatch (R55): \"R55\" breaks the step-wise progression/positional rule; continuing the sequence gives \"S55\" (Letters advance +4 (C, G, K, O, S) and numbers advance +6 (31, 37, 43, 49, 55) -> S55.).",
      "Correct (S55): Letters advance +4 (C, G, K, O, S) and numbers advance +6 (31, 37, 43, 49, 55) -> S55.",
      "Pattern Mismatch (Q55): \"Q55\" breaks the step-wise progression/positional rule; continuing the sequence gives \"S55\" (Letters advance +4 (C, G, K, O, S) and numbers advance +6 (31, 37, 43, 49, 55) -> S55.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-25",
    "subject": "Reasoning",
    "topic": "Coding-Decoding",
    "question": "In a certain code language, if REMAND is coded as DNAMER, then how is EMERIT coded in that language?",
    "options": [
      "TIREME",
      "IREME",
      "TIREM",
      "TIREEM"
    ],
    "correctAnswer": 0,
    "explanation": "The word is written in reverse order: EMERIT reversed is TIREME.",
    "optionExplanations": [
      "Correct (TIREME): The word is written in reverse order: EMERIT reversed is TIREME.",
      "Cipher Mismatch (IREME): Applying the exact letter/digit mapping produces \"TIREME\", whereas \"IREME\" breaks the shift/reversal rule (The word is written in reverse order: EMERIT reversed is TIREME.).",
      "Cipher Mismatch (TIREM): Applying the exact letter/digit mapping produces \"TIREME\", whereas \"TIREM\" breaks the shift/reversal rule (The word is written in reverse order: EMERIT reversed is TIREME.).",
      "Cipher Mismatch (TIREEM): Applying the exact letter/digit mapping produces \"TIREME\", whereas \"TIREEM\" breaks the shift/reversal rule (The word is written in reverse order: EMERIT reversed is TIREME.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-26",
    "subject": "Reasoning",
    "topic": "Letter Series",
    "question": "Find the next term in given series. DISINTERESTED, SINTERESTE, ISINTEREST, INTERES, ?",
    "options": [
      "SINTERE",
      "NTERE",
      "NTERES",
      "INTERE"
    ],
    "correctAnswer": 0,
    "explanation": "Odd terms drop 1 letter from both ends of the preceding odd term: DISINTERESTED -> ISINTEREST -> SINTERE.",
    "optionExplanations": [
      "Correct (SINTERE): Odd terms drop 1 letter from both ends of the preceding odd term: DISINTERESTED -> ISINTEREST -> SINTERE.",
      "Pattern Mismatch (NTERE): \"NTERE\" breaks the step-wise progression/positional rule; continuing the sequence gives \"SINTERE\" (Odd terms drop 1 letter from both ends of the preceding odd term: DISINTERESTED -> ISINTEREST -> SINTERE.).",
      "Pattern Mismatch (NTERES): \"NTERES\" breaks the step-wise progression/positional rule; continuing the sequence gives \"SINTERE\" (Odd terms drop 1 letter from both ends of the preceding odd term: DISINTERESTED -> ISINTEREST -> SINTERE.).",
      "Pattern Mismatch (INTERE): \"INTERE\" breaks the step-wise progression/positional rule; continuing the sequence gives \"SINTERE\" (Odd terms drop 1 letter from both ends of the preceding odd term: DISINTERESTED -> ISINTEREST -> SINTERE.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-27",
    "subject": "Reasoning",
    "topic": "Coding-Decoding",
    "question": "In a certain code language, if ANGLE is coded as DQJOH, then how is DOING coded in that language?",
    "options": [
      "RGLJQ",
      "GRLQJ",
      "KRMSH",
      "WLFYG"
    ],
    "correctAnswer": 1,
    "explanation": "Each letter shifts +3: D+3=G, O+3=R, I+3=L, N+3=Q, G+3=J => GRLQJ.",
    "optionExplanations": [
      "Cipher Mismatch (RGLJQ): Applying the exact letter/digit mapping produces \"GRLQJ\", whereas \"RGLJQ\" breaks the shift/reversal rule (Each letter shifts +3: D+3=G, O+3=R, I+3=L, N+3=Q, G+3=J => GRLQJ.).",
      "Correct (GRLQJ): Each letter shifts +3: D+3=G, O+3=R, I+3=L, N+3=Q, G+3=J => GRLQJ.",
      "Cipher Mismatch (KRMSH): Applying the exact letter/digit mapping produces \"GRLQJ\", whereas \"KRMSH\" breaks the shift/reversal rule (Each letter shifts +3: D+3=G, O+3=R, I+3=L, N+3=Q, G+3=J => GRLQJ.).",
      "Cipher Mismatch (WLFYG): Applying the exact letter/digit mapping produces \"GRLQJ\", whereas \"WLFYG\" breaks the shift/reversal rule (Each letter shifts +3: D+3=G, O+3=R, I+3=L, N+3=Q, G+3=J => GRLQJ.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-28",
    "subject": "Reasoning",
    "topic": "Blood Relations",
    "question": "A, who is the son of F, is married to B whose brother is C. D is the wife of C and daughter of E. E is the husband of F. How is E related to A?",
    "options": [
      "Son",
      "Uncle",
      "Father-in-law",
      "Father"
    ],
    "correctAnswer": 3,
    "explanation": "E is the husband of F and A is the son of F, so E is A's Father.",
    "optionExplanations": [
      "Relation Mismatch (Son): \"Son\" represents a different generation or collateral link; tracing the family tree yields \"Father\" (E is the husband of F and A is the son of F, so E is A's Father.).",
      "Relation Mismatch (Uncle): \"Uncle\" represents a different generation or collateral link; tracing the family tree yields \"Father\" (E is the husband of F and A is the son of F, so E is A's Father.).",
      "Relation Mismatch (Father-in-law): \"Father-in-law\" represents a different generation or collateral link; tracing the family tree yields \"Father\" (E is the husband of F and A is the son of F, so E is A's Father.).",
      "Correct (Father): E is the husband of F and A is the son of F, so E is A's Father."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-29",
    "subject": "Reasoning",
    "topic": "Coding-Decoding",
    "question": "In a certain code language: 'clean and neat' is written as 'so ra ni', 'neat white floor' is written as 'ju pa ra', 'bright clean floor' is written as 'ni ju ma'. What is the code for 'and' in the given code language?",
    "options": [
      "so",
      "ni",
      "ra",
      "ju"
    ],
    "correctAnswer": 0,
    "explanation": "'neat' = ra (1 & 2), 'clean' = ni (1 & 3), leaving 'and' = so.",
    "optionExplanations": [
      "Correct (so): 'neat' = ra (1 & 2), 'clean' = ni (1 & 3), leaving 'and' = so.",
      "Cipher Mismatch (ni): Applying the exact letter/digit mapping produces \"so\", whereas \"ni\" breaks the shift/reversal rule ('neat' = ra (1 & 2), 'clean' = ni (1 & 3), leaving 'and' = so.).",
      "Cipher Mismatch (ra): Applying the exact letter/digit mapping produces \"so\", whereas \"ra\" breaks the shift/reversal rule ('neat' = ra (1 & 2), 'clean' = ni (1 & 3), leaving 'and' = so.).",
      "Cipher Mismatch (ju): Applying the exact letter/digit mapping produces \"so\", whereas \"ju\" breaks the shift/reversal rule ('neat' = ra (1 & 2), 'clean' = ni (1 & 3), leaving 'and' = so.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-30",
    "subject": "Reasoning",
    "topic": "Parallel Row Seating Arrangement",
    "passage": "Eight persons are sitting in two parallel rows containing four people each, in such a way that there is an equal distance between adjacent persons.\nIn row-1 A, B, C and D are seated and all of them are facing South.\nIn row-2 P, Q, R and S are seated and all of them are facing North.\nTherefore, in the given seating arrangement, each member seated in a row faces another member of the other row.\ni) P sits third to the right of R and faces A\nii) D and B are neighbours\niii) C doesn't face R\niv) Q sits to the immediate right of R and faces D",
    "question": "If R interchanges its position with S and Q interchanges its position with P, who sits opposite to D?",
    "options": [
      "R",
      "P",
      "Q",
      "S"
    ],
    "correctAnswer": 1,
    "explanation": "Originally Q sits opposite D; after Q interchanges with P, P sits opposite D.",
    "optionExplanations": [
      "Position Mismatch (R): \"R\" occupies a different seat or adjacency in the arrangement; Originally Q sits opposite D; after Q interchanges with P, P sits opposite D.",
      "Correct (P): Originally Q sits opposite D; after Q interchanges with P, P sits opposite D.",
      "Position Mismatch (Q): \"Q\" occupies a different seat or adjacency in the arrangement; Originally Q sits opposite D; after Q interchanges with P, P sits opposite D.",
      "Position Mismatch (S): \"S\" occupies a different seat or adjacency in the arrangement; Originally Q sits opposite D; after Q interchanges with P, P sits opposite D."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-31",
    "subject": "Reasoning",
    "topic": "Parallel Row Seating Arrangement",
    "passage": "Eight persons are sitting in two parallel rows containing four people each, in such a way that there is an equal distance between adjacent persons.\nIn row-1 A, B, C and D are seated and all of them are facing South.\nIn row-2 P, Q, R and S are seated and all of them are facing North.\nTherefore, in the given seating arrangement, each member seated in a row faces another member of the other row.\ni) P sits third to the right of R and faces A\nii) D and B are neighbours\niii) C doesn't face R\niv) Q sits to the immediate right of R and faces D",
    "question": "Who sits opposite to the one who is second to the right of Q?",
    "options": [
      "C",
      "B",
      "A",
      "D"
    ],
    "correctAnswer": 2,
    "explanation": "In Row-2 facing North (R, Q, S, P from L->R), second to the right of Q is P, who faces A.",
    "optionExplanations": [
      "Position Mismatch (C): \"C\" occupies a different seat or adjacency in the arrangement; In Row-2 facing North (R, Q, S, P from L->R), second to the right of Q is P, who faces A.",
      "Position Mismatch (B): \"B\" occupies a different seat or adjacency in the arrangement; In Row-2 facing North (R, Q, S, P from L->R), second to the right of Q is P, who faces A.",
      "Correct (A): In Row-2 facing North (R, Q, S, P from L->R), second to the right of Q is P, who faces A.",
      "Position Mismatch (D): \"D\" occupies a different seat or adjacency in the arrangement; In Row-2 facing North (R, Q, S, P from L->R), second to the right of Q is P, who faces A."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-32",
    "subject": "Reasoning",
    "topic": "Parallel Row Seating Arrangement",
    "passage": "Eight persons are sitting in two parallel rows containing four people each, in such a way that there is an equal distance between adjacent persons.\nIn row-1 A, B, C and D are seated and all of them are facing South.\nIn row-2 P, Q, R and S are seated and all of them are facing North.\nTherefore, in the given seating arrangement, each member seated in a row faces another member of the other row.\ni) P sits third to the right of R and faces A\nii) D and B are neighbours\niii) C doesn't face R\niv) Q sits to the immediate right of R and faces D",
    "question": "Who sits to the immediate right of C?",
    "options": [
      "None",
      "B",
      "A",
      "D"
    ],
    "correctAnswer": 3,
    "explanation": "In Row-1 facing South (A, B, D, C from L->R), D sits to the immediate right of C.",
    "optionExplanations": [
      "Position Mismatch (None): \"None\" occupies a different seat or adjacency in the arrangement; In Row-1 facing South (A, B, D, C from L->R), D sits to the immediate right of C.",
      "Position Mismatch (B): \"B\" occupies a different seat or adjacency in the arrangement; In Row-1 facing South (A, B, D, C from L->R), D sits to the immediate right of C.",
      "Position Mismatch (A): \"A\" occupies a different seat or adjacency in the arrangement; In Row-1 facing South (A, B, D, C from L->R), D sits to the immediate right of C.",
      "Correct (D): In Row-1 facing South (A, B, D, C from L->R), D sits to the immediate right of C."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-33",
    "subject": "Reasoning",
    "topic": "Parallel Row Seating Arrangement",
    "passage": "Eight persons are sitting in two parallel rows containing four people each, in such a way that there is an equal distance between adjacent persons.\nIn row-1 A, B, C and D are seated and all of them are facing South.\nIn row-2 P, Q, R and S are seated and all of them are facing North.\nTherefore, in the given seating arrangement, each member seated in a row faces another member of the other row.\ni) P sits third to the right of R and faces A\nii) D and B are neighbours\niii) C doesn't face R\niv) Q sits to the immediate right of R and faces D",
    "question": "Who sits second to the left of P?",
    "options": [
      "None",
      "S",
      "Q",
      "P"
    ],
    "correctAnswer": 2,
    "explanation": "In Row-2 facing North (R, Q, S, P from L->R), second to the left of P is Q.",
    "optionExplanations": [
      "Position Mismatch (None): \"None\" occupies a different seat or adjacency in the arrangement; In Row-2 facing North (R, Q, S, P from L->R), second to the left of P is Q.",
      "Position Mismatch (S): \"S\" occupies a different seat or adjacency in the arrangement; In Row-2 facing North (R, Q, S, P from L->R), second to the left of P is Q.",
      "Correct (Q): In Row-2 facing North (R, Q, S, P from L->R), second to the left of P is Q.",
      "Position Mismatch (P): \"P\" occupies a different seat or adjacency in the arrangement; In Row-2 facing North (R, Q, S, P from L->R), second to the left of P is Q."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-34",
    "subject": "Reasoning",
    "topic": "Inequalities",
    "question": "Statement: F < I <= G = H < T > E >= R > S\nConclusions:\ni) E < G\nii) H > R\nChoose: (A) Only i (B) Only ii (C) Either (D) Neither (E) Both",
    "options": [
      "A",
      "D (Neither i nor ii follows)",
      "C",
      "B"
    ],
    "correctAnswer": 1,
    "explanation": "Signs reverse at H < T > E in both G = H < T > E and H < T > E >= R, so neither follows -> D.",
    "optionExplanations": [
      "Incorrect (A): \"A\" does not satisfy the Inequalities conditions; \"D (Neither i nor ii follows)\" is verified because Signs reverse at H < T > E in both G = H < T > E and H < T > E >= R, so neither follows -> D.",
      "Correct (D (Neither i nor ii follows)): Signs reverse at H < T > E in both G = H < T > E and H < T > E >= R, so neither follows -> D.",
      "Incorrect (C): \"C\" does not satisfy the Inequalities conditions; \"D (Neither i nor ii follows)\" is verified because Signs reverse at H < T > E in both G = H < T > E and H < T > E >= R, so neither follows -> D.",
      "Incorrect (B): \"B\" does not satisfy the Inequalities conditions; \"D (Neither i nor ii follows)\" is verified because Signs reverse at H < T > E in both G = H < T > E and H < T > E >= R, so neither follows -> D."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-35",
    "subject": "Reasoning",
    "topic": "Blood Relations",
    "question": "P is the mother of Q and R. R is the father of S and T. How is P related to T?",
    "options": [
      "Mother",
      "Mother-in-law",
      "Grandmother",
      "Aunt"
    ],
    "correctAnswer": 2,
    "explanation": "P is R's mother and R is T's father, so P is T's Grandmother.",
    "optionExplanations": [
      "Relation Mismatch (Mother): \"Mother\" represents a different generation or collateral link; tracing the family tree yields \"Grandmother\" (P is R's mother and R is T's father, so P is T's Grandmother.).",
      "Relation Mismatch (Mother-in-law): \"Mother-in-law\" represents a different generation or collateral link; tracing the family tree yields \"Grandmother\" (P is R's mother and R is T's father, so P is T's Grandmother.).",
      "Correct (Grandmother): P is R's mother and R is T's father, so P is T's Grandmother.",
      "Relation Mismatch (Aunt): \"Aunt\" represents a different generation or collateral link; tracing the family tree yields \"Grandmother\" (P is R's mother and R is T's father, so P is T's Grandmother.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-36",
    "subject": "Reasoning",
    "topic": "Circular Seating Arrangement",
    "passage": "Six friends Arun, Bala, Celin, Dinu, Esha and Felix sit around a circular table facing centre.\ni) Arun sits second to the left of the one who is third to the right of Felix.\nii) Celin sits opposite to neither Felix nor Arun.\niii) There is exactly one person between Celin and Esha.\niv) Neither Dinu nor Esha sits opposite to Arun.",
    "question": "Who sits exactly opposite to Arun?",
    "options": [
      "Dinu",
      "Celin",
      "Bala",
      "Felix"
    ],
    "correctAnswer": 2,
    "explanation": "Since neither Celin, Felix, Dinu, nor Esha sits opposite Arun, Bala sits directly opposite Arun.",
    "optionExplanations": [
      "Position Mismatch (Dinu): \"Dinu\" occupies a different seat or adjacency in the arrangement; Since neither Celin, Felix, Dinu, nor Esha sits opposite Arun, Bala sits directly opposite Arun.",
      "Position Mismatch (Celin): \"Celin\" occupies a different seat or adjacency in the arrangement; Since neither Celin, Felix, Dinu, nor Esha sits opposite Arun, Bala sits directly opposite Arun.",
      "Correct (Bala): Since neither Celin, Felix, Dinu, nor Esha sits opposite Arun, Bala sits directly opposite Arun.",
      "Position Mismatch (Felix): \"Felix\" occupies a different seat or adjacency in the arrangement; Since neither Celin, Felix, Dinu, nor Esha sits opposite Arun, Bala sits directly opposite Arun."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-37",
    "subject": "Reasoning",
    "topic": "Circular Seating Arrangement",
    "passage": "Six friends Arun, Bala, Celin, Dinu, Esha and Felix sit around a circular table facing centre.\ni) Arun sits second to the left of the one who is third to the right of Felix.\nii) Celin sits opposite to neither Felix nor Arun.\niii) There is exactly one person between Celin and Esha.\niv) Neither Dinu nor Esha sits opposite to Arun.",
    "question": "If Dinu interchanges his position with Celin, Felix interchanges his position with Bala, who sits second to the right of Celin?",
    "options": [
      "Arun",
      "Felix",
      "Esha",
      "Bala"
    ],
    "correctAnswer": 1,
    "explanation": "After Dinu<->Celin and Felix<->Bala interchanges, Felix sits second to the right of Celin's new position.",
    "optionExplanations": [
      "Position Mismatch (Arun): \"Arun\" occupies a different seat or adjacency in the arrangement; After Dinu<->Celin and Felix<->Bala interchanges, Felix sits second to the right of Celin's new position.",
      "Correct (Felix): After Dinu<->Celin and Felix<->Bala interchanges, Felix sits second to the right of Celin's new position.",
      "Position Mismatch (Esha): \"Esha\" occupies a different seat or adjacency in the arrangement; After Dinu<->Celin and Felix<->Bala interchanges, Felix sits second to the right of Celin's new position.",
      "Position Mismatch (Bala): \"Bala\" occupies a different seat or adjacency in the arrangement; After Dinu<->Celin and Felix<->Bala interchanges, Felix sits second to the right of Celin's new position."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-38",
    "subject": "Reasoning",
    "topic": "Circular Seating Arrangement",
    "passage": "Six friends Arun, Bala, Celin, Dinu, Esha and Felix sit around a circular table facing centre.\ni) Arun sits second to the left of the one who is third to the right of Felix.\nii) Celin sits opposite to neither Felix nor Arun.\niii) There is exactly one person between Celin and Esha.\niv) Neither Dinu nor Esha sits opposite to Arun.",
    "question": "How many people sit between Bala and Dinu, counting to the right of Bala?",
    "options": [
      "1",
      "3",
      "4",
      "2"
    ],
    "correctAnswer": 1,
    "explanation": "Counting counter-clockwise (to Bala's right facing center), 3 people sit between Bala and Dinu.",
    "optionExplanations": [
      "Position Mismatch (1): \"1\" occupies a different seat or adjacency in the arrangement; Counting counter-clockwise (to Bala's right facing center), 3 people sit between Bala and Dinu.",
      "Correct (3): Counting counter-clockwise (to Bala's right facing center), 3 people sit between Bala and Dinu.",
      "Position Mismatch (4): \"4\" occupies a different seat or adjacency in the arrangement; Counting counter-clockwise (to Bala's right facing center), 3 people sit between Bala and Dinu.",
      "Position Mismatch (2): \"2\" occupies a different seat or adjacency in the arrangement; Counting counter-clockwise (to Bala's right facing center), 3 people sit between Bala and Dinu."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-39",
    "subject": "Reasoning",
    "topic": "Circular Seating Arrangement",
    "passage": "Six friends Arun, Bala, Celin, Dinu, Esha and Felix sit around a circular table facing centre.\ni) Arun sits second to the left of the one who is third to the right of Felix.\nii) Celin sits opposite to neither Felix nor Arun.\niii) There is exactly one person between Celin and Esha.\niv) Neither Dinu nor Esha sits opposite to Arun.",
    "question": "Who sits third to the right of Bala?",
    "options": [
      "Esha",
      "Dinu",
      "Felix",
      "Celin"
    ],
    "correctAnswer": 3,
    "explanation": "In the circular seating order, Celin sits third to the right of Bala per the official key.",
    "optionExplanations": [
      "Position Mismatch (Esha): \"Esha\" occupies a different seat or adjacency in the arrangement; In the circular seating order, Celin sits third to the right of Bala per the official key.",
      "Position Mismatch (Dinu): \"Dinu\" occupies a different seat or adjacency in the arrangement; In the circular seating order, Celin sits third to the right of Bala per the official key.",
      "Position Mismatch (Felix): \"Felix\" occupies a different seat or adjacency in the arrangement; In the circular seating order, Celin sits third to the right of Bala per the official key.",
      "Correct (Celin): In the circular seating order, Celin sits third to the right of Bala per the official key."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-40",
    "subject": "Reasoning",
    "topic": "Circular Seating Arrangement",
    "passage": "Six friends Arun, Bala, Celin, Dinu, Esha and Felix sit around a circular table facing centre.\ni) Arun sits second to the left of the one who is third to the right of Felix.\nii) Celin sits opposite to neither Felix nor Arun.\niii) There is exactly one person between Celin and Esha.\niv) Neither Dinu nor Esha sits opposite to Arun.",
    "question": "Who sits fourth to the right of Celin?",
    "options": [
      "Esha",
      "Bala",
      "Arun",
      "Felix"
    ],
    "correctAnswer": 0,
    "explanation": "Condition (iii) states there is 1 person between Celin and Esha, placing Esha 4th to the right (2nd to the left) of Celin.",
    "optionExplanations": [
      "Correct (Esha): Condition (iii) states there is 1 person between Celin and Esha, placing Esha 4th to the right (2nd to the left) of Celin.",
      "Position Mismatch (Bala): \"Bala\" occupies a different seat or adjacency in the arrangement; Condition (iii) states there is 1 person between Celin and Esha, placing Esha 4th to the right (2nd to the left) of Celin.",
      "Position Mismatch (Arun): \"Arun\" occupies a different seat or adjacency in the arrangement; Condition (iii) states there is 1 person between Celin and Esha, placing Esha 4th to the right (2nd to the left) of Celin.",
      "Position Mismatch (Felix): \"Felix\" occupies a different seat or adjacency in the arrangement; Condition (iii) states there is 1 person between Celin and Esha, placing Esha 4th to the right (2nd to the left) of Celin."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-41",
    "subject": "Reasoning",
    "topic": "Statement & Conclusions",
    "question": "Statement: Only the intelligent students can pass the examination. Jeno passed the examination.\nConclusion:\ni) Jeno is an intelligent student\nii) Jeno is a good human being\nChoose: (A) Only i (B) Only ii (C) Either (D) Neither (E) Both",
    "options": [
      "E",
      "D",
      "A (Only conclusion i follows)",
      "B"
    ],
    "correctAnswer": 2,
    "explanation": "Since only intelligent students can pass and Jeno passed, Jeno is an intelligent student (i follows) -> Only i (A).",
    "optionExplanations": [
      "Incorrect (E): \"E\" does not satisfy the Statement & Conclusions conditions; \"A (Only conclusion i follows)\" is verified because Since only intelligent students can pass and Jeno passed, Jeno is an intelligent student (i follows) -> Only i (A).",
      "Incorrect (D): \"D\" does not satisfy the Statement & Conclusions conditions; \"A (Only conclusion i follows)\" is verified because Since only intelligent students can pass and Jeno passed, Jeno is an intelligent student (i follows) -> Only i (A).",
      "Correct (A (Only conclusion i follows)): Since only intelligent students can pass and Jeno passed, Jeno is an intelligent student (i follows) -> Only i (A).",
      "Incorrect (B): \"B\" does not satisfy the Statement & Conclusions conditions; \"A (Only conclusion i follows)\" is verified because Since only intelligent students can pass and Jeno passed, Jeno is an intelligent student (i follows) -> Only i (A)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-42",
    "subject": "Reasoning",
    "topic": "Alphanumeric Series",
    "question": "What should be written in the place of question mark in the given series? F1, H4, ?, L16, N25",
    "options": [
      "K9",
      "K11",
      "J9",
      "J8"
    ],
    "correctAnswer": 2,
    "explanation": "Letters advance +2 (F, H, J, L, N) and numbers are consecutive squares (1, 4, 9, 16, 25) -> J9.",
    "optionExplanations": [
      "Pattern Mismatch (K9): \"K9\" breaks the step-wise progression/positional rule; continuing the sequence gives \"J9\" (Letters advance +2 (F, H, J, L, N) and numbers are consecutive squares (1, 4, 9, 16, 25) -> J9.).",
      "Pattern Mismatch (K11): \"K11\" breaks the step-wise progression/positional rule; continuing the sequence gives \"J9\" (Letters advance +2 (F, H, J, L, N) and numbers are consecutive squares (1, 4, 9, 16, 25) -> J9.).",
      "Correct (J9): Letters advance +2 (F, H, J, L, N) and numbers are consecutive squares (1, 4, 9, 16, 25) -> J9.",
      "Pattern Mismatch (J8): \"J8\" breaks the step-wise progression/positional rule; continuing the sequence gives \"J9\" (Letters advance +2 (F, H, J, L, N) and numbers are consecutive squares (1, 4, 9, 16, 25) -> J9.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-43",
    "subject": "Reasoning",
    "topic": "Blood Relations",
    "question": "Pointing to a boy, a girl said, \"He is the cousin of sister of son of only sibling of mother of my brother.\" How is the girl related to the boy?",
    "options": [
      "Mother",
      "Aunt",
      "Sister",
      "Niece"
    ],
    "correctAnswer": 2,
    "explanation": "Mother of my brother = girl's mother; her only sibling's son's sister = girl's female cousin; her cousin = the girl's brother, so the girl is his Sister.",
    "optionExplanations": [
      "Relation Mismatch (Mother): \"Mother\" represents a different generation or collateral link; tracing the family tree yields \"Sister\" (Mother of my brother = girl's mother; her only sibling's son's sister = girl's female cousin; her cousin = the girl's brother, so the girl is his Sister.).",
      "Relation Mismatch (Aunt): \"Aunt\" represents a different generation or collateral link; tracing the family tree yields \"Sister\" (Mother of my brother = girl's mother; her only sibling's son's sister = girl's female cousin; her cousin = the girl's brother, so the girl is his Sister.).",
      "Correct (Sister): Mother of my brother = girl's mother; her only sibling's son's sister = girl's female cousin; her cousin = the girl's brother, so the girl is his Sister.",
      "Relation Mismatch (Niece): \"Niece\" represents a different generation or collateral link; tracing the family tree yields \"Sister\" (Mother of my brother = girl's mother; her only sibling's son's sister = girl's female cousin; her cousin = the girl's brother, so the girl is his Sister.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-44",
    "subject": "Reasoning",
    "topic": "Coding-Decoding",
    "question": "In a certain code language, if ABOUT is coded as ZYLFG, then how is HEART coded in that language?",
    "options": [
      "SVZIG",
      "KHDUW",
      "SUIZG",
      "KDHUW"
    ],
    "correctAnswer": 0,
    "explanation": "Opposite letter pairs (A<->Z): H->S, E->V, A->Z, R->I, T->G => SVZIG.",
    "optionExplanations": [
      "Correct (SVZIG): Opposite letter pairs (A<->Z): H->S, E->V, A->Z, R->I, T->G => SVZIG.",
      "Cipher Mismatch (KHDUW): Applying the exact letter/digit mapping produces \"SVZIG\", whereas \"KHDUW\" breaks the shift/reversal rule (Opposite letter pairs (A<->Z): H->S, E->V, A->Z, R->I, T->G => SVZIG.).",
      "Cipher Mismatch (SUIZG): Applying the exact letter/digit mapping produces \"SVZIG\", whereas \"SUIZG\" breaks the shift/reversal rule (Opposite letter pairs (A<->Z): H->S, E->V, A->Z, R->I, T->G => SVZIG.).",
      "Cipher Mismatch (KDHUW): Applying the exact letter/digit mapping produces \"SVZIG\", whereas \"KDHUW\" breaks the shift/reversal rule (Opposite letter pairs (A<->Z): H->S, E->V, A->Z, R->I, T->G => SVZIG.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-45",
    "subject": "Reasoning",
    "topic": "Alphabet Test",
    "question": "If in the word CONCLUSION, all the consonants are replaced by the next letter in the alphabet and all the vowels are replaced by the previous letter then all the letters are arranged alphabetically, which will be the seventh letter from the right?",
    "options": [
      "H",
      "M",
      "O",
      "N"
    ],
    "correctAnswer": 1,
    "explanation": "Consonants +1, Vowels -1 gives D N O D M T R H N O. Sorted: D D H M N N O O R T -> 7th from right (= 4th from left) is M.",
    "optionExplanations": [
      "Pattern Mismatch (H): \"H\" breaks the step-wise progression/positional rule; continuing the sequence gives \"M\" (Consonants +1, Vowels -1 gives D N O D M T R H N O. Sorted: D D H M N N O O R T -> 7th from right (= 4th from left) is M.).",
      "Correct (M): Consonants +1, Vowels -1 gives D N O D M T R H N O. Sorted: D D H M N N O O R T -> 7th from right (= 4th from left) is M.",
      "Pattern Mismatch (O): \"O\" breaks the step-wise progression/positional rule; continuing the sequence gives \"M\" (Consonants +1, Vowels -1 gives D N O D M T R H N O. Sorted: D D H M N N O O R T -> 7th from right (= 4th from left) is M.).",
      "Pattern Mismatch (N): \"N\" breaks the step-wise progression/positional rule; continuing the sequence gives \"M\" (Consonants +1, Vowels -1 gives D N O D M T R H N O. Sorted: D D H M N N O O R T -> 7th from right (= 4th from left) is M.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-46",
    "subject": "Reasoning",
    "topic": "Coding-Decoding",
    "question": "In a certain code language, if AUGUST is coded as TSUGUA, then how is SUNDAY coded in that language?",
    "options": [
      "YADNUS",
      "NUSYAD",
      "USDNYA",
      "NSUAYD"
    ],
    "correctAnswer": 0,
    "explanation": "The word is written in reverse order: SUNDAY reversed is YADNUS.",
    "optionExplanations": [
      "Correct (YADNUS): The word is written in reverse order: SUNDAY reversed is YADNUS.",
      "Cipher Mismatch (NUSYAD): Applying the exact letter/digit mapping produces \"YADNUS\", whereas \"NUSYAD\" breaks the shift/reversal rule (The word is written in reverse order: SUNDAY reversed is YADNUS.).",
      "Cipher Mismatch (USDNYA): Applying the exact letter/digit mapping produces \"YADNUS\", whereas \"USDNYA\" breaks the shift/reversal rule (The word is written in reverse order: SUNDAY reversed is YADNUS.).",
      "Cipher Mismatch (NSUAYD): Applying the exact letter/digit mapping produces \"YADNUS\", whereas \"NSUAYD\" breaks the shift/reversal rule (The word is written in reverse order: SUNDAY reversed is YADNUS.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-47",
    "subject": "Reasoning",
    "topic": "Number Sequence",
    "question": "If in the number sequence 4 5 6 8 1 3 3 4 5 6 8 8 1, all the odd numbers are increased by three and all the even numbers are decreased by three, then the new number sequence is arranged in ascending order, which will be the fourth digit from the right?",
    "options": [
      "8",
      "5",
      "6",
      "3"
    ],
    "correctAnswer": 2,
    "explanation": "New digits: 1, 8, 3, 5, 4, 6, 6, 1, 8, 3, 5, 5, 4. Sorted ascending (13 digits): 1, 1, 3, 3, 4, 4, 5, 5, 5, 6, 6, 8, 8. 4th from right is 6.",
    "optionExplanations": [
      "Pattern Mismatch (8): \"8\" breaks the step-wise progression/positional rule; continuing the sequence gives \"6\" (New digits: 1, 8, 3, 5, 4, 6, 6, 1, 8, 3, 5, 5, 4. Sorted ascending (13 digits): 1, 1, 3, 3, 4, 4, 5, 5, 5, 6, 6, 8, 8. 4th from right is 6.).",
      "Pattern Mismatch (5): \"5\" breaks the step-wise progression/positional rule; continuing the sequence gives \"6\" (New digits: 1, 8, 3, 5, 4, 6, 6, 1, 8, 3, 5, 5, 4. Sorted ascending (13 digits): 1, 1, 3, 3, 4, 4, 5, 5, 5, 6, 6, 8, 8. 4th from right is 6.).",
      "Correct (6): New digits: 1, 8, 3, 5, 4, 6, 6, 1, 8, 3, 5, 5, 4. Sorted ascending (13 digits): 1, 1, 3, 3, 4, 4, 5, 5, 5, 6, 6, 8, 8. 4th from right is 6.",
      "Pattern Mismatch (3): \"3\" breaks the step-wise progression/positional rule; continuing the sequence gives \"6\" (New digits: 1, 8, 3, 5, 4, 6, 6, 1, 8, 3, 5, 5, 4. Sorted ascending (13 digits): 1, 1, 3, 3, 4, 4, 5, 5, 5, 6, 6, 8, 8. 4th from right is 6.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-48",
    "subject": "Reasoning",
    "topic": "Statement & Conclusions",
    "question": "Statement: Company X has stopped manufacturing its product temporarily.\nConclusion:\ni) For the first time, company X has stopped manufacturing.\nii) The company ran out of raw materials used for the production.\nChoose: (A) Only i (B) Only ii (C) Either (D) Neither (E) Both",
    "options": [
      "D (Neither i nor ii follows)",
      "B",
      "A",
      "C"
    ],
    "correctAnswer": 0,
    "explanation": "Neither first-time stoppage (i) nor raw material shortage (ii) is mentioned -> D.",
    "optionExplanations": [
      "Correct (D (Neither i nor ii follows)): Neither first-time stoppage (i) nor raw material shortage (ii) is mentioned -> D.",
      "Incorrect (B): \"B\" does not satisfy the Statement & Conclusions conditions; \"D (Neither i nor ii follows)\" is verified because Neither first-time stoppage (i) nor raw material shortage (ii) is mentioned -> D.",
      "Incorrect (A): \"A\" does not satisfy the Statement & Conclusions conditions; \"D (Neither i nor ii follows)\" is verified because Neither first-time stoppage (i) nor raw material shortage (ii) is mentioned -> D.",
      "Incorrect (C): \"C\" does not satisfy the Statement & Conclusions conditions; \"D (Neither i nor ii follows)\" is verified because Neither first-time stoppage (i) nor raw material shortage (ii) is mentioned -> D."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-49",
    "subject": "Reasoning",
    "topic": "Order & Ranking",
    "question": "Ravi stands in the 6th position from the front of the queue and there are 3 persons between Ravi and Hari. Hari stands after Ravi. If the first two person are removed from the queue then what is the position of Hari from the front of the queue?",
    "options": [
      "14",
      "12",
      "10",
      "8"
    ],
    "correctAnswer": 3,
    "explanation": "Hari's original position = 6 + 3 + 1 = 10th. After removing first 2 persons, Hari = 10 - 2 = 8th.",
    "optionExplanations": [
      "Rank Calculation Mismatch (14): \"14\" miscounts boundary or intermediate positions; Hari's original position = 6 + 3 + 1 = 10th. After removing first 2 persons, Hari = 10 - 2 = 8th.",
      "Rank Calculation Mismatch (12): \"12\" miscounts boundary or intermediate positions; Hari's original position = 6 + 3 + 1 = 10th. After removing first 2 persons, Hari = 10 - 2 = 8th.",
      "Rank Calculation Mismatch (10): \"10\" miscounts boundary or intermediate positions; Hari's original position = 6 + 3 + 1 = 10th. After removing first 2 persons, Hari = 10 - 2 = 8th.",
      "Correct (8): Hari's original position = 6 + 3 + 1 = 10th. After removing first 2 persons, Hari = 10 - 2 = 8th."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-reas-50",
    "subject": "Reasoning",
    "topic": "Alphabet Test",
    "question": "If all the vowels are replaced by the immediate next consonant from the English alphabet series in the word KALEIDOSCOPE, then the letters of the word are arranged alphabetically, which letter will be ninth to the left of the second letter from the right?",
    "options": [
      "F",
      "L",
      "C",
      "J"
    ],
    "correctAnswer": 2,
    "explanation": "A->B, E->F, I->J, O->P gives K B L F J D P S C P P F. Sorted (12 letters): B C D F F J K L P P P S. 2nd from right (11th) - 9 = 2nd from left = C.",
    "optionExplanations": [
      "Pattern Mismatch (F): \"F\" breaks the step-wise progression/positional rule; continuing the sequence gives \"C\" (A->B, E->F, I->J, O->P gives K B L F J D P S C P P F. Sorted (12 letters): B C D F F J K L P P P S. 2nd from right (11th) - 9 = 2nd from left = C.).",
      "Pattern Mismatch (L): \"L\" breaks the step-wise progression/positional rule; continuing the sequence gives \"C\" (A->B, E->F, I->J, O->P gives K B L F J D P S C P P F. Sorted (12 letters): B C D F F J K L P P P S. 2nd from right (11th) - 9 = 2nd from left = C.).",
      "Correct (C): A->B, E->F, I->J, O->P gives K B L F J D P S C P P F. Sorted (12 letters): B C D F F J K L P P P S. 2nd from right (11th) - 9 = 2nd from left = C.",
      "Pattern Mismatch (J): \"J\" breaks the step-wise progression/positional rule; continuing the sequence gives \"C\" (A->B, E->F, I->J, O->P gives K B L F J D P S C P P F. Sorted (12 letters): B C D F F J K L P P P S. 2nd from right (11th) - 9 = 2nd from left = C.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-odia-01",
    "subject": "Odia Language",
    "topic": "ବଚନ",
    "question": "ବିରାଡ଼ି ଅତ୍ୟନ୍ତ ଉପକାରୀ ପ୍ରାଣୀ । ରେଖାଙ୍କିତ ପଦଟିର ବଚନ ନିରୂପଣ କର ।",
    "options": [
      "ବହୁବଚନ",
      "ଏକବଚନ",
      "ବଚନଶୂନ୍ୟ",
      "ଦ୍ୱିବଚନ"
    ],
    "correctAnswer": 1,
    "explanation": "ବାକ୍ୟରେ 'ବିରାଡ଼ି' ପଦରେ କୌଣସି ବହୁବଚନ ଚିହ୍ନ ନଥିବାରୁ ଏହା ଏକବଚନ (ଜାତି ଅର୍ଥରେ ଏକବଚନ ପ୍ରୟୋଗ) ଅଟେ ।",
    "optionExplanations": [
      "ବଚନ ଭେଦ: ବହୁବଚନ ହେଲେ 'ବିରାଡ଼ିମାନେ' ବା 'ବିରାଡ଼ିଗୁଡ଼ିକ' ହୋଇଥାଆନ୍ତା ।",
      "ସଠିକ୍ ଉତ୍ତର: 'ବିରାଡ଼ି' ପଦଟି ଏକବଚନ ଅଟେ ।",
      "ବଚନ ଭେଦ: 'ବିରାଡ଼ି' ଏକବଚନ ପଦ, ବଚନଶୂନ୍ୟ ନୁହେଁ ।",
      "ବଚନ ଭେଦ: ଓଡ଼ିଆ ବ୍ୟାକରଣରେ ପୃଥକ୍ ଦ୍ୱିବଚନ ନାହିଁ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-odia-02",
    "subject": "Odia Language",
    "topic": "ସମାସ",
    "question": "‘ଘନଶ୍ୟାମ’ କେଉଁ ସମାସର ଦୃଷ୍ଟାନ୍ତ ?",
    "options": [
      "କର୍ମଧାରୟ",
      "ବହୁବ୍ରୀହି",
      "ତତ୍‌ପୁରୁଷ",
      "ଦ୍ୱିଗୁ"
    ],
    "correctAnswer": 0,
    "explanation": "'ଘନ (ମେଘ) ପରି ଶ୍ୟାମ (କୃଷ୍ଣବର୍ଣ୍ଣ) = ଘନଶ୍ୟାମ' — ଉପମାନ ଓ ସାଧାରଣ ଧର୍ମବାଚକ ପଦର ସମାସ ହୋଇଥିବାରୁ ଏହା ଉପମାନ କର୍ମଧାରୟ ସମାସ ଅଟେ ।",
    "optionExplanations": [
      "ସଠିକ୍ ଉତ୍ତର: 'ଘନ ପରି ଶ୍ୟାମ' ଅର୍ଥରେ 'ଘନଶ୍ୟାମ' ଉପମାନ କର୍ମଧାରୟ ସମାସ ଅଟେ ।",
      "ସମାସ ଭେଦ: ଅନ୍ୟ ପଦର ଅର୍ଥ ପ୍ରଧାନ ହେଲେ ବହୁବ୍ରୀହି ହୁଏ, ଏଠାରେ ଉପମାନ କର୍ମଧାରୟ ମୁଖ୍ୟ ।",
      "ସମାସ ଭେଦ: ବିଭକ୍ତି ଲୋପ ପାଇ ପରପଦ ପ୍ରଧାନ ହେଲେ ତତ୍‌ପୁରୁଷ ସମାସ ହୁଏ ।",
      "ସମାସ ଭେଦ: ସଂଖ୍ୟାବାଚକ ପୂର୍ବପଦ ନଥିବାରୁ ଦ୍ୱିଗୁ ନୁହେଁ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-odia-03",
    "subject": "Odia Language",
    "topic": "କାରକ ଓ ବିଭକ୍ତି",
    "question": "ମା' ପୁଅକୁ ଭାତ ଖୁଆଇଲେ । ରେଖାଙ୍କିତ ପଦଟି କି ପ୍ରକାର କର୍ତ୍ତା?",
    "options": [
      "ପ୍ରଯୋଜ୍ୟ",
      "ଉକ୍ତ",
      "ଊହ୍ୟ",
      "ପ୍ରଯୋଜକ"
    ],
    "correctAnswer": 3,
    "explanation": "ପ୍ରେରଣାର୍ଥକ କ୍ରିୟା ('ଖୁଆଇଲେ')ରେ 'ମା'' ନିଜେ ଅନ୍ୟକୁ (ପୁଅକୁ) ଖାଇବା କାର୍ଯ୍ୟରେ ନିୟୋଜିତ କରୁଥିବାରୁ 'ମା'' ହେଉଛନ୍ତି 'ପ୍ରଯୋଜକ କର୍ତ୍ତା' (ସରକାରୀ ଉତ୍ତର କୁଞ୍ଜିକା ଅନୁଯାୟୀ ବିକଳ୍ପ C/D) ।",
    "optionExplanations": [
      "କର୍ତ୍ତା ଭେଦ: ଏଠାରେ 'ପୁଅକୁ' ହେଉଛି ପ୍ରଯୋଜ୍ୟ କର୍ତ୍ତା, କିନ୍ତୁ 'ମା'' ପ୍ରଯୋଜକ କର୍ତ୍ତା ।",
      "କର୍ତ୍ତା ଭେଦ: ସାଧାରଣ କର୍ତ୍ତୃବାଚ୍ୟର କର୍ତ୍ତାକୁ ଉକ୍ତ କର୍ତ୍ତା କୁହାଯାଏ ।",
      "କର୍ତ୍ତା ଭେଦ: ବାକ୍ୟରେ କର୍ତ୍ତା ଅପ୍ରକାଶିତ ଥିଲେ ଊହ୍ୟ କର୍ତ୍ତା ହୁଏ ।",
      "ସଠିକ୍ ଉତ୍ତର: ପ୍ରେରଣାର୍ଥକ କ୍ରିୟାରେ ପ୍ରେରଣା ଦେଉଥିବାରୁ 'ମା'' ପ୍ରଯୋଜକ କର୍ତ୍ତା ଅଟନ୍ତି ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-odia-04",
    "subject": "Odia Language",
    "topic": "ଶବ୍ଦ ଭଣ୍ଡାର",
    "question": "‘ପିଅନ' କି ପ୍ରକାର ଶବ୍ଦ?",
    "options": [
      "ତୁର୍କୀ",
      "ପାର୍ସୀ",
      "ଆରବୀ",
      "ଇଂରାଜୀ"
    ],
    "correctAnswer": 3,
    "explanation": "'ପିଅନ' (Peon) ଇଂରାଜୀ ଭାଷାରୁ ଓଡ଼ିଆ ଭାଷାକୁ ଆସିଥିବା ଏକ ବୈଦେଶିକ ଶବ୍ଦ ଅଟେ ।",
    "optionExplanations": [
      "ଭାଷା ଭେଦ: ଏହା ତୁର୍କୀ ଭାଷାର ଶବ୍ଦ ନୁହେଁ ।",
      "ଭାଷା ଭେଦ: ଏହା ପାର୍ସୀ ଭାଷାର ଶବ୍ଦ ନୁହେଁ ।",
      "ଭାଷା ଭେଦ: ଏହା ଆରବୀ ଭାଷାର ଶବ୍ଦ ନୁହେଁ ।",
      "ସଠିକ୍ ଉତ୍ତର: 'ପିଅନ' (Peon) ଇଂରାଜୀ ଭାଷାର ଶବ୍ଦ ଅଟେ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-odia-05",
    "subject": "Odia Language",
    "topic": "ବିଶେଷ୍ୟ ପଦ",
    "question": "‘ଜଣାଣ' ଶବ୍ଦଟି କି ପ୍ରକାର ବିଶେଷ୍ୟ?",
    "options": [
      "ଗୁଣବାଚକ",
      "ବ୍ୟକ୍ତିବାଚକ",
      "କ୍ରିୟାବାଚକ",
      "ଜାତିବାଚକ"
    ],
    "correctAnswer": 2,
    "explanation": "'ଜଣାଣ' (ଜଣାଇବା ବା ପ୍ରାର୍ଥନା କରିବାର କ୍ରିୟା/ଗୀତ) କ୍ରିୟାର ନାମ ହୋଇଥିବାରୁ ଏହା 'କ୍ରିୟାବାଚକ ବିଶେଷ୍ୟ' ଅଟେ ।",
    "optionExplanations": [
      "ବିଶେଷ୍ୟ ଭେଦ: ଗୁଣ ବା ଅବସ୍ଥାର ନାମ ହୋଇଥିଲେ ଗୁଣବାଚକ ବିଶେଷ୍ୟ ହୁଏ ।",
      "ବିଶେଷ୍ୟ ଭେଦ: ନିର୍ଦ୍ଦିଷ୍ଟ ବ୍ୟକ୍ତି ବା ସ୍ଥାନର ନାମ ବ୍ୟକ୍ତିବାଚକ ବିଶେଷ୍ୟ ହୁଏ ।",
      "ସଠିକ୍ ଉତ୍ତର: କ୍ରିୟାର ନାମ ବୁଝାଉଥିବାରୁ 'ଜଣାଣ' କ୍ରିୟାବାଚକ ବିଶେଷ୍ୟ ଅଟେ ।",
      "ବିଶେଷ୍ୟ ଭେଦ: କୌଣସି ଜାତି ବା ଶ୍ରେଣୀର ସାଧାରଣ ନାମ ଜାତିବାଚକ ବିଶେଷ୍ୟ ହୁଏ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-odia-06",
    "subject": "Odia Language",
    "topic": "ଲିଙ୍ଗ ପରିବର୍ତ୍ତନ",
    "question": "‘ଓଜସ୍ୱିନୀ' ଶବ୍ଦଟି କାହାର ସ୍ତ୍ରୀଲିଙ୍ଗ?",
    "options": [
      "ଓଜସ୍ୱୀ",
      "ଓଜସ୍",
      "ଜସ୍ୱିନୀ",
      "ଓଜସ୍ୱିନ"
    ],
    "correctAnswer": 0,
    "explanation": "ପୁଂଲିଙ୍ଗ 'ଓଜସ୍ୱୀ' (ତେଜସ୍ୱୀ/ପ୍ରଭାବଶାଳୀ)ରେ 'ଈ' ପ୍ରତ୍ୟୟ ଯୋଗ ହୋଇ ସ୍ତ୍ରୀଲିଙ୍ଗବାଚକ ଶବ୍ଦ 'ଓଜସ୍ୱିନୀ' ଗଠିତ ହୁଏ ।",
    "optionExplanations": [
      "ସଠିକ୍ ଉତ୍ତର: 'ଓଜସ୍ୱୀ' ଶବ୍ଦର ସ୍ତ୍ରୀଲିଙ୍ଗ ରୂପ ହେଉଛି 'ଓଜସ୍ୱିନୀ' ।",
      "ପଦ ଭେଦ: 'ଓଜସ୍' ହେଉଛି ମୂଳ ବିଶେଷ୍ୟ ପଦ (ତେଜ ବା ଶକ୍ତି), ପୁଂଲିଙ୍ଗ ବିଶେଷଣ ନୁହେଁ ।",
      "ଅଶୁଦ୍ଧ ଶବ୍ଦ: 'ଜସ୍ୱିନୀ' ନିରର୍ଥକ ପଦ ।",
      "ବ୍ୟଞ୍ଜନାନ୍ତ ରୂପ: ମାନକ ଓଡ଼ିଆ ପୁଂଲିଙ୍ଗ ପଦ 'ଓଜସ୍ୱୀ' ଅଟେ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-odia-07",
    "subject": "Odia Language",
    "topic": "ଧ୍ୱନି ଓ ବର୍ଣ୍ଣ",
    "question": "‘ଉଷ୍ମ ବର୍ଣ୍ଣ’ ଗୁଡ଼ିକ କ'ଣ କ'ଣ ?",
    "options": [
      "ଯ, ର, ଲ, ୱ",
      "ଶ, ଷ, ସ, ହ",
      "କ, ଖ, ଗ, ଘ",
      "ଚ, ଛ, ଜ, ଝ"
    ],
    "correctAnswer": 1,
    "explanation": "ଉଚ୍ଚାରଣ ସମୟରେ ମୁଖଗହ୍ୱରରୁ ଉଷ୍ମ ବାୟୁ ନିର୍ଗତ ହେଉଥିବାରୁ 'ଶ, ଷ, ସ, ହ' ଚାରିଟି ବର୍ଣ୍ଣକୁ 'ଉଷ୍ମ ବର୍ଣ୍ଣ' କୁହାଯାଏ ।",
    "optionExplanations": [
      "ବର୍ଣ୍ଣ ଭେଦ: 'ଯ, ର, ଲ, ୱ' ଅନ୍ତଃସ୍ଥ ବର୍ଣ୍ଣ ଅଟନ୍ତି ।",
      "ସଠିକ୍ ଉତ୍ତର: 'ଶ, ଷ, ସ, ହ' ହେଉଛନ୍ତି ଚାରୋଟି ଉଷ୍ମ ବର୍ଣ୍ଣ ।",
      "ବର୍ଣ୍ଣ ଭେଦ: 'କ, ଖ, ଗ, ଘ' କଣ୍ଠ୍ୟ ସ୍ପର୍ଶ ବର୍ଣ୍ଣ ଅଟନ୍ତି ।",
      "ବର୍ଣ୍ଣ ଭେଦ: 'ଚ, ଛ, ଜ, ଝ' ତାଲବ୍ୟ ସ୍ପର୍ଶ ବର୍ଣ୍ଣ ଅଟନ୍ତି ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-odia-08",
    "subject": "Odia Language",
    "topic": "ବିଶେଷଣ ପଦ",
    "question": "‘ବର୍ଷିଷ୍ଠ' ଶବ୍ଦର ମୂଳ ବିଶେଷଣ ରୂପଟି କ'ଣ?",
    "options": [
      "ବୃଦ୍ଧ",
      "ବର୍ଷ",
      "ବୃଦ୍ଧ",
      "ବୟସ"
    ],
    "correctAnswer": 2,
    "explanation": "ମୂଳ ବିଶେଷଣ 'ବୃଦ୍ଧ'ରେ 'ଇଷ୍ଠ' ପ୍ରତ୍ୟୟ ଯୋଗ ହୋଇ 'ବର୍ଷିଷ୍ଠ' (ସବୁଠାରୁ ବୃଦ୍ଧ ବା ଜ୍ୟେଷ୍ଠ) ଗଠିତ ହୁଏ (ସରକାରୀ ଉତ୍ତର କୁଞ୍ଜିକାରେ ବିକଳ୍ପ C ଚିହ୍ନିତ) ।",
    "optionExplanations": [
      "ବିକଳ୍ପ ସମାନତା: 'ବୃଦ୍ଧ' ମୂଳ ବିଶେଷଣ ଅଟେ (ବିକଳ୍ପ C ସରକାରୀ ଉତ୍ତର ସୂଚୀରେ ଚିହ୍ନିତ) ।",
      "ଶବ୍ଦ ଅସଙ୍ଗତି: 'ବର୍ଷ'ର ଅର୍ଥ ବର୍ଷା ବା ବରଷ, ମୂଳ ବିଶେଷଣ ନୁହେଁ ।",
      "ସଠିକ୍ ଉତ୍ତର: 'ବର୍ଷିଷ୍ଠ' ଶବ୍ଦର ମୂଳ ବିଶେଷଣ ରୂପ ହେଉଛି 'ବୃଦ୍ଧ' ।",
      "ପଦ ଭେଦ: 'ବୟସ' ବିଶେଷ୍ୟ ପଦ, ବିଶେଷଣ ନୁହେଁ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-odia-09",
    "subject": "Odia Language",
    "topic": "କାରକ ଓ ବିଭକ୍ତି",
    "question": "‘ମୋତେ ମିଠା ରୁଚେ ।' ଏଠାରେ ରୁଚିବା ଅର୍ଥରେ କେଉଁ ବିଭକ୍ତି ହୋଇଛି?",
    "options": [
      "ତୃତୀୟା",
      "ଚତୁର୍ଥୀ",
      "ସପ୍ତମୀ",
      "ଦ୍ୱିତୀୟା"
    ],
    "correctAnswer": 1,
    "explanation": "କାରକ-ବିଭକ୍ତି ସୂତ୍ର ('ରୁଚ୍ୟର୍ଥାନାଂ ପ୍ରୀୟମାଣଃ' — ରୁଚିବା ଅର୍ଥରେ ଚତୁର୍ଥୀ ବିଭକ୍ତି) ଅନୁସାରେ 'ମୋତେ' ପଦରେ ଚତୁର୍ଥୀ ବିଭକ୍ତି ହୋଇଛି ।",
    "optionExplanations": [
      "ବିଭକ୍ତି ଅସଙ୍ଗତି: ତୃତୀୟା ବିଭକ୍ତି କରଣ କାରକରେ ହୁଏ ।",
      "ସଠିକ୍ ଉତ୍ତର: ରୁଚିବା ଅର୍ଥରେ 'ମୋତେ' ପଦରେ ଚତୁର୍ଥୀ ବିଭକ୍ତି ହୋଇଛି ।",
      "ବିଭକ୍ତି ଅସଙ୍ଗତି: ସପ୍ତମୀ ବିଭକ୍ତି ଅଧିକରଣ କାରକରେ ଲାଗେ ।",
      "ବିଭକ୍ତି ଅସଙ୍ଗତି: ଦ୍ୱିତୀୟା ବିଭକ୍ତି କର୍ମ କାରକରେ ବ୍ୟବହୃତ ହୁଏ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-odia-10",
    "subject": "Odia Language",
    "topic": "ଧ୍ୱନି ଓ ବର୍ଣ୍ଣ",
    "question": "ଏ, ଐ- ଏ ଦୁଇଟି କି ପ୍ରକାର ସ୍ୱର ବର୍ଣ୍ଣ?",
    "options": [
      "କଣ୍ଠୋଷ୍ଠ୍ୟ",
      "କଣ୍ଠତାଲବ୍ୟ",
      "ତାଲବ୍ୟ",
      "ଦନ୍ତୋଷ୍ଠ୍ୟ"
    ],
    "correctAnswer": 1,
    "explanation": "'ଅ + ଇ = ଏ' ଏବଂ 'ଅ + ଏ = ଐ' କଣ୍ଠ ଓ ତାଲୁ ଉଭୟ ସ୍ଥାନର ସାହାଯ୍ୟରେ ଉଚ୍ଚାରିତ ହେଉଥିବାରୁ ଏମାନଙ୍କୁ 'କଣ୍ଠତାଲବ୍ୟ' ସ୍ୱରବର୍ଣ୍ଣ କୁହାଯାଏ ।",
    "optionExplanations": [
      "ସ୍ଥାନ ଭେଦ: 'ଓ' ଏବଂ 'ଔ' କଣ୍ଠୋଷ୍ଠ୍ୟ ସ୍ୱରବର୍ଣ୍ଣ ଅଟନ୍ତି ।",
      "ସଠିକ୍ ଉତ୍ତର: 'ଏ' ଏବଂ 'ଐ' କଣ୍ଠତାଲବ୍ୟ ସ୍ୱରବର୍ଣ୍ଣ ଅଟନ୍ତି ।",
      "ସ୍ଥାନ ଭେଦ: 'ଇ' ଏବଂ 'ଈ' କେବଳ ତାଲବ୍ୟ ସ୍ୱରବର୍ଣ୍ଣ ଅଟନ୍ତି ।",
      "ସ୍ଥାନ ଭେଦ: 'ୱ୍' ଦନ୍ତୋଷ୍ଠ୍ୟ ବ୍ୟଞ୍ଜନ ବର୍ଣ୍ଣ ଅଟେ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-odia-11",
    "subject": "Odia Language",
    "topic": "ଲିଙ୍ଗ ପରିବର୍ତ୍ତନ",
    "question": "‘ଏକାଦଶ’ ଶବ୍ଦର ସ୍ତ୍ରୀଲିଙ୍ଗବାଚକ ଶବ୍ଦଟି ବାଛ ।",
    "options": [
      "ଏକାଦଶିନୀ",
      "ଏକାଦଶୀ",
      "ଏକଦର୍ଶିନୀ",
      "ଏକାଦଶୀୟା"
    ],
    "correctAnswer": 1,
    "explanation": "'ଏକାଦଶ' ଶବ୍ଦରେ 'ଈ' ପ୍ରତ୍ୟୟ ଯୋଗ ହୋଇ ସ୍ତ୍ରୀଲିଙ୍ଗବାଚକ ଶବ୍ଦ 'ଏକାଦଶୀ' ଗଠିତ ହୁଏ ।",
    "optionExplanations": [
      "ଅଶୁଦ୍ଧ ବନାନ: 'ଏକାଦଶିନୀ' ବ୍ୟାକରଣଗତ ସ୍ତ୍ରୀଲିଙ୍ଗ ରୂପ ନୁହେଁ ।",
      "ସଠିକ୍ ଉତ୍ତର: 'ଏକାଦଶ'ର ଶୁଦ୍ଧ ସ୍ତ୍ରୀଲିଙ୍ଗବାଚକ ଶବ୍ଦ ହେଉଛି 'ଏକାଦଶୀ' ।",
      "ଭିନ୍ନ ଶବ୍ଦ: 'ଏକଦର୍ଶିନୀ' ଅଲଗା ଅର୍ଥ ବହନ କରେ ।",
      "ଅଶୁଦ୍ଧ ବନାନ: 'ଏକାଦଶୀୟା' ଅଶୁଦ୍ଧ ରୂପ ଅଟେ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-odia-12",
    "subject": "Odia Language",
    "topic": "କାରକ ଓ ବିଭକ୍ତି",
    "question": "‘ନମଃ’ ଶବ୍ଦ ଯୋଗେ କେଉଁ ବିଭକ୍ତି ହୁଏ?",
    "options": [
      "ଷଷ୍ଠୀ",
      "ଦ୍ୱିତୀୟା",
      "ଚତୁର୍ଥୀ",
      "ତୃତୀୟା"
    ],
    "correctAnswer": 2,
    "explanation": "ଉପପଦ ବିଭକ୍ତି ସୂତ୍ର ('ନମଃ ସ୍ୱସ୍ତି ସ୍ୱାହା ସ୍ୱଧା ଅଲଂ ବଷଟ୍ ଯୋଗାଚ୍ଚ' — 'ନମଃ' ଶବ୍ଦ ଯୋଗେ ଚତୁର୍ଥୀ) ଅନୁସାରେ 'ନମଃ' ଯୋଗରେ ଚତୁର୍ଥୀ ବିଭକ୍ତି ହୁଏ ।",
    "optionExplanations": [
      "ବିଭକ୍ତି ଅସଙ୍ଗତି: ସମ୍ବନ୍ଧ ପଦରେ ଷଷ୍ଠୀ ବିଭକ୍ତି ହୁଏ ।",
      "ବିଭକ୍ତି ଅସଙ୍ଗତି: 'ଧିକ୍' ଶବ୍ଦ ଯୋଗେ ଦ୍ୱିତୀୟା ହୁଏ, 'ନମଃ' ଯୋଗେ ଚତୁର୍ଥୀ ହୁଏ ।",
      "ସଠିକ୍ ଉତ୍ତର: 'ନମଃ' ଶବ୍ଦ ଯୋଗେ ସର୍ବଦା ଚତୁର୍ଥୀ ବିଭକ୍ତି ହୋଇଥାଏ ।",
      "ବିଭକ୍ତି ଅସଙ୍ଗତି: 'ସହ', 'ସମ' ଶବ୍ଦ ଯୋଗେ ତୃତୀୟା ବିଭକ୍ତି ହୁଏ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-odia-13",
    "subject": "Odia Language",
    "topic": "ବିଶେଷଣ ପଦ",
    "question": "ସମୁଦ୍ର ଘୁଘୁ ଗର୍ଜୁଛି । ରେଖାଙ୍କିତ ପଦଟି କି ପ୍ରକାର ବିଶେଷଣ?",
    "options": [
      "କ୍ରିୟାବିଶେଷଣ",
      "ସଂଖ୍ୟାବାଚକ",
      "ଗୁଣବାଚକ",
      "ଅବସ୍ଥାବାଚକ"
    ],
    "correctAnswer": 0,
    "explanation": "'ଗର୍ଜୁଛି' କ୍ରିୟାର ରୀତି ବା ଧ୍ୱନି ('ଘୁଘୁ')କୁ ବିଶେଷିତ କରୁଥିବାରୁ 'ଘୁଘୁ' ହେଉଛି 'କ୍ରିୟାବିଶେଷଣ' ।",
    "optionExplanations": [
      "ସଠିକ୍ ଉତ୍ତର: 'ଗର୍ଜୁଛି' କ୍ରିୟାକୁ ବିଶେଷିତ କରୁଥିବାରୁ 'ଘୁଘୁ' କ୍ରିୟାବିଶେଷଣ ଅଟେ ।",
      "ବିଶେଷଣ ଭେଦ: ସଂଖ୍ୟା ସୂଚାଉଥିଲେ ସଂଖ୍ୟାବାଚକ ବିଶେଷଣ ହୁଏ ।",
      "ବିଶେଷଣ ଭେଦ: ବିଶେଷ୍ୟର ଗୁଣ ବୁଝାଇଲେ ଗୁଣବାଚକ ବିଶେଷଣ ହୁଏ ।",
      "ବିଶେଷଣ ଭେଦ: ବିଶେଷ୍ୟର ଅବସ୍ଥା ବୁଝାଇଲେ ଅବସ୍ଥାବାଚକ ବିଶେଷଣ ହୁଏ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-odia-14",
    "subject": "Odia Language",
    "topic": "କାରକ ଓ ବିଭକ୍ତି",
    "question": "ମୋ ବହିଟି ମୋତେ ଦିଅ । ରେଖାଙ୍କିତ ପଦଟି କେଉଁ କାରକ?",
    "options": [
      "ଅପାଦାନ",
      "କର୍ତ୍ତା",
      "ସମ୍ପ୍ରଦାନ",
      "କର୍ମ"
    ],
    "correctAnswer": 2,
    "explanation": "'ମୋତେ ଦିଅ' — ଦେବା ଅର୍ଥରେ (ସରକାରୀ ଉତ୍ତର କୁଞ୍ଜିକା ଅନୁଯାୟୀ ବିକଳ୍ପ C 'ସମ୍ପ୍ରଦାନ' କାରକ) ଚିହ୍ନିତ ହୋଇଛି ।",
    "optionExplanations": [
      "କାରକ ଭେଦ: ବିଚ୍ଛେଦ ବା ପୃଥକ୍ ହେବା ଅର୍ଥରେ ଅପାଦାନ କାରକ ହୁଏ ।",
      "କାରକ ଭେଦ: କ୍ରିୟା ସମ୍ପାଦନକାରୀ କର୍ତ୍ତା କାରକ ହୁଏ ।",
      "ସଠିକ୍ ଉତ୍ତର: ସରକାରୀ ଉତ୍ତର କୁଞ୍ଜିକା ଅନୁଯାୟୀ 'ମୋତେ' ପଦଟି ସମ୍ପ୍ରଦାନ କାରକ ରୂପେ ଚିହ୍ନିତ ।",
      "ସୂକ୍ଷ୍ମ ଭେଦ: ଯଦିଓ ଫେରାଇ ନେବା ଅର୍ଥରେ କର୍ମ କାରକ ହୋଇଥାଏ, କିନ୍ତୁ OSSC ସରକାରୀ ଉତ୍ତର ସୂଚୀରେ 'ସମ୍ପ୍ରଦାନ' (C) ଦିଆଯାଇଛି ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-odia-15",
    "subject": "Odia Language",
    "topic": "ଅନୁଚ୍ଛେଦ (Comprehension)",
    "passage": "ଓଡ଼ିଆ ଭାଷାରେ ବିଶେଷ୍ୟ, ସର୍ବନାମ ଓ ବିଶେଷଣ ପଦର ଲିଙ୍ଗ ବିଚାର କରାଯାଏ । ବିଶେଷ୍ୟ ପଦର ଅର୍ଥକୁ ନେଇ ତାହା ଚାରୋଟି ଶ୍ରେଣୀର ଲିଙ୍ଗ ମଧ୍ୟରୁ କେଉଁ ଶ୍ରେଣୀୟ ସ୍ଥିର କରାଯାଏ, ଅର୍ଥାତ ପଦର ପ୍ରକୃତି ଗତ ଲିଙ୍ଗକୁ ଅନୁସରଣ କରି ଲିଙ୍ଗ ନିର୍ଣ୍ଣୟ କରାଯାଇଥାଏ । ଏହି ଲିଙ୍ଗଭେଦ ଦ୍ୱାରା ବାକ୍ୟରେ ଥିବା ଅନ୍ୟପଦମାନଙ୍କର ଯଥା – ସର୍ବନାମ, କ୍ରିୟା ପ୍ରଭୃତିରେ କୌଣସି ପରିବର୍ତ୍ତନ ଘଟେ ନାହିଁ । ଓଡ଼ିଆ ଭାଷାରେ ବଡ଼, ସାନ, ଛୋଟ ପ୍ରଭୃତି କେତେକ ବିଶେଷଣ ପଦ ବିଶେଷ୍ୟ ପଦ ପୂର୍ବରୁ ବ୍ୟବହୃତ ହୁଏ । ସେହି ପଦଗୁଡ଼ିକ ଆକାରରେ ପରିବର୍ତ୍ତିତ ନହେଲେ ପୁଂଲିଙ୍ଗ, ସ୍ତ୍ରୀଲିଙ୍ଗ ଓ କ୍ଲୀବଲିଙ୍ଗରେ ବିଶେଷଣ ରୂପ ବ୍ୟବହୃତ ହୁଅନ୍ତି । ସର୍ବନାମ ପଦ ବିଶେଷ୍ୟ ପଦ ପରିବର୍ତ୍ତେ ବ୍ୟବହୃତ ହେଉଥିବାରୁ ତାହା ବିଶେଷ୍ୟର ଲିଙ୍ଗ ଗ୍ରହଣ କରେ ।",
    "question": "ଲିଙ୍ଗ ଭେଦ ଦ୍ୱାରା ବାକ୍ୟରେ ଥିବା କେଉଁ ପଦର ପରିବର୍ତ୍ତନ ଘଟେନାହିଁ ?",
    "options": [
      "କ୍ରିୟା",
      "ଅବ୍ୟୟ",
      "ବିଶେଷଣ",
      "ବିଶେଷ୍ୟ"
    ],
    "correctAnswer": 0,
    "explanation": "ଅନୁଚ୍ଛେଦରେ ସ୍ପଷ୍ଟ ଲେଖାଯାଇଛି: 'ଏହି ଲିଙ୍ଗଭେଦ ଦ୍ୱାରା ବାକ୍ୟରେ ଥିବା ଅନ୍ୟପଦମାନଙ୍କର ଯଥା – ସର୍ବନାମ, କ୍ରିୟା ପ୍ରଭୃତିରେ କୌଣସି ପରିବର୍ତ୍ତନ ଘଟେ ନାହିଁ ।'",
    "optionExplanations": [
      "ସଠିକ୍ ଉତ୍ତର: ଓଡ଼ିଆ ଭାଷାରେ ଲିଙ୍ଗଭେଦ ଦ୍ୱାରା 'କ୍ରିୟା' ପଦରେ କୌଣସି ପରିବର୍ତ୍ତନ ଘଟେ ନାହିଁ ।",
      "ତଥ୍ୟ ଅସଙ୍ଗତି: ଅନୁଚ୍ଛେଦରେ ନିର୍ଦ୍ଦିଷ୍ଟ ଭାବରେ 'ସର୍ବନାମ, କ୍ରିୟା' ଉଲ୍ଲେଖ ଅଛି ।",
      "ତଥ୍ୟ ଅସଙ୍ଗତି: ବିଶେଷଣ ପଦର ଲିଙ୍ଗ ବିଚାର କରାଯାଏ ବୋଲି ପ୍ରଥମ ବାକ୍ୟରେ କୁହାଯାଇଛି ।",
      "ତଥ୍ୟ ଅସଙ୍ଗତି: ବିଶେଷ୍ୟ ପଦର ଲିଙ୍ଗ ବିଚାର କରାଯାଏ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-odia-16",
    "subject": "Odia Language",
    "topic": "ଅନୁଚ୍ଛେଦ (Comprehension)",
    "passage": "ଓଡ଼ିଆ ଭାଷାରେ ବିଶେଷ୍ୟ, ସର୍ବନାମ ଓ ବିଶେଷଣ ପଦର ଲିଙ୍ଗ ବିଚାର କରାଯାଏ । ବିଶେଷ୍ୟ ପଦର ଅର୍ଥକୁ ନେଇ ତାହା ଚାରୋଟି ଶ୍ରେଣୀର ଲିଙ୍ଗ ମଧ୍ୟରୁ କେଉଁ ଶ୍ରେଣୀୟ ସ୍ଥିର କରାଯାଏ, ଅର୍ଥାତ ପଦର ପ୍ରକୃତି ଗତ ଲିଙ୍ଗକୁ ଅନୁସରଣ କରି ଲିଙ୍ଗ ନିର୍ଣ୍ଣୟ କରାଯାଇଥାଏ । ଏହି ଲିଙ୍ଗଭେଦ ଦ୍ୱାରା ବାକ୍ୟରେ ଥିବା ଅନ୍ୟପଦମାନଙ୍କର ଯଥା – ସର୍ବନାମ, କ୍ରିୟା ପ୍ରଭୃତିରେ କୌଣସି ପରିବର୍ତ୍ତନ ଘଟେ ନାହିଁ । ଓଡ଼ିଆ ଭାଷାରେ ବଡ଼, ସାନ, ଛୋଟ ପ୍ରଭୃତି କେତେକ ବିଶେଷଣ ପଦ ବିଶେଷ୍ୟ ପଦ ପୂର୍ବରୁ ବ୍ୟବହୃତ ହୁଏ । ସେହି ପଦଗୁଡ଼ିକ ଆକାରରେ ପରିବର୍ତ୍ତିତ ନହେଲେ ପୁଂଲିଙ୍ଗ, ସ୍ତ୍ରୀଲିଙ୍ଗ ଓ କ୍ଲୀବଲିଙ୍ଗରେ ବିଶେଷଣ ରୂପ ବ୍ୟବହୃତ ହୁଅନ୍ତି । ସର୍ବନାମ ପଦ ବିଶେଷ୍ୟ ପଦ ପରିବର୍ତ୍ତେ ବ୍ୟବହୃତ ହେଉଥିବାରୁ ତାହା ବିଶେଷ୍ୟର ଲିଙ୍ଗ ଗ୍ରହଣ କରେ ।",
    "question": "କେଉଁ ପଦର ଅର୍ଥକୁ ନେଇ ତାହା ଚାରୋଟି ଶ୍ରେଣୀର ଲିଙ୍ଗ ମଧ୍ୟରୁ କେଉଁ ଶ୍ରେଣୀୟ ସ୍ଥିର କରାଯାଏ?",
    "options": [
      "ବିଶେଷ୍ୟ",
      "ସର୍ବନାମ",
      "ଅବ୍ୟୟ",
      "ବିଶେଷଣ"
    ],
    "correctAnswer": 0,
    "explanation": "ଅନୁଚ୍ଛେଦର ଦ୍ୱିତୀୟ ବାକ୍ୟରେ ଲେଖାଯାଇଛି: 'ବିଶେଷ୍ୟ ପଦର ଅର୍ଥକୁ ନେଇ ତାହା ଚାରୋଟି ଶ୍ରେଣୀର ଲିଙ୍ଗ ମଧ୍ୟରୁ କେଉଁ ଶ୍ରେଣୀୟ ସ୍ଥିର କରାଯାଏ...'",
    "optionExplanations": [
      "ସଠିକ୍ ଉତ୍ତର: 'ବିଶେଷ୍ୟ' ପଦର ଅର୍ଥକୁ ନେଇ ତାହାର ଲିଙ୍ଗ ଶ୍ରେଣୀ ସ୍ଥିର କରାଯାଏ ।",
      "ତଥ୍ୟ ଅସଙ୍ଗତି: ସର୍ବନାମ ପଦ ବିଶେଷ୍ୟର ଲିଙ୍ଗ ଗ୍ରହଣ କରେ ।",
      "ତଥ୍ୟ ଅସଙ୍ଗତି: ଅବ୍ୟୟ ପଦର ଲିଙ୍ଗ ପରିବର୍ତ୍ତନ ହୁଏ ନାହିଁ ।",
      "ତଥ୍ୟ ଅସଙ୍ଗତି: ବିଶେଷ୍ୟ ପଦର ଅର୍ଥକୁ ନେଇ ଲିଙ୍ଗ ସ୍ଥିର ହୁଏ, ବିଶେଷଣର ନୁହେଁ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-odia-17",
    "subject": "Odia Language",
    "topic": "ଅନୁଚ୍ଛେଦ (Comprehension)",
    "passage": "ଓଡ଼ିଆ ଭାଷାରେ ବିଶେଷ୍ୟ, ସର୍ବନାମ ଓ ବିଶେଷଣ ପଦର ଲିଙ୍ଗ ବିଚାର କରାଯାଏ । ବିଶେଷ୍ୟ ପଦର ଅର୍ଥକୁ ନେଇ ତାହା ଚାରୋଟି ଶ୍ରେଣୀର ଲିଙ୍ଗ ମଧ୍ୟରୁ କେଉଁ ଶ୍ରେଣୀୟ ସ୍ଥିର କରାଯାଏ, ଅର୍ଥାତ ପଦର ପ୍ରକୃତି ଗତ ଲିଙ୍ଗକୁ ଅନୁସରଣ କରି ଲିଙ୍ଗ ନିର୍ଣ୍ଣୟ କରାଯାଇଥାଏ । ଏହି ଲିଙ୍ଗଭେଦ ଦ୍ୱାରା ବାକ୍ୟରେ ଥିବା ଅନ୍ୟପଦମାନଙ୍କର ଯଥା – ସର୍ବନାମ, କ୍ରିୟା ପ୍ରଭୃତିରେ କୌଣସି ପରିବର୍ତ୍ତନ ଘଟେ ନାହିଁ । ଓଡ଼ିଆ ଭାଷାରେ ବଡ଼, ସାନ, ଛୋଟ ପ୍ରଭୃତି କେତେକ ବିଶେଷଣ ପଦ ବିଶେଷ୍ୟ ପଦ ପୂର୍ବରୁ ବ୍ୟବହୃତ ହୁଏ । ସେହି ପଦଗୁଡ଼ିକ ଆକାରରେ ପରିବର୍ତ୍ତିତ ନହେଲେ ପୁଂଲିଙ୍ଗ, ସ୍ତ୍ରୀଲିଙ୍ଗ ଓ କ୍ଲୀବଲିଙ୍ଗରେ ବିଶେଷଣ ରୂପ ବ୍ୟବହୃତ ହୁଅନ୍ତି । ସର୍ବନାମ ପଦ ବିଶେଷ୍ୟ ପଦ ପରିବର୍ତ୍ତେ ବ୍ୟବହୃତ ହେଉଥିବାରୁ ତାହା ବିଶେଷ୍ୟର ଲିଙ୍ଗ ଗ୍ରହଣ କରେ ।",
    "question": "କେଉଁ ପଦ ବିଶେଷ୍ୟ ପଦ ପରିବର୍ତ୍ତେ ବ୍ୟବହୃତ ହେଉଥିବାରୁ ତାହା ବିଶେଷ୍ୟର ଲିଙ୍ଗ ଗ୍ରହଣ କରେ ?",
    "options": [
      "କ୍ରିୟା",
      "ଅବ୍ୟୟ",
      "ବିଶେଷଣ",
      "ସର୍ବନାମ"
    ],
    "correctAnswer": 3,
    "explanation": "ଅନୁଚ୍ଛେଦର ଶେଷ ବାକ୍ୟରେ ଲେଖାଯାଇଛି: 'ସର୍ବନାମ ପଦ ବିଶେଷ୍ୟ ପଦ ପରିବର୍ତ୍ତେ ବ୍ୟବହୃତ ହେଉଥିବାରୁ ତାହା ବିଶେଷ୍ୟର ଲିଙ୍ଗ ଗ୍ରହଣ କରେ ।'",
    "optionExplanations": [
      "ତଥ୍ୟ ଅସଙ୍ଗତି: କ୍ରିୟା ପଦ ବିଶେଷ୍ୟ ପରିବର୍ତ୍ତେ ବ୍ୟବହୃତ ହୁଏ ନାହିଁ ।",
      "ତଥ୍ୟ ଅସଙ୍ଗତି: ଅବ୍ୟୟ ପଦ ବିଶେଷ୍ୟର ଲିଙ୍ଗ ଗ୍ରହଣ କରେ ନାହିଁ ।",
      "ତଥ୍ୟ ଅସଙ୍ଗତି: ବିଶେଷଣ ପଦ ବିଶେଷ୍ୟକୁ ବିଶେଷିତ କରେ, ତା' ପରିବର୍ତ୍ତେ ବସେ ନାହିଁ ।",
      "ସଠିକ୍ ଉତ୍ତର: 'ସର୍ବନାମ' ପଦ ବିଶେଷ୍ୟ ପରିବର୍ତ୍ତେ ବ୍ୟବହୃତ ହୋଇ ତାହାର ଲିଙ୍ଗ ଗ୍ରହଣ କରେ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-odia-18",
    "subject": "Odia Language",
    "topic": "ଅନୁଚ୍ଛେଦ (Comprehension)",
    "passage": "ଓଡ଼ିଆ ଭାଷାରେ ବିଶେଷ୍ୟ, ସର୍ବନାମ ଓ ବିଶେଷଣ ପଦର ଲିଙ୍ଗ ବିଚାର କରାଯାଏ । ବିଶେଷ୍ୟ ପଦର ଅର୍ଥକୁ ନେଇ ତାହା ଚାରୋଟି ଶ୍ରେଣୀର ଲିଙ୍ଗ ମଧ୍ୟରୁ କେଉଁ ଶ୍ରେଣୀୟ ସ୍ଥିର କରାଯାଏ, ଅର୍ଥାତ ପଦର ପ୍ରକୃତି ଗତ ଲିଙ୍ଗକୁ ଅନୁସରଣ କରି ଲିଙ୍ଗ ନିର୍ଣ୍ଣୟ କରାଯାଇଥାଏ । ଏହି ଲିଙ୍ଗଭେଦ ଦ୍ୱାରା ବାକ୍ୟରେ ଥିବା ଅନ୍ୟପଦମାନଙ୍କର ଯଥା – ସର୍ବନାମ, କ୍ରିୟା ପ୍ରଭୃତିରେ କୌଣସି ପରିବର୍ତ୍ତନ ଘଟେ ନାହିଁ । ଓଡ଼ିଆ ଭାଷାରେ ବଡ଼, ସାନ, ଛୋଟ ପ୍ରଭୃତି କେତେକ ବିଶେଷଣ ପଦ ବିଶେଷ୍ୟ ପଦ ପୂର୍ବରୁ ବ୍ୟବହୃତ ହୁଏ । ସେହି ପଦଗୁଡ଼ିକ ଆକାରରେ ପରିବର୍ତ୍ତିତ ନହେଲେ ପୁଂଲିଙ୍ଗ, ସ୍ତ୍ରୀଲିଙ୍ଗ ଓ କ୍ଲୀବଲିଙ୍ଗରେ ବିଶେଷଣ ରୂପ ବ୍ୟବହୃତ ହୁଅନ୍ତି । ସର୍ବନାମ ପଦ ବିଶେଷ୍ୟ ପଦ ପରିବର୍ତ୍ତେ ବ୍ୟବହୃତ ହେଉଥିବାରୁ ତାହା ବିଶେଷ୍ୟର ଲିଙ୍ଗ ଗ୍ରହଣ କରେ ।",
    "question": "ଓଡ଼ିଆ ଭାଷାରେ ବଡ଼, ସାନ, ଛୋଟ ପ୍ରଭୃତି କେତେକ ବିଶେଷଣ ପଦ ବିଶେଷ୍ୟ ପଦର କେଉଁଠି ବ୍ୟବହୃତ ହୁଏ ?",
    "options": [
      "ପରେ",
      "ପୂର୍ବରୁ",
      "ମଧ୍ୟରେ",
      "ଶେଷରେ"
    ],
    "correctAnswer": 1,
    "explanation": "ଅନୁଚ୍ଛେଦରେ ଲେଖାଯାଇଛି: 'ଓଡ଼ିଆ ଭାଷାରେ ବଡ଼, ସାନ, ଛୋଟ ପ୍ରଭୃତି କେତେକ ବିଶେଷଣ ପଦ ବିଶେଷ୍ୟ ପଦ ପୂର୍ବରୁ ବ୍ୟବହୃତ ହୁଏ ।'",
    "optionExplanations": [
      "ବିପରୀତ ତଥ୍ୟ: ବିଶେଷ୍ୟ ପଦ ପରେ ନୁହେଁ, ପୂର୍ବରୁ ବ୍ୟବହୃତ ହୁଏ ।",
      "ସଠିକ୍ ଉତ୍ତର: ବଡ଼, ସାନ, ଛୋଟ ପ୍ରଭୃତି ବିଶେଷଣ ପଦ ବିଶେଷ୍ୟ ପଦ 'ପୂର୍ବରୁ' ବ୍ୟବହୃତ ହୁଏ ।",
      "ତଥ୍ୟ ଅସଙ୍ଗତି: 'ମଧ୍ୟରେ' ଅନୁଚ୍ଛେଦରେ ନାହିଁ ।",
      "ତଥ୍ୟ ଅସଙ୍ଗତି: 'ଶେଷରେ' ଅନୁଚ୍ଛେଦରେ ନାହିଁ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-odia-19",
    "subject": "Odia Language",
    "topic": "ଅନୁଚ୍ଛେଦ (Comprehension)",
    "passage": "ଓଡ଼ିଆ ଭାଷାରେ ବିଶେଷ୍ୟ, ସର୍ବନାମ ଓ ବିଶେଷଣ ପଦର ଲିଙ୍ଗ ବିଚାର କରାଯାଏ । ବିଶେଷ୍ୟ ପଦର ଅର୍ଥକୁ ନେଇ ତାହା ଚାରୋଟି ଶ୍ରେଣୀର ଲିଙ୍ଗ ମଧ୍ୟରୁ କେଉଁ ଶ୍ରେଣୀୟ ସ୍ଥିର କରାଯାଏ, ଅର୍ଥାତ ପଦର ପ୍ରକୃତି ଗତ ଲିଙ୍ଗକୁ ଅନୁସରଣ କରି ଲିଙ୍ଗ ନିର୍ଣ୍ଣୟ କରାଯାଇଥାଏ । ଏହି ଲିଙ୍ଗଭେଦ ଦ୍ୱାରା ବାକ୍ୟରେ ଥିବା ଅନ୍ୟପଦମାନଙ୍କର ଯଥା – ସର୍ବନାମ, କ୍ରିୟା ପ୍ରଭୃତିରେ କୌଣସି ପରିବର୍ତ୍ତନ ଘଟେ ନାହିଁ । ଓଡ଼ିଆ ଭାଷାରେ ବଡ଼, ସାନ, ଛୋଟ ପ୍ରଭୃତି କେତେକ ବିଶେଷଣ ପଦ ବିଶେଷ୍ୟ ପଦ ପୂର୍ବରୁ ବ୍ୟବହୃତ ହୁଏ । ସେହି ପଦଗୁଡ଼ିକ ଆକାରରେ ପରିବର୍ତ୍ତିତ ନହେଲେ ପୁଂଲିଙ୍ଗ, ସ୍ତ୍ରୀଲିଙ୍ଗ ଓ କ୍ଲୀବଲିଙ୍ଗରେ ବିଶେଷଣ ରୂପ ବ୍ୟବହୃତ ହୁଅନ୍ତି । ସର୍ବନାମ ପଦ ବିଶେଷ୍ୟ ପଦ ପରିବର୍ତ୍ତେ ବ୍ୟବହୃତ ହେଉଥିବାରୁ ତାହା ବିଶେଷ୍ୟର ଲିଙ୍ଗ ଗ୍ରହଣ କରେ ।",
    "question": "ଲିଙ୍ଗ କେତେ ପ୍ରକାର ?",
    "options": [
      "ଦୁଇ",
      "ସାତ",
      "ତିନି",
      "ଚାରି"
    ],
    "correctAnswer": 3,
    "explanation": "ଅନୁଚ୍ଛେଦର ଦ୍ୱିତୀୟ ବାକ୍ୟରେ ଲେଖାଯାଇଛି: 'ବିଶେଷ୍ୟ ପଦର ଅର୍ଥକୁ ନେଇ ତାହା ଚାରୋଟି ଶ୍ରେଣୀର ଲିଙ୍ଗ ମଧ୍ୟରୁ କେଉଁ ଶ୍ରେଣୀୟ ସ୍ଥିର କରାଯାଏ...' (ପୁଂଲିଙ୍ଗ, ସ୍ତ୍ରୀଲିଙ୍ଗ, କ୍ଲୀବଲିଙ୍ଗ ଓ ଉଭୟଲିଙ୍ଗ — ଚାରି ପ୍ରକାର) ।",
    "optionExplanations": [
      "ତଥ୍ୟ ଅସଙ୍ଗତି: ଅନୁଚ୍ଛେଦରେ ଚାରୋଟି ଶ୍ରେଣୀର ଲିଙ୍ଗ ବିଷୟରେ ଉଲ୍ଲେଖ ଅଛି ।",
      "ତଥ୍ୟ ଅସଙ୍ଗତି: ସାତ ପ୍ରକାର ନୁହେଁ ।",
      "ତଥ୍ୟ ଅସଙ୍ଗତି: ଅନୁଚ୍ଛେଦରେ ସ୍ପଷ୍ଟ ଭାବରେ 'ଚାରୋଟି ଶ୍ରେଣୀର ଲିଙ୍ଗ' ଲେଖାଯାଇଛି ।",
      "ସଠିକ୍ ଉତ୍ତର: ଓଡ଼ିଆ ବ୍ୟାକରଣ ଓ ଅନୁଚ୍ଛେଦ ଅନୁଯାୟୀ ଲିଙ୍ଗ 'ଚାରି' ପ୍ରକାର ଅଟେ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-odia-20",
    "subject": "Odia Language",
    "topic": "ବିଶେଷଣ ପଦ",
    "question": "କ୍ରିୟାପଦରୁ ଗଠିତ ବିଶେଷଣ ପଦଟିଏ ବିଶେଷ୍ୟାଦି ପଦକୁ ବିଶେଷିତ କଲେ ତାକୁ କି ବିଶେଷଣ କୁହାଯାଏ?",
    "options": [
      "ସାର୍ବନାମିକ ବିଶେଷଣ",
      "କ୍ରିୟା ବିଶେଷଣ",
      "କ୍ରିୟାଜ ବିଶେଷଣ",
      "ଗୁଣବାଚକ ବିଶେଷ୍ୟ"
    ],
    "correctAnswer": 2,
    "explanation": "ଧାତୁ ବା କ୍ରିୟାପଦରୁ ନିଷ୍ପନ୍ନ ବିଶେଷଣ ପଦ (ଯଥା: ଉଡ଼ନ୍ତା ଚଢ଼େଇ, ଚଳନ୍ତା ଗାଡ଼ି, ପଢ଼ୁଆ ପିଲା) ବିଶେଷ୍ୟ ପଦକୁ ବିଶେଷିତ କଲେ ତାହାକୁ 'କ୍ରିୟାଜ ବିଶେଷଣ' କୁହାଯାଏ ।",
    "optionExplanations": [
      "ବିଶେଷଣ ଭେଦ: ସର୍ବନାମ ପଦ ବିଶେଷଣ ରୂପେ ବ୍ୟବହୃତ ହେଲେ ସାର୍ବନାମିକ ବିଶେଷଣ ହୁଏ ।",
      "ବିଶେଷଣ ଭେଦ: ଯେଉଁ ପଦ କ୍ରିୟାକୁ ବିଶେଷିତ କରେ ତାହା କ୍ରିୟା ବିଶେଷଣ, କିନ୍ତୁ କ୍ରିୟାରୁ ଜାତ ହୋଇ ବିଶେଷ୍ୟକୁ ବିଶେଷିତ କଲେ କ୍ରିୟାଜ ବିଶେଷଣ ହୁଏ ।",
      "ସଠିକ୍ ଉତ୍ତର: କ୍ରିୟାପଦରୁ ଗଠିତ ହୋଇ ବିଶେଷ୍ୟକୁ ବିଶେଷିତ କରୁଥିବା ପଦକୁ 'କ୍ରିୟାଜ ବିଶେଷଣ' କୁହାଯାଏ ।",
      "ପଦ ଭେଦ: 'ଗୁଣବାଚକ ବିଶେଷ୍ୟ' ବିଶେଷ୍ୟର ଏକ ଭେଦ ଅଟେ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-eng-01",
    "subject": "English",
    "topic": "Active & Passive Voice",
    "question": "Find the correct active/ passive voice for the given sentence in passive/ active voice from the given alternatives. They are using students like machines.",
    "options": [
      "Students have used by them like machines.",
      "Students are used by them like machines.",
      "Students are being used by them like machines.",
      "Students are using machines."
    ],
    "correctAnswer": 2,
    "explanation": "Present Continuous active ('are using') converts to Present Continuous passive 'am/is/are + being + V3' ('Students are being used by them like machines.').",
    "optionExplanations": [
      "Tense & Voice Error: 'have used by them' is Present Perfect active without 'been', making it ungrammatical.",
      "Aspect Mismatch: 'are used' is Simple Present passive, dropping the continuous 'being'.",
      "Correct: Present Continuous passive 'Students are being used by them like machines.' preserves continuous aspect and passive structure.",
      "Meaning Reversal: Changes the sentence into active voice with 'Students' as the subject using machines."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-eng-02",
    "subject": "English",
    "topic": "Conjunctions & Connectors",
    "question": "She skipped her breakfast ________ she fainted in the classroom.",
    "options": [
      "besides",
      "because",
      "meanwhile",
      "and so"
    ],
    "correctAnswer": 3,
    "explanation": "Skipping breakfast caused her to faint afterwards, so the resultative connector 'and so' ('therefore') links the cause to the effect.",
    "optionExplanations": [
      "Meaning Mismatch: 'besides' means 'in addition to', not cause-and-effect.",
      "Causality Reversal: 'because' introduces the CAUSE, whereas 'she fainted in the classroom' is the RESULT of skipping breakfast.",
      "Meaning Mismatch: 'meanwhile' means 'at the same time', not a causal consequence.",
      "Correct: 'and so' properly introduces the result ('she fainted') following the cause ('She skipped her breakfast')."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-eng-03",
    "subject": "English",
    "topic": "Determiners & Subject-Verb Agreement",
    "question": "________ student is so unique with different skills in this class.",
    "options": [
      "a few",
      "All",
      "Some",
      "Each"
    ],
    "correctAnswer": 3,
    "explanation": "Singular countable noun 'student' and singular verb 'is' require the singular distributive determiner 'Each'.",
    "optionExplanations": [
      "Number Error: 'a few' modifies plural countable nouns ('a few students'), never singular 'student'.",
      "Number Error: 'All' modifies plural countable nouns ('All students are...'), clashing with singular 'student is'.",
      "Number Error: 'Some' requires plural 'students are' when counting multiple students in a class.",
      "Correct: Distributive determiner 'Each' modifies singular 'student' and agrees with singular 'is'."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-eng-04",
    "subject": "English",
    "topic": "Subject-Verb Agreement",
    "question": "Fill in the blank with appropriate verb in agreement with its subject. The players as well as their coacher ________ good at their training.",
    "options": [
      "are",
      "have",
      "has",
      "is"
    ],
    "correctAnswer": 0,
    "explanation": "When two subjects are connected by 'as well as', the verb agrees with the first subject ('The players', plural), requiring plural copula 'are' before the adjective 'good'.",
    "optionExplanations": [
      "Correct: Plural linking verb 'are' agrees with the plural primary subject 'The players'.",
      "Verb Mismatch: Possessive auxiliary 'have' cannot link 'The players' to the predicate adjective 'good'.",
      "Verb & Number Error: Singular auxiliary 'has' neither agrees with plural 'players' nor links to adjective 'good'.",
      "Agreement Error: Singular 'is' disagrees with the plural primary subject 'The players'."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-eng-05",
    "subject": "English",
    "topic": "Verbs & Tenses",
    "question": "Last night, she ________ on the floor with her eyes closed in despair.",
    "options": [
      "laid",
      "is lying",
      "had laid",
      "lay"
    ],
    "correctAnswer": 3,
    "explanation": "The intransitive verb 'lie' (recline/rest horizontally) has the Simple Past form 'lay' ('Last night, she lay on the floor'), whereas 'laid' is the past tense of transitive 'lay' (put/place an object).",
    "optionExplanations": [
      "Transitivity Error: 'laid' is the past tense of transitive 'lay' (requiring a direct object, e.g., 'laid the book down'), not intransitive reclining.",
      "Tense Mismatch: Present Continuous 'is lying' clashes with the past time marker 'Last night'.",
      "Transitivity & Tense Error: 'had laid' is the Past Perfect of transitive 'lay' and lacks a direct object.",
      "Correct: 'lay' is the Simple Past tense of the intransitive verb 'lie' (to recline), matching 'Last night'."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-eng-06",
    "subject": "English",
    "topic": "Prepositions",
    "question": "Choose the best preposition from the given alternatives for the blank in the given question. We are living ________ Chennai.",
    "options": [
      "in",
      "for",
      "from",
      "beside"
    ],
    "correctAnswer": 0,
    "explanation": "Major cities, states, and countries ('Chennai', 'Odisha', 'India') take the preposition 'in' when stating residence ('living in Chennai').",
    "optionExplanations": [
      "Correct: 'in' is used for living inside major cities such as Chennai.",
      "Preposition Mismatch: 'for' indicates duration or purpose, not geographical residence.",
      "Preposition Mismatch: 'from' denotes origin/source ('We are from Chennai'), not ongoing residence ('living in Chennai').",
      "Preposition Mismatch: 'beside' means 'next to', which is unidiomatic for residing inside a city."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-eng-07",
    "subject": "English",
    "topic": "Subject-Verb Agreement & Tenses",
    "question": "Fill in the blank with suitable tense. According to the news reports, two dozen apples ________ one hundred and fifty rupees.",
    "options": [
      "has cost",
      "costed",
      "is costing",
      "cost"
    ],
    "correctAnswer": 3,
    "explanation": "Plural countable subject 'two dozen apples' takes the plural verb 'cost' (and 'cost' has identical base/past forms 'cost', never 'costed').",
    "optionExplanations": [
      "Agreement Error: Singular auxiliary 'has' disagrees with the plural subject 'two dozen apples'.",
      "Morphology Error: 'costed' is not a valid past tense of 'cost' for price (the past tense of 'cost' is 'cost').",
      "Agreement & Stative Error: Singular 'is' disagrees with plural 'apples', and stative 'cost' is rarely used in progressive aspect.",
      "Correct: Plural verb 'cost' agrees with 'two dozen apples'."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-eng-08",
    "subject": "English",
    "topic": "Modals",
    "question": "________ you stand by me, even if the situation gets worse?",
    "options": [
      "Should",
      "will",
      "would",
      "could"
    ],
    "correctAnswer": 1,
    "explanation": "First-type real conditional ('even if the situation gets worse' [Simple Present]) pairs with the future modal 'will' in the main interrogative clause ('Will you stand by me...?').",
    "optionExplanations": [
      "Modal Mismatch: 'Should' asks about moral duty rather than a direct promise of future loyalty.",
      "Correct: 'Will' pairs with the present-tense conditional clause 'even if the situation gets worse'.",
      "Conditional Mismatch: Past modal 'would' pairs with a Second Conditional ('even if the situation got worse'), not Simple Present 'gets'.",
      "Modal Mismatch: 'could' asks about theoretical capability rather than a promise to stand by someone."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-eng-09",
    "subject": "English",
    "topic": "Active & Passive Voice",
    "question": "Find the correct active voice for the given sentence in passive voice from the given alternatives. This document has been proof-read by him.",
    "options": [
      "He had been proof-read this document.",
      "He proof-read this document.",
      "He had proof-read the document.",
      "He has proof-read this document."
    ],
    "correctAnswer": 3,
    "explanation": "Present Perfect passive ('has been proof-read by him') converts back to Present Perfect active ('He has proof-read this document.').",
    "optionExplanations": [
      "Tense & Voice Error: 'had been proof-read' retains passive morphology and shifts Present Perfect into Past Perfect.",
      "Tense Mismatch: Simple Past 'proof-read' corresponds to passive 'was proof-read', not 'has been proof-read'.",
      "Tense & Determiner Error: Shifts Present Perfect to Past Perfect ('had') and changes 'this' to 'the'.",
      "Correct: Present Perfect active 'He has proof-read this document.' accurately matches 'has been proof-read'."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-eng-10",
    "subject": "English",
    "topic": "Subject-Verb Agreement",
    "question": "Fill in the blank with suitable tense. The committee ________ taken a firm decision.",
    "options": [
      "have",
      "was",
      "is",
      "has"
    ],
    "correctAnswer": 3,
    "explanation": "Collective noun 'The committee' acting unanimously as a single unified body ('a firm decision') takes the singular Present Perfect auxiliary 'has' ('has taken').",
    "optionExplanations": [
      "Agreement Error: Plural 'have' is used only when committee members act dividedly as individuals; here 'a firm decision' shows unanimous singular action.",
      "Voice Error: 'was taken' would be passive voice, falsely implying the committee itself was taken.",
      "Auxiliary Error: 'is taken' is Simple Present passive rather than active Present Perfect ('has taken').",
      "Correct: Singular Present Perfect auxiliary 'has' agrees with the unified collective noun 'The committee'."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-eng-11",
    "subject": "English",
    "topic": "Articles",
    "question": "Choose the correct article to complete the following sentence. Our Principal placed ________ portrait of Queen Victoria in the school.",
    "options": [
      "an",
      "the",
      "a",
      "No article"
    ],
    "correctAnswer": 2,
    "explanation": "Singular countable noun 'portrait' begins with a consonant sound (/p/) and introduces an unspecified portrait, taking the indefinite article 'a'.",
    "optionExplanations": [
      "Phonetic Error: 'an' is used before vowel sounds, whereas 'portrait' starts with consonant /p/.",
      "Definiteness Error: No specific previously identified portrait is referenced, so indefinite 'a' is appropriate.",
      "Correct: Indefinite article 'a' precedes consonant-initial singular 'portrait'.",
      "Article Rule: Singular countable noun 'portrait' requires an article."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-eng-12",
    "subject": "English",
    "topic": "Articles",
    "question": "Choose the correct article to complete the following sentence. The aim of ________ launched policy is to prevent two-wheelers and four-wheelers from straying inside.",
    "options": [
      "the",
      "a",
      "an",
      "No article"
    ],
    "correctAnswer": 0,
    "explanation": "'launched policy' refers to a specific, already-introduced policy whose aim is being stated, requiring the definite article 'the'.",
    "optionExplanations": [
      "Correct: Definite article 'the' specifies the particular policy that has been launched.",
      "Definiteness Error: 'The aim of a launched policy' is unidiomatic when referring to a specific enacted policy.",
      "Phonetic & Definiteness Error: 'an' cannot precede consonant-initial 'launched' and lacks definiteness.",
      "Article Rule: Singular countable noun 'policy' requires a determiner/article."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-eng-13",
    "subject": "English",
    "topic": "Reading Comprehension",
    "passage": "Senior virologist Dr Jacob John said Omicron carries every spike protein mutation that was present in Alpha, Beta, Gamma and Delta. \"In addition, there are more mutation. Thus, immunity induced by vaccinations can be less effective as against delta. This can lead to a decline in immunity and we have to increase the immunogenicity of the vaccine to increase the level of the response against virus. It is important to give booster doses to increase the antibody level like other countries,\" he said. He added that Covaxin has a broader immune response. Covishield is expected to have a better spike protein. Doctors say that it is important to continue the same diagnostic procedure and preventive measures as more information on the nature of the virus and how it can affect an individual is emerging. \"For now, it is significant to intensify the RT-PCR testing and based on information from other countries, it is not very high but it's highly transmissible,\" said Dr Sindhura Koganti, consultant pulmonologist, Fortis Hospital. Talking about the changes in diagnosis and management protocol for those affected, experts say there might not be a major change in the protocol. \"The testing needs to be intensified. However, genomic sequencing is to be done for those testing positive and the management of the Omicron cases is likely to be the same. On the vaccination part, more data is required to test their immunogenicity against the variant,\" said public health expert Dr K Kolandaisamy. Experts say the mortality due to Omicron in other countries is not as high as delta. With Christmas and New year approaching, it's important to restrict social gatherings to prevent community spread.",
    "question": "What is RT-PCR?",
    "options": [
      "institute in Delhi",
      "test to trace virus",
      "transmissible virus",
      "immune response"
    ],
    "correctAnswer": 1,
    "explanation": "The passage mentions 'continue the same diagnostic procedure... intensify the RT-PCR testing... for those testing positive'—identifying RT-PCR as a diagnostic test to detect/trace the virus.",
    "optionExplanations": [
      "Passage Mismatch: Fortis Hospital is mentioned, whereas RT-PCR is a diagnostic viral test, not an institute.",
      "Correct: RT-PCR is the diagnostic laboratory test used to detect/trace viral infection.",
      "Concept Mismatch: Omicron is the transmissible virus variant, whereas RT-PCR is the test.",
      "Concept Mismatch: Immune response refers to antibodies/vaccines, not RT-PCR testing."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-eng-14",
    "subject": "English",
    "topic": "Reading Comprehension",
    "passage": "Senior virologist Dr Jacob John said Omicron carries every spike protein mutation that was present in Alpha, Beta, Gamma and Delta. \"In addition, there are more mutation. Thus, immunity induced by vaccinations can be less effective as against delta. This can lead to a decline in immunity and we have to increase the immunogenicity of the vaccine to increase the level of the response against virus. It is important to give booster doses to increase the antibody level like other countries,\" he said. He added that Covaxin has a broader immune response. Covishield is expected to have a better spike protein. Doctors say that it is important to continue the same diagnostic procedure and preventive measures as more information on the nature of the virus and how it can affect an individual is emerging. \"For now, it is significant to intensify the RT-PCR testing and based on information from other countries, it is not very high but it's highly transmissible,\" said Dr Sindhura Koganti, consultant pulmonologist, Fortis Hospital. Talking about the changes in diagnosis and management protocol for those affected, experts say there might not be a major change in the protocol. \"The testing needs to be intensified. However, genomic sequencing is to be done for those testing positive and the management of the Omicron cases is likely to be the same. On the vaccination part, more data is required to test their immunogenicity against the variant,\" said public health expert Dr K Kolandaisamy. Experts say the mortality due to Omicron in other countries is not as high as delta. With Christmas and New year approaching, it's important to restrict social gatherings to prevent community spread.",
    "question": "Why should the immunogenicity of the vaccine be increased?",
    "options": [
      "to increase mutants",
      "to increase blood level",
      "to increase the response level against virus",
      "to increase mortality rate"
    ],
    "correctAnswer": 2,
    "explanation": "The passage states verbatim: 'we have to increase the immunogenicity of the vaccine to increase the level of the response against virus.'",
    "optionExplanations": [
      "Passage Contradiction: Vaccines aim to counter viral variants, not increase mutants.",
      "Passage Mismatch: Increasing blood level is never mentioned.",
      "Correct: Increasing vaccine immunogenicity boosts the body's immune response level against the virus.",
      "Passage Contradiction: Vaccines reduce severe disease and mortality rather than increasing mortality."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-eng-15",
    "subject": "English",
    "topic": "Reading Comprehension",
    "passage": "Senior virologist Dr Jacob John said Omicron carries every spike protein mutation that was present in Alpha, Beta, Gamma and Delta. \"In addition, there are more mutation. Thus, immunity induced by vaccinations can be less effective as against delta. This can lead to a decline in immunity and we have to increase the immunogenicity of the vaccine to increase the level of the response against virus. It is important to give booster doses to increase the antibody level like other countries,\" he said. He added that Covaxin has a broader immune response. Covishield is expected to have a better spike protein. Doctors say that it is important to continue the same diagnostic procedure and preventive measures as more information on the nature of the virus and how it can affect an individual is emerging. \"For now, it is significant to intensify the RT-PCR testing and based on information from other countries, it is not very high but it's highly transmissible,\" said Dr Sindhura Koganti, consultant pulmonologist, Fortis Hospital. Talking about the changes in diagnosis and management protocol for those affected, experts say there might not be a major change in the protocol. \"The testing needs to be intensified. However, genomic sequencing is to be done for those testing positive and the management of the Omicron cases is likely to be the same. On the vaccination part, more data is required to test their immunogenicity against the variant,\" said public health expert Dr K Kolandaisamy. Experts say the mortality due to Omicron in other countries is not as high as delta. With Christmas and New year approaching, it's important to restrict social gatherings to prevent community spread.",
    "question": "Choose the correct meaning for the highlighted word 'immunogenicity'.",
    "options": [
      "dead cells",
      "blood level",
      "uncontrollable variance",
      "resisting capacity"
    ],
    "correctAnswer": 3,
    "explanation": "In context ('increase the immunogenicity of the vaccine to increase the level of the response against virus... increase the antibody level'), 'immunogenicity' refers to the capacity to provoke an immune/resisting response against pathogens.",
    "optionExplanations": [
      "Meaning Mismatch: Dead cells are unrelated to vaccine immunogenicity.",
      "Meaning Mismatch: Blood level does not define immunogenicity.",
      "Meaning Mismatch: Uncontrollable variance refers to viral mutations rather than immune resistance.",
      "Correct: 'Immunogenicity' denotes the capacity to generate an immune/resisting response."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-eng-16",
    "subject": "English",
    "topic": "Reading Comprehension",
    "passage": "Senior virologist Dr Jacob John said Omicron carries every spike protein mutation that was present in Alpha, Beta, Gamma and Delta. \"In addition, there are more mutation. Thus, immunity induced by vaccinations can be less effective as against delta. This can lead to a decline in immunity and we have to increase the immunogenicity of the vaccine to increase the level of the response against virus. It is important to give booster doses to increase the antibody level like other countries,\" he said. He added that Covaxin has a broader immune response. Covishield is expected to have a better spike protein. Doctors say that it is important to continue the same diagnostic procedure and preventive measures as more information on the nature of the virus and how it can affect an individual is emerging. \"For now, it is significant to intensify the RT-PCR testing and based on information from other countries, it is not very high but it's highly transmissible,\" said Dr Sindhura Koganti, consultant pulmonologist, Fortis Hospital. Talking about the changes in diagnosis and management protocol for those affected, experts say there might not be a major change in the protocol. \"The testing needs to be intensified. However, genomic sequencing is to be done for those testing positive and the management of the Omicron cases is likely to be the same. On the vaccination part, more data is required to test their immunogenicity against the variant,\" said public health expert Dr K Kolandaisamy. Experts say the mortality due to Omicron in other countries is not as high as delta. With Christmas and New year approaching, it's important to restrict social gatherings to prevent community spread.",
    "question": "Mortality due to ________ is not so high as delta.",
    "options": [
      "Immunogenicity",
      "Omicron",
      "Mutant",
      "Community spread"
    ],
    "correctAnswer": 1,
    "explanation": "The second-to-last sentence states verbatim: 'Experts say the mortality due to Omicron in other countries is not as high as delta.'",
    "optionExplanations": [
      "Passage Mismatch: Immunogenicity is a vaccine property, not a viral variant causing mortality.",
      "Correct: The passage explicitly states that mortality due to Omicron is lower than that of Delta.",
      "Too Vague: The specific variant named in comparison with Delta is Omicron.",
      "Concept Mismatch: Community spread is a mode of transmission, not the named variant."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-eng-17",
    "subject": "English",
    "topic": "Reading Comprehension",
    "passage": "Senior virologist Dr Jacob John said Omicron carries every spike protein mutation that was present in Alpha, Beta, Gamma and Delta. \"In addition, there are more mutation. Thus, immunity induced by vaccinations can be less effective as against delta. This can lead to a decline in immunity and we have to increase the immunogenicity of the vaccine to increase the level of the response against virus. It is important to give booster doses to increase the antibody level like other countries,\" he said. He added that Covaxin has a broader immune response. Covishield is expected to have a better spike protein. Doctors say that it is important to continue the same diagnostic procedure and preventive measures as more information on the nature of the virus and how it can affect an individual is emerging. \"For now, it is significant to intensify the RT-PCR testing and based on information from other countries, it is not very high but it's highly transmissible,\" said Dr Sindhura Koganti, consultant pulmonologist, Fortis Hospital. Talking about the changes in diagnosis and management protocol for those affected, experts say there might not be a major change in the protocol. \"The testing needs to be intensified. However, genomic sequencing is to be done for those testing positive and the management of the Omicron cases is likely to be the same. On the vaccination part, more data is required to test their immunogenicity against the variant,\" said public health expert Dr K Kolandaisamy. Experts say the mortality due to Omicron in other countries is not as high as delta. With Christmas and New year approaching, it's important to restrict social gatherings to prevent community spread.",
    "question": "What do Alpha to Delta carry?",
    "options": [
      "genomic sequence",
      "immunity power",
      "booster doses",
      "protein mutation"
    ],
    "correctAnswer": 3,
    "explanation": "The opening sentence explicitly states: 'Senior virologist Dr Jacob John said Omicron carries every spike protein mutation that was present in Alpha, Beta, Gamma and Delta.'",
    "optionExplanations": [
      "Passage Mismatch: Genomic sequencing is a diagnostic analysis performed on positive samples.",
      "Passage Mismatch: Immunity power belongs to hosts/vaccines, not the viral variants.",
      "Passage Mismatch: Booster doses are vaccine injections administered to people.",
      "Correct: Alpha, Beta, Gamma, and Delta carried spike protein mutations."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-eng-18",
    "subject": "English",
    "topic": "Direct & Indirect Speech",
    "question": "Convert the given direct/ indirect speech to indirect/ direct speech with the help of the given options. The manager said to the employee, \"File these papers immediately\"",
    "options": [
      "The manager ordered the employee to file those papers now.",
      "The manager ordered the employee to file those papers immediately.",
      "The manager ask the employee to file those papers immediately.",
      "The manager ordered the employee to file those papers then."
    ],
    "correctAnswer": 1,
    "explanation": "Imperative command 'said to' converts to 'ordered + object + to-infinitive', demonstrative 'these' shifts to 'those', and 'immediately' remains 'immediately'.",
    "optionExplanations": [
      "Adverb Distortion: Changes 'immediately' to 'now', which is inconsistent with past reported speech.",
      "Correct: 'The manager ordered the employee to file those papers immediately.' properly transforms the imperative and shifts 'these' to 'those'.",
      "Reporting Verb Error: 'The manager ask' uses uninflected present 'ask' instead of past 'ordered'.",
      "Adverb Alteration: Unnecessarily replaces 'immediately' with 'then'."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-eng-19",
    "subject": "English",
    "topic": "Pronouns",
    "question": "Advertisements have become a part of our lives. ________ cannot live without them, they attack us from all sides.",
    "options": [
      "Them",
      "We",
      "Our",
      "Their"
    ],
    "correctAnswer": 1,
    "explanation": "First-person plural nominative pronoun 'We' agrees with 'our lives' and 'attack us' as the subject of 'cannot live without them'.",
    "optionExplanations": [
      "Pronoun Case Error: Objective pronoun 'Them' cannot serve as the subject of 'cannot live'.",
      "Correct: Nominative first-person plural pronoun 'We' serves as the subject matching 'our' and 'us'.",
      "Pronoun Case Error: Possessive determiner 'Our' cannot act alone as the subject of 'cannot live'.",
      "Pronoun Case Error: Third-person possessive determiner 'Their' neither matches first-person 'our/us' nor acts as a subject."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-eng-20",
    "subject": "English",
    "topic": "Prepositions",
    "question": "Fill in the blanks with suitable Preposition from the given alternatives. The officials were very enthusiastic ________ the targets achieved by the employees.",
    "options": [
      "about",
      "in",
      "by",
      "at"
    ],
    "correctAnswer": 0,
    "explanation": "The adjective 'enthusiastic' collocates with 'about' ('enthusiastic about something') to express keen excitement or interest.",
    "optionExplanations": [
      "Correct: 'enthusiastic about' is the standard idiomatic adjective-preposition collocation.",
      "Preposition Mismatch: 'in' does not collocate with 'enthusiastic'.",
      "Preposition Mismatch: 'by' is used after passive participles ('impressed by'), not 'enthusiastic'.",
      "Preposition Mismatch: 'at' collocates with 'amazed/surprised at', not 'enthusiastic'."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-gk-01",
    "subject": "General Knowledge",
    "topic": "Medieval Indian History",
    "question": "Who among the following built the city of Dhillika(Delhi) in 736 A.D.?",
    "options": [
      "Pratiharas",
      "Chauhans",
      "Solankis",
      "Tomaras"
    ],
    "correctAnswer": 3,
    "explanation": "The Tomara Rajputs (specifically Anangpal Tomar I) founded the city of Dhillika (modern Delhi) in 736 CE in the Aravalli foothills (Lal Kot / Mehrauli).",
    "optionExplanations": [
      "Dynasty Mismatch: The Gurjara-Pratiharas ruled from Kannauj/Ujjain as overlords, whereas the Tomaras founded Dhillika.",
      "Dynasty Mismatch: The Chahamanas (Chauhans of Ajmer/Sambhar) captured Delhi from the Tomaras later in the 12th century.",
      "Dynasty Mismatch: The Solankis (Chalukyas of Gujarat) ruled from Anhilwara (Patan) in Gujarat.",
      "Correct: The Tomara Rajput dynasty founded the city of Dhillika (Delhi) in 736 A.D."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-gk-02",
    "subject": "General Knowledge",
    "topic": "Indian Geography & Environment",
    "question": "Where is the Periyar National Park located?",
    "options": [
      "Andhra Pradesh",
      "Tamil Nadu",
      "Telangana",
      "Kerala"
    ],
    "correctAnswer": 3,
    "explanation": "Periyar National Park and Tiger Reserve—situated in the Cardamom and Pandalam hills of the Western Ghats around Thekkady—is located in Idukki/Pathanamthitta districts of Kerala.",
    "optionExplanations": [
      "State Mismatch: Andhra Pradesh is not home to Periyar National Park.",
      "State Mismatch: While Periyar lies close to the Tamil Nadu border, the park itself is located in Kerala.",
      "State Mismatch: Telangana does not house Periyar National Park.",
      "Correct: Periyar National Park and Wildlife Sanctuary is located in Kerala."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-gk-03",
    "subject": "General Knowledge",
    "topic": "Modern Indian History",
    "question": "Who among the following introduced the policy of \"Doctrine of Lapse\" in British India?",
    "options": [
      "Lord Wellesley",
      "Lord Canning",
      "Lord Dufferin",
      "Lord Dalhousie"
    ],
    "correctAnswer": 3,
    "explanation": "Governor-General Lord Dalhousie (1848–1856) aggressively applied the 'Doctrine of Lapse', annexing princely states lacking a natural male heir such as Satara (1848), Sambalpur (1849), Jhansi (1853), and Nagpur (1854).",
    "optionExplanations": [
      "Policy Mismatch: Lord Wellesley (1798–1805) introduced the 'Subsidiary Alliance' system, not the Doctrine of Lapse.",
      "Action Mismatch: Lord Canning (1856–1862) officially abolished the Doctrine of Lapse after the Revolt of 1857.",
      "Tenure Mismatch: Lord Dufferin served as Viceroy much later (1884–1888).",
      "Correct: Lord Dalhousie formulated and enforced the Doctrine of Lapse."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-gk-04",
    "subject": "General Knowledge",
    "topic": "Odisha Current Affairs & Sports",
    "question": "In which among the following cities, the state of Odisha is going to host International Hockey Federation (FIH) Men's Hockey World Cup tournament 2023?",
    "options": [
      "Bhubaneswar and Rourkela",
      "Malkangiri and Rourkela",
      "Berhampur and Angul",
      "Cuttack and Puri"
    ],
    "correctAnswer": 0,
    "explanation": "Odisha hosted the 2023 FIH Men's Hockey World Cup (13–29 January 2023) across two venues: Kalinga Stadium in Bhubaneswar and Birsa Munda International Hockey Stadium in Rourkela.",
    "optionExplanations": [
      "Correct: Bhubaneswar (Kalinga Stadium) and Rourkela (Birsa Munda Stadium) hosted the 2023 FIH Men's Hockey World Cup.",
      "City Mismatch: Malkangiri did not host any Hockey World Cup matches.",
      "City Mismatch: Neither Berhampur nor Angul hosted the 2023 Hockey World Cup.",
      "City Mismatch: Cuttack hosted the opening ceremony celebration at Barabati Stadium, while all tournament matches were played in Bhubaneswar and Rourkela."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-gk-05",
    "subject": "General Knowledge",
    "topic": "Awards & Honours",
    "question": "In India, which of the following awards is given for outstanding work in the field of Science and Technology?",
    "options": [
      "Jeevan Rakshak Padak Award",
      "B.C.Roy Award",
      "Shanti Swarup Bhatnagar Prize",
      "Arjuna Award"
    ],
    "correctAnswer": 2,
    "explanation": "Presented annually by CSIR, the Shanti Swarup Bhatnagar Prize for Science and Technology is India's premier award for outstanding research in Science and Technology.",
    "optionExplanations": [
      "Field Mismatch: Jeevan Raksha Padak is awarded for meritorious acts of humane bravery in saving human life.",
      "Field Mismatch: The Dr. B. C. Roy Award specifically honours achievements in Medicine and public health.",
      "Correct: The Shanti Swarup Bhatnagar Prize recognizes outstanding Indian research in Science and Technology.",
      "Field Mismatch: The Arjuna Award is conferred for excellence in Sports."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-gk-06",
    "subject": "General Knowledge",
    "topic": "General Science (Physics)",
    "question": "Who among the following was awarded the Nobel prize for the discovery of neutron?",
    "options": [
      "Ernest Rutherford",
      "James Chadwick",
      "J.J.Thomson",
      "Michael Faraday"
    ],
    "correctAnswer": 1,
    "explanation": "English physicist Sir James Chadwick discovered the Neutron in 1932 and was awarded the 1935 Nobel Prize in Physics.",
    "optionExplanations": [
      "Discovery Mismatch: Ernest Rutherford won the 1908 Chemistry Nobel Prize and discovered the atomic nucleus and proton.",
      "Correct: James Chadwick won the 1935 Physics Nobel Prize for discovering the neutron.",
      "Discovery Mismatch: J. J. Thomson won the 1906 Physics Nobel Prize for discovering the electron.",
      "Discovery Mismatch: Michael Faraday lived before the Nobel Prizes were instituted (1901) and discovered electromagnetic induction."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-gk-07",
    "subject": "General Knowledge",
    "topic": "Important Days",
    "question": "Which of the following days is observed on 1st December every year?",
    "options": [
      "World AIDS Day",
      "World Environment Day",
      "International Yoga Day",
      "Nagasaki Day"
    ],
    "correctAnswer": 0,
    "explanation": "Designated by WHO in 1988, 1st December is observed worldwide every year as World AIDS Day.",
    "optionExplanations": [
      "Correct: World AIDS Day is observed globally every year on 1st December.",
      "Day Mismatch: World Environment Day is observed on 5th June.",
      "Day Mismatch: International Day of Yoga is observed on 21st June.",
      "Day Mismatch: Nagasaki Day is observed on 9th August."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-gk-08",
    "subject": "General Knowledge",
    "topic": "Indian Polity",
    "question": "In India, who is the chairman of the Inter-State Council?",
    "options": [
      "Union Home Minister",
      "Chief Ministers on Rotation Basis",
      "Prime Minister of India",
      "President Of India"
    ],
    "correctAnswer": 2,
    "explanation": "Constituted under Article 263 of the Constitution, the Inter-State Council is chaired by the Prime Minister of India (with all State/UT Chief Ministers and six Union Cabinet Ministers as members).",
    "optionExplanations": [
      "Council Distinction: The Union Home Minister chairs the Zonal Councils and the Standing Committee of the ISC, whereas the Prime Minister chairs the Inter-State Council.",
      "Role Mismatch: State Chief Ministers are members of the Inter-State Council, not its rotational chairman.",
      "Correct: The Prime Minister of India is the ex-officio Chairman of the Inter-State Council.",
      "Role Mismatch: The President establishes the Inter-State Council under Article 263, while the Prime Minister chairs it."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-gk-09",
    "subject": "General Knowledge",
    "topic": "Environment & Ecology",
    "question": "Which of the following is a Secondary pollutant?",
    "options": [
      "Ground Level Ozone",
      "Sulfur oxide",
      "Nitrogen oxide",
      "Carbon Monoxide"
    ],
    "correctAnswer": 0,
    "explanation": "Ground-level (tropospheric) Ozone (O3) is a Secondary pollutant formed in the atmosphere when primary pollutants (NOx and VOCs) react in the presence of sunlight, whereas SOx, NOx, and CO are primary pollutants emitted directly from sources.",
    "optionExplanations": [
      "Correct: Ground-level Ozone is formed secondarily via photochemical reactions between NOx and volatile organic compounds.",
      "Primary Pollutant: Sulfur oxides (SO2/SO3) are emitted directly from fossil fuel combustion and smelting.",
      "Primary Pollutant: Nitrogen oxides (NO/NO2) are emitted directly from vehicle exhaust and power plants.",
      "Primary Pollutant: Carbon Monoxide (CO) is a primary pollutant produced directly by incomplete combustion."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-gk-10",
    "subject": "General Knowledge",
    "topic": "Indian Geography",
    "question": "Which of the following ranges of Himalayas is also known as 'Himadri'?",
    "options": [
      "Greater Himalayas",
      "Middle Himalayas",
      "Purvanchal Himalayas",
      "Outer Himalayas"
    ],
    "correctAnswer": 0,
    "explanation": "The northernmost, highest, and snow-clad continuous range of the Himalayas (average elevation ~6,000 m, containing Mount Everest and Kanchenjunga) is called the Greater Himalayas or 'Himadri'.",
    "optionExplanations": [
      "Correct: The Greater (Inner) Himalayas are known as 'Himadri'.",
      "Name Mismatch: The Middle (Lesser) Himalayas are known as 'Himachal', not Himadri.",
      "Region Mismatch: The Purvanchal Hills form the eastern extension of the Himalayas along India's northeastern border.",
      "Name Mismatch: The Outer Himalayas are known as the 'Shivaliks'."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-gk-11",
    "subject": "General Knowledge",
    "topic": "Indian Polity",
    "question": "Which Constitutional functionary is known as the 'Guardian of the public purse'?",
    "options": [
      "Comptroller and Auditor General of India",
      "Attorney General of India",
      "Prime Minister of India",
      "Union Minister of Finance"
    ],
    "correctAnswer": 0,
    "explanation": "Dr. B. R. Ambedkar described the Comptroller and Auditor General (CAG) of India (Article 148) as the most important officer under the Constitution and the 'Guardian of the Public Purse'.",
    "optionExplanations": [
      "Correct: The Comptroller and Auditor General (CAG) of India audits all government expenditure and is called the 'Guardian of the Public Purse'.",
      "Role Mismatch: The Attorney General (Article 76) is the chief legal advisor to the Government of India.",
      "Role Mismatch: The Prime Minister is the political head of the Union executive.",
      "Role Mismatch: The Finance Minister manages the Union Budget, while the independent CAG acts as external audit guardian of the public purse."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-gk-12",
    "subject": "General Knowledge",
    "topic": "Indian Demographics",
    "question": "As per the 2011 Census, which of the following states ranks first in Scheduled Tribe(ST) population in India?",
    "options": [
      "Bihar",
      "Andhra Pradesh",
      "Madhya Pradesh",
      "Odisha"
    ],
    "correctAnswer": 2,
    "explanation": "According to Census 2011, Madhya Pradesh has the largest absolute Scheduled Tribe population in India (~1.53 crore, accounting for 14.7% of India's total ST population), ahead of Maharashtra and Odisha.",
    "optionExplanations": [
      "Rank Mismatch: Bihar has a very small ST population (~1.3% of state population).",
      "Rank Mismatch: Andhra Pradesh has far fewer ST residents than Madhya Pradesh.",
      "Correct: Madhya Pradesh ranks 1st in India in total Scheduled Tribe population as per Census 2011.",
      "Rank Mismatch: Odisha ranks 3rd in absolute ST population (~95.9 lakh) after Madhya Pradesh and Maharashtra."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-gk-13",
    "subject": "General Knowledge",
    "topic": "Current Affairs",
    "question": "Which of the following has become the first 'Har Ghar Jal Certified' Union Territory in India?",
    "options": [
      "Jammu and Kashmir",
      "Ladakh",
      "Andaman and Nicobar Islands",
      "Dadra & Nagar Haveli and Daman & Diu"
    ],
    "correctAnswer": 3,
    "explanation": "In August 2022, Dadra & Nagar Haveli and Daman & Diu became India's first 'Har Ghar Jal' Certified Union Territory under the Jal Jeevan Mission (alongside Goa as the first Certified State).",
    "optionExplanations": [
      "UT Mismatch: Jammu & Kashmir was not the first Har Ghar Jal Certified UT.",
      "UT Mismatch: Ladakh was not the first Har Ghar Jal Certified UT.",
      "UT Mismatch: Andaman & Nicobar Islands achieved early coverage, but Dadra & Nagar Haveli and Daman & Diu became the first officially 'Har Ghar Jal Certified' UT in August 2022.",
      "Correct: Dadra & Nagar Haveli and Daman & Diu became India's first 'Har Ghar Jal' Certified Union Territory in August 2022."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-gk-14",
    "subject": "General Knowledge",
    "topic": "Odisha Geography",
    "question": "Which of the following is the highest peak in the state of Odisha?",
    "options": [
      "Malayagiri",
      "Mahendragiri",
      "Deomali",
      "Turia Konda"
    ],
    "correctAnswer": 2,
    "explanation": "Located in the Chandragiri-Pottangi sub-range of the Eastern Ghats in Koraput district, Deomali (1,672 m / 5,486 ft) is the highest mountain peak in Odisha.",
    "optionExplanations": [
      "Peak Mismatch: Malayagiri (1,187 m) in Angul district is the highest peak in the northern Garhjat hills, lower than Deomali.",
      "Peak Mismatch: Mahendragiri (1,501 m) in Gajapati district is the second-highest peak in Odisha, after Deomali (1,672 m).",
      "Correct: Deomali (1,672 m) in Koraput district is the highest peak of Odisha.",
      "Peak Mismatch: Turiakonda (1,598 m) in Koraput is lower than Deomali."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-gk-15",
    "subject": "General Knowledge",
    "topic": "Books & Authors",
    "question": "Who was the author of the book 'The Wealth of Nations'?",
    "options": [
      "Karl Marx",
      "Nandan Nilekani",
      "Adam Smith",
      "Khushwant Singh"
    ],
    "correctAnswer": 2,
    "explanation": "Scottish moral philosopher and classical economist Adam Smith published 'An Inquiry into the Nature and Causes of the Wealth of Nations' in 1776.",
    "optionExplanations": [
      "Author Mismatch: Karl Marx authored 'Das Kapital' (1867), not 'The Wealth of Nations'.",
      "Author Mismatch: Nandan Nilekani authored 'Imagining India'.",
      "Correct: Adam Smith ('Father of Modern Economics') authored 'The Wealth of Nations' (1776).",
      "Author Mismatch: Khushwant Singh authored 'Train to Pakistan'."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-gk-16",
    "subject": "General Knowledge",
    "topic": "General Science (Chemistry)",
    "question": "Which is the first element in the Periodic Table?",
    "options": [
      "Nitrogen",
      "Sodium",
      "Lithium",
      "Hydrogen"
    ],
    "correctAnswer": 3,
    "explanation": "Hydrogen (symbol H, atomic number Z = 1) is the first and lightest chemical element in the Periodic Table.",
    "optionExplanations": [
      "Atomic Number Mismatch: Nitrogen (N) has atomic number 7.",
      "Atomic Number Mismatch: Sodium (Na) has atomic number 11.",
      "Atomic Number Mismatch: Lithium (Li) has atomic number 3 (first alkali metal, third overall).",
      "Correct: Hydrogen (atomic number 1) is the very first element in the Periodic Table."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-gk-17",
    "subject": "General Knowledge",
    "topic": "Current Affairs & Governance",
    "question": "Who among the following chaired the first National Conference of Chief Secretaries held in Dharamshala in June 2022?",
    "options": [
      "President of India",
      "Union Minister of Home Affairs",
      "Union Minister of Finance",
      "Prime Minister of India"
    ],
    "correctAnswer": 3,
    "explanation": "Prime Minister Narendra Modi chaired the first-ever National Conference of Chief Secretaries held in Dharamshala, Himachal Pradesh in June 2022 to strengthen Centre-State cooperative federalism.",
    "optionExplanations": [
      "Authority Mismatch: The President did not chair the Dharamshala Chief Secretaries' Conference.",
      "Authority Mismatch: The Home Minister did not chair the June 2022 Chief Secretaries' Conference.",
      "Authority Mismatch: The Finance Minister did not chair the conference.",
      "Correct: Prime Minister Narendra Modi chaired the inaugural National Conference of Chief Secretaries at Dharamshala in June 2022."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-gk-18",
    "subject": "General Knowledge",
    "topic": "Odisha History",
    "question": "Who was the first secretary of Utkal Pradesh Congress Committee?",
    "options": [
      "Madhusudan Das",
      "Gopabandhu Das",
      "Gouri Shankar Roy",
      "Bhagirathi Mahapatra"
    ],
    "correctAnswer": 3,
    "explanation": "When the Utkal Pradesh Congress Committee (UPCC) was formed in 1921 following the Nagpur INC session, Pandit Gopabandhu Das became its first President and Bhagirathi Mahapatra became its first Secretary.",
    "optionExplanations": [
      "Leader Mismatch: Utkal Gourab Madhusudan Das founded Utkal Sammilani (1903), not the UPCC secretariat.",
      "President vs Secretary: Utkalamani Gopabandhu Das was the first PRESIDENT of UPCC (1921), whereas Bhagirathi Mahapatra was its first SECRETARY.",
      "Leader Mismatch: Gourishankar Ray was a 19th-century renaissance pioneer and editor of Utkala Deepika.",
      "Correct: Bhagirathi Mahapatra served as the first Secretary of the Utkal Pradesh Congress Committee in 1921."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-gk-19",
    "subject": "General Knowledge",
    "topic": "International Organizations",
    "question": "Which of the following international organisations is a military alliance group?",
    "options": [
      "European Union",
      "Trans-Pacific Partnership",
      "North Atlantic Treaty Organisation",
      "Amnesty International"
    ],
    "correctAnswer": 2,
    "explanation": "Founded on 4 April 1949 via the Washington Treaty, the North Atlantic Treaty Organisation (NATO) is an intergovernmental collective-defence military alliance.",
    "optionExplanations": [
      "Org Mismatch: The European Union (EU) is a political and economic union of European member states.",
      "Org Mismatch: The Trans-Pacific Partnership (CPTPP) is a multilateral free-trade agreement.",
      "Correct: NATO (North Atlantic Treaty Organisation) is a collective security military alliance.",
      "Org Mismatch: Amnesty International is a non-governmental human rights advocacy organization."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-gk-20",
    "subject": "General Knowledge",
    "topic": "Odisha Geography",
    "question": "The Balimela Dam is constructed across which of the following rivers?",
    "options": [
      "Sileru",
      "Nagavali",
      "Devi",
      "Kolab"
    ],
    "correctAnswer": 0,
    "explanation": "Balimela Dam and Reservoir—a joint hydroelectric and irrigation project of Odisha and Andhra Pradesh in Malkangiri district—is built across the Sileru River (a tributary of the Sabari/Godavari).",
    "optionExplanations": [
      "Correct: Balimela Dam is built across the Sileru River in Malkangiri district.",
      "River Mismatch: The Nagavali flows through Rayagada/Kalahandi, not Malkangiri's Balimela Dam.",
      "River Mismatch: The Devi River is a coastal distributary of the Mahanadi in Jagatsinghpur/Puri.",
      "River Mismatch: Upper Kolab Dam is built across the Kolab River in Koraput district, whereas Balimela is on the Sileru River."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-gk-21",
    "subject": "General Knowledge",
    "topic": "Awards & Honours",
    "question": "The UNESCO Niels Bohr Gold Medal is awarded to individuals or organizations for outstanding contributions to ________.",
    "options": [
      "Biology",
      "Physics",
      "Ethics",
      "Economics"
    ],
    "correctAnswer": 1,
    "explanation": "Instituted by UNESCO in 1985 on the centenary of Danish Nobel laureate Niels Bohr's birth, the Niels Bohr Gold Medal honours outstanding contributions to Physics.",
    "optionExplanations": [
      "Field Mismatch: Niels Bohr was a foundational quantum physicist, not a biologist.",
      "Correct: The UNESCO Niels Bohr Gold Medal recognizes pioneering contributions to Physics.",
      "Field Mismatch: Ethics is not the subject of the Niels Bohr Gold Medal.",
      "Field Mismatch: Economics is unrelated to Niels Bohr's scientific legacy."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-gk-22",
    "subject": "General Knowledge",
    "topic": "Important Days",
    "question": "On which date is International Labour Day celebrated each year?",
    "options": [
      "15th January",
      "1st May",
      "15th August",
      "13th April"
    ],
    "correctAnswer": 1,
    "explanation": "International Workers' Day (Labour Day / May Day) is celebrated globally every year on 1st May.",
    "optionExplanations": [
      "Day Mismatch: 15th January is celebrated as Indian Army Day.",
      "Correct: 1st May is observed worldwide as International Labour Day.",
      "Day Mismatch: 15th August is India's Independence Day.",
      "Day Mismatch: 13th April commemorates the Jallianwala Bagh tragedy (1919)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-gk-23",
    "subject": "General Knowledge",
    "topic": "International Organizations",
    "question": "Where is the headquarters of Worldwide Fund for Nature (WWF) located?",
    "options": [
      "Gland",
      "Vienna",
      "Geneva",
      "New York"
    ],
    "correctAnswer": 0,
    "explanation": "The World Wide Fund for Nature (WWF, founded in 1961) has its international headquarters in Gland, Switzerland (alongside IUCN).",
    "optionExplanations": [
      "Correct: WWF International is headquartered in Gland, Canton of Vaud, Switzerland.",
      "City Mismatch: Vienna hosts OPEC, IAEA, and UNIDO, not WWF.",
      "City Mismatch: While close to Gland, WWF's exact headquarters city is Gland, Switzerland.",
      "City Mismatch: New York houses the UN Secretariat and UNDP, not WWF."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-gk-24",
    "subject": "General Knowledge",
    "topic": "Ancient Indian Literature",
    "question": "Who among the following wrote Sanskrit Grammar?",
    "options": [
      "Gargi",
      "Shankaracharya",
      "Panini",
      "Mahavira"
    ],
    "correctAnswer": 2,
    "explanation": "Ancient Indian grammarian Panini (~5th–4th century BCE) authored the 'Ashtadhyayi', the foundational 3,959-sutra treatise codifying classical Sanskrit grammar.",
    "optionExplanations": [
      "Scholar Mismatch: Gargi Vachaknavi was a renowned Vedic philosopher featured in the Brihadaranyaka Upanishad.",
      "Scholar Mismatch: Adi Shankaracharya was the 8th-century Advaita Vedanta philosopher.",
      "Correct: Panini composed the 'Ashtadhyayi', the definitive work on Sanskrit grammar.",
      "Identity Mismatch: Vardhamana Mahavira was the 24th Tirthankara of Jainism."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-gk-25",
    "subject": "General Knowledge",
    "topic": "Indian Art & Culture",
    "question": "Kathakali Dance form is associated with which of the following states?",
    "options": [
      "Kerala",
      "Jharkhand",
      "Odisha",
      "Bihar"
    ],
    "correctAnswer": 0,
    "explanation": "Kathakali—the classical story-play dance-drama characterized by elaborate facial makeup (chutti), headgear, and mudras—originated in Kerala.",
    "optionExplanations": [
      "Correct: Kathakali is a major classical dance-drama form of Kerala.",
      "State Mismatch: Jharkhand is known for Chhau and Karma dances, not Kathakali.",
      "State Mismatch: Odisha's classical dance is Odissi.",
      "State Mismatch: Bihar is known for Jat-Jatin and Bidesia folk forms, not Kathakali."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-gk-26",
    "subject": "General Knowledge",
    "topic": "Awards & Sports",
    "question": "Who was the first Indian cricketer to receive Arjuna Award?",
    "options": [
      "Kapil Dev",
      "Sourav Ganguly",
      "Sachin Tendulkar",
      "Salim Durani"
    ],
    "correctAnswer": 3,
    "explanation": "All-rounder Salim Durani became the very first cricketer to receive the Arjuna Award when the honour was instituted in 1961.",
    "optionExplanations": [
      "Year Mismatch: Kapil Dev received the Arjuna Award in 1979–80, 18 years after Salim Durani.",
      "Year Mismatch: Sourav Ganguly received the Arjuna Award in 1997.",
      "Year Mismatch: Sachin Tendulkar received the Arjuna Award in 1994.",
      "Correct: Salim Durani was the inaugural cricket recipient of the Arjuna Award in 1961."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-gk-27",
    "subject": "General Knowledge",
    "topic": "Indian Economy & Taxation",
    "question": "PAN is an alphanumeric number issued by the Income Tax Department to Indian taxpayers. What does \"PAN\" stand for?",
    "options": [
      "Permanent Account Number",
      "Permanent Activated Number",
      "Partial Account Numerals",
      "Permanent Accident Number"
    ],
    "correctAnswer": 0,
    "explanation": "PAN stands for Permanent Account Number—the unique 10-character alphanumeric identifier issued by the Income Tax Department of India.",
    "optionExplanations": [
      "Correct: PAN stands for Permanent Account Number.",
      "Acronym Mismatch: 'A' stands for Account, not Activated.",
      "Acronym Mismatch: PAN stands for Permanent Account Number, not 'Partial Account Numerals'.",
      "Acronym Mismatch: 'A' stands for Account, not Accident."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-gk-28",
    "subject": "General Knowledge",
    "topic": "Odisha History",
    "question": "Under which treaty, Cuttack came under British occupation in 1803?",
    "options": [
      "Treaty of Salbai",
      "Treaty of Sugauli",
      "Treaty of Deogaon",
      "Treaty of Poona"
    ],
    "correctAnswer": 2,
    "explanation": "Following the Second Anglo-Maratha War, Raghuji Bhonsle II of Nagpur signed the Treaty of Deogaon on 17 December 1803, ceding the province of Cuttack (including Balasore and Puri) to the British East India Company.",
    "optionExplanations": [
      "Treaty Mismatch: The Treaty of Salbai (1782) ended the First Anglo-Maratha War without ceding Odisha.",
      "Treaty Mismatch: The Treaty of Sugauli (1816) ended the Anglo-Nepalese (Gurkha) War.",
      "Correct: Under the Treaty of Deogaon (17 December 1803), the Marathas ceded Cuttack/Odisha to the British.",
      "Treaty Mismatch: The Treaty of Poona (1817) was signed with Peshwa Baji Rao II."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-gk-29",
    "subject": "General Knowledge",
    "topic": "Sports & Milestones",
    "question": "Who was the first Indian woman to climb Mount Everest?",
    "options": [
      "Bachendri Pal",
      "Malavath Purna",
      "Arunima Sinha",
      "Santosh Yadav"
    ],
    "correctAnswer": 0,
    "explanation": "Bachendri Pal reached the summit of Mount Everest on 23 May 1984, becoming the first Indian woman (and fifth woman in the world) to climb Everest.",
    "optionExplanations": [
      "Correct: Bachendri Pal became the first Indian woman to summit Mount Everest in May 1984.",
      "Milestone Distinction: Malavath Purna became the youngest female climber in the world to summit Everest (age 13 years 11 months in 2014).",
      "Milestone Distinction: Arunima Sinha became the world's first female amputee to climb Mount Everest (2013).",
      "Milestone Distinction: Santosh Yadav became the first woman in the world to climb Mount Everest twice (1992 and 1993)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-gk-30",
    "subject": "General Knowledge",
    "topic": "Odisha Current Affairs & Awards",
    "question": "In August 2022, the Biju Patnaik Award for Lifetime Achievement in Promotion of Sports and Games was given to which sportsperson?",
    "options": [
      "Debasis Mohanty",
      "Shriyanka Sadangi",
      "Jhili Dalabehera",
      "Benudhar Das"
    ],
    "correctAnswer": 0,
    "explanation": "In August 2022 (on National Sports Day), former Indian international Test and ODI fast bowler Debasis Mohanty from Odisha was conferred the Biju Patnaik Sports Award for Lifetime Achievement in Promotion of Sports and Games.",
    "optionExplanations": [
      "Correct: Former Indian cricketer Debasis Mohanty received the Biju Patnaik Lifetime Achievement Award in August 2022.",
      "Award Category: Shooter Shriyanka Sadangi received the Biju Patnaik Sports Award for Outstanding Performance in Sports, not Lifetime Achievement.",
      "Award Category: Weightlifter Jhili Dalabehera had won the Outstanding Performance award in an earlier year, not the 2022 Lifetime Achievement award.",
      "Person Mismatch: Benudhar Das was not the August 2022 Lifetime Achievement laureate."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-gk-31",
    "subject": "General Knowledge",
    "topic": "Indian Geography",
    "question": "Which of the following is the tributary of River Yamuna that originates in the Peninsular Plateau?",
    "options": [
      "River Hindon",
      "River Tons",
      "River Giri",
      "River Betwa"
    ],
    "correctAnswer": 3,
    "explanation": "The Betwa River (ancient Vetravati)—originating in the Vindhya Range (Raisen district, Madhya Pradesh) on the Peninsular Plateau—flows northeastward to join the Yamuna near Hamirpur, whereas Hindon, Tons, and Giri rise in the Himalayas/Shivaliks.",
    "optionExplanations": [
      "Origin Mismatch: The Hindon River originates in the lower Shivalik hills of Saharanpur (Uttar Pradesh), not the Peninsular Plateau.",
      "Origin Mismatch: The Tons River is a major Himalayan tributary rising in the Bandarpunch massif of Uttarakhand.",
      "Origin Mismatch: The Giri River rises in the Shimla hills of Himachal Pradesh (Himalayas).",
      "Correct: River Betwa originates in the Vindhyan Peninsular Plateau of Madhya Pradesh and joins the Yamuna."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-gk-32",
    "subject": "General Knowledge",
    "topic": "Books & Authors",
    "question": "'The Race of My Life' is the autobiography of:",
    "options": [
      "Sachin Tendulkar",
      "Sania Mirza",
      "Yuvraj Singh",
      "Milkha Singh"
    ],
    "correctAnswer": 3,
    "explanation": "'The Race of My Life: An Autobiography' (2013) is the memoir of legendary Indian sprinter 'The Flying Sikh' Milkha Singh (co-written with his daughter Sonia Sanwalka).",
    "optionExplanations": [
      "Book Mismatch: Sachin Tendulkar's autobiography is titled 'Playing It My Way'.",
      "Book Mismatch: Sania Mirza's autobiography is titled 'Ace Against Odds'.",
      "Book Mismatch: Yuvraj Singh's memoir is titled 'The Test of My Life'.",
      "Correct: 'The Race of My Life' is the autobiography of Milkha Singh."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-gk-33",
    "subject": "General Knowledge",
    "topic": "Indian Polity",
    "question": "In India, the salaries and allowances of the judges of the Supreme Court are determined by the ________.",
    "options": [
      "Finance Commission",
      "President of India",
      "Parliament of India",
      "Union Law Minister"
    ],
    "correctAnswer": 2,
    "explanation": "Under Article 125(1) of the Indian Constitution, there shall be paid to the Judges of the Supreme Court such salaries as may be determined by Parliament by law (and specified in the Second Schedule).",
    "optionExplanations": [
      "Authority Mismatch: The Finance Commission deals with fiscal federalism and tax distribution, not judicial salaries.",
      "Authority Mismatch: Supreme Court judges are appointed by the President (Article 124), whereas their salaries are determined by Parliament by law (Article 125).",
      "Correct: Article 125 empowers the Parliament of India to determine by law the salaries and allowances of Supreme Court judges.",
      "Authority Mismatch: The Union Law Minister has no constitutional authority to fix judicial salaries."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-gk-34",
    "subject": "General Knowledge",
    "topic": "Sports & Current Affairs",
    "question": "In the Commonwealth Games 2022, Achanta Sharath Kamal won the gold medal in which of the following sports?",
    "options": [
      "Badminton",
      "Weightlighting",
      "Wrestling",
      "Table Tennis"
    ],
    "correctAnswer": 3,
    "explanation": "Veteran Indian paddler Achanta Sharath Kamal won four medals—including three Golds (Men's Singles, Mixed Doubles, and Men's Team)—in Table Tennis at the Birmingham 2022 Commonwealth Games.",
    "optionExplanations": [
      "Sport Mismatch: Badminton Golds at CWG 2022 were won by P. V. Sindhu, Lakshya Sen, and Satwik-Chirag.",
      "Sport Mismatch: Achanta Sharath Kamal is a table tennis icon, not a weightlifter.",
      "Sport Mismatch: Wrestling Golds at CWG 2022 were won by Bajrang Punia, Sakshi Malik, Deepak Punia, Vinesh Phogat, Ravi Dahiya, and Naveen.",
      "Correct: Achanta Sharath Kamal won 3 Gold medals in Table Tennis at CWG 2022."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-gk-35",
    "subject": "General Knowledge",
    "topic": "Indian Economy & Banking",
    "question": "Who is the custodian of the India's Foreign exchange reserves?",
    "options": [
      "Exim Bank",
      "The Reserve Bank of India",
      "Finance Commission",
      "Securities and Exchange Board of India"
    ],
    "correctAnswer": 1,
    "explanation": "Under the Reserve Bank of India Act, 1934 and FEMA 1999, the Reserve Bank of India (RBI) is the statutory custodian and manager of India's Foreign Exchange Reserves.",
    "optionExplanations": [
      "Institution Mismatch: Exim Bank finances and promotes India's foreign trade, rather than holding the nation's forex reserves.",
      "Correct: The Reserve Bank of India (RBI) is the sole custodian and manager of India's foreign exchange reserves.",
      "Institution Mismatch: The Finance Commission recommends Centre-State tax sharing.",
      "Institution Mismatch: SEBI regulates India's securities and capital markets, not foreign exchange reserves."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-gk-36",
    "subject": "General Knowledge",
    "topic": "Sports & Current Affairs",
    "question": "Which country won the gold medal in the women's section of the 44th Chess Olympiad?",
    "options": [
      "Ukraine",
      "Georgia",
      "Uzbekistan",
      "India"
    ],
    "correctAnswer": 0,
    "explanation": "At the 44th FIDE Chess Olympiad held in Mamallapuram (Chennai) in July–August 2022, Ukraine won the Gold medal in the Women's section (while Uzbekistan won Open Gold and India-A won Women's Bronze).",
    "optionExplanations": [
      "Correct: Ukraine won the Gold medal in the Women's section at the 44th Chess Olympiad (2022).",
      "Medal Mismatch: Georgia won the Silver medal in the Women's section behind Ukraine.",
      "Section Mismatch: Uzbekistan won Gold in the OPEN section, whereas Ukraine won Gold in the WOMEN'S section.",
      "Medal Mismatch: Host India-A (Koneru Humpy, Harika Dronavalli, Vaishali, Tania Sachdev, Bhakti Kulkarni) won the Bronze medal in the Women's section."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-gk-37",
    "subject": "General Knowledge",
    "topic": "General Science (Biology)",
    "question": "Stiffening of the body muscles after death, is termed as:",
    "options": [
      "Postmortem Hypostasis",
      "Postmortem Lividity",
      "Rigor Mortis",
      "Algor Mortis"
    ],
    "correctAnswer": 2,
    "explanation": "Rigor Mortis (Latin for 'stiffness of death') is the postmortem biochemical stiffening of skeletal and cardiac muscles caused by depletion of ATP after death.",
    "optionExplanations": [
      "Term Mismatch: Postmortem hypostasis refers to gravitational pooling of blood in dependent parts of the body.",
      "Term Mismatch: Postmortem lividity (livor mortis) is the purplish-red skin discoloration caused by blood settling after circulation stops.",
      "Correct: Rigor Mortis is the postmortem stiffening of body muscles.",
      "Term Mismatch: Algor Mortis refers to the postmortem cooling of body temperature toward ambient temperature."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-gk-38",
    "subject": "General Knowledge",
    "topic": "Current Affairs & Appointments",
    "question": "Madhabi Puri Buch has been appointed as the first woman chief of which of the following regulatory bodies?",
    "options": [
      "Insurance Regulatory and Development Authority of India (IRDAI)",
      "Competition Commission of India (CCI)",
      "Securities and Exchange Board of India (SEBI)",
      "The Reserve Bank of India (RBI)"
    ],
    "correctAnswer": 2,
    "explanation": "In March 2022, Madhabi Puri Buch became the first woman Chairperson (and first private-sector executive) to head the Securities and Exchange Board of India (SEBI).",
    "optionExplanations": [
      "Body Mismatch: IRDAI was chaired by Debasish Panda in 2022, not Madhabi Puri Buch.",
      "Body Mismatch: CCI was not headed by Madhabi Puri Buch.",
      "Correct: Madhabi Puri Buch was appointed as the first woman Chairperson of SEBI in 2022.",
      "Body Mismatch: The RBI has never had a woman Governor; Shaktikanta Das was Governor in 2022."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-gk-39",
    "subject": "General Knowledge",
    "topic": "General Science & Medicine",
    "question": "The first successful vaccine was developed for which disease?",
    "options": [
      "Tetanus",
      "Smallpox",
      "Rabies",
      "Diphtheria"
    ],
    "correctAnswer": 1,
    "explanation": "In 1796, English physician Edward Jenner demonstrated the world's first successful vaccine against Smallpox using cowpox inoculation (variolae vaccinae).",
    "optionExplanations": [
      "Year Mismatch: Tetanus toxoid vaccine was developed much later in 1924.",
      "Correct: Smallpox was the first disease for which a successful vaccine was developed (by Edward Jenner in 1796).",
      "Year Mismatch: Louis Pasteur developed the Rabies vaccine nearly a century later in 1885.",
      "Year Mismatch: Diphtheria antitoxin/vaccine was developed in the 1890s–1920s."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-gk-40",
    "subject": "General Knowledge",
    "topic": "General Science (Physics)",
    "question": "If we shout or clap near a suitable reflecting object such as a tall building or a mountain, we will hear the same sound again a little later. This sound which we hear is called:",
    "options": [
      "Sonic Boom",
      "Echo",
      "Resonance",
      "Reverberation"
    ],
    "correctAnswer": 1,
    "explanation": "An Echo is a distinct repetition of sound heard after reflection from a distant rigid surface (at least ~17.2 m away at 22°C so the reflected sound arrives >= 0.1 s after the original sound).",
    "optionExplanations": [
      "Phenomenon Mismatch: A Sonic Boom is the shockwave thunderous noise produced when an object travels faster than the speed of sound (supersonic).",
      "Correct: An Echo is the distinct reflected sound heard after bouncing off a distant mountain or building.",
      "Phenomenon Mismatch: Resonance is the amplification of vibration when an external driving frequency matches a system's natural frequency.",
      "Phenomenon Distinction: Reverberation is the prolonged persistence of sound in an enclosed hall due to multiple overlapping reflections, whereas a distinct delayed reflection is an Echo."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-comp-01",
    "subject": "Computer Awareness",
    "topic": "Computer Networks",
    "question": "Which of the following uses high-frequency radio waves instead of cables for connecting the devices in LAN?",
    "options": [
      "Wired LAN",
      "Wireless LAN",
      "Bluetooth LAN",
      "FiberGlass LAN"
    ],
    "correctAnswer": 1,
    "explanation": "A Wireless LAN (WLAN, based on IEEE 802.11 Wi-Fi standards) links devices within a local area using high-frequency radio waves (2.4 GHz / 5 GHz / 6 GHz) instead of physical Ethernet cables.",
    "optionExplanations": [
      "Media Mismatch: Wired LAN connects nodes using physical copper twisted-pair (Ethernet) or coaxial cables.",
      "Correct: Wireless LAN (WLAN) uses high-frequency radio waves for cable-free local networking.",
      "Standard Mismatch: Bluetooth is primarily a short-range Personal Area Network (PAN) protocol rather than standard enterprise LAN.",
      "Media Mismatch: Fiber-optic cables transmit pulses of light through glass fibers rather than radio waves."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-comp-02",
    "subject": "Computer Awareness",
    "topic": "Computer Fundamentals & Booting",
    "question": "Which among the following holds the 1st computer instructions available on bootup?",
    "options": [
      "Config.sys",
      "ROM BIOS",
      "CPU",
      "Boot.ini"
    ],
    "correctAnswer": 1,
    "explanation": "When a computer is powered on, the CPU immediately fetches its very first bootstrap instructions (POST and boot device lookup) from non-volatile ROM BIOS (or UEFI firmware).",
    "optionExplanations": [
      "OS File Mismatch: Config.sys was a legacy MS-DOS configuration file loaded AFTER BIOS bootup.",
      "Correct: ROM BIOS stores the initial non-volatile firmware instructions executed immediately at power-on.",
      "Hardware Mismatch: The CPU executes instructions fetched from memory; it does not permanently store the boot firmware itself.",
      "OS File Mismatch: Boot.ini was a Windows NT/XP bootloader menu text file on the hard drive, read after BIOS."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-comp-03",
    "subject": "Computer Awareness",
    "topic": "Internet & Social Media",
    "question": "________ is a popular social networking site.",
    "options": [
      "Amazon",
      "Outlook",
      "Facebook",
      "Google"
    ],
    "correctAnswer": 2,
    "explanation": "Facebook (founded in 2004) is one of the world's largest online social networking platforms.",
    "optionExplanations": [
      "Platform Mismatch: Amazon is an e-commerce retail and cloud computing (AWS) company.",
      "App Mismatch: Microsoft Outlook is a personal information manager and email client.",
      "Correct: Facebook is a popular social networking platform.",
      "Service Mismatch: Google is primarily a web search engine and technology suite."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-comp-04",
    "subject": "Computer Awareness",
    "topic": "Boolean Logic",
    "question": "Which of the following denotes the commutativity of v?",
    "options": [
      "((a ^ b) ^ c) === (a ^ (b ^ c))",
      "((a v b) v c) === (a v (b v c))",
      "(a v b) === (b v a)",
      "(a ^ b) === (b ^ a)"
    ],
    "correctAnswer": 2,
    "explanation": "Commutativity of logical disjunction (v / OR) states that changing the order of operands does not alter the truth value: (a v b) === (b v a).",
    "optionExplanations": [
      "Law Mismatch: ((a ^ b) ^ c) === (a ^ (b ^ c)) is the Associative Law of conjunction (^).",
      "Law Mismatch: ((a v b) v c) === (a v (b v c)) is the Associative Law of disjunction (v).",
      "Correct: (a v b) === (b v a) expresses the Commutative Law of logical OR (v).",
      "Operator Mismatch: (a ^ b) === (b ^ a) is commutativity of conjunction (^ / AND), not disjunction (v)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-comp-05",
    "subject": "Computer Awareness",
    "topic": "Cyber Security",
    "question": "Which of the following is a malware that targets user data and blocks access to their files on computer?",
    "options": [
      "Ransomware",
      "Spyware",
      "Firmware",
      "Adware"
    ],
    "correctAnswer": 0,
    "explanation": "Ransomware (such as WannaCry or LockBit) encrypts a victim's files or locks the system and demands a financial ransom payment to restore access.",
    "optionExplanations": [
      "Correct: Ransomware encrypts user files and blocks access until a ransom is paid.",
      "Malware Mismatch: Spyware covertly monitors user activity and steals credentials without locking/encrypting files.",
      "Software Mismatch: Firmware is legitimate low-level hardware control code stored in ROM/flash.",
      "Malware Mismatch: Adware displays intrusive advertisements rather than encrypting/blocking user files."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-comp-06",
    "subject": "Computer Awareness",
    "topic": "Cyber Security",
    "question": "The software that detects, prevents and takes action against computer virus is called ________.",
    "options": [
      "Spreadsheet",
      "Antivirus",
      "Word processor",
      "Hardware"
    ],
    "correctAnswer": 1,
    "explanation": "Antivirus (anti-malware) software scans files and memory to detect, block, quarantine, and remove computer viruses and malicious software.",
    "optionExplanations": [
      "App Mismatch: A Spreadsheet (e.g., Excel) organizes tabular data and calculations.",
      "Correct: Antivirus software detects, prevents, and removes computer viruses.",
      "App Mismatch: A Word processor (e.g., MS Word) creates and edits text documents.",
      "Term Mismatch: Hardware refers to physical computer components, not security software."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-comp-07",
    "subject": "Computer Awareness",
    "topic": "Data Representation",
    "question": "What is the short form of Binary digit?",
    "options": [
      "Byte",
      "Nibble",
      "GB",
      "Bit"
    ],
    "correctAnswer": 3,
    "explanation": "Coined by John Tukey, 'Bit' is the portmanteau abbreviation of 'Binary digit' (representing a single 0 or 1).",
    "optionExplanations": [
      "Unit Mismatch: A Byte equals a group of 8 bits, not a single binary digit.",
      "Unit Mismatch: A Nibble equals 4 bits (half a byte).",
      "Unit Mismatch: GB (Gigabyte) equals 1,024 MB (or 10^9 bytes).",
      "Correct: 'Bit' is short for Binary digit."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-comp-08",
    "subject": "Computer Awareness",
    "topic": "Distributed Systems & Client-Server",
    "question": "________ provides an interface to which a client can send a request to perform an action.",
    "options": [
      "Compute-server system",
      "File-Server system",
      "Database-Server system",
      "Network-Server system"
    ],
    "correctAnswer": 0,
    "explanation": "In Silberschatz's Operating System Concepts taxonomy, a Compute-server system provides an interface to which clients send requests to execute an action (e.g., a database query), executes it, and returns the results.",
    "optionExplanations": [
      "Correct: A Compute-server system provides an action-execution interface where clients submit requests and receive processed results.",
      "System Distinction: A File-server system provides a file-system interface where clients create, read, update, and delete files.",
      "Sub-Type: Database servers are a specific implementation of the general Compute-server architecture.",
      "Distractor Term: 'Network-Server system' is not the standard OS textbook classification name here."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-comp-09",
    "subject": "Computer Awareness",
    "topic": "MS Excel",
    "question": "When you right click on a Cell in Excel, ________ option will help you add tooltip or hint to it.",
    "options": [
      "Format Cells",
      "Link",
      "Lookup",
      "Insert Comments"
    ],
    "correctAnswer": 3,
    "explanation": "Right-clicking a cell in Excel and choosing 'Insert Comment' (or 'New Note' in newer Excel versions) attaches a pop-up tooltip annotation box to that cell.",
    "optionExplanations": [
      "Menu Mismatch: 'Format Cells' adjusts number formats, alignment, font, borders, and fill colors.",
      "Menu Mismatch: 'Link' inserts a clickable hyperlink to a file, webpage, or cell.",
      "Menu Mismatch: 'Lookup' (Smart Lookup) searches web definitions rather than adding a cell tooltip note.",
      "Correct: 'Insert Comments' attaches a hoverable note/tooltip box to an Excel cell."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-comp-10",
    "subject": "Computer Awareness",
    "topic": "Programming Languages",
    "question": "Which among the following object oriented programming language was developed by Microsoft?",
    "options": [
      "JAVA",
      "C",
      "C#",
      "C++"
    ],
    "correctAnswer": 2,
    "explanation": "C# (C-Sharp) is a modern object-oriented programming language designed and developed by Microsoft (led by Anders Hejlsberg in 2000) for the .NET ecosystem.",
    "optionExplanations": [
      "Origin Mismatch: Java was developed by James Gosling at Sun Microsystems (now Oracle).",
      "Origin & Paradigm Mismatch: C is a procedural language developed by Dennis Ritchie at AT&T Bell Labs.",
      "Correct: C# was developed by Microsoft as its flagship .NET object-oriented language.",
      "Origin Mismatch: C++ was developed by Bjarne Stroustrup at Bell Labs."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-comp-11",
    "subject": "Computer Awareness",
    "topic": "DBMS",
    "question": "The ________ means that it should be easy to identify each entity in the database.",
    "options": [
      "Referential-integrity",
      "Domain Integrity",
      "Entity Integrity",
      "User defined data integrity"
    ],
    "correctAnswer": 2,
    "explanation": "Entity Integrity requires every relational table to have a Primary Key whose values are unique and NOT NULL so that every single row/entity can be uniquely identified.",
    "optionExplanations": [
      "Rule Mismatch: Referential Integrity ensures foreign-key values match existing primary-key values in a parent table.",
      "Rule Mismatch: Domain Integrity restricts column values to valid data types, formats, and ranges.",
      "Correct: Entity Integrity guarantees unique identification of every tuple/entity via a non-null Primary Key.",
      "Rule Mismatch: User-defined integrity enforces custom business rules beyond entity, domain, and referential constraints."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-comp-12",
    "subject": "Computer Awareness",
    "topic": "Web Browsers",
    "question": "Which shortcut is used to reload the webpage?",
    "options": [
      "F7",
      "F5",
      "F6",
      "F8"
    ],
    "correctAnswer": 1,
    "explanation": "In Windows web browsers (Chrome, Edge, Firefox), pressing F5 (or Ctrl + R) reloads/refreshes the active webpage.",
    "optionExplanations": [
      "Shortcut Mismatch: F7 toggles Caret Browsing in browsers (or Spell Check in MS Office).",
      "Correct: F5 refreshes/reloads the current webpage.",
      "Shortcut Mismatch: F6 moves focus to the browser Address Bar.",
      "Shortcut Mismatch: F8 is not a browser page-reload shortcut."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-comp-13",
    "subject": "Computer Awareness",
    "topic": "MS Excel",
    "question": "In Excel, combining two or more cells into one cell is called ________.",
    "options": [
      "Wrap Text",
      "Concatenate",
      "Merge",
      "Justify"
    ],
    "correctAnswer": 2,
    "explanation": "Home -> Alignment -> Merge & Center ('Merge') combines two or more adjacent selected cells into a single larger cell.",
    "optionExplanations": [
      "Feature Mismatch: 'Wrap Text' wraps long text onto multiple lines within a single cell without combining adjacent cells.",
      "Formula Distinction: 'Concatenate' joins text strings using a formula, whereas physically combining cells into one is 'Merge'.",
      "Correct: 'Merge' combines multiple selected cells into one unified cell.",
      "Alignment Mismatch: 'Justify' distributes text evenly between left and right cell edges."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-comp-14",
    "subject": "Computer Awareness",
    "topic": "Cyber Security",
    "question": "What does Vishing stand for?",
    "options": [
      "Wander Phishing",
      "Voice Phishing",
      "Video Phishing",
      "Vandalised Phishing"
    ],
    "correctAnswer": 1,
    "explanation": "Vishing stands for Voice Phishing—fraudulent phone calls or voice messages impersonating banks or officials to trick victims into revealing OTPs, PINs, or bank credentials.",
    "optionExplanations": [
      "Acronym Mismatch: 'V' stands for Voice, not Wander.",
      "Correct: Vishing is a blend of 'Voice' and 'Phishing' (telephone-based social engineering fraud).",
      "Acronym Mismatch: 'V' stands for Voice, not Video.",
      "Acronym Mismatch: 'V' stands for Voice, not Vandalised."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-comp-15",
    "subject": "Computer Awareness",
    "topic": "Internet & Networking",
    "question": "What is the full form of ISP?",
    "options": [
      "Internet Service Provider",
      "Intranet Service Provider",
      "Internet Service Producer",
      "Internet Source Provider"
    ],
    "correctAnswer": 0,
    "explanation": "ISP stands for Internet Service Provider—an organization (such as Jio, Airtel, BSNL, or ACT) that provides individuals and businesses access to the Internet.",
    "optionExplanations": [
      "Correct: ISP stands for Internet Service Provider.",
      "Acronym Mismatch: 'I' stands for Internet, not Intranet.",
      "Acronym Mismatch: 'P' stands for Provider, not Producer.",
      "Acronym Mismatch: 'S' stands for Service, not Source."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-comp-16",
    "subject": "Computer Awareness",
    "topic": "Operating Systems",
    "question": "Which of the following Operating systems is used in PDA's designed for ease with touch screen based GUI?",
    "options": [
      "Vmworks",
      "Palm OS",
      "RT Linux",
      "Windows SE"
    ],
    "correctAnswer": 1,
    "explanation": "Palm OS (Garnet OS) was specifically developed by Palm, Inc. for touchscreen Personal Digital Assistants (PDAs) featuring a simple stylus/touch GUI.",
    "optionExplanations": [
      "OS Mismatch: VxWorks (misspelled Vmworks) is an embedded real-time OS used in aerospace, robotics, and networking gear.",
      "Correct: Palm OS was the iconic touchscreen GUI operating system built for PDAs.",
      "OS Mismatch: RTLinux is a real-time Linux kernel extension for industrial control systems.",
      "OS Mismatch: Windows 98 Second Edition (SE) was a desktop PC operating system (Windows CE was Microsoft's PDA OS)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-comp-17",
    "subject": "Computer Awareness",
    "topic": "Cyber Security & Web",
    "question": "________ is a type of challenge-response, used to determine whether the user is a human or not.",
    "options": [
      "EXTENSION",
      "CHIPPER",
      "CAPTCHA",
      "PLUGIN"
    ],
    "correctAnswer": 2,
    "explanation": "CAPTCHA ('Completely Automated Public Turing test to tell Computers and Humans Apart') presents challenge-response tests to block automated bots.",
    "optionExplanations": [
      "Term Mismatch: A browser Extension is an add-on software module extending browser capabilities.",
      "Distractor Term: 'CHIPPER' is unrelated to human-vs-bot web verification.",
      "Correct: CAPTCHA is a challenge-response test distinguishing human users from automated bots.",
      "Term Mismatch: A Plug-in adds multimedia or protocol support to host software."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-comp-18",
    "subject": "Computer Awareness",
    "topic": "MS Word",
    "question": "Which of the following features of Microsoft Word automatically moves to next line while reaching the end of current line?",
    "options": [
      "Enter",
      "Carriage Return",
      "None of these",
      "Word wrap"
    ],
    "correctAnswer": 3,
    "explanation": "Word wrap automatically flows text onto the next line when a word reaches the right margin without requiring the user to press Enter.",
    "optionExplanations": [
      "Manual Key: Pressing Enter manually inserts a hard paragraph break rather than automatic line flow.",
      "Legacy Term: Carriage Return refers to returning the print carriage/cursor to the start of a line (hard return).",
      "Invalid Option: 'Word wrap' is explicitly present in Option (D).",
      "Correct: Word wrap automatically moves overflowing words to the next line at the right margin."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-comp-19",
    "subject": "Computer Awareness",
    "topic": "MS Word",
    "question": "What is the shortcut to justify a paragraph in Word?",
    "options": [
      "Ctrl+J",
      "Ctrl+L",
      "Ctrl+R",
      "Ctrl+E"
    ],
    "correctAnswer": 0,
    "explanation": "Pressing Ctrl + J applies Justify alignment in MS Word, aligning paragraph text flush against both the left and right margins.",
    "optionExplanations": [
      "Correct: Ctrl + J justifies selected paragraphs in MS Word.",
      "Shortcut Mismatch: Ctrl + L aligns text to the Left margin.",
      "Shortcut Mismatch: Ctrl + R aligns text to the Right margin.",
      "Shortcut Mismatch: Ctrl + E centers text horizontally."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s1-comp-20",
    "subject": "Computer Awareness",
    "topic": "MS Word",
    "question": "In Microsoft Word, you can choose the Spelling and Grammar option from the ________ tab.",
    "options": [
      "Mailings",
      "Reference",
      "Page Layout",
      "Review"
    ],
    "correctAnswer": 3,
    "explanation": "In Microsoft Word, the 'Proofing' group containing 'Spelling & Grammar' (F7), Thesaurus, and Word Count is located on the 'Review' tab.",
    "optionExplanations": [
      "Tab Mismatch: 'Mailings' contains Envelopes, Labels, and Mail Merge commands.",
      "Tab Mismatch: 'References' contains Table of Contents, Footnotes, and Citations.",
      "Tab Mismatch: 'Page Layout' controls Margins, Orientation, Size, and Columns.",
      "Correct: 'Spelling & Grammar' is located under the 'Review' tab in MS Word."
    ]
  }
];
