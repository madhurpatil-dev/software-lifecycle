# Software Versions & Lifecycle Explorer

An independent Angular application for browsing software release cycles, LTS status, support timelines, and end-of-life dates. Data requests are handled by a cached Netlify function.

## Lifecycle planning

The explorer includes product watchlists, stack lifecycle risk summaries, a curated Angular/Node.js/TypeScript compatibility reference, support and EOL calendar exports, release comparisons, and version-specific release-note links when the source provides them. Watchlists, recent changes, and catalog summaries are stored locally in the browser; alerts are checked only when the app is open and fresh product data is loaded.

## Local development

Requires Node.js 26.13.0 or newer.

```sh
npm install
npm start
```

The Angular development server does not emulate Netlify functions. For complete local API behavior, use `netlify dev` with the Netlify CLI installed.

## Build and tests

```sh
npm run build
npm test
npm run test:functions
```

## Netlify deployment

Use this folder as the Netlify site base directory. The included `netlify.toml` configures the Angular publish directory, serverless functions, and SPA route fallback.
