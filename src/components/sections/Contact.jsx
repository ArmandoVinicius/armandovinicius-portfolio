import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { AlertCircle, Check, CheckCircle2, Copy, Loader2, Mail, Send } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { PROFILE } from '../../data/profile';
import { RevealOnScroll } from '../RevealOnScroll';
import { GitHubIcon } from '../ui/GitHubIcon';
import { LinkedInIcon } from '../ui/LinkedInIcon';

export const Contact = () => {
  const { t } = useTranslation();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard?.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: ignore if clipboard is unavailable
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSending) return;

    const serviceId = import.meta.env.VITE_SERVICE_ID;
    const templateId = import.meta.env.VITE_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus({ type: 'error', messageKey: 'alertMissingConfig' });
      return;
    }

    setIsSending(true);
    setStatus(null);

    try {
      await emailjs.sendForm(serviceId, templateId, e.target, {
        publicKey,
        blockHeadless: true,
        limitRate: {
          id: 'portfolio-contact',
          throttle: 10000,
        },
      });
      setStatus({ type: 'success', messageKey: 'alertMessage' });
      setFormData({ name: '', email: '', message: '' });
    } catch {
      setStatus({ type: 'error', messageKey: 'alertErrorMessage' });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="min-h-screen flex items-center justify-center py-20 scroll-mt-16"
    >
      <RevealOnScroll>
        <div className="max-w-2xl mx-auto px-4 w-full">
          <h2 className="text-3xl sm:text-4xl font-bold mb-8 bg-linear-to-r from-gruvbox-orange to-gruvbox-red bg-clip-text text-transparent text-center">
            {t('titleContact')}
          </h2>

          <form
            className="space-y-5 bg-gruvbox-card p-6 sm:p-8 rounded-xl border border-gruvbox-border shadow-lg w-full"
            onSubmit={handleSubmit}
          >
            <div>
              <label
                htmlFor="name"
                className="block text-xs font-mono uppercase tracking-wider text-gruvbox-muted mb-2"
              >
                {t('labelName')}
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                required
                maxLength={100}
                disabled={isSending}
                className="w-full bg-gruvbox-nav border border-gruvbox-border rounded-lg px-4 py-3 text-gruvbox-fg placeholder-gruvbox-muted transition focus:outline-none focus:border-gruvbox-yellow focus:ring-1 focus:ring-gruvbox-yellow disabled:opacity-60"
                placeholder={t('placeholderName')}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-xs font-mono uppercase tracking-wider text-gruvbox-muted mb-2"
              >
                {t('labelEmail')}
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                required
                maxLength={150}
                disabled={isSending}
                className="w-full bg-gruvbox-nav border border-gruvbox-border rounded-lg px-4 py-3 text-gruvbox-fg placeholder-gruvbox-muted transition focus:outline-none focus:border-gruvbox-yellow focus:ring-1 focus:ring-gruvbox-yellow disabled:opacity-60"
                placeholder={t('placeholderEmail')}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-xs font-mono uppercase tracking-wider text-gruvbox-muted mb-2"
              >
                {t('labelMessage')}
              </label>
              <textarea
                id="message"
                name="message"
                required
                disabled={isSending}
                maxLength={2000}
                value={formData.message}
                rows={5}
                className="w-full bg-gruvbox-nav border border-gruvbox-border rounded-lg px-4 py-3 text-gruvbox-fg placeholder-gruvbox-muted transition focus:outline-none focus:border-gruvbox-yellow focus:ring-1 focus:ring-gruvbox-yellow disabled:opacity-60 resize-y"
                placeholder={t('placeholderTextarea')}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              />
            </div>

            {status && (
              <div
                role={status.type === 'error' ? 'alert' : 'status'}
                className={`flex items-start gap-2.5 p-3.5 rounded-lg border text-sm ${
                  status.type === 'success'
                    ? 'bg-gruvbox-green/15 border-gruvbox-green/40 text-gruvbox-fg'
                    : 'bg-gruvbox-error/15 border-gruvbox-error/40 text-gruvbox-fg'
                }`}
              >
                {status.type === 'success' ? (
                  <CheckCircle2
                    className="w-4 h-4 text-gruvbox-green shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                ) : (
                  <AlertCircle
                    className="w-4 h-4 text-gruvbox-red shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                )}
                <span>{t(status.messageKey)}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isSending}
              className="w-full inline-flex items-center justify-center gap-2 bg-gruvbox-yellow text-gruvbox-nav py-3 px-6 rounded-lg font-bold transition hover:bg-gruvbox-hover hover:-translate-y-0.5 hover:shadow-[0_4px_20px_rgba(215,153,33,0.4)] cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0"
            >
              {isSending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>{t('btnSendingMessage')}</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>{t('btnSendMessage')}</span>
                </>
              )}
            </button>
          </form>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm font-mono text-gruvbox-muted">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 hover:text-gruvbox-hover transition-colors"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>{PROFILE.email}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-gruvbox-card border border-gruvbox-border hover:text-gruvbox-hover hover:border-gruvbox-yellow/50 transition cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-gruvbox-green" aria-hidden="true" />
                  <span className="text-gruvbox-green">{t('contactCopied')}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t('contactCopyEmail')}</span>
                </>
              )}
            </button>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-gruvbox-hover transition-colors"
            >
              <GitHubIcon className="w-4 h-4" />
              <span>GitHub</span>
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-gruvbox-hover transition-colors"
            >
              <LinkedInIcon className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};
