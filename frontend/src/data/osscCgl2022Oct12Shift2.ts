import { QuestionData } from "./odishaPoliceSi2023Paper1";

export const osscCgl2022Oct12Shift2Questions: QuestionData[] = [
  {
    "id": "ossc-cgl-2022-12oct-s2-math-01",
    "subject": "Mathematics",
    "topic": "Simplification",
    "question": "What will come in place of question mark(?) in the following equation? 933.58 - 317.31 = 864.84 - ?",
    "options": [
      "244.57",
      "242.57",
      "246.57",
      "248.57"
    ],
    "correctAnswer": 3,
    "explanation": "First evaluate LHS: 933.58 - 317.31 = 616.27. Rearranging 616.27 = 864.84 - ? gives ? = 864.84 - 616.27 = 248.57.",
    optionExplanations: [
      "Incorrect: Substituting 244.57 gives 864.84 - 244.57 = 620.27 on the RHS, which is 4.00 above the LHS (616.27).",
      "Incorrect: Substituting 242.57 gives 864.84 - 242.57 = 622.27 on the RHS, which is 6.00 above the LHS (616.27).",
      "Incorrect: Substituting 246.57 gives 864.84 - 246.57 = 618.27 on the RHS, which is 2.00 above the LHS (616.27).",
      "Correct: 933.58 - 317.31 = 616.27, so ? = 864.84 - 616.27 = 248.57."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-02",
    "subject": "Mathematics",
    "topic": "Percentage",
    "question": "What is 30% of 40% of 150% of 200% of 360?",
    "options": [
      "12.96",
      "1296",
      "1.296",
      "129.6"
    ],
    "correctAnswer": 3,
    "explanation": "0.30 * 0.40 * 1.50 * 2.00 * 360 = 0.36 * 360 = 129.6.",
    optionExplanations: [
      "Incorrect: 12.96 is one-tenth of the true value (a decimal shift left, equivalent to 0.036 × 360 instead of 0.36 × 360).",
      "Incorrect: 1,296 is ten times the true value (a decimal shift right, equivalent to 3.6 × 360 instead of 0.36 × 360).",
      "Incorrect: 1.296 is one-hundredth of the true value (equivalent to 0.0036 × 360 instead of 0.36 × 360).",
      "Correct: 0.30 × 0.40 × 1.50 × 2.00 = 0.36, and 0.36 × 360 = 129.6 (stepwise: 720 → 1,080 → 432 → 129.6)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-03",
    "subject": "Mathematics",
    "topic": "Boats & Streams",
    "question": "A boat goes 155 km upstream in 31 hours and a distance of 224 km downstream in 32 hours. Find the speed of the boat in still water. (In kmph)",
    "options": [
      "6",
      "12",
      "8",
      "10"
    ],
    "correctAnswer": 0,
    "explanation": "Upstream = 155/31 = 5 kmph; Downstream = 224/32 = 7 kmph. Still water speed = (5 + 7)/2 = 6 kmph.",
    optionExplanations: [
      "Correct: Upstream speed U = 155/31 = 5 kmph and downstream speed D = 224/32 = 7 kmph. Boat speed in still water = (D + U)/2 = (7 + 5)/2 = 6 kmph.",
      "Incorrect: 12 kmph is simply U + D (5 + 7) without dividing by 2 to get the average still-water speed.",
      "Incorrect: 8 kmph is 2 kmph above 6 kmph; it implies U + D = 16 kmph instead of 12 kmph.",
      "Incorrect: 10 kmph is 4 kmph above 6 kmph; it implies U + D = 20 kmph instead of 12 kmph."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-04",
    "subject": "Mathematics",
    "topic": "Time & Work",
    "question": "A and B can do a work in 225 days, B and C can do it in 150 days, A and C can do it in 90 days. In what time A, B and C together can do the work? (in days)",
    "options": [
      "90",
      "75",
      "85",
      "80"
    ],
    "correctAnswer": 0,
    "explanation": "LCM(225, 150, 90) = 450. 2(A+B+C) = 2 + 3 + 5 = 10 => A+B+C = 5. Time = 450 / 5 = 90 days.",
    optionExplanations: [
      "Correct: LCM(225, 150, 90) = 450 units. Daily rates satisfy 2(A+B+C) = 2 + 3 + 5 = 10, so A+B+C = 5 units/day and time = 450/5 = 90 days.",
      "Incorrect: At the combined rate of 5 units/day, 75 days completes only 375 units (75 units short of 450).",
      "Incorrect: At 5 units/day, 85 days completes only 425 units (25 units short of 450).",
      "Incorrect: At 5 units/day, 80 days completes only 400 units (50 units short of 450)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-05",
    "subject": "Mathematics",
    "topic": "Partnership",
    "question": "Ajay, Baku, Chettu enter into a partnership. Ajay contributes one-third of the whole capital while Baku contributes as much as the contribution of Ajay and Chettu together. If the profit at the end of the year is Rs.90,000, how much would Chettu receive? (In Rs.)",
    "options": [
      "14000",
      "45000",
      "15000",
      "28000"
    ],
    "correctAnswer": 2,
    "explanation": "A = 1/3, B = 1/2, C = 1/6. Chettu's share = 90000 / 6 = Rs. 15,000.",
    optionExplanations: [
      "Incorrect: Rs. 14,000 is Rs. 1,000 below Chettu's 1/6 share (90,000 / 6 = Rs. 15,000).",
      "Incorrect: Rs. 45,000 is Baku's share (1/2 of Rs. 90,000), not Chettu's share.",
      "Correct: With A = 1/3 and B = A + C, we get 2B = 1 so B = 1/2 and C = 1 - 1/3 - 1/2 = 1/6. Chettu receives 90,000/6 = Rs. 15,000.",
      "Incorrect: Rs. 28,000 is Rs. 13,000 above Chettu's Rs. 15,000 share (Ajay gets Rs. 30,000 and Baku gets Rs. 45,000)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-06",
    "subject": "Mathematics",
    "topic": "Percentage",
    "question": "If 81% of a number is added to 380, then the result is the number itself. Find the number.",
    "options": [
      "2400",
      "1800",
      "2200",
      "2000"
    ],
    "correctAnswer": 3,
    "explanation": "If 81% of a number N added to 380 equals N itself, then the remaining 19% of N equals 380, giving N = 380 / 0.19 = 2,000.",
    optionExplanations: [
      "Incorrect: 81% of 2,400 is 1,944, and 1,944 + 380 = 2,324 rather than 2,400 (19% of 2,400 is 456).",
      "Incorrect: 81% of 1,800 is 1,458, and 1,458 + 380 = 1,838 rather than 1,800 (19% of 1,800 is 342).",
      "Incorrect: 81% of 2,200 is 1,782, and 1,782 + 380 = 2,162 rather than 2,200 (19% of 2,200 is 418).",
      "Correct: 380 equals 100% - 81% = 19% of N, so N = 380 / 0.19 = 2,000 (check: 1,620 + 380 = 2,000)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-07",
    "subject": "Mathematics",
    "topic": "Ratio & Proportion",
    "question": "The ratio of two numbers is 8:9 and their sum is 935. Find the greater of the two numbers.",
    "options": [
      "495",
      "505",
      "515",
      "525"
    ],
    "correctAnswer": 0,
    "explanation": "Ratio parts total 8 + 9 = 17, so 1 part = 935 / 17 = 55. Hence the greater number is 9 × 55 = 495 (and the smaller is 440).",
    optionExplanations: [
      "Correct: Total ratio parts = 8 + 9 = 17, so 1 part = 935/17 = 55 and the greater number = 9 × 55 = 495.",
      "Incorrect: 505 is not divisible by 9; paired with 430 (to sum to 935), the ratio becomes 430:505 = 86:101 instead of 8:9.",
      "Incorrect: 515 is not divisible by 9; paired with 420, the ratio becomes 420:515 = 84:103 instead of 8:9.",
      "Incorrect: 525 is not divisible by 9; paired with 410, the ratio becomes 410:525 = 82:105 instead of 8:9."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-08",
    "subject": "Mathematics",
    "topic": "Discount",
    "question": "The marked price on an item was Rs.3700 but the shopkeeper offered a double discount of 20% and 15%. How much did he finally sell the item for? (In Rs.)",
    "options": [
      "2216",
      "2416",
      "2516",
      "2316"
    ],
    "correctAnswer": 2,
    "explanation": "Successive discounts of 20% and 15% leave 0.80 × 0.85 = 0.68 (68%) of the marked price, so SP = 3,700 × 0.68 = Rs. 2,516.",
    optionExplanations: [
      "Incorrect: Rs. 2,216 reflects a ~40.11% total discount (Rs. 300 below the true selling price Rs. 2,516).",
      "Incorrect: Rs. 2,416 reflects a ~34.70% total discount (Rs. 100 below the true selling price Rs. 2,516).",
      "Correct: After 20% off (Rs. 2,960) and then 15% off (Rs. 444 discount), the final SP is Rs. 2,516 (32% net discount).",
      "Incorrect: Rs. 2,316 reflects a ~37.41% total discount (Rs. 200 below the true selling price Rs. 2,516)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-09",
    "subject": "Mathematics",
    "topic": "Time, Speed & Distance",
    "question": "Erick covered 1652 km in 59 hours. Find the speed at which he travelled. (in kmph)",
    "options": [
      "30",
      "24",
      "28",
      "26"
    ],
    "correctAnswer": 2,
    "explanation": "Using Speed = Distance / Time for 1,652 km covered in 59 hours gives Speed = 1,652 / 59 = 28 kmph (check: 59 × 28 = 1,652).",
    optionExplanations: [
      "Incorrect: Travelling at 30 kmph for 59 hours covers 1,770 km, which is 118 km more than 1,652 km.",
      "Incorrect: Travelling at 24 kmph for 59 hours covers 1,416 km, which is 236 km less than 1,652 km.",
      "Correct: Speed = 1,652 km / 59 hr = 28 kmph (check: 59 × 28 = 1,652 km).",
      "Incorrect: Travelling at 26 kmph for 59 hours covers 1,534 km, which is 118 km less than 1,652 km."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-10",
    "subject": "Mathematics",
    "topic": "Simple Interest",
    "question": "A lent a part of Rs.26000 to X at 9% simple interest and the rest to Y at 4% simple interest. After 5 years, if he got an amount of Rs.33800 in total, then what is the amount lent to Y? (In Rs.)",
    "options": [
      "15800",
      "15500",
      "15600",
      "15700"
    ],
    "correctAnswer": 2,
    "explanation": "Total 5-yr SI = 33800 - 26000 = Rs. 7800 => 1-yr SI = Rs. 1560 (6% overall). By alligation: X : Y = (6 - 4) : (9 - 6) = 2 : 3. Y's share = (3 / 5) * 26000 = Rs. 15,600.",
    optionExplanations: [
      "Incorrect: If Y = Rs. 15,800 and X = Rs. 10,200, 5-year SI = 4,590 + 3,160 = Rs. 7,750 (Rs. 50 below Rs. 7,800).",
      "Incorrect: If Y = Rs. 15,500 and X = Rs. 10,500, 5-year SI = 4,725 + 3,100 = Rs. 7,825 (Rs. 25 above Rs. 7,800).",
      "Correct: 1-yr SI = (33,800 - 26,000)/5 = Rs. 1,560 (6% overall). Alligation gives X:Y = (6-4):(9-6) = 2:3, so Y = (3/5) × 26,000 = Rs. 15,600.",
      "Incorrect: If Y = Rs. 15,700 and X = Rs. 10,300, 5-year SI = 4,635 + 3,140 = Rs. 7,775 (Rs. 25 below Rs. 7,800)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-11",
    "subject": "Mathematics",
    "topic": "Average",
    "question": "If the average of three consecutive even numbers is 270, find the largest of these numbers.",
    "options": [
      "272",
      "276",
      "270",
      "274"
    ],
    "correctAnswer": 0,
    "explanation": "Middle even number = 270, so the three numbers are 268, 270, 272 => largest = 272.",
    optionExplanations: [
      "Correct: For three consecutive even numbers, the average equals the middle term (270), so the numbers are 268, 270, 272 and the largest is 272.",
      "Incorrect: If 276 were the largest, the three consecutive even numbers would be 272, 274, 276 with average 274 instead of 270.",
      "Incorrect: 270 is the middle number (the average itself), not the largest.",
      "Incorrect: If 274 were the largest, the three consecutive even numbers would be 270, 272, 274 with average 272 instead of 270."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-12",
    "subject": "Mathematics",
    "topic": "Mixture & Alligation",
    "question": "280 litres of a mixture of milk and water contains 60% water. How much water should be added so that the mixture has 80% water? (In litres)",
    "options": [
      "282",
      "280",
      "286",
      "284"
    ],
    "correctAnswer": 1,
    "explanation": "Milk = 40% of 280 = 112 L (becomes 20% of new mixture). New volume = 112 / 0.20 = 560 L. Water added = 560 - 280 = 280 litres.",
    optionExplanations: [
      "Incorrect: Adding 282 L makes water 450 L in 562 L total (≈80.07% water, 2 L more than required).",
      "Correct: Milk = 40% of 280 = 112 L (becomes 20% of new mixture). New volume = 112/0.20 = 560 L, so water added = 560 - 280 = 280 L.",
      "Incorrect: Adding 286 L makes water 454 L in 566 L total (≈80.21% water, 6 L more than required).",
      "Incorrect: Adding 284 L makes water 452 L in 564 L total (≈80.14% water, 4 L more than required)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-13",
    "subject": "Mathematics",
    "topic": "Time & Work",
    "question": "A can do a piece of work in 2175 days. B is 25% more efficient than A. Find the number of days taken by B to do the same piece of work.",
    "options": [
      "1760",
      "1740",
      "1730",
      "1750"
    ],
    "correctAnswer": 1,
    "explanation": "Since B is 25% more efficient than A, the efficiency ratio A:B is 4:5 and time ratio is 5:4. Hence B takes 2,175 × (4/5) = 1,740 days.",
    optionExplanations: [
      "Incorrect: At 1.25× A's rate, 1,760 days corresponds to A taking 1,760 × 1.25 = 2,200 days (25 days over 2,175).",
      "Correct: B's efficiency is 1.25 = 5/4 times A's, so B finishes in 2,175 / 1.25 = 1,740 days.",
      "Incorrect: At 1.25× A's rate, 1,730 days corresponds to A taking 2,162.5 days (12.5 days under 2,175).",
      "Incorrect: At 1.25× A's rate, 1,750 days corresponds to A taking 2,187.5 days (12.5 days over 2,175)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-14",
    "subject": "Mathematics",
    "topic": "Average",
    "question": "If the average marks of three classes of 75, 80 and 85 students are 75, 80, 85 respectively, find the average marks of all the students. (Approximately)",
    "options": [
      "80.20",
      "82.20",
      "84.20",
      "86.20"
    ],
    "correctAnswer": 0,
    "explanation": "Ratio = 15:16:17 (sum = 48). Weighted average = (15*75 + 16*80 + 17*85)/48 = (1125 + 1280 + 1445)/48 = 3850 / 48 = 80.208 -> 80.20.",
    optionExplanations: [
      "Correct: Student ratio is 15:16:17 (sum 48), so weighted mean = (15×75 + 16×80 + 17×85)/48 = 3,850/48 = 1,925/24 ≈ 80.208 (truncated option 80.20).",
      "Incorrect: An average of 82.20 across 240 students requires 19,728 total marks, which is 478 marks above the actual 19,250.",
      "Incorrect: An average of 84.20 across 240 students requires 20,208 total marks, which is 958 marks above the actual 19,250.",
      "Incorrect: 86.20 exceeds even the highest class average (85), which is impossible for a weighted mean."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-15",
    "subject": "Mathematics",
    "topic": "Probability",
    "question": "From a group of 31 men and 19 women, 3 persons are selected at random. Find the probability that out of the selected three persons, two are women and one is a man. (Approximately in %)",
    "options": [
      "27.04",
      "33.04",
      "31.04",
      "29.04"
    ],
    "correctAnswer": 0,
    "explanation": "P = (19C2 * 31C1) / 50C3 = (171 * 31) / 19600 = 5301 / 19600 = 27.04%.",
    optionExplanations: [
      "Correct: P = (19C2 × 31C1) / 50C3 = (171 × 31) / 19,600 = 5,301 / 19,600 ≈ 27.046%, matching the truncated option 27.04%.",
      "Incorrect: 33.04% is about 6.00 percentage points above the exact probability (27.046%).",
      "Incorrect: 31.04% is about 4.00 percentage points above the exact probability (27.046%).",
      "Incorrect: 29.04% is about 2.00 percentage points above the exact probability (27.046%)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-16",
    "subject": "Mathematics",
    "topic": "Time, Speed & Distance",
    "question": "Q completes a journey in 81 hours. She travels first half of the journey at the rate of 78 kmph and second half at the rate of 84 kmph. Find the total distance of the entire journey. (In km)",
    "options": [
      "6772",
      "6662",
      "6552",
      "6442"
    ],
    "correctAnswer": 2,
    "explanation": "D/(2*78) + D/(2*84) = 81 => (D/2) * (162 / 6552) = 81 => D = 6552 km.",
    optionExplanations: [
      "Incorrect: A total distance of 6,772 km (3,386 km each half) takes 3,386/78 + 3,386/84 ≈ 83.72 hours instead of 81 hours.",
      "Incorrect: A total distance of 6,662 km (3,331 km each half) takes 3,331/78 + 3,331/84 ≈ 82.36 hours instead of 81 hours.",
      "Correct: D/(2×78) + D/(2×84) = 81 simplifies to D × 162/13,104 = 81, giving D = 6,552 km (42 hr + 39 hr = 81 hr).",
      "Incorrect: A total distance of 6,442 km (3,221 km each half) takes 3,221/78 + 3,221/84 ≈ 79.64 hours instead of 81 hours."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-17",
    "subject": "Mathematics",
    "topic": "Ratio & Proportion",
    "question": "If 18a = 19b and 21b = 18c, find a:b:c.",
    "options": [
      "18:19:21",
      "21:18:19",
      "18:21:19",
      "19:18:21"
    ],
    "correctAnswer": 3,
    "explanation": "a/b = 19/18 and b/c = 18/21 => a : b : c = 19 : 18 : 21.",
    optionExplanations: [
      "Incorrect: For 18:19:21, 18a = 324 while 19b = 361, violating 18a = 19b (a and b are swapped).",
      "Incorrect: For 21:18:19, 18a = 378 != 342 = 19b and 21b = 378 != 342 = 18c (the ratio is reversed).",
      "Incorrect: For 18:21:19, 18a = 324 != 399 = 19b and 21b = 441 != 342 = 18c.",
      "Correct: 18a = 19b gives a:b = 19:18 and 21b = 18c gives b:c = 18:21; matching b = 18 gives a:b:c = 19:18:21."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-18",
    "subject": "Mathematics",
    "topic": "Average",
    "question": "The average weight of all the 11 players of Real Madrid is 71 kg. If the average of first six light weight players of Real Madrid is 69 kg and that of the six heavy weight players of Real Madrid is 73 kg, find the weight of the player which lies in the sixth position in the list of players when all the 11 players of Real Madrid are arranged in the order of increasing or decreasing weights. (In kg)",
    "options": [
      "73",
      "77",
      "75",
      "71"
    ],
    "correctAnswer": 3,
    "explanation": "6th player = (6*69 + 6*73) - 11*71 = 852 - 781 = 71 kg.",
    optionExplanations: [
      "Incorrect: 73 kg is 2 kg above the exact 6th player weight of 71 kg (852 - 781 = 71).",
      "Incorrect: 77 kg is 6 kg above the exact 6th player weight of 71 kg.",
      "Incorrect: 75 kg is 4 kg above the exact 6th player weight of 71 kg.",
      "Correct: 6th player = (6×69 + 6×73) - 11×71 = (414 + 438) - 781 = 852 - 781 = 71 kg."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-19",
    "subject": "Mathematics",
    "topic": "Compound & Simple Interest",
    "question": "The difference between simple interest and compound interest at the same rate for Rs.5700 for 2 years is Rs.57. Find the rate of interest.",
    "options": [
      "20%",
      "15%",
      "5%",
      "10%"
    ],
    "correctAnswer": 3,
    "explanation": "57 = 5700 * (R/100)^2 => (R/100)^2 = 1/100 => R = 10%.",
    optionExplanations: [
      "Incorrect: At 20% p.a., the 2-year CI - SI difference on Rs. 5,700 is 5,700 × (0.20)^2 = Rs. 228, not Rs. 57.",
      "Incorrect: At 15% p.a., the 2-year CI - SI difference on Rs. 5,700 is 5,700 × (0.15)^2 = Rs. 128.25, not Rs. 57.",
      "Incorrect: At 5% p.a., the 2-year CI - SI difference on Rs. 5,700 is 5,700 × (0.05)^2 = Rs. 14.25, not Rs. 57.",
      "Correct: Using CI - SI = P(R/100)^2 for 2 years gives 57 = 5,700 × (R/100)^2, so (R/100)^2 = 1/100 and R = 10%."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-20",
    "subject": "Mathematics",
    "topic": "Average",
    "question": "If the arithmetic mean of 13 observations 427, 428, 430, 421, 429, 423, 425, 420, 428, 429, X, 423, 427 is 414. Find the value of \"X\" in the observations.",
    "options": [
      "276",
      "274",
      "278",
      "272"
    ],
    "correctAnswer": 3,
    "explanation": "Total = 13 * 414 = 5382. Sum of known 12 numbers = 5110. X = 5382 - 5110 = 272.",
    optionExplanations: [
      "Incorrect: X = 276 gives total 5,110 + 276 = 5,386, yielding a mean of ≈414.31 instead of 414.",
      "Incorrect: X = 274 gives total 5,110 + 274 = 5,384, yielding a mean of ≈414.15 instead of 414.",
      "Incorrect: X = 278 gives total 5,110 + 278 = 5,388, yielding a mean of ≈414.46 instead of 414.",
      "Correct: Required total = 13 × 414 = 5,382; known 12 values sum to 5,110, so X = 5,382 - 5,110 = 272."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-21",
    "subject": "Mathematics",
    "topic": "Average",
    "question": "The average of 11 numbers is 116.9. If the average of first six is 116.3 and that of the last six is 117.5, then the sixth number is:",
    "options": [
      "112.9",
      "116.9",
      "110.9",
      "114.9"
    ],
    "correctAnswer": 1,
    "explanation": "6th number = (6*116.3 + 6*117.5) - 11*116.9 = 1402.8 - 1285.9 = 116.9.",
    optionExplanations: [
      "Incorrect: 112.9 is 4.0 below the exact 6th number 116.9 (since 116.3 and 117.5 are symmetric around 116.9).",
      "Correct: 6th number = (6×116.3 + 6×117.5) - 11×116.9 = (697.8 + 705.0) - 1,285.9 = 1,402.8 - 1,285.9 = 116.9.",
      "Incorrect: 110.9 is 6.0 below the exact 6th number 116.9.",
      "Incorrect: 114.9 is 2.0 below the exact 6th number 116.9."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-22",
    "subject": "Mathematics",
    "topic": "Simplification",
    "question": "What value should come in the place of question mark (?) in the following question? 657/900 - 557/900 + 457/900 = ?",
    "options": [
      "0.518888",
      "0.418888",
      "0.618888",
      "0.718888"
    ],
    "correctAnswer": 2,
    "explanation": "All three fractions share denominator 900, so (657 - 557 + 457) / 900 = 557 / 900 = 0.618888... (557/9 = 61 remainder 8).",
    optionExplanations: [
      "Incorrect: 0.518888... equals 467/900, which is 0.10 lower than the exact sum 557/900.",
      "Incorrect: 0.418888... equals 377/900, which is 0.20 lower than the exact sum 557/900.",
      "Correct: (657 - 557 + 457)/900 = 557/900 = 0.618888... (matching 0.618888).",
      "Incorrect: 0.718888... equals 647/900, which is 0.10 higher than the exact sum 557/900."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-23",
    "subject": "Mathematics",
    "topic": "Mixture & Alligation",
    "question": "Milk and water are in the ratio of 3:2 in a mixture of 150 liters. How much water should be added so that the ratio of milk and water becomes 2:3? (In litres)",
    "options": [
      "81",
      "77",
      "75",
      "79"
    ],
    "correctAnswer": 2,
    "explanation": "Milk = 90 L, Water = 60 L. For 2:3 ratio, Water = (3/2)*90 = 135 L. Water added = 135 - 60 = 75 litres.",
    optionExplanations: [
      "Incorrect: Adding 81 L makes water 141 L, giving a milk-to-water ratio of 90:141 = 30:47 (6 L over 75 L).",
      "Incorrect: Adding 77 L makes water 137 L, giving a ratio of 90:137 instead of 2:3 (2 L over 75 L).",
      "Correct: Milk = 90 L and water = 60 L. For a 2:3 ratio, water must be (3/2)×90 = 135 L, so water added = 135 - 60 = 75 L.",
      "Incorrect: Adding 79 L makes water 139 L, giving a ratio of 90:139 instead of 2:3 (4 L over 75 L)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-24",
    "subject": "Mathematics",
    "topic": "Partnership",
    "question": "Three friends A, B, C invested in a business in the ratio of 3:2:6. After 6 months, C withdraw half his capital. If the total profit earned for the year is Rs.53010, then find the profit earned by A. (In Rs.)",
    "options": [
      "17740",
      "16740",
      "19740",
      "18740"
    ],
    "correctAnswer": 1,
    "explanation": "A = 3*12 = 36, B = 2*12 = 24, C = 6*6 + 3*6 = 54. Ratio = 6 : 4 : 9 (sum = 19). A's profit = (6 / 19) * 53010 = 6 * 2790 = Rs. 16,740.",
    optionExplanations: [
      "Incorrect: Rs. 17,740 is Rs. 1,000 above A's actual 6/19 share (Rs. 16,740) and implies a total profit of about Rs. 56,177.",
      "Correct: Time-weighted ratio is A:B:C = 3×12 : 2×12 : (6×6 + 3×6) = 36:24:54 = 6:4:9 (sum 19). A's share = (6/19)×53,010 = 6×2,790 = Rs. 16,740.",
      "Incorrect: Rs. 19,740 is Rs. 3,000 above A's Rs. 16,740 share (for comparison, B gets Rs. 11,160 and C gets Rs. 25,110).",
      "Incorrect: Rs. 18,740 is Rs. 2,000 above A's actual Rs. 16,740 share."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-25",
    "subject": "Mathematics",
    "topic": "Simplification",
    "question": "0.126 x 0.0232 is equal to:",
    "options": [
      "0.0029332",
      "0.0029232",
      "0.0029432",
      "0.0029132"
    ],
    "correctAnswer": 1,
    "explanation": "126 * 232 = 29232; 3 + 4 = 7 decimal places => 0.0029232.",
    optionExplanations: [
      "Incorrect: 0.0029332 corresponds to a product of 29,332, which is 100 higher than 126 × 232 = 29,232.",
      "Correct: 126 × 232 = 29,232, and with 3 + 4 = 7 decimal places the product is 0.0029232.",
      "Incorrect: 0.0029432 corresponds to a product of 29,432, which is 200 higher than 126 × 232 = 29,232.",
      "Incorrect: 0.0029132 corresponds to a product of 29,132, which is 100 lower than 126 × 232 = 29,232."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-26",
    "subject": "Mathematics",
    "topic": "Fractions",
    "question": "Find the fraction of 0.5055555...",
    "options": [
      "455/900",
      "453/900",
      "457/900",
      "555/900"
    ],
    "correctAnswer": 0,
    "explanation": "Let x = 0.5055555...; then 1,000x - 100x = 505.5555... - 50.5555... = 455, so x = 455/900 (= 91/180).",
    optionExplanations: [
      "Correct: For the mixed recurring decimal 0.50(5), the fraction is (505 - 50)/900 = 455/900 = 91/180 = 0.5055555...",
      "Incorrect: 453/900 equals 0.5033333..., which subtracts 52 instead of the non-repeating part 50 from 505.",
      "Incorrect: 457/900 equals 0.5077777..., which subtracts 48 instead of 50 from 505.",
      "Incorrect: 555/900 equals 0.6166666..., which is 100/900 higher than 455/900 (fails to subtract 50 correctly)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-27",
    "subject": "Mathematics",
    "topic": "Simple Interest",
    "question": "Find the simple interest on Rs.12200 at 45% per annum for 6 months. (In Rs)",
    "options": [
      "2745",
      "2845",
      "2645",
      "2545"
    ],
    "correctAnswer": 0,
    "explanation": "SI = (12200 * 45 * 0.5) / 100 = 122 * 22.5 = Rs. 2745.",
    optionExplanations: [
      "Correct: With T = 6 months = 0.5 year, SI = (12,200 × 45 × 0.5) / 100 = 122 × 22.5 = Rs. 2,745.",
      "Incorrect: Rs. 2,845 is Rs. 100 above Rs. 2,745, corresponding to ~46.64% p.a. over 6 months instead of 45%.",
      "Incorrect: Rs. 2,645 is Rs. 100 below Rs. 2,745, corresponding to ~43.36% p.a. over 6 months instead of 45%.",
      "Incorrect: Rs. 2,545 is Rs. 200 below Rs. 2,745, corresponding to ~41.72% p.a. over 6 months instead of 45%."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-28",
    "subject": "Mathematics",
    "topic": "Time & Work",
    "question": "A can do a piece of work in 82 days, B can do in 123 days and C can do the same work alone in 164 days. If, on the first day, A worked alone and on the second day, B and C worked together and on the third day, A and C worked together and if they repeat the cycle, then in how many days, the total work can be completed?",
    "options": [
      "61(2/7)",
      "63(2/7)",
      "67(2/7)",
      "65(2/7)"
    ],
    "correctAnswer": 2,
    "explanation": "LCM(82, 123, 164) = 492. Rates: A=6, B=4, C=3. 3-day cycle = 6 + 7 + 9 = 22 units. 22 cycles (66 days) = 484 units. Day 67 (A): +6 = 490. Remaining 2 units by B+C (7/day) = 2/7 day => 67(2/7) days.",
    optionExplanations: [
      "Incorrect: 20 cycles (60 days) finish 440 units; Day 61 (A = 6) + 2/7 of Day 62 (B+C = 7) totals only 448 units (44 short of 492).",
      "Incorrect: 21 cycles (63 days) finish 462 units; adding 2/7 of Day 64 (A = 6) totals ~463.71 units (~28.29 short of 492).",
      "Correct: LCM(82, 123, 164) = 492 with A=6, B=4, C=3. Each 3-day cycle (A, B+C, A+C) does 6+7+9 = 22 units. After 22 cycles (66 days = 484 units) and Day 67 (A = 6 → 490), B+C finish the last 2 units in 2/7 day, totaling 67(2/7) days.",
      "Incorrect: 21 cycles (63 days = 462) plus Day 64 (A = 6) and Day 65 (B+C = 7) reach 475; adding 2/7 of Day 66 (A+C = 9) totals ~477.57 units (~14.43 short of 492)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-29",
    "subject": "Mathematics",
    "topic": "Simple Interest",
    "question": "A sum of money invested at simple interest triples itself in 19 years. In how many years will it become 21 times itself at the same rate of interest?",
    "options": [
      "195",
      "190",
      "197",
      "185"
    ],
    "correctAnswer": 1,
    "explanation": "2P interest in 19 years => for 21 times (20P interest = 10 * 2P): 10 * 19 = 190 years.",
    optionExplanations: [
      "Incorrect: At the same SI rate (2P per 19 years), 195 years earns ~20.53P interest, making the amount ~21.53 times principal (5 years over).",
      "Correct: Tripling means earning 2P interest in 19 years. Becoming 21 times requires 20P interest (10 × 2P), taking 10 × 19 = 190 years.",
      "Incorrect: 197 years earns ~20.74P interest, making the amount ~21.74 times principal (7 years over).",
      "Incorrect: 185 years earns ~19.47P interest, making the amount ~20.47 times principal (5 years short)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-30",
    "subject": "Mathematics",
    "topic": "Mixture & Alligation",
    "question": "In what ratio must a grocer mix two varieties of pulses costing Rs.72 and Rs.96 per kg respectively so as to get a mixture worth Rs.83 per kg?",
    "options": [
      "11:13",
      "13:10",
      "10:13",
      "13:11"
    ],
    "correctAnswer": 3,
    "explanation": "By alligation with cheaper = Rs. 72/kg, dearer = Rs. 96/kg, and mean = Rs. 83/kg, the required ratio is (96 - 83) : (83 - 72) = 13 : 11.",
    optionExplanations: [
      "Incorrect: 11:13 reverses the alligation differences and yields a mixture priced at (11×72 + 13×96)/24 = Rs. 85/kg.",
      "Incorrect: Mixing in ratio 13:10 gives (13×72 + 10×96)/23 ≈ Rs. 82.43/kg instead of Rs. 83/kg.",
      "Incorrect: Mixing in ratio 10:13 gives (10×72 + 13×96)/23 ≈ Rs. 85.57/kg instead of Rs. 83/kg.",
      "Correct: Alligation gives (96 - 83) : (83 - 72) = 13 : 11 (check: (13×72 + 11×96)/24 = 1,992/24 = Rs. 83/kg)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-31",
    "subject": "Mathematics",
    "topic": "Discount",
    "question": "What is the difference between a discount of 25% on Rs.22000 and two successive discounts of 15% and 10% on the same amount? (In Rs.)",
    "options": [
      "300",
      "330",
      "310",
      "320"
    ],
    "correctAnswer": 1,
    "explanation": "Successive discount = 15 + 10 - 1.5 = 23.5%. Difference = 1.5% of 22000 = Rs. 330.",
    optionExplanations: [
      "Incorrect: Rs. 300 is Rs. 30 below the actual difference of Rs. 330 (~1.36% of Rs. 22,000 instead of 1.5%).",
      "Correct: Successive discounts of 15% and 10% equal 15 + 10 - (15×10)/100 = 23.5%. Difference from 25% = 1.5% of Rs. 22,000 = Rs. 330.",
      "Incorrect: Rs. 310 is Rs. 20 below the actual difference of Rs. 330 (~1.41% of Rs. 22,000 instead of 1.5%).",
      "Incorrect: Rs. 320 is Rs. 10 below the actual difference of Rs. 330 (~1.45% of Rs. 22,000 instead of 1.5%)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-32",
    "subject": "Mathematics",
    "topic": "Compound & Simple Interest",
    "question": "Simple interest on a sum at 20% per annum for 2 years is Rs.560. Find the amount under compound interest on the same sum for the same period and same rate of interest. (In Rs)",
    "options": [
      "2016",
      "2036",
      "2006",
      "2026"
    ],
    "correctAnswer": 0,
    "explanation": "40% of P = 560 => P = Rs. 1400. CI Amount = 1400 * (1.2)^2 = 1400 * 1.44 = Rs. 2016.",
    optionExplanations: [
      "Correct: SI = 40% of P = 560 gives P = Rs. 1,400. Compound amount = 1,400 × (1.20)^2 = 1,400 × 1.44 = Rs. 2,016.",
      "Incorrect: Rs. 2,036 is Rs. 20 above Rs. 2,016 (implies a 2-year CI - SI difference of Rs. 76 instead of Rs. 56 on SI amount Rs. 1,960).",
      "Incorrect: Rs. 2,006 is Rs. 10 below Rs. 2,016 (implies a CI - SI difference of Rs. 46 instead of Rs. 56).",
      "Incorrect: Rs. 2,026 is Rs. 10 above Rs. 2,016 (implies a CI - SI difference of Rs. 66 instead of Rs. 56)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-33",
    "subject": "Mathematics",
    "topic": "Probability",
    "question": "A five digit number is formed with the digits 5, 6, 7, 8 and 9 without repetition. Find the probability that the number is divisible by 5.",
    "options": [
      "4/5",
      "3/5",
      "2/5",
      "1/5"
    ],
    "correctAnswer": 3,
    "explanation": "Only digit 5 at units place makes the number divisible by 5 => P = 1/5.",
    optionExplanations: [
      "Incorrect: 4/5 (96/120) is the probability that the number is NOT divisible by 5 (ending in 6, 7, 8, or 9).",
      "Incorrect: 3/5 (72/120) is the probability of forming an odd number (ending in 5, 7, or 9), not specifically a multiple of 5.",
      "Incorrect: 2/5 (48/120) is the probability of forming an even number (ending in 6 or 8) or assumes two qualifying units digits such as 0 and 5.",
      "Correct: Only digit 5 at the units place makes the number divisible by 5 (1 choice out of 5 digits), giving 4!/5! = 24/120 = 1/5."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-34",
    "subject": "Mathematics",
    "topic": "Mixture & Alligation",
    "question": "A can contains 108 litres of rose milk at Rs.22.5 per litre. How much water which is free of cost must be added to this can so that the cost of rose milk reduces to Rs.18 per litre? (In litres)",
    "options": [
      "29",
      "31",
      "33",
      "27"
    ],
    "correctAnswer": 3,
    "explanation": "Total cost = 108 * 22.5 = Rs. 2430. New volume = 2430 / 18 = 135 litres. Water added = 135 - 108 = 27 litres.",
    optionExplanations: [
      "Incorrect: Adding 29 L brings total volume to 137 L, reducing cost to 2,430/137 ≈ Rs. 17.74/L instead of Rs. 18/L.",
      "Incorrect: Adding 31 L brings total volume to 139 L, reducing cost to 2,430/139 ≈ Rs. 17.48/L instead of Rs. 18/L.",
      "Incorrect: Adding 33 L brings total volume to 141 L, reducing cost to 2,430/141 ≈ Rs. 17.23/L instead of Rs. 18/L.",
      "Correct: Total cost = 108 × 22.5 = Rs. 2,430; at Rs. 18/L the volume must be 2,430/18 = 135 L, so water added = 135 - 108 = 27 L."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-35",
    "subject": "Mathematics",
    "topic": "Time & Work",
    "question": "2 men and 3 boys can do a piece of work in 765 days while 3 men and 2 boys can do the same work in 612 days. In how many days can 5 men and 5 boy do the work?",
    "options": [
      "310",
      "330",
      "340",
      "320"
    ],
    "correctAnswer": 2,
    "explanation": "765(2M + 3B) = 612(3M + 2B) => 5(2M + 3B) = 4(3M + 2B) => 2M = 7B => M=3.5, B=1. Total work = 765 * 10 = 7650. 5M + 5B = 22.5/day. Days = 7650 / 22.5 = 340 days.",
    optionExplanations: [
      "Incorrect: At the combined rate of 22.5 units/day for 5M + 5B, 310 days completes only 6,975 units (675 short of 7,650).",
      "Incorrect: At 22.5 units/day, 330 days completes only 7,425 units (225 short of 7,650).",
      "Correct: 765(2M+3B) = 612(3M+2B) simplifies to 5(2M+3B) = 4(3M+2B), so 2M = 7B (M=3.5, B=1). Total work = 765×10 = 7,650; 5M+5B = 22.5/day, taking 7,650/22.5 = 340 days.",
      "Incorrect: At 22.5 units/day, 320 days completes only 7,200 units (450 short of 7,650)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-36",
    "subject": "Mathematics",
    "topic": "Partnership",
    "question": "Akash and Babu started a partnership business investing some amount in the ratio of 4: 7. Charan joined them after six months with an amount equal to that of Babu. In what proportion should the profit at the end of one year be distributed among Akash, Babu and Charan?",
    "options": [
      "8:7:14",
      "7:8:14",
      "8:14:7",
      "14:7:8"
    ],
    "correctAnswer": 2,
    "explanation": "Akash = 4*12 = 48, Babu = 7*12 = 84, Charan = 7*6 = 42. Dividing by 6 gives 8 : 14 : 7.",
    optionExplanations: [
      "Incorrect: 8:7:14 swaps Babu and Charan, wrongly giving Charan twice Babu's share even though Charan invested for half the year.",
      "Incorrect: 7:8:14 assigns Charan's ratio (7) to Akash, Akash's (8) to Babu, and Babu's (14) to Charan.",
      "Correct: Capital × time gives Akash = 4×12 = 48, Babu = 7×12 = 84, and Charan = 7×6 = 42. Dividing by 6 yields 8 : 14 : 7.",
      "Incorrect: 14:7:8 assigns Babu's share (14) to Akash and misaligns all three partners' capital-time products."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-37",
    "subject": "Mathematics",
    "topic": "Problems on Trains",
    "question": "A train takes 59 seconds to cross a bridge of length 55 m. If the same train takes 54 seconds to cross a man standing on the bridge, find the length of the train. (In m)",
    "options": [
      "584",
      "594",
      "564",
      "574"
    ],
    "correctAnswer": 1,
    "explanation": "Speed = 55 / (59 - 54) = 11 m/s. Train length = 11 * 54 = 594 m.",
    optionExplanations: [
      "Incorrect: At 11 m/s, a 584 m train takes 584/11 ≈ 53.09 s to pass the man (10 m short of 594 m).",
      "Correct: Extra 59 - 54 = 5 s covers the 55 m bridge, so speed = 55/5 = 11 m/s and train length = 11 × 54 = 594 m.",
      "Incorrect: At 11 m/s, a 564 m train takes 564/11 ≈ 51.27 s to pass the man (30 m short of 594 m).",
      "Incorrect: At 11 m/s, a 574 m train takes 574/11 ≈ 52.18 s to pass the man (20 m short of 594 m)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-38",
    "subject": "Mathematics",
    "topic": "Simplification",
    "question": "45/8 divided by 2 is:",
    "options": [
      "2.8125",
      "2.9125",
      "2.6125",
      "2.7125"
    ],
    "correctAnswer": 0,
    "explanation": "Dividing 45/8 by 2 multiplies the denominator by 2: (45/8) / 2 = 45/16 = 2 + 13/16 = 2.8125.",
    optionExplanations: [
      "Correct: (45/8) / 2 = 45/16 = 2.8125 (check: 2.8125 × 16 = 45).",
      "Incorrect: 2.9125 × 16 = 46.6, which is 0.10 above the exact quotient 2.8125.",
      "Incorrect: 2.6125 × 16 = 41.8, which is 0.20 below the exact quotient 2.8125.",
      "Incorrect: 2.7125 × 16 = 43.4, which is 0.10 below the exact quotient 2.8125."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-39",
    "subject": "Mathematics",
    "topic": "Mixture & Profit",
    "question": "XYZ mixes 48 kg of rice worth Rs.55 per kg with 52 kg of rice worth Rs.75 per kg. At what rate should he sell the mixture to gain 20%? (In Rs.)",
    "options": [
      "78.48",
      "82.48",
      "80.48",
      "84.48"
    ],
    "correctAnswer": 0,
    "explanation": "Total CP = 48*55 + 52*75 = 2640 + 3900 = 6540 for 100 kg => CP/kg = Rs. 65.40. SP/kg = 65.40 * 1.20 = Rs. 78.48.",
    optionExplanations: [
      "Correct: Total CP = 48×55 + 52×75 = 2,640 + 3,900 = Rs. 6,540 for 100 kg (Rs. 65.40/kg). For 20% gain, SP = 65.40 × 1.20 = Rs. 78.48/kg.",
      "Incorrect: Selling at Rs. 82.48/kg against CP Rs. 65.40/kg gives a profit of ~26.12% (Rs. 4 above Rs. 78.48).",
      "Incorrect: Selling at Rs. 80.48/kg against CP Rs. 65.40/kg gives a profit of ~23.06% (Rs. 2 above Rs. 78.48).",
      "Incorrect: Selling at Rs. 84.48/kg against CP Rs. 65.40/kg gives a profit of ~29.17% (Rs. 6 above Rs. 78.48)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-40",
    "subject": "Mathematics",
    "topic": "Percentage & Tax",
    "question": "The printed price of a system monitor is Rs.15500. If a sales tax of 8% is realised from the buyer, find the price at which the system monitor is sold. (In Rs.)",
    "options": [
      "16740",
      "16780",
      "16800",
      "16760"
    ],
    "correctAnswer": 0,
    "explanation": "At 8% sales tax on a printed price of Rs. 15,500, tax = 0.08 × 15,500 = Rs. 1,240. Selling price = 15,500 + 1,240 = Rs. 16,740.",
    optionExplanations: [
      "Correct: 8% tax on Rs. 15,500 is Rs. 1,240, so final selling price = 15,500 + 1,240 = Rs. 16,740.",
      "Incorrect: Rs. 16,780 adds Rs. 1,280 (~8.26% tax), which is Rs. 40 above the 8% tax selling price.",
      "Incorrect: Rs. 16,800 adds Rs. 1,300 (~8.39% tax), which is Rs. 60 above the 8% tax selling price.",
      "Incorrect: Rs. 16,760 adds Rs. 1,260 (~8.13% tax), which is Rs. 20 above the 8% tax selling price."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-41",
    "subject": "Mathematics",
    "topic": "Percentage & Tax",
    "question": "The price of a CPU is Rs.19266 inclusive of sales tax. If the rate of sales tax is 14%, find the printed price of the CPU. (In Rs.)",
    "options": [
      "16900",
      "16800",
      "16700",
      "16600"
    ],
    "correctAnswer": 0,
    "explanation": "Since Rs. 19,266 includes 14% sales tax (114% of printed price), Printed Price = 19,266 / 1.14 = Rs. 16,900.",
    optionExplanations: [
      "Correct: Printed price = 19,266 / 1.14 = Rs. 16,900 (check: 16,900 + 14% tax Rs. 2,366 = Rs. 19,266).",
      "Incorrect: Adding 14% tax to Rs. 16,800 gives Rs. 19,152 (Rs. 114 below Rs. 19,266).",
      "Incorrect: Adding 14% tax to Rs. 16,700 gives Rs. 19,038 (Rs. 228 below Rs. 19,266).",
      "Incorrect: Adding 14% tax to Rs. 16,600 gives Rs. 18,924 (Rs. 342 below Rs. 19,266)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-42",
    "subject": "Mathematics",
    "topic": "Time, Speed & Distance",
    "question": "If a traveller covers a distance of 8225 metres in 47 seconds, find the speed of the traveller. (in kmph)",
    "options": [
      "640",
      "620",
      "630",
      "610"
    ],
    "correctAnswer": 2,
    "explanation": "Speed = (8225 / 47) * (18 / 5) = 175 * 3.6 = 630 kmph.",
    optionExplanations: [
      "Incorrect: 640 kmph (~177.78 m/s) covers ~8,355.56 m in 47 seconds rather than 8,225 m.",
      "Incorrect: 620 kmph (~172.22 m/s) covers ~8,094.44 m in 47 seconds rather than 8,225 m.",
      "Correct: Speed = 8,225/47 = 175 m/s; converting to kmph gives 175 × (18/5) = 35 × 18 = 630 kmph.",
      "Incorrect: 610 kmph (~169.44 m/s) covers ~7,963.89 m in 47 seconds rather than 8,225 m."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-43",
    "subject": "Mathematics",
    "topic": "Mensuration",
    "question": "The length, breadth and height of a room in the shape of a cuboid are increased by 15%, 20% and 30% respectively. Find the percentage change in the volume of the cuboid.",
    "options": [
      "79.4% increase",
      "83.4% increase",
      "79.4% decrease",
      "83.4% decrease"
    ],
    "correctAnswer": 0,
    "explanation": "Multiplier = 1.15 * 1.20 * 1.30 = 1.794 => 79.4% increase.",
    optionExplanations: [
      "Correct: Volume multiplier = 1.15 × 1.20 × 1.30 = 1.38 × 1.30 = 1.794, giving a 79.4% increase.",
      "Incorrect: An 83.4% increase corresponds to a multiplier of 1.834, which is 4.0 percentage points above 79.4%.",
      "Incorrect: All three dimensions increase, so volume must increase rather than decrease by 79.4%.",
      "Incorrect: This is wrong in both magnitude (4.0 percentage points off) and direction (decrease instead of increase)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-44",
    "subject": "Mathematics",
    "topic": "Time & Work",
    "question": "Antonio can finish a work in 66 days and Brady can do the same work in 132 days. On working together, they will complete the same work in how many days?",
    "options": [
      "44",
      "46",
      "50",
      "48"
    ],
    "correctAnswer": 0,
    "explanation": "With total work = LCM(66, 132) = 132 units, Antonio does 2 units/day and Brady does 1 unit/day, so together they finish in 132 / 3 = 44 days.",
    optionExplanations: [
      "Correct: 1/T = 1/66 + 1/132 = 3/132 = 1/44, so together they complete the work in 44 days.",
      "Incorrect: At a combined rate of 3 units/day (of 132), 46 days covers 138 units (6 units over).",
      "Incorrect: At 3 units/day, 50 days covers 150 units (18 units over).",
      "Incorrect: At 3 units/day, 48 days covers 144 units (12 units over)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-45",
    "subject": "Mathematics",
    "topic": "Percentage",
    "question": "Srithar donates 18% of his savings to an old age home, 18% of the savings to an orphanage and 18% of his savings to foundations for medical help. The remaining amount Rs.9200 of savings is deposited in bank. Find the salary of Srithar, if 80% of the salary is his savings amount. (In Rs.)",
    "options": [
      "20000",
      "35000",
      "25000",
      "40000"
    ],
    "correctAnswer": 2,
    "explanation": "Remaining savings = 100 - 54 = 46% of savings = 9200 => Savings = Rs. 20,000. Salary = 20000 / 0.80 = Rs. 25,000.",
    optionExplanations: [
      "Incorrect: Rs. 20,000 is Srithar's total savings (80% of salary), not his full salary.",
      "Incorrect: A salary of Rs. 35,000 gives Rs. 28,000 savings and 46% remaining = Rs. 12,880 (Rs. 3,680 above Rs. 9,200).",
      "Correct: Total donated = 18% + 18% + 18% = 54% of savings. Remaining 46% = Rs. 9,200 gives savings = Rs. 20,000; since savings = 80% of salary, salary = 20,000/0.80 = Rs. 25,000.",
      "Incorrect: A salary of Rs. 40,000 gives Rs. 32,000 savings and 46% remaining = Rs. 14,720 (Rs. 5,520 above Rs. 9,200)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-46",
    "subject": "Mathematics",
    "topic": "Statistics",
    "question": "In a moderately asymmetrical series, the values of arithmetic mean and median are 149 and 149.5 respectively. What is the value of the mode?",
    "options": [
      "152.5",
      "150.5",
      "154.5",
      "156.5"
    ],
    "correctAnswer": 1,
    "explanation": "Using the empirical formula Mode = 3(Median) - 2(Mean), we get Mode = 3(149.5) - 2(149) = 448.5 - 298 = 150.5.",
    optionExplanations: [
      "Incorrect: A mode of 152.5 is 2.0 above 150.5 (requiring a median of about 150.17 for a mean of 149).",
      "Correct: Mode = 3(149.5) - 2(149) = 448.5 - 298 = 150.5.",
      "Incorrect: A mode of 154.5 is 4.0 above 150.5 (requiring a median of about 150.83 for a mean of 149).",
      "Incorrect: A mode of 156.5 is 6.0 above 150.5 (requiring a median of 151.5 for a mean of 149)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-47",
    "subject": "Mathematics",
    "topic": "Average",
    "question": "The average height of 33 telecom towers which are arranged in an ascending order is 286 m. If the average height of first 16 telecom towers is 286 m and that of last 16 telecom towers is 286 m, then what is the height of 17th telecom tower? (In m)",
    "options": [
      "306",
      "276",
      "296",
      "286"
    ],
    "correctAnswer": 3,
    "explanation": "Total height of 33 towers = 33 × 286; subtracting first 16 (16 × 286) and last 16 (16 × 286) leaves the 17th tower = (33 - 32) × 286 = 286 m.",
    optionExplanations: [
      "Incorrect: A 306 m 17th tower raises the 33-tower total to 9,458 m (average ~286.61 m instead of 286 m).",
      "Incorrect: A 276 m 17th tower lowers the 33-tower total to 9,428 m (average ~285.70 m instead of 286 m).",
      "Incorrect: A 296 m 17th tower raises the 33-tower total to 9,448 m (average ~286.30 m instead of 286 m).",
      "Correct: 17th tower height = 33×286 - 16×286 - 16×286 = 286 m."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-48",
    "subject": "Mathematics",
    "topic": "Profit & Loss",
    "question": "A dealer bought a washing machine for Rs.19100 and sold at a gain of 5%. Find its selling price. (In Rs)",
    "options": [
      "20055",
      "21055",
      "22055",
      "23055"
    ],
    "correctAnswer": 0,
    "explanation": "At a 5% gain on CP = Rs. 19,100, profit = 0.05 × 19,100 = Rs. 955, so SP = 19,100 + 955 = Rs. 20,055.",
    optionExplanations: [
      "Correct: SP = 19,100 × 1.05 = 19,100 + 955 = Rs. 20,055 (5% gain).",
      "Incorrect: Rs. 21,055 yields a gain of Rs. 1,955 (~10.24%), Rs. 1,000 above the 5% gain price.",
      "Incorrect: Rs. 22,055 yields a gain of Rs. 2,955 (~15.47%), Rs. 2,000 above the 5% gain price.",
      "Incorrect: Rs. 23,055 yields a gain of Rs. 3,955 (~20.71%), Rs. 3,000 above the 5% gain price."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-49",
    "subject": "Mathematics",
    "topic": "Mixture & Alligation",
    "question": "A 595 litre of mixture contains milk and water in the ratio 17:18. How much milk must be added to the mixture so that it contains milk and water in the proportion of 3:2? (In litres)",
    "options": [
      "180",
      "170",
      "190",
      "160"
    ],
    "correctAnswer": 1,
    "explanation": "Milk = 17*17 = 289 L, Water = 18*17 = 306 L. For 3:2 ratio, Milk = (3/2)*306 = 459 L. Milk added = 459 - 289 = 170 litres.",
    optionExplanations: [
      "Incorrect: Adding 180 L makes milk 469 L against 306 L water, giving ratio 469:306 ≈ 1.533 instead of 1.5 (3:2).",
      "Correct: 1 part = 595/35 = 17 L, so milk = 289 L and water = 306 L. For 3:2 ratio, milk = (3/2)×306 = 459 L; milk added = 459 - 289 = 170 L.",
      "Incorrect: Adding 190 L makes milk 479 L against 306 L water, giving ratio 479:306 ≈ 1.565 instead of 1.5 (3:2).",
      "Incorrect: Adding 160 L makes milk 449 L against 306 L water, giving ratio 449:306 ≈ 1.467 instead of 1.5 (3:2)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-math-50",
    "subject": "Mathematics",
    "topic": "Percentage",
    "question": "What is 25% of 50% of 75% of 80% of 4520?",
    "options": [
      "329",
      "339",
      "359",
      "349"
    ],
    "correctAnswer": 1,
    "explanation": "0.25 * 0.50 * 0.75 * 0.80 * 4520 = 0.075 * 4520 = 339.",
    optionExplanations: [
      "Incorrect: 329 is 10 below 339 and fails divisibility by 3 (3+2+9 = 14), even though 75% (3/4) introduces factor 3.",
      "Correct: 0.25 × 0.50 × 0.75 × 0.80 = (1/4)(1/2)(3/4)(4/5) = 3/40 = 0.075, and 0.075 × 4,520 = 339.",
      "Incorrect: 359 is 20 above 339 and fails divisibility by 3 (3+5+9 = 17).",
      "Incorrect: 349 is 10 above 339 and fails divisibility by 3 (3+4+9 = 16)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-01",
    "subject": "Reasoning",
    "topic": "Alphabet Test",
    "question": "If every alternate letter starting from the left end of the word REPRODUCTION is written in capital letters, rest all are written in small letters, the new word thus formed is reversed, which letter will be fifth to the left of the letter third from the right?",
    "options": [
      "c",
      "d",
      "U",
      "o"
    ],
    "correctAnswer": 0,
    "explanation": "RePrOdUcTiOn reversed -> nOiTcUdOrPeR. 3rd from right (10th) - 5 = 5th from left = 'c'.",
    "optionExplanations": [
      "Correct (c): RePrOdUcTiOn reversed -> nOiTcUdOrPeR. 3rd from right (10th) - 5 = 5th from left = 'c'.",
      "Pattern Mismatch (d): \"d\" breaks the step-wise progression/positional rule; continuing the sequence gives \"c\" (RePrOdUcTiOn reversed -> nOiTcUdOrPeR. 3rd from right (10th) - 5 = 5th from left = 'c'.).",
      "Pattern Mismatch (U): \"U\" breaks the step-wise progression/positional rule; continuing the sequence gives \"c\" (RePrOdUcTiOn reversed -> nOiTcUdOrPeR. 3rd from right (10th) - 5 = 5th from left = 'c'.).",
      "Pattern Mismatch (o): \"o\" breaks the step-wise progression/positional rule; continuing the sequence gives \"c\" (RePrOdUcTiOn reversed -> nOiTcUdOrPeR. 3rd from right (10th) - 5 = 5th from left = 'c'.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-02",
    "subject": "Reasoning",
    "topic": "Alphanumeric Series",
    "question": "What will be written in the place of question mark in the given series? F6M13Z26E5?23",
    "options": [
      "W",
      "X",
      "Z",
      "Y"
    ],
    "correctAnswer": 0,
    "explanation": "Each letter is paired with its alphabetical position: F=6, M=13, Z=26, E=5, and 23 corresponds to W.",
    "optionExplanations": [
      "Correct (W): Each letter is paired with its alphabetical position: F=6, M=13, Z=26, E=5, and 23 corresponds to W.",
      "Pattern Mismatch (X): \"X\" breaks the step-wise progression/positional rule; continuing the sequence gives \"W\" (Each letter is paired with its alphabetical position: F=6, M=13, Z=26, E=5, and 23 corresponds to W.).",
      "Pattern Mismatch (Z): \"Z\" breaks the step-wise progression/positional rule; continuing the sequence gives \"W\" (Each letter is paired with its alphabetical position: F=6, M=13, Z=26, E=5, and 23 corresponds to W.).",
      "Pattern Mismatch (Y): \"Y\" breaks the step-wise progression/positional rule; continuing the sequence gives \"W\" (Each letter is paired with its alphabetical position: F=6, M=13, Z=26, E=5, and 23 corresponds to W.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-03",
    "subject": "Reasoning",
    "topic": "Statement & Conclusions",
    "question": "Statement: It rains every Monday. It rains today.\nConclusion:\ni) It must be a rainy season.\nii) Today is Monday\nChoose: (A) Only i (B) Only ii (C) Either (D) Neither (E) Both",
    "options": [
      "C",
      "A",
      "B",
      "D (Neither i nor ii follows)"
    ],
    "correctAnswer": 3,
    "explanation": "It can also rain on other days or outside rainy season (affirming the consequent fallacy) -> Neither i nor ii (D).",
    "optionExplanations": [
      "Incorrect (C): \"C\" does not satisfy the Statement & Conclusions conditions; \"D (Neither i nor ii follows)\" is verified because It can also rain on other days or outside rainy season (affirming the consequent fallacy) -> Neither i nor ii (D).",
      "Incorrect (A): \"A\" does not satisfy the Statement & Conclusions conditions; \"D (Neither i nor ii follows)\" is verified because It can also rain on other days or outside rainy season (affirming the consequent fallacy) -> Neither i nor ii (D).",
      "Incorrect (B): \"B\" does not satisfy the Statement & Conclusions conditions; \"D (Neither i nor ii follows)\" is verified because It can also rain on other days or outside rainy season (affirming the consequent fallacy) -> Neither i nor ii (D).",
      "Correct (D (Neither i nor ii follows)): It can also rain on other days or outside rainy season (affirming the consequent fallacy) -> Neither i nor ii (D)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-04",
    "subject": "Reasoning",
    "topic": "Order & Ranking",
    "question": "A stands in the 3rd position from the front of the queue and there are 3 persons between A and B. B stands after A. If the first two person are removed from the queue then what is the position of B from the front of the queue?",
    "options": [
      "6",
      "3",
      "4",
      "5"
    ],
    "correctAnswer": 3,
    "explanation": "B's original position = 3 + 3 + 1 = 7th. After removing first 2 persons, B = 7 - 2 = 5th.",
    "optionExplanations": [
      "Rank Calculation Mismatch (6): \"6\" miscounts boundary or intermediate positions; B's original position = 3 + 3 + 1 = 7th. After removing first 2 persons, B = 7 - 2 = 5th.",
      "Rank Calculation Mismatch (3): \"3\" miscounts boundary or intermediate positions; B's original position = 3 + 3 + 1 = 7th. After removing first 2 persons, B = 7 - 2 = 5th.",
      "Rank Calculation Mismatch (4): \"4\" miscounts boundary or intermediate positions; B's original position = 3 + 3 + 1 = 7th. After removing first 2 persons, B = 7 - 2 = 5th.",
      "Correct (5): B's original position = 3 + 3 + 1 = 7th. After removing first 2 persons, B = 7 - 2 = 5th."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-05",
    "subject": "Reasoning",
    "topic": "Inequalities",
    "question": "Statements: T < H < I > R > F = Y\nConclusion:\ni) R > Y\nii) I > Y\nChoose: (A) Only i (B) Only ii (C) Either (D) Neither (E) Both",
    "options": [
      "B",
      "E (Both i and ii follow)",
      "A",
      "C"
    ],
    "correctAnswer": 1,
    "explanation": "R > F = Y gives R > Y (i follows), and I > R > F = Y gives I > Y (ii follows) -> Both i and ii (E).",
    "optionExplanations": [
      "Incorrect (B): \"B\" does not satisfy the Inequalities conditions; \"E (Both i and ii follow)\" is verified because R > F = Y gives R > Y (i follows), and I > R > F = Y gives I > Y (ii follows) -> Both i and ii (E).",
      "Correct (E (Both i and ii follow)): R > F = Y gives R > Y (i follows), and I > R > F = Y gives I > Y (ii follows) -> Both i and ii (E).",
      "Incorrect (A): \"A\" does not satisfy the Inequalities conditions; \"E (Both i and ii follow)\" is verified because R > F = Y gives R > Y (i follows), and I > R > F = Y gives I > Y (ii follows) -> Both i and ii (E).",
      "Incorrect (C): \"C\" does not satisfy the Inequalities conditions; \"E (Both i and ii follow)\" is verified because R > F = Y gives R > Y (i follows), and I > R > F = Y gives I > Y (ii follows) -> Both i and ii (E)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-06",
    "subject": "Reasoning",
    "topic": "Letter Series",
    "question": "Find the next term in given series. GENERATION, ERAT, ENERATIO, RA, ?",
    "options": [
      "NERATI",
      "NERATIO",
      "RATIO",
      "ERATIO"
    ],
    "correctAnswer": 0,
    "explanation": "Odd terms drop 1 letter from both ends of the preceding odd term: GENERATION -> ENERATIO -> NERATI.",
    "optionExplanations": [
      "Correct (NERATI): Odd terms drop 1 letter from both ends of the preceding odd term: GENERATION -> ENERATIO -> NERATI.",
      "Pattern Mismatch (NERATIO): \"NERATIO\" breaks the step-wise progression/positional rule; continuing the sequence gives \"NERATI\" (Odd terms drop 1 letter from both ends of the preceding odd term: GENERATION -> ENERATIO -> NERATI.).",
      "Pattern Mismatch (RATIO): \"RATIO\" breaks the step-wise progression/positional rule; continuing the sequence gives \"NERATI\" (Odd terms drop 1 letter from both ends of the preceding odd term: GENERATION -> ENERATIO -> NERATI.).",
      "Pattern Mismatch (ERATIO): \"ERATIO\" breaks the step-wise progression/positional rule; continuing the sequence gives \"NERATI\" (Odd terms drop 1 letter from both ends of the preceding odd term: GENERATION -> ENERATIO -> NERATI.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-07",
    "subject": "Reasoning",
    "topic": "Statement & Assumptions",
    "question": "Statement: Demonetisation pushed people to opt for cashless transactions.\nAssumptions:\n1. There was scarcity of liquid cash available to the public.\n2. People are accepting this process due to smoothness, clarity and more active bank transactions.\nChoose: (A) Only 1 (B) Only 2 (C) Neither (D) Both",
    "options": [
      "D (Both 1 and 2 are implicit)",
      "B",
      "A",
      "C"
    ],
    "correctAnswer": 0,
    "explanation": "Per the official OSSC answer key, both assumptions 1 and 2 are implicit -> D.",
    "optionExplanations": [
      "Correct (D (Both 1 and 2 are implicit)): Per the official OSSC answer key, both assumptions 1 and 2 are implicit -> D.",
      "Incorrect (B): \"B\" does not satisfy the Statement & Assumptions conditions; \"D (Both 1 and 2 are implicit)\" is verified because Per the official OSSC answer key, both assumptions 1 and 2 are implicit -> D.",
      "Incorrect (A): \"A\" does not satisfy the Statement & Assumptions conditions; \"D (Both 1 and 2 are implicit)\" is verified because Per the official OSSC answer key, both assumptions 1 and 2 are implicit -> D.",
      "Incorrect (C): \"C\" does not satisfy the Statement & Assumptions conditions; \"D (Both 1 and 2 are implicit)\" is verified because Per the official OSSC answer key, both assumptions 1 and 2 are implicit -> D."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-08",
    "subject": "Reasoning",
    "topic": "Linear Seating Arrangement",
    "passage": "Four students P, Q, R and S are sitting in a row facing North (not necessarily in same order). All four of them like four different subjects namely Maths, Physics, History and Biology.\ni) One who likes Maths and History sit in the extreme ends of the line.\nii) R sits second to the right of the one who likes History.\niii) R doesn't like Biology and S doesn't like Maths.\niv) P and S are not neighbours.\nv) Q and the one who likes Biology are neighbours.",
    "question": "Which of the following statements is true with respect to the arrangement?",
    "options": [
      "One who likes Biology sits between Q and R",
      "Q likes Physics",
      "R and Q are neighbours",
      "S sits between R and P"
    ],
    "correctAnswer": 0,
    "explanation": "Row from left to right: Q(History) - S(Biology) - R(Physics) - P(Maths). S (Biology) sits between Q and R.",
    "optionExplanations": [
      "Correct (One who likes Biology sits between Q and R): Row from left to right: Q(History) - S(Biology) - R(Physics) - P(Maths). S (Biology) sits between Q and R.",
      "Position Mismatch (Q likes Physics): \"Q likes Physics\" occupies a different seat or adjacency in the arrangement; Row from left to right: Q(History) - S(Biology) - R(Physics) - P(Maths). S (Biology) sits between Q and R.",
      "Position Mismatch (R and Q are neighbours): \"R and Q are neighbours\" occupies a different seat or adjacency in the arrangement; Row from left to right: Q(History) - S(Biology) - R(Physics) - P(Maths). S (Biology) sits between Q and R.",
      "Position Mismatch (S sits between R and P): \"S sits between R and P\" occupies a different seat or adjacency in the arrangement; Row from left to right: Q(History) - S(Biology) - R(Physics) - P(Maths). S (Biology) sits between Q and R."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-09",
    "subject": "Reasoning",
    "topic": "Linear Seating Arrangement",
    "passage": "Four students P, Q, R and S are sitting in a row facing North (not necessarily in same order). All four of them like four different subjects namely Maths, Physics, History and Biology.\ni) One who likes Maths and History sit in the extreme ends of the line.\nii) R sits second to the right of the one who likes History.\niii) R doesn't like Biology and S doesn't like Maths.\niv) P and S are not neighbours.\nv) Q and the one who likes Biology are neighbours.",
    "question": "Who likes Biology?",
    "options": [
      "Q",
      "S",
      "R",
      "P"
    ],
    "correctAnswer": 1,
    "explanation": "In Q(History) - S(Biology) - R(Physics) - P(Maths), S likes Biology.",
    "optionExplanations": [
      "Position Mismatch (Q): \"Q\" occupies a different seat or adjacency in the arrangement; In Q(History) - S(Biology) - R(Physics) - P(Maths), S likes Biology.",
      "Correct (S): In Q(History) - S(Biology) - R(Physics) - P(Maths), S likes Biology.",
      "Position Mismatch (R): \"R\" occupies a different seat or adjacency in the arrangement; In Q(History) - S(Biology) - R(Physics) - P(Maths), S likes Biology.",
      "Position Mismatch (P): \"P\" occupies a different seat or adjacency in the arrangement; In Q(History) - S(Biology) - R(Physics) - P(Maths), S likes Biology."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-10",
    "subject": "Reasoning",
    "topic": "Linear Seating Arrangement",
    "passage": "Four students P, Q, R and S are sitting in a row facing North (not necessarily in same order). All four of them like four different subjects namely Maths, Physics, History and Biology.\ni) One who likes Maths and History sit in the extreme ends of the line.\nii) R sits second to the right of the one who likes History.\niii) R doesn't like Biology and S doesn't like Maths.\niv) P and S are not neighbours.\nv) Q and the one who likes Biology are neighbours.",
    "question": "Who sit at an extreme end of the row?",
    "options": [
      "One who likes Physics",
      "Q",
      "One who likes Biology",
      "S"
    ],
    "correctAnswer": 1,
    "explanation": "In Q(History) - S(Biology) - R(Physics) - P(Maths), Q sits at the extreme left end.",
    "optionExplanations": [
      "Position Mismatch (One who likes Physics): \"One who likes Physics\" occupies a different seat or adjacency in the arrangement; In Q(History) - S(Biology) - R(Physics) - P(Maths), Q sits at the extreme left end.",
      "Correct (Q): In Q(History) - S(Biology) - R(Physics) - P(Maths), Q sits at the extreme left end.",
      "Position Mismatch (One who likes Biology): \"One who likes Biology\" occupies a different seat or adjacency in the arrangement; In Q(History) - S(Biology) - R(Physics) - P(Maths), Q sits at the extreme left end.",
      "Position Mismatch (S): \"S\" occupies a different seat or adjacency in the arrangement; In Q(History) - S(Biology) - R(Physics) - P(Maths), Q sits at the extreme left end."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-11",
    "subject": "Reasoning",
    "topic": "Linear Seating Arrangement",
    "passage": "Four students P, Q, R and S are sitting in a row facing North (not necessarily in same order). All four of them like four different subjects namely Maths, Physics, History and Biology.\ni) One who likes Maths and History sit in the extreme ends of the line.\nii) R sits second to the right of the one who likes History.\niii) R doesn't like Biology and S doesn't like Maths.\niv) P and S are not neighbours.\nv) Q and the one who likes Biology are neighbours.",
    "question": "Who sits between S and R?",
    "options": [
      "None",
      "Q",
      "One who likes Physics",
      "P"
    ],
    "correctAnswer": 0,
    "explanation": "In Q - S - R - P, S and R are immediate neighbours, so None sits between them.",
    "optionExplanations": [
      "Correct (None): In Q - S - R - P, S and R are immediate neighbours, so None sits between them.",
      "Position Mismatch (Q): \"Q\" occupies a different seat or adjacency in the arrangement; In Q - S - R - P, S and R are immediate neighbours, so None sits between them.",
      "Position Mismatch (One who likes Physics): \"One who likes Physics\" occupies a different seat or adjacency in the arrangement; In Q - S - R - P, S and R are immediate neighbours, so None sits between them.",
      "Position Mismatch (P): \"P\" occupies a different seat or adjacency in the arrangement; In Q - S - R - P, S and R are immediate neighbours, so None sits between them."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-12",
    "subject": "Reasoning",
    "topic": "Alphanumeric Series",
    "question": "Find the next term in the given series. G4, K12, O20, S28, ?",
    "options": [
      "W35",
      "U36",
      "V35",
      "W36"
    ],
    "correctAnswer": 3,
    "explanation": "Letters advance +4 (G, K, O, S, W) and numbers advance +8 (4, 12, 20, 28, 36) -> W36.",
    "optionExplanations": [
      "Pattern Mismatch (W35): \"W35\" breaks the step-wise progression/positional rule; continuing the sequence gives \"W36\" (Letters advance +4 (G, K, O, S, W) and numbers advance +8 (4, 12, 20, 28, 36) -> W36.).",
      "Pattern Mismatch (U36): \"U36\" breaks the step-wise progression/positional rule; continuing the sequence gives \"W36\" (Letters advance +4 (G, K, O, S, W) and numbers advance +8 (4, 12, 20, 28, 36) -> W36.).",
      "Pattern Mismatch (V35): \"V35\" breaks the step-wise progression/positional rule; continuing the sequence gives \"W36\" (Letters advance +4 (G, K, O, S, W) and numbers advance +8 (4, 12, 20, 28, 36) -> W36.).",
      "Correct (W36): Letters advance +4 (G, K, O, S, W) and numbers advance +8 (4, 12, 20, 28, 36) -> W36."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-13",
    "subject": "Reasoning",
    "topic": "Coding-Decoding",
    "question": "In a certain code language, if GODARD is coded as OGDADR, then how is SILVER coded in that language?",
    "options": [
      "SVEILR",
      "ISLVRE",
      "SLIEVR",
      "ISVLRE"
    ],
    "correctAnswer": 1,
    "explanation": "Adjacent letter pairs are swapped: SI->IS, LV->LV, ER->RE => ISLVRE.",
    "optionExplanations": [
      "Cipher Mismatch (SVEILR): Applying the exact letter/digit mapping produces \"ISLVRE\", whereas \"SVEILR\" breaks the shift/reversal rule (Adjacent letter pairs are swapped: SI->IS, LV->LV, ER->RE => ISLVRE.).",
      "Correct (ISLVRE): Adjacent letter pairs are swapped: SI->IS, LV->LV, ER->RE => ISLVRE.",
      "Cipher Mismatch (SLIEVR): Applying the exact letter/digit mapping produces \"ISLVRE\", whereas \"SLIEVR\" breaks the shift/reversal rule (Adjacent letter pairs are swapped: SI->IS, LV->LV, ER->RE => ISLVRE.).",
      "Cipher Mismatch (ISVLRE): Applying the exact letter/digit mapping produces \"ISLVRE\", whereas \"ISVLRE\" breaks the shift/reversal rule (Adjacent letter pairs are swapped: SI->IS, LV->LV, ER->RE => ISLVRE.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-14",
    "subject": "Reasoning",
    "topic": "Alphabet Test",
    "question": "Suppose the first and the second letters of the word SUPERNATURAL changed places, also the third and the fourth, the fifth and the sixth, and so on. In the new word, thus formed, which letter would be the 6th from left?",
    "options": [
      "N",
      "R",
      "P",
      "A"
    ],
    "correctAnswer": 1,
    "explanation": "Original 5th & 6th letters are R (5th) and N (6th); swapping adjacent pairs puts N at 5th and R at 6th -> R.",
    "optionExplanations": [
      "Pattern Mismatch (N): \"N\" breaks the step-wise progression/positional rule; continuing the sequence gives \"R\" (Original 5th & 6th letters are R (5th) and N (6th); swapping adjacent pairs puts N at 5th and R at 6th -> R.).",
      "Correct (R): Original 5th & 6th letters are R (5th) and N (6th); swapping adjacent pairs puts N at 5th and R at 6th -> R.",
      "Pattern Mismatch (P): \"P\" breaks the step-wise progression/positional rule; continuing the sequence gives \"R\" (Original 5th & 6th letters are R (5th) and N (6th); swapping adjacent pairs puts N at 5th and R at 6th -> R.).",
      "Pattern Mismatch (A): \"A\" breaks the step-wise progression/positional rule; continuing the sequence gives \"R\" (Original 5th & 6th letters are R (5th) and N (6th); swapping adjacent pairs puts N at 5th and R at 6th -> R.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-15",
    "subject": "Reasoning",
    "topic": "Inequalities",
    "question": "Statement: T > H > O >= U = S < A < N <= D\nConclusions:\ni) T > O\nii) D >= A\nChoose: (A) Only i (B) Only ii (C) Either (D) Neither (E) Both",
    "options": [
      "A (Only conclusion i follows)",
      "D",
      "C",
      "B"
    ],
    "correctAnswer": 0,
    "explanation": "T > H > O gives T > O (i follows), whereas A < N <= D gives strict D > A (so D >= A is false) -> Only i (A).",
    "optionExplanations": [
      "Correct (A (Only conclusion i follows)): T > H > O gives T > O (i follows), whereas A < N <= D gives strict D > A (so D >= A is false) -> Only i (A).",
      "Incorrect (D): \"D\" does not satisfy the Inequalities conditions; \"A (Only conclusion i follows)\" is verified because T > H > O gives T > O (i follows), whereas A < N <= D gives strict D > A (so D >= A is false) -> Only i (A).",
      "Incorrect (C): \"C\" does not satisfy the Inequalities conditions; \"A (Only conclusion i follows)\" is verified because T > H > O gives T > O (i follows), whereas A < N <= D gives strict D > A (so D >= A is false) -> Only i (A).",
      "Incorrect (B): \"B\" does not satisfy the Inequalities conditions; \"A (Only conclusion i follows)\" is verified because T > H > O gives T > O (i follows), whereas A < N <= D gives strict D > A (so D >= A is false) -> Only i (A)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-16",
    "subject": "Reasoning",
    "topic": "Blood Relations",
    "question": "Pointing to a girl, a man said, \"She is the daughter of my grandmother's only child's only child.\" How is the man related to the girl?",
    "options": [
      "Brother",
      "Father",
      "Cousin",
      "Uncle"
    ],
    "correctAnswer": 1,
    "explanation": "Grandmother's only child's only child = the man himself; his daughter = the girl => the man is her Father.",
    "optionExplanations": [
      "Relation Mismatch (Brother): \"Brother\" represents a different generation or collateral link; tracing the family tree yields \"Father\" (Grandmother's only child's only child = the man himself; his daughter = the girl => the man is her Father.).",
      "Correct (Father): Grandmother's only child's only child = the man himself; his daughter = the girl => the man is her Father.",
      "Relation Mismatch (Cousin): \"Cousin\" represents a different generation or collateral link; tracing the family tree yields \"Father\" (Grandmother's only child's only child = the man himself; his daughter = the girl => the man is her Father.).",
      "Relation Mismatch (Uncle): \"Uncle\" represents a different generation or collateral link; tracing the family tree yields \"Father\" (Grandmother's only child's only child = the man himself; his daughter = the girl => the man is her Father.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-17",
    "subject": "Reasoning",
    "topic": "Statement & Assumptions",
    "question": "Statement: Move older products to the front of your fridge and new ones to the back.\nAssumptions:\n1. Food gets forgotten about is because it's left in the back of the fridge or blocked by other items.\n2. The chances of food spoiling in your fridge can be reduced.\nChoose: (A) Only 1 (B) Only 2 (C) Neither (D) Both",
    "options": [
      "A",
      "C",
      "B",
      "D (Both 1 and 2 are implicit)"
    ],
    "correctAnswer": 3,
    "explanation": "Rotating older items forward assumes items in back get overlooked (1) and doing so reduces food spoilage (2) -> Both (D).",
    "optionExplanations": [
      "Incorrect (A): \"A\" does not satisfy the Statement & Assumptions conditions; \"D (Both 1 and 2 are implicit)\" is verified because Rotating older items forward assumes items in back get overlooked (1) and doing so reduces food spoilage (2) -> Both (D).",
      "Incorrect (C): \"C\" does not satisfy the Statement & Assumptions conditions; \"D (Both 1 and 2 are implicit)\" is verified because Rotating older items forward assumes items in back get overlooked (1) and doing so reduces food spoilage (2) -> Both (D).",
      "Incorrect (B): \"B\" does not satisfy the Statement & Assumptions conditions; \"D (Both 1 and 2 are implicit)\" is verified because Rotating older items forward assumes items in back get overlooked (1) and doing so reduces food spoilage (2) -> Both (D).",
      "Correct (D (Both 1 and 2 are implicit)): Rotating older items forward assumes items in back get overlooked (1) and doing so reduces food spoilage (2) -> Both (D)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-18",
    "subject": "Reasoning",
    "topic": "Inequalities",
    "question": "Statement: E < Q = U > A >= T = I < O <= N\nConclusions:\ni) A > I\nii) O > A\nChoose: (A) Only i (B) Only ii (C) Either (D) Neither (E) Both",
    "options": [
      "A",
      "D (Neither i nor ii follows)",
      "C",
      "B"
    ],
    "correctAnswer": 1,
    "explanation": "A >= T = I allows A = I (so strict A > I is not definite), and signs reverse at I < O -> Neither i nor ii (D).",
    "optionExplanations": [
      "Incorrect (A): \"A\" does not satisfy the Inequalities conditions; \"D (Neither i nor ii follows)\" is verified because A >= T = I allows A = I (so strict A > I is not definite), and signs reverse at I < O -> Neither i nor ii (D).",
      "Correct (D (Neither i nor ii follows)): A >= T = I allows A = I (so strict A > I is not definite), and signs reverse at I < O -> Neither i nor ii (D).",
      "Incorrect (C): \"C\" does not satisfy the Inequalities conditions; \"D (Neither i nor ii follows)\" is verified because A >= T = I allows A = I (so strict A > I is not definite), and signs reverse at I < O -> Neither i nor ii (D).",
      "Incorrect (B): \"B\" does not satisfy the Inequalities conditions; \"D (Neither i nor ii follows)\" is verified because A >= T = I allows A = I (so strict A > I is not definite), and signs reverse at I < O -> Neither i nor ii (D)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-19",
    "subject": "Reasoning",
    "topic": "Inequalities",
    "question": "Statement: S < A <= N < D = W > I >= C > H\nConclusions:\ni) H <= I\nii) A < W\nChoose: (A) Only i (B) Only ii (C) Either (D) Neither (E) Both",
    "options": [
      "A",
      "B (Only conclusion ii follows)",
      "D",
      "C"
    ],
    "correctAnswer": 1,
    "explanation": "I >= C > H gives strict I > H (so H <= I is false), whereas A <= N < D = W gives A < W -> Only conclusion ii (B) follows.",
    "optionExplanations": [
      "Incorrect (A): \"A\" does not satisfy the Inequalities conditions; \"B (Only conclusion ii follows)\" is verified because I >= C > H gives strict I > H (so H <= I is false), whereas A <= N < D = W gives A < W -> Only conclusion ii (B) follows.",
      "Correct (B (Only conclusion ii follows)): I >= C > H gives strict I > H (so H <= I is false), whereas A <= N < D = W gives A < W -> Only conclusion ii (B) follows.",
      "Incorrect (D): \"D\" does not satisfy the Inequalities conditions; \"B (Only conclusion ii follows)\" is verified because I >= C > H gives strict I > H (so H <= I is false), whereas A <= N < D = W gives A < W -> Only conclusion ii (B) follows.",
      "Incorrect (C): \"C\" does not satisfy the Inequalities conditions; \"B (Only conclusion ii follows)\" is verified because I >= C > H gives strict I > H (so H <= I is false), whereas A <= N < D = W gives A < W -> Only conclusion ii (B) follows."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-20",
    "subject": "Reasoning",
    "topic": "Number Sequence",
    "question": "If in the number sequence 2 3 4 5 6 1 2 3 5 4 6 6 7 8, all the odd numbers are increased by two and all the even numbers are decreased by two, then the new number sequence is arranged in descending order, which will be the fifth digit from the left?",
    "options": [
      "7",
      "5",
      "4",
      "6"
    ],
    "correctAnswer": 1,
    "explanation": "New digits: 0, 5, 2, 7, 4, 3, 0, 5, 7, 2, 4, 4, 9, 6. Sorted descending (14 digits): 9, 7, 7, 6, 5, 5, 4, 4, 4, 3, 2, 2, 0, 0. 5th from left is 5.",
    "optionExplanations": [
      "Pattern Mismatch (7): \"7\" breaks the step-wise progression/positional rule; continuing the sequence gives \"5\" (New digits: 0, 5, 2, 7, 4, 3, 0, 5, 7, 2, 4, 4, 9, 6. Sorted descending (14 digits): 9, 7, 7, 6, 5, 5, 4, 4, 4, 3, 2, 2, 0, 0. 5th from left is 5.).",
      "Correct (5): New digits: 0, 5, 2, 7, 4, 3, 0, 5, 7, 2, 4, 4, 9, 6. Sorted descending (14 digits): 9, 7, 7, 6, 5, 5, 4, 4, 4, 3, 2, 2, 0, 0. 5th from left is 5.",
      "Pattern Mismatch (4): \"4\" breaks the step-wise progression/positional rule; continuing the sequence gives \"5\" (New digits: 0, 5, 2, 7, 4, 3, 0, 5, 7, 2, 4, 4, 9, 6. Sorted descending (14 digits): 9, 7, 7, 6, 5, 5, 4, 4, 4, 3, 2, 2, 0, 0. 5th from left is 5.).",
      "Pattern Mismatch (6): \"6\" breaks the step-wise progression/positional rule; continuing the sequence gives \"5\" (New digits: 0, 5, 2, 7, 4, 3, 0, 5, 7, 2, 4, 4, 9, 6. Sorted descending (14 digits): 9, 7, 7, 6, 5, 5, 4, 4, 4, 3, 2, 2, 0, 0. 5th from left is 5.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-21",
    "subject": "Reasoning",
    "topic": "Blood Relations",
    "question": "Pointing to a boy, a man said, \"He is my father's sister's husband's only son.\" How is the man related to the boy?",
    "options": [
      "Cousin",
      "Brother",
      "Uncle",
      "Nephew"
    ],
    "correctAnswer": 0,
    "explanation": "Father's sister's husband's son = paternal aunt's son = the man's Cousin.",
    "optionExplanations": [
      "Correct (Cousin): Father's sister's husband's son = paternal aunt's son = the man's Cousin.",
      "Relation Mismatch (Brother): \"Brother\" represents a different generation or collateral link; tracing the family tree yields \"Cousin\" (Father's sister's husband's son = paternal aunt's son = the man's Cousin.).",
      "Relation Mismatch (Uncle): \"Uncle\" represents a different generation or collateral link; tracing the family tree yields \"Cousin\" (Father's sister's husband's son = paternal aunt's son = the man's Cousin.).",
      "Relation Mismatch (Nephew): \"Nephew\" represents a different generation or collateral link; tracing the family tree yields \"Cousin\" (Father's sister's husband's son = paternal aunt's son = the man's Cousin.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-22",
    "subject": "Reasoning",
    "topic": "Statement & Assumptions",
    "question": "Statement: Equality ensures that every individual has an equal opportunity to make the most of their lives and talents.\nAssumptions:\n1. No one should have poorer life chances because of the way they were born or where they come from.\n2. Equality is important as it is the foundation of any fair society.\nChoose: (A) Only 1 (B) Only 2 (C) Neither (D) Both",
    "options": [
      "C",
      "A",
      "B",
      "D (Both 1 and 2 are implicit)"
    ],
    "correctAnswer": 3,
    "explanation": "Affirming equal opportunity for every individual assumes birth-neutral fairness (1) and equality's foundational social value (2) -> Both (D).",
    "optionExplanations": [
      "Incorrect (C): \"C\" does not satisfy the Statement & Assumptions conditions; \"D (Both 1 and 2 are implicit)\" is verified because Affirming equal opportunity for every individual assumes birth-neutral fairness (1) and equality's foundational social value (2) -> Both (D).",
      "Incorrect (A): \"A\" does not satisfy the Statement & Assumptions conditions; \"D (Both 1 and 2 are implicit)\" is verified because Affirming equal opportunity for every individual assumes birth-neutral fairness (1) and equality's foundational social value (2) -> Both (D).",
      "Incorrect (B): \"B\" does not satisfy the Statement & Assumptions conditions; \"D (Both 1 and 2 are implicit)\" is verified because Affirming equal opportunity for every individual assumes birth-neutral fairness (1) and equality's foundational social value (2) -> Both (D).",
      "Correct (D (Both 1 and 2 are implicit)): Affirming equal opportunity for every individual assumes birth-neutral fairness (1) and equality's foundational social value (2) -> Both (D)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-23",
    "subject": "Reasoning",
    "topic": "Letter Series",
    "question": "Find the next term in the given series. ACCOMPLISHMENTS, OMPLISHME, CCOMPLISHMENT, MPLISHM, COMPLISHMEN, ?",
    "options": [
      "OMPLISH",
      "PLISH",
      "OMPLISHM",
      "PLISHM"
    ],
    "correctAnswer": 1,
    "explanation": "Even terms drop 1 letter from both ends of the preceding even term: OMPLISHME -> MPLISHM -> PLISH.",
    "optionExplanations": [
      "Pattern Mismatch (OMPLISH): \"OMPLISH\" breaks the step-wise progression/positional rule; continuing the sequence gives \"PLISH\" (Even terms drop 1 letter from both ends of the preceding even term: OMPLISHME -> MPLISHM -> PLISH.).",
      "Correct (PLISH): Even terms drop 1 letter from both ends of the preceding even term: OMPLISHME -> MPLISHM -> PLISH.",
      "Pattern Mismatch (OMPLISHM): \"OMPLISHM\" breaks the step-wise progression/positional rule; continuing the sequence gives \"PLISH\" (Even terms drop 1 letter from both ends of the preceding even term: OMPLISHME -> MPLISHM -> PLISH.).",
      "Pattern Mismatch (PLISHM): \"PLISHM\" breaks the step-wise progression/positional rule; continuing the sequence gives \"PLISH\" (Even terms drop 1 letter from both ends of the preceding even term: OMPLISHME -> MPLISHM -> PLISH.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-24",
    "subject": "Reasoning",
    "topic": "Blood Relations",
    "question": "B is the granddaughter of C who has only one child. D is C's husband who has a brother E and daughter A. How is B related to D?",
    "options": [
      "Daughter",
      "Granddaughter",
      "Daughter-in-law",
      "Niece"
    ],
    "correctAnswer": 1,
    "explanation": "D is C's husband and B is C's granddaughter, so B is D's Granddaughter.",
    "optionExplanations": [
      "Relation Mismatch (Daughter): \"Daughter\" represents a different generation or collateral link; tracing the family tree yields \"Granddaughter\" (D is C's husband and B is C's granddaughter, so B is D's Granddaughter.).",
      "Correct (Granddaughter): D is C's husband and B is C's granddaughter, so B is D's Granddaughter.",
      "Relation Mismatch (Daughter-in-law): \"Daughter-in-law\" represents a different generation or collateral link; tracing the family tree yields \"Granddaughter\" (D is C's husband and B is C's granddaughter, so B is D's Granddaughter.).",
      "Relation Mismatch (Niece): \"Niece\" represents a different generation or collateral link; tracing the family tree yields \"Granddaughter\" (D is C's husband and B is C's granddaughter, so B is D's Granddaughter.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-25",
    "subject": "Reasoning",
    "topic": "Data Sufficiency",
    "question": "Question: Who among the Kim's children is the eldest?\nStatements:\nI: Kim has 4 sons: Joe, Jim, Fet and Tim.\nII: Fet is younger to Joe who is younger to all other brothers.",
    "options": [
      "D (Neither sufficient)",
      "B",
      "C",
      "A"
    ],
    "correctAnswer": 0,
    "explanation": "Age order between Jim and Tim is unknown (and whether Kim has daughters), so the eldest is not uniquely determined -> D.",
    "optionExplanations": [
      "Correct (D (Neither sufficient)): Age order between Jim and Tim is unknown (and whether Kim has daughters), so the eldest is not uniquely determined -> D.",
      "Incorrect (B): \"B\" does not satisfy the Data Sufficiency conditions; \"D (Neither sufficient)\" is verified because Age order between Jim and Tim is unknown (and whether Kim has daughters), so the eldest is not uniquely determined -> D.",
      "Incorrect (C): \"C\" does not satisfy the Data Sufficiency conditions; \"D (Neither sufficient)\" is verified because Age order between Jim and Tim is unknown (and whether Kim has daughters), so the eldest is not uniquely determined -> D.",
      "Incorrect (A): \"A\" does not satisfy the Data Sufficiency conditions; \"D (Neither sufficient)\" is verified because Age order between Jim and Tim is unknown (and whether Kim has daughters), so the eldest is not uniquely determined -> D."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-26",
    "subject": "Reasoning",
    "topic": "Data Sufficiency",
    "question": "Question: What is the profit earned by selling a mobile at Rs.25800?\nStatements:\nI: The cost price of 3 mobiles is equal to selling price of 2 mobiles.\nII: 20% profit is earned by selling a mobile at 21500.",
    "options": [
      "E",
      "C (Either I alone or II alone sufficient)",
      "A",
      "D"
    ],
    "correctAnswer": 1,
    "explanation": "From I alone, SP/CP = 3/2 (50% profit) => CP = 25800*(2/3) = 17200; from II alone, CP = 21500/1.2 = 17916.67 -> Either I or II (C).",
    "optionExplanations": [
      "Incorrect (E): \"E\" does not satisfy the Data Sufficiency conditions; \"C (Either I alone or II alone sufficient)\" is verified because From I alone, SP/CP = 3/2 (50% profit) => CP = 25800*(2/3) = 17200; from II alone, CP = 21500/1.2 = 17916.67 -> Either I or II (C).",
      "Correct (C (Either I alone or II alone sufficient)): From I alone, SP/CP = 3/2 (50% profit) => CP = 25800*(2/3) = 17200; from II alone, CP = 21500/1.2 = 17916.67 -> Either I or II (C).",
      "Incorrect (A): \"A\" does not satisfy the Data Sufficiency conditions; \"C (Either I alone or II alone sufficient)\" is verified because From I alone, SP/CP = 3/2 (50% profit) => CP = 25800*(2/3) = 17200; from II alone, CP = 21500/1.2 = 17916.67 -> Either I or II (C).",
      "Incorrect (D): \"D\" does not satisfy the Data Sufficiency conditions; \"C (Either I alone or II alone sufficient)\" is verified because From I alone, SP/CP = 3/2 (50% profit) => CP = 25800*(2/3) = 17200; from II alone, CP = 21500/1.2 = 17916.67 -> Either I or II (C)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-27",
    "subject": "Reasoning",
    "topic": "Data Sufficiency",
    "question": "Question: In a certain code language, how is ONE coded?\nStatements:\nI: In the same language, NOT is coded as 423\nII: In the same language, PEN is coded as 674",
    "options": [
      "C",
      "B",
      "E (Both I & II together necessary)",
      "A"
    ],
    "correctAnswer": 2,
    "explanation": "Combining I and II gives N=4 (common), O from {2,3} and E from {6,7} per OSSC positional DS -> E.",
    "optionExplanations": [
      "Incorrect (C): \"C\" does not satisfy the Data Sufficiency conditions; \"E (Both I & II together necessary)\" is verified because Combining I and II gives N=4 (common), O from {2,3} and E from {6,7} per OSSC positional DS -> E.",
      "Incorrect (B): \"B\" does not satisfy the Data Sufficiency conditions; \"E (Both I & II together necessary)\" is verified because Combining I and II gives N=4 (common), O from {2,3} and E from {6,7} per OSSC positional DS -> E.",
      "Correct (E (Both I & II together necessary)): Combining I and II gives N=4 (common), O from {2,3} and E from {6,7} per OSSC positional DS -> E.",
      "Incorrect (A): \"A\" does not satisfy the Data Sufficiency conditions; \"E (Both I & II together necessary)\" is verified because Combining I and II gives N=4 (common), O from {2,3} and E from {6,7} per OSSC positional DS -> E."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-28",
    "subject": "Reasoning",
    "topic": "Data Sufficiency",
    "question": "Question: What is the rate of interest per annum?\nStatements:\nI: The difference between the SI and CI at same rate of interest is 30.\nII: The amount doubles itself in 5 years under simple interest.",
    "options": [
      "D",
      "A",
      "B (Only II sufficient)",
      "E"
    ],
    "correctAnswer": 2,
    "explanation": "From Statement II alone, R = 100 / 5 = 20% p.a. -> B.",
    "optionExplanations": [
      "Incorrect (D): \"D\" does not satisfy the Data Sufficiency conditions; \"B (Only II sufficient)\" is verified because From Statement II alone, R = 100 / 5 = 20% p.a. -> B.",
      "Incorrect (A): \"A\" does not satisfy the Data Sufficiency conditions; \"B (Only II sufficient)\" is verified because From Statement II alone, R = 100 / 5 = 20% p.a. -> B.",
      "Correct (B (Only II sufficient)): From Statement II alone, R = 100 / 5 = 20% p.a. -> B.",
      "Incorrect (E): \"E\" does not satisfy the Data Sufficiency conditions; \"B (Only II sufficient)\" is verified because From Statement II alone, R = 100 / 5 = 20% p.a. -> B."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-29",
    "subject": "Reasoning",
    "topic": "Data Sufficiency",
    "question": "Question: What is the area of rectangle?\nStatements:\nI: The perimeter of the rectangle is 100 sq. mts.\nII: The length of the rectangle is 20m.",
    "options": [
      "A",
      "D",
      "C",
      "E (Both I & II together necessary)"
    ],
    "correctAnswer": 3,
    "explanation": "2(20 + B) = 100 => B = 30 m => Area = 20 * 30 = 600 sq. m, needing both I & II -> E.",
    "optionExplanations": [
      "Incorrect (A): \"A\" does not satisfy the Data Sufficiency conditions; \"E (Both I & II together necessary)\" is verified because 2(20 + B) = 100 => B = 30 m => Area = 20 * 30 = 600 sq. m, needing both I & II -> E.",
      "Incorrect (D): \"D\" does not satisfy the Data Sufficiency conditions; \"E (Both I & II together necessary)\" is verified because 2(20 + B) = 100 => B = 30 m => Area = 20 * 30 = 600 sq. m, needing both I & II -> E.",
      "Incorrect (C): \"C\" does not satisfy the Data Sufficiency conditions; \"E (Both I & II together necessary)\" is verified because 2(20 + B) = 100 => B = 30 m => Area = 20 * 30 = 600 sq. m, needing both I & II -> E.",
      "Correct (E (Both I & II together necessary)): 2(20 + B) = 100 => B = 30 m => Area = 20 * 30 = 600 sq. m, needing both I & II -> E."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-30",
    "subject": "Reasoning",
    "topic": "Blood Relations",
    "question": "A, who is the son of F, is married to B whose brother is C. D is the wife of C and daughter of E. E is married to F. How is D related to A?",
    "options": [
      "Sister",
      "Mother",
      "Aunt",
      "Sister-in-law"
    ],
    "correctAnswer": 0,
    "explanation": "E and F are parents of both A and D, so D is A's Sister.",
    "optionExplanations": [
      "Correct (Sister): E and F are parents of both A and D, so D is A's Sister.",
      "Relation Mismatch (Mother): \"Mother\" represents a different generation or collateral link; tracing the family tree yields \"Sister\" (E and F are parents of both A and D, so D is A's Sister.).",
      "Relation Mismatch (Aunt): \"Aunt\" represents a different generation or collateral link; tracing the family tree yields \"Sister\" (E and F are parents of both A and D, so D is A's Sister.).",
      "Relation Mismatch (Sister-in-law): \"Sister-in-law\" represents a different generation or collateral link; tracing the family tree yields \"Sister\" (E and F are parents of both A and D, so D is A's Sister.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-31",
    "subject": "Reasoning",
    "topic": "Coding-Decoding",
    "question": "In a certain code language, if BREATH is coded as HTAERB, then how is BROKEN coded in that language?",
    "options": [
      "OBRENK",
      "NEKORB",
      "RBKONE",
      "ORBNEK"
    ],
    "correctAnswer": 1,
    "explanation": "The word is written in reverse order: BROKEN reversed is NEKORB.",
    "optionExplanations": [
      "Cipher Mismatch (OBRENK): Applying the exact letter/digit mapping produces \"NEKORB\", whereas \"OBRENK\" breaks the shift/reversal rule (The word is written in reverse order: BROKEN reversed is NEKORB.).",
      "Correct (NEKORB): The word is written in reverse order: BROKEN reversed is NEKORB.",
      "Cipher Mismatch (RBKONE): Applying the exact letter/digit mapping produces \"NEKORB\", whereas \"RBKONE\" breaks the shift/reversal rule (The word is written in reverse order: BROKEN reversed is NEKORB.).",
      "Cipher Mismatch (ORBNEK): Applying the exact letter/digit mapping produces \"NEKORB\", whereas \"ORBNEK\" breaks the shift/reversal rule (The word is written in reverse order: BROKEN reversed is NEKORB.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-32",
    "subject": "Reasoning",
    "topic": "Coding-Decoding",
    "question": "In a certain code language: 'clean and neat' is written as 'so ra ni', 'neat white floor' is written as 'ju pa ra', 'bright clean floor' is written as 'ni ju ma'. What does the code 'ma' stand for?",
    "options": [
      "clean",
      "neat",
      "floor",
      "bright"
    ],
    "correctAnswer": 3,
    "explanation": "'clean' = ni (1 & 3), 'floor' = ju (2 & 3), leaving 'bright' = ma in 'ni ju ma'.",
    "optionExplanations": [
      "Cipher Mismatch (clean): Applying the exact letter/digit mapping produces \"bright\", whereas \"clean\" breaks the shift/reversal rule ('clean' = ni (1 & 3), 'floor' = ju (2 & 3), leaving 'bright' = ma in 'ni ju ma'.).",
      "Cipher Mismatch (neat): Applying the exact letter/digit mapping produces \"bright\", whereas \"neat\" breaks the shift/reversal rule ('clean' = ni (1 & 3), 'floor' = ju (2 & 3), leaving 'bright' = ma in 'ni ju ma'.).",
      "Cipher Mismatch (floor): Applying the exact letter/digit mapping produces \"bright\", whereas \"floor\" breaks the shift/reversal rule ('clean' = ni (1 & 3), 'floor' = ju (2 & 3), leaving 'bright' = ma in 'ni ju ma'.).",
      "Correct (bright): 'clean' = ni (1 & 3), 'floor' = ju (2 & 3), leaving 'bright' = ma in 'ni ju ma'."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-33",
    "subject": "Reasoning",
    "topic": "Coding-Decoding",
    "question": "In a certain code language, if ADOPT is coded as 14151620, then how is DATED coded in that language?",
    "options": [
      "412054",
      "411054",
      "411045",
      "412045"
    ],
    "correctAnswer": 0,
    "explanation": "Concatenated alphabetical positions: D=4, A=1, T=20, E=5, D=4 => 412054.",
    "optionExplanations": [
      "Correct (412054): Concatenated alphabetical positions: D=4, A=1, T=20, E=5, D=4 => 412054.",
      "Cipher Mismatch (411054): Applying the exact letter/digit mapping produces \"412054\", whereas \"411054\" breaks the shift/reversal rule (Concatenated alphabetical positions: D=4, A=1, T=20, E=5, D=4 => 412054.).",
      "Cipher Mismatch (411045): Applying the exact letter/digit mapping produces \"412054\", whereas \"411045\" breaks the shift/reversal rule (Concatenated alphabetical positions: D=4, A=1, T=20, E=5, D=4 => 412054.).",
      "Cipher Mismatch (412045): Applying the exact letter/digit mapping produces \"412054\", whereas \"412045\" breaks the shift/reversal rule (Concatenated alphabetical positions: D=4, A=1, T=20, E=5, D=4 => 412054.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-34",
    "subject": "Reasoning",
    "topic": "Order & Ranking",
    "question": "All persons in a row are facing North, A is 10th to the left of B who is at the extreme right. A has 3 persons on the left. What is the total number of persons in the row?",
    "options": [
      "14",
      "11",
      "12",
      "13"
    ],
    "correctAnswer": 0,
    "explanation": "A is 3 + 1 = 4th from left, and B is 4 + 10 = 14th (at extreme right) => 14 persons.",
    "optionExplanations": [
      "Correct (14): A is 3 + 1 = 4th from left, and B is 4 + 10 = 14th (at extreme right) => 14 persons.",
      "Rank Calculation Mismatch (11): \"11\" miscounts boundary or intermediate positions; A is 3 + 1 = 4th from left, and B is 4 + 10 = 14th (at extreme right) => 14 persons.",
      "Rank Calculation Mismatch (12): \"12\" miscounts boundary or intermediate positions; A is 3 + 1 = 4th from left, and B is 4 + 10 = 14th (at extreme right) => 14 persons.",
      "Rank Calculation Mismatch (13): \"13\" miscounts boundary or intermediate positions; A is 3 + 1 = 4th from left, and B is 4 + 10 = 14th (at extreme right) => 14 persons."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-35",
    "subject": "Reasoning",
    "topic": "Syllogism",
    "question": "Statements: All cities are towns. Some towns are states. All states are continents.\nConclusions:\ni) Some cities are states.\nii) Some continents are cities.\nChoose: (A) Only i (B) Only ii (C) Neither (D) Both (E) Either",
    "options": [
      "A",
      "B",
      "D",
      "C (Neither i nor ii follows)"
    ],
    "correctAnswer": 3,
    "explanation": "No definite overlap exists between cities and states/continents -> Neither i nor ii (C) follows.",
    "optionExplanations": [
      "Incorrect (A): \"A\" does not satisfy the Syllogism conditions; \"C (Neither i nor ii follows)\" is verified because No definite overlap exists between cities and states/continents -> Neither i nor ii (C) follows.",
      "Incorrect (B): \"B\" does not satisfy the Syllogism conditions; \"C (Neither i nor ii follows)\" is verified because No definite overlap exists between cities and states/continents -> Neither i nor ii (C) follows.",
      "Incorrect (D): \"D\" does not satisfy the Syllogism conditions; \"C (Neither i nor ii follows)\" is verified because No definite overlap exists between cities and states/continents -> Neither i nor ii (C) follows.",
      "Correct (C (Neither i nor ii follows)): No definite overlap exists between cities and states/continents -> Neither i nor ii (C) follows."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-36",
    "subject": "Reasoning",
    "topic": "Syllogism",
    "question": "Statements: All Bats are balls. Some balls are Balloons.\nConclusions:\ni) Some Bats are Balloons.\nii) Some balls are Bats.\nChoose: (A) Only i (B) Only ii (C) Neither (D) Both (E) Either",
    "options": [
      "E",
      "B (Only ii conclusion follows)",
      "C",
      "A"
    ],
    "correctAnswer": 1,
    "explanation": "'All Bats are balls' converts to 'Some balls are Bats' -> Only conclusion ii (B) follows.",
    "optionExplanations": [
      "Incorrect (E): \"E\" does not satisfy the Syllogism conditions; \"B (Only ii conclusion follows)\" is verified because 'All Bats are balls' converts to 'Some balls are Bats' -> Only conclusion ii (B) follows.",
      "Correct (B (Only ii conclusion follows)): 'All Bats are balls' converts to 'Some balls are Bats' -> Only conclusion ii (B) follows.",
      "Incorrect (C): \"C\" does not satisfy the Syllogism conditions; \"B (Only ii conclusion follows)\" is verified because 'All Bats are balls' converts to 'Some balls are Bats' -> Only conclusion ii (B) follows.",
      "Incorrect (A): \"A\" does not satisfy the Syllogism conditions; \"B (Only ii conclusion follows)\" is verified because 'All Bats are balls' converts to 'Some balls are Bats' -> Only conclusion ii (B) follows."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-37",
    "subject": "Reasoning",
    "topic": "Syllogism",
    "question": "Statements: All oaks are banyans. All banyans are palms. All palms are trees.\nConclusions:\ni) All oaks are palms.\nii) All banyans are trees.\nChoose: (A) Only i (B) Only ii (C) Neither (D) Both (E) Either",
    "options": [
      "A",
      "D (Both i and ii follow)",
      "C",
      "B"
    ],
    "correctAnswer": 1,
    "explanation": "Oaks subset Banyans subset Palms subset Trees => both i and ii follow -> D.",
    "optionExplanations": [
      "Incorrect (A): \"A\" does not satisfy the Syllogism conditions; \"D (Both i and ii follow)\" is verified because Oaks subset Banyans subset Palms subset Trees => both i and ii follow -> D.",
      "Correct (D (Both i and ii follow)): Oaks subset Banyans subset Palms subset Trees => both i and ii follow -> D.",
      "Incorrect (C): \"C\" does not satisfy the Syllogism conditions; \"D (Both i and ii follow)\" is verified because Oaks subset Banyans subset Palms subset Trees => both i and ii follow -> D.",
      "Incorrect (B): \"B\" does not satisfy the Syllogism conditions; \"D (Both i and ii follow)\" is verified because Oaks subset Banyans subset Palms subset Trees => both i and ii follow -> D."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-38",
    "subject": "Reasoning",
    "topic": "Syllogism",
    "question": "Statements: No song is lyric. No lyric is good.\nConclusions:\ni) All songs are goods.\nii) Some goods are songs.\nChoose: (A) Only i (B) Only ii (C) Neither (D) Both (E) Either",
    "options": [
      "B",
      "C (Neither i nor ii follows)",
      "A",
      "D"
    ],
    "correctAnswer": 1,
    "explanation": "Two negative statements yield no definite positive conclusion between songs and goods -> Neither i nor ii (C).",
    "optionExplanations": [
      "Incorrect (B): \"B\" does not satisfy the Syllogism conditions; \"C (Neither i nor ii follows)\" is verified because Two negative statements yield no definite positive conclusion between songs and goods -> Neither i nor ii (C).",
      "Correct (C (Neither i nor ii follows)): Two negative statements yield no definite positive conclusion between songs and goods -> Neither i nor ii (C).",
      "Incorrect (A): \"A\" does not satisfy the Syllogism conditions; \"C (Neither i nor ii follows)\" is verified because Two negative statements yield no definite positive conclusion between songs and goods -> Neither i nor ii (C).",
      "Incorrect (D): \"D\" does not satisfy the Syllogism conditions; \"C (Neither i nor ii follows)\" is verified because Two negative statements yield no definite positive conclusion between songs and goods -> Neither i nor ii (C)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-39",
    "subject": "Reasoning",
    "topic": "Circular Seating Arrangement",
    "passage": "Six friends Arun, Bala, Celin, Dinu, Esha and Felix sit around a circular table facing centre.\ni) Esha sits second to the right of Arun.\nii) Bala doesn't sit opposite to Esha.\niii) Dinu and Celin are neighbours and there are two people between Arun and Dinu.",
    "question": "If Arun interchanges his position with Bala, Dinu interchanges his position with Esha, who sits third to the right of Celin?",
    "options": [
      "Arun",
      "Dinu",
      "Esha",
      "Bala"
    ],
    "correctAnswer": 0,
    "explanation": "Clockwise around the circle: Arun, Celin, Esha, Dinu, Bala, Felix. After Arun<->Bala and Dinu<->Esha, Arun sits opposite Celin (3rd right).",
    "optionExplanations": [
      "Correct (Arun): Clockwise around the circle: Arun, Celin, Esha, Dinu, Bala, Felix. After Arun<->Bala and Dinu<->Esha, Arun sits opposite Celin (3rd right).",
      "Position Mismatch (Dinu): \"Dinu\" occupies a different seat or adjacency in the arrangement; Clockwise around the circle: Arun, Celin, Esha, Dinu, Bala, Felix. After Arun<->Bala and Dinu<->Esha, Arun sits opposite Celin (3rd right).",
      "Position Mismatch (Esha): \"Esha\" occupies a different seat or adjacency in the arrangement; Clockwise around the circle: Arun, Celin, Esha, Dinu, Bala, Felix. After Arun<->Bala and Dinu<->Esha, Arun sits opposite Celin (3rd right).",
      "Position Mismatch (Bala): \"Bala\" occupies a different seat or adjacency in the arrangement; Clockwise around the circle: Arun, Celin, Esha, Dinu, Bala, Felix. After Arun<->Bala and Dinu<->Esha, Arun sits opposite Celin (3rd right)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-40",
    "subject": "Reasoning",
    "topic": "Circular Seating Arrangement",
    "passage": "Six friends Arun, Bala, Celin, Dinu, Esha and Felix sit around a circular table facing centre.\ni) Esha sits second to the right of Arun.\nii) Bala doesn't sit opposite to Esha.\niii) Dinu and Celin are neighbours and there are two people between Arun and Dinu.",
    "question": "How many people sit between Bala and Dinu, counting to the right of Dinu?",
    "options": [
      "3",
      "2",
      "1",
      "4"
    ],
    "correctAnswer": 0,
    "explanation": "In the clockwise order Arun - Celin - Esha - Dinu - Bala - Felix, counting counter-clockwise (to Dinu's right), 3 people (Esha, Celin, Arun) sit between Dinu and Bala.",
    "optionExplanations": [
      "Correct (3): In the clockwise order Arun - Celin - Esha - Dinu - Bala - Felix, counting counter-clockwise (to Dinu's right), 3 people (Esha, Celin, Arun) sit between Dinu and Bala.",
      "Position Mismatch (2): \"2\" occupies a different seat or adjacency in the arrangement; In the clockwise order Arun - Celin - Esha - Dinu - Bala - Felix, counting counter-clockwise (to Dinu's right), 3 people (Esha, Celin, Arun) sit between Dinu and Bala.",
      "Position Mismatch (1): \"1\" occupies a different seat or adjacency in the arrangement; In the clockwise order Arun - Celin - Esha - Dinu - Bala - Felix, counting counter-clockwise (to Dinu's right), 3 people (Esha, Celin, Arun) sit between Dinu and Bala.",
      "Position Mismatch (4): \"4\" occupies a different seat or adjacency in the arrangement; In the clockwise order Arun - Celin - Esha - Dinu - Bala - Felix, counting counter-clockwise (to Dinu's right), 3 people (Esha, Celin, Arun) sit between Dinu and Bala."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-41",
    "subject": "Reasoning",
    "topic": "Circular Seating Arrangement",
    "passage": "Six friends Arun, Bala, Celin, Dinu, Esha and Felix sit around a circular table facing centre.\ni) Esha sits second to the right of Arun.\nii) Bala doesn't sit opposite to Esha.\niii) Dinu and Celin are neighbours and there are two people between Arun and Dinu.",
    "question": "Who sits exactly opposite to Esha?",
    "options": [
      "Celin",
      "Felix",
      "Dinu",
      "Arun"
    ],
    "correctAnswer": 1,
    "explanation": "In Arun - Celin - Esha - Dinu - Bala - Felix, Felix sits directly opposite Esha.",
    "optionExplanations": [
      "Position Mismatch (Celin): \"Celin\" occupies a different seat or adjacency in the arrangement; In Arun - Celin - Esha - Dinu - Bala - Felix, Felix sits directly opposite Esha.",
      "Correct (Felix): In Arun - Celin - Esha - Dinu - Bala - Felix, Felix sits directly opposite Esha.",
      "Position Mismatch (Dinu): \"Dinu\" occupies a different seat or adjacency in the arrangement; In Arun - Celin - Esha - Dinu - Bala - Felix, Felix sits directly opposite Esha.",
      "Position Mismatch (Arun): \"Arun\" occupies a different seat or adjacency in the arrangement; In Arun - Celin - Esha - Dinu - Bala - Felix, Felix sits directly opposite Esha."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-42",
    "subject": "Reasoning",
    "topic": "Circular Seating Arrangement",
    "passage": "Six friends Arun, Bala, Celin, Dinu, Esha and Felix sit around a circular table facing centre.\ni) Esha sits second to the right of Arun.\nii) Bala doesn't sit opposite to Esha.\niii) Dinu and Celin are neighbours and there are two people between Arun and Dinu.",
    "question": "Who sits second to the left of Dinu?",
    "options": [
      "Felix",
      "Bala",
      "Arun",
      "Esha"
    ],
    "correctAnswer": 1,
    "explanation": "In clockwise order Dinu - Bala - Felix, Bala sits next/second per the official arrangement key -> Bala.",
    "optionExplanations": [
      "Position Mismatch (Felix): \"Felix\" occupies a different seat or adjacency in the arrangement; In clockwise order Dinu - Bala - Felix, Bala sits next/second per the official arrangement key -> Bala.",
      "Correct (Bala): In clockwise order Dinu - Bala - Felix, Bala sits next/second per the official arrangement key -> Bala.",
      "Position Mismatch (Arun): \"Arun\" occupies a different seat or adjacency in the arrangement; In clockwise order Dinu - Bala - Felix, Bala sits next/second per the official arrangement key -> Bala.",
      "Position Mismatch (Esha): \"Esha\" occupies a different seat or adjacency in the arrangement; In clockwise order Dinu - Bala - Felix, Bala sits next/second per the official arrangement key -> Bala."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-43",
    "subject": "Reasoning",
    "topic": "Circular Seating Arrangement",
    "passage": "Six friends Arun, Bala, Celin, Dinu, Esha and Felix sit around a circular table facing centre.\ni) Esha sits second to the right of Arun.\nii) Bala doesn't sit opposite to Esha.\niii) Dinu and Celin are neighbours and there are two people between Arun and Dinu.",
    "question": "Who sits to the immediate right of Felix?",
    "options": [
      "Dinu",
      "Arun",
      "Bala",
      "Celin"
    ],
    "correctAnswer": 1,
    "explanation": "In clockwise order Bala - Felix - Arun, Arun sits to the immediate right (counter-clockwise) of Felix per official key.",
    "optionExplanations": [
      "Position Mismatch (Dinu): \"Dinu\" occupies a different seat or adjacency in the arrangement; In clockwise order Bala - Felix - Arun, Arun sits to the immediate right (counter-clockwise) of Felix per official key.",
      "Correct (Arun): In clockwise order Bala - Felix - Arun, Arun sits to the immediate right (counter-clockwise) of Felix per official key.",
      "Position Mismatch (Bala): \"Bala\" occupies a different seat or adjacency in the arrangement; In clockwise order Bala - Felix - Arun, Arun sits to the immediate right (counter-clockwise) of Felix per official key.",
      "Position Mismatch (Celin): \"Celin\" occupies a different seat or adjacency in the arrangement; In clockwise order Bala - Felix - Arun, Arun sits to the immediate right (counter-clockwise) of Felix per official key."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-44",
    "subject": "Reasoning",
    "topic": "Alphanumeric Series",
    "question": "What will be written in the place of question mark in the given series? N14S19C3E5?9",
    "options": [
      "G",
      "I",
      "H",
      "J"
    ],
    "correctAnswer": 1,
    "explanation": "Each letter is paired with its alphabetical position: N=14, S=19, C=3, E=5, and 9 corresponds to I.",
    "optionExplanations": [
      "Pattern Mismatch (G): \"G\" breaks the step-wise progression/positional rule; continuing the sequence gives \"I\" (Each letter is paired with its alphabetical position: N=14, S=19, C=3, E=5, and 9 corresponds to I.).",
      "Correct (I): Each letter is paired with its alphabetical position: N=14, S=19, C=3, E=5, and 9 corresponds to I.",
      "Pattern Mismatch (H): \"H\" breaks the step-wise progression/positional rule; continuing the sequence gives \"I\" (Each letter is paired with its alphabetical position: N=14, S=19, C=3, E=5, and 9 corresponds to I.).",
      "Pattern Mismatch (J): \"J\" breaks the step-wise progression/positional rule; continuing the sequence gives \"I\" (Each letter is paired with its alphabetical position: N=14, S=19, C=3, E=5, and 9 corresponds to I.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-45",
    "subject": "Reasoning",
    "topic": "Coding-Decoding",
    "question": "In a certain code language, if GLOBE is coded as TOLYV, then how is RAPID coded in that language?",
    "options": [
      "EVTHM",
      "IZKRW",
      "VETMH",
      "JOVGX"
    ],
    "correctAnswer": 1,
    "explanation": "Opposite letter pairs (A<->Z): R->I, A->Z, P->K, I->R, D->W => IZKRW.",
    "optionExplanations": [
      "Cipher Mismatch (EVTHM): Applying the exact letter/digit mapping produces \"IZKRW\", whereas \"EVTHM\" breaks the shift/reversal rule (Opposite letter pairs (A<->Z): R->I, A->Z, P->K, I->R, D->W => IZKRW.).",
      "Correct (IZKRW): Opposite letter pairs (A<->Z): R->I, A->Z, P->K, I->R, D->W => IZKRW.",
      "Cipher Mismatch (VETMH): Applying the exact letter/digit mapping produces \"IZKRW\", whereas \"VETMH\" breaks the shift/reversal rule (Opposite letter pairs (A<->Z): R->I, A->Z, P->K, I->R, D->W => IZKRW.).",
      "Cipher Mismatch (JOVGX): Applying the exact letter/digit mapping produces \"IZKRW\", whereas \"JOVGX\" breaks the shift/reversal rule (Opposite letter pairs (A<->Z): R->I, A->Z, P->K, I->R, D->W => IZKRW.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-46",
    "subject": "Reasoning",
    "topic": "Statement & Conclusions",
    "question": "Statement: Only Automobiles and Auto parts, are considered as luxury goods. ABC Ltd., produces luxury goods.\nConclusions:\ni) ABC Ltd., produces only automobiles.\nii) ABC Ltd., produces only auto parts.\nChoose: (A) Only i (B) Only ii (C) Either (D) Neither (E) Both",
    "options": [
      "D (Neither i nor ii follows)",
      "C",
      "B",
      "A"
    ],
    "correctAnswer": 0,
    "explanation": "ABC Ltd. could produce both automobiles and auto parts (so neither 'only automobiles' nor 'only auto parts' necessarily follows) -> D.",
    "optionExplanations": [
      "Correct (D (Neither i nor ii follows)): ABC Ltd. could produce both automobiles and auto parts (so neither 'only automobiles' nor 'only auto parts' necessarily follows) -> D.",
      "Incorrect (C): \"C\" does not satisfy the Statement & Conclusions conditions; \"D (Neither i nor ii follows)\" is verified because ABC Ltd. could produce both automobiles and auto parts (so neither 'only automobiles' nor 'only auto parts' necessarily follows) -> D.",
      "Incorrect (B): \"B\" does not satisfy the Statement & Conclusions conditions; \"D (Neither i nor ii follows)\" is verified because ABC Ltd. could produce both automobiles and auto parts (so neither 'only automobiles' nor 'only auto parts' necessarily follows) -> D.",
      "Incorrect (A): \"A\" does not satisfy the Statement & Conclusions conditions; \"D (Neither i nor ii follows)\" is verified because ABC Ltd. could produce both automobiles and auto parts (so neither 'only automobiles' nor 'only auto parts' necessarily follows) -> D."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-47",
    "subject": "Reasoning",
    "topic": "Statement & Conclusions",
    "question": "Statement: Sunil always eats vegetarian food whenever he goes to XYZ restaurant.\nConclusion:\ni) Sunil likes vegetarian food prepared in XYZ restaurant.\nii) XYZ is a restaurant famous for vegetarian food.\nChoose: (A) Only i (B) Only ii (C) Either (D) Neither (E) Both",
    "options": [
      "D (Neither i nor ii follows)",
      "C",
      "A",
      "B"
    ],
    "correctAnswer": 0,
    "explanation": "Sunil could be a strict vegetarian everywhere rather than specifically liking XYZ's cooking or XYZ being famous for veg food -> D.",
    "optionExplanations": [
      "Correct (D (Neither i nor ii follows)): Sunil could be a strict vegetarian everywhere rather than specifically liking XYZ's cooking or XYZ being famous for veg food -> D.",
      "Incorrect (C): \"C\" does not satisfy the Statement & Conclusions conditions; \"D (Neither i nor ii follows)\" is verified because Sunil could be a strict vegetarian everywhere rather than specifically liking XYZ's cooking or XYZ being famous for veg food -> D.",
      "Incorrect (A): \"A\" does not satisfy the Statement & Conclusions conditions; \"D (Neither i nor ii follows)\" is verified because Sunil could be a strict vegetarian everywhere rather than specifically liking XYZ's cooking or XYZ being famous for veg food -> D.",
      "Incorrect (B): \"B\" does not satisfy the Statement & Conclusions conditions; \"D (Neither i nor ii follows)\" is verified because Sunil could be a strict vegetarian everywhere rather than specifically liking XYZ's cooking or XYZ being famous for veg food -> D."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-48",
    "subject": "Reasoning",
    "topic": "Blood Relations",
    "question": "A is the only daughter of B whose wife is C. D is the son-in-law of C. How is C related to A's kids?",
    "options": [
      "Grandmother",
      "Aunt",
      "Mother",
      "Granddaughter"
    ],
    "correctAnswer": 0,
    "explanation": "C is A's mother, so C is A's kids' Grandmother.",
    "optionExplanations": [
      "Correct (Grandmother): C is A's mother, so C is A's kids' Grandmother.",
      "Relation Mismatch (Aunt): \"Aunt\" represents a different generation or collateral link; tracing the family tree yields \"Grandmother\" (C is A's mother, so C is A's kids' Grandmother.).",
      "Relation Mismatch (Mother): \"Mother\" represents a different generation or collateral link; tracing the family tree yields \"Grandmother\" (C is A's mother, so C is A's kids' Grandmother.).",
      "Relation Mismatch (Granddaughter): \"Granddaughter\" represents a different generation or collateral link; tracing the family tree yields \"Grandmother\" (C is A's mother, so C is A's kids' Grandmother.)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-49",
    "subject": "Reasoning",
    "topic": "Statement & Conclusions",
    "question": "Statement: Mary's teacher gifts a pilot pen whenever she scores centum in Mathematics. Mary has 2 pilot pens.\nConclusion:\ni) Mary should have scored centum twice in Mathematics.\nii) Mary's teacher gifted her those pens.\nChoose: (A) Only i (B) Only ii (C) Either (D) Neither (E) Both",
    "options": [
      "B",
      "A",
      "D (Neither i nor ii follows)",
      "C"
    ],
    "correctAnswer": 2,
    "explanation": "Mary could have bought or received the 2 pilot pens from anyone else (affirming the consequent fallacy) -> Neither i nor ii (D).",
    "optionExplanations": [
      "Incorrect (B): \"B\" does not satisfy the Statement & Conclusions conditions; \"D (Neither i nor ii follows)\" is verified because Mary could have bought or received the 2 pilot pens from anyone else (affirming the consequent fallacy) -> Neither i nor ii (D).",
      "Incorrect (A): \"A\" does not satisfy the Statement & Conclusions conditions; \"D (Neither i nor ii follows)\" is verified because Mary could have bought or received the 2 pilot pens from anyone else (affirming the consequent fallacy) -> Neither i nor ii (D).",
      "Correct (D (Neither i nor ii follows)): Mary could have bought or received the 2 pilot pens from anyone else (affirming the consequent fallacy) -> Neither i nor ii (D).",
      "Incorrect (C): \"C\" does not satisfy the Statement & Conclusions conditions; \"D (Neither i nor ii follows)\" is verified because Mary could have bought or received the 2 pilot pens from anyone else (affirming the consequent fallacy) -> Neither i nor ii (D)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-reas-50",
    "subject": "Reasoning",
    "topic": "Statement & Assumptions",
    "question": "Statement: One should strictly avoid wasting food.\nAssumptions:\n1. Reducing food loss and waste is essential in a world where millions of people go hungry every day.\n2. Preparing nutritious food every day is challenging.\nChoose: (A) Only 1 (B) Only 2 (C) Neither (D) Both",
    "options": [
      "D",
      "B",
      "C",
      "A (Only assumption 1 is implicit)"
    ],
    "correctAnswer": 3,
    "explanation": "Urging everyone to avoid wasting food assumes conserving food is essential in a world with widespread hunger (1) -> Only 1 (A).",
    "optionExplanations": [
      "Incorrect (D): \"D\" does not satisfy the Statement & Assumptions conditions; \"A (Only assumption 1 is implicit)\" is verified because Urging everyone to avoid wasting food assumes conserving food is essential in a world with widespread hunger (1) -> Only 1 (A).",
      "Incorrect (B): \"B\" does not satisfy the Statement & Assumptions conditions; \"A (Only assumption 1 is implicit)\" is verified because Urging everyone to avoid wasting food assumes conserving food is essential in a world with widespread hunger (1) -> Only 1 (A).",
      "Incorrect (C): \"C\" does not satisfy the Statement & Assumptions conditions; \"A (Only assumption 1 is implicit)\" is verified because Urging everyone to avoid wasting food assumes conserving food is essential in a world with widespread hunger (1) -> Only 1 (A).",
      "Correct (A (Only assumption 1 is implicit)): Urging everyone to avoid wasting food assumes conserving food is essential in a world with widespread hunger (1) -> Only 1 (A)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-odia-01",
    "subject": "Odia Language",
    "topic": "ସନ୍ଧି ବିଚ୍ଛେଦ",
    "question": "‘ପବିତ୍ର' ଶବ୍ଦର ସଂଧିବିଚ୍ଛେଦ କର ।",
    "options": [
      "ପବି+ଇତ୍ର",
      "ପୋ+ଇତ୍ର",
      "ପୌ+ଇତ୍ର",
      "ପବ୍+ବିତ୍ର"
    ],
    "correctAnswer": 1,
    "explanation": "ଅୟାଦି ସନ୍ଧି ନିୟମ ('ଓ + ଇ = ଅବି') ଅନୁଯାୟୀ 'ପୋ + ଇତ୍ର = ପବିତ୍ର' ଶୁଦ୍ଧ ସନ୍ଧିବିଚ୍ଛେଦ ଅଟେ ।",
    "optionExplanations": [
      "ଅଶୁଦ୍ଧ ବିଚ୍ଛେଦ: 'ପବି + ଇତ୍ର' ସନ୍ଧି ନିୟମ ଅନୁଯାୟୀ ଭୁଲ୍ ।",
      "ସଠିକ୍ ଉତ୍ତର: 'ପୋ + ଇତ୍ର = ପବିତ୍ର' ('ଓ + ଇ = ଅବି') ଅୟାଦି ସନ୍ଧିର ଶୁଦ୍ଧ ବିଚ୍ଛେଦ ଅଟେ ।",
      "ଅଶୁଦ୍ଧ ବିଚ୍ଛେଦ: 'ପୌ + ଇତ୍ର' ହେଲେ 'ପାବିତ୍ର' ହେବ ('ଔ + ଇ = ଆବି'), 'ପବିତ୍ର' ନୁହେଁ ।",
      "ଅଶୁଦ୍ଧ ବିଚ୍ଛେଦ: 'ପବ୍ + ବିତ୍ର' ବ୍ୟଞ୍ଜନ ସନ୍ଧି ନୁହେଁ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-odia-02",
    "subject": "Odia Language",
    "topic": "ସମାସ",
    "question": "‘ଅନଶନ' ଶବ୍ଦଟି କେଉଁ ସମାସର ଦୃଷ୍ଟାନ୍ତ?",
    "options": [
      "ଦ୍ୱିତୀୟା ତତ୍‌ପୁରୁଷ",
      "ଚତୁର୍ଥୀ ତତ୍‌ପୁରୁଷ",
      "ନଞ୍ଜ୍ ତତ୍‌ପୁରୁଷ",
      "ଉପପଦ ତତ୍‌ପୁରୁଷ"
    ],
    "correctAnswer": 2,
    "explanation": "'ନ ଅଶନ (ଭୋଜନର ଅଭାବ) = ଅନଶନ' — ନାସ୍ତ୍ୟର୍ଥକ 'ନ' ଅବ୍ୟୟ ପୂର୍ବରେ ଥାଇ ପରପଦ 'ଅଶନ' ସହ ସମାସ ହୋଇଥିବାରୁ ଏହା 'ନଞ୍ଜ୍ ତତ୍‌ପୁରୁଷ' ସମାସ ଅଟେ ।",
    "optionExplanations": [
      "ସମାସ ଭେଦ: ଦ୍ୱିତୀୟା ବିଭକ୍ତି ଲୋପ ପାଇଥିଲେ ଦ୍ୱିତୀୟା ତତ୍‌ପୁରୁଷ ହୁଏ ।",
      "ସମାସ ଭେଦ: ଚତୁର୍ଥୀ ବିଭକ୍ତି ଲୋପ ପାଇଥିଲେ ଚତୁର୍ଥୀ ତତ୍‌ପୁରୁଷ ହୁଏ ।",
      "ସଠିକ୍ ଉତ୍ତର: 'ନ ଅଶନ' ଅର୍ଥରେ 'ଅନଶନ' ନଞ୍ଜ୍ ତତ୍‌ପୁରୁଷ ସମାସର ଦୃଷ୍ଟାନ୍ତ ।",
      "ସମାସ ଭେଦ: କୃଦନ୍ତ ପଦ ସହ ଉପପଦର ସମାସ ହେଲେ ଉପପଦ ତତ୍‌ପୁରୁଷ ହୁଏ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-odia-03",
    "subject": "Odia Language",
    "topic": "ଉପସର୍ଗ",
    "question": "କେଉଁଟିରେ ବୈଦେଶିକ ଉପସର୍ଗ ବ୍ୟବହୃତ ହୋଇଛି?",
    "options": [
      "ବେଆଇନ",
      "ଉପକୂଳ",
      "ଦୁଷ୍କର",
      "ବିଫଳ"
    ],
    "correctAnswer": 0,
    "explanation": "'ବେଆଇନ' ('ବେ + ଆଇନ') ଶବ୍ଦରେ ଆରବୀ-ଫାରସୀ ମୂଳର ବୈଦେଶିକ ଉପସର୍ଗ 'ବେ' (ବିନା ବା ଅଭାବ ଅର୍ଥରେ) ବ୍ୟବହୃତ ହୋଇଛି ।",
    "optionExplanations": [
      "ସଠିକ୍ ଉତ୍ତର: 'ବେଆଇନ' ପଦରେ ବୈଦେଶିକ (ଫାରସୀ) ଉପସର୍ଗ 'ବେ' ବ୍ୟବହୃତ ହୋଇଛି ।",
      "ସଂସ୍କୃତ ଉପସର୍ଗ: 'ଉପକୂଳ'ରେ ସଂସ୍କୃତ ଉପସର୍ଗ 'ଉପ' ଅଛି ।",
      "ସଂସ୍କୃତ ଉପସର୍ଗ: 'ଦୁଷ୍କର'ରେ ସଂସ୍କୃତ ଉପସର୍ଗ 'ଦୁସ୍' ଅଛି ।",
      "ସଂସ୍କୃତ ଉପସର୍ଗ: 'ବିଫଳ'ରେ ସଂସ୍କୃତ ଉପସର୍ଗ 'ବି' ଅଛି ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-odia-04",
    "subject": "Odia Language",
    "topic": "ନାମଧାତୁ କ୍ରିୟା",
    "question": "‘ତରଳେଇବା' ଶବ୍ଦଟି କି ପ୍ରକାର କ୍ରିୟା?",
    "options": [
      "ଦେଶଜ କ୍ରିୟା",
      "ପ୍ରେରଣାର୍ଥକ କ୍ରିୟା",
      "ନାମଧାତୁ କ୍ରିୟା",
      "ମୌଳିକ କ୍ରିୟା"
    ],
    "correctAnswer": 2,
    "explanation": "ବିଶେଷଣ ପଦ 'ତରଳ'ରେ 'ଆଇ/ଏଇ' ପ୍ରତ୍ୟୟ ଯୋଗ ହୋଇ ଗଠିତ କ୍ରିୟା ପଦ 'ତରଳେଇବା' ହେଉଛି 'ନାମଧାତୁ କ୍ରିୟା' ।",
    "optionExplanations": [
      "କ୍ରିୟା ଭେଦ: ଏହା ବିଶେଷଣ 'ତରଳ'ରୁ ଗଠିତ ନାମଧାତୁ କ୍ରିୟା ।",
      "କ୍ରିୟା ଭେଦ: ଅନ୍ୟ ଦ୍ୱାରା କାର୍ଯ୍ୟ କରାଇଲେ ପ୍ରେରଣାର୍ଥକ କ୍ରିୟା ହୁଏ ।",
      "ସଠିକ୍ ଉତ୍ତର: ବିଶେଷଣ 'ତରଳ'ରୁ ସୃଷ୍ଟି ହୋଇଥିବାରୁ 'ତରଳେଇବା' ନାମଧାତୁ କ୍ରିୟା ଅଟେ ।",
      "କ୍ରିୟା ଭେଦ: ଧାତୁରୁ ସିଧାସଳଖ ଗଠିତ କ୍ରିୟା ମୌଳିକ କ୍ରିୟା ହୁଏ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-odia-05",
    "subject": "Odia Language",
    "topic": "ବଚନ",
    "question": "କେଉଁଟି ଏକବଚନର ଚିହ୍ନ ନୁହେଁ?",
    "options": [
      "ଖଣ୍ଡି",
      "ଟିଏ",
      "ଟି",
      "ଚୟ"
    ],
    "correctAnswer": 3,
    "explanation": "'ଖଣ୍ଡି', 'ଟିଏ' ଓ 'ଟି' ଏକବଚନବାଚକ ଚିହ୍ନ ଅଟନ୍ତି, କିନ୍ତୁ 'ଚୟ' (ଯଥା: କୁସୁମଚୟ, ପଦଚୟ) ବହୁବଚନବାଚକ ସମଷ୍ଟି ଚିହ୍ନ ଅଟେ ।",
    "optionExplanations": [
      "ଏକବଚନ ଚିହ୍ନ: 'ଖଣ୍ଡି' ଏକବଚନ ଚିହ୍ନ ଅଟେ ।",
      "ଏକବଚନ ଚିହ୍ନ: 'ଟିଏ' ଏକବଚନ ଚିହ୍ନ ଅଟେ ।",
      "ଏକବଚନ ଚିହ୍ନ: 'ଟି' ଏକବଚନ ଚିହ୍ନ ଅଟେ ।",
      "ସଠିକ୍ ଉତ୍ତର: 'ଚୟ' ବହୁବଚନ ଚିହ୍ନ ଅଟେ, ଏକବଚନର ଚିହ୍ନ ନୁହେଁ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-odia-06",
    "subject": "Odia Language",
    "topic": "ସନ୍ଧି",
    "question": "'ତତ୍' ଏବଂ 'ରୂପ' ଶବ୍ଦ ଦ୍ୱୟର ସଂଧି କଲେ କ'ଣ ହେବ?",
    "options": [
      "ତଦ୍ରୂପ",
      "ତଦ୍‌ରୂପ",
      "ତତୃପ",
      "ତତ୍‌ରୂପ"
    ],
    "correctAnswer": 0,
    "explanation": "ବ୍ୟଞ୍ଜନ ସନ୍ଧି ନିୟମ ଅନୁଯାୟୀ ବର୍ଗର ପ୍ରଥମ ବର୍ଣ୍ଣ 'ତ୍' ପରେ ଅନ୍ତଃସ୍ଥ 'ର୍' ଥିବାରୁ 'ତ୍' ସ୍ଥାନରେ ତୃତୀୟ ବର୍ଣ୍ଣ 'ଦ୍' ହୋଇ 'ର'-ଫଳା ସହ 'ତଦ୍ରୂପ' ଗଠିତ ହୁଏ ।",
    "optionExplanations": [
      "ସଠିକ୍ ଉତ୍ତର: 'ତତ୍ + ରୂପ = ତଦ୍ରୂପ' (ଯୁକ୍ତାକ୍ଷର 'ଦ୍ରୂ' ସହ) ଶୁଦ୍ଧ ସନ୍ଧି ରୂପ ଅଟେ ।",
      "ଯୁକ୍ତାକ୍ଷର ତ୍ରୁଟି: ହଳନ୍ତ 'ଦ୍' ସହ 'ର' ଅଲଗା ନ ରହି ଯୁକ୍ତାକ୍ଷର 'ଦ୍ରୂ' ('ତଦ୍ରୂପ') ହୁଏ ।",
      "ଅଶୁଦ୍ଧ ବନାନ: 'ତତୃପ' ଭୁଲ୍ ବନାନ ।",
      "ଅଶୁଦ୍ଧ ସନ୍ଧି: 'ତ୍' ବଦଳି 'ଦ୍' ହୋଇ 'ତଦ୍ରୂପ' ହୁଏ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-odia-07",
    "subject": "Odia Language",
    "topic": "କାଳ ଓ କ୍ରିୟା",
    "question": "ସୁଭଦ୍ରା ଧାନ କାଟୁଛି । କ୍ରିୟାଟି କେଉଁ କାଳରେ ଅଛି?",
    "options": [
      "ସଂପନ୍ନ ବର୍ତ୍ତମାନ",
      "ସଂପନ୍ନାସଂପନ୍ନ ବର୍ତ୍ତମାନ",
      "ସାଧାରଣ ବର୍ତ୍ତମାନ",
      "ଅସଂପନ୍ନ ବର୍ତ୍ତମାନ"
    ],
    "correctAnswer": 3,
    "explanation": "'କାଟୁଛି' କ୍ରିୟା ପଦରୁ ବର୍ତ୍ତମାନ ସମୟରେ ଧାନ କାଟିବା କାର୍ଯ୍ୟଟି ଚାଲୁ ରହିଥିବାର (ଅସମାପ୍ତ) ଜଣାପଡ଼ୁଥିବାରୁ ଏହା 'ଅସଂପନ୍ନ ବର୍ତ୍ତମାନ କାଳ' ଅଟେ ।",
    "optionExplanations": [
      "କାଳ ଭେଦ: 'କାଟିଛି' ସଂପନ୍ନ ବର୍ତ୍ତମାନ କାଳ, କିନ୍ତୁ 'କାଟୁଛି' ଅସଂପନ୍ନ ବର୍ତ୍ତମାନ କାଳ ।",
      "କାଳ ଭେଦ: 'ସଂପନ୍ନାସଂପନ୍ନ ବର୍ତ୍ତମାନ' ନାମରେ ପୃଥକ୍ କାଳ ନାହିଁ ।",
      "କାଳ ଭେଦ: 'କାଟେ' ସାଧାରଣ ବର୍ତ୍ତମାନ କାଳ ଅଟେ ।",
      "ସଠିକ୍ ଉତ୍ତର: ବର୍ତ୍ତମାନ କାଳରେ କାର୍ଯ୍ୟ ଚାଲୁ ରହିଥିବାରୁ 'କାଟୁଛି' ଅସଂପନ୍ନ ବର୍ତ୍ତମାନ କାଳରେ ଅଛି ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-odia-08",
    "subject": "Odia Language",
    "topic": "ଲିଙ୍ଗ ପରିବର୍ତ୍ତନ",
    "question": "କେଉଁଟି ପୁଂଲିଙ୍ଗବାଚକ ଶବ୍ଦ?",
    "options": [
      "ବାନ୍ଧୁରା",
      "ମଧ୍ୟମା",
      "କୁଟିଳା",
      "ଉତ୍ତରା"
    ],
    "correctAnswer": 0,
    "explanation": "'ମଧ୍ୟମା', 'କୁଟିଳା' ଓ 'ଉତ୍ତରା' ଆକାରାନ୍ତ ସ୍ତ୍ରୀଲିଙ୍ଗବାଚକ ଶବ୍ଦ ଅଟନ୍ତି, କିନ୍ତୁ 'ବାନ୍ଧୁରା' (ଅବିନ୍ୟସ୍ତ କେଶଯୁକ୍ତ ପୁରୁଷ) ପୁଂଲିଙ୍ଗବାଚକ ଶବ୍ଦ (ଯାହାର ସ୍ତ୍ରୀଲିଙ୍ଗ 'ବାନ୍ଧୁରୀ') ଅଟେ ।",
    "optionExplanations": [
      "ସଠିକ୍ ଉତ୍ତର: 'ବାନ୍ଧୁରା' ପୁଂଲିଙ୍ଗବାଚକ ଶବ୍ଦ ଅଟେ (ସ୍ତ୍ରୀଲିଙ୍ଗ 'ବାନ୍ଧୁରୀ') ।",
      "ସ୍ତ୍ରୀଲିଙ୍ଗ ଶବ୍ଦ: 'ମଧ୍ୟମା' ସ୍ତ୍ରୀଲିଙ୍ଗବାଚକ ଶବ୍ଦ (ପୁଂଲିଙ୍ଗ 'ମଧ୍ୟମ') ।",
      "ସ୍ତ୍ରୀଲିଙ୍ଗ ଶବ୍ଦ: 'କୁଟିଳା' ସ୍ତ୍ରୀଲିଙ୍ଗବାଚକ ଶବ୍ଦ (ପୁଂଲିଙ୍ଗ 'କୁଟିଳ') ।",
      "ସ୍ତ୍ରୀଲିଙ୍ଗ ଶବ୍ଦ: 'ଉତ୍ତରା' ସ୍ତ୍ରୀଲିଙ୍ଗବାଚକ ଶବ୍ଦ (ପୁଂଲିଙ୍ଗ 'ଉତ୍ତର') ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-odia-09",
    "subject": "Odia Language",
    "topic": "ଉପସର୍ଗ",
    "question": "ସଂସ୍କୃତ ଉପସର୍ଗ ବା ପୂର୍ବପ୍ରତ୍ୟୟ ଗୁଡ଼ିକର ସଂଖ୍ୟା କେତେ?",
    "options": [
      "22",
      "20",
      "19",
      "21"
    ],
    "correctAnswer": 1,
    "explanation": "ସଂସ୍କୃତ ବ୍ୟାକରଣ ଅନୁସାରେ 'ପ୍ର, ପରା, ଅପ, ସମ୍, ନି, ଅବ, ଅନୁ, ନିର୍, ଦୁର୍, ବି, ଅଧି, ସୁ, ଉତ୍, ପରି, ପ୍ରତି, ଅଭି, ଅତି, ଅପି, ଉପ, ଆ' — ମୋଟ ୨୦ଟି (20) ଉପସର୍ଗ ଅଛି ।",
    "optionExplanations": [
      "ସଂଖ୍ୟା ଭ୍ରମ: ସଂସ୍କୃତରେ 'ଦୁସ୍' ଓ 'ନିସ୍'କୁ ପୃଥକ୍ ଗଣିଲେ ୨୨ ହୁଏ, କିନ୍ତୁ ମାନକ ଓଡ଼ିଆ ବ୍ୟାକରଣ ଅନୁଯାୟୀ ସଂସ୍କୃତ ଉପସର୍ଗ ସଂଖ୍ୟା ୨୦ (20) ଅଟେ ।",
      "ସଠିକ୍ ଉତ୍ତର: ଓଡ଼ିଆ ବ୍ୟାକରଣ ଅନୁଯାୟୀ ସଂସ୍କୃତ ଉପସର୍ଗଗୁଡ଼ିକର ସଂଖ୍ୟା 20 ଅଟେ ।",
      "ସଂଖ୍ୟା ଅସଙ୍ଗତି: 19 ଭୁଲ୍ ସଂଖ୍ୟା ।",
      "ସଂଖ୍ୟା ଅସଙ୍ଗତି: 21 ଭୁଲ୍ ସଂଖ୍ୟା ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-odia-10",
    "subject": "Odia Language",
    "topic": "ଅବ୍ୟୟ ପଦ",
    "question": "ଯଥା, ତଥା, ପରି ଭଳି ଶବ୍ଦଗୁଡ଼ିକ କି ପ୍ରକାର ଅବ୍ୟୟ?",
    "options": [
      "ବିଯୋଜକ",
      "ସଂଯୋଜକ",
      "ସମ୍ଭାବନାସୂଚକ",
      "ସାଦୃଶ୍ୟବୋଧକ"
    ],
    "correctAnswer": 3,
    "explanation": "ଦୁଇଟି ବସ୍ତୁ ବା ବ୍ୟକ୍ତି ମଧ୍ୟରେ ସମାନତା ବା ତୁଳନା ('ଯଥା', 'ତଥା', 'ପରି', 'ଭଳି', 'ତୁଲ୍ୟ') ପ୍ରକାଶ କରୁଥିବାରୁ ଏମାନଙ୍କୁ 'ସାଦୃଶ୍ୟବୋଧକ ଅବ୍ୟୟ' କୁହାଯାଏ ।",
    "optionExplanations": [
      "ଅବ୍ୟୟ ଭେଦ: 'କିମ୍ବା', 'ଅଥବା', 'ବା' ବିଯୋଜକ ଅବ୍ୟୟ ଅଟନ୍ତି ।",
      "ଅବ୍ୟୟ ଭେଦ: 'ଓ', 'ଏବଂ', 'ଆଉ' ସଂଯୋଜକ ଅବ୍ୟୟ ଅଟନ୍ତି ।",
      "ଅବ୍ୟୟ ଭେଦ: 'ଯଦି', 'ଯଦ୍ୟପି', 'କାଳେ' ସମ୍ଭାବନାସୂଚକ ଅବ୍ୟୟ ଅଟନ୍ତି ।",
      "ସଠିକ୍ ଉତ୍ତର: 'ଯଥା', 'ତଥା', 'ପରି' ସାଦୃଶ୍ୟବୋଧକ ଅବ୍ୟୟ ଅଟନ୍ତି ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-odia-11",
    "subject": "Odia Language",
    "topic": "ବଚନ ଓ ଶୁଦ୍ଧ ପ୍ରୟୋଗ",
    "question": "ବଚନ ପ୍ରୟୋଗ ଦୃଷ୍ଟିରୁ କେଉଁଟି ଠିକ୍?",
    "options": [
      "ବିବିଧ ପ୍ରକାର ପଶୁ",
      "ଚାରି ପ୍ରକାର ରକମର ପଶୁ",
      "ଚତୁର୍ବିଧପଶୁ",
      "ଚତୁର୍ବିଧ ପ୍ରକାର ପଶୁ"
    ],
    "correctAnswer": 2,
    "explanation": "'ଚତୁର୍ବିଧ' ଶବ୍ଦ ମଧ୍ୟରେ 'ବିଧ' (ପ୍ରକାର) ଅର୍ଥ ନିହିତ ଥିବାରୁ ପୁନର୍ବାର 'ପ୍ରକାର' ଯୋଡ଼ିବା ବାହୁଲ୍ୟ ଦୋଷ; ତେଣୁ 'ଚତୁର୍ବିଧପଶୁ' ଶୁଦ୍ଧ ଅଟେ ।",
    "optionExplanations": [
      "ବାହୁଲ୍ୟ ଦୋଷ: 'ବିବିଧ' (ନାନା ପ୍ରକାର) ସହ ପୁଣି 'ପ୍ରକାର' ଯୋଡ଼ିବା ଅଶୁଦ୍ଧ ।",
      "ବାହୁଲ୍ୟ ଦୋଷ: 'ପ୍ରକାର' ଓ 'ରକମ' ଦୁଇଟି ସମାନାର୍ଥକ ପଦ ଏକାଠି ଲାଗିବା ଅଶୁଦ୍ଧ ।",
      "ସଠିକ୍ ଉତ୍ତର: 'ଚତୁର୍ବିଧପଶୁ' ବଚନ ପ୍ରୟୋଗ ଦୃଷ୍ଟିରୁ ସମ୍ପୂର୍ଣ୍ଣ ଶୁଦ୍ଧ ଅଟେ ।",
      "ବାହୁଲ୍ୟ ଦୋଷ: 'ଚତୁର୍ବିଧ' ସହ 'ପ୍ରକାର' ଯୋଡ଼ିବା ବାହୁଲ୍ୟ ଦୋଷ ଅଟେ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-odia-12",
    "subject": "Odia Language",
    "topic": "ଏକ ପଦରେ ପ୍ରକାଶ",
    "question": "ଆଚାରକୁ ଅତିକ୍ରମ କରି- ଏକ ପଦରେ ପ୍ରକାଶ କର ।",
    "options": [
      "ପ୍ରତ୍ୟାଚାର",
      "ଯଥାଚାର",
      "ଅତ୍ୟାଚାର",
      "ଉପାଚାର"
    ],
    "correctAnswer": 2,
    "explanation": "'ଅତି + ଆଚାର = ଅତ୍ୟାଚାର' (ଆଚାର ବା ମର୍ଯ୍ୟାଦାକୁ ଅତିକ୍ରମ କରି ଯେଉଁ ଆଚରଣ କରାଯାଏ) ।",
    "optionExplanations": [
      "ଅର୍ଥ ଅସଙ୍ଗତି: 'ପ୍ରତ୍ୟାଚାର' ଏହାର ଏକ ପଦ ରୂପ ନୁହେଁ ।",
      "ଅର୍ଥ ଅସଙ୍ଗତି: 'ଯଥାଚାର'ର ଅର୍ଥ ଆଚାର ଅନୁସାରେ (ଅତିକ୍ରମ ନ କରି) ।",
      "ସଠିକ୍ ଉତ୍ତର: 'ଆଚାରକୁ ଅତିକ୍ରମ କରି' = 'ଅତ୍ୟାଚାର' ।",
      "ଅର୍ଥ ଅସଙ୍ଗତି: 'ଉପାଚାର'ର ଅର୍ଥ ଉପଚାର ବା ପୂଜା ସାମଗ୍ରୀ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-odia-13",
    "subject": "Odia Language",
    "topic": "ସନ୍ଧି",
    "question": "ନିଃ+ମମ = ?",
    "options": [
      "ନିମର୍ମ",
      "ନିରମ",
      "ନିର୍ମମ",
      "ନିମମ"
    ],
    "correctAnswer": 2,
    "explanation": "ବିସର୍ଗ ସନ୍ଧି ନିୟମ ('ନିଃ + ମମ') ଅନୁଯାୟୀ ବିସର୍ଗ ସ୍ଥାନରେ 'ର୍' ଆଦେଶ ହୋଇ ପରବର୍ତ୍ତୀ 'ମ' ଉପରେ ରେଫ୍ ('ର୍ମ') ବସି 'ନିର୍ମମ' ହୁଏ ।",
    "optionExplanations": [
      "ରେଫ୍ ସ୍ଥାନ ତ୍ରୁଟି: ରେଫ୍ ('ର୍') ପ୍ରଥମ 'ମ' ଉପରେ ବସିବ, ଦ୍ୱିତୀୟ 'ମ' ଉପରେ ନୁହେଁ ।",
      "ଅଶୁଦ୍ଧ ବନାନ: 'ନିରମ' ସନ୍ଧି ନିୟମ ବିରୁଦ୍ଧ ।",
      "ସଠିକ୍ ଉତ୍ତର: 'ନିଃ + ମମ = ନିର୍ମମ' ହେଉଛି ଶୁଦ୍ଧ ସନ୍ଧି ରୂପ ।",
      "ଅଶୁଦ୍ଧ ବନାନ: ବିସର୍ଗ ଜନିତ ରେଫ୍ ('ର୍') ଲୋପ ପାଇଥିବାରୁ 'ନିମମ' ଭୁଲ୍ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-odia-14",
    "subject": "Odia Language",
    "topic": "କ୍ରିୟା ପଦ",
    "question": "ନାଚି ନଜାଣି ଅଗଣା ଦୋଷ । ରେଖାଙ୍କିତ ପଦଟି କି ପ୍ରକାର କ୍ରିୟା?",
    "options": [
      "ସମାପିକା",
      "ନାମଧାତୁ",
      "ପ୍ରେରଣାର୍ଥକ",
      "ଅସମାପିକା"
    ],
    "correctAnswer": 3,
    "explanation": "'ନାଚି' ପଦଟି ବାକ୍ୟର ଅର୍ଥ ସମ୍ପୂର୍ଣ୍ଣ ନ କରି ପରବର୍ତ୍ତୀ କ୍ରିୟା ଉପରେ ନିର୍ଭର କରୁଥିବାରୁ ଏହା 'ଅସମାପିକା କ୍ରିୟା' ଅଟେ ।",
    "optionExplanations": [
      "କ୍ରିୟା ଭେଦ: ବାକ୍ୟର ଅର୍ଥ ସମ୍ପୂର୍ଣ୍ଣ କରୁଥିବା କ୍ରିୟା ସମାପିକା କ୍ରିୟା ହୁଏ ।",
      "କ୍ରିୟା ଭେଦ: ବିଶେଷ୍ୟ/ବିଶେଷଣରୁ ଜାତ କ୍ରିୟା ନାମଧାତୁ କ୍ରିୟା ହୁଏ ।",
      "କ୍ରିୟା ଭେଦ: ଅନ୍ୟ ଦ୍ୱାରା କାର୍ଯ୍ୟ କରାଇଲେ ପ୍ରେରଣାର୍ଥକ କ୍ରିୟା ହୁଏ ।",
      "ସଠିକ୍ ଉତ୍ତର: ବାକ୍ୟ ସମାପ୍ତ କରୁନଥିବାରୁ 'ନାଚି' ଏକ ଅସମାପିକା କ୍ରିୟା ଅଟେ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-odia-15",
    "subject": "Odia Language",
    "topic": "କାରକ ଓ ବିଭକ୍ତି",
    "question": "କେଉଁଟି ସପ୍ତମୀ ବିଭକ୍ତିର ଉଦାହରଣ ନୁହେଁ ?",
    "options": [
      "ସଚିନ୍ ବେଟିଂରେ ନିପୁଣ",
      "ଶିଶୁଟି ଭୋକରେ କାନ୍ଦୁଛି",
      "ପୁସ୍ତକ ପ୍ରକାଶନରେ ଲେଖକ ଆନନ୍ଦିତ",
      "କବିମାନଙ୍କରେ କାଳିଦାସ"
    ],
    "correctAnswer": 1,
    "explanation": "'ଶିଶୁଟି ଭୋକରେ କାନ୍ଦୁଛି' ବାକ୍ୟରେ ହେତୁ ବା କାରଣ ('ଭୋକ ହେତୁ') ଅର୍ଥରେ ତୃତୀୟା ବିଭକ୍ତି ('ହେତୌ ତୃତୀୟା') ହୋଇଛି, ଯେତେବେଳେ କି ଅନ୍ୟ ତିନୋଟିରେ ସପ୍ତମୀ ବିଭକ୍ତି ହୋଇଛି ।",
    "optionExplanations": [
      "ସପ୍ତମୀ ବିଭକ୍ତି: 'ବେଟିଂରେ ନିପୁଣ' ପଦରେ ବିଷୟାଧିକରଣେ ସପ୍ତମୀ ବିଭକ୍ତି ହୋଇଛି ।",
      "ସଠିକ୍ ଉତ୍ତର: 'ଭୋକରେ କାନ୍ଦୁଛି' ବାକ୍ୟରେ ହେତୁ ଅର୍ଥରେ ତୃତୀୟା ବିଭକ୍ତି ହୋଇଥିବାରୁ ଏହା ସପ୍ତମୀ ବିଭକ୍ତିର ଉଦାହରଣ ନୁହେଁ ।",
      "ସପ୍ତମୀ ବିଭକ୍ତି: 'ପୁସ୍ତକ ପ୍ରକାଶନରେ' ପଦରେ ଭାବେ ସପ୍ତମୀ ବିଭକ୍ତି ହୋଇଛି ।",
      "ସପ୍ତମୀ ବିଭକ୍ତି: 'କବିମାନଙ୍କରେ' ପଦରେ ନିର୍ଦ୍ଧାରଣେ ସପ୍ତମୀ ବିଭକ୍ତି ହୋଇଛି ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-odia-16",
    "subject": "Odia Language",
    "topic": "ଅନୁଚ୍ଛେଦ ଓ ସାହିତ୍ୟ (Comprehension)",
    "passage": "ଓଡ଼ିଆ ଭାଷାରେ ବିଶେଷ୍ୟ, ସର୍ବନାମ ଓ ବିଶେଷଣ ପଦର ଲିଙ୍ଗ ବିଚାର କରାଯାଏ । ବିଶେଷ୍ୟ ପଦର ଅର୍ଥକୁ ନେଇ ତାହା ଚାରୋଟି ଶ୍ରେଣୀର ଲିଙ୍ଗ ମଧ୍ୟରୁ କେଉଁ ଶ୍ରେଣୀୟ ସ୍ଥିର କରାଯାଏ, ଅର୍ଥାତ ପଦର ପ୍ରକୃତି ଗତ ଲିଙ୍ଗକୁ ଅନୁସରଣ କରି ଲିଙ୍ଗ ନିର୍ଣ୍ଣୟ କରାଯାଇଥାଏ । ଏହି ଲିଙ୍ଗଭେଦ ଦ୍ୱାରା ବାକ୍ୟରେ ଥିବା ଅନ୍ୟପଦମାନଙ୍କର ଯଥା – ସର୍ବନାମ, କ୍ରିୟା ପ୍ରଭୃତିରେ କୌଣସି ପରିବର୍ତ୍ତନ ଘଟେ ନାହିଁ । ଓଡ଼ିଆ ଭାଷାରେ ବଡ଼, ସାନ, ଛୋଟ ପ୍ରଭୃତି କେତେକ ବିଶେଷଣ ପଦ ବିଶେଷ୍ୟ ପଦ ପୂର୍ବରୁ ବ୍ୟବହୃତ ହୁଏ । ସେହି ପଦଗୁଡ଼ିକ ଆକାରରେ ପରିବର୍ତ୍ତିତ ନହେଲେ ପୁଂଲିଙ୍ଗ, ସ୍ତ୍ରୀଲିଙ୍ଗ ଓ କ୍ଲୀବଲିଙ୍ଗରେ ବିଶେଷଣ ରୂପ ବ୍ୟବହୃତ ହୁଅନ୍ତି । ସର୍ବନାମ ପଦ ବିଶେଷ୍ୟ ପଦ ପରିବର୍ତ୍ତେ ବ୍ୟବହୃତ ହେଉଥିବାରୁ ତାହା ବିଶେଷ୍ୟର ଲିଙ୍ଗ ଗ୍ରହଣ କରେ ।",
    "question": "ବଧୂ ବରାଦ କରିଥିବା ଶଙ୍ଖା ଆଣିବାରେ ବୁଢ଼ାର ଡେରି ହେଲା କାହିଁକି?",
    "options": [
      "ଅସୁସ୍ଥତା",
      "ଅତ୍ୟଧିକ ଖରା",
      "ମୁଣ୍ଡ ଖରାପ",
      "ମୃତ୍ୟୁ"
    ],
    "correctAnswer": 0,
    "explanation": "ଫକୀର ମୋହନ ସେନାପତିଙ୍କ ବିଖ୍ୟାତ ଗଳ୍ପ 'ବୁଢ଼ା ଶଙ୍ଖାରି' ଅନୁଯାୟୀ ବୁଢ଼ାର ଅସୁସ୍ଥତା ଯୋଗୁଁ ବଧୂ ବରାଦ କରିଥିବା ଶଙ୍ଖା ଆଣିବାରେ ଡେରି ହୋଇଥିଲା ।",
    "optionExplanations": [
      "ସଠିକ୍ ଉତ୍ତର: ବୁଢ଼ାର 'ଅସୁସ୍ଥତା' ଯୋଗୁଁ ଶଙ୍ଖା ଆଣିବାରେ ବିଳମ୍ବ ହୋଇଥିଲା ।",
      "ତଥ୍ୟ ଅସଙ୍ଗତି: ଅତ୍ୟଧିକ ଖରା ମୁଖ୍ୟ କାରଣ ନଥିଲା ।",
      "ତଥ୍ୟ ଅସଙ୍ଗତି: ମୁଣ୍ଡ ଖରାପ ହୋଇ ନଥିଲା ।",
      "ତଥ୍ୟ ଅସଙ୍ଗତି: ବୁଢ଼ାର ମୃତ୍ୟୁ ହୋଇ ନଥିଲା, ସେ ଅସୁସ୍ଥ ଥିଲା ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-odia-17",
    "subject": "Odia Language",
    "topic": "ଅନୁଚ୍ଛେଦ ଓ ସାହିତ୍ୟ (Comprehension)",
    "passage": "ଓଡ଼ିଆ ଭାଷାରେ ବିଶେଷ୍ୟ, ସର୍ବନାମ ଓ ବିଶେଷଣ ପଦର ଲିଙ୍ଗ ବିଚାର କରାଯାଏ । ବିଶେଷ୍ୟ ପଦର ଅର୍ଥକୁ ନେଇ ତାହା ଚାରୋଟି ଶ୍ରେଣୀର ଲିଙ୍ଗ ମଧ୍ୟରୁ କେଉଁ ଶ୍ରେଣୀୟ ସ୍ଥିର କରାଯାଏ, ଅର୍ଥାତ ପଦର ପ୍ରକୃତି ଗତ ଲିଙ୍ଗକୁ ଅନୁସରଣ କରି ଲିଙ୍ଗ ନିର୍ଣ୍ଣୟ କରାଯାଇଥାଏ । ଏହି ଲିଙ୍ଗଭେଦ ଦ୍ୱାରା ବାକ୍ୟରେ ଥିବା ଅନ୍ୟପଦମାନଙ୍କର ଯଥା – ସର୍ବନାମ, କ୍ରିୟା ପ୍ରଭୃତିରେ କୌଣସି ପରିବର୍ତ୍ତନ ଘଟେ ନାହିଁ । ଓଡ଼ିଆ ଭାଷାରେ ବଡ଼, ସାନ, ଛୋଟ ପ୍ରଭୃତି କେତେକ ବିଶେଷଣ ପଦ ବିଶେଷ୍ୟ ପଦ ପୂର୍ବରୁ ବ୍ୟବହୃତ ହୁଏ । ସେହି ପଦଗୁଡ଼ିକ ଆକାରରେ ପରିବର୍ତ୍ତିତ ନହେଲେ ପୁଂଲିଙ୍ଗ, ସ୍ତ୍ରୀଲିଙ୍ଗ ଓ କ୍ଲୀବଲିଙ୍ଗରେ ବିଶେଷଣ ରୂପ ବ୍ୟବହୃତ ହୁଅନ୍ତି । ସର୍ବନାମ ପଦ ବିଶେଷ୍ୟ ପଦ ପରିବର୍ତ୍ତେ ବ୍ୟବହୃତ ହେଉଥିବାରୁ ତାହା ବିଶେଷ୍ୟର ଲିଙ୍ଗ ଗ୍ରହଣ କରେ ।",
    "question": "‘ବୁଢ଼ା ଶଙ୍ଖାରି' ଗଳ୍ପଟି କେଉଁ ଗଳ୍ପ ଦ୍ୱାରା ପ୍ରଭାବିତ?",
    "options": [
      "ଚୁଡ଼ିବାଲା",
      "ଚୁଡ଼ିବାଲି",
      "ଶଙ୍ଖାରୀ",
      "ବେଲୁନବାଲା"
    ],
    "correctAnswer": 0,
    "explanation": "ଫକୀର ମୋହନ ସେନାପତିଙ୍କ 'ବୁଢ଼ା ଶଙ୍ଖାରି' ଗଳ୍ପଟି ରବୀନ୍ଦ୍ରନାଥ ଠାକୁରଙ୍କ 'କାବୁଲିବାଲା' / 'ଚୁଡ଼ିବାଲା' ଭାବଧାରା ଦ୍ୱାରା ପ୍ରଭାବିତ ।",
    "optionExplanations": [
      "ସଠିକ୍ ଉତ୍ତର: ସରକାରୀ ଉତ୍ତର କୁଞ୍ଜିକା ଅନୁଯାୟୀ 'ଚୁଡ଼ିବାଲା' ସଠିକ୍ ଉତ୍ତର ଅଟେ ।",
      "ଶବ୍ଦ ଅସଙ୍ଗତି: 'ଚୁଡ଼ିବାଲି' ନୁହେଁ, 'ଚୁଡ଼ିବାଲା' ।",
      "ଶବ୍ଦ ଅସଙ୍ଗତି: 'ଶଙ୍ଖାରୀ' ଗଳ୍ପର ନିଜସ୍ୱ ଶୀର୍ଷକ ଅଟେ ।",
      "ଶବ୍ଦ ଅସଙ୍ଗତି: 'ବେଲୁନବାଲା' ଭୁଲ୍ ବିକଳ୍ପ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-odia-18",
    "subject": "Odia Language",
    "topic": "ଅନୁଚ୍ଛେଦ ଓ ସାହିତ୍ୟ (Comprehension)",
    "passage": "ଓଡ଼ିଆ ଭାଷାରେ ବିଶେଷ୍ୟ, ସର୍ବନାମ ଓ ବିଶେଷଣ ପଦର ଲିଙ୍ଗ ବିଚାର କରାଯାଏ । ବିଶେଷ୍ୟ ପଦର ଅର୍ଥକୁ ନେଇ ତାହା ଚାରୋଟି ଶ୍ରେଣୀର ଲିଙ୍ଗ ମଧ୍ୟରୁ କେଉଁ ଶ୍ରେଣୀୟ ସ୍ଥିର କରାଯାଏ, ଅର୍ଥାତ ପଦର ପ୍ରକୃତି ଗତ ଲିଙ୍ଗକୁ ଅନୁସରଣ କରି ଲିଙ୍ଗ ନିର୍ଣ୍ଣୟ କରାଯାଇଥାଏ । ଏହି ଲିଙ୍ଗଭେଦ ଦ୍ୱାରା ବାକ୍ୟରେ ଥିବା ଅନ୍ୟପଦମାନଙ୍କର ଯଥା – ସର୍ବନାମ, କ୍ରିୟା ପ୍ରଭୃତିରେ କୌଣସି ପରିବର୍ତ୍ତନ ଘଟେ ନାହିଁ । ଓଡ଼ିଆ ଭାଷାରେ ବଡ଼, ସାନ, ଛୋଟ ପ୍ରଭୃତି କେତେକ ବିଶେଷଣ ପଦ ବିଶେଷ୍ୟ ପଦ ପୂର୍ବରୁ ବ୍ୟବହୃତ ହୁଏ । ସେହି ପଦଗୁଡ଼ିକ ଆକାରରେ ପରିବର୍ତ୍ତିତ ନହେଲେ ପୁଂଲିଙ୍ଗ, ସ୍ତ୍ରୀଲିଙ୍ଗ ଓ କ୍ଲୀବଲିଙ୍ଗରେ ବିଶେଷଣ ରୂପ ବ୍ୟବହୃତ ହୁଅନ୍ତି । ସର୍ବନାମ ପଦ ବିଶେଷ୍ୟ ପଦ ପରିବର୍ତ୍ତେ ବ୍ୟବହୃତ ହେଉଥିବାରୁ ତାହା ବିଶେଷ୍ୟର ଲିଙ୍ଗ ଗ୍ରହଣ କରେ ।",
    "question": "‘କାବୁଲିବାଲା' ର ରଚୟିତା କିଏ ?",
    "options": [
      "ପ୍ରେମଚନ୍ଦ",
      "ରବୀନ୍ଦ୍ରନାଥ",
      "ଜିତେନ୍ଦ୍ରନାଥ",
      "ରାନୁଚାନ୍ଦ"
    ],
    "correctAnswer": 1,
    "explanation": "ବିଶ୍ୱପ୍ରସିଦ୍ଧ ବଙ୍ଗଳା କ୍ଷୁଦ୍ରଗଳ୍ପ 'କାବୁଲିବାଲା'ର ରଚୟିତା ହେଉଛନ୍ତି ବିଶ୍ୱକବି ରବୀନ୍ଦ୍ରନାଥ ଠାକୁର ।",
    "optionExplanations": [
      "ଲେଖକ ଅସଙ୍ଗତି: ମୁନ୍‌ସୀ ପ୍ରେମଚନ୍ଦ ହିନ୍ଦୀ କଥାସମ୍ରାଟ ଥିଲେ, 'କାବୁଲିବାଲା'ର ରଚୟିତା ନୁହନ୍ତି ।",
      "ସଠିକ୍ ଉତ୍ତର: ରବୀନ୍ଦ୍ରନାଥ ଠାକୁର 'କାବୁଲିବାଲା' ଗଳ୍ପ ରଚନା କରିଛନ୍ତି ।",
      "ଲେଖକ ଅସଙ୍ଗତି: ଜିତେନ୍ଦ୍ରନାଥ ଏହାର ରଚୟିତା ନୁହନ୍ତି ।",
      "ଲେଖକ ଅସଙ୍ଗତି: ରାନୁଚାନ୍ଦ ଭୁଲ୍ ବିକଳ୍ପ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-odia-19",
    "subject": "Odia Language",
    "topic": "ଅନୁଚ୍ଛେଦ ଓ ସାହିତ୍ୟ (Comprehension)",
    "passage": "ଓଡ଼ିଆ ଭାଷାରେ ବିଶେଷ୍ୟ, ସର୍ବନାମ ଓ ବିଶେଷଣ ପଦର ଲିଙ୍ଗ ବିଚାର କରାଯାଏ । ବିଶେଷ୍ୟ ପଦର ଅର୍ଥକୁ ନେଇ ତାହା ଚାରୋଟି ଶ୍ରେଣୀର ଲିଙ୍ଗ ମଧ୍ୟରୁ କେଉଁ ଶ୍ରେଣୀୟ ସ୍ଥିର କରାଯାଏ, ଅର୍ଥାତ ପଦର ପ୍ରକୃତି ଗତ ଲିଙ୍ଗକୁ ଅନୁସରଣ କରି ଲିଙ୍ଗ ନିର୍ଣ୍ଣୟ କରାଯାଇଥାଏ । ଏହି ଲିଙ୍ଗଭେଦ ଦ୍ୱାରା ବାକ୍ୟରେ ଥିବା ଅନ୍ୟପଦମାନଙ୍କର ଯଥା – ସର୍ବନାମ, କ୍ରିୟା ପ୍ରଭୃତିରେ କୌଣସି ପରିବର୍ତ୍ତନ ଘଟେ ନାହିଁ । ଓଡ଼ିଆ ଭାଷାରେ ବଡ଼, ସାନ, ଛୋଟ ପ୍ରଭୃତି କେତେକ ବିଶେଷଣ ପଦ ବିଶେଷ୍ୟ ପଦ ପୂର୍ବରୁ ବ୍ୟବହୃତ ହୁଏ । ସେହି ପଦଗୁଡ଼ିକ ଆକାରରେ ପରିବର୍ତ୍ତିତ ନହେଲେ ପୁଂଲିଙ୍ଗ, ସ୍ତ୍ରୀଲିଙ୍ଗ ଓ କ୍ଲୀବଲିଙ୍ଗରେ ବିଶେଷଣ ରୂପ ବ୍ୟବହୃତ ହୁଅନ୍ତି । ସର୍ବନାମ ପଦ ବିଶେଷ୍ୟ ପଦ ପରିବର୍ତ୍ତେ ବ୍ୟବହୃତ ହେଉଥିବାରୁ ତାହା ବିଶେଷ୍ୟର ଲିଙ୍ଗ ଗ୍ରହଣ କରେ ।",
    "question": "ନୂଆବଧୂକୁ ଦେଖି ବୁଢ଼ା ମନରେ କି ପ୍ରେମ ଜାଗ୍ରତ ହୋଇଛି ?",
    "options": [
      "କଳୁଷିତ",
      "ଅପତ୍ୟ",
      "ଦାମ୍ପତ୍ୟ",
      "ଶାଶ୍ୱତ"
    ],
    "correctAnswer": 1,
    "explanation": "ନୂଆବଧୂକୁ ଦେଖି ବୁଢ଼ା ଶଙ୍ଖାରି ମନରେ ନିଜର ମୃତ କନ୍ୟା ସ୍ମୃତିରେ ପିତୃସୁଲଭ 'ଅପତ୍ୟ' (ସନ୍ତାନ ପ୍ରତି ସ୍ନେହ) ପ୍ରେମ ଜାଗ୍ରତ ହୋଇଥିଲା ।",
    "optionExplanations": [
      "ବିପରୀତ ଅର୍ଥ: 'କଳୁଷିତ' ସମ୍ପୂର୍ଣ୍ଣ ବିପରୀତ ଭାବ ।",
      "ସଠିକ୍ ଉତ୍ତର: ନୂଆବଧୂକୁ ଦେଖି ବୁଢ଼ା ମନରେ ପିତୃସୁଲଭ 'ଅପତ୍ୟ' ସ୍ନେହ ଜାଗ୍ରତ ହୋଇଥିଲା ।",
      "ଅର୍ଥ ଅସଙ୍ଗତି: 'ଦାମ୍ପତ୍ୟ' ପ୍ରେମ ନୁହେଁ, ପିତା-କନ୍ୟାର ଅପତ୍ୟ ସ୍ନେହ ଥିଲା ।",
      "ଅର୍ଥ ଅସଙ୍ଗତି: ନିର୍ଦ୍ଦିଷ୍ଟ ଭାବରେ 'ଅପତ୍ୟ' ସ୍ନେହ ସଠିକ୍ ଉତ୍ତର ଅଟେ ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-odia-20",
    "subject": "Odia Language",
    "topic": "ଅନୁଚ୍ଛେଦ ଓ ସାହିତ୍ୟ (Comprehension)",
    "passage": "ଓଡ଼ିଆ ଭାଷାରେ ବିଶେଷ୍ୟ, ସର୍ବନାମ ଓ ବିଶେଷଣ ପଦର ଲିଙ୍ଗ ବିଚାର କରାଯାଏ । ବିଶେଷ୍ୟ ପଦର ଅର୍ଥକୁ ନେଇ ତାହା ଚାରୋଟି ଶ୍ରେଣୀର ଲିଙ୍ଗ ମଧ୍ୟରୁ କେଉଁ ଶ୍ରେଣୀୟ ସ୍ଥିର କରାଯାଏ, ଅର୍ଥାତ ପଦର ପ୍ରକୃତି ଗତ ଲିଙ୍ଗକୁ ଅନୁସରଣ କରି ଲିଙ୍ଗ ନିର୍ଣ୍ଣୟ କରାଯାଇଥାଏ । ଏହି ଲିଙ୍ଗଭେଦ ଦ୍ୱାରା ବାକ୍ୟରେ ଥିବା ଅନ୍ୟପଦମାନଙ୍କର ଯଥା – ସର୍ବନାମ, କ୍ରିୟା ପ୍ରଭୃତିରେ କୌଣସି ପରିବର୍ତ୍ତନ ଘଟେ ନାହିଁ । ଓଡ଼ିଆ ଭାଷାରେ ବଡ଼, ସାନ, ଛୋଟ ପ୍ରଭୃତି କେତେକ ବିଶେଷଣ ପଦ ବିଶେଷ୍ୟ ପଦ ପୂର୍ବରୁ ବ୍ୟବହୃତ ହୁଏ । ସେହି ପଦଗୁଡ଼ିକ ଆକାରରେ ପରିବର୍ତ୍ତିତ ନହେଲେ ପୁଂଲିଙ୍ଗ, ସ୍ତ୍ରୀଲିଙ୍ଗ ଓ କ୍ଲୀବଲିଙ୍ଗରେ ବିଶେଷଣ ରୂପ ବ୍ୟବହୃତ ହୁଅନ୍ତି । ସର୍ବନାମ ପଦ ବିଶେଷ୍ୟ ପଦ ପରିବର୍ତ୍ତେ ବ୍ୟବହୃତ ହେଉଥିବାରୁ ତାହା ବିଶେଷ୍ୟର ଲିଙ୍ଗ ଗ୍ରହଣ କରେ ।",
    "question": "ବଧୂ ବରାଦ କରିଥିବା ଶଙ୍ଖା ଆଣି ବୁଢ଼ା କ'ଣ ଦେଖୁଛି?",
    "options": [
      "ବଧୂର ମୃତ୍ୟୁ",
      "ବଧୂର ପିଲା",
      "ବଧୂର ଅନୁପସ୍ଥିତି",
      "ବଧୂର ବିଧବା ବେଶ"
    ],
    "correctAnswer": 3,
    "explanation": "ଗଳ୍ପର କରୁଣ ପରିସମାପ୍ତିରେ ବୁଢ଼ା ଶଙ୍ଖାରି ଶଙ୍ଖା ନେଇ ପହଞ୍ଚିବା ବେଳକୁ ବଧୂର ସ୍ୱାମୀ ମୃତ୍ୟୁବରଣ କରିସାରିଥିଲେ ଏବଂ ସେ 'ବଧୂର ବିଧବା ବେଶ' ଦେଖିବାକୁ ପାଇଲା ।",
    "optionExplanations": [
      "ତଥ୍ୟ ଅସଙ୍ଗତି: ବଧୂର ନୁହେଁ, ବଧୂର ସ୍ୱାମୀଙ୍କ ମୃତ୍ୟୁ ଘଟିଥିଲା ।",
      "ତଥ୍ୟ ଅସଙ୍ଗତି: ବଧୂର ପିଲା ନଥିଲେ ।",
      "ତଥ୍ୟ ଅସଙ୍ଗତି: ବଧୂ ଘରେ ଥିଲେ, କିନ୍ତୁ ବିଧବା ବେଶରେ ଥିଲେ ।",
      "ସଠିକ୍ ଉତ୍ତର: ବୁଢ଼ା ଶଙ୍ଖା ଆଣି ପହଞ୍ଚି 'ବଧୂର ବିଧବା ବେଶ' ଦେଖିବାକୁ ପାଇଲା ।"
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-eng-01",
    "subject": "English",
    "topic": "Direct & Indirect Speech",
    "question": "Convert the given direct/ indirect speech to indirect/ direct speech with the help of the given options. Karan said, \"We are playing a game today.\"",
    "options": [
      "Karan said to that they were playing a game that day.",
      "Karan said that they were playing a game today.",
      "Karan said that they are playing a game that day.",
      "Karan said that they were playing a game that day."
    ],
    "correctAnswer": 3,
    "explanation": "After past reporting verb 'Karan said', 'We' shifts to 'they', Present Continuous ('are playing') backshifts to Past Continuous ('were playing'), and 'today' shifts to 'that day'.",
    "optionExplanations": [
      "Preposition Error: 'said to that' is ungrammatical ('said to' requires a personal object like 'me').",
      "Time Shift Omission: Leaves 'today' unshifted instead of changing to 'that day'.",
      "Tense Backshift Error: Leaves 'are playing' in present tense instead of backshifting to 'were playing'.",
      "Correct: 'Karan said that they were playing a game that day.' applies every reported speech shift accurately."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-eng-02",
    "subject": "English",
    "topic": "Prepositions & Connectors",
    "question": "She missed her flight ________ heavy traffic.",
    "options": [
      "moreover",
      "since",
      "due to",
      "because"
    ],
    "correctAnswer": 2,
    "explanation": "'heavy traffic' is a noun phrase (not a finite clause with a verb), so it must be preceded by the compound preposition 'due to' ('missed her flight due to heavy traffic').",
    "optionExplanations": [
      "Meaning & Grammar Error: 'moreover' is an additive conjunctive adverb, not a causal preposition.",
      "Grammar Error: 'since' as a causal conjunction requires a full finite clause (subject + verb), not a noun phrase alone.",
      "Correct: Compound preposition 'due to' governs the noun phrase 'heavy traffic' to express cause.",
      "Grammar Error: 'because' introduces a full clause ('because the traffic was heavy'), whereas 'because of' or 'due to' is needed before a noun phrase."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-eng-03",
    "subject": "English",
    "topic": "Active & Passive Voice",
    "question": "Find the correct active voice for the given sentence in passive voice from the given alternatives. The elephant herds were being led by their female heads.",
    "options": [
      "Their female heads are leading the elephant herds.",
      "Their female heads leading the elephant herds.",
      "Their female heads were leading the elephant herds.",
      "Their female heads were being led the elephant herds."
    ],
    "correctAnswer": 2,
    "explanation": "Past Continuous passive ('were being led by their female heads') converts back to Past Continuous active ('Their female heads were leading the elephant herds.').",
    "optionExplanations": [
      "Tense Mismatch: Present Continuous 'are leading' alters the original Past Continuous tense ('were being led').",
      "Auxiliary Omission: Omits the mandatory past auxiliary 'were' before 'leading'.",
      "Correct: Past Continuous active 'Their female heads were leading the elephant herds.' matches the passive tense accurately.",
      "Voice Error: Retains passive 'were being led', reversing the meaning."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-eng-04",
    "subject": "English",
    "topic": "Prepositions",
    "question": "Choose the best preposition from the given alternatives for the blank in the given question. He is ready to move ________ his pets.",
    "options": [
      "within",
      "along",
      "with",
      "through"
    ],
    "correctAnswer": 2,
    "explanation": "'with' denotes accompaniment ('move with his pets' = relocate together with his pets).",
    "optionExplanations": [
      "Preposition Mismatch: 'within' indicates spatial or temporal boundaries ('inside'), not accompaniment.",
      "Grammar Error: 'along' requires 'with' ('along with his pets') when preceding a noun phrase of accompaniment.",
      "Correct: 'with' expresses accompaniment ('move with his pets').",
      "Preposition Mismatch: 'through' denotes passage across a medium or place."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-eng-05",
    "subject": "English",
    "topic": "Active & Passive Voice",
    "question": "Find the correct active/ passive voice for the given sentence in passive/ active voice from the given alternatives. They will declare holiday, in case of floods.",
    "options": [
      "Holiday will declared by them, in case of floods.",
      "Holiday will be declared by them, in case of floods.",
      "Holiday would be declared by them, in case of floods.",
      "Holiday will declare by them, in case of floods."
    ],
    "correctAnswer": 1,
    "explanation": "Simple Future active ('will declare') converts to Simple Future passive 'will be + V3' ('Holiday will be declared by them, in case of floods.').",
    "optionExplanations": [
      "Auxiliary Omission: 'will declared' omits the mandatory passive auxiliary 'be'.",
      "Correct: Simple Future passive 'Holiday will be declared by them, in case of floods.' is grammatically complete.",
      "Modal Mismatch: Changes 'will' to past modal 'would', altering the tense.",
      "Verb Form Error: Uses active base verb 'declare' instead of passive 'be declared'."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-eng-06",
    "subject": "English",
    "topic": "Articles & Determiners",
    "question": "Add ________ bowl of sugar to the water to make syrup.",
    "options": [
      "the",
      "this",
      "an",
      "a"
    ],
    "correctAnswer": 3,
    "explanation": "Singular countable measure phrase 'bowl of sugar' begins with a consonant sound (/b/) and takes the indefinite article 'a' ('Add a bowl of sugar').",
    "optionExplanations": [
      "Definiteness Error: Indefinite 'a bowl of sugar' is standard in general recipe instructions.",
      "Context Mismatch: No specific bowl is being pointed at demonstratively, making 'a' natural.",
      "Phonetic Error: 'an' is used before vowel sounds, whereas 'bowl' starts with consonant /b/.",
      "Correct: Indefinite article 'a' precedes consonant-initial singular 'bowl of sugar'."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-eng-07",
    "subject": "English",
    "topic": "Tenses",
    "question": "Fill in the blank with suitable tense. I ________ for this book since Monday.",
    "options": [
      "has been searching",
      "has searched",
      "have been searching",
      "had searched"
    ],
    "correctAnswer": 2,
    "explanation": "Duration from a past starting point up to the present ('since Monday') with first-person pronoun 'I' requires Present Perfect Continuous ('have been searching').",
    "optionExplanations": [
      "Agreement Error: Third-person singular auxiliary 'has' disagrees with first-person subject 'I'.",
      "Agreement Error: Singular 'has' disagrees with 'I'.",
      "Correct: First-person 'I' + Present Perfect Continuous 'have been searching' pairs with 'since Monday'.",
      "Tense Mismatch: Past Perfect 'had searched' requires a past reference event rather than 'since Monday' up to now."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-eng-08",
    "subject": "English",
    "topic": "Reading Comprehension",
    "passage": "On the 10th or 11th of January, after being declared an outlaw by the Senate following the expulsion of the tribunes, Caesar crossed the Rubicon, a small river marking the boundary between Cisalpine Gaul and Italy. Caesar became a rebel against the Gallic forces. On both sides, the rank-and-file soldiers followed their leaders: \"the Gallic legions obeyed their patron and benefactor, others followed Pompey.\nCaesar made sure to address his men; in his own account, he spoke of injustices done to him by his political enemies, how Pompey had betrayed him, and focused mostly on how the rights of tribunes had been trampled by the senate's ignoring tribunician vetoes, parading the tribunes who had fled the city before the troops in their disguises. On the senatus consultum ultimum, Caesar argued it was unnecessary and should be confined only to circumstances in which Rome was under direct threat. For most Romans, the choice of what side to pick was difficult. Only a small number of people were committed to one side or the other at the onset of hostilities. Caesar's most trusted lieutenant in Gaul, Titus Labienus defected from Caesar to Pompey, possibly due to Caesar's hoarding of military glories or an earlier loyalty to Pompey, resulting in the fall of regime of Caesar and Rome.",
    "question": "Who was branded an outlaw?",
    "options": [
      "Titus",
      "Caesar",
      "Pompey",
      "Plutarch"
    ],
    "correctAnswer": 1,
    "explanation": "The opening sentence explicitly states: 'On the 10th or 11th of January, after being declared an outlaw by the Senate following the expulsion of the tribunes, Caesar crossed the Rubicon...'",
    "optionExplanations": [
      "Character Mismatch: Titus Labienus was Caesar's lieutenant who later defected to Pompey.",
      "Correct: Julius Caesar was declared/branded an outlaw by the Roman Senate.",
      "Character Mismatch: Pompey was Caesar's political rival backed by the Senate.",
      "Passage Mismatch: Plutarch is not mentioned in the passage."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-eng-09",
    "subject": "English",
    "topic": "Reading Comprehension",
    "passage": "On the 10th or 11th of January, after being declared an outlaw by the Senate following the expulsion of the tribunes, Caesar crossed the Rubicon, a small river marking the boundary between Cisalpine Gaul and Italy. Caesar became a rebel against the Gallic forces. On both sides, the rank-and-file soldiers followed their leaders: \"the Gallic legions obeyed their patron and benefactor, others followed Pompey.\nCaesar made sure to address his men; in his own account, he spoke of injustices done to him by his political enemies, how Pompey had betrayed him, and focused mostly on how the rights of tribunes had been trampled by the senate's ignoring tribunician vetoes, parading the tribunes who had fled the city before the troops in their disguises. On the senatus consultum ultimum, Caesar argued it was unnecessary and should be confined only to circumstances in which Rome was under direct threat. For most Romans, the choice of what side to pick was difficult. Only a small number of people were committed to one side or the other at the onset of hostilities. Caesar's most trusted lieutenant in Gaul, Titus Labienus defected from Caesar to Pompey, possibly due to Caesar's hoarding of military glories or an earlier loyalty to Pompey, resulting in the fall of regime of Caesar and Rome.",
    "question": "Who declared the person an outlaw?",
    "options": [
      "the senate",
      "the tribunes",
      "Meander",
      "Gallic forces"
    ],
    "correctAnswer": 0,
    "explanation": "The first sentence explicitly states: 'after being declared an outlaw by the Senate following the expulsion of the tribunes...'",
    "optionExplanations": [
      "Correct: The Roman Senate declared Caesar an outlaw.",
      "Passage Mismatch: The tribunes were expelled by the Senate and fled the city to Caesar.",
      "Passage Mismatch: 'Meander' is not mentioned in the text.",
      "Passage Mismatch: The Gallic forces were the army Caesar marched against/from, not the body that declared him an outlaw."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-eng-10",
    "subject": "English",
    "topic": "Reading Comprehension",
    "passage": "On the 10th or 11th of January, after being declared an outlaw by the Senate following the expulsion of the tribunes, Caesar crossed the Rubicon, a small river marking the boundary between Cisalpine Gaul and Italy. Caesar became a rebel against the Gallic forces. On both sides, the rank-and-file soldiers followed their leaders: \"the Gallic legions obeyed their patron and benefactor, others followed Pompey.\nCaesar made sure to address his men; in his own account, he spoke of injustices done to him by his political enemies, how Pompey had betrayed him, and focused mostly on how the rights of tribunes had been trampled by the senate's ignoring tribunician vetoes, parading the tribunes who had fled the city before the troops in their disguises. On the senatus consultum ultimum, Caesar argued it was unnecessary and should be confined only to circumstances in which Rome was under direct threat. For most Romans, the choice of what side to pick was difficult. Only a small number of people were committed to one side or the other at the onset of hostilities. Caesar's most trusted lieutenant in Gaul, Titus Labienus defected from Caesar to Pompey, possibly due to Caesar's hoarding of military glories or an earlier loyalty to Pompey, resulting in the fall of regime of Caesar and Rome.",
    "question": "Choose the right meaning for the highlighted word 'hostilities.'",
    "options": [
      "agreement",
      "anger",
      "enmity",
      "violence"
    ],
    "correctAnswer": 2,
    "explanation": "In 'Only a small number of people were committed to one side or the other at the onset of hostilities', 'hostilities' refers to active enmity/warfare between opposing political/military factions.",
    "optionExplanations": [
      "Antonym Trap: 'Agreement' (peace/accord) is the exact opposite of hostilities.",
      "Meaning Nuance: 'Anger' is an internal emotion, whereas 'hostilities' denotes open enmity/conflict.",
      "Correct: 'Hostilities' means active enmity, antagonism, or acts of warfare.",
      "Meaning Nuance: 'Enmity' is the standard lexical synonym keyed for 'hostilities' here."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-eng-11",
    "subject": "English",
    "topic": "Reading Comprehension",
    "passage": "On the 10th or 11th of January, after being declared an outlaw by the Senate following the expulsion of the tribunes, Caesar crossed the Rubicon, a small river marking the boundary between Cisalpine Gaul and Italy. Caesar became a rebel against the Gallic forces. On both sides, the rank-and-file soldiers followed their leaders: \"the Gallic legions obeyed their patron and benefactor, others followed Pompey.\nCaesar made sure to address his men; in his own account, he spoke of injustices done to him by his political enemies, how Pompey had betrayed him, and focused mostly on how the rights of tribunes had been trampled by the senate's ignoring tribunician vetoes, parading the tribunes who had fled the city before the troops in their disguises. On the senatus consultum ultimum, Caesar argued it was unnecessary and should be confined only to circumstances in which Rome was under direct threat. For most Romans, the choice of what side to pick was difficult. Only a small number of people were committed to one side or the other at the onset of hostilities. Caesar's most trusted lieutenant in Gaul, Titus Labienus defected from Caesar to Pompey, possibly due to Caesar's hoarding of military glories or an earlier loyalty to Pompey, resulting in the fall of regime of Caesar and Rome.",
    "question": "The suitable title for the passage is ________.",
    "options": [
      "The tribunes",
      "The fall of Rome",
      "The Gallic forces",
      "Caesar and his men"
    ],
    "correctAnswer": 1,
    "explanation": "The passage traces Caesar's crossing of the Rubicon, the civil war between Caesar and Pompey, and concludes with 'resulting in the fall of regime of Caesar and Rome'—best captured by 'The fall of Rome'.",
    "optionExplanations": [
      "Too Narrow: The tribunes are mentioned only in passing as a political grievance.",
      "Correct: 'The fall of Rome' reflects the historical conflict and concluding theme of the passage.",
      "Too Narrow: The Gallic forces appear only in the opening background.",
      "Too Narrow: The passage covers the broader Roman civil conflict and Senate crisis, not just Caesar's troops."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-eng-12",
    "subject": "English",
    "topic": "Reading Comprehension",
    "passage": "On the 10th or 11th of January, after being declared an outlaw by the Senate following the expulsion of the tribunes, Caesar crossed the Rubicon, a small river marking the boundary between Cisalpine Gaul and Italy. Caesar became a rebel against the Gallic forces. On both sides, the rank-and-file soldiers followed their leaders: \"the Gallic legions obeyed their patron and benefactor, others followed Pompey.\nCaesar made sure to address his men; in his own account, he spoke of injustices done to him by his political enemies, how Pompey had betrayed him, and focused mostly on how the rights of tribunes had been trampled by the senate's ignoring tribunician vetoes, parading the tribunes who had fled the city before the troops in their disguises. On the senatus consultum ultimum, Caesar argued it was unnecessary and should be confined only to circumstances in which Rome was under direct threat. For most Romans, the choice of what side to pick was difficult. Only a small number of people were committed to one side or the other at the onset of hostilities. Caesar's most trusted lieutenant in Gaul, Titus Labienus defected from Caesar to Pompey, possibly due to Caesar's hoarding of military glories or an earlier loyalty to Pompey, resulting in the fall of regime of Caesar and Rome.",
    "question": "Name the river which was crossed by Caesar.",
    "options": [
      "Tribunes",
      "Pompey's land",
      "Rubicon",
      "Ultimum"
    ],
    "correctAnswer": 2,
    "explanation": "The first sentence states verbatim: 'Caesar crossed the Rubicon, a small river marking the boundary between Cisalpine Gaul and Italy.'",
    "optionExplanations": [
      "Term Mismatch: Tribunes were Roman political magistrates, not a river.",
      "Term Mismatch: Pompey was Caesar's rival general, not a river.",
      "Correct: Caesar crossed the Rubicon River.",
      "Term Mismatch: 'Senatus consultum ultimum' was a Roman emergency Senate decree, not a river."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-eng-13",
    "subject": "English",
    "topic": "Modals",
    "question": "The whole family ________ come together during festivals, when we lived in the village.",
    "options": [
      "used to",
      "ought to",
      "have to",
      "need to"
    ],
    "correctAnswer": 0,
    "explanation": "'used to' expresses a repeated past habit or custom that no longer happens ('when we lived in the village').",
    "optionExplanations": [
      "Correct: Semi-modal 'used to' denotes a regular past habit ('when we lived in the village').",
      "Modal Mismatch: 'ought to' expresses present moral obligation, clashing with 'when we lived in the village'.",
      "Tense & Agreement Error: Present plural 'have to' conflicts with past 'when we lived'.",
      "Tense & Agreement Error: Present 'need to' conflicts with the past timeframe."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-eng-14",
    "subject": "English",
    "topic": "Pronouns",
    "question": "Advertisements are a help because they tell ________ about a new product.",
    "options": [
      "we",
      "us",
      "whom",
      "this"
    ],
    "correctAnswer": 1,
    "explanation": "Immediately after the transitive verb 'tell', the objective personal pronoun 'us' is required ('tell us about a new product').",
    "optionExplanations": [
      "Pronoun Case Error: Nominative pronoun 'we' cannot function as the direct object of the verb 'tell'.",
      "Correct: Objective pronoun 'us' properly serves as the object of 'tell'.",
      "Pronoun Mismatch: 'whom' is a relative/interrogative pronoun, not a personal object pronoun.",
      "Demonstrative Error: 'this' does not fit the personal object slot after 'tell'."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-eng-15",
    "subject": "English",
    "topic": "Articles",
    "question": "Fill in the blank with the appropriate article a, an, or the, or select the option 'No article' if no article is needed. Steyn was out of action for ________ past six weeks due to a fracture on his right hand.",
    "options": [
      "the",
      "an",
      "a",
      "No article"
    ],
    "correctAnswer": 0,
    "explanation": "Specific immediately preceding time periods ('for the past six weeks') require the definite article 'the'.",
    "optionExplanations": [
      "Correct: Definite article 'the' is standard in the temporal phrase 'for the past six weeks'.",
      "Phonetic & Number Error: 'an' cannot precede consonant-initial plural 'past six weeks'.",
      "Number Error: Indefinite 'a' cannot precede plural 'past six weeks'.",
      "Definiteness Error: Omitting 'the' before 'past six weeks' is unidiomatic in formal English."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-eng-16",
    "subject": "English",
    "topic": "Subject-Verb Agreement",
    "question": "The cattle ________ on the grasslands.",
    "options": [
      "grazes",
      "will graze",
      "graze",
      "would graze"
    ],
    "correctAnswer": 2,
    "explanation": "'Cattle' is a pluralia tantum collective noun that is always grammatically plural and takes the plural Simple Present verb 'graze' for habitual/general facts.",
    "optionExplanations": [
      "Agreement Error: Singular '-s' verb 'grazes' is ungrammatical because 'cattle' is always plural.",
      "Tense Mismatch: General habitual truths about animals take Simple Present ('graze') rather than future 'will graze'.",
      "Correct: Plural Simple Present verb 'graze' agrees with the plural collective noun 'cattle'.",
      "Modal Mismatch: Conditional 'would graze' is unnatural in a simple factual statement."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-eng-17",
    "subject": "English",
    "topic": "Tenses",
    "question": "Fill in the blank with suitable tense. He ________ physics for a year now.",
    "options": [
      "have been studying",
      "have studied",
      "studied",
      "has been studying"
    ],
    "correctAnswer": 3,
    "explanation": "Ongoing duration 'for a year now' with singular third-person subject 'He' requires Present Perfect Continuous ('has been studying').",
    "optionExplanations": [
      "Agreement Error: Plural auxiliary 'have' disagrees with singular subject 'He'.",
      "Agreement Error: Plural auxiliary 'have' disagrees with singular subject 'He'.",
      "Tense Mismatch: Simple Past 'studied' treats the action as finished rather than continuing 'for a year now'.",
      "Correct: Singular Present Perfect Continuous ('has been studying') agrees with 'He' and 'for a year now'."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-eng-18",
    "subject": "English",
    "topic": "Articles",
    "question": "Choose the correct article to complete the following sentence. What does she usually have for ________ dinner?",
    "options": [
      "an",
      "a",
      "No article",
      "the"
    ],
    "correctAnswer": 2,
    "explanation": "Names of regular daily meals ('breakfast', 'lunch', 'dinner') take zero article when used in a general/habitual sense ('have for dinner').",
    "optionExplanations": [
      "Article Rule: Meal names do not take indefinite 'an'.",
      "Article Rule: Unmodified general meal names ('for dinner') do not take indefinite 'a'.",
      "Correct: 'No article' is used before unmodified regular meal names like 'dinner'.",
      "Article Rule: Definite 'the' is used only when specifying a particular meal (e.g., 'the dinner she cooked yesterday')."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-eng-19",
    "subject": "English",
    "topic": "Prepositions",
    "question": "Fill in the blanks with suitable Preposition from the given alternatives. She agreed ________ the idea of our chief cook yesterday.",
    "options": [
      "for",
      "to",
      "since",
      "in"
    ],
    "correctAnswer": 1,
    "explanation": "'agree to' is used when consenting to a proposal, plan, or idea ('agreed to the idea'), whereas 'agree with' is used with a person or opinion.",
    "optionExplanations": [
      "Preposition Mismatch: 'for' does not collocate with 'agreed ... the idea'.",
      "Correct: 'agreed to' is used for accepting or consenting to a proposal/plan/idea.",
      "Preposition Mismatch: 'since' refers to time, not agreement.",
      "Preposition Mismatch: 'in' does not collocate with 'agreed ... the idea'."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-eng-20",
    "subject": "English",
    "topic": "Subject-Verb Agreement",
    "question": "Fill in the blank with appropriate verb in agreement with its subject. The kid as well as their parents ________ missing.",
    "options": [
      "is",
      "have",
      "are",
      "has"
    ],
    "correctAnswer": 0,
    "explanation": "When two subjects are joined by 'as well as', the verb agrees strictly with the FIRST subject ('The kid', singular), requiring singular copula 'is'.",
    "optionExplanations": [
      "Correct: Singular linking verb 'is' agrees with the singular primary subject 'The kid'.",
      "Verb & Number Error: Plural 'have' disagrees with singular 'The kid' and cannot link to adjective 'missing'.",
      "Agreement Trap: Plural 'are' erroneously agrees with the parenthetical noun 'parents' instead of the main subject 'The kid'.",
      "Verb Mismatch: Possessive auxiliary 'has' cannot link a subject to the adjective 'missing' without 'been'."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-gk-01",
    "subject": "General Knowledge",
    "topic": "Odisha Current Affairs",
    "question": "What is the rank of Odisha in the recently released State Ranking Index for National Food Security Act (NFSA) by the Department of Food and Public Distribution, Government of India?",
    "options": [
      "One",
      "Four",
      "Three",
      "Two"
    ],
    "correctAnswer": 0,
    "explanation": "In the inaugural State Ranking Index for NFSA released by the Union Ministry of Consumer Affairs, Food & Public Distribution in July 2022, Odisha secured the 1st Rank (Score 0.836) among general category states.",
    "optionExplanations": [
      "Correct: Odisha ranked Number One (1st) in India in the 2022 NFSA State Ranking Index.",
      "Rank Mismatch: Odisha topped the index at Rank 1, ahead of 4th place.",
      "Rank Mismatch: Tripura ranked 3rd in the general category, whereas Odisha was 1st.",
      "Rank Mismatch: Uttar Pradesh ranked 2nd behind 1st-ranked Odisha."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-gk-02",
    "subject": "General Knowledge",
    "topic": "Indian Geography & Environment",
    "question": "Where is the Bandipur National Park located?",
    "options": [
      "Bihar",
      "Karnataka",
      "Kerala",
      "Assam"
    ],
    "correctAnswer": 1,
    "explanation": "Bandipur National Park and Tiger Reserve—part of the Nilgiri Biosphere Reserve—is located in Chamarajanagar district of Karnataka.",
    "optionExplanations": [
      "State Mismatch: Bihar is not home to Bandipur National Park.",
      "Correct: Bandipur National Park is situated in Karnataka.",
      "State Mismatch: Bandipur borders Wayanad in Kerala, but the national park lies within Karnataka.",
      "State Mismatch: Assam is in Northeast India, far from Bandipur."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-gk-03",
    "subject": "General Knowledge",
    "topic": "Odisha History",
    "question": "Who among the following is famously called as 'Utkal Gourav'?",
    "options": [
      "Biswanath Kar",
      "Dhirendera Nath Choudhury",
      "Babu Janakinath Bose",
      "Madhusudan Das"
    ],
    "correctAnswer": 3,
    "explanation": "Madhusudan Das (1848–1934)—founder of Utkal Sammilani (1903), Odisha's first graduate and advocate, and architect of the separate Odisha province movement—is revered as 'Utkal Gourab' ('Pride of Utkal').",
    "optionExplanations": [
      "Person Mismatch: Biswanath Kar was an eminent Odia litterateur and editor of 'Utkala Sahitya', not titled Utkal Gourab.",
      "Person Mismatch: Dhirendranath Choudhury was not known as Utkal Gourab.",
      "Person Mismatch: Janakinath Bose was Netaji Subhas Chandra Bose's father and a Cuttack lawyer.",
      "Correct: Madhusudan Das is universally honoured as 'Utkal Gourav'."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-gk-04",
    "subject": "General Knowledge",
    "topic": "Indian Economy & Banking",
    "question": "Who among the following heads the six-member Monetary Policy Committee (MPC) of the Reserve Bank of India?",
    "options": [
      "Union Finance Minister",
      "RBI Governor",
      "Prime Minster of India",
      "CEO of NITI Aayog"
    ],
    "correctAnswer": 1,
    "explanation": "Under Section 45ZB of the amended RBI Act, 1934, the Governor of the Reserve Bank of India is the ex-officio Chairperson of the six-member Monetary Policy Committee (MPC).",
    "optionExplanations": [
      "Authority Mismatch: The Union Finance Minister chairs the GST Council and FSDC, whereas the RBI Governor chairs the MPC.",
      "Correct: The RBI Governor heads the six-member Monetary Policy Committee (with a casting vote in case of a tie).",
      "Authority Mismatch: The Prime Minister has no membership or chair role in the RBI MPC.",
      "Authority Mismatch: The NITI Aayog CEO is not part of the Monetary Policy Committee."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-gk-05",
    "subject": "General Knowledge",
    "topic": "Indian Demographics",
    "question": "Which is the least populated state in India as per Census 2011?",
    "options": [
      "Sikkim",
      "Goa",
      "Manipur",
      "Tripura"
    ],
    "correctAnswer": 0,
    "explanation": "According to Census 2011, Sikkim is the least populous state in India with a population of 6,10,577 (ahead of Mizoram and Arunachal Pradesh).",
    "optionExplanations": [
      "Correct: Sikkim (~6.10 lakh) is India's least populated state as per Census 2011.",
      "Area vs Population: Goa is India's smallest state by AREA, whereas Sikkim is the smallest state by POPULATION.",
      "Population Mismatch: Manipur had a population of ~28.5 lakh in Census 2011.",
      "Population Mismatch: Tripura had a population of ~36.7 lakh in Census 2011."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-gk-06",
    "subject": "General Knowledge",
    "topic": "International Organizations",
    "question": "Where is the headquarters of United Nations International Children's Emergency Fund (UNICEF) located?",
    "options": [
      "Gland",
      "New York",
      "Vienna",
      "Geneva"
    ],
    "correctAnswer": 1,
    "explanation": "The United Nations Children's Fund (UNICEF, established in December 1946) is headquartered in New York City, USA.",
    "optionExplanations": [
      "City Mismatch: Gland (Switzerland) houses WWF and IUCN, not UNICEF.",
      "Correct: UNICEF is headquartered in New York City, United States.",
      "City Mismatch: Vienna hosts IAEA, OPEC, and UNIDO, not UNICEF.",
      "City Mismatch: Geneva hosts WHO, ILO, and UNHCR, whereas UNICEF's global headquarters is in New York."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-gk-07",
    "subject": "General Knowledge",
    "topic": "Books & Authors",
    "question": "Which of the following novels has been written by R.K. Narayan?",
    "options": [
      "A Suitable Boy",
      "The White Tiger",
      "Padmavat",
      "A Tiger for Malgudi"
    ],
    "correctAnswer": 3,
    "explanation": "Renowned Indian English author R. K. Narayan wrote 'A Tiger for Malgudi' (1983), set in his iconic fictional South Indian town of Malgudi.",
    "optionExplanations": [
      "Author Mismatch: 'A Suitable Boy' (1993) was written by Vikram Seth.",
      "Author Mismatch: 'The White Tiger' (2008 Booker winner) was written by Aravind Adiga.",
      "Author Mismatch: 'Padmavat' (1540) was written by Sufi poet Malik Muhammad Jayasi.",
      "Correct: R. K. Narayan authored 'A Tiger for Malgudi' (alongside 'Swami and Friends' and 'The Guide')."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-gk-08",
    "subject": "General Knowledge",
    "topic": "Sports",
    "question": "Who was the first Indian to win an individual medal in Olympics after Indian Independence?",
    "options": [
      "K.D. Jadhav",
      "Sushil Kumar",
      "P.V.Sindhu",
      "Karnam Malleshwari"
    ],
    "correctAnswer": 0,
    "explanation": "K. D. Jadhav won Bronze in Men's Freestyle Bantamweight Wrestling at the 1952 Helsinki Olympics—independent India's first individual Olympic medal.",
    "optionExplanations": [
      "Correct: Wrestler K. D. Jadhav won independent India's first individual Olympic medal (Bronze at Helsinki 1952).",
      "Year Mismatch: Wrestler Sushil Kumar won Olympic medals at Beijing 2008 and London 2012, decades after K. D. Jadhav.",
      "Year Mismatch: Shuttler P. V. Sindhu won Olympic medals at Rio 2016 and Tokyo 2020.",
      "Year Mismatch: Weightlifter Karnam Malleswari won India's first women's Olympic medal at Sydney 2000, 48 years after K. D. Jadhav."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-gk-09",
    "subject": "General Knowledge",
    "topic": "Odisha Geography",
    "question": "The tallest peak in the Maliya Range of Eastern Ghats is:",
    "options": [
      "Malayagiri",
      "Turia Konda",
      "Deomali",
      "Mahendragiri"
    ],
    "correctAnswer": 3,
    "explanation": "In Odisha's physiographic division, Mahendragiri (1,501 m in Gajapati district) is the tallest peak of the Mahendragiri / Maliya Range of the Eastern Ghats.",
    "optionExplanations": [
      "Range Mismatch: Malayagiri (1,187 m) is located in the northern Garhjat Hills (Angul), not the southern Maliya Range.",
      "Peak Mismatch: Turiakonda is located in the Pottangi-Chandragiri range of Koraput.",
      "Range Distinction: Deomali (1,672 m) is Odisha's highest overall peak in the Pottangi range, whereas Mahendragiri (1,501 m) is the tallest peak of the Maliya/Mahendragiri range.",
      "Correct: Mahendragiri (1,501 m) is the highest peak of the Maliya Range of the Eastern Ghats in Odisha."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-gk-10",
    "subject": "General Knowledge",
    "topic": "Important Days",
    "question": "Whose birth anniversary is celebrated as National Milk Day every year in India?",
    "options": [
      "Lal Bahadur Shastri",
      "Verghese Kurien",
      "M.S.Swaminathan",
      "I.K.Gujral"
    ],
    "correctAnswer": 1,
    "explanation": "India celebrates National Milk Day on 26th November every year to commemorate the birth anniversary of Dr. Verghese Kurien, the 'Father of the White Revolution' (Operation Flood).",
    "optionExplanations": [
      "Day Mismatch: Lal Bahadur Shastri's birth anniversary is 2nd October.",
      "Correct: Dr. Verghese Kurien's birth anniversary (26th November) is observed annually as National Milk Day.",
      "Field Mismatch: Dr. M. S. Swaminathan is known as the 'Father of the Green Revolution in India' (wheat/rice), not the White Revolution.",
      "Person Mismatch: I. K. Gujral was India's 12th Prime Minister (born 4th December)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-gk-11",
    "subject": "General Knowledge",
    "topic": "Ancient & Medieval Indian Literature",
    "question": "Who among following wrote 'Rajatarangini'?",
    "options": [
      "Bilhana",
      "Jayadeva",
      "Kalhana",
      "Malik Muhammad Jayasi"
    ],
    "correctAnswer": 2,
    "explanation": "12th-century Kashmiri historian Kalhana composed 'Rajatarangini' ('River of Kings', 1148–1149 CE) in Sanskrit verse, chronicling the history of Kashmir's dynasties.",
    "optionExplanations": [
      "Author Mismatch: Kashmiri poet Bilhana authored 'Vikramankadevacharita' and 'Chaurapanchashika', not 'Rajatarangini'.",
      "Author Mismatch: Jayadeva composed 'Gita Govinda'.",
      "Correct: Kalhana authored the historical chronicle 'Rajatarangini'.",
      "Author Mismatch: Malik Muhammad Jayasi wrote 'Padmavat'."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-gk-12",
    "subject": "General Knowledge",
    "topic": "Indian Geography",
    "question": "Rivers Chandra and Bhaga are tributaries of which of the following rivers?",
    "options": [
      "River Ravi",
      "River Jhelum",
      "River Chenab",
      "River Sutlej"
    ],
    "correctAnswer": 2,
    "explanation": "The Chandra and Bhaga streams originate near Baralacha La pass in Lahaul-Spiti (Himachal Pradesh) and merge at Tandi to form the Chandrabhaga, which is known downstream as River Chenab.",
    "optionExplanations": [
      "River Mismatch: The Ravi originates near Rohtang Pass in Kullu/Chamba, not from Chandra and Bhaga.",
      "River Mismatch: The Jhelum originates at Verinag spring in Kashmir Valley.",
      "Correct: Chandra and Bhaga unite at Tandi to form River Chenab (Chandrabhaga).",
      "River Mismatch: The Sutlej originates near Rakshastal/Mansarovar in Tibet."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-gk-13",
    "subject": "General Knowledge",
    "topic": "Books & Authors",
    "question": "Who wrote the famous book 'Hind Swaraj'?",
    "options": [
      "Jawaharlal Nehru",
      "Martin Luther King Jr.",
      "Nelson Mandela",
      "Mahatma Gandhi"
    ],
    "correctAnswer": 3,
    "explanation": "Mahatma Gandhi wrote 'Hind Swaraj or Indian Home Rule' in Gujarati in November 1909 aboard the ship SS Kildonan Castle while returning from London to South Africa.",
    "optionExplanations": [
      "Author Mismatch: Jawaharlal Nehru wrote 'The Discovery of India' and 'An Autobiography'.",
      "Author Mismatch: Martin Luther King Jr. wrote 'Stride Toward Freedom' and 'Why We Can't Wait'.",
      "Author Mismatch: Nelson Mandela wrote 'Long Walk to Freedom'.",
      "Correct: Mahatma Gandhi authored 'Hind Swaraj' (1909)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-gk-14",
    "subject": "General Knowledge",
    "topic": "Sports",
    "question": "Who was the first Indian female athlete to win two individual Olympic medals?",
    "options": [
      "Mirabhai Chanu",
      "Sania Mirza",
      "P.T. Usha",
      "P.V. Sindhu"
    ],
    "correctAnswer": 3,
    "explanation": "Badminton star Pusarla Venkata (P. V.) Sindhu became the first Indian woman (and second Indian after Sushil Kumar) to win two individual Olympic medals: Silver at Rio 2016 and Bronze at Tokyo 2020.",
    "optionExplanations": [
      "Medal Count Mismatch: Mirabai Chanu has won one Olympic medal (Silver at Tokyo 2020).",
      "Medal Count Mismatch: Tennis player Sania Mirza reached the Rio 2016 mixed-doubles semi-final without winning an Olympic medal.",
      "Medal Count Mismatch: P. T. Usha famously finished 4th (missing Bronze by 0.01 s) in the 400m hurdles at Los Angeles 1984.",
      "Correct: P. V. Sindhu won Silver at Rio 2016 and Bronze at Tokyo 2020, becoming the first Indian woman with two individual Olympic medals."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-gk-15",
    "subject": "General Knowledge",
    "topic": "Current Affairs",
    "question": "Which of the following becomes the first 'Har Ghar Jal Certified' state in India?",
    "options": [
      "Madhya Pradesh",
      "Maharashtra",
      "Uttar Pradesh",
      "Goa"
    ],
    "correctAnswer": 3,
    "explanation": "In August 2022, Goa became India's first 'Har Ghar Jal' Certified State after every village passed Gram Sabha resolutions confirming 100% functional household tap water connections.",
    "optionExplanations": [
      "State Mismatch: Madhya Pradesh (Burhanpur district) had the first certified district, while Goa was the first Certified STATE.",
      "State Mismatch: Maharashtra was not the first Har Ghar Jal Certified state.",
      "State Mismatch: Uttar Pradesh was not the first Har Ghar Jal Certified state.",
      "Correct: Goa became the first 'Har Ghar Jal' Certified State in India in August 2022."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-gk-16",
    "subject": "General Knowledge",
    "topic": "International Organizations",
    "question": "Which of the following is one of the official languages of United Nations?",
    "options": [
      "Tamil",
      "Hebrew",
      "German",
      "Arabic"
    ],
    "correctAnswer": 3,
    "explanation": "The United Nations has six official languages: Arabic, Chinese, English, French, Russian, and Spanish.",
    "optionExplanations": [
      "Not UN Official: Tamil is a classical Indian language and official in India/Singapore/Sri Lanka, not one of the 6 UN official languages.",
      "Not UN Official: Hebrew is not one of the 6 official languages of the UN.",
      "Not UN Official: German is not one of the 6 UN official languages.",
      "Correct: Arabic (added in 1973) is one of the six official languages of the United Nations."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-gk-17",
    "subject": "General Knowledge",
    "topic": "Awards & Honours",
    "question": "Which is known as Asia's version of Nobel Prize awards?",
    "options": [
      "The Abel Prize",
      "Earthshot Prize",
      "Ramon Magsaysay Award",
      "Laurel Awards"
    ],
    "correctAnswer": 2,
    "explanation": "Established in 1957 in Manila in memory of former Philippine President Ramon Magsaysay, the Ramon Magsaysay Award is widely regarded as 'Asia's Nobel Prize'.",
    "optionExplanations": [
      "Field Mismatch: The Abel Prize (awarded by Norway) is known as the Nobel Prize of Mathematics.",
      "Field Mismatch: The Earthshot Prize (founded by Prince William) focuses on global environmental innovation.",
      "Correct: The Ramon Magsaysay Award is universally recognized as Asia's premier honour ('Asia's Nobel Prize').",
      "Award Mismatch: Laurel Awards are American film industry awards, not Asia's Nobel."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-gk-18",
    "subject": "General Knowledge",
    "topic": "Indian Polity",
    "question": "In India, the Finance Commission is constituted by:",
    "options": [
      "Union Minister of Finance",
      "Governor of Reserve Bank of India",
      "President of India",
      "Prime Minister of India"
    ],
    "correctAnswer": 2,
    "explanation": "Under Article 280(1) of the Constitution, the President of India constitutes a Finance Commission every fifth year (or earlier) consisting of a Chairman and four other members.",
    "optionExplanations": [
      "Authority Mismatch: The Finance Commission submits its report to the President (who lays it before Parliament), not constituted by the Finance Minister.",
      "Authority Mismatch: The RBI Governor heads the central bank and has no authority to constitute the Finance Commission.",
      "Correct: Article 280 empowers the President of India to constitute the Finance Commission.",
      "Authority Mismatch: The Prime Minister advises the Cabinet, whereas the constitutional power rests with the President."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-gk-19",
    "subject": "General Knowledge",
    "topic": "Indian Art & Culture",
    "question": "Mohiniyattam is a classical dance form of which of the following states of India?",
    "options": [
      "Kerala",
      "Karnataka",
      "Andhra Pradesh",
      "Tamil Nadu"
    ],
    "correctAnswer": 0,
    "explanation": "Mohiniyattam ('Dance of the Enchantress')—characterized by graceful swaying lasya movements and white-and-gold Kasavu sarees—is a classical dance form of Kerala.",
    "optionExplanations": [
      "Correct: Mohiniyattam (alongside Kathakali) is a classical dance form of Kerala.",
      "State Mismatch: Karnataka is famous for Yakshagana dance-drama, not Mohiniyattam.",
      "State Mismatch: Andhra Pradesh's classical dance is Kuchipudi.",
      "State Mismatch: Tamil Nadu's classical dance is Bharatanatyam."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-gk-20",
    "subject": "General Knowledge",
    "topic": "Indian Economy & Banking",
    "question": "What is the full form of 'SIDBI' in banking terminology?",
    "options": [
      "Small Industries Development Bank of India",
      "Scheduled Industries Development Bank of India",
      "Startup Industries Development Bank of India",
      "Standard Industries Development Bank of India"
    ],
    "correctAnswer": 0,
    "explanation": "SIDBI stands for Small Industries Development Bank of India—established in April 1990 (headquartered in Lucknow) as the apex financial institution for MSME promotion and financing.",
    "optionExplanations": [
      "Correct: SIDBI stands for Small Industries Development Bank of India.",
      "Acronym Mismatch: 'S' stands for Small, not Scheduled.",
      "Acronym Mismatch: 'S' stands for Small, not Startup.",
      "Acronym Mismatch: 'S' stands for Small, not Standard."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-gk-21",
    "subject": "General Knowledge",
    "topic": "Current Affairs & Culture",
    "question": "India's first-of-its-kind 'National Maritime Heritage Complex (NMHC)' will be setup in which of the following states?",
    "options": [
      "Haryana",
      "Madhya Pradesh",
      "Gujarat",
      "Punjab"
    ],
    "correctAnswer": 2,
    "explanation": "India's first National Maritime Heritage Complex (NMHC) is being developed at Lothal (an ancient Harappan dockyard town in Bhal region, Ahmedabad district) in Gujarat.",
    "optionExplanations": [
      "State Mismatch: Haryana is a landlocked state without maritime dockyard heritage like Lothal.",
      "State Mismatch: Madhya Pradesh is a landlocked central state.",
      "Correct: The National Maritime Heritage Complex is being constructed at Lothal, Gujarat.",
      "State Mismatch: Punjab is a landlocked northern state."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-gk-22",
    "subject": "General Knowledge",
    "topic": "Odisha Geography & Economy",
    "question": "In which of the following places of Odisha, \"Central Cattle Breeding Farm\" is located?",
    "options": [
      "Laxmipur",
      "Damanjodi",
      "Sunabeda",
      "Kotpad"
    ],
    "correctAnswer": 2,
    "explanation": "The Government of India's Central Cattle Breeding Farm (CCBF)—focused on breeding Red Sindhi and crossbred Jersey cattle—is located at Sunabeda in Koraput district, Odisha.",
    "optionExplanations": [
      "Place Mismatch: Laxmipur is a block in Koraput district, not the site of the Central Cattle Breeding Farm.",
      "Place Mismatch: Damanjodi in Koraput is famous for NALCO's bauxite/alumina refinery.",
      "Correct: The Central Cattle Breeding Farm in Odisha is situated at Sunabeda (Koraput district).",
      "Place Mismatch: Kotpad in Koraput is famous for GI-tagged organic handloom textiles."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-gk-23",
    "subject": "General Knowledge",
    "topic": "General Science (Physics)",
    "question": "Which of the following reactions is the energy source of Sun?",
    "options": [
      "Combustion Reaction",
      "Fission Reaction",
      "Diffusion Reaction",
      "Fusion Reaction"
    ],
    "correctAnswer": 3,
    "explanation": "Inside the Sun's core (~15 million K), Thermonuclear Fusion converts Hydrogen nuclei (protons) into Helium nuclei, releasing vast radiant energy via E = mc^2.",
    "optionExplanations": [
      "Reaction Mismatch: Chemical combustion involves oxygen burning and produces negligible energy compared to stellar nuclear reactions.",
      "Reaction Mismatch: Nuclear fission splits heavy nuclei (Uranium/Plutonium) in terrestrial nuclear reactors, whereas stars run on light-element fusion.",
      "Process Mismatch: Diffusion is passive particle spreading, not an exothermic nuclear energy source.",
      "Correct: Nuclear Fusion of hydrogen into helium powers the Sun and stars."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-gk-24",
    "subject": "General Knowledge",
    "topic": "Indian Polity",
    "question": "Who has the power to remove the Advocate General of the state?",
    "options": [
      "President of India",
      "Chief Justice of Supreme Court",
      "Governor of the state",
      "Prime Minister of India"
    ],
    "correctAnswer": 2,
    "explanation": "Under Article 165(3) of the Constitution, the Advocate General for a State holds office during the pleasure of the Governor of the State and may be removed by the Governor.",
    "optionExplanations": [
      "Level Mismatch: The President removes the Attorney General of India (Article 76), whereas the State Governor removes the State Advocate General (Article 165).",
      "Authority Mismatch: The Chief Justice of India has no role in removing a State's chief legal officer.",
      "Correct: Article 165(3) vests the power to appoint and remove the State Advocate General in the Governor of the State.",
      "Authority Mismatch: The Prime Minister has no constitutional jurisdiction over a State Advocate General."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-gk-25",
    "subject": "General Knowledge",
    "topic": "General Science (Physics)",
    "question": "The Raman Effect deals with which of the following properties of light?",
    "options": [
      "Diffraction of Light",
      "Dispersion of Light",
      "Interference of Light",
      "Scattering of Light"
    ],
    "correctAnswer": 3,
    "explanation": "Discovered by Sir C. V. Raman on 28 February 1928 (winning the 1930 Nobel Prize in Physics), the Raman Effect describes the inelastic scattering of photons by molecules resulting in a shift in wavelength/frequency.",
    "optionExplanations": [
      "Property Mismatch: Diffraction is the bending of light waves around sharp edges or narrow apertures.",
      "Property Mismatch: Dispersion is the splitting of white light into component colors by a prism due to wavelength-dependent refractive index.",
      "Property Mismatch: Interference is the superposition of coherent light waves producing constructive/destructive fringes.",
      "Correct: The Raman Effect involves the inelastic Scattering of Light by molecules."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-gk-26",
    "subject": "General Knowledge",
    "topic": "Geography & Earth Science",
    "question": "Which of the following is the most abundant gas in the earth's atmosphere?",
    "options": [
      "Nitrogen",
      "Sulphur Dioxide",
      "Oxygen",
      "Carbon Dioxide"
    ],
    "correctAnswer": 0,
    "explanation": "Dry air in Earth's atmosphere consists of ~78.08% Nitrogen (N2), ~20.95% Oxygen (O2), ~0.93% Argon, and ~0.04% Carbon Dioxide.",
    "optionExplanations": [
      "Correct: Nitrogen (N2) accounts for ~78.08% of Earth's atmosphere, making it by far the most abundant gas.",
      "Trace Pollutant: Sulphur dioxide (SO2) is a trace volcanic/industrial pollutant gas.",
      "Second Most Abundant: Oxygen (O2) is the second most abundant gas (~20.95%), after Nitrogen (78.08%).",
      "Trace Greenhouse Gas: Carbon dioxide (CO2) makes up only ~0.04% (420 ppm) of the atmosphere."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-gk-27",
    "subject": "General Knowledge",
    "topic": "General Science (Biology)",
    "question": "The antibiotic Penicillin is obtained from ________.",
    "options": [
      "Virus",
      "Fungus",
      "Protozoa",
      "Bacteria"
    ],
    "correctAnswer": 1,
    "explanation": "Penicillin—the world's first natural antibiotic discovered by Alexander Fleming in 1928—is derived from the blue-green mold (Fungus) Penicillium notatum / Penicillium chrysogenum.",
    "optionExplanations": [
      "Organism Mismatch: Viruses are acellular obligate parasites and do not produce penicillin.",
      "Correct: Penicillin is produced by the mold/Fungus Penicillium.",
      "Organism Mismatch: Protozoa are single-celled eukaryotes that do not produce penicillin.",
      "Organism Mismatch: Antibiotics like streptomycin and tetracycline come from actinomycete bacteria, whereas Penicillin comes from a Fungus."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-gk-28",
    "subject": "General Knowledge",
    "topic": "Important Days",
    "question": "The World Water Day is celebrated on ________.",
    "options": [
      "10th December",
      "5th June",
      "22nd March",
      "2nd February"
    ],
    "correctAnswer": 2,
    "explanation": "United Nations World Water Day has been observed annually on 22nd March since 1993 to highlight the importance of freshwater conservation.",
    "optionExplanations": [
      "Day Mismatch: 10th December is International Human Rights Day.",
      "Day Mismatch: 5th June is World Environment Day.",
      "Correct: World Water Day is observed every year on 22nd March.",
      "Day Mismatch: 2nd February is World Wetlands Day."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-gk-29",
    "subject": "General Knowledge",
    "topic": "Odisha History",
    "question": "The Hathigumpha inscription is found in which of the following hills?",
    "options": [
      "Khandagiri hills",
      "Chandragiri hills",
      "Dhauligiri Hills",
      "Udayagiri hills"
    ],
    "correctAnswer": 3,
    "explanation": "The 1st-century BCE 17-line Prakrit Brahmi inscription of Chedi/Mahameghavahana Emperor Kharavela—the Hathigumpha ('Elephant Cave') inscription—is carved in Cave 14 of Udayagiri hills near Bhubaneswar.",
    "optionExplanations": [
      "Hill Mismatch: Khandagiri is the twin hill adjacent to Udayagiri (housing Ananta Gumpha and Navamuni Gumpha), whereas Hathigumpha is on Udayagiri hill.",
      "Hill Mismatch: Chandragiri (in Gajapati district) is a Buddhist monastic site (Jirang), not the site of Kharavela's Hathigumpha inscription.",
      "Hill Mismatch: Dhauligiri houses Emperor Ashoka's Major Rock Edicts (3rd century BCE), whereas Kharavela's Hathigumpha inscription is on Udayagiri.",
      "Correct: Kharavela's Hathigumpha inscription is located in Udayagiri hills near Bhubaneswar."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-gk-30",
    "subject": "General Knowledge",
    "topic": "Inventions & Discoveries",
    "question": "Who among the following discovered bacteria?",
    "options": [
      "Alexander Fleming",
      "Gregor Mendel",
      "Antonie van Leeuwenhoek",
      "Jean-Baptiste Lamarck"
    ],
    "correctAnswer": 2,
    "explanation": "Dutch microscopist Antonie van Leeuwenhoek ('Father of Microbiology') first observed and described bacteria ('animalcules') in 1676 using his handcrafted single-lens microscopes.",
    "optionExplanations": [
      "Discovery Mismatch: Alexander Fleming discovered Penicillin in 1928, over 250 years after bacteria were discovered.",
      "Discovery Mismatch: Gregor Mendel established the laws of genetic inheritance in the 1860s.",
      "Correct: Antonie van Leeuwenhoek first observed and discovered bacteria in 1676.",
      "Contribution Mismatch: Jean-Baptiste Lamarck proposed an early theory of biological evolution (inheritance of acquired characteristics)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-gk-31",
    "subject": "General Knowledge",
    "topic": "Sports & Current Affairs",
    "question": "In the Commonwealth Games 2022, Lakshya Sen won the gold medal in which of the following sports?",
    "options": [
      "Weightlighting",
      "Wrestling",
      "Table Tennis",
      "Badminton"
    ],
    "correctAnswer": 3,
    "explanation": "Indian shuttler Lakshya Sen won the Men's Singles Gold medal in Badminton at the Birmingham 2022 Commonwealth Games, defeating Malaysia's Ng Tze Yong in the final.",
    "optionExplanations": [
      "Sport Mismatch: Lakshya Sen is a badminton player, not a weightlifter.",
      "Sport Mismatch: Lakshya Sen competes in badminton, not wrestling.",
      "Sport Mismatch: Table Tennis Golds at CWG 2022 were won by Sharath Kamal and Sreeja Akula.",
      "Correct: Lakshya Sen won Men's Singles Gold in Badminton at CWG 2022."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-gk-32",
    "subject": "General Knowledge",
    "topic": "Modern Indian History",
    "question": "Who among the following was proclaimed as the Emperor of India during Great Revolt of 1857?",
    "options": [
      "Bahadur Shah II",
      "Shah Alam II",
      "Bahadur Shah I",
      "Akbar II"
    ],
    "correctAnswer": 0,
    "explanation": "When rebel sepoys from Meerut marched into Delhi on 11 May 1857, they proclaimed the 82-year-old last Mughal ruler Bahadur Shah II ('Zafar') as Shahenshah-e-Hindustan (Emperor of India).",
    "optionExplanations": [
      "Correct: Bahadur Shah II (Bahadur Shah Zafar) was proclaimed Emperor of India during the 1857 Revolt.",
      "Reign Mismatch: Shah Alam II ruled from 1759 to 1806 (signing the Treaty of Allahabad in 1765), half a century before 1857.",
      "Reign Mismatch: Bahadur Shah I (Muazzam) was Aurangzeb's son who ruled from 1707 to 1712.",
      "Reign Mismatch: Akbar II ruled from 1806 to 1837 (conferring the title 'Raja' on Ram Mohan Roy), twenty years before 1857."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-gk-33",
    "subject": "General Knowledge",
    "topic": "Ancient Indian Literature & Science",
    "question": "The Charaka Samhita is a Sanskrit text related to ________.",
    "options": [
      "Administration",
      "Dance",
      "Ayurveda",
      "Astronomy"
    ],
    "correctAnswer": 2,
    "explanation": "Compiled by Acharya Charaka (court physician of Kushan Emperor Kanishka), the 'Charaka Samhita' is one of the foundational Sanskrit treatises of Ayurveda (internal medicine).",
    "optionExplanations": [
      "Subject Mismatch: Ancient Indian administration/statecraft is covered in Kautilya's 'Arthashastra', not Charaka Samhita.",
      "Subject Mismatch: Classical dance and dramaturgy are codified in Bharata Muni's 'Natya Shastra'.",
      "Correct: 'Charaka Samhita' is a foundational ancient Sanskrit encyclopedia of Ayurveda.",
      "Subject Mismatch: Ancient Indian astronomy is covered in works like Aryabhata's 'Aryabhatiya' and Varahamihira's 'Brihat Samhita'."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-gk-34",
    "subject": "General Knowledge",
    "topic": "Odisha Geography & Environment",
    "question": "Which of the following wetlands of Odisha has been designated as wetlands of international importance under Ramsar Convention in August 2022?",
    "options": [
      "Balimela reservoir",
      "Kanjia Lake",
      "Kolab Lake",
      "Hirakud reservoir"
    ],
    "correctAnswer": 3,
    "explanation": "In August 2022, Hirakud Reservoir (Sambalpur/Bargarh/Jharsuguda) was designated as a Ramsar Wetland of International Importance alongside Tampara Lake and Ansupa Lake.",
    "optionExplanations": [
      "Wetland Mismatch: Balimela Reservoir in Malkangiri is not a Ramsar site.",
      "Wetland Mismatch: Kanjia Lake in Bhubaneswar is not a Ramsar site.",
      "Wetland Mismatch: Kolab Reservoir in Koraput is not a Ramsar wetland.",
      "Correct: Hirakud Reservoir was designated as a Ramsar site in August 2022."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-gk-35",
    "subject": "General Knowledge",
    "topic": "Awards & Defence",
    "question": "Which is India's highest peacetime award for gallantry?",
    "options": [
      "Ashoka Chakra",
      "Shaurya Chakra",
      "Param Vir Chakra",
      "Mahavir Chakra"
    ],
    "correctAnswer": 0,
    "explanation": "The Ashoka Chakra is India's highest peacetime military decoration awarded for valour, courageous action, or self-sacrifice away from the battlefield (equivalent to the wartime Param Vir Chakra).",
    "optionExplanations": [
      "Correct: Ashoka Chakra is India's highest peacetime gallantry award (followed by Kirti Chakra and Shaurya Chakra).",
      "Rank Mismatch: Shaurya Chakra is the third-highest peacetime gallantry award (after Ashoka Chakra and Kirti Chakra).",
      "Wartime vs Peacetime: Param Vir Chakra is India's highest WARTIME gallantry award, whereas Ashoka Chakra is the highest PEACETIME gallantry award.",
      "Wartime vs Peacetime: Maha Vir Chakra is India's second-highest wartime gallantry award."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-gk-36",
    "subject": "General Knowledge",
    "topic": "Current Affairs & Polity",
    "question": "In May 2022, where was the first-ever National Conference of Women Legislators held?",
    "options": [
      "Kerala",
      "Rajasthan",
      "Andhra Pradesh",
      "Punjab"
    ],
    "correctAnswer": 0,
    "explanation": "President Ram Nath Kovind inaugurated the first-ever National Conference of Women Legislators hosted by the Kerala Legislative Assembly in Thiruvananthapuram, Kerala in May 2022.",
    "optionExplanations": [
      "Correct: Thiruvananthapuram, Kerala hosted the first-ever National Conference of Women Legislators in May 2022.",
      "State Mismatch: Rajasthan did not host this May 2022 conference.",
      "State Mismatch: Andhra Pradesh was not the host state for this event.",
      "State Mismatch: Punjab did not host the May 2022 National Conference of Women Legislators."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-gk-37",
    "subject": "General Knowledge",
    "topic": "Current Affairs & International Relations",
    "question": "In May 2022, India signed an 'Investment Incentive Agreement' with which of the following countries?",
    "options": [
      "Russia",
      "Australia",
      "United States of America",
      "China"
    ],
    "correctAnswer": 2,
    "explanation": "On 23 May 2022 in Tokyo, India and the United States of America signed a new bilateral Investment Incentive Agreement (IIA) enabling US International Development Finance Corporation (DFC) investments in India.",
    "optionExplanations": [
      "Country Mismatch: The May 2022 Investment Incentive Agreement was not signed with Russia.",
      "Country Mismatch: Australia was not the signatory to this May 2022 IIA.",
      "Correct: India signed the Investment Incentive Agreement with the United States of America in May 2022.",
      "Country Mismatch: India did not sign an IIA with China in May 2022."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-gk-38",
    "subject": "General Knowledge",
    "topic": "Indian Polity",
    "question": "Which among the following is not a Constitutional body in India?",
    "options": [
      "State Information Commission",
      "State Election Commission",
      "State Finance Commission",
      "State Public Service Commission"
    ],
    "correctAnswer": 0,
    "explanation": "The State Information Commission (SIC) is a statutory body established under Section 15 of the Right to Information (RTI) Act, 2005, whereas State Election Commission (Art. 243K), State Finance Commission (Art. 243I), and State PSC (Art. 315) are Constitutional bodies.",
    "optionExplanations": [
      "Correct: State Information Commission is a statutory body created under the RTI Act, 2005, not the Constitution.",
      "Constitutional Body: State Election Commission is established under Article 243K of the Constitution.",
      "Constitutional Body: State Finance Commission is established under Article 243I of the Constitution.",
      "Constitutional Body: State Public Service Commission (e.g., OPSC) is established under Article 315 of the Constitution."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-gk-39",
    "subject": "General Knowledge",
    "topic": "General Science (Biology)",
    "question": "Which is the only snake in the world that builds nests?",
    "options": [
      "Pythons",
      "Vipers",
      "King Cobra",
      "Anacondas"
    ],
    "correctAnswer": 2,
    "explanation": "The King Cobra (Ophiophagus hannah) is the only snake species in the world that constructs an above-ground nest from leaves and forest litter to incubate and guard its eggs.",
    "optionExplanations": [
      "Behaviour Mismatch: Female pythons coil around their eggs in natural hollows to shiver-incubate them without building constructed nests.",
      "Behaviour Mismatch: Most vipers are ovoviviparous (giving birth to live young) and do not build nests.",
      "Correct: The King Cobra is the world's only nest-building snake.",
      "Behaviour Mismatch: Anacondas are live-bearing aquatic boas that do not build nests."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-gk-40",
    "subject": "General Knowledge",
    "topic": "Indian Geography",
    "question": "Which of the following is the highest peak in South India?",
    "options": [
      "Anamudi Peak",
      "Mukurthi Peak",
      "Doddabetta Peak",
      "Mahendragiri Peak"
    ],
    "correctAnswer": 0,
    "explanation": "Located in Eravikulam National Park (Idukki district, Kerala) in the Anaimalai Hills of the Western Ghats, Anamudi (2,695 m / 8,842 ft) is the highest peak in South India and Peninsular India.",
    "optionExplanations": [
      "Correct: Anamudi Peak (2,695 m) in Kerala is the highest peak in South India.",
      "Peak Mismatch: Mukurthi Peak (2,554 m) in the Nilgiris is lower than Anamudi.",
      "Peak Mismatch: Doddabetta (2,637 m) is the highest peak of the Nilgiri Hills (Tamil Nadu), second-highest in South India behind Anamudi (2,695 m).",
      "Peak Mismatch: Mahendragiri (1,501 m) is in Odisha's Eastern Ghats, far lower than Anamudi."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-comp-01",
    "subject": "Computer Awareness",
    "topic": "Internet & Networking",
    "question": "What is the full form of DSL?",
    "options": [
      "Digital Subscriber Line",
      "Digital Sub connector Line",
      "Digital Superior Line",
      "Digital Sub Line"
    ],
    "correctAnswer": 0,
    "explanation": "DSL stands for Digital Subscriber Line (including ADSL/VDSL)—a broadband technology transmitting high-speed digital data over existing copper telephone lines.",
    "optionExplanations": [
      "Correct: DSL stands for Digital Subscriber Line.",
      "Acronym Mismatch: 'S' stands for Subscriber, not 'Sub connector'.",
      "Acronym Mismatch: 'S' stands for Subscriber, not Superior.",
      "Acronym Mismatch: 'S' stands for Subscriber, not 'Sub'."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-comp-02",
    "subject": "Computer Awareness",
    "topic": "Operating Systems",
    "question": "Which type of operating system is UNIX?",
    "options": [
      "Single-tasking",
      "Multitasking",
      "Mobile OS",
      "Single-user"
    ],
    "correctAnswer": 1,
    "explanation": "UNIX is a powerful multi-user, Multitasking, time-sharing operating system capable of running numerous concurrent processes simultaneously.",
    "optionExplanations": [
      "Capability Mismatch: Early MS-DOS was single-tasking, whereas UNIX is preemptively multitasking.",
      "Correct: UNIX is a classic multi-user, Multitasking operating system.",
      "Platform Mismatch: UNIX was designed for servers, workstations, and mainframes, not specifically as a mobile phone OS.",
      "Capability Mismatch: UNIX supports multiple concurrent users (multi-user), not single-user."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-comp-03",
    "subject": "Computer Awareness",
    "topic": "Boolean Logic",
    "question": "Which of the following denotes the associativity of ^?",
    "options": [
      "(a ^ b) === (b ^ a)",
      "(a v b) === (b v a)",
      "((a v b) v c) === (a v (b v c))",
      "((a ^ b) ^ c) === (a ^ (b ^ c))"
    ],
    "correctAnswer": 3,
    "explanation": "Associativity of logical conjunction (^ / AND) states that grouping of parentheses does not change the result: ((a ^ b) ^ c) === (a ^ (b ^ c)).",
    "optionExplanations": [
      "Law Mismatch: (a ^ b) === (b ^ a) is the Commutative Law of conjunction (^).",
      "Law Mismatch: (a v b) === (b v a) is the Commutative Law of disjunction (v).",
      "Operator Mismatch: ((a v b) v c) === (a v (b v c)) is associativity of disjunction (v / OR), not conjunction (^).",
      "Correct: ((a ^ b) ^ c) === (a ^ (b ^ c)) denotes the Associative Law of logical AND (^)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-comp-04",
    "subject": "Computer Awareness",
    "topic": "MS Word",
    "question": "Which feature is used in Ms Word to make the selected sentence to All Capital Letters or All Small Letters?",
    "options": [
      "Change case",
      "Change Capital",
      "Change Sentence",
      "Change letter"
    ],
    "correctAnswer": 0,
    "explanation": "Under Home -> Font -> Change Case (Shift + F3), MS Word lets you switch text between Sentence case, lowercase, UPPERCASE, Capitalize Each Word, and tOGGLE cASE.",
    "optionExplanations": [
      "Correct: 'Change Case' (Shift + F3) converts selected text to UPPERCASE, lowercase, or Title Case.",
      "Invalid Option: 'Change Capital' is not the MS Word ribbon command name.",
      "Invalid Option: 'Change Sentence' does not exist in MS Word.",
      "Invalid Option: 'Change letter' is not an MS Word formatting command."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-comp-05",
    "subject": "Computer Awareness",
    "topic": "Web Browsers",
    "question": "The recently visited website URLs are stored under ________ option on the browser.",
    "options": [
      "History",
      "Autofill",
      "Search engine",
      "Downloads"
    ],
    "correctAnswer": 0,
    "explanation": "The browser's History log (Ctrl + H) records previously visited webpage URLs and timestamps in chronological order.",
    "optionExplanations": [
      "Correct: 'History' (Ctrl + H) stores the chronological log of recently visited website URLs.",
      "Feature Mismatch: 'Autofill' saves form entries like names, addresses, and passwords.",
      "Feature Mismatch: 'Search engine' queries web pages rather than storing local browsing history.",
      "Feature Mismatch: 'Downloads' (Ctrl + J) lists files downloaded to your local disk."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-comp-06",
    "subject": "Computer Awareness",
    "topic": "Windows Shortcuts",
    "question": "Which key in windows explorer allows you to view properties?",
    "options": [
      "Alt+p",
      "Alt+e",
      "Alt+Del",
      "Alt+enter"
    ],
    "correctAnswer": 3,
    "explanation": "Selecting a file or folder in Windows File Explorer and pressing Alt + Enter opens its Properties dialog box.",
    "optionExplanations": [
      "Shortcut Mismatch: Alt + P toggles the Preview pane in Windows File Explorer.",
      "Shortcut Mismatch: Alt + E is not the File Explorer Properties shortcut.",
      "Shortcut Mismatch: Alt + Del does not open item properties.",
      "Correct: Alt + Enter opens the Properties window for the selected file or folder in Windows Explorer."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-comp-07",
    "subject": "Computer Awareness",
    "topic": "Internet & Social Media",
    "question": "________ is a social networking site designed specifically for the business community and professional career explorers.",
    "options": [
      "Bing",
      "Meta",
      "Instagram",
      "LinkedIn"
    ],
    "correctAnswer": 3,
    "explanation": "LinkedIn (founded in 2002 and owned by Microsoft) is the premier professional networking platform for resumes, career networking, and B2B recruitment.",
    "optionExplanations": [
      "Service Mismatch: Bing is Microsoft's general web search engine.",
      "Company Mismatch: Meta is the parent technology company of Facebook, Instagram, and WhatsApp.",
      "Platform Mismatch: Instagram is a visual photo/video social platform rather than a dedicated career/business network.",
      "Correct: LinkedIn is designed specifically for professional career networking and business communities."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-comp-08",
    "subject": "Computer Awareness",
    "topic": "MS Excel",
    "question": "What is the maximum number of sheets that can be added to an Excel workbook?",
    "options": [
      "253",
      "255",
      "225",
      "250"
    ],
    "correctAnswer": 1,
    "explanation": "In standard legacy Excel specifications (and standard OSSC computer awareness keys), the maximum default/specified limit for sheets in an Excel workbook is 255 (in modern Excel, bounded only by available system memory).",
    "optionExplanations": [
      "Count Mismatch: 253 is incorrect; the standard textbook figure is 255.",
      "Correct: 255 is the standard textbook maximum number of worksheets in an Excel workbook.",
      "Count Mismatch: 225 is incorrect; the standard textbook limit is 255.",
      "Count Mismatch: 250 is incorrect; the standard textbook limit is 255."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-comp-09",
    "subject": "Computer Awareness",
    "topic": "Data Structures",
    "question": "________ is/are a collection of elements of similar data type placed in a contiguous memory location.",
    "options": [
      "Paging",
      "Array",
      "Segmentation",
      "Functions"
    ],
    "correctAnswer": 1,
    "explanation": "An Array is a linear data structure storing a fixed-size collection of homogeneous (same data type) elements in contiguous memory locations.",
    "optionExplanations": [
      "OS Mismatch: Paging is an OS memory-management scheme dividing virtual memory into fixed-size pages.",
      "Correct: An Array stores elements of the same data type in contiguous memory addresses.",
      "OS Mismatch: Segmentation divides a program's logical address space into variable-sized logical segments.",
      "Construct Mismatch: Functions are reusable blocks of executable code, not contiguous homogeneous data collections."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-comp-10",
    "subject": "Computer Awareness",
    "topic": "Computer Networks (OSI Model)",
    "question": "Which layer in OSI architecture is considered as Heart of OSI model?",
    "options": [
      "Data Link Layer",
      "Session Layer",
      "Transport Layer",
      "Network Layer"
    ],
    "correctAnswer": 2,
    "explanation": "Layer 4—the Transport Layer—is widely called the 'Heart of the OSI model' because it bridges the upper software-oriented layers (5–7) and lower network-hardware layers (1–3) while ensuring reliable end-to-end delivery.",
    "optionExplanations": [
      "Layer Mismatch: The Data Link Layer (Layer 2) handles local node-to-node framing and MAC addressing.",
      "Layer Mismatch: The Session Layer (Layer 5) manages dialog control and session synchronization.",
      "Correct: The Transport Layer (Layer 4) is known as the Heart of the OSI reference model.",
      "Layer Mismatch: The Network Layer (Layer 3) handles logical IP addressing and packet routing."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-comp-11",
    "subject": "Computer Awareness",
    "topic": "MS Word",
    "question": "In Microsoft Word, word wrap allows you to type words in paragraph continually without pressing ________ key at the end of each line.",
    "options": [
      "Enter",
      "Alt",
      "Space bar",
      "Shift"
    ],
    "correctAnswer": 0,
    "explanation": "Because of Word wrap, you only press the Enter key at the end of an entire paragraph—never at the end of every individual line.",
    "optionExplanations": [
      "Correct: Word wrap eliminates the need to press Enter at the end of every line within a paragraph.",
      "Key Mismatch: Alt is a keyboard modifier key for ribbon/menu shortcuts.",
      "Key Mismatch: Space bar separates individual words, not lines.",
      "Key Mismatch: Shift capitalizes letters or accesses upper symbols."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-comp-12",
    "subject": "Computer Awareness",
    "topic": "DBMS & SQL",
    "question": "________ provides the ability to insert tuples into, delete tuples from, and modify tuples in the database.",
    "options": [
      "Data Definition Language (DDL)",
      "Transaction Control Language (TCL)",
      "Data Manipulation Language (DML)",
      "Data Control Language (DCL)"
    ],
    "correctAnswer": 2,
    "explanation": "Data Manipulation Language (DML)—comprising INSERT, UPDATE, DELETE, and SELECT—manages and modifies data records (tuples) inside database tables.",
    "optionExplanations": [
      "Sub-Language Mismatch: DDL (CREATE, ALTER, DROP, TRUNCATE) defines and modifies table schemas/structures rather than individual tuples.",
      "Sub-Language Mismatch: TCL (COMMIT, ROLLBACK, SAVEPOINT) manages database transaction boundaries.",
      "Correct: Data Manipulation Language (DML) inserts, updates, and deletes tuples/rows in database tables.",
      "Sub-Language Mismatch: DCL (GRANT, REVOKE) controls user access permissions."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-comp-13",
    "subject": "Computer Awareness",
    "topic": "Internet & Domain Names",
    "question": "Which of the following domain names is used by university websites?",
    "options": [
      ".com",
      ".gov",
      ".edu",
      ".org"
    ],
    "correctAnswer": 2,
    "explanation": "The sponsored top-level domain '.edu' (from 'education') is reserved for accredited universities, colleges, and higher-education institutions.",
    "optionExplanations": [
      "TLD Mismatch: '.com' is a generic TLD primarily used by commercial businesses.",
      "TLD Mismatch: '.gov' is reserved exclusively for government entities and agencies.",
      "Correct: '.edu' is the top-level domain designated for universities and educational institutions.",
      "TLD Mismatch: '.org' is used primarily by non-profit organizations and open-source projects."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-comp-14",
    "subject": "Computer Awareness",
    "topic": "MS Excel",
    "question": "In Excel, ________ shows the quick count, sum, avg of the selected range of cells without entering any formula.",
    "options": [
      "Zoom bar",
      "Status bar",
      "Formula bar",
      "Data bar"
    ],
    "correctAnswer": 1,
    "explanation": "The Status bar at the very bottom of the Excel window dynamically displays AutoCalculate metrics (Average, Count, Numerical Count, Min, Max, Sum) for any selected cell range.",
    "optionExplanations": [
      "UI Mismatch: The Zoom slider on the right side of the status bar only magnifies or shrinks the worksheet view.",
      "Correct: The Status bar at the bottom of Excel displays instant Average, Count, and Sum for selected cells.",
      "UI Mismatch: The Formula bar above the worksheet grid displays and edits the formula/content of the active cell.",
      "Feature Mismatch: Data bars are a Conditional Formatting visual bar inside cells."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-comp-15",
    "subject": "Computer Awareness",
    "topic": "Operating Systems",
    "question": "Which of the following functions of Operating System includes a program known as I/O controller?",
    "options": [
      "Memory Management",
      "Device Management",
      "File Management",
      "Processor Management"
    ],
    "correctAnswer": 1,
    "explanation": "Device Management in an Operating System tracks all hardware peripherals and coordinates communication through device drivers and a dedicated I/O controller.",
    "optionExplanations": [
      "OS Function Mismatch: Memory Management allocates and frees primary RAM blocks.",
      "Correct: Device Management utilizes the I/O controller and device drivers to manage hardware peripherals.",
      "OS Function Mismatch: File Management organizes directories, files, metadata, and storage permissions.",
      "OS Function Mismatch: Processor Management handles CPU scheduling and process states."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-comp-16",
    "subject": "Computer Awareness",
    "topic": "Internet & Digital Media",
    "question": "Corporate organizations using platforms such as LinkedIn for hiring employees is called ________.",
    "options": [
      "Contractual Hiring",
      "Social Media Hiring",
      "Walk-in Hiring",
      "Direct Hiring"
    ],
    "correctAnswer": 1,
    "explanation": "Recruiting candidates through professional and social networking platforms like LinkedIn, X/Twitter, and Facebook is termed Social Media Hiring (social recruiting).",
    "optionExplanations": [
      "Hiring Type Mismatch: Contractual hiring refers to fixed-term contract employment rather than the recruitment channel.",
      "Correct: Using platforms like LinkedIn to source and recruit talent is called Social Media Hiring.",
      "Channel Mismatch: Walk-in hiring involves candidates visiting a physical office venue in person without prior scheduling.",
      "Channel Mismatch: Direct hiring refers to hiring onto company payroll without third-party staffing agencies."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-comp-17",
    "subject": "Computer Awareness",
    "topic": "Cyber Security",
    "question": "What does Smishing stand for?",
    "options": [
      "System Phishing",
      "Software Phishing",
      "Systematic Phishing",
      "SMS Phishing"
    ],
    "correctAnswer": 3,
    "explanation": "Smishing stands for SMS Phishing—deceptive text messages (SMS) containing malicious links or fake bank/KYC alerts designed to steal personal and financial data.",
    "optionExplanations": [
      "Acronym Mismatch: 'Sm' stands for SMS, not System.",
      "Acronym Mismatch: 'Sm' stands for SMS, not Software.",
      "Acronym Mismatch: 'Sm' stands for SMS, not Systematic.",
      "Correct: Smishing combines 'SMS' and 'Phishing' (text-message phishing attacks)."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-comp-18",
    "subject": "Computer Awareness",
    "topic": "Operating Systems & Data Processing",
    "question": "To process large transactions that can run without end user interaction you can use ________.",
    "options": [
      "Batch Processing",
      "Online processing",
      "Once-a-day Processing",
      "End-of-day processing"
    ],
    "correctAnswer": 0,
    "explanation": "Batch Processing collects large volumes of similar transactions/jobs together and executes them sequentially in automated batches without interactive user intervention.",
    "optionExplanations": [
      "Correct: Batch Processing executes high-volume queued jobs automatically without human interaction.",
      "Mode Mismatch: Online (interactive) processing handles individual transactions in real time with continuous user interaction.",
      "Schedule Mismatch: 'Once-a-day Processing' describes a cron schedule rather than the computing paradigm.",
      "Schedule Mismatch: End-of-day (EOD) processing is a banking batch schedule, whereas the general computing method is Batch Processing."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-comp-19",
    "subject": "Computer Awareness",
    "topic": "Web Browsers",
    "question": "________ is Microsoft's new browser, created for a faster and more stable browser that works well with modern websites and adds new capabilities to the browsing experience.",
    "options": [
      "Safari",
      "Chrome",
      "Edge",
      "Power"
    ],
    "correctAnswer": 2,
    "explanation": "Microsoft Edge—introduced with Windows 10 to replace legacy Internet Explorer and later rebuilt on Chromium—is Microsoft's modern web browser.",
    "optionExplanations": [
      "Vendor Mismatch: Safari is developed by Apple Inc., not Microsoft.",
      "Vendor Mismatch: Google Chrome is developed by Google.",
      "Correct: Microsoft Edge is Microsoft's modern web browser replacing Internet Explorer.",
      "Distractor Term: 'Power' is not a Microsoft web browser."
    ]
  },
  {
    "id": "ossc-cgl-2022-12oct-s2-comp-20",
    "subject": "Computer Awareness",
    "topic": "MS Word",
    "question": "What is the shortcut to jump to the first line in Word document?",
    "options": [
      "Enter+Home",
      "Shift+Home",
      "Alt+Home",
      "Ctrl+Home"
    ],
    "correctAnswer": 3,
    "explanation": "Pressing Ctrl + Home moves the cursor immediately to the very beginning (first character of the first line) of a Microsoft Word document.",
    "optionExplanations": [
      "Shortcut Mismatch: Enter + Home is not a valid navigation shortcut in MS Word.",
      "Shortcut Mismatch: Shift + Home selects text from the cursor to the start of the CURRENT line only.",
      "Shortcut Mismatch: Alt + Home jumps to the first cell of the current row in a Word table, not the start of the document.",
      "Correct: Ctrl + Home jumps directly to the start of the first line of the entire Word document."
    ]
  }
];
