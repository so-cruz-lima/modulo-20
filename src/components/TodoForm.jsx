
import { useState } from "react";
import { useSetRecoilState } from "recoil";
import { todosAtom } from "../atoms/todosAtom";

export default function TodoForm() {
  const [title, setTitle] = useState("");
  const setTodos = useSetRecoilState(todosAtom);

  function handleSubmit(event) {
    event.preventDefault();

    if (!title.trim()) return;

    const newTodo = {
      id: crypto.randomUUID(),
      title: title.trim(),
      completed: false,
      createdAt: new Date().toISOString(),
    };

    setTodos((currentTodos) => [newTodo, ...currentTodos]);

    setTitle("");
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Ex.: Estudar React Hooks"
        aria-label="Descrição da tarefa"
        maxLength={200}
      />

      <button type="submit" disabled={!title.trim()}>
        + Adicionar
      </button>
    </form>
  );
}
