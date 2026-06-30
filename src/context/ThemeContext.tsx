'use client';
import { createContext, useContext, useEffect, useState } from 'react';

export type ThemeName = 'sunshine' | 'ocean' | 'forest' | 'candy' | 'lavender';

export interface Theme {
  name: ThemeName;
  label: string;
  emoji: string;
  vars: {
    '--primary': string;
    '--primary-light': string;
    '--accent': string;
    '--accent-light': string;
    '--bg': string;
    '--bg2': string;
    '--dark': string;
    '--text': string;
    '--text-muted': string;
    '--nav-bg': string;
    '--nav-active-bg': string;
    '--nav-active-color': string;
    '--btn-shadow': string;
  };
}

export const THEMES: Theme[] = [
  {
    name: 'sunshine',
    label: 'Sunshine',
    emoji: '☀️',
    vars: {
      '--primary': '#FF6B35',
      '--primary-light': '#FFF3EE',
      '--accent': '#FFD93D',
      '--accent-light': '#FFFBE6',
      '--bg': '#FFF9F0',
      '--bg2': '#FFF3E0',
      '--dark': '#1A1A2E',
      '--text': '#1A1A2E',
      '--text-muted': '#666',
      '--nav-bg': '#ffffff',
      '--nav-active-bg': '#FFF3EE',
      '--nav-active-color': '#FF6B35',
      '--btn-shadow': 'rgba(255,107,53,0.4)',
    },
  },
  {
    name: 'ocean',
    label: 'Ocean',
    emoji: '🌊',
    vars: {
      '--primary': '#0077B6',
      '--primary-light': '#E0F4FF',
      '--accent': '#00B4D8',
      '--accent-light': '#CCEEFF',
      '--bg': '#F0F8FF',
      '--bg2': '#E0F2FE',
      '--dark': '#03045E',
      '--text': '#03045E',
      '--text-muted': '#4a6080',
      '--nav-bg': '#ffffff',
      '--nav-active-bg': '#E0F4FF',
      '--nav-active-color': '#0077B6',
      '--btn-shadow': 'rgba(0,119,182,0.35)',
    },
  },
  {
    name: 'forest',
    label: 'Forest',
    emoji: '🌿',
    vars: {
      '--primary': '#2D6A4F',
      '--primary-light': '#E8F5E9',
      '--accent': '#52B788',
      '--accent-light': '#D8F3DC',
      '--bg': '#F1F8F4',
      '--bg2': '#E8F5E9',
      '--dark': '#1B2E22',
      '--text': '#1B2E22',
      '--text-muted': '#4a6a55',
      '--nav-bg': '#ffffff',
      '--nav-active-bg': '#E8F5E9',
      '--nav-active-color': '#2D6A4F',
      '--btn-shadow': 'rgba(45,106,79,0.35)',
    },
  },
  {
    name: 'candy',
    label: 'Candy',
    emoji: '🍭',
    vars: {
      '--primary': '#D63384',
      '--primary-light': '#FCE4EC',
      '--accent': '#FF6FB4',
      '--accent-light': '#FFE8F4',
      '--bg': '#FFF0F6',
      '--bg2': '#FCE4EC',
      '--dark': '#3D0022',
      '--text': '#3D0022',
      '--text-muted': '#884060',
      '--nav-bg': '#ffffff',
      '--nav-active-bg': '#FCE4EC',
      '--nav-active-color': '#D63384',
      '--btn-shadow': 'rgba(214,51,132,0.35)',
    },
  },
  {
    name: 'lavender',
    label: 'Lavender',
    emoji: '🔮',
    vars: {
      '--primary': '#8B5CF6',
      '--primary-light': '#F5F3FF',
      '--accent': '#EC4899',
      '--accent-light': '#FDF2F8',
      '--bg': '#FAF5FF',
      '--bg2': '#F3E8FF',
      '--dark': '#2E1065',
      '--text': '#2E1065',
      '--text-muted': '#6D28D9',
      '--nav-bg': '#ffffff',
      '--nav-active-bg': '#F5F3FF',
      '--nav-active-color': '#8B5CF6',
      '--btn-shadow': 'rgba(139,92,246,0.35)',
    },
  },
];

interface ThemeContextValue {
  theme: Theme;
  setTheme: (name: ThemeName) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: THEMES[0],
  setTheme: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [themeName, setThemeName] = useState<ThemeName>('sunshine');

  useEffect(() => {
    const saved = localStorage.getItem('sk-theme') as ThemeName | null;
    if (saved && THEMES.find(t => t.name === saved)) {
      setThemeName(saved);
    }
  }, []);

  const theme = THEMES.find(t => t.name === themeName) ?? THEMES[0];

  useEffect(() => {
    const root = document.documentElement;
    Object.entries(theme.vars).forEach(([k, v]) => root.style.setProperty(k, v));
  }, [theme]);

  const setTheme = (name: ThemeName) => {
    setThemeName(name);
    localStorage.setItem('sk-theme', name);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
