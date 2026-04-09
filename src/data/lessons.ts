import type { Lesson } from '../types';

export const lessons: Lesson[] = [
  {
    id: 'articles',
    title: 'Articles: A, An & The',
    subtitle: 'Master the biggest challenge for Romanian speakers',
    category: 'articles',
    difficulty: 'intermediate',
    romanianNote: 'Romanian has no articles before nouns — definiteness is expressed by suffixes (e.g. "om" → "omul"). This makes English articles one of the hardest parts for Romanians.',
    tips: [
      'Use "a/an" when you introduce something for the first time.',
      'Use "the" when both speaker and listener know which one you mean.',
      'No article is used with plural/uncountable nouns when speaking generally.',
      'Remember: "an" before vowel sounds, not just vowel letters (e.g. "an honest man").',
    ],
    sections: [
      {
        heading: 'Indefinite Article: A / An',
        content:
          'Use "a" or "an" when you mention something for the first time or when it\'s one of many. "A" before consonant sounds, "an" before vowel sounds.',
        examples: [
          { correct: 'I saw a dog in the park.', explanation: 'First mention — we don\'t know which dog.' },
          { correct: 'She is an engineer.', explanation: 'Profession — one of many engineers.' },
          { correct: 'He has an hour to spare.', explanation: '"Hour" starts with a vowel sound /aʊər/.' },
          { wrong: 'I need a advice.', correct: 'I need some advice.', explanation: '"Advice" is uncountable — no "a".' },
          { wrong: 'She is an university student.', correct: 'She is a university student.', explanation: '"University" starts with /j/ (consonant sound).' },
        ],
      },
      {
        heading: 'Definite Article: The',
        content:
          'Use "the" when the noun is specific and known to both speaker and listener — either mentioned before, unique, or identified by context.',
        examples: [
          { correct: 'I saw a dog. The dog was barking loudly.', explanation: 'Second mention — now we know which dog.' },
          { correct: 'Please close the door.', explanation: 'There\'s only one door in the room — context makes it specific.' },
          { correct: 'The sun rises in the east.', explanation: 'Unique things (the sun, the moon, the earth).' },
          { wrong: 'I love the nature.', correct: 'I love nature.', explanation: 'General concept — no article.' },
          { wrong: 'The life is beautiful.', correct: 'Life is beautiful.', explanation: 'Life as a general concept — no article.' },
        ],
      },
      {
        heading: 'Zero Article (No Article)',
        content:
          'No article is used with uncountable nouns, plural nouns in general statements, most proper nouns, and fixed expressions.',
        examples: [
          { correct: 'Water is essential for life.', explanation: 'Uncountable noun — general statement.' },
          { correct: 'Dogs are loyal animals.', explanation: 'Plural noun — general statement about all dogs.' },
          { correct: 'I go to school by bus.', explanation: 'Fixed expressions: go to school/work/bed/church.' },
          { correct: 'She speaks French fluently.', explanation: 'Languages — no article.' },
          { wrong: 'The Romania is beautiful.', correct: 'Romania is beautiful.', explanation: 'Country names — no article (exceptions: the USA, the UK, the Netherlands).' },
        ],
      },
      {
        heading: 'Articles with Places',
        content: 'Special rules apply to geographic names.',
        examples: [
          { correct: 'I live in Romania.', explanation: 'Countries without article.' },
          { correct: 'The Danube flows through Romania.', explanation: 'Rivers always use "the".' },
          { correct: 'We climbed the Carpathians.', explanation: 'Mountain ranges use "the".' },
          { correct: 'I visited the Black Sea.', explanation: 'Seas and oceans use "the".' },
          { correct: 'She swam in Lake Snagov.', explanation: 'Individual lakes — no article.' },
        ],
      },
    ],
  },
  {
    id: 'tenses',
    title: 'Verb Tenses: The Full Picture',
    subtitle: 'Present Perfect vs Past Simple and beyond',
    category: 'tenses',
    difficulty: 'intermediate',
    romanianNote: 'Romanian uses "perfect compus" (am mers) for both recently completed actions and historical events. In English, these are separated: Present Perfect for relevance now, Past Simple for completed events.',
    tips: [
      'Present Perfect = past action with present relevance. Past Simple = completed, fixed in the past.',
      'Signal words: "already, just, yet, ever, never, since, for" → Present Perfect.',
      'Signal words: "yesterday, last week, in 2020, ago" → Past Simple.',
      'Never use Present Perfect with a specific time expression.',
    ],
    sections: [
      {
        heading: 'Present Simple vs Present Continuous',
        content: 'Present Simple for habits and facts. Present Continuous for actions happening right now or temporary situations.',
        examples: [
          { correct: 'I drink coffee every morning.', explanation: 'Habit — Present Simple.' },
          { correct: 'I\'m drinking coffee right now.', explanation: 'Happening now — Present Continuous.' },
          { wrong: 'I am knowing the answer.', correct: 'I know the answer.', explanation: 'Stative verbs (know, understand, believe, love) don\'t use continuous form.' },
          { wrong: 'She is always late. She always forgets things.', correct: 'She is always late and she always forgets things.', explanation: 'Both are habits — Present Simple.' },
        ],
      },
      {
        heading: 'Present Perfect vs Past Simple',
        content: 'This is the most important distinction for Romanian speakers.',
        examples: [
          { wrong: 'I have seen him yesterday.', correct: 'I saw him yesterday.', explanation: '"Yesterday" is a fixed past time → Past Simple.' },
          { correct: 'I have seen that movie before.', explanation: 'No specific time — experience up to now → Present Perfect.' },
          { correct: 'I\'ve just finished my homework.', explanation: '"Just" signals Present Perfect.' },
          { wrong: 'Did you ever visit Paris?', correct: 'Have you ever visited Paris?', explanation: '"Ever" with life experience → Present Perfect.' },
          { correct: 'She has worked here since 2019.', explanation: '"Since" + ongoing period → Present Perfect.' },
          { correct: 'She worked there from 2010 to 2015.', explanation: 'Closed period in the past → Past Simple.' },
        ],
      },
      {
        heading: 'Past Continuous vs Past Simple',
        content: 'Past Continuous for a background action interrupted by a shorter Past Simple action.',
        examples: [
          { correct: 'I was reading when the phone rang.', explanation: 'Reading (ongoing) was interrupted by the phone ringing.' },
          { correct: 'While she was cooking, he set the table.', explanation: 'Two simultaneous actions in the past.' },
          { wrong: 'I was going to the shop and I met an old friend.', correct: 'I was going to the shop when I met an old friend.', explanation: 'Use "when" for interruption, not "and".' },
        ],
      },
      {
        heading: 'Future Forms',
        content: 'English has multiple future forms, each with different meaning.',
        examples: [
          { correct: 'I will call you later.', explanation: 'Spontaneous decision, promise, or prediction.' },
          { correct: 'I\'m going to call you tomorrow.', explanation: 'Planned intention.' },
          { correct: 'The train leaves at 8:00.', explanation: 'Scheduled/timetabled event — Present Simple for future.' },
          { correct: 'I\'m meeting her this evening.', explanation: 'Arranged in advance — Present Continuous for future.' },
        ],
      },
    ],
  },
  {
    id: 'prepositions',
    title: 'Prepositions: In, On, At & More',
    subtitle: 'Time and place prepositions demystified',
    category: 'prepositions',
    difficulty: 'intermediate',
    romanianNote: 'Romanian prepositions don\'t map directly to English ones. "La" can mean at/to/in, "pe" can mean on/at, which causes consistent confusion.',
    tips: [
      'AT = a point (at 3pm, at the bus stop, at work).',
      'ON = a surface or day (on the table, on Monday, on TV).',
      'IN = inside or longer period (in a box, in March, in 2020).',
      'Think of them as "zoom levels": IN (large area) → ON (surface/day) → AT (specific point).',
    ],
    sections: [
      {
        heading: 'Prepositions of Time',
        content: 'AT for specific times, ON for days and dates, IN for months/years/seasons and longer periods.',
        examples: [
          { correct: 'at 5 o\'clock / at midnight / at noon', explanation: 'AT — specific clock time.' },
          { correct: 'at the weekend / at Christmas / at Easter', explanation: 'AT — holidays and specific short periods.' },
          { correct: 'on Monday / on 14th March / on New Year\'s Day', explanation: 'ON — days and dates.' },
          { correct: 'in April / in 1999 / in the 21st century', explanation: 'IN — months, years, centuries.' },
          { correct: 'in the morning / in the evening / in the afternoon', explanation: 'IN — parts of the day (except "at night").' },
          { wrong: 'I\'ll see you in Monday.', correct: 'I\'ll see you on Monday.', explanation: 'Days use ON.' },
          { wrong: 'She was born on 1990.', correct: 'She was born in 1990.', explanation: 'Years use IN.' },
        ],
      },
      {
        heading: 'Prepositions of Place',
        content: 'AT for locations/points, ON for surfaces, IN for enclosed spaces.',
        examples: [
          { correct: 'at the bus stop / at the airport / at school', explanation: 'AT — locations, facilities.' },
          { correct: 'on the table / on the wall / on the floor', explanation: 'ON — surfaces.' },
          { correct: 'in the box / in the room / in Bucharest', explanation: 'IN — enclosed spaces, cities, countries.' },
          { wrong: 'She is at home right now? She is in home.', correct: 'She is at home right now.', explanation: '"At home" is a fixed expression.' },
          { wrong: 'I live in the centre on the city.', correct: 'I live in the centre of the city.', explanation: '"Centre of" not "centre on".' },
        ],
      },
      {
        heading: 'Tricky Prepositions',
        content: 'Some prepositions are fixed with certain words and must be memorized.',
        examples: [
          { correct: 'interested in / good at / afraid of / depends on', explanation: 'Fixed adjective + preposition combinations.' },
          { correct: 'listen to / wait for / look at / look for', explanation: 'Fixed verb + preposition combinations.' },
          { wrong: 'She is good to English.', correct: 'She is good at English.', explanation: '"Good at" — not "good to/in".' },
          { wrong: 'I am waiting you.', correct: 'I am waiting for you.', explanation: '"Wait for" — the preposition is required.' },
          { wrong: 'It depends of you.', correct: 'It depends on you.', explanation: '"Depends on" — fixed collocation.' },
        ],
      },
    ],
  },
  {
    id: 'word-order',
    title: 'Word Order in English',
    subtitle: 'Why English sentences must follow a strict order',
    category: 'word-order',
    difficulty: 'intermediate',
    romanianNote: 'Romanian has flexible word order (SVO, OVS, VSO all possible). English is strictly SVO. Moving words around changes the meaning or makes it ungrammatical.',
    tips: [
      'Basic order: Subject → Verb → Object (never move the verb to the end).',
      'Adverbs of frequency go BEFORE the main verb but AFTER "to be".',
      'Adjectives go before the noun, in a specific order (opinion-size-age-shape-colour-origin-material).',
      'Questions require subject-auxiliary inversion: "Do you…?" not "You do…?"',
    ],
    sections: [
      {
        heading: 'Subject-Verb-Object (SVO)',
        content: 'English follows strict SVO order. The verb always comes after the subject.',
        examples: [
          { wrong: 'Yesterday went I to the market.', correct: 'Yesterday, I went to the market.', explanation: 'Subject (I) must come before verb (went). Time adverbials go to the front or end, not between.' },
          { wrong: 'My mother makes always dinner at 7.', correct: 'My mother always makes dinner at 7.', explanation: 'Frequency adverbs go before the main verb.' },
          { wrong: 'She is never late. They never are on time.', correct: 'She is never late. They are never on time.', explanation: 'Frequency adverbs come AFTER "be" but before other verbs.' },
        ],
      },
      {
        heading: 'Adjective Order',
        content: 'When you use multiple adjectives, they must follow a specific sequence.',
        examples: [
          { wrong: 'A Italian little old car.', correct: 'A lovely little old Italian sports car.', explanation: 'Order: opinion → size → age → shape → colour → origin → material.' },
          { correct: 'She has beautiful long brown hair.', explanation: 'Opinion (beautiful) → length (long) → colour (brown).' },
          { wrong: 'He wore a leather brown jacket.', correct: 'He wore a brown leather jacket.', explanation: 'Colour before material.' },
        ],
      },
      {
        heading: 'Question Formation',
        content: 'Questions in English require auxiliary verbs and inversion.',
        examples: [
          { wrong: 'You like pizza?', correct: 'Do you like pizza?', explanation: 'Yes/No questions need "do/does/did" or another auxiliary.' },
          { wrong: 'Where you live?', correct: 'Where do you live?', explanation: 'Wh-questions also need auxiliary inversion.' },
          { wrong: 'What means this word?', correct: 'What does this word mean?', explanation: '"Mean" needs "does" — the main verb goes to the end.' },
          { correct: 'What time does the film start?', explanation: 'Standard question: Wh-word → auxiliary → subject → main verb.' },
        ],
      },
      {
        heading: 'Indirect Objects',
        content: 'When a verb has two objects, order matters.',
        examples: [
          { correct: 'She gave me a book. / She gave a book to me.', explanation: 'Both are correct. "Me" (indirect) before "a book" (direct) OR "to me" after.' },
          { wrong: 'She gave to me the book.', correct: 'She gave me the book. / She gave the book to me.', explanation: 'Don\'t put "to + pronoun" between verb and direct object when using this structure.' },
        ],
      },
    ],
  },
  {
    id: 'phrasal-verbs',
    title: 'Phrasal Verbs',
    subtitle: 'The secret language of native speakers',
    category: 'phrasal-verbs',
    difficulty: 'advanced',
    romanianNote: 'Romanian doesn\'t have phrasal verbs — these are uniquely English. Romanians often avoid them, making speech sound formal or unnatural.',
    tips: [
      'Phrasal verbs are not optional — native speakers use them constantly.',
      'The same verb changes meaning completely with different particles (give up, give in, give away).',
      'Some are separable (turn the TV off / turn off the TV), some are inseparable (look after).',
      'Learn them in context, not as isolated words.',
    ],
    sections: [
      {
        heading: 'Essential Phrasal Verbs',
        content: 'These 20 phrasal verbs cover most everyday situations.',
        examples: [
          { correct: 'give up — to stop trying', explanation: '"Don\'t give up — you\'re almost there!"' },
          { correct: 'figure out — to understand/solve', explanation: '"I can\'t figure out how to use this app."' },
          { correct: 'carry on — to continue', explanation: '"Please carry on — don\'t stop for me."' },
          { correct: 'bring up — to raise a topic / raise a child', explanation: '"Don\'t bring up politics at dinner."' },
          { correct: 'put off — to postpone', explanation: '"Stop putting off difficult conversations."' },
          { correct: 'take on — to accept a challenge/responsibility', explanation: '"She took on a new project."' },
          { correct: 'come across — to find/encounter by chance', explanation: '"I came across a great article yesterday."' },
          { correct: 'look into — to investigate', explanation: '"We\'ll look into the problem immediately."' },
        ],
      },
      {
        heading: 'Separable vs Inseparable',
        content: 'With separable phrasal verbs, an object pronoun must go between the verb and particle.',
        examples: [
          { correct: 'Turn the TV off. / Turn off the TV. / Turn it off.', explanation: '"Turn off" is separable. Pronoun (it) must go in the middle.' },
          { wrong: 'Turn off it.', correct: 'Turn it off.', explanation: 'Pronouns can\'t follow the particle with separable verbs.' },
          { correct: 'She\'s looking after her grandmother.', explanation: '"Look after" is inseparable — object always comes after both words.' },
          { wrong: 'She\'s looking her grandmother after.', correct: 'She\'s looking after her grandmother.', explanation: 'Can\'t separate "look after".' },
        ],
      },
    ],
  },
  {
    id: 'false-friends',
    title: 'False Friends: Romanian vs English',
    subtitle: 'Words that look the same but mean something different',
    category: 'false-friends',
    difficulty: 'intermediate',
    romanianNote: 'Because Romanian and English share many Latin roots, many words look similar but have different meanings. These are called "false friends" and cause embarrassing mistakes!',
    tips: [
      'When a word looks Romanian, don\'t assume it means the same in English.',
      '"Eventually" means "in the end/finally", NOT "possibly" (that\'s "possibly" or "perhaps").',
      '"Sympathetic" means "understanding/compassionate", NOT "nice/pleasant" (that\'s "likeable" or "nice").',
      'Always check a new word in context, not just by its appearance.',
    ],
    sections: [
      {
        heading: 'Common False Friends',
        content: 'These pairs trip up Romanian speakers constantly.',
        examples: [
          { romanian: 'eventual = possibly/perhaps', wrong: 'I will eventually come (meaning: maybe I\'ll come)', correct: 'I might come. / Possibly, I\'ll come.', explanation: '"Eventually" = in the end, after a long time. "Eventual" = final (e.g. "the eventual winner").' },
          { romanian: 'simpatic = nice/likeable', wrong: 'He is so sympathetic!', correct: 'He is so likeable! / He is such a nice person!', explanation: '"Sympathetic" = showing compassion for someone\'s problems, not just being nice.' },
          { romanian: 'nervos = angry/irritated', wrong: 'I am very nervous about his behaviour.', correct: 'I am very annoyed/irritated/angry about his behaviour.', explanation: '"Nervous" = anxious, worried — not angry.' },
          { romanian: 'sensibil = sensitive/emotional', wrong: 'She is a sensible person (meaning: emotional)', correct: 'She is a sensitive person.', explanation: '"Sensible" = reasonable, practical. "Sensitive" = easily affected emotionally.' },
          { romanian: 'actual = current/present', wrong: 'The actual situation is difficult.', correct: 'The current situation is difficult.', explanation: '"Actual" = real, genuine. "Current" = existing now.' },
          { romanian: 'a ignora = to not notice', wrong: 'He ignored me (meaning: he didn\'t notice me)', correct: 'He didn\'t notice me. / He paid no attention to me.', explanation: '"Ignore" implies a deliberate choice to not respond to someone you\'ve noticed.' },
        ],
      },
    ],
  },
  {
    id: 'conditionals',
    title: 'Conditional Sentences',
    subtitle: 'If clauses, wishes and hypotheticals',
    category: 'conditionals',
    difficulty: 'advanced',
    romanianNote: 'Romanian conditionals use subjunctive mood. English uses modal verbs (would/could/might) instead — the pattern is different but logical once you see it.',
    tips: [
      'Zero conditional: "If you heat water, it boils." — facts, always true.',
      'First conditional: "If I study, I will pass." — real future possibility.',
      'Second conditional: "If I studied more, I would pass." — hypothetical present/future.',
      'Third conditional: "If I had studied, I would have passed." — impossible past.',
    ],
    sections: [
      {
        heading: 'First Conditional — Real Possibility',
        content: 'If + Present Simple → will/can/may + infinitive. Used for real, likely future situations.',
        examples: [
          { correct: 'If it rains tomorrow, we will stay home.', explanation: 'Real possibility — rain is likely.' },
          { correct: 'If you press that button, the alarm will go off.', explanation: 'Cause and effect — present → future.' },
          { wrong: 'If it will rain, we will cancel.', correct: 'If it rains, we will cancel.', explanation: 'Never use "will" in the if-clause.' },
        ],
      },
      {
        heading: 'Second Conditional — Hypothetical Present/Future',
        content: 'If + Past Simple → would/could + infinitive. Used for unreal or unlikely situations.',
        examples: [
          { correct: 'If I had more time, I would learn piano.', explanation: 'Hypothetical — I don\'t have much time right now.' },
          { correct: 'If I were you, I would apologise.', explanation: '"Were" (not "was") in formal/written English for second conditional.' },
          { wrong: 'If I would have money, I would travel.', correct: 'If I had money, I would travel.', explanation: 'Never use "would" in the if-clause.' },
        ],
      },
      {
        heading: 'Third Conditional — Impossible Past',
        content: 'If + Past Perfect → would have + past participle. Used for regrets and past hypotheticals.',
        examples: [
          { correct: 'If I had known, I would have called you.', explanation: 'I didn\'t know, so I didn\'t call — past regret.' },
          { correct: 'If she had left earlier, she wouldn\'t have missed the train.', explanation: 'She didn\'t leave early, and she missed the train.' },
          { wrong: 'If I would have known, I would have come.', correct: 'If I had known, I would have come.', explanation: 'Past Perfect in the if-clause, not "would have".' },
        ],
      },
    ],
  },
  {
    id: 'writing',
    title: 'Writing with Precision & Style',
    subtitle: 'From correct to compelling',
    category: 'writing',
    difficulty: 'advanced',
    romanianNote: 'Romanian writing tends to be more ornate and complex. English writing values clarity, concision, and directness — especially in professional contexts.',
    tips: [
      'Use active voice: "I wrote the report" not "The report was written by me".',
      'Vary sentence length — short sentences create impact, longer ones provide detail.',
      'Start with the most important information (inverted pyramid style).',
      'Replace vague words: "nice", "good", "bad" with specific alternatives.',
      'Use transition words to guide your reader: however, furthermore, as a result.',
    ],
    sections: [
      {
        heading: 'Formal vs Informal Register',
        content: 'English has clear rules about when to be formal or informal.',
        examples: [
          { wrong: 'Hey, I wanna ask about the job.', correct: 'I am writing to enquire about the position advertised.', explanation: 'Professional emails need formal language.' },
          { wrong: 'Thanks a lot for your help!!!', correct: 'Thank you for your assistance.', explanation: 'Formal register — no exclamation marks, no contractions.' },
          { correct: 'I was wondering if you could help me with…', explanation: 'Polite, indirect phrasing is more professional than "Can you help me?".' },
        ],
      },
      {
        heading: 'Hedging and Softening',
        content: 'English uses hedging language to sound more professional and less aggressive.',
        examples: [
          { wrong: 'This idea is wrong.', correct: 'This approach may have some limitations.', explanation: 'Hedging makes criticism more professional.' },
          { correct: 'It seems that… / There appears to be… / It could be argued that…', explanation: 'Academic and professional hedging phrases.' },
          { correct: 'I was hoping you could… / Would it be possible to…', explanation: 'Polite requests using past continuous or "would".' },
        ],
      },
      {
        heading: 'Linking Ideas',
        content: 'Connectors and discourse markers give your writing flow and coherence.',
        examples: [
          { correct: 'however / nevertheless / on the other hand', explanation: 'Contrast.' },
          { correct: 'furthermore / in addition / moreover', explanation: 'Adding information.' },
          { correct: 'as a result / consequently / therefore / thus', explanation: 'Showing consequence.' },
          { correct: 'for instance / for example / such as / to illustrate', explanation: 'Giving examples.' },
          { correct: 'in conclusion / to sum up / all in all / overall', explanation: 'Concluding.' },
        ],
      },
    ],
  },
];

export const lessonCategories = [
  { id: 'articles', label: 'Articles', icon: '📖', color: 'bg-blue-100 text-blue-700' },
  { id: 'tenses', label: 'Verb Tenses', icon: '⏰', color: 'bg-purple-100 text-purple-700' },
  { id: 'prepositions', label: 'Prepositions', icon: '📍', color: 'bg-green-100 text-green-700' },
  { id: 'word-order', label: 'Word Order', icon: '🔤', color: 'bg-yellow-100 text-yellow-700' },
  { id: 'phrasal-verbs', label: 'Phrasal Verbs', icon: '💬', color: 'bg-orange-100 text-orange-700' },
  { id: 'false-friends', label: 'False Friends', icon: '⚠️', color: 'bg-red-100 text-red-700' },
  { id: 'conditionals', label: 'Conditionals', icon: '🔀', color: 'bg-indigo-100 text-indigo-700' },
  { id: 'writing', label: 'Writing', icon: '✍️', color: 'bg-pink-100 text-pink-700' },
];
