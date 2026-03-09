import { describe, it, expect } from "vitest";
import { parseTaskText } from "./use-task-nlp";

describe("parseTaskText (use-task-nlp)", () => {
  it("returns trimmed text and no extractedAt when no date in text", () => {
    const result = parseTaskText("Buy groceries");
    expect(result).toEqual({ text: "Buy groceries", extractedAt: undefined });
  });

  it("extracts date from 'tomorrow' and returns Unix timestamp", () => {
    const result = parseTaskText("Review PR tomorrow");
    expect(result.text).toBe("Review PR tomorrow");
    expect(result.extractedAt).toBeDefined();
    expect(typeof result.extractedAt).toBe("number");
    // Unix timestamp should be reasonable (between 2020 and 2030)
    expect(result.extractedAt!).toBeGreaterThan(1577836800); // 2020
    expect(result.extractedAt!).toBeLessThan(1893456000); // 2030
  });

  it("extracts time from 'at 3pm'", () => {
    const result = parseTaskText("Meeting at 3pm");
    expect(result.text).toBe("Meeting at 3pm");
    expect(result.extractedAt).toBeDefined();
    expect(typeof result.extractedAt).toBe("number");
  });

  it("trims whitespace from plain text", () => {
    const result = parseTaskText("  Buy milk  ");
    expect(result).toEqual({ text: "Buy milk", extractedAt: undefined });
  });
});
