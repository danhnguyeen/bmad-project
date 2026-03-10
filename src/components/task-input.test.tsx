import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { TaskInput } from "./task-input";

const mockAddTask = vi.fn();
const mockParseTask = vi.fn();

vi.mock("@/lib/store", () => ({
  useTaskStore: (
    selector: (state: { addTask: (text: string, extractedAt?: number) => void }) => unknown
  ) =>
    selector({
      addTask: mockAddTask,
    }),
}));

vi.mock("@/hooks/use-task-nlp", () => ({
  useTaskNLP: () => ({
    parseTask: mockParseTask,
  }),
}));

describe("TaskInput", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockParseTask.mockImplementation((rawText: string) => ({
      text: rawText.trim(),
      extractedAt: undefined,
    }));
  });

  it("submits Enter in input and announces added task", () => {
    render(<TaskInput />);
    const input = screen.getByRole("textbox", { name: /add a task/i });

    fireEvent.change(input, { target: { value: "Plan sprint review" } });
    fireEvent.submit(input.closest("form") as HTMLFormElement);

    expect(mockAddTask).toHaveBeenCalledWith("Plan sprint review", undefined);
    expect(screen.getByRole("status")).toHaveTextContent("Task added: Plan sprint review");
    expect(input).toHaveValue("");
    expect(document.activeElement).toBe(input);
  });
});
