import { useState, useEffect } from "react";
import { getTasks, createTask, updateTask, updateStatus, deleteTask } from "./api";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadTasks();
  }, []);

  async function loadTasks(searchTerm) {
    setLoading(true);
    setError("");
    try {
      const data = await getTasks(searchTerm);
      setTasks(data);
    } catch (err) {
      setError("Could not load tasks. Is the backend running?");
    }
    setLoading(false);
  }

  async function handleAdd(e) {
    e.preventDefault();
    if (!title.trim()) return;
    try {
      await createTask(title, description);
      setTitle("");
      setDescription("");
      loadTasks(search);
    } catch (err) {
      setError("Could not add task.");
    }
  }

  async function handleToggle(task) {
    try {
      await updateStatus(task._id, !task.completed);
      loadTasks(search);
    } catch (err) {
      setError("Could not update task.");
    }
  }

  async function handleDelete(id) {
    try {
      await deleteTask(id);
      loadTasks(search);
    } catch (err) {
      setError("Could not delete task.");
    }
  }

  function startEdit(task) {
    setEditingId(task._id);
    setEditTitle(task.title);
    setEditDescription(task.description);
  }

  async function handleSaveEdit(id) {
    if (!editTitle.trim()) return;
    try {
      await updateTask(id, editTitle, editDescription);
      setEditingId(null);
      loadTasks(search);
    } catch (err) {
      setError("Could not save changes.");
    }
  }

  function handleSearchChange(e) {
    const value = e.target.value;
    setSearch(value);
    loadTasks(value);
  }

  return (
    <div className="app">
      <h1>To-Do List</h1>

      <form onSubmit={handleAdd} className="add-form">
        <input
          type="text"
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="text"
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button type="submit">Add Task</button>
      </form>

      <input
        type="text"
        className="search-box"
        placeholder="Search tasks..."
        value={search}
        onChange={handleSearchChange}
      />

      {error && <p className="error">{error}</p>}
      {loading && <p>Loading...</p>}

      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task._id} className={task.completed ? "task done" : "task"}>
            {editingId === task._id ? (
              <div className="edit-row">
                <input
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                />
                <input
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                />
                <button onClick={() => handleSaveEdit(task._id)}>Save</button>
                <button onClick={() => setEditingId(null)}>Cancel</button>
              </div>
            ) : (
              <>
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => handleToggle(task)}
                />
                <div className="task-info">
                  <p className="task-title">{task.title}</p>
                  {task.description && <p className="task-desc">{task.description}</p>}
                </div>
                <button onClick={() => startEdit(task)}>Edit</button>
                <button onClick={() => handleDelete(task._id)}>Delete</button>
              </>
            )}
          </li>
        ))}
      </ul>

      {!loading && tasks.length === 0 && !error && <p>No tasks yet.</p>}
    </div>
  );
}

export default App;
