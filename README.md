# D2C with Talha - React + Tailwind Landing Page

This is a production-ready Vite React JSX recreation of the D2C with Talha landing page structure.

## Tech stack

- React JSX
- Vite
- Tailwind CSS
- Lucide React icons
- Responsive desktop, tablet and mobile sections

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

- Image assets are loaded from the current website CDN URLs. To make the project fully offline, download those images and replace the URLs in `src/App.jsx` with local `/assets/...` paths.
- The form is frontend-only. Connect it to your CRM/API inside `HeroForm` in `src/App.jsx`.
