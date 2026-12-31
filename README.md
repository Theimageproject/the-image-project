# The Image Project

Angular 22 website rendered in the browser. The production build is a static site.

The newsletter uses the existing [Google Apps Script deployment](integrations/google-apps-script/README.md).

## Collaborate

The Collaborate page displays partner logos above the enquiry options. `npm start` and `npm run build` sync the public Drive folder using `integrations/sync-brand-logos.mjs`. An empty or unavailable listing keeps the previously saved `src/assets/images/brand-logos.json`.

## Run locally

```bash
npm ci
npm start
```

`npm start` runs Angular's development server at `http://localhost:4200`.

## Build

```bash
npm run build
```

The entry point is `dist/the-image-project/index.html`. Publish the contents of this folder together.

## Routes

Angular handles routes and legacy service links in `src/app/app.routes.ts`. For direct visits and refreshes, the static host must serve `index.html` for application routes. Service copy and optimized images are in `src/assets/data` and `src/assets/images`.

## Images and fonts

Store ready-to-publish WebP files in `src/assets/images/`. Angular copies them to `/img/` unchanged. Optimize new images before committing them. The site uses self-hosted Cormorant Garamond and Jost fonts from Fontsource packages.

## Search and link previews

`src/assets/robots.txt` and `src/assets/sitemap.xml` are published at the site root. Angular updates page content and metadata at runtime. Crawlers that skip JavaScript see only the shared HTML and its default metadata.
