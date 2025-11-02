# Simple Todo App (HTML / CSS / JS)

This project is a simple Todo List web application built using **only HTML, CSS, and JavaScript**.

It allows a user to:
- Add tasks
- Mark tasks completed
- Delete tasks
- Persist tasks using **localStorage** so data is saved after refresh
- Each task records a **Created (start) date** and **Completed date** (if completed)

---

## How to run
1. Download or clone the project files:
   - `index.html`
   - `todo.css`
   - `app.js`
   - `README.md`
   - `spec.md`
2. Open `index.html` in any browser (no server required).

---

## Deployment
This project can be deployed using **GitHub Pages** because it is a **static** front-end.

---

## Specification
The assignment spec is here:

[View Spec Document](spec.md)

---

## Notes
- Dates display in **US** format `MM/DD/YYYY HH:MM` (local time).
- `completedDate` is recorded **only once** — the first time a task is marked completed and is not overwritten if the task is later toggled back to incomplete.

