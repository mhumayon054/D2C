# D2C with Talha — React JSX rebuild

A Vite + React + Tailwind-ready rebuild of the D2C with Talha landing page, matched to the provided screenshots and current live page structure.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Notes

- The layout is built in `src/App.jsx`.
- Pixel-matching CSS is in `src/styles.css`.
- The design uses live CDN image URLs from the existing site for logo, phone showcase, audit icons, results screenshots, and guarantee badge.
- The form is frontend-only. Connect your CRM/API in the `HeroForm` component.
