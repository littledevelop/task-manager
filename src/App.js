import './App.css';
import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import TaskForm from './Components/TaskForm';
import TaskList from './Components/TaskList';

// const API_BASE_URL = 'http://localhost:5000/api/tasks';
const API_BASE_URL = 'https://task-manager-backend-nine-silk.vercel.app/api/tasks';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingTask, setEditingTask] = useState(null);

  const totalTasks = tasks.length;
  const totalPending = tasks.filter(task => !task.completed).length;
  const totalCompleted = tasks.filter(task => task.completed).length;

  const fetchTasks = async () => {
    try {
      const response = await fetch(API_BASE_URL);
      if (!response.ok) throw new Error('Failed to fetch tasks');
      const data = await response.json();
      setTasks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async (title) => {
    try {
      const response = await fetch(`${API_BASE_URL}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title }),
      });
      if (!response.ok) throw new Error('Failed to add task');
      const newTask = await response.json();
      setTasks([...tasks, newTask]);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  };

  const deleteTask = async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) throw new Error('Failed to delete task');
      setTasks(tasks.filter(task => task.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  const toggleTask = async (id, newCompleted) => {
    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: newCompleted }),
      });
      if (!response.ok) throw new Error('Failed to update task');
      const updatedTask = await response.json();
      setTasks(tasks.map(t => t.id === id ? updatedTask : t));
    } catch (err) {
      setError(err.message);
    }
  };

  const updateTask = async (id, title) => {
    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title }),
      });
      if (!response.ok) throw new Error('Failed to update task');
      const updatedTask = await response.json();
      setTasks(tasks.map(t => t.id === id ? updatedTask : t));
      setEditingTask(null);
      return true;
    }
    catch (err) {
      setError(err.message);
      return false;
    }
  }

  const cancelEdit = () => {
    setEditingTask(null);
  };

  return (
    <BrowserRouter>
      <div className="App">
        <h1>Task Manager</h1>
        <nav className="app-nav">
          <Link to="/">Add Task</Link>
          <Link to="/tasks">Task List</Link>

        </nav>

        {error && <p className="app-error">{error}</p>}

        {loading ? (
          <p className="app-loading">Loading tasks…</p>
        ) : (
          <Routes>
            <Route path="/" element={<TaskForm onAdd={addTask} onUpdate={updateTask} editingTask={editingTask} onCancel={cancelEdit} totalTasks={totalTasks} totalPending={totalPending} totalCompleted={totalCompleted} />} />
            <Route path="/tasks" element={<TaskList tasks={tasks} onDelete={deleteTask} onToggle={toggleTask} onEdit={setEditingTask} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        )}
      </div>
    </BrowserRouter>
  );
}

export default App;
