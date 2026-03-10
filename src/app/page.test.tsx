import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import Home from "./page";
import type { Task, TaskFilter } from "@/lib/store";

vi.mock("@/components/task-input", () => ({
  TaskInput: () => <div data-testid="task-input">Task Input</div>,
}));

vi.mock("@/components/interactive-empty-state", () => ({
  InteractiveEmptyState: () => (
    <div data-testid="interactive-empty-state">Empty State</div>
  ),
}));

vi.mock("@/components/task-list", () => ({
  TaskList: ({ tasks }: { tasks: Array<{ text: string }> }) => (
    <div data-testid="task-list">{tasks.map((task) => task.text).join(", ")}</div>
  ),
}));

vi.mock("@/components/theme-toggle", () => ({
  ThemeToggle: () => <button type="button">Dark</button>,
}));

const setFilter = vi.fn();
let mockState: {
  tasks: Task[];
  filter: TaskFilter;
  setFilter: (filter: TaskFilter) => void;
};

vi.mock("@/lib/store", () => ({
  createVisibleTasksSelector: () => (state: { tasks: Task[]; filter: TaskFilter }) =>
    state.filter === "active"
      ? state.tasks.filter((task) => !task.completed)
      : state.filter === "completed"
        ? state.tasks.filter((task) => task.completed)
        : state.tasks,
  useTaskStore: (
    selector: (state: {
      tasks: Task[];
      filter: TaskFilter;
      setFilter: (filter: TaskFilter) => void;
    }) => unknown
  ) => selector(mockState),
}));

describe("Home page task-state rendering", () => {
  it("renders To Do List heading and reference layout structure", () => {
    mockState = { tasks: [], filter: "all", setFilter };
    const { container } = render(<Home />);

    expect(screen.getByRole("heading", { name: /to do list/i })).toBeInTheDocument();
    const pageWrapper = container.querySelector(".bg-gray-100");
    expect(pageWrapper).toBeInTheDocument();
    const card = container.querySelector(".shadow-md.rounded-lg");
    expect(card).toBeInTheDocument();
  });

  it("shows empty state when there are zero tasks", () => {
    mockState = { tasks: [], filter: "all", setFilter };
    render(<Home />);

    expect(screen.getByTestId("interactive-empty-state")).toBeInTheDocument();
    expect(screen.queryByTestId("task-list")).not.toBeInTheDocument();
  });

  it("shows task list and hides empty state when tasks exist", () => {
    mockState = {
      tasks: [
        { id: "1", text: "Buy milk", completed: false, createdAt: 1 },
        { id: "2", text: "Done laundry", completed: true, createdAt: 2 },
      ],
      filter: "all",
      setFilter,
    };
    render(<Home />);

    expect(screen.getByTestId("task-list")).toBeInTheDocument();
    expect(screen.queryByTestId("interactive-empty-state")).not.toBeInTheDocument();
  });

  it("passes only active tasks when active filter is selected", () => {
    mockState = {
      tasks: [
        { id: "1", text: "Buy milk", completed: false, createdAt: 1 },
        { id: "2", text: "Done laundry", completed: true, createdAt: 2 },
      ],
      filter: "active",
      setFilter,
    };
    render(<Home />);

    expect(screen.getByTestId("task-list")).toHaveTextContent("Buy milk");
    expect(screen.getByTestId("task-list")).not.toHaveTextContent("Done laundry");
  });

  it("shows filtered empty message when tasks exist but none match selected filter", () => {
    mockState = {
      tasks: [{ id: "1", text: "Done laundry", completed: true, createdAt: 2 }],
      filter: "active",
      setFilter,
    };
    render(<Home />);

    expect(screen.queryByTestId("interactive-empty-state")).not.toBeInTheDocument();
    expect(screen.getByText(/no active tasks/i)).toBeInTheDocument();
  });

  it("wires filter controls to setFilter action", () => {
    mockState = {
      tasks: [{ id: "1", text: "Buy milk", completed: false, createdAt: 1 }],
      filter: "all",
      setFilter,
    };
    render(<Home />);

    fireEvent.click(screen.getByRole("button", { name: "Completed" }));
    expect(setFilter).toHaveBeenCalledWith("completed");
  });
});
