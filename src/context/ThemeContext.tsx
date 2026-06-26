import { createContext, useState, ReactNode } from "react";

type ThemeType = {
  dark: boolean;
  toggleTheme: () => void;
};

export const ThemeContext = createContext<ThemeType | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {

  const [dark, setDark] = useState(false);

  const toggleTheme = () => {
    setDark(prev => !prev);
  };

  return (
    <ThemeContext.Provider value={{ dark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}