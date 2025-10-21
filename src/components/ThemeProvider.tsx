import {
  createContext,
  ReactNode,
  useContext,
  useEffect
} from 'react';

type ThemeContextValue = {
  isDark: boolean;
  toggle: () => void;
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

type ThemeProviderProps = {
  value: ThemeContextValue;
  children: ReactNode;
};

export const ThemeProvider = ({ value, children }: ThemeProviderProps) => {
  const { isDark } = value;

  useEffect(() => {
    const root = document.documentElement;
    const appliedTheme = isDark ? 'dark' : 'light';
    root.setAttribute('data-theme', appliedTheme);
  }, [isDark]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return ctx;
};
