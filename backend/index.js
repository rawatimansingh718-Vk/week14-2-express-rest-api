const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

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

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
