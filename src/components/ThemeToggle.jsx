import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { PillToggle } from './ui/PillToggle';

const getInitialTheme = () => {
  try {
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }

  if (typeof document !== 'undefined') {
    const attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'light' || attr === 'dark') {
      return attr;
    }
  }

  return 'dark';
};

export const ThemeToggle = ({ tabIndex = 0 }) => {
  const { t } = useTranslation();
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  const options = [
    {
      value: 'light',
      content: <Sun className="w-3.5 h-3.5" aria-hidden="true" />,
      ariaLabel: t('themeLightAria'),
    },
    {
      value: 'dark',
      content: <Moon className="w-3.5 h-3.5" aria-hidden="true" />,
      ariaLabel: t('themeDarkAria'),
    },
  ];

  return (
    <PillToggle
      options={options}
      value={theme}
      onChange={setTheme}
      ariaLabel={t('toggleThemeAria')}
      title={t('toggleThemeAria')}
      tabIndex={tabIndex}
    />
  );
};
