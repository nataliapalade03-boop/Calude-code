import type { QuizQuestion } from '../types';

export const quizQuestions: QuizQuestion[] = [
  // Articles
  {
    id: 'q1', type: 'multiple-choice', category: 'Articles',
    question: 'Choose the correct sentence:',
    options: [
      'She is the engineer.',
      'She is an engineer.',
      'She is engineer.',
      'She is a engineers.',
    ],
    correctAnswer: 1,
    explanation: 'Use "an" (indefinite article) before a vowel sound and when referring to a profession for the first time — one of many engineers.',
  },
  {
    id: 'q2', type: 'multiple-choice', category: 'Articles',
    question: 'I love ___ nature.',
    options: ['a', 'an', 'the', '— (no article)'],
    correctAnswer: 3,
    explanation: 'General concepts (nature, music, life, love) don\'t take articles when used in general statements.',
  },
  {
    id: 'q3', type: 'fill-blank', category: 'Articles',
    question: 'Fill in the blank: "I read ___ interesting article. ___ article was about climate change."',
    options: ['a / The', 'the / The', 'a / A', 'an / An'],
    correctAnswer: 0,
    explanation: 'First mention → "a/an". Second mention (now we know which article) → "the".',
  },
  {
    id: 'q4', type: 'error-spot', category: 'Articles',
    question: 'Find the mistake: "The Romania is a beautiful country in the Eastern Europe."',
    options: [
      '"The Romania" should be "Romania"',
      '"a beautiful country" should be "the beautiful country"',
      '"the Eastern Europe" is correct',
      'No mistake',
    ],
    correctAnswer: 0,
    explanation: 'Country names don\'t take "the" (exceptions: the USA, the UK, the Netherlands). Also "the Eastern Europe" should be "Eastern Europe".',
  },
  // Tenses
  {
    id: 'q5', type: 'multiple-choice', category: 'Tenses',
    question: 'Choose the correct tense: "I ___ him yesterday."',
    options: ['have seen', 'have saw', 'saw', 'see'],
    correctAnswer: 2,
    explanation: '"Yesterday" is a specific past time → Past Simple. Never use Present Perfect with specific time expressions like yesterday, last week, in 2020.',
  },
  {
    id: 'q6', type: 'multiple-choice', category: 'Tenses',
    question: '"___ you ever ___ sushi?"',
    options: ['Did / eat', 'Have / eaten', 'Do / eat', 'Were / eating'],
    correctAnswer: 1,
    explanation: '"Ever" in the context of life experience → Present Perfect. "Have you ever eaten?"',
  },
  {
    id: 'q7', type: 'fill-blank', category: 'Tenses',
    question: 'She ___ (work) here since 2019.',
    options: ['works', 'worked', 'has worked', 'is working'],
    correctAnswer: 2,
    explanation: '"Since" with a point in the past + action that continues to now → Present Perfect.',
  },
  {
    id: 'q8', type: 'error-spot', category: 'Tenses',
    question: 'Find the mistake: "I am knowing the answer to your question."',
    options: [
      '"am knowing" should be "know"',
      '"the answer" should be "an answer"',
      '"your question" should be "the question"',
      'No mistake',
    ],
    correctAnswer: 0,
    explanation: '"Know" is a stative verb — it describes a state, not an action. Stative verbs (know, believe, understand, love, hate) don\'t use continuous forms.',
  },
  // Prepositions
  {
    id: 'q9', type: 'multiple-choice', category: 'Prepositions',
    question: 'I was born ___ 1995.',
    options: ['at', 'on', 'in', 'during'],
    correctAnswer: 2,
    explanation: 'Years use "in": in 1995, in 2024. ON is for days and dates. AT is for specific times.',
  },
  {
    id: 'q10', type: 'multiple-choice', category: 'Prepositions',
    question: 'She is very good ___ mathematics.',
    options: ['in', 'on', 'at', 'with'],
    correctAnswer: 2,
    explanation: '"Good at" is a fixed collocation. You are good AT a skill/subject.',
  },
  {
    id: 'q11', type: 'multiple-choice', category: 'Prepositions',
    question: 'The meeting is ___ Monday ___ 10am.',
    options: ['in / at', 'on / at', 'on / in', 'at / on'],
    correctAnswer: 1,
    explanation: 'ON for days (on Monday), AT for specific times (at 10am).',
  },
  // Word Order
  {
    id: 'q12', type: 'error-spot', category: 'Word Order',
    question: 'Find the mistake: "She always is late for work."',
    options: [
      '"always is" should be "is always"',
      '"late for" should be "late to"',
      '"for work" should be "to work"',
      'No mistake',
    ],
    correctAnswer: 0,
    explanation: 'Frequency adverbs (always, never, often, usually) come AFTER the verb "be" but before main verbs. "She is always late."',
  },
  {
    id: 'q13', type: 'multiple-choice', category: 'Word Order',
    question: 'Reorder: "go / does / to / she / work / How"',
    options: [
      'How she goes to work?',
      'How does she go to work?',
      'How go does she to work?',
      'She does go to work how?',
    ],
    correctAnswer: 1,
    explanation: 'Wh- questions: Wh-word + auxiliary (does) + subject (she) + main verb (go). "How does she go to work?"',
  },
  // False Friends
  {
    id: 'q14', type: 'multiple-choice', category: 'False Friends',
    question: '"Eventually" means:',
    options: [
      'Possibly / perhaps',
      'In the end / finally (after a long time)',
      'Currently / at the moment',
      'Suddenly',
    ],
    correctAnswer: 1,
    explanation: '"Eventually" = after a long time, in the end. It does NOT mean "possibly". For "possibly" use "maybe", "perhaps", or "possibly".',
  },
  {
    id: 'q15', type: 'multiple-choice', category: 'False Friends',
    question: '"Sensible" means:',
    options: [
      'Sensitive / emotional',
      'Reasonable / practical',
      'Sensory / relating to senses',
      'Sympathetic / caring',
    ],
    correctAnswer: 1,
    explanation: '"Sensible" = reasonable, showing good judgement. "Sensitive" = easily affected emotionally. These are classic false friends for Romanian speakers.',
  },
  // Conditionals
  {
    id: 'q16', type: 'error-spot', category: 'Conditionals',
    question: 'Find the mistake: "If I would have more money, I would travel more."',
    options: [
      '"would have" in the if-clause should be "had"',
      '"would travel" should be "will travel"',
      '"more money" should be "much money"',
      'No mistake',
    ],
    correctAnswer: 0,
    explanation: 'Second conditional: If + Past Simple → would + infinitive. NEVER use "would" in the if-clause. Correct: "If I had more money, I would travel more."',
  },
  {
    id: 'q17', type: 'multiple-choice', category: 'Conditionals',
    question: '"If she ___ earlier, she ___ the train."',
    options: [
      'left / wouldn\'t miss',
      'had left / wouldn\'t have missed',
      'would leave / wouldn\'t miss',
      'leaves / won\'t miss',
    ],
    correctAnswer: 1,
    explanation: 'Third conditional (impossible past): If + Past Perfect → would have + past participle. She didn\'t leave early, so she missed the train — past regret.',
  },
  // Writing
  {
    id: 'q18', type: 'multiple-choice', category: 'Writing',
    question: 'Which sentence is more appropriate in a formal email?',
    options: [
      'Hey! Just wanted to know if the job is still available??',
      'I am writing to enquire whether the position is still available.',
      'I wanna ask about the job vacancy.',
      'Can you tell me if there\'s a job for me?',
    ],
    correctAnswer: 1,
    explanation: 'Formal emails use: no contractions, no slang, indirect/polite phrasing ("I am writing to enquire"), formal vocabulary ("position" not "job").',
  },
  {
    id: 'q19', type: 'multiple-choice', category: 'Writing',
    question: 'Which transition word best fills the gap? "The project was late. ___, the final result was excellent."',
    options: ['Therefore', 'Nevertheless', 'Furthermore', 'For instance'],
    correctAnswer: 1,
    explanation: '"Nevertheless" = despite what was just said. It shows contrast and concession. "Therefore" = because of that. "Furthermore" = adding info. "For instance" = giving examples.',
  },
];
