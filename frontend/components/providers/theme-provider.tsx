'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { useSettings } from '@/hooks/useSettings';

type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const { data: settings } = useSettings();
  const [theme, setTheme] = useState<Theme>('light');

  useEffect(() => {
    // 設定からテーマを取得
    if (settings?.theme) {
      setTheme(settings.theme as Theme);
    }
  }, [settings?.theme]);

  useEffect(() => {
    // ルート要素にテーマクラスを適用
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
