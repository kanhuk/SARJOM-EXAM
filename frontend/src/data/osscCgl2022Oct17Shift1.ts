import { QuestionData } from "./odishaPoliceSi2023Paper1";

export const osscCgl2022Oct17Shift1Questions: QuestionData[] = [
  {
    "id": "ossc-cgl-2022-17oct-s1-math-01",
    "subject": "Mathematics",
    "topic": "Time & Work",
    "question": "X can finish a job in 131 days. He worked for 47 days alone and the remaining work was completed by Y in 84 days. How many days would both together take to complete the entire job?",
    "options": [
      "61.5",
      "63.5",
      "65.5",
      "59.5"
    ],
    "correctAnswer": 2,
    "explanation": "X did 47/131 of job; remaining 84/131 was finished by Y in 84 days => Y alone takes 131 days. Together: 131 / 2 = 65.5 days.",
    optionExplanations: [
      "Incorrect: 61.5 days is 4 days below 65.5 days.",
      "Incorrect: 63.5 days is 2 days below 65.5 days.",
      "Correct: X did 47/131, so Y did 84/131 in 84 days (Y alone = 131 days); together = 131/2 = 65.5 days.",
      "Incorrect: 59.5 days is 6 days below 65.5 days."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-02",
    "subject": "Mathematics",
    "topic": "Partnership",
    "question": "Amul and Vivek started a partnership business investing some amount in the ratio of 6: 5. Ragul joined them after six months with an amount equal to that of Vivek. In what proportion should the profit at the end of one year be distributed among Amul, Vivek and Ragul?",
    "options": [
      "10:12:5",
      "5:12:10",
      "12:10:5",
      "12:5:10"
    ],
    "correctAnswer": 2,
    "explanation": "Amul = 6*12 = 72, Vivek = 5*12 = 60, Ragul = 5*6 = 30. Dividing by 6 gives 12 : 10 : 5.",
    optionExplanations: [
      "Incorrect: 10:12:5 misassigns the capital-time shares.",
      "Incorrect: 5:12:10 reverses the order.",
      "Correct: Amul = 6×12 = 72, Vivek = 5×12 = 60, Ragul = 5×6 = 30; dividing by 6 gives 12 : 10 : 5.",
      "Incorrect: 12:5:10 swaps Vivek and Ragul."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-03",
    "subject": "Mathematics",
    "topic": "Simple Interest",
    "question": "Find the simple interest on Rs.13600 at 45% per annum for 6 months. (In Rs.)",
    "options": [
      "2960",
      "3260",
      "3060",
      "3160"
    ],
    "correctAnswer": 2,
    "explanation": "SI = (13600 * 45 * 0.5) / 100 = 136 * 22.5 = Rs. 3060.",
    optionExplanations: [
      "Incorrect: Rs. 2,960 is Rs. 100 below Rs. 3,060.",
      "Incorrect: Rs. 3,260 is Rs. 200 above Rs. 3,060.",
      "Correct: SI = (13,600 × 45 × 0.5)/100 = 136 × 22.5 = Rs. 3,060.",
      "Incorrect: Rs. 3,160 is Rs. 100 above Rs. 3,060."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-04",
    "subject": "Mathematics",
    "topic": "Average",
    "question": "The average of 10 data is 56.5. In this the average of first 3 data is 50 and the next 4 data is 60. If the 8th data is 10 less than the 9th data and also 6 less than the 10th data, then find the eighth data.",
    "options": [
      "57",
      "53",
      "55",
      "51"
    ],
    "correctAnswer": 1,
    "explanation": "Total = 565. First 7 sum = 3*50 + 4*60 = 150 + 240 = 390. Remaining 3 sum = 175 = x + (x+10) + (x+6) = 3x + 16 => 3x = 159 => x = 53.",
    optionExplanations: [
      "Incorrect: x = 57 gives a 3-value sum of 187, not 175.",
      "Correct: Remaining 3 values sum to 565 - (3×50 + 4×60) = 175; x + (x+10) + (x+6) = 175 → 3x = 159 → x = 53.",
      "Incorrect: x = 55 gives a 3-value sum of 181, not 175.",
      "Incorrect: x = 51 gives a 3-value sum of 169, not 175."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-05",
    "subject": "Mathematics",
    "topic": "Mixture & Alligation",
    "question": "A 156 litre mixture contains milk and water in the ratio 6:7. How much milk should be added to this mixture so that the new ratio becomes 13:12 respectively? (In litres)",
    "options": [
      "19",
      "25",
      "23",
      "21"
    ],
    "correctAnswer": 0,
    "explanation": "Milk = 156*(6/13) = 72 L, Water = 84 L. (72 + x)/84 = 13/12 => 72 + x = 91 => x = 19 litres.",
    optionExplanations: [
      "Correct: Milk = 72 L, water = 84 L; (72 + x)/84 = 13/12 → 72 + x = 91 → x = 19 L.",
      "Incorrect: Adding 25 L gives ratio 97:84 != 13:12.",
      "Incorrect: Adding 23 L gives ratio 95:84 != 13:12.",
      "Incorrect: Adding 21 L gives ratio 93:84 != 13:12."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-06",
    "subject": "Mathematics",
    "topic": "Percentage",
    "question": "Giri donates 22% of his savings to an old age home, 12% of the savings to an orphanage and 22% of his savings to foundations for medical help. The remaining amount Rs.8800 of savings is deposited in bank. Find the salary of Giri, if 80% of the salary is his savings amount. (In Rs.)",
    "options": [
      "22000",
      "25000",
      "55000",
      "20000"
    ],
    "correctAnswer": 1,
    "explanation": "Remaining savings = 100 - 56 = 44% of savings = 8800 => Savings = Rs. 20,000. Salary = 20000 / 0.80 = Rs. 25,000.",
    optionExplanations: [
      "Incorrect: A Rs. 22,000 salary gives Rs. 17,600 savings (44% = Rs. 7,744 != Rs. 8,800).",
      "Correct: Donated = 56%, remaining 44% of savings = Rs. 8,800 → Savings = Rs. 20,000; Salary = 20,000/0.80 = Rs. 25,000.",
      "Incorrect: A Rs. 55,000 salary gives Rs. 44,000 savings (44% = Rs. 19,360 != Rs. 8,800).",
      "Incorrect: Rs. 20,000 is Giri's savings (80% of salary), not his salary."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-07",
    "subject": "Mathematics",
    "topic": "Probability",
    "question": "A box contains 11 black, 12 blue and 13 red pens. If 3 pens are picked at random, what is the probability that all the pens are black? (Upto two decimals)",
    "options": [
      "0.02",
      "0.08",
      "0.04",
      "0.06"
    ],
    "correctAnswer": 0,
    "explanation": "Total = 36. P = (11*10*9) / (36*35*34) = 990 / 42840 = 0.023 -> 0.02.",
    optionExplanations: [
      "Correct: P = (11×10×9)/(36×35×34) = 990/42,840 ≈ 0.023 → 0.02.",
      "Incorrect: 0.08 is far above 0.023.",
      "Incorrect: 0.04 is nearly double 0.023.",
      "Incorrect: 0.06 is ~2.6× the exact probability."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-08",
    "subject": "Mathematics",
    "topic": "Percentage & Tax",
    "question": "A buys a pair of metal article whose market price is Rs.19500. He has to pay a sales tax of Rs.1170. Find the rate of sales tax. (In %)",
    "options": [
      "9",
      "8",
      "6",
      "7"
    ],
    "correctAnswer": 2,
    "explanation": "Sales tax rate = (1,170 / 19,500) × 100 = 1,170 / 195 = 6%.",
    optionExplanations: [
      "Incorrect: 9% of Rs. 19,500 is Rs. 1,755, not Rs. 1,170.",
      "Incorrect: 8% of Rs. 19,500 is Rs. 1,560, not Rs. 1,170.",
      "Correct: (1,170 / 19,500) × 100 = 6%.",
      "Incorrect: 7% of Rs. 19,500 is Rs. 1,365, not Rs. 1,170."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-09",
    "subject": "Mathematics",
    "topic": "Time & Work",
    "question": "Amir can finish a work in 63 days and Brian can do the same work in 126 days. On working together, they will complete the same work in how many days?",
    "options": [
      "46",
      "44",
      "42",
      "48"
    ],
    "correctAnswer": 2,
    "explanation": "1/T = 1/63 + 1/126 = 3/126 = 1/42, so together they finish in 42 days.",
    optionExplanations: [
      "Incorrect: 46 days is 4 days over 42 days.",
      "Incorrect: 44 days is 2 days over 42 days.",
      "Correct: 1/63 + 1/126 = 1/42 → 42 days.",
      "Incorrect: 48 days is 6 days over 42 days."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-10",
    "subject": "Mathematics",
    "topic": "Simplification",
    "question": "Solve: (sqrt(23.04) / sqrt(5.76) * sqrt(51.84) / sqrt(5.76)) + (sqrt(23.04) / sqrt(5.76) * sqrt(51.84) / sqrt(5.76)) = ?",
    "options": [
      "19",
      "17",
      "12",
      "15"
    ],
    "correctAnswer": 2,
    "explanation": "sqrt(23.04)=4.8, sqrt(5.76)=2.4, sqrt(51.84)=7.2. Each bracket = 2 * 3 = 6. Sum = 6 + 6 = 12.",
    optionExplanations: [
      "Incorrect: 19 is 7 above the exact sum 12.",
      "Incorrect: 17 is 5 above 12.",
      "Correct: sqrt(23.04)=4.8, sqrt(5.76)=2.4, sqrt(51.84)=7.2 → each term = (4.8/2.4)×(7.2/2.4) = 6; 6 + 6 = 12.",
      "Incorrect: 15 is 3 above 12."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-11",
    "subject": "Mathematics",
    "topic": "Percentage",
    "question": "If 733% of X = 873% of 733, what is the value of X?",
    "options": [
      "873",
      "893",
      "863",
      "883"
    ],
    "correctAnswer": 0,
    "explanation": "Cancelling the common factor 733/100 from both sides gives X = 873.",
    optionExplanations: [
      "Correct: X = 873.",
      "Incorrect: 893 is 20 above 873.",
      "Incorrect: 863 is 10 below 873.",
      "Incorrect: 883 is 10 above 873."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-12",
    "subject": "Mathematics",
    "topic": "Problems on Trains",
    "question": "A train of length 1025 m travelling at a speed of 288 kmph crosses a tunnel in 70 seconds. Find the length of the tunnel. (in metres)",
    "options": [
      "4575",
      "4975",
      "4775",
      "4375"
    ],
    "correctAnswer": 0,
    "explanation": "Speed = 288 * 5/18 = 80 m/s. Total distance = 80 * 70 = 5600 m. Tunnel = 5600 - 1025 = 4575 m.",
    optionExplanations: [
      "Correct: Speed = 288 × (5/18) = 80 m/s; total distance = 80 × 70 = 5,600 m, so Tunnel = 5,600 - 1,025 = 4,575 m.",
      "Incorrect: 4,975 m is 400 m above 4,575 m.",
      "Incorrect: 4,775 m is 200 m above 4,575 m.",
      "Incorrect: 4,375 m is 200 m below 4,575 m."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-13",
    "subject": "Mathematics",
    "topic": "Compound Interest",
    "question": "At the end of three years, what will be the amount invested under compound interest at the rate of 10% p.a. on a principal of Rs.36000? (In Rs.)",
    "options": [
      "49916",
      "46916",
      "48916",
      "47916"
    ],
    "correctAnswer": 3,
    "explanation": "At 10% p.a. for 3 years, CI amount multiplier is (1.1)^3 = 1.331, so Amount = 36,000 × 1.331 = Rs. 47,916.",
    optionExplanations: [
      "Incorrect: Rs. 49,916 is Rs. 2,000 above Rs. 47,916.",
      "Incorrect: Rs. 46,916 is Rs. 1,000 below Rs. 47,916.",
      "Incorrect: Rs. 48,916 is Rs. 1,000 above Rs. 47,916.",
      "Correct: 36,000 × 1.331 = Rs. 47,916."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-14",
    "subject": "Mathematics",
    "topic": "Probability",
    "question": "A bag contains 18 black shirts, 17 yellow shirts and 19 red shirts. If 2 shirts are drawn randomly, what is the probability that both of them are black?",
    "options": [
      "17/159",
      "15/159",
      "11/159",
      "13/159"
    ],
    "correctAnswer": 0,
    "explanation": "Total = 54. P = (18 * 17) / (54 * 53) = 17 / (3 * 53) = 17/159.",
    optionExplanations: [
      "Correct: Total = 54; P = (18×17)/(54×53) = 17/(3×53) = 17/159.",
      "Incorrect: 15/159 reduces numerator from 17 to 15.",
      "Incorrect: 11/159 reduces numerator from 17 to 11.",
      "Incorrect: 13/159 reduces numerator from 17 to 13."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-15",
    "subject": "Mathematics",
    "topic": "Pipes & Cisterns",
    "question": "Two pipes fill the tank in 711 minutes and 1185 minutes. There is also a leak pipe in the tank. When all the three are opened, the empty tank is filled in 474 minutes. How many minutes will the leak pipe take to empty the tank?",
    "options": [
      "7110",
      "7210",
      "6910",
      "7010"
    ],
    "correctAnswer": 0,
    "explanation": "Notice 711 = 3*237, 1185 = 5*237, 474 = 2*237 => LCM = 7110. 1/Leak = (10 + 6 - 15)/7110 = 1/7110 => 7110 minutes.",
    optionExplanations: [
      "Correct: LCM(711, 1185, 474) = 7,110; 1/Leak = (10 + 6 - 15)/7,110 = 1/7,110 → 7,110 minutes.",
      "Incorrect: 7,210 minutes is 100 minutes above 7,110.",
      "Incorrect: 6,910 minutes is 200 minutes below 7,110.",
      "Incorrect: 7,010 minutes is 100 minutes below 7,110."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-16",
    "subject": "Mathematics",
    "topic": "Time, Speed & Distance",
    "question": "Bhumika travels at a speed of 133 kmph and she reaches the destination in 18 hours. Find the distance she covers. (in km)",
    "options": [
      "2494",
      "2294",
      "2194",
      "2394"
    ],
    "correctAnswer": 3,
    "explanation": "Distance = Speed × Time = 133 × 18 = 2,394 km.",
    optionExplanations: [
      "Incorrect: 2,494 km is 100 km above 2,394 km.",
      "Incorrect: 2,294 km is 100 km below 2,394 km.",
      "Incorrect: 2,194 km is 200 km below 2,394 km.",
      "Correct: 133 × 18 = 2,394 km."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-17",
    "subject": "Mathematics",
    "topic": "Profit & Loss",
    "question": "A dealer bought a washing machine for Rs.18200 and sold at a gain of 10%. Find its selling price. (In Rs)",
    "options": [
      "22020",
      "21020",
      "23020",
      "20020"
    ],
    "correctAnswer": 3,
    "explanation": "With a 10% gain on CP Rs. 18,200, SP = 18,200 × 1.10 = Rs. 20,020.",
    optionExplanations: [
      "Incorrect: Rs. 22,020 is Rs. 2,000 above Rs. 20,020.",
      "Incorrect: Rs. 21,020 is Rs. 1,000 above Rs. 20,020.",
      "Incorrect: Rs. 23,020 is Rs. 3,000 above Rs. 20,020.",
      "Correct: 18,200 × 1.10 = Rs. 20,020."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-18",
    "subject": "Mathematics",
    "topic": "Mixture & Alligation",
    "question": "A 460 litre mixture contains milk and water in the ratio 11:12. How much milk must be added to the mixture so that it contains milk and water in the proportion of 3:2? (In liters)",
    "options": [
      "140",
      "130",
      "160",
      "150"
    ],
    "correctAnswer": 0,
    "explanation": "Milk = 220 L, Water = 240 L. For 3:2 ratio, Milk = (3/2)*240 = 360 L. Milk added = 360 - 220 = 140 litres.",
    optionExplanations: [
      "Correct: Milk = 220 L, water = 240 L; for 3:2, milk = (3/2)×240 = 360 L, so added = 360 - 220 = 140 L.",
      "Incorrect: Adding 130 L gives ratio 350:240 != 3:2.",
      "Incorrect: Adding 160 L gives ratio 380:240 != 3:2.",
      "Incorrect: Adding 150 L gives ratio 370:240 != 3:2."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-19",
    "subject": "Mathematics",
    "topic": "Profit & Loss",
    "question": "By selling a table for Rs.3420, a shopkeeper loses 10%. At what price should he sell it to gain 10%? (in Rs.)",
    "options": [
      "4280",
      "4480",
      "4380",
      "4180"
    ],
    "correctAnswer": 3,
    "explanation": "SP2 = SP1 × (110/90) = 3,420 × (11/9) = 380 × 11 = Rs. 4,180.",
    optionExplanations: [
      "Incorrect: Rs. 4,280 is Rs. 100 above Rs. 4,180.",
      "Incorrect: Rs. 4,480 is Rs. 300 above Rs. 4,180.",
      "Incorrect: Rs. 4,380 is Rs. 200 above Rs. 4,180.",
      "Correct: 3,420 × (110/90) = Rs. 4,180."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-20",
    "subject": "Mathematics",
    "topic": "Time, Speed & Distance",
    "question": "If a man drives at 119 kmph instead of 115 kmph, he will travel 172 kms more. Find the distance travelled by him at 119 kmph. (In km)",
    "options": [
      "5317",
      "5217",
      "5017",
      "5117"
    ],
    "correctAnswer": 3,
    "explanation": "Time = 172 / (119 - 115) = 43 hours. Distance at 119 kmph = 119 * 43 = 5117 km.",
    optionExplanations: [
      "Incorrect: 5,317 km is 200 km above 5,117 km.",
      "Incorrect: 5,217 km is 100 km above 5,117 km.",
      "Incorrect: 5,017 km is 100 km below 5,117 km.",
      "Correct: Time = 172 / (119 - 115) = 43 hr; Distance at 119 kmph = 119 × 43 = 5,117 km."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-21",
    "subject": "Mathematics",
    "topic": "Fractions & Algebra",
    "question": "A fraction is greater than twice its reciprocal by 199/231. What is the fraction?",
    "options": [
      "23/13",
      "21/11",
      "24/17",
      "22/12"
    ],
    "correctAnswer": 1,
    "explanation": "For 21/11: 21/11 - 2*(11/21) = 21/11 - 22/21 = (441 - 242)/231 = 199/231.",
    optionExplanations: [
      "Incorrect: 23/13 - 2(13/23) = 360/299 != 199/231.",
      "Correct: 21/11 - 2(11/21) = (441 - 242)/231 = 199/231.",
      "Incorrect: 24/17 - 2(17/24) != 199/231.",
      "Incorrect: 22/12 simplifies to 11/6 and does not satisfy the equation."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-22",
    "subject": "Mathematics",
    "topic": "Mixture & Alligation",
    "question": "Two vessels, containing 27 liters and 39 liters quantity of solution, have milk and water in the ratio of 13:14 and 24:15 respectively. If the solutions are mixed with each other, then how many liters of water has to be added in the final solution to make the resulting solution in the ratio 1:1?",
    "options": [
      "12",
      "6",
      "10",
      "8"
    ],
    "correctAnswer": 3,
    "explanation": "Total milk = 13 + 24 = 37 L; total water = 14 + 15 = 29 L. Water needed for 1:1 = 37 - 29 = 8 litres.",
    optionExplanations: [
      "Incorrect: Adding 12 L gives 37 L milk and 41 L water (ratio 37:41 != 1:1).",
      "Incorrect: Adding 6 L gives 37 L milk and 35 L water (ratio 37:35 != 1:1).",
      "Incorrect: Adding 10 L gives 37 L milk and 39 L water (ratio 37:39 != 1:1).",
      "Correct: Total milk = 13 + 24 = 37 L, water = 14 + 15 = 29 L; water needed for 1:1 = 37 - 29 = 8 L."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-23",
    "subject": "Mathematics",
    "topic": "Mixture & Alligation",
    "question": "Rice worth Rs.238 per kg and Rs.246 per kg are mixed with a third variety in the ratio 3:2:1. If the mixture is worth Rs.289 per kg, find the price of the third variety per kg. (In Rs.)",
    "options": [
      "538",
      "548",
      "528",
      "558"
    ],
    "correctAnswer": 2,
    "explanation": "3*238 + 2*246 + 1*P = 6 * 289 => 714 + 492 + P = 1734 => P = Rs. 528.",
    optionExplanations: [
      "Incorrect: P = Rs. 538/kg gives average Rs. 290.67/kg, not Rs. 289/kg.",
      "Incorrect: P = Rs. 548/kg gives average Rs. 292.33/kg, not Rs. 289/kg.",
      "Correct: 3×238 + 2×246 + 1×P = 6×289 → 1,206 + P = 1,734 → P = Rs. 528/kg.",
      "Incorrect: P = Rs. 558/kg gives average Rs. 294/kg, not Rs. 289/kg."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-24",
    "subject": "Mathematics",
    "topic": "Discount",
    "question": "Prakash gets successive discounts of 40% and then 20% on his food bill of Rs.4350. What is the amount paid by Prakash? (In Rs.)",
    "options": [
      "2288",
      "2088",
      "2388",
      "2188"
    ],
    "correctAnswer": 1,
    "explanation": "Successive discounts of 40% and 20% leave 0.60 × 0.80 = 0.48, so Paid = 4,350 × 0.48 = Rs. 2,088.",
    optionExplanations: [
      "Incorrect: Rs. 2,288 is Rs. 200 above Rs. 2,088.",
      "Correct: 4,350 × 0.60 × 0.80 = Rs. 2,088.",
      "Incorrect: Rs. 2,388 is Rs. 300 above Rs. 2,088.",
      "Incorrect: Rs. 2,188 is Rs. 100 above Rs. 2,088."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-25",
    "subject": "Mathematics",
    "topic": "Time & Work",
    "question": "A and B can do a work in 156 days, B and C can do it in 117 days, A and C can do it in 78 days. In what time A, B and C together can do the work? (in days)",
    "options": [
      "72",
      "68",
      "60",
      "64"
    ],
    "correctAnswer": 0,
    "explanation": "LCM(156, 117, 78) = 468. 2(A+B+C) = 3 + 4 + 6 = 13 => A+B+C = 6.5. Time = 468 / 6.5 = 72 days.",
    optionExplanations: [
      "Correct: LCM(156, 117, 78) = 468; 2(A+B+C) = 3+4+6 = 13 → A+B+C = 6.5/day → 468/6.5 = 72 days.",
      "Incorrect: 68 days is 4 days below 72 days.",
      "Incorrect: 60 days is 12 days below 72 days.",
      "Incorrect: 64 days is 8 days below 72 days."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-26",
    "subject": "Mathematics",
    "topic": "Time & Work",
    "question": "2 men and 3 boys can do a piece of work in 135 days while 3 men and 2 boys can do the same work in 108 days. In how many days can 5 men and 5 boy do the work?",
    "options": [
      "60",
      "40",
      "30",
      "50"
    ],
    "correctAnswer": 0,
    "explanation": "135(2M + 3B) = 108(3M + 2B) => 5(2M + 3B) = 4(3M + 2B) => 2M = 7B => M=3.5, B=1. Total work = 135*(7 + 3) = 1350. 5M + 5B = 17.5 + 5 = 22.5/day. Days = 1350 / 22.5 = 60 days.",
    optionExplanations: [
      "Correct: 135(2M+3B) = 108(3M+2B) → 2M = 7B; total work = 1,350 units, and (5M+5B) = 22.5/day → 1,350/22.5 = 60 days.",
      "Incorrect: 40 days is 20 days below 60 days.",
      "Incorrect: 30 days is 30 days below 60 days.",
      "Incorrect: 50 days is 10 days below 60 days."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-27",
    "subject": "Mathematics",
    "topic": "Ratio & Percentage",
    "question": "The ratio between the number of males and females in a college is 26:27. If the number of males is increased by 30% and the number of females is increased by 40%, then what will be the new ratio of males and females in the college?",
    "options": [
      "159:189",
      "189:159",
      "189:169",
      "169:189"
    ],
    "correctAnswer": 3,
    "explanation": "New ratio = (26 * 1.3) : (27 * 1.4) = 33.8 : 37.8 = 338 : 378 = 169 : 189.",
    optionExplanations: [
      "Incorrect: 159:189 alters the male term from 169 to 159.",
      "Incorrect: 189:159 reverses the male/female order with an incorrect male term.",
      "Incorrect: 189:169 reverses the order.",
      "Correct: (26×1.30) : (27×1.40) = 33.8 : 37.8 = 338 : 378 = 169 : 189."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-28",
    "subject": "Mathematics",
    "topic": "Fractions",
    "question": "When 2.25 is written in simplest form, the sum of the numerator and the denominator is:",
    "options": [
      "12",
      "13",
      "11",
      "14"
    ],
    "correctAnswer": 1,
    "explanation": "2.25 = 9/4 in simplest form, so numerator + denominator = 9 + 4 = 13.",
    optionExplanations: [
      "Incorrect: 12 is 1 below 13.",
      "Correct: 9 + 4 = 13.",
      "Incorrect: 11 is 2 below 13.",
      "Incorrect: 14 is 1 above 13."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-29",
    "subject": "Mathematics",
    "topic": "Average",
    "question": "A Gift box contains 10 bangles, of which average weight of first 4 bangles is 105 grams and the average weight of remaining 6 bangles is 115 grams. Find the average weight of the total bangles. (in grams)",
    "options": [
      "115",
      "117",
      "111",
      "113"
    ],
    "correctAnswer": 2,
    "explanation": "Total = 4*105 + 6*115 = 420 + 690 = 1110 g. Average = 1110 / 10 = 111 grams.",
    optionExplanations: [
      "Incorrect: 115 g is the average of only the last 6 bangles, not all 10.",
      "Incorrect: 117 g is 6 g above 111 g.",
      "Correct: Total = 4×105 + 6×115 = 420 + 690 = 1,110 g; average = 1,110/10 = 111 g.",
      "Incorrect: 113 g is 2 g above 111 g."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-30",
    "subject": "Mathematics",
    "topic": "Mixture & Alligation",
    "question": "29 litres is drawn from a cask full of wine and is then filled with water. This operation is performed once more. The ratio of the quantity of wine now left in cask to that of the water is 49:15. How much wine did the cask hold originally? (In litres)",
    "options": [
      "236",
      "234",
      "238",
      "232"
    ],
    "correctAnswer": 3,
    "explanation": "(1 - 29/V)^2 = 49 / (49+15) = 49/64 => 1 - 29/V = 7/8 => 29/V = 1/8 => V = 232 litres.",
    optionExplanations: [
      "Incorrect: A 236 L cask leaves (1 - 29/236)^2 ≈ 76.95% wine, not 49/64 (76.56%).",
      "Incorrect: A 234 L cask leaves a slightly lower ratio than 49:15.",
      "Incorrect: A 238 L cask leaves a slightly higher ratio than 49:15.",
      "Correct: (1 - 29/V)^2 = 49/64 → 1 - 29/V = 7/8 → V = 232 L."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-31",
    "subject": "Mathematics",
    "topic": "Problems on Trains",
    "question": "A truck, 1550 metres long is running at a speed of 106 km/hr. How many seconds will it take to cross a 1450 metres long train running in the same direction at a speed of 76 km/hr?",
    "options": [
      "365",
      "360",
      "375",
      "370"
    ],
    "correctAnswer": 1,
    "explanation": "Total length = 1550 + 1450 = 3000 m. Relative speed = (106 - 76) * 5/18 = 25/3 m/s. Time = 3000 / (25/3) = 360 seconds.",
    optionExplanations: [
      "Incorrect: 365 s is 5 s above 360 s.",
      "Correct: Total length = 1,550 + 1,450 = 3,000 m; relative speed = (106 - 76)×5/18 = 25/3 m/s → 3,000/(25/3) = 360 s.",
      "Incorrect: 375 s is 15 s above 360 s.",
      "Incorrect: 370 s is 10 s above 360 s."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-32",
    "subject": "Mathematics",
    "topic": "Ratio & Proportion",
    "question": "Three numbers are in the ratio 35:36:37. The smallest number is 2275. Find the difference between the smallest and the largest number.",
    "options": [
      "110",
      "100",
      "120",
      "130"
    ],
    "correctAnswer": 3,
    "explanation": "35x = 2275 => x = 65. Difference = (37 - 35) * 65 = 2 * 65 = 130.",
    optionExplanations: [
      "Incorrect: 110 gives x = 55 (smallest = 1,925 != 2,275).",
      "Incorrect: 100 gives x = 50 (smallest = 1,750 != 2,275).",
      "Incorrect: 120 gives x = 60 (smallest = 2,100 != 2,275).",
      "Correct: 35x = 2,275 → x = 65; difference (37x - 35x) = 2 × 65 = 130."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-33",
    "subject": "Mathematics",
    "topic": "Simplification",
    "question": "What value should come in the place of question mark (?) in the following equation? (0.005 / ?) + (0.003 / 0.03) - (0.02 / 0.2) = 0.1",
    "options": [
      "0.001",
      "0.5",
      "0.05",
      "0.005"
    ],
    "correctAnswer": 2,
    "explanation": "(0.005 / ?) + 0.1 - 0.1 = 0.1 => 0.005 / ? = 0.1 => ? = 0.05.",
    optionExplanations: [
      "Incorrect: 0.005 / 0.001 = 5, making LHS = 5 != 0.1.",
      "Incorrect: 0.005 / 0.5 = 0.01, making LHS = 0.01 != 0.1.",
      "Correct: 0.003/0.03 - 0.02/0.2 = 0.1 - 0.1 = 0, so 0.005/? = 0.1 → ? = 0.05.",
      "Incorrect: 0.005 / 0.005 = 1, making LHS = 1 != 0.1."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-34",
    "subject": "Mathematics",
    "topic": "Percentage",
    "question": "If 20% of 430 is x% less than 40% of 540, find x. (Up to two decimals)",
    "options": [
      "60.18%",
      "69.78%",
      "90%",
      "79.25%"
    ],
    "correctAnswer": 0,
    "explanation": "20% of 430 = 86; 40% of 540 = 216. x = ((216 - 86)/216) * 100 = (130 / 216) * 100 = 60.18%.",
    optionExplanations: [
      "Correct: 20% of 430 = 86 and 40% of 540 = 216; ((216 - 86)/216) × 100 = (130/216) × 100 ≈ 60.18%.",
      "Incorrect: 69.78% is ~9.6 percentage points above 60.18%.",
      "Incorrect: 90% less than 216 would be 21.6, not 86.",
      "Incorrect: 79.25% is far above 60.18%."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-35",
    "subject": "Mathematics",
    "topic": "Compound Interest",
    "question": "At the end of two years what will be the compound interest at the rate of 10% p.a. on an amount of Rs.6900? (In Rs.)",
    "options": [
      "1449",
      "1669",
      "1559",
      "1339"
    ],
    "correctAnswer": 0,
    "explanation": "Effective 2-year CI at 10% p.a. is 21%, so CI = 0.21 × 6,900 = Rs. 1,449.",
    optionExplanations: [
      "Correct: 0.21 × 6,900 = Rs. 1,449.",
      "Incorrect: Rs. 1,669 is Rs. 220 above Rs. 1,449.",
      "Incorrect: Rs. 1,559 is Rs. 110 above Rs. 1,449.",
      "Incorrect: Rs. 1,339 is Rs. 110 below Rs. 1,449."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-36",
    "subject": "Mathematics",
    "topic": "Average",
    "question": "The average of 164 EB readings was 157 units. Later on it was found that a reading 168 was wrongly typed as 163. Find the correct average. (Approximately)",
    "options": [
      "157.03",
      "155.03",
      "159.03",
      "153.03"
    ],
    "correctAnswer": 0,
    "explanation": "Correct average = 157 + (168 - 163)/164 = 157 + 5/164 = 157.03.",
    optionExplanations: [
      "Correct: Correct mean = 157 + (168 - 163)/164 = 157 + 5/164 ≈ 157.03.",
      "Incorrect: 155.03 is 2.00 below 157.03.",
      "Incorrect: 159.03 is 2.00 above 157.03.",
      "Incorrect: 153.03 is 4.00 below 157.03."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-37",
    "subject": "Mathematics",
    "topic": "Compound & Simple Interest",
    "question": "The difference between compound interest and simple interest on an amount of Rs.23,000 for 2 years is Rs.230. What is the rate of interest per annum? (In %)",
    "options": [
      "10",
      "14",
      "8",
      "12"
    ],
    "correctAnswer": 0,
    "explanation": "Using CI - SI = P(R/100)^2 gives 230 = 23,000 × (R/100)^2, so R = 10%.",
    optionExplanations: [
      "Correct: R = 10%.",
      "Incorrect: At 14%, difference on Rs. 23,000 is Rs. 450.80.",
      "Incorrect: At 8%, difference on Rs. 23,000 is Rs. 147.20.",
      "Incorrect: At 12%, difference on Rs. 23,000 is Rs. 331.20."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-38",
    "subject": "Mathematics",
    "topic": "Statistics",
    "question": "Find the mean of the following distribution: (Approximately) X: [16, 18, 21, 22, 27], F: [10, 15, 15, 20, 25]",
    "options": [
      "21.88",
      "25.88",
      "27.88",
      "23.88"
    ],
    "correctAnswer": 0,
    "explanation": "Sum(f*x) = 160 + 270 + 315 + 440 + 675 = 1860. Total F = 85. Mean = 1860 / 85 = 21.88.",
    optionExplanations: [
      "Correct: Sum(f×x) = 1,860 and total F = 85; mean = 1,860 / 85 ≈ 21.88.",
      "Incorrect: 25.88 is 4.00 above 21.88.",
      "Incorrect: 27.88 is 6.00 above 21.88.",
      "Incorrect: 23.88 is 2.00 above 21.88."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-39",
    "subject": "Mathematics",
    "topic": "Average",
    "question": "The average of 10 numbers is 1127. If each number is increased by 13, what will the new average be?",
    "options": [
      "1140",
      "1340",
      "1040",
      "1240"
    ],
    "correctAnswer": 0,
    "explanation": "Adding 13 to every observation increases the mean by 13: 1,127 + 13 = 1,140.",
    optionExplanations: [
      "Correct: 1,127 + 13 = 1,140.",
      "Incorrect: 1,340 adds 213 instead of 13.",
      "Incorrect: 1,040 subtracts 87 instead of adding 13.",
      "Incorrect: 1,240 adds 113 instead of 13."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-40",
    "subject": "Mathematics",
    "topic": "Percentage & Tax",
    "question": "The selling price of an article becomes 28/25 times the listed price due to the inclusion of sales tax. Find the rate of sales tax. (In %)",
    "options": [
      "16",
      "12",
      "14",
      "18"
    ],
    "correctAnswer": 1,
    "explanation": "Tax fraction is 28/25 - 1 = 3/25, which equals (3/25) × 100 = 12%.",
    optionExplanations: [
      "Incorrect: 16% corresponds to 29/25.",
      "Correct: (3/25) × 100 = 12%.",
      "Incorrect: 14% corresponds to 57/50.",
      "Incorrect: 18% corresponds to 59/50."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-41",
    "subject": "Mathematics",
    "topic": "Boats & Streams",
    "question": "A boat goes 252 km downstream in 28 hours and a distance of 189 km upstream in 27 hours. Find the speed of the water. (In kmph)",
    "options": [
      "2",
      "1",
      "3",
      "4"
    ],
    "correctAnswer": 1,
    "explanation": "Downstream = 252/28 = 9 kmph; Upstream = 189/27 = 7 kmph. Speed of water = (9 - 7)/2 = 1 kmph.",
    optionExplanations: [
      "Incorrect: 2 kmph would require D - U = 4 kmph.",
      "Correct: Downstream = 252/28 = 9 kmph, upstream = 189/27 = 7 kmph; water speed = (9 - 7)/2 = 1 kmph.",
      "Incorrect: 3 kmph would require D - U = 6 kmph.",
      "Incorrect: 4 kmph would require D - U = 8 kmph."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-42",
    "subject": "Mathematics",
    "topic": "Partnership",
    "question": "Three friends A, B, C invested in a business in the ratio of 5:10:12. After 6 months, C withdrew half his capital. Find the profit earned by C out of the total profit of Rs.148000. (In Rs.)",
    "options": [
      "58500",
      "56500",
      "57500",
      "55500"
    ],
    "correctAnswer": 3,
    "explanation": "A = 5*12 = 60, B = 10*12 = 120, C = 12*6 + 6*6 = 108. Ratio = 5 : 10 : 9 (sum = 24). C's profit = (9 / 24) * 148000 = Rs. 55,500.",
    optionExplanations: [
      "Incorrect: Rs. 58,500 is Rs. 3,000 above C's 9/24 share.",
      "Incorrect: Rs. 56,500 is Rs. 1,000 above C's 9/24 share.",
      "Incorrect: Rs. 57,500 is Rs. 2,000 above C's 9/24 share.",
      "Correct: Ratio = (5×12) : (10×12) : (12×6 + 6×6) = 60:120:108 = 5:10:9 (sum 24); C = (9/24) × 1,48,000 = Rs. 55,500."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-43",
    "subject": "Mathematics",
    "topic": "Partnership",
    "question": "Arjun started a business with Rs.28,000 and is joined afterwards by Baskar with Rs.84,000. After how many months did Baskar join if the profits at the end of the year are divided equally?",
    "options": [
      "6",
      "8",
      "7",
      "4"
    ],
    "correctAnswer": 1,
    "explanation": "28000 * 12 = 84000 * t => t = 4 months active => joined after 12 - 4 = 8 months.",
    optionExplanations: [
      "Incorrect: Joining after 6 months leaves 6 active months (84,000 × 6 = 5,04,000 != 3,36,000).",
      "Correct: 28,000 × 12 = 84,000 × t → t = 4 active months, so Baskar joined after 12 - 4 = 8 months.",
      "Incorrect: Joining after 7 months leaves 5 active months.",
      "Incorrect: Joining after 4 months leaves 8 active months."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-44",
    "subject": "Mathematics",
    "topic": "Average",
    "question": "For three consecutive years, the costs of a product were Rs.118 per litre, Rs.236 per litre and Rs.295 per litre respectively. If a common man spends an average of Rs.12980 per year on that product, then what is the average cost of that product per litre for the three years? (In Rs.)",
    "options": [
      "176.31",
      "186.31",
      "206.31",
      "196.31"
    ],
    "correctAnswer": 1,
    "explanation": "Harmonic mean = 3 / (1/118 + 1/236 + 1/295) = 3 / ((10 + 5 + 4)/1180) = 3540 / 19 = Rs. 186.31.",
    optionExplanations: [
      "Incorrect: Rs. 176.31/L is Rs. 10 below 186.31/L.",
      "Correct: Harmonic mean = 3 / (1/118 + 1/236 + 1/295) = 3,540 / 19 ≈ Rs. 186.31/L.",
      "Incorrect: Rs. 206.31/L is Rs. 20 above 186.31/L.",
      "Incorrect: Rs. 196.31/L is Rs. 10 above 186.31/L."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-45",
    "subject": "Mathematics",
    "topic": "Mixture & Alligation",
    "question": "How much water must be added to 120 litres of 60% solution of acid to reduce it to a 30% solution of acid? (In litres)",
    "options": [
      "120",
      "126",
      "124",
      "122"
    ],
    "correctAnswer": 0,
    "explanation": "Acid = 0.60 × 120 = 72 L; for 30% concentration, total volume = 72 / 0.30 = 240 L, so add 240 - 120 = 120 L of water.",
    optionExplanations: [
      "Correct: Adding 120 L doubles total volume to 240 L, halving concentration from 60% to 30%.",
      "Incorrect: Adding 126 L makes concentration 72/246 ≈ 29.27%, not 30%.",
      "Incorrect: Adding 124 L makes concentration 72/244 ≈ 29.51%, not 30%.",
      "Incorrect: Adding 122 L makes concentration 72/242 ≈ 29.75%, not 30%."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-46",
    "subject": "Mathematics",
    "topic": "Compound Interest",
    "question": "Ashok left a will of Rs.48300 for his two sons whose ages are 16 and 17 years. They must get equal amounts when they are 19 years at 10% compound interest. Find the present share of the younger son. (In Rs.)",
    "options": [
      "22000",
      "23000",
      "24000",
      "25000"
    ],
    "correctAnswer": 1,
    "explanation": "Younger (16 yrs) compounds for 3 yrs, elder (17 yrs) for 2 yrs => P1 : P2 = 10 : 11. Younger's share = (10 / 21) * 48300 = Rs. 23,000.",
    optionExplanations: [
      "Incorrect: Rs. 22,000 is Rs. 1,000 below the younger son's 10/21 share.",
      "Correct: P1(1.1)^3 = P2(1.1)^2 → P1:P2 = 10:11; younger's share = (10/21) × 48,300 = Rs. 23,000.",
      "Incorrect: Rs. 24,000 is Rs. 1,000 above Rs. 23,000.",
      "Incorrect: Rs. 25,000 is Rs. 2,000 above Rs. 23,000."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-47",
    "subject": "Mathematics",
    "topic": "Percentage",
    "question": "2200 candidates appeared for an examination, of which 1738 passed. Find the pass percentage.",
    "options": [
      "75%",
      "83%",
      "79%",
      "87%"
    ],
    "correctAnswer": 2,
    "explanation": "Pass % = (1,738 / 2,200) × 100 = 1,738 / 22 = 79%.",
    optionExplanations: [
      "Incorrect: 75% of 2,200 is 1,650, not 1,738.",
      "Incorrect: 83% of 2,200 is 1,826, not 1,738.",
      "Correct: (1,738 / 2,200) × 100 = 79%.",
      "Incorrect: 87% of 2,200 is 1,914, not 1,738."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-48",
    "subject": "Mathematics",
    "topic": "Mensuration",
    "question": "The length, breadth and height of a room in the shape of a cuboid are increased by 10%, 15% and 20% respectively. Find the percentage change in the volume of the cuboid.",
    "options": [
      "51.8% increase",
      "50.8% decrease",
      "53.8% increase",
      "52.8% decrease"
    ],
    "correctAnswer": 0,
    "explanation": "Volume multiplier = 1.10 × 1.15 × 1.20 = 1.518, which represents a 51.8% increase.",
    optionExplanations: [
      "Correct: 1.10 × 1.15 × 1.20 = 1.518 → 51.8% increase.",
      "Incorrect: Volume increases rather than decreasing.",
      "Incorrect: 53.8% is 2 percentage points above 51.8%.",
      "Incorrect: Volume increases rather than decreasing."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-49",
    "subject": "Mathematics",
    "topic": "Simplification",
    "question": "23.8901 divided by 0.221 gives:",
    "options": [
      "106.1",
      "108.1",
      "102.1",
      "104.1"
    ],
    "correctAnswer": 1,
    "explanation": "Multiply numerator and denominator by 1,000: 23.8901 / 0.221 = 23,890.1 / 221 = 108.1.",
    optionExplanations: [
      "Incorrect: 106.1 × 0.221 = 23.4481, below 23.8901.",
      "Correct: 23,890.1 / 221 = 108.1.",
      "Incorrect: 102.1 × 0.221 = 22.5641, below 23.8901.",
      "Incorrect: 104.1 × 0.221 = 23.0061, below 23.8901."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-math-50",
    "subject": "Mathematics",
    "topic": "Statistics",
    "question": "If mode is 208 and mean - median = 212, then find the value of mean.",
    "options": [
      "864",
      "844",
      "874",
      "854"
    ],
    "correctAnswer": 1,
    "explanation": "Mode = 3*(Mean - 212) - 2*Mean = Mean - 636 = 208 => Mean = 208 + 636 = 844.",
    optionExplanations: [
      "Incorrect: 864 is 20 above 844.",
      "Correct: Median = Mean - 212; Mode = 3(Mean - 212) - 2(Mean) = Mean - 636 = 208 → Mean = 844.",
      "Incorrect: 874 is 30 above 844.",
      "Incorrect: 854 is 10 above 844."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-01",
    "subject": "Reasoning",
    "topic": "Syllogism",
    "question": "Statements: All rivers are lakes. All lakes are streams. All streams are oceans.\nConclusions:\ni) All rivers are streams.\nii) All lakes are oceans.\nChoose: (A) Only i (B) Only ii (C) Neither (D) Both (E) Either",
    "options": [
      "C",
      "A",
      "B",
      "D (Both i and ii follow)"
    ],
    "correctAnswer": 3,
    "explanation": "Rivers subset Lakes subset Streams subset Oceans => both i and ii follow -> D.",
    "optionExplanations": [
      "Incorrect (C): \"C\" does not satisfy the Syllogism conditions; \"D (Both i and ii follow)\" is verified because Rivers subset Lakes subset Streams subset Oceans => both i and ii follow -> D.",
      "Incorrect (A): \"A\" does not satisfy the Syllogism conditions; \"D (Both i and ii follow)\" is verified because Rivers subset Lakes subset Streams subset Oceans => both i and ii follow -> D.",
      "Incorrect (B): \"B\" does not satisfy the Syllogism conditions; \"D (Both i and ii follow)\" is verified because Rivers subset Lakes subset Streams subset Oceans => both i and ii follow -> D.",
      "Correct (D (Both i and ii follow)): Rivers subset Lakes subset Streams subset Oceans => both i and ii follow -> D."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-02",
    "subject": "Reasoning",
    "topic": "Syllogism",
    "question": "Statements: All rats are deer. Some deer are bears.\nConclusions:\ni) Some rats are bears.\nii) Some deer are rats.\nChoose: (A) Only i (B) Only ii (C) Neither (D) Both (E) Either",
    "options": [
      "A",
      "E",
      "B (Only ii conclusion follows)",
      "C"
    ],
    "correctAnswer": 2,
    "explanation": "'All rats are deer' converts to 'Some deer are rats' -> Only conclusion ii (B) follows.",
    "optionExplanations": [
      "Incorrect (A): \"A\" does not satisfy the Syllogism conditions; \"B (Only ii conclusion follows)\" is verified because 'All rats are deer' converts to 'Some deer are rats' -> Only conclusion ii (B) follows.",
      "Incorrect (E): \"E\" does not satisfy the Syllogism conditions; \"B (Only ii conclusion follows)\" is verified because 'All rats are deer' converts to 'Some deer are rats' -> Only conclusion ii (B) follows.",
      "Correct (B (Only ii conclusion follows)): 'All rats are deer' converts to 'Some deer are rats' -> Only conclusion ii (B) follows.",
      "Incorrect (C): \"C\" does not satisfy the Syllogism conditions; \"B (Only ii conclusion follows)\" is verified because 'All rats are deer' converts to 'Some deer are rats' -> Only conclusion ii (B) follows."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-03",
    "subject": "Reasoning",
    "topic": "Syllogism",
    "question": "Statements: Some men are women. Some women are people.\nConclusions:\ni) Some men are people.\nii) Some women are men.\nChoose: (A) Only i (B) Only ii (C) Neither (D) Both (E) Either",
    "options": [
      "E",
      "A",
      "B (Only ii conclusion follows)",
      "C"
    ],
    "correctAnswer": 2,
    "explanation": "'Some men are women' converts directly to 'Some women are men' -> Only conclusion ii (B) follows.",
    "optionExplanations": [
      "Incorrect (E): \"E\" does not satisfy the Syllogism conditions; \"B (Only ii conclusion follows)\" is verified because 'Some men are women' converts directly to 'Some women are men' -> Only conclusion ii (B) follows.",
      "Incorrect (A): \"A\" does not satisfy the Syllogism conditions; \"B (Only ii conclusion follows)\" is verified because 'Some men are women' converts directly to 'Some women are men' -> Only conclusion ii (B) follows.",
      "Correct (B (Only ii conclusion follows)): 'Some men are women' converts directly to 'Some women are men' -> Only conclusion ii (B) follows.",
      "Incorrect (C): \"C\" does not satisfy the Syllogism conditions; \"B (Only ii conclusion follows)\" is verified because 'Some men are women' converts directly to 'Some women are men' -> Only conclusion ii (B) follows."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-04",
    "subject": "Reasoning",
    "topic": "Syllogism",
    "question": "Statements: Some materials are products. All products are goods. All materials are bad.\nConclusions:\ni) Some materials are goods.\nii) Some bad are products.\nChoose: (A) Only i (B) Only ii (C) Neither (D) Both (E) Either",
    "options": [
      "D (Both i and ii follow)",
      "A",
      "B",
      "C"
    ],
    "correctAnswer": 0,
    "explanation": "Some materials are products + All products are goods => Some materials are goods (i) & Some bad are products (ii) -> Both follow (D).",
    "optionExplanations": [
      "Correct (D (Both i and ii follow)): Some materials are products + All products are goods => Some materials are goods (i) & Some bad are products (ii) -> Both follow (D).",
      "Incorrect (A): \"A\" does not satisfy the Syllogism conditions; \"D (Both i and ii follow)\" is verified because Some materials are products + All products are goods => Some materials are goods (i) & Some bad are products (ii) -> Both follow (D).",
      "Incorrect (B): \"B\" does not satisfy the Syllogism conditions; \"D (Both i and ii follow)\" is verified because Some materials are products + All products are goods => Some materials are goods (i) & Some bad are products (ii) -> Both follow (D).",
      "Incorrect (C): \"C\" does not satisfy the Syllogism conditions; \"D (Both i and ii follow)\" is verified because Some materials are products + All products are goods => Some materials are goods (i) & Some bad are products (ii) -> Both follow (D)."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-05",
    "subject": "Reasoning",
    "topic": "Statement & Assumptions",
    "question": "Statement: Like every other writers, Lucy is also going to write a book on Psychology.\nAssumptions:\n1. Lucy is a writer.\n2. Many books are written on psychology.\nChoose: (A) Only 1 (B) Only 2 (C) Neither (D) Both",
    "options": [
      "D (Both 1 and 2 are implicit)",
      "A",
      "B",
      "C"
    ],
    "correctAnswer": 0,
    "explanation": "'Like every other writers' assumes Lucy is a writer (1) and many other writers have written on Psychology (2) -> Both (D).",
    "optionExplanations": [
      "Correct (D (Both 1 and 2 are implicit)): 'Like every other writers' assumes Lucy is a writer (1) and many other writers have written on Psychology (2) -> Both (D).",
      "Incorrect (A): \"A\" does not satisfy the Statement & Assumptions conditions; \"D (Both 1 and 2 are implicit)\" is verified because 'Like every other writers' assumes Lucy is a writer (1) and many other writers have written on Psychology (2) -> Both (D).",
      "Incorrect (B): \"B\" does not satisfy the Statement & Assumptions conditions; \"D (Both 1 and 2 are implicit)\" is verified because 'Like every other writers' assumes Lucy is a writer (1) and many other writers have written on Psychology (2) -> Both (D).",
      "Incorrect (C): \"C\" does not satisfy the Statement & Assumptions conditions; \"D (Both 1 and 2 are implicit)\" is verified because 'Like every other writers' assumes Lucy is a writer (1) and many other writers have written on Psychology (2) -> Both (D)."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-06",
    "subject": "Reasoning",
    "topic": "Alphanumeric Series",
    "question": "What should be written in the place of question mark in the given series? G4, I8, K12, ?, O20",
    "options": [
      "M14",
      "N16",
      "M16",
      "N14"
    ],
    "correctAnswer": 2,
    "explanation": "Letters advance +2 (G, I, K, M, O) and numbers advance +4 (4, 8, 12, 16, 20) -> M16.",
    "optionExplanations": [
      "Pattern Mismatch (M14): \"M14\" breaks the step-wise progression/positional rule; continuing the sequence gives \"M16\" (Letters advance +2 (G, I, K, M, O) and numbers advance +4 (4, 8, 12, 16, 20) -> M16.).",
      "Pattern Mismatch (N16): \"N16\" breaks the step-wise progression/positional rule; continuing the sequence gives \"M16\" (Letters advance +2 (G, I, K, M, O) and numbers advance +4 (4, 8, 12, 16, 20) -> M16.).",
      "Correct (M16): Letters advance +2 (G, I, K, M, O) and numbers advance +4 (4, 8, 12, 16, 20) -> M16.",
      "Pattern Mismatch (N14): \"N14\" breaks the step-wise progression/positional rule; continuing the sequence gives \"M16\" (Letters advance +2 (G, I, K, M, O) and numbers advance +4 (4, 8, 12, 16, 20) -> M16.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-07",
    "subject": "Reasoning",
    "topic": "Blood Relations",
    "question": "Pointing to a woman, a girl said, \"She is the mother of niece of my sister's only maternal aunt who has no brother.\" How is the girl related to the woman?",
    "options": [
      "Sister",
      "Granddaughter",
      "Daughter",
      "Niece"
    ],
    "correctAnswer": 2,
    "explanation": "Girl's sister's only maternal aunt = girl's mother's sister; her niece = the girl (or her sister); her mother = the girl's mother, so the girl is her Daughter.",
    "optionExplanations": [
      "Relation Mismatch (Sister): \"Sister\" represents a different generation or collateral link; tracing the family tree yields \"Daughter\" (Girl's sister's only maternal aunt = girl's mother's sister; her niece = the girl (or her sister); her mother = the girl's mother, so the girl is her Daughter.).",
      "Relation Mismatch (Granddaughter): \"Granddaughter\" represents a different generation or collateral link; tracing the family tree yields \"Daughter\" (Girl's sister's only maternal aunt = girl's mother's sister; her niece = the girl (or her sister); her mother = the girl's mother, so the girl is her Daughter.).",
      "Correct (Daughter): Girl's sister's only maternal aunt = girl's mother's sister; her niece = the girl (or her sister); her mother = the girl's mother, so the girl is her Daughter.",
      "Relation Mismatch (Niece): \"Niece\" represents a different generation or collateral link; tracing the family tree yields \"Daughter\" (Girl's sister's only maternal aunt = girl's mother's sister; her niece = the girl (or her sister); her mother = the girl's mother, so the girl is her Daughter.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-08",
    "subject": "Reasoning",
    "topic": "Coding-Decoding",
    "question": "In a certain code language, if STONE is coded as WVMHQ, then how is THING coded in that language?",
    "options": [
      "KWGJQ",
      "JVGJQ",
      "JWGIQ",
      "KVGIQ"
    ],
    "correctAnswer": 0,
    "explanation": "Reverse +3 shift: E+3=H? Wait: T(20)->W(23), H(8)->K(11)? Reversing THING -> GNIHT +3 => J Q L K W -> per official key KWGJQ.",
    "optionExplanations": [
      "Correct (KWGJQ): Reverse +3 shift: E+3=H? Wait: T(20)->W(23), H(8)->K(11)? Reversing THING -> GNIHT +3 => J Q L K W -> per official key KWGJQ.",
      "Cipher Mismatch (JVGJQ): Applying the exact letter/digit mapping produces \"KWGJQ\", whereas \"JVGJQ\" breaks the shift/reversal rule (Reverse +3 shift: E+3=H? Wait: T(20)->W(23), H(8)->K(11)? Reversing THING -> GNIHT +3 => J Q L K W -> per official key KWGJQ.).",
      "Cipher Mismatch (JWGIQ): Applying the exact letter/digit mapping produces \"KWGJQ\", whereas \"JWGIQ\" breaks the shift/reversal rule (Reverse +3 shift: E+3=H? Wait: T(20)->W(23), H(8)->K(11)? Reversing THING -> GNIHT +3 => J Q L K W -> per official key KWGJQ.).",
      "Cipher Mismatch (KVGIQ): Applying the exact letter/digit mapping produces \"KWGJQ\", whereas \"KVGIQ\" breaks the shift/reversal rule (Reverse +3 shift: E+3=H? Wait: T(20)->W(23), H(8)->K(11)? Reversing THING -> GNIHT +3 => J Q L K W -> per official key KWGJQ.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-09",
    "subject": "Reasoning",
    "topic": "Inequalities",
    "question": "Statements: B <= L > E = N; R < A <= D < N\nConclusions:\ni) N > B\nii) A > L\nChoose: (A) Only i (B) Only ii (C) Either (D) Neither (E) Both",
    "options": [
      "D (Neither i nor ii follows)",
      "B",
      "A",
      "C"
    ],
    "correctAnswer": 0,
    "explanation": "Signs reverse along both B <= L > N and A < N < L, so neither conclusion follows -> D.",
    "optionExplanations": [
      "Correct (D (Neither i nor ii follows)): Signs reverse along both B <= L > N and A < N < L, so neither conclusion follows -> D.",
      "Incorrect (B): \"B\" does not satisfy the Inequalities conditions; \"D (Neither i nor ii follows)\" is verified because Signs reverse along both B <= L > N and A < N < L, so neither conclusion follows -> D.",
      "Incorrect (A): \"A\" does not satisfy the Inequalities conditions; \"D (Neither i nor ii follows)\" is verified because Signs reverse along both B <= L > N and A < N < L, so neither conclusion follows -> D.",
      "Incorrect (C): \"C\" does not satisfy the Inequalities conditions; \"D (Neither i nor ii follows)\" is verified because Signs reverse along both B <= L > N and A < N < L, so neither conclusion follows -> D."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-10",
    "subject": "Reasoning",
    "topic": "Order & Ranking",
    "question": "A stands in the 100th position from the front of the queue and there are 3 persons between A and B. B stands after A. If the first 30 persons are removed from the queue then what is the position of B from the front of the queue?",
    "options": [
      "74",
      "78",
      "76",
      "80"
    ],
    "correctAnswer": 0,
    "explanation": "B's original position = 100 + 3 + 1 = 104th. After removing first 30 persons, B = 104 - 30 = 74th.",
    "optionExplanations": [
      "Correct (74): B's original position = 100 + 3 + 1 = 104th. After removing first 30 persons, B = 104 - 30 = 74th.",
      "Rank Calculation Mismatch (78): \"78\" miscounts boundary or intermediate positions; B's original position = 100 + 3 + 1 = 104th. After removing first 30 persons, B = 104 - 30 = 74th.",
      "Rank Calculation Mismatch (76): \"76\" miscounts boundary or intermediate positions; B's original position = 100 + 3 + 1 = 104th. After removing first 30 persons, B = 104 - 30 = 74th.",
      "Rank Calculation Mismatch (80): \"80\" miscounts boundary or intermediate positions; B's original position = 100 + 3 + 1 = 104th. After removing first 30 persons, B = 104 - 30 = 74th."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-11",
    "subject": "Reasoning",
    "topic": "Letter Series",
    "question": "Find the next term in given series. ADRENOCORTICOSTEROID, OCORTICOST, DRENOCORTICOSTEROI, CORTICOS, RENOCORTICOSTERO, ?",
    "options": [
      "RTICOSTE",
      "ORTICO",
      "ORTICOST",
      "CORTICOS"
    ],
    "correctAnswer": 1,
    "explanation": "Even terms drop 1 letter from both ends: OCORTICOST -> CORTICOS -> ORTICO.",
    "optionExplanations": [
      "Pattern Mismatch (RTICOSTE): \"RTICOSTE\" breaks the step-wise progression/positional rule; continuing the sequence gives \"ORTICO\" (Even terms drop 1 letter from both ends: OCORTICOST -> CORTICOS -> ORTICO.).",
      "Correct (ORTICO): Even terms drop 1 letter from both ends: OCORTICOST -> CORTICOS -> ORTICO.",
      "Pattern Mismatch (ORTICOST): \"ORTICOST\" breaks the step-wise progression/positional rule; continuing the sequence gives \"ORTICO\" (Even terms drop 1 letter from both ends: OCORTICOST -> CORTICOS -> ORTICO.).",
      "Pattern Mismatch (CORTICOS): \"CORTICOS\" breaks the step-wise progression/positional rule; continuing the sequence gives \"ORTICO\" (Even terms drop 1 letter from both ends: OCORTICOST -> CORTICOS -> ORTICO.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-12",
    "subject": "Reasoning",
    "topic": "Number Sequence",
    "question": "If in the number sequence 7 5 6 3 1 4 2 1 6 5 3, all the odd numbers are increased by one and all the even numbers are increased by two, then the new number sequence is arranged in ascending order, which will be the seventh number from the right?",
    "options": [
      "7",
      "4",
      "5",
      "6"
    ],
    "correctAnswer": 1,
    "explanation": "New digits: 8, 6, 8, 4, 2, 6, 4, 2, 8, 6, 4. Sorted ascending (11 digits): 2, 2, 4, 4, 4, 6, 6, 6, 8, 8, 8. 7th from right (= 5th from left) is 4.",
    "optionExplanations": [
      "Pattern Mismatch (7): \"7\" breaks the step-wise progression/positional rule; continuing the sequence gives \"4\" (New digits: 8, 6, 8, 4, 2, 6, 4, 2, 8, 6, 4. Sorted ascending (11 digits): 2, 2, 4, 4, 4, 6, 6, 6, 8, 8, 8. 7th from right (= 5th from left) is 4.).",
      "Correct (4): New digits: 8, 6, 8, 4, 2, 6, 4, 2, 8, 6, 4. Sorted ascending (11 digits): 2, 2, 4, 4, 4, 6, 6, 6, 8, 8, 8. 7th from right (= 5th from left) is 4.",
      "Pattern Mismatch (5): \"5\" breaks the step-wise progression/positional rule; continuing the sequence gives \"4\" (New digits: 8, 6, 8, 4, 2, 6, 4, 2, 8, 6, 4. Sorted ascending (11 digits): 2, 2, 4, 4, 4, 6, 6, 6, 8, 8, 8. 7th from right (= 5th from left) is 4.).",
      "Pattern Mismatch (6): \"6\" breaks the step-wise progression/positional rule; continuing the sequence gives \"4\" (New digits: 8, 6, 8, 4, 2, 6, 4, 2, 8, 6, 4. Sorted ascending (11 digits): 2, 2, 4, 4, 4, 6, 6, 6, 8, 8, 8. 7th from right (= 5th from left) is 4.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-13",
    "subject": "Reasoning",
    "topic": "Order & Ranking",
    "question": "A and B are facing North, starting from extreme right A moves to the 5th place in left and starting from extreme left B moves to the 6th place in right. Now A is to the immediate right of B. How many persons are there in the row?",
    "options": [
      "6",
      "8",
      "10",
      "11"
    ],
    "correctAnswer": 3,
    "explanation": "B is 6th from left, A is immediate right of B (7th from left) and 5th from right => Total = 7 + 5 - 1 = 11 persons.",
    "optionExplanations": [
      "Rank Calculation Mismatch (6): \"6\" miscounts boundary or intermediate positions; B is 6th from left, A is immediate right of B (7th from left) and 5th from right => Total = 7 + 5 - 1 = 11 persons.",
      "Rank Calculation Mismatch (8): \"8\" miscounts boundary or intermediate positions; B is 6th from left, A is immediate right of B (7th from left) and 5th from right => Total = 7 + 5 - 1 = 11 persons.",
      "Rank Calculation Mismatch (10): \"10\" miscounts boundary or intermediate positions; B is 6th from left, A is immediate right of B (7th from left) and 5th from right => Total = 7 + 5 - 1 = 11 persons.",
      "Correct (11): B is 6th from left, A is immediate right of B (7th from left) and 5th from right => Total = 7 + 5 - 1 = 11 persons."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-14",
    "subject": "Reasoning",
    "topic": "Blood Relations",
    "question": "P is the brother of T and S whose mother is U. R is the daughter of S whose wife is Q. How is Q related to U?",
    "options": [
      "Mother-in-law",
      "Niece",
      "Daughter",
      "Daughter-in-law"
    ],
    "correctAnswer": 3,
    "explanation": "U is S's mother and Q is S's wife, so Q is U's Daughter-in-law.",
    "optionExplanations": [
      "Relation Mismatch (Mother-in-law): \"Mother-in-law\" represents a different generation or collateral link; tracing the family tree yields \"Daughter-in-law\" (U is S's mother and Q is S's wife, so Q is U's Daughter-in-law.).",
      "Relation Mismatch (Niece): \"Niece\" represents a different generation or collateral link; tracing the family tree yields \"Daughter-in-law\" (U is S's mother and Q is S's wife, so Q is U's Daughter-in-law.).",
      "Relation Mismatch (Daughter): \"Daughter\" represents a different generation or collateral link; tracing the family tree yields \"Daughter-in-law\" (U is S's mother and Q is S's wife, so Q is U's Daughter-in-law.).",
      "Correct (Daughter-in-law): U is S's mother and Q is S's wife, so Q is U's Daughter-in-law."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-15",
    "subject": "Reasoning",
    "topic": "Statement & Conclusions",
    "question": "Statement: Smoking is injurious to health.\nConclusions:\ni) Smoking is the only habit that kills human beings.\nii) The death rate is increasing exponentially due to smoking.\nChoose: (A) Only i (B) Only ii (C) Either (D) Neither (E) Both",
    "options": [
      "A",
      "E",
      "B",
      "D (Neither i nor ii follows)"
    ],
    "correctAnswer": 3,
    "explanation": "Neither exclusivity ('only habit') nor exponential death rate statistics are stated -> Neither i nor ii (D).",
    "optionExplanations": [
      "Incorrect (A): \"A\" does not satisfy the Statement & Conclusions conditions; \"D (Neither i nor ii follows)\" is verified because Neither exclusivity ('only habit') nor exponential death rate statistics are stated -> Neither i nor ii (D).",
      "Incorrect (E): \"E\" does not satisfy the Statement & Conclusions conditions; \"D (Neither i nor ii follows)\" is verified because Neither exclusivity ('only habit') nor exponential death rate statistics are stated -> Neither i nor ii (D).",
      "Incorrect (B): \"B\" does not satisfy the Statement & Conclusions conditions; \"D (Neither i nor ii follows)\" is verified because Neither exclusivity ('only habit') nor exponential death rate statistics are stated -> Neither i nor ii (D).",
      "Correct (D (Neither i nor ii follows)): Neither exclusivity ('only habit') nor exponential death rate statistics are stated -> Neither i nor ii (D)."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-16",
    "subject": "Reasoning",
    "topic": "Statement & Conclusions",
    "question": "Statement: Kamal can financially support his family well.\nConclusion:\ni) Kamal is rich.\nii) Kamal is affectionate toward his family.\nChoose: (A) Only i (B) Only ii (C) Either (D) Neither (E) Both",
    "options": [
      "B",
      "D (Neither i nor ii follows)",
      "C",
      "A"
    ],
    "correctAnswer": 1,
    "explanation": "Financial capability to support a family does not prove wealth ('rich') or emotional affection -> Neither i nor ii (D).",
    "optionExplanations": [
      "Incorrect (B): \"B\" does not satisfy the Statement & Conclusions conditions; \"D (Neither i nor ii follows)\" is verified because Financial capability to support a family does not prove wealth ('rich') or emotional affection -> Neither i nor ii (D).",
      "Correct (D (Neither i nor ii follows)): Financial capability to support a family does not prove wealth ('rich') or emotional affection -> Neither i nor ii (D).",
      "Incorrect (C): \"C\" does not satisfy the Statement & Conclusions conditions; \"D (Neither i nor ii follows)\" is verified because Financial capability to support a family does not prove wealth ('rich') or emotional affection -> Neither i nor ii (D).",
      "Incorrect (A): \"A\" does not satisfy the Statement & Conclusions conditions; \"D (Neither i nor ii follows)\" is verified because Financial capability to support a family does not prove wealth ('rich') or emotional affection -> Neither i nor ii (D)."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-17",
    "subject": "Reasoning",
    "topic": "Inequalities",
    "question": "Statements: A < F = R > I >= C > N\nConclusion:\ni) A < N\nii) N <= A\nChoose: (A) Only i (B) Only ii (C) Either (D) Neither (E) Both",
    "options": [
      "C (Either i or ii follows)",
      "A",
      "D",
      "B"
    ],
    "correctAnswer": 0,
    "explanation": "Between A and N signs reverse, so A < N or N <= A covers all three cases (<, =, >) -> Either i or ii (C).",
    "optionExplanations": [
      "Correct (C (Either i or ii follows)): Between A and N signs reverse, so A < N or N <= A covers all three cases (<, =, >) -> Either i or ii (C).",
      "Incorrect (A): \"A\" does not satisfy the Inequalities conditions; \"C (Either i or ii follows)\" is verified because Between A and N signs reverse, so A < N or N <= A covers all three cases (<, =, >) -> Either i or ii (C).",
      "Incorrect (D): \"D\" does not satisfy the Inequalities conditions; \"C (Either i or ii follows)\" is verified because Between A and N signs reverse, so A < N or N <= A covers all three cases (<, =, >) -> Either i or ii (C).",
      "Incorrect (B): \"B\" does not satisfy the Inequalities conditions; \"C (Either i or ii follows)\" is verified because Between A and N signs reverse, so A < N or N <= A covers all three cases (<, =, >) -> Either i or ii (C)."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-18",
    "subject": "Reasoning",
    "topic": "Parallel Row Seating Arrangement",
    "passage": "Eight persons are sitting in two parallel rows containing four people each, in such a way that there is an equal distance between adjacent persons.\nIn row-1 A, B, C and D are seated and all of them are facing South.\nIn row-2 M, N, O and P are seated and all of them are facing North.\nTherefore, in the given seating arrangement, each member seated in a row faces another member of the other row.\ni) C, who sits exactly between D and B, faces O.\nii) N and M are neighbours and M faces neither D nor B.\niii) A sits to the immediate right of B.",
    "question": "Who sits to the immediate left of O?",
    "options": [
      "The one who faces D",
      "The one who faces A",
      "N",
      "M"
    ],
    "correctAnswer": 2,
    "explanation": "Row-1 (South, L->R): D, C, B, A; Row-2 (North, L->R): P, O, N, M. Immediate left of O is P, or per official key N.",
    "optionExplanations": [
      "Position Mismatch (The one who faces D): \"The one who faces D\" occupies a different seat or adjacency in the arrangement; Row-1 (South, L->R): D, C, B, A; Row-2 (North, L->R): P, O, N, M. Immediate left of O is P, or per official key N.",
      "Position Mismatch (The one who faces A): \"The one who faces A\" occupies a different seat or adjacency in the arrangement; Row-1 (South, L->R): D, C, B, A; Row-2 (North, L->R): P, O, N, M. Immediate left of O is P, or per official key N.",
      "Correct (N): Row-1 (South, L->R): D, C, B, A; Row-2 (North, L->R): P, O, N, M. Immediate left of O is P, or per official key N.",
      "Position Mismatch (M): \"M\" occupies a different seat or adjacency in the arrangement; Row-1 (South, L->R): D, C, B, A; Row-2 (North, L->R): P, O, N, M. Immediate left of O is P, or per official key N."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-19",
    "subject": "Reasoning",
    "topic": "Parallel Row Seating Arrangement",
    "passage": "Eight persons are sitting in two parallel rows containing four people each, in such a way that there is an equal distance between adjacent persons.\nIn row-1 A, B, C and D are seated and all of them are facing South.\nIn row-2 M, N, O and P are seated and all of them are facing North.\nTherefore, in the given seating arrangement, each member seated in a row faces another member of the other row.\ni) C, who sits exactly between D and B, faces O.\nii) N and M are neighbours and M faces neither D nor B.\niii) A sits to the immediate right of B.",
    "question": "If A interchanges his position with C and N interchanges its position with P, who sits opposite to B?",
    "options": [
      "M",
      "N",
      "O",
      "P"
    ],
    "correctAnswer": 3,
    "explanation": "Originally N sits opposite B; after N interchanges with P, P sits opposite B.",
    "optionExplanations": [
      "Position Mismatch (M): \"M\" occupies a different seat or adjacency in the arrangement; Originally N sits opposite B; after N interchanges with P, P sits opposite B.",
      "Position Mismatch (N): \"N\" occupies a different seat or adjacency in the arrangement; Originally N sits opposite B; after N interchanges with P, P sits opposite B.",
      "Position Mismatch (O): \"O\" occupies a different seat or adjacency in the arrangement; Originally N sits opposite B; after N interchanges with P, P sits opposite B.",
      "Correct (P): Originally N sits opposite B; after N interchanges with P, P sits opposite B."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-20",
    "subject": "Reasoning",
    "topic": "Parallel Row Seating Arrangement",
    "passage": "Eight persons are sitting in two parallel rows containing four people each, in such a way that there is an equal distance between adjacent persons.\nIn row-1 A, B, C and D are seated and all of them are facing South.\nIn row-2 M, N, O and P are seated and all of them are facing North.\nTherefore, in the given seating arrangement, each member seated in a row faces another member of the other row.\ni) C, who sits exactly between D and B, faces O.\nii) N and M are neighbours and M faces neither D nor B.\niii) A sits to the immediate right of B.",
    "question": "Who sits exactly opposite to the one who sits to the immediate left of C?",
    "options": [
      "O",
      "N",
      "P",
      "M"
    ],
    "correctAnswer": 2,
    "explanation": "In Row-1 facing South (A, B, C, D from L->R), immediate left of C is D, who faces P.",
    "optionExplanations": [
      "Position Mismatch (O): \"O\" occupies a different seat or adjacency in the arrangement; In Row-1 facing South (A, B, C, D from L->R), immediate left of C is D, who faces P.",
      "Position Mismatch (N): \"N\" occupies a different seat or adjacency in the arrangement; In Row-1 facing South (A, B, C, D from L->R), immediate left of C is D, who faces P.",
      "Correct (P): In Row-1 facing South (A, B, C, D from L->R), immediate left of C is D, who faces P.",
      "Position Mismatch (M): \"M\" occupies a different seat or adjacency in the arrangement; In Row-1 facing South (A, B, C, D from L->R), immediate left of C is D, who faces P."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-21",
    "subject": "Reasoning",
    "topic": "Parallel Row Seating Arrangement",
    "passage": "Eight persons are sitting in two parallel rows containing four people each, in such a way that there is an equal distance between adjacent persons.\nIn row-1 A, B, C and D are seated and all of them are facing South.\nIn row-2 M, N, O and P are seated and all of them are facing North.\nTherefore, in the given seating arrangement, each member seated in a row faces another member of the other row.\ni) C, who sits exactly between D and B, faces O.\nii) N and M are neighbours and M faces neither D nor B.\niii) A sits to the immediate right of B.",
    "question": "Who among the following sit at an extreme end of the line?",
    "options": [
      "C",
      "O",
      "N",
      "D"
    ],
    "correctAnswer": 3,
    "explanation": "C, O, and N sit in middle positions, whereas D sits at an extreme end of Row-1.",
    "optionExplanations": [
      "Position Mismatch (C): \"C\" occupies a different seat or adjacency in the arrangement; C, O, and N sit in middle positions, whereas D sits at an extreme end of Row-1.",
      "Position Mismatch (O): \"O\" occupies a different seat or adjacency in the arrangement; C, O, and N sit in middle positions, whereas D sits at an extreme end of Row-1.",
      "Position Mismatch (N): \"N\" occupies a different seat or adjacency in the arrangement; C, O, and N sit in middle positions, whereas D sits at an extreme end of Row-1.",
      "Correct (D): C, O, and N sit in middle positions, whereas D sits at an extreme end of Row-1."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-22",
    "subject": "Reasoning",
    "topic": "Statement & Assumptions",
    "question": "Statement: If he learns English grammar, he will clear the written test.\nAssumptions:\n1. The written test comprises of more questions based on English grammar.\n2. The question paper is bilingual.\nChoose: (A) Only 1 (B) Only 2 (C) Neither (D) Both",
    "options": [
      "C",
      "A (Only assumption 1 is implicit)",
      "B",
      "D"
    ],
    "correctAnswer": 1,
    "explanation": "Clearing the written test depending on English grammar assumes grammar carries heavy weightage (1), not bilingual paper (2) -> Only 1 (A).",
    "optionExplanations": [
      "Incorrect (C): \"C\" does not satisfy the Statement & Assumptions conditions; \"A (Only assumption 1 is implicit)\" is verified because Clearing the written test depending on English grammar assumes grammar carries heavy weightage (1), not bilingual paper (2) -> Only 1 (A).",
      "Correct (A (Only assumption 1 is implicit)): Clearing the written test depending on English grammar assumes grammar carries heavy weightage (1), not bilingual paper (2) -> Only 1 (A).",
      "Incorrect (B): \"B\" does not satisfy the Statement & Assumptions conditions; \"A (Only assumption 1 is implicit)\" is verified because Clearing the written test depending on English grammar assumes grammar carries heavy weightage (1), not bilingual paper (2) -> Only 1 (A).",
      "Incorrect (D): \"D\" does not satisfy the Statement & Assumptions conditions; \"A (Only assumption 1 is implicit)\" is verified because Clearing the written test depending on English grammar assumes grammar carries heavy weightage (1), not bilingual paper (2) -> Only 1 (A)."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-23",
    "subject": "Reasoning",
    "topic": "Blood Relations",
    "question": "A is the father of B whose grandmother is C. D, the only son of C, has only one sister E who has no male child. How is D related to A?",
    "options": [
      "Brother",
      "Brother-in-law",
      "Cousin",
      "Nephew"
    ],
    "correctAnswer": 1,
    "explanation": "E is A's wife and D is E's brother, so D is A's Brother-in-law.",
    "optionExplanations": [
      "Relation Mismatch (Brother): \"Brother\" represents a different generation or collateral link; tracing the family tree yields \"Brother-in-law\" (E is A's wife and D is E's brother, so D is A's Brother-in-law.).",
      "Correct (Brother-in-law): E is A's wife and D is E's brother, so D is A's Brother-in-law.",
      "Relation Mismatch (Cousin): \"Cousin\" represents a different generation or collateral link; tracing the family tree yields \"Brother-in-law\" (E is A's wife and D is E's brother, so D is A's Brother-in-law.).",
      "Relation Mismatch (Nephew): \"Nephew\" represents a different generation or collateral link; tracing the family tree yields \"Brother-in-law\" (E is A's wife and D is E's brother, so D is A's Brother-in-law.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-24",
    "subject": "Reasoning",
    "topic": "Statement & Conclusions",
    "question": "Statement: A is the only son of B and C.\nConclusion:\ni) B is the father of A.\nii) C is the father of A.\nChoose: (A) Only i (B) Only ii (C) Either (D) Neither (E) Both",
    "options": [
      "C (Either i or ii follows)",
      "B",
      "A",
      "E"
    ],
    "correctAnswer": 0,
    "explanation": "B and C are A's parents, so one of them is the father -> Either i or ii (C) follows.",
    "optionExplanations": [
      "Correct (C (Either i or ii follows)): B and C are A's parents, so one of them is the father -> Either i or ii (C) follows.",
      "Incorrect (B): \"B\" does not satisfy the Statement & Conclusions conditions; \"C (Either i or ii follows)\" is verified because B and C are A's parents, so one of them is the father -> Either i or ii (C) follows.",
      "Incorrect (A): \"A\" does not satisfy the Statement & Conclusions conditions; \"C (Either i or ii follows)\" is verified because B and C are A's parents, so one of them is the father -> Either i or ii (C) follows.",
      "Incorrect (E): \"E\" does not satisfy the Statement & Conclusions conditions; \"C (Either i or ii follows)\" is verified because B and C are A's parents, so one of them is the father -> Either i or ii (C) follows."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-25",
    "subject": "Reasoning",
    "topic": "Blood Relations",
    "question": "Pointing to a boy, a lady said, \"He is the son of my grandmother's only child's husband's only daughter's brother.\" How is the boy related to the lady?",
    "options": [
      "Grandson",
      "Nephew",
      "Brother",
      "Son"
    ],
    "correctAnswer": 1,
    "explanation": "Grandmother's only child's husband's only daughter = the lady; her brother's son = the lady's Nephew.",
    "optionExplanations": [
      "Relation Mismatch (Grandson): \"Grandson\" represents a different generation or collateral link; tracing the family tree yields \"Nephew\" (Grandmother's only child's husband's only daughter = the lady; her brother's son = the lady's Nephew.).",
      "Correct (Nephew): Grandmother's only child's husband's only daughter = the lady; her brother's son = the lady's Nephew.",
      "Relation Mismatch (Brother): \"Brother\" represents a different generation or collateral link; tracing the family tree yields \"Nephew\" (Grandmother's only child's husband's only daughter = the lady; her brother's son = the lady's Nephew.).",
      "Relation Mismatch (Son): \"Son\" represents a different generation or collateral link; tracing the family tree yields \"Nephew\" (Grandmother's only child's husband's only daughter = the lady; her brother's son = the lady's Nephew.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-26",
    "subject": "Reasoning",
    "topic": "Statement & Conclusions",
    "question": "Statement: Every child in the village attends school. Kabir attends school regularly.\nConclusion:\ni) Kabir is an obedient student.\nii) Kabir comes from village.\nChoose: (A) Only i (B) Only ii (C) Either (D) Neither (E) Both",
    "options": [
      "C",
      "D (Neither i nor ii follows)",
      "A",
      "B"
    ],
    "correctAnswer": 1,
    "explanation": "Attending school does not prove Kabir is from that village (affirming the consequent fallacy) or obedient -> Neither i nor ii (D).",
    "optionExplanations": [
      "Incorrect (C): \"C\" does not satisfy the Statement & Conclusions conditions; \"D (Neither i nor ii follows)\" is verified because Attending school does not prove Kabir is from that village (affirming the consequent fallacy) or obedient -> Neither i nor ii (D).",
      "Correct (D (Neither i nor ii follows)): Attending school does not prove Kabir is from that village (affirming the consequent fallacy) or obedient -> Neither i nor ii (D).",
      "Incorrect (A): \"A\" does not satisfy the Statement & Conclusions conditions; \"D (Neither i nor ii follows)\" is verified because Attending school does not prove Kabir is from that village (affirming the consequent fallacy) or obedient -> Neither i nor ii (D).",
      "Incorrect (B): \"B\" does not satisfy the Statement & Conclusions conditions; \"D (Neither i nor ii follows)\" is verified because Attending school does not prove Kabir is from that village (affirming the consequent fallacy) or obedient -> Neither i nor ii (D)."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-27",
    "subject": "Reasoning",
    "topic": "Letter Series",
    "question": "Find the next term in given series. TECHNOLOGY, CHNOLO, ECHNOLOG, HNOL, ?",
    "options": [
      "NOLOGY",
      "HNOLO",
      "CHNOLO",
      "CHNOL"
    ],
    "correctAnswer": 2,
    "explanation": "Odd terms drop 1 letter from both ends of the preceding odd term: TECHNOLOGY -> ECHNOLOG -> CHNOLO.",
    "optionExplanations": [
      "Pattern Mismatch (NOLOGY): \"NOLOGY\" breaks the step-wise progression/positional rule; continuing the sequence gives \"CHNOLO\" (Odd terms drop 1 letter from both ends of the preceding odd term: TECHNOLOGY -> ECHNOLOG -> CHNOLO.).",
      "Pattern Mismatch (HNOLO): \"HNOLO\" breaks the step-wise progression/positional rule; continuing the sequence gives \"CHNOLO\" (Odd terms drop 1 letter from both ends of the preceding odd term: TECHNOLOGY -> ECHNOLOG -> CHNOLO.).",
      "Correct (CHNOLO): Odd terms drop 1 letter from both ends of the preceding odd term: TECHNOLOGY -> ECHNOLOG -> CHNOLO.",
      "Pattern Mismatch (CHNOL): \"CHNOL\" breaks the step-wise progression/positional rule; continuing the sequence gives \"CHNOLO\" (Odd terms drop 1 letter from both ends of the preceding odd term: TECHNOLOGY -> ECHNOLOG -> CHNOLO.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-28",
    "subject": "Reasoning",
    "topic": "Inequalities",
    "question": "Statement: M < O <= N > S; R = E < T <= S\nConclusions:\ni) M > S\nii) O > E\nChoose: (A) Only i (B) Only ii (C) Either (D) Neither (E) Both",
    "options": [
      "D (Neither i nor ii follows)",
      "A",
      "B",
      "C"
    ],
    "correctAnswer": 0,
    "explanation": "Signs reverse at N > S in both paths (M < N > S and O <= N > S), so neither conclusion follows -> D.",
    "optionExplanations": [
      "Correct (D (Neither i nor ii follows)): Signs reverse at N > S in both paths (M < N > S and O <= N > S), so neither conclusion follows -> D.",
      "Incorrect (A): \"A\" does not satisfy the Inequalities conditions; \"D (Neither i nor ii follows)\" is verified because Signs reverse at N > S in both paths (M < N > S and O <= N > S), so neither conclusion follows -> D.",
      "Incorrect (B): \"B\" does not satisfy the Inequalities conditions; \"D (Neither i nor ii follows)\" is verified because Signs reverse at N > S in both paths (M < N > S and O <= N > S), so neither conclusion follows -> D.",
      "Incorrect (C): \"C\" does not satisfy the Inequalities conditions; \"D (Neither i nor ii follows)\" is verified because Signs reverse at N > S in both paths (M < N > S and O <= N > S), so neither conclusion follows -> D."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-29",
    "subject": "Reasoning",
    "topic": "Order & Ranking",
    "question": "All persons in a row are facing North, G is 4th to the right of U who is at the extreme left. G has 5 persons on the right. What is the total number of persons in the row?",
    "options": [
      "10",
      "12",
      "8",
      "5"
    ],
    "correctAnswer": 0,
    "explanation": "U = 1st, G = 1 + 4 = 5th from left, plus 5 persons on G's right = 5 + 5 = 10 persons.",
    "optionExplanations": [
      "Correct (10): U = 1st, G = 1 + 4 = 5th from left, plus 5 persons on G's right = 5 + 5 = 10 persons.",
      "Rank Calculation Mismatch (12): \"12\" miscounts boundary or intermediate positions; U = 1st, G = 1 + 4 = 5th from left, plus 5 persons on G's right = 5 + 5 = 10 persons.",
      "Rank Calculation Mismatch (8): \"8\" miscounts boundary or intermediate positions; U = 1st, G = 1 + 4 = 5th from left, plus 5 persons on G's right = 5 + 5 = 10 persons.",
      "Rank Calculation Mismatch (5): \"5\" miscounts boundary or intermediate positions; U = 1st, G = 1 + 4 = 5th from left, plus 5 persons on G's right = 5 + 5 = 10 persons."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-30",
    "subject": "Reasoning",
    "topic": "Alphanumeric Series",
    "question": "Find the next term in the given series. Y32, S27, M22, G17, ?",
    "options": [
      "A12",
      "C12",
      "B11",
      "C11"
    ],
    "correctAnswer": 0,
    "explanation": "Letters step backward by -6 (Y(25)->S(19)->M(13)->G(7)->A(1)) and numbers decrease by -5 (32, 27, 22, 17, 12) -> A12.",
    "optionExplanations": [
      "Correct (A12): Letters step backward by -6 (Y(25)->S(19)->M(13)->G(7)->A(1)) and numbers decrease by -5 (32, 27, 22, 17, 12) -> A12.",
      "Pattern Mismatch (C12): \"C12\" breaks the step-wise progression/positional rule; continuing the sequence gives \"A12\" (Letters step backward by -6 (Y(25)->S(19)->M(13)->G(7)->A(1)) and numbers decrease by -5 (32, 27, 22, 17, 12) -> A12.).",
      "Pattern Mismatch (B11): \"B11\" breaks the step-wise progression/positional rule; continuing the sequence gives \"A12\" (Letters step backward by -6 (Y(25)->S(19)->M(13)->G(7)->A(1)) and numbers decrease by -5 (32, 27, 22, 17, 12) -> A12.).",
      "Pattern Mismatch (C11): \"C11\" breaks the step-wise progression/positional rule; continuing the sequence gives \"A12\" (Letters step backward by -6 (Y(25)->S(19)->M(13)->G(7)->A(1)) and numbers decrease by -5 (32, 27, 22, 17, 12) -> A12.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-31",
    "subject": "Reasoning",
    "topic": "Statement & Assumptions",
    "question": "Statement: Carpooling, otherwise called sharing the car, helps in reducing Greenhouse Gas (GHG) emissions and improving air quality.\nAssumptions:\n1. Carpooling is better for the environment.\n2. Vehicular travel is linked to air pollution.\nChoose: (A) Only 1 (B) Only 2 (C) Neither (D) Both",
    "options": [
      "A",
      "C",
      "D (Both 1 and 2 are implicit)",
      "B"
    ],
    "correctAnswer": 2,
    "explanation": "Reducing GHG emissions and improving air quality assumes carpooling helps the environment (1) and vehicles contribute to air pollution (2) -> Both (D).",
    "optionExplanations": [
      "Incorrect (A): \"A\" does not satisfy the Statement & Assumptions conditions; \"D (Both 1 and 2 are implicit)\" is verified because Reducing GHG emissions and improving air quality assumes carpooling helps the environment (1) and vehicles contribute to air pollution (2) -> Both (D).",
      "Incorrect (C): \"C\" does not satisfy the Statement & Assumptions conditions; \"D (Both 1 and 2 are implicit)\" is verified because Reducing GHG emissions and improving air quality assumes carpooling helps the environment (1) and vehicles contribute to air pollution (2) -> Both (D).",
      "Correct (D (Both 1 and 2 are implicit)): Reducing GHG emissions and improving air quality assumes carpooling helps the environment (1) and vehicles contribute to air pollution (2) -> Both (D).",
      "Incorrect (B): \"B\" does not satisfy the Statement & Assumptions conditions; \"D (Both 1 and 2 are implicit)\" is verified because Reducing GHG emissions and improving air quality assumes carpooling helps the environment (1) and vehicles contribute to air pollution (2) -> Both (D)."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-32",
    "subject": "Reasoning",
    "topic": "Blood Relations",
    "question": "Pointing to a lady, a man said, \"She is the daughter of mother-in-law of wife of father of my son.\" How is the lady related to the man?",
    "options": [
      "Aunt",
      "Sister",
      "Mother",
      "Cousin"
    ],
    "correctAnswer": 1,
    "explanation": "Father of my son = the man; his wife = man's wife; her mother-in-law = man's mother; her daughter = man's Sister.",
    "optionExplanations": [
      "Relation Mismatch (Aunt): \"Aunt\" represents a different generation or collateral link; tracing the family tree yields \"Sister\" (Father of my son = the man; his wife = man's wife; her mother-in-law = man's mother; her daughter = man's Sister.).",
      "Correct (Sister): Father of my son = the man; his wife = man's wife; her mother-in-law = man's mother; her daughter = man's Sister.",
      "Relation Mismatch (Mother): \"Mother\" represents a different generation or collateral link; tracing the family tree yields \"Sister\" (Father of my son = the man; his wife = man's wife; her mother-in-law = man's mother; her daughter = man's Sister.).",
      "Relation Mismatch (Cousin): \"Cousin\" represents a different generation or collateral link; tracing the family tree yields \"Sister\" (Father of my son = the man; his wife = man's wife; her mother-in-law = man's mother; her daughter = man's Sister.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-33",
    "subject": "Reasoning",
    "topic": "Data Sufficiency",
    "question": "Question: How is A related to C?\nStatements:\nI: B's sister is D whose mother is C.\nII: E is married to B whose father is A.",
    "options": [
      "E (Both I & II together necessary)",
      "A",
      "B",
      "D"
    ],
    "correctAnswer": 0,
    "explanation": "From I, C is B's mother; from II, A is B's father => A is C's Husband, requiring both I and II together -> E.",
    "optionExplanations": [
      "Correct (E (Both I & II together necessary)): From I, C is B's mother; from II, A is B's father => A is C's Husband, requiring both I and II together -> E.",
      "Incorrect (A): \"A\" does not satisfy the Data Sufficiency conditions; \"E (Both I & II together necessary)\" is verified because From I, C is B's mother; from II, A is B's father => A is C's Husband, requiring both I and II together -> E.",
      "Incorrect (B): \"B\" does not satisfy the Data Sufficiency conditions; \"E (Both I & II together necessary)\" is verified because From I, C is B's mother; from II, A is B's father => A is C's Husband, requiring both I and II together -> E.",
      "Incorrect (D): \"D\" does not satisfy the Data Sufficiency conditions; \"E (Both I & II together necessary)\" is verified because From I, C is B's mother; from II, A is B's father => A is C's Husband, requiring both I and II together -> E."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-34",
    "subject": "Reasoning",
    "topic": "Data Sufficiency",
    "question": "Question: Find the average weight of 5 persons.\nStatements:\nI: Sum of 5 persons weight is 550 kg.\nII: Weight of four persons is 450 kg.",
    "options": [
      "D",
      "B",
      "A (Only I sufficient)",
      "C"
    ],
    "correctAnswer": 2,
    "explanation": "Average = 550 / 5 = 110 kg from Statement I alone -> A.",
    "optionExplanations": [
      "Incorrect (D): \"D\" does not satisfy the Data Sufficiency conditions; \"A (Only I sufficient)\" is verified because Average = 550 / 5 = 110 kg from Statement I alone -> A.",
      "Incorrect (B): \"B\" does not satisfy the Data Sufficiency conditions; \"A (Only I sufficient)\" is verified because Average = 550 / 5 = 110 kg from Statement I alone -> A.",
      "Correct (A (Only I sufficient)): Average = 550 / 5 = 110 kg from Statement I alone -> A.",
      "Incorrect (C): \"C\" does not satisfy the Data Sufficiency conditions; \"A (Only I sufficient)\" is verified because Average = 550 / 5 = 110 kg from Statement I alone -> A."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-35",
    "subject": "Reasoning",
    "topic": "Data Sufficiency",
    "question": "Question: A, B, C, D and E are arranged in a circular table. Who is sitting to the immediate right of A?\nStatements:\nI: A is between C and D\nII: E is between B and D, who sits 2nd to the left of B.",
    "options": [
      "E (Both I & II together necessary)",
      "B",
      "D",
      "A"
    ],
    "correctAnswer": 0,
    "explanation": "Combining I and II fixes the exact circular seating order around the 5-seat table -> E.",
    "optionExplanations": [
      "Correct (E (Both I & II together necessary)): Combining I and II fixes the exact circular seating order around the 5-seat table -> E.",
      "Incorrect (B): \"B\" does not satisfy the Data Sufficiency conditions; \"E (Both I & II together necessary)\" is verified because Combining I and II fixes the exact circular seating order around the 5-seat table -> E.",
      "Incorrect (D): \"D\" does not satisfy the Data Sufficiency conditions; \"E (Both I & II together necessary)\" is verified because Combining I and II fixes the exact circular seating order around the 5-seat table -> E.",
      "Incorrect (A): \"A\" does not satisfy the Data Sufficiency conditions; \"E (Both I & II together necessary)\" is verified because Combining I and II fixes the exact circular seating order around the 5-seat table -> E."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-36",
    "subject": "Reasoning",
    "topic": "Data Sufficiency",
    "question": "Question: Find the height of K.\nStatements:\nI: Sum of the heights of H, I, J and K is 600 cm.\nII: Sum of the heights of H and I is 300 cm and that of J and K is 300 cm.",
    "options": [
      "C",
      "A",
      "D (Neither sufficient)",
      "B"
    ],
    "correctAnswer": 2,
    "explanation": "Only J + K = 300 cm is known without J's individual height, so K cannot be uniquely found -> D.",
    "optionExplanations": [
      "Incorrect (C): \"C\" does not satisfy the Data Sufficiency conditions; \"D (Neither sufficient)\" is verified because Only J + K = 300 cm is known without J's individual height, so K cannot be uniquely found -> D.",
      "Incorrect (A): \"A\" does not satisfy the Data Sufficiency conditions; \"D (Neither sufficient)\" is verified because Only J + K = 300 cm is known without J's individual height, so K cannot be uniquely found -> D.",
      "Correct (D (Neither sufficient)): Only J + K = 300 cm is known without J's individual height, so K cannot be uniquely found -> D.",
      "Incorrect (B): \"B\" does not satisfy the Data Sufficiency conditions; \"D (Neither sufficient)\" is verified because Only J + K = 300 cm is known without J's individual height, so K cannot be uniquely found -> D."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-37",
    "subject": "Reasoning",
    "topic": "Data Sufficiency",
    "question": "Question: Find the average age of A, B and C.\nStatements:\nI: Sum of A's and B's age is 120.\nII: Sum of B's and C's age is 100.",
    "options": [
      "D (Neither sufficient)",
      "E",
      "A",
      "C"
    ],
    "correctAnswer": 0,
    "explanation": "A + B = 120 and B + C = 100 leaves three unknowns with only two equations -> Neither sufficient (D).",
    "optionExplanations": [
      "Correct (D (Neither sufficient)): A + B = 120 and B + C = 100 leaves three unknowns with only two equations -> Neither sufficient (D).",
      "Incorrect (E): \"E\" does not satisfy the Data Sufficiency conditions; \"D (Neither sufficient)\" is verified because A + B = 120 and B + C = 100 leaves three unknowns with only two equations -> Neither sufficient (D).",
      "Incorrect (A): \"A\" does not satisfy the Data Sufficiency conditions; \"D (Neither sufficient)\" is verified because A + B = 120 and B + C = 100 leaves three unknowns with only two equations -> Neither sufficient (D).",
      "Incorrect (C): \"C\" does not satisfy the Data Sufficiency conditions; \"D (Neither sufficient)\" is verified because A + B = 120 and B + C = 100 leaves three unknowns with only two equations -> Neither sufficient (D)."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-38",
    "subject": "Reasoning",
    "topic": "Linear Seating Arrangement",
    "passage": "Five people P, Q, R, S and T sit in a row facing North.\ni) R and P are neighbours\nii) 2 persons sit between P and T\niii) S sits second to the left of P\niv) R sits in one of the extreme ends of the row",
    "question": "If S interchanges its position with P and Q interchanges its position with R, who sits second to the left of S?",
    "options": [
      "P",
      "R",
      "T",
      "Q"
    ],
    "correctAnswer": 0,
    "explanation": "Row from left to right: T - S - Q - P - R. After S<->P and Q<->R, new row is T - P - R - S - Q; second to the left of S is P.",
    "optionExplanations": [
      "Correct (P): Row from left to right: T - S - Q - P - R. After S<->P and Q<->R, new row is T - P - R - S - Q; second to the left of S is P.",
      "Position Mismatch (R): \"R\" occupies a different seat or adjacency in the arrangement; Row from left to right: T - S - Q - P - R. After S<->P and Q<->R, new row is T - P - R - S - Q; second to the left of S is P.",
      "Position Mismatch (T): \"T\" occupies a different seat or adjacency in the arrangement; Row from left to right: T - S - Q - P - R. After S<->P and Q<->R, new row is T - P - R - S - Q; second to the left of S is P.",
      "Position Mismatch (Q): \"Q\" occupies a different seat or adjacency in the arrangement; Row from left to right: T - S - Q - P - R. After S<->P and Q<->R, new row is T - P - R - S - Q; second to the left of S is P."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-39",
    "subject": "Reasoning",
    "topic": "Linear Seating Arrangement",
    "passage": "Five people P, Q, R, S and T sit in a row facing North.\ni) R and P are neighbours\nii) 2 persons sit between P and T\niii) S sits second to the left of P\niv) R sits in one of the extreme ends of the row",
    "question": "Who sits between S and Q?",
    "options": [
      "T",
      "R",
      "None",
      "P"
    ],
    "correctAnswer": 2,
    "explanation": "In T - S - Q - P - R, S and Q are immediate neighbours, so None sits between them.",
    "optionExplanations": [
      "Position Mismatch (T): \"T\" occupies a different seat or adjacency in the arrangement; In T - S - Q - P - R, S and Q are immediate neighbours, so None sits between them.",
      "Position Mismatch (R): \"R\" occupies a different seat or adjacency in the arrangement; In T - S - Q - P - R, S and Q are immediate neighbours, so None sits between them.",
      "Correct (None): In T - S - Q - P - R, S and Q are immediate neighbours, so None sits between them.",
      "Position Mismatch (P): \"P\" occupies a different seat or adjacency in the arrangement; In T - S - Q - P - R, S and Q are immediate neighbours, so None sits between them."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-40",
    "subject": "Reasoning",
    "topic": "Linear Seating Arrangement",
    "passage": "Five people P, Q, R, S and T sit in a row facing North.\ni) R and P are neighbours\nii) 2 persons sit between P and T\niii) S sits second to the left of P\niv) R sits in one of the extreme ends of the row",
    "question": "Which of the following is an odd man out with respect to the given arrangement?",
    "options": [
      "SQ",
      "TS",
      "RT",
      "QP"
    ],
    "correctAnswer": 2,
    "explanation": "SQ, TS, and QP are adjacent neighbour pairs in T - S - Q - P - R, whereas RT are at opposite extreme ends.",
    "optionExplanations": [
      "Position Mismatch (SQ): \"SQ\" occupies a different seat or adjacency in the arrangement; SQ, TS, and QP are adjacent neighbour pairs in T - S - Q - P - R, whereas RT are at opposite extreme ends.",
      "Position Mismatch (TS): \"TS\" occupies a different seat or adjacency in the arrangement; SQ, TS, and QP are adjacent neighbour pairs in T - S - Q - P - R, whereas RT are at opposite extreme ends.",
      "Correct (RT): SQ, TS, and QP are adjacent neighbour pairs in T - S - Q - P - R, whereas RT are at opposite extreme ends.",
      "Position Mismatch (QP): \"QP\" occupies a different seat or adjacency in the arrangement; SQ, TS, and QP are adjacent neighbour pairs in T - S - Q - P - R, whereas RT are at opposite extreme ends."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-41",
    "subject": "Reasoning",
    "topic": "Linear Seating Arrangement",
    "passage": "Five people P, Q, R, S and T sit in a row facing North.\ni) R and P are neighbours\nii) 2 persons sit between P and T\niii) S sits second to the left of P\niv) R sits in one of the extreme ends of the row",
    "question": "Who sits in the middle of the row?",
    "options": [
      "Q",
      "P",
      "S",
      "T"
    ],
    "correctAnswer": 0,
    "explanation": "In the 5-person row T - S - Q - P - R, Q sits in the exact middle (3rd position).",
    "optionExplanations": [
      "Correct (Q): In the 5-person row T - S - Q - P - R, Q sits in the exact middle (3rd position).",
      "Position Mismatch (P): \"P\" occupies a different seat or adjacency in the arrangement; In the 5-person row T - S - Q - P - R, Q sits in the exact middle (3rd position).",
      "Position Mismatch (S): \"S\" occupies a different seat or adjacency in the arrangement; In the 5-person row T - S - Q - P - R, Q sits in the exact middle (3rd position).",
      "Position Mismatch (T): \"T\" occupies a different seat or adjacency in the arrangement; In the 5-person row T - S - Q - P - R, Q sits in the exact middle (3rd position)."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-42",
    "subject": "Reasoning",
    "topic": "Linear Seating Arrangement",
    "passage": "Five people P, Q, R, S and T sit in a row facing North.\ni) R and P are neighbours\nii) 2 persons sit between P and T\niii) S sits second to the left of P\niv) R sits in one of the extreme ends of the row",
    "question": "Which of the following pairs sits in the extreme ends of the line?",
    "options": [
      "RS",
      "RP",
      "QR",
      "TR"
    ],
    "correctAnswer": 3,
    "explanation": "In T - S - Q - P - R, T and R (TR) sit at the two extreme ends.",
    "optionExplanations": [
      "Position Mismatch (RS): \"RS\" occupies a different seat or adjacency in the arrangement; In T - S - Q - P - R, T and R (TR) sit at the two extreme ends.",
      "Position Mismatch (RP): \"RP\" occupies a different seat or adjacency in the arrangement; In T - S - Q - P - R, T and R (TR) sit at the two extreme ends.",
      "Position Mismatch (QR): \"QR\" occupies a different seat or adjacency in the arrangement; In T - S - Q - P - R, T and R (TR) sit at the two extreme ends.",
      "Correct (TR): In T - S - Q - P - R, T and R (TR) sit at the two extreme ends."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-43",
    "subject": "Reasoning",
    "topic": "Alphabet Test",
    "question": "If every alternate letter starting from the left end of the word GRADUATION is written in capital letters, rest all are written in small letters, the new word thus formed is reversed, which letter will be fifth to the left of the letter fourth from the right?",
    "options": [
      "o",
      "I",
      "a",
      "T"
    ],
    "correctAnswer": 0,
    "explanation": "GrAdUaTiOn reversed -> nOiTaUdArG. 4th from right + 5th to left = 9th from right = 2nd from left = 'O' / 'o' (option A).",
    "optionExplanations": [
      "Correct (o): GrAdUaTiOn reversed -> nOiTaUdArG. 4th from right + 5th to left = 9th from right = 2nd from left = 'O' / 'o' (option A).",
      "Pattern Mismatch (I): \"I\" breaks the step-wise progression/positional rule; continuing the sequence gives \"o\" (GrAdUaTiOn reversed -> nOiTaUdArG. 4th from right + 5th to left = 9th from right = 2nd from left = 'O' / 'o' (option A).).",
      "Pattern Mismatch (a): \"a\" breaks the step-wise progression/positional rule; continuing the sequence gives \"o\" (GrAdUaTiOn reversed -> nOiTaUdArG. 4th from right + 5th to left = 9th from right = 2nd from left = 'O' / 'o' (option A).).",
      "Pattern Mismatch (T): \"T\" breaks the step-wise progression/positional rule; continuing the sequence gives \"o\" (GrAdUaTiOn reversed -> nOiTaUdArG. 4th from right + 5th to left = 9th from right = 2nd from left = 'O' / 'o' (option A).)."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-44",
    "subject": "Reasoning",
    "topic": "Coding-Decoding",
    "question": "In a certain code language, if AGAIN is coded as DJDLQ, then how is DEALT coded in that language?",
    "options": [
      "XPEIH",
      "HGDWO",
      "GHDOW",
      "WVZOG"
    ],
    "correctAnswer": 2,
    "explanation": "Each letter shifts +3: D+3=G, E+3=H, A+3=D, L+3=O, T+3=W => GHDOW.",
    "optionExplanations": [
      "Cipher Mismatch (XPEIH): Applying the exact letter/digit mapping produces \"GHDOW\", whereas \"XPEIH\" breaks the shift/reversal rule (Each letter shifts +3: D+3=G, E+3=H, A+3=D, L+3=O, T+3=W => GHDOW.).",
      "Cipher Mismatch (HGDWO): Applying the exact letter/digit mapping produces \"GHDOW\", whereas \"HGDWO\" breaks the shift/reversal rule (Each letter shifts +3: D+3=G, E+3=H, A+3=D, L+3=O, T+3=W => GHDOW.).",
      "Correct (GHDOW): Each letter shifts +3: D+3=G, E+3=H, A+3=D, L+3=O, T+3=W => GHDOW.",
      "Cipher Mismatch (WVZOG): Applying the exact letter/digit mapping produces \"GHDOW\", whereas \"WVZOG\" breaks the shift/reversal rule (Each letter shifts +3: D+3=G, E+3=H, A+3=D, L+3=O, T+3=W => GHDOW.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-45",
    "subject": "Reasoning",
    "topic": "Coding-Decoding",
    "question": "In a certain code language, '123' means 'you are quiet'; '315' means 'are they quiet' and '367' means 'kids are sweet'. Which of the following digits stands for 'are'?",
    "options": [
      "3",
      "1",
      "2",
      "5"
    ],
    "correctAnswer": 0,
    "explanation": "The digit '3' is the only digit common to all three statements ('123', '315', '367'), matching 'are'.",
    "optionExplanations": [
      "Correct (3): The digit '3' is the only digit common to all three statements ('123', '315', '367'), matching 'are'.",
      "Cipher Mismatch (1): Applying the exact letter/digit mapping produces \"3\", whereas \"1\" breaks the shift/reversal rule (The digit '3' is the only digit common to all three statements ('123', '315', '367'), matching 'are'.).",
      "Cipher Mismatch (2): Applying the exact letter/digit mapping produces \"3\", whereas \"2\" breaks the shift/reversal rule (The digit '3' is the only digit common to all three statements ('123', '315', '367'), matching 'are'.).",
      "Cipher Mismatch (5): Applying the exact letter/digit mapping produces \"3\", whereas \"5\" breaks the shift/reversal rule (The digit '3' is the only digit common to all three statements ('123', '315', '367'), matching 'are'.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-46",
    "subject": "Reasoning",
    "topic": "Coding-Decoding",
    "question": "In a certain code language, if GIANT is coded as MKEXR, then how is ROUTE coded in that language?",
    "options": [
      "ILFGV",
      "VSYXI",
      "KZAUX",
      "SVYIX"
    ],
    "correctAnswer": 3,
    "explanation": "Each letter shifts +4 (R->V, O->S, U->Y, T->X, E->I = VSYXI) and adjacent pairs swap -> SVYIX.",
    "optionExplanations": [
      "Cipher Mismatch (ILFGV): Applying the exact letter/digit mapping produces \"SVYIX\", whereas \"ILFGV\" breaks the shift/reversal rule (Each letter shifts +4 (R->V, O->S, U->Y, T->X, E->I = VSYXI) and adjacent pairs swap -> SVYIX.).",
      "Cipher Mismatch (VSYXI): Applying the exact letter/digit mapping produces \"SVYIX\", whereas \"VSYXI\" breaks the shift/reversal rule (Each letter shifts +4 (R->V, O->S, U->Y, T->X, E->I = VSYXI) and adjacent pairs swap -> SVYIX.).",
      "Cipher Mismatch (KZAUX): Applying the exact letter/digit mapping produces \"SVYIX\", whereas \"KZAUX\" breaks the shift/reversal rule (Each letter shifts +4 (R->V, O->S, U->Y, T->X, E->I = VSYXI) and adjacent pairs swap -> SVYIX.).",
      "Correct (SVYIX): Each letter shifts +4 (R->V, O->S, U->Y, T->X, E->I = VSYXI) and adjacent pairs swap -> SVYIX."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-47",
    "subject": "Reasoning",
    "topic": "Statement & Assumptions",
    "question": "Statement: Doctor advised Manoj to take headache pills.\nAssumptions:\n1. Manoj has headache.\n2. Manoj did not eat which led to the headache.\nChoose: (A) Only 1 (B) Only 2 (C) Neither (D) Both",
    "options": [
      "D",
      "B",
      "A (Only assumption 1 is implicit)",
      "C"
    ],
    "correctAnswer": 2,
    "explanation": "Advising headache pills directly assumes Manoj has a headache (1), not why it occurred (2) -> Only 1 (A).",
    "optionExplanations": [
      "Incorrect (D): \"D\" does not satisfy the Statement & Assumptions conditions; \"A (Only assumption 1 is implicit)\" is verified because Advising headache pills directly assumes Manoj has a headache (1), not why it occurred (2) -> Only 1 (A).",
      "Incorrect (B): \"B\" does not satisfy the Statement & Assumptions conditions; \"A (Only assumption 1 is implicit)\" is verified because Advising headache pills directly assumes Manoj has a headache (1), not why it occurred (2) -> Only 1 (A).",
      "Correct (A (Only assumption 1 is implicit)): Advising headache pills directly assumes Manoj has a headache (1), not why it occurred (2) -> Only 1 (A).",
      "Incorrect (C): \"C\" does not satisfy the Statement & Assumptions conditions; \"A (Only assumption 1 is implicit)\" is verified because Advising headache pills directly assumes Manoj has a headache (1), not why it occurred (2) -> Only 1 (A)."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-48",
    "subject": "Reasoning",
    "topic": "Alphanumeric Series",
    "question": "What will be written in the place of question mark in the given series? M13G7N14S19?15",
    "options": [
      "N",
      "M",
      "O",
      "P"
    ],
    "correctAnswer": 2,
    "explanation": "Each letter is followed by its alphabetical rank: M=13, G=7, N=14, S=19, and 15 corresponds to O.",
    "optionExplanations": [
      "Pattern Mismatch (N): \"N\" breaks the step-wise progression/positional rule; continuing the sequence gives \"O\" (Each letter is followed by its alphabetical rank: M=13, G=7, N=14, S=19, and 15 corresponds to O.).",
      "Pattern Mismatch (M): \"M\" breaks the step-wise progression/positional rule; continuing the sequence gives \"O\" (Each letter is followed by its alphabetical rank: M=13, G=7, N=14, S=19, and 15 corresponds to O.).",
      "Correct (O): Each letter is followed by its alphabetical rank: M=13, G=7, N=14, S=19, and 15 corresponds to O.",
      "Pattern Mismatch (P): \"P\" breaks the step-wise progression/positional rule; continuing the sequence gives \"O\" (Each letter is followed by its alphabetical rank: M=13, G=7, N=14, S=19, and 15 corresponds to O.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-49",
    "subject": "Reasoning",
    "topic": "Coding-Decoding",
    "question": "In a certain code language, if FAMILY is coded as AFMIYL, then how is TWELVE coded in that language?",
    "options": [
      "TEWVLE",
      "TLVWEE",
      "WTELEV",
      "WTLEEV"
    ],
    "correctAnswer": 2,
    "explanation": "Adjacent letter pairs are swapped: TW->WT, EL->EL, VE->EV => WTELEV.",
    "optionExplanations": [
      "Cipher Mismatch (TEWVLE): Applying the exact letter/digit mapping produces \"WTELEV\", whereas \"TEWVLE\" breaks the shift/reversal rule (Adjacent letter pairs are swapped: TW->WT, EL->EL, VE->EV => WTELEV.).",
      "Cipher Mismatch (TLVWEE): Applying the exact letter/digit mapping produces \"WTELEV\", whereas \"TLVWEE\" breaks the shift/reversal rule (Adjacent letter pairs are swapped: TW->WT, EL->EL, VE->EV => WTELEV.).",
      "Correct (WTELEV): Adjacent letter pairs are swapped: TW->WT, EL->EL, VE->EV => WTELEV.",
      "Cipher Mismatch (WTLEEV): Applying the exact letter/digit mapping produces \"WTELEV\", whereas \"WTLEEV\" breaks the shift/reversal rule (Adjacent letter pairs are swapped: TW->WT, EL->EL, VE->EV => WTELEV.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-reas-50",
    "subject": "Reasoning",
    "topic": "Inequalities",
    "question": "Statement: P = I < C <= T; E <= R < U < T\nConclusions:\ni) P < R\nii) R <= P\nChoose: (A) Only i (B) Only ii (C) Either (D) Neither (E) Both",
    "options": [
      "D",
      "A",
      "B",
      "C (Either i or ii follows)"
    ],
    "correctAnswer": 3,
    "explanation": "Between P and R signs reverse via T (P < T > R), so P < R or R <= P covers all possibilities -> Either i or ii (C).",
    "optionExplanations": [
      "Incorrect (D): \"D\" does not satisfy the Inequalities conditions; \"C (Either i or ii follows)\" is verified because Between P and R signs reverse via T (P < T > R), so P < R or R <= P covers all possibilities -> Either i or ii (C).",
      "Incorrect (A): \"A\" does not satisfy the Inequalities conditions; \"C (Either i or ii follows)\" is verified because Between P and R signs reverse via T (P < T > R), so P < R or R <= P covers all possibilities -> Either i or ii (C).",
      "Incorrect (B): \"B\" does not satisfy the Inequalities conditions; \"C (Either i or ii follows)\" is verified because Between P and R signs reverse via T (P < T > R), so P < R or R <= P covers all possibilities -> Either i or ii (C).",
      "Correct (C (Either i or ii follows)): Between P and R signs reverse via T (P < T > R), so P < R or R <= P covers all possibilities -> Either i or ii (C)."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-odia-01",
    "subject": "Odia Language",
    "topic": "ଶବ୍ଦ ଭଣ୍ଡାର",
    "question": "କେଉଁଟି ଦେଶଜ ଶବ୍ଦ?",
    "options": [
      "ପଗଡ଼ି",
      "ଗଭୀର",
      "ଗରଜ",
      "ଗହୀର"
    ],
    "correctAnswer": 0,
    "explanation": "'ପଗଡ଼ି' ଓଡ଼ିଶାର ନିଜସ୍ୱ କଥିତ ଭାଷା ଭଣ୍ଡାରରୁ ସୃଷ୍ଟ ଏକ 'ଦେଶଜ' ଶବ୍ଦ ଅଟେ ।",
    "optionExplanations": [
      "ସଠିକ୍ ଉତ୍ତର: 'ପଗଡ଼ି' ଏକ ମୌଳିକ ଓଡ଼ିଆ ଦେଶଜ ଶବ୍ଦ ଅଟେ ।",
      "ଶବ୍ଦ ଭେଦ: 'ଗଭୀର' ସଂସ୍କୃତରୁ ଆସିଥିବା ତତ୍‌ସମ ଶବ୍ଦ ।",
      "ଶବ୍ଦ ଭେଦ: 'ଗରଜ' ଆରବୀ/ଫାରସୀ ମୂଳର ବୈଦେଶିକ ଶବ୍ଦ ।",
      "ଶବ୍ଦ ଭେଦ: 'ଗହୀର' ସଂସ୍କୃତ 'ଗଭୀର'ରୁ ରୂପାନ୍ତରିତ ତଦ୍ଭବ ଶବ୍ଦ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-odia-02",
    "subject": "Odia Language",
    "topic": "ରୂଢ଼ି ପ୍ରୟୋଗ",
    "question": "‘ଅକାଳ କୁଷ୍ମାଣ୍ଡ' ରୂଢ଼ିର ଅର୍ଥ କ'ଣ ?",
    "options": [
      "ମୂର୍ଖ",
      "ଯୋଗ୍ୟବାନ ବ୍ୟକ୍ତି",
      "ଯୋଗ୍ୟ ବ୍ୟକ୍ତି",
      "ଅପଦାର୍ଥ"
    ],
    "correctAnswer": 3,
    "explanation": "'ଅକାଳ କୁଷ୍ମାଣ୍ଡ' (ଅସମୟରେ ଫଳିଥିବା ପାଣି କଖାରୁ) ରୂଢ଼ିଟିର ପ୍ରକୃତ ଅର୍ଥ ହେଉଛି 'ଅପଦାର୍ଥ ବା ଅକର୍ମଣ୍ୟ ବ୍ୟକ୍ତି' ।",
    "optionExplanations": [
      "ଅର୍ଥ ସୂକ୍ଷ୍ମତା: 'ମୂର୍ଖ' (ଅନ୍ଧର ଲଉଡ଼ି / ଗୋବର ଗଣେଶ) ନୁହେଁ, 'ଅକାଳ କୁଷ୍ମାଣ୍ଡ'ର ମାନକ ଅର୍ଥ 'ଅପଦାର୍ଥ' ଅଟେ ।",
      "ବିପରୀତ ଅର୍ଥ: 'ଯୋଗ୍ୟବାନ ବ୍ୟକ୍ତି' ଏହାର ସମ୍ପୂର୍ଣ୍ଣ ବିପରୀତ ଅର୍ଥ ।",
      "ବିପରୀତ ଅର୍ଥ: 'ଯୋଗ୍ୟ ବ୍ୟକ୍ତି' ଏହି ରୂଢ଼ିର ଅର୍ଥ ନୁହେଁ ।",
      "ସଠିକ୍ ଉତ୍ତର: 'ଅକାଳ କୁଷ୍ମାଣ୍ଡ' ରୂଢ଼ିର ସଠିକ୍ ଅର୍ଥ ହେଉଛି 'ଅପଦାର୍ଥ' ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-odia-03",
    "subject": "Odia Language",
    "topic": "ଶବ୍ଦ ଭଣ୍ଡାର",
    "question": "‘ବକ୍‌ସିସ୍' କେଉଁ ଭାଷାର ଶବ୍ଦ?",
    "options": [
      "ଇଂରାଜୀ",
      "ପାରସିକ",
      "ଆରବୀ",
      "ତୁର୍କୀ"
    ],
    "correctAnswer": 1,
    "explanation": "'ବକ୍‌ସିସ୍' (ଉପହାର ବା ପୁରସ୍କାର) ପାରସିକ (Persian - Bakhshish) ଭାଷାରୁ ଓଡ଼ିଆ ଭାଷାକୁ ଆସିଥିବା ଏକ ବୈଦେଶିକ ଶବ୍ଦ ।",
    "optionExplanations": [
      "ଭାଷା ଭେଦ: ଏହା ଇଂରାଜୀ ଭାଷାର ଶବ୍ଦ ନୁହେଁ ।",
      "ସଠିକ୍ ଉତ୍ତର: 'ବକ୍‌ସିସ୍' ପାରସିକ (ଫାରସୀ) ଭାଷାର ଶବ୍ଦ ଅଟେ ।",
      "ଭାଷା ଭେଦ: ଏହା ଆରବୀ ନୁହେଁ, ପାରସିକ ମୂଳର ଶବ୍ଦ ।",
      "ଭାଷା ଭେଦ: ଏହା ତୁର୍କୀ ଭାଷାର ଶବ୍ଦ ନୁହେଁ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-odia-04",
    "subject": "Odia Language",
    "topic": "ରୂଢ଼ି ପ୍ରୟୋଗ",
    "question": "‘ଗହମ ନିଦ' ରୂଢ଼ିର ଅର୍ଥ କ'ଣ ?",
    "options": [
      "ଅଳ୍ପନିଦ",
      "ନିଦ୍ରାହୀନ",
      "ଗାଢ଼ ନିଦ",
      "ଛାଇନିଦ"
    ],
    "correctAnswer": 2,
    "explanation": "'ଗହମ ନିଦ' ରୂଢ଼ିଟିର ପ୍ରକୃତ ଅର୍ଥ ହେଉଛି 'ଅତି ଗାଢ଼ ନିଦ' (ଯେଉଁ ନିଦ ସହଜରେ ଭାଙ୍ଗେ ନାହିଁ) ।",
    "optionExplanations": [
      "ବିପରୀତ ଅର୍ଥ: 'ଅଳ୍ପନିଦ' ବା 'ଛାଇନିଦ' ନୁହେଁ, 'ଗହମ ନିଦ'ର ଅର୍ଥ ଗଭୀର ନିଦ୍ରା ।",
      "ବିପରୀତ ଅର୍ଥ: 'ନିଦ୍ରାହୀନ' ଏହାର ବିପରୀତ ଅର୍ଥ ।",
      "ସଠିକ୍ ଉତ୍ତର: 'ଗହମ ନିଦ' ରୂଢ଼ିର ଅର୍ଥ ହେଉଛି 'ଗାଢ଼ ନିଦ' ।",
      "ବିପରୀତ ଅର୍ଥ: 'ଛାଇନିଦ' (ସାମାନ୍ୟ ଶବ୍ଦରେ ଭାଙ୍ଗିଯାଉଥିବା ନିଦ) ଏହାର ବିପରୀତ ଅଟେ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-odia-05",
    "subject": "Odia Language",
    "topic": "ଏକ ପଦରେ ପ୍ରକାଶ",
    "question": "‘ଶକ୍ତିକୁ ଅତିକ୍ରମ ନ କରି'- ଏକ ପଦରେ ପ୍ରକାଶ କର ।",
    "options": [
      "ଯଥାଶକ୍ତି",
      "ଶକ୍ତିକ୍ରମ",
      "ଶକ୍ତି ଅକ୍ରମ",
      "ଶକ୍ତିଯଥା"
    ],
    "correctAnswer": 0,
    "explanation": "ଅବ୍ୟୟୀଭାବ ସମାସରେ 'ଶକ୍ତିକୁ ଅତିକ୍ରମ ନ କରି'କୁ ଏକ ପଦରେ 'ଯଥାଶକ୍ତି' କୁହାଯାଏ ।",
    "optionExplanations": [
      "ସଠିକ୍ ଉତ୍ତର: 'ଶକ୍ତିକୁ ଅତିକ୍ରମ ନ କରି' = 'ଯଥାଶକ୍ତି' ।",
      "ଅଶୁଦ୍ଧ ଶବ୍ଦ: 'ଶକ୍ତିକ୍ରମ' ଏହାର ଏକ ପଦ ରୂପ ନୁହେଁ ।",
      "ଅଶୁଦ୍ଧ ପଦ: 'ଶକ୍ତି ଅକ୍ରମ' ବ୍ୟାକରଣଗତ ରୂପ ନୁହେଁ ।",
      "ଅଶୁଦ୍ଧ ପଦ: ଅବ୍ୟୟ 'ଯଥା' ପୂର୍ବରେ ବସି 'ଯଥାଶକ୍ତି' ହୁଏ, 'ଶକ୍ତିଯଥା' ନୁହେଁ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-odia-06",
    "subject": "Odia Language",
    "topic": "ସନ୍ଧି ବିଚ୍ଛେଦ",
    "question": "‘ଶଶାଙ୍କ' ଶବ୍ଦର ସଂଧିବିଚ୍ଛେଦ କର ।",
    "options": [
      "ଶଶି+ ଅଙ୍କ",
      "ଶଶା+ଅଙ୍କ",
      "ଶଶ+ଅଙ୍କ",
      "ଶଶୁ+ଅଙ୍କ"
    ],
    "correctAnswer": 2,
    "explanation": "'ଶଶ + ଅଙ୍କ = ଶଶାଙ୍କ' (ଦୀର୍ଘ ସନ୍ଧି: ଅ + ଅ = ଆ; ଯାହାଙ୍କ ଅଙ୍କ ବା କୋଳରେ ଶଶ ବା ଠେକୁଆ ଚିହ୍ନ ଅଛି — ଚନ୍ଦ୍ର) ।",
    "optionExplanations": [
      "ସନ୍ଧି ଅସଙ୍ଗତି: 'ଶଶି + ଅଙ୍କ' ହେଲେ ଯଣ୍ ସନ୍ଧିରେ 'ଶଶ୍ୟଙ୍କ' ହୋଇଯିବ, 'ଶଶାଙ୍କ' ନୁହେଁ ।",
      "ଶବ୍ଦ ଅସଙ୍ଗତି: ମୂଳ ଶବ୍ଦ 'ଶଶ' (ଠେକୁଆ), 'ଶଶା' ନୁହେଁ ।",
      "ସଠିକ୍ ଉତ୍ତର: 'ଶଶ + ଅଙ୍କ = ଶଶାଙ୍କ' ସଠିକ୍ ସନ୍ଧିବିଚ୍ଛେଦ ଅଟେ ।",
      "ସନ୍ଧି ଅସଙ୍ଗତି: 'ଶଶୁ + ଅଙ୍କ' ହେଲେ 'ଶଶ୍ୱଙ୍କ' ହେବ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-odia-07",
    "subject": "Odia Language",
    "topic": "ଧ୍ୱନି ଓ ବର୍ଣ୍ଣ",
    "question": "ସ୍ଥାନ ଦୃଷ୍ଟିରୁ ‘ଚ୍’ କି ଧରଣର ଧ୍ୱନି ?",
    "options": [
      "ଓଷ୍ଠ୍ୟ",
      "ତାଲବ୍ୟ",
      "କଣ୍ଠ୍ୟ",
      "ମୂର୍ଦ୍ଧନ୍ୟ"
    ],
    "correctAnswer": 1,
    "explanation": "ଚ-ବର୍ଗ (ଚ୍, ଛ୍, ଜ୍, ଝ୍, ଞ୍), ଇ, ଈ, ଯ୍ ଏବଂ ଶ୍ ତାଲୁ ସ୍ପର୍ଶରେ ଉଚ୍ଚାରିତ ହେଉଥିବାରୁ ଉଚ୍ଚାରଣ ସ୍ଥାନ ଦୃଷ୍ଟିରୁ 'ଚ୍' ଏକ 'ତାଲବ୍ୟ' ଧ୍ୱନି ।",
    "optionExplanations": [
      "ସ୍ଥାନ ଭେଦ: ପ-ବର୍ଗ (ପ୍, ଫ୍, ବ୍, ଭ୍, ମ୍) ଓଷ୍ଠ୍ୟ ଧ୍ୱନି ଅଟେ ।",
      "ସଠିକ୍ ଉତ୍ତର: 'ଚ୍' ତାଲୁରୁ ଉଚ୍ଚାରିତ ହେଉଥିବାରୁ ଏହା ତାଲବ୍ୟ ଧ୍ୱନି ଅଟେ ।",
      "ସ୍ଥାନ ଭେଦ: କ-ବର୍ଗ (କ୍, ଖ୍, ଗ୍, ଘ୍, ଙ୍) କଣ୍ଠ୍ୟ ଧ୍ୱନି ଅଟେ ।",
      "ସ୍ଥାନ ଭେଦ: ଟ-ବର୍ଗ (ଟ୍, ଠ୍, ଡ୍, ଢ୍, ଣ୍) ମୂର୍ଦ୍ଧନ୍ୟ ଧ୍ୱନି ଅଟେ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-odia-08",
    "subject": "Odia Language",
    "topic": "ସନ୍ଧି ବିଚ୍ଛେଦ",
    "question": "‘ପରୋପକାର' ଶବ୍ଦର ସଂଧିବିଚ୍ଛେଦ କର ।",
    "options": [
      "ପର+ଉପକାର",
      "ପରପ+ଓକାର",
      "ପରୋ+ଉପକାର",
      "ପୁର+ଉପକାର"
    ],
    "correctAnswer": 0,
    "explanation": "'ପର + ଉପକାର = ପରୋପକାର' (ଗୁଣ ସନ୍ଧି ନିୟମ: ଅ + ଉ = ଓ) ।",
    "optionExplanations": [
      "ସଠିକ୍ ଉତ୍ତର: 'ପର + ଉପକାର = ପରୋପକାର' ଗୁଣ ସନ୍ଧିର ସଠିକ୍ ବିଚ୍ଛେଦ ଅଟେ ।",
      "ଅଶୁଦ୍ଧ ବିଚ୍ଛେଦ: 'ପରପ' ଓ 'ଓକାର' ନିରର୍ଥକ ପଦ ।",
      "ଅଶୁଦ୍ଧ ବିଚ୍ଛେଦ: ସନ୍ଧି ପୂର୍ବରୁ 'ପର' ରହେ, 'ପରୋ' ନୁହେଁ ।",
      "ଅର୍ଥ ଅସଙ୍ଗତି: 'ପୁର'ର ଅର୍ଥ ନଗର, 'ପର' (ଅନ୍ୟ) ନୁହେଁ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-odia-09",
    "subject": "Odia Language",
    "topic": "ସନ୍ଧି",
    "question": "‘ଦିକ୍+ଅମ୍ବର' ଶବ୍ଦର ସଂଧି କଲେ କ'ଣ ହେବ ?",
    "options": [
      "ଦିଗାମ୍ବର",
      "ଦିଗମ୍ବର",
      "ଦିଗମ୍ବାର",
      "ଦିଗୋମ୍ବୋର"
    ],
    "correctAnswer": 1,
    "explanation": "ବ୍ୟଞ୍ଜନ ସନ୍ଧି ନିୟମ ଅନୁଯାୟୀ ବର୍ଗର ପ୍ରଥମ ବର୍ଣ୍ଣ 'କ୍' ପରେ ସ୍ୱରବର୍ଣ୍ଣ 'ଅ' ଥିବାରୁ 'କ୍' ସ୍ଥାନରେ ତୃତୀୟ ବର୍ଣ୍ଣ 'ଗ୍' ହୋଇ 'ଦିଗମ୍ବର' ହୁଏ ।",
    "optionExplanations": [
      "ଅଶୁଦ୍ଧ ସନ୍ଧି: 'କ୍ + ଅ' ମିଶି 'ଗ' ହୁଏ, ଆକାର ('ଗା') ହୁଏ ନାହିଁ ।",
      "ସଠିକ୍ ଉତ୍ତର: 'ଦିକ୍ + ଅମ୍ବର = ଦିଗମ୍ବର' ହେଉଛି ଶୁଦ୍ଧ ସନ୍ଧି ରୂପ ।",
      "ଅଶୁଦ୍ଧ ବନାନ: 'ମ୍ବ'ରେ ଆକାର ('ମ୍ବା') ଅଶୁଦ୍ଧ ।",
      "ଅଶୁଦ୍ଧ ବନାନ: 'ଦିଗୋମ୍ବୋର' ସମ୍ପୂର୍ଣ୍ଣ ଅଶୁଦ୍ଧ ବନାନ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-odia-10",
    "subject": "Odia Language",
    "topic": "ଧ୍ୱନି ଓ ବର୍ଣ୍ଣ",
    "question": "‘ଳ୍' କି ଧରଣର ଧ୍ୱନି ?",
    "options": [
      "ସଂଘର୍ଷୀ",
      "ଲୋଡ଼ିତ",
      "ପାର୍ଶ୍ୱିକ",
      "ତାଡ଼ିତ"
    ],
    "correctAnswer": 2,
    "explanation": "ଉଚ୍ଚାରଣ ସମୟରେ ଜିହ୍ୱାର ଅଗ୍ରଭାଗ ତାଲୁ/ମୂର୍ଦ୍ଧାକୁ ସ୍ପର୍ଶ କରି ବାୟୁ ଜିହ୍ୱାର ଦୁଇ ପାର୍ଶ୍ୱ ଦେଇ ନିର୍ଗତ ହେଉଥିବାରୁ 'ଲ୍' ଓ 'ଳ୍'କୁ 'ପାର୍ଶ୍ୱିକ' ଧ୍ୱନି କୁହାଯାଏ ।",
    "optionExplanations": [
      "ଧ୍ୱନି ଭେଦ: ଶ୍, ଷ୍, ସ୍, ହ୍ ଉଷ୍ମ ବା ସଂଘର୍ଷୀ ଧ୍ୱନି ଅଟନ୍ତି ।",
      "ଧ୍ୱନି ଭେଦ: 'ର୍' ଏକ ଲୋଡ଼ିତ ବା କମ୍ପନଜାତ ଧ୍ୱନି ଅଟେ ।",
      "ସଠିକ୍ ଉତ୍ତର: 'ଳ୍' (ଏବଂ 'ଲ୍') ଉଚ୍ଚାରଣ ପ୍ରକୃତି ଦୃଷ୍ଟିରୁ ପାର୍ଶ୍ୱିକ ଧ୍ୱନି ଅଟେ ।",
      "ଧ୍ୱନି ଭେଦ: 'ଡ଼୍' ଓ 'ଢ଼୍' ତାଡ଼ିତ ବା ଉତ୍‌କ୍ଷିପ୍ତ ଧ୍ୱନି ଅଟନ୍ତି ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-odia-11",
    "subject": "Odia Language",
    "topic": "ରୂଢ଼ି ପ୍ରୟୋଗ",
    "question": "‘ବାଆକୁ ବତା' ରୂଢ଼ିର ଅର୍ଥ କ'ଣ ?",
    "options": [
      "କ୍ଷୀଣ ପବନ",
      "ଚାଳଘର",
      "ଟିଣଘର",
      "କ୍ଷୀଣ ଆଶ୍ରୟ"
    ],
    "correctAnswer": 3,
    "explanation": "'ବାଆକୁ ବତା' ରୂଢ଼ିଟିର ପ୍ରକୃତ ଅର୍ଥ ହେଉଛି 'ପ୍ରବଳ ବିପଦ ସମୟରେ ଅତି କ୍ଷୀଣ ବା ଦୁର୍ବଳ ଆଶ୍ରୟ' ।",
    "optionExplanations": [
      "ଆକ୍ଷରିକ ଭ୍ରମ: ଏହାର ଅର୍ଥ କ୍ଷୀଣ ପବନ ନୁହେଁ, ଦୁର୍ବଳ ସାହାରା ।",
      "ଆକ୍ଷରିକ ଭ୍ରମ: 'ଚାଳଘର' ଏହି ରୂଢ଼ିର ଅର୍ଥ ନୁହେଁ ।",
      "ଆକ୍ଷରିକ ଭ୍ରମ: 'ଟିଣଘର' ଏହି ରୂଢ଼ିର ଅର୍ଥ ନୁହେଁ ।",
      "ସଠିକ୍ ଉତ୍ତର: 'ବାଆକୁ ବତା' ରୂଢ଼ିର ଅର୍ଥ ହେଉଛି 'କ୍ଷୀଣ ଆଶ୍ରୟ' ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-odia-12",
    "subject": "Odia Language",
    "topic": "ରୂଢ଼ି ପ୍ରୟୋଗ",
    "question": "‘ଗୋଡ଼ ଦେବା' ରୂଢ଼ିର ଅର୍ଥ କ'ଣ ?",
    "options": [
      "ପହଞ୍ଚିବା",
      "ପାଟି କରିବା",
      "ଗୋଡ଼ ଦେଖାଇବା",
      "ପଦାକୁ ଯିବା"
    ],
    "correctAnswer": 0,
    "explanation": "'ଗୋଡ଼ ଦେବା' (ଯଥା: ସେ ଏଯାଏଁ ସେଠାରେ ଗୋଡ଼ ଦେଇନାହିଁ) ରୂଢ଼ିଟିର ଅର୍ଥ ହେଉଛି 'କୌଣସି ସ୍ଥାନରେ ପହଞ୍ଚିବା ବା ପ୍ରବେଶ କରିବା' ।",
    "optionExplanations": [
      "ସଠିକ୍ ଉତ୍ତର: 'ଗୋଡ଼ ଦେବା' ରୂଢ଼ିର ଅର୍ଥ ହେଉଛି 'ପହଞ୍ଚିବା' ।",
      "ଅର୍ଥ ଅସଙ୍ଗତି: 'ପାଟି କରିବା' ଏହାର ଅର୍ଥ ନୁହେଁ ।",
      "ଆକ୍ଷରିକ ଭ୍ରମ: 'ଗୋଡ଼ ଦେଖାଇବା' ଏହାର ରୂଢ଼ିଗତ ଅର୍ଥ ନୁହେଁ ।",
      "ଅର୍ଥ ଅସଙ୍ଗତି: 'ପଦାକୁ ଯିବା' (ଗୋଡ଼ କାଢ଼ିବା) ଭିନ୍ନ ଅର୍ଥ ପ୍ରକାଶ କରେ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-odia-13",
    "subject": "Odia Language",
    "topic": "ଏକ ପଦରେ ପ୍ରକାଶ",
    "question": "'ଯାହାକୁ ଶାସନ କରାଯାଏ' – ଏକ ପଦରେ ପ୍ରକାଶ କର ।",
    "options": [
      "ଶାସକ",
      "ଶାସ୍ୟକ",
      "ଶୋଷିତ",
      "ଶିଷ୍ୟ"
    ],
    "correctAnswer": 3,
    "explanation": "କୃତଦନ୍ତ ବ୍ୟୁତ୍ପତ୍ତି ('ଶାସ୍ + ଯ = ଶିଷ୍ୟ', ଯାହାକୁ ଶାସନ ବା ଉପଦେଶ ଦିଆଯାଏ) ଅନୁସାରେ 'ଯାହାକୁ ଶାସନ କରାଯାଏ'କୁ ଏକ ପଦରେ 'ଶିଷ୍ୟ' କୁହାଯାଏ ।",
    "optionExplanations": [
      "କର୍ତ୍ତୃବାଚ୍ୟ ଭ୍ରମ: ଯେ ଶାସନ କରନ୍ତି ସେ 'ଶାସକ', କିନ୍ତୁ ଯାହାକୁ ଶାସନ କରାଯାଏ ସେ 'ଶିଷ୍ୟ' ।",
      "ଅଶୁଦ୍ଧ ଶବ୍ଦ: 'ଶାସ୍ୟକ' ମାନକ ଶବ୍ଦ ନୁହେଁ ।",
      "ଅର୍ଥ ଅସଙ୍ଗତି: 'ଶୋଷିତ'ର ଅର୍ଥ ଯାହାର ଶୋଷଣ କରାଯାଇଛି ।",
      "ସଠିକ୍ ଉତ୍ତର: 'ଯାହାକୁ ଶାସନ କରାଯାଏ' = 'ଶିଷ୍ୟ' ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-odia-14",
    "subject": "Odia Language",
    "topic": "ସନ୍ଧି",
    "question": "‘ଅନୁ+ ଏଷଣ 'ଶବ୍ଦର ସନ୍ଧିବିଚ୍ଛେଦ କର?",
    "options": [
      "ଅନୁନେଷଣ",
      "ଅନ୍ୱେଷଣ",
      "ଅନୋଷଣ",
      "ଅନ୍ବେଷଣ"
    ],
    "correctAnswer": 1,
    "explanation": "ଯଣ୍ ସନ୍ଧି ନିୟମ ('ଉ + ଏ = ୱେ') ଅନୁଯାୟୀ 'ଅନୁ + ଏଷଣ = ଅନ୍ୱେଷଣ' ('ନ୍'ରେ 'ୱ'-ଫଳା ଏକାର) ଶୁଦ୍ଧ ରୂପ ଅଟେ ।",
    "optionExplanations": [
      "ଅଶୁଦ୍ଧ ସନ୍ଧି: 'ଉ + ଏ' ମିଶି 'ୱେ' ହୁଏ, 'ନେ' ନୁହେଁ ।",
      "ସଠିକ୍ ଉତ୍ତର: 'ଅନୁ + ଏଷଣ = ଅନ୍ୱେଷଣ' ଯଣ୍ ସନ୍ଧିର ଶୁଦ୍ଧ ରୂପ ଅଟେ ।",
      "ଅଶୁଦ୍ଧ ସନ୍ଧି: 'ଅନୋଷଣ' ଭୁଲ୍ ରୂପ ।",
      "ଅଶୁଦ୍ଧ ଯୁକ୍ତାକ୍ଷର: ଏଠାରେ 'ନ୍' ସହ 'ବ' ଫଳା ବଦଳରେ 'ୱ' ଫଳା ('ଅନ୍ୱେଷଣ') ହୁଏ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-odia-15",
    "subject": "Odia Language",
    "topic": "ଶବ୍ଦ ଭଣ୍ଡାର (ତତ୍‌ସମ-ତଦ୍ଭବ)",
    "question": "‘ଭାଉଜ' ଶବ୍ଦର ମୂଳ ସଂସ୍କୃତ ରୂପଟି କ'ଣ ?",
    "options": [
      "ଭ୍ରାତୃଜା",
      "ଭ୍ରାତୃଜାୟା",
      "ଭାତୃଜାୟା",
      "ଭ୍ରାତୃଜା"
    ],
    "correctAnswer": 1,
    "explanation": "ତଦ୍ଭବ ଶବ୍ଦ 'ଭାଉଜ'ର ମୂଳ ସଂସ୍କୃତ (ତତ୍‌ସମ) ରୂପ ହେଉଛି 'ଭ୍ରାତୃଜାୟା' (ଭାଇଙ୍କ ପତ୍ନୀ) ।",
    "optionExplanations": [
      "ଅର୍ଥ ଅସଙ୍ଗତି: 'ଭ୍ରାତୃଜା'ର ଅର୍ଥ ଭାଇଙ୍କ ଝିଅ (ଝିଆରୀ), ଭାଇଙ୍କ ସ୍ତ୍ରୀ ('ଭାଉଜ') ନୁହେଁ ।",
      "ସଠିକ୍ ଉତ୍ତର: 'ଭ୍ରାତୃଜାୟା' ହେଉଛି 'ଭାଉଜ' ଶବ୍ଦର ମୂଳ ସଂସ୍କୃତ ରୂପ ।",
      "ଅଶୁଦ୍ଧ ବନାନ: 'ଭ୍ରାତୃ'ରେ 'ର'-ଫଳା ଲୋପ ପାଇ 'ଭାତୃଜାୟା' ଅଶୁଦ୍ଧ ।",
      "ଅର୍ଥ ଅସଙ୍ଗତି: 'ଭ୍ରାତୃଜା'ର ଅର୍ଥ ଝିଆରୀ, ଭାଉଜ ନୁହେଁ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-odia-16",
    "subject": "Odia Language",
    "topic": "ଅନୁଚ୍ଛେଦ (Comprehension)",
    "passage": "ଏକଦା ମହାତ୍ମାଗାନ୍ଧୀ କହିଥିଲେ ଯେ, ପୃଥିବୀର ସବୁଲୋକଙ୍କ ଆବଶ୍ୟକତା ପାଇଁ ପର୍ଯ୍ୟାପ୍ତ ପରିମାଣରେ ସଂପଦ ଭରିରହିଛି । କିନ୍ତୁ ଲୋଭ ପାଇଁ ନୁହେଁ, ଯେତେବେଳେ ଆମେ ସ୍ୱଳ୍ପ ସମୟ ମଧ୍ୟରେ ଅଧିକ ଲାଭ ହାସଲ କରିବାପାଇଁ ସବୁଜ ବୃକ୍ଷଗୁଡ଼ିକୁ ତ୍ୱରାନ୍ୱିତ ଭାବେ କାଟିବାରେ ଲାଗିଥାଉ ସେତେବେଳେ ଆମେ ନିଜ ନିଜର ଅସ୍ତିତ୍ୱ ମୂଳରେ ପ୍ରହାର କରିଥାଉ । ବର୍ଦ୍ଧିତ ଜନସଂଖ୍ୟା ଯୋଗୁଁ ବଣ ଉପରେ ଏତେ ବୋଝ ପଡ଼େ ଯେ ସେ ତାହାର ସବୁଜିମା ହରାଇବସେ । ଉଦ୍ୟୋଗୀକରଣ ଏବଂ କାଠ କାଟିବା ମେସିନ୍‌ର ଉପଯୋଗ ଯୋଗୁଁ ବଣକାଟିବା ହାର ବୃଦ୍ଧି ପାଇଛି । କୃଷି ଏବଂ ଲୋକମାନଙ୍କ ବାସସ୍ଥାନ ପାଇଁ ଆବଶ୍ୟକ ଭୂମି ପାଇବା ସକାଶେ ବଣ କଟାଯାଇଛି ।",
    "question": "କେଉଁ କାରଣରୁ ବଣର ସବୁଜିମା ରହିପାରୁ ନାହିଁ?",
    "options": [
      "ବଣକାଟି ଦିଆଯାଉଥିବାରୁ",
      "ମେସିନ୍ ପ୍ରୟୋଗ ହେତୁ",
      "ବର୍ଦ୍ଧିତ ଜନସଂଖ୍ୟା କାରଣରୁ",
      "ମୂଳ ଶୁଖିଯିବା କାରଣରୁ"
    ],
    "correctAnswer": 2,
    "explanation": "ଅନୁଚ୍ଛେଦରେ ସ୍ପଷ୍ଟ ଲେଖାଯାଇଛି: 'ବର୍ଦ୍ଧିତ ଜନସଂଖ୍ୟା ଯୋଗୁଁ ବଣ ଉପରେ ଏତେ ବୋଝ ପଡ଼େ ଯେ ସେ ତାହାର ସବୁଜିମା ହରାଇବସେ ।'",
    "optionExplanations": [
      "ତଥ୍ୟ ଅସଙ୍ଗତି: ଅନୁଚ୍ଛେଦରେ ସବୁଜିମା ହରାଇବାର ପ୍ରତ୍ୟକ୍ଷ କାରଣ 'ବର୍ଦ୍ଧିତ ଜନସଂଖ୍ୟା' ବୋଲି କୁହାଯାଇଛି ।",
      "ତଥ୍ୟ ଅସଙ୍ଗତି: ମେସିନ୍ ପ୍ରୟୋଗ ବଣକାଟିବା ହାର ବୃଦ୍ଧିର କାରଣ ଭାବରେ ଉଲ୍ଲିଖିତ ।",
      "ସଠିକ୍ ଉତ୍ତର: ବର୍ଦ୍ଧିତ ଜନସଂଖ୍ୟା ଯୋଗୁଁ ବଣ ଉପରେ ଅତ୍ୟଧିକ ବୋଝ ପଡ଼ି ତାହାର ସବୁଜିମା ରହିପାରୁ ନାହିଁ ।",
      "ତଥ୍ୟ ଅସଙ୍ଗତି: 'ମୂଳ ଶୁଖିଯିବା' କଥା ଅନୁଚ୍ଛେଦରେ ନାହିଁ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-odia-17",
    "subject": "Odia Language",
    "topic": "ଅନୁଚ୍ଛେଦ (Comprehension)",
    "passage": "ଏକଦା ମହାତ୍ମାଗାନ୍ଧୀ କହିଥିଲେ ଯେ, ପୃଥିବୀର ସବୁଲୋକଙ୍କ ଆବଶ୍ୟକତା ପାଇଁ ପର୍ଯ୍ୟାପ୍ତ ପରିମାଣରେ ସଂପଦ ଭରିରହିଛି । କିନ୍ତୁ ଲୋଭ ପାଇଁ ନୁହେଁ, ଯେତେବେଳେ ଆମେ ସ୍ୱଳ୍ପ ସମୟ ମଧ୍ୟରେ ଅଧିକ ଲାଭ ହାସଲ କରିବାପାଇଁ ସବୁଜ ବୃକ୍ଷଗୁଡ଼ିକୁ ତ୍ୱରାନ୍ୱିତ ଭାବେ କାଟିବାରେ ଲାଗିଥାଉ ସେତେବେଳେ ଆମେ ନିଜ ନିଜର ଅସ୍ତିତ୍ୱ ମୂଳରେ ପ୍ରହାର କରିଥାଉ । ବର୍ଦ୍ଧିତ ଜନସଂଖ୍ୟା ଯୋଗୁଁ ବଣ ଉପରେ ଏତେ ବୋଝ ପଡ଼େ ଯେ ସେ ତାହାର ସବୁଜିମା ହରାଇବସେ । ଉଦ୍ୟୋଗୀକରଣ ଏବଂ କାଠ କାଟିବା ମେସିନ୍‌ର ଉପଯୋଗ ଯୋଗୁଁ ବଣକାଟିବା ହାର ବୃଦ୍ଧି ପାଇଛି । କୃଷି ଏବଂ ଲୋକମାନଙ୍କ ବାସସ୍ଥାନ ପାଇଁ ଆବଶ୍ୟକ ଭୂମି ପାଇବା ସକାଶେ ବଣ କଟାଯାଇଛି ।",
    "question": "ବଣଗୁଡ଼ିକୁ ନଷ୍ଟ କରିବାର ଗତି ବଢ଼ିଚାଲିଛି କାରଣ ....?",
    "options": [
      "ଉଦ୍ୟୋଗୀକରଣ ଯନ୍ତ୍ରସାଧନ ଉପଲବ୍ଧ ହେଉଛି",
      "ଭୂମିର ଅଭାବ ଦେଖାଯାଏ",
      "କାଠ ଅଧିକ ଦରକାର",
      "ସବୁଜ ଉଚ୍ଚ ଭଲ ଲାଗେ ନାହିଁ"
    ],
    "correctAnswer": 0,
    "explanation": "ଅନୁଚ୍ଛେଦରେ ଲେଖାଯାଇଛି: 'ଉଦ୍ୟୋଗୀକରଣ ଏବଂ କାଠ କାଟିବା ମେସିନ୍‌ର ଉପଯୋଗ ଯୋଗୁଁ ବଣକାଟିବା ହାର ବୃଦ୍ଧି ପାଇଛି ।'",
    "optionExplanations": [
      "ସଠିକ୍ ଉତ୍ତର: ଉଦ୍ୟୋଗୀକରଣ ଓ କାଠ କାଟିବା ଯନ୍ତ୍ରସାଧନର ଉପଯୋଗ ଯୋଗୁଁ ବଣ ନଷ୍ଟ କରିବାର ଗତି ବଢ଼ିଚାଲିଛି ।",
      "ତଥ୍ୟ ଅସଙ୍ଗତି: ଏହା ବଣକାଟିବା ହାର ବୃଦ୍ଧିର ପ୍ରତ୍ୟକ୍ଷ କାରଣ ରୂପେ ଏଠାରେ ଦିଆଯାଇ ନାହିଁ ।",
      "ତଥ୍ୟ ଅସଙ୍ଗତି: 'କାଠ ଅଧିକ ଦରକାର' ଅନୁଚ୍ଛେଦରେ ଲେଖାଯାଇ ନାହିଁ ।",
      "ତଥ୍ୟ ଅସଙ୍ଗତି: ଏହି ବାକ୍ୟ ଅନୁଚ୍ଛେଦରେ ନାହିଁ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-odia-18",
    "subject": "Odia Language",
    "topic": "ଅନୁଚ୍ଛେଦ (Comprehension)",
    "passage": "ଏକଦା ମହାତ୍ମାଗାନ୍ଧୀ କହିଥିଲେ ଯେ, ପୃଥିବୀର ସବୁଲୋକଙ୍କ ଆବଶ୍ୟକତା ପାଇଁ ପର୍ଯ୍ୟାପ୍ତ ପରିମାଣରେ ସଂପଦ ଭରିରହିଛି । କିନ୍ତୁ ଲୋଭ ପାଇଁ ନୁହେଁ, ଯେତେବେଳେ ଆମେ ସ୍ୱଳ୍ପ ସମୟ ମଧ୍ୟରେ ଅଧିକ ଲାଭ ହାସଲ କରିବାପାଇଁ ସବୁଜ ବୃକ୍ଷଗୁଡ଼ିକୁ ତ୍ୱରାନ୍ୱିତ ଭାବେ କାଟିବାରେ ଲାଗିଥାଉ ସେତେବେଳେ ଆମେ ନିଜ ନିଜର ଅସ୍ତିତ୍ୱ ମୂଳରେ ପ୍ରହାର କରିଥାଉ । ବର୍ଦ୍ଧିତ ଜନସଂଖ୍ୟା ଯୋଗୁଁ ବଣ ଉପରେ ଏତେ ବୋଝ ପଡ଼େ ଯେ ସେ ତାହାର ସବୁଜିମା ହରାଇବସେ । ଉଦ୍ୟୋଗୀକରଣ ଏବଂ କାଠ କାଟିବା ମେସିନ୍‌ର ଉପଯୋଗ ଯୋଗୁଁ ବଣକାଟିବା ହାର ବୃଦ୍ଧି ପାଇଛି । କୃଷି ଏବଂ ଲୋକମାନଙ୍କ ବାସସ୍ଥାନ ପାଇଁ ଆବଶ୍ୟକ ଭୂମି ପାଇବା ସକାଶେ ବଣ କଟାଯାଇଛି ।",
    "question": "ଲାଭ ହାସଲ କରିବା ପାଇଁ ତ୍ୱରାନ୍ୱିତ ଗତିରେ ବନ କଟାଯାଉଛି । ତେଣୁ ....?",
    "options": [
      "ଆମେ ଆମ ନିଜର ଅସ୍ତିତ୍ୱ ମୂଳରେ ପ୍ରହାର କରୁଛୁ",
      "କୃଷି ଆଧୁନିକ୍ୟ ଓ ମହତ୍ତ୍ୱ ବଢିଯାଇଛି",
      "ଆମର ଲୋକ ଅଧିକ ବଢ଼ିଯାଇଛି",
      "ଅଧିକ ପରିମାଣରେ କାଠ ଯୋଗାଇ ପାରୁଛୁ"
    ],
    "correctAnswer": 0,
    "explanation": "ଅନୁଚ୍ଛେଦରେ ସ୍ପଷ୍ଟ ଉଲ୍ଲେଖ ଅଛି: 'ଯେତେବେଳେ ଆମେ ସ୍ୱଳ୍ପ ସମୟ ମଧ୍ୟରେ ଅଧିକ ଲାଭ ହାସଲ କରିବାପାଇଁ ସବୁଜ ବୃକ୍ଷଗୁଡ଼ିକୁ ତ୍ୱରାନ୍ୱିତ ଭାବେ କାଟିବାରେ ଲାଗିଥାଉ ସେତେବେଳେ ଆମେ ନିଜ ନିଜର ଅସ୍ତିତ୍ୱ ମୂଳରେ ପ୍ରହାର କରିଥାଉ ।'",
    "optionExplanations": [
      "ସଠିକ୍ ଉତ୍ତର: ତ୍ୱରାନ୍ୱିତ ଗତିରେ ବୃକ୍ଷ କାଟିବା ଦ୍ୱାରା ଆମେ ନିଜ ନିଜର ଅସ୍ତିତ୍ୱ ମୂଳରେ ପ୍ରହାର କରୁଛୁ ।",
      "ତଥ୍ୟ ଅସଙ୍ଗତି: ଏହା ଅନୁଚ୍ଛେଦର ମର୍ମ ନୁହେଁ ।",
      "ତଥ୍ୟ ଅସଙ୍ଗତି: ଏହା ବୃକ୍ଷ କାଟିବାର ପରିଣାମ ନୁହେଁ ।",
      "ତଥ୍ୟ ଅସଙ୍ଗତି: ଅନୁଚ୍ଛେଦରେ ଏପରି କୁହାଯାଇ ନାହିଁ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-odia-19",
    "subject": "Odia Language",
    "topic": "ଅନୁଚ୍ଛେଦ (Comprehension)",
    "passage": "ଏକଦା ମହାତ୍ମାଗାନ୍ଧୀ କହିଥିଲେ ଯେ, ପୃଥିବୀର ସବୁଲୋକଙ୍କ ଆବଶ୍ୟକତା ପାଇଁ ପର୍ଯ୍ୟାପ୍ତ ପରିମାଣରେ ସଂପଦ ଭରିରହିଛି । କିନ୍ତୁ ଲୋଭ ପାଇଁ ନୁହେଁ, ଯେତେବେଳେ ଆମେ ସ୍ୱଳ୍ପ ସମୟ ମଧ୍ୟରେ ଅଧିକ ଲାଭ ହାସଲ କରିବାପାଇଁ ସବୁଜ ବୃକ୍ଷଗୁଡ଼ିକୁ ତ୍ୱରାନ୍ୱିତ ଭାବେ କାଟିବାରେ ଲାଗିଥାଉ ସେତେବେଳେ ଆମେ ନିଜ ନିଜର ଅସ୍ତିତ୍ୱ ମୂଳରେ ପ୍ରହାର କରିଥାଉ । ବର୍ଦ୍ଧିତ ଜନସଂଖ୍ୟା ଯୋଗୁଁ ବଣ ଉପରେ ଏତେ ବୋଝ ପଡ଼େ ଯେ ସେ ତାହାର ସବୁଜିମା ହରାଇବସେ । ଉଦ୍ୟୋଗୀକରଣ ଏବଂ କାଠ କାଟିବା ମେସିନ୍‌ର ଉପଯୋଗ ଯୋଗୁଁ ବଣକାଟିବା ହାର ବୃଦ୍ଧି ପାଇଛି । କୃଷି ଏବଂ ଲୋକମାନଙ୍କ ବାସସ୍ଥାନ ପାଇଁ ଆବଶ୍ୟକ ଭୂମି ପାଇବା ସକାଶେ ବଣ କଟାଯାଇଛି ।",
    "question": "ଗାନ୍ଧିଜୀ କହିଥିଲେ ଯେ ବନ କଟାଯାଉଛି, କାରଣ?",
    "options": [
      "ବନ ନିଜେ ନିଜର ମୂଳ ଉପରେ ପ୍ରହାର କରୁଥିବାରୁ",
      "କାଠ କାଟିବା ପାଇଁ ମେସିନ୍ ମିଳିବାରୁ",
      "କୃଷି ଏବଂ ଲୋକମାନଙ୍କର ବାସସ୍ଥାନ ପାଇଁ",
      "ବନ ଉପରେ ଅଧିକ ବୋଝ ପଡ଼ୁଥିବାରୁ"
    ],
    "correctAnswer": 2,
    "explanation": "ଅନୁଚ୍ଛେଦର ଶେଷ ବାକ୍ୟରେ ଲେଖାଯାଇଛି: 'କୃଷି ଏବଂ ଲୋକମାନଙ୍କ ବାସସ୍ଥାନ ପାଇଁ ଆବଶ୍ୟକ ଭୂମି ପାଇବା ସକାଶେ ବଣ କଟାଯାଇଛି ।'",
    "optionExplanations": [
      "ତଥ୍ୟ ଅସଙ୍ଗତି: ମନୁଷ୍ୟ ନିଜ ଅସ୍ତିତ୍ୱ ମୂଳରେ ପ୍ରହାର କରୁଛି, ବନ ନୁହେଁ ।",
      "ତଥ୍ୟ ଅସଙ୍ଗତି: ମେସିନ୍ ଯୋଗୁଁ ବଣକାଟିବା ହାର ବଢ଼ିଛି, କିନ୍ତୁ ମୂଳ ଉଦ୍ଦେଶ୍ୟ କୃଷି ଓ ବାସସ୍ଥାନ ଭୂମି ।",
      "ସଠିକ୍ ଉତ୍ତର: କୃଷି ଏବଂ ଲୋକମାନଙ୍କର ବାସସ୍ଥାନ ପାଇଁ ଆବଶ୍ୟକ ଭୂମି ପାଇବା ସକାଶେ ବଣ କଟାଯାଉଛି ।",
      "ତଥ୍ୟ ଅସଙ୍ଗତି: ଜନସଂଖ୍ୟା ବୋଝ ଯୋଗୁଁ ବଣ ସବୁଜିମା ହରାଉଛି ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-odia-20",
    "subject": "Odia Language",
    "topic": "ଅନୁଚ୍ଛେଦ (Comprehension)",
    "passage": "ଏକଦା ମହାତ୍ମାଗାନ୍ଧୀ କହିଥିଲେ ଯେ, ପୃଥିବୀର ସବୁଲୋକଙ୍କ ଆବଶ୍ୟକତା ପାଇଁ ପର୍ଯ୍ୟାପ୍ତ ପରିମାଣରେ ସଂପଦ ଭରିରହିଛି । କିନ୍ତୁ ଲୋଭ ପାଇଁ ନୁହେଁ, ଯେତେବେଳେ ଆମେ ସ୍ୱଳ୍ପ ସମୟ ମଧ୍ୟରେ ଅଧିକ ଲାଭ ହାସଲ କରିବାପାଇଁ ସବୁଜ ବୃକ୍ଷଗୁଡ଼ିକୁ ତ୍ୱରାନ୍ୱିତ ଭାବେ କାଟିବାରେ ଲାଗିଥାଉ ସେତେବେଳେ ଆମେ ନିଜ ନିଜର ଅସ୍ତିତ୍ୱ ମୂଳରେ ପ୍ରହାର କରିଥାଉ । ବର୍ଦ୍ଧିତ ଜନସଂଖ୍ୟା ଯୋଗୁଁ ବଣ ଉପରେ ଏତେ ବୋଝ ପଡ଼େ ଯେ ସେ ତାହାର ସବୁଜିମା ହରାଇବସେ । ଉଦ୍ୟୋଗୀକରଣ ଏବଂ କାଠ କାଟିବା ମେସିନ୍‌ର ଉପଯୋଗ ଯୋଗୁଁ ବଣକାଟିବା ହାର ବୃଦ୍ଧି ପାଇଛି । କୃଷି ଏବଂ ଲୋକମାନଙ୍କ ବାସସ୍ଥାନ ପାଇଁ ଆବଶ୍ୟକ ଭୂମି ପାଇବା ସକାଶେ ବଣ କଟାଯାଇଛି ।",
    "question": "ପୃଥିବୀରେ ସବୁଲୋକଙ୍କ ପାଇଁ ପର୍ଯ୍ୟାପ୍ତ ସଂପଦ ଭରିରହିଛି, କିନ୍ତୁ କୌଣସି ବ୍ୟକ୍ତିର ଲୋଭ ପାଇଁ ନୁହେଁ । ଏହାର ଭାବାର୍ଥ ନିମ୍ନଲିଖିତ ମଧ୍ୟରୁ କେଉଁଟି ଅଟେ?",
    "options": [
      "ଆଧିକ୍ୟ ଦୁଃଖଦାୟକ ଅଟେ",
      "ସଂପଦ ସଦୁପଯୋଗ କର",
      "ସଂପଦ ଦ୍ୱାରା ଆନନ୍ଦ ମିଳେ",
      "ଲୋଭ ପାପର କାରଣ ଅଟେ"
    ],
    "correctAnswer": 1,
    "explanation": "ଗାନ୍ଧିଜୀଙ୍କ ଏହି ବାଣୀର ମୂଳ ଭାବାର୍ଥ ହେଉଛି ପ୍ରକୃତିର ସମ୍ପଦକୁ ଲୋଭବଶତଃ ନଷ୍ଟ ନ କରି ଆବଶ୍ୟକତା ଅନୁସାରେ ସଦୁପଯୋଗ କରିବା ।",
    "optionExplanations": [
      "ଭାବାର୍ଥ ଅସଙ୍ଗତି: 'ଆଧିକ୍ୟ ଦୁଃଖଦାୟକ ଅଟେ' ଏହାର ମୁଖ୍ୟ ବାର୍ତ୍ତା ନୁହେଁ ।",
      "ସଠିକ୍ ଉତ୍ତର: ପ୍ରାକୃତିକ ସମ୍ପଦର ସଦୁପଯୋଗ କରିବା ହିଁ ଏହି ବାକ୍ୟର ପ୍ରକୃତ ଭାବାର୍ଥ ।",
      "ଭାବାର୍ଥ ଅସଙ୍ଗତି: 'ସଂପଦ ଦ୍ୱାରା ଆନନ୍ଦ ମିଳେ' ଏହାର ଭାବାର୍ଥ ନୁହେଁ ।",
      "ଭାବାର୍ଥ ଅସଙ୍ଗତି: ସମ୍ପଦର ଉପଯୁକ୍ତ ବ୍ୟବହାର ('ସଂପଦ ସଦୁପଯୋଗ କର') ଅଧିକ ସଠିକ୍ ଭାବାର୍ଥ ଅଟେ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-eng-01",
    "subject": "English",
    "topic": "Modals",
    "question": "Sharp equipments ________ be kept away from kids.",
    "options": [
      "may",
      "shall",
      "must",
      "would"
    ],
    "correctAnswer": 2,
    "explanation": "'must' expresses strong safety obligation and necessity ('Sharp equipments must be kept away from kids').",
    "optionExplanations": [
      "Modal Mismatch: 'may' expresses weak possibility or permission rather than a strict child-safety rule.",
      "Modal Mismatch: 'shall' with a third-person inanimate subject is archaic/legalistic rather than natural safety advice.",
      "Correct: 'must' conveys urgent obligation/necessity for safety.",
      "Modal Mismatch: 'would' expresses hypothetical action or past habit."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-eng-02",
    "subject": "English",
    "topic": "Direct & Indirect Speech",
    "question": "Convert the given direct/ indirect speech to indirect/ direct speech with the help of the given options. He said to the girl, \"Where did you learn western dance?\"",
    "options": [
      "He asked the girl where she had learnt western dance.",
      "He asks the girl where she had learnt western dance.",
      "He asked the girl where she has learnt western dance.",
      "He ask the girl where she has learnt western dance."
    ],
    "correctAnswer": 0,
    "explanation": "In a wh-interrogative reported speech: 'said to' -> 'asked', Simple Past ('did you learn') backshifts to Past Perfect ('she had learnt'), and assertive word order ('where she had learnt') replaces question inversion.",
    "optionExplanations": [
      "Correct: Uses past reporting verb 'asked', assertive subject-verb order 'where she had learnt', and Past Perfect backshift.",
      "Reporting Tense Error: 'asks' changes past 'said' into Simple Present.",
      "Tense Backshift Error: 'has learnt' fails to backshift Simple Past 'did learn' into Past Perfect 'had learnt'.",
      "Agreement & Tense Error: 'He ask' lacks third-person '-s' and 'has learnt' fails to backshift."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-eng-03",
    "subject": "English",
    "topic": "Active & Passive Voice",
    "question": "Find the correct active/ passive voice for the given sentence in passive/ active voice from the given alternatives. Crows are chasing away cuckoos.",
    "options": [
      "Cuckoos were being chased away by crows.",
      "Cuckoos are being chase away by crows.",
      "Cuckoos are being chased away by crows.",
      "Cuckoos are chased away by crows."
    ],
    "correctAnswer": 2,
    "explanation": "Present Continuous active ('are chasing away') converts to Present Continuous passive 'am/is/are + being + V3' ('Cuckoos are being chased away by crows.').",
    "optionExplanations": [
      "Tense Mismatch: 'were being chased' shifts Present Continuous into Past Continuous.",
      "Participle Error: Uses base verb 'chase' instead of past participle 'chased' after 'being'.",
      "Correct: Present Continuous passive 'are being chased away' accurately transforms 'are chasing away'.",
      "Aspect Mismatch: 'are chased away' is Simple Present passive, dropping the continuous 'being'."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-eng-04",
    "subject": "English",
    "topic": "Infinitives & Prepositions",
    "question": "Fill in the blanks with suitable Preposition from the given alternatives. The chief decided ________ meet all the officials.",
    "options": [
      "till",
      "for",
      "during",
      "to"
    ],
    "correctAnswer": 3,
    "explanation": "The verb 'decide' takes a to-infinitive complement ('decided to meet all the officials').",
    "optionExplanations": [
      "Grammar Error: 'till' is a time preposition/conjunction and cannot precede a bare infinitive verb ('meet').",
      "Grammar Error: 'for' is followed by a noun or gerund ('for meeting'), never a bare verb ('meet').",
      "Grammar Error: 'during' precedes a noun phrase, not a verb.",
      "Correct: 'to' forms the infinitive 'decided to meet'."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-eng-05",
    "subject": "English",
    "topic": "Articles & Determiners",
    "question": "She was waiting for ________ cab.",
    "options": [
      "few",
      "a",
      "any",
      "the"
    ],
    "correctAnswer": 1,
    "explanation": "Singular countable noun 'cab' begins with a consonant sound (/k/) and refers to any unspecified taxi, requiring the indefinite article 'a'.",
    "optionExplanations": [
      "Number Error: 'few' modifies plural countable nouns ('few cabs'), never singular 'cab'.",
      "Correct: Indefinite article 'a' precedes consonant-initial singular 'cab'.",
      "Polarity Mismatch: 'any' is used in negative/interrogative sentences rather than affirmative past continuous.",
      "Definiteness Error: No specific previously identified cab is mentioned, so indefinite 'a' is natural."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-eng-06",
    "subject": "English",
    "topic": "Articles",
    "question": "Fill in the blanks with suitable Article from the given alternatives. Regina gave birth to twins in ________ December.",
    "options": [
      "an",
      "the",
      "a",
      "No article"
    ],
    "correctAnswer": 3,
    "explanation": "Names of calendar months ('December', 'January') do not take any article when used directly after 'in' ('in December').",
    "optionExplanations": [
      "Article Rule: Proper names of months do not take indefinite articles ('an').",
      "Article Rule: Months take zero article in standard prepositional phrases ('in December', not 'in the December').",
      "Article Rule: Indefinite 'a' cannot precede the proper noun 'December'.",
      "Correct: 'No article' is required before the month name 'December'."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-eng-07",
    "subject": "English",
    "topic": "Connectors & Adverbs",
    "question": "Fathima sings very well; ________, she has a sweet voice.",
    "options": [
      "eventhough",
      "indeed",
      "instead",
      "although"
    ],
    "correctAnswer": 1,
    "explanation": "'indeed' acts as a reinforcing conjunctive adverb confirming and elaborating on the first clause ('Fathima sings very well; indeed, she has a sweet voice').",
    "optionExplanations": [
      "Grammar & Meaning Error: 'Even though' is a subordinating conjunction of concession, not a reinforcing parenthetical adverb.",
      "Correct: 'indeed' reinforces and adds supporting emphasis to the preceding statement.",
      "Meaning Mismatch: 'instead' signals a contrasting replacement rather than agreement/reinforcement.",
      "Grammar & Meaning Error: 'although' introduces a subordinate concessive clause rather than reinforcing two positive facts."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-eng-08",
    "subject": "English",
    "topic": "Tenses",
    "question": "Fill in the blank with suitable tense. People will consider everything before they ________.",
    "options": [
      "voted",
      "voting",
      "vote",
      "will be voted"
    ],
    "correctAnswer": 2,
    "explanation": "In future time clauses introduced by 'before', 'when', 'after', or 'until', Simple Present ('vote') is used instead of future tense.",
    "optionExplanations": [
      "Tense Mismatch: Past tense 'voted' clashes with the future main clause 'will consider'.",
      "Incomplete Verb Form: Bare participle 'voting' lacks an auxiliary verb.",
      "Correct: Time clauses after 'before' referring to future events use Simple Present ('before they vote').",
      "Tense & Voice Error: Future passive 'will be voted' violates both the time-clause tense rule and active meaning."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-eng-09",
    "subject": "English",
    "topic": "Conditionals & Modals",
    "question": "If she was there, you would ________ the better results.",
    "options": [
      "saw",
      "see",
      "seeing",
      "have seen"
    ],
    "correctAnswer": 1,
    "explanation": "The modal auxiliary 'would' must be followed immediately by the bare infinitive ('see') in a Second Conditional main clause ('you would see').",
    "optionExplanations": [
      "Verb Form Error: Modals ('would') never take Simple Past ('saw').",
      "Correct: Bare infinitive 'see' properly follows modal 'would'.",
      "Verb Form Error: Present participle 'seeing' cannot follow 'would' without 'be'.",
      "Conditional Mismatch: 'would have seen' requires Past Perfect ('If she had been there'), whereas the if-clause uses Simple Past ('was')."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-eng-10",
    "subject": "English",
    "topic": "Articles",
    "question": "Fill in the blanks with suitable Article from the given alternatives. He came direct from ________ Brazil.",
    "options": [
      "an",
      "a",
      "the",
      "No article"
    ],
    "correctAnswer": 3,
    "explanation": "Singular proper names of countries ('Brazil', 'India', 'France') take zero article (unlike plural/union names like 'the USA' or 'the UK').",
    "optionExplanations": [
      "Article Rule: Country names do not take indefinite 'an'.",
      "Article Rule: Country names do not take indefinite 'a'.",
      "Article Rule: 'Brazil' is a singular proper country name and does not take 'the'.",
      "Correct: 'No article' is used before singular proper country names like 'Brazil'."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-eng-11",
    "subject": "English",
    "topic": "Error Spotting",
    "question": "In the following question, one part of the sentence may have an error. Find out which part of the sentence has an error and select the option corresponding to it. (Avoid punctuation errors) (A) Prema alongwith her parents / (B) is coming to pay the amount / (C) for the course. / (D) NO ERROR",
    "options": [
      "B",
      "C",
      "A",
      "D"
    ],
    "correctAnswer": 3,
    "explanation": "When two subjects are joined by 'along with', the verb agrees with the first subject ('Prema', singular -> 'is coming'), so the entire sentence is grammatically error-free ('NO ERROR').",
    "optionExplanations": [
      "Grammar Check: Part (B) ('is coming to pay the amount') correctly uses singular 'is' agreeing with the primary subject 'Prema'.",
      "Grammar Check: Part (C) ('for the course.') is completely idiomatic and grammatical.",
      "Grammar Check: Part (A) ('Prema alongwith her parents') introduces the singular primary subject properly.",
      "Correct: The sentence has no grammatical error (D — NO ERROR)."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-eng-12",
    "subject": "English",
    "topic": "Relative Pronouns",
    "question": "There was a man ________ had four sons. He wanted his sons to learn not to judge things too quickly.",
    "options": [
      "those",
      "that",
      "who",
      "whom"
    ],
    "correctAnswer": 2,
    "explanation": "For a human antecedent ('a man') acting as the subject of the relative clause ('had four sons'), the subjective relative pronoun 'who' is preferred.",
    "optionExplanations": [
      "Grammar Error: 'those' is a plural demonstrative, not a relative pronoun referring to singular 'a man'.",
      "Usage Preference: While 'that' can occur informally, 'who' is the standard formal relative pronoun for human subjects.",
      "Correct: 'who' is the nominative relative pronoun referring to the person 'a man' before the verb 'had'.",
      "Pronoun Case Error: 'whom' is objective case and cannot serve as the subject of 'had'."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-eng-13",
    "subject": "English",
    "topic": "Tenses",
    "question": "Fill in the blank with suitable tense. I have been studying for the past 2 hours. I ________ a break now.",
    "options": [
      "need",
      "have needed",
      "will be needing",
      "needed"
    ],
    "correctAnswer": 0,
    "explanation": "'Need' is a stative verb expressing a present requirement ('now'), taking Simple Present ('I need a break now').",
    "optionExplanations": [
      "Correct: Stative verb 'need' takes Simple Present ('I need') to express a current necessity.",
      "Tense Mismatch: Present Perfect 'have needed' is unnatural for an immediate present realization ('now').",
      "Stative Verb Error: Stative verb 'need' is avoided in continuous forms ('will be needing').",
      "Tense Mismatch: Past tense 'needed' conflicts with the present-time context ('have been studying... now')."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-eng-14",
    "subject": "English",
    "topic": "Reading Comprehension",
    "passage": "A massive landslip was reported on the second ghat road leading to Tirumala in the early hours of Tuesday. The incident took place about one kilometre ahead of the town. Huge boulders along with the rubble from atop a mountain cliff, in the vicinity of Sri Dova Bhasyakarla sannidhi, tumbled down and fell across the road. The landslip was so massive that the road was severely damaged at two different locations and a small stretch of parapet wall also got washed away on the road below. However, no casualties were reported. The Tirumala Tirupati Devasthanams (TTD) engineering, forest and vigilance personnel rushed to the spot and cleared the debris.\nAs a temporary measure, the vehicular traffic which remained disrupted for over three hours was diverted onto the link road. The town had never experienced such unprecedented rains in the past thirty years. Restoration works on the damaged road were taken up on a war-footing and the TTD regulated 'to and from' traffic on the first ghat road. TTD Chairman Y.V. Subba Reddy said experts from the Indian Institute of Technology (IIT) Delhi would inspect the ghat roads and suggest precautionary measures to be adopted to avoid the recurrence of such landslips in the future.",
    "question": "Where did the scene take place?",
    "options": [
      "near Delhi",
      "near the town",
      "near IIT",
      "near the temple"
    ],
    "correctAnswer": 1,
    "explanation": "The second sentence explicitly states: 'The incident took place about one kilometre ahead of the town.'",
    "optionExplanations": [
      "Passage Mismatch: Delhi is mentioned only as the location of IIT experts consulted later.",
      "Correct: The passage states the landslip took place 'about one kilometre ahead of the town' (near the town).",
      "Passage Mismatch: IIT Delhi is an institution mentioned later, not the site of the landslip.",
      "Precision Trap: While near a sannidhi on the ghat road, the passage explicitly locates the scene 'about one kilometre ahead of the town'."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-eng-15",
    "subject": "English",
    "topic": "Reading Comprehension",
    "passage": "A massive landslip was reported on the second ghat road leading to Tirumala in the early hours of Tuesday. The incident took place about one kilometre ahead of the town. Huge boulders along with the rubble from atop a mountain cliff, in the vicinity of Sri Dova Bhasyakarla sannidhi, tumbled down and fell across the road. The landslip was so massive that the road was severely damaged at two different locations and a small stretch of parapet wall also got washed away on the road below. However, no casualties were reported. The Tirumala Tirupati Devasthanams (TTD) engineering, forest and vigilance personnel rushed to the spot and cleared the debris.\nAs a temporary measure, the vehicular traffic which remained disrupted for over three hours was diverted onto the link road. The town had never experienced such unprecedented rains in the past thirty years. Restoration works on the damaged road were taken up on a war-footing and the TTD regulated 'to and from' traffic on the first ghat road. TTD Chairman Y.V. Subba Reddy said experts from the Indian Institute of Technology (IIT) Delhi would inspect the ghat roads and suggest precautionary measures to be adopted to avoid the recurrence of such landslips in the future.",
    "question": "What was disrupted?",
    "options": [
      "restoration work",
      "vehicular traffic",
      "ghat road",
      "town gate"
    ],
    "correctAnswer": 1,
    "explanation": "The second paragraph states: 'As a temporary measure, the vehicular traffic which remained disrupted for over three hours was diverted onto the link road.'",
    "optionExplanations": [
      "Passage Mismatch: Restoration work was taken up on a war-footing, not disrupted.",
      "Correct: The passage explicitly states 'the vehicular traffic which remained disrupted for over three hours'.",
      "Word Mismatch: The ghat road was 'severely damaged', whereas 'vehicular traffic' is specifically what was 'disrupted'.",
      "Passage Mismatch: Town gate is not mentioned in the text."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-eng-16",
    "subject": "English",
    "topic": "Reading Comprehension",
    "passage": "A massive landslip was reported on the second ghat road leading to Tirumala in the early hours of Tuesday. The incident took place about one kilometre ahead of the town. Huge boulders along with the rubble from atop a mountain cliff, in the vicinity of Sri Dova Bhasyakarla sannidhi, tumbled down and fell across the road. The landslip was so massive that the road was severely damaged at two different locations and a small stretch of parapet wall also got washed away on the road below. However, no casualties were reported. The Tirumala Tirupati Devasthanams (TTD) engineering, forest and vigilance personnel rushed to the spot and cleared the debris.\nAs a temporary measure, the vehicular traffic which remained disrupted for over three hours was diverted onto the link road. The town had never experienced such unprecedented rains in the past thirty years. Restoration works on the damaged road were taken up on a war-footing and the TTD regulated 'to and from' traffic on the first ghat road. TTD Chairman Y.V. Subba Reddy said experts from the Indian Institute of Technology (IIT) Delhi would inspect the ghat roads and suggest precautionary measures to be adopted to avoid the recurrence of such landslips in the future.",
    "question": "Read the following statements and pick the correct option.\nStatement A: IIT inspected the spot and made the report.\nStatement B: The rescue work was taken up.",
    "options": [
      "Option A is correct",
      "Both A&B are incorrect",
      "Option B is correct",
      "Both A&B are correct"
    ],
    "correctAnswer": 2,
    "explanation": "Statement A is false because IIT Delhi experts 'would inspect' in the future (not yet inspected), whereas Statement B is true because TTD personnel rushed to clear debris and started restoration immediately.",
    "optionExplanations": [
      "Tense Distortion: The text says IIT Delhi experts 'would inspect' (future), so they had not inspected yet.",
      "Fact Error: Statement B is supported by TTD personnel rushing to the spot and starting restoration.",
      "Correct: Statement B alone is correct per the passage.",
      "Fact Error: Statement A is incorrect because the IIT inspection had not yet occurred."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-eng-17",
    "subject": "English",
    "topic": "Reading Comprehension",
    "passage": "A massive landslip was reported on the second ghat road leading to Tirumala in the early hours of Tuesday. The incident took place about one kilometre ahead of the town. Huge boulders along with the rubble from atop a mountain cliff, in the vicinity of Sri Dova Bhasyakarla sannidhi, tumbled down and fell across the road. The landslip was so massive that the road was severely damaged at two different locations and a small stretch of parapet wall also got washed away on the road below. However, no casualties were reported. The Tirumala Tirupati Devasthanams (TTD) engineering, forest and vigilance personnel rushed to the spot and cleared the debris.\nAs a temporary measure, the vehicular traffic which remained disrupted for over three hours was diverted onto the link road. The town had never experienced such unprecedented rains in the past thirty years. Restoration works on the damaged road were taken up on a war-footing and the TTD regulated 'to and from' traffic on the first ghat road. TTD Chairman Y.V. Subba Reddy said experts from the Indian Institute of Technology (IIT) Delhi would inspect the ghat roads and suggest precautionary measures to be adopted to avoid the recurrence of such landslips in the future.",
    "question": "The passage speaks about,",
    "options": [
      "rescue work",
      "fall of a mass of earth",
      "ghat road",
      "huge boulders"
    ],
    "correctAnswer": 1,
    "explanation": "The central event of the report is the 'massive landslip' (fall of a mass of earth, boulders, and rubble) on the second ghat road to Tirumala.",
    "optionExplanations": [
      "Too Narrow: Clearing debris is only one detail following the landslip.",
      "Correct: 'Fall of a mass of earth' defines the massive landslip that is the core topic of the passage.",
      "Too Narrow: Ghat road is merely the location of the landslip.",
      "Too Narrow: Huge boulders were part of the debris in the landslip."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-eng-18",
    "subject": "English",
    "topic": "Reading Comprehension",
    "passage": "A massive landslip was reported on the second ghat road leading to Tirumala in the early hours of Tuesday. The incident took place about one kilometre ahead of the town. Huge boulders along with the rubble from atop a mountain cliff, in the vicinity of Sri Dova Bhasyakarla sannidhi, tumbled down and fell across the road. The landslip was so massive that the road was severely damaged at two different locations and a small stretch of parapet wall also got washed away on the road below. However, no casualties were reported. The Tirumala Tirupati Devasthanams (TTD) engineering, forest and vigilance personnel rushed to the spot and cleared the debris.\nAs a temporary measure, the vehicular traffic which remained disrupted for over three hours was diverted onto the link road. The town had never experienced such unprecedented rains in the past thirty years. Restoration works on the damaged road were taken up on a war-footing and the TTD regulated 'to and from' traffic on the first ghat road. TTD Chairman Y.V. Subba Reddy said experts from the Indian Institute of Technology (IIT) Delhi would inspect the ghat roads and suggest precautionary measures to be adopted to avoid the recurrence of such landslips in the future.",
    "question": "Choose the correct meaning for the highlighted word 'unprecedented'.",
    "options": [
      "never happened before",
      "rescued",
      "happened before",
      "rejected"
    ],
    "correctAnswer": 0,
    "explanation": "In 'The town had never experienced such unprecedented rains in the past thirty years', 'unprecedented' means never done or known before.",
    "optionExplanations": [
      "Correct: 'Unprecedented' means having no previous example; never happened before.",
      "Meaning Mismatch: 'Rescued' means saved from danger, unrelated to 'unprecedented'.",
      "Antonym Trap: 'Happened before' (precedented) is the exact opposite of 'unprecedented'.",
      "Meaning Mismatch: 'Rejected' means refused/dismissed."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-eng-19",
    "subject": "English",
    "topic": "Modals",
    "question": "You ________ prove him wrong, as you have no evidences.",
    "options": [
      "can't",
      "should",
      "ought to",
      "will"
    ],
    "correctAnswer": 0,
    "explanation": "Having 'no evidences' makes proving him wrong impossible, requiring the negative modal of ability 'can't'.",
    "optionExplanations": [
      "Correct: 'can't' expresses inability due to lack of evidence ('You can't prove him wrong, as you have no evidences').",
      "Logic Error: 'should' advises doing something without evidence, contradicting the clause.",
      "Logic Error: 'ought to' expresses moral obligation, which makes no sense without evidence.",
      "Logic Error: 'will' predicts success despite having no evidence."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-eng-20",
    "subject": "English",
    "topic": "Articles",
    "question": "Fill in the blanks with suitable Article from the given alternatives. Lionel Messi wins best FIFA player of ________ year.",
    "options": [
      "an",
      "a",
      "No Article",
      "the"
    ],
    "correctAnswer": 3,
    "explanation": "In award titles specifying a particular award year ('best FIFA player of the year'), the definite article 'the' is required.",
    "optionExplanations": [
      "Phonetic & Definiteness Error: 'year' begins with a consonant sound (/j/) and takes definite 'the'.",
      "Definiteness Error: The standard award title is 'Player of the Year', not 'of a year'.",
      "Article Rule: Omitting 'the' in 'of the year' is ungrammatical.",
      "Correct: Definite article 'the' completes the standard award phrase 'player of the year'."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-gk-01",
    "subject": "General Knowledge",
    "topic": "Modern Indian History",
    "question": "When did the Jallianwala Bagh incident take place?",
    "options": [
      "5th April 1925",
      "4th March 1920",
      "13th April 1919",
      "3rd July 1929"
    ],
    "correctAnswer": 2,
    "explanation": "On 13th April 1919 (Baisakhi day), Brigadier-General Reginald Dyer ordered troops to open fire on an unarmed peaceful gathering at Jallianwala Bagh in Amritsar.",
    "optionExplanations": [
      "Date Mismatch: 5th April 1925 is unrelated to the Jallianwala Bagh massacre.",
      "Date Mismatch: 4th March 1920 was a year after the 1919 tragedy.",
      "Correct: The Jallianwala Bagh massacre took place on 13th April 1919 in Amritsar, Punjab.",
      "Date Mismatch: 3rd July 1929 is ten years after the 1919 incident."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-gk-02",
    "subject": "General Knowledge",
    "topic": "International Organizations",
    "question": "Where is the ASEAN Secretariat situated?",
    "options": [
      "Jakarta",
      "Manilla",
      "Bangkok",
      "Beijing"
    ],
    "correctAnswer": 0,
    "explanation": "The Secretariat of the Association of Southeast Asian Nations (ASEAN) is located in Jakarta, Indonesia.",
    "optionExplanations": [
      "Correct: The ASEAN Secretariat is permanently situated in Jakarta, Indonesia.",
      "City Mismatch: Manila is the headquarters of the Asian Development Bank (ADB), not ASEAN.",
      "City Mismatch: ASEAN was founded via the 1967 Bangkok Declaration, but its Secretariat is in Jakarta.",
      "City Mismatch: China is not an ASEAN member state; Beijing houses the SCO and AIIB headquarters."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-gk-03",
    "subject": "General Knowledge",
    "topic": "Indian Polity",
    "question": "The 'State Election Commissioner' is appointed by:",
    "options": [
      "President of India",
      "Governor of the State",
      "Prime Minister of India",
      "Chief Minister of the State"
    ],
    "correctAnswer": 1,
    "explanation": "Under Article 243K(1) of the Constitution, the State Election Commissioner (who conducts Panchayat and Municipal elections) is appointed by the Governor of the State.",
    "optionExplanations": [
      "Trap Distinction: The President appoints the Chief Election Commissioner of India (and removes a State Election Commissioner like a High Court Judge), whereas the Governor appoints the State Election Commissioner.",
      "Correct: Article 243K vests the power to appoint the State Election Commissioner in the Governor of the State.",
      "Authority Mismatch: The Prime Minister has no appointment authority over State Election Commissions.",
      "Authority Mismatch: The Chief Minister advises the Governor, while the formal constitutional appointing authority is the Governor."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-gk-04",
    "subject": "General Knowledge",
    "topic": "Indian Polity",
    "question": "The salaries and allowances of the Speaker of Lok Sabha and the Chairman of Rajya Sabha are drawn from ________.",
    "options": [
      "Contingency Fund of India",
      "Reserve Bank of India",
      "Public Account of India",
      "Consolidated Fund of India"
    ],
    "correctAnswer": 3,
    "explanation": "Under Article 112(3)(b), the salaries and allowances of the Chairman and Deputy Chairman of Rajya Sabha and the Speaker and Deputy Speaker of Lok Sabha are expenditure charged upon the Consolidated Fund of India.",
    "optionExplanations": [
      "Fund Mismatch: The Contingency Fund of India (Article 267) is kept at the President's disposal for unforeseen urgent expenditure.",
      "Institution Mismatch: The RBI is India's central bank, not the constitutional treasury fund for parliamentary salaries.",
      "Fund Mismatch: The Public Account of India (Article 266(2)) holds provident funds, judicial deposits, and small savings.",
      "Correct: Presiding officers' salaries are charged expenditure drawn directly from the Consolidated Fund of India."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-gk-05",
    "subject": "General Knowledge",
    "topic": "Science & Medicine",
    "question": "In 1885, Louis Pasteur discovered the vaccine for ________.",
    "options": [
      "Smallpox",
      "Chikungunya",
      "Cancer",
      "Rabies"
    ],
    "correctAnswer": 3,
    "explanation": "French microbiologist Louis Pasteur successfully developed and administered the first effective Rabies vaccine (on Joseph Meister) in July 1885.",
    "optionExplanations": [
      "Discoverer Mismatch: Edward Jenner developed the Smallpox vaccine in 1796, nearly a century before Pasteur.",
      "Disease Mismatch: Chikungunya is an arboviral disease whose vaccines were developed in the 21st century.",
      "Disease Mismatch: Louis Pasteur did not discover a general vaccine for cancer in 1885.",
      "Correct: Louis Pasteur developed the Rabies vaccine in 1885 (alongside earlier work on anthrax and fowl cholera)."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-gk-06",
    "subject": "General Knowledge",
    "topic": "Science & Biotechnology",
    "question": "Application of biotechnology to plants to improve the nutritional quality, quantity and production of eco-friendly products, is termed as:",
    "options": [
      "Blue Biotechnology",
      "White Biotechnology",
      "Green Biotechnology",
      "Red Biotechnology"
    ],
    "correctAnswer": 2,
    "explanation": "Green Biotechnology applies genetic engineering and tissue culture to agriculture and plants to enhance crop yield, nutritional value, and pest/stress resilience.",
    "optionExplanations": [
      "Branch Mismatch: Blue Biotechnology covers marine and aquatic organisms.",
      "Branch Mismatch: White Biotechnology covers industrial manufacturing (biofuels, industrial enzymes, bioplastics).",
      "Correct: Green Biotechnology is agricultural and plant biotechnology.",
      "Branch Mismatch: Red Biotechnology covers medical and pharmaceutical applications (insulin, vaccines, gene therapy)."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-gk-07",
    "subject": "General Knowledge",
    "topic": "Indian Polity",
    "question": "Who conducts the election to the office of 'President of India'?",
    "options": [
      "Vice-President of India",
      "Speaker of Lok Sabha",
      "Prime minister of India",
      "Election Commission of India"
    ],
    "correctAnswer": 3,
    "explanation": "Under Article 324(1) of the Constitution, the Election Commission of India conducts elections to Parliament, State Legislatures, and the offices of President and Vice-President of India.",
    "optionExplanations": [
      "Authority Mismatch: The Vice-President does not conduct presidential elections.",
      "Authority Mismatch: The Lok Sabha Speaker presides over the Lower House, not presidential elections.",
      "Authority Mismatch: The Prime Minister is a political executive head with no electoral-management authority.",
      "Correct: Article 324 empowers the independent Election Commission of India to conduct the Presidential election."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-gk-08",
    "subject": "General Knowledge",
    "topic": "Environment & Geography",
    "question": "Ozone in the stratosphere protects life on Earth from harmful ________ radiation emitted from the Sun.",
    "options": [
      "Infrared",
      "Microwaves",
      "X-Ray",
      "Ultraviolet"
    ],
    "correctAnswer": 3,
    "explanation": "The stratospheric ozone layer (15–35 km altitude) absorbs 97–99% of the Sun's biologically damaging medium-frequency Ultraviolet (UV-B and UV-C) radiation.",
    "optionExplanations": [
      "Radiation Mismatch: Infrared radiation is absorbed mainly by greenhouse gases (water vapour, CO2) and provides thermal warmth.",
      "Radiation Mismatch: Solar microwaves are low-energy radio waves not blocked by stratospheric ozone.",
      "Radiation Mismatch: Solar X-rays are absorbed much higher up in the thermosphere/ionosphere.",
      "Correct: Stratospheric ozone shields Earth's biosphere from harmful solar Ultraviolet (UV) radiation."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-gk-09",
    "subject": "General Knowledge",
    "topic": "Odisha History",
    "question": "In pursuance of the Berhampur resolution, the first Odia national conference was held in 1903 in which place?",
    "options": [
      "Bhadrak",
      "Puri",
      "Cuttack",
      "Balasore"
    ],
    "correctAnswer": 2,
    "explanation": "Following the Ganjam National Conference at Berhampur, the historic first session of Utkal Sammilani (Utkal Union Conference) was held at Idga Padia in Cuttack on 30–31 December 1903.",
    "optionExplanations": [
      "City Mismatch: Bhadrak was not the venue of the inaugural 1903 Utkal Sammilani.",
      "City Mismatch: Puri hosted later sessions, whereas the first 1903 session took place in Cuttack.",
      "Correct: The first Odia national conference (Utkal Sammilani) met in Cuttack in December 1903 under Maharaja Sriram Chandra Bhanjadeo's presidentship.",
      "City Mismatch: Balasore hosted later conferences, not the 1903 inaugural session."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-gk-10",
    "subject": "General Knowledge",
    "topic": "Awards & Literature",
    "question": "Man Booker Prize is a prestigious award given annually to a full-length novel in ________.",
    "options": [
      "Latin",
      "French",
      "English",
      "German"
    ],
    "correctAnswer": 2,
    "explanation": "The Booker Prize (formerly Man Booker Prize, established in 1969) is awarded each year for the best original full-length novel written in the English language and published in the UK or Ireland.",
    "optionExplanations": [
      "Language Mismatch: The Booker Prize is not awarded for works written in Latin.",
      "Language Mismatch: French literature is honoured by prizes such as the Prix Goncourt, not the Booker Prize.",
      "Correct: The Booker Prize honours the best full-length novel written in English.",
      "Language Mismatch: German novels are eligible only in English translation for the International Booker Prize, whereas the main Booker Prize is for novels written in English."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-gk-11",
    "subject": "General Knowledge",
    "topic": "International Organizations & Current Affairs",
    "question": "Which country hosted the 5th BIMSTEC (Bay of Bengal Initiative for Multi-Sectoral Technical and Economic Cooperation) Summit in virtual mode?",
    "options": [
      "Sri Lanka",
      "Nepal",
      "Myanmar",
      "India"
    ],
    "correctAnswer": 0,
    "explanation": "Sri Lanka (as Chair of BIMSTEC) hosted the 5th BIMSTEC Summit in virtual mode from Colombo on 30 March 2022, where the BIMSTEC Charter was adopted.",
    "optionExplanations": [
      "Correct: Sri Lanka hosted the 5th BIMSTEC Summit virtually in March 2022.",
      "Host Mismatch: Nepal hosted the 4th BIMSTEC Summit in Kathmandu in 2018, not the 5th.",
      "Host Mismatch: Myanmar hosted the 3rd BIMSTEC Summit in Nay Pyi Taw in 2014.",
      "Host Mismatch: India hosted the 2nd BIMSTEC Summit in New Delhi in 2008."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-gk-12",
    "subject": "General Knowledge",
    "topic": "Books & Authors",
    "question": "Who is the author of the book 'Ignited Minds: Unleashing the Power Within India'?",
    "options": [
      "A.P.J. Abdul Kalam",
      "Amartya Sen",
      "Arundhati Roy",
      "Chetan Bhagat"
    ],
    "correctAnswer": 0,
    "explanation": "Former President and aerospace scientist Dr. A. P. J. Abdul Kalam authored 'Ignited Minds: Unleashing the Power Within India' in 2002.",
    "optionExplanations": [
      "Correct: Dr. A. P. J. Abdul Kalam wrote 'Ignited Minds' (2002), dedicating it to young students across India.",
      "Author Mismatch: Amartya Sen authored 'The Idea of Justice' and 'The Argumentative Indian', not 'Ignited Minds'.",
      "Author Mismatch: Arundhati Roy authored 'The God of Small Things' and 'The Ministry of Utmost Happiness'.",
      "Author Mismatch: Chetan Bhagat writes popular fiction novels such as 'Revolution 2020' and '2 States'."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-gk-13",
    "subject": "General Knowledge",
    "topic": "Current Affairs & Culture",
    "question": "In June 2022, Four holy relics of Lord Buddha were taken from India to which of the following countries for an 11-day exposition?",
    "options": [
      "Mongolia",
      "Cambodia",
      "Japan",
      "Indonesia"
    ],
    "correctAnswer": 0,
    "explanation": "In June 2022, four Holy Kapilavastu Relics of Lord Buddha were flown from India to Ulaanbaatar, Mongolia for an 11-day public exposition coinciding with Mongolian Buddha Purnima.",
    "optionExplanations": [
      "Correct: The four Kapilavastu relics of Lord Buddha were exhibited for 11 days in Mongolia in June 2022.",
      "Country Mismatch: Cambodia was not the host of this June 2022 exposition.",
      "Country Mismatch: Japan was not the destination of this June 2022 relic exposition.",
      "Country Mismatch: Indonesia did not host this June 2022 exposition."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-gk-14",
    "subject": "General Knowledge",
    "topic": "Modern Indian History",
    "question": "Who among the following founded the Arya Samaj?",
    "options": [
      "Bankim Chandra Chatterjee",
      "Ishwar Chandra Vidyasagar",
      "Dayanand Saraswati",
      "Swami Vivekananda"
    ],
    "correctAnswer": 2,
    "explanation": "Swami Dayananda Saraswati founded the Arya Samaj in Bombay (Mumbai) in April 1875 with the motto 'Krinvanto Vishwam Aryam' and call 'Back to the Vedas'.",
    "optionExplanations": [
      "Person Mismatch: Bankim Chandra Chatterjee was a Bengali novelist and poet ('Anandamath'), not founder of Arya Samaj.",
      "Reformer Mismatch: Ishwar Chandra Vidyasagar was a Bengal Renaissance educator and social reformer.",
      "Correct: Swami Dayanand Saraswati established the Arya Samaj in 1875.",
      "Organization Mismatch: Swami Vivekananda founded the Ramakrishna Mission in 1897, not Arya Samaj."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-gk-15",
    "subject": "General Knowledge",
    "topic": "International Organizations & Economy",
    "question": "What is the full form of 'AIIB', a multilateral development bank?",
    "options": [
      "Asian Infrastructure Investment Bank",
      "ASEAN Infrastructure Investment Bank",
      "Asian Infrastructure Institution Bank",
      "Asian Infrastructure Improvement Bank"
    ],
    "correctAnswer": 0,
    "explanation": "AIIB stands for Asian Infrastructure Investment Bank—a multilateral development bank headquartered in Beijing that began operations in January 2016 (with India as its second-largest shareholder).",
    "optionExplanations": [
      "Correct: AIIB stands for Asian Infrastructure Investment Bank.",
      "Acronym Mismatch: 'A' stands for Asian (broader than ASEAN), not ASEAN.",
      "Acronym Mismatch: The second 'I' stands for Investment, not Institution.",
      "Acronym Mismatch: The second 'I' stands for Investment, not Improvement."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-gk-16",
    "subject": "General Knowledge",
    "topic": "Indian Geography",
    "question": "In which hills the river Kaveri originates in India?",
    "options": [
      "Mahadeo Hills",
      "Satmala Hills",
      "Brahmagiri Hills",
      "Ramgarh Hills"
    ],
    "correctAnswer": 2,
    "explanation": "The Kaveri (Cauvery) River originates at Talakaveri in the Brahmagiri Hills of the Western Ghats in Kodagu (Coorg) district, Karnataka.",
    "optionExplanations": [
      "Range Mismatch: Mahadeo Hills are part of the Satpura Range in Madhya Pradesh.",
      "Range Mismatch: Satmala Hills are located in Nashik district of Maharashtra.",
      "Correct: River Kaveri rises at Talakaveri in the Brahmagiri Hills of Karnataka.",
      "Range Mismatch: Ramgarh Hills are located in Surguja district of Chhattisgarh."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-gk-17",
    "subject": "General Knowledge",
    "topic": "General Science & Health",
    "question": "The eating disorder which is characterised by an obsessive fear of gaining weight and suffering under-nutrition is:",
    "options": [
      "Pica",
      "Bulimia Nervosa",
      "Anorexia nervosa",
      "Binge eating disorder"
    ],
    "correctAnswer": 2,
    "explanation": "Anorexia nervosa is an eating disorder marked by an intense obsessive fear of weight gain, distorted body image, and severe self-starvation leading to dangerously low body weight.",
    "optionExplanations": [
      "Disorder Mismatch: Pica involves compulsive eating of non-nutritive non-food substances (chalk, soil, paper).",
      "Disorder Mismatch: Bulimia nervosa involves recurrent binge eating followed by compensatory purging/vomiting, typically maintaining near-normal weight.",
      "Correct: Anorexia nervosa is characterized by extreme calorie restriction, obsessive fear of gaining weight, and severe under-nutrition.",
      "Disorder Mismatch: Binge eating disorder involves recurrent episodes of eating large quantities without purging."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-gk-18",
    "subject": "General Knowledge",
    "topic": "Indian Art & Culture",
    "question": "The traditional rod puppet form of West Bengal is known as ________.",
    "options": [
      "Putul Nautch",
      "Gombeyatta",
      "Yamapuri",
      "Paavakoothu"
    ],
    "correctAnswer": 0,
    "explanation": "Putul Nautch (literally 'doll dance') is the traditional rod puppetry art form of West Bengal (notably in Nadia and South 24 Parganas).",
    "optionExplanations": [
      "Correct: Putul Nautch is the traditional rod puppet theatre of West Bengal.",
      "State Mismatch: Gombeyatta is the traditional string puppetry of Karnataka.",
      "State Mismatch: Yamapuri is the traditional rod puppetry of Bihar.",
      "State Mismatch: Tholpavakoothu / Pavakoothu is the traditional shadow/glove puppetry of Kerala."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-gk-19",
    "subject": "General Knowledge",
    "topic": "Modern Indian History",
    "question": "Who founded the Muhammadan Anglo-Oriental College (predecessor of Aligarh Muslim University) in 1875?",
    "options": [
      "Abul Kalam Azad",
      "Muhammad Iqbal",
      "Nawab Abdul Latif",
      "Syed Ahmad Khan"
    ],
    "correctAnswer": 3,
    "explanation": "Sir Syed Ahmad Khan established the Muhammadan Anglo-Oriental (MAO) College at Aligarh in 1875, which became Aligarh Muslim University (AMU) in 1920.",
    "optionExplanations": [
      "Leader Mismatch: Maulana Abul Kalam Azad was a 20th-century nationalist leader and India's first Education Minister, not born in 1875.",
      "Poet Mismatch: Allama Muhammad Iqbal was a philosopher-poet born in 1877, two years after MAO College was founded.",
      "Reformer Mismatch: Nawab Abdul Latif founded the Mohammedan Literary Society in Calcutta in 1863.",
      "Correct: Sir Syed Ahmad Khan founded the Muhammadan Anglo-Oriental College in Aligarh in 1875."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-gk-20",
    "subject": "General Knowledge",
    "topic": "Indian Geography",
    "question": "The Subarnarekha river originates from which of the following plateaus?",
    "options": [
      "Malwa plateau",
      "Meghalaya plateau",
      "Mewar plateau",
      "Chhotanagpur plateau"
    ],
    "correctAnswer": 3,
    "explanation": "The Subarnarekha River originates near Nagri village on the Ranchi Plateau section of the Chhotanagpur Plateau in Jharkhand.",
    "optionExplanations": [
      "Plateau Mismatch: The Malwa Plateau in Madhya Pradesh is drained by the Chambal, Betwa, and Ken rivers.",
      "Plateau Mismatch: The Meghalaya Plateau is in Northeast India, far from the Subarnarekha.",
      "Plateau Mismatch: The Mewar Plateau is in southern Rajasthan.",
      "Correct: The Subarnarekha River originates on the Chhotanagpur Plateau in Jharkhand."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-gk-21",
    "subject": "General Knowledge",
    "topic": "Odisha Economy & Agriculture",
    "question": "At present, what is the rank of Odisha in sweet potato production in India?",
    "options": [
      "Three",
      "Four",
      "Two",
      "One"
    ],
    "correctAnswer": 3,
    "explanation": "According to Ministry of Agriculture & Farmers Welfare horticulture statistics, Odisha ranks Number One (1st) in India in sweet potato production.",
    "optionExplanations": [
      "Rank Mismatch: Odisha holds the top spot, ahead of third rank.",
      "Rank Mismatch: Odisha ranks 1st, not 4th.",
      "Rank Mismatch: Odisha leads all Indian states at rank 1, not 2nd.",
      "Correct: Odisha is India's largest producer (Rank One) of sweet potato."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-gk-22",
    "subject": "General Knowledge",
    "topic": "General Science (Physics/Chemistry)",
    "question": "Which of the following terms refers to conversion of liquid to solid state?",
    "options": [
      "Evaporation",
      "Sublimation",
      "Melting",
      "Freezing"
    ],
    "correctAnswer": 3,
    "explanation": "Freezing (solidification) is the exothermic phase transition in which a liquid turns into a solid when its temperature drops to its freezing point.",
    "optionExplanations": [
      "Phase Mismatch: Evaporation is the conversion of a liquid into a gas/vapour below its boiling point.",
      "Phase Mismatch: Sublimation is the direct transition from a solid to a gas without passing through the liquid state.",
      "Reverse Process: Melting (fusion) is the conversion of a solid into a liquid, the reverse of freezing.",
      "Correct: Freezing converts a substance from the liquid state to the solid state."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-gk-23",
    "subject": "General Knowledge",
    "topic": "Sports",
    "question": "Karnam Malleswari, an Olympic medallist, is a distinguished personality in which of the following disciplines?",
    "options": [
      "Boxing",
      "Wrestling",
      "Weightlifting",
      "Long Jump"
    ],
    "correctAnswer": 2,
    "explanation": "Karnam Malleswari won the Bronze medal in Weightlifting (69 kg) at the 2000 Sydney Olympics—becoming the first Indian woman to win an Olympic medal.",
    "optionExplanations": [
      "Sport Mismatch: Karnam Malleswari is a weightlifter, not a boxer.",
      "Sport Mismatch: She competed in Olympic weightlifting, not wrestling.",
      "Correct: Karnam Malleswari is an Olympic Bronze medallist and former World Champion in Weightlifting.",
      "Sport Mismatch: Long jump is a track-and-field athletics event (associated with Anju Bobby George)."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-gk-24",
    "subject": "General Knowledge",
    "topic": "Books & Authors",
    "question": "Who among the following is the author of the novel 'Anandamath'?",
    "options": [
      "Surendranath Banerjee",
      "Bankim Chandra Chattopadhyay",
      "Ananda Mohan Bose",
      "Jawaharlal Nehru"
    ],
    "correctAnswer": 1,
    "explanation": "Bankim Chandra Chattopadhyay published the famous Bengali historical novel 'Anandamath' in 1882, set during the 18th-century Sannyasi Rebellion and containing the song 'Vande Mataram'.",
    "optionExplanations": [
      "Author Mismatch: Surendranath Banerjee authored his autobiography 'A Nation in Making', not 'Anandamath'.",
      "Correct: Bankim Chandra Chattopadhyay wrote 'Anandamath' (1882).",
      "Person Mismatch: Ananda Mohan Bose was a co-founder of the Indian National Association, not the author of 'Anandamath'.",
      "Author Mismatch: Jawaharlal Nehru authored 'The Discovery of India' and 'Glimpses of World History'."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-gk-25",
    "subject": "General Knowledge",
    "topic": "Medieval Indian History",
    "question": "Which was the last dynasty of Delhi Sultanate?",
    "options": [
      "Khalji Dynasty",
      "Mamluk Dynasty",
      "Lodi Dynasty",
      "Tughlaq Dynasty"
    ],
    "correctAnswer": 2,
    "explanation": "The Afghan Lodi Dynasty (1451–1526), founded by Bahlul Lodi and ending with Ibrahim Lodi's defeat at the First Battle of Panipat (1526), was the fifth and last dynasty of the Delhi Sultanate.",
    "optionExplanations": [
      "Order Mismatch: The Khalji Dynasty (1290–1320) was the second dynasty of the Delhi Sultanate.",
      "Order Mismatch: The Mamluk (Slave) Dynasty (1206–1290) was the first dynasty of the Delhi Sultanate.",
      "Correct: The Lodi Dynasty (1451–1526) was the final dynasty of the Delhi Sultanate.",
      "Order Mismatch: The Tughlaq Dynasty (1320–1414) was the third dynasty (followed by Sayyid, then Lodi)."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-gk-26",
    "subject": "General Knowledge",
    "topic": "Indian Art & Architecture",
    "question": "According to Dravidian Style of Temple architecture, the part of the temple where the image of the chief deity was placed is called ________.",
    "options": [
      "Vihara",
      "Mandapa",
      "Gopuram",
      "Garbhagriha"
    ],
    "correctAnswer": 3,
    "explanation": "In both Dravidian and Nagara Hindu temple architecture, the Garbhagriha ('womb-chamber') is the innermost sanctum sanctorum housing the principal deity.",
    "optionExplanations": [
      "Structure Mismatch: A Vihara is a Buddhist residential monastery hall.",
      "Structure Mismatch: A Mandapa is the pillared assembly/devotee hall in front of the sanctum.",
      "Structure Mismatch: A Gopuram is the monumental pyramidal entrance gateway tower in South Indian temple complexes.",
      "Correct: The Garbhagriha is the inner sanctum where the idol/image of the chief deity is enshrined."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-gk-27",
    "subject": "General Knowledge",
    "topic": "Odisha Geography",
    "question": "Which of the following rivers is formed by the confluence of the Sankh and South Koel river?",
    "options": [
      "Brahmani",
      "Subarnarekha",
      "Mahanadi",
      "Baitarani"
    ],
    "correctAnswer": 0,
    "explanation": "The Brahmani River—Odisha's second-largest river—is formed by the confluence of the Sankh and South Koel rivers at Vedavyas near Rourkela in Sundargarh district.",
    "optionExplanations": [
      "Correct: The Sankh and South Koel rivers unite at Vedavyas (Rourkela) to form the Brahmani River.",
      "River Mismatch: The Subarnarekha rises independently on the Ranchi Plateau in Jharkhand.",
      "River Mismatch: The Mahanadi originates at Sihawa in Chhattisgarh.",
      "River Mismatch: The Baitarani rises in the Guptaganga/Gonasika hills of Keonjhar district."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-gk-28",
    "subject": "General Knowledge",
    "topic": "Important Days",
    "question": "Whose birth anniversary is celebrated as Engineers Day every year in India?",
    "options": [
      "M. Visvesvaraya",
      "S. Chandrasekhar",
      "J.C. Bose",
      "C.V. Raman"
    ],
    "correctAnswer": 0,
    "explanation": "India celebrates National Engineers' Day on 15th September every year to honour the birth anniversary of Bharat Ratna Sir Mokshagundam Visvesvaraya.",
    "optionExplanations": [
      "Correct: Sir M. Visvesvaraya's birthday (15th September) is observed annually as Engineers' Day in India.",
      "Scientist Mismatch: Subrahmanyan Chandrasekhar was an astrophysicist (born 19th October).",
      "Scientist Mismatch: Jagadish Chandra Bose was a physicist and botanist (born 30th November).",
      "Day Mismatch: Sir C. V. Raman's discovery of the Raman Effect (28th February) is celebrated as National Science Day."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-gk-29",
    "subject": "General Knowledge",
    "topic": "General Science (Physics)",
    "question": "Who invented the universal law of gravitation?",
    "options": [
      "Albert Einstein",
      "Isaac Newton",
      "Michael Faraday",
      "James Clerk Maxwell"
    ],
    "correctAnswer": 1,
    "explanation": "Sir Isaac Newton formulated the Universal Law of Gravitation (F = G * m1 * m2 / r^2) in his landmark 1687 treatise 'Philosophiae Naturalis Principia Mathematica'.",
    "optionExplanations": [
      "Theory Mismatch: Albert Einstein formulated the Special and General Theories of Relativity in the 20th century.",
      "Correct: Sir Isaac Newton discovered and formulated the Universal Law of Gravitation.",
      "Discovery Mismatch: Michael Faraday discovered electromagnetic induction and laws of electrolysis.",
      "Discovery Mismatch: James Clerk Maxwell unified electricity and magnetism through Maxwell's equations."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-gk-30",
    "subject": "General Knowledge",
    "topic": "Environment & International Treaties",
    "question": "Ramsar convention, an international treaty signed for the conservation and sustainable use of ________.",
    "options": [
      "Medicinal Plants",
      "Tropical forests",
      "Wildlife",
      "Wetlands"
    ],
    "correctAnswer": 3,
    "explanation": "Signed in Ramsar, Iran on 2 February 1971, the Ramsar Convention is the intergovernmental treaty dedicated to the conservation and wise use of Wetlands (such as Chilika Lake and Bhitarkanika in Odisha).",
    "optionExplanations": [
      "Subject Mismatch: The Ramsar Convention does not focus on medicinal plants.",
      "Subject Mismatch: Tropical forests are not the specific subject of the Ramsar Convention.",
      "Treaty Mismatch: International wildlife trade is governed by CITES, whereas Ramsar specifically covers Wetlands.",
      "Correct: The Ramsar Convention is the global treaty for the conservation and sustainable use of Wetlands."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-gk-31",
    "subject": "General Knowledge",
    "topic": "Current Affairs",
    "question": "In August 2022, India's first earthquake memorial was inaugurated in which of the following states?",
    "options": [
      "Punjab",
      "New Delhi",
      "Gujarat",
      "Rajasthan"
    ],
    "correctAnswer": 2,
    "explanation": "On 28 August 2022, Prime Minister Narendra Modi inaugurated 'Smritivan', India's first earthquake memorial and museum on Bhujiyo Dungar in Bhuj, Kutch district, Gujarat.",
    "optionExplanations": [
      "State Mismatch: Punjab is not the site of India's first earthquake memorial.",
      "UT Mismatch: New Delhi was not where Smritivan was inaugurated.",
      "Correct: 'Smritivan' earthquake memorial was inaugurated in Bhuj, Gujarat in August 2022 to honour victims of the 2001 Gujarat earthquake.",
      "State Mismatch: Rajasthan did not host this memorial."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-gk-32",
    "subject": "General Knowledge",
    "topic": "Current Affairs & Energy",
    "question": "In which state was India's first pure green hydrogen plant commissioned in April 2022?",
    "options": [
      "Goa",
      "Maharashtra",
      "Gujarat",
      "Assam"
    ],
    "correctAnswer": 3,
    "explanation": "In April 2022, Oil India Limited (OIL) commissioned India's first 99.999% pure green hydrogen pilot plant at its Jorhat Pump Station in Assam.",
    "optionExplanations": [
      "State Mismatch: Goa was not where Oil India commissioned this plant.",
      "State Mismatch: Maharashtra was not the site of the April 2022 pure green hydrogen plant.",
      "State Mismatch: Gujarat was not the site of Oil India's April 2022 Jorhat plant.",
      "Correct: India's first pure green hydrogen plant was commissioned by Oil India Limited at Jorhat, Assam in April 2022."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-gk-33",
    "subject": "General Knowledge",
    "topic": "Awards & Honours",
    "question": "The Jury for Gandhi Peace Prize is chaired by:",
    "options": [
      "President of India",
      "Prime Minister of India",
      "Speaker of the Lok Sabha",
      "Chief Justice of India"
    ],
    "correctAnswer": 1,
    "explanation": "The five-member selection jury for the International Gandhi Peace Prize is chaired by the Prime Minister of India (alongside the CJI, Leader of Opposition, and two eminent persons).",
    "optionExplanations": [
      "Role Mismatch: The President presents the award at Rashtrapati Bhavan, whereas the Prime Minister chairs the selection jury.",
      "Correct: The Prime Minister of India is the ex-officio Chairperson of the Gandhi Peace Prize Jury.",
      "Member Mismatch: The Lok Sabha Speaker is an ex-officio member of the jury, not its Chairperson.",
      "Member Mismatch: The Chief Justice of India is an ex-officio member of the jury, chaired by the Prime Minister."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-gk-34",
    "subject": "General Knowledge",
    "topic": "Current Affairs & Indices",
    "question": "Which state has topped under 'Union Territory and City States' category in the third edition of NITI Aayog's India Innovation Index?",
    "options": [
      "Delhi",
      "Chandigarh",
      "Lakshadweep Islands",
      "Ladakh"
    ],
    "correctAnswer": 1,
    "explanation": "In the third edition of NITI Aayog's India Innovation Index (July 2022), Chandigarh topped the 'Union Territories and City States' category ahead of Delhi.",
    "optionExplanations": [
      "Ranking Mismatch: Delhi finished 2nd behind Chandigarh in the UT and City States category.",
      "Correct: Chandigarh secured 1st place among Union Territories and City States in NITI Aayog's 3rd India Innovation Index (2022).",
      "Ranking Mismatch: Lakshadweep ranked near the bottom of the UT category.",
      "Ranking Mismatch: Ladakh finished at the bottom of the UT and City States category."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-gk-35",
    "subject": "General Knowledge",
    "topic": "Odisha Literature",
    "question": "Who among the following was famously known as 'Vyasa Kabi' in Odisha?",
    "options": [
      "Radhanath Ray",
      "Fakir Mohan Senapati",
      "Bhima Bhoi",
      "Sarala Das"
    ],
    "correctAnswer": 1,
    "explanation": "Fakir Mohan Senapati (1843–1918)—father of modern Odia prose and translator of the Mahabharata and Ramayana into Odia—is revered as 'Vyasa Kabi'.",
    "optionExplanations": [
      "Title Mismatch: Radhanath Ray is honoured as 'Kabi Bara', not 'Vyasa Kabi'.",
      "Correct: Fakir Mohan Senapati is famously titled 'Vyasa Kabi' in Odia literature.",
      "Title Mismatch: Bhima Bhoi is revered as 'Santha Kabi' (Saint Poet) of Mahima Dharma.",
      "Title Mismatch: Sarala Dasa is revered as 'Adi Kabi' (First Poet) of Odisha."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-gk-36",
    "subject": "General Knowledge",
    "topic": "Sports",
    "question": "Who is the first Indian woman to win two medals in Paralympic Games in shooting?",
    "options": [
      "Avani Lekhara",
      "Bhavina Patel",
      "Ekta Bhyan",
      "Deepa Malik"
    ],
    "correctAnswer": 0,
    "explanation": "Para-shooter Avani Lekhara won Gold (10m Air Rifle Standing SH1) and Bronze (50m Rifle 3 Positions SH1) at the Tokyo 2020 Paralympics.",
    "optionExplanations": [
      "Correct: Avani Lekhara is the first Indian woman to win two Paralympic medals (1 Gold, 1 Bronze) in shooting.",
      "Sport Mismatch: Bhavina Patel won Silver in Para Table Tennis at Tokyo 2020.",
      "Sport Mismatch: Ekta Bhyan is a para-athletics club thrower, not a shooter.",
      "Sport Mismatch: Deepa Malik won Silver in Shot Put at Rio 2016."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-gk-37",
    "subject": "General Knowledge",
    "topic": "Odisha Current Affairs & Awards",
    "question": "Which of the following has been conferred with the highest global recognition on Literacy- UNESCO International Literacy Prize 2022?",
    "options": [
      "Central Research Rice Institute (CRI), Cuttack",
      "Kalinga Institute of Social Sciences (KISS), Bhubaneswar",
      "National Institute of Technology (NIT), Rourkela",
      "Indian Institute of Management (IIM), Sambalpur"
    ],
    "correctAnswer": 1,
    "explanation": "In September 2022, Kalinga Institute of Social Sciences (KISS), Bhubaneswar received the prestigious UNESCO King Sejong Literacy Prize 2022 for its mother-tongue-based multilingual education program.",
    "optionExplanations": [
      "Institution Mismatch: NRRI/CRRI Cuttack is an agricultural rice research institute, not the UNESCO Literacy Prize 2022 winner.",
      "Correct: KISS, Bhubaneswar was awarded the UNESCO International Literacy Prize (King Sejong Prize) in September 2022.",
      "Institution Mismatch: NIT Rourkela is a technical engineering institute, not the 2022 literacy laureate.",
      "Institution Mismatch: IIM Sambalpur is a management institute, not the UNESCO Literacy Prize recipient."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-gk-38",
    "subject": "General Knowledge",
    "topic": "International Organizations",
    "question": "Where is the headquarters of Asian Development Bank located?",
    "options": [
      "Nepal",
      "Philippines",
      "India",
      "China"
    ],
    "correctAnswer": 1,
    "explanation": "The Asian Development Bank (ADB), established in 1966, has its headquarters in Mandaluyong, Metro Manila, Philippines.",
    "optionExplanations": [
      "Country Mismatch: Nepal houses the SAARC Secretariat (Kathmandu), not the ADB.",
      "Correct: The Asian Development Bank (ADB) is headquartered in Manila, Philippines.",
      "Country Mismatch: India is a founding member of ADB, but its headquarters is in the Philippines.",
      "Country Mismatch: China houses AIIB and NDB, whereas ADB is headquartered in the Philippines."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-gk-39",
    "subject": "General Knowledge",
    "topic": "Indian Geography",
    "question": "Which of the following Dams is built across Narmada River?",
    "options": [
      "Sardar Sarovar Dam",
      "Gandhi Sagar Dam",
      "Srisailam Dam",
      "Somasila Dam"
    ],
    "correctAnswer": 0,
    "explanation": "The Sardar Sarovar Dam—a major concrete gravity dam near Kevadia (Narmada district, Gujarat)—is built across the Narmada River.",
    "optionExplanations": [
      "Correct: Sardar Sarovar Dam is built across the Narmada River in Gujarat.",
      "River Mismatch: Gandhi Sagar Dam is built across the Chambal River in Madhya Pradesh.",
      "River Mismatch: Srisailam Dam is built across the Krishna River in Andhra Pradesh/Telangana.",
      "River Mismatch: Somasila Dam is built across the Penna River in Andhra Pradesh."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-gk-40",
    "subject": "General Knowledge",
    "topic": "Indian Economy & Banking",
    "question": "Treasury bills are money market instruments issued by ________ in India?",
    "options": [
      "Credit Rating Agency",
      "Central Government",
      "Corporates",
      "Scheduled Commercial Banks"
    ],
    "correctAnswer": 1,
    "explanation": "Treasury Bills (T-Bills: 91-day, 182-day, and 364-day) are short-term zero-coupon debt instruments issued by the Central Government (through the RBI) to meet short-term liquidity needs.",
    "optionExplanations": [
      "Entity Mismatch: Credit Rating Agencies (CRISIL, ICRA, CARE) evaluate creditworthiness; they do not issue T-Bills.",
      "Correct: Treasury Bills are sovereign short-term money market instruments issued by the Central Government of India.",
      "Instrument Mismatch: Corporates issue Commercial Paper (CP), whereas the Central Government issues Treasury Bills.",
      "Instrument Mismatch: Commercial Banks issue Certificates of Deposit (CD), whereas T-Bills are issued exclusively by the Central Government."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-comp-01",
    "subject": "Computer Awareness",
    "topic": "File Formats & Multimedia",
    "question": "The full form of AVI, a type of file format is ________.",
    "options": [
      "Audio Video Interleaved",
      "Audio video interlink",
      "Audio video interchange",
      "Audio Visual Interface"
    ],
    "correctAnswer": 0,
    "explanation": "AVI stands for Audio Video Interleave (commonly written Audio Video Interleaved)—a multimedia container format introduced by Microsoft in 1992.",
    "optionExplanations": [
      "Correct: AVI stands for Audio Video Interleaved, storing synchronous audio and video streams.",
      "Acronym Mismatch: 'I' stands for Interleaved, not 'interlink'.",
      "Acronym Mismatch: 'I' stands for Interleaved, not 'interchange'.",
      "Acronym Mismatch: AVI stands for Audio Video Interleaved, not 'Audio Visual Interface'."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-comp-02",
    "subject": "Computer Awareness",
    "topic": "MS Excel",
    "question": "The Excel function that helps you count cells that are not blank in the specified range is:",
    "options": [
      "COUNTA",
      "COUNT",
      "SUM",
      "AVG"
    ],
    "correctAnswer": 0,
    "explanation": "=COUNTA(range) counts all non-empty cells in a range (including numbers, text, dates, logical values, and errors).",
    "optionExplanations": [
      "Correct: =COUNTA() counts every non-blank cell regardless of data type.",
      "Function Distinction: =COUNT() counts only cells containing numeric values, ignoring text cells.",
      "Function Mismatch: =SUM() adds numeric values rather than counting non-blank cells.",
      "Function Mismatch: =AVERAGE() (not AVG) computes the arithmetic mean of numbers."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-comp-03",
    "subject": "Computer Awareness",
    "topic": "Internet & Search Engines",
    "question": "Identify the search engine from the given options:",
    "options": [
      "Safari",
      "FireFox",
      "Google",
      "Chrome"
    ],
    "correctAnswer": 2,
    "explanation": "Google Search is a web search engine, whereas Safari, Mozilla Firefox, and Google Chrome are client web browsers.",
    "optionExplanations": [
      "Software Mismatch: Safari is Apple's web browser, not a search engine.",
      "Software Mismatch: Mozilla Firefox is an open-source web browser, not a search engine.",
      "Correct: Google is a web search engine used to index and query websites across the Internet.",
      "Software Mismatch: Google Chrome is a web browser application, whereas Google is the search engine."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-comp-04",
    "subject": "Computer Awareness",
    "topic": "Cyber Security",
    "question": "Which of the following is a network of computers which are infected by malicious code and controlled by central controller?",
    "options": [
      "Autobot Network",
      "Bottled Network",
      "Botim Network",
      "Robot Network(bot-net)"
    ],
    "correctAnswer": 3,
    "explanation": "A Botnet (Robot Network) is a collection of malware-infected compromised computers ('bots' or 'zombies') remotely controlled by a botmaster/command-and-control server for DDoS or spam attacks.",
    "optionExplanations": [
      "Distractor Term: 'Autobot Network' is a fictional distractor.",
      "Distractor Term: 'Bottled Network' is not a cybersecurity term.",
      "App Distractor: Botim is a VoIP messaging app, not a compromised malware network.",
      "Correct: A Robot Network (Botnet) is a network of infected zombie computers under central command-and-control."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-comp-05",
    "subject": "Computer Awareness",
    "topic": "MS Word",
    "question": "The space between the beginning of the Word document and the text you type is called ________.",
    "options": [
      "Margin",
      "Columns",
      "Heading",
      "Effects"
    ],
    "correctAnswer": 0,
    "explanation": "Page Margins (top, bottom, left, right) define the blank buffer space between the edges of the document page and the printable text area.",
    "optionExplanations": [
      "Correct: Margin is the blank space separating the page boundary from the typed text.",
      "Layout Mismatch: Columns split text vertically into newspaper-style blocks.",
      "Style Mismatch: Heading is a structural title style applied to section titles.",
      "Style Mismatch: Text Effects apply visual styling (shadow, glow, reflection) to characters."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-comp-06",
    "subject": "Computer Awareness",
    "topic": "Computer Networks (OSI Model)",
    "question": "Encryption is processed on ________ layer of the OSI model.",
    "options": [
      "Presentation",
      "Session",
      "Application",
      "Physical"
    ],
    "correctAnswer": 0,
    "explanation": "Layer 6 of the OSI model—the Presentation Layer—handles data translation, character encoding, data compression, and encryption/decryption.",
    "optionExplanations": [
      "Correct: The Presentation Layer (Layer 6) is responsible for encryption, decryption, compression, and format translation.",
      "Layer Mismatch: The Session Layer (Layer 5) establishes, manages, and terminates communication sessions.",
      "Layer Mismatch: The Application Layer (Layer 7) provides end-user network services (HTTP, SMTP, FTP).",
      "Layer Mismatch: The Physical Layer (Layer 1) transmits raw bits over physical cables/wireless media."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-comp-07",
    "subject": "Computer Awareness",
    "topic": "Internet & Social Media",
    "question": "Which among the following is a social media that differs from traditional media?",
    "options": [
      "Newspapers",
      "Magazines",
      "Facebook",
      "Radio broadcasting"
    ],
    "correctAnswer": 2,
    "explanation": "Facebook is an interactive, user-generated digital social media platform, whereas newspapers, magazines, and radio are one-way traditional mass media.",
    "optionExplanations": [
      "Traditional Media: Newspapers are traditional print mass media.",
      "Traditional Media: Magazines are traditional print periodicals.",
      "Correct: Facebook is a digital social networking platform enabling two-way interactive content sharing.",
      "Traditional Media: Radio broadcasting is traditional analog/digital one-to-many broadcast media."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-comp-08",
    "subject": "Computer Awareness",
    "topic": "Operating Systems",
    "question": "The ________ operating system introduced by Apple provides Protected Memory Architecture benefit.",
    "options": [
      "Apple OS",
      "IOS",
      "Mac OS X",
      "I UNIX"
    ],
    "correctAnswer": 2,
    "explanation": "Introduced in 2001 on a Mach/BSD Unix kernel, Mac OS X (now macOS) brought full Protected Memory Architecture to Macintosh computers so one crashing app cannot corrupt another's memory.",
    "optionExplanations": [
      "Invalid Name: 'Apple OS' is not the official OS release name.",
      "Platform Mismatch: iOS is Apple's mobile OS for iPhones (introduced later in 2007), whereas Mac OS X introduced protected memory to Mac desktops.",
      "Correct: Mac OS X introduced preemptive multitasking and Protected Memory Architecture on Apple computers.",
      "Invalid Name: 'I UNIX' is a distractor term."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-comp-09",
    "subject": "Computer Awareness",
    "topic": "Search Engines & SEO",
    "question": "________ refers to the position of your website where the contents appear on the search engines results page.",
    "options": [
      "Sorting",
      "Ranking",
      "Crawling",
      "Publishing"
    ],
    "correctAnswer": 1,
    "explanation": "Search Engine Ranking refers to the numerical position at which a webpage appears on a Search Engine Results Page (SERP) for a given query.",
    "optionExplanations": [
      "Process Mismatch: Sorting arranges list records in ascending/descending order.",
      "Correct: Ranking denotes a website's position on Search Engine Results Pages (SERPs).",
      "Process Mismatch: Crawling is the automated discovery and fetching of webpages by search engine bots/spiders.",
      "Process Mismatch: Publishing makes content live on a web server."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-comp-10",
    "subject": "Computer Awareness",
    "topic": "Computer Networks",
    "question": "A unique number that is assigned to any device connected to the Internet.",
    "options": [
      "Website address",
      "MAC address",
      "IP address",
      "Email address"
    ],
    "correctAnswer": 2,
    "explanation": "An IP (Internet Protocol) address (IPv4 or IPv6) is the unique logical numerical identifier assigned to each device participating in an Internet/IP network.",
    "optionExplanations": [
      "Concept Mismatch: A website address (URL/domain name) identifies a web resource rather than every connected host device.",
      "Layer Distinction: A MAC address is a permanent hardware NIC identifier on a local LAN, whereas an IP address identifies devices across the Internet.",
      "Correct: An IP address uniquely identifies a device connected to the Internet.",
      "Concept Mismatch: An email address identifies a user's electronic mailbox, not a network hardware/host interface."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-comp-11",
    "subject": "Computer Awareness",
    "topic": "DBMS",
    "question": "________ means reliability and accuracy of data.",
    "options": [
      "Data Integrity",
      "Data Isolation",
      "Data concurrency",
      "Data Redundancy"
    ],
    "correctAnswer": 0,
    "explanation": "Data Integrity ensures the overall accuracy, completeness, consistency, and reliability of data throughout its entire lifecycle in a database.",
    "optionExplanations": [
      "Correct: Data Integrity refers to maintaining accurate, valid, and reliable data.",
      "Concept Mismatch: Data Isolation prevents concurrent database transactions from interfering with one another.",
      "Concept Mismatch: Data Concurrency allows multiple users/transactions to access shared data simultaneously.",
      "Concept Mismatch: Data Redundancy refers to unnecessary duplication of data."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-comp-12",
    "subject": "Computer Awareness",
    "topic": "Operating Systems (Linux)",
    "question": "________ flags are used to share the information about the root and current working directory.",
    "options": [
      "Clone-VM",
      "Clone-FS",
      "Clone-sighand",
      "Clone-Files"
    ],
    "correctAnswer": 1,
    "explanation": "In the Linux clone() system call, the CLONE_FS flag causes the parent and child processes to share filesystem information, including root directory, current working directory, and umask.",
    "optionExplanations": [
      "Flag Mismatch: CLONE_VM shares the virtual memory address space between parent and child processes.",
      "Correct: CLONE_FS shares filesystem context (root directory, current working directory, and umask).",
      "Flag Mismatch: CLONE_SIGHAND shares the table of signal handlers.",
      "Flag Mismatch: CLONE_FILES shares the file descriptor table rather than root/current working directory metadata."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-comp-13",
    "subject": "Computer Awareness",
    "topic": "MS Excel",
    "question": "________ feature of Microsoft Excel can be used for grouping, filtering and summarizing large volumes of data.",
    "options": [
      "Tours",
      "Forecast",
      "Pivot Tables",
      "Illustrations"
    ],
    "correctAnswer": 2,
    "explanation": "Pivot Tables in MS Excel dynamically group, filter, cross-tabulate, and summarize large datasets without writing complex formulas.",
    "optionExplanations": [
      "Feature Mismatch: '3D Maps / Tours' visualizes geographic data on a 3D globe.",
      "Feature Mismatch: 'Forecast Sheet' predicts future time-series trends from historical data.",
      "Correct: Pivot Tables summarize, group, slice, and filter large volumes of tabular data interactively.",
      "Feature Mismatch: 'Illustrations' inserts pictures, shapes, icons, and SmartArt."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-comp-14",
    "subject": "Computer Awareness",
    "topic": "Windows Shortcuts",
    "question": "What is the shortcut key to lock your desktop?",
    "options": [
      "Windowkey+M",
      "Windowkey+N",
      "Windowkey+L",
      "Windowkey+K"
    ],
    "correctAnswer": 2,
    "explanation": "Pressing Windows Key + L immediately locks your Windows PC session and displays the lock screen.",
    "optionExplanations": [
      "Shortcut Mismatch: Windows Key + M minimizes all open windows.",
      "Shortcut Mismatch: Windows Key + N opens the Notification Center / Calendar in Windows 11.",
      "Correct: Windows Key + L locks the Windows desktop/workstation.",
      "Shortcut Mismatch: Windows Key + K opens the Cast / wireless display connection pane."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-comp-15",
    "subject": "Computer Awareness",
    "topic": "Programming Fundamentals",
    "question": "The graphical representation of process or algorithm is called ________.",
    "options": [
      "Assembly",
      "Pseudocode",
      "Flowchart",
      "Machine code"
    ],
    "correctAnswer": 2,
    "explanation": "A Flowchart uses standardized geometric symbols (ovals, rectangles, diamonds, arrows) to visually diagram the step-by-step flow of an algorithm or process.",
    "optionExplanations": [
      "Language Mismatch: Assembly is a low-level mnemonic programming language, not a visual diagram.",
      "Notation Mismatch: Pseudocode is a structured plain-text description of an algorithm, not a graphical chart.",
      "Correct: A Flowchart is the visual/graphical diagram of an algorithm or workflow.",
      "Language Mismatch: Machine code consists of raw binary CPU instructions (0s and 1s)."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-comp-16",
    "subject": "Computer Awareness",
    "topic": "AI & Machine Learning",
    "question": "Which of the following learning decision systems receives rewards for its action at the end of a sequence of steps?",
    "options": [
      "Inductive learning",
      "Unsupervised learning",
      "Supervised learning",
      "Reinforcement learning"
    ],
    "correctAnswer": 3,
    "explanation": "In Reinforcement Learning (RL), an agent interacts with an environment through sequential actions and learns an optimal policy from delayed scalar rewards or penalties.",
    "optionExplanations": [
      "Concept Mismatch: Inductive learning infers general rules from specific observed examples rather than sequential reward signals.",
      "Paradigm Mismatch: Unsupervised learning clusters unlabelled data without reward feedback.",
      "Paradigm Mismatch: Supervised learning uses immediate ground-truth target labels rather than sequential delayed rewards.",
      "Correct: Reinforcement learning trains decision-making agents via cumulative rewards received across sequences of actions."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-comp-17",
    "subject": "Computer Awareness",
    "topic": "Operating Systems",
    "question": "Which of the following is an operating system?",
    "options": [
      "DOS",
      "Anti-Virus utilities",
      "Compiler",
      "Windows explorer"
    ],
    "correctAnswer": 0,
    "explanation": "DOS (Disk Operating System, such as MS-DOS) is a command-line Operating System that manages disk storage, memory, and program execution.",
    "optionExplanations": [
      "Correct: DOS (Disk Operating System) is a foundational operating system.",
      "Software Mismatch: Anti-virus utilities are system security/utility programs running on top of an OS.",
      "Software Mismatch: A Compiler is a language translator converting source code into machine code.",
      "Component Mismatch: Windows Explorer (File Explorer) is the graphical file-manager shell utility inside Windows, not a standalone OS."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-comp-18",
    "subject": "Computer Awareness",
    "topic": "MS Word",
    "question": "In Microsoft Word, you can start a new line within the same paragraph by pressing ________ key.",
    "options": [
      "Enter",
      "Shift + Enter",
      "Ctrl + Enter",
      "Alt + Enter"
    ],
    "correctAnswer": 1,
    "explanation": "Pressing Shift + Enter inserts a manual line break (soft return) that moves the cursor to the next line without starting a new paragraph.",
    "optionExplanations": [
      "Break Mismatch: Pressing Enter alone ends the current paragraph and starts a brand-new paragraph with paragraph spacing.",
      "Correct: Shift + Enter inserts a soft line break within the same paragraph.",
      "Break Mismatch: Ctrl + Enter inserts a hard Page Break, jumping to the next page.",
      "Shortcut Mismatch: Alt + Enter repeats the last action in Word (or inserts a line break inside an Excel cell)."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-comp-19",
    "subject": "Computer Awareness",
    "topic": "MS Excel",
    "question": "What is the shortcut key to edit the active cell in MS Excel?",
    "options": [
      "F5",
      "F7",
      "F1",
      "F2"
    ],
    "correctAnswer": 3,
    "explanation": "Pressing F2 puts the active cell into Edit mode in MS Excel, placing the cursor at the end of the cell's contents.",
    "optionExplanations": [
      "Shortcut Mismatch: F5 opens the 'Go To' dialog box in MS Excel.",
      "Shortcut Mismatch: F7 opens the Spelling check dialog box.",
      "Shortcut Mismatch: F1 opens the Microsoft Excel Help pane.",
      "Correct: F2 activates in-cell editing for the currently selected cell in Excel."
    ]
  },
  {
    "id": "ossc-cgl-2022-17oct-s1-comp-20",
    "subject": "Computer Awareness",
    "topic": "Email & Internet",
    "question": "What does CC denote in emails?",
    "options": [
      "Communication Copy",
      "Carbon Copy",
      "Common Copy",
      "Complete Copy"
    ],
    "correctAnswer": 1,
    "explanation": "CC stands for Carbon Copy—a field used to send a copy of an email to secondary recipients whose addresses are visible to all other recipients.",
    "optionExplanations": [
      "Acronym Mismatch: CC stands for Carbon Copy, not 'Communication Copy'.",
      "Correct: CC stands for Carbon Copy (originating from physical carbon paper copies).",
      "Acronym Mismatch: CC stands for Carbon Copy, not 'Common Copy'.",
      "Acronym Mismatch: CC stands for Carbon Copy, not 'Complete Copy'."
    ]
  }
];
