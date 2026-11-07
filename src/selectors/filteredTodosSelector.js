
import { selector } from "recoil";
import { todosAtom } from "../atoms/todosAtom";
import { todoFilterAtom } from "../atoms/todoFilterAtom";

export const filteredTodosSelector = selector({
  key: "filteredTodosSelector",

  get: ({ get }) => {
    const todos = get(todosAtom);
    const filter = get(todoFilterAtom);

    switch (filter) {
      case "completed":
        return todos.filter((todo) => todo.completed);

      case "pending":
        return todos.filter((todo) => !todo.completed);

      default:
        return todos;
    }
  },
});
