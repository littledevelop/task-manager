import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TaskItem from './TaskItem';

const PAGE_SIZE = 5;

export default function TaskList({ tasks, onDelete, onToggle, onEdit }) {
  const [page, setPage] = useState(1);
  const navigate = useNavigate();

  useEffect(() => {
    const pageCount = Math.max(1, Math.ceil(tasks.length / PAGE_SIZE));
    if (page > pageCount) {
      setPage(pageCount);
    }
  }, [tasks, page]);

  const pageCount = Math.max(1, Math.ceil(tasks.length / PAGE_SIZE));
  const pagedTasks = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return tasks.slice(start, start + PAGE_SIZE);
  }, [tasks, page]);

  const goToPage = (newPage) => {
    setPage(Math.min(Math.max(1, newPage), pageCount));
  };

  const totalTasks = tasks.length;
  const totalPending = tasks.filter(task => !task.completed).length;
  const totalCompleted = tasks.filter(task => task.completed).length;

  return (
    <div>
      <div className="task-list-header">
        <h2>Task List ({tasks.length})</h2>
        <div className="task-stats">
          <span className="stat total">Total: {totalTasks}</span>
          <span className="stat pending">Pending: {totalPending}</span>
          <span className="stat completed">Completed: {totalCompleted}</span>
        </div>
        {tasks.length > PAGE_SIZE && (
          <div className="pagination-info">
            Page {page} of {pageCount}
          </div>
        )}
      </div>
      <ul className="task-list">
        {tasks.length === 0 ? (
          <li className="empty-message">
            No tasks yet. Add one from the home page!
          </li>
        ) : (
          pagedTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              createdAt={task.createdAt}
              onDelete={onDelete}
              onToggle={onToggle}
              onEdit={() => {
                onEdit(task);
                navigate('/');
              }}
            />
          ))
        )}
      </ul>
      {tasks.length > PAGE_SIZE && (
        <div className="pagination-controls">
          <button type="button" onClick={() => goToPage(page - 1)} disabled={page === 1}>
            Previous
          </button>
          {[...Array(pageCount)].map((_, index) => (
            <button
              key={index}
              type="button"
              className={page === index + 1 ? 'active-page' : ''}
              onClick={() => goToPage(index + 1)}
            >
              {index + 1}
            </button>
          ))}
          <button type="button" onClick={() => goToPage(page + 1)} disabled={page === pageCount}>
            Next
          </button>
        </div>
      )}
    </div>
  );
}
