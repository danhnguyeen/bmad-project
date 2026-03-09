import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import Home from "./page";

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
    <div data-testid="task-list">Task List ({tasks.length})</div>
  ),
}));

const mockUseTaskStore = vi.fn();

vi.mock("@/lib/store", () => ({
  useTaskStore: (selector: (state: { tasks: Array<{ text: string }> }) => unknown) =>
    selector(mockUseTaskStore()),
}));

describe("Home page task-state rendering", () => {
  it("shows empty state when there are zero tasks", () => {
    mockUseTaskStore.mockReturnValue({ tasks: [] });
    render(<Home />);

    expect(screen.getByTestId("interactive-empty-state")).toBeInTheDocument();
    expect(screen.queryByTestId("task-list")).not.toBeInTheDocument();
  });

  it("shows task list and hides empty state when tasks exist", () => {
    mockUseTaskStore.mockReturnValue({
      tasks: [{ text: "Buy milk" }],
    });
    render(<Home />);

    expect(screen.getByTestId("task-list")).toBeInTheDocument();
    expect(screen.queryByTestId("interactive-empty-state")).not.toBeInTheDocument();
  });
});
