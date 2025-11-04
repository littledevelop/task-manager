import React from 'react';
import TaskItem from './TaskItem';

export default function TaskList({tasks, onDelete, onToggle}) {
  return (
    <div>
      <h2>Task List</h2>
      <ul className="task-list">
        {tasks.map((task) => (
          <TaskItem key={task.id} task={task} onDelete={onDelete} onToggle={onToggle} />
        ))}
      </ul>
    </div>
  );
}