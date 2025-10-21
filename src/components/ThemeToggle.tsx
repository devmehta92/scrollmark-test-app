import { useTheme } from './ThemeProvider';

const ThemeToggle = () => {
  const { isDark, toggle } = useTheme();

  return (
    <button
      aria-label={`Activate ${isDark ? 'light' : 'dark'} mode`}
      className="theme-toggle"
      onClick={toggle}
      type="button"
    >
      <span className="theme-toggle__track">
        <span className="theme-toggle__icon theme-toggle__icon--sun">☀️</span>
        <span className="theme-toggle__icon theme-toggle__icon--moon">🌙</span>
        <span
          className="theme-toggle__thumb"
          data-state={isDark ? 'dark' : 'light'}
        />
      </span>
    </button>
  );
};

export default ThemeToggle;
