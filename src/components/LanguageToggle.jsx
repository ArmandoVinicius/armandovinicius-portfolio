import { useTranslation } from 'react-i18next';
import { PillToggle } from './ui/PillToggle';

export const LanguageToggle = ({ tabIndex = 0 }) => {
  const { t, i18n } = useTranslation();
  const currentLang = (i18n.language || 'en').startsWith('pt') ? 'pt' : 'en';

  const options = [
    { value: 'pt', content: 'PT', ariaLabel: 'Português' },
    { value: 'en', content: 'EN', ariaLabel: 'English' },
  ];

  return (
    <PillToggle
      options={options}
      value={currentLang}
      onChange={(nextLang) => i18n.changeLanguage(nextLang)}
      ariaLabel={t('toggleLanguageAria')}
      title="PT / EN"
      tabIndex={tabIndex}
    />
  );
};
