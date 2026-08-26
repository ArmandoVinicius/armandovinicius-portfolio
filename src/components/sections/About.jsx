import { RevealOnScroll } from "../RevealOnScroll";
import { useTranslation } from "react-i18next";

export const About = () => {
  const {
    t,
    i18n: { changeLanguage, language },
  } = useTranslation();

  const aiSkills = [
    "LangGraph",
    "LangChain",
    "Python",
    "LLMs",
    "kNN & Embeddings",
  ];

  const backendSkills = [
    "Python",
    "FastAPI",
    "NodeJS",
    "Microsserviços",
    "Docker",
  ];

  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center py-20"
    >
      <RevealOnScroll>
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 bg-linear-to-r from-gruvbox-orange to-gruvbox-red bg-clip-text text-transparent text-center">
            {t("titleAbout")}
          </h2>

          <div className="bg-gruvbox-card rounded-xl p-8 border-gruvbox-border border hover:-translate-y-1 transition-all shadow-lg">
            <p className="text-gruvbox-fg mb-6 leading-relaxed">
              {t("textAbout")}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gruvbox-nav/60 border border-gruvbox-border rounded-xl p-6 hover:-translate-y-1 transition-all">
                <h3 className="text-xl font-bold mb-4 text-gruvbox-fg">
                  {t("titleSkillCatOne")}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {aiSkills.map((tech, key) => (
                    <span
                      key={key}
                      className="bg-gruvbox-aqua/15 text-gruvbox-aqua border border-gruvbox-aqua/30 py-1 px-3 rounded-full text-sm hover:bg-gruvbox-aqua/25 hover:shadow-[0_2px_8px_rgba(131,165,152,0.3)] transition"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-gruvbox-nav/60 border border-gruvbox-border rounded-xl p-6 hover:-translate-y-1 transition-all">
                <h3 className="text-xl font-bold mb-4 text-gruvbox-fg">
                  {t("titleSkillCatTwo")}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {backendSkills.map((tech, key) => (
                    <span
                      key={key}
                      className="bg-gruvbox-purple/15 text-gruvbox-purple border border-gruvbox-purple/30 py-1 px-3 rounded-full text-sm hover:bg-gruvbox-purple/25 hover:shadow-[0_2px_8px_rgba(211,134,155,0.3)] transition"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <div className="p-6 rounded-xl bg-gruvbox-card border-gruvbox-border border hover:-translate-y-1 transition-all shadow-lg">
              <h3 className="text-xl font-bold mb-4 text-gruvbox-fg">
                🏫 {t("titleEducation")}{" "}
              </h3>
              <ul className="list-disc list-inside text-gruvbox-muted space-y-2">
                <li>
                  <strong className="text-gruvbox-fg">
                    {" "}
                    {t("titleEducationOne")}{" "}
                  </strong>{" "}
                  -{" " + t("descEducationOne")}
                </li>
                <li>
                  <strong className="text-gruvbox-fg">
                    {t("titleEducationTwo")}
                  </strong>{" "}
                  {t("descEducationTwo")}
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-xl bg-gruvbox-card border-gruvbox-border border hover:-translate-y-1 transition-all shadow-lg">
              <h3 className="text-xl font-bold mb-4 text-gruvbox-fg">
                💼 {t("titleWorkExp")}
              </h3>
              <div className="space-y-4 text-gruvbox-muted">
                <div>
                  <h4 className="font-semibold text-gruvbox-fg">
                    {t("roleWorkExpOne")}{" "}
                    <span className="text-gruvbox-yellow font-bold">
                      <a
                        href="https://ju.jusdigital.app/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        JusDigital
                      </a>
                    </span>{" "}
                    <span className="text-sm font-normal text-gruvbox-muted block md:inline">
                      {t("dateWorkExpOne")}
                    </span>
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-gruvbox-fg">
                    {t("descWorkExpOne")}
                  </p>
                  <ul className="mt-3 space-y-2 text-xs text-gruvbox-muted list-disc list-inside">
                    <li>
                      <strong className="text-gruvbox-fg">
                        {t("bulletWorkExpOneTitle")}:
                      </strong>{" "}
                      {t("bulletWorkExpOne")}
                    </li>
                    <li>
                      <strong className="text-gruvbox-fg">
                        {t("bulletWorkExpTwoTitle")}:
                      </strong>{" "}
                      {t("bulletWorkExpTwo")}
                    </li>
                    <li>
                      <strong className="text-gruvbox-fg">
                        {t("bulletWorkExpThreeTitle")}:
                      </strong>{" "}
                      {t("bulletWorkExpThree")}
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
