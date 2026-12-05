import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import enJSON from './locale/en.json';
import ptJSON from './locale/pt.json';

const STORAGE_KEY = 'language';

const getInitialLanguage = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'pt' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }

  if (typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('pt')) {
    return 'pt';
  }

  return 'en';
};

const syncDocumentLang = (lang) => {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = lang.startsWith('pt') ? 'pt-BR' : 'en';
  }
};

const initialLanguage = getInitialLanguage();

i18n.use(initReactI18next).init({
  resources: {
    en: { ...enJSON },
    pt: { ...ptJSON },
  },
  lng: initialLanguage,
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

syncDocumentLang(initialLanguage);

i18n.on('languageChanged', (lang) => {
  syncDocumentLang(lang);
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Ignore storage access errors
  }
});

export default i18n;
