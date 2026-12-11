const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
// Health check route
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'Task Manager API is healthy'
  });
});

// Temporary task data
let tasks = [
  { id: 1, title: 'Learn Express.js', completed: false },
  { id: 2, title: 'Build REST API', completed: false }
];

// Home route
app.get('/', (req, res) => {
  res.json({ message: 'Task Manager API is running!' });
});

// GET: Get all tasks
app.get('/api/tasks', (req, res) => {
  res.json(tasks);
});

// POST: Create a new task
app.post('/api/tasks', (req, res) => {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({
      error: 'Task title is required'
    });
  }

  const newTask = {
    id: Date.now(),
    title,
    completed: false
  };

  tasks.push(newTask);

  res.status(201).json(newTask);
});

// PUT: Update a task
app.put('/api/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find(task => task.id === id);

  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }

  const { title, completed } = req.body;

  if (title !== undefined) task.title = title;
  if (completed !== undefined) task.completed = completed;

  res.json(task);
});

// DELETE: Delete a task
app.delete('/api/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const taskExists = tasks.some(task => task.id === id);

  if (!taskExists) {
    return res.status(404).json({ error: 'Task not found' });
  }

  tasks = tasks.filter(task => task.id !== id);

  res.status(204).send();
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
