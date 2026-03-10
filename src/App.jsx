import { useState, useReducer } from "react";
import Task from "./taskList";

export default function InputField() {
  const [tasks, setTasks] = useState("");
  const [todos, dispatch] = useReducer(HandleEvents, []);

  function handleSubmit(e) {
    e.preventDefault();
    if (tasks.trim() === "") return;
    dispatch({
      type: "submitted",
      id: Date.now(),
      text: tasks,
    });
    setTasks("");
  }

  function handleDeleteBtn(todoId) {
    dispatch({
      type: "deleted",
      todoId: todoId,
    });
  }

  function handleChange(nextTodo) {
    dispatch({
      type: "changes",
      nextTodo,
    });
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="add todo"
          value={tasks}
          onChange={(e) => setTasks(e.target.value)}
        />
        <button>Add</button>
      </form>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <input
              type="checkbox"
              checked={todo.done}
              onChange={(e) =>
                handleChange({ ...todo, done: e.target.checked })
              }
            />

            <Task todo={todo} onChange={handleChange} />
            <button onClick={() => handleDeleteBtn(todo.id)}>Remove</button>
          </li>
        ))}
      </ul>
    </>
  );
}
/*----------------Reducer Function -------------------------*/
function HandleEvents(todos, action) {
  switch (action.type) {
    case "submitted": {
      return [...todos, { id: action.id, text: action.text, done: false }];
    }
    case "deleted": {
      return todos.filter((todo) => todo.id !== action.todoId);
    }
    case "changes": {
      return todos.map((todo) =>
        todo.id === action.nextTodo.id ? action.nextTodo : todo,
      );
    }
    default:
      throw new Error("something wrong");
  }
}
