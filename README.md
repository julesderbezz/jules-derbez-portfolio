# Jules Derbez Portfolio

A minimal, tech-style portfolio website for showcasing engineering, design, and project work.

## Local preview

Open `index.html` directly in a browser, or use a small local web server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Customization

Pages and their page-specific assets are grouped by section:

- `projects/` — project page, styles, and project images
- `skills/` — skills page, styles, software ratings, and languages
- `files/documents/` — optional downloads to link from relevant project pages
- `career/` — career page and styles
- `contact/` — contact page and styles
- `assets/` — shared styles and scripts used across pages

The home page remains at the repository root as `index.html` for GitHub Pages.
Place images alongside the page that uses them, then update that page's relative links.
Shared navigation, theme, language,
and footer behavior lives in `assets/js/`.
The original root-level Files URL redirects to the Skills page.

This site is intentionally lightweight and static so it can be changed quickly before moving to a custom domain or deployment platform.















