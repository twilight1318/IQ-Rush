/**
 * AptiQuest – Verbal Ability Lessons (All 13 Topics)
 */
window.AptiQuestLessonsVerbal = [
  {
    id: 'grammar',
    title: 'Grammar',
    category: 'Verbal Ability',
    intro: 'English Grammar gives you the core structural rules of clear, error-free sentences tested across placement verbal rounds.',
    concept: 'A complete sentence needs a Subject (who/what performs or is described) and a Predicate (containing a finite verb). Placement exams test conditionals, modifiers, parallelism, and pronoun clarity.',
    rules: [
      'Parallelism: Items in a list or comparison must share the same grammatical form ("likes reading, writing, and coding"—not "to code").',
      'Misplaced Modifiers: An opening descriptive phrase must touch the noun it describes ("Walking down the street, I saw..."—not "the tree saw").',
      'Double negatives ("didn\'t do nothing") are grammatically incorrect in standard English.'
    ],
    formulas: [
      'Zero Conditional: If + present simple, present simple',
      '1st Conditional: If + present simple, will + base verb',
      '2nd Conditional: If + past simple (were), would + base verb',
      '3rd Conditional: If + past perfect (had + V3), would have + V3'
    ],
    shortcuts: [
      'Always use "were" (not "was") for hypothetical wishes: "If I were the manager..."'
    ],
    examples: [
      { problem: 'Fix: "She enjoys swimming, cycling, and to run."', solution: 'Parallel form: "She enjoys swimming, cycling, and running."' }
    ],
    mistakes: [
      'Using "would have" inside the IF-clause ("If I would have known" → should be "If I had known").'
    ],
    practice: {
      beginner: { q: 'Choose the grammatically parallel sentence:', options: ['He likes hiking, swimming, and to camp.', 'He likes hiking, swimming, and camping.', 'He likes to hike, swimming, and camping.', 'He likes hike, swim, and camping.'], ans: 1, exp: 'All three gerunds match: hiking, swimming, and camping.' },
      intermediate: { q: 'If I _____ a bird, I would fly across the ocean.', options: ['am', 'was', 'were', 'had been'], ans: 2, exp: 'Hypothetical 2nd conditional uses "were" for all subjects.' },
      advanced: { q: 'If she had studied harder, she _____ the scholarship.', options: ['will win', 'would win', 'would have won', 'had won'], ans: 2, exp: '3rd conditional: If + had + V3 → would have + V3.' }
    }
  },
  {
    id: 'parts-of-speech',
    title: 'Parts of Speech',
    category: 'Verbal Ability',
    intro: 'Parts of Speech classify every word by its role in a sentence—Noun, Pronoun, Verb, Adjective, Adverb, Preposition, Conjunction, and Interjection.',
    concept: 'The same word can act as different parts of speech depending on how it is used! For example, "fast" is an adjective in "a fast car", an adverb in "he ran fast", and a noun in "she broke her fast".',
    rules: [
      'Adjectives modify Nouns/Pronouns ("a quick decision").',
      'Adverbs modify Verbs, Adjectives, or other Adverbs ("decided quickly", "very good").',
      'Sensory/linking verbs (feel, look, smell, taste, seem) take Adjectives, not Adverbs ("The soup smells delicious", not "deliciously").'
    ],
    formulas: [
      'Subject pronouns: I, we, he, she, they, who | Object pronouns: me, us, him, her, them, whom'
    ],
    shortcuts: [
      'Test who vs whom: replace with "he" (→ who) or "him" (→ whom).'
    ],
    examples: [
      { problem: 'Choose: "Between you and (I / me), the test was fair."', solution: '"Between" is a preposition, so use object pronoun "me".' }
    ],
    mistakes: [
      'Saying "Between you and I" instead of "Between you and me".'
    ],
    practice: {
      beginner: { q: 'Identify the part of speech of "quickly" in: "She solved the puzzle quickly."', options: ['Adjective', 'Adverb', 'Verb', 'Preposition'], ans: 1, exp: '"Quickly" modifies the verb "solved", so it is an adverb.' },
      intermediate: { q: 'Choose the correct pronoun: "The prize was shared between Priya and ____."', options: ['I', 'me', 'myself', 'mine'], ans: 1, exp: 'Object of preposition "between" requires objective case "me".' },
      advanced: { q: 'Choose the correct option: "The team felt _____ about the final outcome."', options: ['badly', 'bad', 'worst', 'terribly'], ans: 1, exp: 'Linking verb "felt" takes an adjective ("bad"), not an adverb ("badly").' }
    }
  },
  {
    id: 'tenses',
    title: 'Tenses',
    category: 'Verbal Ability',
    intro: 'Tenses express WHEN an action happened (Past, Present, Future) and whether it is Simple, Continuous, Perfect, or Perfect Continuous.',
    concept: 'Think of tense as a timeline camera: Simple states facts/habits, Continuous captures action in progress, and Perfect connects an earlier action to a later reference point.',
    rules: [
      'Past specific time markers ("yesterday", "in 2020", "ago") ALWAYS take Simple Past, never Present Perfect.',
      '"Since" points to a starting moment (since 2019, since Monday); "For" measures duration (for 3 years, for 2 hours).',
      'When two past actions occur one after another, the EARLIER action takes Past Perfect (had + V3).'
    ],
    formulas: [
      'Present Perfect Continuous: has/have + been + V-ing + since/for',
      'Two past events: Earlier = Past Perfect (had + V3); Later = Simple Past (V2)'
    ],
    shortcuts: [
      'Spot "by the time" or "before" in past sentences—they almost always signal Past Perfect!'
    ],
    examples: [
      { problem: 'Fix: "I have visited Delhi last year."', solution: '"Last year" is a finished past time → "I visited Delhi last year."' }
    ],
    mistakes: [
      'Using "since" with durations like "since two hours" instead of "for two hours".'
    ],
    practice: {
      beginner: { q: 'She _____ to the library every morning.', options: ['go', 'goes', 'going', 'gone'], ans: 1, exp: 'Habitual action with singular subject "She" takes "goes".' },
      intermediate: { q: 'We have been waiting here _____ 9:00 AM.', options: ['for', 'from', 'since', 'by'], ans: 2, exp: '9:00 AM is a specific starting point in time, so use "since".' },
      advanced: { q: 'By the time the train arrived, the passengers _____ the platform.', options: ['left', 'have left', 'had left', 'will leave'], ans: 2, exp: 'Earlier of two past actions uses Past Perfect: "had left".' }
    }
  },
  {
    id: 'subject-verb-agreement',
    title: 'Subject-Verb Agreement',
    category: 'Verbal Ability',
    intro: 'Subject-Verb Agreement ensures a singular subject pairs with a singular verb and a plural subject pairs with a plural verb.',
    concept: 'Exam questions hide the true subject inside long prepositional phrases! Always cross out "of...", "along with...", and "as well as..." mentally to match the core subject directly to its verb.',
    rules: [
      'Each, Every, Everyone, Someone, Neither, Either take SINGULAR verbs.',
      '"A number of + plural noun" takes a PLURAL verb; "The number of + plural noun" takes a SINGULAR verb.',
      'With "Neither...nor" and "Either...or", the verb agrees with the NEARER subject.',
      'Subjects joined by "as well as", "along with", "together with" agree with the FIRST subject.'
    ],
    formulas: [
      'Subject 1 + along with + Subject 2 → Verb agrees with Subject 1',
      'Either S1 or S2 → Verb agrees with S2 (closer subject)'
    ],
    shortcuts: [
      'Remember: singular present-tense verbs END in -s ("he runs"), while plural nouns end in -s ("they run").'
    ],
    examples: [
      { problem: 'The quality of these apples (is / are) excellent.', solution: 'Core subject is "quality" (singular), not "apples" → "is".' }
    ],
    mistakes: [
      'Matching the verb to the nearest plural noun inside an "of..." phrase.'
    ],
    practice: {
      beginner: { q: 'Each of the participants _____ given a certificate.', options: ['were', 'was', 'are', 'have'], ans: 1, exp: '"Each" is always singular → "was".' },
      intermediate: { q: 'The captain, along with his teammates, _____ arriving today.', options: ['are', 'were', 'is', 'have been'], ans: 2, exp: 'With "along with", the verb agrees with the first subject "The captain" (singular) → "is".' },
      advanced: { q: 'Neither the manager nor the employees _____ ready to compromise.', options: ['was', 'is', 'were', 'has been'], ans: 2, exp: 'With "neither...nor", the verb agrees with the closer plural noun "employees" → "were".' }
    }
  },
  {
    id: 'articles-and-prepositions',
    title: 'Articles and Prepositions',
    category: 'Verbal Ability',
    intro: 'Articles (a, an, the) and Prepositions (in, on, at, by, with, among, between) test precision in everyday English usage.',
    concept: 'Choose "a" vs "an" by SOUND, not spelling! "An hour" starts with a vowel sound ("our"), while "a university" starts with a consonant "yoo" sound. Use "the" for specific, unique, or previously mentioned nouns.',
    rules: [
      'A / An depends strictly on initial pronunciation sound (an MBA, a European, an honest person).',
      'Use "the" before superlatives, rivers, mountain ranges, and unique celestial bodies.',
      'Time prepositions: AT for exact clock times, ON for days/dates, IN for months/years/seasons.',
      '"Between" is for 2 items (or distinct named items); "Among" is for 3+ unseparated items.'
    ],
    formulas: [
      'AT (precise point: at 5 PM) < ON (surface/day: on Monday) < IN (enclosed/month/year: in June)'
    ],
    shortcuts: [
      'Fixed collocations to remember: "different FROM", "prefer A TO B", "congratulate ON", "comply WITH".'
    ],
    examples: [
      { problem: 'He is ___ honest officer.', solution: '"Honest" begins with vowel sound "o" → "an".' }
    ],
    mistakes: [
      'Writing "an university" just because "u" is a vowel letter (it sounds like "yoo" = consonant!).'
    ],
    practice: {
      beginner: { q: 'She graduated from _____ university in London.', options: ['an', 'a', 'the', 'no article'], ans: 1, exp: '"University" starts with a consonant "yoo" sound → "a".' },
      intermediate: { q: 'The meeting is scheduled _____ Monday _____ 10:30 AM.', options: ['in, at', 'on, at', 'at, on', 'on, in'], ans: 1, exp: 'ON for days ("Monday"), AT for exact clock times ("10:30 AM").' },
      advanced: { q: 'I prefer classical music _____ pop music.', options: ['than', 'over', 'to', 'from'], ans: 2, exp: '"Prefer" always pairs with the preposition "to", never "than".' }
    }
  },
  {
    id: 'synonyms',
    title: 'Synonyms',
    category: 'Verbal Ability',
    intro: 'Synonyms test your vocabulary depth by asking you to match a word with another word sharing the closest meaning.',
    concept: 'Even if you do not recognize a difficult word immediately, look at its prefix, root, suffix, and emotional tone (positive, negative, or neutral) to eliminate wrong choices.',
    rules: [
      'Match the exact Part of Speech (noun to noun, adjective to adjective).',
      'Match tone and intensity (positive vs negative, mild vs extreme).',
      'Learn common Latin/Greek roots (bene=good, mal=bad, omni=all, luc=light, cred=believe).'
    ],
    formulas: [
      'Prefix + Root + Suffix decoding: e.g., "Benevolent" = bene (good) + vol (wish) = kind/charitable.'
    ],
    shortcuts: [
      'Eliminate options whose tone clearly opposes the prompt word first.'
    ],
    examples: [
      { problem: 'Synonym of EPHEMERAL:', solution: 'Ephemeral means short-lived / lasting a very short time → Transient.' }
    ],
    mistakes: [
      'Picking a word that looks or sounds similar rather than having a similar meaning (e.g. confusing "ingenious" with "ingenuous").'
    ],
    practice: {
      beginner: { q: 'Choose the closest synonym of ABUNDANT:', options: ['Scarce', 'Plentiful', 'Tiny', 'Fragile'], ans: 1, exp: 'Abundant means existing in large quantities = Plentiful.' },
      intermediate: { q: 'Choose the closest synonym of PRAGMATIC:', options: ['Dreamy', 'Practical', 'Stubborn', 'Careless'], ans: 1, exp: 'Pragmatic means dealing with things sensibly and realistically = Practical.' },
      advanced: { q: 'Choose the closest synonym of UBIQUITOUS:', options: ['Rare', 'Omnipresent', 'Hidden', 'Temporary'], ans: 1, exp: 'Ubiquitous means present everywhere at once = Omnipresent.' }
    }
  },
  {
    id: 'antonyms',
    title: 'Antonyms',
    category: 'Verbal Ability',
    intro: 'Antonyms ask you to identify the word most nearly OPPOSITE in meaning to the target word.',
    concept: 'Be careful not to accidentally pick a synonym under exam rush! First define the prompt word in simple terms, determine whether it is positive or negative, and look for the cleanest opposite in the same part of speech.',
    rules: [
      'Check negative prefixes: un-, in-, im-, dis-, non-, anti-, mis-.',
      'Watch out for words with multiple meanings—check which meaning matches the options.',
      'Ensure the antonym matches the same grammatical category.'
    ],
    formulas: [
      'Opposite Polarity Rule: If target word is strongly positive, the antonym must be strongly negative (or vice versa).'
    ],
    shortcuts: [
      'If two options mean almost the same thing, neither can be the single right answer—eliminate both!'
    ],
    examples: [
      { problem: 'Antonym of MITIGATE (to make less severe):', solution: 'Opposite is to make worse → Aggravate.' }
    ],
    mistakes: [
      'Selecting a synonym instead of an antonym because you didn\'t double-check the question header.'
    ],
    practice: {
      beginner: { q: 'Choose the antonym of TRANSPARENT:', options: ['Clear', 'Opaque', 'Bright', 'Visible'], ans: 1, exp: 'Transparent lets light through; Opaque blocks light completely.' },
      intermediate: { q: 'Choose the antonym of FRUGAL:', options: ['Thrifty', 'Extravagant', 'Careful', 'Modest'], ans: 1, exp: 'Frugal means economical/sparing; Extravagant means wasteful/lavish.' },
      advanced: { q: 'Choose the antonym of ALTRUISTIC:', options: ['Selfless', 'Generous', 'Selfish', 'Charitable'], ans: 2, exp: 'Altruistic means caring unselfishly for others; opposite is Selfish.' }
    }
  },
  {
    id: 'sentence-correction',
    title: 'Sentence Correction',
    category: 'Verbal Ability',
    intro: 'Sentence Correction evaluates grammar, conciseness, idiomatic clarity, and logical expression in one integrated format.',
    concept: 'You are given a sentence with an underlined part and four rewrites. The best option fixes every grammar error while remaining clear, concise, and faithful to the original meaning.',
    rules: [
      'Fix Subject-Verb Agreement, Tense consistency, Pronoun reference, and Parallelism first.',
      'Prefer concise active voice over wordy passive constructions when both are grammatical.',
      'Never change the intended meaning of the original sentence.'
    ],
    formulas: [
      '4-Point Scan: 1) Verb Agreement 2) Tense 3) Parallelism/Modifiers 4) Conciseness'
    ],
    shortcuts: [
      'Scan vertically down the differences among the 4 options—often only 1 or 2 words actually vary!'
    ],
    examples: [
      { problem: 'Original: "Scarcely had he arrived than the phone rang."', solution: 'Correct correlative pair is "Scarcely/Hardly ... WHEN" (not "than") → "Scarcely had he arrived when the phone rang."' }
    ],
    mistakes: [
      'Using "No sooner ... when" or "Hardly ... than" (correct pairs are No sooner...than; Hardly/Scarcely...when).'
    ],
    practice: {
      beginner: { q: 'Choose the best correction: "He did not wrote the letter yesterday."', options: ['He did not wrote the letter yesterday.', 'He did not write the letter yesterday.', 'He does not write the letter yesterday.', 'He had not wrote the letter yesterday.'], ans: 1, exp: 'After "did", always use the base verb V1 ("write").' },
      intermediate: { q: 'Choose the best correction: "Hardly had we stepped out than it started raining."', options: ['when it started raining', 'then it started raining', 'than it starts raining', 'while it started raining'], ans: 0, exp: '"Hardly" always pairs with "when", never "than".' },
      advanced: { q: 'Choose the best correction: "One of the main reasons for the delay were the heavy storms."', options: ['were the heavy storms', 'was the heavy storms', 'were heavy storm', 'have been the heavy storms'], ans: 1, exp: 'Core subject is "One" (singular), so singular verb "was" is required.' }
    }
  },
  {
    id: 'reading-comprehension',
    title: 'Reading Comprehension',
    category: 'Verbal Ability',
    intro: 'Reading Comprehension (RC) assesses how quickly you extract main ideas, tone, inferences, and facts from an unseen passage.',
    concept: 'You do not need to memorize every detail of a passage. Read actively for structure: What is the author\'s main point in paragraph 1? Does paragraph 2 support, contrast, or give an example of it?',
    rules: [
      'Base every answer strictly on the passage—never on outside knowledge.',
      'Main Idea questions ask about the WHOLE passage, not just one detail from paragraph 1.',
      'Avoid extreme answers ("always", "never", "proves beyond doubt") unless the author explicitly uses extreme language.'
    ],
    formulas: [
      'Passage Map: Main Topic + Author Tone (Neutral/Critical/Supportive) + Paragraph Roles'
    ],
    shortcuts: [
      'Read the questions\' keywords first (or skim paragraph topic sentences) so you know what details to watch for.'
    ],
    examples: [
      { problem: 'Passage excerpt: "While automation replaces repetitive tasks, it creates higher demand for workers skilled in system design." Question: What is the author\'s view on automation?', solution: 'Balanced/nuanced view: automation shifts job demand rather than simply destroying all work.' }
    ],
    mistakes: [
      'Choosing an answer that is factually true in real life but contradicted or unmentioned in the passage.'
    ],
    practice: {
      beginner: { q: 'Passage: "Solar energy is renewable and emits no greenhouse gases during operation, though battery storage remains costly." Which statement is true according to the passage?', options: ['Solar energy needs zero equipment.', 'Solar energy emits no greenhouse gases while operating.', 'Battery storage is completely free.', 'Solar energy is non-renewable.'], ans: 1, exp: 'Directly stated in the passage.' },
      intermediate: { q: 'Passage: "Although early electric cars had short ranges, modern battery chemistry has tripled driving distance per charge." The author\'s tone toward modern EV batteries is:', options: ['Skeptical', 'Dismissive', 'Optimistic/Positive', 'Hostile'], ans: 2, exp: 'Highlighting a tripling of range reflects a positive assessment.' },
      advanced: { q: 'Passage: "Urban trees cool streets by shading pavement and releasing moisture, cutting summer peak cooling bills." What can be inferred?', options: ['Planting urban trees can lower residential electricity costs in summer.', 'Trees eliminate winter heating bills.', 'Pavement creates moisture.', 'Rural forests have no cooling effect.'], ans: 0, exp: '"Cutting summer peak cooling bills" supports lower summer electricity costs.' }
    }
  },
  {
    id: 'para-jumbles',
    title: 'Para Jumbles',
    category: 'Verbal Ability',
    intro: 'Para Jumbles ask you to rearrange 4 or 5 scrambled sentences into a smooth, coherent paragraph.',
    concept: 'Every coherent paragraph flows like a chain of links: a general opening sentence introduces a topic, pronouns ("he", "it", "they") refer back to nouns introduced just before, and transition words ("however", "therefore") glue ideas together.',
    rules: [
      'Opener sentence rarely begins with pronouns ("This", "They", "He") or contrast connectors ("However", "Yet").',
      'Mandatory Pairs: Link Noun → Pronoun (e.g., "Dr. Rao discovered..." followed by "She published...").',
      'Follow chronological order and Cause → Effect flow.'
    ],
    formulas: [
      'Acronym / Full-name rule: Full name ("World Health Organization") always precedes abbreviation ("WHO").'
    ],
    shortcuts: [
      'Find just ONE guaranteed mandatory pair (like B-D) and check which options preserve that pair—you often eliminate 3 options instantly!'
    ],
    examples: [
      { problem: 'Order: A) Therefore, daily sleep hygiene improves memory. B) During deep sleep, the brain consolidates new memories. C) Many students underestimate the role of sleep.', solution: 'C (intro) → B (explains how) → A (conclusion "Therefore") = CBA.' }
    ],
    mistakes: [
      'Placing a sentence starting with "However" or "Thus" at position 1.'
    ],
    practice: {
      beginner: { q: 'Arrange: P) Then, add tea leaves and simmer. Q) First, boil a cup of water. R) Finally, strain into a cup.', options: ['PQR', 'QPR', 'RQP', 'PRQ'], ans: 1, exp: 'Sequence words: First (Q) → Then (P) → Finally (R).' },
      intermediate: { q: 'Arrange: A) It enables engineers to test prototypes virtually. B) Digital twin technology creates a live virtual model of a machine. C) As a result, physical testing costs drop sharply.', options: ['BAC', 'ABC', 'BCA', 'CAB'], ans: 0, exp: 'B introduces "Digital twin", A uses "It", C gives "As a result".' },
      advanced: { q: 'Arrange: A) However, without clean training data, even advanced models fail. B) Machine learning has transformed medical diagnostics. C) Researchers therefore spend most of their time curating accurate datasets. D) Algorithms can now detect anomalies in scans within seconds.', options: ['BDAC', 'DBAC', 'BACD', 'ABDC'], ans: 0, exp: 'B (broad intro) → D (elaborates ML benefit) → A (contrast "However") → C ("therefore" response).' }
    }
  },
  {
    id: 'fill-in-the-blanks',
    title: 'Fill in the Blanks',
    category: 'Verbal Ability',
    intro: 'Fill in the Blanks tests both vocabulary and contextual logic—picking the exact word that completes a sentence\'s tone and grammar.',
    concept: 'Read the entire sentence before looking at options! Look for clue words: "although/but/despite" signal contrast (opposite direction), while "because/moreover/therefore" signal continuation (same direction).',
    rules: [
      'Identify whether the blank requires a noun, verb, adjective, or adverb.',
      'Check contrast clues ("although", "yet", "nevertheless") vs support clues ("since", "furthermore").',
      'For double blanks, both words must fit logically and grammatically.'
    ],
    formulas: [
      'Predict first → Match option → Re-read full sentence to verify flow.'
    ],
    shortcuts: [
      'In double-blank questions, solve the easier blank first to eliminate 2–3 choices immediately.'
    ],
    examples: [
      { problem: 'Although the project seemed ____ at first, the team completed it ahead of schedule.', solution: '"Although" signals contrast with "ahead of schedule" → "daunting" or "challenging".' }
    ],
    mistakes: [
      'Picking a word just because it sounds sophisticated even though its tone contradicts the sentence.'
    ],
    practice: {
      beginner: { q: 'Despite the heavy rain, the match continued without any _____.', options: ['interruption', 'celebration', 'victory', 'assistance'], ans: 0, exp: '"Despite rain, continued" logically pairs with "without interruption".' },
      intermediate: { q: 'Because the instructions were _____, several applicants filled the form incorrectly.', options: ['lucid', 'ambiguous', 'precise', 'concise'], ans: 1, exp: 'Unclear ("ambiguous") instructions explain why applicants made mistakes.' },
      advanced: { q: 'Far from being _____, her speech was _____ and energized the entire audience.', options: ['monotonous, captivating', 'exciting, dull', 'brief, lengthy', 'eloquent, boring'], ans: 0, exp: '"Far from being X, it was Y" requires opposites: monotonous (boring) vs captivating.' }
    }
  },
  {
    id: 'error-spotting',
    title: 'Error Spotting',
    category: 'Verbal Ability',
    intro: 'Error Spotting breaks a sentence into 3 or 4 segments and challenges you to pinpoint the exact segment containing a grammatical mistake.',
    concept: 'Most Error Spotting questions target a small set of classic traps: Subject-Verb mismatch, wrong Preposition, Tense clash, Redundancy ("return back", "repeat again"), or Uncountable nouns ("informations", "furnitures").',
    rules: [
      'Uncountable nouns never take -s or "a/an": advice, information, furniture, luggage, scenery, equipment.',
      'Avoid redundancies: "return back" → "return"; "discuss about" → "discuss"; "cousin brother" → "cousin".',
      '"Unless" and "Until" already carry negative meaning—never add "not" in their clause.'
    ],
    formulas: [
      'Classic Trap Checklist: 1) Uncountable plurals 2) Redundancy 3) Preposition 4) Subject-Verb 5) Pronoun case'
    ],
    shortcuts: [
      'Read each chunk slowly and check verbs and prepositions first—70% of errors live there!'
    ],
    examples: [
      { problem: 'Spot error: (A) He gave me / (B) many good advices / (C) before the interview. / (D) No error', solution: 'Error in (B): "advice" is uncountable → "much good advice" or "pieces of advice".' }
    ],
    mistakes: [
      'Missing subtle redundancies like "comprises of" ("comprise" does not take "of"; use "consists of" or "comprises").'
    ],
    practice: {
      beginner: { q: 'Spot the error: (A) The furnitures in / (B) this conference room / (C) are brand new. / (D) No error', options: ['Part A', 'Part B', 'Part C', 'Part D (No error)'], ans: 0, exp: '"Furniture" is uncountable—never "furnitures" (and takes singular "is").' },
      intermediate: { q: 'Spot the error: (A) Unless you do not / (B) practice daily, you / (C) cannot master aptitude. / (D) No error', options: ['Part A', 'Part B', 'Part C', 'Part D (No error)'], ans: 0, exp: '"Unless" means "if not", so "Unless you practice" (remove "do not").' },
      advanced: { q: 'Spot the error: (A) Each of the engineers / (B) have submitted their / (C) design report on time. / (D) No error', options: ['Part A', 'Part B', 'Part C', 'Part D (No error)'], ans: 1, exp: '"Each" is singular, so "has submitted his/her" (not "have").' }
    }
  },
  {
    id: 'vocabulary',
    title: 'Vocabulary',
    category: 'Verbal Ability',
    intro: 'Strong Vocabulary unlocks Reading Comprehension, Synonyms, Antonyms, Idioms, One-Word Substitutions, and Cloze Tests.',
    concept: 'Memorizing random dictionaries does not stick. Instead, learn words in root families, word-pairs, and real example sentences! Knowing just 20 Latin/Greek roots lets you decode hundreds of unfamiliar words.',
    rules: [
      'Learn commonly confused pairs: Affect (verb: influence) vs Effect (noun: result); Stationary (still) vs Stationery (paper/pens).',
      'Decode roots: CRED (believe: credible, incredulous), MAL (bad: malicious, malfunction), CHRON (time: chronological, synchronize).',
      'Idioms cannot be translated literally ("hit the nail on the head" = be exactly right).'
    ],
    formulas: [
      'Affect = Action (Verb) | Effect = End result (Noun)'
    ],
    shortcuts: [
      'Use spaced repetition—review 10 new words with one personal example sentence each morning.'
    ],
    examples: [
      { problem: 'One-word substitution for "A person who speaks many languages":', solution: 'Polyglot.' }
    ],
    mistakes: [
      'Confusing "compliment" (praise) with "complement" (completes/enhances).'
    ],
    practice: {
      beginner: { q: 'Choose the correct word: "The new policy had a positive _____ on productivity."', options: ['affect', 'effect', 'affection', 'effective'], ans: 1, exp: 'Here a noun ("End result") is needed → "effect".' },
      intermediate: { q: 'What does the idiom "burn the midnight oil" mean?', options: ['Waste fuel', 'Work or study late into the night', 'Start a fire', 'Give up early'], ans: 1, exp: 'It means studying or working late into the night.' },
      advanced: { q: 'One-word substitution for "A speech delivered without prior preparation":', options: ['Epilogue', 'Extempore', 'Soliloquy', 'Verbose'], ans: 1, exp: 'Extempore (or impromptu) means spoken without preparation.' }
    }
  }
];

