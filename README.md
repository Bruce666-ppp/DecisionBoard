# DecisionBoard

**Many Minds. Better Decisions.**

A local-first decision workspace that helps people examine a difficult choice through a structured, simulated committee discussion. The decision owner stays in control.

[![Deploy to GitHub Pages](https://github.com/Bruce666-ppp/DecisionBoard/actions/workflows/deploy-pages.yml/badge.svg?branch=main)](https://github.com/Bruce666-ppp/DecisionBoard/actions/workflows/deploy-pages.yml)

## Live Demo

**[Launch DecisionBoard](https://bruce666-ppp.github.io/DecisionBoard/#/)** · [Start a meeting](https://bruce666-ppp.github.io/DecisionBoard/#/new)

> V0.2.0 remains a local-first prototype. Its committee and reports use deterministic simulations; Just Talk uses transparent local rules, not a live model. Browser speech recognition is optional and may rely on the browser provider.

Start with **Just Talk** to type or dictate naturally, then review the extracted draft and confirm it before creating a room. The draft keeps your original wording, labels inferred fields, and does not invent options. You can also use **Structured setup** or open a completed sample decision.

## Project Overview

DecisionBoard gives a decision owner a repeatable way to frame a choice, compare options, record disagreement, and identify what evidence is still missing. It is designed for decisions where trade-offs, risks, or affected stakeholders deserve more than a single unstructured response.

A committee format separates perspectives into explicit roles and gives them a shared process: independent analysis, challenge, revision, and voting. That structure can make assumptions and dissent easier to inspect than a conventional single-agent conversation. In V0.2.0, those roles are still simulated with deterministic examples; they are not independent AI agents. DecisionBoard is a decision-support aid, not an authority, prediction, or source of professional advice. The person convening the room remains responsible for the final decision.

## Key Features and Implementation Status

| Status | Feature | V0.2.0 behavior |
| --- | --- | --- |
| Implemented | Decision rooms | Capture a question, background, options, objectives, constraints, and budget. Empty options can be proposed later by the clearly simulated demo preparation step. |
| Implemented | Just Talk | Type a free-form transcript, review a local rule-based decision brief, correct every field, and confirm before creating a room. Stated, suggested, and missing values are labeled. |
| Partial | Browser speech recognition | Optional Web Speech API input supports English, Mandarin, and Cantonese locale choices where the browser provides them. The transcript stays editable; browser support and speech processing vary. |
| Implemented | Committee templates | Start with product, research, career, startup, design, personal, or custom perspectives. |
| Implemented | Committee builder | Edit voter roles, names, prompts, principles, enabled state, and order. The moderator is non-voting. |
| Implemented | Staged discussion | Run preparation, independent views, cross-examination, revision and voting, then synthesis. |
| Implemented | User participation | Add room-wide or targeted interventions, add options, pause or resume, or end early and synthesize. |
| Implemented | Decision reports | Review simulated votes, conditional support, minority views, risks, missing evidence, and next steps. Export Markdown or JSON. |
| Implemented | Meeting history | Search, filter, reopen, duplicate, and delete local meeting records. |
| Implemented | Local preferences | Keep meetings and unfinished drafts in browser local storage; choose theme, output language, display density, and recognition language. V0.1 data remains under the existing storage key. |
| Partial | Localization | English, Simplified Chinese, and Traditional Chinese cover Just Talk, brief review, templates, dashboard, settings, and generated reports. Some committee, history, and meeting-room copy remains English; older saved messages without language metadata remain in their original language. |
| Planned | Live AI analysis | A provider interface is present as an extension boundary, but no live provider or model calls are configured. |
| Planned | Evidence and collaboration | Source verification, multi-model collaboration, and richer argument tracking are not implemented. |

## How It Works

1. **Start naturally or structure it yourself.** Just Talk accepts typed text or optional browser speech; Structured setup remains available.
2. **Review the local draft.** Correct the suggested title and question, add options or missing context, and check the provenance labels.
3. **Configure the committee.** Select a template and adjust the roles and perspectives for the decision.
4. **Prepare the room.** The demo moderator restates the question and identifies the options or suggests starting options.
5. **Compare, challenge, and vote.** The local deterministic engine presents simulated views and records simulated votes.
6. **Review the localized report.** It preserves dissent, risks, missing evidence, and next steps. The user makes the decision.

All discussion text, votes, and confidence values in Demo Mode are examples, not model outputs or objective measurements.

## Product Screenshots

The screenshots below were captured from the running DecisionBoard application.

### Dashboard

![DecisionBoard dashboard with Just Talk and structured setup](docs/screenshots/dashboard.jpg)

### Just Talk

![Just Talk with editable transcript and optional speech controls](docs/screenshots/just-talk.jpg)

![Responsive Just Talk layout on a phone-sized screen](docs/screenshots/just-talk-mobile.jpg)

### Committee Builder

![Committee builder showing six voting roles and a non-voting moderator](docs/screenshots/committee-builder.jpg)

### Meeting Room

![Completed simulated meeting room with staged discussion, votes, and decision brief](docs/screenshots/meeting-room.jpg)

### Decision Report

![Decision report showing synthesis, minority views, risks, next steps, and votes](docs/screenshots/decision-report.jpg)

## System Architecture

The published site is a static React application. Decision briefs, meetings, and simulated reports run in the browser. App code makes no backend, model, or external-source requests. When the user explicitly starts speech recognition, the browser may process audio through its own provider; DecisionBoard stores editable text, not raw audio.

```mermaid
flowchart LR
  User[Decision owner] --> UI[React and Wouter interface]
  UI --> Draft[Rule-based local draft]
  UI --> Speech[Optional browser speech recognition]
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
- `src/lib/local-draft.ts` extracts explicit information and labels inferred fields without a model call.
- `src/lib/use-speech-recognition.ts` wraps browser speech recognition and keeps the transcript editable.
- `src/lib/demo-localization.ts` provides localized simulated discussion and report text.
- `src/lib/persist.ts` migrates older saved preferences and stores state in browser local storage.
- `src/lib/provider.ts` defines future provider and extraction interfaces; no live provider is configured.

## Demo Mode vs. Live AI Mode

**Demo Mode is the only configured committee mode in V0.2.0.** Simulated responses and votes come from deterministic code. Just Talk extraction is rule-based and local. The application does not call an LLM, external source, backend, or live data API. Browser speech recognition is a separate optional browser capability and may process audio outside the app. No provider implementation, credential form, or model request is wired into DecisionBoard.

Do not treat a simulated response as genuine AI reasoning, verified evidence, or a recommendation. A future Live AI mode would require an explicit provider integration, secure credential handling, cost controls, and separate evaluation.

## Local Development

### Prerequisites

- Node.js 22.6 or newer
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
npm run test:local-draft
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
- Browser speech support, permission behavior, accuracy, and network use depend on the browser and device.
- Older V0.1 discussion messages do not contain localization metadata, so those archived messages are shown in their original language.
- Some supporting copy in the committee, history, and meeting-room screens remains untranslated.
- Exports support Markdown and JSON; PDF export is not implemented.
- `src/App.tsx` retains the pre-existing `@ts-nocheck` directive; new library modules are typechecked.

## V0.2.0 follow-up

- Finish translating the remaining committee, history, and meeting-room interface copy.
- Add a browser-driven test for microphone permission, final transcript delivery, and interrupted sessions across supported browsers.

## Roadmap

- Connect an approved LLM provider with clear model, privacy, and cost controls.
- Support multi-model committee collaboration and preserve opinion changes across rounds.
- Improve argument tracking and visualize support, challenges, and unresolved questions.
- Add evidence capture and source verification with visible citations.
- Explore decision visualizations and human-AI decision-making research.
- Consider optional account-based persistence only if cross-device access becomes a requirement.

## License

This project uses the existing [MIT License](LICENSE).
