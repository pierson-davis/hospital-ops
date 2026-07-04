import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { UserProgress, LessonCompletion, QuestionAttempt, ExamResult, DomainId } from '../types';

const today = () => new Date().toISOString().split('T')[0];

const initialProgress: UserProgress = {
  lessonCompletions: {},
  topicMastery: {},
  questionAttempts: [],
  examResults: [],
  streak: { current: 0, longest: 0, lastStudyDate: '' },
  totalStudyTimeMs: 0,
  lessonsCompletedToday: 0,
  lastActiveDate: '',
};

interface ProgressStore extends UserProgress {
  completeLesson: (completion: LessonCompletion) => void;
  recordAttempt: (attempt: QuestionAttempt) => void;
  updateTopicMastery: (topicId: string, correct: boolean) => void;
  recordExam: (result: ExamResult) => void;
  addStudyTime: (ms: number) => void;
  updateStreak: () => void;
  getTopicMasteryPercent: (topicId: string) => number;
  getDomainMasteryPercent: (domainId: DomainId, topicIds: string[]) => number;
  getExamReadiness: () => number;
  getWeakTopics: (topicIds: string[], count: number) => string[];
  resetProgress: () => void;
}

export const useProgressStore = create<ProgressStore>()(
  persist(
    (set, get) => ({
      ...initialProgress,

      completeLesson: (completion) => {
        const state = get();
        const todayStr = today();
        const lessonsToday = state.lastActiveDate === todayStr
          ? state.lessonsCompletedToday + 1
          : 1;

        set({
          lessonCompletions: {
            ...state.lessonCompletions,
            [completion.lessonId]: completion,
          },
          lessonsCompletedToday: lessonsToday,
          lastActiveDate: todayStr,
        });

        get().updateStreak();
      },

      recordAttempt: (attempt) => {
        set((state) => ({
          questionAttempts: [...state.questionAttempts, attempt],
        }));
      },

      updateTopicMastery: (topicId, correct) => {
        const state = get();
        const existing = state.topicMastery[topicId] || {
          topicId,
          totalAttempts: 0,
          correctAttempts: 0,
          lastStudied: 0,
          easeFactor: 2.5,
          interval: 1,
          nextReview: Date.now(),
        };

        // SM-2 algorithm
        const quality = correct ? 4 : 1; // 0-5 scale, 4=correct easy, 1=wrong
        let newEase = existing.easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
        newEase = Math.max(1.3, newEase);

        let newInterval: number;
        if (!correct) {
          newInterval = 1;
        } else if (existing.interval === 1) {
          newInterval = 6;
        } else {
          newInterval = Math.round(existing.interval * newEase);
        }

        const nextReview = Date.now() + newInterval * 24 * 60 * 60 * 1000;

        set({
          topicMastery: {
            ...state.topicMastery,
            [topicId]: {
              topicId,
              totalAttempts: existing.totalAttempts + 1,
              correctAttempts: existing.correctAttempts + (correct ? 1 : 0),
              lastStudied: Date.now(),
              easeFactor: newEase,
              interval: newInterval,
              nextReview,
            },
          },
        });
      },

      recordExam: (result) => {
        set((state) => ({
          examResults: [...state.examResults, result],
        }));
      },

      addStudyTime: (ms) => {
        set((state) => ({
          totalStudyTimeMs: state.totalStudyTimeMs + ms,
        }));
      },

      updateStreak: () => {
        const state = get();
        const todayStr = today();
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toISOString().split('T')[0];

        let newCurrent: number;
        if (state.streak.lastStudyDate === todayStr) {
          newCurrent = state.streak.current; // Already counted today
        } else if (state.streak.lastStudyDate === yesterdayStr) {
          newCurrent = state.streak.current + 1;
        } else {
          newCurrent = 1;
        }

        set({
          streak: {
            current: newCurrent,
            longest: Math.max(newCurrent, state.streak.longest),
            lastStudyDate: todayStr,
          },
        });
      },

      getTopicMasteryPercent: (topicId) => {
        const mastery = get().topicMastery[topicId];
        if (!mastery || mastery.totalAttempts === 0) return 0;

        const accuracy = mastery.correctAttempts / mastery.totalAttempts;

        // Factor in recency: decay if not studied recently
        const daysSinceStudy = (Date.now() - mastery.lastStudied) / (1000 * 60 * 60 * 24);
        const recencyFactor = Math.max(0.3, 1 - (daysSinceStudy / 30) * 0.5);

        // Factor in volume: need at least a few attempts for high mastery
        const volumeFactor = Math.min(1, mastery.totalAttempts / 10);

        return Math.round(accuracy * recencyFactor * volumeFactor * 100);
      },

      getDomainMasteryPercent: (_domainId, topicIds) => {
        if (topicIds.length === 0) return 0;
        const store = get();
        const total = topicIds.reduce((sum, id) => sum + store.getTopicMasteryPercent(id), 0);
        return Math.round(total / topicIds.length);
      },

      getExamReadiness: () => {
        // Weighted average of domain masteries — would need domain data passed in
        // For now, average all topic masteries
        const state = get();
        const topics = Object.keys(state.topicMastery);
        if (topics.length === 0) return 0;
        const total = topics.reduce((sum, id) => sum + get().getTopicMasteryPercent(id), 0);
        return Math.round(total / topics.length);
      },

      getWeakTopics: (topicIds, count) => {
        const store = get();
        return [...topicIds]
          .sort((a, b) => store.getTopicMasteryPercent(a) - store.getTopicMasteryPercent(b))
          .slice(0, count);
      },

      resetProgress: () => set(initialProgress),
    }),
    {
      name: 'hospital-ops-progress',
    }
  )
);
