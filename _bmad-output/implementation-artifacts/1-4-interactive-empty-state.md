# Story 1.4: Task List Display & Interactive Empty State

Status: review

<!-- Note: Validation is optional. Run validate-create-story for quality check before dev-story. -->

## Story

As a user,
I want to see my tasks in a list immediately after submitting, and a clear, welcoming view when I have no tasks,
so that there is zero perceived delay between adding and seeing my task, and I understand what to do next when the list is empty.

## Acceptance Criteria

1. **Given** I have submitted a task
   **When** the submit completes
   **Then** the task appears in the list instantly (0ms latency, no loading spinner)
   **And** the input clears and remains focused for the next task
   **And** tasks are displayed in a content-centric column layout (max-w-2xl)

2. **Given** the task list has zero items
   **When** the list view renders
   **Then** a distinct empty state is displayed instead of an empty list
   **And** the empty state uses typography and subtle motion to direct attention to the primary input
   **And** the empty state does not display when tasks exist

## Tasks / Subtasks

- [x] Task 1: Task list display (AC: #1)
  - [x] Create list component that maps tasks from store
  - [x] Content-centric column: max-w-2xl, centered
  - [x] Display task text (no complete/delete UI yet—Epic 2)
- [x] Task 2: Integrate list with page layout (AC: #1)
  - [x] Input above list in page.tsx
  - [x] 0ms add reflection (store is source of truth)
- [x] Task 3: Interactive empty state (AC: #2)
  - [x] Create empty state component
  - [x] Typography directing to input
  - [x] Subtle looping motion (Framer Motion)
  - [x] Show only when tasks.length === 0
- [x] Task 4: Layout and visual consistency (AC: #1, #2)
  - [x] Match visual design foundation (Premium Minimalist)
  - [x] Touch targets min 44x44px where interactive

## Dev Notes

### Prerequisites

- **Stories 1.1, 1.2, 1.3 must be complete.** Project has input, store, and add flow.

### Previous Story (1.3) Intelligence

- Input submits via Enter, clears and stays focused.
- Store addTask adds to tasks array. Tasks are contiguous array.
- use-task-nlp parses dates; display optional for MVP.

### Architecture Compliance

**Scope for this story:**
- Simple task list (plain list items, no AnimatePresence/exit physics yet—that's Epic 2)
- Empty state with typography + subtle looping motion
- Content-centric column layout (max-w-2xl)
- Root page.tsx = layout container only; does NOT manage state. Reads from store.

**Out of scope (Epic 2):**
- AnimatedTaskItem, AnimatePresence, physics-based complete/delete
- Checkbox, delete button, swipe
- Sonner undo toast

### Layout Structure

```
page.tsx (max-w-2xl mx-auto)
├── Input (from 1-3)
├── {tasks.length > 0 ? <TaskList tasks={tasks} /> : <InteractiveEmptyState />}
```

### Task List (Simple)

- Map over `tasks` from store.
- Each item: display `task.text`. No checkbox or delete yet.
- Use semantic `<ul>` / `<li>` or list structure.
- Can use `motion.li` with simple variants if desired, but no exit/layoutId required yet.

### Interactive Empty State (UX spec)

From component strategy:
> "A localized, looping subtle motion graphics component (e.g., a cursor gently 'clicking' a ghost task) that sits below the input field when tasks.length === 0."

From epics:
> "Typography and subtle motion to direct attention to the primary input"

**Implementation:**
- Typography: Short line(s) like "Add your first task above" or "Type a task and press Enter"
- Motion: Subtle looping animation—e.g. opacity pulse, soft scale, or gentle "pointing" toward input
- Use Framer Motion: `animate` with `repeat: Infinity` and `repeatType: "reverse"` or similar
- Import spring config from `@/lib/physics-configs` (gentle variant for empty state)
- Use `useReducedMotion()` to degrade to static or minimal motion if user prefers reduced motion

### Visual Design (Premium Minimalist)

- Base: `bg-black` / `bg-white` (theme-aware)
- Typography: Geist or Inter, high contrast
- Empty state: Subtle, not overwhelming. Direct attention to input.
- Layout: max-w-2xl, centered, content-centric column

### Exact File Locations

| File | Purpose |
|------|---------|
| `src/components/` or `src/components/task-list.tsx` | Simple TaskList component |
| `src/components/interactive-empty-state.tsx` | Empty state with typography + motion |
| `src/app/page.tsx` | Layout: input + conditional list/empty state |

### Anti-Patterns

- Do NOT add AnimatedTaskItem, AnimatePresence, or physics exit animations—Epic 2.
- Do NOT add checkbox or delete—Epic 2.
- Do NOT use inline spring values—import from physics-configs.
- Do NOT skip useReducedMotion for empty state animation.

### References

- [Source: _bmad-output/planning-artifacts/ux-design-specification/component-strategy.md] — InteractiveEmptyState spec
- [Source: _bmad-output/planning-artifacts/ux-design-specification/visual-design-foundation.md] — Premium Minimalist
- [Source: _bmad-output/planning-artifacts/architecture/implementation-patterns-consistency-rules.md] — useReducedMotion, physics-configs
- [Source: _bmad-output/planning-artifacts/epics.md] — Stories 1.4, 1.5

## Dev Agent Record

### Agent Model Used

Auto (Cursor agent)

### Debug Log References

- `npm test` (initial RED phase): failed as expected before component implementation
- `npm test` (after implementation): all tests passing (15/15)
- `npm run lint`: passing

### Completion Notes List

- Added `TaskList` component rendering semantic `ul/li` rows from store tasks.
- Updated page layout to content-centric `max-w-2xl` column with input above conditional content.
- Added `InteractiveEmptyState` with instructional typography and subtle looping Framer Motion animation.
- Implemented reduced-motion fallback via `useReducedMotion()` and reused `springConfig.gentle`.
- Added component tests for task list and empty state behaviors.

### File List

- src/app/page.tsx (modified)
- src/components/task-list.tsx (new)
- src/components/interactive-empty-state.tsx (new)
- src/components/task-list.test.tsx (new)
- src/components/interactive-empty-state.test.tsx (new)
- vitest.config.mts (modified)
- vitest.setup.ts (new)
- package.json (modified devDependencies)
- package-lock.json (modified)

## Change Log

- 2026-03-08: Implemented Story 1.4 with task list display, interactive empty state, max-w-2xl layout, and accompanying tests.
