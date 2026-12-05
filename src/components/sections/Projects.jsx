import { ArrowUpRight, Lock } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { PROFILE } from '../../data/profile';
import { PROJECTS } from '../../data/projects';
import { RevealOnScroll } from '../RevealOnScroll';
import { GitHubIcon } from '../ui/GitHubIcon';

export const Projects = () => {
  const { t } = useTranslation();

  return (
    <section
      id="projects"
      className="min-h-screen flex items-center justify-center py-20 scroll-mt-16"
    >
      <RevealOnScroll>
        <div className="max-w-4xl mx-auto px-4 w-full">
          <h2 className="text-3xl sm:text-4xl font-bold mb-10 bg-linear-to-r from-gruvbox-orange to-gruvbox-red bg-clip-text text-transparent text-center">
            {t('titleProjects')}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PROJECTS.map((project) => (
              <article
                key={project.id}
                className="bg-gruvbox-card p-6 rounded-xl border border-gruvbox-border hover:-translate-y-1 hover:border-gruvbox-yellow/50 hover:shadow-[0_4px_20px_rgba(215,153,33,0.15)] transition-all flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-xl font-bold mb-2 text-gruvbox-fg">{t(project.titleKey)}</h3>
                  <p className="text-gruvbox-muted mb-5 leading-relaxed text-sm sm:text-base">
                    {t(project.descKey)}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="bg-gruvbox-aqua/15 text-gruvbox-aqua border border-gruvbox-aqua/30 py-1 px-3 rounded-full text-xs sm:text-sm hover:bg-gruvbox-aqua/25 hover:shadow-[0_2px_8px_rgba(131,165,152,0.3)] transition"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {(project.link || project.isProprietary) && (
                    <div className="mt-4 pt-3 border-t border-gruvbox-border/60">
                      {project.link ? (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-gruvbox-aqua hover:text-gruvbox-hover transition-colors font-medium text-sm"
                        >
                          <span>{t('linkProject')}</span>
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-gruvbox-muted">
                          <Lock className="w-3.5 h-3.5 text-gruvbox-yellow" aria-hidden="true" />
                          <span>{t('projectProprietary')}</span>
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 text-center">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-mono text-gruvbox-aqua hover:text-gruvbox-hover transition-colors"
            >
              <GitHubIcon className="w-4 h-4" />
              <span>{t('projectsGithubBtn')}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};
