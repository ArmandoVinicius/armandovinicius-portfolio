import { ArrowUp, Mail } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { NAV_LINKS } from '../data/navigation';
import { PROFILE } from '../data/profile';
import { GitHubIcon } from './ui/GitHubIcon';
import { LinkedInIcon } from './ui/LinkedInIcon';

export const Footer = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gruvbox-border bg-gruvbox-nav/90 text-gruvbox-muted">
      <div className="max-w-4xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          <div>
            <a
              href="#home"
              className="font-mono text-lg font-bold text-gruvbox-fg hover:text-gruvbox-hover transition-colors"
            >
              {PROFILE.handle.split('.')[0]}
              <span className="text-gruvbox-orange">.</span>
              {PROFILE.handle.split('.')[1]}
            </a>
            <p className="mt-2 text-sm leading-relaxed max-w-xs">{t('footerTagline')}</p>
          </div>

          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-gruvbox-fg font-semibold mb-3">
              {t('footerNavTitle')}
            </h3>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a href={link.href} className="hover:text-gruvbox-hover transition-colors">
                    {t(link.labelKey)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:flex md:flex-col md:items-end">
            <h3 className="text-xs font-mono uppercase tracking-wider text-gruvbox-fg font-semibold mb-3">
              {t('footerConnectTitle')}
            </h3>
            <div className="flex items-center gap-3">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2 rounded-lg bg-gruvbox-card border border-gruvbox-border text-gruvbox-fg hover:text-gruvbox-hover hover:border-gruvbox-yellow/50 transition"
              >
                <GitHubIcon className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2 rounded-lg bg-gruvbox-card border border-gruvbox-border text-gruvbox-fg hover:text-gruvbox-hover hover:border-gruvbox-yellow/50 transition"
              >
                <LinkedInIcon className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email"
                className="p-2 rounded-lg bg-gruvbox-card border border-gruvbox-border text-gruvbox-fg hover:text-gruvbox-hover hover:border-gruvbox-yellow/50 transition"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#home"
                aria-label={t('footerBackToTop')}
                title={t('footerBackToTop')}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-gruvbox-card border border-gruvbox-border text-xs font-mono text-gruvbox-fg hover:text-gruvbox-hover hover:border-gruvbox-yellow/50 transition"
              >
                <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Top</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-gruvbox-border/70 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs font-mono">
          <span>
            &copy; {currentYear} {PROFILE.name}. {t('footerRights')}
          </span>
          <span className="text-gruvbox-muted/80">Gruvbox Theme · React + Tailwind</span>
        </div>
      </div>
    </footer>
  );
};
