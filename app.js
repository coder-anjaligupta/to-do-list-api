const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const app = express();
const PORT = 5000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const db = new sqlite3.Database('./todos.db', (err) => {
  if (err) {
    console.error('DB Error:', err.message);
  } else {
    console.log('Connected to SQLite database.');
  }
});

db.run(`CREATE TABLE IF NOT EXISTS todos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  task TEXT NOT NULL,
  completed INTEGER DEFAULT 0
)`);

// ---- API Routes - CRUD ----
app.get('/api/todos', (req, res) => {
  db.all('SELECT * FROM todos', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/todos', (req, res) => {
  const { task } = req.body;
  if (!task || task.trim() === '') {
    return res.status(400).json({ error: 'Task khali nahi ho sakta' });
  }
  db.run('INSERT INTO todos (task) VALUES (?)', [task], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ id: this.lastID, task, completed: 0 });
  });
});

app.put('/api/todos/:id', (req, res) => {
  const { task, completed } = req.body;
  const { id } = req.params;
  db.run(
    'UPDATE todos SET task = COALESCE(?, task), completed = COALESCE(?, completed) WHERE id =?',
    [task, completed, id],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      if (this.changes === 0) return res.status(404).json({ error: 'Todo nahi mila' });
      res.json({ message: 'Update ho gaya' });
    }
  );
});

app.delete('/api/todos/:id', (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM todos WHERE id =?', id, function(err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0) return res.status(404).json({ error: 'Todo nahi mila' });
    res.json({ message: 'Delete ho gaya' });
  });
});

// ---- Frontend HTML ----
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>To do list</title>
      <style>
        body {
          font-family: 'Segoe UI', Arial, sans-serif;
          max-width: 700px;
          margin: 40px auto;
          padding: 20px;
          background: #1a202c;
          min-height: 100vh;
        }
    .container {
          background: #2d3748;
          padding: 30px;
          border-radius: 12px;
          box-shadow: 0 8px 32px rgba(0,0,0,0.3)
        }
        h1 {
          color: #ffffff;
          margin-bottom: 25px;
          text-transform: capitalize;
          text-align: center;
        }
        input {
          padding: 14px;
          width: 70%;
          border: 2px solid #4a5568;
          border-radius: 8px;
          font-size: 14px;
          outline: none;
          background: #1a202c;
          color: #e2e8f0;
        }
        input:focus {
          border-color: #4299e1;
        }
        input::placeholder {
          color: #718096;
        }
        button {
          padding: 12px 20px;
          margin-left: 8px;
          cursor: pointer;
          border: none;
          border-radius: 8px;
          font-weight: 600;
          transition: all 0.2s;
          background: #4299e1;
          color: white;
        }
        button:hover {
          background: #3182ce;
          transform: translateY(-1px);
        }
        ul { padding: 0; margin-top: 25px }
        li {
          margin: 12px 0;
          list-style: none;
          padding: 16px;
          border: 1px solid #4a5568;
          border-radius: 8px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: #1a202c;
          color: #e2e8f0;
        }
    .completed {
          text-decoration: line-through;
          color: #718096
        }
    .btn-small {
          padding: 8px 16px;
          font-size: 13px;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>To do list</h1>
        <div>
          <input id="taskInput" placeholder="Enter task" />
          <button onclick="addTodo()">Add</button>
        </div>
        <ul id="todoList"></ul>
      </div>

      <script>
        async function loadTodos() {
          const res = await fetch('/api/todos');
          const todos = await res.json();
          const list = document.getElementById('todoList');
          list.innerHTML = '';
          todos.forEach(todo => {
            const li = document.createElement('li');
            li.innerHTML = \`
              <span class="\${todo.completed? 'completed' : ''}">\${todo.task}</span>
              <div>
                <button class="btn-small" onclick="toggleTodo(\${todo.id}, \${todo.completed})">
                  \${todo.completed? 'Undo' : 'Done'}
                </button>
                <button class="btn-small" onclick="deleteTodo(\${todo.id})">Delete</button>
              </div>
            \`;
            list.appendChild(li);
          });
        }

        async function addTodo() {
          const input = document.getElementById('taskInput');
          if (!input.value.trim()) return alert('Please enter a task');
          await fetch('/api/todos', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ task: input.value })
          });
          input.value = '';
          loadTodos();
        }

        async function toggleTodo(id, completed) {
          await fetch('/api/todos/' + id, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ completed: completed? 0 : 1 })
          });
          loadTodos();
        }

        async function deleteTodo(id) {
          await fetch('/api/todos/' + id, { method: 'DELETE' });
          loadTodos();
        }

        loadTodos();
      </script>
    </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log('Server Running On Port ' + PORT);
});