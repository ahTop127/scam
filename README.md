# AskVigil — Scam Detection Web App

React + Vite + TypeScript front-end for checking suspicious messages, URLs, images, and QR codes, with guidance and learning content.

## Stack

- React 18, React Router 7, TypeScript  
- Vite 6, Tailwind CSS 4  
- Vitest + Testing Library for unit tests  

## Scripts

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
npm run test
```

## Layout

- `src/app/` — UI: `pages/`, `components/`, routes  
- `src/app/pages/home/` — refactored home (hero, detection hub, stats, FAQ, personalization)  
- `src/lib/` — types, config, API facades (mock), constants, `storage/`, `utils/`  
- `src/assets/` — bundled images  

Path aliases: `@`, `@components`, `@pages`, `@lib`, `@hooks`, `@assets` (see `vite.config.ts` and `tsconfig.json`).

## API

`src/lib/api/` exposes async functions (`detectScam`, guidance/learning helpers) backed by **mock data** in `src/lib/utils/mockData.ts`. Point `VITE_API_URL` at a real backend when ready.
