# @aibuild/rime-react

A lightweight React 18 playground that demonstrates how to embed [`@aibuild/rime-worker`](../../packages/rime-worker) in a web app. It ships with a minimalist virtual keyboard powered by [`simple-keyboard`](https://github.com/hodgef/simple-keyboard) and mirrors the core behaviour of the Vue-based `vrime-app`.

## Features

- React 18 + Vite build pipeline.
- Worker bridge for sending key events to the Rime engine.
- Candidate list UI with paging and schema switching.
- On-screen keyboard using `simple-keyboard` plus hardware keyboard support.

## Getting started

From the repository root:

1. Install dependencies (once):

   ```bash
   pnpm install
   ```

2. Build the shared Rime worker bundle (required the first time, or whenever the worker changes):

   ```bash
   pnpm run build:worker
   ```

3. Sync the worker artefacts and start the dev server:

   ```bash
   pnpm --filter @aibuild/rime-react run dev
   ```

   The app will be available at <http://localhost:5173> by default. The dev script copies the latest worker output into `public/` before launching Vite and exits with a helpful hint if the bundle is missing.

4. To produce a production build:

   ```bash
   pnpm --filter @aibuild/rime-react run build
   ```

   The compiled assets live under `apps/rime-react/dist/`.

## Project layout

```
apps/rime-react/
├── public/             # Rime worker bundle copied here via sync-worker.mjs
├── scripts/
│   └── sync-worker.mjs # Mirrors the vrime-app workflow
├── src/
│   ├── components/     # React UI components (on-screen keyboard)
│   ├── hooks/          # useRime hook coordinating worker state
│   ├── rime/           # Key mapping helpers & schema metadata
│   ├── types/          # Shared TypeScript models
│   ├── App.tsx         # Main UI
│   └── main.tsx        # App bootstrap
└── package.json        # Workspace manifest
```

## Notes

- The `sync-worker` script wipes and recopies the worker artefacts every run. It matches the behaviour used in `apps/vrime-app` so both apps stay in sync.
- The UI intentionally omits several advanced settings available in `vrime-app` (options toggles, voice input, theme switching) to keep the example approachable.
- If you need to extend the integration (e.g. variant selection, option toggles), inspect `apps/vrime-app/src/control.ts` for reference.
