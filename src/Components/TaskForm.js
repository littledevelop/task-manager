import { useState } from 'react';

const TaskForm = ({onAdd})=>{
const [task, setTask] = useState('');
const handleSubmit = (e)=>{
    e.preventDefault();
    // Handle form submission logic here
    if(task.trim()=== "") return;
    onAdd(task);
    setTask('');
};

return(
<>
    <div>
        <form onSubmit={handleSubmit} className="task-form">
            <div className="task-input">
                <label style={{margin:"15px", fontSize:"20px"}}>Task</label>
                <input type="text" name="task" value={task}  onChange={(e)=>setTask(e.target.value)} placeholder="Add new task..."/>
            </div>
            <div className="task-submit">

            <button type="submit" >Add Task</button>
            </div>
        </form>
    </div>
</>
)

}
export default TaskForm;