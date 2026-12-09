# Hasan personal site

A mobile-first, single-page personal bio site built with React and Vite. The homepage lives in `src/pages/HomePage.jsx`, separate from the app entry point (`src/main.jsx`). Shared site chrome is defined once in `src/layouts/SiteLayout.jsx`, with the Hasan'sWeb logo, navigation, and footer in reusable components under `src/components/`. The homepage keeps only its three destination cards; they link to `explore.html`, `about.html`, and `projects.html` when those pages are added.

## Run locally

```sh
npm install
npm run dev
```

To make a production build for local preview:

```sh
npm run build
npm run preview
```

## Publish directly from the repository root on GitHub Pages

This repository is set up for GitHub Pages **Deploy from a branch → main → /(root)**. Build and copy the compiled site into the repository root before publishing:

```sh
npm run build:root
```

Commit the generated root `index.html`, `assets/`, and `.nojekyll` together with your source changes, then select **Settings → Pages → Deploy from a branch → main → /(root)**. The Vite source template stays in `src/index.html`; do not publish the raw `src/` files as the site. The build uses relative asset paths, so it works at the repository Pages subpath too.

## Homepage settings

The Settings button edits the homepage copy (logo, navigation label, hero, the three destination buttons, and footer), accent color, and background image URL. The accent color drives the soft glow around the interface and photo. Changes are saved immediately to this browser's local storage, and the app also attempts to sync them to the Firebase Firestore document `siteContent/homepage`.

The Firebase web configuration is in `src/firebase.js`. It is client-side configuration (not a private credential); use Firebase Console application restrictions and Firestore Security Rules to protect the project. Enable Firestore in the Firebase Console and configure rules before expecting cloud saves. The settings UI is intentionally visible on the public page, so do **not** allow unrestricted public writes to the document on a production site. For a real deployment, add Firebase Authentication and restrict writes to the site owner; until then, local browser storage works without Firestore permissions.

Paste a direct image URL in Settings to set the background. The photo keeps its original colors and stays fully in frame without a cover crop or zoom effect; a subtle glow follows the selected accent color. The palette follows the referenced browser start page: deep navy surfaces with a bright lime accent by default.
