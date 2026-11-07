
import { memo } from "react";
import { useSetRecoilState } from "recoil";
import { todosAtom } from "../atoms/todosAtom";

function TodoItem({ todo }) {
  const setTodos = useSetRecoilState(todosAtom);

  function toggleTodo(id) {
    setTodos((currentTodos) =>
      currentTodos.map((item) =>
        item.id === id
          ? { ...item, completed: !item.completed }
          : item
      )
    );
  }

  function removeTodo(id) {
    setTodos((currentTodos) =>
      currentTodos.filter((item) => item.id !== id)
    );
  }

  return (
    <li className={`todo-item ${todo.completed ? "completed" : ""}`}>
      <label className="todo-label">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
          aria-label={`Concluir tarefa: ${todo.title}`}
        />

        <span>{todo.title}</span>
      </label>

      <button
        type="button"
        className="delete-button"
        onClick={() => removeTodo(todo.id)}
        aria-label={`Remover tarefa: ${todo.title}`}
        title="Remover tarefa"
      >
        Excluir
      </button>
    </li>
  );
}

export default memo(TodoItem);
