import { useState } from "react";
import { createPortal } from "react-dom";
import { RevealOnScroll } from "../RevealOnScroll";
import { useTranslation } from "react-i18next";
import maratona1 from "../../assets/maratona/maratona1.jpg";
import maratona2 from "../../assets/maratona/maratona2.jpg";
import maratona3 from "../../assets/maratona/maratona3.jpg";

export const Achievements = () => {
  const { t } = useTranslation();
  const [selectedImage, setSelectedImage] = useState(null);

  const awardsList = [
    {
      icon: "🏆",
      titleKey: "awardOneTitle",
      subtitleKey: "awardOneSubtitle",
      descKey: "awardOneDesc",
      badgeKey: "awardOneBadge",
      badgeColor:
        "text-gruvbox-orange bg-gruvbox-orange/15 border-gruvbox-orange/30",
    },
    {
      icon: "🥇",
      titleKey: "awardTwoTitle",
      subtitleKey: "awardTwoSubtitle",
      descKey: "awardTwoDesc",
      badgeKey: "awardTwoBadge",
      badgeColor:
        "text-gruvbox-yellow bg-gruvbox-yellow/15 border-gruvbox-yellow/30",
    },
    {
      icon: "🥇",
      titleKey: "awardThreeTitle",
      subtitleKey: "awardThreeSubtitle",
      descKey: "awardThreeDesc",
      badgeKey: "awardThreeBadge",
      badgeColor:
        "text-gruvbox-yellow bg-gruvbox-yellow/15 border-gruvbox-yellow/30",
    },
  ];

  const galleryPhotos = [
    {
      id: 1,
      src: maratona1,
      alt: "Maratona de Programação SBC 2025",
      captionKey: "photoCaptionOne",
    },
    {
      id: 2,
      src: maratona2,
      alt: "Premiação 1º Lugar Subregional",
      captionKey: "photoCaptionTwo",
    },
    {
      id: 3,
      src: maratona3,
      alt: "Maratona Cearense 2026",
      captionKey: "photoCaptionThree",
    },
  ];

  return (
    <section
      id="achievements"
      className="min-h-screen flex items-center justify-center py-20"
    >
      <RevealOnScroll>
        <div className="max-w-3xl mx-auto px-4 w-full">
          <h2 className="text-3xl font-bold mb-3 bg-linear-to-r from-gruvbox-orange to-gruvbox-red bg-clip-text text-transparent text-center">
            {t("titleAchievements")}
          </h2>
          <p className="text-gruvbox-muted text-center mb-8 max-w-lg mx-auto text-sm leading-relaxed">
            {t("descAchievements")}
          </p>

          {/* Cards de Conquistas */}
          <div className="space-y-4 mb-10">
            {awardsList.map((award, index) => (
              <div
                key={index}
                className="bg-gruvbox-card p-6 rounded-xl border border-gruvbox-border hover:-translate-y-1 hover:border-gruvbox-yellow/50 hover:shadow-[0_4px_20px_rgba(215,153,33,0.15)] transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="flex items-start space-x-4">
                  <span className="text-3xl p-2 bg-gruvbox-nav rounded-lg border border-gruvbox-border select-none">
                    {award.icon}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-gruvbox-fg">
                      {t(award.titleKey)}
                    </h3>
                    <p className="text-xs font-mono text-gruvbox-muted mt-0.5">
                      {t(award.subtitleKey)}
                    </p>
                    <p className="text-sm text-gruvbox-fg/90 mt-2 leading-relaxed">
                      {t(award.descKey)}
                    </p>
                  </div>
                </div>
                <span
                  className={`px-3 py-1 text-xs font-mono font-semibold rounded-full border whitespace-nowrap self-start sm:self-center ${award.badgeColor}`}
                >
                  {t(award.badgeKey)}
                </span>
              </div>
            ))}
          </div>

          {/* Galeria de Fotos */}
          <div className="bg-gruvbox-card p-6 rounded-xl border border-gruvbox-border shadow-lg">
            <h3 className="text-xl font-bold mb-4 text-gruvbox-fg flex items-center gap-2">
              📸 <span>{t("titleGallery")}</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {galleryPhotos.map((photo) => (
                <div
                  key={photo.id}
                  onClick={() => setSelectedImage(photo)}
                  className="group relative bg-gruvbox-nav rounded-lg border border-gruvbox-border overflow-hidden cursor-pointer hover:border-gruvbox-yellow/60 transition-all aspect-video sm:aspect-square flex flex-col items-center justify-center p-2 text-center"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-full object-cover rounded transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gruvbox-nav/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-xs font-mono text-gruvbox-fg bg-gruvbox-card/90 px-2 py-1 rounded border border-gruvbox-border shadow">
                      🔍 {t("btnViewPhoto")}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Modal Lightbox via React Portal */}
          {selectedImage &&
            createPortal(
              <div
                className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
                onClick={() => setSelectedImage(null)}
              >
                <div
                  className="relative max-w-3xl w-full bg-gruvbox-card p-5 rounded-xl border border-gruvbox-border shadow-2xl overflow-hidden flex flex-col items-center"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    onClick={() => setSelectedImage(null)}
                    className="absolute top-3 right-4 text-gruvbox-fg hover:text-gruvbox-orange text-2xl font-bold cursor-pointer transition-colors z-10"
                    aria-label="Fechar"
                  >
                    &times;
                  </button>
                  <div className="w-full flex items-center justify-center max-h-[75vh] overflow-hidden rounded mb-3">
                    <img
                      src={selectedImage.src}
                      alt={selectedImage.alt}
                      className="max-w-full max-h-[75vh] w-auto h-auto object-contain rounded"
                    />
                  </div>
                  <p className="text-center font-mono text-sm text-gruvbox-fg">
                    {t(selectedImage.captionKey)}
                  </p>
                </div>
              </div>,
              document.body
            )}
        </div>
      </RevealOnScroll>
    </section>
  );
};
