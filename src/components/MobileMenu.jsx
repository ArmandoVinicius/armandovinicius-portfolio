import { useTranslation } from "react-i18next";
import { LanguageToggle } from "./LanguageToggle";
import { ThemeToggle } from "./ThemeToggle";

export const MobileMenu = ({ menuOpen, setMenuOpen }) => {
  const { t } = useTranslation();  

  return (
    <div
      className={`fixed top-0 left-0 w-full bg-gruvbox-nav/95 backdrop-blur-lg z-40 flex flex-col items-center justify-center transition-all duration-300 ease-in-out ${
        menuOpen
          ? 'h-screen opacity-100 pointer-events-auto'
          : 'h-0 opacity-0 pointer-events-none'
      }`}
    >
      <button
        onClick={() => setMenuOpen(false)}
        className="absolute top-4 right-7 text-gruvbox-fg hover:text-gruvbox-orange text-3xl focus:outline-none cursor-pointer"
        aria-label="Close menu"
      >
        &times;
      </button>

      <a
        href="#home"
        onClick={() => setMenuOpen(false)}
        className={`text-2xl font-semibold text-gruvbox-fg my-4 hover:text-gruvbox-hover transform transition-all duration-300 ${
          menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
        }`}
      >
        {t('navHome')}
      </a>
      <a
        href="#about"
        onClick={() => setMenuOpen(false)}
        className={`text-2xl font-semibold text-gruvbox-fg my-4 hover:text-gruvbox-hover transform transition-all duration-300 ${
          menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
        }`}
      >
        {t('navAbout')}
      </a>
      <a
        href="#projects"
        onClick={() => setMenuOpen(false)}
        className={`text-2xl font-semibold text-gruvbox-fg my-4 hover:text-gruvbox-hover transform transition-all duration-300 ${
          menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
        }`}
      >
        {t('navProjects')}
      </a>
      <a
        href="#achievements"
        onClick={() => setMenuOpen(false)}
        className={`text-2xl font-semibold text-gruvbox-fg my-4 hover:text-gruvbox-hover transform transition-all duration-300 ${
          menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
        }`}
      >
        {t('navAchievements')}
      </a>
      <a
        href="#contact"
        onClick={() => setMenuOpen(false)}
        className={`text-2xl font-semibold text-gruvbox-fg my-4 hover:text-gruvbox-hover transform transition-all duration-300 ${
          menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
        }`}
      >
        {t('navContact')}
      </a>

      <div className={`mt-6 flex items-center space-x-4 transform transition-all duration-300 ${menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
        <LanguageToggle />
        <ThemeToggle />
      </div>
    </div>
  );
};
