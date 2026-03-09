# Story 1.5: Empty State When No Tasks

Status: review

<!-- Note: Validation is optional. Run validate-create-story for quality check before dev-story. -->

## Story

As a user,  
I want a clear, welcoming view when I have no tasks,  
so that I understand what to do next rather than seeing a blank list.

## Acceptance Criteria

1. **Given** the task list has zero items  
   **When** the list view renders  
   **Then** a distinct empty state is displayed instead of an empty list.

2. **Given** the empty state is visible  
   **When** the user views the page  
   **Then** the empty state uses typography and subtle motion to direct attention to the primary input.

3. **Given** one or more tasks exist  
   **When** the list view renders  
   **Then** the empty state is not displayed.

## Tasks / Subtasks

- [x] Validate and align empty-state trigger logic with Story 1.5 scope (AC: 1, 3)
  - [x] Reuse existing `TaskList` and `InteractiveEmptyState` components; do not introduce duplicate components.
  - [x] Keep conditional rendering in `src/app/page.tsx` explicit and easy to verify in tests.
  - [x] Ensure empty state does not render when task data exists.
- [x] Refine empty-state UX presentation without expanding Epic 2 scope (AC: 2)
  - [x] Keep concise instructional typography near the primary input.
  - [x] Keep subtle looping motion and ensure it remains non-distracting.
  - [x] Respect reduced-motion behavior by degrading to minimal/static motion.
- [x] Preserve architecture constraints and avoid regressions (AC: 1-3)
  - [x] Keep all physics values sourced from `src/lib/physics-configs.ts` (no inline custom spring constants).
  - [x] Keep interaction components client-safe (`"use client"` where required).
  - [x] Avoid introducing complete/delete/filter mechanics (those belong to later epics).
- [x] Add or update test coverage for empty-state behavior (AC: 1-3)
  - [x] Verify empty state appears for zero tasks.
  - [x] Verify task list appears and empty state disappears when tasks exist.
  - [x] Verify reduced-motion path behaves safely and does not fail rendering.

## Dev Notes

### Story Foundation and Business Context

- Epic 1 goal is frictionless task entry and clear list communication; Story 1.5 isolates "zero tasks" clarity and guidance.
- FR12 requires a distinct communicative empty state when the active list has zero items.
- This story should improve confidence and onboarding without adding modal onboarding flows.

### Previous Story Intelligence (From 1.4)

- `1-4-interactive-empty-state.md` already introduced `TaskList` and `InteractiveEmptyState` plus page-level conditional rendering.
- Existing implementation uses:
  - `src/components/interactive-empty-state.tsx`
  - `src/components/task-list.tsx`
  - `src/app/page.tsx`
- Critical guardrail: do not rebuild these features from scratch; refine and validate behavior for Story 1.5 acceptance criteria.

### Technical Requirements

- Preserve 0ms perceived feedback pattern from Epic 1 (no loading placeholders/spinners).
- Maintain semantic list markup (`ul`/`li`) for task rows.
- Keep motion subtle, looped, and reduced-motion compatible using Framer Motion `useReducedMotion()`.
- Keep state-driven rendering sourced from Zustand store selectors (`useTaskStore`).

### Architecture Compliance

- Follow component boundaries:
  - `src/app/page.tsx`: composition/layout only.
  - `src/components/*`: presentational behavior.
  - `src/lib/*`: shared logic/config/state utilities.
- Keep immutable state patterns in store logic (no direct mutation).
- Avoid introducing Epic 2+ interactions (complete/delete/undo/filters).

### Library / Framework Requirements

- Use currently installed project stack versions (from `package.json`):
  - `next`: `16.1.6`
  - `react` / `react-dom`: `19.2.3`
  - `framer-motion`: `12.35.1`
  - `zustand`: `5.0.11`
- Web research indicates `framer-motion` package naming is evolving toward `motion`, but this project is already stable on `framer-motion@12.35.1`; do not introduce migration churn in this story.

