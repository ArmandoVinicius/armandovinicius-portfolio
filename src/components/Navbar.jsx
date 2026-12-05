import { useEffect } from 'react';
import { Menu } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { NAV_LINKS } from '../data/navigation';
import { PROFILE } from '../data/profile';
import { useScrollProgress } from '../hooks/useScrollProgress';
import { LanguageToggle } from './LanguageToggle';
import { ThemeToggle } from './ThemeToggle';

export const Navbar = ({ menuOpen, setMenuOpen, activeSection = 'home' }) => {
  const { t } = useTranslation();
  const scrollProgress = useScrollProgress();

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = menuOpen ? 'hidden' : '';

    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [menuOpen]);

  return (
    <header className="fixed top-0 w-full z-40 bg-gruvbox-nav/90 backdrop-blur-lg border-b border-gruvbox-border shadow-lg">
      <nav aria-label={t('navAriaLabel')} className="max-w-4xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <a
            href="#home"
            className="font-mono text-lg sm:text-xl font-bold text-gruvbox-fg tracking-tight hover:text-gruvbox-hover transition-colors"
          >
            {PROFILE.handle.split('.')[0]}
            <span className="text-gruvbox-orange">.</span>
            {PROFILE.handle.split('.')[1]}
          </a>

          <div className="hidden md:flex items-center space-x-7">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-gruvbox-hover font-semibold'
                      : 'text-gruvbox-muted hover:text-gruvbox-hover'
                  }`}
                >
                  {t(link.labelKey)}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-gruvbox-yellow rounded-full"
                    />
                  )}
                </a>
              );
            })}
          </div>

          <div className="flex items-center space-x-3">
            <LanguageToggle />
            <ThemeToggle />

            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? t('navMenuClose') : t('navMenuOpen')}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className={`p-1.5 rounded-lg md:hidden text-gruvbox-fg hover:text-gruvbox-hover hover:bg-gruvbox-card/70 transition-colors cursor-pointer ${
                menuOpen ? 'opacity-0 pointer-events-none' : ''
              }`}
            >
              <Menu className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </nav>

      {/* Reading scroll progress bar */}
      <div
        aria-hidden="true"
        className="h-[2px] bg-gruvbox-yellow transition-[width] duration-150 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />
    </header>
  );
};
