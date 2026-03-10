# Story 3.1: Filter Active Completed

Status: review

<!-- Note: Validation is optional. Run validate-create-story for quality check before dev-story. -->

## Story

As a user,
I want to filter the visible list by task status,
so that I can focus on active work or review completed items.

## Acceptance Criteria

1. **Given** I have both active and completed tasks
   **When** I select the `Active` filter
   **Then** only active tasks are displayed.

2. **Given** I have both active and completed tasks
   **When** I select the `Completed` filter
   **Then** only completed tasks are displayed.

3. **Given** I have any tasks in the list
   **When** I select the `All` filter (or clear filters)
   **Then** both active and completed tasks are displayed
   **And** the currently selected filter is visually indicated.

4. **Given** I switch between filters
   **When** the visible set changes
   **Then** the update is immediate (no loading state, no page reload)
   **And** list transitions continue using `AnimatePresence` and shared motion conventions.

## Tasks / Subtasks

- [x] Add filter state model and selector (AC: #1, #2, #3)
  - [x] Extend `src/lib/store.ts` with a typed filter state (`all | active | completed`) and update action.
  - [x] Add a memo-safe selector for visible tasks based on `tasks` and `filter`.
- [x] Implement filter controls UI (AC: #1, #2, #3)
  - [x] Add filter controls in `src/app/page.tsx` or a dedicated `src/components/task-filters.tsx`.
  - [x] Ensure selected filter has clear visual state (active style + accessible state attribute).
  - [x] Keep controls keyboard operable and focus-visible.
- [x] Integrate filtered data with task list rendering (AC: #1, #2, #4)
  - [x] Pass filtered tasks into `TaskList` without changing delete/toggle behavior.
  - [x] Ensure empty-state behavior is correct for "no tasks at all" vs "no tasks for selected filter".
- [x] Add tests for filter behavior and regressions (AC: #1, #2, #3, #4)
  - [x] Verify each filter shows the correct task subset.
  - [x] Verify selected-filter visual/accessibility state.
  - [x] Verify no reload and no loading indicators introduced.

## Dev Notes

### Story Foundation and Business Context

- This story delivers FR9, FR10, and FR11 and is the first story in the current "Organization & Preferences" sprint sequence.
- Filtering must preserve the existing instant-feedback feel and physical list behavior established in Epic 2.

### Previous Story Intelligence (From Epic 2)

- `TaskList` already supports animated add/remove/toggle and undo-delete flow; do not duplicate list rendering paths.
- Current state architecture is Zustand + `persist`; keep business state global and keep transient UI details local.
- Existing tests cover critical list semantics and delete/undo behavior; filtering should extend this baseline, not replace it.

### Technical Requirements

- Keep task schema unchanged: `{ id, text, completed, createdAt, extractedAt? }`.
- Keep immutable updates for all state transitions to preserve Framer Motion layout interpolation.
- Filter logic should be deterministic and side-effect free (derive visible tasks from current state).
- Maintain 0ms perceived latency and avoid introducing asynchronous loading states.

### Architecture Compliance

- Continue using Next.js App Router client components for interactive logic.
- Keep state logic in `src/lib/store.ts`; avoid scattering filter business logic into multiple components.
- Keep animations in existing boundaries (`src/components/animated/` + `src/lib/physics-configs.ts`).
- Maintain semantic HTML and ARIA-compatible patterns from current list implementation.

### Library / Framework Requirements

- Keep existing installed stack and versions in `package.json`:
  - `next` `16.1.6`, `react` / `react-dom` `19.2.3`
  - `zustand` `^5.0.11`
  - `framer-motion` `^12.35.1`
- No new state or animation libraries for this story.

### File Structure Requirements

- Primary expected files:
  - `src/lib/store.ts` (update with filter state/actions/selectors)
  - `src/app/page.tsx` (wire filter controls and filtered list state)
  - `src/components/task-list.tsx` (minor integration only if needed)
  - `src/components/task-list.test.tsx` (update)
  - `src/components/task-filters.tsx` and test (new, recommended)

### Testing Requirements

- Add/adjust Vitest + Testing Library coverage for:
  - Active-only / completed-only / all filtering.
  - Filter selection indication and keyboard operation.
  - Regression safety for delete/undo and task toggling while filtered.
- Keep suite and lint passing.

### Anti-Patterns to Avoid

- Mutating `tasks` in place to "simulate" filtering.
- Creating separate duplicated lists for each filter tab.
- Breaking undo-delete flow when filtered view is active.
- Treating an empty filtered subset as global empty state tutorial.

### Latest Technical Information

- `next` and `react` versions in this repo are already modern and compatible with client-heavy App Router patterns.
- `framer-motion` v12 line remains current for `AnimatePresence` + layout animation usage.
- `zustand` v5 persist middleware supports browser-only storage patterns used in this app.
- No dependency upgrade is required for this story; use installed versions for consistency and regression safety.

### Project Context Reference

- Project context file was not found at `**/project-context.md`; use planning and architecture shards as source of truth.

### References

- [Source: `_bmad-output/planning-artifacts/epics.md`] - Epic 3 goals and Story 3.1 acceptance criteria
- [Source: `_bmad-output/planning-artifacts/prd/functional-requirements.md`] - FR9, FR10, FR11
- [Source: `_bmad-output/planning-artifacts/prd/non-functional-requirements.md`] - latency/accessibility constraints
- [Source: `_bmad-output/planning-artifacts/architecture/implementation-patterns-consistency-rules.md`] - immutability + motion conventions
- [Source: `_bmad-output/planning-artifacts/architecture/project-structure-boundaries.md`] - list interaction and store boundaries
- [Source: `_bmad-output/implementation-artifacts/2-3-delete-undo-deletion.md`] - current baseline for list lifecycle behavior

## Dev Agent Record

### Agent Model Used

Auto (Cursor agent)

### Debug Log References

- `npm test`
- `npm run lint`

### Completion Notes List

- Added typed global filter state (`all | active | completed`) with store action and pure + memo-safe visible task selectors in `src/lib/store.ts`.
- Added accessible `TaskFilters` segmented control with active visual state, `aria-pressed`, and keyboard-operable button interactions.
- Wired page rendering to global filter state, passed filtered tasks into `TaskList`, and added filtered-empty messaging separate from the global empty tutorial state.
- Added and updated tests to cover selector behavior, filter control accessibility, and page-level filtering integration while preserving instant, synchronous rendering behavior.

### File List

- `src/lib/store.ts`
- `src/lib/store.test.ts`
- `src/components/task-filters.tsx`
- `src/components/task-filters.test.tsx`
- `src/app/page.tsx`
- `src/app/page.test.tsx`
- `_bmad-output/implementation-artifacts/sprint-status.yaml`
- `_bmad-output/implementation-artifacts/3-1-filter-active-completed.md`

## Change Log

- 2026-03-09: Implemented Story 3.1 active/completed/all filtering with Zustand filter state, accessible filter controls, filtered list integration, and expanded regression tests.

## Story Completion Status

- Story status: `review`
- Completion note: Story implementation complete, validations green, and artifact tracking updated for review.
