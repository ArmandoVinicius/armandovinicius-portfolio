import { useEffect } from 'react';
import { X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { NAV_LINKS } from '../data/navigation';
import { LanguageToggle } from './LanguageToggle';
import { ThemeToggle } from './ThemeToggle';

export const MobileMenu = ({ menuOpen, setMenuOpen }) => {
  const { t } = useTranslation();

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen, setMenuOpen]);

  const tabIndex = menuOpen ? 0 : -1;

  return (
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal={menuOpen ? 'true' : undefined}
      aria-hidden={!menuOpen}
      aria-label={t('navAriaLabel')}
      className={`fixed top-0 left-0 w-full bg-gruvbox-nav/95 backdrop-blur-lg z-40 flex flex-col items-center justify-center transition-all duration-300 ease-in-out ${
        menuOpen ? 'h-screen opacity-100 pointer-events-auto' : 'h-0 opacity-0 pointer-events-none'
      }`}
    >
      <button
        type="button"
        tabIndex={tabIndex}
        onClick={() => setMenuOpen(false)}
        className="absolute top-4 right-5 p-2 rounded-lg text-gruvbox-fg hover:text-gruvbox-orange cursor-pointer transition-colors"
        aria-label={t('navMenuClose')}
      >
        <X className="w-7 h-7" aria-hidden="true" />
      </button>

      <nav aria-label={t('navAriaLabel')} className="flex flex-col items-center">
        {NAV_LINKS.map((link) => (
          <a
            key={link.id}
            href={link.href}
            tabIndex={tabIndex}
            onClick={() => setMenuOpen(false)}
            className={`text-2xl font-semibold text-gruvbox-fg my-3.5 hover:text-gruvbox-hover transform transition-all duration-300 ${
              menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
          >
            {t(link.labelKey)}
          </a>
        ))}
      </nav>

      <div
        className={`mt-6 flex items-center space-x-4 transform transition-all duration-300 ${
          menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
        }`}
      >
        <LanguageToggle tabIndex={tabIndex} />
        <ThemeToggle tabIndex={tabIndex} />
      </div>
    </div>
  );
};
