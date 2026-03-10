# Story 2.4: UI Visual Polish

Status: review

<!-- Note: Validation is optional. Run validate-create-story for quality check before dev-story. -->

## Story

As a user,
I want the task lifecycle interface to match the design of the todo.html reference,
so that the app looks clean, familiar, and visually cohesive.

## Design Reference

**Source:** `/Users/danhnguyen/Downloads/todo.html` — canonical visual style for this story.

**Key visual specs from reference:**

| Element | Reference styling |
|---------|-------------------|
| Page background | Light gray (`gray-100`) |
| Card container | White, `shadow-md`, `rounded-lg`, generous padding (`p-6`) |
| Content width | Centered column, `md:w-1/2` |
| Heading | Center-aligned, `text-3xl font-semibold`, bottom margin |
| Input | Full width, `px-4 py-2`, `rounded-lg`, `border-gray-300`, focus ring `border-blue-500` |
| Primary accent | Blue (`blue-500` / `blue-700` hover) for interactive emphasis |
| Destructive | Red (`red-500` / `red-700` hover) for delete |
| List rows | `border-b border-gray-200`, `flex justify-between`, `py-4` |
| Completed state | `line-through` on task text |
| Row layout | Checkbox + label left; action buttons (delete, etc.) right |

**Implementation notes:**
- Preserve existing product behavior: Enter submits (no visible Add button), Undo toast instead of Edit, physics animations.
- Apply the reference visual language (card, shadows, borders, colors, typography) to the current component structure.
- Provide dark-mode equivalents for the reference (light-only): dark gray background, elevated card, appropriate contrast.

## Acceptance Criteria

1. **Given** I view the app in light mode
   **When** I see the main layout
   **Then** the design matches the todo.html reference: gray page background, white card with shadow and rounded corners, centered column layout, blue accent for focus/success, red for delete.

2. **Given** I view the app in dark mode
   **When** I see the main layout
   **Then** equivalent dark surfaces and contrast are used (dark background, elevated card, blue/red accents adjusted for dark theme).

3. **Given** interactive controls are visible (input, complete toggle, delete trigger, undo action)
   **When** I use keyboard or pointer
   **Then** each control maintains minimum `44x44` touch target behavior
   **And** `focus-visible` rings use the blue accent and remain clearly visible.

4. **Given** reduced-motion is enabled
   **When** polished visual state changes run
   **Then** motion gracefully degrades while preserving full functional and accessibility parity.

5. **Given** existing lifecycle behavior is already implemented
   **When** visual polish changes are applied
   **Then** complete/uncomplete, delete/undo, and persistence behavior continue to pass existing tests with no regressions.

## Tasks / Subtasks

