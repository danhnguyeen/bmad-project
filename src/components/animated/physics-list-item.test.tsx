import { beforeEach, describe, it, expect, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { useReducedMotion } from "framer-motion";
import { PhysicsListItem } from "./physics-list-item";
import type { Task } from "@/lib/store";

vi.mock("framer-motion", async () => {
  const actual = await vi.importActual<typeof import("framer-motion")>(
    "framer-motion"
  );

  return {
    ...actual,
    useReducedMotion: vi.fn(),
  };
});

const mockTask: Task = {
  id: "task-1",
  text: "Write docs",
  completed: false,
  createdAt: 100,
};

describe("PhysicsListItem", () => {
  beforeEach(() => {
    vi.mocked(useReducedMotion).mockReturnValue(false);
  });

  it("preserves semantic list item structure", () => {
    render(
      <ul>
        <PhysicsListItem task={mockTask} onToggle={() => {}} onDelete={() => {}} />
      </ul>
    );

    expect(screen.getByRole("list")).toBeInTheDocument();
    expect(screen.getByRole("listitem")).toBeInTheDocument();
  });

  it("exposes complete and delete callbacks", () => {
    const onToggle = vi.fn();
    const onDelete = vi.fn();

    render(
      <ul>
        <PhysicsListItem task={mockTask} onToggle={onToggle} onDelete={onDelete} />
      </ul>
    );

    fireEvent.click(screen.getByRole("checkbox", { name: /complete write docs/i }));
    fireEvent.click(screen.getByRole("button", { name: /delete write docs/i }));

    expect(onToggle).toHaveBeenCalledWith("task-1");
    expect(onDelete).toHaveBeenCalledWith("task-1");
  });

  it("supports Delete and Backspace keys on delete button", () => {
    const onDelete = vi.fn();
    render(
      <ul>
        <PhysicsListItem task={mockTask} onToggle={() => {}} onDelete={onDelete} />
      </ul>
    );

    const deleteButton = screen.getByRole("button", { name: /delete write docs/i });
    fireEvent.keyDown(deleteButton, { key: "Delete" });
    fireEvent.keyDown(deleteButton, { key: "Backspace" });

    expect(onDelete).toHaveBeenCalledTimes(2);
    expect(onDelete).toHaveBeenNthCalledWith(1, "task-1");
    expect(onDelete).toHaveBeenNthCalledWith(2, "task-1");
  });

  it("applies blue focus-visible ring to delete button", () => {
    render(
      <ul>
        <PhysicsListItem task={mockTask} onToggle={() => {}} onDelete={() => {}} />
      </ul>
    );

    const deleteButton = screen.getByRole("button", { name: /delete write docs/i });
    expect(deleteButton.className).toContain("focus-visible:ring-blue-500");
  });

  it("exposes reduced-motion data attributes when OS preference is on", () => {
    vi.mocked(useReducedMotion).mockReturnValue(true);
    render(
      <ul>
        <PhysicsListItem task={mockTask} onToggle={() => {}} onDelete={() => {}} />
      </ul>
    );

    expect(screen.getByRole("listitem")).toHaveAttribute("data-reduced-motion", "true");
    expect(screen.getByRole("button", { name: /delete write docs/i })).toHaveAttribute(
      "data-reduced-motion",
      "true"
    );
  });
});
