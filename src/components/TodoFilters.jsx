import { useDispatch, useSelector } from "react-redux";
import {
  clearCompleted,
  setFilter,
  setSearchQuery,
  setSortBy,
  toggleTheme,
} from "../features/todo/todoSlice";

const TodoFilters = () => {
  const dispatch = useDispatch();
  const { filter, searchQuery, sortBy, theme, tasks } = useSelector((state) => state.todo);

  const activeCount = tasks.filter((task) => !task.completed).length;
  const completedCount = tasks.length - activeCount;

  return (
    <section className="card filters-card">
      <div className="toolbar-row">
        <div className="filter-group">
          {[
            { id: "all", label: "All" },
            { id: "active", label: "Active" },
            { id: "completed", label: "Completed" },
          ].map((item) => (
            <button
              key={item.id}
              className={`chip-btn ${filter === item.id ? "active" : ""}`}
              onClick={() => dispatch(setFilter(item.id))}
            >
              {item.label}
            </button>
          ))}
        </div>

        <button className="ghost-btn" onClick={() => dispatch(toggleTheme())}>
          {theme === "light" ? "Switch to Dark" : "Switch to Light"}
        </button>
      </div>

      <div className="toolbar-row wrap">
        <input
          className="text-input"
          type="text"
          value={searchQuery}
          placeholder="Search tasks..."
          onChange={(event) => dispatch(setSearchQuery(event.target.value))}
        />

        <select
          className="select-input"
          value={sortBy}
          onChange={(event) => dispatch(setSortBy(event.target.value))}
        >
          <option value="createdDesc">Newest First</option>
          <option value="createdAsc">Oldest First</option>
          <option value="dueAsc">Due Date (Soon)</option>
          <option value="dueDesc">Due Date (Later)</option>
          <option value="priorityHigh">Priority (High-Low)</option>
          <option value="priorityLow">Priority (Low-High)</option>
          <option value="titleAsc">Title (A-Z)</option>
        </select>

        <button className="danger-btn" onClick={() => dispatch(clearCompleted())}>
          Clear Completed
        </button>
      </div>

      <p className="task-meta">
        Total: {tasks.length} | Active: {activeCount} | Completed: {completedCount}
      </p>
    </section>
  );
};

export default TodoFilters;
