import { useState } from 'react';
import { RevealOnScroll } from '../RevealOnScroll';
import emailjs from 'emailjs-com';
import { useTranslation } from 'react-i18next';

export const Contact = () => {
  const { t, i18n: {changeLanguage, language}} = useTranslation();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        import.meta.env.VITE_SERVICE_ID,
        import.meta.env.VITE_TEMPLATE_ID,
        e.target,
        import.meta.env.VITE_PUBLIC_KEY,
      )
      .then((result) => {
        alert(t('alertMessage'));
        setFormData({ name: '', email: '', message: '' });
      })
      .catch(() => {
        alert(t('alertErrorMessage'));
      });
  };

  return (
    <section
      id="contact"
      className="min-h-screen flex items-center justify-center py-20"
    >
      <RevealOnScroll>
        <div className="max-w-3xl mx-auto px-4 w-full">
          <h2 className="text-3xl font-bold mb-8 bg-linear-to-r from-gruvbox-orange to-gruvbox-red bg-clip-text text-transparent text-center">
            {t('titleContact')}
          </h2>
          <form className="space-y-6 bg-gruvbox-card p-8 rounded-xl border border-gruvbox-border shadow-lg w-full" onSubmit={handleSubmit}>
            <div className="relative">
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                required
                className="w-full bg-gruvbox-nav border border-gruvbox-border rounded px-4 py-3 text-gruvbox-fg placeholder-gruvbox-muted transition focus:outline-none focus:border-gruvbox-yellow focus:ring-1 focus:ring-gruvbox-yellow"
                placeholder={t('placeholderName')}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
            </div>

            <div className="relative">
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                required
                className="w-full bg-gruvbox-nav border border-gruvbox-border rounded px-4 py-3 text-gruvbox-fg placeholder-gruvbox-muted transition focus:outline-none focus:border-gruvbox-yellow focus:ring-1 focus:ring-gruvbox-yellow"
                placeholder={t('placeholderEmail')}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />
            </div>

            <div className="relative">
              <textarea
                id="message"
                name="message"
                required
                value={formData.message}
                rows={5}
                className="w-full bg-gruvbox-nav border border-gruvbox-border rounded px-4 py-3 text-gruvbox-fg placeholder-gruvbox-muted transition focus:outline-none focus:border-gruvbox-yellow focus:ring-1 focus:ring-gruvbox-yellow"
                placeholder={t('placeholderTextarea')}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gruvbox-yellow text-gruvbox-nav py-3 px-6 rounded font-bold transition relative overflow-hidden hover:bg-gruvbox-hover hover:-translate-y-0.5 hover:shadow-[0_4px_20px_rgba(215,153,33,0.4)] cursor-pointer"
            >
              {t('btnSendMessage')}
            </button>
          </form>
        </div>
      </RevealOnScroll>
    </section>
  );
};
