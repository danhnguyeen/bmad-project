import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { TaskList } from "./task-list";
import type { Task, DeletedTaskSnapshot } from "@/lib/store";
import { useReducedMotion } from "framer-motion";
import { toast } from "sonner";

const mockToggleTask = vi.fn();
const mockDeleteTask = vi.fn();
const mockRestoreTask = vi.fn();

vi.mock("sonner", () => {
  const mockedToast = Object.assign(vi.fn(), { dismiss: vi.fn() });
  return { toast: mockedToast };
});

vi.mock("@/lib/store", async () => {
  const actual = await vi.importActual<typeof import("@/lib/store")>(
    "@/lib/store"
  );

  return {
    ...actual,
    useTaskStore: (selector: (state: {
      toggleTask: (id: string) => void;
      deleteTask: (id: string) => DeletedTaskSnapshot | null;
      restoreTask: (snapshot: DeletedTaskSnapshot) => void;
    }) => unknown) =>
      selector({
        toggleTask: mockToggleTask,
        deleteTask: mockDeleteTask,
        restoreTask: mockRestoreTask,
      }),
  };
});

vi.mock("framer-motion", async () => {
  const actual = await vi.importActual<typeof import("framer-motion")>(
    "framer-motion"
  );
  return {
    ...actual,
    useReducedMotion: vi.fn(),
  };
});

const mockTasks: Task[] = [
  {
    id: "1",
    text: "Buy groceries",
    completed: false,
    createdAt: 1000,
  },
  {
    id: "2",
    text: "Review PR",
    completed: true,
    createdAt: 2000,
  },
];

describe("TaskList", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useReducedMotion).mockReturnValue(false);
    mockDeleteTask.mockReturnValue({
      task: mockTasks[0],
      index: 0,
      deletedAt: Date.now(),
    });
    vi.mocked(toast.dismiss).mockClear();
  });

  it("renders tasks from props", () => {
    render(<TaskList tasks={mockTasks} />);

    expect(screen.getByText("Buy groceries")).toBeInTheDocument();
    expect(screen.getByText("Review PR")).toBeInTheDocument();
  });

  it("renders nothing when tasks array is empty", () => {
    const { container } = render(<TaskList tasks={[]} />);
    const list = container.querySelector("ul");
    expect(list).toBeInTheDocument();
    expect(list?.children).toHaveLength(0);
  });

  it("uses semantic ul/li structure", () => {
    render(<TaskList tasks={mockTasks} />);
    const list = screen.getByRole("list");
    const items = screen.getAllByRole("listitem");
    expect(list).toBeInTheDocument();
    expect(items).toHaveLength(2);
  });

  it("keeps complete controls accessible with checkbox semantics", () => {
    render(<TaskList tasks={mockTasks} />);

    const controls = screen.getAllByRole("checkbox");
    expect(controls).toHaveLength(2);
    expect(controls[0]).toHaveAttribute("aria-checked", "false");
    expect(controls[1]).toHaveAttribute("aria-checked", "true");
  });

  it("wires complete and delete actions to store callbacks", () => {
    render(<TaskList tasks={mockTasks} />);

    fireEvent.click(screen.getByRole("checkbox", { name: /complete buy groceries/i }));
    fireEvent.click(screen.getByRole("button", { name: /delete buy groceries/i }));

    expect(mockToggleTask).toHaveBeenCalledWith("1");
    expect(mockDeleteTask).toHaveBeenCalledWith("1");
  });

  it("shows Undo toast after delete and restores when Undo is clicked", () => {
    render(<TaskList tasks={mockTasks} />);

    fireEvent.click(screen.getByRole("button", { name: /delete buy groceries/i }));

    expect(toast).toHaveBeenCalledWith(
      "Task deleted",
      expect.objectContaining({
        action: expect.objectContaining({
          label: "Undo",
          onClick: expect.any(Function),
        }),
      })
    );

    const toastAction = vi.mocked(toast).mock.calls[0][1] as {
      action: { onClick: () => void };
    };
    toastAction.action.onClick();
    expect(mockRestoreTask).toHaveBeenCalledTimes(1);
  });

  it("does not introduce browser confirm for delete flow", () => {
    const confirmSpy = vi.fn();
    Object.defineProperty(window, "confirm", {
      value: confirmSpy,
      configurable: true,
      writable: true,
    });
    render(<TaskList tasks={mockTasks} />);

    fireEvent.click(screen.getByRole("button", { name: /delete buy groceries/i }));

    expect(confirmSpy).not.toHaveBeenCalled();
  });

  it("renders safely when reduced-motion is enabled", () => {
    vi.mocked(useReducedMotion).mockReturnValue(true);
    render(<TaskList tasks={mockTasks} />);

    expect(screen.getByRole("list")).toBeInTheDocument();
    expect(screen.getByRole("checkbox", { name: /complete review pr/i })).toHaveAttribute(
      "aria-checked",
      "true"
    );

    fireEvent.click(screen.getByRole("button", { name: /delete buy groceries/i }));
    expect(mockDeleteTask).toHaveBeenCalledWith("1");
    expect(toast).toHaveBeenCalled();
  });
});
