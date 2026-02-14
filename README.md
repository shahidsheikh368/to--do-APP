# Redux Toolkit To-Do App

A complete to-do list application built with React + Redux Toolkit.

## Features
- Add, edit, delete tasks
- Mark completed/uncompleted
- Filter: All / Active / Completed
- Search by text
- Sort by date, due date, priority, and title
- Priority labels: High / Medium / Low
- Due date input
- Clear completed tasks
- Task count summary
- Drag and drop reordering (native HTML5)
- Light/Dark theme toggle
- localStorage persistence
- Responsive UI with subtle animations

## Tech Stack
- React (Hooks)
- Redux Toolkit
- React-Redux
- Plain CSS
- Vite

## Project Structure
src/
 ├─ app/store.js
 ├─ features/todo/todoSlice.js
 ├─ components/
 │   ├─ TodoInput.jsx
 │   ├─ TodoFilters.jsx
 │   ├─ TodoList.jsx
 │   └─ TodoItem.jsx
 ├─ App.js
 ├─ index.js
 └─ styles.css

## Setup
1. Install dependencies:
   npm install
2. Start development server:
   npm run dev
3. Open the local URL shown in terminal.

## Build
- Create production build:
  npm run build
- Preview build:
  npm run preview

## Redux Flow (Quick)
1. UI dispatches actions (add/update/toggle/delete/filter/sort/etc.).
2. `todoSlice` reducers update Redux state immutably.
3. The store persists state to `localStorage`.
4. Components read state using `useSelector` and re-render automatically.


