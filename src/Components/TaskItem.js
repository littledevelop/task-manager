import React from 'react';


export default function TaskItem({task, onDelete, onToggle}) {
  return(
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      <span className="task-text">{task.text}</span>
      <button
        type="button"
        className={`status ${task.completed ? 'done' : 'pending'}`}
        onClick={() => onToggle(task.id)}
        aria-pressed={task.completed}
      >
        {task.completed ? 'done' : 'pending'}
      </button>

      <button
        type="button"
        className="delete-btn"
        onClick={() => onDelete(task.id)}
      >
        Delete
      </button>
    </li>
  )
}