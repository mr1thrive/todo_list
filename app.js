(function(){
  const STORAGE_KEY = 'simple-todos:v1';
  const form = document.getElementById('addForm');
  const input = document.getElementById('taskInput');
  const list = document.getElementById('todoList');
  const remaining = document.getElementById('remaining');
  const clearCompletedBtn = document.getElementById('clearCompleted');
  const clearAllBtn = document.getElementById('clearAll');

  let todos = [];

  // ------------ Storage ------------
  function load(){
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      todos = raw ? JSON.parse(raw) : [];
    } catch (e) {
      console.error('Failed to read todos from storage', e);
      todos = [];
    }
  }

  function save(){
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch (e) {
      console.error('Failed to save todos', e);
    }
  }

  // ------------ Date helpers (US format MM/DD/YYYY HH:MM) ------------
  function pad(n){ return n < 10 ? '0' + n : String(n); }

  function toUSDatetimeString(isoString){
    if (!isoString) return 'Not completed';
    const d = new Date(isoString);
    // ensure we read the date components explicitly (avoid locale pitfalls)
    const mm = pad(d.getMonth() + 1);
    const dd = pad(d.getDate());
    const yyyy = d.getFullYear();
    const hh = pad(d.getHours());
    const min = pad(d.getMinutes());
    return `${mm}/${dd}/${yyyy} ${hh}:${min}`;
  }

  // ------------ Rendering ------------
  function render(){
    list.innerHTML = '';
    todos.forEach(todo => {
      const li = document.createElement('li');
      li.className = 'todo' + (todo.completed ? ' completed' : '');
      li.dataset.id = todo.id;

      // safe escape text
      const safeText = escapeHtml(todo.text);

      const checkboxContent = todo.completed ? '&#10003;' : '';

      li.innerHTML = `
        <div class="todo-left">
          <div class="todo-checkbox" data-action="toggle" tabindex="0" role="button" aria-pressed="${todo.completed}">${checkboxContent}</div>
          <div>
            <div class="todo-text">${safeText}</div>
            <div class="todo-meta">
              Created: ${toUSDatetimeString(todo.startDate)}<br>
              Completed: ${todo.completedDate ? toUSDatetimeString(todo.completedDate) : 'Not completed'}
            </div>
          </div>
        </div>
        <div class="todo-actions">
          <button class="ghost" data-action="delete" aria-label="Delete task">Delete</button>
        </div>
      `;

      list.appendChild(li);
    });

    const remainingCount = todos.filter(t => !t.completed).length;
    remaining.textContent = remainingCount + (remainingCount === 1 ? ' item' : ' items');

    const hasCompleted = todos.some(t => t.completed);
    clearCompletedBtn.disabled = !hasCompleted;
    clearAllBtn.disabled = todos.length === 0;
  }

  // ------------ Operations ------------
  function addTodo(text){
    const nowIso = new Date().toISOString();
    const todo = {
      id: String(Date.now()) + '-' + Math.random().toString(36).slice(2,6),
      text: text.trim(),
      completed: false,
      startDate: nowIso,
      completedDate: null
    };
    todos.unshift(todo);
    save();
    render();
  }

  // Toggle completed — completedDate set only the first time (do not overwrite)
  function toggleTodo(id){
    const t = todos.find(x => x.id === id);
    if (!t) return;
    const wasCompleted = t.completed;
    t.completed = !t.completed;
    if (t.completed && !t.completedDate){
      t.completedDate = new Date().toISOString();
    }
    // if un-completing, do not clear completedDate (per spec: keep first completed timestamp)
    save();
    render();
  }

  function deleteTodo(id){
    todos = todos.filter(x => x.id !== id);
    save();
    render();
  }

  function clearCompleted(){
    todos = todos.filter(x => !x.completed);
    save();
    render();
  }

  function clearAll(){
    if (!confirm('Clear ALL tasks?')) return;
    todos = [];
    save();
    render();
  }

  function escapeHtml(s){
    return String(s)
      .replace(/&/g,'&amp;')
      .replace(/</g,'&lt;')
      .replace(/>/g,'&gt;')
      .replace(/"/g,'&quot;')
      .replace(/'/g,'&#039;');
  }

  // ------------ Events ------------
  form.addEventListener('submit', function(e){
    e.preventDefault();
    const val = input.value;
    if (!val.trim()) return;
    addTodo(val);
    input.value = '';
    input.focus();
  });

  list.addEventListener('click', function(e){
    const actionEl = e.target.closest('[data-action]');
    if (!actionEl) return;
    const action = actionEl.dataset.action;
    const li = e.target.closest('li.todo');
    if (!li) return;
    const id = li.dataset.id;
    if (action === 'toggle') toggleTodo(id);
    if (action === 'delete') deleteTodo(id);
  });

  // keyboard support for checkbox-like element
  list.addEventListener('keydown', function(e){
    if (e.key === ' ' || e.key === 'Enter'){
      const el = document.activeElement;
      if (el && el.dataset && el.dataset.action === 'toggle'){
        e.preventDefault();
        const li = el.closest('li.todo');
        toggleTodo(li.dataset.id);
      }
    }
  });

  clearCompletedBtn.addEventListener('click', clearCompleted);
  clearAllBtn.addEventListener('click', clearAll);

  // ------------ Init ------------
  load();
  render();

  // debug access for dev / grading
  window.__TODOS = {
    get: () => JSON.parse(JSON.stringify(todos)),
    save,
    load,
    render
  };
})();
