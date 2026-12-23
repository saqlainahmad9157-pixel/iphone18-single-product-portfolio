# iPhone 18 — Single Product Portfolio

A frontend-only university semester project presenting one independent iPhone 18 concept.

## Run

```powershell
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

## Production build

```powershell
cd frontend
npm run build
npm run preview
```

## Project structure

- `frontend/src/App.jsx` — page sections and interactive state
- `frontend/src/components/PhoneStage.jsx` — reusable animated product visual
- `frontend/src/styles.css` — responsive visual system and layouts
- `frontend/vite.config.js` — relative build paths for static hosting
- `frontend/scripts/generate-phone-assets.js` — regenerates original front, rear and side SVGs
- `frontend/public/products/` — original concept SVG product artwork

This project contains no backend, database, login, cart, checkout, payment, or order functionality. All specifications, finishes and storage choices are illustrative concept information.

The Vite build uses base-relative paths so the site and its product artwork work when hosted at the domain root or inside a project subdirectory.
