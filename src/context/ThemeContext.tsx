import React, { createContext, useContext, useEffect, useState } from 'react';

export type ThemeMode = 'light' | 'dark';

export type FolderColorKey =
  | 'blue'
  | 'manila'
  | 'sage'
  | 'taupe'
  | 'coral'
  | 'violet'
  | 'obsidian'
  | 'multi';

export interface FolderThemeAssets {
  backImg: string;
  frontImg: string;
  frontShadow: string;
  textColorLight: string;
  textColorDark: string;
}

export const FOLDER_THEMES: Record<
  FolderColorKey,
  {
    name: string;
    dotColor: string;
    badge?: string;
    tagline: string;
    assets?: FolderThemeAssets;
  }
> = {
  blue: {
    name: 'Slate Blue',
    dotColor: '#38bdf8',
    badge: 'Recommended',
    tagline: 'macOS Classic • Perfect balance in Light & Dark',
    assets: {
      backImg: 'https://framerusercontent.com/images/gn1Pt8BlqnqCQl3jrG0qczqEWCo.png?width=633&height=565',
      frontImg: 'https://framerusercontent.com/images/G7fs9zZdCYZJpH0DdlPk7Wy7B8.png?width=636&height=444',
      frontShadow:
        'rgba(11, 112, 167, 0.3) 0px -5.38513px 21.5405px 0px inset, rgba(255, 255, 255, 0.2) 0px 1.00971px 1.00971px 0px inset, rgba(0, 132, 205, 0.5) 0px -2.69257px 10.7703px 0px',
      textColorLight: 'rgb(30, 110, 150)',
      textColorDark: 'rgb(186, 230, 253)',
    },
  },
  manila: {
    name: 'Warm Manila',
    dotColor: '#f59e0b',
    badge: 'Archival',
    tagline: 'Designer Amber • Physical studio folder aesthetic',
    assets: {
      backImg: 'https://framerusercontent.com/images/4LAiDtrIs6RX85z5fTe5MNqF5J4.png?width=633&height=532',
      frontImg: 'https://framerusercontent.com/images/OineR904JRwsrSugFXgIcbmLOS0.png?width=633&height=442',
      frontShadow:
        'rgba(182, 144, 5, 0.5) 0px -4.21875px 16.875px 0px inset, rgba(255, 255, 255, 0.3) 0px 0.791016px 1.05469px 0px inset, rgb(255, 209, 46) 0px -2.10938px 8.4375px 0px',
      textColorLight: 'rgb(140, 100, 0)',
      textColorDark: 'rgb(254, 240, 138)',
    },
  },
  sage: {
    name: 'Nordic Sage',
    dotColor: '#10b981',
    tagline: 'Organic Tech • Fresh emerald glow in both modes',
    assets: {
      backImg: 'https://framerusercontent.com/images/nQYCclKiQubS1tIKlzSTztqyk.png?width=633&height=532',
      frontImg: 'https://framerusercontent.com/images/NJ3BHAIvDbUCZSwTT0KKs3DOz44.png?width=633&height=442',
      frontShadow:
        'rgba(0, 132, 69, 0.3) 0px -4.21875px 16.875px 0px inset, rgba(255, 255, 255, 0.3) 0px 0.791016px 1.05469px 0px inset, rgb(7, 158, 88) 0px -2.10938px 8.4375px 0px',
      textColorLight: 'rgb(25, 110, 65)',
      textColorDark: 'rgb(167, 243, 208)',
    },
  },
  taupe: {
    name: 'Sandstone Taupe',
    dotColor: '#b49280',
    tagline: 'Architectural • Understated luxury paper tone',
    assets: {
      backImg: 'https://framerusercontent.com/images/gE5hVSnkdzrM9bcrXbAwJSHk.png?width=633&height=532',
      frontImg: 'https://framerusercontent.com/images/tS49Qy7jQX8fqy0fs84tmcubLC8.png?width=633&height=442',
      frontShadow:
        'rgba(173, 140, 123, 0.43) 0px -5.38513px 21.5405px 0px inset, rgba(255, 255, 255, 0.2) 0px 1.00971px 1.00971px 0px inset, rgb(180, 146, 128) 0px -2.69257px 10.7703px 0px',
      textColorLight: 'rgb(98, 43, 14)',
      textColorDark: 'rgb(254, 215, 170)',
    },
  },
  coral: {
    name: 'Sunset Coral',
    dotColor: '#f43f5e',
    tagline: 'Creative Agency • High-energy vibrant accent',
    assets: {
      backImg: 'https://framerusercontent.com/images/uUvWxj6FWWXpWdHJhytQDsi6K5w.png?width=633&height=532',
      frontImg: 'https://framerusercontent.com/images/HSftyxKh39qjP7ymD168phpnXCs.png?width=633&height=442',
      frontShadow:
        'rgba(204, 45, 36, 0.5) 0px -4.21875px 16.875px 0px inset, rgba(255, 255, 255, 0.3) 0px 0.791016px 1.05469px 0px inset, rgba(155, 22, 14, 0.5) 0px -2.10938px 8.4375px 0px',
      textColorLight: 'rgb(145, 21, 16)',
      textColorDark: 'rgb(254, 205, 211)',
    },
  },
  violet: {
    name: 'Royal Violet',
    dotColor: '#8b5cf6',
    tagline: 'Digital Product • Modern electric studio purple',
    assets: {
      backImg: 'https://framerusercontent.com/images/aUqoAyQO9UdAAi7HwtNGjcMwHcg.png?width=633&height=532',
      frontImg: 'https://framerusercontent.com/images/2fNrwpQXq0QtZAVvMQG76oS704.png?width=633&height=442',
      frontShadow:
        'rgba(135, 64, 162, 0.4) 0px -4.21875px 16.875px 0px inset, rgba(255, 255, 255, 0.3) 0px 0.791016px 1.05469px 0px inset, rgba(135, 64, 162, 0.5) 0px -2.10938px 8.4375px 0px',
      textColorLight: 'rgb(110, 45, 145)',
      textColorDark: 'rgb(233, 213, 255)',
    },
  },
  obsidian: {
    name: 'Obsidian Graphite',
    dotColor: '#27272a',
    tagline: 'Stealth Minimal • Bold in Light, refined in Dark',
    assets: {
      backImg: 'https://framerusercontent.com/images/LchsmyLxoEUhEeR562oEItu25c.png?width=633&height=532',
      frontImg: 'https://framerusercontent.com/images/wKwwEa4sU0VZBwRkYRYSdwcAA.png?width=633&height=442',
      frontShadow:
        'rgba(0, 0, 0, 0.4) 0px -5.36838px 21.4735px 0px inset, rgba(255, 255, 255, 0.1) 0px 1.00657px 1.00657px 0px inset, rgba(89, 89, 89, 0.5) 0px -2.68419px 10.7368px 0px',
      textColorLight: 'rgb(235, 235, 235)',
      textColorDark: 'rgb(215, 215, 215)',
    },
  },
  multi: {
    name: 'Original Palette',
    dotColor: 'linear-gradient(135deg, #38bdf8, #10b981, #f59e0b, #8b5cf6)',
    tagline: 'Framer Variety • 8 distinct category colors',
  },
};

interface ThemeContextType {
  theme: ThemeMode;
  toggleTheme: () => void;
  folderColor: FolderColorKey;
  setFolderColor: (color: FolderColorKey) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('anderson_theme');
    if (saved === 'dark' || saved === 'light') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  // Permanently locked to Slate Blue
  const folderColor: FolderColorKey = 'blue';

  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;

    if (theme === 'dark') {
      root.classList.add('dark');
      body.classList.add('dark');
      root.style.colorScheme = 'dark';
    } else {
      root.classList.remove('dark');
      body.classList.remove('dark');
      root.style.colorScheme = 'light';
    }

    localStorage.setItem('anderson_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const setFolderColor = (_color?: FolderColorKey) => {
    // Permanently locked to Slate Blue
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, folderColor, setFolderColor }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
