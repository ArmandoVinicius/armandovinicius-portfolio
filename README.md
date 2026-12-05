# Armando Vinicius — Portfolio

Personal portfolio built with **React 19**, **Vite**, and **Tailwind CSS v4**, featuring a **Gruvbox Dark/Light** theme, full **PT/EN** internationalization, competitive programming achievements with an accessible photo lightbox, and direct contact integration via **EmailJS**.

**Live Demo:** [https://armandovinicius.github.io/armandovinicius-portfolio/](https://armandovinicius.github.io/armandovinicius-portfolio/)

---

## Features

- **Gruvbox Dark & Light Themes:** Persisted in `localStorage` with zero-flash initial detection in `index.html`.
- **Internationalization (`PT` / `EN`):** Powered by `i18next` and `react-i18next`, synced with `<html lang>` and `localStorage`.
- **Accessible UI & Navigation:** Active section indicator, reading scroll progress bar, keyboard-accessible toggles (`radiogroup`), `prefers-reduced-motion` support, and an accessible image lightbox (`Escape`, `ArrowLeft`, `ArrowRight`).
- **Contact Form:** Powered by `@emailjs/browser` with loading states, inline feedback banners, environment validation, and one-click email copy.
- **Automated Quality & CI/CD:** ESLint, Prettier, Vitest + React Testing Library, and GitHub Actions workflows for CI and GitHub Pages deployment.

---

## Tech Stack

- **Core:** React 19, Vite 7, Tailwind CSS v4
- **Icons:** Lucide React
- **i18n:** i18next, react-i18next
- **Email:** `@emailjs/browser`
- **Testing & Quality:** Vitest, React Testing Library, jsdom, ESLint, Prettier

---

## Project Structure

```text
src/
├── assets/maratona/         # Competition photos imported cleanly by Vite
├── components/
│   ├── sections/            # Home, About, Projects, Achievements, Contact
│   ├── ui/                  # Reusable accessible primitives (PillToggle, ImageLightbox)
│   └── ...                  # Navbar, MobileMenu, Footer, LoadingScreen, RevealOnScroll
├── data/                    # Centralized content (navigation, profile, projects, awards)
├── hooks/                   # Custom hooks (useActiveSection, useScrollProgress)
├── locale/                  # Translation dictionaries (en.json, pt.json)
└── test/                    # Vitest setup, i18n parity checks, and component tests
```

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables (optional for contact form)

Copy `.env.example` to `.env` and fill in your [EmailJS](https://www.emailjs.com/) credentials:

```bash
cp .env.example .env
```

```env
VITE_SERVICE_ID=your_service_id
VITE_TEMPLATE_ID=your_template_id
VITE_PUBLIC_KEY=your_public_key
```

### 3. Run the development server

```bash
npm run dev
```

---

## Available Scripts

| Command                | Description                              |
| ---------------------- | ---------------------------------------- |
| `npm run dev`          | Start Vite development server            |
| `npm run build`        | Build production bundle into `dist/`     |
| `npm run preview`      | Preview production build locally         |
| `npm run lint`         | Run ESLint across all source files       |
| `npm run format`       | Format codebase with Prettier            |
| `npm run format:check` | Check formatting without modifying files |
| `npm test`             | Run Vitest unit & component tests        |
| `npm run deploy`       | Build and publish `dist/` to `gh-pages`  |

> **GitHub Actions Deployment:** Configure `VITE_SERVICE_ID`, `VITE_TEMPLATE_ID`, and `VITE_PUBLIC_KEY` as repository secrets so `.github/workflows/deploy.yml` injects them during automated builds.
