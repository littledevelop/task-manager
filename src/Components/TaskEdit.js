import { useState } from 'react';

const TaskEdit = ({ task, onSave, onCancel }) => {
  const [title, setTitle] = useState(task.title);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Title cannot be empty');
      return;
    }
    onSave({ ...task, title });
  };

  return (
    <form onSubmit={handleSubmit} className="task-edit-form">
      <div className="task-input">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Edit task title..."
          autoFocus
        />
      </div>
      <div className="task-buttons">
        <button type="submit" className="save-btn">Save</button>
        <button type="button" onClick={onCancel} className="cancel-btn">Cancel</button>
      </div>
      {error && <p className="form-error">{error}</p>}
    </form>
  );
};

export default TaskEdit;

