import { useMemo, useState } from 'react';
import ThemeToggle from './components/ThemeToggle';
import DashboardShell from './components/DashboardShell';
import { ThemeProvider } from './components/ThemeProvider';

const App = () => {
  const [isDark, setIsDark] = useState(true);

  const themeValue = useMemo(
    () => ({
      isDark,
      toggle: () => setIsDark((prev) => !prev)
    }),
    [isDark]
  );

  return (
    <ThemeProvider value={themeValue}>
      <div className="app-shell">
        <header className="top-bar">
          <ThemeToggle />
        </header>
        <DashboardShell />
      </div>
    </ThemeProvider>
  );
};

export default App;
