# TaskFlow · Local Kanban Board

Recovered academic HTML page with a three-column task board, priorities and completion metrics. Its interface is in Spanish; this guide explains the project in English.

## Attribution and origin

Recovered from a local collection previously mixed with expense exercises. The original page credits Rodolfo Hernández Alvarez in its footer; that attribution is retained. This copy does not claim that all original work was authored by Dorian.

## Run

No packages or backend required. From this folder, with Python 3 installed:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Open http://localhost:8000. Add a title and priority, move tasks with the arrow buttons and open Metrics to review completion.

## Data

Tasks are stored in browser localStorage under taskflow_tasks_json. Despite an older source comment mentioning tasks.json, no file is created on the server. Storage is specific to the browser and origin; clearing browser data removes the saved tasks. There are no accounts or cross-device synchronization.

## Files

- [index.html](index.html): original HTML, styles and JavaScript.

## Verification

DOM smoke test covers adding a task, persisting it in localStorage, moving it to the next column and rendering its title as text.

From the collection root, install the development dependencies with `pnpm install --frozen-lockfile` and run `pnpm test`. Individual projects such as Taskboard keep their own package manifests and build instructions.
