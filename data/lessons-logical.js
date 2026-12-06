/**
 * AptiQuest – Logical Reasoning Lessons (All 15 Topics)
 */
window.AptiQuestLessonsLogical = [
  {
    id: 'number-series',
    title: 'Number Series',
    category: 'Logical Reasoning',
    intro: 'Number Series asks you to discover the hidden mathematical pattern connecting a sequence of numbers and predict the next or missing term.',
    concept: 'Every valid series follows a logical rule—constant differences, increasing differences, multiplication/division, squares/cubes, or alternating two-in-one sequences.',
    rules: [
      'Always find the differences between consecutive terms first.',
      'If numbers grow slowly, check addition/subtraction; if they jump rapidly, check multiplication or squares/cubes.',
      'If numbers rise and fall alternately, inspect odd positions and even positions separately.'
    ],
    formulas: [
      'Arithmetic step: Tₙ = Tₙ₋₁ + d',
      'Second-order difference: take differences of differences until a constant appears.'
    ],
    shortcuts: [
      'Memorize squares up to 25² (625) and cubes up to 12³ (1728)—many series are n² ± 1 or n³ ± n.'
    ],
    examples: [
      { problem: 'Find next term: 3, 7, 13, 21, 31, ?', solution: 'Differences are +4, +6, +8, +10. Next difference is +12 → 31 + 12 = 43.' },
      { problem: 'Find next term: 2, 6, 12, 20, 30, ?', solution: '1×2, 2×3, 3×4, 4×5, 5×6 → Next is 6×7 = 42.' }
    ],
    mistakes: [
      'Guessing a rule from only the first two numbers without checking if it works across the whole series.'
    ],
    practice: {
      beginner: { q: 'Find the next number: 5, 11, 17, 23, 29, ?', options: ['33', '35', '36', '37'], ans: 1, exp: 'Constant +6 difference: 29 + 6 = 35.' },
      intermediate: { q: 'Find the missing term: 4, 9, 19, 39, 79, ?', options: ['149', '159', '139', '169'], ans: 1, exp: 'Rule is ×2 + 1: 79 × 2 + 1 = 159.' },
      advanced: { q: 'Find next: 2, 10, 30, 68, 130, ?', options: ['222', '216', '210', '224'], ans: 0, exp: 'n³ + n: 1³+1=2, 2³+2=10, ..., 6³+6 = 222.' }
    }
  },
  {
    id: 'alphabet-series',
    title: 'Alphabet Series',
    category: 'Logical Reasoning',
    intro: 'Alphabet Series replaces numbers with letters A–Z (and letter clusters) governed by position shifts.',
    concept: 'Every English letter has a fixed rank from A=1 to Z=26. Once you convert letters into numbers, Alphabet Series becomes an easy Number Series problem!',
    rules: [
      'A=1, B=2, ..., Z=26 (wrap around after 26 back to 1).',
      'Opposite pairs sum to 27 (A↔Z: 1+26=27, B↔Y: 2+25=27, M↔N: 13+14=27).',
      'Check multi-letter clusters position-by-position (1st letters together, 2nd letters together).'
    ],
    formulas: [
      'EJOTY anchor: E=5, J=10, O=15, T=20, Y=25',
      'Reverse position = 27 − Forward position'
    ],
    shortcuts: [
      'Write EJOTY (5-10-15-20-25) on your scratchpad at the start of any test to look up any letter in 1 second.'
    ],
    examples: [
      { problem: 'Next term: B, E, H, K, N, ?', solution: 'Positions: 2, 5, 8, 11, 14 (+3 each) → 17th letter = Q.' }
    ],
    mistakes: [
      'Miscounting letter gaps between Z and A during wrap-around.'
    ],
    practice: {
      beginner: { q: 'Find the next letter: C, F, I, L, ?', options: ['N', 'O', 'P', 'M'], ans: 1, exp: 'Positions 3, 6, 9, 12 (+3) → 15 = O.' },
      intermediate: { q: 'Complete the series: AZ, BY, CX, DW, ?', options: ['EV', 'EU', 'FV', 'EX'], ans: 0, exp: 'First letter +1 (E), second letter −1 (V) → EV.' },
      advanced: { q: 'Next term: BDF, CFI, DHL, ?', options: ['EJO', 'EJN', 'EKO', 'FJO'], ans: 0, exp: '1st +1 (E), 2nd +2 (J), 3rd +3 (O) → EJO.' }
    }
  },
  {
    id: 'coding-and-decoding',
    title: 'Coding and Decoding',
    category: 'Logical Reasoning',
    intro: 'Coding-Decoding tests your pattern-recognition speed when words or numbers are encrypted by a secret rule.',
    concept: 'A message word is transformed into a code word using a systematic shift (Caesar shift), letter reversal, opposite-letter substitution, or digit-sum mapping.',
    rules: [
      'Compare word lengths first—equal lengths suggest 1-to-1 letter mapping or reversal.',
      'Check forward shift, backward shift, alternating +/− shifts, and reverse-order shifts.',
      'In sentence-coding ("fictional language"), find words shared across two lines to isolate exact code words.'
    ],
    formulas: [
      'Opposite letter: Position(Code) = 27 − Position(Letter)',
      'Letter shift: Code_pos = (Orig_pos + shift) mod 26'
    ],
    shortcuts: [
      'Check the first and last letters immediately to spot reversed-word coding (e.g. SMART → TRAMS).'
    ],
    examples: [
      { problem: 'If CAT is coded as DBU, how is DOG coded?', solution: 'Each letter shifts +1: D→E, O→P, G→H → EPH.' }
    ],
    mistakes: [
      'Forgetting to check if the word was reversed BEFORE applying +1/−1 shifts.'
    ],
    practice: {
      beginner: { q: 'If PEN is coded as QFO, how is BOOK coded?', options: ['CPPL', 'CPPM', 'BPPK', 'DQQL'], ans: 0, exp: 'Each letter shifts +1: B→C, O→P, O→P, K→L → CPPL.' },
      intermediate: { q: 'If A=1, CAT=24, what is DOG?', options: ['26', '27', '25', '28'], ans: 0, exp: 'D(4) + O(15) + G(7) = 26.' },
      advanced: { q: 'If TABLE is written as GZYOV, how is CHAIR written?', options: ['XSZRI', 'XSZIR', 'YSZRI', 'XRZSI'], ans: 0, exp: 'Opposite letters (sum 27): C↔X, H↔S, A↔Z, I↔R, R↔I → XSZRI.' }
    }
  },
  {
    id: 'blood-relations',
    title: 'Blood Relations',
    category: 'Logical Reasoning',
    intro: 'Blood Relations maps family tree connections across generations based on verbal clues.',
    concept: 'Treat family puzzles like a clean diagram: draw generations vertically (grandparents at top, parents in middle, children below), use "+" for male, "−" for female, "=" for married couples, and horizontal lines for siblings.',
    rules: [
      'Never assume gender from a person\'s name—use only explicit clues (brother, sister, husband, mother).',
      '"Only son of my father" spoken by a male refers to himself; spoken by a female refers to her brother.',
      'Maternal = mother\'s side; Paternal = father\'s side.'
    ],
    formulas: [
      'Generation jump: +1 for parent/uncle/aunt, 0 for sibling/spouse/cousin, −1 for child/niece/nephew.'
    ],
    shortcuts: [
      'In "pointing to a photo" questions, always break the sentence backward starting from "my"!'
    ],
    examples: [
      { problem: 'Pointing to a boy, Meera says, "He is the son of the only daughter of my father." How is the boy related to Meera?', solution: 'Only daughter of Meera\'s father = Meera herself. So the boy is Meera\'s son.' }
    ],
    mistakes: [
      'Assuming gender from names like "Kiran" or "Alex" without stated proof.'
    ],
    practice: {
      beginner: { q: 'A is the brother of B. C is the father of A. How is C related to B?', options: ['Uncle', 'Father', 'Brother', 'Grandfather'], ans: 1, exp: 'Since A and B are siblings, A\'s father C is also B\'s father.' },
      intermediate: { q: 'Pointing to a man, Riya said, "His mother is the only daughter of my mother." How is Riya related to the man?', options: ['Sister', 'Aunt', 'Mother', 'Daughter'], ans: 2, exp: 'Only daughter of Riya\'s mother = Riya herself, so Riya is his mother.' },
      advanced: { q: 'P is Q\'s brother. R is Q\'s mother. S is R\'s father. T is S\'s mother. How is P related to T?', options: ['Grandson', 'Great-grandson', 'Son', 'Nephew'], ans: 1, exp: 'T → S (child) → R (grandchild) → Q/P (great-grandchild). P is male, so Great-grandson.' }
    }
  },
  {
    id: 'direction-sense',
    title: 'Direction Sense',
    category: 'Logical Reasoning',
    intro: 'Direction Sense tracks movements across North, South, East, West, and diagonal directions using turns and distances.',
    concept: 'Draw a quick compass cross: North up, South down, East right, West left. Turning Right means rotating 90° clockwise; turning Left means rotating 90° counter-clockwise.',
    rules: [
      'Right turn = 90° Clockwise; Left turn = 90° Counter-clockwise.',
      'Morning sunrise is in the East (shadows fall West); evening sunset is in the West (shadows fall East).',
      'Shortest distance between start and end is a straight line via Pythagoras Theorem.'
    ],
    formulas: [
      'Shortest Distance = √[(Net East/West)² + (Net North/South)²]'
    ],
    shortcuts: [
      'Cancel opposite movements immediately: e.g., 10m North and 4m South = net 6m North!'
    ],
    examples: [
      { problem: 'A person walks 3 km East, then 4 km North. How far is he from the start?', solution: '√(3² + 4²) = √25 = 5 km North-East.' }
    ],
    mistakes: [
      'Confusing Left/Right turns when the person is facing South (while facing South, Right is West, Left is East!).'
    ],
    practice: {
      beginner: { q: 'Ravi faces North and turns 90° right, then 180°. Which direction does he face now?', options: ['East', 'West', 'North', 'South'], ans: 1, exp: 'North + 90° right = East; East + 180° = West.' },
      intermediate: { q: 'Kiran walks 6 km North, then turns right and walks 8 km. Shortest distance from start?', options: ['14 km', '10 km', '12 km', '8 km'], ans: 1, exp: '√(6² + 8²) = √100 = 10 km.' },
      advanced: { q: 'One morning after sunrise, Amit and Sumit face each other. Amit\'s shadow falls to his right. Which direction is Sumit facing?', options: ['North', 'South', 'East', 'West'], ans: 0, exp: 'Morning shadow falls West. West is to Amit\'s right → Amit faces South → Sumit (facing him) faces North.' }
    }
  },
  {
    id: 'seating-arrangement',
    title: 'Seating Arrangement',
    category: 'Logical Reasoning',
    intro: 'Seating Arrangement arranges people in rows or around circles/tables using relative positional clues.',
    concept: 'In linear seating, draw slots left-to-right. In circular seating facing the center, "Left" moves clockwise and "Right" moves counter-clockwise. Start with the most definite clue (like "A sits opposite C" or "D is at an extreme end").',
    rules: [
      'Facing Center: Right = Counter-clockwise, Left = Clockwise.',
      'Facing North in a line: Your left = Left, Your right = Right.',
      '"Who" / "Which" refers to the immediately preceding person; "And" refers to the first subject of the sentence.'
    ],
    formulas: [
      'Opposite seats in an even-numbered circle of N people are separated by N/2 steps.'
    ],
    shortcuts: [
      'Always anchor the person mentioned in the maximum number of clues first, and track alternative possibilities with two quick mini-diagrams.'
    ],
    examples: [
      { problem: 'A, B, C, D sit in a row facing North. B is immediate right of A, C is immediate right of B, and D sits right of C. What is the order from left to right?', solution: 'A - B - C - D.' }
    ],
    mistakes: [
      'Treating "to the right of A" as "immediately to the right of A" when gaps are possible.'
    ],
    practice: {
      beginner: { q: 'Five friends sit in a row facing North. P is in the middle. Q is at the extreme left. R is right next to Q. Who sits at position 2 from left?', options: ['P', 'R', 'Q', 'Cannot determine'], ans: 1, exp: 'Pos 1 = Q, Pos 2 = R, Pos 3 = P.' },
      intermediate: { q: '4 people A, B, C, D sit around a circular table facing center. A is opposite C. B is to the immediate right of A. Who is to the immediate left of C?', options: ['B', 'D', 'A', 'None'], ans: 0, exp: 'Facing center: A\'s immediate right (CCW) is also C\'s immediate left (CW) in a 4-seat circle → B.' },
      advanced: { q: 'Six friends A, B, C, D, E, F sit in a row facing North. C is at the right end and D is immediate left of C. B is at the left end. E is between B and F, and A is between F and D. Who sits 3rd from the left?', options: ['E', 'F', 'A', 'D'], ans: 1, exp: 'Order from left to right: B(1), E(2), F(3), A(4), D(5), C(6). So F sits 3rd from the left.' }
    }
  },
  {
    id: 'syllogisms',
    title: 'Syllogisms',
    category: 'Logical Reasoning',
    intro: 'Syllogisms evaluate whether logical conclusions strictly follow from given statements, ignoring real-world assumptions.',
    concept: 'Draw Venn diagrams (overlapping circles) for every statement. A conclusion is TRUE only if it holds in ALL possible valid Venn diagrams of the statements—not just one.',
    rules: [
      '"All A are B" means circle A sits inside B (it does NOT mean All B are A).',
      '"Some A are B" means A and B share at least one element.',
      '"No A is B" means circles A and B never touch.',
      'Either/Or applies when two conclusions are false individually, share the same subject & predicate, and form a complementary pair (Some + No, or All + Some not).'
    ],
    formulas: [
      'Basic Venn Diagram test: Draw minimum overlap first, then test if a counter-example diagram breaks the conclusion.'
    ],
    shortcuts: [
      'Never use outside world knowledge—if statements say "All cats are dogs", treat it as absolute truth.'
    ],
    examples: [
      { problem: 'Statements: All pens are books. All books are papers. Conclusion: All pens are papers.', solution: 'Pens ⊂ Books ⊂ Papers, so All pens are papers is definitely TRUE.' }
    ],
    mistakes: [
      'Assuming "Some A are B" automatically implies "Some A are NOT B" (logically, "Some" also allows "All").'
    ],
    practice: {
      beginner: { q: 'Statements: All roses are flowers. All flowers are plants. Conclusion I: All roses are plants. Conclusion II: All plants are roses.', options: ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], ans: 0, exp: 'Roses ⊂ Flowers ⊂ Plants confirms I, not II.' },
      intermediate: { q: 'Statements: Some keys are locks. No lock is a door. Conclusion: Some keys are not doors.', options: ['Follows', 'Does not follow', 'Cannot say', 'Only possibility'], ans: 0, exp: 'The keys that are locks cannot be doors, so Some keys are definitely not doors.' },
      advanced: { q: 'Statements: Some stars are moons. Some moons are suns. Conclusion I: Some stars are suns. Conclusion II: No star is a sun.', options: ['Only I follows', 'Only II follows', 'Either I or II follows', 'Neither follows'], ans: 2, exp: 'Complementary pair (Some + No) with no direct link between stars and suns → Either I or II follows.' }
    }
  },
  {
    id: 'analogies',
    title: 'Analogies',
    category: 'Logical Reasoning',
    intro: 'Analogies measure your ability to recognize a relationship between one pair and apply the exact same relationship to a second pair.',
    concept: 'Read "A : B :: C : ?" as "A relates to B in the same way C relates to ?". Relationships can be synonyms, antonyms, worker-tool, cause-effect, part-whole, or numerical squares/cubes.',
    rules: [
      'State the relationship in a clear sentence first (e.g. "A thermometer measures temperature").',
      'Preserve directionality (if Tool : Measurement, the answer must also be Measurement, not a user).'
    ],
    formulas: [
      'Word Analogy Bridge Sentence + Numeric Pattern Check (n², n³, ×k ± c).'
    ],
    shortcuts: [
      'For number analogies like 5 : 26 :: 7 : ?, check n² + 1 → 7² + 1 = 50.'
    ],
    examples: [
      { problem: 'Doctor : Hospital :: Teacher : ?', solution: 'Workplace relationship → School.' }
    ],
    mistakes: [
      'Reversing the direction of the relationship (e.g. answering Part:Whole when prompt is Whole:Part).'
    ],
    practice: {
      beginner: { q: 'Book : Read :: Song : ?', options: ['Sing', 'Listen', 'Write', 'Music'], ans: 1, exp: 'Primary consumption action: you read a book, you listen to a song.' },
      intermediate: { q: '6 : 38 :: 8 : ?', options: ['64', '66', '62', '70'], ans: 1, exp: 'n² + 2: 6² + 2 = 38 → 8² + 2 = 66.' },
      advanced: { q: 'Ornithology : Birds :: Entomology : ?', options: ['Insects', 'Fossils', 'Fungi', 'Snakes'], ans: 0, exp: 'Ornithology is the study of birds; Entomology is the study of insects.' }
    }
  },
  {
    id: 'classification',
    title: 'Classification',
    category: 'Logical Reasoning',
    intro: 'Classification ("Odd One Out") asks you to find the single item among four or five options that does not share a common property.',
    concept: 'Three out of four items belong to a shared logical group—such as prime numbers, capitals, metals, or identical letter-gap rules—while one breaks that rule.',
    rules: [
      'Always verify that the other three items clearly share one concrete rule.',
      'For numbers, test Prime/Composite, Squares/Cubes, Divisibility, and Digit Sum.'
    ],
    formulas: [
      'Check: 1) Prime? 2) Perfect square/cube? 3) Divisibility? 4) Digit sum/product?'
    ],
    shortcuts: [
      'In letter-group odd-one-out, write out the position gaps (+2, +3, etc.) under each option.'
    ],
    examples: [
      { problem: 'Odd one out: 16, 25, 36, 48, 64', solution: '48 is not a perfect square; all others are squares.' }
    ],
    mistakes: [
      'Picking a vague reason without checking if it uniquely separates only one item.'
    ],
    practice: {
      beginner: { q: 'Find the odd one out: Apple, Mango, Carrot, Banana', options: ['Apple', 'Mango', 'Carrot', 'Banana'], ans: 2, exp: 'Carrot is a root vegetable; the others are fruits.' },
      intermediate: { q: 'Find the odd number out: 17, 23, 29, 39', options: ['17', '23', '29', '39'], ans: 3, exp: '39 = 3 × 13 is composite; 17, 23, 29 are prime.' },
      advanced: { q: 'Find the odd letter cluster: ACE, GIK, MOQ, SUV', options: ['ACE', 'GIK', 'MOQ', 'SUV'], ans: 3, exp: 'ACE (+2,+2), GIK (+2,+2), MOQ (+2,+2), whereas SUV is (+2,+1).' }
    }
  },
  {
    id: 'statement-and-conclusion',
    title: 'Statement and Conclusion',
    category: 'Logical Reasoning',
    intro: 'Statement and Conclusion tests critical reading—deciding which inferences are 100% supported solely by the given text.',
    concept: 'A conclusion is a logical deduction directly guaranteed by the statement. Extreme words like "always", "never", "only", or "everyone" usually make a conclusion invalid unless the statement itself is universal.',
    rules: [
      'Stick strictly to information present in the statement.',
      'Avoid personal opinions, generalizations, or unstated assumptions.',
      'Beware of extreme qualifiers ("all", "none", "best", "only").'
    ],
    formulas: [
      'Validity Test: Does the statement force the conclusion to be true with zero extra assumptions?'
    ],
    shortcuts: [
      'If a conclusion introduces a brand-new topic or comparison not in the statement, reject it immediately.'
    ],
    examples: [
      { problem: 'Statement: Regular exercise improves heart health. Conclusion: People who exercise regularly reduce heart risk.', solution: 'Directly supported by the statement → Follows.' }
    ],
    mistakes: [
      'Accepting a plausible real-world advice statement as a valid logical conclusion.'
    ],
    practice: {
      beginner: { q: 'Statement: "All top scorers in this class practice daily." Conclusion: Ravi is a top scorer in this class, so Ravi practices daily.', options: ['Follows', 'Does not follow', 'Partially follows', 'Cannot say'], ans: 0, exp: 'Since ALL top scorers practice daily and Ravi is one, it directly follows.' },
      intermediate: { q: 'Statement: "Online courses make learning flexible for working professionals." Conclusion: Offline classrooms are completely useless.', options: ['Follows', 'Does not follow', 'Both follow', 'Only if stated'], ans: 1, exp: 'The statement praises online flexibility; it never says offline classrooms are useless.' },
      advanced: { q: 'Statement: "Only candidates with 75%+ marks and coding test clearance can attend the final interview." Conclusion I: A candidate with 80% marks will definitely attend. Conclusion II: Clearing the coding test is mandatory.', options: ['Only I', 'Only II', 'Both', 'Neither'], ans: 1, exp: 'Both conditions are required, so 80% alone isn\'t enough (I fails); coding test is mandatory (II follows).' }
    }
  },
  {
    id: 'puzzles',
    title: 'Puzzles',
    category: 'Logical Reasoning',
    intro: 'Analytical Puzzles combine constraints on people, floors, colors, days, or professions into a single multi-clue grid.',
    concept: 'The secret to solving any puzzle fast is creating a clean table! Put the fixed dimension (e.g., Floor 1 to 5, or Monday to Friday) in the leftmost column, fill definite facts first, and note negative clues ("not red") on the side.',
    rules: [
      'Use a structured grid/table—never solve multi-variable puzzles in your head.',
      'Fill positive direct clues first, then link relative clues ("two floors above").',
      'Cross off eliminated options systematically.'
    ],
    formulas: [
      'Grid Method: Fixed Axis (Rows) × Variables (Columns).'
    ],
    shortcuts: [
      'Look for the clue with the tightest restriction (like Floor 1 or Top Floor) to break open the puzzle.'
    ],
    examples: [
      { problem: '3 boxes (Red, Blue, Green) sit stacked 1 (bottom) to 3 (top). Green is above Blue. Red is not at the top. Blue is not at the bottom. Order bottom to top?', solution: 'Blue ≠ 1 and Green > Blue ⇒ Blue = 2, Green = 3, Red = 1.' }
    ],
    mistakes: [
      'Forgetting negative constraints ("X does not like Blue") while checking final placement.'
    ],
    practice: {
      beginner: { q: '3 floors (1=bottom, 3=top): A lives above B; C lives on floor 1. Who is on floor 3?', options: ['A', 'B', 'C', 'Cannot tell'], ans: 0, exp: 'C=1, A>B ⇒ B=2, A=3.' },
      intermediate: { q: 'Mon, Tue, Wed exams for Math, Physics, Chem. Math is not on Mon. Chem is the day right after Physics. Which exam is on Wed?', options: ['Math', 'Physics', 'Chem', 'Math or Chem'], ans: 0, exp: 'Physics+Chem must be consecutive: if Mon=Physics, Tue=Chem, Wed=Math (Math≠Mon satisfied). If Tue=Physics, Wed=Chem, Mon=Math (violates Math≠Mon). So Wed = Math.' },
      advanced: { q: 'Four friends P, Q, R, S play 4 games (Chess, Tennis, Cricket, Golf). P doesn\'t play Cricket or Golf. Q plays Tennis. R doesn\'t play Golf. Who plays Golf?', options: ['P', 'Q', 'R', 'S'], ans: 3, exp: 'Q=Tennis; P≠Cricket,Golf ⇒ P=Chess; R≠Golf ⇒ R=Cricket; so S=Golf.' }
    }
  },
  {
    id: 'ranking-and-ordering',
    title: 'Ranking and Ordering',
    category: 'Logical Reasoning',
    intro: 'Ranking and Ordering determines total headcount, exact positions from top/bottom, and people sitting between two ranks.',
    concept: 'If you stand 5th from the left and 7th from the right in a queue, you counted YOURSELF twice! So total people = 5 + 7 − 1 = 11.',
    rules: [
      'Total = Left rank + Right rank − 1.',
      'Rank from opposite end = Total + 1 − Given rank.',
      'Non-overlapping between count = Total − (Left + Right); Overlapping between count = (Left + Right) − Total − 2.'
    ],
    formulas: [
      'T = L + R − 1',
      'New position swap: Total = Old_pos(A) + New_pos(B) − 1'
    ],
    shortcuts: [
      'Always check if Left + Right > Total to detect overlapping ranks before subtracting!'
    ],
    examples: [
      { problem: 'In a class of 40 students, Priya ranks 12th from the top. What is her rank from the bottom?', solution: '40 + 1 − 12 = 29th from bottom.' }
    ],
    mistakes: [
      'Forgetting to subtract 1 when adding ranks from both ends.'
    ],
    practice: {
      beginner: { q: 'Ananya is 9th from the left and 14th from the right in a row. How many people are in the row?', options: ['23', '22', '24', '21'], ans: 1, exp: '9 + 14 − 1 = 22.' },
      intermediate: { q: 'In a row of 35 students, Arjun is 15th from the front. What is his rank from the back?', options: ['20th', '21st', '22nd', '19th'], ans: 1, exp: '35 + 1 − 15 = 21st.' },
      advanced: { q: 'In a queue of 20 people, A is 14th from front and B is 12th from back. How many people are between A and B?', options: ['4', '5', '6', '3'], ans: 0, exp: '14 + 12 = 26 > 20 (overlap). Between = 26 − 20 − 2 = 4.' }
    }
  },
  {
    id: 'clocks',
    title: 'Clocks',
    category: 'Logical Reasoning',
    intro: 'Clock problems calculate the exact angle between hour and minute hands, mirror times, and when hands overlap or form right angles.',
    concept: 'A circular clock face is 360° divided into 12 hours (30° per hour) and 60 minutes (6° per minute). In 1 minute, the minute hand moves 6° while the hour hand slowly creeps forward by 0.5°.',
    rules: [
      'Minute hand speed = 6° per minute; Hour hand speed = 0.5° per minute.',
      'Relative speed = 5.5° (11/2 degrees) per minute.',
      'Hands coincide 11 times in 12 hours (22 times in 24 hours) and form 90° 22 times in 12 hours.'
    ],
    formulas: [
      'Angle θ = |30H − 5.5M| (if θ > 180°, reflex/smaller angle = 360° − θ)',
      'Mirror time (12-hour clock) = 11:60 − Given Time'
    ],
    shortcuts: [
      'For mirror image of 4:20, simply subtract from 11:60 → 11:60 − 4:20 = 7:40!'
    ],
    examples: [
      { problem: 'Find the smaller angle between hands at 3:20.', solution: '|30(3) − 5.5(20)| = |90 − 110| = 20°.' }
    ],
    mistakes: [
      'Using 30H directly without subtracting 5.5M (forgetting the hour hand moves during those M minutes).'
    ],
    practice: {
      beginner: { q: 'What is the angle between the clock hands at 4:00?', options: ['90°', '120°', '150°', '100°'], ans: 1, exp: '|30×4 − 0| = 120°.' },
      intermediate: { q: 'Find the angle between the hands at 5:30.', options: ['15°', '30°', '20°', '45°'], ans: 0, exp: '|30(5) − 5.5(30)| = |150 − 165| = 15°.' },
      advanced: { q: 'What time does a mirror show if the real clock reads 3:45?', options: ['8:15', '8:45', '9:15', '7:15'], ans: 0, exp: '11:60 − 3:45 = 8:15.' }
    }
  },
  {
    id: 'calendars',
    title: 'Calendars',
    category: 'Logical Reasoning',
    intro: 'Calendar problems find the day of the week for any date using the "odd days" concept.',
    concept: 'A week has 7 days, so every 7 days the weekday repeats! "Odd days" simply means the remainder after dividing total days by 7. An ordinary year (365 days) has 1 odd day (52×7 + 1); a leap year (366 days) has 2 odd days.',
    rules: [
      'Ordinary year = 1 odd day; Leap year = 2 odd days.',
      'A year is a leap year if divisible by 4, EXCEPT century years (1700, 1800, 1900) which must be divisible by 400 (2000 IS a leap year).',
      'Odd days in centuries: 100 yrs = 5, 200 yrs = 3, 300 yrs = 1, 400 yrs = 0.'
    ],
    formulas: [
      'Day shift = Total days mod 7',
      '0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat'
    ],
    shortcuts: [
      'Same date next year shifts +1 weekday (or +2 if Feb 29 lies between the two dates).'
    ],
    examples: [
      { problem: 'If Jan 1, 2023 was Sunday, what day was Jan 1, 2024?', solution: '2023 is non-leap (Feb 2024 hasn\'t passed yet) → +1 day = Monday.' }
    ],
    mistakes: [
      'Adding +2 days for a leap year even when Feb 29 is NOT crossed between the two dates.'
    ],
    practice: {
      beginner: { q: 'How many odd days are in an ordinary (non-leap) year?', options: ['0', '1', '2', '3'], ans: 1, exp: '365 mod 7 = 1 odd day.' },
      intermediate: { q: 'Which of the following is NOT a leap year?', options: ['1600', '2000', '1900', '2024'], ans: 2, exp: '1900 is a century year not divisible by 400.' },
      advanced: { q: 'If today is Wednesday, what day of the week will it be after 65 days?', options: ['Friday', 'Saturday', 'Thursday', 'Monday'], ans: 0, exp: '65 mod 7 = 2. Wednesday + 2 days = Friday.' }
    }
  },
  {
    id: 'non-verbal-reasoning',
    title: 'Non-Verbal Reasoning',
    category: 'Logical Reasoning',
    intro: 'Non-Verbal Reasoning tests visual pattern analysis—rotations, mirror/water reflections, dice faces, paper folding, and figure series.',
    concept: 'Instead of words or numbers, visual elements change step by step. Track ONE visual feature at a time (rotation angle, shading toggle, element count, or movement around corners) to isolate the exact next figure.',
    rules: [
      'Clockwise vs Counter-clockwise rotation (45°, 90°, 135°).',
      'Standard Dice: opposite faces sum to 7 (1↔6, 2↔5, 3↔4).',
      'Mirror image flips Left ↔ Right; Water image flips Top ↔ Bottom.'
    ],
    formulas: [
      'Cube painted & cut into n×n×n small cubes: 3-face painted = 8 corners; 2-face = 12(n−2); 1-face = 6(n−2)²; 0-face = (n−2)³.'
    ],
    shortcuts: [
      'In open-cube folding, every alternate square in a straight line of 3 squares becomes an opposite face.'
    ],
    examples: [
      { problem: 'A 3×3×3 cube is painted red on all sides and cut into 27 unit cubes. How many cubes have NO paint at all?', solution: '(3 − 2)³ = 1³ = 1 center cube.' }
    ],
    mistakes: [
      'Confusing vertical mirror reflection (left-right flip) with water reflection (top-bottom flip).'
    ],
    practice: {
      beginner: { q: 'In a standard die, if 2 is on top, which number is at the bottom?', options: ['4', '5', '6', '3'], ans: 1, exp: 'Opposite faces of a standard die sum to 7: 7 − 2 = 5.' },
      intermediate: { q: 'An arrow points North-East and rotates 90° clockwise, then 45° counter-clockwise. Where does it point?', options: ['East', 'South-East', 'South', 'North'], ans: 0, exp: 'Net rotation = 45° clockwise from NE → East.' },
      advanced: { q: 'A 4×4×4 painted cube is cut into 64 unit cubes. How many unit cubes have exactly 2 faces painted?', options: ['16', '24', '12', '8'], ans: 1, exp: '12 × (4 − 2) = 24.' }
    }
  }
];
