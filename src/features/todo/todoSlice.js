import { createSlice, nanoid } from "@reduxjs/toolkit";

const priorityRank = {
  high: 3,
  medium: 2,
  low: 1,
};

const initialState = {
  tasks: [],
  filter: "all",
  searchQuery: "",
  sortBy: "createdDesc",
  theme: "light",
};

const sortTasks = (tasks, sortBy) => {
  const sorted = [...tasks];

  switch (sortBy) {
    case "createdAsc":
      return sorted.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    case "createdDesc":
      return sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    case "dueAsc":
      return sorted.sort((a, b) => {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return new Date(a.dueDate) - new Date(b.dueDate);
      });
    case "dueDesc":
      return sorted.sort((a, b) => {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return new Date(b.dueDate) - new Date(a.dueDate);
      });
    case "priorityHigh":
      return sorted.sort((a, b) => priorityRank[b.priority] - priorityRank[a.priority]);
    case "priorityLow":
      return sorted.sort((a, b) => priorityRank[a.priority] - priorityRank[b.priority]);
    case "titleAsc":
      return sorted.sort((a, b) => a.title.localeCompare(b.title));
    default:
      return sorted;
  }
};

const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    addTask: {
      reducer: (state, action) => {
        state.tasks.unshift(action.payload);
      },
      prepare: ({ title, priority = "medium", dueDate = "" }) => ({
        payload: {
          id: nanoid(),
          title: title.trim(),
          completed: false,
          priority,
          dueDate,
          createdAt: new Date().toISOString(),
        },
      }),
    },
    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter((task) => task.id !== action.payload);
    },
    updateTask: (state, action) => {
      const { id, updates } = action.payload;
      const task = state.tasks.find((item) => item.id === id);
      if (!task) return;

      if (typeof updates.title === "string") {
        task.title = updates.title.trim();
      }
      if (updates.priority) {
        task.priority = updates.priority;
      }
      if (typeof updates.dueDate === "string") {
        task.dueDate = updates.dueDate;
      }
    },
    toggleTask: (state, action) => {
      const task = state.tasks.find((item) => item.id === action.payload);
      if (task) {
        task.completed = !task.completed;
      }
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
    clearCompleted: (state) => {
      state.tasks = state.tasks.filter((task) => !task.completed);
    },
    reorderTasks: (state, action) => {
      const { sourceId, targetId } = action.payload;
      const fromIndex = state.tasks.findIndex((task) => task.id === sourceId);
      const toIndex = state.tasks.findIndex((task) => task.id === targetId);

      if (fromIndex === -1 || toIndex === -1 || fromIndex === toIndex) {
        return;
      }

      const [moved] = state.tasks.splice(fromIndex, 1);
      state.tasks.splice(toIndex, 0, moved);
    },
    toggleTheme: (state) => {
      state.theme = state.theme === "light" ? "dark" : "light";
    },
  },
});

export const selectVisibleTasks = (state) => {
  const { tasks, filter, searchQuery, sortBy } = state.todo;

  const filtered = tasks.filter((task) => {
    const passesFilter =
      filter === "all" ||
      (filter === "active" && !task.completed) ||
      (filter === "completed" && task.completed);

    const normalizedTitle = task.title.toLowerCase();
    const normalizedQuery = searchQuery.trim().toLowerCase();
    const passesSearch = normalizedTitle.includes(normalizedQuery);

    return passesFilter && passesSearch;
  });

  return sortTasks(filtered, sortBy);
};

export const {
  addTask,
  deleteTask,
  updateTask,
  toggleTask,
  setFilter,
  setSearchQuery,
  setSortBy,
  clearCompleted,
  reorderTasks,
  toggleTheme,
} = todoSlice.actions;

export default todoSlice.reducer;
