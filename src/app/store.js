import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "../features/todo/todoSlice";

const STORAGE_KEY = "redux_todo_app_state_v1";

const loadState = () => {
  try {
    const serialized = localStorage.getItem(STORAGE_KEY);
    if (!serialized) {
      return undefined;
    }
    return JSON.parse(serialized);
  } catch {
    return undefined;
  }
};

const saveState = (state) => {
  try {
    const serialized = JSON.stringify(state);
    localStorage.setItem(STORAGE_KEY, serialized);
  } catch {
    // Ignore write errors in private mode/storage-restricted browsers.
  }
};

export const store = configureStore({
  reducer: {
    todo: todoReducer,
  },
  preloadedState: loadState(),
});

store.subscribe(() => {
  saveState({
    todo: store.getState().todo,
  });
});
