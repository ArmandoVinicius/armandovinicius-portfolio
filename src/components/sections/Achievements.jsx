import { useState } from 'react';
import { Camera, Medal, Trophy, ZoomIn } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { AWARDS, GALLERY_PHOTOS } from '../../data/achievements';
import { RevealOnScroll } from '../RevealOnScroll';
import { ImageLightbox } from '../ui/ImageLightbox';

const AWARD_ICONS = {
  trophy: Trophy,
  medal: Medal,
};

export const Achievements = () => {
  const { t } = useTranslation();
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(null);

  return (
    <section
      id="achievements"
      className="min-h-screen flex items-center justify-center py-20 scroll-mt-16"
    >
      <RevealOnScroll>
        <div className="max-w-4xl mx-auto px-4 w-full">
          <h2 className="text-3xl sm:text-4xl font-bold mb-3 bg-linear-to-r from-gruvbox-orange to-gruvbox-red bg-clip-text text-transparent text-center">
            {t('titleAchievements')}
          </h2>
          <p className="text-gruvbox-muted text-center mb-10 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            {t('descAchievements')}
          </p>

          {/* Awards List */}
          <div className="space-y-4 mb-10">
            {AWARDS.map((award) => {
              const Icon = AWARD_ICONS[award.iconType];
              return (
                <article
                  key={award.id}
                  className="bg-gruvbox-card p-6 rounded-xl border border-gruvbox-border hover:-translate-y-1 hover:border-gruvbox-yellow/50 hover:shadow-[0_4px_20px_rgba(215,153,33,0.15)] transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-gruvbox-nav rounded-xl border border-gruvbox-border shrink-0">
                      <Icon className={`w-6 h-6 ${award.iconColorClass}`} aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gruvbox-fg">{t(award.titleKey)}</h3>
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
                </article>
              );
            })}
          </div>

          {/* Photo Gallery */}
          <div className="bg-gruvbox-card p-6 rounded-xl border border-gruvbox-border shadow-lg">
            <h3 className="text-xl font-bold mb-4 text-gruvbox-fg flex items-center gap-2.5">
              <Camera className="w-5 h-5 text-gruvbox-yellow" aria-hidden="true" />
              <span>{t('titleGallery')}</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {GALLERY_PHOTOS.map((photo, index) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setSelectedPhotoIndex(index)}
                  aria-label={`${t('btnViewPhoto')}: ${t(photo.captionKey)}`}
                  className="group relative bg-gruvbox-nav rounded-lg border border-gruvbox-border overflow-hidden cursor-pointer hover:border-gruvbox-yellow/60 transition-all aspect-video sm:aspect-square flex flex-col items-center justify-center p-2 text-center"
                >
                  <img
                    src={photo.src}
                    alt={t(photo.altKey)}
                    loading="lazy"
                    decoding="async"
                    className={`w-full h-full object-cover ${photo.objectPositionClass || 'object-center'} rounded transition-transform duration-300 group-hover:scale-105`}
                  />
                  <span className="absolute inset-0 bg-gruvbox-nav/45 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-gruvbox-fg bg-gruvbox-card/95 px-2.5 py-1.5 rounded border border-gruvbox-border shadow">
                      <ZoomIn className="w-3.5 h-3.5 text-gruvbox-yellow" aria-hidden="true" />
                      <span>{t('btnViewPhoto')}</span>
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          <ImageLightbox
            photos={GALLERY_PHOTOS}
            selectedIndex={selectedPhotoIndex}
            onSelectIndex={setSelectedPhotoIndex}
            onClose={() => setSelectedPhotoIndex(null)}
          />
        </div>
      </RevealOnScroll>
    </section>
  );
};
