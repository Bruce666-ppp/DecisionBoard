# DecisionBoard

**Many Minds. Better Decisions.**

A local-first decision workspace that helps people examine a difficult choice through a structured, simulated committee discussion. The decision owner stays in control.

[![Deploy to GitHub Pages](https://github.com/Bruce666-ppp/DecisionBoard/actions/workflows/deploy-pages.yml/badge.svg?branch=main)](https://github.com/Bruce666-ppp/DecisionBoard/actions/workflows/deploy-pages.yml)

## Live Demo

**[Launch DecisionBoard](https://bruce666-ppp.github.io/DecisionBoard/)** · [Start a meeting](https://bruce666-ppp.github.io/DecisionBoard/#/new)

> V0.1 is a functional prototype using deterministic simulated committee interactions. It does not make live LLM calls or verify external evidence.

To try it, open **Start a decision room**, choose a template, add a decision question, and create the room. You can also open one of the completed sample decisions from the dashboard. In a new room, advance through the stages to see the simulation, voting, and report.

## Project Overview

DecisionBoard gives a decision owner a repeatable way to frame a choice, compare options, record disagreement, and identify what evidence is still missing. It is designed for decisions where trade-offs, risks, or affected stakeholders deserve more than a single unstructured response.

A committee format separates perspectives into explicit roles and gives them a shared process: independent analysis, challenge, revision, and voting. That structure can make assumptions and dissent easier to inspect than a conventional single-agent conversation. In V0.1, however, those roles are simulated with deterministic examples; they are not independent AI agents. DecisionBoard is a decision-support aid, not an authority, prediction, or source of professional advice. The person convening the room remains responsible for the final decision.

## Key Features and Implementation Status

| Status | Feature | V0.1 behavior |
| --- | --- | --- |
| Implemented | Decision rooms | Capture a question, background, options, objectives, constraints, and budget. Empty options can be proposed by the demo preparation step. |
| Implemented | Committee templates | Start with product, research, career, startup, design, personal, or custom perspectives. |
| Implemented | Committee builder | Edit voter roles, names, prompts, principles, enabled state, and order. The moderator is non-voting. |
| Implemented | Staged discussion | Run preparation, independent views, cross-examination, revision and voting, then synthesis. |
| Implemented | User participation | Add room-wide or targeted interventions, add options, pause or resume, or end early and synthesize. |
| Implemented | Decision reports | Review simulated votes, conditional support, minority views, risks, missing evidence, and next steps. Export Markdown or JSON. |
| Implemented | Meeting history | Search, filter, reopen, duplicate, and delete local meeting records. |
| Implemented | Local preferences | Keep meetings in browser local storage; switch theme and interface language. |
| Partial | Localization | English, Simplified Chinese, and Traditional Chinese controls are available; some explanatory copy remains English. |
| Planned | Live AI analysis | A provider interface is present as an extension boundary, but no live provider or model calls are configured. |
| Planned | Evidence and collaboration | Source verification, multi-model collaboration, and richer argument tracking are not implemented. |

## How It Works

1. **Frame the decision.** Enter a question, context, objectives, constraints, budget, and any known options.
2. **Configure the committee.** Select a template and adjust the roles and perspectives for the decision.
3. **Prepare the room.** The demo moderator restates the question and identifies the options or suggests starting options.
4. **Compare independent views.** Each enabled voting role contributes a deterministic example from its configured perspective.
5. **Challenge and revise.** The cross-examination stage surfaces assumptions. The revision-and-voting stage records simulated positions and conditional support.
6. **Review the synthesis.** The report preserves dissent, risks, missing evidence, and next steps. The user makes the decision.

All discussion text, votes, and confidence values in Demo Mode are examples, not model outputs or objective measurements.

## Product Screenshots

The screenshots below were captured from the running DecisionBoard application.

### Dashboard

![DecisionBoard dashboard with recent rooms and sample decisions](docs/screenshots/dashboard.jpg)

### Committee Builder

![Committee builder showing six voting roles and a non-voting moderator](docs/screenshots/committee-builder.jpg)

### Meeting Room

![Completed simulated meeting room with staged discussion, votes, and decision brief](docs/screenshots/meeting-room.jpg)

### Decision Report

![Decision report showing synthesis, minority views, risks, next steps, and votes](docs/screenshots/decision-report.jpg)

## System Architecture

The published site is a static React application. The active V0.1 meeting flow runs in the browser; it does not call a backend or model service.

```mermaid
flowchart LR
  User[Decision owner] --> UI[React and Wouter interface]
  UI --> Engine[Deterministic demo engine]
  Profiles[Committee profiles] --> Engine
  Engine --> Stages[Simulated meeting stages]
  Engine --> Votes[Simulated votes]
  Stages --> Report[Structured decision report]
  Votes --> Report
  UI <--> Storage[Browser localStorage]
  Provider[AIProvider and MeetingOrchestrator types only] -. future integration, not connected .-> Engine
```

**Stack:** React, TypeScript, Vite, Tailwind CSS, Wouter, and Lucide icons. GitHub Actions builds the static assets and deploys them to GitHub Pages. Wouter uses hash routes on Pages so internal routes continue to work when a visitor reloads the page under the repository subpath.

### Main modules

- `src/App.tsx` contains routes, screens, and user interactions.
- `src/lib/model.ts` defines meeting, committee, vote, intervention, and report types.
- `src/lib/engine.ts` provides sample meetings, deterministic discussion rounds, simulated votes, and report generation.
- `src/lib/persist.ts` stores and loads state from browser local storage.
- `src/lib/provider.ts` defines future provider and orchestration interfaces; the current meeting flow does not use them.

## Demo Mode vs. Live AI Mode

**Demo Mode is the only configured mode in V0.1.** Responses and votes are generated locally by deterministic code. No LLM, external source, or live data is used. A provider contract exists in the code, but no provider implementation, credential form, or model request is wired into the application.

Do not treat a simulated response as genuine AI reasoning, verified evidence, or a recommendation. A future Live AI mode would require an explicit provider integration, secure credential handling, cost controls, and separate evaluation.

## Local Development

### Prerequisites

- Node.js 20.19 or newer
- npm

### Install and run

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. No API key, environment variable, account, or database is required for Demo Mode.

### Checks and production build

```sh
npm run typecheck
npm run build
npm run build:pages
```

`npm run build:pages` builds for the GitHub Pages base path `/DecisionBoard/`. The Pages workflow runs on pushes to `main` and can also be started manually from GitHub Actions.

## Repository Structure

```text
.
├── .github/workflows/deploy-pages.yml  # Static Pages build and deployment
├── docs/screenshots/                   # Real application screenshots
├── public/                             # Favicon and static files
├── src/
│   ├── components/error-boundary.tsx
│   ├── lib/                             # Engine, models, persistence, provider contract
│   ├── App.tsx                          # Routes and product screens
│   ├── index.css                        # Application styles
│   └── main.tsx                         # Application entry and Pages routing
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Current Limitations

- Discussion, votes, and confidence scores are deterministic samples; they do not reason over or verify the user's evidence.
- Data is stored only in the current browser. There are no accounts, server backup, or cross-device synchronization.
- There is no live AI provider, server API, or database integration.
- Exports support Markdown and JSON; PDF export is not implemented.
- Some supporting interface text is not translated in every language.
- The current `App.tsx` suppresses TypeScript diagnostics with `@ts-nocheck`; Vite also reports a non-blocking duplicate localization-key warning.

## Roadmap

- Connect an approved LLM provider with clear model, privacy, and cost controls.
- Support multi-model committee collaboration and preserve opinion changes across rounds.
- Improve argument tracking and visualize support, challenges, and unresolved questions.
- Add evidence capture and source verification with visible citations.
- Explore decision visualizations and human-AI decision-making research.
- Consider optional account-based persistence only if cross-device access becomes a requirement.

## License

This project uses the existing [MIT License](LICENSE).
