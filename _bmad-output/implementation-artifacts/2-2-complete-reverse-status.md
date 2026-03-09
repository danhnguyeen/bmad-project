# Story 2.2: Complete / Reverse Status

Status: review

<!-- Note: Validation is optional. Run validate-create-story for quality check before dev-story. -->

## Story

As a user,
I want to mark tasks as complete and reverse them back to active,
so that I can accurately track progress and quickly correct mistakes.

## Acceptance Criteria

1. **Given** an active task is visible
   **When** I trigger complete via pointer or keyboard interaction
   **Then** the task `completed` state becomes `true`
   **And** visual treatment reflects completion immediately (0ms state feedback).

2. **Given** a completed task is visible
   **When** I trigger reverse/uncomplete via pointer or keyboard interaction
   **Then** the task `completed` state becomes `false`
   **And** the row transitions back to the active visual state.

3. **Given** completion state changes occur
   **When** the UI updates
   **Then** transitions use Framer Motion variants (`initial`, `animate`, `exit`) and shared spring config
   **And** reduced-motion users receive simplified transitions with full functional parity.

## Tasks / Subtasks

- [x] Wire complete/uncomplete behavior to global state (AC: #1, #2)
  - [x] Use `useTaskStore().toggleTask(id)` as the single state transition path.
  - [x] Ensure updates remain immutable and preserve task ordering.
  - [x] Keep behavior idempotent for rapid repeated input.
- [x] Connect row control interactions for pointer + keyboard parity (AC: #1, #2)
  - [x] Ensure `Space`/`Enter` activate the same transition as click/tap.
  - [x] Keep clear focus-visible states on complete controls.
  - [x] Preserve minimum touch target size (`44x44`) for interactive controls.
- [x] Apply completed-state visual design in task rows (AC: #1, #2, #3)
  - [x] Add clear completed styling (for example line-through + muted tone) without reducing readability below contrast requirements.
  - [x] Ensure animation and state visuals stay synchronized during rapid toggles.
- [x] Add tests for complete and reverse paths (AC: #1, #2, #3)
  - [x] Verify toggle updates `completed` flag true/false.
  - [x] Verify keyboard and pointer paths are equivalent.
  - [x] Verify reduced-motion path does not break toggle behavior.

## Dev Notes

### Story Foundation and Business Context

- This story delivers the core lifecycle interaction users feel most frequently: done/undone.
- Correctness and speed are mandatory because this action is high-frequency and should feel instantaneous.

### Previous Story Intelligence (From 2.1 and Epic 1 baseline)

- Reuse physics row and checkbox primitives from Story 2.1; do not build a second complete-control pattern.
- Existing list rendering and empty-state branching are stable; keep integration incremental.
- Store already exposes `toggleTask`; use the existing API instead of inventing alternate togglers.

### Technical Requirements

- Drive all task state transitions through `src/lib/store.ts`.
- Preserve contiguous array semantics expected by Framer Motion list transitions.
- Keep business-state logic outside pure presentational wrappers where possible.

### Architecture Compliance

- Component boundaries:
  - `src/components/animated/*`: interaction + motion wrappers
  - `src/components/task-list.tsx`: list composition
  - `src/lib/store.ts`: source of truth for task completion state
- Maintain no-backend, local-only operation model.

### Library / Framework Requirements

- Continue with installed stack versions:
  - `zustand` `^5.0.11` with `persist`
  - `framer-motion` `^12.35.1`
  - `react` `19.2.3` / `next` `16.1.6`
- No new state libraries, no replacement of existing motion stack.

### File Structure Requirements

- Primary files in scope:
  - `src/lib/store.ts`
  - `src/components/task-list.tsx`
  - `src/components/animated/animated-checkbox.tsx`
  - `src/components/animated/physics-list-item.tsx`
  - `src/components/task-list.test.tsx`

### Testing Requirements

- Add behavior-first tests around store-driven toggle workflows.
- Ensure both active and completed render states are covered.
- Keep lint and full test suite green after integration.

### Anti-Patterns to Avoid

- Creating duplicate completion state outside Zustand (split-brain state).
- Using direct task mutation (`task.completed = ...`) in render paths.
- Shipping pointer-only interactions without keyboard parity.
- Blending delete/undo toast logic into this story (reserved for Story 2.3).

### References

- [Source: `_bmad-output/planning-artifacts/epics.md`] - Story 2.1 lifecycle acceptance expectations
- [Source: `_bmad-output/planning-artifacts/prd/functional-requirements.md`] - FR4 and FR5
- [Source: `_bmad-output/planning-artifacts/prd/non-functional-requirements.md`] - INP, accessibility, keyboard parity
- [Source: `_bmad-output/planning-artifacts/architecture/implementation-patterns-consistency-rules.md`] - immutability and motion standards
- [Source: `_bmad-output/implementation-artifacts/2-1-physics-list-item.md`] - prerequisite primitives and guardrails

## Dev Agent Record

### Agent Model Used

Auto (Cursor agent)

### Debug Log References

- Added red-phase tests for keyboard parity and minimum touch target sizing.
- Ran targeted tests: `npm test -- src/components/animated/animated-checkbox.test.tsx src/lib/store.test.ts`.
- Updated checkbox keyboard handling and touch target classes.
- Ran full validation: `npm test` and `npm run lint`.

### Completion Notes List

- Completed complete/reverse implementation through existing Zustand `toggleTask` path with immutable updates and preserved ordering semantics.
- Added explicit keyboard parity handling (`Enter`/`Space`) on completion control while retaining pointer behavior.
- Increased completion control to minimum `44x44` touch target and retained focus-visible styles.
- Added coverage for keyboard parity and touch target sizing in checkbox tests, plus ordering guarantees in store tests.
- Verified reduced-motion and full-regression behavior remains green.

### File List

- src/components/animated/animated-checkbox.tsx (modified)
- src/components/animated/animated-checkbox.test.tsx (modified)
- src/lib/store.test.ts (modified)
- _bmad-output/implementation-artifacts/2-2-complete-reverse-status.md (modified)
- _bmad-output/implementation-artifacts/sprint-status.yaml (modified)

## Story Completion Status

- Story status: `review`
- Completion note: Implementation complete; all acceptance criteria validated via tests and lint, and story is ready for review.

## Change Log

- 2026-03-09: Implemented complete/reverse parity hardening with keyboard activation support and 44x44 checkbox target; added store/order and checkbox interaction tests; validated with full test + lint runs.
