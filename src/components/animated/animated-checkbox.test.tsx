import { describe, it, expect, vi, beforeEach } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { useReducedMotion } from "framer-motion";
import { AnimatedCheckbox } from "./animated-checkbox";

vi.mock("framer-motion", async () => {
  const actual = await vi.importActual<typeof import("framer-motion")>(
    "framer-motion"
  );
  return {
    ...actual,
    useReducedMotion: vi.fn(),
  };
});

describe("AnimatedCheckbox", () => {
  beforeEach(() => {
    vi.mocked(useReducedMotion).mockReturnValue(false);
  });

  it("renders checkbox role and checked state", () => {
    render(<AnimatedCheckbox checked onToggle={() => {}} label="Complete task A" />);

    expect(screen.getByRole("checkbox", { name: /complete task a/i })).toHaveAttribute(
      "aria-checked",
      "true"
    );
  });

  it("calls onToggle when pressed", () => {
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

  it("supports Enter and Space keyboard activation parity", () => {
    const onToggle = vi.fn();
    render(
      <AnimatedCheckbox
        checked={false}
        onToggle={onToggle}
        label="Complete task D"
      />
    );

    const checkbox = screen.getByRole("checkbox", { name: /complete task d/i });
    fireEvent.keyDown(checkbox, { key: "Enter" });
    fireEvent.keyDown(checkbox, { key: " " });

    expect(onToggle).toHaveBeenCalledTimes(2);
  });

  it("keeps a minimum 44x44 touch target size", () => {
    render(<AnimatedCheckbox checked={false} onToggle={() => {}} label="Complete task E" />);
    const checkbox = screen.getByRole("checkbox", { name: /complete task e/i });
    expect(checkbox.className).toContain("h-11");
    expect(checkbox.className).toContain("w-11");
  });

  it("renders safely with reduced motion enabled", () => {
    vi.mocked(useReducedMotion).mockReturnValue(true);
    render(<AnimatedCheckbox checked={false} onToggle={() => {}} label="Complete task C" />);

    expect(screen.getByRole("checkbox", { name: /complete task c/i })).toBeInTheDocument();
  });
});
