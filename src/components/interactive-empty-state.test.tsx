import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { InteractiveEmptyState } from "./interactive-empty-state";
import { useReducedMotion } from "framer-motion";

vi.mock("framer-motion", async () => {
  const actual = await vi.importActual<typeof import("framer-motion")>(
    "framer-motion"
  );
  return {
    ...actual,
    useReducedMotion: vi.fn(),
  };
});

describe("InteractiveEmptyState", () => {
  beforeEach(() => {
    vi.mocked(useReducedMotion).mockReturnValue(false);
  });

  it("renders typography directing to input", () => {
    render(<InteractiveEmptyState />);
    expect(screen.getByText(/add your first task above/i)).toBeInTheDocument();
    expect(screen.getByText(/type a task and press enter/i)).toBeInTheDocument();
  });

  it("renders with accessible structure", () => {
    const { container } = render(<InteractiveEmptyState />);
    expect(container.firstChild).toBeInTheDocument();
  });

  it("renders safely in reduced-motion mode", () => {
    vi.mocked(useReducedMotion).mockReturnValue(true);
    render(<InteractiveEmptyState />);

    expect(screen.getByText(/add your first task above/i)).toBeInTheDocument();
    expect(screen.getByTestId("empty-state-motion-indicator")).toHaveAttribute(
      "data-reduced-motion",
      "true"
    );
  });
});
