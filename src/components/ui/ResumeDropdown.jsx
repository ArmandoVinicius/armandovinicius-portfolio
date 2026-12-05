import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Download, FileDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { PROFILE } from '../../data/profile';

/**
 * Accessible dropdown button for downloading the static bundled resume PDF in PT or EN.
 */
export const ResumeDropdown = () => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    const handlePointerDown = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const resumeOptions = [
    {
      id: 'pt',
      labelKey: 'resumeDownloadPt',
      ...PROFILE.resumes.pt,
    },
    {
      id: 'en',
      labelKey: 'resumeDownloadEn',
      ...PROFILE.resumes.en,
    },
  ];

  return (
    <div ref={containerRef} className="relative inline-block text-left">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={t('resumeMenuAria')}
        className="inline-flex items-center gap-2 border border-gruvbox-border bg-gruvbox-card/90 text-gruvbox-fg py-3 px-5 rounded-lg font-medium transition-all duration-200 hover:-translate-y-0.5 hover:border-gruvbox-yellow/60 hover:text-gruvbox-hover cursor-pointer"
      >
        <FileDown className="w-4 h-4 text-gruvbox-yellow" aria-hidden="true" />
        <span>{t('btnResume')}</span>
        <ChevronDown
          className={`w-4 h-4 text-gruvbox-muted transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="menu"
          aria-label={t('resumeMenuAria')}
          className="absolute left-1/2 -translate-x-1/2 sm:left-0 sm:translate-x-0 mt-2 w-48 rounded-xl bg-gruvbox-card border border-gruvbox-border shadow-xl py-1.5 z-30"
        >
          {resumeOptions.map((item) => (
            <a
              key={item.id}
              role="menuitem"
              href={item.url}
              download={item.filename}
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between px-4 py-2.5 text-sm font-mono text-gruvbox-fg hover:bg-gruvbox-nav hover:text-gruvbox-hover transition-colors"
            >
              <span>{t(item.labelKey)}</span>
              <Download className="w-3.5 h-3.5 text-gruvbox-aqua" aria-hidden="true" />
            </a>
          ))}
        </div>
      )}
    </div>
  );
};
