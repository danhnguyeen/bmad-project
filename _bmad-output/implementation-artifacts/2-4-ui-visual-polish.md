# Story 2.4: UI Visual Polish

Status: ready-for-dev

<!-- Note: Validation is optional. Run validate-create-story for quality check before dev-story. -->

## Story

As a user,
I want the task lifecycle interface to feel premium and visually cohesive,
so that completing, undoing, and managing tasks feels delightful instead of plain.

## Acceptance Criteria

1. **Given** I view the app in light or dark mode
   **When** I interact with task lifecycle surfaces
   **Then** the interface follows the Premium Minimalist direction with strong contrast, restrained surfaces, and consistent typography
   **And** lifecycle state highlights use one coherent accent treatment.

2. **Given** interactive controls are visible (input, complete toggle, delete trigger, undo action)
   **When** I use keyboard or pointer
   **Then** each control maintains minimum `44x44` touch target behavior
   **And** `focus-visible` rings are clearly visible and consistent across controls.

3. **Given** reduced-motion is enabled
   **When** polished visual state changes run
   **Then** motion gracefully degrades while preserving full functional and accessibility parity.

4. **Given** existing lifecycle behavior is already implemented
   **When** visual polish changes are applied
   **Then** complete/uncomplete, delete/undo, and persistence behavior continue to pass existing tests with no regressions.

## Tasks / Subtasks

- [ ] Define lifecycle UI polish scope and token mapping (AC: #1, #2)
  - [ ] Audit current classes in `src/app/page.tsx`, `src/components/task-input.tsx`, `src/components/task-list.tsx`, and animated lifecycle components for inconsistent color and spacing usage.
  - [ ] Map UI updates to existing global CSS tokens in `src/app/globals.css` and avoid introducing one-off hardcoded colors.
  - [ ] Select one accent treatment for lifecycle success/focus states and apply it consistently.
- [ ] Polish layout and surface hierarchy without altering core behavior (AC: #1, #4)
  - [ ] Refine container, heading, input, and row surface styling to align with the Premium Minimalist direction.
  - [ ] Ensure light/dark contrast remains WCAG-friendly and visually balanced.
  - [ ] Preserve `max-w-2xl` content-centric column structure.
- [ ] Improve interaction affordances and focus clarity (AC: #2, #4)
  - [ ] Ensure all interactive controls preserve keyboard parity and visible `focus-visible` states.
  - [ ] Validate pointer affordances and hit areas remain at least `44x44`.
  - [ ] Keep destructive feedback pattern intact (no modal confirmations, Sonner undo recovery remains unchanged).
- [ ] Preserve reduced-motion and accessibility guarantees (AC: #3, #4)
  - [ ] Verify reduced-motion branches still use safe fallback transitions.
  - [ ] Confirm live-region feedback and semantic controls remain intact.
  - [ ] Re-run relevant interaction tests and adjust only visual assertions if needed.
- [ ] Add/adjust test coverage for visual contracts that are behaviorally relevant (AC: #2, #4)
  - [ ] Add assertions for focus-ring classes and touch-target sizing on updated controls.
  - [ ] Ensure lifecycle regressions are guarded by existing `task-list` and animated component tests.

## Dev Notes

### Story Foundation and Business Context

- Epic 2 currently satisfies lifecycle mechanics (complete/reverse/delete/undo/persistence) but visual quality remains weaker than the defined UX direction.
- This story raises the perceived quality of core lifecycle interactions without changing business behavior.

### Previous Story Intelligence (From 2.3)

- Keep all lifecycle transitions in Zustand-backed actions and avoid split state.
- Reuse existing Sonner undo flow and accessibility semantics; do not replace delete/undo architecture.
- Maintain predictable focus behavior after delete/undo while polishing visuals.

### Technical Requirements

- Reuse and extend existing design tokens in `src/app/globals.css`; avoid introducing parallel token systems.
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

- [Source: `_bmad-output/planning-artifacts/epics.md`] - Epic 2 and Story 2.4 acceptance context
- [Source: `_bmad-output/planning-artifacts/ux-design-specification/design-direction-decision.md`] - Premium Minimalist direction
- [Source: `_bmad-output/planning-artifacts/ux-design-specification/visual-design-foundation.md`] - color/typography/layout intent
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

### File List

- _bmad-output/planning-artifacts/epics.md (modified)
- _bmad-output/implementation-artifacts/2-4-ui-visual-polish.md (new)
- _bmad-output/implementation-artifacts/sprint-status.yaml (modified)

## Story Completion Status

- Story status: `ready-for-dev`
- Completion note: Ultimate context engine analysis completed - comprehensive developer guide created.
