import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import emailjs from '@emailjs/browser';
import i18n from '../i18n';
import App from '../App';
import { LanguageToggle } from '../components/LanguageToggle';
import { ThemeToggle } from '../components/ThemeToggle';
import { ResumeDropdown } from '../components/ui/ResumeDropdown';
import { Achievements } from '../components/sections/Achievements';
import { Contact } from '../components/sections/Contact';

vi.mock('@emailjs/browser', () => ({
  default: {
    sendForm: vi.fn(),
  },
}));

describe('Portfolio interactive components', () => {
  beforeEach(async () => {
    localStorage.clear();
    document.documentElement.setAttribute('data-theme', 'dark');
    await i18n.changeLanguage('en');
  });

  afterEach(() => {
    cleanup();
    vi.clearAllMocks();
    vi.unstubAllEnvs();
  });

  it('renders full App without errors under reduced motion', () => {
    const matchMediaSpy = vi.spyOn(window, 'matchMedia').mockImplementation((query) => ({
      matches: query === '(prefers-reduced-motion: reduce)',
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }));

    try {
      render(<App />);
      expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Armando Vinicius/i);
      expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    } finally {
      matchMediaSpy.mockRestore();
    }
  });

  it('toggles theme between dark and light and persists in localStorage', async () => {
    const user = userEvent.setup();
    render(<ThemeToggle />);

    const lightRadio = screen.getByRole('radio', { name: /light theme/i });
    const darkRadio = screen.getByRole('radio', { name: /dark theme/i });

    expect(darkRadio).toHaveAttribute('aria-checked', 'true');
    await user.click(lightRadio);

    expect(lightRadio).toHaveAttribute('aria-checked', 'true');
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(localStorage.getItem('theme')).toBe('light');
  });

  it('switches language between EN and PT and updates document lang', async () => {
    const user = userEvent.setup();
    render(<LanguageToggle />);

    const ptRadio = screen.getByRole('radio', { name: 'Português' });
    await user.click(ptRadio);

    expect(ptRadio).toHaveAttribute('aria-checked', 'true');
    expect(document.documentElement.lang).toBe('pt-BR');
    expect(localStorage.getItem('language')).toBe('pt');
  });

  it('opens image lightbox, navigates with ArrowRight, and closes with Escape', async () => {
    const user = userEvent.setup();
    render(<Achievements />);

    const firstPhotoBtn = screen.getByRole('button', {
      name: /Enlarge Photo: SBC National Finals 2026/i,
    });
    await user.click(firstPhotoBtn);

    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();
    expect(screen.getByText('1 / 5')).toBeInTheDocument();

    await user.keyboard('{ArrowRight}');
    expect(screen.getByText('2 / 5')).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('shows inline error when EmailJS env vars are missing', async () => {
    const user = userEvent.setup();
    vi.stubEnv('VITE_SERVICE_ID', '');
    vi.stubEnv('VITE_TEMPLATE_ID', '');
    vi.stubEnv('VITE_PUBLIC_KEY', '');

    render(<Contact />);

    await user.type(screen.getByLabelText(/name/i), 'Ada Lovelace');
    await user.type(screen.getByLabelText(/email/i), 'ada@example.com');
    await user.type(screen.getByLabelText(/message/i), 'Hello!');
    await user.click(screen.getByRole('button', { name: /send message/i }));

    expect(screen.getByRole('alert')).toHaveTextContent(/not configured in this environment/i);
    expect(emailjs.sendForm).not.toHaveBeenCalled();
  });

  it('opens resume language menu with PT and EN PDF downloads and closes on Escape', async () => {
    const user = userEvent.setup();
    render(<ResumeDropdown />);

    const trigger = screen.getByRole('button', { name: /choose resume language/i });
    await user.click(trigger);

    const ptLink = screen.getByRole('menuitem', { name: /português \(pdf\)/i });
    const enLink = screen.getByRole('menuitem', { name: /english \(pdf\)/i });

    expect(ptLink).toHaveAttribute('download', 'Armando_Vinicius_Curriculo_PT.pdf');
    expect(enLink).toHaveAttribute('download', 'Armando_Vinicius_Resume_EN.pdf');

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('submits contact form via EmailJS and shows success status', async () => {
    const user = userEvent.setup();
    vi.stubEnv('VITE_SERVICE_ID', 'srv_123');
    vi.stubEnv('VITE_TEMPLATE_ID', 'tpl_123');
    vi.stubEnv('VITE_PUBLIC_KEY', 'pub_123');
    emailjs.sendForm.mockResolvedValueOnce({ status: 200, text: 'OK' });

    render(<Contact />);

    const nameInput = screen.getByLabelText(/name/i);
    const emailInput = screen.getByLabelText(/email/i);
    const messageInput = screen.getByLabelText(/message/i);

    await user.type(nameInput, 'Grace Hopper');
    await user.type(emailInput, 'grace@example.com');
    await user.type(messageInput, 'Great portfolio!');
    await user.click(screen.getByRole('button', { name: /send message/i }));

    await waitFor(() => {
      expect(emailjs.sendForm).toHaveBeenCalledTimes(1);
    });

    expect(emailjs.sendForm).toHaveBeenCalledWith(
      'srv_123',
      'tpl_123',
      expect.any(HTMLFormElement),
      {
        publicKey: 'pub_123',
        blockHeadless: true,
        limitRate: {
          id: 'portfolio-contact',
          throttle: 10000,
        },
      },
    );

    expect(screen.getByRole('status')).toHaveTextContent(/Message sent successfully/i);
    expect(nameInput).toHaveValue('');
    expect(emailInput).toHaveValue('');
    expect(messageInput).toHaveValue('');
  });
});
