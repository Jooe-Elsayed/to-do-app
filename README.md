# Sevenday

A task planner that shows how full each of your next seven days is. Every task is a block on its day, and taller blocks are higher priority.

![Sevenday showing a week of tasks](docs/screenshot.png)

## Features

- Plan by day: select a day to see its tasks and add to it
- Drag a task onto a day to reschedule it
- Edit titles, due dates and priorities in place
- Search, and filter by open or completed
- Undo any delete
- Light and dark mode
- Tasks are saved in the browser with `localStorage`
- Responsive layout, with keyboard and screen reader support

## Built with

React, Vite, plain CSS, Vitest and React Testing Library.

## Run it

Requires Node.js 24 LTS (24.15 or later).

```bash
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm test` | Runs the tests |
| `npm run lint` | Checks the code |
| `npm run build` | Builds for production into `dist/` |

## How it is organized

```
src/
  components/   UI components
  hooks/        useTasks, useTheme, useToday
  lib/          Dates, task logic and storage, with no React code
  App.jsx       View state, and wiring between the parts
```

## Decisions

- **All task changes go through one reducer.** `tasksReducer` is a pure function, so each change is explicit and easy to test.
- **Derived data is not stored.** Groups, counts and the summary are calculated from the task list on each render, so they can't get out of sync.
- **Due dates are local `YYYY-MM-DD` strings.** They sort as text and never move a day because of a time zone.
- **Deleting offers undo instead of asking for confirmation.** It is faster, and mistakes are still recoverable.
