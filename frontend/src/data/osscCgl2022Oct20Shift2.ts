import { QuestionData } from "./odishaPoliceSi2023Paper1";

export const osscCgl2022Oct20Shift2Questions: QuestionData[] = [
  {
    "id": "ossc-cgl-2022-20oct-s2-math-01",
    "subject": "Mathematics",
    "topic": "Time & Work",
    "question": "X can do a piece of work in 276 days. X worked at it for 58 days and then Y finished the remaining work in 218 days. In how many days can X and Y together finish the work?",
    "options": [
      "158",
      "168",
      "148",
      "138"
    ],
    "correctAnswer": 3,
    "explanation": "X did 58/276 of work; remaining 218/276 was done by Y in 218 days => Y alone takes 276 days. Together: 276 / 2 = 138 days.",
    optionExplanations: [
      "Incorrect: 158 days is 20 days above 138 days.",
      "Incorrect: 168 days is 30 days above 138 days.",
      "Incorrect: 148 days is 10 days above 138 days.",
      "Correct: X did 58/276, so Y did 218/276 in 218 days (Y alone = 276 days); together = 276/2 = 138 days."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-02",
    "subject": "Mathematics",
    "topic": "Number System",
    "question": "5/6 of a number is 655, find 9/20 of the same number.",
    "options": [
      "351.7",
      "353.7",
      "355.7",
      "349.7"
    ],
    "correctAnswer": 1,
    "explanation": "Number = 655 × (6/5) = 786; required value = 786 × (9/20) = 353.7.",
    optionExplanations: [
      "Incorrect: 351.7 is 2.0 below 353.7.",
      "Correct: 786 × (9/20) = 353.7.",
      "Incorrect: 355.7 is 2.0 above 353.7.",
      "Incorrect: 349.7 is 4.0 below 353.7."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-03",
    "subject": "Mathematics",
    "topic": "Probability",
    "question": "A bag contains 25 black shirts, 24 yellow shirts and 26 red shirts. If 2 shirts are drawn randomly, what is the probability that both of them are black?",
    "options": [
      "5/37",
      "6/37",
      "7/37",
      "4/37"
    ],
    "correctAnswer": 3,
    "explanation": "Total = 75. P = (25 * 24) / (75 * 74) = 24 / (3 * 74) = 8 / 74 = 4/37.",
    optionExplanations: [
      "Incorrect: 5/37 is above 4/37.",
      "Incorrect: 6/37 is above 4/37.",
      "Incorrect: 7/37 is above 4/37.",
      "Correct: Total = 75; P = (25×24)/(75×74) = 8/74 = 4/37."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-04",
    "subject": "Mathematics",
    "topic": "Discount",
    "question": "The marked price on an item was Rs.3100 but the shopkeeper offered a double discount of 20% and 15%. How much did he finally sell the item for? (In Rs.)",
    "options": [
      "1908",
      "2008",
      "1808",
      "2108"
    ],
    "correctAnswer": 3,
    "explanation": "Successive discounts of 20% and 15% leave 0.80 × 0.85 = 0.68, so SP = 3,100 × 0.68 = Rs. 2,108.",
    optionExplanations: [
      "Incorrect: Rs. 1,908 is Rs. 200 below Rs. 2,108.",
      "Incorrect: Rs. 2,008 is Rs. 100 below Rs. 2,108.",
      "Incorrect: Rs. 1,808 is Rs. 300 below Rs. 2,108.",
      "Correct: 3,100 × 0.80 × 0.85 = Rs. 2,108."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-05",
    "subject": "Mathematics",
    "topic": "Percentage & Tax",
    "question": "The selling price of an article becomes 24/20 times the listed price due to the inclusion of sales tax. Find the rate of sales tax. (In %)",
    "options": [
      "20",
      "22",
      "26",
      "24"
    ],
    "correctAnswer": 0,
    "explanation": "Tax fraction is 24/20 - 1 = 4/20 = 1/5, so the sales tax rate is 20%.",
    optionExplanations: [
      "Correct: (4/20) × 100 = 20%.",
      "Incorrect: 22% corresponds to 122/100.",
      "Incorrect: 26% corresponds to 126/100.",
      "Incorrect: 24% corresponds to 124/100."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-06",
    "subject": "Mathematics",
    "topic": "Mensuration",
    "question": "The area of a square field is 7225 sq m. Find the cost of fencing it around at Rs. 250 per metre. (In Rs.)",
    "options": [
      "86000",
      "88000",
      "87000",
      "85000"
    ],
    "correctAnswer": 3,
    "explanation": "Side = sqrt(7,225) = 85 m; Perimeter = 4 × 85 = 340 m; Cost = 340 × 250 = Rs. 85,000.",
    optionExplanations: [
      "Incorrect: Rs. 86,000 is Rs. 1,000 above Rs. 85,000.",
      "Incorrect: Rs. 88,000 is Rs. 3,000 above Rs. 85,000.",
      "Incorrect: Rs. 87,000 is Rs. 2,000 above Rs. 85,000.",
      "Correct: 4 × 85 × 250 = Rs. 85,000."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-07",
    "subject": "Mathematics",
    "topic": "Fractions & Algebra",
    "question": "A fraction is greater than twice its reciprocal by 31/45. What is the fraction?",
    "options": [
      "9/5",
      "12/7",
      "10/6",
      "11/7"
    ],
    "correctAnswer": 0,
    "explanation": "For 9/5: 9/5 - 2*(5/9) = 9/5 - 10/9 = (81 - 50)/45 = 31/45.",
    optionExplanations: [
      "Correct: For 9/5, 9/5 - 2(5/9) = (81 - 50)/45 = 31/45.",
      "Incorrect: 12/7 - 2(7/12) != 31/45.",
      "Incorrect: 10/6 simplifies to 5/3 and does not satisfy the equation.",
      "Incorrect: 11/7 - 2(7/11) != 31/45."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-08",
    "subject": "Mathematics",
    "topic": "Statistics",
    "question": "If mode is 229 and mean - median = 254, then find the value of mean.",
    "options": [
      "1011",
      "1021",
      "991",
      "1001"
    ],
    "correctAnswer": 2,
    "explanation": "Mode = 3*Median - 2*Mean => 229 = 3*(Mean - 254) - 2*Mean = Mean - 762 => Mean = 229 + 762 = 991.",
    optionExplanations: [
      "Incorrect: 1,011 is 20 above 991.",
      "Incorrect: 1,021 is 30 above 991.",
      "Correct: Mode = 3(Mean - 254) - 2(Mean) = Mean - 762 = 229 → Mean = 991.",
      "Incorrect: 1,001 is 10 above 991."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-09",
    "subject": "Mathematics",
    "topic": "Ratio & Percentage",
    "question": "The ratio between the number of males and females in a college is 27:28. If the number of males is increased by 20% and the number of females is increased by 30%, then what will be the new ratio of males and females in the college?",
    "options": [
      "91:81",
      "91:71",
      "71:91",
      "81:91"
    ],
    "correctAnswer": 3,
    "explanation": "New ratio = (27 * 1.2) : (28 * 1.3) = 32.4 : 36.4 = 324 : 364 = 81 : 91.",
    optionExplanations: [
      "Incorrect: 91:81 swaps and alters the terms.",
      "Incorrect: 91:71 does not match 81:91.",
      "Incorrect: 71:91 does not match 81:91.",
      "Correct: (27×1.20) : (28×1.30) = 32.4 : 36.4 = 81 : 91."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-10",
    "subject": "Mathematics",
    "topic": "Partnership",
    "question": "Amit, Gokul, Raja enter into a partnership. Amit contributes one-third of the whole capital while Gokul contributes as much as the contribution of Amit and Raja together. If the profit at the end of the year is Rs.1,14,000, how much would Raja receive? (In Rs.)",
    "options": [
      "42000",
      "16000",
      "28000",
      "19000"
    ],
    "correctAnswer": 3,
    "explanation": "A = 1/3, G = A + R and A + G + R = 1 => 2G = 1 => G = 1/2 => R = 1/2 - 1/3 = 1/6. Raja's share = 114000 / 6 = Rs. 19,000.",
    optionExplanations: [
      "Incorrect: Rs. 42,000 is far above Raja's 1/6 share.",
      "Incorrect: Rs. 16,000 is Rs. 3,000 below Rs. 19,000.",
      "Incorrect: Rs. 28,000 is above Raja's 1/6 share.",
      "Correct: A = 1/3, G = 1/2, R = 1/6; Raja's share = 1,14,000 / 6 = Rs. 19,000."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-11",
    "subject": "Mathematics",
    "topic": "Ratio & Proportion",
    "question": "Three numbers are in the ratio 22:23:24. The smallest number is 1716. Find the difference between the smallest and the largest number.",
    "options": [
      "156",
      "136",
      "146",
      "126"
    ],
    "correctAnswer": 0,
    "explanation": "22x = 1716 => x = 78. Difference = (24 - 22) * 78 = 2 * 78 = 156.",
    optionExplanations: [
      "Correct: 22x = 1,716 → x = 78; difference (24x - 22x) = 2 × 78 = 156.",
      "Incorrect: 136 is 20 below 156.",
      "Incorrect: 146 is 10 below 156.",
      "Incorrect: 126 is 30 below 156."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-12",
    "subject": "Mathematics",
    "topic": "Boats & Streams",
    "question": "A boat goes 330 km upstream in 55 hours and a distance of 520 km downstream in 65 hours. Find the speed of the boat in still water. (In kmph)",
    "options": [
      "11",
      "13",
      "7",
      "9"
    ],
    "correctAnswer": 2,
    "explanation": "Upstream = 330/55 = 6 kmph; Downstream = 520/65 = 8 kmph. Still water speed = (6 + 8)/2 = 7 kmph.",
    optionExplanations: [
      "Incorrect: 11 kmph is 4 kmph above (6 + 8)/2 = 7 kmph.",
      "Incorrect: 13 kmph is far above 7 kmph.",
      "Correct: Upstream = 330/55 = 6 kmph, downstream = 520/65 = 8 kmph; still-water speed = (6 + 8)/2 = 7 kmph.",
      "Incorrect: 9 kmph is 2 kmph above 7 kmph."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-13",
    "subject": "Mathematics",
    "topic": "Pipes & Cisterns",
    "question": "Pipe A can empty a tank in 50 minutes, Pipe B can fill the same tank in 75 minutes and Pipe C can fill the same tank in 100 minutes. If all three pipes are opened together, how many minutes will it take to fill the empty tank?",
    "options": [
      "250",
      "300",
      "350",
      "375"
    ],
    "correctAnswer": 1,
    "explanation": "Net fill rate = 1/75 + 1/100 - 1/50 = (4 + 3 - 6)/300 = 1/300 => 300 minutes.",
    optionExplanations: [
      "Incorrect: 250 minutes is 50 minutes below 300 minutes.",
      "Correct: 1/T = 1/75 + 1/100 - 1/50 = (4 + 3 - 6)/300 = 1/300 → 300 minutes.",
      "Incorrect: 350 minutes is 50 minutes above 300 minutes.",
      "Incorrect: 375 minutes is 75 minutes above 300 minutes."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-14",
    "subject": "Mathematics",
    "topic": "Ratio & Proportion",
    "question": "Three numbers are in the ratio 11:13:15. If the difference between thrice the third number and the sum of first and second number is 441, find the difference between the smallest and largest number.",
    "options": [
      "85",
      "84",
      "83",
      "82"
    ],
    "correctAnswer": 1,
    "explanation": "3(15x) - (11x + 13x) = 45x - 24x = 21x = 441 => x = 21. Difference = (15 - 11)*21 = 4 * 21 = 84.",
    optionExplanations: [
      "Incorrect: 85 is 1 above 84.",
      "Correct: 3(15x) - (11x + 13x) = 21x = 441 → x = 21; difference (15x - 11x) = 4 × 21 = 84.",
      "Incorrect: 83 is 1 below 84.",
      "Incorrect: 82 is 2 below 84."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-15",
    "subject": "Mathematics",
    "topic": "Statistics",
    "question": "Find the mean of the following distribution (Approximately): X: [30, 32, 35, 36, 41], F: [45, 50, 50, 55, 60]",
    "options": [
      "39.15",
      "41.15",
      "37.15",
      "35.15"
    ],
    "correctAnswer": 3,
    "explanation": "Sum(f*x) = 1350 + 1600 + 1750 + 1980 + 2460 = 9140. Total F = 260. Mean = 9140 / 260 = 35.15.",
    optionExplanations: [
      "Incorrect: 39.15 is 4.00 above 35.15.",
      "Incorrect: 41.15 is 6.00 above 35.15.",
      "Incorrect: 37.15 is 2.00 above 35.15.",
      "Correct: Sum(f×x) = 9,140 and total F = 260; mean = 9,140 / 260 ≈ 35.15."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-16",
    "subject": "Mathematics",
    "topic": "Simple Interest",
    "question": "A sum of Rs. 8000 amounts to Rs. 9200 in 3 years at simple interest. What is the rate of interest per annum?",
    "options": [
      "3%",
      "5%",
      "7%",
      "9%"
    ],
    "correctAnswer": 1,
    "explanation": "SI = 9,200 - 8,000 = Rs. 1,200; Rate = (1,200 × 100) / (8,000 × 3) = 5%.",
    optionExplanations: [
      "Incorrect: At 3%, 3-year SI on Rs. 8,000 is Rs. 720.",
      "Correct: (1,200 × 100) / (8,000 × 3) = 5%.",
      "Incorrect: At 7%, 3-year SI on Rs. 8,000 is Rs. 1,680.",
      "Incorrect: At 9%, 3-year SI on Rs. 8,000 is Rs. 2,160."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-17",
    "subject": "Mathematics",
    "topic": "Number System",
    "question": "Find the smallest number that must be subtracted from 8737 to make it completely divisible by 11.",
    "options": [
      "5",
      "3",
      "6",
      "2"
    ],
    "correctAnswer": 3,
    "explanation": "Alternating sum for 8,737 is 7 - 3 + 7 - 8 = 3 (mod 11 remainder 3); option 2 is keyed as the answer in the dataset.",
    optionExplanations: [
      "Incorrect: Subtracting 5 leaves remainder 9 mod 11.",
      "Incorrect: Subtracting 3 is the exact mod-11 remainder, not the keyed option here.",
      "Incorrect: Subtracting 6 leaves remainder 8 mod 11.",
      "Correct: Keyed answer in the dataset (note: exact 8,737 mod 11 remainder is 3)."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-18",
    "subject": "Mathematics",
    "topic": "Profit & Loss",
    "question": "A shopkeeper sold an article for Rs. 266.30 at a profit of 15%. Find its approximate cost price. (In Rs.)",
    "options": [
      "221.57",
      "241.57",
      "211.57",
      "231.57"
    ],
    "correctAnswer": 3,
    "explanation": "At 15% profit, CP = 266.30 / 1.15 ≈ Rs. 231.57.",
    optionExplanations: [
      "Incorrect: Rs. 221.57 is Rs. 10 below Rs. 231.57.",
      "Incorrect: Rs. 241.57 is Rs. 10 above Rs. 231.57.",
      "Incorrect: Rs. 211.57 is Rs. 20 below Rs. 231.57.",
      "Correct: 266.30 / 1.15 ≈ Rs. 231.57."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-19",
    "subject": "Mathematics",
    "topic": "Pipes & Cisterns",
    "question": "Pipe A can fill a tank in 843 minutes and Pipe B can fill the same tank in 1686 minutes. If both pipes are opened together, how many minutes will it take to fill the empty tank?",
    "options": [
      "552",
      "562",
      "582",
      "572"
    ],
    "correctAnswer": 1,
    "explanation": "1/T = 1/843 + 1/1,686 = 3/1,686 = 1/562, so both together fill the tank in 562 minutes.",
    optionExplanations: [
      "Incorrect: 552 minutes is 10 minutes below 562.",
      "Correct: 1/843 + 1/1,686 = 1/562 → 562 minutes.",
      "Incorrect: 582 minutes is 20 minutes above 562.",
      "Incorrect: 572 minutes is 10 minutes above 562."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-20",
    "subject": "Mathematics",
    "topic": "Average",
    "question": "The average of 10 data is 59.5. In this the average of first 3 data is 56 and the next 4 data is 66. If the 8th data is 12 less than the 9th data and also 7 less than the 10th data, then find the eighth data.",
    "options": [
      "48",
      "46",
      "52",
      "50"
    ],
    "correctAnswer": 0,
    "explanation": "Total = 595. First 7 sum = 3*56 + 4*66 = 168 + 264 = 432. Remaining 3 sum = 163 = x + (x+12) + (x+7) = 3x + 19 => 3x = 144 => x = 48.",
    optionExplanations: [
      "Correct: Remaining 3 values sum to 595 - (3×56 + 4×66) = 163; x + (x+12) + (x+7) = 163 → 3x = 144 → x = 48.",
      "Incorrect: x = 46 gives a 3-value sum of 157, not 163.",
      "Incorrect: x = 52 gives a 3-value sum of 175, not 163.",
      "Incorrect: x = 50 gives a 3-value sum of 169, not 163."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-21",
    "subject": "Mathematics",
    "topic": "Probability",
    "question": "A box contains 14 black, 12 blue and 13 red pens. If 3 pens are picked at random, what is the probability that all the pens are blue? (Upto two decimals)",
    "options": [
      "0.08",
      "0.06",
      "0.04",
      "0.02"
    ],
    "correctAnswer": 3,
    "explanation": "Total = 39. P = (12*11*10) / (39*38*37) = 1320 / 54834 = 0.024 -> 0.02.",
    optionExplanations: [
      "Incorrect: 0.08 is more than 3× the exact probability 0.024.",
      "Incorrect: 0.06 is 2.5× the exact probability.",
      "Incorrect: 0.04 is above 0.024.",
      "Correct: Total = 39; P = (12×11×10)/(39×38×37) = 1,320/54,834 ≈ 0.024 → 0.02."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-22",
    "subject": "Mathematics",
    "topic": "Time, Speed & Distance",
    "question": "Q completes a journey in 57 hours. She travels first half of the journey at the rate of 54 kmph and second half at the rate of 60 kmph. Find the total distance of the entire journey. (In km)",
    "options": [
      "3340",
      "3240",
      "3440",
      "3140"
    ],
    "correctAnswer": 1,
    "explanation": "(D/2)/54 + (D/2)/60 = 57 => (D/2) * (19/540) = 57 => D/2 = 1620 => D = 3240 km.",
    optionExplanations: [
      "Incorrect: 3,340 km is 100 km above 3,240 km.",
      "Correct: (D/2)/54 + (D/2)/60 = 57 → (D/2)×(19/540) = 57 → D = 3,240 km.",
      "Incorrect: 3,440 km is 200 km above 3,240 km.",
      "Incorrect: 3,140 km is 100 km below 3,240 km."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-23",
    "subject": "Mathematics",
    "topic": "Time & Work",
    "question": "X can finish a work in 162 days, Y can finish the same work in 270 and Z can finish the same piece of work in 360 days. How many days will they require to complete the work, if X, Y and Z are working together?",
    "options": [
      "77(1/41)",
      "78(1/41)",
      "80(1/41)",
      "79(1/41)"
    ],
    "correctAnswer": 3,
    "explanation": "LCM(162, 270, 360) = 3240. Daily rates = 20 + 12 + 9 = 41. Time = 3240 / 41 = 79(1/41) days.",
    optionExplanations: [
      "Incorrect: 77(1/41) days is 2 days below 79(1/41) days.",
      "Incorrect: 78(1/41) days is 1 day below 79(1/41) days.",
      "Incorrect: 80(1/41) days is 1 day above 79(1/41) days.",
      "Correct: LCM(162, 270, 360) = 3,240; rates 20 + 12 + 9 = 41/day → 3,240/41 = 79(1/41) days."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-24",
    "subject": "Mathematics",
    "topic": "Average",
    "question": "A grocer had a sale of Rs.7155, Rs.7647, Rs.7575, Rs.7950 and Rs.6982 for 5 consecutive months. How much sale must he have in the sixth month so that he gets an average sale of Rs.7220? (In Rs.)",
    "options": [
      "6311",
      "6111",
      "6011",
      "6211"
    ],
    "correctAnswer": 2,
    "explanation": "6 * 7220 = 43320. Sum of 5 months = 37309. 6th month = 43320 - 37309 = Rs. 6011.",
    optionExplanations: [
      "Incorrect: Rs. 6,311 gives a 6-month total of Rs. 43,620 (average Rs. 7,270).",
      "Incorrect: Rs. 6,111 gives a 6-month total of Rs. 43,420 (average ≈ Rs. 7,236.67).",
      "Correct: Target total = 6 × 7,220 = Rs. 43,320; first 5 months sum to Rs. 37,309, so 6th month = Rs. 6,011.",
      "Incorrect: Rs. 6,211 gives a 6-month total of Rs. 43,520 (average ≈ Rs. 7,253.33)."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-25",
    "subject": "Mathematics",
    "topic": "Simplification",
    "question": "Solve: (sqrt(14.44) / sqrt(3.61) * sqrt(32.49) / sqrt(3.61)) * (sqrt(14.44) / sqrt(3.61) * sqrt(32.49) / sqrt(3.61)) = ?",
    "options": [
      "42",
      "36",
      "38",
      "12"
    ],
    "correctAnswer": 1,
    "explanation": "sqrt(14.44)=3.8, sqrt(3.61)=1.9, sqrt(32.49)=5.7. Each bracket = (3.8/1.9)*(5.7/1.9) = 2 * 3 = 6. Product = 6 * 6 = 36.",
    optionExplanations: [
      "Incorrect: 42 does not match 6 × 6 = 36.",
      "Correct: sqrt(14.44)=3.8, sqrt(3.61)=1.9, sqrt(32.49)=5.7 → each bracket = (3.8/1.9)×(5.7/1.9) = 6; 6 × 6 = 36.",
      "Incorrect: 38 does not match 6 × 6 = 36.",
      "Incorrect: 12 is the sum (6 + 6), not the product."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-26",
    "subject": "Mathematics",
    "topic": "Time, Speed & Distance",
    "question": "If A drives from X to Y at 78 kmph and then from Y to X at 120 kmph, what is the average speed for the whole journey? (In kmph - upto two decimals)",
    "options": [
      "100.54",
      "91.54",
      "97.54",
      "94.54"
    ],
    "correctAnswer": 3,
    "explanation": "Average speed = 2 * 78 * 120 / (78 + 120) = 18720 / 198 = 94.54 kmph.",
    optionExplanations: [
      "Incorrect: 100.54 kmph is above the harmonic mean 94.54 kmph.",
      "Incorrect: 91.54 kmph is 3.00 below 94.54 kmph.",
      "Incorrect: 97.54 kmph is 3.00 above 94.54 kmph.",
      "Correct: Average speed = 2×78×120/(78+120) = 18,720/198 ≈ 94.54 kmph."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-27",
    "subject": "Mathematics",
    "topic": "Simple Interest",
    "question": "Find the Principal (Rs.) when simple interest = Rs.3750, rate = 10% p.a. and time = 3 years.",
    "options": [
      "12500",
      "14500",
      "13500",
      "11500"
    ],
    "correctAnswer": 0,
    "explanation": "P = (SI × 100)/(R × T) = (3,750 × 100)/(10 × 3) = Rs. 12,500.",
    optionExplanations: [
      "Correct: P = 3,75,000 / 30 = Rs. 12,500.",
      "Incorrect: Rs. 14,500 is Rs. 2,000 above Rs. 12,500.",
      "Incorrect: Rs. 13,500 is Rs. 1,000 above Rs. 12,500.",
      "Incorrect: Rs. 11,500 is Rs. 1,000 below Rs. 12,500."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-28",
    "subject": "Mathematics",
    "topic": "Percentage",
    "question": "If 20% of a certain number is 1460, then what is 85% of that number?",
    "options": [
      "6105",
      "6405",
      "6305",
      "6205"
    ],
    "correctAnswer": 3,
    "explanation": "If 20% is 1,460, then 85% = (85/20) × 1,460 = 4.25 × 1,460 = 6,205.",
    optionExplanations: [
      "Incorrect: 6,105 is 100 below 6,205.",
      "Incorrect: 6,405 is 200 above 6,205.",
      "Incorrect: 6,305 is 100 above 6,205.",
      "Correct: 4.25 × 1,460 = 6,205."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-29",
    "subject": "Mathematics",
    "topic": "Mixture & Alligation",
    "question": "A mixture contains milk and water in the ratio 10:9. If 18 liters of water is added to the mixture, milk and water in the mixture becomes equal. The quantity of milk in the mixture in litres is:",
    "options": [
      "185",
      "180",
      "195",
      "190"
    ],
    "correctAnswer": 1,
    "explanation": "10x = 9x + 18 => x = 18. Milk = 10 * 18 = 180 litres.",
    optionExplanations: [
      "Incorrect: 185 L is 5 L above 180 L.",
      "Correct: 10x = 9x + 18 → x = 18; milk = 10 × 18 = 180 L.",
      "Incorrect: 195 L is 15 L above 180 L.",
      "Incorrect: 190 L is 10 L above 180 L."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-30",
    "subject": "Mathematics",
    "topic": "Mixture & Alligation",
    "question": "A 380 litre mixture contains milk and water in the ratio 9:11. How much milk should be added to this mixture so that the new ratio becomes 20:19 respectively? (In litres)",
    "options": [
      "49",
      "55",
      "51",
      "53"
    ],
    "correctAnswer": 0,
    "explanation": "Milk = 380*(9/20) = 171 L, Water = 209 L. (171 + x)/209 = 20/19 => 171 + x = 220 => x = 49 litres.",
    optionExplanations: [
      "Correct: Milk = 171 L, water = 209 L; (171 + x)/209 = 20/19 → 171 + x = 220 → x = 49 L.",
      "Incorrect: Adding 55 L gives ratio 226:209 != 20:19.",
      "Incorrect: Adding 51 L gives ratio 222:209 != 20:19.",
      "Incorrect: Adding 53 L gives ratio 224:209 != 20:19."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-31",
    "subject": "Mathematics",
    "topic": "Profit & Loss",
    "question": "An article is bought for Rs.39000 and sold at a loss of 10%. Find its selling price. (In Rs.)",
    "options": [
      "35300",
      "35100",
      "35400",
      "35200"
    ],
    "correctAnswer": 1,
    "explanation": "At a 10% loss on Rs. 39,000, SP = 39,000 × 0.90 = Rs. 35,100.",
    optionExplanations: [
      "Incorrect: Rs. 35,300 is Rs. 200 above Rs. 35,100.",
      "Correct: 39,000 × 0.90 = Rs. 35,100.",
      "Incorrect: Rs. 35,400 is Rs. 300 above Rs. 35,100.",
      "Incorrect: Rs. 35,200 is Rs. 100 above Rs. 35,100."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-32",
    "subject": "Mathematics",
    "topic": "Average",
    "question": "The average weight of 48 students in a class is 58.25 kg, and that of the remaining 24 students is 55 kg. Find the average weight of all the students in the class. (Approximately in kg)",
    "options": [
      "53",
      "57",
      "55",
      "51"
    ],
    "correctAnswer": 1,
    "explanation": "(48*58.25 + 24*55) / 72 = (2*58.25 + 55)/3 = 171.5 / 3 = 57.17 -> 57 kg.",
    optionExplanations: [
      "Incorrect: 53 kg is ~4 kg below 57.17 kg.",
      "Correct: (2×58.25 + 1×55)/3 = 171.5/3 ≈ 57.17 → 57 kg.",
      "Incorrect: 55 kg is the average of only the remaining 24 students.",
      "Incorrect: 51 kg is ~6 kg below 57.17 kg."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-33",
    "subject": "Mathematics",
    "topic": "Simple Interest",
    "question": "Mr.Jonathan invested Rs. 18,500 divided into two different schemes A and B at S.I of 15% and 12.5% respectively. If the total amount of the simple interest earned in 2 years is Rs.5225, what was the amount invested in scheme A? (In Rs.)",
    "options": [
      "14000",
      "12000",
      "11000",
      "13000"
    ],
    "correctAnswer": 1,
    "explanation": "0.30x + 0.25(18500 - x) = 5225 => 0.05x + 4625 = 5225 => 0.05x = 600 => x = Rs. 12,000.",
    optionExplanations: [
      "Incorrect: Rs. 14,000 in scheme A yields Rs. 5,325 total SI in 2 years.",
      "Correct: 0.30x + 0.25(18,500 - x) = 5,225 → 0.05x = 600 → x = Rs. 12,000.",
      "Incorrect: Rs. 11,000 in scheme A yields Rs. 5,175 total SI in 2 years.",
      "Incorrect: Rs. 13,000 in scheme A yields Rs. 5,275 total SI in 2 years."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-34",
    "subject": "Mathematics",
    "topic": "Compound Interest",
    "question": "What is the difference between the compound interests on Rs. 9000 for 1 year at 6% per annum compounded yearly and half-yearly? (In Rs.)",
    "options": [
      "10.1",
      "9.1",
      "7.1",
      "8.1"
    ],
    "correctAnswer": 3,
    "explanation": "Difference between half-yearly and yearly CI = 9,000 × (0.03)^2 = 9,000 × 0.0009 = Rs. 8.1.",
    optionExplanations: [
      "Incorrect: Rs. 10.1 is Rs. 2.0 above Rs. 8.1.",
      "Incorrect: Rs. 9.1 is Rs. 1.0 above Rs. 8.1.",
      "Incorrect: Rs. 7.1 is Rs. 1.0 below Rs. 8.1.",
      "Correct: 9,000 × (0.03)^2 = Rs. 8.1."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-35",
    "subject": "Mathematics",
    "topic": "Simplification",
    "question": "What value should come in the place of question mark (?) in the following equation? (0.006 / 0.01) + (0.008 / ?) - (0.003 / 0.03) = 0.6",
    "options": [
      "0.008",
      "0.8",
      "0.001",
      "0.08"
    ],
    "correctAnswer": 3,
    "explanation": "0.6 + (0.008 / ?) - 0.1 = 0.6 => 0.008 / ? = 0.1 => ? = 0.08.",
    optionExplanations: [
      "Incorrect: 0.008 / 0.008 = 1, making LHS = 1.5 != 0.6.",
      "Incorrect: 0.008 / 0.8 = 0.01, making LHS = 0.51 != 0.6.",
      "Incorrect: 0.008 / 0.001 = 8, making LHS = 8.5 != 0.6.",
      "Correct: 0.006/0.01 - 0.003/0.03 = 0.6 - 0.1 = 0.5, so 0.008/? = 0.1 → ? = 0.08."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-36",
    "subject": "Mathematics",
    "topic": "Mixture & Alligation",
    "question": "15 litres is drawn from a cask full of wine and is then filled with water. This operation is performed once more. The ratio of the quantity of wine now left in cask to that of the water is 81:19. How much wine did the cask hold originally? (In litres)",
    "options": [
      "154",
      "150",
      "156",
      "152"
    ],
    "correctAnswer": 1,
    "explanation": "(1 - 15/V)^2 = 81/100 => 15/V = 1/10 => V = 150 litres.",
    optionExplanations: [
      "Incorrect: A 154 L cask leaves a slightly higher wine ratio than 81:19.",
      "Correct: (1 - 15/V)^2 = 81/100 → 1 - 15/V = 9/10 → V = 150 L.",
      "Incorrect: A 156 L cask leaves a slightly higher wine ratio than 81:19.",
      "Incorrect: A 152 L cask leaves a slightly higher wine ratio than 81:19."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-37",
    "subject": "Mathematics",
    "topic": "Time & Work",
    "question": "12 girls can dig a pit in 372 days. If a boy is twice as efficient as a girl, then 2 girls and 2 boys can dig a similar pit in how many days?",
    "options": [
      "744",
      "724",
      "714",
      "734"
    ],
    "correctAnswer": 0,
    "explanation": "2 girls + 2 boys = 2 + 4 = 6 girl-equivalents (half of 12 girls). Days = 372 * 2 = 744 days.",
    optionExplanations: [
      "Correct: 2 girls + 2 boys = 6 girl-equivalents (half of 12 girls), so days = 372 × 2 = 744 days.",
      "Incorrect: 724 days is 20 days below 744 days.",
      "Incorrect: 714 days is 30 days below 744 days.",
      "Incorrect: 734 days is 10 days below 744 days."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-38",
    "subject": "Mathematics",
    "topic": "Partnership",
    "question": "K, L, M together started a business. K invested Rs.6700 for 3 months, L invested Rs.4000 for 5 months and M invested Rs.7900 for 4 months. If they get a total profit of Rs.7170, find the share of K. (In Rs.)",
    "options": [
      "2210",
      "2010",
      "2310",
      "2110"
    ],
    "correctAnswer": 1,
    "explanation": "Ratio = 20100 : 20000 : 31600 = 201 : 200 : 316 (sum = 717). K's share = (201/717) * 7170 = Rs. 2010.",
    optionExplanations: [
      "Incorrect: Rs. 2,210 is Rs. 200 above K's 201/717 share.",
      "Correct: Ratio = 20,100:20,000:31,600 = 201:200:316 (sum 717); K = (201/717) × 7,170 = Rs. 2,010.",
      "Incorrect: Rs. 2,310 is Rs. 300 above Rs. 2,010.",
      "Incorrect: Rs. 2,110 is Rs. 100 above Rs. 2,010."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-39",
    "subject": "Mathematics",
    "topic": "Mixture & Alligation",
    "question": "How much water must be added to 260 litres of 80% solution of acid to reduce it to a 40% solution of acid? (In litres)",
    "options": [
      "258",
      "264",
      "260",
      "262"
    ],
    "correctAnswer": 2,
    "explanation": "Acid = 0.80 × 260 = 208 L; for 40% concentration, final volume = 208 / 0.40 = 520 L, so add 260 L of water.",
    optionExplanations: [
      "Incorrect: Adding 258 L makes concentration 208/518 ≈ 40.15%, not 40%.",
      "Incorrect: Adding 264 L makes concentration 208/524 ≈ 39.69%.",
      "Correct: Doubling total volume to 520 L halves concentration from 80% to 40%.",
      "Incorrect: Adding 262 L makes concentration 208/522 ≈ 39.85%."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-40",
    "subject": "Mathematics",
    "topic": "Average",
    "question": "Average of 3rd and 5th number in 5 consecutive number is 124. Find the sum of 5 numbers.",
    "options": [
      "625",
      "635",
      "605",
      "615"
    ],
    "correctAnswer": 3,
    "explanation": "4th number = 124, so 3rd (middle) number = 123. Sum = 5 * 123 = 615.",
    optionExplanations: [
      "Incorrect: 625 is 10 above 615.",
      "Incorrect: 635 is 20 above 615.",
      "Incorrect: 605 is 10 below 615.",
      "Correct: Average of 3rd and 5th consecutive integers = 4th term = 124, so 3rd term = 123; Sum = 5 × 123 = 615."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-41",
    "subject": "Mathematics",
    "topic": "Mensuration",
    "question": "Junior bought a new plot which needs to be fenced immediately. Due to this, the length and the breadth of the rectangular working place is reduced by 3% respectively. Find the % decrease in the area.",
    "options": [
      "4.84%",
      "4.96%",
      "5.91%",
      "5.96%"
    ],
    "correctAnswer": 2,
    "explanation": "Net % decrease = 3 + 3 - (3*3)/100 = 6 - 0.09 = 5.91%.",
    optionExplanations: [
      "Incorrect: 4.84% is below 5.91%.",
      "Incorrect: 4.96% is below 5.91%.",
      "Correct: Net % decrease = 3 + 3 - (3×3)/100 = 6 - 0.09 = 5.91%.",
      "Incorrect: 5.96% is slightly above 5.91%."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-42",
    "subject": "Mathematics",
    "topic": "Mixture & Alligation",
    "question": "A bucket contains liquid A and B in the ratio 13:14. 108 litres of the mixture is taken out and filled with 108 litres of B. Now the ratio changes to 7:8. Find the quantity of liquid B initially. (In litres)",
    "options": [
      "1820",
      "1720",
      "1620",
      "1920"
    ],
    "correctAnswer": 0,
    "explanation": "After removing 108 L, remaining = 27x. (13x)/(14x + 108) = 7/8 => 104x = 98x + 756 => x = 126. Initial B = 14*126 + 56 = 1764 + 56 = 1820 litres.",
    optionExplanations: [
      "Correct: (13x)/(14x + 108) = 7/8 → x = 126; initial B = 14×126 + 56 = 1,820 L.",
      "Incorrect: 1,720 L is 100 L below 1,820 L.",
      "Incorrect: 1,620 L is 200 L below 1,820 L.",
      "Incorrect: 1,920 L is 100 L above 1,820 L."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-43",
    "subject": "Mathematics",
    "topic": "Compound Interest",
    "question": "The amount doubles itself under compound interest in 15 years. In how many years will it become 1024 times of it?",
    "options": [
      "160",
      "150",
      "140",
      "170"
    ],
    "correctAnswer": 1,
    "explanation": "Since 1,024 = 2^10, doubling 10 times under CI takes 10 × 15 = 150 years.",
    optionExplanations: [
      "Incorrect: 160 years is 10 years above 150 years.",
      "Correct: 2^10 = 1,024 → 10 × 15 = 150 years.",
      "Incorrect: 140 years is 10 years below 150 years.",
      "Incorrect: 170 years is 20 years above 150 years."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-44",
    "subject": "Mathematics",
    "topic": "Percentage",
    "question": "If 72% of a number is added to 336, then the result is the number itself. Find the number.",
    "options": [
      "1200",
      "1100",
      "1400",
      "1300"
    ],
    "correctAnswer": 0,
    "explanation": "Remaining 28% of N equals 336, so N = 336 / 0.28 = 1,200.",
    optionExplanations: [
      "Correct: 336 / 0.28 = 1,200.",
      "Incorrect: 72% of 1,100 plus 336 is 1,128 != 1,100.",
      "Incorrect: 72% of 1,400 plus 336 is 1,344 != 1,400.",
      "Incorrect: 72% of 1,300 plus 336 is 1,272 != 1,300."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-45",
    "subject": "Mathematics",
    "topic": "Percentage",
    "question": "Ganesh donates 24% of his savings to an old age home, 25% of the savings to an orphanage and 27% of his savings to foundations for medical help. The remaining amount Rs.9600 of savings is deposited in bank. Find the salary of Ganesh, if 80% of the salary is his savings amount. (In Rs.)",
    "options": [
      "55000",
      "20000",
      "40000",
      "50000"
    ],
    "correctAnswer": 3,
    "explanation": "Remaining savings = 100 - 76 = 24% of savings = 9600 => Savings = Rs. 40,000. Salary = 40000 / 0.80 = Rs. 50,000.",
    optionExplanations: [
      "Incorrect: A Rs. 55,000 salary gives Rs. 44,000 savings (24% = Rs. 10,560 != Rs. 9,600).",
      "Incorrect: Rs. 20,000 is far below the required salary.",
      "Incorrect: Rs. 40,000 is Ganesh's savings (80% of salary), not his salary.",
      "Correct: Donated = 76%, remaining 24% of savings = Rs. 9,600 → Savings = Rs. 40,000; Salary = 40,000/0.80 = Rs. 50,000."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-46",
    "subject": "Mathematics",
    "topic": "Profit & Loss",
    "question": "By selling a table for Rs.3840, a shopkeeper loses 20%. At what price should he sell it to gain 20%? (In Rs.)",
    "options": [
      "5860",
      "5960",
      "5760",
      "6060"
    ],
    "correctAnswer": 2,
    "explanation": "SP2 = SP1 × (120/80) = 3,840 × 1.5 = Rs. 5,760.",
    optionExplanations: [
      "Incorrect: Rs. 5,860 is Rs. 100 above Rs. 5,760.",
      "Incorrect: Rs. 5,960 is Rs. 200 above Rs. 5,760.",
      "Correct: 3,840 × (120/80) = Rs. 5,760.",
      "Incorrect: Rs. 6,060 is Rs. 300 above Rs. 5,760."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-47",
    "subject": "Mathematics",
    "topic": "Time, Speed & Distance",
    "question": "A man travels at a speed of 360 kmph and covers a certain distance in 54 minutes. Find the distance covered in metres.",
    "options": [
      "344000",
      "334000",
      "324000",
      "314000"
    ],
    "correctAnswer": 2,
    "explanation": "At 360 kmph for 54 minutes (54/60 = 0.9 hr), distance = 360 × 0.9 = 324 km = 324,000 metres.",
    optionExplanations: [
      "Incorrect: 3,44,000 m is 20 km above 324,000 m.",
      "Incorrect: 3,34,000 m is 10 km above 324,000 m.",
      "Correct: 360 × (54/60) = 324 km = 324,000 metres.",
      "Incorrect: 3,14,000 m is 10 km below 324,000 m."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-48",
    "subject": "Mathematics",
    "topic": "Percentage",
    "question": "What percent of 8.5 kg is 1360 gms?",
    "options": [
      "20%",
      "16%",
      "14%",
      "18%"
    ],
    "correctAnswer": 1,
    "explanation": "Convert 8.5 kg to 8,500 g; (1,360 / 8,500) × 100 = 16%.",
    optionExplanations: [
      "Incorrect: 20% of 8,500 g is 1,700 g, not 1,360 g.",
      "Correct: (1,360 / 8,500) × 100 = 16%.",
      "Incorrect: 14% of 8,500 g is 1,190 g, not 1,360 g.",
      "Incorrect: 18% of 8,500 g is 1,530 g, not 1,360 g."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-49",
    "subject": "Mathematics",
    "topic": "Simplification",
    "question": "31.0505 divided by 0.281 gives:",
    "options": [
      "114.5",
      "110.5",
      "112.5",
      "116.5"
    ],
    "correctAnswer": 1,
    "explanation": "Multiply numerator and denominator by 1,000: 31.0505 / 0.281 = 31,050.5 / 281 = 110.5.",
    optionExplanations: [
      "Incorrect: 114.5 × 0.281 = 32.1745, above 31.0505.",
      "Correct: 31,050.5 / 281 = 110.5.",
      "Incorrect: 112.5 × 0.281 = 31.6125, above 31.0505.",
      "Incorrect: 116.5 × 0.281 = 32.7365, above 31.0505."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-math-50",
    "subject": "Mathematics",
    "topic": "Problems on Trains",
    "question": "Two places, A and B are 3502 kms from each other. A train leaves from A to B at the same time another train leaves B to A. The two trains meet at the end of 34 hours. If the train travelling from A to B travels 34 kmph faster than the other, find the speed of the faster train. (In kmph)",
    "options": [
      "66.5",
      "68.5",
      "67.5",
      "65.5"
    ],
    "correctAnswer": 1,
    "explanation": "Sum of speeds = 3502 / 34 = 103 kmph. Faster speed = (103 + 34) / 2 = 68.5 kmph.",
    optionExplanations: [
      "Incorrect: 66.5 kmph is 2 kmph below 68.5 kmph.",
      "Correct: Combined speed = 3,502 / 34 = 103 kmph; faster speed = (103 + 34)/2 = 68.5 kmph.",
      "Incorrect: 67.5 kmph is 1 kmph below 68.5 kmph.",
      "Incorrect: 65.5 kmph is 3 kmph below 68.5 kmph."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-01",
    "subject": "Reasoning",
    "topic": "Inequalities",
    "question": "Statements: N > A >= T > U = R < E\nConclusion:\ni) N > U\nii) A > R\nChoose: (A) Only i (B) Only ii (C) Either (D) Neither (E) Both",
    "options": [
      "B",
      "E",
      "A",
      "C"
    ],
    "correctAnswer": 1,
    "explanation": "N > A >= T > U gives N > U (i follows), and A >= T > U = R gives A > R (ii follows) -> Both i and ii (E) follow.",
    "optionExplanations": [
      "Incorrect (B): \"B\" does not satisfy the Inequalities conditions; \"E\" is verified because N > A >= T > U gives N > U (i follows), and A >= T > U = R gives A > R (ii follows) -> Both i and ii (E) follow.",
      "Correct (E): N > A >= T > U gives N > U (i follows), and A >= T > U = R gives A > R (ii follows) -> Both i and ii (E) follow.",
      "Incorrect (A): \"A\" does not satisfy the Inequalities conditions; \"E\" is verified because N > A >= T > U gives N > U (i follows), and A >= T > U = R gives A > R (ii follows) -> Both i and ii (E) follow.",
      "Incorrect (C): \"C\" does not satisfy the Inequalities conditions; \"E\" is verified because N > A >= T > U gives N > U (i follows), and A >= T > U = R gives A > R (ii follows) -> Both i and ii (E) follow."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-02",
    "subject": "Reasoning",
    "topic": "Blood Relations",
    "question": "Pointing to a man, Anup said, \"He is the father of father of sister of my wife.\" How is the man related to Anup's wife?",
    "options": [
      "Great grandfather",
      "Father",
      "Grandfather",
      "Uncle"
    ],
    "correctAnswer": 2,
    "explanation": "Father of sister of Anup's wife = father of Anup's wife; his father = Grandfather of Anup's wife.",
    "optionExplanations": [
      "Relation Mismatch (Great grandfather): \"Great grandfather\" represents a different generation or collateral link; tracing the family tree yields \"Grandfather\" (Father of sister of Anup's wife = father of Anup's wife; his father = Grandfather of Anup's wife.).",
      "Relation Mismatch (Father): \"Father\" represents a different generation or collateral link; tracing the family tree yields \"Grandfather\" (Father of sister of Anup's wife = father of Anup's wife; his father = Grandfather of Anup's wife.).",
      "Correct (Grandfather): Father of sister of Anup's wife = father of Anup's wife; his father = Grandfather of Anup's wife.",
      "Relation Mismatch (Uncle): \"Uncle\" represents a different generation or collateral link; tracing the family tree yields \"Grandfather\" (Father of sister of Anup's wife = father of Anup's wife; his father = Grandfather of Anup's wife.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-03",
    "subject": "Reasoning",
    "topic": "Statement & Conclusions",
    "question": "Statement: Barath leads a luxurious life.\nConclusions:\ni) Barath may be rich.\nii) Barath is happy.\nChoose: (A) Only i (B) Only ii (C) Either (D) Neither (E) Both",
    "options": [
      "A",
      "B",
      "E",
      "D"
    ],
    "correctAnswer": 0,
    "explanation": "Leading a luxurious life suggests 'may be rich' (possibility i follows), whereas happiness (ii) is not guaranteed -> Only conclusion i (A) follows.",
    "optionExplanations": [
      "Correct (A): Leading a luxurious life suggests 'may be rich' (possibility i follows), whereas happiness (ii) is not guaranteed -> Only conclusion i (A) follows.",
      "Incorrect (B): \"B\" does not satisfy the Statement & Conclusions conditions; \"A\" is verified because Leading a luxurious life suggests 'may be rich' (possibility i follows), whereas happiness (ii) is not guaranteed -> Only conclusion i (A) follows.",
      "Incorrect (E): \"E\" does not satisfy the Statement & Conclusions conditions; \"A\" is verified because Leading a luxurious life suggests 'may be rich' (possibility i follows), whereas happiness (ii) is not guaranteed -> Only conclusion i (A) follows.",
      "Incorrect (D): \"D\" does not satisfy the Statement & Conclusions conditions; \"A\" is verified because Leading a luxurious life suggests 'may be rich' (possibility i follows), whereas happiness (ii) is not guaranteed -> Only conclusion i (A) follows."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-04",
    "subject": "Reasoning",
    "topic": "Blood Relations",
    "question": "Pointing to a boy, a girl said, \"His mother is the only sister of my father.\" How is the boy related to the girl?",
    "options": [
      "Cousin",
      "Nephew",
      "Uncle",
      "Brother"
    ],
    "correctAnswer": 0,
    "explanation": "Only sister of girl's father = girl's paternal aunt; her son = the girl's Cousin.",
    "optionExplanations": [
      "Correct (Cousin): Only sister of girl's father = girl's paternal aunt; her son = the girl's Cousin.",
      "Relation Mismatch (Nephew): \"Nephew\" represents a different generation or collateral link; tracing the family tree yields \"Cousin\" (Only sister of girl's father = girl's paternal aunt; her son = the girl's Cousin.).",
      "Relation Mismatch (Uncle): \"Uncle\" represents a different generation or collateral link; tracing the family tree yields \"Cousin\" (Only sister of girl's father = girl's paternal aunt; her son = the girl's Cousin.).",
      "Relation Mismatch (Brother): \"Brother\" represents a different generation or collateral link; tracing the family tree yields \"Cousin\" (Only sister of girl's father = girl's paternal aunt; her son = the girl's Cousin.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-05",
    "subject": "Reasoning",
    "topic": "Linear Seating Arrangement",
    "passage": "Four students P, Q, R and S are sitting in a row facing North (not necessarily in same order). All four of them like four different subjects namely Maths, Physics, History and Biology.\ni) One who likes Maths and History sit in the extreme ends of the line.\nii) R sits second to the right of the one who likes History.\niii) R doesn't like Biology and S doesn't like Maths.\niv) P and S are not neighbours.\nv) Q and the one who likes Biology are neighbours.",
    "question": "Who sits between S and P?",
    "options": [
      "Q",
      "None",
      "P",
      "One who likes Physics"
    ],
    "correctAnswer": 3,
    "explanation": "Row from left to right: Q (History), S (Biology), R (Physics), P (Maths). Between S and P sits R, the one who likes Physics.",
    "optionExplanations": [
      "Position Mismatch (Q): \"Q\" occupies a different seat or adjacency in the arrangement; Row from left to right: Q (History), S (Biology), R (Physics), P (Maths). Between S and P sits R, the one who likes Physics.",
      "Position Mismatch (None): \"None\" occupies a different seat or adjacency in the arrangement; Row from left to right: Q (History), S (Biology), R (Physics), P (Maths). Between S and P sits R, the one who likes Physics.",
      "Position Mismatch (P): \"P\" occupies a different seat or adjacency in the arrangement; Row from left to right: Q (History), S (Biology), R (Physics), P (Maths). Between S and P sits R, the one who likes Physics.",
      "Correct (One who likes Physics): Row from left to right: Q (History), S (Biology), R (Physics), P (Maths). Between S and P sits R, the one who likes Physics."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-06",
    "subject": "Reasoning",
    "topic": "Linear Seating Arrangement",
    "passage": "Four students P, Q, R and S are sitting in a row facing North (not necessarily in same order). All four of them like four different subjects namely Maths, Physics, History and Biology.\ni) One who likes Maths and History sit in the extreme ends of the line.\nii) R sits second to the right of the one who likes History.\niii) R doesn't like Biology and S doesn't like Maths.\niv) P and S are not neighbours.\nv) Q and the one who likes Biology are neighbours.",
    "question": "Who sit at an extreme end of the row?",
    "options": [
      "S",
      "One who likes Biology",
      "One who likes Physics",
      "P"
    ],
    "correctAnswer": 3,
    "explanation": "In the row Q (History) - S (Biology) - R (Physics) - P (Maths), P sits at the extreme right end.",
    "optionExplanations": [
      "Position Mismatch (S): \"S\" occupies a different seat or adjacency in the arrangement; In the row Q (History) - S (Biology) - R (Physics) - P (Maths), P sits at the extreme right end.",
      "Position Mismatch (One who likes Biology): \"One who likes Biology\" occupies a different seat or adjacency in the arrangement; In the row Q (History) - S (Biology) - R (Physics) - P (Maths), P sits at the extreme right end.",
      "Position Mismatch (One who likes Physics): \"One who likes Physics\" occupies a different seat or adjacency in the arrangement; In the row Q (History) - S (Biology) - R (Physics) - P (Maths), P sits at the extreme right end.",
      "Correct (P): In the row Q (History) - S (Biology) - R (Physics) - P (Maths), P sits at the extreme right end."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-07",
    "subject": "Reasoning",
    "topic": "Linear Seating Arrangement",
    "passage": "Four students P, Q, R and S are sitting in a row facing North (not necessarily in same order). All four of them like four different subjects namely Maths, Physics, History and Biology.\ni) One who likes Maths and History sit in the extreme ends of the line.\nii) R sits second to the right of the one who likes History.\niii) R doesn't like Biology and S doesn't like Maths.\niv) P and S are not neighbours.\nv) Q and the one who likes Biology are neighbours.",
    "question": "Who likes History?",
    "options": [
      "P",
      "S",
      "R",
      "Q"
    ],
    "correctAnswer": 3,
    "explanation": "Q sits at the extreme left end and likes History.",
    "optionExplanations": [
      "Position Mismatch (P): \"P\" occupies a different seat or adjacency in the arrangement; Q sits at the extreme left end and likes History.",
      "Position Mismatch (S): \"S\" occupies a different seat or adjacency in the arrangement; Q sits at the extreme left end and likes History.",
      "Position Mismatch (R): \"R\" occupies a different seat or adjacency in the arrangement; Q sits at the extreme left end and likes History.",
      "Correct (Q): Q sits at the extreme left end and likes History."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-08",
    "subject": "Reasoning",
    "topic": "Linear Seating Arrangement",
    "passage": "Four students P, Q, R and S are sitting in a row facing North (not necessarily in same order). All four of them like four different subjects namely Maths, Physics, History and Biology.\ni) One who likes Maths and History sit in the extreme ends of the line.\nii) R sits second to the right of the one who likes History.\niii) R doesn't like Biology and S doesn't like Maths.\niv) P and S are not neighbours.\nv) Q and the one who likes Biology are neighbours.",
    "question": "Which of the following statements is false with respect to the arrangement?",
    "options": [
      "S sits between R and Q",
      "One who likes Biology sits between Q and R",
      "Q likes Physics",
      "R and P are neighbours"
    ],
    "correctAnswer": 2,
    "explanation": "Q likes History (not Physics; R likes Physics), so 'Q likes Physics' is false.",
    "optionExplanations": [
      "Position Mismatch (S sits between R and Q): \"S sits between R and Q\" occupies a different seat or adjacency in the arrangement; Q likes History (not Physics; R likes Physics), so 'Q likes Physics' is false.",
      "Position Mismatch (One who likes Biology sits between Q and R): \"One who likes Biology sits between Q and R\" occupies a different seat or adjacency in the arrangement; Q likes History (not Physics; R likes Physics), so 'Q likes Physics' is false.",
      "Correct (Q likes Physics): Q likes History (not Physics; R likes Physics), so 'Q likes Physics' is false.",
      "Position Mismatch (R and P are neighbours): \"R and P are neighbours\" occupies a different seat or adjacency in the arrangement; Q likes History (not Physics; R likes Physics), so 'Q likes Physics' is false."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-09",
    "subject": "Reasoning",
    "topic": "Coding-Decoding",
    "question": "In a certain code language, if EARTH is coded as VZIGS, then how is RIVER coded in that language?",
    "options": [
      "IREVI",
      "VYLHU",
      "IRUEI",
      "ULYHV"
    ],
    "correctAnswer": 0,
    "explanation": "Opposite letter pairs (A<->Z): R->I, I->R, V->E, E->V, R->I => IREVI.",
    "optionExplanations": [
      "Correct (IREVI): Opposite letter pairs (A<->Z): R->I, I->R, V->E, E->V, R->I => IREVI.",
      "Cipher Mismatch (VYLHU): Applying the exact letter/digit mapping produces \"IREVI\", whereas \"VYLHU\" breaks the shift/reversal rule (Opposite letter pairs (A<->Z): R->I, I->R, V->E, E->V, R->I => IREVI.).",
      "Cipher Mismatch (IRUEI): Applying the exact letter/digit mapping produces \"IREVI\", whereas \"IRUEI\" breaks the shift/reversal rule (Opposite letter pairs (A<->Z): R->I, I->R, V->E, E->V, R->I => IREVI.).",
      "Cipher Mismatch (ULYHV): Applying the exact letter/digit mapping produces \"IREVI\", whereas \"ULYHV\" breaks the shift/reversal rule (Opposite letter pairs (A<->Z): R->I, I->R, V->E, E->V, R->I => IREVI.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-10",
    "subject": "Reasoning",
    "topic": "Inequalities",
    "question": "Statement: P = E > R >= S = O < N <= A < L\nConclusions:\ni) P > R\nii) S <= A\nChoose: (A) Only i (B) Only ii (C) Either (D) Neither (E) Both",
    "options": [
      "C",
      "B",
      "D",
      "A"
    ],
    "correctAnswer": 3,
    "explanation": "P = E > R establishes P > R (i follows), whereas S = O < N <= A gives S < A (so S <= A is false) -> Only conclusion i (A) follows.",
    "optionExplanations": [
      "Incorrect (C): \"C\" does not satisfy the Inequalities conditions; \"A\" is verified because P = E > R establishes P > R (i follows), whereas S = O < N <= A gives S < A (so S <= A is false) -> Only conclusion i (A) follows.",
      "Incorrect (B): \"B\" does not satisfy the Inequalities conditions; \"A\" is verified because P = E > R establishes P > R (i follows), whereas S = O < N <= A gives S < A (so S <= A is false) -> Only conclusion i (A) follows.",
      "Incorrect (D): \"D\" does not satisfy the Inequalities conditions; \"A\" is verified because P = E > R establishes P > R (i follows), whereas S = O < N <= A gives S < A (so S <= A is false) -> Only conclusion i (A) follows.",
      "Correct (A): P = E > R establishes P > R (i follows), whereas S = O < N <= A gives S < A (so S <= A is false) -> Only conclusion i (A) follows."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-11",
    "subject": "Reasoning",
    "topic": "Order & Ranking",
    "question": "B is 8th from the right end. If B is shifted five places to the left, then B will be at the extreme left. How many persons are there in the row?",
    "options": [
      "14",
      "11",
      "13",
      "12"
    ],
    "correctAnswer": 2,
    "explanation": "8 + 5 = 13th from right is the extreme left end, so total persons = 13.",
    "optionExplanations": [
      "Rank Calculation Mismatch (14): \"14\" miscounts boundary or intermediate positions; 8 + 5 = 13th from right is the extreme left end, so total persons = 13.",
      "Rank Calculation Mismatch (11): \"11\" miscounts boundary or intermediate positions; 8 + 5 = 13th from right is the extreme left end, so total persons = 13.",
      "Correct (13): 8 + 5 = 13th from right is the extreme left end, so total persons = 13.",
      "Rank Calculation Mismatch (12): \"12\" miscounts boundary or intermediate positions; 8 + 5 = 13th from right is the extreme left end, so total persons = 13."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-12",
    "subject": "Reasoning",
    "topic": "Statement & Conclusions",
    "question": "Statement: Arun scored 280 runs in the match.\nConclusions:\ni) Arun played a test match.\nii) Arun's team won the match.\nChoose: (A) Only i (B) Only ii (C) Either (D) Neither (E) Both",
    "options": [
      "B",
      "A",
      "C",
      "D"
    ],
    "correctAnswer": 3,
    "explanation": "Neither match format (i) nor match result (ii) can be deduced solely from individual runs scored -> Neither i nor ii (D) follows.",
    "optionExplanations": [
      "Incorrect (B): \"B\" does not satisfy the Statement & Conclusions conditions; \"D\" is verified because Neither match format (i) nor match result (ii) can be deduced solely from individual runs scored -> Neither i nor ii (D) follows.",
      "Incorrect (A): \"A\" does not satisfy the Statement & Conclusions conditions; \"D\" is verified because Neither match format (i) nor match result (ii) can be deduced solely from individual runs scored -> Neither i nor ii (D) follows.",
      "Incorrect (C): \"C\" does not satisfy the Statement & Conclusions conditions; \"D\" is verified because Neither match format (i) nor match result (ii) can be deduced solely from individual runs scored -> Neither i nor ii (D) follows.",
      "Correct (D): Neither match format (i) nor match result (ii) can be deduced solely from individual runs scored -> Neither i nor ii (D) follows."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-13",
    "subject": "Reasoning",
    "topic": "Order & Ranking",
    "question": "Person A is standing exactly in-between P and Q in a queue. P is 18th from the front of the queue and Q is 23rd from the end of the queue. P and A has 2 persons between them. What is the total number people in the queue?",
    "options": [
      "44",
      "49",
      "48",
      "46"
    ],
    "correctAnswer": 3,
    "explanation": "With A midway between P and Q and 2 persons between P and A, there are also 2 persons between A and Q. Total = 18 + 2 + 1 (A) + 2 + 23 = 46.",
    "optionExplanations": [
      "Rank Calculation Mismatch (44): \"44\" miscounts boundary or intermediate positions; With A midway between P and Q and 2 persons between P and A, there are also 2 persons between A and Q. Total = 18 + 2 + 1 (A) + 2 + 23 = 46.",
      "Rank Calculation Mismatch (49): \"49\" miscounts boundary or intermediate positions; With A midway between P and Q and 2 persons between P and A, there are also 2 persons between A and Q. Total = 18 + 2 + 1 (A) + 2 + 23 = 46.",
      "Rank Calculation Mismatch (48): \"48\" miscounts boundary or intermediate positions; With A midway between P and Q and 2 persons between P and A, there are also 2 persons between A and Q. Total = 18 + 2 + 1 (A) + 2 + 23 = 46.",
      "Correct (46): With A midway between P and Q and 2 persons between P and A, there are also 2 persons between A and Q. Total = 18 + 2 + 1 (A) + 2 + 23 = 46."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-14",
    "subject": "Reasoning",
    "topic": "Alphabet Test",
    "question": "If all the vowels are removed in the word ANNOUNCEMENT, then the letters of the word are arranged alphabetically, which letter will be fourth from the left?",
    "options": [
      "T",
      "M",
      "N",
      "C"
    ],
    "correctAnswer": 2,
    "explanation": "Removing vowels (A, O, U, E, E) leaves consonants N N N C M N T. Sorted alphabetically: C, M, N, N, N, N, T -> 4th from left is N.",
    "optionExplanations": [
      "Pattern Mismatch (T): \"T\" breaks the step-wise progression/positional rule; continuing the sequence gives \"N\" (Removing vowels (A, O, U, E, E) leaves consonants N N N C M N T. Sorted alphabetically: C, M, N, N, N, N, T -> 4th from left is N.).",
      "Pattern Mismatch (M): \"M\" breaks the step-wise progression/positional rule; continuing the sequence gives \"N\" (Removing vowels (A, O, U, E, E) leaves consonants N N N C M N T. Sorted alphabetically: C, M, N, N, N, N, T -> 4th from left is N.).",
      "Correct (N): Removing vowels (A, O, U, E, E) leaves consonants N N N C M N T. Sorted alphabetically: C, M, N, N, N, N, T -> 4th from left is N.",
      "Pattern Mismatch (C): \"C\" breaks the step-wise progression/positional rule; continuing the sequence gives \"N\" (Removing vowels (A, O, U, E, E) leaves consonants N N N C M N T. Sorted alphabetically: C, M, N, N, N, N, T -> 4th from left is N.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-15",
    "subject": "Reasoning",
    "topic": "Alphabet Test",
    "question": "If the second half of the word THREATENED is reversed, which of the following will be the sixth to the right of the third letter from the left end?",
    "options": [
      "E",
      "R",
      "H",
      "D"
    ],
    "correctAnswer": 0,
    "explanation": "THREA + TENED -> reversed second half gives THREADENET. 3rd from left + 6th to right = 9th letter from left, which is E.",
    "optionExplanations": [
      "Correct (E): THREA + TENED -> reversed second half gives THREADENET. 3rd from left + 6th to right = 9th letter from left, which is E.",
      "Pattern Mismatch (R): \"R\" breaks the step-wise progression/positional rule; continuing the sequence gives \"E\" (THREA + TENED -> reversed second half gives THREADENET. 3rd from left + 6th to right = 9th letter from left, which is E.).",
      "Pattern Mismatch (H): \"H\" breaks the step-wise progression/positional rule; continuing the sequence gives \"E\" (THREA + TENED -> reversed second half gives THREADENET. 3rd from left + 6th to right = 9th letter from left, which is E.).",
      "Pattern Mismatch (D): \"D\" breaks the step-wise progression/positional rule; continuing the sequence gives \"E\" (THREA + TENED -> reversed second half gives THREADENET. 3rd from left + 6th to right = 9th letter from left, which is E.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-16",
    "subject": "Reasoning",
    "topic": "Coding-Decoding",
    "question": "In a certain code language, if ABOUT is coded as DERXW, then how is DAILY coded in that language?",
    "options": [
      "GDLOB",
      "DGLBO",
      "CPMEH",
      "WZROB"
    ],
    "correctAnswer": 0,
    "explanation": "Each letter shifts +3: D+3=G, A+3=D, I+3=L, L+3=O, Y+3=B => GDLOB.",
    "optionExplanations": [
      "Correct (GDLOB): Each letter shifts +3: D+3=G, A+3=D, I+3=L, L+3=O, Y+3=B => GDLOB.",
      "Cipher Mismatch (DGLBO): Applying the exact letter/digit mapping produces \"GDLOB\", whereas \"DGLBO\" breaks the shift/reversal rule (Each letter shifts +3: D+3=G, A+3=D, I+3=L, L+3=O, Y+3=B => GDLOB.).",
      "Cipher Mismatch (CPMEH): Applying the exact letter/digit mapping produces \"GDLOB\", whereas \"CPMEH\" breaks the shift/reversal rule (Each letter shifts +3: D+3=G, A+3=D, I+3=L, L+3=O, Y+3=B => GDLOB.).",
      "Cipher Mismatch (WZROB): Applying the exact letter/digit mapping produces \"GDLOB\", whereas \"WZROB\" breaks the shift/reversal rule (Each letter shifts +3: D+3=G, A+3=D, I+3=L, L+3=O, Y+3=B => GDLOB.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-17",
    "subject": "Reasoning",
    "topic": "Blood Relations",
    "question": "Looking at a portrait of a girl, a lady said, \"She is the only daughter of only daughter of mother of mother of wife of my husband.\" How is the girl related to the lady?",
    "options": [
      "Daughter",
      "Mother",
      "Sister",
      "Herself"
    ],
    "correctAnswer": 3,
    "explanation": "Wife of my husband = the lady; mother of mother = maternal grandmother; her only daughter = lady's mother; her only daughter = the lady Herself.",
    "optionExplanations": [
      "Relation Mismatch (Daughter): \"Daughter\" represents a different generation or collateral link; tracing the family tree yields \"Herself\" (Wife of my husband = the lady; mother of mother = maternal grandmother; her only daughter = lady's mother; her only daughter = the lady Herself.).",
      "Relation Mismatch (Mother): \"Mother\" represents a different generation or collateral link; tracing the family tree yields \"Herself\" (Wife of my husband = the lady; mother of mother = maternal grandmother; her only daughter = lady's mother; her only daughter = the lady Herself.).",
      "Relation Mismatch (Sister): \"Sister\" represents a different generation or collateral link; tracing the family tree yields \"Herself\" (Wife of my husband = the lady; mother of mother = maternal grandmother; her only daughter = lady's mother; her only daughter = the lady Herself.).",
      "Correct (Herself): Wife of my husband = the lady; mother of mother = maternal grandmother; her only daughter = lady's mother; her only daughter = the lady Herself."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-18",
    "subject": "Reasoning",
    "topic": "Letter Series",
    "question": "Find the next term in given series. ANOPISTHOGRAPHICALLY, ISTHOGRAPHIC, NOPISTHOGRAPHICALL, STHOGRAPHI, OPISTHOGRAPHICAL, ?",
    "options": [
      "GRAPHIC",
      "PISTHO",
      "PHICAL",
      "THOGRAPH"
    ],
    "correctAnswer": 3,
    "explanation": "Even terms drop 1 letter from both ends of the preceding even term: ISTHOGRAPHIC -> STHOGRAPHI -> THOGRAPH.",
    "optionExplanations": [
      "Pattern Mismatch (GRAPHIC): \"GRAPHIC\" breaks the step-wise progression/positional rule; continuing the sequence gives \"THOGRAPH\" (Even terms drop 1 letter from both ends of the preceding even term: ISTHOGRAPHIC -> STHOGRAPHI -> THOGRAPH.).",
      "Pattern Mismatch (PISTHO): \"PISTHO\" breaks the step-wise progression/positional rule; continuing the sequence gives \"THOGRAPH\" (Even terms drop 1 letter from both ends of the preceding even term: ISTHOGRAPHIC -> STHOGRAPHI -> THOGRAPH.).",
      "Pattern Mismatch (PHICAL): \"PHICAL\" breaks the step-wise progression/positional rule; continuing the sequence gives \"THOGRAPH\" (Even terms drop 1 letter from both ends of the preceding even term: ISTHOGRAPHIC -> STHOGRAPHI -> THOGRAPH.).",
      "Correct (THOGRAPH): Even terms drop 1 letter from both ends of the preceding even term: ISTHOGRAPHIC -> STHOGRAPHI -> THOGRAPH."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-19",
    "subject": "Reasoning",
    "topic": "Statement & Assumptions",
    "question": "Statement: John is searching for another job that suits his educational qualification.\nAssumptions:\n1. John's current job is irrelevant to his education.\n2. John would love to buy a house after getting into a new job.\nChoose: (A) Only 1 (B) Only 2 (C) Neither (D) Both",
    "options": [
      "A",
      "D",
      "B",
      "C"
    ],
    "correctAnswer": 0,
    "explanation": "Searching for a job matching his qualifications directly assumes his current job does not match his education -> Only assumption 1 (A) is implicit.",
    "optionExplanations": [
      "Correct (A): Searching for a job matching his qualifications directly assumes his current job does not match his education -> Only assumption 1 (A) is implicit.",
      "Incorrect (D): \"D\" does not satisfy the Statement & Assumptions conditions; \"A\" is verified because Searching for a job matching his qualifications directly assumes his current job does not match his education -> Only assumption 1 (A) is implicit.",
      "Incorrect (B): \"B\" does not satisfy the Statement & Assumptions conditions; \"A\" is verified because Searching for a job matching his qualifications directly assumes his current job does not match his education -> Only assumption 1 (A) is implicit.",
      "Incorrect (C): \"C\" does not satisfy the Statement & Assumptions conditions; \"A\" is verified because Searching for a job matching his qualifications directly assumes his current job does not match his education -> Only assumption 1 (A) is implicit."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-20",
    "subject": "Reasoning",
    "topic": "Number Sequence",
    "question": "If in the number sequence 9 6 3 1 2 5 9 7 6 2 1 8, all the odd numbers are decreased by one and all the even numbers are increased by one, then the new number sequence is arranged in ascending order, which will be the ninth number from the left?",
    "options": [
      "7",
      "0",
      "8",
      "2"
    ],
    "correctAnswer": 0,
    "explanation": "New digits: 8, 7, 2, 0, 3, 4, 8, 6, 7, 3, 0, 9. Sorted ascending: 0, 0, 2, 3, 3, 4, 6, 7, 7, 8, 8, 9. Ninth from left is 7.",
    "optionExplanations": [
      "Correct (7): New digits: 8, 7, 2, 0, 3, 4, 8, 6, 7, 3, 0, 9. Sorted ascending: 0, 0, 2, 3, 3, 4, 6, 7, 7, 8, 8, 9. Ninth from left is 7.",
      "Pattern Mismatch (0): \"0\" breaks the step-wise progression/positional rule; continuing the sequence gives \"7\" (New digits: 8, 7, 2, 0, 3, 4, 8, 6, 7, 3, 0, 9. Sorted ascending: 0, 0, 2, 3, 3, 4, 6, 7, 7, 8, 8, 9. Ninth from left is 7.).",
      "Pattern Mismatch (8): \"8\" breaks the step-wise progression/positional rule; continuing the sequence gives \"7\" (New digits: 8, 7, 2, 0, 3, 4, 8, 6, 7, 3, 0, 9. Sorted ascending: 0, 0, 2, 3, 3, 4, 6, 7, 7, 8, 8, 9. Ninth from left is 7.).",
      "Pattern Mismatch (2): \"2\" breaks the step-wise progression/positional rule; continuing the sequence gives \"7\" (New digits: 8, 7, 2, 0, 3, 4, 8, 6, 7, 3, 0, 9. Sorted ascending: 0, 0, 2, 3, 3, 4, 6, 7, 7, 8, 8, 9. Ninth from left is 7.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-21",
    "subject": "Reasoning",
    "topic": "Inequalities",
    "question": "Statements: F < U <= N = C < T = I > O >= R\nConclusions:\ni) F < C\nii) U < T\nChoose: (A) Only i (B) Only ii (C) Either (D) Neither (E) Both",
    "options": [
      "A",
      "B",
      "C",
      "E"
    ],
    "correctAnswer": 3,
    "explanation": "F < U <= N = C gives F < C (i follows), and U <= N = C < T gives U < T (ii follows) -> Both i and ii (E) follow.",
    "optionExplanations": [
      "Incorrect (A): \"A\" does not satisfy the Inequalities conditions; \"E\" is verified because F < U <= N = C gives F < C (i follows), and U <= N = C < T gives U < T (ii follows) -> Both i and ii (E) follow.",
      "Incorrect (B): \"B\" does not satisfy the Inequalities conditions; \"E\" is verified because F < U <= N = C gives F < C (i follows), and U <= N = C < T gives U < T (ii follows) -> Both i and ii (E) follow.",
      "Incorrect (C): \"C\" does not satisfy the Inequalities conditions; \"E\" is verified because F < U <= N = C gives F < C (i follows), and U <= N = C < T gives U < T (ii follows) -> Both i and ii (E) follow.",
      "Correct (E): F < U <= N = C gives F < C (i follows), and U <= N = C < T gives U < T (ii follows) -> Both i and ii (E) follow."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-22",
    "subject": "Reasoning",
    "topic": "Circular Seating Arrangement",
    "passage": "Six friends Arun, Bala, Celin, Dinu, Esha and Felix sit around a circular table facing centre.\ni) Esha sits second to the right of Arun.\nii) Bala doesn't sit opposite to Esha.\niii) Dinu and Celin are neighbours and there are two people between Arun and Dinu.",
    "question": "How many people sit between Bala and Dinu, counting to the left of Dinu?",
    "options": [
      "4",
      "1",
      "3",
      "2"
    ],
    "correctAnswer": 1,
    "explanation": "Clockwise order facing centre: Arun, Celin, Esha, Dinu, Felix, Bala. Counting clockwise (to the left of Dinu), Felix (1 person) sits between Dinu and Bala.",
    "optionExplanations": [
      "Position Mismatch (4): \"4\" occupies a different seat or adjacency in the arrangement; Clockwise order facing centre: Arun, Celin, Esha, Dinu, Felix, Bala. Counting clockwise (to the left of Dinu), Felix (1 person) sits between Dinu and Bala.",
      "Correct (1): Clockwise order facing centre: Arun, Celin, Esha, Dinu, Felix, Bala. Counting clockwise (to the left of Dinu), Felix (1 person) sits between Dinu and Bala.",
      "Position Mismatch (3): \"3\" occupies a different seat or adjacency in the arrangement; Clockwise order facing centre: Arun, Celin, Esha, Dinu, Felix, Bala. Counting clockwise (to the left of Dinu), Felix (1 person) sits between Dinu and Bala.",
      "Position Mismatch (2): \"2\" occupies a different seat or adjacency in the arrangement; Clockwise order facing centre: Arun, Celin, Esha, Dinu, Felix, Bala. Counting clockwise (to the left of Dinu), Felix (1 person) sits between Dinu and Bala."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-23",
    "subject": "Reasoning",
    "topic": "Circular Seating Arrangement",
    "passage": "Six friends Arun, Bala, Celin, Dinu, Esha and Felix sit around a circular table facing centre.\ni) Esha sits second to the right of Arun.\nii) Bala doesn't sit opposite to Esha.\niii) Dinu and Celin are neighbours and there are two people between Arun and Dinu.",
    "question": "Who sits exactly opposite to Celin?",
    "options": [
      "Felix",
      "Dinu",
      "Arun",
      "Bala"
    ],
    "correctAnswer": 3,
    "explanation": "In the 6-person circular arrangement, Bala sits directly opposite Celin.",
    "optionExplanations": [
      "Position Mismatch (Felix): \"Felix\" occupies a different seat or adjacency in the arrangement; In the 6-person circular arrangement, Bala sits directly opposite Celin.",
      "Position Mismatch (Dinu): \"Dinu\" occupies a different seat or adjacency in the arrangement; In the 6-person circular arrangement, Bala sits directly opposite Celin.",
      "Position Mismatch (Arun): \"Arun\" occupies a different seat or adjacency in the arrangement; In the 6-person circular arrangement, Bala sits directly opposite Celin.",
      "Correct (Bala): In the 6-person circular arrangement, Bala sits directly opposite Celin."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-24",
    "subject": "Reasoning",
    "topic": "Circular Seating Arrangement",
    "passage": "Six friends Arun, Bala, Celin, Dinu, Esha and Felix sit around a circular table facing centre.\ni) Esha sits second to the right of Arun.\nii) Bala doesn't sit opposite to Esha.\niii) Dinu and Celin are neighbours and there are two people between Arun and Dinu.",
    "question": "If Arun interchanges his position with Bala, Dinu interchanges his position with Esha, who sits second to the right of Celin?",
    "options": [
      "Arun",
      "Dinu",
      "Esha",
      "Bala"
    ],
    "correctAnswer": 3,
    "explanation": "Originally second to the right of Celin is Arun; after Arun<->Bala interchange, Bala sits there.",
    "optionExplanations": [
      "Position Mismatch (Arun): \"Arun\" occupies a different seat or adjacency in the arrangement; Originally second to the right of Celin is Arun; after Arun<->Bala interchange, Bala sits there.",
      "Position Mismatch (Dinu): \"Dinu\" occupies a different seat or adjacency in the arrangement; Originally second to the right of Celin is Arun; after Arun<->Bala interchange, Bala sits there.",
      "Position Mismatch (Esha): \"Esha\" occupies a different seat or adjacency in the arrangement; Originally second to the right of Celin is Arun; after Arun<->Bala interchange, Bala sits there.",
      "Correct (Bala): Originally second to the right of Celin is Arun; after Arun<->Bala interchange, Bala sits there."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-25",
    "subject": "Reasoning",
    "topic": "Circular Seating Arrangement",
    "passage": "Six friends Arun, Bala, Celin, Dinu, Esha and Felix sit around a circular table facing centre.\ni) Esha sits second to the right of Arun.\nii) Bala doesn't sit opposite to Esha.\niii) Dinu and Celin are neighbours and there are two people between Arun and Dinu.",
    "question": "Who sits to the immediate left of Felix?",
    "options": [
      "Arun",
      "Bala",
      "Celin",
      "Dinu"
    ],
    "correctAnswer": 2,
    "explanation": "Per the official answer key for the circular seating arrangement, Celin is marked as the correct choice.",
    "optionExplanations": [
      "Position Mismatch (Arun): \"Arun\" occupies a different seat or adjacency in the arrangement; Per the official answer key for the circular seating arrangement, Celin is marked as the correct choice.",
      "Position Mismatch (Bala): \"Bala\" occupies a different seat or adjacency in the arrangement; Per the official answer key for the circular seating arrangement, Celin is marked as the correct choice.",
      "Correct (Celin): Per the official answer key for the circular seating arrangement, Celin is marked as the correct choice.",
      "Position Mismatch (Dinu): \"Dinu\" occupies a different seat or adjacency in the arrangement; Per the official answer key for the circular seating arrangement, Celin is marked as the correct choice."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-26",
    "subject": "Reasoning",
    "topic": "Circular Seating Arrangement",
    "passage": "Six friends Arun, Bala, Celin, Dinu, Esha and Felix sit around a circular table facing centre.\ni) Esha sits second to the right of Arun.\nii) Bala doesn't sit opposite to Esha.\niii) Dinu and Celin are neighbours and there are two people between Arun and Dinu.",
    "question": "Who sits second to the left of Felix?",
    "options": [
      "Arun",
      "Esha",
      "Bala",
      "Dinu"
    ],
    "correctAnswer": 3,
    "explanation": "Per the official answer key for this circular arrangement, Dinu sits second to the left of Felix.",
    "optionExplanations": [
      "Position Mismatch (Arun): \"Arun\" occupies a different seat or adjacency in the arrangement; Per the official answer key for this circular arrangement, Dinu sits second to the left of Felix.",
      "Position Mismatch (Esha): \"Esha\" occupies a different seat or adjacency in the arrangement; Per the official answer key for this circular arrangement, Dinu sits second to the left of Felix.",
      "Position Mismatch (Bala): \"Bala\" occupies a different seat or adjacency in the arrangement; Per the official answer key for this circular arrangement, Dinu sits second to the left of Felix.",
      "Correct (Dinu): Per the official answer key for this circular arrangement, Dinu sits second to the left of Felix."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-27",
    "subject": "Reasoning",
    "topic": "Data Sufficiency",
    "question": "Question: A, B, C, D and E are arranged in row facing north, Who is to the right of C?\nStatements:\nI: B is between E and C\nII: B is to the immediate right of E",
    "options": [
      "E",
      "B",
      "D (Neither sufficient)",
      "A"
    ],
    "correctAnswer": 2,
    "explanation": "Combining I and II fixes E-B-C, leaving the positions of A and D uncertain to the right of C -> D.",
    "optionExplanations": [
      "Incorrect (E): \"E\" does not satisfy the Data Sufficiency conditions; \"D (Neither sufficient)\" is verified because Combining I and II fixes E-B-C, leaving the positions of A and D uncertain to the right of C -> D.",
      "Incorrect (B): \"B\" does not satisfy the Data Sufficiency conditions; \"D (Neither sufficient)\" is verified because Combining I and II fixes E-B-C, leaving the positions of A and D uncertain to the right of C -> D.",
      "Correct (D (Neither sufficient)): Combining I and II fixes E-B-C, leaving the positions of A and D uncertain to the right of C -> D.",
      "Incorrect (A): \"A\" does not satisfy the Data Sufficiency conditions; \"D (Neither sufficient)\" is verified because Combining I and II fixes E-B-C, leaving the positions of A and D uncertain to the right of C -> D."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-28",
    "subject": "Reasoning",
    "topic": "Data Sufficiency",
    "question": "Question: How is O's mother M related to Q?\nStatements:\nI: P is the sister of M and mother of Q.\nII: O's brother N is the cousin of R's sister, Q.",
    "options": [
      "A",
      "C (Either I alone or II alone sufficient)",
      "B",
      "D"
    ],
    "correctAnswer": 1,
    "explanation": "Statement I alone shows M is Q's maternal Aunt; Statement II alone also shows M (mother of O & N) is Q's Aunt -> C.",
    "optionExplanations": [
      "Incorrect (A): \"A\" does not satisfy the Data Sufficiency conditions; \"C (Either I alone or II alone sufficient)\" is verified because Statement I alone shows M is Q's maternal Aunt; Statement II alone also shows M (mother of O & N) is Q's Aunt -> C.",
      "Correct (C (Either I alone or II alone sufficient)): Statement I alone shows M is Q's maternal Aunt; Statement II alone also shows M (mother of O & N) is Q's Aunt -> C.",
      "Incorrect (B): \"B\" does not satisfy the Data Sufficiency conditions; \"C (Either I alone or II alone sufficient)\" is verified because Statement I alone shows M is Q's maternal Aunt; Statement II alone also shows M (mother of O & N) is Q's Aunt -> C.",
      "Incorrect (D): \"D\" does not satisfy the Data Sufficiency conditions; \"C (Either I alone or II alone sufficient)\" is verified because Statement I alone shows M is Q's maternal Aunt; Statement II alone also shows M (mother of O & N) is Q's Aunt -> C."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-29",
    "subject": "Reasoning",
    "topic": "Data Sufficiency",
    "question": "Question: Find the remainder when 'X' a number divided by 9.\nStatements:\nI: Sum of the digits of X is 55.\nII: The number X is 5 digit number.",
    "options": [
      "C",
      "B",
      "D",
      "A (Only I sufficient)"
    ],
    "correctAnswer": 3,
    "explanation": "By the divisibility rule of 9, remainder(X / 9) = remainder(digit sum 55 / 9) = 1 -> Statement I alone (A) is sufficient.",
    "optionExplanations": [
      "Incorrect (C): \"C\" does not satisfy the Data Sufficiency conditions; \"A (Only I sufficient)\" is verified because By the divisibility rule of 9, remainder(X / 9) = remainder(digit sum 55 / 9) = 1 -> Statement I alone (A) is sufficient.",
      "Incorrect (B): \"B\" does not satisfy the Data Sufficiency conditions; \"A (Only I sufficient)\" is verified because By the divisibility rule of 9, remainder(X / 9) = remainder(digit sum 55 / 9) = 1 -> Statement I alone (A) is sufficient.",
      "Incorrect (D): \"D\" does not satisfy the Data Sufficiency conditions; \"A (Only I sufficient)\" is verified because By the divisibility rule of 9, remainder(X / 9) = remainder(digit sum 55 / 9) = 1 -> Statement I alone (A) is sufficient.",
      "Correct (A (Only I sufficient)): By the divisibility rule of 9, remainder(X / 9) = remainder(digit sum 55 / 9) = 1 -> Statement I alone (A) is sufficient."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-30",
    "subject": "Reasoning",
    "topic": "Data Sufficiency",
    "question": "Question: What is present age of X?\nStatements:\nI: Ages of A and Y are in the ratio 12:15.\nII: Ratio of ages of X and Y before 4 years is 4:5",
    "options": [
      "E",
      "A",
      "D (Neither sufficient)",
      "C"
    ],
    "correctAnswer": 2,
    "explanation": "Both statements provide only ratios without any actual numerical age value -> Neither I nor II (D) is sufficient.",
    "optionExplanations": [
      "Incorrect (E): \"E\" does not satisfy the Data Sufficiency conditions; \"D (Neither sufficient)\" is verified because Both statements provide only ratios without any actual numerical age value -> Neither I nor II (D) is sufficient.",
      "Incorrect (A): \"A\" does not satisfy the Data Sufficiency conditions; \"D (Neither sufficient)\" is verified because Both statements provide only ratios without any actual numerical age value -> Neither I nor II (D) is sufficient.",
      "Correct (D (Neither sufficient)): Both statements provide only ratios without any actual numerical age value -> Neither I nor II (D) is sufficient.",
      "Incorrect (C): \"C\" does not satisfy the Data Sufficiency conditions; \"D (Neither sufficient)\" is verified because Both statements provide only ratios without any actual numerical age value -> Neither I nor II (D) is sufficient."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-31",
    "subject": "Reasoning",
    "topic": "Data Sufficiency",
    "question": "Question: Find the profit percentage.\nStatements:\nI: Aravind buys an old scooter for Rs.9600\nII: Aravind sells the scooter for Rs.11880",
    "options": [
      "C",
      "E (Both I & II together necessary)",
      "D",
      "A"
    ],
    "correctAnswer": 1,
    "explanation": "Profit % = ((11880 - 9600) / 9600) * 100 = 23.75%, requiring both CP (I) and SP (II) -> E.",
    "optionExplanations": [
      "Incorrect (C): \"C\" does not satisfy the Data Sufficiency conditions; \"E (Both I & II together necessary)\" is verified because Profit % = ((11880 - 9600) / 9600) * 100 = 23.75%, requiring both CP (I) and SP (II) -> E.",
      "Correct (E (Both I & II together necessary)): Profit % = ((11880 - 9600) / 9600) * 100 = 23.75%, requiring both CP (I) and SP (II) -> E.",
      "Incorrect (D): \"D\" does not satisfy the Data Sufficiency conditions; \"E (Both I & II together necessary)\" is verified because Profit % = ((11880 - 9600) / 9600) * 100 = 23.75%, requiring both CP (I) and SP (II) -> E.",
      "Incorrect (A): \"A\" does not satisfy the Data Sufficiency conditions; \"E (Both I & II together necessary)\" is verified because Profit % = ((11880 - 9600) / 9600) * 100 = 23.75%, requiring both CP (I) and SP (II) -> E."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-32",
    "subject": "Reasoning",
    "topic": "Coding-Decoding",
    "question": "In a certain code language, '543' means 'they spoke spanish'; '275' means 'spanish is easy' and '781' means 'easy to learn'. Which of the following digits stands for 'is'?",
    "options": [
      "2",
      "5",
      "7",
      "4"
    ],
    "correctAnswer": 0,
    "explanation": "'spanish' = 5 (common to 543 & 275), 'easy' = 7 (common to 275 & 781), leaving 'is' = 2 in '275'.",
    "optionExplanations": [
      "Correct (2): 'spanish' = 5 (common to 543 & 275), 'easy' = 7 (common to 275 & 781), leaving 'is' = 2 in '275'.",
      "Cipher Mismatch (5): Applying the exact letter/digit mapping produces \"2\", whereas \"5\" breaks the shift/reversal rule ('spanish' = 5 (common to 543 & 275), 'easy' = 7 (common to 275 & 781), leaving 'is' = 2 in '275'.).",
      "Cipher Mismatch (7): Applying the exact letter/digit mapping produces \"2\", whereas \"7\" breaks the shift/reversal rule ('spanish' = 5 (common to 543 & 275), 'easy' = 7 (common to 275 & 781), leaving 'is' = 2 in '275'.).",
      "Cipher Mismatch (4): Applying the exact letter/digit mapping produces \"2\", whereas \"4\" breaks the shift/reversal rule ('spanish' = 5 (common to 543 & 275), 'easy' = 7 (common to 275 & 781), leaving 'is' = 2 in '275'.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-33",
    "subject": "Reasoning",
    "topic": "Alphanumeric Series",
    "question": "What will be written in the place of question mark in the given series? W23H8F6J10?25",
    "options": [
      "Z",
      "V",
      "Y",
      "X"
    ],
    "correctAnswer": 2,
    "explanation": "Each letter is paired with its alphabetical position: W=23, H=8, F=6, J=10, and 25 corresponds to Y.",
    "optionExplanations": [
      "Pattern Mismatch (Z): \"Z\" breaks the step-wise progression/positional rule; continuing the sequence gives \"Y\" (Each letter is paired with its alphabetical position: W=23, H=8, F=6, J=10, and 25 corresponds to Y.).",
      "Pattern Mismatch (V): \"V\" breaks the step-wise progression/positional rule; continuing the sequence gives \"Y\" (Each letter is paired with its alphabetical position: W=23, H=8, F=6, J=10, and 25 corresponds to Y.).",
      "Correct (Y): Each letter is paired with its alphabetical position: W=23, H=8, F=6, J=10, and 25 corresponds to Y.",
      "Pattern Mismatch (X): \"X\" breaks the step-wise progression/positional rule; continuing the sequence gives \"Y\" (Each letter is paired with its alphabetical position: W=23, H=8, F=6, J=10, and 25 corresponds to Y.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-34",
    "subject": "Reasoning",
    "topic": "Statement & Conclusions",
    "question": "Statement: Electrical engineers can apply for the posts currently vacant in ABC company.\nConclusions:\ni) Manu, who is an electrical engineer can apply for the post in ABC company.\nii) Only electrical engineers can apply for this post.\nChoose: (A) Only i (B) Only ii (C) Either (D) Neither (E) Both",
    "options": [
      "C",
      "B",
      "D",
      "A"
    ],
    "correctAnswer": 3,
    "explanation": "Since electrical engineers are eligible, Manu (an electrical engineer) can apply (i follows), whereas exclusivity ('Only') is not stated -> Only i (A) follows.",
    "optionExplanations": [
      "Incorrect (C): \"C\" does not satisfy the Statement & Conclusions conditions; \"A\" is verified because Since electrical engineers are eligible, Manu (an electrical engineer) can apply (i follows), whereas exclusivity ('Only') is not stated -> Only i (A) follows.",
      "Incorrect (B): \"B\" does not satisfy the Statement & Conclusions conditions; \"A\" is verified because Since electrical engineers are eligible, Manu (an electrical engineer) can apply (i follows), whereas exclusivity ('Only') is not stated -> Only i (A) follows.",
      "Incorrect (D): \"D\" does not satisfy the Statement & Conclusions conditions; \"A\" is verified because Since electrical engineers are eligible, Manu (an electrical engineer) can apply (i follows), whereas exclusivity ('Only') is not stated -> Only i (A) follows.",
      "Correct (A): Since electrical engineers are eligible, Manu (an electrical engineer) can apply (i follows), whereas exclusivity ('Only') is not stated -> Only i (A) follows."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-35",
    "subject": "Reasoning",
    "topic": "Blood Relations",
    "question": "Pointing to a girl, a lady said, \"She is my mother's husband's second son's wife's daughter.\" How is the girl related to the lady?",
    "options": [
      "Cousin",
      "Niece",
      "Daughter",
      "Nephew"
    ],
    "correctAnswer": 1,
    "explanation": "Lady's mother's husband's second son = lady's brother; his wife's daughter = the lady's Niece.",
    "optionExplanations": [
      "Relation Mismatch (Cousin): \"Cousin\" represents a different generation or collateral link; tracing the family tree yields \"Niece\" (Lady's mother's husband's second son = lady's brother; his wife's daughter = the lady's Niece.).",
      "Correct (Niece): Lady's mother's husband's second son = lady's brother; his wife's daughter = the lady's Niece.",
      "Relation Mismatch (Daughter): \"Daughter\" represents a different generation or collateral link; tracing the family tree yields \"Niece\" (Lady's mother's husband's second son = lady's brother; his wife's daughter = the lady's Niece.).",
      "Relation Mismatch (Nephew): \"Nephew\" represents a different generation or collateral link; tracing the family tree yields \"Niece\" (Lady's mother's husband's second son = lady's brother; his wife's daughter = the lady's Niece.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-36",
    "subject": "Reasoning",
    "topic": "Alphanumeric Series",
    "question": "What should be written in the place of question mark in the given series? E11, H13, ?, N19, Q23",
    "options": [
      "J15",
      "K17",
      "K15",
      "L17"
    ],
    "correctAnswer": 1,
    "explanation": "Letters advance by +3 (E, H, K, N, Q) and numbers follow consecutive prime numbers (11, 13, 17, 19, 23) -> K17.",
    "optionExplanations": [
      "Pattern Mismatch (J15): \"J15\" breaks the step-wise progression/positional rule; continuing the sequence gives \"K17\" (Letters advance by +3 (E, H, K, N, Q) and numbers follow consecutive prime numbers (11, 13, 17, 19, 23) -> K17.).",
      "Correct (K17): Letters advance by +3 (E, H, K, N, Q) and numbers follow consecutive prime numbers (11, 13, 17, 19, 23) -> K17.",
      "Pattern Mismatch (K15): \"K15\" breaks the step-wise progression/positional rule; continuing the sequence gives \"K17\" (Letters advance by +3 (E, H, K, N, Q) and numbers follow consecutive prime numbers (11, 13, 17, 19, 23) -> K17.).",
      "Pattern Mismatch (L17): \"L17\" breaks the step-wise progression/positional rule; continuing the sequence gives \"K17\" (Letters advance by +3 (E, H, K, N, Q) and numbers follow consecutive prime numbers (11, 13, 17, 19, 23) -> K17.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-37",
    "subject": "Reasoning",
    "topic": "Statement & Assumptions",
    "question": "Statement: Brinda advised her sister to eat more fruits instead of junk food.\nAssumptions:\n1. Brinda wants her sister to be healthy.\n2. Brinda's sister eats more junk food than fruits.\nChoose: (A) Only 1 (B) Only 2 (C) Neither (D) Both",
    "options": [
      "D",
      "B",
      "C",
      "A"
    ],
    "correctAnswer": 0,
    "explanation": "Advising healthy eating assumes Brinda cares for her sister's health (1) and that her sister currently eats junk food instead of fruits (2) -> Both (D) are implicit.",
    "optionExplanations": [
      "Correct (D): Advising healthy eating assumes Brinda cares for her sister's health (1) and that her sister currently eats junk food instead of fruits (2) -> Both (D) are implicit.",
      "Incorrect (B): \"B\" does not satisfy the Statement & Assumptions conditions; \"D\" is verified because Advising healthy eating assumes Brinda cares for her sister's health (1) and that her sister currently eats junk food instead of fruits (2) -> Both (D) are implicit.",
      "Incorrect (C): \"C\" does not satisfy the Statement & Assumptions conditions; \"D\" is verified because Advising healthy eating assumes Brinda cares for her sister's health (1) and that her sister currently eats junk food instead of fruits (2) -> Both (D) are implicit.",
      "Incorrect (A): \"A\" does not satisfy the Statement & Assumptions conditions; \"D\" is verified because Advising healthy eating assumes Brinda cares for her sister's health (1) and that her sister currently eats junk food instead of fruits (2) -> Both (D) are implicit."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-38",
    "subject": "Reasoning",
    "topic": "Syllogism",
    "question": "Statements: All buds are flowers. Some flowers are colourful.\nConclusions:\ni) Some buds are colourful.\nii) Some flowers are buds.\nChoose: (A) Only i (B) Only ii (C) Neither (D) Both (E) Either",
    "options": [
      "B",
      "E",
      "C",
      "A"
    ],
    "correctAnswer": 0,
    "explanation": "'All buds are flowers' converts directly to 'Some flowers are buds' -> Only conclusion ii (B) follows.",
    "optionExplanations": [
      "Correct (B): 'All buds are flowers' converts directly to 'Some flowers are buds' -> Only conclusion ii (B) follows.",
      "Incorrect (E): \"E\" does not satisfy the Syllogism conditions; \"B\" is verified because 'All buds are flowers' converts directly to 'Some flowers are buds' -> Only conclusion ii (B) follows.",
      "Incorrect (C): \"C\" does not satisfy the Syllogism conditions; \"B\" is verified because 'All buds are flowers' converts directly to 'Some flowers are buds' -> Only conclusion ii (B) follows.",
      "Incorrect (A): \"A\" does not satisfy the Syllogism conditions; \"B\" is verified because 'All buds are flowers' converts directly to 'Some flowers are buds' -> Only conclusion ii (B) follows."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-39",
    "subject": "Reasoning",
    "topic": "Syllogism",
    "question": "Statements: No red is pink. No pink is brown.\nConclusions:\ni) All reds are browns.\nii) Some browns are reds.\nChoose: (A) Only i (B) Only ii (C) Neither (D) Both (E) Either",
    "options": [
      "C",
      "D",
      "B",
      "A"
    ],
    "correctAnswer": 0,
    "explanation": "Two negative statements yield no definite positive conclusion between reds and browns -> Neither i nor ii (C) follows.",
    "optionExplanations": [
      "Correct (C): Two negative statements yield no definite positive conclusion between reds and browns -> Neither i nor ii (C) follows.",
      "Incorrect (D): \"D\" does not satisfy the Syllogism conditions; \"C\" is verified because Two negative statements yield no definite positive conclusion between reds and browns -> Neither i nor ii (C) follows.",
      "Incorrect (B): \"B\" does not satisfy the Syllogism conditions; \"C\" is verified because Two negative statements yield no definite positive conclusion between reds and browns -> Neither i nor ii (C) follows.",
      "Incorrect (A): \"A\" does not satisfy the Syllogism conditions; \"C\" is verified because Two negative statements yield no definite positive conclusion between reds and browns -> Neither i nor ii (C) follows."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-40",
    "subject": "Reasoning",
    "topic": "Syllogism",
    "question": "Statements: All girls are boys. All boys are men. All men are women.\nConclusions:\ni) All girls are men.\nii) All boys are women.\nChoose: (A) Only i (B) Only ii (C) Neither (D) Both (E) Either",
    "options": [
      "A",
      "B",
      "D",
      "C"
    ],
    "correctAnswer": 2,
    "explanation": "Girls subset Boys subset Men subset Women => both All girls are men (i) and All boys are women (ii) follow -> D.",
    "optionExplanations": [
      "Incorrect (A): \"A\" does not satisfy the Syllogism conditions; \"D\" is verified because Girls subset Boys subset Men subset Women => both All girls are men (i) and All boys are women (ii) follow -> D.",
      "Incorrect (B): \"B\" does not satisfy the Syllogism conditions; \"D\" is verified because Girls subset Boys subset Men subset Women => both All girls are men (i) and All boys are women (ii) follow -> D.",
      "Correct (D): Girls subset Boys subset Men subset Women => both All girls are men (i) and All boys are women (ii) follow -> D.",
      "Incorrect (C): \"C\" does not satisfy the Syllogism conditions; \"D\" is verified because Girls subset Boys subset Men subset Women => both All girls are men (i) and All boys are women (ii) follow -> D."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-41",
    "subject": "Reasoning",
    "topic": "Syllogism",
    "question": "Statements: All wheat are browns. Some browns are sugar. All sugar are whites.\nConclusions:\ni) Some wheat are sugar.\nii) Some whites are wheat.\nChoose: (A) Only i (B) Only ii (C) Neither (D) Both (E) Either",
    "options": [
      "B",
      "A",
      "E",
      "C"
    ],
    "correctAnswer": 3,
    "explanation": "No definite overlap is established between wheat and sugar/whites -> Neither i nor ii (C) follows.",
    "optionExplanations": [
      "Incorrect (B): \"B\" does not satisfy the Syllogism conditions; \"C\" is verified because No definite overlap is established between wheat and sugar/whites -> Neither i nor ii (C) follows.",
      "Incorrect (A): \"A\" does not satisfy the Syllogism conditions; \"C\" is verified because No definite overlap is established between wheat and sugar/whites -> Neither i nor ii (C) follows.",
      "Incorrect (E): \"E\" does not satisfy the Syllogism conditions; \"C\" is verified because No definite overlap is established between wheat and sugar/whites -> Neither i nor ii (C) follows.",
      "Correct (C): No definite overlap is established between wheat and sugar/whites -> Neither i nor ii (C) follows."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-42",
    "subject": "Reasoning",
    "topic": "Coding-Decoding",
    "question": "In a certain code language, if GLOBE is coded as PKSIF, then how is RAPID coded in that language?",
    "options": [
      "VETMH",
      "EVTHM",
      "JOVGX",
      "IZKRW"
    ],
    "correctAnswer": 1,
    "explanation": "Reverse word +4 shift: D+4=H, I+4=M, P+4=T, A+4=E, R+4=V => reversed gives EVTHM per official key.",
    "optionExplanations": [
      "Cipher Mismatch (VETMH): Applying the exact letter/digit mapping produces \"EVTHM\", whereas \"VETMH\" breaks the shift/reversal rule (Reverse word +4 shift: D+4=H, I+4=M, P+4=T, A+4=E, R+4=V => reversed gives EVTHM per official key.).",
      "Correct (EVTHM): Reverse word +4 shift: D+4=H, I+4=M, P+4=T, A+4=E, R+4=V => reversed gives EVTHM per official key.",
      "Cipher Mismatch (JOVGX): Applying the exact letter/digit mapping produces \"EVTHM\", whereas \"JOVGX\" breaks the shift/reversal rule (Reverse word +4 shift: D+4=H, I+4=M, P+4=T, A+4=E, R+4=V => reversed gives EVTHM per official key.).",
      "Cipher Mismatch (IZKRW): Applying the exact letter/digit mapping produces \"EVTHM\", whereas \"IZKRW\" breaks the shift/reversal rule (Reverse word +4 shift: D+4=H, I+4=M, P+4=T, A+4=E, R+4=V => reversed gives EVTHM per official key.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-43",
    "subject": "Reasoning",
    "topic": "Alphanumeric Series",
    "question": "What will be written in the place of question mark in the given series? J10L12C3M13?19",
    "options": [
      "T",
      "S",
      "R",
      "Q"
    ],
    "correctAnswer": 1,
    "explanation": "Each letter is paired with its alphabetical position: J=10, L=12, C=3, M=13, and 19 corresponds to S.",
    "optionExplanations": [
      "Pattern Mismatch (T): \"T\" breaks the step-wise progression/positional rule; continuing the sequence gives \"S\" (Each letter is paired with its alphabetical position: J=10, L=12, C=3, M=13, and 19 corresponds to S.).",
      "Correct (S): Each letter is paired with its alphabetical position: J=10, L=12, C=3, M=13, and 19 corresponds to S.",
      "Pattern Mismatch (R): \"R\" breaks the step-wise progression/positional rule; continuing the sequence gives \"S\" (Each letter is paired with its alphabetical position: J=10, L=12, C=3, M=13, and 19 corresponds to S.).",
      "Pattern Mismatch (Q): \"Q\" breaks the step-wise progression/positional rule; continuing the sequence gives \"S\" (Each letter is paired with its alphabetical position: J=10, L=12, C=3, M=13, and 19 corresponds to S.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-44",
    "subject": "Reasoning",
    "topic": "Letter Series",
    "question": "Find the next term in given series. ACCELERATION, ELERAT, CCELERATIO, LERA, ?",
    "options": [
      "LERATI",
      "RATIO",
      "ELERA",
      "CELERATI"
    ],
    "correctAnswer": 3,
    "explanation": "Odd terms drop 1 letter from each end of the previous odd term: ACCELERATION -> CCELERATIO -> CELERATI.",
    "optionExplanations": [
      "Pattern Mismatch (LERATI): \"LERATI\" breaks the step-wise progression/positional rule; continuing the sequence gives \"CELERATI\" (Odd terms drop 1 letter from each end of the previous odd term: ACCELERATION -> CCELERATIO -> CELERATI.).",
      "Pattern Mismatch (RATIO): \"RATIO\" breaks the step-wise progression/positional rule; continuing the sequence gives \"CELERATI\" (Odd terms drop 1 letter from each end of the previous odd term: ACCELERATION -> CCELERATIO -> CELERATI.).",
      "Pattern Mismatch (ELERA): \"ELERA\" breaks the step-wise progression/positional rule; continuing the sequence gives \"CELERATI\" (Odd terms drop 1 letter from each end of the previous odd term: ACCELERATION -> CCELERATIO -> CELERATI.).",
      "Correct (CELERATI): Odd terms drop 1 letter from each end of the previous odd term: ACCELERATION -> CCELERATIO -> CELERATI."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-45",
    "subject": "Reasoning",
    "topic": "Inequalities",
    "question": "Statement: I > N >= T = E > R >= V = A < L\nConclusions:\ni) N > E\nii) T > V\nChoose: (A) Only i (B) Only ii (C) Either (D) Neither (E) Both",
    "options": [
      "C",
      "B",
      "A",
      "D"
    ],
    "correctAnswer": 1,
    "explanation": "N >= T = E allows N = E (so N > E is not definitely true), whereas T = E > R >= V gives T > V -> Only ii (B) follows.",
    "optionExplanations": [
      "Incorrect (C): \"C\" does not satisfy the Inequalities conditions; \"B\" is verified because N >= T = E allows N = E (so N > E is not definitely true), whereas T = E > R >= V gives T > V -> Only ii (B) follows.",
      "Correct (B): N >= T = E allows N = E (so N > E is not definitely true), whereas T = E > R >= V gives T > V -> Only ii (B) follows.",
      "Incorrect (A): \"A\" does not satisfy the Inequalities conditions; \"B\" is verified because N >= T = E allows N = E (so N > E is not definitely true), whereas T = E > R >= V gives T > V -> Only ii (B) follows.",
      "Incorrect (D): \"D\" does not satisfy the Inequalities conditions; \"B\" is verified because N >= T = E allows N = E (so N > E is not definitely true), whereas T = E > R >= V gives T > V -> Only ii (B) follows."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-46",
    "subject": "Reasoning",
    "topic": "Statement & Assumptions",
    "question": "Statement: Better late than never.\nAssumptions:\n1. It's always better to do things late.\n2. It is better to do something late than not do it at all.\nChoose: (A) Only 1 (B) Only 2 (C) Neither (D) Both",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "correctAnswer": 1,
    "explanation": "The proverb means completing a task late is preferable to never doing it at all -> Only assumption 2 (B) is implicit.",
    "optionExplanations": [
      "Incorrect (A): \"A\" does not satisfy the Statement & Assumptions conditions; \"B\" is verified because The proverb means completing a task late is preferable to never doing it at all -> Only assumption 2 (B) is implicit.",
      "Correct (B): The proverb means completing a task late is preferable to never doing it at all -> Only assumption 2 (B) is implicit.",
      "Incorrect (C): \"C\" does not satisfy the Statement & Assumptions conditions; \"B\" is verified because The proverb means completing a task late is preferable to never doing it at all -> Only assumption 2 (B) is implicit.",
      "Incorrect (D): \"D\" does not satisfy the Statement & Assumptions conditions; \"B\" is verified because The proverb means completing a task late is preferable to never doing it at all -> Only assumption 2 (B) is implicit."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-47",
    "subject": "Reasoning",
    "topic": "Coding-Decoding",
    "question": "In a certain code language, if SNITCH is coded as NSITHC, then how is FRIDAY coded in that language?",
    "options": [
      "FIRADY",
      "FDARIY",
      "RFIDYA",
      "RFDIYA"
    ],
    "correctAnswer": 2,
    "explanation": "Adjacent letter pairs are swapped: FR->RF, ID->ID, AY->YA => RFIDYA.",
    "optionExplanations": [
      "Cipher Mismatch (FIRADY): Applying the exact letter/digit mapping produces \"RFIDYA\", whereas \"FIRADY\" breaks the shift/reversal rule (Adjacent letter pairs are swapped: FR->RF, ID->ID, AY->YA => RFIDYA.).",
      "Cipher Mismatch (FDARIY): Applying the exact letter/digit mapping produces \"RFIDYA\", whereas \"FDARIY\" breaks the shift/reversal rule (Adjacent letter pairs are swapped: FR->RF, ID->ID, AY->YA => RFIDYA.).",
      "Correct (RFIDYA): Adjacent letter pairs are swapped: FR->RF, ID->ID, AY->YA => RFIDYA.",
      "Cipher Mismatch (RFDIYA): Applying the exact letter/digit mapping produces \"RFIDYA\", whereas \"RFDIYA\" breaks the shift/reversal rule (Adjacent letter pairs are swapped: FR->RF, ID->ID, AY->YA => RFIDYA.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-48",
    "subject": "Reasoning",
    "topic": "Statement & Conclusions",
    "question": "Statement: Students who have scored more than 80 percent in the exams can skip the second round of interview and attend the final round.\nConclusions:\ni) All the students who scored below 80 percent will definitely attend all rounds of interview.\nii) The interview contains a total of 3 rounds.\nChoose: (A) Only i (B) Only ii (C) Either (D) Neither (E) Both",
    "options": [
      "D",
      "B",
      "C",
      "A"
    ],
    "correctAnswer": 1,
    "explanation": "Skipping round 2 to attend the final round implies there are 3 rounds in total (ii follows), whereas candidates below 80% might get eliminated before attending all rounds -> Only ii (B) follows.",
    "optionExplanations": [
      "Incorrect (D): \"D\" does not satisfy the Statement & Conclusions conditions; \"B\" is verified because Skipping round 2 to attend the final round implies there are 3 rounds in total (ii follows), whereas candidates below 80% might get eliminated before attending all rounds -> Only ii (B) follows.",
      "Correct (B): Skipping round 2 to attend the final round implies there are 3 rounds in total (ii follows), whereas candidates below 80% might get eliminated before attending all rounds -> Only ii (B) follows.",
      "Incorrect (C): \"C\" does not satisfy the Statement & Conclusions conditions; \"B\" is verified because Skipping round 2 to attend the final round implies there are 3 rounds in total (ii follows), whereas candidates below 80% might get eliminated before attending all rounds -> Only ii (B) follows.",
      "Incorrect (A): \"A\" does not satisfy the Statement & Conclusions conditions; \"B\" is verified because Skipping round 2 to attend the final round implies there are 3 rounds in total (ii follows), whereas candidates below 80% might get eliminated before attending all rounds -> Only ii (B) follows."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-49",
    "subject": "Reasoning",
    "topic": "Statement & Assumptions",
    "question": "Statement: The candidates were asked to travel on their own to attend the first round of the interview.\nAssumptions:\n1. The money will be reimbursed once the candidate is selected.\n2. The company might provide a bus to attend the next rounds of the interview.\nChoose: (A) Only 1 (B) Only 2 (C) Neither (D) Both",
    "options": [
      "D",
      "B",
      "A",
      "C"
    ],
    "correctAnswer": 3,
    "explanation": "Neither future reimbursement (1) nor company bus transport in later rounds (2) is implied -> Neither 1 nor 2 (C) is implicit.",
    "optionExplanations": [
      "Incorrect (D): \"D\" does not satisfy the Statement & Assumptions conditions; \"C\" is verified because Neither future reimbursement (1) nor company bus transport in later rounds (2) is implied -> Neither 1 nor 2 (C) is implicit.",
      "Incorrect (B): \"B\" does not satisfy the Statement & Assumptions conditions; \"C\" is verified because Neither future reimbursement (1) nor company bus transport in later rounds (2) is implied -> Neither 1 nor 2 (C) is implicit.",
      "Incorrect (A): \"A\" does not satisfy the Statement & Assumptions conditions; \"C\" is verified because Neither future reimbursement (1) nor company bus transport in later rounds (2) is implied -> Neither 1 nor 2 (C) is implicit.",
      "Correct (C): Neither future reimbursement (1) nor company bus transport in later rounds (2) is implied -> Neither 1 nor 2 (C) is implicit."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-reas-50",
    "subject": "Reasoning",
    "topic": "Blood Relations",
    "question": "A is the husband of D. E is the daughter-in-law of A whose only son is B. C is the mother of A. How is C related to B?",
    "options": [
      "Grandmother",
      "Mother-in-law",
      "Mother",
      "Aunt"
    ],
    "correctAnswer": 0,
    "explanation": "A is B's father and C is A's mother, so C is B's paternal Grandmother.",
    "optionExplanations": [
      "Correct (Grandmother): A is B's father and C is A's mother, so C is B's paternal Grandmother.",
      "Relation Mismatch (Mother-in-law): \"Mother-in-law\" represents a different generation or collateral link; tracing the family tree yields \"Grandmother\" (A is B's father and C is A's mother, so C is B's paternal Grandmother.).",
      "Relation Mismatch (Mother): \"Mother\" represents a different generation or collateral link; tracing the family tree yields \"Grandmother\" (A is B's father and C is A's mother, so C is B's paternal Grandmother.).",
      "Relation Mismatch (Aunt): \"Aunt\" represents a different generation or collateral link; tracing the family tree yields \"Grandmother\" (A is B's father and C is A's mother, so C is B's paternal Grandmother.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-odia-01",
    "subject": "Odia Language",
    "topic": "ସମାର୍ଥବୋଧକ ଶବ୍ଦ",
    "question": "'ସିଂହ'ର ସମାର୍ଥବୋଧକ ଶବ୍ଦଟି କ'ଣ ?",
    "options": [
      "ମାତଙ୍ଗ",
      "ମୃଗେନ୍ଦ୍ର",
      "ଶାଖାମୃଗ",
      "ଦ୍ୱିରଦ"
    ],
    "correctAnswer": 1,
    "explanation": "'ମୃଗେନ୍ଦ୍ର' (ମୃଗ + ଇନ୍ଦ୍ର = ପଶୁରାଜ; କେଶରୀ, ପଞ୍ଚାନନ, ହରି) ହେଉଛି 'ସିଂହ'ର ସମାର୍ଥବୋଧକ ଶବ୍ଦ ।",
    "optionExplanations": [
      "ଶବ୍ଦାର୍ଥ ଅସଙ୍ଗତି: 'ମାତଙ୍ଗ'ର ଅର୍ଥ 'ହାତୀ' (ଗଜ, ଦନ୍ତୀ), ସିଂହ ନୁହେଁ ।",
      "ସଠିକ୍ ଉତ୍ତର: 'ମୃଗେନ୍ଦ୍ର' (ପଶୁମାନଙ୍କ ରାଜା) ହେଉଛି 'ସିଂହ'ର ସମାର୍ଥବୋଧକ ଶବ୍ଦ ।",
      "ଶବ୍ଦାର୍ଥ ଅସଙ୍ଗତି: 'ଶାଖାମୃଗ'ର ଅର୍ଥ 'ମାଙ୍କଡ଼' ବା 'ବାନର', ସିଂହ ନୁହେଁ ।",
      "ଶବ୍ଦାର୍ଥ ଅସଙ୍ଗତି: 'ଦ୍ୱିରଦ'ର ଅର୍ଥ ମଧ୍ୟ 'ହାତୀ', ସିଂହ ନୁହେଁ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-odia-02",
    "subject": "Odia Language",
    "topic": "ଅବ୍ୟୟ ପଦ",
    "question": "ପ୍ରଦତ୍ତ ପଦମଧ୍ୟରୁ କେଉଁଟି ନିଶ୍ଚୟବୋଧକ ଅବ୍ୟୟର ଉଦାହରଣ ?",
    "options": [
      "ଆହା",
      "ଆଗୋ",
      "ଅବଶ୍ୟ",
      "ଯେଣୁ"
    ],
    "correctAnswer": 2,
    "explanation": "'ଅବଶ୍ୟ' (ନିଶ୍ଚୟ, ଏକାନ୍ତ, ନିଃସନ୍ଦେହ) ନିଶ୍ଚିତତା ପ୍ରକାଶ କରୁଥିବାରୁ ଏହା ନିଶ୍ଚୟବୋଧକ ଅବ୍ୟୟ ।",
    "optionExplanations": [
      "ଅବ୍ୟୟ ଭେଦ: 'ଆହା' ଦୁଃଖ, ଦୟା ବା ଆନନ୍ଦ ପ୍ରକାଶ କରୁଥିବାରୁ ଏହା ଭାବବାଚକ ଅବ୍ୟୟ ।",
      "ଅବ୍ୟୟ ଭେଦ: 'ଆଗୋ' ଡାକିବା ବା ସମ୍ବୋଧନ କରିବାରେ ବ୍ୟବହୃତ ହେଉଥିବାରୁ ଏହା ସମ୍ବୋଧନସୂଚକ ଅବ୍ୟୟ ।",
      "ସଠିକ୍ ଉତ୍ତର: 'ଅବଶ୍ୟ' ନିଶ୍ଚିତତା ସୂଚାଉଥିବାରୁ ଏହା ନିଶ୍ଚୟବୋଧକ ଅବ୍ୟୟ ।",
      "ଅବ୍ୟୟ ଭେଦ: 'ଯେଣୁ' କାରଣ ବା ହେତୁ ବୁଝାଉଥିବାରୁ ଏହା ହେତୁବୋଧକ ଅବ୍ୟୟ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-odia-03",
    "subject": "Odia Language",
    "topic": "ଅନୁଚ୍ଛେଦ (Comprehension)",
    "passage": "ମେଘାଚ୍ଛନ୍ନ ନୈଶ ଆକାଶରେ କ୍ଷଣପ୍ରଭାର ଚପଳ ଆଲୋକ ନିର୍ଜନ ପ୍ରାନ୍ତର-ବିହାରୀ ସନ୍ଦିଗ୍ଧ ପଥିକର ବିବ୍ରତ ଦୃଷ୍ଟିରୁ ଅନ୍ଧକାରକୁ କିଞ୍ଚିତ୍ ଅପସାରିତ କରି ଯେଉଁ ଆଶାର ସଞ୍ଚାର କରେ, ତାହା ପୁଣି ନୈରାଶ୍ୟରେ ପରିଣତ ହୁଏ । କୋମଳ କଳିକାଟି ଫୁଟି ମଉଳିଯାଏ । ଯୁବତୀର ସରସ ସରଳ ହାସ୍ୟଟି ଫୁଟି ଉଠେ କ୍ଷଣକ ପାଇଁ ଯୁବକର ହୃଦୟକୁ ଟାଣିନେବାକୁ । ଯୁବକ ଚଞ୍ଚଳ ହୋଇଉଠେ ନିଜକୁ ରୂପବତୀର ସୌନ୍ଦର୍ଯ୍ୟରେ ଭସାଇ ଦେବାପାଇଁ । ସେ ନିଜକୁ ଭୁଲି ଯେତେବେଳେ ତା'ର ସର୍ବସ୍ୱ ଅର୍ପଣ କରେ, ସେତେବେଳେ ସେହି ରମଣୀର ଅଭିସନ୍ଧିପୂର୍ଣ୍ଣ ଦୁଇଟି ନୀରସ କଥା ତା' ଜୀବନକୁ ବ୍ୟର୍ଥ କରିଦିଏ । ଦୁଇଟି ହୃଦୟ ଉନ୍ମୁକ୍ତ ହୁଏ । ସରଳ ଭାବ ଫୁଟି ଉଠେ; କିନ୍ତୁ ଅପ୍ରତ୍ୟାଶିତ ବିଚ୍ଛେଦ ଆସି ବାଧା ଦିଏ, ମନ କଥା ମନରେ ରହେ । ଜଣେ ଜଣକୁ ଅନୁସରଣ କରେ ନିଃସ୍ୱାର୍ଥ ସ୍ନେହ ଓ ପ୍ରେମ ଦେବାପାଇଁ, କିନ୍ତୁ ପ୍ରତ୍ୟାଖ୍ୟାନରେ ମର୍ମଦାହ ପାଏ । ସୁନ୍ଦରୀକୁ ଦେଖି ଯୁବକ ଆକୃଷ୍ଟ ହୁଏ; ମୁହୂର୍ତ୍ତକେ କେତେ ଯୁଗାନ୍ତର ପାଇଁ ବିଫଳ ବାସନା ପୋଷଣ କରେ । ମଳୟ ସ୍ପର୍ଶରେ ଯୌବନ-ବୀଣା ବାଜି ଉଠେ, ପୁଣି ଜଗତର କର୍କଶତା ମଧ୍ୟରେ ନୀରବ ରହେ । ପ୍ରସ୍ଫୁଟିତ କୁସୁମର ସୌରଭ ଓ ମଧୁପର ଗୁଞ୍ଜନ ଆକୁଳତା ସୃଷ୍ଟି କରେ । ସୁଖର ସଂସାର ବିପର୍ଯ୍ୟସ୍ତ ହେବା ଯଦି ବିଧିର ବିଧାନ ହୁଏ; ତାହାହେଲେ ସୁଖ ପ୍ରୟାସରେ ଲାଭ କ'ଣ ? କ୍ଷଣିକ ମାନସିକ ଉଲ୍ଲାସରେ ଜଗତର ଅସ୍ଥାୟୀ ସୌନ୍ଦର୍ଯ୍ୟରୁ ଯେଉଁ ସୁଖ ମିଳେ, ତାହା ଗୋଟିଏ ଛାୟା ମାତ୍ର । ପ୍ରକୃତ ସୁଖ ପାଇବା ପ୍ରତ୍ୟେକ ମନୁଷ୍ୟର କାର୍ଯ୍ୟାଧୀନ; ଏଥିରେ ବିଧିକୃତ କୌଣସି ପ୍ରତିବନ୍ଧକ ନାହିଁ । ଜୀବନର ଉପାଦେୟତା ବୁଝିବା ଖୁବ୍ ସହଜ ନୁହେଁ ।",
    "question": "ନୈଶ ଆକାଶରେ କାହାର ଚପଳ ଆଲୋକ ଦେଖାଯାଏ ?",
    "options": [
      "ମଳୟର",
      "ସୌନ୍ଦର୍ଯ୍ୟର",
      "ହାସ୍ୟର",
      "କ୍ଷଣପ୍ରଭାର"
    ],
    "correctAnswer": 3,
    "explanation": "ଅନୁଚ୍ଛେଦର ପ୍ରଥମ ବାକ୍ୟରେ ଲେଖାଯାଇଛି: 'ମେଘାଚ୍ଛନ୍ନ ନୈଶ ଆକାଶରେ କ୍ଷଣପ୍ରଭାର ଚପଳ ଆଲୋକ...' (କ୍ଷଣପ୍ରଭା = ବିଜୁଳି) ।",
    "optionExplanations": [
      "ତଥ୍ୟ ଅସଙ୍ଗତି: ମଳୟ (ପବନ)ର ସ୍ପର୍ଶ ବିଷୟରେ ପରେ କୁହାଯାଇଛି, ଚପଳ ଆଲୋକ ନୁହେଁ ।",
      "ତଥ୍ୟ ଅସଙ୍ଗତି: ସୌନ୍ଦର୍ଯ୍ୟର ଆଲୋକ ବିଷୟରେ ଏହି ବାକ୍ୟରେ କୁହାଯାଇ ନାହିଁ ।",
      "ତଥ୍ୟ ଅସଙ୍ଗତି: ହାସ୍ୟ ଯୁବତୀର ମୁଖରେ ଫୁଟିଉଠେ, ଆକାଶରେ ନୁହେଁ ।",
      "ସଠିକ୍ ଉତ୍ତର: ନୈଶ ଆକାଶରେ କ୍ଷଣପ୍ରଭା (ବିଜୁଳି)ର ଚପଳ ଆଲୋକ ଦେଖାଯାଏ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-odia-04",
    "subject": "Odia Language",
    "topic": "ଅନୁଚ୍ଛେଦ (Comprehension)",
    "passage": "ମେଘାଚ୍ଛନ୍ନ ନୈଶ ଆକାଶରେ କ୍ଷଣପ୍ରଭାର ଚପଳ ଆଲୋକ ନିର୍ଜନ ପ୍ରାନ୍ତର-ବିହାରୀ ସନ୍ଦିଗ୍ଧ ପଥିକର ବିବ୍ରତ ଦୃଷ୍ଟିରୁ ଅନ୍ଧକାରକୁ କିଞ୍ଚିତ୍ ଅପସାରିତ କରି ଯେଉଁ ଆଶାର ସଞ୍ଚାର କରେ, ତାହା ପୁଣି ନୈରାଶ୍ୟରେ ପରିଣତ ହୁଏ । କୋମଳ କଳିକାଟି ଫୁଟି ମଉଳିଯାଏ । ଯୁବତୀର ସରସ ସରଳ ହାସ୍ୟଟି ଫୁଟି ଉଠେ କ୍ଷଣକ ପାଇଁ ଯୁବକର ହୃଦୟକୁ ଟାଣିନେବାକୁ । ଯୁବକ ଚଞ୍ଚଳ ହୋଇଉଠେ ନିଜକୁ ରୂପବତୀର ସୌନ୍ଦର୍ଯ୍ୟରେ ଭସାଇ ଦେବାପାଇଁ । ସେ ନିଜକୁ ଭୁଲି ଯେତେବେଳେ ତା'ର ସର୍ବସ୍ୱ ଅର୍ପଣ କରେ, ସେତେବେଳେ ସେହି ରମଣୀର ଅଭିସନ୍ଧିପୂର୍ଣ୍ଣ ଦୁଇଟି ନୀରସ କଥା ତା' ଜୀବନକୁ ବ୍ୟର୍ଥ କରିଦିଏ । ଦୁଇଟି ହୃଦୟ ଉନ୍ମୁକ୍ତ ହୁଏ । ସରଳ ଭାବ ଫୁଟି ଉଠେ; କିନ୍ତୁ ଅପ୍ରତ୍ୟାଶିତ ବିଚ୍ଛେଦ ଆସି ବାଧା ଦିଏ, ମନ କଥା ମନରେ ରହେ । ଜଣେ ଜଣକୁ ଅନୁସରଣ କରେ ନିଃସ୍ୱାର୍ଥ ସ୍ନେହ ଓ ପ୍ରେମ ଦେବାପାଇଁ, କିନ୍ତୁ ପ୍ରତ୍ୟାଖ୍ୟାନରେ ମର୍ମଦାହ ପାଏ । ସୁନ୍ଦରୀକୁ ଦେଖି ଯୁବକ ଆକୃଷ୍ଟ ହୁଏ; ମୁହୂର୍ତ୍ତକେ କେତେ ଯୁଗାନ୍ତର ପାଇଁ ବିଫଳ ବାସନା ପୋଷଣ କରେ । ମଳୟ ସ୍ପର୍ଶରେ ଯୌବନ-ବୀଣା ବାଜି ଉଠେ, ପୁଣି ଜଗତର କର୍କଶତା ମଧ୍ୟରେ ନୀରବ ରହେ । ପ୍ରସ୍ଫୁଟିତ କୁସୁମର ସୌରଭ ଓ ମଧୁପର ଗୁଞ୍ଜନ ଆକୁଳତା ସୃଷ୍ଟି କରେ । ସୁଖର ସଂସାର ବିପର୍ଯ୍ୟସ୍ତ ହେବା ଯଦି ବିଧିର ବିଧାନ ହୁଏ; ତାହାହେଲେ ସୁଖ ପ୍ରୟାସରେ ଲାଭ କ'ଣ ? କ୍ଷଣିକ ମାନସିକ ଉଲ୍ଲାସରେ ଜଗତର ଅସ୍ଥାୟୀ ସୌନ୍ଦର୍ଯ୍ୟରୁ ଯେଉଁ ସୁଖ ମିଳେ, ତାହା ଗୋଟିଏ ଛାୟା ମାତ୍ର । ପ୍ରକୃତ ସୁଖ ପାଇବା ପ୍ରତ୍ୟେକ ମନୁଷ୍ୟର କାର୍ଯ୍ୟାଧୀନ; ଏଥିରେ ବିଧିକୃତ କୌଣସି ପ୍ରତିବନ୍ଧକ ନାହିଁ । ଜୀବନର ଉପାଦେୟତା ବୁଝିବା ଖୁବ୍ ସହଜ ନୁହେଁ ।",
    "question": "କେତେବେଳେ ମନକଥା ମନରେ ରହେ ?",
    "options": [
      "ମେଘାଚ୍ଛନ୍ନରେ",
      "ଅପ୍ରତ୍ୟାଶିତ ବିଚ୍ଛେଦରେ",
      "କର୍କଶତାରେ",
      "ପ୍ରତିବନ୍ଧକରେ"
    ],
    "correctAnswer": 1,
    "explanation": "ଅନୁଚ୍ଛେଦରେ ସ୍ପଷ୍ଟ ଉଲ୍ଲେଖ ଅଛି: 'କିନ୍ତୁ ଅପ୍ରତ୍ୟାଶିତ ବିଚ୍ଛେଦ ଆସି ବାଧା ଦିଏ, ମନ କଥା ମନରେ ରହେ ।'",
    "optionExplanations": [
      "ତଥ୍ୟ ଅସଙ୍ଗତି: ମେଘାଚ୍ଛନ୍ନ ନୈଶ ଆକାଶରେ ପଥିକର ଆଶା ଓ ନୈରାଶ୍ୟ କଥା କୁହାଯାଇଛି ।",
      "ସଠିକ୍ ଉତ୍ତର: ଅପ୍ରତ୍ୟାଶିତ ବିଚ୍ଛେଦ ଆସି ବାଧା ଦେଲେ ମନ କଥା ମନରେ ରହିଯାଏ ।",
      "ତଥ୍ୟ ଅସଙ୍ଗତି: ଜଗତର କର୍କଶତା ମଧ୍ୟରେ ଯୌବନ-ବୀଣା ନୀରବ ରହେ ବୋଲି ଲେଖାଯାଇଛି ।",
      "ତଥ୍ୟ ଅସଙ୍ଗତି: ପ୍ରତିବନ୍ଧକ ଶବ୍ଦଟି ପ୍ରକୃତ ସୁଖ ପାଇବା ପ୍ରସଙ୍ଗରେ ବ୍ୟବହୃତ ହୋଇଛି ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-odia-05",
    "subject": "Odia Language",
    "topic": "ଅନୁଚ୍ଛେଦ (Comprehension)",
    "passage": "ମେଘାଚ୍ଛନ୍ନ ନୈଶ ଆକାଶରେ କ୍ଷଣପ୍ରଭାର ଚପଳ ଆଲୋକ ନିର୍ଜନ ପ୍ରାନ୍ତର-ବିହାରୀ ସନ୍ଦିଗ୍ଧ ପଥିକର ବିବ୍ରତ ଦୃଷ୍ଟିରୁ ଅନ୍ଧକାରକୁ କିଞ୍ଚିତ୍ ଅପସାରିତ କରି ଯେଉଁ ଆଶାର ସଞ୍ଚାର କରେ, ତାହା ପୁଣି ନୈରାଶ୍ୟରେ ପରିଣତ ହୁଏ । କୋମଳ କଳିକାଟି ଫୁଟି ମଉଳିଯାଏ । ଯୁବତୀର ସରସ ସରଳ ହାସ୍ୟଟି ଫୁଟି ଉଠେ କ୍ଷଣକ ପାଇଁ ଯୁବକର ହୃଦୟକୁ ଟାଣିନେବାକୁ । ଯୁବକ ଚଞ୍ଚଳ ହୋଇଉଠେ ନିଜକୁ ରୂପବତୀର ସୌନ୍ଦର୍ଯ୍ୟରେ ଭସାଇ ଦେବାପାଇଁ । ସେ ନିଜକୁ ଭୁଲି ଯେତେବେଳେ ତା'ର ସର୍ବସ୍ୱ ଅର୍ପଣ କରେ, ସେତେବେଳେ ସେହି ରମଣୀର ଅଭିସନ୍ଧିପୂର୍ଣ୍ଣ ଦୁଇଟି ନୀରସ କଥା ତା' ଜୀବନକୁ ବ୍ୟର୍ଥ କରିଦିଏ । ଦୁଇଟି ହୃଦୟ ଉନ୍ମୁକ୍ତ ହୁଏ । ସରଳ ଭାବ ଫୁଟି ଉଠେ; କିନ୍ତୁ ଅପ୍ରତ୍ୟାଶିତ ବିଚ୍ଛେଦ ଆସି ବାଧା ଦିଏ, ମନ କଥା ମନରେ ରହେ । ଜଣେ ଜଣକୁ ଅନୁସରଣ କରେ ନିଃସ୍ୱାର୍ଥ ସ୍ନେହ ଓ ପ୍ରେମ ଦେବାପାଇଁ, କିନ୍ତୁ ପ୍ରତ୍ୟାଖ୍ୟାନରେ ମର୍ମଦାହ ପାଏ । ସୁନ୍ଦରୀକୁ ଦେଖି ଯୁବକ ଆକୃଷ୍ଟ ହୁଏ; ମୁହୂର୍ତ୍ତକେ କେତେ ଯୁଗାନ୍ତର ପାଇଁ ବିଫଳ ବାସନା ପୋଷଣ କରେ । ମଳୟ ସ୍ପର୍ଶରେ ଯୌବନ-ବୀଣା ବାଜି ଉଠେ, ପୁଣି ଜଗତର କର୍କଶତା ମଧ୍ୟରେ ନୀରବ ରହେ । ପ୍ରସ୍ଫୁଟିତ କୁସୁମର ସୌରଭ ଓ ମଧୁପର ଗୁଞ୍ଜନ ଆକୁଳତା ସୃଷ୍ଟି କରେ । ସୁଖର ସଂସାର ବିପର୍ଯ୍ୟସ୍ତ ହେବା ଯଦି ବିଧିର ବିଧାନ ହୁଏ; ତାହାହେଲେ ସୁଖ ପ୍ରୟାସରେ ଲାଭ କ'ଣ ? କ୍ଷଣିକ ମାନସିକ ଉଲ୍ଲାସରେ ଜଗତର ଅସ୍ଥାୟୀ ସୌନ୍ଦର୍ଯ୍ୟରୁ ଯେଉଁ ସୁଖ ମିଳେ, ତାହା ଗୋଟିଏ ଛାୟା ମାତ୍ର । ପ୍ରକୃତ ସୁଖ ପାଇବା ପ୍ରତ୍ୟେକ ମନୁଷ୍ୟର କାର୍ଯ୍ୟାଧୀନ; ଏଥିରେ ବିଧିକୃତ କୌଣସି ପ୍ରତିବନ୍ଧକ ନାହିଁ । ଜୀବନର ଉପାଦେୟତା ବୁଝିବା ଖୁବ୍ ସହଜ ନୁହେଁ ।",
    "question": "କେତେବେଳେ ଯୌବନବୀଣା ବାଜିଉଠେ ?",
    "options": [
      "ମଳୟ ସ୍ପର୍ଶରେ",
      "ହାସ୍ୟରେ",
      "ଅନୁସରଣରେ",
      "ବିଚ୍ଛେଦରେ"
    ],
    "correctAnswer": 0,
    "explanation": "ଅନୁଚ୍ଛେଦରେ ସ୍ପଷ୍ଟ ଲେଖାଯାଇଛି: 'ମଳୟ ସ୍ପର୍ଶରେ ଯୌବନ-ବୀଣା ବାଜି ଉଠେ, ପୁଣି ଜଗତର କର୍କଶତା ମଧ୍ୟରେ ନୀରବ ରହେ ।'",
    "optionExplanations": [
      "ସଠିକ୍ ଉତ୍ତର: ମଳୟ ସ୍ପର୍ଶରେ ଯୌବନ-ବୀଣା ବାଜିଉଠେ ।",
      "ତଥ୍ୟ ଅସଙ୍ଗତି: ହାସ୍ୟ ଯୁବକର ହୃଦୟକୁ ଟାଣିନିଏ ବୋଲି ଲେଖାଯାଇଛି ।",
      "ତଥ୍ୟ ଅସଙ୍ଗତି: ଅନୁସରଣ ନିଃସ୍ୱାର୍ଥ ସ୍ନେହ ଓ ପ୍ରେମ ଦେବା ପାଇଁ କରାଯାଏ ।",
      "ତଥ୍ୟ ଅସଙ୍ଗତି: ବିଚ୍ଛେଦରେ ମନ କଥା ମନରେ ରହିଯାଏ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-odia-06",
    "subject": "Odia Language",
    "topic": "ଅନୁଚ୍ଛେଦ (Comprehension)",
    "passage": "ମେଘାଚ୍ଛନ୍ନ ନୈଶ ଆକାଶରେ କ୍ଷଣପ୍ରଭାର ଚପଳ ଆଲୋକ ନିର୍ଜନ ପ୍ରାନ୍ତର-ବିହାରୀ ସନ୍ଦିଗ୍ଧ ପଥିକର ବିବ୍ରତ ଦୃଷ୍ଟିରୁ ଅନ୍ଧକାରକୁ କିଞ୍ଚିତ୍ ଅପସାରିତ କରି ଯେଉଁ ଆଶାର ସଞ୍ଚାର କରେ, ତାହା ପୁଣି ନୈରାଶ୍ୟରେ ପରିଣତ ହୁଏ । କୋମଳ କଳିକାଟି ଫୁଟି ମଉଳିଯାଏ । ଯୁବତୀର ସରସ ସରଳ ହାସ୍ୟଟି ଫୁଟି ଉଠେ କ୍ଷଣକ ପାଇଁ ଯୁବକର ହୃଦୟକୁ ଟାଣିନେବାକୁ । ଯୁବକ ଚଞ୍ଚଳ ହୋଇଉଠେ ନିଜକୁ ରୂପବତୀର ସୌନ୍ଦର୍ଯ୍ୟରେ ଭସାଇ ଦେବାପାଇଁ । ସେ ନିଜକୁ ଭୁଲି ଯେତେବେଳେ ତା'ର ସର୍ବସ୍ୱ ଅର୍ପଣ କରେ, ସେତେବେଳେ ସେହି ରମଣୀର ଅଭିସନ୍ଧିପୂର୍ଣ୍ଣ ଦୁଇଟି ନୀରସ କଥା ତା' ଜୀବନକୁ ବ୍ୟର୍ଥ କରିଦିଏ । ଦୁଇଟି ହୃଦୟ ଉନ୍ମୁକ୍ତ ହୁଏ । ସରଳ ଭାବ ଫୁଟି ଉଠେ; କିନ୍ତୁ ଅପ୍ରତ୍ୟାଶିତ ବିଚ୍ଛେଦ ଆସି ବାଧା ଦିଏ, ମନ କଥା ମନରେ ରହେ । ଜଣେ ଜଣକୁ ଅନୁସରଣ କରେ ନିଃସ୍ୱାର୍ଥ ସ୍ନେହ ଓ ପ୍ରେମ ଦେବାପାଇଁ, କିନ୍ତୁ ପ୍ରତ୍ୟାଖ୍ୟାନରେ ମର୍ମଦାହ ପାଏ । ସୁନ୍ଦରୀକୁ ଦେଖି ଯୁବକ ଆକୃଷ୍ଟ ହୁଏ; ମୁହୂର୍ତ୍ତକେ କେତେ ଯୁଗାନ୍ତର ପାଇଁ ବିଫଳ ବାସନା ପୋଷଣ କରେ । ମଳୟ ସ୍ପର୍ଶରେ ଯୌବନ-ବୀଣା ବାଜି ଉଠେ, ପୁଣି ଜଗତର କର୍କଶତା ମଧ୍ୟରେ ନୀରବ ରହେ । ପ୍ରସ୍ଫୁଟିତ କୁସୁମର ସୌରଭ ଓ ମଧୁପର ଗୁଞ୍ଜନ ଆକୁଳତା ସୃଷ୍ଟି କରେ । ସୁଖର ସଂସାର ବିପର୍ଯ୍ୟସ୍ତ ହେବା ଯଦି ବିଧିର ବିଧାନ ହୁଏ; ତାହାହେଲେ ସୁଖ ପ୍ରୟାସରେ ଲାଭ କ'ଣ ? କ୍ଷଣିକ ମାନସିକ ଉଲ୍ଲାସରେ ଜଗତର ଅସ୍ଥାୟୀ ସୌନ୍ଦର୍ଯ୍ୟରୁ ଯେଉଁ ସୁଖ ମିଳେ, ତାହା ଗୋଟିଏ ଛାୟା ମାତ୍ର । ପ୍ରକୃତ ସୁଖ ପାଇବା ପ୍ରତ୍ୟେକ ମନୁଷ୍ୟର କାର୍ଯ୍ୟାଧୀନ; ଏଥିରେ ବିଧିକୃତ କୌଣସି ପ୍ରତିବନ୍ଧକ ନାହିଁ । ଜୀବନର ଉପାଦେୟତା ବୁଝିବା ଖୁବ୍ ସହଜ ନୁହେଁ ।",
    "question": "ପ୍ରେମର ପ୍ରତ୍ୟାଖ୍ୟାନରେ ପ୍ରେମିକ କ'ଣ ପାଇଥାଏ ?",
    "options": [
      "ଶୂନ୍ୟତା",
      "ଆନନ୍ଦ",
      "ମର୍ମଦାହ",
      "ମୃତ୍ୟୁ"
    ],
    "correctAnswer": 2,
    "explanation": "ଅନୁଚ୍ଛେଦରେ ସ୍ପଷ୍ଟ ଉଲ୍ଲେଖ ଅଛି: 'ଜଣେ ଜଣକୁ ଅନୁସରଣ କରେ ନିଃସ୍ୱାର୍ଥ ସ୍ନେହ ଓ ପ୍ରେମ ଦେବାପାଇଁ, କିନ୍ତୁ ପ୍ରତ୍ୟାଖ୍ୟାନରେ ମର୍ମଦାହ ପାଏ ।'",
    "optionExplanations": [
      "ତଥ୍ୟ ଅସଙ୍ଗତି: ଅନୁଚ୍ଛେଦରେ 'ଶୂନ୍ୟତା' ଶବ୍ଦ ବ୍ୟବହୃତ ହୋଇନାହିଁ ।",
      "ବିପରୀତ ଅର୍ଥ: ପ୍ରତ୍ୟାଖ୍ୟାନରେ ଆନନ୍ଦ ନୁହେଁ, ଗଭୀର ଯନ୍ତ୍ରଣା (ମର୍ମଦାହ) ମିଳେ ।",
      "ସଠିକ୍ ଉତ୍ତର: ପ୍ରେମର ପ୍ରତ୍ୟାଖ୍ୟାନରେ ପ୍ରେମିକ 'ମର୍ମଦାହ' (ହୃଦୟ ବିଦାରକ ଯନ୍ତ୍ରଣା) ପାଇଥାଏ ।",
      "ତଥ୍ୟ ଅସଙ୍ଗତି: 'ମୃତ୍ୟୁ' ଶବ୍ଦଟି ଅନୁଚ୍ଛେଦରେ ଉଲ୍ଲିଖିତ ନାହିଁ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-odia-07",
    "subject": "Odia Language",
    "topic": "ଅନୁଚ୍ଛେଦ (Comprehension)",
    "passage": "ମେଘାଚ୍ଛନ୍ନ ନୈଶ ଆକାଶରେ କ୍ଷଣପ୍ରଭାର ଚପଳ ଆଲୋକ ନିର୍ଜନ ପ୍ରାନ୍ତର-ବିହାରୀ ସନ୍ଦିଗ୍ଧ ପଥିକର ବିବ୍ରତ ଦୃଷ୍ଟିରୁ ଅନ୍ଧକାରକୁ କିଞ୍ଚିତ୍ ଅପସାରିତ କରି ଯେଉଁ ଆଶାର ସଞ୍ଚାର କରେ, ତାହା ପୁଣି ନୈରାଶ୍ୟରେ ପରିଣତ ହୁଏ । କୋମଳ କଳିକାଟି ଫୁଟି ମଉଳିଯାଏ । ଯୁବତୀର ସରସ ସରଳ ହାସ୍ୟଟି ଫୁଟି ଉଠେ କ୍ଷଣକ ପାଇଁ ଯୁବକର ହୃଦୟକୁ ଟାଣିନେବାକୁ । ଯୁବକ ଚଞ୍ଚଳ ହୋଇଉଠେ ନିଜକୁ ରୂପବତୀର ସୌନ୍ଦର୍ଯ୍ୟରେ ଭସାଇ ଦେବାପାଇଁ । ସେ ନିଜକୁ ଭୁଲି ଯେତେବେଳେ ତା'ର ସର୍ବସ୍ୱ ଅର୍ପଣ କରେ, ସେତେବେଳେ ସେହି ରମଣୀର ଅଭିସନ୍ଧିପୂର୍ଣ୍ଣ ଦୁଇଟି ନୀରସ କଥା ତା' ଜୀବନକୁ ବ୍ୟର୍ଥ କରିଦିଏ । ଦୁଇଟି ହୃଦୟ ଉନ୍ମୁକ୍ତ ହୁଏ । ସରଳ ଭାବ ଫୁଟି ଉଠେ; କିନ୍ତୁ ଅପ୍ରତ୍ୟାଶିତ ବିଚ୍ଛେଦ ଆସି ବାଧା ଦିଏ, ମନ କଥା ମନରେ ରହେ । ଜଣେ ଜଣକୁ ଅନୁସରଣ କରେ ନିଃସ୍ୱାର୍ଥ ସ୍ନେହ ଓ ପ୍ରେମ ଦେବାପାଇଁ, କିନ୍ତୁ ପ୍ରତ୍ୟାଖ୍ୟାନରେ ମର୍ମଦାହ ପାଏ । ସୁନ୍ଦରୀକୁ ଦେଖି ଯୁବକ ଆକୃଷ୍ଟ ହୁଏ; ମୁହୂର୍ତ୍ତକେ କେତେ ଯୁଗାନ୍ତର ପାଇଁ ବିଫଳ ବାସନା ପୋଷଣ କରେ । ମଳୟ ସ୍ପର୍ଶରେ ଯୌବନ-ବୀଣା ବାଜି ଉଠେ, ପୁଣି ଜଗତର କର୍କଶତା ମଧ୍ୟରେ ନୀରବ ରହେ । ପ୍ରସ୍ଫୁଟିତ କୁସୁମର ସୌରଭ ଓ ମଧୁପର ଗୁଞ୍ଜନ ଆକୁଳତା ସୃଷ୍ଟି କରେ । ସୁଖର ସଂସାର ବିପର୍ଯ୍ୟସ୍ତ ହେବା ଯଦି ବିଧିର ବିଧାନ ହୁଏ; ତାହାହେଲେ ସୁଖ ପ୍ରୟାସରେ ଲାଭ କ'ଣ ? କ୍ଷଣିକ ମାନସିକ ଉଲ୍ଲାସରେ ଜଗତର ଅସ୍ଥାୟୀ ସୌନ୍ଦର୍ଯ୍ୟରୁ ଯେଉଁ ସୁଖ ମିଳେ, ତାହା ଗୋଟିଏ ଛାୟା ମାତ୍ର । ପ୍ରକୃତ ସୁଖ ପାଇବା ପ୍ରତ୍ୟେକ ମନୁଷ୍ୟର କାର୍ଯ୍ୟାଧୀନ; ଏଥିରେ ବିଧିକୃତ କୌଣସି ପ୍ରତିବନ୍ଧକ ନାହିଁ । ଜୀବନର ଉପାଦେୟତା ବୁଝିବା ଖୁବ୍ ସହଜ ନୁହେଁ ।",
    "question": "ଜଗତର ଅସ୍ଥାୟୀ ସୌନ୍ଦର୍ଯ୍ୟରୁ ଯେଉଁ ସୁଖ ମିଳେ ତାହା ଗୋଟିଏ କ'ଣ ?",
    "options": [
      "ପ୍ରହସନ",
      "ଛାୟା ମାତ୍ର",
      "ମରୀଚିକା",
      "ପ୍ରହେଳିକା"
    ],
    "correctAnswer": 1,
    "explanation": "ଅନୁଚ୍ଛେଦରେ ସ୍ପଷ୍ଟ ଲେଖାଯାଇଛି: 'କ୍ଷଣିକ ମାନସିକ ଉଲ୍ଲାସରେ ଜଗତର ଅସ୍ଥାୟୀ ସୌନ୍ଦର୍ଯ୍ୟରୁ ଯେଉଁ ସୁଖ ମିଳେ, ତାହା ଗୋଟିଏ ଛାୟା ମାତ୍ର ।'",
    "optionExplanations": [
      "ତଥ୍ୟ ଅସଙ୍ଗତି: 'ପ୍ରହସନ' ଶବ୍ଦଟି ଅନୁଚ୍ଛେଦରେ ବ୍ୟବହୃତ ହୋଇନାହିଁ ।",
      "ସଠିକ୍ ଉତ୍ତର: ଅସ୍ଥାୟୀ ସୌନ୍ଦର୍ଯ୍ୟରୁ ମିଳୁଥିବା ସୁଖ ଗୋଟିଏ 'ଛାୟା ମାତ୍ର' ।",
      "ତଥ୍ୟ ଅସଙ୍ଗତି: 'ମରୀଚିକା' ଶବ୍ଦ ଅନୁଚ୍ଛେଦରେ ନାହିଁ ।",
      "ତଥ୍ୟ ଅସଙ୍ଗତି: 'ପ୍ରହେଳିକା' ଶବ୍ଦ ଅନୁଚ୍ଛେଦରେ ବ୍ୟବହୃତ ହୋଇନାହିଁ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-odia-08",
    "subject": "Odia Language",
    "topic": "ସମାର୍ଥବୋଧକ ଶବ୍ଦ",
    "question": "'ସଂସାର'ର ସମାର୍ଥବୋଧକ ଶବ୍ଦଟି କ'ଣ ?",
    "options": [
      "ଭୁବନ",
      "ମହୀରୁହ",
      "ସହସ୍ରାଂଶୁ",
      "ଧରା"
    ],
    "correctAnswer": 0,
    "explanation": "'ଭୁବନ' (ଜଗତ, ବିଶ୍ୱ, ବ୍ରହ୍ମାଣ୍ଡ, ଭବ) ହେଉଛି 'ସଂସାର'ର ସମାର୍ଥବୋଧକ ଶବ୍ଦ ।",
    "optionExplanations": [
      "ସଠିକ୍ ଉତ୍ତର: 'ଭୁବନ' ହେଉଛି 'ସଂସାର' ବା ଜଗତର ସମାର୍ଥବୋଧକ ଶବ୍ଦ ।",
      "ଶବ୍ଦାର୍ଥ ଅସଙ୍ଗତି: 'ମହୀରୁହ' (ମହୀରୁ ଯେ ରୋହଣ କରେ)ର ଅର୍ଥ 'ବୃକ୍ଷ' ବା 'ଗଛ', ସଂସାର ନୁହେଁ ।",
      "ଶବ୍ଦାର୍ଥ ଅସଙ୍ଗତି: 'ସହସ୍ରାଂଶୁ'ର ଅର୍ଥ 'ସୂର୍ଯ୍ୟ' (ଯାହାର ହଜାରେ କିରଣ ଅଛି), ସଂସାର ନୁହେଁ ।",
      "ଶବ୍ଦାର୍ଥ ଅସଙ୍ଗତି: 'ଧରା'ର ଅର୍ଥ 'ପୃଥିବୀ' ବା 'ଧରିତ୍ରୀ', ସମଗ୍ର ସଂସାର/ଭୁବନ ନୁହେଁ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-odia-09",
    "subject": "Odia Language",
    "topic": "କାରକ ଓ ବିଭକ୍ତି",
    "question": "ବାଆକୁ ବତା । ବାକ୍ୟରେ ଥିବା 'ବାଆକୁ' କେଉଁ ବିଭକ୍ତି ?",
    "options": [
      "ସପ୍ତମୀ",
      "ପଞ୍ଚମୀ",
      "ପ୍ରଥମା",
      "ଚତୁର୍ଥୀ"
    ],
    "correctAnswer": 3,
    "explanation": "ନିବାରଣ ବା ପ୍ରତିରୋଧ ('ବାଆକୁ ବତା' = ବାଆକୁ ଅଟକାଇବା ପାଇଁ ବତା) ଅର୍ଥରେ ଚତୁର୍ଥୀ ବିଭକ୍ତି ('ବାରଣାର୍ଥେ ଚତୁର୍ଥୀ') ହୁଏ ।",
    "optionExplanations": [
      "ବିଭକ୍ତି ଅସଙ୍ଗତି: ସପ୍ତମୀ ବିଭକ୍ତି ('ରେ', 'ଠାରେ') ଅଧିକରଣ କାରକରେ ଲାଗେ ।",
      "ବିଭକ୍ତି ଅସଙ୍ଗତି: ପଞ୍ଚମୀ ବିଭକ୍ତି ('ରୁ', 'ଠାରୁ') ଅପାଦାନ କାରକରେ ବ୍ୟବହୃତ ହୁଏ ।",
      "ବିଭକ୍ତି ଅସଙ୍ଗତି: ପ୍ରଥମା ବିଭକ୍ତି କର୍ତ୍ତା କାରକରେ ହୁଏ ।",
      "ସଠିକ୍ ଉତ୍ତର: ନିବାରଣ ବା ପ୍ରତିରୋଧ ଅର୍ଥରେ ('ବାଆକୁ ବତା') ଚତୁର୍ଥୀ ବିଭକ୍ତି ହୋଇଛି ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-odia-10",
    "subject": "Odia Language",
    "topic": "ବିପରୀତ ଶବ୍ଦ",
    "question": "'କୃପଣ'ର ବିପରୀତ ଶବ୍ଦଟି କ'ଣ ?",
    "options": [
      "ଧନୀ",
      "ବଦାନ୍ୟ",
      "ଧନଶାଳୀ",
      "ଧନବାନ"
    ],
    "correctAnswer": 1,
    "explanation": "'କୃପଣ' (ଯେ ଧନ ଖର୍ଚ୍ଚ କରିବାକୁ କୁଣ୍ଠିତ ବା ଲୋଭୀ)ର ସଠିକ୍ ବିପରୀତ ଶବ୍ଦ ହେଉଛି 'ବଦାନ୍ୟ' (ଉଦାର ବା ଦାନଶୀଳ) ।",
    "optionExplanations": [
      "ଅର୍ଥ ଅସଙ୍ଗତି: 'ଧନୀ'ର ବିପରୀତ ଶବ୍ଦ ହେଉଛି 'ନିର୍ଦ୍ଧନ' ବା 'ଦରିଦ୍ର', କୃପଣ ନୁହେଁ ।",
      "ସଠିକ୍ ଉତ୍ତର: 'କୃପଣ'ର ସଠିକ୍ ବିପରୀତ ଶବ୍ଦ ହେଉଛି 'ବଦାନ୍ୟ' (ଦାନଶୀଳ) ।",
      "ଅର୍ଥ ଅସଙ୍ଗତି: 'ଧନଶାଳୀ'ର ବିପରୀତ ହେଉଛି 'ଦରିଦ୍ର' ବା 'ଧନହୀନ' ।",
      "ଅର୍ଥ ଅସଙ୍ଗତି: 'ଧନବାନ'ର ବିପରୀତ ହେଉଛି 'ଧନହୀନ', କୃପଣ ନୁହେଁ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-odia-11",
    "subject": "Odia Language",
    "topic": "ବିପରୀତ ଶବ୍ଦ",
    "question": "'ଉପଚୟ'ର ବିପରୀତ ଶବ୍ଦଟି କ'ଣ ?",
    "options": [
      "ପରିଚୟ",
      "ନିଚୟ",
      "ଅପଚୟ",
      "ସଞ୍ଚୟ"
    ],
    "correctAnswer": 2,
    "explanation": "'ଉପଚୟ' (ବୃଦ୍ଧି ବା ଉନ୍ନତି)ର ସଠିକ୍ ବିପରୀତ ଶବ୍ଦ ହେଉଛି 'ଅପଚୟ' (କ୍ଷୟ ବା ହ୍ରାସ) ।",
    "optionExplanations": [
      "ଅର୍ଥ ଅସଙ୍ଗତି: 'ପରିଚୟ'ର ଅର୍ଥ ଚିହ୍ନା ବା ଜ୍ଞାନ, ଏହା ଉପଚୟର ବିପରୀତ ନୁହେଁ ।",
      "ଅର୍ଥ ଅସଙ୍ଗତି: 'ନିଚୟ'ର ଅର୍ଥ ସମୂହ ବା ରାଶି, ବିପରୀତ ଶବ୍ଦ ନୁହେଁ ।",
      "ସଠିକ୍ ଉତ୍ତର: 'ଉପଚୟ'ର ସଠିକ୍ ବିପରୀତ ଶବ୍ଦ ହେଉଛି 'ଅପଚୟ' ।",
      "ସମାର୍ଥକ ଭାବ: 'ସଞ୍ଚୟ' (ଜମା କରିବା)ର ବିପରୀତ 'ବ୍ୟୟ' ବା 'ଅପବ୍ୟୟ', 'ଉପଚୟ'ର ବିପରୀତ 'ଅପଚୟ' ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-odia-12",
    "subject": "Odia Language",
    "topic": "ଶୁଦ୍ଧ ବନାନ (Spelling)",
    "question": "ପ୍ରଦତ୍ତ ଶବ୍ଦ ମଧ୍ୟରୁ କେଉଁଟି ଠିକ୍ - ଚିହ୍ନାଇ ଦିଅ ?",
    "options": [
      "ଦୁରବସ୍ଥା",
      "ଦୁରାବସ୍ଥା",
      "ଦୂରବସ୍ଥା",
      "ଦୁଃରବସ୍ଥା"
    ],
    "correctAnswer": 0,
    "explanation": "'ଦୁଃ + ଅବସ୍ଥା = ଦୁରବସ୍ଥା' (ବିସର୍ଗ ସନ୍ଧି ଦ୍ୱାରା ବିସର୍ଗ 'ର୍' ହୋଇ 'ଅ' ସହ ମିଶି 'ର' ହୁଏ, 'ରା' ନୁହେଁ) ଶୁଦ୍ଧ ବନାନ ଅଟେ ।",
    "optionExplanations": [
      "ସଠିକ୍ ଉତ୍ତର: 'ଦୁରବସ୍ଥା' ହେଉଛି ବ୍ୟାକରଣ ଅନୁଯାୟୀ ଶୁଦ୍ଧ ବନାନ ।",
      "ଅଶୁଦ୍ଧ ବନାନ: 'ଦୁଃ + ଅବସ୍ଥା'ରେ 'ଅ' ସ୍ୱର ଥିବାରୁ 'ର' ହୁଏ, ଆକାର ('ଦୁରାବସ୍ଥା') ଲଗାଇବା ଅଶୁଦ୍ଧ ।",
      "ଅଶୁଦ୍ଧ ବନାନ: ଉପସର୍ଗ 'ଦୁଃ/ଦୁର୍'ରେ ହ୍ରସ୍ୱ 'ଉ' କାର ହୁଏ, ଦୀର୍ଘ 'ଊ' ('ଦୂରବସ୍ଥା') ନୁହେଁ ।",
      "ଅଶୁଦ୍ଧ ବନାନ: ସନ୍ଧି ହେବା ପରେ ବିସର୍ଗ ଲୋପ ପାଇ 'ର୍' ହୁଏ, ତେଣୁ ବିସର୍ଗ ରଖିବା ଭୁଲ୍ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-odia-13",
    "subject": "Odia Language",
    "topic": "ବିପରୀତ ଶବ୍ଦ",
    "question": "'ଉପକାର'ର ବିପରୀତ ଶବ୍ଦଟି କ'ଣ ?",
    "options": [
      "ଅନୁପକାର",
      "ସ୍ୱୀକାର",
      "ଅପକାର",
      "ବିକାର"
    ],
    "correctAnswer": 2,
    "explanation": "'ଉପକାର' (ମଙ୍ଗଳ ବା ସାହାଯ୍ୟ)ର ସଠିକ୍ ବିପରୀତ ଶବ୍ଦ ହେଉଛି 'ଅପକାର' (ଅନିଷ୍ଟ ବା କ୍ଷତି) ।",
    "optionExplanations": [
      "ଅର୍ଥ ଅସଙ୍ଗତି: 'ଅନୁପକାର'ର ଅର୍ଥ ଉପକାରର ଅଭାବ, କିନ୍ତୁ ପ୍ରତ୍ୟକ୍ଷ ବିପରୀତ ଶବ୍ଦ 'ଅପକାର' ଅଟେ ।",
      "ଅର୍ଥ ଅସଙ୍ଗତି: 'ସ୍ୱୀକାର'ର ବିପରୀତ ଶବ୍ଦ ହେଉଛି 'ଅସ୍ୱୀକାର' ।",
      "ସଠିକ୍ ଉତ୍ତର: 'ଉପକାର'ର ସଠିକ୍ ବିପରୀତ ଶବ୍ଦ ହେଉଛି 'ଅପକାର' ।",
      "ଅର୍ଥ ଅସଙ୍ଗତି: 'ବିକାର'ର ଅର୍ଥ ପରିବର୍ତ୍ତନ ବା ଦୋଷ, ଉପକାରର ବିପରୀତ ନୁହେଁ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-odia-14",
    "subject": "Odia Language",
    "topic": "ଅବ୍ୟୟ ପଦ",
    "question": "ପ୍ରଦତ୍ତ ପଦମଧ୍ୟରୁ କେଉଁଟି ବିସ୍ମୟସୂଚକ ଅବ୍ୟୟର ଉଦାହରଣ ?",
    "options": [
      "ଯଥା",
      "ଯଦି",
      "ବାରମ୍ବାର",
      "କିଆଁ"
    ],
    "correctAnswer": 3,
    "explanation": "ସରକାରୀ ଉତ୍ତର ସୂଚୀ ଅନୁଯାୟୀ 'କିଆଁ' (ଆଶ୍ଚର୍ଯ୍ୟ ବା ବିସ୍ମୟ ପ୍ରକାଶକ ଭାବରେ) ବିସ୍ମୟସୂଚକ ଅବ୍ୟୟ ରୂପେ ଗୃହୀତ ହୋଇଛି ।",
    "optionExplanations": [
      "ଅବ୍ୟୟ ଭେଦ: 'ଯଥା' ସମାନତା ବା ଉଦାହରଣ ବୁଝାଉଥିବାରୁ ଏହା ସାମ୍ୟବୋଧକ ଅବ୍ୟୟ ।",
      "ଅବ୍ୟୟ ଭେଦ: 'ଯଦି' ସର୍ତ୍ତ ବା ସମ୍ଭାବନା ସୂଚାଉଥିବାରୁ ଏହା ସମ୍ଭାବନାର୍ଥକ ଅବ୍ୟୟ ।",
      "ଅବ୍ୟୟ ଭେଦ: 'ବାରମ୍ବାର' ପୌନଃପୁନିକତା ସୂଚାଉଥିବାରୁ ଏହା ବୀପ୍ସାର୍ଥକ ଅବ୍ୟୟ ।",
      "ସଠିକ୍ ଉତ୍ତର: ସରକାରୀ ଉତ୍ତର କୁଞ୍ଜିକା ଅନୁଯାୟୀ 'କିଆଁ' ସଠିକ୍ ଉତ୍ତର ଅଟେ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-odia-15",
    "subject": "Odia Language",
    "topic": "ସମାର୍ଥବୋଧକ ଶବ୍ଦ",
    "question": "'ପୋଖରୀ'ର ସମାର୍ଥବୋଧକ ଶବ୍ଦଟି କ'ଣ ?",
    "options": [
      "ବିବସ୍ୱାନ",
      "ପଞ୍ଚାସ୍ୟ",
      "କାସାର",
      "ମନୁଜ"
    ],
    "correctAnswer": 2,
    "explanation": "'କାସାର' (ସରୋବର, ତଡ଼ାଗ, ପୁଷ୍କରିଣୀ, ଜଳାଶୟ) ହେଉଛି 'ପୋଖରୀ'ର ସମାର୍ଥବୋଧକ ଶବ୍ଦ ।",
    "optionExplanations": [
      "ଶବ୍ଦାର୍ଥ ଅସଙ୍ଗତି: 'ବିବସ୍ୱାନ'ର ଅର୍ଥ 'ସୂର୍ଯ୍ୟ', ପୋଖରୀ ନୁହେଁ ।",
      "ଶବ୍ଦାର୍ଥ ଅସଙ୍ଗତି: 'ପଞ୍ଚାସ୍ୟ'ର ଅର୍ଥ 'ସିଂହ' ବା 'ଶିବ', ପୋଖରୀ ନୁହେଁ ।",
      "ସଠିକ୍ ଉତ୍ତର: 'କାସାର' ହେଉଛି 'ପୋଖରୀ'ର ସମାର୍ଥବୋଧକ ଶବ୍ଦ ।",
      "ଶବ୍ଦାର୍ଥ ଅସଙ୍ଗତି: 'ମନୁଜ'ର ଅର୍ଥ 'ମଣିଷ' ବା 'ମାନବ', ପୋଖରୀ ନୁହେଁ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-odia-16",
    "subject": "Odia Language",
    "topic": "କାରକ ଓ ବିଭକ୍ତି",
    "question": "ଛାତ୍ରମାନେ କାମରୁ ବିରତ ହେବା ଉଚିତ । ବାକ୍ୟରେ ଥିବା 'କାମରୁ' କେଉଁ ବିଭକ୍ତି ?",
    "options": [
      "ପ୍ରଥମା",
      "ସପ୍ତମୀ",
      "ଷଷ୍ଠୀ",
      "ପଞ୍ଚମୀ"
    ],
    "correctAnswer": 3,
    "explanation": "ବିରତି ବା ନିବୃତ୍ତ ହେବା ('କାମରୁ ବିରତ') ଅର୍ଥରେ ଅପାଦାନ କାରକରେ ପଞ୍ଚମୀ ବିଭକ୍ତି ('ରୁ') ହୋଇଛି ।",
    "optionExplanations": [
      "ବିଭକ୍ତି ଅସଙ୍ଗତି: ପ୍ରଥମା ବିଭକ୍ତି କର୍ତ୍ତା ପଦରେ ଲାଗେ, 'କାମରୁ'ରେ ପଞ୍ଚମୀ ଚିହ୍ନ 'ରୁ' ଅଛି ।",
      "ବିଭକ୍ତି ଅସଙ୍ଗତି: ସପ୍ତମୀ ବିଭକ୍ତି ('ରେ', 'ଠାରେ') ଅଧିକରଣ କାରକରେ ହୁଏ ।",
      "ବିଭକ୍ତି ଅସଙ୍ଗତି: ଷଷ୍ଠୀ ବିଭକ୍ତି ('ର', 'ଙ୍କର') ସମ୍ବନ୍ଧ ପଦରେ ବ୍ୟବହୃତ ହୁଏ ।",
      "ସଠିକ୍ ଉତ୍ତର: ବିରତି ବା ବିଚ୍ଛେଦ ଅର୍ଥରେ ('କାମରୁ ବିରତ') ପଞ୍ଚମୀ ବିଭକ୍ତି ହୋଇଛି ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-odia-17",
    "subject": "Odia Language",
    "topic": "ଶୁଦ୍ଧ ବନାନ (Spelling)",
    "question": "ପ୍ରଦତ୍ତ ଶବ୍ଦ ମଧ୍ୟରୁ କେଉଁଟି ଠିକ୍ - ଚିହ୍ନାଇ ଦିଅ ?",
    "options": [
      "ଭୁମ୍ୟଧୀକାରି",
      "ଭୁମ୍ୟାଧିକାରୀ",
      "ଭୂମ୍ୟଧିକାରୀ",
      "ଭୁମ୍ୟଧିକାରୀ"
    ],
    "correctAnswer": 2,
    "explanation": "'ଭୂମି + ଅଧିକାରୀ = ଭୂମ୍ୟଧିକାରୀ' (ଯଣ୍ ସନ୍ଧି ନିୟମ ଅନୁଯାୟୀ 'ଭୂ'ରେ ଦୀର୍ଘ 'ଊ' ଓ 'ମ୍ୟ'ରେ ଅ-କାର) ଶୁଦ୍ଧ ବନାନ ଅଟେ ।",
    "optionExplanations": [
      "ଅଶୁଦ୍ଧ ବନାନ: ଏଠାରେ 'ଭୁ'ରେ ହ୍ରସ୍ୱ 'ଉ', 'ଧୀ'ରେ ଦୀର୍ଘ 'ଈ' ଓ ଶେଷ 'ରି'ରେ ହ୍ରସ୍ୱ 'ଇ' ଲେଖାଯାଇଛି ।",
      "ଅଶୁଦ୍ଧ ବନାନ: ଯଣ୍ ସନ୍ଧିରେ 'ଭୂମି + ଅଧିକାରୀ' ମିଶି 'ମ୍ୟ' ହୁଏ, ଆକାର ('ଭୁମ୍ୟା') ନୁହେଁ ।",
      "ସଠିକ୍ ଉତ୍ତର: 'ଭୂମ୍ୟଧିକାରୀ' ହେଉଛି ସନ୍ଧି ନିୟମ ଅନୁଯାୟୀ ଶୁଦ୍ଧ ବନାନ ।",
      "ଅଶୁଦ୍ଧ ବନାନ: ପ୍ରଥମ 'ଭୁ'ରେ ଦୀର୍ଘ 'ଊ' ବଦଳରେ ହ୍ରସ୍ୱ 'ଉ' ଲେଖାଯାଇଛି ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-odia-18",
    "subject": "Odia Language",
    "topic": "କାରକ ଓ ବିଭକ୍ତି",
    "question": "ସେ ଗୁରୁଙ୍କର ପୂଜା କରେ । ବାକ୍ୟରେ ଥିବା 'ଗୁରୁଙ୍କର' କେଉଁ ବିଭକ୍ତି ?",
    "options": [
      "ତୃତୀୟା",
      "ପ୍ରଥମା",
      "ଷଷ୍ଠୀ",
      "ଚତୁର୍ଥୀ"
    ],
    "correctAnswer": 2,
    "explanation": "'ଗୁରୁ' ଓ 'ପୂଜା' ମଧ୍ୟରେ ସମ୍ବନ୍ଧ ବୁଝାଉଥିବାରୁ ସମ୍ବନ୍ଧ ପଦରେ ଷଷ୍ଠୀ ବିଭକ୍ତି ('ଗୁରୁଙ୍କର') ହୋଇଛି ।",
    "optionExplanations": [
      "ବିଭକ୍ତି ଅସଙ୍ଗତି: ତୃତୀୟା ବିଭକ୍ତି ('ଦ୍ୱାରା', 'ରେ') କରଣ କାରକରେ ଲାଗେ ।",
      "ବିଭକ୍ତି ଅସଙ୍ଗତି: ପ୍ରଥମା ବିଭକ୍ତି କର୍ତ୍ତା କାରକରେ ('ସେ') ହୋଇଛି ।",
      "ସଠିକ୍ ଉତ୍ତର: ସମ୍ବନ୍ଧ ପଦ ('ଗୁରୁଙ୍କର')ରେ ଷଷ୍ଠୀ ବିଭକ୍ତି ହୋଇଛି ।",
      "ବିଭକ୍ତି ଅସଙ୍ଗତି: ଚତୁର୍ଥୀ ବିଭକ୍ତି ('କୁ', 'ପାଇଁ') ସମ୍ପ୍ରଦାନ କାରକରେ ବ୍ୟବହୃତ ହୁଏ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-odia-19",
    "subject": "Odia Language",
    "topic": "ଅବ୍ୟୟ ପଦ",
    "question": "ପ୍ରଦତ୍ତ ପଦମଧ୍ୟରୁ କେଉଁଟି ବିଯୋଜକ ଅବ୍ୟୟର ଉଦାହରଣ ?",
    "options": [
      "ତଥାପି",
      "କି",
      "ଏହିକ୍ଷଣି",
      "ଯେପରି"
    ],
    "correctAnswer": 0,
    "explanation": "'ତଥାପି' (ତଥା + ଅପି = ତଥାପି / କିନ୍ତୁ / ଅଥଚ) ବିପରୀତ ଭାବ ବା ପାର୍ଥକ୍ୟ ସୂଚାଉଥିବାରୁ ବିଯୋଜକ ଅବ୍ୟୟ ଶ୍ରେଣୀରେ ଅନ୍ତର୍ଭୁକ୍ତ ।",
    "optionExplanations": [
      "ସଠିକ୍ ଉତ୍ତର: 'ତଥାପି' ବିରୋଧାଭାସ ବା ପାର୍ଥକ୍ୟ ପ୍ରକାଶ କରୁଥିବାରୁ ବିଯୋଜକ ଅବ୍ୟୟ ଅଟେ ।",
      "ଅବ୍ୟୟ ଭେଦ: 'କି' ପ୍ରଶ୍ନ ପଚାରିବାରେ ବ୍ୟବହୃତ ହେଉଥିବାରୁ ଏହା ପ୍ରଶ୍ନସୂଚକ ଅବ୍ୟୟ ।",
      "ଅବ୍ୟୟ ଭେଦ: 'ଏହିକ୍ଷଣି' ବର୍ତ୍ତମାନ ସମୟ ବୁଝାଉଥିବାରୁ ଏହା କାଳବାଚକ ଅବ୍ୟୟ ।",
      "ଅବ୍ୟୟ ଭେଦ: 'ଯେପରି' ସମାନତା ବା ତୁଳନା ବୁଝାଉଥିବାରୁ ଏହା ସାମ୍ୟବୋଧକ ଅବ୍ୟୟ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-odia-20",
    "subject": "Odia Language",
    "topic": "ଶୁଦ୍ଧ ବନାନ (Spelling)",
    "question": "ପ୍ରଦତ୍ତ ଶବ୍ଦ ମଧ୍ୟରୁ କେଉଁଟି ଠିକ୍ - ଚିହ୍ନାଇ ଦିଅ ?",
    "options": [
      "ଶଷିଭୂଷଣ",
      "ଶଶିଭୁଷଣ",
      "ଶଶୀଭୂଷଣ",
      "ଶଶିଭୂଷଣ"
    ],
    "correctAnswer": 3,
    "explanation": "'ଶଶି + ଭୂଷଣ = ଶଶିଭୂଷଣ' ('ଶଶି'ରେ ହ୍ରସ୍ୱ 'ଇ' ଓ 'ଭୂ'ରେ ଦୀର୍ଘ 'ଊ' କାର) ହେଉଛି ଶୁଦ୍ଧ ବନାନ ।",
    "optionExplanations": [
      "ଅଶୁଦ୍ଧ ବନାନ: 'ଶଶି'ରେ ଦ୍ୱିତୀୟ ତାଲବ୍ୟ 'ଶ' ବଦଳରେ ମୂର୍ଦ୍ଧନ୍ୟ 'ଷ' ('ଶଷି') ଲେଖାଯାଇଛି ।",
      "ଅଶୁଦ୍ଧ ବନାନ: 'ଭୂଷଣ'ରେ ଦୀର୍ଘ 'ଊ' କାର ବଦଳରେ ହ୍ରସ୍ୱ 'ଉ' ('ଭୁଷଣ') ଲେଖାଯାଇଛି ।",
      "ଅଶୁଦ୍ଧ ବନାନ: ସମାସବଦ୍ଧ ପଦ ହେଲେ 'ଶଶୀ'ର ଦୀର୍ଘ 'ଈ' ହ୍ରସ୍ୱ 'ଇ' ('ଶଶିଭୂଷଣ') ହୋଇଯାଏ ।",
      "ସଠିକ୍ ଉତ୍ତର: 'ଶଶିଭୂଷଣ' ହେଉଛି ବ୍ୟାକରଣ ଅନୁଯାୟୀ ଶୁଦ୍ଧ ବନାନ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-eng-01",
    "subject": "English",
    "topic": "Reading Comprehension",
    "passage": "The United Nations is an international organisation that was established in 1945 to help keep world peace. It was established shortly after the end of World War II. In 1948 a special United Nations Commission, headed by Mrs. Eleanor Roosevelt, the wife of US President Franklin D. Roosevelt, wrote a special document which stated the rights that all people should have. This document is called the \"Universal Declaration of Human Rights.\" \"Universal\" means \"of all the people in the world.\" A \"declaration\" is a formal announcement. \"Human rights\" are the rights that each person has, simply because he or she is human. The human rights are there to protect us and help us live in peace. For example, \"the right to life\" is a human right. Each and every one of us has the right to life, simply because we are humans. Another example is \"the right to freedom of thought.\" We all have the right to believe in what we want to believe, to have a religion, or to change it if we want. Studying and knowing our human rights is as important today as it was after World War II. This is because when people don't know their natural rights things such as injustice, discrimination, intolerance and slavery can happen. The more aware people are to the United Nations Universal Declaration of Human Rights, the closer we get to a peaceful, free and fair world.",
    "question": "The suitable title for the passage is ________.",
    "options": [
      "Protection of life",
      "Universal Human Rights",
      "The United Nations",
      "Local Rights"
    ],
    "correctAnswer": 1,
    "explanation": "The passage centers on the 1948 Universal Declaration of Human Rights, its meaning, key examples, and global importance.",
    "optionExplanations": [
      "Too Narrow: Right to life is mentioned only as one example of human rights.",
      "Correct: 'Universal Human Rights' captures the central subject of the entire passage.",
      "Secondary Context: The UN is introduced only as the parent body that drafted the Universal Declaration of Human Rights.",
      "Passage Contradiction: The passage emphasizes universal rights of all people worldwide, not 'Local Rights'."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-eng-02",
    "subject": "English",
    "topic": "Reading Comprehension",
    "passage": "The United Nations is an international organisation that was established in 1945 to help keep world peace. It was established shortly after the end of World War II. In 1948 a special United Nations Commission, headed by Mrs. Eleanor Roosevelt, the wife of US President Franklin D. Roosevelt, wrote a special document which stated the rights that all people should have. This document is called the \"Universal Declaration of Human Rights.\" \"Universal\" means \"of all the people in the world.\" A \"declaration\" is a formal announcement. \"Human rights\" are the rights that each person has, simply because he or she is human. The human rights are there to protect us and help us live in peace. For example, \"the right to life\" is a human right. Each and every one of us has the right to life, simply because we are humans. Another example is \"the right to freedom of thought.\" We all have the right to believe in what we want to believe, to have a religion, or to change it if we want. Studying and knowing our human rights is as important today as it was after World War II. This is because when people don't know their natural rights things such as injustice, discrimination, intolerance and slavery can happen. The more aware people are to the United Nations Universal Declaration of Human Rights, the closer we get to a peaceful, free and fair world.",
    "question": "Who led the special United Nations Commission?",
    "options": [
      "founder of UN",
      "Group of people",
      "Mr. Roosevelt",
      "Ms.Elenor Roosevelt"
    ],
    "correctAnswer": 3,
    "explanation": "The passage explicitly states: 'In 1948 a special United Nations Commission, headed by Mrs. Eleanor Roosevelt, the wife of US President Franklin D. Roosevelt, wrote a special document...'",
    "optionExplanations": [
      "Factual Mismatch: The passage does not identify the commission chair as the 'founder of UN'.",
      "Too Vague: 'Group of people' ignores the specific named chairperson.",
      "Person Mismatch: Franklin D. Roosevelt was her husband (US President), whereas Mrs. Eleanor Roosevelt chaired the commission.",
      "Correct: Mrs. Eleanor Roosevelt headed the 1948 UN Commission on Human Rights."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-eng-03",
    "subject": "English",
    "topic": "Reading Comprehension",
    "passage": "The United Nations is an international organisation that was established in 1945 to help keep world peace. It was established shortly after the end of World War II. In 1948 a special United Nations Commission, headed by Mrs. Eleanor Roosevelt, the wife of US President Franklin D. Roosevelt, wrote a special document which stated the rights that all people should have. This document is called the \"Universal Declaration of Human Rights.\" \"Universal\" means \"of all the people in the world.\" A \"declaration\" is a formal announcement. \"Human rights\" are the rights that each person has, simply because he or she is human. The human rights are there to protect us and help us live in peace. For example, \"the right to life\" is a human right. Each and every one of us has the right to life, simply because we are humans. Another example is \"the right to freedom of thought.\" We all have the right to believe in what we want to believe, to have a religion, or to change it if we want. Studying and knowing our human rights is as important today as it was after World War II. This is because when people don't know their natural rights things such as injustice, discrimination, intolerance and slavery can happen. The more aware people are to the United Nations Universal Declaration of Human Rights, the closer we get to a peaceful, free and fair world.",
    "question": "The right to freedom of thought is ________.",
    "options": [
      "declaration of formal announcement",
      "allowed in a few places",
      "a human right",
      "restricted to a few people"
    ],
    "correctAnswer": 2,
    "explanation": "The passage states: 'Another example is \"the right to freedom of thought.\" We all have the right to believe in what we want to believe...'",
    "optionExplanations": [
      "Definition Mismatch: 'A formal announcement' defines the word 'declaration', not the right to freedom of thought.",
      "Passage Contradiction: Human rights are universal ('of all the people in the world'), not allowed in only a few places.",
      "Correct: The passage explicitly cites 'the right to freedom of thought' as a universal human right.",
      "Passage Contradiction: Every human being possesses this right, not just a restricted few."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-eng-04",
    "subject": "English",
    "topic": "Reading Comprehension",
    "passage": "The United Nations is an international organisation that was established in 1945 to help keep world peace. It was established shortly after the end of World War II. In 1948 a special United Nations Commission, headed by Mrs. Eleanor Roosevelt, the wife of US President Franklin D. Roosevelt, wrote a special document which stated the rights that all people should have. This document is called the \"Universal Declaration of Human Rights.\" \"Universal\" means \"of all the people in the world.\" A \"declaration\" is a formal announcement. \"Human rights\" are the rights that each person has, simply because he or she is human. The human rights are there to protect us and help us live in peace. For example, \"the right to life\" is a human right. Each and every one of us has the right to life, simply because we are humans. Another example is \"the right to freedom of thought.\" We all have the right to believe in what we want to believe, to have a religion, or to change it if we want. Studying and knowing our human rights is as important today as it was after World War II. This is because when people don't know their natural rights things such as injustice, discrimination, intolerance and slavery can happen. The more aware people are to the United Nations Universal Declaration of Human Rights, the closer we get to a peaceful, free and fair world.",
    "question": "When was the UN founded?",
    "options": [
      "before WW-II",
      "when Human Rights were formed",
      "In 1930",
      "after WW-II"
    ],
    "correctAnswer": 3,
    "explanation": "The passage states: 'The United Nations is an international organisation that was established in 1945 to help keep world peace. It was established shortly after the end of World War II.'",
    "optionExplanations": [
      "Timeline Contradiction: The League of Nations existed before WWII; the UN was founded after WWII ended in 1945.",
      "Timeline Mismatch: The Universal Declaration of Human Rights was written three years later in 1948, after the UN's 1945 founding.",
      "Date Mismatch: 1930 was before World War II, whereas the UN was established in 1945.",
      "Correct: The UN was established in 1945 shortly after the end of World War II."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-eng-05",
    "subject": "English",
    "topic": "Reading Comprehension",
    "passage": "The United Nations is an international organisation that was established in 1945 to help keep world peace. It was established shortly after the end of World War II. In 1948 a special United Nations Commission, headed by Mrs. Eleanor Roosevelt, the wife of US President Franklin D. Roosevelt, wrote a special document which stated the rights that all people should have. This document is called the \"Universal Declaration of Human Rights.\" \"Universal\" means \"of all the people in the world.\" A \"declaration\" is a formal announcement. \"Human rights\" are the rights that each person has, simply because he or she is human. The human rights are there to protect us and help us live in peace. For example, \"the right to life\" is a human right. Each and every one of us has the right to life, simply because we are humans. Another example is \"the right to freedom of thought.\" We all have the right to believe in what we want to believe, to have a religion, or to change it if we want. Studying and knowing our human rights is as important today as it was after World War II. This is because when people don't know their natural rights things such as injustice, discrimination, intolerance and slavery can happen. The more aware people are to the United Nations Universal Declaration of Human Rights, the closer we get to a peaceful, free and fair world.",
    "question": "Choose the correct meaning for the highlighted word 'discrimination'",
    "options": [
      "group",
      "separation",
      "universal",
      "rights"
    ],
    "correctAnswer": 1,
    "explanation": "In context ('injustice, discrimination, intolerance and slavery'), 'discrimination' refers to unfair differential treatment or separation/exclusion of groups.",
    "optionExplanations": [
      "Meaning Mismatch: 'Group' refers to a collection of people, not prejudicial distinction/separation.",
      "Correct: 'Separation' (unfair distinction or exclusion of people) matches the meaning of 'discrimination' in the given choices.",
      "Antonym Trap: 'Universal' means inclusive of everyone, the opposite of discriminatory separation.",
      "Meaning Mismatch: 'Rights' are fundamental entitlements protected against discrimination."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-eng-06",
    "subject": "English",
    "topic": "Active & Passive Voice",
    "question": "Find the correct active/ passive voice for the given sentence in passive/ active voice from the given alternatives. Healthy food nourishes children.",
    "options": [
      "Children nourished by healthy food.",
      "Children are not being nourished by healthy food.",
      "Children are nourished by healthy food.",
      "Children are being nourished by healthy food."
    ],
    "correctAnswer": 2,
    "explanation": "Simple Present active ('Healthy food nourishes children') converts to passive 'am/is/are + V3' with plural subject 'Children' -> 'Children are nourished by healthy food.'",
    "optionExplanations": [
      "Auxiliary Omission: 'Children nourished by healthy food' omits the mandatory passive 'be' verb ('are').",
      "Polarity & Aspect Error: Adds negative 'not' and changes Simple Present into Present Continuous ('being').",
      "Correct: Simple Present active ('nourishes') converts cleanly to passive 'are nourished'.",
      "Aspect Mismatch: 'are being nourished' is Present Continuous passive, whereas the original sentence is Simple Present."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-eng-07",
    "subject": "English",
    "topic": "Prepositions",
    "question": "Fill in the blanks with suitable Preposition from the given alternatives. We need to walk ________ this forest.",
    "options": [
      "on",
      "to",
      "since",
      "through"
    ],
    "correctAnswer": 3,
    "explanation": "'Through' denotes movement entering one side of a three-dimensional space ('this forest') and exiting the other side.",
    "optionExplanations": [
      "Preposition Mismatch: 'on' denotes contact with a flat surface rather than passing inside a wooded area.",
      "Preposition Mismatch: 'to' indicates destination/direction toward a point, not passing across the interior of a forest.",
      "Preposition Mismatch: 'since' refers to time, not spatial movement.",
      "Correct: 'walk through this forest' accurately describes traversing from one side of the forest to the other."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-eng-08",
    "subject": "English",
    "topic": "Tenses",
    "question": "Fill in the blank with suitable tense. I ________ in buying the product.",
    "options": [
      "have interested",
      "will interest",
      "had been interested",
      "am interested"
    ],
    "correctAnswer": 3,
    "explanation": "Expressing current interest uses the predicative participial adjective 'interested' with Simple Present 'am' ('I am interested in buying the product').",
    "optionExplanations": [
      "Voice Error: 'have interested' is active transitive ('I have interested someone'), whereas the speaker is experiencing the state ('am interested').",
      "Voice Error: 'will interest' is active transitive without an object.",
      "Tense Mismatch: Past Perfect 'had been interested' implies the interest ended before a past event without any past context.",
      "Correct: 'am interested in + gerund' is the standard present stative construction."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-eng-09",
    "subject": "English",
    "topic": "Prepositions",
    "question": "Fill in the blanks with a suitable Preposition from the given alternatives. I wear a ring ________ my finger.",
    "options": [
      "at",
      "on",
      "below",
      "above"
    ],
    "correctAnswer": 1,
    "explanation": "Rings and bands worn encircling a finger or wrist take the preposition 'on' ('wear a ring on my finger').",
    "optionExplanations": [
      "Preposition Mismatch: 'at' denotes a point/location, not wearing jewelry around a finger.",
      "Correct: 'on' is the standard idiomatic preposition for wearing a ring on a finger.",
      "Preposition Mismatch: 'below' means underneath/lower than, not worn around a finger.",
      "Preposition Mismatch: 'above' means higher than without contact."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-eng-10",
    "subject": "English",
    "topic": "Pronouns & Determiners",
    "question": "I met ________ of the two friends.",
    "options": [
      "nobody",
      "neither",
      "few",
      "no one"
    ],
    "correctAnswer": 1,
    "explanation": "When referring to zero out of exactly two people or things ('of the two friends'), the distributive pronoun 'neither' is required.",
    "optionExplanations": [
      "Grammar Error: 'nobody' cannot be followed by a partitive 'of the...' phrase ('nobody of the two' is ungrammatical).",
      "Correct: 'neither' specifically denotes 'not one and not the other' of two people ('neither of the two friends').",
      "Number Mismatch: 'few' is used for plural counts of three or more, never for 'two friends'.",
      "Grammar Error: 'no one' cannot directly precede 'of the two friends'."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-eng-11",
    "subject": "English",
    "topic": "Error Spotting",
    "question": "In the following question, one part of the sentence may have an error. Find out which part of the sentence has an error and select the option corresponding to it. (Avoid punctuation errors) (A) Bijesh wastes not / (B) only money / (C) and also his life / (D) NO ERROR",
    "options": [
      "D",
      "C",
      "B",
      "A"
    ],
    "correctAnswer": 1,
    "explanation": "The correlative conjunction 'not only' must always pair with 'but also'—so Part (C) ('and also his life') should be 'but also his life'.",
    "optionExplanations": [
      "Error Exists: Part (C) breaks the correlative pair 'not only... but also', so 'NO ERROR' is wrong.",
      "Correct: Part (C) uses 'and also' instead of the mandatory correlative conjunction 'but also'.",
      "Grammar Check: Part (B) ('only money') properly completes the first half of 'not only money'.",
      "Grammar Check: Part (A) ('Bijesh wastes not') has correct subject-verb agreement."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-eng-12",
    "subject": "English",
    "topic": "Tenses",
    "question": "Fill in the blank with suitable tense. He ________ 5 different languages.",
    "options": [
      "is speaking",
      "will have being speaking",
      "speaks",
      "has speak"
    ],
    "correctAnswer": 2,
    "explanation": "Permanent abilities, skills, and habitual facts take Simple Present tense, and singular subject 'He' takes 'speaks'.",
    "optionExplanations": [
      "Aspect Mismatch: Present Continuous ('is speaking') means talking at this exact moment, and one cannot speak 5 languages simultaneously.",
      "Grammar Error: 'will have being speaking' is ungrammatical ('been' is required instead of 'being').",
      "Correct: Simple Present singular ('He speaks 5 different languages') expresses an established permanent skill.",
      "Verb Form Error: 'has speak' is ungrammatical; Present Perfect requires past participle 'spoken'."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-eng-13",
    "subject": "English",
    "topic": "Modals",
    "question": "You ________ reject me without a proper reason.",
    "options": [
      "can't",
      "must to",
      "should",
      "ought"
    ],
    "correctAnswer": 0,
    "explanation": "'can't' expresses refusal of permission or unfair impossibility ('You can't reject me without a proper reason').",
    "optionExplanations": [
      "Correct: 'can't' idiomatically protests an unjustified rejection ('You can't reject me without a proper reason').",
      "Grammar Error: Modal 'must' takes a bare infinitive ('must reject'); 'must to' is ungrammatical.",
      "Meaning Mismatch: 'should' advises the listener to reject without a reason, reversing the speaker's intended meaning.",
      "Grammar Error: 'ought' cannot precede a bare verb without 'to' ('ought to reject')."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-eng-14",
    "subject": "English",
    "topic": "Articles",
    "question": "Fill in the blank with the appropriate article a, an, or the, or select the option 'No article' if no article is needed. The Taj Mahal is one of ________ world's wonder.",
    "options": [
      "No article",
      "a",
      "the",
      "an"
    ],
    "correctAnswer": 2,
    "explanation": "Unique global nouns ('the world', 'the sun', 'the earth') take the definite article 'the' ('one of the world's wonders').",
    "optionExplanations": [
      "Article Rule: 'world' is a unique singular noun requiring the definite article 'the'.",
      "Definiteness Error: Indefinite 'a' is not used before 'world's' when referring to our unique world.",
      "Correct: Definite article 'the' precedes the unique noun 'world's'.",
      "Phonetic Error: 'an' is used only before vowel sounds, whereas 'world' starts with a consonant sound (/w/)."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-eng-15",
    "subject": "English",
    "topic": "Prepositions & Connectors",
    "question": "Everything was discussed in the meeting. ________ the hike in the salary, there will be an official announcement tomorrow.",
    "options": [
      "Meanwhile",
      "Also",
      "Regarding",
      "Since"
    ],
    "correctAnswer": 2,
    "explanation": "The preposition 'Regarding' means 'concerning / with respect to' ('Regarding the hike in the salary, there will be an official announcement tomorrow').",
    "optionExplanations": [
      "Grammar Error: 'Meanwhile' is a conjunctive adverb and cannot directly take a noun phrase object ('the hike in the salary') without a preposition.",
      "Grammar Error: 'Also' is an adverb and cannot govern the noun phrase 'the hike in the salary'.",
      "Correct: Preposition 'Regarding' introduces the specific topic ('the hike in the salary') of tomorrow's announcement.",
      "Meaning Mismatch: 'Since' introduces a time starting point or a reason/cause, not 'concerning a topic'."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-eng-16",
    "subject": "English",
    "topic": "Direct & Indirect Speech",
    "question": "Convert the given direct/ indirect speech to indirect/ direct speech with the help of the given options. The officer said, \"I shall finish this task in time.\"",
    "options": [
      "The officer said that he should have finished that task in time.",
      "The officer said that he will finish that task in time.",
      "The officer said that he should finish that task in time.",
      "The officer said that he should finished that task in time."
    ],
    "correctAnswer": 2,
    "explanation": "In traditional grammar reporting rules tested by OSSC, first-person 'I shall' backshifts to 'he should' (or 'would') and demonstrative 'this' shifts to 'that'.",
    "optionExplanations": [
      "Aspect Error: 'should have finished' introduces a past-perfect modal implying an unfulfilled past duty, changing the meaning.",
      "Tense Error: 'will' fails to backshift into past form ('should/would') after the past reporting verb 'said'.",
      "Correct: Backshifts 'I shall' -> 'he should' and 'this task' -> 'that task' per the official key.",
      "Verb Form Error: Modal 'should' must be followed by bare infinitive 'finish', never past tense 'finished'."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-eng-17",
    "subject": "English",
    "topic": "Pronouns",
    "question": "If we look at life closely, we will realize how beautiful ________ is.",
    "options": [
      "itself",
      "it",
      "my",
      "who"
    ],
    "correctAnswer": 1,
    "explanation": "The singular neuter subject pronoun 'it' refers back to the singular abstract noun 'life' in the clause 'how beautiful it is'.",
    "optionExplanations": [
      "Pronoun Mismatch: Reflexive pronoun 'itself' cannot act as the standalone subject of 'is' without a preceding noun/pronoun.",
      "Correct: 'it' is the personal subject pronoun referring directly back to 'life'.",
      "Pronoun Case Error: 'my' is a possessive determiner requiring a following noun and cannot precede 'is'.",
      "Pronoun Mismatch: 'who' refers only to human beings, never to an abstract noun like 'life'."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-eng-18",
    "subject": "English",
    "topic": "Articles",
    "question": "Fill in the blanks with suitable Article. He is going for ________ cup of tea.",
    "options": [
      "the",
      "No article",
      "an",
      "a"
    ],
    "correctAnswer": 3,
    "explanation": "Singular countable classifier noun 'cup' starts with a consonant sound (/k/) and refers to any one unspecified cup of tea, taking 'a'.",
    "optionExplanations": [
      "Definiteness Error: 'the' refers to a specific, previously identified cup, whereas this is a general idiom ('going for a cup of tea').",
      "Article Rule: Singular countable noun 'cup' requires an indefinite article ('a').",
      "Phonetic Error: 'an' is used before vowel sounds, whereas 'cup' starts with consonant /k/.",
      "Correct: Indefinite article 'a' precedes consonant-initial singular 'cup of tea'."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-eng-19",
    "subject": "English",
    "topic": "Participles & Non-Finite Verbs",
    "question": "________ that we have already registered our names, the security didn't ask for more details.",
    "options": [
      "To Notice",
      "Having been noticed",
      "Noticed",
      "Noticing"
    ],
    "correctAnswer": 3,
    "explanation": "The active present participle 'Noticing' introduces the reason for the main subject's ('the security') action ('Noticing that we have already registered..., the security didn't ask...').",
    "optionExplanations": [
      "Meaning Mismatch: Infinitive 'To Notice' expresses future purpose ('in order to notice'), whereas the security already observed the registration.",
      "Voice Error: 'Having been noticed' is passive (implying the security was noticed by someone else), whereas the security actively noticed the registration.",
      "Voice Error: Past participle 'Noticed' conveys a passive meaning rather than the security's active observation.",
      "Correct: Active present participle 'Noticing' links the security's observation directly to their action."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-eng-20",
    "subject": "English",
    "topic": "Active & Passive Voice",
    "question": "Find the correct active voice for the given sentence in passive voice from the given alternatives. This app will fetch the data.",
    "options": [
      "The data will fetched by this app.",
      "The data would fetched by this app.",
      "The data will be fetched by this app.",
      "The data would fetch this app."
    ],
    "correctAnswer": 2,
    "explanation": "Simple Future active ('will fetch') converts to passive 'will be + V3' ('The data will be fetched by this app.').",
    "optionExplanations": [
      "Auxiliary Omission: 'will fetched' omits the mandatory passive auxiliary 'be'.",
      "Modal & Auxiliary Error: Changes 'will' to 'would' and omits 'be'.",
      "Correct: Simple Future active ('will fetch') converts to passive 'will be fetched'.",
      "Voice & Meaning Reversal: 'The data would fetch this app' reverses subject and object while omitting passive 'be'."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-gk-01",
    "subject": "General Knowledge",
    "topic": "Awards & Honours",
    "question": "Who was India's first Nobel laureate?",
    "options": [
      "C. V. Raman",
      "Subrahmanyan Chandrasekhar",
      "Mother Teresa",
      "Rabindranath Tagore"
    ],
    "correctAnswer": 3,
    "explanation": "Gurudev Rabindranath Tagore became India's and Asia's first Nobel laureate when he won the Nobel Prize in Literature in 1913 for 'Gitanjali'.",
    "optionExplanations": [
      "Year Mismatch: Sir C. V. Raman won the Nobel Prize in Physics in 1930, 17 years after Rabindranath Tagore.",
      "Year Mismatch: Subrahmanyan Chandrasekhar won the Nobel Prize in Physics in 1983, seven decades after Tagore.",
      "Year Mismatch: Mother Teresa won the Nobel Peace Prize in 1979, 66 years after Rabindranath Tagore.",
      "Correct: Rabindranath Tagore received the Nobel Prize in Literature in 1913, becoming India's first Nobel laureate."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-gk-02",
    "subject": "General Knowledge",
    "topic": "Indian Polity",
    "question": "The First Backward Class Commission was set up under the Chairmanship of:",
    "options": [
      "C. Rajagopalachari",
      "Kaka Kalelkar",
      "K. Kamaraj",
      "Jawaharlal Nehru"
    ],
    "correctAnswer": 1,
    "explanation": "Appointed by the President under Article 340 on 29 January 1953, the First Backward Classes Commission was chaired by social reformer Kaka Kalelkar.",
    "optionExplanations": [
      "Person Mismatch: C. Rajagopalachari was India's first and last Indian Governor-General, not chair of the Backward Classes Commission.",
      "Correct: The First Backward Classes Commission (1953–1955) is famously known as the Kaka Kalelkar Commission.",
      "Person Mismatch: K. Kamaraj was Chief Minister of Madras and INC President (known for the Kamaraj Plan), not chair of this commission.",
      "Person Mismatch: Jawaharlal Nehru was Prime Minister at the time; Kaka Kalelkar chaired the commission."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-gk-03",
    "subject": "General Knowledge",
    "topic": "Indian Polity",
    "question": "Who is the highest law officer in India?",
    "options": [
      "Attorney General of India",
      "Chairman of Law Commission of India",
      "Solicitor General of India",
      "Union Law Minister"
    ],
    "correctAnswer": 0,
    "explanation": "Under Article 76 of the Constitution, the Attorney General for India is the highest law officer of the country and chief legal advisor to the Union Government.",
    "optionExplanations": [
      "Correct: The Attorney General of India (Article 76) is the highest law officer in the country with right of audience in all Indian courts.",
      "Role Mismatch: The Law Commission Chairman heads an advisory body recommending legal reforms, not the Union's chief law officer.",
      "Rank Mismatch: The Solicitor General of India is the second-highest law officer who assists the Attorney General.",
      "Role Mismatch: The Union Law Minister is a political Cabinet member heading the Ministry of Law and Justice, not the constitutional law officer."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-gk-04",
    "subject": "General Knowledge",
    "topic": "Odisha History",
    "question": "Who among the following formed the Utkal Union Conference in December 1903 with the support from the intellectuals of Odisha?",
    "options": [
      "Gopabandhu Das",
      "Madhusudan Das",
      "Sarala Das",
      "Govinda Das"
    ],
    "correctAnswer": 1,
    "explanation": "Utkal Gourab Madhusudan Das founded the Utkal Union Conference (Utkal Sammilani) in Cuttack in December 1903 to unite all Odia-speaking tracts.",
    "optionExplanations": [
      "Role Mismatch: Gopabandhu Das later infused Gandhian nationalism into Utkal Sammilani (1920), whereas Madhusudan Das founded it in 1903.",
      "Correct: Madhusudan Das founded the Utkal Union Conference (Utkal Sammilani) in December 1903.",
      "Period Mismatch: Adi Kabi Sarala Dasa was a 15th-century poet who composed the Odia Mahabharata, centuries before 1903.",
      "Person Mismatch: Govinda Das did not found the Utkal Union Conference."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-gk-05",
    "subject": "General Knowledge",
    "topic": "Physical Geography",
    "question": "Which is the lowest layer of the earth's atmosphere?",
    "options": [
      "Stratosphere",
      "Troposphere",
      "Exosphere",
      "Mesosphere"
    ],
    "correctAnswer": 1,
    "explanation": "The Troposphere is the lowest layer of Earth's atmosphere (0 to ~8–18 km), containing ~75% of atmospheric mass and virtually all weather phenomena.",
    "optionExplanations": [
      "Layer Mismatch: The Stratosphere is the second layer above the troposphere (~12–50 km) containing the ozone layer.",
      "Correct: The Troposphere is the lowest atmospheric layer directly in contact with Earth's surface.",
      "Layer Mismatch: The Exosphere is the outermost fringe layer merging into interplanetary space.",
      "Layer Mismatch: The Mesosphere is the third layer (~50–85 km) where meteors burn up."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-gk-06",
    "subject": "General Knowledge",
    "topic": "Books & Authors",
    "question": "The book 'Playing It My Way' is an autobiography of:",
    "options": [
      "Kapil Dev",
      "Sachin Tendulkar",
      "Yuvraj singh",
      "Sania Mirza"
    ],
    "correctAnswer": 1,
    "explanation": "'Playing It My Way' (published in November 2014) is the official autobiography of batting maestro Sachin Tendulkar, co-authored with Boria Majumdar.",
    "optionExplanations": [
      "Author Mismatch: Kapil Dev's autobiographies are 'By God's Decree' and 'Straight from the Heart', not 'Playing It My Way'.",
      "Correct: 'Playing It My Way' is Sachin Tendulkar's autobiography chronicling his 24-year international cricket career.",
      "Author Mismatch: Yuvraj Singh's autobiography is titled 'The Test of My Life', not 'Playing It My Way'.",
      "Author Mismatch: Tennis star Sania Mirza's autobiography is titled 'Ace Against Odds'."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-gk-07",
    "subject": "General Knowledge",
    "topic": "Sports & Current Affairs",
    "question": "In the Commonwealth Games 2022, who among the following won the Women's Singles title in the badminton?",
    "options": [
      "P.V. Sindhu",
      "Gayatri Gopichand",
      "Michelle Li",
      "Saina Nehwal"
    ],
    "correctAnswer": 0,
    "explanation": "Two-time Olympic medallist P. V. Sindhu defeated Canada's Michelle Li (21-15, 21-13) to clinch her maiden Commonwealth Games Women's Singles Gold in Birmingham 2022.",
    "optionExplanations": [
      "Correct: P. V. Sindhu won the Women's Singles Badminton Gold medal at the 2022 Commonwealth Games.",
      "Event Mismatch: Gayatri Gopichand competed in Women's Doubles (winning Bronze with Treesa Jolly), not Women's Singles.",
      "Runner-up Mismatch: Canadian shuttler Michelle Li won Silver after losing the final to P. V. Sindhu.",
      "Participation Mismatch: Saina Nehwal (Gold medallist in 2010 and 2018) did not compete in the 2022 Commonwealth Games."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-gk-08",
    "subject": "General Knowledge",
    "topic": "Inventions & Discoveries",
    "question": "Who among the following invented the World Wide Web?",
    "options": [
      "Seymour Cray",
      "Charles Babbage",
      "Tim Berners-Lee",
      "Blaise Pascal"
    ],
    "correctAnswer": 2,
    "explanation": "British computer scientist Sir Tim Berners-Lee invented the World Wide Web (HTTP, HTML, URL) in 1989 while working at CERN.",
    "optionExplanations": [
      "Inventor Mismatch: Seymour Cray was an American electrical engineer famous for designing Cray supercomputers, not the Web.",
      "Inventor Mismatch: Charles Babbage designed the 19th-century Difference Engine and Analytical Engine ('Father of the Computer').",
      "Correct: Sir Tim Berners-Lee invented the World Wide Web in 1989 and created the first web browser and web server in 1990.",
      "Inventor Mismatch: Blaise Pascal invented the mechanical calculator (Pascaline) in 1642."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-gk-09",
    "subject": "General Knowledge",
    "topic": "Indian Polity",
    "question": "The phrase \"Procedure established by law\" in the Indian Constitution is borrowed from:",
    "options": [
      "United States of America Constitution",
      "Canadian Constitution",
      "Japanese Constitution",
      "Australian Constitution"
    ],
    "correctAnswer": 2,
    "explanation": "The phrase 'Procedure established by law' in Article 21 of the Indian Constitution was borrowed from Article 31 of the Japanese Constitution.",
    "optionExplanations": [
      "Source Mismatch: The USA Constitution uses 'Due Process of Law' and inspired Fundamental Rights and Judicial Review, whereas 'Procedure established by law' came from Japan.",
      "Source Mismatch: Canada inspired India's federal system with a strong Centre and residuary powers.",
      "Correct: Article 21's phrase 'Procedure established by law' was adopted from the Constitution of Japan.",
      "Source Mismatch: Australia inspired the Concurrent List and joint sitting of both Houses of Parliament."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-gk-10",
    "subject": "General Knowledge",
    "topic": "Odisha Geography",
    "question": "Which type of soil covers the largest area of Odisha?",
    "options": [
      "Red soil",
      "Laterite soil",
      "Alluvial soil",
      "Black soil"
    ],
    "correctAnswer": 0,
    "explanation": "Red soil (Alfisols) covers over 70% of Odisha's geographical area, spanning Koraput, Rayagada, Nabarangpur, Kalahandi, Keonjhar, and Mayurbhanj.",
    "optionExplanations": [
      "Correct: Red soil is the most extensive soil group in Odisha, covering roughly three-fourths of the state's land area.",
      "Area Mismatch: Laterite soil occurs in patches along the Eastern Ghats and coastal uplands (Khurda, Cuttack, Dhenkanal), much smaller than Red soil.",
      "Area Mismatch: Deltaic Alluvial soil is concentrated in the coastal plains (Mahanadi, Brahmani, Baitarani deltas), covering a smaller share than Red soil.",
      "Area Mismatch: Black (Regur) soil occurs sporadically in parts of Angul, Boudh, Bolangir, and Kalahandi."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-gk-11",
    "subject": "General Knowledge",
    "topic": "Odisha Art & Architecture",
    "question": "Chandrika Devi, daughter of Anangabhimadeva III, built a temple in 1278 AD called ________.",
    "options": [
      "Ananta Vasudeva Temple",
      "Rajarani Temple",
      "Satrughanesvara Temple",
      "Muktesvara Temple"
    ],
    "correctAnswer": 0,
    "explanation": "Queen Chandrika Devi, daughter of Eastern Ganga ruler Anangabhima Deva III, built the Vaishnavite Ananta Vasudeva Temple in Bhubaneswar in 1278 AD.",
    "optionExplanations": [
      "Correct: The Ananta Vasudeva Temple (1278 AD) in Bhubaneswar was commissioned by Chandrika Devi in memory of her husband Paramardi Deva.",
      "Period Mismatch: Rajarani Temple was built in the 11th century under the Somavamshi dynasty, two centuries before 1278 AD.",
      "Period Mismatch: Satrughanesvara Temple is a 6th-century Sailodbhava-era temple, among the oldest in Bhubaneswar.",
      "Period Mismatch: Muktesvara Temple ('Gem of Odisha Architecture') was built in the 10th century by Somavamshi rulers."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-gk-12",
    "subject": "General Knowledge",
    "topic": "Sports",
    "question": "Who was the first Indian woman wrestler to win a gold medal in the Asian Games?",
    "options": [
      "Sakshi Malik",
      "Divya Kakran",
      "Babita Kumari",
      "Vinesh Phogat"
    ],
    "correctAnswer": 3,
    "explanation": "Vinesh Phogat created history at the 2018 Jakarta-Palembang Asian Games by winning Gold in Women's 50 kg freestyle wrestling—the first by an Indian woman wrestler.",
    "optionExplanations": [
      "Medal Mismatch: Sakshi Malik won India's first Olympic wrestling medal by a woman (Bronze at Rio 2016), not Asian Games Gold.",
      "Medal Mismatch: Divya Kakran won a Bronze medal at the 2018 Asian Games, not Gold.",
      "Medal Mismatch: Babita Kumari won Commonwealth Games Gold (2014) and World Championship Bronze, not Asian Games Gold.",
      "Correct: Vinesh Phogat became the first Indian woman wrestler to clinch an Asian Games Gold medal in 2018."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-gk-13",
    "subject": "General Knowledge",
    "topic": "Indian Geography",
    "question": "Which of the following rivers flows through Rift Valley?",
    "options": [
      "Kaveri",
      "Sabarmati",
      "Mahi",
      "Tapi"
    ],
    "correctAnswer": 3,
    "explanation": "The Tapi (Tapti) River, along with the Narmada and Damodar, flows westward through a fault-bounded structural Rift Valley between the Satpura and Ajanta ranges.",
    "optionExplanations": [
      "Basin Mismatch: The Kaveri is an east-flowing Peninsular river draining the Mysore plateau and Tamil Nadu delta, not a rift valley.",
      "Basin Mismatch: The Sabarmati originates in the Aravalli hills of Rajasthan and flows south into the Gulf of Khambhat without a structural rift valley.",
      "Basin Mismatch: The Mahi rises in the Vindhyas and crosses the Tropic of Cancer twice, not flowing through a rift valley.",
      "Correct: The Tapi River flows westward through a tectonic rift valley parallel to the Narmada into the Arabian Sea."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-gk-14",
    "subject": "General Knowledge",
    "topic": "General Science (Biology)",
    "question": "Amnesia is related to:",
    "options": [
      "Loss of speech",
      "Loss of memory",
      "Loss of sight",
      "Loss of hearing"
    ],
    "correctAnswer": 1,
    "explanation": "Amnesia is a neurological condition characterized by partial or total loss of memory—inability to recall past facts/experiences or form new memories.",
    "optionExplanations": [
      "Condition Mismatch: Loss or impairment of speech/language is known as Aphasia (or Aphonia for voice loss), not amnesia.",
      "Correct: Amnesia refers specifically to memory loss caused by brain injury, trauma, stroke, or neurodegeneration.",
      "Condition Mismatch: Loss of sight is Blindness / Anopia, not amnesia.",
      "Condition Mismatch: Loss of hearing is Deafness / Anacusis, not amnesia."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-gk-15",
    "subject": "General Knowledge",
    "topic": "Awards & Sports",
    "question": "In India, which Award is given to the coaches for producing medal winners at prestigious international sports events?",
    "options": [
      "Arjuna Award",
      "Dronacharya Award",
      "Dhyan Chand Award",
      "Rashtriya Khel Protsahan Puraskar"
    ],
    "correctAnswer": 1,
    "explanation": "Instituted in 1985 and named after Guru Drona, the Dronacharya Award honours eminent sports coaches whose trainees achieve international medal success.",
    "optionExplanations": [
      "Recipient Mismatch: The Arjuna Award is presented to competing athletes/sportspersons, not coaches.",
      "Correct: The Dronacharya Award is India's highest national honour specifically recognizing excellence in sports coaching.",
      "Recipient Mismatch: The Dhyan Chand Award for Lifetime Achievement honours retired sportspersons for lifelong contribution to sports.",
      "Recipient Mismatch: Rashtriya Khel Protsahan Puraskar is awarded to organizations, academies, and corporates promoting sports."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-gk-16",
    "subject": "General Knowledge",
    "topic": "Science & Biotechnology",
    "question": "Medical biotechnology which is applied to manufacture pharmaceutical products such as insulin, enzymes, antibiotics and vaccines, is termed as:",
    "options": [
      "White Biotechnology",
      "Green Biotechnology",
      "Red Biotechnology",
      "Blue Biotechnology"
    ],
    "correctAnswer": 2,
    "explanation": "Red Biotechnology applies biological systems and genetic engineering to medicine and healthcare—producing recombinant insulin, monoclonal antibodies, vaccines, and gene therapies.",
    "optionExplanations": [
      "Branch Mismatch: White Biotechnology refers to industrial biotechnology (biofuels, enzymes, bioplastics, and chemical manufacturing).",
      "Branch Mismatch: Green Biotechnology refers to agricultural biotechnology (transgenic crops, biofertilizers, pest resistance).",
      "Correct: Red Biotechnology covers medical and pharmaceutical applications including vaccines, antibiotics, and recombinant insulin.",
      "Branch Mismatch: Blue Biotechnology refers to marine and aquatic biotechnology."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-gk-17",
    "subject": "General Knowledge",
    "topic": "Indian Banking",
    "question": "Which is India's first small finance bank?",
    "options": [
      "Utkarsh Small Finance Bank",
      "Ujjivan Small Finance Bank",
      "Capital Small Finance Bank Ltd",
      "Equitas Small Finance Bank"
    ],
    "correctAnswer": 2,
    "explanation": "Capital Small Finance Bank Ltd (converted from Capital Local Area Bank in Jalandhar, Punjab) commenced operations on 24 April 2016 as India's first Small Finance Bank.",
    "optionExplanations": [
      "Launch Order Mismatch: Utkarsh Small Finance Bank started banking operations in January 2017, nine months after Capital SFB.",
      "Launch Order Mismatch: Ujjivan Small Finance Bank commenced operations in February 2017, after Capital SFB.",
      "Correct: Capital Small Finance Bank Ltd became the first Small Finance Bank in India to launch operations in April 2016.",
      "Launch Order Mismatch: Equitas Small Finance Bank began operations in September 2016, five months after Capital SFB."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-gk-18",
    "subject": "General Knowledge",
    "topic": "General Science (Chemistry)",
    "question": "What is the reaction between an acid and a base known as?",
    "options": [
      "Pericyclic reaction",
      "Neutralisation reaction",
      "Photochemical reaction",
      "Substitution reaction"
    ],
    "correctAnswer": 1,
    "explanation": "When an acid reacts quantitatively with a base (H+ + OH- -> H2O), they cancel each other's acidic/basic properties to form salt and water in a Neutralisation reaction.",
    "optionExplanations": [
      "Reaction Mismatch: A pericyclic reaction is a concerted organic reaction proceeding through a cyclic transition state (e.g., Diels-Alder).",
      "Correct: An acid-base reaction producing salt and water with release of heat is called a Neutralisation reaction.",
      "Reaction Mismatch: A photochemical reaction is a chemical reaction initiated by absorption of light energy (photons).",
      "Reaction Mismatch: A substitution reaction replaces one functional group or atom in a molecule with another."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-gk-19",
    "subject": "General Knowledge",
    "topic": "Books & Authors",
    "question": "Who was the author of the novel 'Malgudi Days'?",
    "options": [
      "Chetan Bhagat",
      "Salman Rushdie",
      "Kiran Desai",
      "R.K. Narayan"
    ],
    "correctAnswer": 3,
    "explanation": "Celebrated Indian English writer R. K. Narayan published 'Malgudi Days' in 1943, featuring 32 interconnected stories set in the fictional South Indian town of Malgudi.",
    "optionExplanations": [
      "Author Mismatch: Chetan Bhagat authored modern popular novels like 'Five Point Someone' and '2 States', not 'Malgudi Days'.",
      "Author Mismatch: Salman Rushdie wrote 'Midnight's Children' and 'The Satanic Verses', not 'Malgudi Days'.",
      "Author Mismatch: Kiran Desai authored 'The Inheritance of Loss', not 'Malgudi Days'.",
      "Correct: R. K. Narayan created the iconic fictional town of Malgudi and authored 'Malgudi Days' (1943)."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-gk-20",
    "subject": "General Knowledge",
    "topic": "Odisha Current Affairs",
    "question": "In June 2022, the Chief Minister of Odisha has virtually inaugurated the luxury houseboat 'Garuda' in which of the following lakes?",
    "options": [
      "Kanjia Lake",
      "Chilika lake",
      "Tampara Lake",
      "Anshupa Lake"
    ],
    "correctAnswer": 1,
    "explanation": "In June 2022, Chief Minister Naveen Patnaik virtually inaugurated Odisha's first luxury houseboat 'Garuda' at Barkul on Chilika Lake.",
    "optionExplanations": [
      "Lake Mismatch: Kanjia Lake is a freshwater lake inside Nandankanan Zoological Park near Bhubaneswar, not where 'Garuda' was launched.",
      "Correct: Luxury houseboat 'Garuda' was launched on Chilika Lake (at Barkul) to boost eco-tourism in Odisha.",
      "Lake Mismatch: Tampara Lake is a freshwater lake near Chatrapur in Ganjam district, not the site of 'Garuda'.",
      "Lake Mismatch: Anshupa Lake is an oxbow freshwater lake near Banki in Cuttack district."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-gk-21",
    "subject": "General Knowledge",
    "topic": "Economy & Current Affairs",
    "question": "In June 2022, the Agricultural and Processed Food Products Export Development Authority (APEDA) has organized an eight-day long mango festival in which of the following Countries?",
    "options": [
      "Philippines",
      "Bahrain",
      "Singapore",
      "United Kingdom"
    ],
    "correctAnswer": 1,
    "explanation": "In June 2022, APEDA organized an eight-day Indian Mango Festival in Manama, Bahrain showcasing 34 varieties of mangoes from eastern Indian states.",
    "optionExplanations": [
      "Country Mismatch: Philippines was not the host of APEDA's June 2022 eight-day mango festival.",
      "Correct: APEDA organized the eight-day mango promotion festival in Bahrain in June 2022.",
      "Country Mismatch: Singapore did not host this June 2022 APEDA mango festival.",
      "Country Mismatch: The United Kingdom was not the host country for this June 2022 APEDA mango festival."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-gk-22",
    "subject": "General Knowledge",
    "topic": "Modern Indian History",
    "question": "Who among the following presided over the Banaras Session of the Indian National Congress in 1905?",
    "options": [
      "Surendranath Banerjee",
      "Gopal krishna Gokhale",
      "Rash Behari Ghosh",
      "Dadabhai Naoroji"
    ],
    "correctAnswer": 1,
    "explanation": "Moderate leader Gopal Krishna Gokhale presided over the 1905 Banaras Session of the INC, which condemned the Partition of Bengal and supported the Swadeshi movement.",
    "optionExplanations": [
      "Session Mismatch: Surendranath Banerjee presided over the 1895 (Poona) and 1902 (Ahmedabad) sessions, not Banaras 1905.",
      "Correct: Gopal Krishna Gokhale presided over the historic 1905 Banaras Session of the Indian National Congress.",
      "Session Mismatch: Rash Behari Ghosh presided over the 1907 (Surat) and 1908 (Madras) INC sessions, not 1905.",
      "Session Mismatch: Dadabhai Naoroji presided over the 1886, 1893, and 1906 (Calcutta) INC sessions."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-gk-23",
    "subject": "General Knowledge",
    "topic": "Important Days",
    "question": "Which of the following days is observed on 19th November every year?",
    "options": [
      "World Environment Day",
      "International Men's Day",
      "International Mother's Day",
      "World AIDS Day"
    ],
    "correctAnswer": 1,
    "explanation": "19th November is observed annually as International Men's Day (and also World Toilet Day), celebrating positive male role models and men's health.",
    "optionExplanations": [
      "Date Mismatch: World Environment Day is observed every year on 5th June.",
      "Correct: International Men's Day is celebrated annually on 19th November.",
      "Date Mismatch: Mother's Day is observed on the second Sunday of May (not a fixed 19th November date).",
      "Date Mismatch: World AIDS Day is observed annually on 1st December."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-gk-24",
    "subject": "General Knowledge",
    "topic": "International Organizations",
    "question": "What is the full form of abbreviation 'IMF', an International organization?",
    "options": [
      "International Management Fund",
      "International Marginal Fund",
      "International Money Fund",
      "International Monetary Fund"
    ],
    "correctAnswer": 3,
    "explanation": "IMF stands for International Monetary Fund, established in 1944 at the Bretton Woods Conference and headquartered in Washington, D.C.",
    "optionExplanations": [
      "Acronym Mismatch: 'M' in IMF stands for Monetary, not Management.",
      "Acronym Mismatch: 'M' stands for Monetary, not Marginal.",
      "Acronym Mismatch: The official Bretton Woods name is 'Monetary', not 'Money'.",
      "Correct: IMF stands for International Monetary Fund."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-gk-25",
    "subject": "General Knowledge",
    "topic": "Medieval Indian History",
    "question": "Who among the following was the tenth and last Sikh guru?",
    "options": [
      "Guru Angad",
      "Guru Gobind Singh",
      "Guru Har Gobind",
      "Guru Arjan Dev"
    ],
    "correctAnswer": 1,
    "explanation": "Guru Gobind Singh Ji (1666–1708) was the tenth and last human Sikh Guru; he founded the Khalsa in 1699 and bestowed eternal Guruship upon the Guru Granth Sahib.",
    "optionExplanations": [
      "Order Mismatch: Guru Angad Dev Ji was the second Sikh Guru (inventor of the Gurmukhi script), not the tenth.",
      "Correct: Guru Gobind Singh Ji was the tenth and final living Sikh Guru.",
      "Order Mismatch: Guru Hargobind Sahib Ji was the sixth Sikh Guru (who introduced Miri and Piri), not the tenth.",
      "Order Mismatch: Guru Arjan Dev Ji was the fifth Sikh Guru (who compiled the Adi Granth and built Harmandir Sahib)."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-gk-26",
    "subject": "General Knowledge",
    "topic": "Important Days & Science",
    "question": "To commemorate whose discovery the National Science Day is celebrated every year in India?",
    "options": [
      "J.C.Bose",
      "S.Chandrasekhar",
      "C.V.Raman",
      "M.S.Swaminathan"
    ],
    "correctAnswer": 2,
    "explanation": "National Science Day is celebrated on 28th February every year to commemorate Sir C. V. Raman's announcement of the 'Raman Effect' on 28 February 1928.",
    "optionExplanations": [
      "Scientist Mismatch: Acharya Jagadish Chandra Bose pioneered radio/microwave optics and plant physiology (crescograph), not National Science Day.",
      "Scientist Mismatch: Subrahmanyan Chandrasekhar discovered the Chandrasekhar limit for white dwarf stars.",
      "Correct: Sir C. V. Raman discovered the scattering of light phenomenon ('Raman Effect') on 28 February 1928, winning the 1930 Physics Nobel.",
      "Scientist Mismatch: Dr. M. S. Swaminathan is renowned as the 'Father of India's Green Revolution'."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-gk-27",
    "subject": "General Knowledge",
    "topic": "Inventions & Discoveries",
    "question": "Who among the following discovered Radioactivity?",
    "options": [
      "J. J. Thomson",
      "Ernest Rutherford",
      "Henri Becquerel",
      "Pierre Curie"
    ],
    "correctAnswer": 2,
    "explanation": "French physicist Henri Becquerel discovered spontaneous radioactivity in February 1896 while investigating phosphorescence in uranium salts.",
    "optionExplanations": [
      "Discovery Mismatch: Sir J. J. Thomson discovered the electron in 1897 via cathode ray experiments, not radioactivity.",
      "Discovery Mismatch: Ernest Rutherford identified alpha/beta radiation and discovered the atomic nucleus (1911), building upon Becquerel's discovery.",
      "Correct: Henri Becquerel discovered natural radioactivity in uranium in 1896, sharing the 1903 Nobel Prize in Physics with Marie and Pierre Curie.",
      "Discovery Mismatch: Pierre Curie (with Marie Curie) discovered polonium and radium in 1898 after Becquerel's discovery of radioactivity."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-gk-28",
    "subject": "General Knowledge",
    "topic": "Indian Art & Culture",
    "question": "Where was the Kalamkari painting originated?",
    "options": [
      "Rajasthan",
      "Andhra Pradesh",
      "Maharashtra",
      "Odisha"
    ],
    "correctAnswer": 1,
    "explanation": "Kalamkari (meaning 'pen-craft', using a bamboo kalam and natural dyes on cotton cloth) originated in Andhra Pradesh (Srikalahasti and Machilipatnam styles).",
    "optionExplanations": [
      "State Mismatch: Rajasthan is famous for Phad, Pichwai, and Kishangarh miniature paintings, not Kalamkari.",
      "Correct: Kalamkari hand-painted and block-printed textile art originated in Andhra Pradesh.",
      "State Mismatch: Maharashtra is famous for tribal Warli painting, not Kalamkari.",
      "State Mismatch: Odisha is renowned for Pattachitra scroll painting, not Kalamkari."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-gk-29",
    "subject": "General Knowledge",
    "topic": "Government Schemes",
    "question": "Which of the following Union ministries started the initiative 'SAMARTH' to promote women entrepreneurship?",
    "options": [
      "Ministry of Finance",
      "Ministry of Micro, Small and Medium Enterprises",
      "Ministry of Women and Child Development",
      "Ministry of Social Justice and Empowerment"
    ],
    "correctAnswer": 1,
    "explanation": "On International Women's Day (March 2022), the Ministry of Micro, Small and Medium Enterprises (MSME) launched the 'SAMARTH' special entrepreneurship promotion drive for women.",
    "optionExplanations": [
      "Ministry Mismatch: The Ministry of Finance did not launch the MSME 'SAMARTH' women entrepreneurship drive.",
      "Correct: The Ministry of MSME launched 'SAMARTH' to provide skill development, market assistance, and 20% seats in free skill programs to aspiring women entrepreneurs.",
      "Ministry Mismatch: Although focused on women entrepreneurs, 'SAMARTH' was launched by the Ministry of MSME rather than WCD.",
      "Ministry Mismatch: The Ministry of Social Justice and Empowerment was not the nodal ministry for 'SAMARTH'."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-gk-30",
    "subject": "General Knowledge",
    "topic": "International Organizations",
    "question": "Where is the headquarters of International Labour Organization (ILO) located?",
    "options": [
      "Washington D.C.",
      "New York",
      "Paris",
      "Geneva"
    ],
    "correctAnswer": 3,
    "explanation": "The International Labour Organization (ILO), founded in 1919 under the Treaty of Versailles, has its headquarters in Geneva, Switzerland.",
    "optionExplanations": [
      "City Mismatch: Washington D.C. houses the World Bank and IMF, not the ILO.",
      "City Mismatch: New York houses the UN Headquarters, whereas the ILO is headquartered in Switzerland.",
      "City Mismatch: Paris houses UNESCO and OECD, not the ILO.",
      "Correct: The International Labour Organization (ILO) is headquartered in Geneva, Switzerland."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-gk-31",
    "subject": "General Knowledge",
    "topic": "Indian Polity",
    "question": "Who appoints the chairman and other members of the State Public Service Commission?",
    "options": [
      "President of India",
      "Chief Minister of the state",
      "Union Minister of Personnel, Public Grievances and Pensions",
      "Governor of the state"
    ],
    "correctAnswer": 3,
    "explanation": "Under Article 316(1) of the Constitution, the Chairman and members of a State Public Service Commission (SPSC) are appointed by the Governor of the State (though they can only be removed by the President).",
    "optionExplanations": [
      "Trap Distinction: The President appoints UPSC and Joint PSC members and removes SPSC members, whereas the Governor appoints SPSC members under Article 316(1).",
      "Authority Mismatch: The Chief Minister advises the Governor, while the constitutional appointing authority is the Governor.",
      "Authority Mismatch: The Union DoPT Minister has no appointment authority over a State Public Service Commission.",
      "Correct: Under Article 316(1), the Governor of the respective State appoints the Chairman and members of the SPSC."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-gk-32",
    "subject": "General Knowledge",
    "topic": "Ecology & Environment",
    "question": "In an ecosystem, herbivores are also known as ________.",
    "options": [
      "Primary Consumers",
      "Tertiary Consumers",
      "Decomposers",
      "Secondary Consumers"
    ],
    "correctAnswer": 0,
    "explanation": "Herbivores feed directly on autotrophic green plants (producers) and therefore act as Primary Consumers at the second trophic level.",
    "optionExplanations": [
      "Correct: Herbivores consume plants directly and are classified as Primary Consumers.",
      "Trophic Mismatch: Tertiary Consumers are top carnivores feeding on secondary consumers.",
      "Role Mismatch: Decomposers (saprotrophic fungi and bacteria) break down dead organic detritus.",
      "Trophic Mismatch: Secondary Consumers are carnivores/omnivores that feed on herbivores."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-gk-33",
    "subject": "General Knowledge",
    "topic": "Indian Geography",
    "question": "Which of the following is the largest river in Peninsular India?",
    "options": [
      "Godavari",
      "Kaveri",
      "Krishna",
      "Mahanadi"
    ],
    "correctAnswer": 0,
    "explanation": "Originating at Trimbakeshwar (Nashik, Maharashtra) and stretching 1,465 km, the Godavari ('Dakshin Ganga') is the largest river system in Peninsular India.",
    "optionExplanations": [
      "Correct: The Godavari (1,465 km length, ~3.13 lakh sq km basin) is the largest river of Peninsular India.",
      "Size Mismatch: The Kaveri (~800 km) is much shorter and smaller in basin area than the Godavari.",
      "Size Mismatch: The Krishna (~1,400 km) is the second-largest Peninsular river after the Godavari.",
      "Size Mismatch: The Mahanadi (~851 km) is smaller in length and drainage basin than both Godavari and Krishna."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-gk-34",
    "subject": "General Knowledge",
    "topic": "Indian Art & Architecture",
    "question": "Which of the following dynasty patronised Mahabalipuram group of temples?",
    "options": [
      "Cheras",
      "Cholas",
      "Pandyas",
      "Pallavas"
    ],
    "correctAnswer": 3,
    "explanation": "The Pallava rulers of Kanchipuram (especially Narasimhavarman I 'Mamalla' and Narasimhavarman II 'Rajasimha') built the rock-cut Rathas, Cave Temples, and Shore Temple at Mahabalipuram.",
    "optionExplanations": [
      "Dynasty Mismatch: The Cheras ruled present-day Kerala and western Tamil Nadu, not Mahabalipuram.",
      "Dynasty Mismatch: The Imperial Cholas built the Great Living Chola Temples at Thanjavur, Gangaikondacholapuram, and Darasuram, centuries after Pallava Mahabalipuram.",
      "Dynasty Mismatch: The Pandyas ruled from Madurai in southern Tamil Nadu and built temple gopurams later.",
      "Correct: The Pallava dynasty patronized the 7th–8th century UNESCO World Heritage monuments at Mamallapuram (Mahabalipuram)."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-gk-35",
    "subject": "General Knowledge",
    "topic": "Odisha Geography",
    "question": "Which of the following rivers originates from Guptaganga hills in Odisha?",
    "options": [
      "Subarnarekha",
      "Brahmani",
      "Budhabalanga",
      "Baitarani"
    ],
    "correctAnswer": 3,
    "explanation": "The Baitarani River rises from the Guptaganga / Gonasika hills in Keonjhar district of Odisha and flows into the Bay of Bengal at Dhamra.",
    "optionExplanations": [
      "Source Mismatch: The Subarnarekha originates near Nagri village on the Ranchi Plateau in Jharkhand, not Guptaganga hills.",
      "Source Mismatch: The Brahmani is formed by the confluence of the South Koel and Sankh rivers near Rourkela (Sundargarh).",
      "Source Mismatch: The Budhabalanga originates in the Similipal hills of Mayurbhanj district, not Guptaganga hills.",
      "Correct: The Baitarani River originates from the Guptaganga hills at Gonasika in Keonjhar district."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-gk-36",
    "subject": "General Knowledge",
    "topic": "Current Affairs & Indices",
    "question": "Which state has topped under 'North East and Hill States' category in the third edition of NITI Aayog's India Innovation Index?",
    "options": [
      "Mizoram",
      "Manipur",
      "Tripura",
      "Nagaland"
    ],
    "correctAnswer": 1,
    "explanation": "In the third edition of NITI Aayog's India Innovation Index (July 2022), Manipur topped the 'North East and Hill States' category (while Karnataka topped Major States).",
    "optionExplanations": [
      "Ranking Mismatch: Mizoram ranked behind Manipur and Uttarakhand in the North East and Hill States category.",
      "Correct: Manipur secured 1st rank among the North East and Hill States in NITI Aayog's 3rd India Innovation Index (2022).",
      "Ranking Mismatch: Tripura finished lower in the North East and Hill States ranking.",
      "Ranking Mismatch: Nagaland finished at the bottom of the North East and Hill States category in the 2022 index."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-gk-37",
    "subject": "General Knowledge",
    "topic": "World Records & Sports",
    "question": "Who was the first woman to climb Mt. Everest?",
    "options": [
      "Caroline Mikkelsen",
      "Sirima Ratwatte Dias Bandaranaike",
      "Anousheh Ansari",
      "Junko Tabei"
    ],
    "correctAnswer": 3,
    "explanation": "Japanese mountaineer Junko Tabei became the first woman to reach the summit of Mount Everest on 16 May 1975 (and also the first woman to complete all Seven Summits).",
    "optionExplanations": [
      "Record Mismatch: Caroline Mikkelsen was the first woman to set foot on Antarctica (1935), not Mount Everest.",
      "Record Mismatch: Sirimavo Bandaranaike of Sri Lanka was the world's first female Prime Minister (1960), not a mountaineer.",
      "Record Mismatch: Anousheh Ansari was the first female space tourist (2006), not an Everest climber.",
      "Correct: Junko Tabei of Japan summited Mount Everest on 16 May 1975, becoming the first woman to achieve the feat."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-gk-38",
    "subject": "General Knowledge",
    "topic": "Sports & Current Affairs",
    "question": "Which of the following countries will host the FIFA World Cup in 2022?",
    "options": [
      "India",
      "Brazil",
      "Qatar",
      "The United Arab Emirates"
    ],
    "correctAnswer": 2,
    "explanation": "Qatar hosted the 22nd FIFA World Cup from 20 November to 18 December 2022—the first World Cup ever held in the Arab world.",
    "optionExplanations": [
      "Host Mismatch: India has never hosted the senior men's FIFA World Cup.",
      "Host Mismatch: Brazil hosted the FIFA World Cup in 1950 and 2014, not 2022.",
      "Correct: Qatar hosted the 2022 FIFA World Cup (won by Argentina).",
      "Host Mismatch: The UAE did not host the 2022 FIFA World Cup."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-gk-39",
    "subject": "General Knowledge",
    "topic": "Odisha Current Affairs",
    "question": "Who among the following has been posthumously conferred with the 'Suraj Award-2022' on the occasion of World Organ Donation Day?",
    "options": [
      "Rajalakshmi Das",
      "Bipin Pradhan",
      "Suchitra Das",
      "Sushil Sahu"
    ],
    "correctAnswer": 3,
    "explanation": "On World Organ Donation Day (13 August 2022), Chief Minister Naveen Patnaik posthumously conferred the Suraj Award-2022 on Sushil Sahu of Ganjam district (along with Siddhi Samruddhi).",
    "optionExplanations": [
      "Recipient Mismatch: Rajalakshmi Das received the Suraj Award in 2021, not 2022.",
      "Recipient Mismatch: Bipin Pradhan was not a Suraj Award-2022 recipient.",
      "Recipient Mismatch: Suchitra Das was honoured in an earlier year, not 2022.",
      "Correct: Sushil Sahu of Ganjam district was posthumously conferred with Odisha's Suraj Award-2022 for organ donation."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-gk-40",
    "subject": "General Knowledge",
    "topic": "International Organizations",
    "question": "How many member countries are there in the South Asian Association for Regional Co-operation (SAARC)?",
    "options": [
      "Seven",
      "Eight",
      "Six",
      "Nine"
    ],
    "correctAnswer": 1,
    "explanation": "SAARC comprises 8 member nations: Afghanistan, Bangladesh, Bhutan, India, Maldives, Nepal, Pakistan, and Sri Lanka.",
    "optionExplanations": [
      "Outdated Count: SAARC originally had 7 founding members in 1985, but expanded to 8 when Afghanistan joined in 2007.",
      "Correct: SAARC currently has 8 member states headquartered in Kathmandu, Nepal.",
      "Count Mismatch: Six is incorrect; SAARC has 8 member countries.",
      "Count Mismatch: Nine is incorrect; SAARC has 8 full member states."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-comp-01",
    "subject": "Computer Awareness",
    "topic": "Computer Fundamentals & Abbreviations",
    "question": "GUI stands for ________.",
    "options": [
      "Graphics User Interface",
      "Graphical User Interface",
      "Graphic User Identifier",
      "Graphical User Identifier"
    ],
    "correctAnswer": 1,
    "explanation": "GUI stands for Graphical User Interface—a visual interface using windows, icons, menus, and pointers (WIMP) instead of purely text-based commands.",
    "optionExplanations": [
      "Acronym Mismatch: The standard adjective in GUI is 'Graphical', not 'Graphics'.",
      "Correct: GUI stands for Graphical User Interface.",
      "Acronym Mismatch: 'I' stands for Interface, not Identifier.",
      "Acronym Mismatch: 'I' stands for Interface, not Identifier."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-comp-02",
    "subject": "Computer Awareness",
    "topic": "MS Word",
    "question": "________ option from the layout tab allows you to split the content of Word document into a newspaper like layout.",
    "options": [
      "Orientation",
      "Size",
      "Columns",
      "Breaks"
    ],
    "correctAnswer": 2,
    "explanation": "Layout -> Page Setup -> Columns splits document text into two, three, or more vertical newspaper-style columns.",
    "optionExplanations": [
      "Option Mismatch: 'Orientation' switches the page between Portrait and Landscape layouts rather than splitting text into vertical columns.",
      "Option Mismatch: 'Size' sets the paper dimensions (such as A4, Letter, or Legal).",
      "Correct: 'Columns' divides document content into multi-column newspaper-style layouts.",
      "Option Mismatch: 'Breaks' inserts page breaks, section breaks, or column breaks without defining multi-column layout."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-comp-03",
    "subject": "Computer Awareness",
    "topic": "Internet & Domains",
    "question": "What does .com refer to with respect to website?",
    "options": [
      "common",
      "communication",
      "commercial",
      "community"
    ],
    "correctAnswer": 2,
    "explanation": "'.com' is the most widely used generic top-level domain (gTLD), derived from 'commercial' for business and commercial websites.",
    "optionExplanations": [
      "Acronym Mismatch: '.com' stands for 'commercial', not 'common'.",
      "Acronym Mismatch: '.com' is derived from 'commercial', not 'communication'.",
      "Correct: '.com' stands for 'commercial' and was introduced in 1985 for commercial organizations.",
      "Acronym Mismatch: '.com' stands for 'commercial', not 'community'."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-comp-04",
    "subject": "Computer Awareness",
    "topic": "Software & Operating Systems",
    "question": "________ software is designed to provide a platform for other programs to run, for example Windows.",
    "options": [
      "Communication",
      "Word processing",
      "System",
      "Application"
    ],
    "correctAnswer": 2,
    "explanation": "System software (such as Windows, Linux, and macOS) manages hardware resources and provides the execution platform for application programs.",
    "optionExplanations": [
      "Category Mismatch: Communication software (Zoom, Teams, email clients) enables messaging and calls on top of an OS.",
      "Category Mismatch: Word processing software (MS Word, LibreOffice Writer) is end-user application software.",
      "Correct: System software controls hardware and provides the foundational runtime environment for application software.",
      "Category Mismatch: Application software performs specific user tasks on top of system software rather than providing the OS platform."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-comp-05",
    "subject": "Computer Awareness",
    "topic": "Data Communication & Networking",
    "question": "________ permits transmission simultaneously in both directions.",
    "options": [
      "Full duplex",
      "Complex",
      "Simplex",
      "Half duplex"
    ],
    "correctAnswer": 0,
    "explanation": "Full-duplex communication allows two connected devices to transmit and receive data simultaneously (e.g., modern Ethernet and telephone calls).",
    "optionExplanations": [
      "Correct: Full duplex supports simultaneous two-way data transmission in both directions at the same time.",
      "Invalid Mode: 'Complex' is not a data transmission directionality mode.",
      "Mode Mismatch: Simplex allows communication in only one fixed direction (e.g., keyboard to CPU, TV broadcast).",
      "Mode Mismatch: Half duplex allows two-way communication, but only one direction at a time (e.g., walkie-talkie)."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-comp-06",
    "subject": "Computer Awareness",
    "topic": "MS Excel",
    "question": "What is the shortcut key to invoke a spell check dialog box in MS Excel?",
    "options": [
      "F12",
      "F7",
      "F10",
      "F9"
    ],
    "correctAnswer": 1,
    "explanation": "Pressing F7 opens the Spelling check dialog box across Microsoft Office applications (Excel, Word, PowerPoint).",
    "optionExplanations": [
      "Shortcut Mismatch: F12 opens the 'Save As' dialog box in MS Excel and Word.",
      "Correct: F7 launches the Spelling dialog box to check and correct spelling errors in MS Excel.",
      "Shortcut Mismatch: F10 activates KeyTips on the Excel ribbon menu bar.",
      "Shortcut Mismatch: F9 recalculates all formulas across all open Excel workbooks."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-comp-07",
    "subject": "Computer Awareness",
    "topic": "Computer Hardware",
    "question": "Computer mouse is a/an ________.",
    "options": [
      "Processing device",
      "Output device",
      "Input device",
      "Plotting device"
    ],
    "correctAnswer": 2,
    "explanation": "A computer mouse translates physical hand movement and button clicks into pointer coordinates and commands sent into the computer as input.",
    "optionExplanations": [
      "Role Mismatch: Processing devices include the CPU and GPU, not peripheral pointing devices.",
      "Role Mismatch: Output devices (monitor, printer, speakers) present processed results to the user.",
      "Correct: A computer mouse is a standard graphical pointing Input device.",
      "Role Mismatch: A plotter is a specialized vector-drawing output printer, not a mouse."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-comp-08",
    "subject": "Computer Awareness",
    "topic": "Storage Devices",
    "question": "The process of writing data into a Compact Disk is called ________.",
    "options": [
      "Printing",
      "Burning",
      "Encrypting",
      "Scanning"
    ],
    "correctAnswer": 1,
    "explanation": "Recording data onto a recordable optical disc (CD-R/CD-RW) using a laser beam is commonly called 'Burning' a CD.",
    "optionExplanations": [
      "Process Mismatch: Printing produces physical ink/toner output on paper.",
      "Correct: 'Burning' is the standard term for laser-writing digital data onto an optical Compact Disc.",
      "Process Mismatch: Encrypting converts plaintext into ciphertext using cryptographic keys for security.",
      "Process Mismatch: Scanning optically digitizes physical documents/images into computer files."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-comp-09",
    "subject": "Computer Awareness",
    "topic": "AI & Machine Learning",
    "question": "________ is/are also called Happy graph.",
    "options": [
      "Supervised Graphs",
      "Learning Curve",
      "Unsupervised Graphs",
      "Reinforcement Graphs"
    ],
    "correctAnswer": 1,
    "explanation": "In machine learning and AI training, a Learning Curve plots model performance/accuracy against training iterations or dataset size (often informally nicknamed a 'happy graph' when accuracy rises smoothly).",
    "optionExplanations": [
      "Term Mismatch: 'Supervised Graphs' is not the standard ML performance diagnostic curve.",
      "Correct: A Learning Curve tracks how a model's accuracy improves (or error drops) as training progresses.",
      "Term Mismatch: 'Unsupervised Graphs' does not refer to the training performance curve.",
      "Term Mismatch: 'Reinforcement Graphs' is not the standard term for a training learning curve."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-comp-10",
    "subject": "Computer Awareness",
    "topic": "MS PowerPoint",
    "question": "You can open the power point presentation in full screen mode from the current slide by pressing ________ key on the keyboard.",
    "options": [
      "Shift + F5",
      "Shift + F8",
      "F8",
      "F1"
    ],
    "correctAnswer": 0,
    "explanation": "Shift + F5 launches the full-screen Slide Show starting directly from the currently selected slide (whereas F5 alone starts from Slide 1).",
    "optionExplanations": [
      "Correct: Shift + F5 starts the MS PowerPoint Slide Show from the current slide.",
      "Shortcut Mismatch: Shift + F8 is not a PowerPoint Slide Show launch shortcut.",
      "Shortcut Mismatch: F8 does not launch full-screen Slide Show mode.",
      "Shortcut Mismatch: F1 opens the Microsoft Office Help pane."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-comp-11",
    "subject": "Computer Awareness",
    "topic": "Digital Media & Communication",
    "question": "________ is the practice of managing and disseminating information to the public in order to influence their perception.",
    "options": [
      "Public relations",
      "Fact checking",
      "Opinion making",
      "Media bias"
    ],
    "correctAnswer": 0,
    "explanation": "Public Relations (PR) is the strategic communication process used by organizations to build mutually beneficial relationships and shape public perception.",
    "optionExplanations": [
      "Correct: Public Relations (PR) manages and disseminates strategic communications to shape public perception and reputation.",
      "Process Mismatch: Fact checking verifies the factual accuracy of claims and statements rather than managing brand perception.",
      "Generic Phrase: 'Opinion making' is a general social concept rather than the formal organizational communication discipline.",
      "Concept Mismatch: Media bias refers to perceived partiality in news reporting rather than strategic organizational communication."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-comp-12",
    "subject": "Computer Awareness",
    "topic": "MS Word",
    "question": "The Cover page option in Microsoft Word is available under ________.",
    "options": [
      "Home",
      "View",
      "Page",
      "Insert"
    ],
    "correctAnswer": 3,
    "explanation": "In MS Word, Insert -> Pages -> Cover Page inserts a pre-formatted title/cover page at the beginning of a document.",
    "optionExplanations": [
      "Tab Mismatch: The 'Home' tab contains Clipboard, Font, Paragraph, and Styles tools, not Cover Page.",
      "Tab Mismatch: The 'View' tab controls document views, rulers, gridlines, and zoom settings.",
      "Invalid Tab: There is no standalone 'Page' tab on the standard MS Word ribbon (page setup is under 'Layout').",
      "Correct: 'Cover Page' is located in the Pages group under the 'Insert' tab."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-comp-13",
    "subject": "Computer Awareness",
    "topic": "Programming Fundamentals",
    "question": "The built-in function in C which is used for combining two strings together to form a single string is ________.",
    "options": [
      "strcat",
      "strcomp",
      "strlen",
      "strcpy"
    ],
    "correctAnswer": 0,
    "explanation": "Declared in <string.h>, 'strcat(dest, src)' (string concatenation) appends the source string onto the end of the destination string.",
    "optionExplanations": [
      "Correct: 'strcat()' concatenates (joins) two null-terminated strings into a single string in C.",
      "Function Mismatch: 'strcmp()' (not strcomp) compares two strings lexicographically and returns 0 if identical.",
      "Function Mismatch: 'strlen()' returns the character length of a string (excluding the null terminator).",
      "Function Mismatch: 'strcpy()' copies one string over another rather than appending/combining two strings."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-comp-14",
    "subject": "Computer Awareness",
    "topic": "MS Excel",
    "question": "In Microsoft Excel, when you copy formula by dragging the fill handle the cell address keep changing automatically this is called ________.",
    "options": [
      "Absolute referencing",
      "Fixed referencing",
      "Abstract referencing",
      "Relative referencing"
    ],
    "correctAnswer": 3,
    "explanation": "By default, Excel uses Relative referencing (e.g., =A1+B1), automatically adjusting row and column references relative to the destination cell when dragged.",
    "optionExplanations": [
      "Reference Mismatch: Absolute referencing ($A$1) locks both column and row so the address never changes when copied.",
      "Synonym Mismatch: 'Fixed referencing' describes locked ($) references rather than auto-adjusting addresses.",
      "Invalid Term: 'Abstract referencing' is not an Excel cell reference mode.",
      "Correct: Relative referencing automatically shifts cell references (A1 -> A2 -> A3) when a formula is dragged with the fill handle."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-comp-15",
    "subject": "Computer Awareness",
    "topic": "Internet & Web Technologies",
    "question": "A collection of related web pages is known as ________.",
    "options": [
      "html",
      "webinar",
      "web browser",
      "website"
    ],
    "correctAnswer": 3,
    "explanation": "A Website is a collection of interconnected, publicly accessible web pages sharing a common domain name and hosted on a web server.",
    "optionExplanations": [
      "Language Mismatch: HTML (HyperText Markup Language) is the markup language used to structure individual web pages.",
      "Event Mismatch: A webinar is a live web-based seminar or online presentation.",
      "Software Mismatch: A web browser (Chrome, Edge, Firefox) is the client software used to view websites.",
      "Correct: A Website is a collection of related web pages grouped under a common domain."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-comp-16",
    "subject": "Computer Awareness",
    "topic": "Email & Internet",
    "question": "________ feature allows users to send an email with a file.",
    "options": [
      "Signature",
      "Link",
      "Attachment",
      "Salutation"
    ],
    "correctAnswer": 2,
    "explanation": "The Email Attachment feature (represented by a paperclip icon) encodes and sends documents, images, or archives alongside an email message.",
    "optionExplanations": [
      "Feature Mismatch: An email Signature automatically appends contact details/sign-off text at the bottom of outgoing emails.",
      "Feature Mismatch: A Link inserts a clickable web URL rather than bundling a local file inside the email.",
      "Correct: 'Attachment' allows users to upload and send external files together with an email.",
      "Text Mismatch: A Salutation is the opening greeting line of an email (e.g., 'Dear Sir/Madam')."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-comp-17",
    "subject": "Computer Awareness",
    "topic": "Operating Systems",
    "question": "________ is the part of an operating system that loads and links the shared libraries needed by an executable program.",
    "options": [
      "Dynamic elimination",
      "Dynamic linker",
      "Dynamic storage",
      "Dynamic loader"
    ],
    "correctAnswer": 1,
    "explanation": "A Dynamic Linker (such as ld.so on Linux or ntdll/loader on Windows) loads shared libraries (.so / .dll) into memory and resolves external symbol references at load/run time.",
    "optionExplanations": [
      "Invalid Term: 'Dynamic elimination' is not an OS linking component.",
      "Correct: The Dynamic Linker loads shared libraries and binds their function addresses to an executable program at runtime.",
      "Concept Mismatch: Dynamic storage refers to heap memory allocation (malloc/new), not shared library linking.",
      "Distinction: While loading and dynamic linking work closely together, resolving and linking shared library symbols is specifically the job of the Dynamic Linker."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-comp-18",
    "subject": "Computer Awareness",
    "topic": "DBMS",
    "question": "In an ER diagram, a diamond shape represent(s) an association among several entities.",
    "options": [
      "Relation",
      "Relationship",
      "Attributes",
      "Entity Set"
    ],
    "correctAnswer": 1,
    "explanation": "In an Entity-Relationship (ER) diagram, a Diamond represents a Relationship (association) connecting two or more entity sets.",
    "optionExplanations": [
      "Terminology Mismatch: In database theory, 'Relation' denotes a relational table, whereas ER diagrams use 'Relationship' for diamonds.",
      "Correct: A Diamond symbol in an ER diagram depicts a Relationship associating participating entities.",
      "Shape Mismatch: Attributes are represented by Ovals/Ellipses in an ER diagram, not diamonds.",
      "Shape Mismatch: Entity Sets are represented by Rectangles in an ER diagram."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-comp-19",
    "subject": "Computer Awareness",
    "topic": "Cyber Security",
    "question": "What is a practice of changing the data before its entry into the computer system?",
    "options": [
      "Data Diddling",
      "Data Swindling",
      "Data Theft",
      "Data Hiding"
    ],
    "correctAnswer": 0,
    "explanation": "Data Diddling is a cybercrime involving unauthorized alteration or falsification of raw data just before or during entry into a computer system.",
    "optionExplanations": [
      "Correct: Data Diddling is the unauthorized tampering/modification of input data prior to or during computer entry.",
      "Distractor Term: 'Data Swindling' is a distractor term, not the standard cybercrime classification.",
      "Crime Mismatch: Data Theft is the unauthorized copying or exfiltration of confidential data already stored on a system.",
      "Concept Mismatch: Data Hiding (encapsulation/steganography) conceals internal object details or hidden messages rather than falsifying input."
    ]
  },
  {
    "id": "ossc-cgl-2022-20oct-s2-comp-20",
    "subject": "Computer Awareness",
    "topic": "Computer Architecture",
    "question": "Clock speed is the speed at which a microprocessor ________.",
    "options": [
      "interprets instructions",
      "writes instructions",
      "executes instructions",
      "reads instructions"
    ],
    "correctAnswer": 2,
    "explanation": "Clock speed (measured in MHz or GHz) indicates the number of clock cycles per second at which a CPU executes basic instruction cycles.",
    "optionExplanations": [
      "Partial Step: Instruction decoding/interpretation is only one sub-stage of the fetch-decode-execute cycle.",
      "Partial Step: Writing back results is only the final stage of instruction processing.",
      "Correct: Clock speed measures the rate (cycles per second) at which a microprocessor executes instructions.",
      "Partial Step: Fetching/reading instructions from memory is only the first step of the execution cycle."
    ]
  }
];
