# Franck Fierro | Software Engineering Portfolio

**Software Engineer | Backend, Distributed & Real-Time Systems**

I build Python services for industrial data ingestion and study how real-time systems perform. My work in Madrid combines backend development and observability with applied research in robotics and AI.

[Portfolio](https://mfranck340.github.io/) · [CV](https://mfranck340.github.io/cv/) · [Publications](https://mfranck340.github.io/publications/) · [Research news](https://mfranck340.github.io/news/)

## Selected work

- **DriveStack.** A distributed CARLA simulation follows a predefined route in Docker Compose. Optional monitoring on a single k3s node tracks controller timing, sensor rates and service health. [Code and dashboards](https://github.com/mfranck340/drive-stack)
- **INARTRANS 4.0.** I built a Python service with FastAPI to ingest inspection images and store freight-wagon detections in MongoDB. [Related IEEE ITSC 2026 paper](https://mfranck340.github.io/publications/freight-wagon-monitoring-digital-twin-itsc2026/)
- **Route Tracking Benchmark.** I compared four route-tracking controllers in CARLA under the same conditions and published the benchmark code and experiment logs. [Route-tracking benchmark](https://github.com/mfranck340/route-tracking-benchmark)
- **Commit City.** I built a GitHub Action that turns a year of GitHub contributions into an animated SVG city. [Commit City](https://github.com/mfranck340/commit-city)
- **Minishell.** I worked with a teammate to build a Unix-style shell in C with pipelines, redirections, heredocs, and signal handling. [Minishell](https://github.com/mfranck340/minishell)
- **Autonomous Car Demos.** I tested driving software on a real vehicle with the RobeSafe team and a safety driver. [AVAD event](https://cultura.uah.es/es/evento/Coche-autonomo.-Proyecto-AVAD/)

## About the site

The portfolio is a static site built with Astro, TypeScript, Tailwind CSS, and daisyUI. It includes a downloadable CV, individual pages for research publications, and a news archive.

- The [CV page](src/pages/cv.astro) links to the [downloadable PDF](public/cv/Franck_Fierro_CV.pdf).
- Featured projects are defined on the home page. [Home page source](src/pages/index.astro)
- Publications and research news are maintained as TypeScript data. [Publications data](src/content/publications.ts) · [News data](src/content/news.ts)
- Site metadata, profile links, and the CV download path are set in the site configuration. [Site configuration](src/config.ts)

## Run locally

Use Node.js 22 and pnpm 9. From the repository root, install dependencies and start the development server.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:4321](http://localhost:4321). To build and preview the production site, run the following commands.

```sh
pnpm build
pnpm preview
```

The build writes the static site to `dist/`. Google Analytics is optional. To enable it locally, copy the example environment file to `.env` and set `PUBLIC_GA_MEASUREMENT_ID`. [Example environment file](.env.example)

## Deployment

GitHub Actions builds and publishes the static site to GitHub Pages on pushes to `main`. The workflow also supports manual runs. [Deployment workflow](.github/workflows/deploy.yml)

## Credits and license

The site is adapted from Manuel Ernesto Garcia's MIT-licensed Astrofy template. [Astrofy](https://github.com/manuelernestog/astrofy) · [MIT license](LICENSE)
