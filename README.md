# Bhuvanyu Guru — Portfolio

Personal portfolio website for Bhuvanyu Guru, SDET & QA Automation Engineer.

**Live site:** https://bhuvanyu02.github.io/Portfolio/

## Tech Stack

- **React 18** + **Vite 5** — fast dev server and production build
- **Tailwind CSS 3** — utility-first styling
- **Framer Motion** — scroll-triggered animations
- **Lucide React** — consistent icon set
- **GitHub REST API** — live project data

## Features

- Dark / light theme toggle (persisted in localStorage)
- Responsive mobile navigation
- Smooth scroll between sections
- Live GitHub repository fetch with loading / error / rate-limit states
- Resume download button
- Accessible semantic HTML
- SEO meta + Open Graph tags
- GitHub Actions CI/CD → GitHub Pages

---

## Local Development

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:5173)
npm run dev

# Production build (output to /dist)
npm run build

# Preview production build locally
npm run preview
```

---

## Deployment to GitHub Pages

### First-time setup

1. The site lives in the **`Portfolio`** repository (`Bhuvanyu02/Portfolio`).
2. Push this project to the `main` branch.
3. In the repository, go to **Settings → Pages**.
4. Under **Source**, select **GitHub Actions**.
5. Push any commit — the workflow triggers automatically.

### Every subsequent deploy

Push to `main` → GitHub Actions runs `npm run build` → deploys `/dist` to GitHub Pages.

The site will be available at:
```
https://bhuvanyu02.github.io/Portfolio/
```

### Resume PDF

The "Download Resume" button in the Hero section downloads `public/Bhuvanyu_Guru_Resume.pdf`. Replace that file to update the resume.

---

## Project Structure

```
portfolio/
├── .github/workflows/deploy.yml   # GitHub Actions deploy workflow
├── public/
│   ├── favicon.svg
│   └── Bhuvanyu_Guru_Resume.pdf   # Downloadable resume
├── src/
│   ├── components/
│   │   ├── sections/              # Page sections (Hero, About, Skills …)
│   │   └── ui/                    # Shared UI (NavBar, Footer, …)
│   ├── data/
│   │   └── resumeData.js          # Single source of truth for all content
│   ├── hooks/
│   │   ├── useTheme.js            # Dark/light mode
│   │   └── useGitHubRepos.js      # GitHub API fetch
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css                  # Tailwind base + custom utilities
├── index.html
├── vite.config.js                 # base: '/Portfolio/'
├── tailwind.config.js
└── package.json
```

---

## Customisation

All professional content lives in **`src/data/resumeData.js`**. Edit that file to update any section — no component changes needed.

---

## License

MIT
