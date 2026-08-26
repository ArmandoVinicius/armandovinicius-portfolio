import { useEffect, useState } from 'react';

export const ThemeToggle = () => {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const isDark = theme === 'dark';

  const toggleTheme = () => {
    setTheme(isDark ? 'light' : 'dark');
  };

  const selectTheme = (newTheme, e) => {
    e.stopPropagation();
    if (theme !== newTheme) {
      setTheme(newTheme);
    }
  };

  return (
    <div
      onClick={toggleTheme}
      className="relative flex items-center justify-between bg-gruvbox-card border border-gruvbox-border rounded-full p-1 w-20 h-8 cursor-pointer select-none transition-all duration-200 hover:border-gruvbox-yellow/60 shadow-inner"
      title="Alternar tema / Toggle theme"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleTheme();
        }
      }}
      aria-label="Alternar tema claro/escuro"
    >
      {/* Sliding thumb indicator */}
      <div
        className={`absolute top-1 bottom-1 w-8 bg-gruvbox-yellow rounded-full transition-transform duration-300 ease-in-out shadow-sm ${
          !isDark ? 'translate-x-0' : 'translate-x-[36px]'
        }`}
      />

      {/* Sun Icon (Light Mode) */}
      <span
        onClick={(e) => selectTheme('light', e)}
        className={`relative z-10 flex-1 flex items-center justify-center text-sm transition-colors duration-200 ${
          !isDark ? 'text-gruvbox-nav' : 'text-gruvbox-muted hover:text-gruvbox-fg'
        }`}
        aria-label="Tema claro"
      >
        ☀️
      </span>

      {/* Moon Icon (Dark Mode) */}
      <span
        onClick={(e) => selectTheme('dark', e)}
        className={`relative z-10 flex-1 flex items-center justify-center text-sm transition-colors duration-200 ${
          isDark ? 'text-gruvbox-nav' : 'text-gruvbox-muted hover:text-gruvbox-fg'
        }`}
        aria-label="Tema escuro"
      >
        🌙
      </span>
    </div>
  );
};
