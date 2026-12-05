import { ArrowUpRight, Briefcase, Cpu, GraduationCap, Server } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { PROFILE, SKILL_GROUPS } from '../../data/profile';
import { RevealOnScroll } from '../RevealOnScroll';

const SKILL_ICONS = {
  cpu: Cpu,
  server: Server,
};

export const About = () => {
  const { t } = useTranslation();

  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center py-20 scroll-mt-16"
    >
      <RevealOnScroll>
        <div className="max-w-4xl mx-auto px-4 w-full">
          <h2 className="text-3xl sm:text-4xl font-bold mb-8 bg-linear-to-r from-gruvbox-orange to-gruvbox-red bg-clip-text text-transparent text-center">
            {t('titleAbout')}
          </h2>

          <div className="bg-gruvbox-card rounded-xl p-6 sm:p-8 border-gruvbox-border border hover:-translate-y-1 transition-all shadow-lg">
            <p className="text-gruvbox-fg mb-6 leading-relaxed text-base sm:text-lg">
              {t('textAbout')}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {SKILL_GROUPS.map((group) => {
                const Icon = SKILL_ICONS[group.iconName];
                return (
                  <div
                    key={group.id}
                    className="bg-gruvbox-nav/60 border border-gruvbox-border rounded-xl p-6 hover:-translate-y-1 transition-all"
                  >
                    <h3 className="text-xl font-bold mb-4 text-gruvbox-fg flex items-center gap-2.5">
                      <Icon className="w-5 h-5 text-gruvbox-yellow shrink-0" aria-hidden="true" />
                      <span>{t(group.titleKey)}</span>
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <span
                          key={skill.id}
                          className={`border py-1 px-3 rounded-full text-sm transition ${group.badgeClass}`}
                        >
                          {skill.labelKey ? t(skill.labelKey) : skill.label}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <div className="p-6 rounded-xl bg-gruvbox-card border-gruvbox-border border hover:-translate-y-1 transition-all shadow-lg">
              <h3 className="text-xl font-bold mb-4 text-gruvbox-fg flex items-center gap-2.5">
                <GraduationCap
                  className="w-5 h-5 text-gruvbox-orange shrink-0"
                  aria-hidden="true"
                />
                <span>{t('titleEducation')}</span>
              </h3>
              <ul className="list-disc list-inside text-gruvbox-muted space-y-3 leading-relaxed">
                <li>
                  <strong className="text-gruvbox-fg">{t('titleEducationOne')}</strong> —{' '}
                  {t('descEducationOne')}
                </li>
                <li>
                  <strong className="text-gruvbox-fg">{t('titleEducationTech')}</strong> —{' '}
                  {t('descEducationTech')}
                </li>
                <li>
                  <strong className="text-gruvbox-fg">{t('titleEducationTwo')}</strong>{' '}
                  {t('descEducationTwo')}
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-xl bg-gruvbox-card border-gruvbox-border border hover:-translate-y-1 transition-all shadow-lg">
              <h3 className="text-xl font-bold mb-4 text-gruvbox-fg flex items-center gap-2.5">
                <Briefcase className="w-5 h-5 text-gruvbox-yellow shrink-0" aria-hidden="true" />
                <span>{t('titleWorkExp')}</span>
              </h3>
              <div className="space-y-4 text-gruvbox-muted">
                <div>
                  <h4 className="font-semibold text-gruvbox-fg">
                    {t('roleWorkExpOne')}{' '}
                    <a
                      href={PROFILE.company.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 text-gruvbox-yellow font-bold hover:text-gruvbox-hover transition-colors"
                    >
                      <span>{PROFILE.company.name}</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>{' '}
                    <span className="text-sm font-normal font-mono text-gruvbox-muted block sm:inline">
                      {t('dateWorkExpOne')}
                    </span>
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-gruvbox-fg">
                    {t('descWorkExpOne')}
                  </p>
                  <ul className="mt-3 space-y-2 text-xs sm:text-sm text-gruvbox-muted list-disc list-inside">
                    <li>
                      <strong className="text-gruvbox-fg">{t('bulletWorkExpOneTitle')}:</strong>{' '}
                      {t('bulletWorkExpOne')}
                    </li>
                    <li>
                      <strong className="text-gruvbox-fg">{t('bulletWorkExpTwoTitle')}:</strong>{' '}
                      {t('bulletWorkExpTwo')}
                    </li>
                    <li>
                      <strong className="text-gruvbox-fg">{t('bulletWorkExpThreeTitle')}:</strong>{' '}
                      {t('bulletWorkExpThree')}
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};
