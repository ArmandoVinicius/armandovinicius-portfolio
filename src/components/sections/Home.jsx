import { RevealOnScroll } from '../RevealOnScroll';
import { useTranslation } from 'react-i18next';

export const Home = () => {
  const { t, i18n: {changeLanguage, language}} = useTranslation();
  
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative"
    >
      <RevealOnScroll>
        <div className="text-center z-10 px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-linear-to-r from-gruvbox-orange to-gruvbox-red bg-clip-text text-transparent">
              {t('helloMessage')}
            </span>
            <br />
            <span className="bg-linear-to-r from-gruvbox-yellow to-gruvbox-hover bg-clip-text text-transparent">
              Armando Vinicius
            </span>
          </h1>

          <p className="text-gruvbox-muted text-lg mb-8 max-w-lg mx-auto">
            {t('introduction')}
          </p>
          <div className="flex justify-center space-x-4">
            <a
              href="#projects"
              className="bg-gruvbox-yellow text-gruvbox-nav py-3 px-6 rounded font-bold transition relative overflow-hidden hover:bg-gruvbox-hover hover:-translate-y-0.5 hover:shadow-[0_4px_20px_rgba(215,153,33,0.4)]"
            >
              {t('btnProjects')}
            </a>
            <a
              href="#contact"
              className="border border-gruvbox-aqua/50 text-gruvbox-aqua py-3 px-6 rounded font-medium transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_4px_20px_rgba(131,165,152,0.3)] hover:bg-gruvbox-aqua/10 hover:border-gruvbox-aqua"
            >
              {t('btnContact')}
            </a>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};
