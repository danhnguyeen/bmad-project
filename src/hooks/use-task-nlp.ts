import * as chrono from "chrono-node";

/**
 * Parses task text and extracts natural language dates using chrono-node.
 * Returns cleaned text and optional Unix timestamp for extracted date/time.
 */
export function parseTaskText(rawText: string): { text: string; extractedAt?: number } {
  const results = chrono.parse(rawText);
  const first = results[0];
  const extractedAt = first ? Math.floor(first.date().getTime() / 1000) : undefined;
  return { text: rawText.trim(), extractedAt };
}

/**
 * Hook that encapsulates chrono-node parsing for task input.
 * Returns { text, extractedAt? } for use with store.addTask.
 */
export function useTaskNLP() {
  return { parseTask: parseTaskText };
}
