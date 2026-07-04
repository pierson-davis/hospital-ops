import { useEffect } from 'react';
import { useProgressStore } from '../stores/useProgressStore';

/** Call this on app load to check/update the streak */
export function useStreak() {
  const streak = useProgressStore((s) => s.streak);
  const lastActiveDate = useProgressStore((s) => s.lastActiveDate);

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    if (lastActiveDate && lastActiveDate !== today) {
      // Check if streak should reset (more than 1 day gap)
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split('T')[0];

      if (lastActiveDate !== yesterdayStr && lastActiveDate !== today) {
        // Streak broken — will reset on next study session
      }
    }
  }, [lastActiveDate]);

  return streak;
}
