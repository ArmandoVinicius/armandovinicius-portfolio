import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { LanguageToggle } from './LanguageToggle';
import { ThemeToggle } from './ThemeToggle';

export const Navbar = ({ menuOpen, setMenuOpen }) => {
  const { t } = useTranslation();

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
  }, [menuOpen]);

  return (
    <nav className="fixed top-0 w-full z-40 bg-gruvbox-nav/90 backdrop-blur-lg border-b border-gruvbox-border shadow-lg">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <a href="#home" className="font-mono text-xl font-bold text-gruvbox-fg">
            vinicius<span className="text-gruvbox-orange">.</span>armand0
          </a>

          <div className="flex items-center space-x-3">
            <LanguageToggle />
            <ThemeToggle />

            <div
              className={`w-7 h-5 relative cursor-pointer z-40 md:hidden text-gruvbox-fg ${
                menuOpen ? 'hidden' : ''
              }`}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              &#9776;
            </div>
          </div>


          <div className="hidden md:flex items-center space-x-8">
            <a
              href="#home"
              className="text-gruvbox-muted hover:text-gruvbox-hover transition-colors"
            >
              {t('navHome')}
            </a>
            <a
              href="#about"
              className="text-gruvbox-muted hover:text-gruvbox-hover transition-colors"
            >
              {t('navAbout')}
            </a>
            <a
              href="#projects"
              className="text-gruvbox-muted hover:text-gruvbox-hover transition-colors"
            >
              {t('navProjects')}
            </a>
            <a
              href="#achievements"
              className="text-gruvbox-muted hover:text-gruvbox-hover transition-colors"
            >
              {t('navAchievements')}
            </a>
            <a
              href="#contact"
              className="text-gruvbox-muted hover:text-gruvbox-hover transition-colors"
            >
              {t('navContact')}
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};
