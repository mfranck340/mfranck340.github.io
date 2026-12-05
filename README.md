# Franck Fierro — Engineering & Research Portfolio

Personal site for my work in software engineering, artificial intelligence and autonomous systems. Built with Astro, Tailwind CSS and daisyUI. Hosted on [GitHub Pages](https://mfranck340.github.io/).

## Local development

With Node.js 22 and pnpm 9:

```bash
pnpm install --frozen-lockfile
pnpm run dev
pnpm run build
pnpm run preview
```

GitHub Actions builds and deploys the site when changes land on `main`.

## Content

- **Work:** Home links to case studies for Route Tracking Benchmark and commit-city. Figures and recordings come from the public projects. Benchmark measurements in `src/data/benchmark-results.json` identify the source revision and runs.
- **Research:** `src/content/publications.ts` holds the bibliographic records, summaries, supplementary figures and original publication or conference links.
- **CV:** Update `src/data/cv.json` for the web version and keep `public/cv/Franck_Fierro_CV.pdf` in sync.
- **News:** Edit `src/content/news.ts`. Adding `robot-2026.webp` and `itsc-2026.webp` under `src/assets/news/` enables the event photos. JPG and PNG are also supported. Describe the actual photo in its `imageAlt` field.
- **Notes:** Entries in `src/content/notes.ts` link to the articles in `src/pages/notes/`.

## Metadata and privacy

The site publishes a sitemap, robots.txt, canonical URLs, Person structured data and social sharing images. The build does not load analytics or send page views to Google Analytics.

## Acknowledgements

Based on [Astrofy](https://github.com/manuelernestog/astrofy). Original template and dependencies retain their respective licenses.
