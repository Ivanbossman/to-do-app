import { useState } from "react";

function TaskForm({ dispatch }) {

    const [task, setTask] = useState("");

    function handleSubmit(e) {
        e.preventDefault();
        if(task.trim() === "") return;

        const newTask = {
            id: Date.now(),
            text: task,
            completed: false,
            date: new Date().toLocaleString()
        };

        dispatch({
            type: "ADD_TASK",
            payload: newTask
        });

        setTask("");
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Enter task..."
                value={task}
                onChange={(e) => setTask(e.target.value)}
            />
            <button>Add</button>
        </form>
    );
}

export default TaskForm;