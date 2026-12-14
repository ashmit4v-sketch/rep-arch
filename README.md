# Ashmit V — Semantic & Responsive Portfolio

A multi-page personal portfolio built with semantic HTML5, WCAG 2.1 accessibility landmarks, advanced CSS3 architecture, and dynamic light/dark theming.

## Key Features

- **CSS Grid (2D Layouts):** Asymmetric hero grid, responsive multi-column skill/project bento grids, featured spanning case study card (`projects.html`), two-column about overview (`about.html`), and sticky contact layout (`contact.html`).
- **Flexbox Alignment:** Sticky glassmorphic header navigation, theme toggle pill, action button groups, equal-height card footers, tag lists, and footer alignment.
- **Mobile-First Responsive Design:** Base mobile styles progressively enhanced via `min-width` media queries (`40rem`, `48rem`, `64rem`) for mobile, tablet, and desktop screens.
- **Dynamic Light & Dark Mode:** Custom CSS variables in `:root`, automatic OS preference syncing via `@media (prefers-color-scheme: dark)`, and a persistent Light/Dark toggle (`theme.js`) synchronized across all pages.
- **Accessibility & SEO:** Skip links, visible `:focus-visible` outlines, WCAG AA/AAA contrast in both themes, `prefers-reduced-motion` support, semantic `<figure>`/`<table>`/`<fieldset>` markup, and Open Graph metadata.

## Files

- `index.html` — Home page with hero, technical highlights, core focus grid, and featured work
- `about.html` — Profile summary grid, education cards, and accessible skills overview table
- `projects.html` — Featured and grid-aligned project case studies
- `contact.html` — Responsive 2D contact layout with validated, accessible form
- `styles.css` — Mobile-first CSS3 stylesheet with custom variables, CSS Grid, Flexbox, and light/dark themes
- `theme.js` — Theme controller syncing `localStorage` and `prefers-color-scheme`
- `assets/` — Local SVG illustrations with explicit dimensions and accessible titles
- `robots.txt` — Search crawler rules for SEO audits

## How to Preview Locally

1. Open a terminal inside this folder and run:
   ```powershell
   python -m http.server 8000
   ```
2. Open `http://localhost:8000` in your browser.
3. Resize the viewport (mobile, tablet, desktop) and click **Dark Mode / Light Mode** in the header to test both themes.
