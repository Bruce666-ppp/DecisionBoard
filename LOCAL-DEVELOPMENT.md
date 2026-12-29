# DecisionBoard V0.1 — Local development

## Requirements

- Node.js 20.19 or newer
- npm

## Run locally

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. Run `npm run typecheck` for TypeScript checks and `npm run build` for a production build.

## GitHub Pages build

The Pages workflow runs `npm run build:pages`, which builds assets for the repository subpath `/DecisionBoard/`. Pages uses hash-based app routes so reloading a meeting, history, or report URL does not require a server-side rewrite.

## V0.1 scope

This version is a browser-only prototype. Meetings and preferences stay in the current browser's local storage. The committee uses deterministic simulated responses; no live AI provider, API key, account, server database, or cross-device sync is configured. The provider interface is included as an extension boundary only.
