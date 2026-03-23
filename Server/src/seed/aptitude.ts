import mongoose from "mongoose";
import dotenv from "dotenv";
import AptitudeQuestion from "../models/AptitudeQuestion";

dotenv.config();

const questions = [

  // ════════════════════════════════════════
  // PROFIT AND LOSS — 25 questions
  // ════════════════════════════════════════
  { category: "Quantitative Aptitude", topic: "Profit and Loss", question: "A shopkeeper buys an item for Rs. 200 and sells it for Rs. 250. What is the profit percentage?", options: ["20%", "25%", "30%", "15%"], answer: 1 },
  { category: "Quantitative Aptitude", topic: "Profit and Loss", question: "If cost price is Rs. 500 and loss is 10%, what is the selling price?", options: ["Rs. 400", "Rs. 450", "Rs. 480", "Rs. 550"], answer: 1 },
  { category: "Quantitative Aptitude", topic: "Profit and Loss", question: "A trader marks his goods 20% above cost price and allows a discount of 10%. His profit percent is?", options: ["8%", "10%", "12%", "15%"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Profit and Loss", question: "By selling an article for Rs. 960, a man loses 4%. To gain 4%, he should sell it for?", options: ["Rs. 1040", "Rs. 1020", "Rs. 1000", "Rs. 1060"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Profit and Loss", question: "A sells to B at a profit of 10% and B sells to C at a profit of 20%. If C pays Rs. 264, what did A pay?", options: ["Rs. 180", "Rs. 200", "Rs. 210", "Rs. 220"], answer: 1 },
  { category: "Quantitative Aptitude", topic: "Profit and Loss", question: "The cost price of 20 articles is the same as the selling price of 15 articles. The profit percent is?", options: ["25%", "30%", "33.33%", "20%"], answer: 2 },
  { category: "Quantitative Aptitude", topic: "Profit and Loss", question: "A dishonest dealer professes to sell at cost price but uses 800g weight instead of 1kg. His profit percent is?", options: ["20%", "25%", "22.5%", "18%"], answer: 1 },
  { category: "Quantitative Aptitude", topic: "Profit and Loss", question: "If an article is sold at 5% gain instead of 5% loss, the seller gets Rs. 6 more. The cost price is?", options: ["Rs. 60", "Rs. 72", "Rs. 80", "Rs. 100"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Profit and Loss", question: "A person bought two articles for Rs. 1000 each. He sold one at 20% profit and other at 20% loss. His net profit/loss is?", options: ["4% loss", "No profit no loss", "4% profit", "2% profit"], answer: 1 },
  { category: "Quantitative Aptitude", topic: "Profit and Loss", question: "A man buys oranges at Rs. 5 a dozen and an equal number at Rs. 4 a dozen. He sells them at Rs. 5.50 a dozen and makes a profit of Rs. 50. How many oranges does he buy?", options: ["100", "50 dozen", "60 dozen", "110"], answer: 1 },
 
  
  // ════════════════════════════════════════
  // TIME AND WORK — 25 questions
  // ════════════════════════════════════════
  { category: "Quantitative Aptitude", topic: "Time and Work", question: "A can do a work in 10 days and B can do it in 15 days. In how many days can they do it together?", options: ["5 days", "6 days", "8 days", "12 days"], answer: 1 },
  { category: "Quantitative Aptitude", topic: "Time and Work", question: "A and B together can do a work in 12 days. B alone can do it in 18 days. In how many days can A alone do it?", options: ["36 days", "30 days", "24 days", "20 days"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Time and Work", question: "A does half as much work as B in three-fourths of the time. If together they take 18 days, how many days does B alone take?", options: ["30 days", "35 days", "40 days", "45 days"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Time and Work", question: "If 6 men can do a piece of work in 10 days, how many men are needed to do it in 15 days?", options: ["3", "4", "5", "6"], answer: 1 },
  { category: "Quantitative Aptitude", topic: "Time and Work", question: "A can do a piece of work in 4 hours; A and C together in 3 hours; B and C together in 4 hours. How long will B alone take?", options: ["8 hours", "10 hours", "12 hours", "24 hours"], answer: 2 },
  { category: "Quantitative Aptitude", topic: "Time and Work", question: "A and B can together finish a work in 30 days. They worked together for 20 days and then B left. After another 20 days A finished the work. In how many days can A alone do it?", options: ["40 days", "50 days", "60 days", "70 days"], answer: 2 },
  { category: "Quantitative Aptitude", topic: "Time and Work", question: "A is twice as good a workman as B. Together they finish a work in 14 days. In how many days can A alone finish?", options: ["21 days", "28 days", "35 days", "42 days"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Time and Work", question: "20 men can do a work in 16 days. When should 4 men leave so that the work is finished in 20 days?", options: ["After 5 days", "After 8 days", "After 6 days", "After 10 days"], answer: 1 },
  { category: "Quantitative Aptitude", topic: "Time and Work", question: "A, B and C can do a piece of work in 20, 30 and 60 days. In how many days can A do it if B and C assist him on every third day?", options: ["12 days", "15 days", "16 days", "18 days"], answer: 1 },
  { category: "Quantitative Aptitude", topic: "Time and Work", question: "A man, a woman and a boy can together complete a work in 3 days. If a man alone can do it in 6 days and a boy alone in 18 days, how long will a woman alone take?", options: ["9 days", "21 days", "24 days", "27 days"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Time and Work", question: "A can do a work in 15 days and B in 20 days. If they work on it together for 4 days, the fraction of work that is left is?", options: ["1/4", "1/10", "7/15", "8/15"], answer: 3 },
  
  // ════════════════════════════════════════
  // PERCENTAGE — 25 questions
  // ════════════════════════════════════════
  { category: "Quantitative Aptitude", topic: "Percentage", question: "What is 15% of 200?", options: ["25", "30", "35", "40"], answer: 1 },
  { category: "Quantitative Aptitude", topic: "Percentage", question: "If 30% of a number is 90, what is the number?", options: ["200", "250", "300", "350"], answer: 2 },
  { category: "Quantitative Aptitude", topic: "Percentage", question: "A number increased from 200 to 250. What is the percentage increase?", options: ["20%", "25%", "15%", "30%"], answer: 1 },
  { category: "Quantitative Aptitude", topic: "Percentage", question: "If the price of sugar increases by 25%, by how much percent must a family reduce its consumption to keep expenditure constant?", options: ["20%", "25%", "15%", "10%"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Percentage", question: "Two numbers are 30% and 40% less than a third number. What % is the second of the first?", options: ["14.28%", "16.66%", "85.71%", "75%"], answer: 2 },
  { category: "Quantitative Aptitude", topic: "Percentage", question: "In an election, a candidate who gets 40% of votes is defeated by 15000 votes. What is the total number of votes?", options: ["60000", "75000", "50000", "80000"], answer: 1 },
  { category: "Quantitative Aptitude", topic: "Percentage", question: "If A's salary is 20% less than B's, by what % is B's salary more than A's?", options: ["20%", "25%", "16.67%", "33.33%"], answer: 1 },
  { category: "Quantitative Aptitude", topic: "Percentage", question: "A student scores 60% in first test and 80% in second. What is the combined average?", options: ["70%", "72%", "68%", "75%"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Percentage", question: "What percent of 7/8 is 7/16?", options: ["25%", "50%", "75%", "12.5%"], answer: 1 },
  { category: "Quantitative Aptitude", topic: "Percentage", question: "If x is 80% of y, what percent of x is y?", options: ["100%", "120%", "125%", "80%"], answer: 2 },
  { category: "Quantitative Aptitude", topic: "Percentage", question: "In a class of 40 students, 25% play cricket and 45% play football. How many play neither if 10% play both?", options: ["8", "10", "12", "15"], answer: 1 },
  
  // ════════════════════════════════════════
  // RATIO AND PROPORTION — 25 questions
  // ════════════════════════════════════════
  { category: "Quantitative Aptitude", topic: "Ratio and Proportion", question: "If A:B = 2:3 and B:C = 4:5, find A:C.", options: ["8:15", "2:5", "4:9", "6:10"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Ratio and Proportion", question: "Divide Rs. 600 among A, B, C in ratio 3:4:5. What is B's share?", options: ["Rs. 150", "Rs. 200", "Rs. 250", "Rs. 180"], answer: 1 },
  { category: "Quantitative Aptitude", topic: "Ratio and Proportion", question: "The ratio of two numbers is 3:5. If each is increased by 10, ratio becomes 5:7. The numbers are?", options: ["15, 25", "10, 20", "20, 30", "12, 20"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Ratio and Proportion", question: "If 4 men earn Rs. 1200 in 5 days, how much will 6 men earn in 8 days?", options: ["Rs. 2880", "Rs. 2400", "Rs. 3200", "Rs. 2000"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Ratio and Proportion", question: "A:B = 5:6, B:C = 4:5. Find A:B:C.", options: ["10:12:15", "5:6:8", "4:5:6", "20:24:30"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Ratio and Proportion", question: "In a school, ratio of boys to girls is 5:4. If there are 180 boys, how many girls?", options: ["144", "140", "160", "120"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Ratio and Proportion", question: "The mean proportional between 9 and 25 is?", options: ["15", "17", "18", "16"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Ratio and Proportion", question: "If P:Q = 3:4 and Q:R = 8:9, find P:R.", options: ["2:3", "3:9", "1:3", "6:9"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Ratio and Proportion", question: "In a 100 litre mixture, ratio of milk to water is 3:2. How many litres of water should be added to make ratio 1:1?", options: ["10 litres", "20 litres", "15 litres", "25 litres"], answer: 1 },
  { category: "Quantitative Aptitude", topic: "Ratio and Proportion", question: "The ratio of ages of A and B is 4:3. After 6 years ratio will be 6:5. What is B's present age?", options: ["9 years", "12 years", "15 years", "18 years"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Ratio and Proportion", question: "Two numbers are in ratio 3:7. Their LCM is 168. The numbers are?", options: ["24, 56", "21, 49", "36, 84", "18, 42"], answer: 0 },
  
  // ════════════════════════════════════════
  // AVERAGES — 25 questions
  // ════════════════════════════════════════
  { category: "Quantitative Aptitude", topic: "Averages", question: "The average of 5 numbers is 27. If one number is excluded, average becomes 25. The excluded number is?", options: ["35", "27", "25", "40"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Averages", question: "Average of first 50 natural numbers is?", options: ["25", "25.5", "26", "24.5"], answer: 1 },
  { category: "Quantitative Aptitude", topic: "Averages", question: "A cricketer has average of 50 in 40 innings. He scored 100 in next innings. New average is?", options: ["51.2", "51", "52", "50.5"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Averages", question: "The average of marks of 14 students was 71. If marks of one student were misread as 56 instead of 46, what is the correct average?", options: ["70.28", "70", "71.5", "69.5"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Averages", question: "Average age of A and B is 30, and B and C is 32. If A is 10 years older than C, what is B's age?", options: ["28", "32", "34", "36"], answer: 2 },
  { category: "Quantitative Aptitude", topic: "Averages", question: "Average of 20 numbers is 0. At most how many can be greater than zero?", options: ["0", "1", "10", "19"], answer: 3 },
  { category: "Quantitative Aptitude", topic: "Averages", question: "The average of 6 numbers is 8. If one number is changed from 4 to 14, the new average is?", options: ["10", "9", "11", "8"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Averages", question: "Average salary of 20 workers is Rs. 8000. If manager's salary is Rs. 15800 added, new average is?", options: ["Rs. 8400", "Rs. 8200", "Rs. 8600", "Rs. 8000"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Averages", question: "Average of 11 results is 50. If average of first 6 is 49 and last 6 is 52, the 6th result is?", options: ["56", "60", "55", "58"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Averages", question: "Average temperature Mon to Wed is 37°C and Tue to Thu is 34°C. If Thursday's temperature is 4/5 of Monday's, what is Monday's temperature?", options: ["36°C", "38°C", "40°C", "35°C"], answer: 3 },
  { category: "Quantitative Aptitude", topic: "Averages", question: "Average of 8 numbers is 21. If each is multiplied by 8, new average is?", options: ["168", "21", "29", "160"], answer: 0 },
 
  // ════════════════════════════════════════
  // ALGEBRA — 25 questions
  // ════════════════════════════════════════
  { category: "Quantitative Aptitude", topic: "Algebra", question: "If x + y = 10 and xy = 21, find x² + y².", options: ["58", "60", "62", "64"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Algebra", question: "Solve: 3x - 4 = 11", options: ["x = 5", "x = 4", "x = 6", "x = 7"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Algebra", question: "If 2x + 3y = 12 and x - y = 1, find x.", options: ["3", "4", "5", "2"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Algebra", question: "The sum of two numbers is 40 and their difference is 10. The numbers are?", options: ["25, 15", "30, 10", "20, 20", "35, 5"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Algebra", question: "If x² - 5x + 6 = 0, the values of x are?", options: ["2, 3", "1, 6", "-2, -3", "3, 4"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Algebra", question: "A number when multiplied by 13 gives 2197. The number is?", options: ["169", "163", "143", "167"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Algebra", question: "If a = 1, b = -1, find a³ + b³.", options: ["0", "2", "-2", "1"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Algebra", question: "Solve: (x+2)/3 = (x-1)/2", options: ["7", "5", "8", "6"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Algebra", question: "If 2^x = 32, what is x?", options: ["4", "5", "6", "3"], answer: 1 },
  { category: "Quantitative Aptitude", topic: "Algebra", question: "Find the value of (a+b)² when a=3, b=4.", options: ["49", "25", "14", "56"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Algebra", question: "The age of father is three times that of son. After 15 years, it will be twice. Father's present age?", options: ["45", "40", "48", "50"], answer: 0 },
 
  // ════════════════════════════════════════
  // MIXTURES AND ALLIGATIONS — 25 questions
  // ════════════════════════════════════════
  { category: "Quantitative Aptitude", topic: "Mixtures and Alligations", question: "In what ratio must rice at Rs. 9.30/kg be mixed with rice at Rs. 10.80/kg to get a mixture worth Rs. 10/kg?", options: ["8:7", "7:8", "6:7", "7:6"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Mixtures and Alligations", question: "A mixture of 30 litres contains milk and water in ratio 7:3. How much water must be added to make ratio 3:7?", options: ["40 litres", "30 litres", "32 litres", "35 litres"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Mixtures and Alligations", question: "Milk and water in ratio 4:1. 5 litres of mixture is removed and replaced with water. New ratio is 4:3. What is total volume?", options: ["10 litres", "15 litres", "20 litres", "25 litres"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Mixtures and Alligations", question: "A man mixes tea at Rs. 6/kg and Rs. 7/kg in ratio 2:3. Cost per kg is?", options: ["Rs. 6.40", "Rs. 6.50", "Rs. 6.60", "Rs. 6.80"], answer: 2 },
  { category: "Quantitative Aptitude", topic: "Mixtures and Alligations", question: "In what ratio must water be mixed with milk costing Rs. 12/litre to get mixture worth Rs. 8/litre?", options: ["1:2", "2:1", "1:3", "3:1"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Mixtures and Alligations", question: "How many kg of sugar costing Rs. 9/kg must be mixed with 27kg at Rs. 7/kg to gain 10% on selling at Rs. 9.24/kg?", options: ["60 kg", "50 kg", "40 kg", "63 kg"], answer: 3 },
  { category: "Quantitative Aptitude", topic: "Mixtures and Alligations", question: "A vessel has 60 litres of pure milk. 6 litres removed and water added. This is done 3 times. Milk left is?", options: ["43.74 litres", "48.6 litres", "40 litres", "46 litres"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Mixtures and Alligations", question: "Two alloys have gold:silver = 5:1 and 3:1. Mixed to get gold:silver = 4:1. Ratio of alloys?", options: ["1:1", "2:1", "3:2", "1:2"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Mixtures and Alligations", question: "A 60-litre mixture of acid and water has 40% acid. How much water to be added to make 30% acid?", options: ["20 litres", "25 litres", "30 litres", "15 litres"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Mixtures and Alligations", question: "Milk and water in 5:3 ratio. If 16 litres of mixture is replaced by milk, ratio becomes 7:3. Total mixture?", options: ["80 litres", "96 litres", "40 litres", "64 litres"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Mixtures and Alligations", question: "Wines of Rs. 16/litre and Rs. 21/litre mixed in ratio 2:3. Cost per litre?", options: ["Rs. 19", "Rs. 18", "Rs. 20", "Rs. 17"], answer: 0 },
 
  // ════════════════════════════════════════
  // TIME, SPEED AND DISTANCE — 25 questions
  // ════════════════════════════════════════
  { category: "Quantitative Aptitude", topic: "Time, Speed and Distance", question: "A car travels 60 km/hr. How long to cover 180 km?", options: ["2 hrs", "3 hrs", "4 hrs", "2.5 hrs"], answer: 1 },
  { category: "Quantitative Aptitude", topic: "Time, Speed and Distance", question: "A train 150m long passes a pole in 15 seconds. Speed in km/hr?", options: ["36", "54", "60", "45"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Time, Speed and Distance", question: "Two trains start from A and B towards each other at 50 and 60 km/hr. Distance between them is 220 km. When do they meet?", options: ["2 hrs", "3 hrs", "1.5 hrs", "2.5 hrs"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Time, Speed and Distance", question: "A person walks at 4 km/hr. If he walked faster by 1.5 km/hr he would have taken 1 hour less. Distance covered?", options: ["15 km", "18 km", "20 km", "22 km"], answer: 1 },
  { category: "Quantitative Aptitude", topic: "Time, Speed and Distance", question: "Speed ratio of A and B is 3:4. A takes 20 min more than B to cover same distance. Time taken by A?", options: ["80 min", "60 min", "70 min", "90 min"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Time, Speed and Distance", question: "A train 240m long passes a 360m platform in 60 seconds. Speed of train?", options: ["10 m/s", "12 m/s", "15 m/s", "8 m/s"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Time, Speed and Distance", question: "Two trains of lengths 120m and 80m run at 60 and 40 km/hr in same direction. Time to pass each other?", options: ["36 secs", "40 secs", "45 secs", "30 secs"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Time, Speed and Distance", question: "Average speed for 60 km at 30 km/hr and next 60 km at 60 km/hr is?", options: ["40 km/hr", "45 km/hr", "50 km/hr", "42 km/hr"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Time, Speed and Distance", question: "A cyclist rides at 20 km/hr. If speed reduced by 5 km/hr, he takes 1 hr more. Distance?", options: ["60 km", "80 km", "75 km", "90 km"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Time, Speed and Distance", question: "Sound travels at 330 m/s. Time taken to cover 1650m?", options: ["4 secs", "5 secs", "6 secs", "3 secs"], answer: 1 },
  { category: "Quantitative Aptitude", topic: "Time, Speed and Distance", question: "A and B start from same point in opposite directions at 4 and 6 km/hr. Distance after 3 hours?", options: ["30 km", "25 km", "20 km", "15 km"], answer: 0 },
  
  // ════════════════════════════════════════
  // BOATS AND STREAMS — 25 questions
  // ════════════════════════════════════════
  { category: "Quantitative Aptitude", topic: "Boats and Streams", question: "A boat travels 20 km upstream in 4 hours and 24 km downstream in 3 hours. Speed of boat in still water?", options: ["7 km/hr", "6 km/hr", "8 km/hr", "5 km/hr"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Boats and Streams", question: "Speed of boat in still water is 15 km/hr and current is 3 km/hr. Time to go 36 km downstream?", options: ["2 hrs", "2.5 hrs", "3 hrs", "1.5 hrs"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Boats and Streams", question: "A man rows at 5 km/hr in still water. If stream flows at 1 km/hr, time to row 24 km downstream?", options: ["4 hrs", "5 hrs", "3 hrs", "6 hrs"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Boats and Streams", question: "Speed downstream 13 km/hr and upstream 7 km/hr. Speed of current?", options: ["3 km/hr", "4 km/hr", "5 km/hr", "6 km/hr"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Boats and Streams", question: "A boat goes 12 km downstream and comes back in 4 hours. Boat speed is 9 km/hr. Current speed?", options: ["3 km/hr", "4 km/hr", "5 km/hr", "2 km/hr"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Boats and Streams", question: "Speed of current is 3 km/hr. A boat takes same time to row 6 km upstream as 14 km downstream. Boat speed in still water?", options: ["6 km/hr", "7 km/hr", "8 km/hr", "5 km/hr"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Boats and Streams", question: "A man can row upstream at 8 km/hr and downstream at 12 km/hr. Speed of current?", options: ["2 km/hr", "3 km/hr", "4 km/hr", "1 km/hr"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Boats and Streams", question: "Time upstream and downstream for 10 km each is 20 min and 12 min. Speed of stream?", options: ["5 km/hr", "10 km/hr", "8 km/hr", "6 km/hr"], answer: 1 },
  { category: "Quantitative Aptitude", topic: "Boats and Streams", question: "A boat covers 60 km upstream in 5 hours. Downstream at twice the upstream speed. Time downstream?", options: ["2.5 hrs", "3 hrs", "4 hrs", "2 hrs"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Boats and Streams", question: "Speed of boat is 8 km/hr in still water. If current speed is 2 km/hr, total time to travel 21 km downstream and return?", options: ["5 hrs 15 min", "5 hrs", "6 hrs", "4 hrs 30 min"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Boats and Streams", question: "In a river, a man takes 3 times as long to row upstream as downstream. If stream speed is 4 km/hr, boat speed?", options: ["8 km/hr", "10 km/hr", "12 km/hr", "6 km/hr"], answer: 0 },
  
  // ════════════════════════════════════════
  // PIPES AND CISTERNS — 25 questions
  // ════════════════════════════════════════
  { category: "Quantitative Aptitude", topic: "Pipes and Cisterns", question: "Pipe A fills a tank in 4 hours, B in 6 hours. Both open together. Time to fill?", options: ["2.4 hrs", "3 hrs", "2 hrs", "1.5 hrs"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Pipes and Cisterns", question: "A pipe fills a tank in 3 hrs. Another empties it in 6 hrs. Both open, time to fill?", options: ["6 hrs", "4 hrs", "5 hrs", "3 hrs"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Pipes and Cisterns", question: "Three pipes A, B, C can fill in 6, 8, 12 hours. All open together. Time to fill?", options: ["8/3 hrs", "3 hrs", "4 hrs", "2.5 hrs"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Pipes and Cisterns", question: "A pipe fills 1/3 of a tank in 1 hour. Rest of tank is filled in how many hours?", options: ["2 hrs", "3 hrs", "1.5 hrs", "4 hrs"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Pipes and Cisterns", question: "Pipe A fills tank in 5 hrs, B empties it in 7 hrs. A opened for 2 hrs then B opened. When will tank be full?", options: ["10 hrs from start", "8 hrs from start", "12 hrs from start", "15 hrs from start"], answer: 2 },
  { category: "Quantitative Aptitude", topic: "Pipes and Cisterns", question: "Tank is 3/5 full. Pipe A fills it in 5 min, B empties in 3 min. When B opens, emptied in?", options: ["4.5 min", "5 min", "3 min", "6 min"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Pipes and Cisterns", question: "Pipe A can fill 3/4 of tank in 9 minutes. How long to fill the whole tank?", options: ["12 min", "10 min", "11 min", "15 min"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Pipes and Cisterns", question: "Two pipes fill tank in 10 and 12 hrs. Drain pipe empties in 20 hrs. All three open. Time to fill?", options: ["8.57 hrs", "10 hrs", "7 hrs", "6 hrs"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Pipes and Cisterns", question: "Pipe A fills in 10 hrs, B fills in 15 hrs. B alone worked 6 hrs. Time for A to fill remaining?", options: ["6 hrs", "5 hrs", "4 hrs", "7 hrs"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Pipes and Cisterns", question: "One pipe can fill in 20 min, another drain in 30 min. Opened simultaneously, time to fill?", options: ["60 min", "30 min", "45 min", "90 min"], answer: 0 },
  { category: "Quantitative Aptitude", topic: "Pipes and Cisterns", question: "A tap fills tank in 12 hrs. After 4 hrs, a leakage empties in 30 hrs. Total time to fill?", options: ["23 hrs 12 min", "24 hrs", "20 hrs", "25 hrs"], answer: 0 },
// Add these to your existing questions array in seed/aptitude.ts

  // ════════════════════════════════════════
  // LOGICAL REASONING — PUZZLES — 10 questions
  // ════════════════════════════════════════
  { category: "Logical Reasoning", topic: "Puzzles", question: "Five friends A, B, C, D, E sit in a row. A is to the right of B and E is to the left of B but right of C. D is to the left of C. Who is sitting in the middle?", options: ["A", "B", "C", "E"], answer: 1 },
  { category: "Logical Reasoning", topic: "Puzzles", question: "There are 5 houses in a row, each painted a different color. The green house is immediately to the left of the white house. Which position can the green house be in?", options: ["1st", "5th", "4th", "3rd"], answer: 2 },
  { category: "Logical Reasoning", topic: "Puzzles", question: "A is taller than B. C is taller than A. D is taller than C but shorter than E. Who is the tallest?", options: ["A", "C", "D", "E"], answer: 3 },
  { category: "Logical Reasoning", topic: "Puzzles", question: "Six people are standing in a queue. P is ahead of Q. R is behind S. T is ahead of P. U is between Q and R. Who is last?", options: ["Q", "R", "S", "U"], answer: 1 },
  { category: "Logical Reasoning", topic: "Puzzles", question: "In a family of 6, there are 2 married couples. Tom is the father of Jack. Mary is the daughter-in-law. Ann is Jack's sister. Who is Ann's father?", options: ["Jack", "Tom", "Mary's husband", "Cannot determine"], answer: 1 },
  { category: "Logical Reasoning", topic: "Puzzles", question: "A, B, C, D, E are sitting in a circle. A is 2nd to the right of C. B is 2nd to the left of D. E is between A and B. Who is to the immediate left of C?", options: ["A", "B", "D", "E"], answer: 2 },
  { category: "Logical Reasoning", topic: "Puzzles", question: "There are 7 books on a shelf. Physics is 3rd from left and 5th from right. How many books are there?", options: ["6", "7", "8", "9"], answer: 1 },
  { category: "Logical Reasoning", topic: "Puzzles", question: "Monday is 2 days before Wednesday. If today is Saturday, what day is 3 days after next Monday?", options: ["Thursday", "Friday", "Wednesday", "Tuesday"], answer: 0 },
  { category: "Logical Reasoning", topic: "Puzzles", question: "In a code, RED = 27, GREEN = 49. What is BLUE?", options: ["36", "40", "34", "38"], answer: 2 },
  { category: "Logical Reasoning", topic: "Puzzles", question: "5 students scored different marks. Ram scored more than Shyam but less than Mohan. Priya scored more than Mohan. Ravi scored less than Shyam. Who scored the least?", options: ["Ram", "Shyam", "Mohan", "Ravi"], answer: 3 },

  // ════════════════════════════════════════
  // LOGICAL REASONING — NUMBER SERIES — 10 questions
  // ════════════════════════════════════════
  { category: "Logical Reasoning", topic: "Number Series", question: "Find the missing number: 2, 6, 12, 20, 30, ?", options: ["40", "42", "44", "46"], answer: 1 },
  { category: "Logical Reasoning", topic: "Number Series", question: "Find the next term: 1, 4, 9, 16, 25, ?", options: ["30", "35", "36", "49"], answer: 2 },
  { category: "Logical Reasoning", topic: "Number Series", question: "What comes next: 3, 6, 11, 18, 27, ?", options: ["36", "38", "40", "38"], answer: 1 },
  { category: "Logical Reasoning", topic: "Number Series", question: "Find the odd one out: 2, 5, 10, 17, 26, 37, 50, 64", options: ["37", "50", "64", "26"], answer: 2 },
  { category: "Logical Reasoning", topic: "Number Series", question: "Next term: 1, 1, 2, 3, 5, 8, 13, ?", options: ["18", "20", "21", "22"], answer: 2 },
  { category: "Logical Reasoning", topic: "Number Series", question: "Find missing: 7, 14, 28, 56, ?", options: ["84", "96", "112", "124"], answer: 2 },
  { category: "Logical Reasoning", topic: "Number Series", question: "Find next: 144, 121, 100, 81, 64, ?", options: ["36", "49", "25", "16"], answer: 1 },
  { category: "Logical Reasoning", topic: "Number Series", question: "Complete: 3, 8, 15, 24, 35, ?", options: ["48", "45", "50", "42"], answer: 0 },
  { category: "Logical Reasoning", topic: "Number Series", question: "Next in series: 5, 10, 13, 26, 29, 58, 61, ?", options: ["122", "64", "120", "65"], answer: 0 },
  { category: "Logical Reasoning", topic: "Number Series", question: "Find the missing: 2, 3, 5, 7, 11, 13, ?", options: ["15", "16", "17", "19"], answer: 2 },

  // ════════════════════════════════════════
  // LOGICAL REASONING — BLOOD RELATIONS — 10 questions
  // ════════════════════════════════════════
  { category: "Logical Reasoning", topic: "Blood Relations", question: "A is the father of B. B is the sister of C. C is the mother of D. How is A related to D?", options: ["Father", "Grandfather", "Uncle", "Brother"], answer: 1 },
  { category: "Logical Reasoning", topic: "Blood Relations", question: "Pointing to a man, a woman says 'His mother is the only daughter of my mother.' How is the woman related to the man?", options: ["Grandmother", "Mother", "Sister", "Aunt"], answer: 1 },
  { category: "Logical Reasoning", topic: "Blood Relations", question: "If X is the brother of Y, Y is the sister of Z, Z is the father of W. How is X related to W?", options: ["Uncle", "Father", "Brother", "Grandfather"], answer: 0 },
  { category: "Logical Reasoning", topic: "Blood Relations", question: "P's mother is Q's mother's daughter. How is P related to Q?", options: ["Nephew", "Son", "Uncle", "Cannot determine"], answer: 3 },
  { category: "Logical Reasoning", topic: "Blood Relations", question: "A man said to a woman 'Your only brother's son is my wife's brother.' How is the woman related to the man's wife?", options: ["Mother", "Aunt", "Sister", "Grandmother"], answer: 1 },
  { category: "Logical Reasoning", topic: "Blood Relations", question: "Ram's mother is the sister of Ravi's father. How is Ravi related to Ram?", options: ["Cousin", "Brother", "Uncle", "Nephew"], answer: 0 },
  { category: "Logical Reasoning", topic: "Blood Relations", question: "If A + B means A is the father of B, A - B means A is the sister of B, how is P related to Q in P + R - Q?", options: ["Father", "Son", "Uncle", "Nephew"], answer: 2 },
  { category: "Logical Reasoning", topic: "Blood Relations", question: "Introducing a girl, Rahul says 'She is the daughter of the only son of my grandfather.' How is the girl related to Rahul?", options: ["Sister", "Niece", "Cousin", "Daughter"], answer: 0 },
  { category: "Logical Reasoning", topic: "Blood Relations", question: "A is B's sister. C is B's mother. D is C's father. E is D's mother. How is A related to D?", options: ["Granddaughter", "Daughter", "Great Granddaughter", "Grandmother"], answer: 0 },
  { category: "Logical Reasoning", topic: "Blood Relations", question: "If P is Q's brother and R is Q's mother and S is R's father and T is S's wife. How is P related to T?", options: ["Grandson", "Son", "Nephew", "Grand Nephew"], answer: 0 },

  // ════════════════════════════════════════
  // LOGICAL REASONING — DIRECTION SENSE — 10 questions
  // ════════════════════════════════════════
  { category: "Logical Reasoning", topic: "Direction Sense", question: "A man walks 5 km North, then 3 km East, then 5 km South. How far is he from start?", options: ["3 km", "5 km", "8 km", "1 km"], answer: 0 },
  { category: "Logical Reasoning", topic: "Direction Sense", question: "Facing East, turn right twice. Which direction are you facing?", options: ["North", "South", "East", "West"], answer: 3 },
  { category: "Logical Reasoning", topic: "Direction Sense", question: "Ravi walks 10m North, turns left walks 5m, turns left walks 10m. How far from start?", options: ["5 m", "10 m", "0 m", "15 m"], answer: 0 },
  { category: "Logical Reasoning", topic: "Direction Sense", question: "A boy walks 20m South, turns right walks 10m, turns right walks 20m, turns left walks 20m. How far from start?", options: ["30 m", "10 m", "20 m", "40 m"], answer: 0 },
  { category: "Logical Reasoning", topic: "Direction Sense", question: "Starting from point A, I go 4 km South, then 3 km West. Distance from A?", options: ["5 km", "7 km", "1 km", "3 km"], answer: 0 },
  { category: "Logical Reasoning", topic: "Direction Sense", question: "If South-East becomes North, North-East becomes West, what does West become?", options: ["North-East", "South-East", "South-West", "North-West"], answer: 1 },
  { category: "Logical Reasoning", topic: "Direction Sense", question: "A person walks 6 km West, then 8 km North. How far is he from start?", options: ["10 km", "14 km", "2 km", "6 km"], answer: 0 },
  { category: "Logical Reasoning", topic: "Direction Sense", question: "I am facing East. I turn 90° clockwise, then 180° anti-clockwise. Which direction am I facing?", options: ["East", "West", "North", "South"], answer: 2 },
  { category: "Logical Reasoning", topic: "Direction Sense", question: "X starts from home, goes 3 km East, 4 km South, 3 km West and 4 km North. Where is he now?", options: ["Home", "3 km East", "4 km North", "4 km South"], answer: 0 },
  { category: "Logical Reasoning", topic: "Direction Sense", question: "If you face North and turn 270° clockwise, which direction do you face?", options: ["East", "West", "South", "North"], answer: 0 },

  // ════════════════════════════════════════
  // LOGICAL REASONING — SEATING ARRANGEMENT — 10 questions
  // ════════════════════════════════════════
  { category: "Logical Reasoning", topic: "Seating Arrangement", question: "6 people A-F sit in a row. A is 3rd from left, B is to the immediate right of A, C is at the extreme right. Who is 2nd from right?", options: ["D", "E", "B", "F"], answer: 1 },
  { category: "Logical Reasoning", topic: "Seating Arrangement", question: "P, Q, R, S, T sit in a circle facing the center. P is 2nd to right of T. S is not adjacent to P or T. Q is to the immediate left of S. Who is to the immediate right of P?", options: ["Q", "R", "S", "T"], answer: 1 },
  { category: "Logical Reasoning", topic: "Seating Arrangement", question: "In a row of 40 students, A is 15th from left. B is 5 places to the right of A. What is B's position from right?", options: ["20th", "21st", "19th", "22nd"], answer: 0 },
  { category: "Logical Reasoning", topic: "Seating Arrangement", question: "8 persons sit around a table. A is between H and B. G is between F and E. C is between B and D. F is 3rd left of H. Who is opposite A?", options: ["E", "F", "G", "D"], answer: 0 },
  { category: "Logical Reasoning", topic: "Seating Arrangement", question: "In a row, X is 10th from left, Y is 12th from right. They exchange positions. X is now 15th from left. Total students?", options: ["26", "27", "28", "25"], answer: 0 },
  { category: "Logical Reasoning", topic: "Seating Arrangement", question: "5 friends sit in a line. Mohan is to the right of Suresh. Priya is between Mohan and Amit. Ravi is at the extreme left. Who is 2nd from right?", options: ["Priya", "Mohan", "Amit", "Suresh"], answer: 0 },
  { category: "Logical Reasoning", topic: "Seating Arrangement", question: "A, B, C, D, E sit in a circle. A is between E and D. C is to the immediate right of D. Who is to the immediate right of B?", options: ["A", "C", "D", "E"], answer: 3 },
  { category: "Logical Reasoning", topic: "Seating Arrangement", question: "In a row of 10, P is exactly in middle. Q is 3rd from right. How many students are between P and Q?", options: ["1", "2", "3", "0"], answer: 0 },
  { category: "Logical Reasoning", topic: "Seating Arrangement", question: "6 people A-F sit in two parallel rows of 3. A, B, C face South. D, E, F face North. D is opposite B. F is not opposite A. Who is opposite A?", options: ["D", "E", "F", "Cannot determine"], answer: 1 },
  { category: "Logical Reasoning", topic: "Seating Arrangement", question: "Anuj is 5th from left in a row of 12. Vijay is 3rd from right. How many students are between them?", options: ["3", "4", "2", "5"], answer: 1 },

  // ════════════════════════════════════════
  // LOGICAL REASONING — SYLLOGISM — 10 questions
  // ════════════════════════════════════════
  { category: "Logical Reasoning", topic: "Syllogism", question: "All dogs are animals. All animals are living. Conclusion: All dogs are living?", options: ["True", "False", "Uncertain", "Partially True"], answer: 0 },
  { category: "Logical Reasoning", topic: "Syllogism", question: "Some cats are dogs. All dogs are lions. Conclusion: Some cats are lions?", options: ["True", "False", "Uncertain", "Cannot determine"], answer: 0 },
  { category: "Logical Reasoning", topic: "Syllogism", question: "No man is a woman. Some women are teachers. Conclusion: No man is a teacher?", options: ["True", "False", "Uncertain", "Partially true"], answer: 2 },
  { category: "Logical Reasoning", topic: "Syllogism", question: "All pens are books. No book is a paper. Conclusion: No pen is a paper?", options: ["True", "False", "Uncertain", "Partially true"], answer: 0 },
  { category: "Logical Reasoning", topic: "Syllogism", question: "Some flowers are roses. All roses are red. Conclusion: Some flowers are red?", options: ["True", "False", "Uncertain", "Cannot say"], answer: 0 },
  { category: "Logical Reasoning", topic: "Syllogism", question: "All birds can fly. Penguins are birds. Conclusion: Penguins can fly?", options: ["True", "False", "Uncertain", "Partially True"], answer: 0 },
  { category: "Logical Reasoning", topic: "Syllogism", question: "No table is a chair. All chairs are wooden. Conclusion: No table is wooden?", options: ["True", "False", "Uncertain", "Partially true"], answer: 2 },
  { category: "Logical Reasoning", topic: "Syllogism", question: "All fruits are sweet. Some sweets are chocolates. Conclusion: Some fruits are chocolates?", options: ["True", "False", "Uncertain", "Partially true"], answer: 2 },
  { category: "Logical Reasoning", topic: "Syllogism", question: "All cars are vehicles. Some vehicles are boats. Conclusion: Some cars are boats?", options: ["True", "False", "Uncertain", "Partially true"], answer: 2 },
  { category: "Logical Reasoning", topic: "Syllogism", question: "No cricket player is a footballer. Ram is a footballer. Conclusion: Ram is not a cricket player?", options: ["True", "False", "Uncertain", "Cannot determine"], answer: 0 },

  // ════════════════════════════════════════
  // LOGICAL REASONING — CODING-DECODING — 10 questions
  // ════════════════════════════════════════
  { category: "Logical Reasoning", topic: "Coding-Decoding", question: "If CAT = 3120, DOG = 4157, what is EGG?", options: ["5773", "577", "577", "5723"], answer: 2 },
  { category: "Logical Reasoning", topic: "Coding-Decoding", question: "If ROSE is coded as TQUG, how is LILY coded?", options: ["NKNA", "NKNN", "NLNA", "NKMA"], answer: 0 },
  { category: "Logical Reasoning", topic: "Coding-Decoding", question: "In a code, MANGO = OCPIQ. How is APPLE written?", options: ["CRRNG", "CRRNF", "BRRNG", "CQRNG"], answer: 0 },
  { category: "Logical Reasoning", topic: "Coding-Decoding", question: "If GO = 32, SHE = 49, then SOME = ?", options: ["56", "58", "62", "64"], answer: 2 },
  { category: "Logical Reasoning", topic: "Coding-Decoding", question: "If TEACHER is coded as VGCEJGT, what is STUDENT?", options: ["UVWFGPV", "UVWFGOV", "UVXFGPV", "UTWFGPV"], answer: 0 },
  { category: "Logical Reasoning", topic: "Coding-Decoding", question: "In a code language COMPUTER is written as RFUVQNPC. How is MEDICINE written?", options: ["EOJDEJFM", "EOJDEJME", "FNJDEJME", "EOJDFJME"], answer: 0 },
  { category: "Logical Reasoning", topic: "Coding-Decoding", question: "If in a certain code, MIND = KGLB and BRAIN = YPYGL, what is IDEAL?", options: ["GBCYJ", "GCBYJ", "GBYCC", "GBYCJ"], answer: 0 },
  { category: "Logical Reasoning", topic: "Coding-Decoding", question: "If PAT is coded as 312, RAT as 512, then SAT = ?", options: ["612", "513", "812", "615"], answer: 0 },
  { category: "Logical Reasoning", topic: "Coding-Decoding", question: "If FORGET = 535752 and MOTHER = 456325, then FORGO = ?", options: ["53574", "53575", "53576", "53577"], answer: 1 },
  { category: "Logical Reasoning", topic: "Coding-Decoding", question: "In a language, 134 = good boy, 478 = good girl, 489 = tall girl. What is the code for 'tall'?", options: ["4", "8", "9", "7"], answer: 2 },

  // ════════════════════════════════════════
  // LOGICAL REASONING — DATA SUFFICIENCY — 10 questions
  // ════════════════════════════════════════
  { category: "Logical Reasoning", topic: "Data Sufficiency", question: "What is the value of x? Statement 1: x² = 16. Statement 2: x > 0.", options: ["Only S1 sufficient", "Only S2 sufficient", "Both together sufficient", "Neither sufficient"], answer: 2 },
  { category: "Logical Reasoning", topic: "Data Sufficiency", question: "Is n even? Statement 1: n/2 is a whole number. Statement 2: n+1 is odd.", options: ["Only S1 sufficient", "Only S2 sufficient", "Both together sufficient", "Either alone sufficient"], answer: 3 },
  { category: "Logical Reasoning", topic: "Data Sufficiency", question: "What is A's age? Statement 1: A is 5 years older than B. Statement 2: B is 20 years old.", options: ["Only S1 sufficient", "Only S2 sufficient", "Both together sufficient", "Neither sufficient"], answer: 2 },
  { category: "Logical Reasoning", topic: "Data Sufficiency", question: "Is x > y? Statement 1: x + y = 10. Statement 2: x - y = 2.", options: ["Only S1 sufficient", "Only S2 sufficient", "Both together sufficient", "Neither sufficient"], answer: 1 },
  { category: "Logical Reasoning", topic: "Data Sufficiency", question: "What is area of rectangle? Statement 1: Perimeter = 20. Statement 2: Length = 6.", options: ["Only S1 sufficient", "Only S2 sufficient", "Both together sufficient", "Either alone sufficient"], answer: 2 },
  { category: "Logical Reasoning", topic: "Data Sufficiency", question: "How many students passed? Statement 1: 40% failed out of 200. Statement 2: 120 students passed.", options: ["Only S1 sufficient", "Only S2 sufficient", "Both together sufficient", "Either alone sufficient"], answer: 3 },
  { category: "Logical Reasoning", topic: "Data Sufficiency", question: "Is Z a multiple of 6? Statement 1: Z is a multiple of 3. Statement 2: Z is a multiple of 2.", options: ["Only S1 sufficient", "Only S2 sufficient", "Both together sufficient", "Neither sufficient"], answer: 2 },
  { category: "Logical Reasoning", topic: "Data Sufficiency", question: "What is profit%? Statement 1: SP = Rs. 240. Statement 2: CP = Rs. 200.", options: ["Only S1 sufficient", "Only S2 sufficient", "Both together sufficient", "Either alone sufficient"], answer: 2 },
  { category: "Logical Reasoning", topic: "Data Sufficiency", question: "What is the speed of train? Statement 1: Train crosses a pole in 10 seconds. Statement 2: Length of train = 200m.", options: ["Only S1 sufficient", "Only S2 sufficient", "Both together sufficient", "Either alone sufficient"], answer: 2 },
  { category: "Logical Reasoning", topic: "Data Sufficiency", question: "Is quadrilateral ABCD a square? Statement 1: All sides are equal. Statement 2: All angles are 90°.", options: ["Only S1 sufficient", "Only S2 sufficient", "Both together sufficient", "Either alone sufficient"], answer: 2 },

  // ════════════════════════════════════════
  // LOGICAL REASONING — LOGICAL DEDUCTIONS — 10 questions
  // ════════════════════════════════════════
  { category: "Logical Reasoning", topic: "Logical Deductions", question: "All politicians are corrupt. Ram is a politician. Therefore?", options: ["Ram is corrupt", "Ram may be corrupt", "Ram is not corrupt", "Cannot say"], answer: 0 },
  { category: "Logical Reasoning", topic: "Logical Deductions", question: "Only graduates can apply. Ravi is not a graduate. Therefore?", options: ["Ravi cannot apply", "Ravi can apply", "Ravi may apply", "Cannot determine"], answer: 0 },
  { category: "Logical Reasoning", topic: "Logical Deductions", question: "If it rains, the match is cancelled. The match is cancelled. Therefore?", options: ["It rained", "It may have rained", "It did not rain", "Cannot determine"], answer: 1 },
  { category: "Logical Reasoning", topic: "Logical Deductions", question: "No doctor is poor. All rich people are doctors. Conclusion: No rich person is poor?", options: ["True", "False", "Uncertain", "Partially true"], answer: 0 },
  { category: "Logical Reasoning", topic: "Logical Deductions", question: "All honest people are liked. No liked person is sad. Therefore all honest people are?", options: ["Not sad", "Sad", "Liked", "Happy"], answer: 0 },
  { category: "Logical Reasoning", topic: "Logical Deductions", question: "If A then B. If B then C. A is true. What can we conclude?", options: ["C is true", "C may be true", "B is false", "Nothing"], answer: 0 },
  { category: "Logical Reasoning", topic: "Logical Deductions", question: "Some A are B. All B are C. Which conclusion follows? I: Some A are C. II: All A are C.", options: ["Only I", "Only II", "Both I and II", "Neither"], answer: 0 },
  { category: "Logical Reasoning", topic: "Logical Deductions", question: "No S is P. All P is Q. Conclusion: No S is Q?", options: ["True", "False", "Uncertain", "Partially true"], answer: 2 },
  { category: "Logical Reasoning", topic: "Logical Deductions", question: "All circles are squares. All squares are triangles. Conclusion: All circles are triangles?", options: ["True", "False", "Uncertain", "Cannot say"], answer: 0 },
  { category: "Logical Reasoning", topic: "Logical Deductions", question: "Every student who studies hard passes. Priya did not pass. Therefore?", options: ["Priya did not study hard", "Priya studied hard", "Priya may have studied", "Cannot say"], answer: 0 },

  // ════════════════════════════════════════
  // LOGICAL REASONING — ANALOGY — 10 questions
  // ════════════════════════════════════════
  { category: "Logical Reasoning", topic: "Analogy", question: "Book : Library :: Painting : ?", options: ["Artist", "Canvas", "Museum", "Gallery"], answer: 3 },
  { category: "Logical Reasoning", topic: "Analogy", question: "Doctor : Hospital :: Teacher : ?", options: ["Student", "School", "Education", "Classroom"], answer: 1 },
  { category: "Logical Reasoning", topic: "Analogy", question: "Fish : Scales :: Bird : ?", options: ["Beak", "Wings", "Feathers", "Claws"], answer: 2 },
  { category: "Logical Reasoning", topic: "Analogy", question: "Pen : Write :: Scissors : ?", options: ["Paper", "Cut", "Sharp", "Blade"], answer: 1 },
  { category: "Logical Reasoning", topic: "Analogy", question: "Mountain : Hill :: Ocean : ?", options: ["River", "Lake", "Stream", "Pond"], answer: 1 },
  { category: "Logical Reasoning", topic: "Analogy", question: "Carpenter : Wood :: Blacksmith : ?", options: ["Anvil", "Iron", "Fire", "Hammer"], answer: 1 },
  { category: "Logical Reasoning", topic: "Analogy", question: "Lion : Pride :: Fish : ?", options: ["Herd", "School", "Flock", "Pack"], answer: 1 },
  { category: "Logical Reasoning", topic: "Analogy", question: "Kilometre : Distance :: Kilogram : ?", options: ["Volume", "Weight", "Speed", "Height"], answer: 1 },
  { category: "Logical Reasoning", topic: "Analogy", question: "Court : Judge :: Cockpit : ?", options: ["Passenger", "Air hostess", "Pilot", "Engineer"], answer: 2 },
  { category: "Logical Reasoning", topic: "Analogy", question: "Earthquake : Seismograph :: Rainfall : ?", options: ["Barometer", "Thermometer", "Rain gauge", "Hygrometer"], answer: 2 },

  // ════════════════════════════════════════
  // VERBAL ABILITY — READING COMPREHENSION — 10 questions
  // ════════════════════════════════════════
  { category: "Verbal Ability", topic: "Reading Comprehension", question: "The word 'benevolent' most closely means?", options: ["Hostile", "Kind", "Indifferent", "Angry"], answer: 1 },
  { category: "Verbal Ability", topic: "Reading Comprehension", question: "A passage says 'The policy was implemented despite widespread opposition.' What does this imply?", options: ["Everyone supported it", "It was not implemented", "It faced resistance but went ahead", "It was delayed"], answer: 2 },
  { category: "Verbal Ability", topic: "Reading Comprehension", question: "Which is the best title for a passage about climate change effects on polar bears?", options: ["Global Warming", "Arctic Wildlife Under Threat", "Polar Bear Diet", "Ice Caps Melting"], answer: 1 },
  { category: "Verbal Ability", topic: "Reading Comprehension", question: "The author uses the word 'ephemeral' to describe fame. This means fame is?", options: ["Permanent", "Short-lived", "Widespread", "Deserved"], answer: 1 },
  { category: "Verbal Ability", topic: "Reading Comprehension", question: "Inference: 'The stadium was empty and the match was cancelled.' What can we infer?", options: ["Fans were excited", "The event did not occur as planned", "Players refused to play", "Weather was perfect"], answer: 1 },
  { category: "Verbal Ability", topic: "Reading Comprehension", question: "The tone of a passage that says 'Unfortunately, the government has once again failed its citizens' is?", options: ["Optimistic", "Neutral", "Critical", "Humorous"], answer: 2 },
  { category: "Verbal Ability", topic: "Reading Comprehension", question: "Main idea: A passage discusses benefits of exercise like weight loss, mood improvement, and longevity. The main idea is?", options: ["Exercise causes weight loss", "Regular exercise benefits health", "Mood improves with exercise", "Exercise increases lifespan"], answer: 1 },
  { category: "Verbal Ability", topic: "Reading Comprehension", question: "'Proliferation of technology' in a passage means technology is?", options: ["Declining", "Spreading rapidly", "Being controlled", "Becoming expensive"], answer: 1 },
  { category: "Verbal Ability", topic: "Reading Comprehension", question: "A passage ends: 'Unless we act now, the damage will be irreversible.' The author's purpose is to?", options: ["Inform", "Entertain", "Warn", "Describe"], answer: 2 },
  { category: "Verbal Ability", topic: "Reading Comprehension", question: "The word 'ambiguous' means?", options: ["Clear", "Having two meanings", "Completely wrong", "Extremely detailed"], answer: 1 },

  // ════════════════════════════════════════
  // VERBAL ABILITY — SENTENCE CORRECTION — 10 questions
  // ════════════════════════════════════════
  { category: "Verbal Ability", topic: "Sentence Correction", question: "Find the correct sentence:", options: ["She don't know the answer.", "She doesn't knows the answer.", "She doesn't know the answer.", "She not know the answer."], answer: 2 },
  { category: "Verbal Ability", topic: "Sentence Correction", question: "Which sentence is grammatically correct?", options: ["He have been working here for 5 years.", "He has been working here for 5 years.", "He had been working here since 5 years.", "He is working here since 5 years."], answer: 1 },
  { category: "Verbal Ability", topic: "Sentence Correction", question: "Correct the sentence: 'Each of the students have submitted their assignment.'", options: ["Each of the students has submitted their assignment.", "Each of the students have submitted his assignment.", "Each of the students has submitted its assignment.", "No correction needed."], answer: 0 },
  { category: "Verbal Ability", topic: "Sentence Correction", question: "Choose the correct sentence:", options: ["Neither Ram nor his friends was present.", "Neither Ram nor his friends were present.", "Neither Ram nor his friends has been present.", "Neither Ram nor his friends is present."], answer: 1 },
  { category: "Verbal Ability", topic: "Sentence Correction", question: "Identify the error: 'The news are shocking.'", options: ["news → new", "are → is", "shocking → shocked", "No error"], answer: 1 },
  { category: "Verbal Ability", topic: "Sentence Correction", question: "Which is correct?", options: ["I am knowing him for years.", "I know him for years.", "I have known him for years.", "I had know him for years."], answer: 2 },
  { category: "Verbal Ability", topic: "Sentence Correction", question: "Correct: 'He is one of those men who thinks they know everything.'", options: ["who thinks he know", "who think they know", "who thinks they knew", "No correction needed"], answer: 1 },
  { category: "Verbal Ability", topic: "Sentence Correction", question: "Find the error: 'The committee have reached their decision.'", options: ["committee → committees", "have → has", "their → its", "Both b and c"], answer: 3 },
  { category: "Verbal Ability", topic: "Sentence Correction", question: "Which sentence is correct?", options: ["Despite of his efforts, he failed.", "Despite his efforts, he failed.", "Despite of his efforts, he has failed.", "Despite to his efforts, he failed."], answer: 1 },
  { category: "Verbal Ability", topic: "Sentence Correction", question: "Correct the sentence: 'She was very tired and can't continue.'", options: ["She was very tired and couldn't continue.", "She is very tired and can't continue.", "She were very tired and couldn't continue.", "No correction needed."], answer: 0 },

  // ════════════════════════════════════════
  // VERBAL ABILITY — SYNONYMS — 10 questions
  // ════════════════════════════════════════
  { category: "Verbal Ability", topic: "Synonyms", question: "Synonym of ABUNDANT:", options: ["Scarce", "Plentiful", "Limited", "Rare"], answer: 1 },
  { category: "Verbal Ability", topic: "Synonyms", question: "Synonym of SERENE:", options: ["Agitated", "Peaceful", "Loud", "Harsh"], answer: 1 },
  { category: "Verbal Ability", topic: "Synonyms", question: "Synonym of DILIGENT:", options: ["Lazy", "Careless", "Hardworking", "Slow"], answer: 2 },
  { category: "Verbal Ability", topic: "Synonyms", question: "Synonym of OBSOLETE:", options: ["Modern", "Outdated", "Relevant", "Current"], answer: 1 },
  { category: "Verbal Ability", topic: "Synonyms", question: "Synonym of CANDID:", options: ["Dishonest", "Frank", "Secretive", "Evasive"], answer: 1 },
  { category: "Verbal Ability", topic: "Synonyms", question: "Synonym of FRUGAL:", options: ["Wasteful", "Generous", "Thrifty", "Extravagant"], answer: 2 },
  { category: "Verbal Ability", topic: "Synonyms", question: "Synonym of TENACIOUS:", options: ["Weak", "Persistent", "Flexible", "Timid"], answer: 1 },
  { category: "Verbal Ability", topic: "Synonyms", question: "Synonym of VERBOSE:", options: ["Concise", "Wordy", "Silent", "Brief"], answer: 1 },
  { category: "Verbal Ability", topic: "Synonyms", question: "Synonym of PRUDENT:", options: ["Reckless", "Wise", "Careless", "Impulsive"], answer: 1 },
  { category: "Verbal Ability", topic: "Synonyms", question: "Synonym of LETHARGIC:", options: ["Energetic", "Active", "Sluggish", "Alert"], answer: 2 },

  // ════════════════════════════════════════
  // VERBAL ABILITY — ANTONYMS — 10 questions
  // ════════════════════════════════════════
  { category: "Verbal Ability", topic: "Antonyms", question: "Antonym of BENEVOLENT:", options: ["Kind", "Malevolent", "Generous", "Caring"], answer: 1 },
  { category: "Verbal Ability", topic: "Antonyms", question: "Antonym of TRANSPARENT:", options: ["Clear", "Opaque", "Visible", "Obvious"], answer: 1 },
  { category: "Verbal Ability", topic: "Antonyms", question: "Antonym of EXPAND:", options: ["Grow", "Increase", "Contract", "Extend"], answer: 2 },
  { category: "Verbal Ability", topic: "Antonyms", question: "Antonym of COMPLACENT:", options: ["Satisfied", "Content", "Ambitious", "Lazy"], answer: 2 },
  { category: "Verbal Ability", topic: "Antonyms", question: "Antonym of METICULOUS:", options: ["Careful", "Thorough", "Careless", "Precise"], answer: 2 },
  { category: "Verbal Ability", topic: "Antonyms", question: "Antonym of TRANSIENT:", options: ["Temporary", "Permanent", "Brief", "Fleeting"], answer: 1 },
  { category: "Verbal Ability", topic: "Antonyms", question: "Antonym of AUDACIOUS:", options: ["Bold", "Timid", "Daring", "Brave"], answer: 1 },
  { category: "Verbal Ability", topic: "Antonyms", question: "Antonym of LUCID:", options: ["Clear", "Confusing", "Understandable", "Bright"], answer: 1 },
  { category: "Verbal Ability", topic: "Antonyms", question: "Antonym of SOMBER:", options: ["Dark", "Gloomy", "Cheerful", "Dull"], answer: 2 },
  { category: "Verbal Ability", topic: "Antonyms", question: "Antonym of APATHY:", options: ["Indifference", "Enthusiasm", "Laziness", "Boredom"], answer: 1 },

  // ════════════════════════════════════════
  // VERBAL ABILITY — IDIOMS AND PHRASES — 10 questions
  // ════════════════════════════════════════
  { category: "Verbal Ability", topic: "Idioms and Phrases", question: "'Break the ice' means:", options: ["Destroy something", "Start a conversation in an awkward situation", "Cool down", "Make things worse"], answer: 1 },
  { category: "Verbal Ability", topic: "Idioms and Phrases", question: "'Hit the nail on the head' means:", options: ["Be exactly right", "Miss the point", "Be violent", "Work hard"], answer: 0 },
  { category: "Verbal Ability", topic: "Idioms and Phrases", question: "'Bite the bullet' means:", options: ["Be cowardly", "Eat something bitter", "Endure a painful situation", "Be aggressive"], answer: 2 },
  { category: "Verbal Ability", topic: "Idioms and Phrases", question: "'Under the weather' means:", options: ["Outside in rain", "Feeling ill", "Very happy", "Working outdoors"], answer: 1 },
  { category: "Verbal Ability", topic: "Idioms and Phrases", question: "'Burn the midnight oil' means:", options: ["Work late into night", "Waste energy", "Start a fire", "Be careless"], answer: 0 },
  { category: "Verbal Ability", topic: "Idioms and Phrases", question: "'Spill the beans' means:", options: ["Make a mess", "Reveal a secret", "Cook food", "Waste something"], answer: 1 },
  { category: "Verbal Ability", topic: "Idioms and Phrases", question: "'Beat around the bush' means:", options: ["Be direct", "Avoid the main topic", "Work in the garden", "Be aggressive"], answer: 1 },
  { category: "Verbal Ability", topic: "Idioms and Phrases", question: "'Once in a blue moon' means:", options: ["Very often", "At night", "Very rarely", "During full moon"], answer: 2 },
  { category: "Verbal Ability", topic: "Idioms and Phrases", question: "'Let the cat out of the bag' means:", options: ["Free an animal", "Accidentally reveal a secret", "Cause confusion", "Make a loud noise"], answer: 1 },
  { category: "Verbal Ability", topic: "Idioms and Phrases", question: "'Bite off more than you can chew' means:", options: ["Eat too much", "Take on more responsibility than you can handle", "Be greedy with food", "Talk too much"], answer: 1 },

  // ════════════════════════════════════════
  // VERBAL ABILITY — ONE WORD SUBSTITUTION — 10 questions
  // ════════════════════════════════════════
  { category: "Verbal Ability", topic: "One Word Substitution", question: "One who can speak two languages:", options: ["Multilingual", "Bilingual", "Trilingual", "Monolingual"], answer: 1 },
  { category: "Verbal Ability", topic: "One Word Substitution", question: "A person who collects stamps:", options: ["Numismatist", "Philatelist", "Archivist", "Curator"], answer: 1 },
  { category: "Verbal Ability", topic: "One Word Substitution", question: "Fear of heights:", options: ["Claustrophobia", "Acrophobia", "Agoraphobia", "Hydrophobia"], answer: 1 },
  { category: "Verbal Ability", topic: "One Word Substitution", question: "A government by the people:", options: ["Autocracy", "Monarchy", "Democracy", "Oligarchy"], answer: 2 },
  { category: "Verbal Ability", topic: "One Word Substitution", question: "One who eats both plants and animals:", options: ["Herbivore", "Carnivore", "Omnivore", "Insectivore"], answer: 2 },
  { category: "Verbal Ability", topic: "One Word Substitution", question: "A story in which ideas are symbolized as people:", options: ["Fable", "Myth", "Allegory", "Legend"], answer: 2 },
  { category: "Verbal Ability", topic: "One Word Substitution", question: "One who studies the origin of words:", options: ["Etymologist", "Lexicologist", "Philologist", "Linguist"], answer: 0 },
  { category: "Verbal Ability", topic: "One Word Substitution", question: "An area of land completely surrounded by water:", options: ["Peninsula", "Island", "Isthmus", "Cape"], answer: 1 },
  { category: "Verbal Ability", topic: "One Word Substitution", question: "Murder of one's own father:", options: ["Matricide", "Fratricide", "Patricide", "Infanticide"], answer: 2 },
  { category: "Verbal Ability", topic: "One Word Substitution", question: "A decision that cannot be taken back:", options: ["Revocable", "Irrevocable", "Temporary", "Conditional"], answer: 1 },

  // ════════════════════════════════════════
  // VERBAL ABILITY — SENTENCE COMPLETION — 10 questions
  // ════════════════════════════════════════
  { category: "Verbal Ability", topic: "Sentence Completion", question: "The teacher was _____ with the student's progress.", options: ["delighted", "disappoint", "disappoints", "disappointing"], answer: 0 },
  { category: "Verbal Ability", topic: "Sentence Completion", question: "He was so tired that he could _____ walk.", options: ["hardly", "hard", "harshly", "harder"], answer: 0 },
  { category: "Verbal Ability", topic: "Sentence Completion", question: "The medicine had an _____ effect on the patient.", options: ["adverse", "adversely", "adversarial", "adversary"], answer: 0 },
  { category: "Verbal Ability", topic: "Sentence Completion", question: "She _____ her best to finish the project on time.", options: ["do", "does", "did", "done"], answer: 2 },
  { category: "Verbal Ability", topic: "Sentence Completion", question: "The scientist made a _____ discovery that changed medicine.", options: ["groundbreaking", "ground breaking", "ground broken", "groundbroken"], answer: 0 },
  { category: "Verbal Ability", topic: "Sentence Completion", question: "Not only did he win the race, _____ he broke the record.", options: ["and", "but also", "or", "yet"], answer: 1 },
  { category: "Verbal Ability", topic: "Sentence Completion", question: "The company's profits _____ significantly last quarter.", options: ["raised", "rose", "arisen", "arise"], answer: 1 },
  { category: "Verbal Ability", topic: "Sentence Completion", question: "He is known for his _____ in handling difficult situations.", options: ["composed", "composure", "composing", "compose"], answer: 1 },
  { category: "Verbal Ability", topic: "Sentence Completion", question: "The new policy was _____ by all stakeholders.", options: ["welcomed", "welcoming", "welcome", "welcomes"], answer: 0 },
  { category: "Verbal Ability", topic: "Sentence Completion", question: "Despite the challenges, she remained _____ in her goal.", options: ["focused", "focus", "focusing", "focussed"], answer: 0 },

  // ════════════════════════════════════════
  // VERBAL ABILITY — PARA JUMBLES — 10 questions
  // ════════════════════════════════════════
  { category: "Verbal Ability", topic: "Para Jumbles", question: "Arrange: P: He left. Q: It was raining. R: He took an umbrella. S: He went to work.", options: ["QRPS", "PQRS", "QRSP", "RQPS"], answer: 0 },
  { category: "Verbal Ability", topic: "Para Jumbles", question: "Which sentence should come FIRST? P: Sugar is added. Q: Milk is boiled. R: Tea is ready. S: Tea leaves are added.", options: ["Q", "P", "S", "R"], answer: 0 },
  { category: "Verbal Ability", topic: "Para Jumbles", question: "Arrange to form paragraph: P: He became famous. Q: He worked hard. R: He started from scratch. S: He earned a lot.", options: ["RQPS", "QRPS", "PQRS", "RPSQ"], answer: 0 },
  { category: "Verbal Ability", topic: "Para Jumbles", question: "Which comes LAST? P: The fire was extinguished. Q: Fire engines arrived. R: The building caught fire. S: People evacuated.", options: ["P", "Q", "R", "S"], answer: 0 },
  { category: "Verbal Ability", topic: "Para Jumbles", question: "Arrange: P: She applied for a job. Q: She got selected. R: She was unemployed. S: She prepared for interview.", options: ["RPSQ", "PRSQ", "RSPQ", "PRQS"], answer: 0 },
  { category: "Verbal Ability", topic: "Para Jumbles", question: "Which sentence connects P and R? P: The match started. R: The crowd cheered loudly. Options: A: Players entered. B: It was raining.", options: ["A", "B", "Both", "Neither"], answer: 0 },
  { category: "Verbal Ability", topic: "Para Jumbles", question: "Arrange: P: Result was announced. Q: Students took exam. R: Students celebrated. S: Students prepared.", options: ["SQPR", "SPQR", "PQRS", "SQRP"], answer: 0 },
  { category: "Verbal Ability", topic: "Para Jumbles", question: "The CONCLUDING sentence would be: A: Hence, exercise is important. B: Exercise improves health. C: People ignore exercise.", options: ["A", "B", "C", "Cannot determine"], answer: 0 },
  { category: "Verbal Ability", topic: "Para Jumbles", question: "Arrange: P: He recovered. Q: He fell ill. R: He visited doctor. S: He took medicine.", options: ["QRSP", "RQSP", "QRPS", "SRQP"], answer: 0 },
  { category: "Verbal Ability", topic: "Para Jumbles", question: "Which is the OPENING sentence? A: Therefore, we must save water. B: Water scarcity is a global issue. C: Many countries face droughts.", options: ["B", "A", "C", "Cannot determine"], answer: 0 },

  // ════════════════════════════════════════
  // VERBAL ABILITY — CLOZE TEST — 10 questions
  // ════════════════════════════════════════
  { category: "Verbal Ability", topic: "Cloze Test", question: "Education is the _____ to success. (Fill in the blank)", options: ["key", "lock", "door", "path"], answer: 0 },
  { category: "Verbal Ability", topic: "Cloze Test", question: "He was _____ tired to continue walking.", options: ["so", "too", "very", "quite"], answer: 1 },
  { category: "Verbal Ability", topic: "Cloze Test", question: "The students _____ hard for the examination.", options: ["study", "studied", "studying", "studies"], answer: 1 },
  { category: "Verbal Ability", topic: "Cloze Test", question: "She has been working here _____ 5 years.", options: ["since", "for", "from", "during"], answer: 1 },
  { category: "Verbal Ability", topic: "Cloze Test", question: "He _____ the problem easily.", options: ["solve", "solved", "solving", "solves"], answer: 1 },
  { category: "Verbal Ability", topic: "Cloze Test", question: "The team worked _____ to meet the deadline.", options: ["tirelessly", "tireless", "tire", "tiredly"], answer: 0 },
  { category: "Verbal Ability", topic: "Cloze Test", question: "It is important to _____ good habits from childhood.", options: ["develop", "developed", "developing", "develops"], answer: 0 },
  { category: "Verbal Ability", topic: "Cloze Test", question: "Despite her illness, she _____ all her tasks.", options: ["completed", "complete", "completing", "completes"], answer: 0 },
  { category: "Verbal Ability", topic: "Cloze Test", question: "The new manager _____ a positive change in the office.", options: ["brought", "bring", "brings", "bringing"], answer: 0 },
  { category: "Verbal Ability", topic: "Cloze Test", question: "Technology has _____ the way we communicate.", options: ["transformed", "transform", "transforming", "transforms"], answer: 0 },

  // ════════════════════════════════════════
  // VERBAL ABILITY — SPOTTING ERRORS — 10 questions
  // ════════════════════════════════════════
  { category: "Verbal Ability", topic: "Spotting Errors", question: "Spot the error: 'He (A) told me (B) that he is (C) feeling better (D).'", options: ["A", "B", "C", "D"], answer: 2 },
  { category: "Verbal Ability", topic: "Spotting Errors", question: "Spot error: 'She (A) has been (B) learning French (C) since two years (D).'", options: ["A", "B", "C", "D"], answer: 3 },
  { category: "Verbal Ability", topic: "Spotting Errors", question: "Spot error: 'The (A) informations (B) you gave (C) was helpful (D).'", options: ["A", "B", "C", "D"], answer: 1 },
  { category: "Verbal Ability", topic: "Spotting Errors", question: "Spot error: 'Neither (A) of the two (B) boys have (C) done the work (D).'", options: ["A", "B", "C", "D"], answer: 2 },
  { category: "Verbal Ability", topic: "Spotting Errors", question: "Spot error: 'He is (A) one of the (B) best student (C) in the class (D).'", options: ["A", "B", "C", "D"], answer: 2 },
  { category: "Verbal Ability", topic: "Spotting Errors", question: "Spot error: 'I (A) have seen (B) him yesterday (C) at the market (D).'", options: ["A", "B", "C", "D"], answer: 1 },
  { category: "Verbal Ability", topic: "Spotting Errors", question: "Spot error: 'The (A) cattle is (B) grazing (C) in the field (D).'", options: ["A", "B", "C", "D"], answer: 1 },
  { category: "Verbal Ability", topic: "Spotting Errors", question: "Spot error: 'He (A) is working (B) in this company (C) since 2010 (D).'", options: ["A", "B", "C", "D"], answer: 1 },
  { category: "Verbal Ability", topic: "Spotting Errors", question: "Spot error: 'Each (A) of the students (B) were asked (C) to submit their work (D).'", options: ["A", "B", "C", "D"], answer: 2 },
  { category: "Verbal Ability", topic: "Spotting Errors", question: "Spot error: 'She (A) always (B) speaks (C) the truth, isn't it (D)?'", options: ["A", "B", "C", "D"], answer: 3 },

  // ════════════════════════════════════════
  // VERBAL ABILITY — SENTENCE ARRANGEMENT — 10 questions
  // ════════════════════════════════════════
  { category: "Verbal Ability", topic: "Sentence Arrangement", question: "Which is the best opening sentence for a paragraph about deforestation?", options: ["Trees are being cut at an alarming rate.", "We should plant more trees.", "Animals live in forests.", "Deforestation leads to floods."], answer: 0 },
  { category: "Verbal Ability", topic: "Sentence Arrangement", question: "Arrange logically: P: He saw an ad. Q: He applied. R: He was selected. S: He got a job.", options: ["PQRS", "QPRS", "RSPQ", "PRSQ"], answer: 0 },
  { category: "Verbal Ability", topic: "Sentence Arrangement", question: "Which sentence CONCLUDES best? Topic: Benefits of reading. A: Therefore, everyone should read daily. B: Books are available in libraries. C: Reading improves vocabulary.", options: ["A", "B", "C", "Cannot say"], answer: 0 },
  { category: "Verbal Ability", topic: "Sentence Arrangement", question: "Arrange: P: She cooked dinner. Q: She went to market. R: She came home. S: She bought vegetables.", options: ["QSRP", "PQRS", "RSPQ", "SQRP"], answer: 0 },
  { category: "Verbal Ability", topic: "Sentence Arrangement", question: "Which comes after 'The alarm rang at 6 AM.'?", options: ["He slept early.", "He woke up.", "He had breakfast.", "He went to office."], answer: 1 },
  { category: "Verbal Ability", topic: "Sentence Arrangement", question: "Arrange: P: It started raining. Q: He opened his umbrella. R: He was walking. S: He got wet.", options: ["RPQS", "PQRS", "RPSQ", "SQRP"], answer: 0 },
  { category: "Verbal Ability", topic: "Sentence Arrangement", question: "Identify the sentence that does NOT fit: Topic: Online education. A: Internet connectivity is needed. B: It allows flexibility. C: Farmers use tractors. D: Students can learn from home.", options: ["A", "B", "C", "D"], answer: 2 },
  { category: "Verbal Ability", topic: "Sentence Arrangement", question: "Arrange: P: The thief was caught. Q: Police was informed. R: Theft occurred. S: Investigation began.", options: ["RQSP", "PQRS", "SQRP", "QPRS"], answer: 0 },
  { category: "Verbal Ability", topic: "Sentence Arrangement", question: "Best concluding sentence for paragraph about pollution?", options: ["We must act collectively to reduce pollution.", "Cars emit carbon dioxide.", "Factories are increasing.", "Air quality is measured daily."], answer: 0 },
  { category: "Verbal Ability", topic: "Sentence Arrangement", question: "Arrange: P: The game ended. Q: Teams shook hands. R: Score was tied. S: Extra time was played.", options: ["RSQP", "PRQS", "RSPQ", "QRSP"], answer: 0 },

  // ════════════════════════════════════════
  // VERBAL ABILITY — FILL IN THE BLANKS — 10 questions
  // ════════════════════════════════════════
  { category: "Verbal Ability", topic: "Fill in the Blanks", question: "The train arrived _____ time.", options: ["on", "in", "at", "by"], answer: 0 },
  { category: "Verbal Ability", topic: "Fill in the Blanks", question: "She is good _____ mathematics.", options: ["in", "at", "on", "for"], answer: 1 },
  { category: "Verbal Ability", topic: "Fill in the Blanks", question: "He was absent _____ Monday.", options: ["at", "in", "on", "since"], answer: 2 },
  { category: "Verbal Ability", topic: "Fill in the Blanks", question: "I am looking forward _____ meeting you.", options: ["to", "for", "at", "of"], answer: 0 },
  { category: "Verbal Ability", topic: "Fill in the Blanks", question: "She _____ the exam yesterday.", options: ["pass", "passed", "passing", "passes"], answer: 1 },
  { category: "Verbal Ability", topic: "Fill in the Blanks", question: "Neither of them _____ responsible.", options: ["are", "were", "is", "have been"], answer: 2 },
  { category: "Verbal Ability", topic: "Fill in the Blanks", question: "The jury _____ unable to reach a verdict.", options: ["was", "were", "are", "is being"], answer: 0 },
  { category: "Verbal Ability", topic: "Fill in the Blanks", question: "I would rather _____ than lie.", options: ["die", "dying", "to die", "died"], answer: 0 },
  { category: "Verbal Ability", topic: "Fill in the Blanks", question: "He speaks English as well as _____ French.", options: ["speak", "speaks", "speaking", "spoken"], answer: 0 },
  { category: "Verbal Ability", topic: "Fill in the Blanks", question: "The price of vegetables _____ increased this month.", options: ["has", "have", "had", "having"], answer: 0 },
];
// ✅ seed() connects FIRST then deletes then inserts
async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI!);
    console.log("✅ Connected to MongoDB");

    await AptitudeQuestion.deleteMany({});
    console.log("🗑️ Cleared all existing questions");

    await AptitudeQuestion.insertMany(questions);
    console.log(`✅ Seeded ${questions.length} questions!`);

    // Verify per topic
    const topics = await AptitudeQuestion.aggregate([
      { $group: { _id: "$topic", count: { $sum: 1 } } },
      { $sort: { _id: 1 } }
    ]);
    console.log("📋 Questions per topic:");
    topics.forEach(t => console.log(`  ${t._id}: ${t.count}`));

    await mongoose.disconnect();
    console.log("🔌 Disconnected");

  } catch (error) {
    console.error("❌ Seeding failed:", error);
    await mongoose.disconnect();
    process.exit(1);
  }
}

seed();