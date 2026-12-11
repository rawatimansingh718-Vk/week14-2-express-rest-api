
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
  const [priority, setPriority] = useState('Medium');
  const [category, setCategory] = useState('Study');
  const [dueDate, setDueDate] = useState('');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const [details, setDetails] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('taskDetails')) || {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem('taskDetails', JSON.stringify(details));
  }, [details]);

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
      const newTask = await response.json();

      setDetails(previous => ({
        ...previous,
        [newTask.id]: { priority, category, dueDate }
      }));

      setTitle('');
      setDueDate('');
      setPriority('Medium');
      setCategory('Study');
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

  async function editTask(task) {
    const newTitle = prompt('Enter the new task name:', task.title);
    if (!newTitle || !newTitle.trim()) return;

    const response = await fetch(`${API}/api/tasks/${task.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: newTitle.trim() })
    });

    if (response.ok) loadTasks();
    else alert('Could not edit task');
  }

  async function deleteTask(id) {
    if (!confirm('Delete this task?')) return;

    const response = await fetch(`${API}/api/tasks/${id}`, {
      method: 'DELETE'
    });

    if (response.ok) {
      setDetails(previous => {
        const updated = { ...previous };
        delete updated[id];
        return updated;
      });
      loadTasks();
    }
  }

  function updateDetail(id, field, value) {
    setDetails(previous => ({
      ...previous,
      [id]: {
        priority: 'Medium',
        category: 'Study',
        dueDate: '',
        ...previous[id],
        [field]: value
      }
    }));
  }

  const completed = tasks.filter(task => task.completed).length;
  const pending = tasks.length - completed;
  const today = new Date().toISOString().slice(0, 10);

  const overdue = tasks.filter(task =>
    !task.completed &&
    details[task.id]?.dueDate &&
    details[task.id].dueDate < today
  ).length;

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase());
    const matchesFilter =
      filter === 'All' ||
      (filter === 'Pending' && !task.completed) ||
      (filter === 'Completed' && task.completed) ||
      (filter === 'Overdue' &&
        !task.completed &&
        details[task.id]?.dueDate &&
        details[task.id].dueDate < today);

    return matchesSearch && matchesFilter;
  });

  return (
    <section>
      <h1>Task Management Dashboard</h1>
      <p>Manage your daily activities in one place.</p>

      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>Total Tasks</h3>
          <h2>{tasks.length}</h2>
        </div>
        <div className="stat-card">
          <h3>Pending</h3>
          <h2>{pending}</h2>
        </div>
        <div className="stat-card">
          <h3>Completed</h3>
          <h2>{completed}</h2>
        </div>
        <div className="stat-card">
          <h3>Overdue</h3>
          <h2>{overdue}</h2>
        </div>
      </div>

      <h2>Add New Task</h2>
      <form onSubmit={addTask}>
        <input
          value={title}
          onChange={event => setTitle(event.target.value)}
          placeholder="Enter task name"
          required
        />

        <select value={priority} onChange={event => setPriority(event.target.value)}>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <select value={category} onChange={event => setCategory(event.target.value)}>
          <option>Study</option>
          <option>Work</option>
          <option>Personal</option>
        </select>

        <input
          type="date"
          value={dueDate}
          onChange={event => setDueDate(event.target.value)}
        />

        <button type="submit">Add Task</button>
      </form>

      <h2>Find Tasks</h2>
      <input
        value={search}
        onChange={event => setSearch(event.target.value)}
        placeholder="Search tasks..."
      />

      <div className="task-filters">
        {['All', 'Pending', 'Completed', 'Overdue'].map(item => (
          <button
            key={item}
            type="button"
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <h2>My Tasks ({filteredTasks.length})</h2>

      {filteredTasks.length === 0 && <p>No tasks found.</p>}

      {filteredTasks.map(task => {
        const info = details[task.id] || {};
        const isOverdue =
          !task.completed && info.dueDate && info.dueDate < today;

        return (
          <div className="task" key={task.id}>
            <h3 className={task.completed ? 'completed' : ''}>
              {task.title}
            </h3>

            <p>
              Priority:
              <select
                value={info.priority || 'Medium'}
                onChange={event =>
                  updateDetail(task.id, 'priority', event.target.value)
                }
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </p>

            <p>
              Category:
              <select
                value={info.category || 'Study'}
                onChange={event =>
                  updateDetail(task.id, 'category', event.target.value)
                }
              >
                <option>Study</option>
                <option>Work</option>
                <option>Personal</option>
              </select>
            </p>

            <p>
              Due date:
              <input
                type="date"
                value={info.dueDate || ''}
                onChange={event =>
                  updateDetail(task.id, 'dueDate', event.target.value)
                }
              />
            </p>

            {isOverdue && <strong>Overdue!</strong>}

            <div>
              <button onClick={() => toggleTask(task)}>
                {task.completed ? 'Undo' : 'Complete'}
              </button>
              <button onClick={() => editTask(task)}>Edit</button>
              <button onClick={() => deleteTask(task.id)}>Delete</button>
            </div>
          </div>
        );
      })}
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
      <p>
        It supports CRUD operations, task priorities, categories,
        deadlines, searching, and filtering.
      </p>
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
          <Link to="/tasks">Dashboard</Link>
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
