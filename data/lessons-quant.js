/**
 * AptiQuest – Quantitative Aptitude Lessons (All 20 Topics)
 */
window.AptiQuestLessonsQuant = [
  {
    id: 'number-system',
    title: 'Number System',
    category: 'Quantitative Aptitude',
    intro: 'Number System is the foundation of all quantitative aptitude. It teaches how numbers behave—integers, factors, remainders, divisibility, and unit digits.',
    concept: 'Every number can be classified into Natural numbers (1, 2, 3...), Whole numbers (0, 1, 2...), Integers (..., -2, -1, 0, 1, 2...), Rational numbers (fractions like 3/4), and Irrational numbers (like √2). Prime numbers have exactly two factors: 1 and themselves (e.g., 2, 3, 5, 7, 11). Notice that 1 is neither prime nor composite, and 2 is the only even prime number.',
    rules: [
      'Divisibility by 3 or 9: Sum of digits must be divisible by 3 or 9.',
      'Divisibility by 4: Last 2 digits must be divisible by 4; by 8: last 3 digits.',
      'Divisibility by 11: Difference between sum of odd-position digits and even-position digits is 0 or a multiple of 11.',
      'Remainder Theorem: Remainder of (a × b) / d equals remainder of [(a mod d) × (b mod d)] / d.'
    ],
    formulas: [
      'Dividend = (Divisor × Quotient) + Remainder',
      'Sum of first n natural numbers = n(n + 1) / 2',
      'Unit digit of a^n repeats every 4 powers (cyclicity of 4 for 2, 3, 7, 8).'
    ],
    shortcuts: [
      'To find the unit digit of 7^253: divide 253 by 4 → remainder 1 → unit digit equals 7^1 = 7.',
      'Trailing zeros in n! = ⌊n/5⌋ + ⌊n/25⌋ + ⌊n/125⌋ + ...'
    ],
    examples: [
      { problem: 'Find the unit digit of 23^42.', solution: 'Unit digit depends only on 3^42. Divide 42 by 4 → remainder is 2. So 3^2 = 9. Answer: 9.' },
      { problem: 'How many trailing zeros are in 50!?', solution: '⌊50/5⌋ + ⌊50/25⌋ = 10 + 2 = 12 trailing zeros.' }
    ],
    mistakes: [
      'Assuming 1 is a prime number (it only has 1 factor, so it is NOT prime).',
      'When remainder of power ÷ 4 is 0, using power 0 instead of power 4.'
    ],
    practice: {
      beginner: { q: 'Which of the following numbers is divisible by 9?', options: ['4,518', '4,512', '3,214', '7,125'], ans: 0, exp: '4 + 5 + 1 + 8 = 18, which is divisible by 9.' },
      intermediate: { q: 'What is the unit digit of 17^19?', options: ['1', '3', '7', '9'], ans: 1, exp: '19 mod 4 = 3. 7^3 = 343, so unit digit is 3.' },
      advanced: { q: 'How many trailing zeros does 100! have?', options: ['20', '24', '25', '22'], ans: 1, exp: '⌊100/5⌋ + ⌊100/25⌋ = 20 + 4 = 24.' }
    }
  },
  {
    id: 'simplification',
    title: 'Simplification',
    category: 'Quantitative Aptitude',
    intro: 'Simplification tests your speed and accuracy with arithmetic operations, fractions, decimals, squares, cubes, and order of operations.',
    concept: 'To evaluate any mathematical expression correctly, everyone must follow the same priority order called BODMAS (Brackets, Orders/Powers, Division, Multiplication, Addition, Subtraction). Division and Multiplication have equal priority and are solved left to right; same for Addition and Subtraction.',
    rules: [
      'Solve inner brackets () first, then curly {}, then square [].',
      'Within the same priority level (÷ and ×, or + and −), work strictly left to right.',
      'Algebraic identities: (a + b)² = a² + 2ab + b² and a² − b² = (a − b)(a + b).'
    ],
    formulas: [
      'a² − b² = (a + b)(a − b)',
      '(a + b)² + (a − b)² = 2(a² + b²)',
      'a³ + b³ = (a + b)(a² − ab + b²)'
    ],
    shortcuts: [
      'Square any number ending in 5: e.g. 65² → 6 × 7 = 42, append 25 → 4225.',
      'For approximate values in options far apart, round decimals to nearest whole numbers first.'
    ],
    examples: [
      { problem: 'Simplify: 48 ÷ 6 × 2 + 5 − 3', solution: 'Left to right for ÷ and ×: (48 ÷ 6) × 2 + 5 − 3 = 8 × 2 + 5 − 3 = 16 + 5 − 3 = 18.' },
      { problem: 'Evaluate: (98² − 2²) / 96', solution: 'Use a² − b² = (98 − 2)(98 + 2) / 96 = (96 × 100) / 96 = 100.' }
    ],
    mistakes: [
      'Doing Multiplication before Division when Division appears first on the left.',
      'Squaring (a + b) as a² + b² and forgetting the 2ab term.'
    ],
    practice: {
      beginner: { q: 'Evaluate: 36 ÷ 4 × 3 + 2', options: ['5', '29', '27', '11'], ans: 1, exp: '36 ÷ 4 = 9; 9 × 3 = 27; 27 + 2 = 29.' },
      intermediate: { q: 'Find the value of (75² − 25²) / 50.', options: ['50', '100', '125', '25'], ans: 1, exp: '(75 − 25)(75 + 25) / 50 = (50 × 100)/50 = 100.' },
      advanced: { q: 'Simplify: 12.5% of 640 + 25% of 320 − 15²', options: ['-65', '-55', '65', '45'], ans: 0, exp: '(1/8)×640 + (1/4)×320 − 225 = 80 + 80 − 225 = -65.' }
    }
  },
  {
    id: 'hcf-and-lcm',
    title: 'HCF and LCM',
    category: 'Quantitative Aptitude',
    intro: 'HCF (Highest Common Factor) and LCM (Least Common Multiple) appear in bell-ringing, circular track, and tiling problems.',
    concept: 'A factor divides a number completely (factors of 12 are 1, 2, 3, 4, 6, 12). HCF of two numbers is the largest factor shared by both. A multiple is obtained by multiplying a number (multiples of 4 are 4, 8, 12, 16...). LCM is the smallest positive number divisible by both.',
    rules: [
      'HCF of given numbers is never greater than the smallest number.',
      'LCM of given numbers is never smaller than the largest number.',
      'HCF always divides LCM completely.'
    ],
    formulas: [
      'For two numbers a and b: HCF(a, b) × LCM(a, b) = a × b',
      'HCF of fractions = HCF(Numerators) / LCM(Denominators)',
      'LCM of fractions = LCM(Numerators) / HCF(Denominators)'
    ],
    shortcuts: [
      'To find HCF quickly, take the difference between the two closest numbers—HCF must divide that difference.',
      'For simultaneous bell/traffic light problems, always take the LCM of the intervals.'
    ],
    examples: [
      { problem: 'Two numbers have HCF = 6 and LCM = 72. If one number is 18, find the other.', solution: 'Other number = (6 × 72) / 18 = 24.' },
      { problem: 'Three bells toll at intervals of 12, 15, and 18 seconds. After how many seconds do they toll together?', solution: 'LCM(12, 15, 18) = 180 seconds (3 minutes).' }
    ],
    mistakes: [
      'Applying HCF × LCM = Product to THREE numbers (it holds ONLY for two numbers!).',
      'Swapping numerator and denominator rules when finding HCF/LCM of fractions.'
    ],
    practice: {
      beginner: { q: 'Find the HCF of 24 and 36.', options: ['6', '12', '18', '72'], ans: 1, exp: '12 is the largest number dividing both 24 and 36.' },
      intermediate: { q: 'HCF of two numbers is 8 and LCM is 96. If one number is 24, find the other.', options: ['32', '28', '36', '48'], ans: 0, exp: '(8 × 96) / 24 = 32.' },
      advanced: { q: 'Find the LCM of 2/3, 4/9, and 8/15.', options: ['8/3', '16/3', '8/45', '4/3'], ans: 0, exp: 'LCM(2,4,8)/HCF(3,9,15) = 8/3.' }
    }
  },
  {
    id: 'percentages',
    title: 'Percentages',
    category: 'Quantitative Aptitude',
    intro: 'Percentages are the single most important topic in placement aptitude, powering Profit & Loss, Interest, and Data Interpretation.',
    concept: '"Per cent" literally means "out of 100". Saying 25% is the same as the fraction 25/100 = 1/4, or decimal 0.25. Thinking in fractions makes percentage calculations 5x faster.',
    rules: [
      'To convert a fraction to %, multiply by 100.',
      'To convert a % to fraction, divide by 100.',
      'Base value ("of" / "from") always sits in the denominator.'
    ],
    formulas: [
      'Percentage = (Part / Whole) × 100',
      'Successive Change = a + b + (ab / 100)%',
      'If A is x% more than B, then B is [x / (100 + x)] × 100% less than A.'
    ],
    shortcuts: [
      'Memorize fraction table: 1/2=50%, 1/3=33.33%, 1/4=25%, 1/5=20%, 1/6=16.67%, 1/8=12.5%, 1/9=11.11%.',
      'x% of y is always equal to y% of x (e.g., 16% of 25 = 25% of 16 = 4).'
    ],
    examples: [
      { problem: 'What is 12.5% of 480?', solution: '12.5% = 1/8. So (1/8) × 480 = 60.' },
      { problem: 'A price increases by 20% and then decreases by 20%. Find net change.', solution: '20 − 20 − (20×20)/100 = −4% (4% decrease).' }
    ],
    mistakes: [
      'Thinking +20% followed by −20% brings you back to the original value (it drops by 4%).',
      'Using the new value instead of the original value as the denominator.'
    ],
    practice: {
      beginner: { q: 'What is 25% of 240?', options: ['48', '60', '72', '80'], ans: 1, exp: '25% = 1/4, and 240 / 4 = 60.' },
      intermediate: { q: 'If A\'s salary is 25% more than B\'s, by what % is B\'s salary less than A\'s?', options: ['25%', '20%', '16.67%', '30%'], ans: 1, exp: '[25 / (100 + 25)] × 100 = 20%.' },
      advanced: { q: 'A number is increased by 30% and then decreased by 10%. What is the net % change?', options: ['+20%', '+17%', '+23%', '+15%'], ans: 1, exp: '30 − 10 + (30 × -10)/100 = 20 − 3 = +17%.' }
    }
  },
  {
    id: 'profit-and-loss',
    title: 'Profit and Loss',
    category: 'Quantitative Aptitude',
    intro: 'Profit and Loss applies percentage logic to buying, marking up, discounting, and selling goods.',
    concept: 'Cost Price (CP) is what the shopkeeper pays. Selling Price (SP) is what the customer pays. Marked Price (MP) is the price printed on the label. If SP > CP, there is Profit; if CP > SP, there is Loss.',
    rules: [
      'Profit % and Loss % are always measured on Cost Price (CP).',
      'Discount % is always measured on Marked Price (MP).',
      'If two items are sold at the SAME SP, one at +x% profit and one at −x% loss, overall there is always a loss of (x²/100)%.'
    ],
    formulas: [
      'Profit % = [(SP − CP) / CP] × 100',
      'SP = CP × (100 + Profit%) / 100',
      'CP / MP = (100 − Discount%) / (100 + Profit%)'
    ],
    shortcuts: [
      'If CP of 10 articles = SP of 8 articles, Profit = (10 − 8)/8 × 100 = 25%.',
      'Use fractions: 20% profit means CP:SP = 5:6.'
    ],
    examples: [
      { problem: 'An item bought for ₹500 is sold for ₹625. Find profit %.', solution: 'Profit = 125. Profit % = (125 / 500) × 100 = 25%.' },
      { problem: 'CP of 12 pens equals SP of 10 pens. Find gain %.', solution: 'Gain % = [(12 − 10) / 10] × 100 = 20%.' }
    ],
    mistakes: [
      'Calculating profit % on SP instead of CP.',
      'Adding profit % and discount % directly without multiplying ratios.'
    ],
    practice: {
      beginner: { q: 'A book bought for ₹400 is sold for ₹460. Find the profit %.', options: ['12%', '15%', '20%', '10%'], ans: 1, exp: '(60 / 400) × 100 = 15%.' },
      intermediate: { q: 'By selling a watch for ₹1,080, a trader loses 10%. What was its Cost Price?', options: ['₹1,188', '₹1,200', '₹1,150', '₹1,250'], ans: 1, exp: 'CP = 1080 × 100 / 90 = ₹1,200.' },
      advanced: { q: 'A dealer offers 20% discount and still makes 20% profit. If CP is ₹800, find Marked Price.', options: ['₹1,100', '₹1,200', '₹1,000', '₹1,280'], ans: 1, exp: 'CP/MP = (100−20)/(100+20) = 80/120 = 2/3. MP = 800 × 3/2 = ₹1,200.' }
    }
  },
  {
    id: 'simple-interest',
    title: 'Simple Interest',
    category: 'Quantitative Aptitude',
    intro: 'Simple Interest calculates interest strictly on the original borrowed or invested sum every year.',
    concept: 'When you deposit Principal P in a bank at Simple Interest rate R% per year for T years, you earn the exact same amount of interest each year because the base Principal never changes.',
    rules: [
      'Annual interest remains constant across every year.',
      'Time T must always be in years (divide months by 12, days by 365).',
      'Amount = Principal + Simple Interest.'
    ],
    formulas: [
      'SI = (P × R × T) / 100',
      'Amount A = P × [1 + (R × T) / 100]',
      'N times rule: R × T = 100 × (n − 1)'
    ],
    shortcuts: [
      'Think of total SI as simply (R × T)% of Principal P.',
      'To double money (n=2), R × T = 100; so at 8%, it takes 100/8 = 12.5 years.'
    ],
    examples: [
      { problem: 'Find SI on ₹4,000 at 7% p.a. for 3 years.', solution: 'SI = (4000 × 7 × 3)/100 = ₹840.' },
      { problem: 'In how many years will ₹1,000 double at 12.5% SI?', solution: 'T = 100 / 12.5 = 8 years.' }
    ],
    mistakes: [
      'Forgetting to convert months (e.g. 6 months = 0.5 years) before plugging into T.',
      'Confusing Amount (P + SI) with Interest (SI).'
    ],
    practice: {
      beginner: { q: 'Find the Simple Interest on ₹2,500 at 6% p.a. for 4 years.', options: ['₹500', '₹600', '₹650', '₹700'], ans: 1, exp: '(2500 × 6 × 4)/100 = ₹600.' },
      intermediate: { q: 'At what rate % p.a. will a sum triple itself in 16 years at Simple Interest?', options: ['12%', '12.5%', '15%', '10%'], ans: 1, exp: 'R = 100(3 − 1)/16 = 200/16 = 12.5%.' },
      advanced: { q: 'A sum amounts to ₹5,600 in 2 years and ₹6,200 in 4 years at SI. Find the Principal.', options: ['₹5,000', '₹4,800', '₹5,200', '₹4,600'], ans: 0, exp: '2 years SI = 6200 − 5600 = ₹600. So P = 5600 − 600 = ₹5,000.' }
    }
  },
  {
    id: 'compound-interest',
    title: 'Compound Interest',
    category: 'Quantitative Aptitude',
    intro: 'Compound Interest is "interest on interest" and grows exponentially over time.',
    concept: 'Unlike Simple Interest, at the end of each compounding period the interest earned is added to the Principal, so the next period earns interest on the new, larger balance.',
    rules: [
      'For 1 year (compounded annually), CI equals SI.',
      'From year 2 onward, CI is always greater than SI for the same positive rate.',
      'Half-yearly compounding halves the annual rate and doubles the number of periods.'
    ],
    formulas: [
      'A = P(1 + R/100)^T',
      'CI = A − P',
      '2-Year Difference: CI − SI = P(R/100)²'
    ],
    shortcuts: [
      'Effective 2-year CI % = 2R + R²/100 (e.g. for 10%, effective = 21%).',
      'Tree method: First year interest = SI₁; second year = SI₁ + (R% of SI₁).'
    ],
    examples: [
      { problem: 'Find CI on ₹5,000 at 10% p.a. for 2 years.', solution: 'Effective 2-year rate = 21%. CI = 21% of 5000 = ₹1,050.' },
      { problem: 'If CI − SI for 2 years at 5% is ₹15, find P.', solution: '15 = P × (5/100)² = P / 400 → P = ₹6,000.' }
    ],
    mistakes: [
      'Calculating (1 + R/100)^T and forgetting to subtract P when asked for CI instead of Amount.',
      'Using annual R directly when compounding is half-yearly.'
    ],
    practice: {
      beginner: { q: 'Find the Compound Interest on ₹2,000 at 10% p.a. for 2 years.', options: ['₹400', '₹420', '₹440', '₹410'], ans: 1, exp: 'Effective rate = 21%. 21% of 2000 = ₹420.' },
      intermediate: { q: 'The difference between CI and SI on a sum for 2 years at 10% p.a. is ₹45. Find the sum.', options: ['₹4,500', '₹4,000', '₹5,000', '₹3,500'], ans: 0, exp: 'P = 45 / (0.1)² = 45 / 0.01 = ₹4,500.' },
      advanced: { q: 'A sum doubles in 4 years at CI. In how many years will it become 8 times?', options: ['12', '16', '8', '24'], ans: 0, exp: '2^1 in 4 yrs → 2^3 (8 times) in 4 × 3 = 12 years.' }
    }
  },
  {
    id: 'ratio-and-proportion',
    title: 'Ratio and Proportion',
    category: 'Quantitative Aptitude',
    intro: 'Ratios compare two or more quantities of the same unit, forming the backbone of partnership and age problems.',
    concept: 'A ratio a:b simply tells us how many parts of A exist for every b parts of B. Multiplying or dividing both parts by the same non-zero number keeps the ratio unchanged. A proportion states that two ratios are equal: a:b = c:d.',
    rules: [
      'Ratios have no units and only compare quantities in identical units.',
      'To combine A:B and B:C, make the common term B equal using LCM.',
      'In partnership, Profit ratio = (Investment × Time) ratio.'
    ],
    formulas: [
      'If a:b = c:d, then a × d = b × c',
      'Mean proportional of a and b = √(ab)',
      'Third proportional to a and b = b² / a'
    ],
    shortcuts: [
      'Combine A:B = 2:3 and B:C = 4:5 via N-method: (2×4):(3×4):(3×5) = 8:12:15.'
    ],
    examples: [
      { problem: 'Divide ₹1,500 in the ratio 2:3.', solution: 'Total parts = 5. 1 part = 300. Shares are ₹600 and ₹900.' },
      { problem: 'Find mean proportional between 4 and 25.', solution: '√(4 × 25) = √100 = 10.' }
    ],
    mistakes: [
      'Adding different units directly (e.g., comparing 500g to 2kg without converting to 500g : 2000g = 1:4).'
    ],
    practice: {
      beginner: { q: 'If A:B = 3:4 and B:C = 4:7, find A:C.', options: ['3:7', '4:7', '3:4', '12:28'], ans: 0, exp: 'B is already 4 in both, so A:B:C = 3:4:7 → A:C = 3:7.' },
      intermediate: { q: 'If A:B = 2:3 and B:C = 4:5, find A:B:C.', options: ['8:12:15', '6:12:15', '8:10:15', '4:6:5'], ans: 0, exp: 'Multiply first by 4 and second by 3 → 8:12:15.' },
      advanced: { q: 'A invests ₹4,000 for 6 months and B invests ₹6,000 for 4 months. Find their profit ratio.', options: ['1:1', '2:3', '3:2', '4:3'], ans: 0, exp: '(4000×6) : (6000×4) = 24000 : 24000 = 1:1.' }
    }
  },
  {
    id: 'averages',
    title: 'Averages',
    category: 'Quantitative Aptitude',
    intro: 'Average represents the central value of a dataset by balancing all values equally.',
    concept: 'Imagine five friends pooling all their chocolates into one bowl and dividing them equally—the number each person receives is the Average.',
    rules: [
      'Average of consecutive numbers (or any Arithmetic Progression) equals the middle term (or (First + Last)/2).',
      'If every number increases by k, the average also increases by k.',
      'If every number is multiplied by k, the average is multiplied by k.'
    ],
    formulas: [
      'Average = Total Sum / Number of Items',
      'Sum = Average × Count',
      'Weighted Average = (n₁A₁ + n₂A₂) / (n₁ + n₂)'
    ],
    shortcuts: [
      'Deviation trick: assume a base average and sum only the positive/negative differences from it.'
    ],
    examples: [
      { problem: 'Find the average of 11, 13, 15, 17, 19.', solution: 'They are evenly spaced, so average = middle term = 15.' },
      { problem: 'Average of 4 numbers is 20. When a 5th number is added, average becomes 22. Find the 5th number.', solution: 'Old sum = 80; New sum = 5 × 22 = 110. 5th number = 110 − 80 = 30.' }
    ],
    mistakes: [
      'Averaging two group averages directly without weighting by group sizes.'
    ],
    practice: {
      beginner: { q: 'What is the average of 10, 20, 30, 40, 50?', options: ['25', '30', '35', '28'], ans: 1, exp: 'Middle term of evenly spaced sequence is 30.' },
      intermediate: { q: 'Average age of 5 students is 18. If teacher joins, average becomes 21. Find teacher\'s age.', options: ['36', '34', '39', '32'], ans: 0, exp: '6×21 − 5×18 = 126 − 90 = 36.' },
      advanced: { q: 'A batsman scores 85 in his 17th innings and increases his average by 3. Find his new average.', options: ['34', '37', '35', '40'], ans: 1, exp: 'Old avg + 17×3 = 85 → Old avg = 34 → New avg = 37.' }
    }
  },
  {
    id: 'problems-on-ages',
    title: 'Problems on Ages',
    category: 'Quantitative Aptitude',
    intro: 'Age problems turn word statements about past, present, and future ages into simple linear equations or ratios.',
    concept: 'Everyone ages by the exact same number of years! That means the age difference between two people NEVER changes over time, whether 10 years ago or 20 years from now.',
    rules: [
      'Age difference between two people stays constant forever.',
      '"x years ago" means subtract x from present age.',
      '"x years hence" means add x to present age.'
    ],
    formulas: [
      'If ratio now is a:b, represent ages as ax and bx.',
      'After t years: (ax + t) / (bx + t) = c / d.'
    ],
    shortcuts: [
      'Make the ratio difference equal in both past and future ratios so 1 ratio unit maps directly to the year gap.'
    ],
    examples: [
      { problem: 'Present age ratio of A and B is 3:5. Sum of their ages is 40. Find A\'s age.', solution: '3x + 5x = 40 → x = 5. A = 15 years.' },
      { problem: 'Father is 3 times as old as son. After 10 years he will be twice as old. Find son\'s age.', solution: '3x + 10 = 2(x + 10) → x = 10 years.' }
    ],
    mistakes: [
      'Adding the time shift to only one person instead of both.'
    ],
    practice: {
      beginner: { q: 'Sum of ages of A and B is 36. A is 6 years older than B. Find B\'s age.', options: ['12', '15', '18', '21'], ans: 1, exp: 'B + (B + 6) = 36 → 2B = 30 → B = 15.' },
      intermediate: { q: 'Ratio of P and Q is 4:5. After 6 years, ratio becomes 5:6. Find P\'s present age.', options: ['24', '30', '20', '18'], ans: 0, exp: '1 unit = 6 years → P = 4 × 6 = 24.' },
      advanced: { q: '5 years ago, A was 3 times as old as B. 5 years from now, A will be twice as old as B. Find A\'s present age.', options: ['35', '30', '40', '25'], ans: 0, exp: 'Let B 5 yrs ago = x, A = 3x. In 10 yrs from then: 3x+10 = 2(x+10) → x = 10. A now = 30+5 = 35.' }
    }
  },
  {
    id: 'time-and-work',
    title: 'Time and Work',
    category: 'Quantitative Aptitude',
    intro: 'Time and Work measures how fast individuals or teams complete tasks based on daily efficiency.',
    concept: 'If a person finishes a job in 10 days, they finish 1/10 of the job per day. Instead of fractions, assume total work = LCM of days so daily work becomes clean whole numbers!',
    rules: [
      'Efficiency is inversely proportional to time taken (faster worker takes fewer days).',
      'Total Work = Efficiency × Time.',
      'Wages are always shared in the ratio of actual work done (or efficiency if working equal days).'
    ],
    formulas: [
      'Two workers together: (A × B) / (A + B)',
      '(M₁ × D₁ × H₁) / W₁ = (M₂ × D₂ × H₂) / W₂'
    ],
    shortcuts: [
      'LCM Unit Method: Avoid fractions completely by picking Total Work = LCM of given days.'
    ],
    examples: [
      { problem: 'A finishes a task in 10 days, B in 15 days. How long together?', solution: 'LCM(10,15)=30 units. A=3/day, B=2/day. Together = 30 / 5 = 6 days.' }
    ],
    mistakes: [
      'Adding days directly (10 + 15 = 25 is wrong—working together takes LESS time than either alone).'
    ],
    practice: {
      beginner: { q: 'A does a job in 6 days and B in 12 days. Working together, how many days will they take?', options: ['4 days', '5 days', '9 days', '3 days'], ans: 0, exp: '(6×12)/(6+12) = 72/18 = 4 days.' },
      intermediate: { q: 'A and B together finish work in 8 days. A alone takes 12 days. How long does B alone take?', options: ['20 days', '24 days', '16 days', '18 days'], ans: 1, exp: 'LCM=24. (A+B)=3/day, A=2/day → B=1/day → 24 days.' },
      advanced: { q: '15 men finish a project in 12 days. How many men are needed to finish it in 9 days?', options: ['18', '20', '24', '16'], ans: 1, exp: '15 × 12 = M₂ × 9 → M₂ = 180 / 9 = 20 men.' }
    }
  },
  {
    id: 'pipes-and-cisterns',
    title: 'Pipes and Cisterns',
    category: 'Quantitative Aptitude',
    intro: 'Pipes and Cisterns uses the exact same logic as Time and Work, except outlet pipes do negative work (emptying).',
    concept: 'An inlet pipe adds water (+), while an outlet pipe or leak removes water (−). Using the LCM method for tank capacity turns every problem into simple addition and subtraction of liters per hour.',
    rules: [
      'Inlet pipe rate is positive (+); outlet/leak rate is negative (−).',
      'If net rate is positive, tank fills; if negative, a full tank empties.'
    ],
    formulas: [
      '1 inlet (A) + 1 outlet (B): Net rate = 1/A − 1/B',
      'Time to fill = (A × B) / (B − A) when B > A'
    ],
    shortcuts: [
      'Assume Tank Capacity = LCM of pipe hours and treat rates as Liters/Hour.'
    ],
    examples: [
      { problem: 'Pipe A fills in 12 hr, Pipe B empties in 20 hr. Both open together—how long to fill?', solution: 'LCM = 60L. A = +5 L/h, B = −3 L/h. Net = +2 L/h → 60/2 = 30 hours.' }
    ],
    mistakes: [
      'Adding the outlet rate instead of subtracting it.'
    ],
    practice: {
      beginner: { q: 'Pipe A fills a tank in 4 hrs, Pipe B fills in 12 hrs. Together they fill it in:', options: ['3 hrs', '6 hrs', '8 hrs', '2 hrs'], ans: 0, exp: '(4×12)/(4+12) = 48/16 = 3 hrs.' },
      intermediate: { q: 'Pipe A fills in 6 hrs, leak empties in 12 hrs. With both open, tank fills in:', options: ['10 hrs', '12 hrs', '18 hrs', '8 hrs'], ans: 1, exp: '1/6 − 1/12 = 1/12 → 12 hrs.' },
      advanced: { q: 'A pipe fills a tank in 8 hrs. Due to a leak, it takes 10 hrs. How long will the leak take to empty a full tank?', options: ['30 hrs', '40 hrs', '36 hrs', '45 hrs'], ans: 1, exp: 'Leak rate = 1/8 − 1/10 = 1/40 → 40 hrs.' }
    }
  },
  {
    id: 'time-speed-distance',
    title: 'Time, Speed and Distance',
    category: 'Quantitative Aptitude',
    intro: 'Motion problems test unit conversion, relative speed, and proportional reasoning between speed, time, and distance.',
    concept: 'Speed simply tells how much distance you cover in 1 unit of time. If distance is constant, doubling your speed cuts your travel time in half.',
    rules: [
      'Always ensure Speed, Distance, and Time share matching units (km/h with km & hours; m/s with meters & seconds).',
      'When Distance is fixed, Speed is inversely proportional to Time.'
    ],
    formulas: [
      'Distance = Speed × Time',
      'km/h to m/s: multiply by 5/18',
      'Average Speed (equal distances) = 2S₁S₂ / (S₁ + S₂)'
    ],
    shortcuts: [
      'If speed becomes a/b of usual speed, time becomes b/a of usual time.'
    ],
    examples: [
      { problem: 'Convert 54 km/h to m/s.', solution: '54 × (5/18) = 15 m/s.' },
      { problem: 'Walking at 3/4 of usual speed, a student is 15 min late. Find usual time.', solution: 'Time becomes 4/3 of usual → extra 1/3 = 15 min → Usual time = 45 min.' }
    ],
    mistakes: [
      'Mixing km/h with seconds without converting via 5/18.'
    ],
    practice: {
      beginner: { q: 'A car travels 180 km in 3 hours. What is its speed in m/s?', options: ['16.67 m/s', '15 m/s', '20 m/s', '60 m/s'], ans: 0, exp: '60 km/h × 5/18 = 50/3 ≈ 16.67 m/s.' },
      intermediate: { q: 'A man goes at 30 km/h and returns the same distance at 20 km/h. Average speed?', options: ['25 km/h', '24 km/h', '26 km/h', '22 km/h'], ans: 1, exp: '(2×30×20)/(30+20) = 1200/50 = 24 km/h.' },
      advanced: { q: 'Walking at 4/5 of usual speed, Ravi arrives 12 minutes late. Find his usual travel time.', options: ['48 min', '60 min', '36 min', '40 min'], ans: 0, exp: '(5/4 − 1)T = 12 → T/4 = 12 → T = 48 min.' }
    }
  },
  {
    id: 'trains',
    title: 'Trains',
    category: 'Quantitative Aptitude',
    intro: 'Train problems are a specialized application of Time, Speed and Distance where the length of the train itself matters.',
    concept: 'A train has finished crossing an object only when its LAST coach clears the object. That is why a train covers its own length when passing a pole, and its own length + platform length when passing a platform.',
    rules: [
      'Pole / standing person / signal post: Distance = Train length (L).',
      'Platform / bridge / tunnel: Distance = Train length + Object length (L + P).',
      'Two trains crossing: Total distance = L₁ + L₂.'
    ],
    formulas: [
      'Opposite direction relative speed = S₁ + S₂',
      'Same direction relative speed = |S₁ − S₂|'
    ],
    shortcuts: [
      'Convert train speeds into m/s immediately since train lengths and crossing times are in meters and seconds.'
    ],
    examples: [
      { problem: 'A 200m train running at 72 km/h crosses a 300m platform in how many seconds?', solution: '72 km/h = 20 m/s. Distance = 200 + 300 = 500m. Time = 500 / 20 = 25s.' }
    ],
    mistakes: [
      'Forgetting to add the length of the platform or second train.'
    ],
    practice: {
      beginner: { q: 'A 150m train runs at 15 m/s. How long does it take to pass a pole?', options: ['10 s', '15 s', '20 s', '12 s'], ans: 0, exp: '150 / 15 = 10 seconds.' },
      intermediate: { q: 'A 180m train at 54 km/h crosses a bridge in 20 seconds. Find bridge length.', options: ['100 m', '120 m', '150 m', '90 m'], ans: 1, exp: '54 km/h = 15 m/s. Total dist = 15×20 = 300m. Bridge = 300 − 180 = 120m.' },
      advanced: { q: 'Two trains 140m and 160m run in opposite directions at 40 km/h and 50 km/h. Time to cross each other?', options: ['10 s', '12 s', '15 s', '18 s'], ans: 1, exp: 'Rel speed = 90 km/h = 25 m/s. Dist = 300m → 300/25 = 12s.' }
    }
  },
  {
    id: 'boats-and-streams',
    title: 'Boats and Streams',
    category: 'Quantitative Aptitude',
    intro: 'Boats and Streams models motion in flowing water where the river current either helps or resists the boat.',
    concept: 'Going downstream means moving WITH the water flow, so the river pushes you faster (B + S). Going upstream means fighting AGAINST the current, slowing you down (B − S).',
    rules: [
      'Still water speed B must be greater than stream speed S to move upstream.',
      'Downstream speed D is always greater than Upstream speed U.'
    ],
    formulas: [
      'D = B + S   |   U = B − S',
      'B = (D + U) / 2   |   S = (D − U) / 2'
    ],
    shortcuts: [
      'Given downstream and upstream speeds, take their average for boat speed and half their difference for stream speed.'
    ],
    examples: [
      { problem: 'A boat goes 24 km downstream in 2 hr and returns upstream in 3 hr. Find stream speed.', solution: 'D = 12 km/h, U = 8 km/h. S = (12 − 8)/2 = 2 km/h.' }
    ],
    mistakes: [
      'Using (D + U)/2 for total round-trip average speed instead of harmonic mean.'
    ],
    practice: {
      beginner: { q: 'Boat speed in still water is 12 km/h and stream speed is 3 km/h. Downstream speed is:', options: ['9 km/h', '15 km/h', '12 km/h', '18 km/h'], ans: 1, exp: '12 + 3 = 15 km/h.' },
      intermediate: { q: 'A boat travels 20 km/h downstream and 12 km/h upstream. Speed of boat in still water?', options: ['16 km/h', '15 km/h', '4 km/h', '14 km/h'], ans: 0, exp: '(20 + 12)/2 = 16 km/h.' },
      advanced: { q: 'A boat takes twice as long to row upstream as downstream. If stream speed is 3 km/h, find boat speed.', options: ['6 km/h', '9 km/h', '12 km/h', '8 km/h'], ans: 1, exp: 'D = 2U → B + 3 = 2(B − 3) → B = 9 km/h.' }
    }
  },
  {
    id: 'mixtures-and-alligation',
    title: 'Mixtures and Alligation',
    category: 'Quantitative Aptitude',
    intro: 'Alligation is a rapid visual shortcut for finding the exact ratio in which two ingredients must be mixed to reach a target average.',
    concept: 'Suppose you mix cheap rice and expensive rice. The mixture price lies somewhere in between. The closer the target price is to one rice, the higher the proportion of that rice in the mix.',
    rules: [
      'Mean value must always lie strictly between Cheaper and Dearer values.',
      'All three values (Cheaper, Dearer, Mean) must use the same unit (e.g., Cost Price or % concentration).'
    ],
    formulas: [
      'Qty(Cheaper) : Qty(Dearer) = (Dearer − Mean) : (Mean − Cheaper)',
      'Repeated replacement (n times): Milk left = Initial × (1 − Replaced / Total)^n'
    ],
    shortcuts: [
      'Draw the cross-diagram and subtract diagonally—never mix CP and SP in the same diagram!'
    ],
    examples: [
      { problem: 'In what ratio mix ₹30/kg sugar with ₹45/kg sugar to get ₹36/kg mixture?', solution: '(45 − 36) : (36 − 30) = 9 : 6 = 3 : 2.' }
    ],
    mistakes: [
      'Plugging Selling Price into the Mean slot when ingredient prices are Cost Prices.'
    ],
    practice: {
      beginner: { q: 'Mix ₹20/kg tea and ₹30/kg tea to get ₹24/kg mixture. Find the ratio.', options: ['3:2', '2:3', '1:2', '4:3'], ans: 0, exp: '(30−24):(24−20) = 6:4 = 3:2.' },
      intermediate: { q: 'How many liters of water must be added to 20L of milk (₹30/L) to make mixture worth ₹24/L?', options: ['4 L', '5 L', '6 L', '8 L'], ans: 1, exp: 'Water=0, Milk=30, Mean=24. Ratio W:M = 6:24 = 1:4. For 20L milk, water = 5L.' },
      advanced: { q: 'From a 40L milk cask, 4L is drawn and replaced with water twice. How much milk remains?', options: ['32.4 L', '32 L', '34.2 L', '30.6 L'], ans: 0, exp: '40 × (1 − 4/40)² = 40 × 0.81 = 32.4 L.' }
    }
  },
  {
    id: 'permutations-and-combinations',
    title: 'Permutations and Combinations',
    category: 'Quantitative Aptitude',
    intro: 'Permutations and Combinations count the exact number of possible arrangements and selections without listing every case.',
    concept: 'Ask yourself ONE question first: Does ORDER matter? Arranging 1st, 2nd, and 3rd prize winners is a Permutation (order matters). Picking a 3-person cricket committee is a Combination (order does not matter).',
    rules: [
      'Fundamental Counting Principle: "AND" means Multiply (×); "OR" means Add (+).',
      '0! = 1 by definition.',
      'To keep items together ("vowels together"), tie them into 1 super-block and multiply by their internal arrangements.'
    ],
    formulas: [
      'nPr = n! / (n − r)!',
      'nCr = n! / [r!(n − r)!]',
      'Circular permutations of n distinct items = (n − 1)!'
    ],
    shortcuts: [
      'nCr = nC(n−r), so 10C8 = 10C2 = (10×9)/2 = 45.'
    ],
    examples: [
      { problem: 'In how many ways can 4 students sit in 4 chairs?', solution: '4! = 4 × 3 × 2 × 1 = 24.' },
      { problem: 'In how many ways can a committee of 3 be chosen from 6 people?', solution: '6C3 = (6×5×4)/(3×2×1) = 20.' }
    ],
    mistakes: [
      'Using nPr when order does not matter (overcounting by r!).'
    ],
    practice: {
      beginner: { q: 'In how many ways can the letters of "CAT" be arranged?', options: ['3', '6', '9', '12'], ans: 1, exp: '3! = 6 ways.' },
      intermediate: { q: 'How many 3-member teams can be formed from 7 candidates?', options: ['35', '210', '21', '42'], ans: 0, exp: '7C3 = (7×6×5)/(3×2×1) = 35.' },
      advanced: { q: 'In how many ways can letters of "LEADER" be arranged?', options: ['720', '360', '180', '120'], ans: 1, exp: '6 letters with two E\'s → 6!/2! = 720/2 = 360.' }
    }
  },
  {
    id: 'probability',
    title: 'Probability',
    category: 'Quantitative Aptitude',
    intro: 'Probability quantifies how likely an event is to occur, ranging from 0 (impossible) to 1 (certain).',
    concept: 'Probability is simply the fraction of outcomes you want divided by ALL possible equally likely outcomes. For example, a fair die has 6 faces, so rolling an even number (2, 4, or 6) has probability 3/6 = 1/2.',
    rules: [
      '0 ≤ P(E) ≤ 1 always.',
      'Sum of probabilities of all mutually exclusive outcomes = 1.',
      'Independent events: P(A and B) = P(A) × P(B).'
    ],
    formulas: [
      'P(E) = Favorable Outcomes / Total Outcomes',
      'P(At least one) = 1 − P(None)'
    ],
    shortcuts: [
      '2 dice thrown → total outcomes = 36. Memorize sum counts: sum 7 is most frequent (6 ways).'
    ],
    examples: [
      { problem: 'A card is drawn from a 52-card deck. Probability of getting a King?', solution: '4 Kings / 52 cards = 1/13.' }
    ],
    mistakes: [
      'Counting total outcomes for 2 dice as 12 instead of 36.'
    ],
    practice: {
      beginner: { q: 'What is the probability of getting a head when tossing a fair coin?', options: ['1/4', '1/2', '1/3', '1'], ans: 1, exp: '1 favorable out of 2 outcomes = 1/2.' },
      intermediate: { q: 'Two dice are thrown. Probability of getting a sum of 9?', options: ['1/9', '1/12', '1/6', '5/36'], ans: 0, exp: '(3,6),(4,5),(5,4),(6,3) → 4/36 = 1/9.' },
      advanced: { q: 'A bag has 4 red and 6 blue balls. 2 balls are drawn at random. Probability both are red?', options: ['2/15', '4/15', '1/5', '6/45'], ans: 0, exp: '4C2 / 10C2 = 6 / 45 = 2/15.' }
    }
  },
  {
    id: 'data-interpretation',
    title: 'Data Interpretation',
    category: 'Quantitative Aptitude',
    intro: 'Data Interpretation (DI) tests your ability to read tables, bar charts, line graphs, and pie charts accurately under time pressure.',
    concept: 'DI does not introduce new math—it combines Percentages, Ratios, and Averages on real datasets. Always read the chart title, axis units (thousands vs lakhs), and legend before computing.',
    rules: [
      'Full circle in a Pie Chart = 100% = 360° (so 1% = 3.6°).',
      'Compare ratios visually before doing long division.',
      'Approximate only when answer choices are well separated.'
    ],
    formulas: [
      'Central Angle = (Value / Total) × 360°',
      'Growth % = [(Current − Previous) / Previous] × 100'
    ],
    shortcuts: [
      'To convert degrees to %, divide by 3.6 (e.g., 72° = 72/3.6 = 20%).'
    ],
    examples: [
      { problem: 'In a pie chart of ₹36,000 budget, Rent occupies 90°. Find Rent amount.', solution: '(90 / 360) × 36000 = 1/4 × 36000 = ₹9,000.' }
    ],
    mistakes: [
      'Misreading axis scale units (e.g., reading "in hundreds" as single units).'
    ],
    practice: {
      beginner: { q: 'In a pie chart, what percentage corresponds to a 72° sector?', options: ['15%', '20%', '25%', '18%'], ans: 1, exp: '(72 / 360) × 100 = 20%.' },
      intermediate: { q: 'Sales rose from 250 units in Q1 to 325 units in Q2. Find % growth.', options: ['25%', '30%', '20%', '35%'], ans: 1, exp: '(75 / 250) × 100 = 30%.' },
      advanced: { q: 'If total annual expense is ₹72,000 and Education is 15%, what is its central angle and amount?', options: ['54°, ₹10,800', '45°, ₹10,800', '54°, ₹9,600', '60°, ₹12,000'], ans: 0, exp: '15 × 3.6 = 54°; 15% of 72000 = ₹10,800.' }
    }
  },
  {
    id: 'mensuration',
    title: 'Mensuration',
    category: 'Quantitative Aptitude',
    intro: 'Mensuration deals with perimeter, area, surface area, and volume of 2D shapes and 3D solids.',
    concept: 'Perimeter is the boundary length (1D, cm). Area is the surface covered (2D, cm²). Volume is the 3D space inside an object (3D, cm³). When scaling all dimensions by k, Area scales by k² and Volume by k³.',
    rules: [
      'When a 3D solid is melted and recast into another shape, total Volume remains conserved.',
      'Diagonal of a rectangle = √(l² + b²); Diagonal of a square = a√2.'
    ],
    formulas: [
      'Circle: Area = πr², Circumference = 2πr',
      'Cylinder: Vol = πr²h, Curved SA = 2πrh',
      'Cone: Vol = (1/3)πr²h | Sphere: Vol = (4/3)πr³'
    ],
    shortcuts: [
      'If radius increases by x%, Circle Area increases by (2x + x²/100)%.'
    ],
    examples: [
      { problem: 'Find the area of a circle of radius 7 cm (π = 22/7).', solution: '(22/7) × 7 × 7 = 154 cm².' }
    ],
    mistakes: [
      'Using diameter instead of radius in πr².'
    ],
    practice: {
      beginner: { q: 'Find the perimeter of a rectangle of length 12 cm and breadth 8 cm.', options: ['20 cm', '40 cm', '96 cm', '32 cm'], ans: 1, exp: '2(12 + 8) = 40 cm.' },
      intermediate: { q: 'Find the volume of a cylinder with radius 7 cm and height 5 cm (π=22/7).', options: ['770 cm³', '550 cm³', '385 cm³', '154 cm³'], ans: 0, exp: '(22/7) × 49 × 5 = 770 cm³.' },
      advanced: { q: 'If the radius of a circle is increased by 20%, by what % does its area increase?', options: ['40%', '44%', '20%', '48%'], ans: 1, exp: '20 + 20 + (20×20)/100 = 44%.' }
    }
  }
];

