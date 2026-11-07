
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const TodoContext = createContext(null);

export function TodoProvider({ children }) {
  const [todos, setTodos] = useLocalStorage("todo-react-avancado", []);
  const [filter, setFilter] = useState("all");

  const addTodo = useCallback(
    (title) => {
      const newTodo = {
        id: crypto.randomUUID(),
        title: title.trim(),
        completed: false,
        createdAt: new Date().toISOString(),
      };

      if (!newTodo.title) return;

      setTodos((currentTodos) => [newTodo, ...currentTodos]);
    },
    [setTodos]
  );

  const toggleTodo = useCallback(
    (id) => {
      setTodos((currentTodos) =>
        currentTodos.map((todo) =>
          todo.id === id
            ? { ...todo, completed: !todo.completed }
            : todo
        )
      );
    },
    [setTodos]
  );

  const removeTodo = useCallback(
    (id) => {
      setTodos((currentTodos) =>
        currentTodos.filter((todo) => todo.id !== id)
      );
    },
    [setTodos]
  );

  const filteredTodos = useMemo(() => {
    switch (filter) {
      case "completed":
        return todos.filter((todo) => todo.completed);

      case "pending":
        return todos.filter((todo) => !todo.completed);

      default:
        return todos;
    }
  }, [todos, filter]);

  const stats = useMemo(() => {
    const completed = todos.filter((todo) => todo.completed).length;

    return {
      total: todos.length,
      completed,
      pending: todos.length - completed,
    };
  }, [todos]);

  const contextValue = useMemo(
    () => ({
      todos,
      filteredTodos,
      filter,
      setFilter,
      stats,
      addTodo,
      toggleTodo,
      removeTodo,
    }),
    [
      todos,
      filteredTodos,
      filter,
      stats,
      addTodo,
      toggleTodo,
      removeTodo,
    ]
  );

  return (
    <TodoContext.Provider value={contextValue}>
      {children}
    </TodoContext.Provider>
  );
}

export function useTodos() {
  const context = useContext(TodoContext);

  if (!context) {
    throw new Error("useTodos deve ser usado dentro de TodoProvider.");
  }

  return context;
}
