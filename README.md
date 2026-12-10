# Prateek's Farewell Page :D

A little present from us at 2586Labs ✌🏻

Deployed on [https://xhack.vercel.app](https://xhack.vercel.app)

## Development

Use Node.js 22.22.2 (`nvm use`) and npm.

```sh
npm ci
npm start
npm test
npm run build
npm run preview
```

The Vite build writes static files to `build/`, preserving the previous hosting
output directory. `vercel.json` declares the build settings. React, the page
components, styles, content and public assets are unchanged by this migration.

Vitest checks the farewell content, quote photos and gallery destination.
Before changing the build or styling, compare the production page at desktop
and mobile sizes, including the introductory animation, custom cursor and
Google Photos link.
