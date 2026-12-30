# AI Response Evaluator
Compare two AI responses by hand, score them, and keep reports. Vanilla HTML/CSS/JS, no backend or API key.

## Run
Unzip and open `index.html` (or `python3 -m http.server`).

## Structure
- `js/storage.js`: data model, validation, sample, LocalStorage
- `js/app.js`: scoring, views, export/import
- `css/style.css`: themes and responsive layout

## Features
Dashboard, evaluation form with custom criteria, reports with print/PDF, history search/filters, model analytics, JSON/CSV export, safe JSON import, dark/light theme.

## Known limitations
CSS bar charts (no Chart.js), no Lucide icons, system font fallback, no separate response preview, no model filter dropdown (use search), data stays in one browser.
