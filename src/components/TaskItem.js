import { FaTrash, FaEdit, FaCheck } from "react-icons/fa";

function TaskItem({ task, dispatch }) {
    
    function deleteTask() {
        dispatch({
            type: "DELETE_TASK",
            payload: task.id
        });
    }

    function completeTask() {
        dispatch({
            type: "COMPLETE_TASK",
            payload: task.id
        });
    }

    function updateTask() {
        const updatedText = prompt(
            "Update task:",
            task.text
        );

        if(updatedText) {
            dispatch({
                type: "UPDATE_TASK",
                payload: {
                    id: task.id,
                    text: updatedText
                }
            });
        }
    }

    return (
        <div className={task.completed ? "task completed" : "task"}>

            <div>
                <h2>{task.text}</h2>
                <p>{task.date}</p>
            </div>

            <div className="icons">
                <FaCheck onClick={completeTask} />
                <FaEdit onClick={updateTask} />
                <FaTrash onClick={deleteTask} />
            </div>
        </div>
    );
}

export default TaskItem;