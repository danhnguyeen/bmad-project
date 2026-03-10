import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { ThemeToggle } from "./theme-toggle";

const setTheme = vi.fn();
let currentTheme: "light" | "dark" = "light";

vi.mock("next-themes", () => ({
  useTheme: () => ({
    resolvedTheme: currentTheme,
    setTheme,
  }),
}));

describe("ThemeToggle", () => {
  beforeEach(() => {
    currentTheme = "light";
    setTheme.mockReset();
  });

  it("shows accessible label for current mode", () => {
    render(<ThemeToggle />);
    expect(screen.getByRole("button", { name: /switch to dark mode/i })).toBeInTheDocument();
  });

  it("toggles from light to dark and dark to light", () => {
    const { rerender } = render(<ThemeToggle />);

    fireEvent.click(screen.getByRole("button", { name: /switch to dark mode/i }));
    expect(setTheme).toHaveBeenCalledWith("dark");

    currentTheme = "dark";
    rerender(<ThemeToggle />);

    fireEvent.click(screen.getByRole("button", { name: /switch to light mode/i }));
    expect(setTheme).toHaveBeenCalledWith("light");
  });
});
