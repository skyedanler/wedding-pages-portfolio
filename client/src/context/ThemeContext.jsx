import { createContext, useContext, useState } from "react";

const THEMES = {
  theirs: {
    background: "cream",
    text: "#070b42",
    accent: "#d2691e",
    backgroundImage: 'url("/images/their-background.svg")',
  },
  his: {
    background: "#d9e7fc",
    text: "#a3650d",
    accent: "#bf760f",
    backgroundImage: 'url("/images/his-background.svg")',
  },
  hers: {
    background: "#f7cd92",
    text: "#030626",
    accent: "#3354b8",
    backgroundImage: 'url("/images/her-background.svg")',
  },
};

const ThemeContext = createContext(null);

export function ThemeProvider({ children, defaultTheme = "theirs" }) {
  const [themeName, setThemeName] = useState(defaultTheme);
  const currentTheme = THEMES[themeName] ?? THEMES.theirs;

  return (
    <ThemeContext.Provider
      value={{
        themeName,
        setThemeName,
        themes: Object.keys(THEMES),
        currentTheme,
      }}
    >
      <div
        className="theme-wrapper"
        style={{
          "--background": currentTheme.background,
          "--background-image": currentTheme.backgroundImage,
          "--text": currentTheme.text,
          "--accent": currentTheme.accent,
          backgroundColor: "var(--background)",
          color: "var(--text)",
        }}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside ThemeProvider");
  return ctx;
}