- [x] Apply todo.html layout and surface styling (AC: #1, #2)
  - [x] Page: `bg-gray-100` (light) / dark equivalent; centered container with `md:w-1/2` (or `max-w-2xl` if preferred for consistency).
  - [x] Card: white card with `shadow-md rounded-lg p-6` wrapping input + list; dark: elevated dark surface.
  - [x] Heading: center-aligned `text-3xl font-semibold`, bottom margin.
- [x] Apply todo.html component styling (AC: #1, #2)
  - [x] Input: `rounded-lg`, `border-gray-300`, focus `border-blue-500`; equivalent dark borders.
  - [x] List rows: `border-b border-gray-200`, `py-4`, flex layout (checkbox + text left, delete right).
  - [x] Primary accent: blue (`blue-500` / `blue-700`) for focus/success; red (`red-500` / `red-700`) for delete.
  - [x] Completed: `line-through` on task text with muted color.
- [x] Improve interaction affordances and focus clarity (AC: #3, #5)
  - [x] Ensure all interactive controls preserve keyboard parity and visible `focus-visible` rings (blue accent).
  - [x] Validate pointer affordances and hit areas remain at least `44x44`.
  - [x] Keep destructive feedback pattern intact (no modal confirmations, Sonner undo recovery unchanged).
- [x] Preserve reduced-motion and accessibility guarantees (AC: #4, #5)
  - [x] Verify reduced-motion branches still use safe fallback transitions.
  - [x] Confirm live-region feedback and semantic controls remain intact.
  - [x] Re-run relevant interaction tests and adjust only visual assertions if needed.
- [x] Add/adjust test coverage for visual contracts that are behaviorally relevant (AC: #3, #5)
  - [x] Add assertions for focus-ring classes and touch-target sizing on updated controls.
  - [x] Ensure lifecycle regressions are guarded by existing `task-list` and animated component tests.

## Dev Notes

### Story Foundation and Business Context

- Epic 2 currently satisfies lifecycle mechanics (complete/reverse/delete/undo/persistence) but visual quality differs from the chosen reference.
- This story applies the visual design from `todo.html` (gray background, white card with shadow, blue/red accents, bordered rows) to the existing component structure.
- **Behavior unchanged:** Enter submits (no Add button), Sonner undo toast (no Edit button), physics animations, keyboard parity.

### Previous Story Intelligence (From 2.3)

- Keep all lifecycle transitions in Zustand-backed actions and avoid split state.
- Reuse existing Sonner undo flow and accessibility semantics; do not replace delete/undo architecture.
- Maintain predictable focus behavior after delete/undo while polishing visuals.

### Technical Requirements

- Map todo.html visual specs to Tailwind classes and/or CSS variables in `src/app/globals.css`; prefer tokens over one-off values.
- Keep Framer Motion variant conventions (`initial`, `animate`, `exit`, `hover`, `tap`) and shared spring configs in `src/lib/physics-configs.ts`.
- Preserve immediate feedback characteristics (0ms state updates, no loading spinners).

### Architecture Compliance

- Respect project structure boundaries:
  - `src/app/page.tsx`: layout composition and top-level shell styles only.
  - `src/components/animated/*`: lifecycle motion wrappers and interactive visual states.
  - `src/components/task-list.tsx` and `src/components/task-input.tsx`: composition and control styling.
  - `src/lib/store.ts`: no visual-polish logic should alter business state behavior.
- Do not move lifecycle logic into presentation-only files.

### Library / Framework Requirements

- Continue with existing stack and versions already in project context:
  - `next` `16.1.6`
  - `react` `19.2.3`
  - `framer-motion` `^12.35.1`
  - `zustand` `^5.0.11`
  - `sonner` `^2.0.7`
- Keep `framer-motion` package usage consistent with current codebase for this story scope.

### File Structure Requirements

- Primary files in scope:
  - `src/app/page.tsx`
  - `src/app/globals.css`
  - `src/components/task-input.tsx`
  - `src/components/task-list.tsx`
  - `src/components/animated/animated-checkbox.tsx`
  - `src/components/animated/physics-list-item.tsx`
  - `src/components/task-list.test.tsx` (and related animated component tests if affected)

### Testing Requirements

- Validate no behavioral regressions for:
  - complete/uncomplete transitions,
  - delete with undo flow,
  - persistence assumptions,
  - reduced-motion fallbacks.
- Keep lint and test suite passing after visual updates.
- Include at least one verification for focus visibility and control sizing where class-based contracts are used.

### Anti-Patterns to Avoid

- Introducing new component libraries for cosmetic changes.
- Hardcoding random hex colors into component files when tokens already exist.
- Reworking lifecycle state flow or store APIs under a visual-polish story.
- Reducing contrast or hiding focus indicators in pursuit of aesthetic cleanup.

### References

- [Design Reference: `/Users/danhnguyen/Downloads/todo.html`] - canonical visual style for this story (layout, colors, shadows, borders, typography)
- [Source: `_bmad-output/planning-artifacts/epics.md`] - Epic 2 and Story 2.4 acceptance context
- [Source: `_bmad-output/planning-artifacts/ux-design-specification/ux-consistency-patterns.md`] - physical affordance and destructive feedback patterns
- [Source: `_bmad-output/planning-artifacts/ux-design-specification/responsive-design-accessibility.md`] - touch target, reduced motion, focus-visible requirements
- [Source: `_bmad-output/planning-artifacts/architecture/implementation-patterns-consistency-rules.md`] - animation and state consistency rules
- [Source: `_bmad-output/planning-artifacts/architecture/project-structure-boundaries.md`] - file boundaries
- [Source: `_bmad-output/implementation-artifacts/2-3-delete-undo-deletion.md`] - latest lifecycle implementation learnings

## Dev Agent Record

### Agent Model Used

Auto (Cursor agent)

### Debug Log References

- Story creation workflow context synthesis

### Completion Notes List

- Created Story 2.4 as a ready-for-dev context artifact to improve Epic 2 UI quality while preserving lifecycle behavior.
- Included architecture, UX, and prior-story guardrails to reduce implementation drift.
- Implemented todo.html visual polish: gray-100/dark background, white card with shadow-md/rounded-lg/p-6, centered heading "To Do List", blue focus accent, red delete button, bordered list rows with py-4. Preserved Enter submit, Sonner undo, physics animations, reduced-motion fallbacks.

### Change Log

- 2026-03-10: Applied todo.html visual polish. Page layout: gray-100/dark background, white card (shadow-md, rounded-lg, p-6), centered heading "To Do List". Component styling: blue focus rings, red delete, bordered list rows, 44x44 touch targets. Updated tests for focus-ring and layout assertions.

### File List

- _bmad-output/planning-artifacts/epics.md (modified)
- _bmad-output/implementation-artifacts/2-4-ui-visual-polish.md (new)
- _bmad-output/implementation-artifacts/sprint-status.yaml (modified)
- src/app/page.tsx (modified)
- src/app/globals.css (unchanged; tokens sufficient)
- src/components/task-input.tsx (modified)
- src/components/task-list.tsx (modified)
- src/components/task-filters.tsx (modified)
- src/components/theme-toggle.tsx (modified)
- src/components/interactive-empty-state.tsx (modified)
- src/components/animated/physics-list-item.tsx (modified)
- src/components/animated/animated-checkbox.tsx (modified)
- src/app/page.test.tsx (modified)
- src/components/task-filters.test.tsx (modified)
- src/components/animated/animated-checkbox.test.tsx (modified)
- src/components/animated/physics-list-item.test.tsx (modified)

## Story Completion Status

- Story status: `review`
- Completion note: All tasks completed. Visual polish applied per todo.html reference; all tests pass; reduced-motion and accessibility preserved.
