# TaskLite (React + Vite)

A modular ToDo web application migrated from plain HTML/CSS/JavaScript to **React**, **Vite**, and **Tailwind CSS**, featuring centralized state management, `localStorage` persistence, task categories, priorities, optional due dates, status filtering, and live search.

## Project & Component Structure

```text
.
├── index.html                 # Vite entry HTML
├── package.json               # Project dependencies and scripts
├── vite.config.js             # Vite + React + Tailwind CSS v4 plugin config
└── src/
    ├── main.jsx               # React root mount
    ├── index.css              # Tailwind CSS entry & custom animations
    ├── App.jsx                # Centralized state (useState/useEffect) & localStorage sync
    └── components/
        ├── Header.jsx         # App title, formatted current date, and progress badge
        ├── TodoForm.jsx       # Controlled form (title, category, priority, due date, validation)
        ├── FilterBar.jsx      # Status filter tabs (All/Active/Completed) & live search input
        ├── TodoList.jsx       # Renders filtered TodoItem list or contextual empty state
        └── TodoItem.jsx       # Task row with toggle feedback, metadata badges, and delete action
```

## How AI Tools Were Used

- **Migration & Scaffolding**: Used Antigravity AI to map the original single-file/vanilla DOM manipulation logic (`index.html`, `script.js`, `style.css`) into a Vite + React + Tailwind CSS project structure with immutable React state updates (`useState`, `useEffect`).
- **Component Decomposition**: Split the monolithic UI into focused, reusable components (`Header`, `TodoForm`, `FilterBar`, `TodoList`, `TodoItem`) with clear prop interfaces and accessible ARIA attributes.
- **Code Review & Refinement**: Reviewed state immutability (replacing direct array/object mutations with `.map` and `.filter`), added defensive `localStorage` parsing with schema defaults, and verified keyboard accessibility (`/` shortcut to focus the task input) and overdue due-date highlighting.

## Verification

- **Production Build Check**: Ran `npm run build` (`vite build`), which transformed 1,634 modules and produced `dist/index.html` (0.79 kB), `dist/assets/index-45ExsE3y.css` (29.52 kB), and `dist/assets/index-CfoUcteX.js` (243.26 kB) in 2.31s with zero errors.
- **Browser Feature Testing**: Verified the built app via `vite preview` at `http://localhost:4173/` with zero console errors:
  - Added tasks with title, category (`Work`, `Shopping`), priority (`high`, `low`), and optional due date (`2026-12-10`), confirming badges and progress counters (`0/2 done`, `2 items left`) updated accurately.
  - Toggled task completion and verified visual feedback (checked indicator, `line-through` styling, and counter updates to `1/2 done`).
  - Tested `All` / `Active` / `Completed` filter tabs and live search filtering, including clearing the search query.
  - Deleted a task and confirmed list and counter updates (`1/1 done`, `0 items left`).
- **State Persistence Check**: Performed a full browser page reload and confirmed all tasks, metadata, and completion states persisted via `localStorage` (`tasklite_todos_v1`).

## Getting Started

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```
