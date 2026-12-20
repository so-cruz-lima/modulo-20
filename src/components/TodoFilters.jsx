
import { useRecoilState, useRecoilValue } from "recoil";
import { todoFilterAtom } from "../atoms/todoFilterAtom";
import { todosAtom } from "../atoms/todosAtom";

const filters = [
  { value: "all", label: "Todas" },
  { value: "pending", label: "Pendentes" },
  { value: "completed", label: "Concluídas" },
];

export default function TodoFilters() {
  const [filter, setFilter] = useRecoilState(todoFilterAtom);
  const todos = useRecoilValue(todosAtom);

  const stats = {
    total: todos.length,
    pending: todos.filter((todo) => !todo.completed).length,
    completed: todos.filter((todo) => todo.completed).length,
  };

  return (
    <section className="filters" aria-label="Filtrar tarefas">
      <div className="filter-buttons">
        {filters.map((item) => (
          <button
            key={item.value}
            type="button"
            className={filter === item.value ? "filter active" : "filter"}
            onClick={() => setFilter(item.value)}
            aria-pressed={filter === item.value}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="stats">
        <span>{stats.total} tarefas</span>
        <span>{stats.pending} pendentes</span>
        <span>{stats.completed} concluídas</span>
      </div>
    </section>
  );
}
