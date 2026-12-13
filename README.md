# The Image Project

Angular 17 website for The Image Project, with prerendered homepage, founder profile and service pages.

## Run locally

```bash
npm install
npm start
```

`npm start` creates responsive image files and serves the app through Angular SSR at `http://localhost:4200`.

## Build for Netlify

```bash
npm run build
```

The build optimizes the source images and prerenders all routes into `dist/the-image-project/browser`. Netlify is configured in `netlify.toml` to publish that folder. No Node server is required for the deployed prerendered pages.

## Routes

- `/` — homepage
- `/dr-meghana-muralidharan/` — founder profile
- `/korean-personal-colour-analysis/`
- `/body-shape-assessment/`
- `/face-shape-evaluation/`
- `/power-dressing/`
- `/presence-and-image-edit/`
- `/signature-style-discovery/`
- `/style-reset/`
- `/personal-styling-and-event-shopping/`
- `/the-wedding-edit/`
- `/corporate-image-workshops/`

Routes and prerender list are in `src/app/app.routes.ts` and `angular.json`. Service copy and original images are in `src/assets/data` and `src/assets/images`.

## Images and fonts

`npm run optimize:images` creates WebP and AVIF responsive variants in `public/img` from the originals in `src/assets/images`. The site uses self-hosted Cormorant Garamond and Jost fonts from Fontsource packages.

## Crawl and accessibility files

`public/robots.txt` and `public/sitemap.xml` are published at the site root. The homepage and service pages include canonical and Open Graph metadata, and structured data is generated from confirmed on-site facts. Reveal animations are browser-only so prerendered text remains visible to crawlers and users.
