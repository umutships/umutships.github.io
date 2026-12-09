# umutships — Umut Yavuz

An interactive personal portfolio inspired by GitHub's README view. A paper ship folds, sails across a small ocean scene, and connects the profile, projects, and contact information in one experience.

**Live site:** [umutships.github.io](https://umutships.github.io)

## Features

- Turkish and English interface, switched client-side on the same URL.
- Three color themes: Night, Daylight, and Sunset.
- Interactive paper-ship folding and steering, with an animated ocean and harbor.
- Optional ocean ambience and interaction sounds synthesized with the Web Audio API. Sound starts only after the visitor enables it.
- Project tables with detail dialogs, profile links, and a command terminal for navigating the ship and exploring projects.
- Responsive layout and reduced-motion support.

## Built with

React 19, TypeScript, Vite 8, Tailwind CSS 4, Lucide React, and browser APIs including Web Audio. The site is a static single-page application; no API key or backend service is required to build or deploy it. The contact form opens the visitor's mail app (with a Gmail fallback).

## Run locally

Requires Node.js 22 and npm.

```sh
npm ci
npm run dev
```

Vite prints the local development URL when the server starts.

## Build and verify

```sh
npm run build
npm run lint
npm run preview
```

`npm run build` creates the production site in `dist/` and verifies that the HTML references existing bundled JavaScript and CSS files. `npm run lint` runs the TypeScript compiler without emitting files.

## Deployment

GitHub Actions deploys the `main` branch to GitHub Pages using `.github/workflows/deploy.yml`:

1. GitHub-hosted runner checks out the repository and sets up Node.js 22.
2. `npm ci` installs the lockfile dependencies.
3. `npm run build` builds and verifies the production site.
4. `actions/upload-pages-artifact` uploads only `dist/`.
5. `actions/deploy-pages` publishes that artifact to GitHub Pages.

The Vite base path is `/`, matching this user site at `umutships.github.io`. The workflow requires the Pages write permission and Actions OIDC permission configured in the workflow. In the repository's Pages settings, select **GitHub Actions** as the build and deployment source.

## License

No license file is currently present, so the repository does not specify a license.
