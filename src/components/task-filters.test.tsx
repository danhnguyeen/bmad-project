import { describe, it, expect, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { TaskFilters } from "./task-filters";

describe("TaskFilters", () => {
  it("renders all filter controls", () => {
    render(<TaskFilters value="all" onChange={vi.fn()} />);

    expect(screen.getByRole("button", { name: "All" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Active" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Completed" })).toBeInTheDocument();
  });

  it("indicates selected state via aria-pressed", () => {
    render(<TaskFilters value="completed" onChange={vi.fn()} />);

    expect(screen.getByRole("button", { name: "Completed" })).toHaveAttribute(
      "aria-pressed",
      "true"
    );
    expect(screen.getByRole("button", { name: "All" })).toHaveAttribute(
      "aria-pressed",
      "false"
    );
  });

  it("calls onChange with selected filter", () => {
    const onChange = vi.fn();
    render(<TaskFilters value="all" onChange={onChange} />);

    fireEvent.click(screen.getByRole("button", { name: "Active" }));
    expect(onChange).toHaveBeenCalledWith("active");
  });

  it("keeps keyboard focus on selected control when switching filters", () => {
    const onChange = vi.fn();
    render(<TaskFilters value="all" onChange={onChange} />);

    const completedButton = screen.getByRole("button", { name: "Completed" });
    completedButton.focus();
    fireEvent.click(completedButton);

    expect(document.activeElement).toBe(completedButton);
  });

  it("applies focus-visible styling hooks with blue accent", () => {
    render(<TaskFilters value="all" onChange={vi.fn()} />);
    const allButton = screen.getByRole("button", { name: "All" });

    expect(allButton.className).toContain("focus-visible:ring-2");
    expect(allButton.className).toContain("focus-visible:ring-blue-500");
    expect(allButton.className).toContain("focus-visible:ring-offset-2");
  });
});
