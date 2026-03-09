import { describe, it, expect, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { PhysicsListItem } from "./physics-list-item";
import type { Task } from "@/lib/store";

const mockTask: Task = {
  id: "task-1",
  text: "Write docs",
  completed: false,
  createdAt: 100,
};

describe("PhysicsListItem", () => {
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
});
