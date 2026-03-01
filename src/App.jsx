import { useState } from "react";
import Task from "./taskList";

export default function InputField() {
  const [tasks, setTasks] = useState("");
  const [todos, setTodos] = useState([]);

  function handleSubmit(e) {
    e.preventDefault();
    if (tasks.trim() === "") return;
    setTodos([...todos, { id: Date.now(), text: tasks, done: false }]);
    setTasks("");
  }

  function handleDeleteBtn(todoId) {
    setTodos(todos.filter((todo) => todo.id !== todoId));
  }

  function handleChange(nextTodo) {
    setTodos((prevTodos) =>
      prevTodos.map((todo) => (todo.id === nextTodo.id ? nextTodo : todo)),
    );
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
