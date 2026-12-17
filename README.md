# Velha Neurotica

Velha Neurotica is a browser‑based **tic‑tac‑toe** game written with **Angular 22**.  The game is intentionally simple but showcases several interesting features:

* An **AI opponent** built with the [brain.js](https://github.com/brainjs/brain.js) neural‑network library.
* Unit tests written with **Vitest**.
* A small deployment pipeline that publishes the application to GitHub Pages.

## Table of Contents

- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [Development](#development)
- [Building](#building)
- [Testing](#testing)
- [Deployment](#deployment)
- [Project Architecture](#project-architecture)
- [AI Engine](#ai-engine)
- [Contributing](#contributing)
- [License](#license)

## Prerequisites

| Tool | Minimum Version | Notes |
|------|-----------------|-------|
| **Node.js** | `>=20.0` | LTS recommended |
| **npm** | `>=10.0` | Comes with Node.js 20 |
| **Angular CLI** | `22.3.0` | Installed via `npm install -g @angular/cli@22.3.0` |

If you prefer Yarn, replace the `npm` commands below with `yarn` equivalents.

## Getting Started

Clone the repository and install dependencies:

```bash
git clone https://github.com/ozaru/velha-neurotica.git
cd velha-neurotica
npm ci
```

Start the local development server:

```bash
npm start
```

The application will be served at <http://localhost:4200>.  It automatically reloads on file changes.

## Development

### Angular CLI Commands

* `ng serve` – start the dev server.
* `ng generate component <name>` – scaffold a new component.
* `ng build` – build the project for production.
* `ng test` – run unit tests.
* `ng e2e` – run end‑to‑end tests (no tests are bundled yet).

### Code Structure

```
src/
 ├─ app/
 │   ├─ services/
 │   │   ├─ jogo.ts          ← game logic
 │   │   ├─ npc.service.ts   ← AI wrapper
 │   │   └─ treino.json      ← pre‑trained network weights
 │   ├─ app.ts               ← bootstrap component
 │   ├─ app.html             ← root template
 │   └─ ...
 └─ assets/
	 └─ introducao.md        ← project intro (markdown)
```

The core game state lives in **`jogo.ts`**; it exposes the public API used by the root component.  The AI logic is a thin wrapper around `brain.js`, which loads a pre‑trained model from **`treino.json`**.

## Building

Build for production:

```bash
npm run build
```

The output is placed under `dist/velha-neurotica`.  For a quick preview, you can serve the folder with a static server:

```bash
npm run serve
```

The `serve` script uses `http-server` to expose the compiled app on port 8080.

## Testing

Unit tests use **Vitest** and are located under `src/app/services/*.spec.ts`.

Run the tests once:

```bash
npm test
```

For a watch mode that re‑runs tests on file changes:

```bash
npm run watch
```

> **Tip**: If a test fails, the console output will include a diff and a stack trace.

## Deployment

The project contains a small GitHub‑Actions workflow (not included here) that triggers on `push` to `main` and runs:

1. `npm ci` to install deps.
2. `npm run build -- --configuration production` to build.
3. `npx angular-cli-ghpages --dir=dist/velha-neurotica/browser --no-silent` to publish to `https://ozaru.github.io/velha-neurotica/`.

You can deploy manually from the CLI with:

```bash
npm run github-deploy
```

## Project Architecture

* **App Module** – bootstraps `AppComponent` and imports `MarkdownModule` for rendering Markdown.
* **Game Service** – `Jogo` holds game state and logic.
* **NPC Service** – Wraps `brain.js` neural network.  It loads the JSON weights at construction time and exposes `escolherJogada`.
* **UI** – Simple button grid representing the 3×3 board.  The UI updates via Angular change detection.

## AI Engine

The AI model is a small multi‑layer perceptron trained to play tic‑tac‑toe.  The training data is stored in `treino.json`.  The service loads the network once, so the first move is instant.

You can experiment with training a new model:

```bash
node scripts/train.js
```

> **Note**: The training script is not part of the repo; you can add it if you wish.

## Contributing

1. Fork the repo.
2. Create a feature branch: `git checkout -b feature/foo`.
3. Run `npm ci` and `npm test` to ensure all tests pass.
4. Submit a pull request.

### Style
* Use `npm run lint` (pre‑configured with ESLint + Prettier).
* All code must compile (`tsc --noEmit`).

### Tests
Add unit tests for any new service logic or components.  All tests should pass locally before submitting.

## License

This project is released under the **MIT License**.

---

If you encounter any issues or have questions, feel free to open an issue or reach out via the project's GitHub Discussions.
