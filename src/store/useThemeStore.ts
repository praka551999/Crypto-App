import { create } from 'zustand';
import { createTheme, ThemeType } from '../theme';

interface ThemeStore {
  isDark: boolean;
  theme: ThemeType;
  toggleTheme: () => void;
  setTheme: (isDark: boolean) => void;
}

export const useThemeStore = create<ThemeStore>(set => ({
  isDark: true, // Default to dark theme like web dashboard
  theme: createTheme(true),
  toggleTheme: () =>
    set(state => {
      const newIsDark = !state.isDark;
      return {
        isDark: newIsDark,
        theme: createTheme(newIsDark),
      };
    }),
  setTheme: (isDark: boolean) =>
    set({
      isDark,
      theme: createTheme(isDark),
    }),
}));
