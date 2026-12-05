import { ArrowRight, Mail } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { PROFILE } from '../../data/profile';
import { RevealOnScroll } from '../RevealOnScroll';
import { GitHubIcon } from '../ui/GitHubIcon';
import { LinkedInIcon } from '../ui/LinkedInIcon';
import { ResumeDropdown } from '../ui/ResumeDropdown';

export const Home = () => {
  const { t } = useTranslation();

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative pt-16 scroll-mt-16"
    >
      <RevealOnScroll>
        <div className="max-w-4xl mx-auto text-center z-10 px-4">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold mb-6 tracking-tight leading-tight">
            <span className="bg-linear-to-r from-gruvbox-orange to-gruvbox-red bg-clip-text text-transparent">
              {t('helloMessage')}
            </span>
            <br />
            <span className="bg-linear-to-r from-gruvbox-yellow to-gruvbox-hover bg-clip-text text-transparent">
              {PROFILE.name}
            </span>
          </h1>

          <p className="text-gruvbox-muted text-base sm:text-lg mb-8 max-w-xl mx-auto leading-relaxed">
            {t('introduction')}
          </p>

          <div className="flex flex-wrap justify-center items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 bg-gruvbox-yellow text-gruvbox-nav py-3 px-6 rounded-lg font-bold transition hover:bg-gruvbox-hover hover:-translate-y-0.5 hover:shadow-[0_4px_20px_rgba(215,153,33,0.35)]"
            >
              <span>{t('btnProjects')}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-gruvbox-aqua/50 text-gruvbox-aqua py-3 px-6 rounded-lg font-medium transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_4px_20px_rgba(131,165,152,0.25)] hover:bg-gruvbox-aqua/10 hover:border-gruvbox-aqua"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>{t('btnContact')}</span>
            </a>
            <ResumeDropdown />
          </div>

          <div className="mt-7 flex flex-wrap justify-center items-center gap-4 text-sm text-gruvbox-muted">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-gruvbox-hover transition-colors font-mono"
            >
              <GitHubIcon className="w-4 h-4" />
              <span>GitHub</span>
            </a>
            <span aria-hidden="true" className="text-gruvbox-border">
              ·
            </span>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-gruvbox-hover transition-colors font-mono"
            >
              <LinkedInIcon className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
            <span aria-hidden="true" className="text-gruvbox-border">
              ·
            </span>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 hover:text-gruvbox-hover transition-colors font-mono"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>{PROFILE.email}</span>
            </a>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};
