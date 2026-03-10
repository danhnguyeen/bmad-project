import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type Task = {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
  extractedAt?: number;
};

export type DeletedTaskSnapshot = {
  task: Task;
  index: number;
  deletedAt: number;
};

export type TaskFilter = "all" | "active" | "completed";

type TaskStoreState = {
  tasks: Task[];
  filter: TaskFilter;
};

type TaskStoreActions = {
  addTask: (text: string, extractedAt?: number) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => DeletedTaskSnapshot | null;
  restoreTask: (snapshot: DeletedTaskSnapshot) => void;
  updateTask: (id: string, partial: Partial<Pick<Task, "text" | "completed">>) => void;
  setFilter: (filter: TaskFilter) => void;
};

type TaskStore = TaskStoreState & TaskStoreActions;

export function selectVisibleTasks(tasks: Task[], filter: TaskFilter): Task[] {
  if (filter === "active") return tasks.filter((task) => !task.completed);
  if (filter === "completed") return tasks.filter((task) => task.completed);
  return tasks;
}

export function createVisibleTasksSelector() {
  let prevTasks: Task[] | null = null;
  let prevFilter: TaskFilter | null = null;
  let prevResult: Task[] = [];

  return (state: TaskStoreState) => {
    if (state.tasks === prevTasks && state.filter === prevFilter) {
      return prevResult;
    }

    prevTasks = state.tasks;
    prevFilter = state.filter;
    prevResult = selectVisibleTasks(state.tasks, state.filter);
    return prevResult;
  };
}

function createTask(text: string, extractedAt?: number): Task {
  return {
    id: crypto.randomUUID(),
    text,
    completed: false,
    createdAt: Date.now(),
    extractedAt,
  };
}

const noopStorage: import("zustand/middleware").StateStorage = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {},
};

function getStorage() {
  if (typeof window === "undefined") return noopStorage;
  return localStorage;
}

export const useTaskStore = create<TaskStore>()(
  persist(
    (set, get) => ({
      tasks: [],
      filter: "all",
      addTask: (text, extractedAt) =>
        set((state) => ({
          tasks: [...state.tasks, createTask(text, extractedAt)],
        })),
      toggleTask: (id) =>
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === id ? { ...t, completed: !t.completed } : t
          ),
        })),
      deleteTask: (id) => {
        const currentTasks = get().tasks;
        const index = currentTasks.findIndex((task) => task.id === id);
        if (index === -1) return null;

        const snapshot: DeletedTaskSnapshot = {
          task: currentTasks[index],
          index,
          deletedAt: Date.now(),
        };

        set({
          tasks: currentTasks.filter((task) => task.id !== id),
        });

        return snapshot;
      },
      restoreTask: (snapshot) =>
        set((state) => {
          if (state.tasks.some((task) => task.id === snapshot.task.id)) {
            return state;
          }

          const nextTasks = [...state.tasks];
          const insertAt = Math.max(0, Math.min(snapshot.index, nextTasks.length));
          nextTasks.splice(insertAt, 0, snapshot.task);
          return { tasks: nextTasks };
        }),
      updateTask: (id, partial) =>
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === id ? { ...t, ...partial } : t
          ),
        })),
      setFilter: (filter) => set({ filter }),
    }),
    {
      name: "task-store",
      storage: createJSONStorage(() => getStorage()),
      skipHydration: true,
    }
  )
);
