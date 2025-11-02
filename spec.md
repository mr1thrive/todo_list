# spec.md — Simple Todo App

## 1.0 Purpose / Overview
This specification defines the required behavior for a simple Todo List web application built using ONLY HTML, CSS and Vanilla JavaScript.
The application must store todos in browser LocalStorage so data persists after page reload.

---

## 2.0 Core Functional Requirements
1. User can add a new task.
2. User can mark a task as completed.
3. User can delete a task.
4. All tasks must be stored in LocalStorage.
5. Tasks must auto re-render from stored state on page load.
6. Each task MUST include and display:
   - a `startDate` (Created) timestamp set automatically when created.
   - a `completedDate` timestamp set automatically the first time the task is marked completed (do not overwrite on subsequent toggles).

---

## 3.0 Acceptance Criteria
- Adding a task immediately displays it in the list with Created and Completed fields shown.
- Completed tasks must visually show difference from incomplete tasks.
- Reloading browser must show previous tasks exactly as last stored state.
- Deleting removes an item permanently from stored list.
- `startDate` is present for every task and shown in US format `MM/DD/YYYY HH:MM`.
- `completedDate` is shown in US format `MM/DD/YYYY HH:MM` after completion, otherwise displays `Not completed`.

---

## 4.0 Non Goals / Out of Scope
- No backend server.
- No user accounts / auth.
- No external frameworks (React/Vue/Angular etc).
- No database server.

---

## 5.0 Browser Support Requirements
- Must work in modern browsers (Chrome, Firefox, Edge) latest versions.

---

## 6.0 Data Model Constraint
A todo object MUST contain the following keys:

