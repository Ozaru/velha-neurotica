# Copilot Agent Configuration for VelhaNeurotica

## Overview
This file defines a **Copilot agent** that tailors the AI assistant to the needs of the **Velha Neurotica** tic‑tac‑toe project.  It contains high‑level instructions and a set of simple, repeatable tasks that Copilot can execute when prompted by the user.

## General Guidance
- **Always use the Angular CLI** for generating components, services, and modules.  Avoid manual edits to `angular.json` unless absolutely necessary.
- **Keep the game logic pure** – `Jogo` lives in `src/app/services/jogo.ts`.  Do not move it out of that file unless you add a proper service wrapper.
- **The AI model is loaded from `src/app/services/treino.json`**.  Any changes to the model must be accompanied by a rebuild of the Angular app.

## Custom Tasks
Below are a few reusable tasks that Copilot can perform.  The syntax follows the Copilot task definition format.

```markdown
- name: add-import
  description: Insert a missing import statement at the top of a file.
  command: |-
    // Copilot will analyze the file, find an undefined identifier, and add the appropriate import.

- name: add-spec
  description: Generate a skeleton Vitest test file for a given service.
  command: |-
    // Copilot will create `src/app/services/<service>.spec.ts` with boilerplate imports and a basic test.

- name: refactor-rename
  description: Rename a variable or function across the project.
  command: |-
    // Copilot will use the language server rename feature.
```

> **Tip**: These tasks can be triggered by typing `@copilot add-import` or `@copilot add-spec` in the editor.

## Suggested Workflow
1. **Start the dev server** with `npm start`.
2. When you need a new component, run `ng generate component <name>`.
3. If a component needs a service, add it via `ng generate service <name>` and then use the `add-spec` task to scaffold tests.
4. For AI-related changes, edit `treino.json` and run `npm run build` before redeploying.

---

Feel free to customize the tasks or add new ones that fit your workflow.
