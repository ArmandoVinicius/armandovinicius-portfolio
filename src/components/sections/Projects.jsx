import { RevealOnScroll } from "../RevealOnScroll";
import { useTranslation } from "react-i18next";

export const Projects = () => {
  const { t } = useTranslation();

  const projectsList = [
    {
      titleKey: "titleProjectOne",
      descKey: "descProjectOne",
      technologies: ["LangGraph", "Python", "LangChain", "FastAPI"],
      link: null, // Projeto interno JusDigital sem link público
    },
    {
      titleKey: "titleProjectTwo",
      descKey: "descProjectTwo",
      technologies: ["Python", "kNN", "RAG & Retrieval", "Scikit-Learn"],
      link: null, // Projeto interno sem link público
    },
  ];

  return (
    <section
      id="projects"
      className="min-h-screen flex items-center justify-center py-20"
    >
      <RevealOnScroll>
        <div className="max-w-3xl mx-auto px-4 w-full">
          <h2 className="text-3xl font-bold mb-8 bg-linear-to-r from-gruvbox-orange to-gruvbox-red bg-clip-text text-transparent text-center">
            {t("titleProjects")}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projectsList.map((project, index) => (
              <div
                key={index}
                className="bg-gruvbox-card p-6 rounded-xl border border-gruvbox-border hover:-translate-y-1 hover:border-gruvbox-yellow/50 hover:shadow-[0_4px_20px_rgba(215,153,33,0.15)] transition-all flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-xl font-bold mb-2 text-gruvbox-fg">
                    {t(project.titleKey)}
                  </h3>
                  <p className="text-gruvbox-muted mb-4 leading-relaxed">
                    {t(project.descKey)}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, key) => (
                      <span
                        key={key}
                        className="bg-gruvbox-aqua/15 text-gruvbox-aqua border border-gruvbox-aqua/30 py-1 px-3 rounded-full text-sm hover:bg-gruvbox-aqua/25 hover:shadow-[0_2px_8px_rgba(131,165,152,0.3)] transition"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {project.link ? (
                  <div className="flex justify-between items-center mt-2">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gruvbox-aqua hover:text-gruvbox-hover transition-colors font-medium inline-block"
                    >
                      {t("linkProject")} →
                    </a>
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};
