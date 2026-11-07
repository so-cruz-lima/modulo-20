
import { useRecoilValue } from "recoil";
import { todoFilterAtom } from "../atoms/todoFilterAtom";
import { filteredTodosSelector } from "../selectors/filteredTodosSelector";
import TodoItem from "./TodoItem";

export default function TodoList() {
  const filteredTodos = useRecoilValue(filteredTodosSelector);
  const filter = useRecoilValue(todoFilterAtom);

  if (filteredTodos.length === 0) {
    const messages = {
      all: "Você ainda não tem tarefas. Adicione a primeira!",
      pending: "Não há tarefas pendentes. Tudo em dia!",
      completed: "Você ainda não concluiu nenhuma tarefa.",
    };

    return (
      <div className="empty-state">
        <span className="empty-icon" aria-hidden="true">✦</span>
        <p>{messages[filter]}</p>
      </div>
    );
  }

  return (
    <ul className="todo-list">
      {filteredTodos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
}
