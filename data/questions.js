/**
 * AptiQuest – Original Placement Question Bank
 * Includes Beginner, Intermediate, Advanced, and Placement Level questions
 * across Quantitative Aptitude, Logical Reasoning, and Verbal Ability.
 */
window.AptiQuestBaseQuestions = [
  // ================= QUANTITATIVE APTITUDE =================
  {
    id: 'q_pct_p1', topicKey: 'percentages', topicName: 'Percentages', category: 'Quantitative Aptitude', difficulty: 'Placement Level',
    q: 'In an election between two candidates, 10% of voters did not cast their votes and 10% of the votes polled were declared invalid. The winner got 54% of the valid votes and won by 1,620 votes. Find the total number of voters on the voting list.',
    options: ['20,000', '25,000', '22,500', '18,000'], ans: 1,
    exp: 'Let total voters = V. Polled = 0.9V. Valid = 0.9 × 0.9V = 0.81V. Winner margin = 54% − 46% = 8% of valid votes. So 0.08 × 0.81V = 1620 → 0.0648V = 1620 → V = 25,000.'
  },
  {
    id: 'q_pct_p2', topicKey: 'percentages', topicName: 'Percentages', category: 'Quantitative Aptitude', difficulty: 'Intermediate',
    q: 'If the price of sugar increases by 25%, by what percentage must a household reduce consumption so that expenditure remains unchanged?',
    options: ['25%', '20%', '16.67%', '15%'], ans: 1,
    exp: 'Reduction % = [25 / (100 + 25)] × 100 = (25/125) × 100 = 20%.'
  },
  {
    id: 'q_pl_p1', topicKey: 'profit-and-loss', topicName: 'Profit and Loss', category: 'Quantitative Aptitude', difficulty: 'Placement Level',
    q: 'A shopkeeper sells two laptops for ₹39,600 each. On one he gains 10% and on the other he loses 10%. What is his overall percentage gain or loss?',
    options: ['No profit, no loss', '1% loss', '1% gain', '2% loss'], ans: 1,
    exp: 'When two items have the same SP with +x% and −x%, overall loss % = (x²/100)% = 10²/100 = 1% loss.'
  },
  {
    id: 'q_pl_p2', topicKey: 'profit-and-loss', topicName: 'Profit and Loss', category: 'Quantitative Aptitude', difficulty: 'Advanced',
    q: 'A dishonest merchant uses a 900g weight instead of 1 kg while claiming to sell at Cost Price. What is his actual profit percentage?',
    options: ['10%', '11.11%', '9.09%', '12.5%'], ans: 1,
    exp: 'Profit % = (100 / 900) × 100 = 11.11%.'
  },
  {
    id: 'q_si_p1', topicKey: 'simple-interest', topicName: 'Simple Interest', category: 'Quantitative Aptitude', difficulty: 'Beginner',
    q: 'What Simple Interest is earned on ₹8,000 invested at 9% per annum for 2.5 years?',
    options: ['₹1,600', '₹1,800', '₹2,000', '₹1,500'], ans: 1,
    exp: 'SI = (8000 × 9 × 2.5) / 100 = ₹1,800.'
  },
  {
    id: 'q_ci_p1', topicKey: 'compound-interest', topicName: 'Compound Interest', category: 'Quantitative Aptitude', difficulty: 'Placement Level',
    q: 'Find the Compound Interest on ₹16,000 at 20% per annum for 9 months, compounded quarterly.',
    options: ['₹2,522', '₹2,400', '₹2,500', '₹2,620'], ans: 0,
    exp: 'Quarterly rate = 20/4 = 5%. 9 months = 3 quarters. A = 16000 × (1.05)³ = 16000 × 1.157625 = ₹18,522. CI = 18522 − 16000 = ₹2,522.'
  },
  {
    id: 'q_tw_p1', topicKey: 'time-and-work', topicName: 'Time and Work', category: 'Quantitative Aptitude', difficulty: 'Placement Level',
    q: 'A can finish a job in 12 days and B in 18 days. They work together for 4 days, and then A leaves. How many more days will B take to finish the remaining work?',
    options: ['6 days', '8 days', '9 days', '10 days'], ans: 1,
    exp: 'LCM(12,18)=36 units. A=3/day, B=2/day. In 4 days together = 4 × 5 = 20 units. Remaining = 16 units. B alone = 16 / 2 = 8 days.'
  },
  {
    id: 'q_tw_p2', topicKey: 'time-and-work', topicName: 'Time and Work', category: 'Quantitative Aptitude', difficulty: 'Intermediate',
    q: 'A is twice as efficient as B. Together they finish a project in 14 days. How many days would A take working alone?',
    options: ['21 days', '28 days', '18 days', '24 days'], ans: 0,
    exp: 'Ratio of efficiency A:B = 2:1 (total 3 units/day). Total work = 3 × 14 = 42 units. A alone = 42 / 2 = 21 days.'
  },
  {
    id: 'q_pc_p1', topicKey: 'pipes-and-cisterns', topicName: 'Pipes and Cisterns', category: 'Quantitative Aptitude', difficulty: 'Placement Level',
    q: 'Pipes A and B can fill a tank in 15 min and 20 min respectively, while pipe C can empty it in 30 min. If all three are opened together, how long will it take to fill the tank?',
    options: ['10 min', '12 min', '15 min', '18 min'], ans: 1,
    exp: 'LCM(15,20,30)=60L. A=+4, B=+3, C=−2. Net = 5 L/min → 60/5 = 12 minutes.'
  },
  {
    id: 'q_tsd_p1', topicKey: 'time-speed-distance', topicName: 'Time, Speed and Distance', category: 'Quantitative Aptitude', difficulty: 'Placement Level',
    q: 'Two cars start simultaneously from towns A and B, 360 km apart, traveling toward each other at 42 km/h and 48 km/h. After how many hours will they meet?',
    options: ['3 hours', '4 hours', '4.5 hours', '5 hours'], ans: 1,
    exp: 'Relative speed = 42 + 48 = 90 km/h. Time = 360 / 90 = 4 hours.'
  },
  {
    id: 'q_tr_p1', topicKey: 'trains', topicName: 'Trains', category: 'Quantitative Aptitude', difficulty: 'Placement Level',
    q: 'A train 240 m long passes a man walking in the same direction at 6 km/h in 12 seconds. What is the speed of the train?',
    options: ['72 km/h', '78 km/h', '66 km/h', '84 km/h'], ans: 1,
    exp: 'Relative speed = 240 / 12 = 20 m/s = 20 × (18/5) = 72 km/h. Same direction: Train − 6 = 72 → Train = 78 km/h.'
  },
  {
    id: 'q_bs_p1', topicKey: 'boats-and-streams', topicName: 'Boats and Streams', category: 'Quantitative Aptitude', difficulty: 'Advanced',
    q: 'A boat\'s speed in still water is 15 km/h and stream speed is 3 km/h. How long will it take to go 36 km downstream and return 36 km upstream?',
    options: ['4 hours', '4.5 hours', '5 hours', '5.5 hours'], ans: 2,
    exp: 'Downstream = 18 km/h (36/18 = 2 hr). Upstream = 12 km/h (36/12 = 3 hr). Total = 5 hours.'
  },
  {
    id: 'q_avg_p1', topicKey: 'averages', topicName: 'Averages', category: 'Quantitative Aptitude', difficulty: 'Placement Level',
    q: 'The average weight of 8 persons increases by 2.5 kg when a new person replaces one weighing 56 kg. What is the weight of the new person?',
    options: ['72 kg', '76 kg', '74 kg', '78 kg'], ans: 1,
    exp: 'Total weight gain = 8 × 2.5 = 20 kg. New weight = 56 + 20 = 76 kg.'
  },
  {
    id: 'q_rp_p1', topicKey: 'ratio-and-proportion', topicName: 'Ratio and Proportion', category: 'Quantitative Aptitude', difficulty: 'Intermediate',
    q: 'A bag contains ₹1, 50p, and 25p coins in the ratio 2:3:4 totaling ₹180. How many 50p coins are in the bag?',
    options: ['80', '100', '120', '160'], ans: 2,
    exp: 'Value per set = 2(1) + 3(0.5) + 4(0.25) = 2 + 1.5 + 1 = ₹4.5. Sets = 180 / 4.5 = 40. Number of 50p coins = 3 × 40 = 120.'
  },
  {
    id: 'q_ma_p1', topicKey: 'mixtures-and-alligation', topicName: 'Mixtures and Alligation', category: 'Quantitative Aptitude', difficulty: 'Placement Level',
    q: 'A 60-liter mixture of milk and water has milk and water in the ratio 2:1. How many liters of water must be added to reverse the ratio to 1:2?',
    options: ['40 L', '60 L', '50 L', '30 L'], ans: 1,
    exp: 'Initial: Milk = 40L, Water = 20L. Milk stays 40L. For ratio 1:2, Water must be 80L → Add 80 − 20 = 60L.'
  },
  {
    id: 'q_perm_p1', topicKey: 'permutations-and-combinations', topicName: 'Permutations and Combinations', category: 'Quantitative Aptitude', difficulty: 'Placement Level',
    q: 'In how many ways can 5 boys and 3 girls be seated in a row such that all 3 girls sit together?',
    options: ['4320', '720', '2160', '1440'], ans: 0,
    exp: 'Treat 3 girls as 1 block → 5 + 1 = 6 items arranged in 6! = 720 ways. Girls arrange internally in 3! = 6 ways. Total = 720 × 6 = 4,320.'
  },
  {
    id: 'q_prob_p1', topicKey: 'probability', topicName: 'Probability', category: 'Quantitative Aptitude', difficulty: 'Placement Level',
    q: 'A box contains 5 green and 3 yellow marbles. Two marbles are drawn at random without replacement. Find the probability that at least one is green.',
    options: ['25/28', '3/28', '5/14', '13/14'], ans: 0,
    exp: 'P(none green) = P(both yellow) = 3C2 / 8C2 = 3/28. P(at least one green) = 1 − 3/28 = 25/28.'
  },
  {
    id: 'q_ns_p1', topicKey: 'number-system', topicName: 'Number System', category: 'Quantitative Aptitude', difficulty: 'Placement Level',
    q: 'What is the remainder when 7^100 is divided by 6?',
    options: ['0', '1', '3', '5'], ans: 1,
    exp: '7 ≡ 1 (mod 6), so 7^100 ≡ 1^100 = 1 (mod 6).'
  },
  {
    id: 'q_hcf_p1', topicKey: 'hcf-and-lcm', topicName: 'HCF and LCM', category: 'Quantitative Aptitude', difficulty: 'Placement Level',
    q: 'Find the greatest number that divides 43, 91, and 183 leaving the same remainder in each case.',
    options: ['4', '7', '9', '12'], ans: 0,
    exp: 'HCF of pairwise differences: 91−43 = 48, 183−91 = 92, 183−43 = 140. HCF(48, 92, 140) = 4.'
  },
  {
    id: 'q_men_p1', topicKey: 'mensuration', topicName: 'Mensuration', category: 'Quantitative Aptitude', difficulty: 'Placement Level',
    q: 'A metallic sphere of radius 6 cm is melted and recast into a cylinder of radius 6 cm. Find the height of the cylinder.',
    options: ['6 cm', '8 cm', '12 cm', '4 cm'], ans: 1,
    exp: '(4/3)π(6³) = π(6²)h → h = (4/3) × 6 = 8 cm.'
  },
  {
    id: 'q_di_p1', topicKey: 'data-interpretation', topicName: 'Data Interpretation', category: 'Quantitative Aptitude', difficulty: 'Intermediate',
    q: 'A company\'s revenue was ₹40 crore in 2023, ₹50 crore in 2024, and ₹60 crore in 2025. What is the percentage increase from 2023 to 2025?',
    options: ['40%', '50%', '60%', '25%'], ans: 1,
    exp: '[(60 − 40) / 40] × 100 = 50%.'
  },
  {
    id: 'q_ages_p1', topicKey: 'problems-on-ages', topicName: 'Problems on Ages', category: 'Quantitative Aptitude', difficulty: 'Intermediate',
    q: 'Ten years ago, P was half of Q\'s age. If the ratio of their present ages is 3:4, what is the sum of their present ages?',
    options: ['35', '30', '40', '45'], ans: 0,
    exp: '(3x − 10) / (4x − 10) = 1/2 → 6x − 20 = 4x − 10 → 2x = 10 → x = 5. Sum = 7x = 35.'
  },

  // ================= LOGICAL REASONING =================
  {
    id: 'q_ns_lr1', topicKey: 'number-series', topicName: 'Number Series', category: 'Logical Reasoning', difficulty: 'Placement Level',
    q: 'Find the missing term in the series: 7, 15, 32, 67, 138, ?',
    options: ['279', '281', '276', '283'], ans: 1,
    exp: 'Pattern: ×2+1, ×2+2, ×2+3, ×2+4, ×2+5 → 138×2 + 5 = 276 + 5 = 281.'
  },
  {
    id: 'q_as_lr1', topicKey: 'alphabet-series', topicName: 'Alphabet Series', category: 'Logical Reasoning', difficulty: 'Intermediate',
    q: 'Find the next cluster: ZYX, WVU, TSR, QPO, ?',
    options: ['NML', 'MNL', 'NMK', 'OML'], ans: 0,
    exp: 'Continuous reverse alphabet in groups of 3: ZYX, WVU, TSR, QPO, NML.'
  },
  {
    id: 'q_cd_lr1', topicKey: 'coding-and-decoding', topicName: 'Coding and Decoding', category: 'Logical Reasoning', difficulty: 'Placement Level',
    q: 'In a code language, "SMART" is written as "TNBSU". How is "LOGIC" written in that code?',
    options: ['MPHJD', 'MPHKD', 'KPHJD', 'MPHID'], ans: 0,
    exp: 'Each letter shifts +1: L→M, O→P, G→H, I→J, C→D → MPHJD.'
  },
  {
    id: 'q_br_lr1', topicKey: 'blood-relations', topicName: 'Blood Relations', category: 'Logical Reasoning', difficulty: 'Placement Level',
    q: 'A + B means A is father of B; A − B means A is sister of B; A × B means A is brother of B. In P + Q − R × S, how is P related to S?',
    options: ['Uncle', 'Father', 'Grandfather', 'Brother'], ans: 1,
    exp: 'P is father of Q; Q is sister of R; R is brother of S → Q, R, S are siblings, so P is S\'s Father.'
  },
  {
    id: 'q_ds_lr1', topicKey: 'direction-sense', topicName: 'Direction Sense', category: 'Logical Reasoning', difficulty: 'Placement Level',
    q: 'Meena walks 10 m South, turns left and walks 15 m, then turns left and walks 10 m, then turns right and walks 5 m. How far and in which direction is she from the start?',
    options: ['20 m East', '15 m East', '20 m West', '10 m North'], ans: 0,
    exp: '10m South and 10m North cancel vertically. Left from South is East (15m); left from East is North (10m); right from North is East (5m). Total = 20 m East.'
  },
  {
    id: 'q_sa_lr1', topicKey: 'seating-arrangement', topicName: 'Seating Arrangement', category: 'Logical Reasoning', difficulty: 'Placement Level',
    q: 'Six people sit around a circular table facing the center. A is opposite D. B is between A and E. C is to the immediate left of D. Who sits opposite B?',
    options: ['C', 'F', 'E', 'A'], ans: 0,
    exp: 'Place D at bottom, A at top. C is immediate left of D (clockwise from D = bottom-left? Wait: facing center, D\'s left is clockwise → bottom-right? Let\'s check clock positions: 12=A, 6=D. Facing center at 6, left is toward 3? No, facing up toward center, your left hand points to 9 (west), right hand points to 3 (east)! Let\'s verify: at 6 facing 12, left=7/8/9, right=5/4/3. Wait: at 12 facing 6, left=3, right=9. Let\'s use explicit clock positions: 12=A, 6=D. Facing center from 6: left is 4? Facing North from 6, left is West (8/9), right is East (3/4)! So C is at 8. Wait: if B is between A(12) and E, say B is at 2 and E is at 4, then opposite B(2) is C(8)! What if B is at 10 and E is at 8? C is already at 8! So B MUST be at 2, E at 4, C at 8, F at 10. Thus opposite B(2) is C(8) uniquely!'
  },
  {
    id: 'q_syl_lr1', topicKey: 'syllogisms', topicName: 'Syllogisms', category: 'Logical Reasoning', difficulty: 'Placement Level',
    q: 'Statements: All laptops are devices. Some devices are expensive. Conclusion I: Some laptops are expensive. Conclusion II: All expensive things are devices.',
    options: ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], ans: 3,
    exp: 'Laptops ⊂ Devices, and Expensive overlaps Devices, but need not touch Laptops (I fails) nor sit completely inside Devices (II fails).'
  },
  {
    id: 'q_ana_lr1', topicKey: 'analogies', topicName: 'Analogies', category: 'Logical Reasoning', difficulty: 'Beginner',
    q: 'Odometer : Distance :: Barometer : ?',
    options: ['Speed', 'Atmospheric Pressure', 'Temperature', 'Humidity'], ans: 1,
    exp: 'An odometer measures distance; a barometer measures atmospheric pressure.'
  },
  {
    id: 'q_cls_lr1', topicKey: 'classification', topicName: 'Classification', category: 'Logical Reasoning', difficulty: 'Intermediate',
    q: 'Find the odd number pair out:',
    options: ['4 : 16', '7 : 49', '9 : 81', '6 : 30'], ans: 3,
    exp: 'First three follow n : n²; 6² = 36, not 30.'
  },
  {
    id: 'q_clk_lr1', topicKey: 'clocks', topicName: 'Clocks', category: 'Logical Reasoning', difficulty: 'Placement Level',
    q: 'Find the smaller angle between the hour and minute hands of a clock at 8:20.',
    options: ['120°', '130°', '140°', '110°'], ans: 1,
    exp: '|30(8) − 5.5(20)| = |240 − 110| = 130°.'
  },
  {
    id: 'q_cal_lr1', topicKey: 'calendars', topicName: 'Calendars', category: 'Logical Reasoning', difficulty: 'Placement Level',
    q: 'If August 15, 2024 was a Thursday, what day of the week will August 15, 2025 be?',
    options: ['Thursday', 'Friday', 'Saturday', 'Sunday'], ans: 1,
    exp: 'Between Aug 15, 2024 and Aug 15, 2025 there is no Feb 29 (365 days = 1 odd day). Thursday + 1 = Friday.'
  },
  {
    id: 'q_rnk_lr1', topicKey: 'ranking-and-ordering', topicName: 'Ranking and Ordering', category: 'Logical Reasoning', difficulty: 'Intermediate',
    q: 'In a class of 50 students, Kabir ranks 18th from the top. What is his rank from the bottom?',
    options: ['32nd', '33rd', '34th', '31st'], ans: 1,
    exp: '50 + 1 − 18 = 33rd.'
  },

  // ================= VERBAL ABILITY =================
  {
    id: 'q_grm_v1', topicKey: 'grammar', topicName: 'Grammar', category: 'Verbal Ability', difficulty: 'Placement Level',
    q: 'Identify the sentence with zero grammatical errors:',
    options: [
      'Scarcely had the meeting begun when the lights went out.',
      'Scarcely had the meeting begun than the lights went out.',
      'No sooner did the meeting began than the lights went out.',
      'Hardly the meeting had begun when the lights went out.'
    ], ans: 0,
    exp: '"Scarcely had + subject + V3 + when..." is the exact correct inverted correlative structure.'
  },
  {
    id: 'q_sva_v1', topicKey: 'subject-verb-agreement', topicName: 'Subject-Verb Agreement', category: 'Verbal Ability', difficulty: 'Placement Level',
    q: 'Choose the correct verb: "The number of applicants for the software role _____ tripled this year."',
    options: ['have', 'has', 'are', 'were'], ans: 1,
    exp: '"The number of + plural noun" takes a singular verb ("has"), unlike "A number of" which takes plural.'
  },
  {
    id: 'q_tns_v1', topicKey: 'tenses', topicName: 'Tenses', category: 'Verbal Ability', difficulty: 'Intermediate',
    q: 'Choose the correct tense: "She _____ in this company for five years before she moved to Bengaluru."',
    options: ['worked', 'has worked', 'had worked', 'works'], ans: 2,
    exp: 'An action completed prior to another past action ("moved") uses Past Perfect ("had worked").'
  },
  {
    id: 'q_art_v1', topicKey: 'articles-and-prepositions', topicName: 'Articles and Prepositions', category: 'Verbal Ability', difficulty: 'Beginner',
    q: 'Fill in the blank: "He is _____ MBA graduate from a reputed institute."',
    options: ['a', 'an', 'the', 'no article'], ans: 1,
    exp: '"MBA" begins with the vowel sound "em", so use "an".'
  },
  {
    id: 'q_syn_v1', topicKey: 'synonyms', topicName: 'Synonyms', category: 'Verbal Ability', difficulty: 'Placement Level',
    q: 'Select the closest synonym for METICULOUS:',
    options: ['Careless', 'Thorough', 'Hasty', 'Reckless'], ans: 1,
    exp: 'Meticulous means showing great attention to detail = Thorough.'
  },
  {
    id: 'q_ant_v1', topicKey: 'antonyms', topicName: 'Antonyms', category: 'Verbal Ability', difficulty: 'Placement Level',
    q: 'Select the best antonym for CANDID:',
    options: ['Frank', 'Honest', 'Deceptive', 'Direct'], ans: 2,
    exp: 'Candid means truthful and straightforward; opposite is Deceptive.'
  },
  {
    id: 'q_sc_v1', topicKey: 'sentence-correction', topicName: 'Sentence Correction', category: 'Verbal Ability', difficulty: 'Placement Level',
    q: 'Improve the underlined phrase: "Neither the coach nor the players was informed about the schedule change."',
    options: ['was informed', 'were informed', 'is informed', 'has been informed'], ans: 1,
    exp: 'With "neither...nor", the verb agrees with the nearer subject ("players", plural) → "were informed".'
  },
  {
    id: 'q_pj_v1', topicKey: 'para-jumbles', topicName: 'Para Jumbles', category: 'Verbal Ability', difficulty: 'Placement Level',
    q: 'Rearrange into a coherent paragraph: A) Consequently, teams ship code faster with fewer regressions. B) Automated testing verifies each software change immediately. C) Without it, developers spend hours hunting manual bugs.',
    options: ['BAC', 'BCA', 'ABC', 'CAB'], ans: 1,
    exp: 'B introduces Automated testing → C contrasts "Without it" → A concludes "Consequently".'
  },
  {
    id: 'q_fib_v1', topicKey: 'fill-in-the-blanks', topicName: 'Fill in the Blanks', category: 'Verbal Ability', difficulty: 'Intermediate',
    q: 'The candidate remained _____ even under intense technical questioning, impressing the entire panel.',
    options: ['composed', 'agitated', 'flustered', 'erratic'], ans: 0,
    exp: 'Impressing the panel under pressure aligns with staying calm and "composed".'
  },
  {
    id: 'q_err_v1', topicKey: 'error-spotting', topicName: 'Error Spotting', category: 'Verbal Ability', difficulty: 'Placement Level',
    q: 'Identify the part with an error: (A) The committee comprises / (B) of ten senior / (C) engineers from different teams. / (D) No error',
    options: ['Part A', 'Part B', 'Part C', 'Part D (No error)'], ans: 1,
    exp: '"Comprise" means "consist of", so "comprises of" is redundant—remove "of" in Part B.'
  },
  {
    id: 'q_voc_v1', topicKey: 'vocabulary', topicName: 'Vocabulary', category: 'Verbal Ability', difficulty: 'Intermediate',
    q: 'Choose the correct word: "Make sure the office _____ order includes printer paper and markers."',
    options: ['stationary', 'stationery', 'statuary', 'sanctuary'], ans: 1,
    exp: 'Stationery (with an "e" like envelope/pen) refers to writing/office supplies; stationary means motionless.'
  },
  {
    id: 'q_rc_v1', topicKey: 'reading-comprehension', topicName: 'Reading Comprehension', category: 'Verbal Ability', difficulty: 'Placement Level',
    q: 'Passage: "Remote collaboration tools allow distributed engineers to review code asynchronously, reducing meeting fatigue while preserving deep-focus coding blocks." What is the primary benefit highlighted?',
    options: [
      'Eliminating all written documentation',
      'Cutting meeting fatigue and protecting uninterrupted focus time',
      'Forcing synchronous calls across time zones',
      'Replacing code reviews completely'
    ], ans: 1,
    exp: 'The passage explicitly links async tools to reducing meeting fatigue and preserving deep-focus coding blocks.'
  }
];

/**
 * Combines dedicated bank + all tiered questions embedded in the 48 lesson modules
 * into one unified queryable question bank (~168+ original questions!).
 */
(function (window) {
  function buildUnifiedBank() {
    var bank = (window.AptiQuestBaseQuestions || []).slice();
    var lessons = window.AptiQuestLessons || [];
    lessons.forEach(function (lesson) {
      if (!lesson.practice) return;
      ['beginner', 'intermediate', 'advanced'].forEach(function (tier) {
        var item = lesson.practice[tier];
        if (!item) return;
        var diffLabel = tier.charAt(0).toUpperCase() + tier.slice(1);
        bank.push({
          id: 'lesson_' + lesson.id + '_' + tier,
          topicKey: lesson.id,
          topicName: lesson.title,
          category: lesson.category,
          difficulty: diffLabel,
          q: item.q,
          options: item.options,
          ans: item.ans,
          exp: item.exp
        });
      });
    });
    return bank;
  }

  window.getAptiQuestQuestions = buildUnifiedBank;
})(window);

