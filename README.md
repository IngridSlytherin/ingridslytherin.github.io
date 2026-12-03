
# Ingrid Padilha — Portfolio

A single-page portfolio for Ingrid Padilha, a full-stack developer based in São Paulo, Brazil. It is built with React, TypeScript and Vite, with hand-written CSS in `src/index.css`, with static deployment to GitHub Pages.

## Requirements

- Node.js 24 or later
- npm

## Run locally

```sh
npm ci
npm run dev
```

Vite prints the local development URL in the terminal.

## Production build

```sh
npm run build
npm run preview
```

The static production site is generated in `dist/`.

## Content and assets

Portfolio copy and project, experience and skills data live in `src/data/content.ts`.

The page is drawn as a transit map: each line in `lines` is a kind of work and each project is a station on it. To add a project, add it to `projects` with its `line`, then give it a position on the map in `stations` in `src/components/LineMap.tsx`.

A project can show a screenshot (`public/images/`), a table of endpoints or a small architecture diagram as its preview, or nothing.

## Deploy to GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds and deploys the site with the official GitHub Pages actions whenever code is pushed to `main`. It can also be started manually from the Actions tab.

In the repository settings, open **Settings → Pages** and select **GitHub Actions** as the build and deployment source. The Vite base path is `/`, as required for this user site at `https://ingridslytherin.github.io/`.
