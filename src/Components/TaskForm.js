import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const TaskForm = ({ onAdd, onUpdate, editingTask, onCancel, totalTasks, totalPending, totalCompleted }) => {
  const [task, setTask] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (editingTask) {
      setTask(editingTask.title);
      setError('');
    } else {
      setTask('');
    }
  }, [editingTask]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (task.trim() === '') {
      setError('Title cannot be empty');
      return;
    }
    setError('');
    const success = editingTask
      ? await onUpdate(editingTask.id, task.trim())
      : await onAdd(task.trim());
    if (success) {
      setTask('');
      navigate('/tasks');
    }
  };

return(
<>
    <div className="task-stats">
      <span className="stat total">Total: {totalTasks}</span>
      <span className="stat pending">Pending: {totalPending}</span>
      <span className="stat completed">Completed: {totalCompleted}</span>
    </div>
    <div>
        <form onSubmit={handleSubmit} className="task-form">
            <div className="task-input">
                <input 
                  type="text" 
                  value={task} 
                  onChange={(e) => setTask(e.target.value)} 
                  placeholder="Add new task..."
                  className="task-input-field"
                />
            </div>
          
            <div className="task-submit">
              <button type="submit">
                {editingTask ? 'Update Task' : 'Add Task'}
              </button>
              {editingTask && (
                <button type="button" className="cancel-btn" onClick={onCancel}>
                  Cancel
                </button>
              )}
            </div>
        </form>
    </div>
    <div className='error'>
      {error && <p className="form-error">{error}</p>}
    </div>
</>
)

}
export default TaskForm;