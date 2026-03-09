# Story 1.3: Primary Task Input with Natural Language Date Extraction

Status: review

<!-- Note: Validation is optional. Run validate-create-story for quality check before dev-story. -->

## Story

As a user,
I want to type task text in a primary input and have dates/times extracted naturally,
so that I can write "Buy milk tomorrow" and the system understands the temporal context.

## Acceptance Criteria

1. **Given** the app is loaded
   **When** the page renders
   **Then** the primary input is auto-focused
   **And** pressing Enter submits the task without a separate submit button

2. **Given** I type text containing natural language dates (e.g., "Review PR tomorrow", "Meeting at 3pm")
   **When** I submit the task
   **Then** chrono-node extracts any implied dates/times (stored for future use; display optional for MVP)

## Tasks / Subtasks

- [x] Task 1: Create use-task-nlp hook (AC: #2)
  - [x] Create `src/hooks/use-task-nlp.ts`
  - [x] Encapsulate chrono-node parsing logic
  - [x] Return { text, extractedAt?: number }
- [x] Task 2: Extend store for extracted dates (AC: #2)
  - [x] Add optional `extractedAt?: number` to Task type
  - [x] Extend addTask to accept extractedAt
- [x] Task 3: Add task input component (AC: #1, #2)
  - [x] Add shadcn Input (or create input in components/ui)
  - [x] Wire to store addTask and use-task-nlp
  - [x] Enter submits without separate button
- [x] Task 4: Auto-focus and layout (AC: #1)
  - [x] Auto-focus input on page load
  - [x] Integrate into page.tsx layout
  - [x] Input clears and stays focused after submit

## Dev Notes

### Prerequisites

- **Story 1.1 and 1.2 must be complete.** Project has Next.js, store, physics-configs.

### Previous Story (1.2) Intelligence

- Store: `addTask(text)` in `src/lib/store.ts`. Extend to `addTask(text, extractedAt?)`.
- Task schema: Add optional `extractedAt?: number` (Unix timestamp). Backward compatible.
- Store uses immutable updates. addTask creates new task with `crypto.randomUUID()`.

### Architecture Compliance

**Logic boundary:** All chrono-node logic MUST live in `src/hooks/use-task-nlp.ts`. The input component imports the hook and calls store.addTask with the hook's result.

**chrono-node usage:**
```ts
import * as chrono from "chrono-node";

// parse() returns array of parsed results; parseDate() returns single Date
const results = chrono.parse(text);
const first = results[0];
const extractedAt = first ? Math.floor(first.date().getTime() / 1000) : undefined;
// Return { cleanedText, extractedAt } - cleanedText strips date phrase if desired, or keep full text
```

**UX patterns (from epics):**
- Primary input auto-focused on load
- Enter submits without secondary click
- No loading states (0ms latency)

### Exact File Locations

| File | Purpose |
|------|---------|
| `src/hooks/use-task-nlp.ts` | chrono-node abstraction. Parses text, returns { text, extractedAt? }. |
| `src/components/ui/input.tsx` | Add via `npx shadcn@latest add input` if not present |
| `src/app/page.tsx` | Layout container—place input here or in a wrapper. Uses `"use client"`. |

### Hook Contract

```ts
// use-task-nlp.ts
function useTaskNLP() {
  const parseTask = (rawText: string): { text: string; extractedAt?: number } => {
    const results = chrono.parse(rawText);
    const first = results[0];
    const extractedAt = first ? Math.floor(first.date().getTime() / 1000) : undefined;
    // Keep full text for now; optionally strip date phrase for display
    return { text: rawText.trim(), extractedAt };
  };
  return { parseTask };
}
```

### Store Update

```ts
// In store.ts - extend Task type and addTask
type Task = {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
  extractedAt?: number;  // Unix timestamp, optional
};

addTask: (text: string, extractedAt?: number) => { ... }
```

### Input Behavior

- **Submit:** On Enter key (prevent default on form submit).
- **Clear:** After successful add, clear input and keep focus.
- **Auto-focus:** Use `useRef` + `useEffect` to focus input on mount, or `autoFocus` attribute.
- **Placeholder:** e.g. "Add a task…" or "What needs to be done?"

### Anti-Patterns

- Do NOT put chrono-node logic in the input component—keep it in the hook.
- Do NOT add a separate submit button—Enter only (per UX spec).
- Do NOT add loading spinners—0ms latency, optimistic updates.
- Do NOT create the task list or empty state here—that's Story 1-4.

### References

- [Source: _bmad-output/planning-artifacts/architecture/project-structure-boundaries.md] — use-task-nlp location
- [Source: _bmad-output/planning-artifacts/epics.md] — UX patterns
- [chrono-node npm](https://www.npmjs.com/package/chrono-node)
- [chrono-node parse API](https://github.com/wanasit/chrono)

## Dev Agent Record

### Agent Model Used

Auto (Cursor agent)

### Debug Log References

(No blocking issues)

### Completion Notes List

- Implemented use-task-nlp hook with parseTaskText (exported for tests) and useTaskNLP
- Extended Task type with extractedAt?: number; addTask(text, extractedAt?)
- Added shadcn Input via npx shadcn add input
- Created TaskInput component: form submit on Enter, clears + refocuses after add
- Auto-focus via useEffect + formRef.querySelector; integrated into page.tsx
- Unit tests for parseTaskText and store addTask with extractedAt

### File List

- src/hooks/use-task-nlp.ts (new)
- src/hooks/use-task-nlp.test.ts (new)
- src/lib/store.ts (modified: Task type, addTask, createTask)
- src/lib/store.test.ts (modified: addTask with extractedAt test)
- src/components/ui/input.tsx (new, shadcn)
- src/components/task-input.tsx (new)
- src/app/page.tsx (modified: TaskInput integration)

## Change Log

- 2026-03-08: Story 1.3 implementation complete. use-task-nlp hook, store extension for extractedAt, TaskInput with auto-focus and Enter submit.
