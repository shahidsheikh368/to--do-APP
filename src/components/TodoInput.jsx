import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../features/todo/todoSlice";

const TodoInput = () => {
  const dispatch = useDispatch();
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("medium");
  const [dueDate, setDueDate] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!title.trim()) return;

    dispatch(addTask({ title, priority, dueDate }));
    setTitle("");
    setPriority("medium");
    setDueDate("");
  };

  return (
    <form className="card input-card" onSubmit={handleSubmit}>
      <div className="input-row">
        <input
          className="text-input"
          type="text"
          value={title}
          placeholder="Add a task..."
          onChange={(event) => setTitle(event.target.value)}
          maxLength={120}
        />
      </div>

      <div className="input-row grid-row">
        <select
          className="select-input"
          value={priority}
          onChange={(event) => setPriority(event.target.value)}
        >
          <option value="high">High Priority</option>
          <option value="medium">Medium Priority</option>
          <option value="low">Low Priority</option>
        </select>

        <input
          className="date-input"
          type="date"
          value={dueDate}
          onChange={(event) => setDueDate(event.target.value)}
        />

        <button className="primary-btn" type="submit">
          Add Task
        </button>
      </div>
    </form>
  );
};

export default TodoInput;
