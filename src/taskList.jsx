import { useState } from "react";

export default function Task({ todo, onChange }) {
  const [isEditing, setIsEditing] = useState(false);

  let todoContent;
  if (isEditing) {
    todoContent = (
      <>
        <input
          type="text"
          value={todo.text}
          onChange={(e) => onChange({ ...todo, text: e.target.value })}
        />
        <button
          onClick={() => {
            setIsEditing(false);
          }}>
          save
        </button>
      </>
    );
  } else {
    todoContent = (
      <>
        {todo.text}
        <button
          onClick={() => {
            setIsEditing(true);
          }}>
          Edit
        </button>
      </>
    );
  }
  return todoContent;
}
