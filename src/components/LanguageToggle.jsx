import { useTranslation } from 'react-i18next';

export const LanguageToggle = () => {
  const { i18n } = useTranslation();
  const isPt = (i18n.language || 'pt').startsWith('pt');

  const toggleLanguage = () => {
    const nextLang = isPt ? 'en' : 'pt';
    i18n.changeLanguage(nextLang);
  };

  const selectLanguage = (lang, e) => {
    e.stopPropagation();
    if (i18n.language !== lang) {
      i18n.changeLanguage(lang);
    }
  };

  return (
    <div
      onClick={toggleLanguage}
      className="relative flex items-center justify-between bg-gruvbox-card border border-gruvbox-border rounded-full p-1 w-20 h-8 cursor-pointer select-none transition-all duration-200 hover:border-gruvbox-yellow/60 shadow-inner"
      title="Alternar idioma / Toggle language"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleLanguage();
        }
      }}
      aria-label="Alternar idioma"
    >
      {/* Sliding thumb indicator */}
      <div
        className={`absolute top-1 bottom-1 w-8 bg-gruvbox-yellow rounded-full transition-transform duration-300 ease-in-out shadow-sm ${
          isPt ? 'translate-x-0' : 'translate-x-[36px]'
        }`}
      />

      {/* PT Label */}
      <span
        onClick={(e) => selectLanguage('pt', e)}
        className={`relative z-10 flex-1 text-center text-xs font-mono font-bold transition-colors duration-200 ${
          isPt ? 'text-gruvbox-nav' : 'text-gruvbox-muted hover:text-gruvbox-fg'
        }`}
      >
        PT
      </span>

      {/* EN Label */}
      <span
        onClick={(e) => selectLanguage('en', e)}
        className={`relative z-10 flex-1 text-center text-xs font-mono font-bold transition-colors duration-200 ${
          !isPt ? 'text-gruvbox-nav' : 'text-gruvbox-muted hover:text-gruvbox-fg'
        }`}
      >
        EN
      </span>
    </div>
  );
};
