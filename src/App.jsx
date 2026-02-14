import { useEffect } from "react";
import { useSelector } from "react-redux";
import TodoFilters from "./components/TodoFilters";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";

function App() {
  const theme = useSelector((state) => state.todo.theme);

  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <main className="app-shell">
      <section className="app-container">
        <header className="app-header">
          <h1>Daily Task Board</h1>
          <p>Plan your day with a simple and classic to-do workflow.</p>
        </header>

        <TodoInput />
        <TodoFilters />
        <TodoList />
      </section>
    </main>
  );
}

export default App;
