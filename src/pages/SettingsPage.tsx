import { useSettingsStore } from '../stores/useSettingsStore';
import { useProgressStore } from '../stores/useProgressStore';
import { useState } from 'react';
import { Button } from '../components/ui/Button';

export function SettingsPage() {
  const settings = useSettingsStore();
  const resetProgress = useProgressStore((s) => s.resetProgress);
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <div className="max-w-lg mx-auto px-4 py-6 space-y-6">
      <h1 className="text-xl font-semibold text-gray-900">Settings</h1>

      {/* Daily Goal */}
      <div>
        <label className="text-sm font-medium text-gray-700 block mb-2">
          Daily Lesson Goal
        </label>
        <div className="flex gap-2">
          {[1, 2, 3, 5, 10].map((n) => (
            <button
              key={n}
              onClick={() => settings.setDailyGoal(n)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                settings.dailyGoal === n
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {n}
            </button>
          ))}
        </div>
        <p className="text-xs text-gray-400 mt-1">Lessons per day</p>
      </div>

      {/* Reset */}
      <div className="pt-6 border-t border-gray-200">
        {!showConfirm ? (
          <Button variant="ghost" onClick={() => setShowConfirm(true)} className="text-red-600 hover:bg-red-50">
            Reset All Progress
          </Button>
        ) : (
          <div className="space-y-2">
            <p className="text-sm text-red-600">Are you sure? This cannot be undone.</p>
            <div className="flex gap-2">
              <Button
                variant="ghost"
                onClick={() => {
                  resetProgress();
                  setShowConfirm(false);
                }}
                className="text-red-600 hover:bg-red-50"
              >
                Yes, Reset
              </Button>
              <Button variant="secondary" onClick={() => setShowConfirm(false)}>
                Cancel
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
