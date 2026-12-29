# DecisionBoard V0.2.0 — Local development

## Requirements

- Node.js 22.6 or newer
- npm

## Run locally

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. Run `npm run typecheck` for TypeScript checks, `npm run test:local-draft` for parser regression tests, and `npm run build` for a production build.

## GitHub Pages build

The Pages workflow runs `npm run build:pages`, which builds assets for the repository subpath `/DecisionBoard/`. Pages uses hash-based app routes so reloading a meeting, history, or report URL does not require a server-side rewrite.

## V0.2.0 scope

This version is a browser-only prototype. Meetings, preferences, and unfinished Just Talk drafts stay in the current browser's local storage; existing V0.1 data remains available. Just Talk uses transparent local rules and asks the user to review suggested values. Optional Web Speech API input depends on browser support and may be processed by the browser's provider; the app stores editable text, not raw audio. The committee uses deterministic simulations; no live AI provider, API key, account, server database, or cross-device sync is configured.
