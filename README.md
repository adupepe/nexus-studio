# NEXUS STUDIO

Futuristic, industrial-luxury portfolio demonstrating advanced web experiences, 3D/WebGL, and precision frontend engineering.

## Features

- Interactive 3D hero with procedural mechanical core (Three.js / React Three Fiber)
- GSAP-ready architecture
- Language switch (EN / PL)
- Fully functional contact form (mailto for static hosting)
- Responsive, accessible, performance-conscious
- Ready for GitHub Pages deployment

## Local Development

```bash
npm install
npm run dev
```

## Build & Deploy

```bash
npm run build
```

The project includes a GitHub Actions workflow (`.github/workflows/deploy.yml`) that automatically deploys to GitHub Pages on push to `main`.

### Setup for GitHub Pages

1. Create a repository named `nexus-studio`
2. Push this code
3. In repository Settings → Pages, set source to **GitHub Actions**
4. Update the base path in `vite.config.ts` if your repository name differs
5. Update the email and social links in `src/data/config.ts`

## Configuration

All editable content (projects, services, translations, contact email) lives in:

`src/data/config.ts`

## Technologies

React · TypeScript · Three.js · React Three Fiber · GSAP · Vite

---

This portfolio is a conceptual demonstration. All projects marked "CONCEPTUAL" were created as technical showcases, not for real clients.
