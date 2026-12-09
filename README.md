# Hasan personal site

A mobile-first, single-page personal bio site built with React and Vite. The homepage lives in `src/pages/HomePage.jsx`, separate from the app entry point (`src/main.jsx`). Shared site chrome is defined once in `src/layouts/SiteLayout.jsx`, with the Hasan'sWeb logo, navigation, and footer in reusable components under `src/components/`. Add future pages under `src/pages/` and wrap them in `SiteLayout` to keep those three elements consistent.

## Run locally

```sh
npm install
npm run dev
```

To make a production build:

```sh
npm run build
```

## Homepage settings

The Settings button edits the homepage introduction, the accent color, and the background image URL. Changes are saved immediately to this browser's local storage, and the app also attempts to sync them to the Firebase Firestore document `siteContent/homepage`.

The Firebase web configuration is in `src/firebase.js`. It is client-side configuration (not a private credential); use Firebase Console application restrictions and Firestore Security Rules to protect the project. Enable Firestore in the Firebase Console and configure rules before expecting cloud saves. The settings UI is intentionally visible on the public page, so do **not** allow unrestricted public writes to the document on a production site. For a real deployment, add Firebase Authentication and restrict writes to the site owner; until then, local browser storage works without Firestore permissions.

Remote background images are shown in monochrome and under dark overlays so the site keeps its dark, single-accent palette. For best results, use a direct image URL.
