import React from 'react';

export default function TaskItem({ task, onDelete, onToggle, onEdit }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
  };

  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      <span className="task-text">{task.title}</span>
      <span className="task-date">Created: {formatDate(task.createdAt)}</span>
      <button
        type="button"
        className={`status ${task.completed ? 'done' : 'pending'}`}
        onClick={() => onToggle(task.id, !task.completed)}
        aria-pressed={task.completed}
      >
        {task.completed ? 'Done' : 'Pending'}
      </button>
      <button
        type="button"
        className="edit-btn"
        onClick={() => onEdit(task)}
      >
        Edit
      </button>
      <button
        type="button"
        className="delete-btn"
        onClick={() => onDelete(task.id)}
      >
        Delete
      </button>
    </li>
  );
}
