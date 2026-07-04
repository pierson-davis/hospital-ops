// ============ DOMAIN & CONTENT TYPES ============

export type DomainId =
  | 'clinical-operations'
  | 'regulatory-compliance'
  | 'workforce-management'
  | 'revenue-cycle'
  | 'strategic-finance'
  | 'quality-safety'
  | 'facilities-technology';

export interface Domain {
  id: DomainId;
  name: string;
  shortName: string;
  color: string;
  weight: number;
  icon: string; // Lucide icon name
  topics: Topic[];
}

export interface Topic {
  id: string;
  domainId: DomainId;
  title: string;
  description: string;
  lessons: Lesson[];
}

export interface Lesson {
  id: string;
  topicId: string;
  title: string;
  type: 'learn' | 'practice' | 'checkpoint';
  items: LessonItem[];
}

export type LessonItem = LearnSlide | Question;

// ============ LEARN SLIDES ============

export interface LearnSlide {
  kind: 'slide';
  id: string;
  title: string;
  content: string; // Markdown-ish text
  visual?: SlideVisual;
  keyTakeaway?: string;
  checkQuestion?: Question; // Optional inline comprehension check
}

export type SlideVisual =
  | { type: 'diagram'; data: Record<string, unknown> }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'list'; items: string[]; ordered?: boolean }
  | { type: 'comparison'; left: { label: string; items: string[] }; right: { label: string; items: string[] } }
  | { type: 'formula'; expression: string; variables: Record<string, string> };

// ============ QUESTIONS ============

export type QuestionType =
  | 'multiple-choice'
  | 'true-false'
  | 'fill-blank'
  | 'drag-drop'
  | 'matching'
  | 'scenario';

export interface Question {
  kind: 'question';
  id: string;
  type: QuestionType;
  prompt: string;
  explanation: string;
  difficulty: 1 | 2 | 3;
  tags: string[];
  // Type-specific fields
  options?: string[];
  correctAnswer: string | string[] | number;
  matchPairs?: { term: string; definition: string }[];
  categories?: { name: string; items: string[] }[];
  scenarioContext?: string;
  followUp?: Question[];
  tolerance?: number; // For fill-blank numeric answers
}

// ============ USER PROGRESS ============

export interface QuestionAttempt {
  questionId: string;
  lessonId: string;
  correct: boolean;
  timestamp: number;
  answer: string | string[] | number;
}

export interface TopicMastery {
  topicId: string;
  totalAttempts: number;
  correctAttempts: number;
  lastStudied: number; // timestamp
  // SM-2 spaced repetition fields
  easeFactor: number; // starts at 2.5
  interval: number; // days until next review
  nextReview: number; // timestamp
}

export interface LessonCompletion {
  lessonId: string;
  completedAt: number;
  score: number; // 0-100
  totalQuestions: number;
  correctAnswers: number;
}

export interface ExamResult {
  completedAt: number;
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  timeSpentMs: number;
  domainScores: Record<DomainId, { correct: number; total: number }>;
}

export interface UserProgress {
  lessonCompletions: Record<string, LessonCompletion>;
  topicMastery: Record<string, TopicMastery>;
  questionAttempts: QuestionAttempt[];
  examResults: ExamResult[];
  streak: {
    current: number;
    longest: number;
    lastStudyDate: string; // YYYY-MM-DD
  };
  totalStudyTimeMs: number;
  lessonsCompletedToday: number;
  lastActiveDate: string; // YYYY-MM-DD
}

export interface UserSettings {
  dailyGoal: number; // lessons per day
  darkMode: boolean;
}
