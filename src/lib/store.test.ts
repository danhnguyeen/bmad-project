import { describe, it, expect, beforeEach } from "vitest";
import {
  createVisibleTasksSelector,
  selectVisibleTasks,
  type Task,
  useTaskStore,
} from "./store";

const tasks: Task[] = [
  { id: "1", text: "Task A", completed: false, createdAt: 1 },
  { id: "2", text: "Task B", completed: true, createdAt: 2 },
];

describe("selectVisibleTasks", () => {
  it("returns all tasks for all filter", () => {
    expect(selectVisibleTasks(tasks, "all")).toEqual(tasks);
  });

  it("returns only incomplete tasks for active filter", () => {
    expect(selectVisibleTasks(tasks, "active")).toEqual([tasks[0]]);
  });

  it("returns only complete tasks for completed filter", () => {
    expect(selectVisibleTasks(tasks, "completed")).toEqual([tasks[1]]);
  });
});

describe("createVisibleTasksSelector", () => {
  it("reuses previous result when state references do not change", () => {
    const selector = createVisibleTasksSelector();
    const state = { tasks, filter: "active" as const };

    const first = selector(state);
    const second = selector(state);
    expect(second).toBe(first);
  });
});

describe("useTaskStore", () => {
  beforeEach(() => {
    useTaskStore.setState({ tasks: [] });
  });

  it("adds a task with correct schema", () => {
    useTaskStore.getState().addTask("Buy groceries");

    const tasks = useTaskStore.getState().tasks;
    expect(tasks).toHaveLength(1);
    expect(tasks[0]).toMatchObject({
      text: "Buy groceries",
      completed: false,
    });
    expect(tasks[0].id).toBeDefined();
    expect(typeof tasks[0].id).toBe("string");
    expect(tasks[0].createdAt).toBeDefined();
    expect(typeof tasks[0].createdAt).toBe("number");
  });

  it("adds a task with optional extractedAt (Unix timestamp)", () => {
    const extractedAt = 1700000000;
    useTaskStore.getState().addTask("Meeting tomorrow", extractedAt);

    const tasks = useTaskStore.getState().tasks;
    expect(tasks).toHaveLength(1);
    expect(tasks[0]).toMatchObject({
      text: "Meeting tomorrow",
      extractedAt: 1700000000,
    });
    expect(tasks[0].extractedAt).toBe(extractedAt);
  });

  it("toggleTask flips completed status immutably", () => {
    useTaskStore.getState().addTask("Task 1");
    const id = useTaskStore.getState().tasks[0].id;

    useTaskStore.getState().toggleTask(id);
    expect(useTaskStore.getState().tasks[0].completed).toBe(true);

    useTaskStore.getState().toggleTask(id);
    expect(useTaskStore.getState().tasks[0].completed).toBe(false);
  });

  it("toggleTask preserves task ordering during updates", () => {
    useTaskStore.getState().addTask("Task 1");
    useTaskStore.getState().addTask("Task 2");
    useTaskStore.getState().addTask("Task 3");

    const beforeToggle = useTaskStore.getState().tasks.map((task) => task.id);
    useTaskStore.getState().toggleTask(beforeToggle[1]);
    const afterToggle = useTaskStore.getState().tasks.map((task) => task.id);

    expect(afterToggle).toEqual(beforeToggle);
  });

  it("deleteTask removes task and returns new array", () => {
    useTaskStore.getState().addTask("Task 1");
    useTaskStore.getState().addTask("Task 2");
    const id = useTaskStore.getState().tasks[0].id;

    useTaskStore.getState().deleteTask(id);
    const tasks = useTaskStore.getState().tasks;
    expect(tasks).toHaveLength(1);
    expect(tasks[0].text).toBe("Task 2");
  });

  it("deleteTask returns a snapshot with original index for undo", () => {
    useTaskStore.getState().addTask("Task 1");
    useTaskStore.getState().addTask("Task 2");
    useTaskStore.getState().addTask("Task 3");
    const secondTask = useTaskStore.getState().tasks[1];

    const snapshot = useTaskStore.getState().deleteTask(secondTask.id);
    expect(snapshot).not.toBeNull();
    expect(snapshot?.task).toMatchObject({
      id: secondTask.id,
      text: "Task 2",
    });
    expect(snapshot?.index).toBe(1);
  });

  it("restoreTask puts deleted task back at its original position", () => {
    useTaskStore.getState().addTask("Task 1");
    useTaskStore.getState().addTask("Task 2");
    useTaskStore.getState().addTask("Task 3");
    const originalOrder = useTaskStore.getState().tasks.map((task) => task.text);
    const deleted = useTaskStore.getState().tasks[1];
    const snapshot = useTaskStore.getState().deleteTask(deleted.id);

    expect(snapshot).not.toBeNull();
    if (snapshot) {
      useTaskStore.getState().restoreTask(snapshot);
    }

    const restoredOrder = useTaskStore.getState().tasks.map((task) => task.text);
    expect(restoredOrder).toEqual(originalOrder);
  });

  it("updateTask applies partial updates immutably", () => {
    useTaskStore.getState().addTask("Original");
    const id = useTaskStore.getState().tasks[0].id;

    useTaskStore.getState().updateTask(id, { text: "Updated" });
    expect(useTaskStore.getState().tasks[0].text).toBe("Updated");

    useTaskStore.getState().updateTask(id, { completed: true });
    expect(useTaskStore.getState().tasks[0].completed).toBe(true);
  });

  it("state updates return new array references (immutability)", () => {
    useTaskStore.getState().addTask("Task 1");
    const initialTasks = useTaskStore.getState().tasks;

    useTaskStore.getState().addTask("Task 2");
    const afterAdd = useTaskStore.getState().tasks;
    expect(afterAdd).not.toBe(initialTasks);

    useTaskStore.getState().toggleTask(afterAdd[0].id);
    const afterToggle = useTaskStore.getState().tasks;
    expect(afterToggle).not.toBe(afterAdd);
  });
});
