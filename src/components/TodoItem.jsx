import { useState } from "react";
import { useDispatch } from "react-redux";
import { deleteTask, toggleTask, updateTask } from "../features/todo/todoSlice";

const TodoItem = ({ task, onDragStart, onDragOver, onDrop }) => {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [priority, setPriority] = useState(task.priority);
  const [dueDate, setDueDate] = useState(task.dueDate || "");

  const saveEdit = () => {
    if (!title.trim()) return;
    dispatch(updateTask({ id: task.id, updates: { title, priority, dueDate } }));
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTitle(task.title);
    setPriority(task.priority);
    setDueDate(task.dueDate || "");
    setIsEditing(false);
  };

  const priorityClass = `priority ${task.priority}`;

  return (
    <article
      className={`task-item ${task.completed ? "completed" : ""}`}
      draggable
      onDragStart={() => onDragStart(task.id)}
      onDragOver={(event) => {
        event.preventDefault();
        onDragOver(task.id);
      }}
      onDrop={() => onDrop(task.id)}
    >
      {isEditing ? (
        <div className="edit-grid">
          <input
            className="text-input"
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
          <select
            className="select-input"
            value={priority}
            onChange={(event) => setPriority(event.target.value)}
          >
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          <input
            className="date-input"
            type="date"
            value={dueDate}
            onChange={(event) => setDueDate(event.target.value)}
          />
          <div className="task-actions">
            <button className="primary-btn" onClick={saveEdit}>
              Save
            </button>
            <button className="ghost-btn" onClick={handleCancel}>
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="task-main">
            <label className="check-wrap">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => dispatch(toggleTask(task.id))}
              />
              <span className="task-title">{task.title}</span>
            </label>
            <div className="task-tags">
              <span className={priorityClass}>{task.priority}</span>
              <span className="due-tag">Due: {task.dueDate || "No date"}</span>
            </div>
          </div>

          <div className="task-actions">
            <button className="ghost-btn" onClick={() => setIsEditing(true)}>
              Edit
            </button>
            <button className="danger-btn" onClick={() => dispatch(deleteTask(task.id))}>
              Delete
            </button>
          </div>
        </>
      )}
    </article>
  );
};

export default TodoItem;
