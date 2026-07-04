import { useMemo } from 'react';
import { useProgressStore } from '../stores/useProgressStore';
import { allTopics } from '../data/allTopics';
import type { Topic } from '../types';

/** Returns topics due for review based on SM-2 spaced repetition */
export function useSpacedRepetition(): Topic[] {
  const topicMastery = useProgressStore((s) => s.topicMastery);
  const now = Date.now();

  return useMemo(() => {
    return allTopics.filter((topic) => {
      const mastery = topicMastery[topic.id];
      if (!mastery || mastery.totalAttempts === 0) return false;
      return mastery.nextReview <= now;
    }).sort((a, b) => {
      const ma = topicMastery[a.id];
      const mb = topicMastery[b.id];
      return (ma?.nextReview || 0) - (mb?.nextReview || 0);
    });
  }, [topicMastery, now]);
}
