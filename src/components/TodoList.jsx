import { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { reorderTasks, selectVisibleTasks } from "../features/todo/todoSlice";
import TodoItem from "./TodoItem";

const TodoList = () => {
  const dispatch = useDispatch();
  const visibleTasks = useSelector(selectVisibleTasks);
  const [dragSourceId, setDragSourceId] = useState(null);
  const [dragTargetId, setDragTargetId] = useState(null);

  const hintText = useMemo(() => {
    if (!visibleTasks.length) {
      return "No tasks to show. Add one to get started.";
    }
    return "Tip: drag any task card to reorder.";
  }, [visibleTasks.length]);

  const handleDrop = (targetId) => {
    if (!dragSourceId || !targetId) return;
    dispatch(reorderTasks({ sourceId: dragSourceId, targetId }));
    setDragSourceId(null);
    setDragTargetId(null);
  };

  return (
    <section className="card list-card">
      <p className="hint-text">{hintText}</p>
      <div className="task-list">
        {visibleTasks.map((task) => (
          <div
            key={task.id}
            className={dragTargetId === task.id ? "drop-target" : ""}
          >
            <TodoItem
              task={task}
              onDragStart={setDragSourceId}
              onDragOver={setDragTargetId}
              onDrop={handleDrop}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default TodoList;
