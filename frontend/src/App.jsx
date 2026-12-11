import { useEffect, useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';

const API = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function Home() {
  return (
    <section>
      <h1>Welcome to Task Manager</h1>
      <p>Organize your work and manage your daily tasks.</p>
      <Link className="button" to="/tasks">Manage Tasks</Link>
    </section>
  );
}

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');

  async function loadTasks() {
    try {
      const response = await fetch(`${API}/api/tasks`);
      if (!response.ok) throw new Error('Could not load tasks');
      setTasks(await response.json());
    } catch (error) {
      alert(error.message);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  async function addTask(event) {
    event.preventDefault();
    if (!title.trim()) return;

    const response = await fetch(`${API}/api/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title })
    });

    if (response.ok) {
      setTitle('');
      loadTasks();
    } else {
      alert('Could not add task');
    }
  }

  async function toggleTask(task) {
    const response = await fetch(`${API}/api/tasks/${task.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed: !task.completed })
    });

    if (response.ok) loadTasks();
  }

  async function deleteTask(id) {
    const response = await fetch(`${API}/api/tasks/${id}`, {
      method: 'DELETE'
    });

    if (response.ok) loadTasks();
  }

  return (
    <section>
      <h1>My Tasks</h1>

      <form onSubmit={addTask}>
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Enter a new task"
        />
        <button>Add Task</button>
      </form>

      {tasks.map(task => (
        <div className="task" key={task.id}>
          <span className={task.completed ? 'completed' : ''}>
            {task.title}
          </span>
          <button onClick={() => toggleTask(task)}>
            {task.completed ? 'Undo' : 'Complete'}
          </button>
          <button onClick={() => deleteTask(task.id)}>
            Delete
          </button>
        </div>
      ))}
    </section>
  );
}

function About() {
  return (
    <section>
      <h1>About This Project</h1>
      <p>
        Task Manager is a full-stack application built with React,
        React Router, Node.js, and Express.js.
      </p>
      <p>It supports creating, viewing, updating, and deleting tasks.</p>
    </section>
  );
}

export default function App() {
  return (
    <>
      <nav>
        <h2>Task Manager</h2>
        <div>
          <Link to="/">Home</Link>
          <Link to="/tasks">Tasks</Link>
          <Link to="/about">About</Link>
        </div>
      </nav>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
    </>
  );
}