### File Structure Requirements

- Primary files in scope:
  - `src/app/page.tsx`
  - `src/components/interactive-empty-state.tsx`
  - `src/components/task-list.tsx`
  - `src/components/interactive-empty-state.test.tsx`
  - `src/components/task-list.test.tsx`
- Optional shared config reference:
  - `src/lib/physics-configs.ts`

### Testing Requirements

- Unit/component tests must cover:
  - empty-state visible with zero tasks,
  - list visible with one+ tasks,
  - reduced-motion-safe rendering path.
- Keep tests deterministic and aligned with current `vitest` setup.
- Maintain lint and test passing state after changes.

### Anti-Patterns to Avoid

- Recreating already-existing empty-state/list components.
- Adding Epic 2 behaviors (toggle complete, delete, undo).
- Inline one-off spring config values that diverge from shared motion config.
- Introducing non-semantic task row markup that harms accessibility.

### References

- [Source: `_bmad-output/planning-artifacts/epics.md`] - Story 1.5 definition and acceptance criteria
- [Source: `_bmad-output/planning-artifacts/prd/functional-requirements.md`] - FR12 empty-state requirement
- [Source: `_bmad-output/planning-artifacts/architecture/implementation-patterns-consistency-rules.md`] - motion/state consistency rules
- [Source: `_bmad-output/planning-artifacts/ux-design-specification/ux-consistency-patterns.md`] - empty-state UX behavior
- [Source: `_bmad-output/planning-artifacts/ux-design-specification/component-strategy.md`] - `InteractiveEmptyState` component intent
- [Source: `_bmad-output/planning-artifacts/ux-design-specification/responsive-design-accessibility.md`] - reduced-motion and accessibility requirements
- [Source: `_bmad-output/implementation-artifacts/1-4-interactive-empty-state.md`] - previous story intelligence

## Dev Agent Record

### Agent Model Used

Auto (Cursor agent)

### Debug Log References

- Added focused tests first and confirmed reduced-motion assertion failed before implementation.
- `npm test -- src/components/interactive-empty-state.test.tsx src/app/page.test.tsx` (failed, then passed after fix).
- `npm test` (18/18 tests passing).
- `npm run lint` (passing).

### Implementation Plan

- Keep Story 1.4 component structure and refine only behavior/testability needed for Story 1.5.
- Add page-level rendering tests to verify `TaskList` vs `InteractiveEmptyState` conditions from store task count.
- Add reduced-motion coverage for `InteractiveEmptyState` and minimally expose motion-mode state for deterministic assertion.
- Preserve architecture and motion-config constraints without adding Epic 2 interactions.

### Completion Notes List

- Verified existing Story 1.4 implementation already met core AC behavior for empty-state/list switching.
- Kept conditional rendering explicit in `src/app/page.tsx` via `hasTasks` for readability and testability.
- Added motion indicator testability metadata in `InteractiveEmptyState` to validate reduced-motion path safely.
- Added page-level tests proving empty state renders when zero tasks and task list renders when tasks exist.
- All tests and lint pass after changes (`npm test`, `npm run lint`).

### File List

- src/app/page.tsx (modified)
- src/app/page.test.tsx (added)
- src/components/interactive-empty-state.tsx (modified)
- src/components/interactive-empty-state.test.tsx (modified)
- _bmad-output/implementation-artifacts/1-5-empty-state-when-no-tasks.md (modified)
- _bmad-output/implementation-artifacts/sprint-status.yaml (modified)

## Change Log

- 2026-03-09: Implemented Story 1.5 verification/refinement by adding page-level empty-state conditional tests, adding reduced-motion safety test coverage, and applying minimal UI testability refinements while preserving Story 1.4 architecture boundaries.

## Story Completion Status

- Story status: `review`
- Completion note: Story 1.5 implementation validated and refined; acceptance criteria covered by passing tests and lint.
