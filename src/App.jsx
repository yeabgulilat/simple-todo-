import { useState } from "react";
import { useImmer } from "use-immer";
import Task from "./taskList";

export default function InputField() {
  const [tasks, setTasks] = useState("");
  const [todos, setTodos] = useImmer([]);

  function handleSubmit(e) {
    e.preventDefault();
    if (tasks.trim() === "") return;
    setTodos((draft) => {
      draft.push({ id: Date.now(), text: tasks, done: false });
    });
    // setTodos([...todos, { id: Date.now(), text: tasks, done: false }]);
    setTasks("");
  }

  function handleDeleteBtn(todoId) {
    setTodos((draft) => {
      const itemTodoDelet = draft.findIndex((i) => i.id === todoId);
      draft.splice(itemTodoDelet, 1);
    });
    // setTodos(todos.filter((todo) => todo.id !== todoId));
  }

  function handleChange(nextTodo) {
    setTodos((draft) => {
      const thing = draft.find((a) => a.id === nextTodo.id);
      thing.text = nextTodo.text;
      thing.done = nextTodo.done;
    });
    // setTodos(todos.map((todo) => (todo.id === nextTodo.id ? nextTodo : todo)));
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
