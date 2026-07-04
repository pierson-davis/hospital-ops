import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { UserSettings } from '../types';

interface SettingsStore extends UserSettings {
  setDailyGoal: (goal: number) => void;
  toggleDarkMode: () => void;
}

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set) => ({
      dailyGoal: 3,
      darkMode: false,

      setDailyGoal: (goal) => set({ dailyGoal: goal }),
      toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
    }),
    {
      name: 'hospital-ops-settings',
    }
  )
);
