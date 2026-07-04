import { Flame, Target, BookOpen } from 'lucide-react';
import { useProgressStore } from '../../stores/useProgressStore';
import { useSettingsStore } from '../../stores/useSettingsStore';

export function Header() {
  const streak = useProgressStore((s) => s.streak);
  const lessonsToday = useProgressStore((s) => s.lessonsCompletedToday);
  const lastActiveDate = useProgressStore((s) => s.lastActiveDate);
  const dailyGoal = useSettingsStore((s) => s.dailyGoal);

  const today = new Date().toISOString().split('T')[0];
  const todayLessons = lastActiveDate === today ? lessonsToday : 0;
  const goalProgress = Math.min(1, todayLessons / dailyGoal);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 px-4 py-3">
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-blue-600" />
          <span className="font-semibold text-lg text-gray-900">Hospital Ops</span>
        </div>

        <div className="flex items-center gap-6">
          {/* Streak */}
          <div className="flex items-center gap-1.5" title={`${streak.current} day streak`}>
            <Flame className={`w-5 h-5 ${streak.current > 0 ? 'text-orange-500' : 'text-gray-300'}`} />
            <span className={`text-sm font-medium ${streak.current > 0 ? 'text-orange-600' : 'text-gray-400'}`}>
              {streak.current}
            </span>
          </div>

          {/* Daily Goal */}
          <div className="flex items-center gap-1.5" title={`${todayLessons}/${dailyGoal} lessons today`}>
            <div className="relative w-6 h-6">
              <svg className="w-6 h-6 -rotate-90" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" fill="none" stroke="#e5e7eb" strokeWidth="2.5" />
                <circle
                  cx="12" cy="12" r="10" fill="none"
                  stroke={goalProgress >= 1 ? '#10b981' : '#3b82f6'}
                  strokeWidth="2.5"
                  strokeDasharray={`${goalProgress * 62.8} 62.8`}
                  strokeLinecap="round"
                />
              </svg>
              <Target className="w-3 h-3 text-gray-500 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
            </div>
            <span className="text-sm font-medium text-gray-600">
              {todayLessons}/{dailyGoal}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
