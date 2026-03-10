import { describe, it, expect, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { AnimatedCheckbox } from "./animated-checkbox";

describe("AnimatedCheckbox", () => {
  it("renders native checkbox with checked state", () => {
    render(<AnimatedCheckbox checked onToggle={() => {}} label="Complete task A" />);

    const checkbox = screen.getByRole("checkbox", { name: /complete task a/i });
    expect(checkbox).toBeChecked();
  });

  it("calls onToggle when changed", () => {
    const onToggle = vi.fn();
    render(
      <AnimatedCheckbox
        checked={false}
        onToggle={onToggle}
        label="Complete task B"
      />
    );

    fireEvent.click(screen.getByRole("checkbox", { name: /complete task b/i }));
    expect(onToggle).toHaveBeenCalledTimes(1);
  });

  it("renders standard checkbox size like demo template", () => {
    render(<AnimatedCheckbox checked={false} onToggle={() => {}} label="Complete task D" />);
    const checkbox = screen.getByRole("checkbox", { name: /complete task d/i });
    expect(checkbox.className).toContain("h-4");
    expect(checkbox.className).toContain("w-4");
  });

  it("renders without focus ring per design (no blue border on focus)", () => {
    render(<AnimatedCheckbox checked={false} onToggle={() => {}} label="Complete task E" />);
    const checkbox = screen.getByRole("checkbox", { name: /complete task e/i });
    expect(checkbox.className).toContain("focus:ring-0");
  });
});
