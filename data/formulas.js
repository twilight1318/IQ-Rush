/**
 * AptiQuest – Complete Formula Book Dataset (18 Placement Topics)
 * Every formula includes name, mathematical expression, variable breakdown,
 * usage context, accurate solved example, and shortcut/memory technique.
 */
window.AptiQuestFormulas = [
  // 1. PERCENTAGES
  {
    id: 'pct_basic',
    topic: 'Percentages',
    name: 'Percentage of a Value',
    expression: 'Percentage = (Value / Total Value) × 100',
    variables: 'Value = observed part; Total Value = whole base quantity.',
    whenToUse: 'When converting any fraction or score out of a total into a percentage.',
    example: 'What is 20% of 500? Solution: (20 / 100) × 500 = 100.',
    shortcut: 'Find 10% by shifting the decimal left 1 place (10% of 500 = 50), then double for 20% = 100.'
  },
  {
    id: 'pct_change',
    topic: 'Percentages',
    name: 'Percentage Increase or Decrease',
    expression: '% Change = [(New Value − Old Value) / Old Value] × 100',
    variables: 'Old Value = original base; New Value = updated quantity.',
    whenToUse: 'Whenever comparing a growth or drop relative to the starting amount.',
    example: 'A salary rises from 40,000 to 46,000. % Increase = (6,000 / 40,000) × 100 = 15%.',
    shortcut: 'Always put the ORIGINAL ("from") value in the denominator, never the new value.'
  },
  {
    id: 'pct_successive',
    topic: 'Percentages',
    name: 'Successive Percentage Change',
    expression: 'Net % Change = a + b + (a × b) / 100',
    variables: 'a = first % change (+ for increase, − for decrease); b = second % change.',
    whenToUse: 'When two percentage changes happen one after another on the same item.',
    example: 'Price rises 20% then drops 10%: Net = 20 − 10 + (20 × −10)/100 = 10 − 2 = +8%.',
    shortcut: 'Equal +x% and −x% always gives a net loss of (x² / 100)%.'
  },

  // 2. PROFIT AND LOSS
  {
    id: 'pl_profit_pct',
    topic: 'Profit and Loss',
    name: 'Profit & Loss Percentage',
    expression: 'Profit % = [(SP − CP) / CP] × 100   |   Loss % = [(CP − SP) / CP] × 100',
    variables: 'CP = Cost Price; SP = Selling Price.',
    whenToUse: 'To compute percentage gain or loss when CP and SP are known.',
    example: 'Bought for ₹800 and sold for ₹960. Profit % = [(960 − 800) / 800] × 100 = 20%.',
    shortcut: 'Profit % and Loss % are ALWAYS calculated on CP unless the question specifies otherwise.'
  },
  {
    id: 'pl_sp_from_cp',
    topic: 'Profit and Loss',
    name: 'Selling Price from Cost Price',
    expression: 'SP = CP × (100 ± Gain/Loss %) / 100',
    variables: 'CP = Cost Price; use + for profit % and − for loss %.',
    whenToUse: 'To find SP directly from CP and profit/loss percentage.',
    example: 'CP = ₹1,200, Profit = 15%. SP = 1200 × (115 / 100) = ₹1,380.',
    shortcut: 'To find CP from SP, divide by the multiplier: CP = SP × 100 / (100 ± %).'
  },
  {
    id: 'pl_false_weight',
    topic: 'Profit and Loss',
    name: 'Dishonest Dealer (False Weight)',
    expression: 'Gain % = [Error / (True Weight − Error)] × 100',
    variables: 'True Weight = promised quantity (e.g. 1000g); Error = shortfall in weight.',
    whenToUse: 'When a seller claims to sell at cost price but uses a lighter weight.',
    example: 'A shopkeeper uses 800g instead of 1000g. Gain % = (200 / 800) × 100 = 25%.',
    shortcut: 'Ratio shortcut: CP is proportional to 800, SP is proportional to 1000 → Profit = 200/800 = 25%.'
  },

  // 3. DISCOUNT
  {
    id: 'disc_basic',
    topic: 'Discount',
    name: 'Discount & Discount Percentage',
    expression: 'Discount = MP − SP   |   Discount % = [(MP − SP) / MP] × 100',
    variables: 'MP = Marked Price (tag price); SP = Selling Price.',
    whenToUse: 'When calculating price reductions offered on the printed/marked price.',
    example: 'MP = ₹2,000, SP = ₹1,700. Discount % = (300 / 2000) × 100 = 15%.',
    shortcut: 'Discount is ALWAYS calculated on Marked Price (MP), just as Profit is on CP.'
  },
  {
    id: 'disc_successive',
    topic: 'Discount',
    name: 'Single Equivalent Discount',
    expression: 'Effective Discount % = d₁ + d₂ − (d₁ × d₂) / 100',
    variables: 'd₁, d₂ = two successive discount percentages.',
    whenToUse: 'When a store offers two back-to-back discounts like "20% + 10% off".',
    example: 'Discounts of 20% and 10%: Effective = 20 + 10 − (20 × 10)/100 = 28%.',
    shortcut: 'Notice 20% + 10% off is 28%, NOT 30%, because the second discount applies to the reduced price.'
  },
  {
    id: 'disc_cp_mp',
    topic: 'Discount',
    name: 'CP to MP Direct Ratio',
    expression: 'CP / MP = (100 − Discount %) / (100 + Profit %)',
    variables: 'CP = Cost Price; MP = Marked Price.',
    whenToUse: 'When both discount % and desired profit % are given in the same problem.',
    example: 'Discount = 10%, Profit = 20%. CP/MP = 90/120 = 3/4. If CP = ₹600, MP = ₹800.',
    shortcut: 'One-line gold formula for placement exams—skips finding SP completely!'
  },

  // 4. SIMPLE INTEREST
  {
    id: 'si_formula',
    topic: 'Simple Interest',
    name: 'Simple Interest & Total Amount',
    expression: 'SI = (P × R × T) / 100   |   Amount = P + SI',
    variables: 'P = Principal; R = Annual Rate %; T = Time in years.',
    whenToUse: 'When interest is earned only on the original principal each year.',
    example: 'P = ₹5,000, R = 8% p.a., T = 3 years. SI = (5000 × 8 × 3)/100 = ₹1,200. Amount = ₹6,200.',
    shortcut: 'Treat SI as simply (R × T)% of Principal: 8 × 3 = 24% of 5000 = ₹1,200.'
  },
  {
    id: 'si_doubling',
    topic: 'Simple Interest',
    name: 'Money Multiplier (N Times)',
    expression: 'R × T = 100 × (n − 1)',
    variables: 'n = number of times the money becomes; R = Rate %; T = Years.',
    whenToUse: 'When asked in how many years money doubles or triples under Simple Interest.',
    example: 'At 10% SI, in how many years does money triple (n = 3)? T = 100 × (3 − 1) / 10 = 20 years.',
    shortcut: 'To double (n = 2), R × T = 100; to triple (n = 3), R × T = 200.'
  },

  // 5. COMPOUND INTEREST
  {
    id: 'ci_annual',
    topic: 'Compound Interest',
    name: 'Compound Amount & Interest',
    expression: 'A = P × (1 + R / 100)^T   |   CI = A − P',
    variables: 'P = Principal; R = Rate % per period; T = number of compounding periods.',
    whenToUse: 'When interest is added back to the principal every period (annual compounding).',
    example: 'P = ₹10,000, R = 10%, T = 2 yrs. A = 10000 × (1.1)² = ₹12,100. CI = ₹2,100.',
    shortcut: 'For 2 years at R%, effective CI % = 2R + R²/100 (at 10%: 20 + 1 = 21%).'
  },
  {
    id: 'ci_half_quarterly',
    topic: 'Compound Interest',
    name: 'Half-Yearly & Quarterly Compounding',
    expression: 'Half-yearly: R/2 and 2T   |   Quarterly: R/4 and 4T',
    variables: 'R = Annual rate %; T = Time in years.',
    whenToUse: 'When compounding happens every 6 months or every 3 months.',
    example: 'P = ₹8,000, R = 10% p.a., T = 1 year, half-yearly: use 5% for 2 periods → 8000 × (1.05)² = ₹8,820.',
    shortcut: 'Divide rate by k and multiply time by k, where k is periods per year.'
  },
  {
    id: 'ci_si_diff',
    topic: 'Compound Interest',
    name: 'Difference Between CI and SI (2 Years)',
    expression: 'CI − SI (for 2 years) = P × (R / 100)²',
    variables: 'P = Principal; R = Annual Rate %.',
    whenToUse: 'Directly finds P or R when the 2-year difference between CI and SI is given.',
    example: 'If CI − SI for 2 years at 10% is ₹50, then 50 = P × (0.1)² → P = 50 / 0.01 = ₹5,000.',
    shortcut: 'For 3 years: CI − SI = P × (R/100)² × (3 + R/100).'
  },

  // 6. TIME AND WORK
  {
    id: 'tw_combined',
    topic: 'Time and Work',
    name: 'Combined Work Time (Two Workers)',
    expression: 'Combined Time = (A × B) / (A + B)',
    variables: 'A = days taken by person 1 alone; B = days taken by person 2 alone.',
    whenToUse: 'When two people work together from start to finish.',
    example: 'A takes 12 days, B takes 24 days. Together = (12 × 24)/(12 + 24) = 288 / 36 = 8 days.',
    shortcut: 'LCM method: Take LCM(12, 24) = 24 units. A does 2/day, B does 1/day → 24 / 3 = 8 days.'
  },
  {
    id: 'tw_mdh',
    topic: 'Time and Work',
    name: 'Chain Rule (Men-Days-Hours)',
    expression: '(M₁ × D₁ × H₁) / W₁ = (M₂ × D₂ × H₂) / W₂',
    variables: 'M = Workers; D = Days; H = Hours/day; W = Work completed.',
    whenToUse: 'Comparing two groups with different numbers of workers, days, hours, or work amounts.',
    example: '12 men build a wall in 10 days. How many days for 15 men? 12 × 10 = 15 × D₂ → D₂ = 8 days.',
    shortcut: 'Work always goes in the denominator; effort (M, D, H, Efficiency) stays in the numerator.'
  },

  // 7. PIPES AND CISTERNS
  {
    id: 'pc_inlet_outlet',
    topic: 'Pipes and Cisterns',
    name: 'Inlet & Outlet Net Rate',
    expression: 'Net 1-Hour Part = (1 / A) − (1 / B)',
    variables: 'A = hours for inlet pipe to fill; B = hours for outlet pipe to empty.',
    whenToUse: 'When one pipe fills a tank while another pipe or leak drains it simultaneously.',
    example: 'Inlet fills in 10 hr, outlet empties in 15 hr. Net rate = 1/10 − 1/15 = 1/30 → fills in 30 hours.',
    shortcut: 'Product/Difference shortcut: (A × B) / (B − A) = (10 × 15) / (15 − 10) = 30 hours.'
  },

  // 8. SPEED, DISTANCE AND TIME
  {
    id: 'sdt_basic',
    topic: 'Speed, Distance and Time',
    name: 'Core Motion Triangle',
    expression: 'Distance = Speed × Time   |   1 km/h = 5/18 m/s   |   1 m/s = 18/5 km/h',
    variables: 'Speed, Distance, Time in consistent units.',
    whenToUse: 'Every motion problem; convert units before substituting.',
    example: 'Convert 72 km/h to m/s: 72 × (5/18) = 20 m/s. Distance in 15s = 20 × 15 = 300 m.',
    shortcut: 'Remember 18 km/h = 5 m/s. Multiples of 18 (36, 54, 72, 90) map directly to (10, 15, 20, 25 m/s)!'
  },
  {
    id: 'sdt_avg_speed',
    topic: 'Speed, Distance and Time',
    name: 'Average Speed (Equal Distances)',
    expression: 'Average Speed = (2 × S₁ × S₂) / (S₁ + S₂)',
    variables: 'S₁ = speed for first half/trip; S₂ = speed for return/second equal half.',
    whenToUse: 'When two EQUAL distances are covered at different speeds (e.g. going & returning).',
    example: 'Go at 40 km/h, return same route at 60 km/h. Avg = (2 × 40 × 60)/(40 + 60) = 48 km/h.',
    shortcut: 'Never take (S₁ + S₂)/2 when distances are equal—harmonic mean is always lower than arithmetic mean.'
  },

  // 9. TRAINS
  {
    id: 'tr_crossing_obj',
    topic: 'Trains',
    name: 'Train Crossing Pole vs Platform',
    expression: 'Pole/Person: Time = L / S   |   Platform/Bridge: Time = (L + P) / S',
    variables: 'L = train length; P = platform/bridge length; S = train speed (m/s).',
    whenToUse: 'When calculating time taken for a train to pass stationary objects.',
    example: 'A 150m train at 20 m/s crosses a 250m bridge in (150 + 250) / 20 = 20 seconds.',
    shortcut: 'A pole has negligible width (0m), while a platform adds its full length to the distance.'
  },
  {
    id: 'tr_relative',
    topic: 'Trains',
    name: 'Two Moving Trains (Relative Speed)',
    expression: 'Time = (L₁ + L₂) / (S₁ ± S₂)',
    variables: 'Use + for opposite directions; − for same direction.',
    whenToUse: 'When two trains cross each other completely.',
    example: 'Trains 120m (25 m/s) and 180m (15 m/s) in opposite directions: Time = (120+180)/(25+15) = 300/40 = 7.5s.',
    shortcut: 'Opposite = speeds ADD; Same direction = speeds SUBTRACT. Lengths ALWAYS add.'
  },

  // 10. BOATS AND STREAMS
  {
    id: 'bs_speeds',
    topic: 'Boats and Streams',
    name: 'Downstream, Upstream & Still Water',
    expression: 'D = B + S   |   U = B − S   |   B = (D + U)/2   |   S = (D − U)/2',
    variables: 'B = boat speed in still water; S = stream speed; D = downstream; U = upstream.',
    whenToUse: 'All river/current motion problems.',
    example: 'Downstream = 16 km/h, Upstream = 10 km/h. Boat speed B = (16+10)/2 = 13 km/h; Stream S = (16−10)/2 = 3 km/h.',
    shortcut: 'Downstream goes WITH the stream (+), Upstream goes AGAINST the stream (−).'
  },

  // 11. AVERAGES
  {
    id: 'avg_basic',
    topic: 'Averages',
    name: 'Arithmetic Mean & Sum',
    expression: 'Average = Sum of Observations / Count   |   Sum = Average × Count',
    variables: 'Count = total number of items.',
    whenToUse: 'Finding missing numbers or impact of adding/removing a member from a group.',
    example: 'Average of 5 numbers is 24 (Sum = 120). Adding 36 makes 6 numbers with sum 156 → New Avg = 26.',
    shortcut: 'Surplus method: 36 is +12 above 24; distributing +12 equally among 6 items adds +2 → 26.'
  },

  // 12. RATIO AND PROPORTION
  {
    id: 'rp_proportion',
    topic: 'Ratio and Proportion',
    name: 'Proportion & Mean Proportional',
    expression: 'a:b :: c:d ⇒ a × d = b × c   |   Mean Proportional of a, b = √(a × b)',
    variables: 'a, d = extremes; b, c = means.',
    whenToUse: 'Solving ratio equations and finding third/fourth/mean proportionals.',
    example: 'Mean proportional between 9 and 16 = √(9 × 16) = √144 = 12.',
    shortcut: 'Product of extremes equals product of means.'
  },

  // 13. MIXTURES AND ALLIGATION
  {
    id: 'ma_alligation',
    topic: 'Mixtures and Alligation',
    name: 'Rule of Alligation',
    expression: 'Qty(Cheaper) / Qty(Dearer) = (Dearer Price − Mean) / (Mean − Cheaper Price)',
    variables: 'Cheaper < Mean < Dearer.',
    whenToUse: 'Finding the mixing ratio of two ingredients or two solutions of different concentrations.',
    example: 'Mix ₹40/kg rice with ₹70/kg rice to get ₹50/kg mean: Ratio = (70 − 50) : (50 − 40) = 20 : 10 = 2 : 1.',
    shortcut: 'Cross-subtract diagonally and keep all units identical (all ₹/kg or all %).'
  },

  // 14. PERMUTATIONS
  {
    id: 'perm_npr',
    topic: 'Permutations',
    name: 'Arrangements (nPr)',
    expression: 'nPr = n! / (n − r)!   |   With repeats: n! / (p! × q! ...)',
    variables: 'n = total items; r = items arranged where ORDER matters; p, q = duplicate counts.',
    whenToUse: 'Word formations, rankings, passwords, or seating where order changes the outcome.',
    example: 'Ways to arrange letters of "APPLE": 5 letters with two P\'s → 5! / 2! = 120 / 2 = 60.',
    shortcut: 'Circular arrangement of n distinct people = (n − 1)!.'
  },

  // 15. COMBINATIONS
  {
    id: 'comb_ncr',
    topic: 'Combinations',
    name: 'Selections (nCr)',
    expression: 'nCr = n! / [r! × (n − r)!]   |   nCr = nC(n − r)',
    variables: 'n = total pool; r = team/committee size where ORDER does NOT matter.',
    whenToUse: 'Choosing teams, committees, handshakes, or lottery subsets.',
    example: 'Choose 2 people from 6: 6C2 = (6 × 5) / (2 × 1) = 15.',
    shortcut: 'Total handshakes among n people = n(n − 1) / 2.'
  },

  // 16. PROBABILITY
  {
    id: 'prob_basic',
    topic: 'Probability',
    name: 'Classical & Complement Probability',
    expression: 'P(E) = Favorable / Total Outcomes   |   P(not E) = 1 − P(E)',
    variables: '0 ≤ P(E) ≤ 1.',
    whenToUse: 'Dice, cards, coins, balls in urns, and "at least one" questions.',
    example: 'Probability of getting at least one head in 2 coin tosses = 1 − P(TT) = 1 − 1/4 = 3/4.',
    shortcut: 'Whenever a problem says "at least one", compute 1 − P(none).'
  },

  // 17. NUMBER SYSTEM
  {
    id: 'ns_sum_natural',
    topic: 'Number System',
    name: 'Sum of First n Natural Numbers',
    expression: 'Sum(1..n) = n(n + 1)/2   |   Sum of Squares = n(n + 1)(2n + 1)/6',
    variables: 'n = positive integer count.',
    whenToUse: 'Adding consecutive integers or squares quickly.',
    example: 'Sum of 1 to 20 = (20 × 21) / 2 = 210.',
    shortcut: 'Division rule: Dividend = (Divisor × Quotient) + Remainder.'
  },

  // 18. MENSURATION
  {
    id: 'men_2d_3d',
    topic: 'Mensuration',
    name: 'Essential 2D & 3D Formulas',
    expression: 'Circle Area = πr² | Cylinder Vol = πr²h | Cone Vol = (1/3)πr²h | Sphere Vol = (4/3)πr³',
    variables: 'r = radius; h = height; π ≈ 22/7 or 3.1416.',
    whenToUse: 'Area, perimeter, surface area, and volume problems in placement tests.',
    example: 'Cylinder with r = 7 cm, h = 10 cm: Volume = (22/7) × 7 × 7 × 10 = 1,540 cm³.',
    shortcut: 'A Cone has exactly 1/3 the volume of a Cylinder with the same radius and height.'
  }
];

