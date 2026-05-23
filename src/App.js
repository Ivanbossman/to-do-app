import { useReducer, useEffect } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import "./css/index.css";

const initialState = JSON.parse(localStorage.getItem("tasks")) || [];

function reducer(state, action) {

  switch(action.type) {

    case "ADD_TASK": return [...state, action.payload];

    case "DELETE_TASK":
      return state.filter(
        task => task.id !== action.payload
      );

    case "COMPLETE_TASK":
      return state.map(task => task.id === action.payload ? {...task, completed: !task.completed} : task);

    case "UPDATE_TASK":
      return state.map(task => task.id === action.payload.id ? {...task, text: action.payload.text, date: new Date().toLocaleString()} : task);

    default: return state;
  }
}

function App() {

  const [tasks, dispatch] = useReducer( reducer, initialState );

  useEffect(() => {
    localStorage.setItem(
      "tasks",
      JSON.stringify(tasks)
    );

  }, [tasks]);

  return (
    <div className="container">
      <h1>To-Do App</h1>
      <TaskForm dispatch={dispatch} />
      <TaskList
        tasks={tasks}
        dispatch={dispatch}
      />
    </div>
  );
}

export default App;