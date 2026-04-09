export interface Lesson {
  id: string;
  title: string;
  subtitle: string;
  category: LessonCategory;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  sections: LessonSection[];
  tips: string[];
  romanianNote?: string;
}

export type LessonCategory =
  | 'articles'
  | 'tenses'
  | 'prepositions'
  | 'word-order'
  | 'phrasal-verbs'
  | 'false-friends'
  | 'conditionals'
  | 'writing';

export interface LessonSection {
  heading: string;
  content: string;
  examples: Example[];
}

export interface Example {
  wrong?: string;
  correct: string;
  explanation?: string;
  romanian?: string;
}

export interface VocabWord {
  id: string;
  word: string;
  pronunciation: string;
  partOfSpeech: string;
  definition: string;
  exampleSentence: string;
  romanian: string;
  category: VocabCategory;
  level: 'B1' | 'B2' | 'C1' | 'C2';
}

export type VocabCategory =
  | 'academic'
  | 'business'
  | 'daily-life'
  | 'emotions'
  | 'technology'
  | 'advanced-verbs'
  | 'idioms'
  | 'collocations';

export interface QuizQuestion {
  id: string;
  type: 'multiple-choice' | 'fill-blank' | 'reorder' | 'error-spot';
  question: string;
  options?: string[];
  correctAnswer: string | number;
  explanation: string;
  category: string;
}

export interface WritingPrompt {
  id: string;
  title: string;
  prompt: string;
  level: 'B1' | 'B2' | 'C1' | 'C2';
  tips: string[];
  sampleAnswer?: string;
  keyVocabulary: string[];
}

export interface UserProgress {
  completedLessons: string[];
  completedQuizzes: string[];
  learnedWords: string[];
  streak: number;
  lastActiveDate: string;
  xp: number;
  writingSubmissions: number;
  quizScores: Record<string, number>;
}

export type CommonMistake = {
  id: string;
  category: string;
  mistake: string;
  correction: string;
  explanation: string;
  romanianReason: string;
  examples: { wrong: string; right: string }[];
};
