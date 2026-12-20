import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import './App.css';

const API_URL = 'http://localhost:5000/api/tasks';

const EMPTY_FORM = {
  title: '',
  description: '',
  status: 'todo',
  priority: 'medium',
  dueDate: '',
};

const STATUS_LABELS = {
  todo: 'To Do',
  'in-progress': 'In Progress',
  done: 'Done',
};

function App() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [filters, setFilters] = useState({ status: '', priority: '' });
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (filters.status) params.status = filters.status;
      if (filters.priority) params.priority = filters.priority;
      const res = await axios.get(API_URL, { params });
      setTasks(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load tasks. Check that the backend is running.');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setError('Task title is required.');
      return;
    }

    setSubmitting(true);
    setError('');
    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      status: form.status,
      priority: form.priority,
      dueDate: form.dueDate || null,
    };

    try {
      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, payload);
      } else {
        await axios.post(API_URL, payload);
      }
      setForm(EMPTY_FORM);
      setEditingId(null);
      await fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save task.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (task) => {
    setEditingId(task._id);
    setError('');
    setForm({
      title: task.title || '',
      description: task.description || '',
      status: task.status || 'todo',
      priority: task.priority || 'medium',
      dueDate: task.dueDate ? task.dueDate.slice(0, 10) : '',
    });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setError('');
  };

  const handleQuickStatus = async (id, status) => {
    setError('');
    try {
      await axios.put(`${API_URL}/${id}`, { status });
      await fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not update status.');
    }
  };

  const handleDelete = async (id) => {
    setError('');
    try {
      await axios.delete(`${API_URL}/${id}`);
      if (editingId === id) {
        setEditingId(null);
        setForm(EMPTY_FORM);
      }
      await fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not delete task.');
    }
  };

  const counts = {
    total: tasks.length,
    todo: tasks.filter((t) => t.status === 'todo').length,
    inProgress: tasks.filter((t) => t.status === 'in-progress').length,
    done: tasks.filter((t) => t.status === 'done').length,
  };

  return (
    <div className="container">
      <header className="header">
        <div>
          <h1>TaskFlow</h1>
          <p className="subtitle">MERN Task Manager</p>
        </div>
        <div className="stats">
          <span className="stat">Total: <strong>{counts.total}</strong></span>
          <span className="stat">To Do: <strong>{counts.todo}</strong></span>
          <span className="stat">In Progress: <strong>{counts.inProgress}</strong></span>
          <span className="stat">Done: <strong>{counts.done}</strong></span>
        </div>
      </header>

      {error && <div className="error-banner">{error}</div>}

      <section className="card">
        <h2>{editingId ? 'Edit Task' : 'Create Task'}</h2>
        <form className="task-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="title"
            placeholder="Task title *"
            value={form.title}
            onChange={handleChange}
          />
          <textarea
            name="description"
            placeholder="Description (optional)"
            rows={2}
            value={form.description}
            onChange={handleChange}
          />
          <div className="form-row">
            <select name="status" value={form.status} onChange={handleChange}>
              <option value="todo">To Do</option>
              <option value="in-progress">In Progress</option>
              <option value="done">Done</option>
            </select>
            <select name="priority" value={form.priority} onChange={handleChange}>
              <option value="low">Low Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="high">High Priority</option>
            </select>
            <input
              type="date"
              name="dueDate"
              value={form.dueDate}
              onChange={handleChange}
            />
          </div>
          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Saving...' : editingId ? 'Update Task' : 'Add Task'}
            </button>
            {editingId && (
              <button type="button" className="btn btn-secondary" onClick={handleCancelEdit}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="card">
        <div className="list-header">
          <h2>Tasks</h2>
          <div className="filters">
            <select
              value={filters.status}
              onChange={(e) => setFilters((prev) => ({ ...prev, status: e.target.value }))}
            >
              <option value="">All Statuses</option>
              <option value="todo">To Do</option>
              <option value="in-progress">In Progress</option>
              <option value="done">Done</option>
            </select>
            <select
              value={filters.priority}
              onChange={(e) => setFilters((prev) => ({ ...prev, priority: e.target.value }))}
            >
              <option value="">All Priorities</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
            {(filters.status || filters.priority) && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setFilters({ status: '', priority: '' })}
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {loading ? (
          <p className="muted">Loading tasks...</p>
        ) : tasks.length === 0 ? (
          <p className="muted">No tasks found. Add your first task above.</p>
        ) : (
          <div className="task-list">
            {tasks.map((task) => (
              <article key={task._id} className="task-item">
                <div className="task-main">
                  <div className="task-title-row">
                    <h3>{task.title}</h3>
                    <span className={`badge priority-${task.priority}`}>{task.priority}</span>
                    <span className={`badge status-${task.status}`}>
                      {STATUS_LABELS[task.status] || task.status}
                    </span>
                  </div>
                  {task.description && <p className="task-desc">{task.description}</p>}
                  {task.dueDate && (
                    <p className="task-meta">
                      Due: {new Date(task.dueDate).toLocaleDateString()}
                    </p>
                  )}
                </div>
                <div className="task-controls">
                  <select
                    value={task.status}
                    onChange={(e) => handleQuickStatus(task._id, e.target.value)}
                  >
                    <option value="todo">To Do</option>
                    <option value="in-progress">In Progress</option>
                    <option value="done">Done</option>
                  </select>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => handleEdit(task)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={() => handleDelete(task._id)}
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default App;