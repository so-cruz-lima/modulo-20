
import TodoForm from "./components/TodoForm";
import TodoFilters from "./components/TodoFilters";
import TodoList from "./components/TodoList";
import "./assets/styles.css";

export default function App() {
  return (
    <main className="app">
      <header className="header">
        <div className="brand-icon" aria-hidden="true">✓</div>
        <p className="eyebrow">ORGANIZAÇÃO PESSOAL</p>
        <h1>Minhas tarefas<span>.</span></h1>
      </header>

      <section className="todo-card">
        <TodoForm />
        <TodoFilters />
        <TodoList />
      </section>

      <footer className="footer">
        <span>Feito com React</span>
        <span>Organize. Execute. Conquiste.</span>
      </footer>
    </main>
  );
}
