# Story 3.2: Keyboard Accessibility

Status: ready-for-dev

<!-- Note: Validation is optional. Run validate-create-story for quality check before dev-story. -->

## Story

As a keyboard user,
I want to operate the entire app without a mouse,
so that I can add, complete, delete, and filter tasks using only the keyboard.

## Acceptance Criteria

1. **Given** I am navigating the app with keyboard only
   **When** I Tab through interactive elements
   **Then** all core controls (input, task actions, filter controls, theme toggle) receive focus in a logical order.

2. **Given** a control is keyboard-focused
   **When** I activate it with expected keys (Enter/Space; Delete/Backspace where applicable)
   **Then** the same behavior occurs as pointer interaction
   **And** focus remains predictable after dynamic updates (toggle/delete/undo/filter).

3. **Given** I rely on visible focus cues
   **When** elements receive keyboard focus
   **Then** focus styling uses `:focus-visible` and remains highly visible in light and dark themes.

4. **Given** dynamic task state changes occur
   **When** tasks are added/completed/deleted/restored
   **Then** state changes are announced through accessible live-region behavior.

## Tasks / Subtasks

- [ ] Audit and enforce keyboard focus order (AC: #1, #3)
  - [ ] Confirm logical tab sequence across input, filters, list controls, theme toggle.
  - [ ] Resolve any unreachable or hidden-focus controls.
  - [ ] Standardize focus-visible class usage for all custom controls.
- [ ] Ensure keyboard activation parity for all actions (AC: #2)
  - [ ] Verify Enter/Space behaviors on custom interactive components.
  - [ ] Verify delete/remove keyboard pathways remain consistent and conflict-free.
  - [ ] Ensure no keyboard trap exists in list or toast interactions.
- [ ] Strengthen focus continuity after state changes (AC: #2)
  - [ ] Preserve or restore focus appropriately after delete and undo.
  - [ ] Keep filter switching from causing focus loss or page jumps.
- [ ] Validate announcement pathways (AC: #4)
  - [ ] Confirm Sonner and other dynamic changes are announced politely and clearly.
  - [ ] Add explicit live-region helper only if existing behavior is insufficient.
- [ ] Add robust keyboard-first tests (AC: #1, #2, #3, #4)
  - [ ] Add RTL tests for tab order and key-triggered actions.
  - [ ] Add regression tests for focus continuity across delete/undo and filtering.
  - [ ] Add accessibility assertions for focus-visible and ARIA roles/states.

## Dev Notes

### Story Foundation and Business Context

- This story operationalizes FR15 and the keyboard parity NFRs across existing and newly added controls.
- Keyboard parity is a quality gate for the app's "polished but accessible" product promise.

### Previous Story Intelligence (From 3.1 and Epic 2)

- Epic 2 introduced delete/undo and focus fallback logic in `TaskList`; extend and harden this pattern instead of replacing it.
- Story 3.1 introduces filter controls that must be fully keyboard operable and participate in logical tab flow.
- Existing custom animated controls must preserve semantic roles (`button` / `checkbox` / ARIA state) as behavior expands.

### Technical Requirements

- Keep keyboard behavior equivalent to pointer behavior for every primary flow.
- Avoid global keydown handlers that steal focus or conflict with native control semantics.
- Keep focus restoration deterministic after DOM changes caused by animation and list updates.
- Maintain WCAG 2.1 AA expectations and Lighthouse accessibility baseline.

### Architecture Compliance

- Keep behavior in component boundaries (`src/components/*`) while business state remains in Zustand.
- Reuse existing animation and interaction components; do not fork separate "keyboard-only" UI branches.
- Preserve app shell composition in `src/app/page.tsx`.

### Library / Framework Requirements

- Keep current libraries and versions:
  - `react` `19.2.3`, `next` `16.1.6`
  - `framer-motion` `^12.35.1`
  - `sonner` `^2.0.7`
- Prefer Testing Library keyboard event utilities already used in the test stack.

### File Structure Requirements

- Primary files in scope:
  - `src/components/task-list.tsx`
  - `src/components/animated/physics-list-item.tsx`
  - `src/components/animated/animated-checkbox.tsx`
  - `src/components/task-filters.tsx` (if introduced in Story 3.1)
  - `src/app/page.tsx`
  - `src/components/task-list.test.tsx` and related accessibility tests

### Testing Requirements

- Add tests for:
  - Keyboard-only completion, deletion, undo, and filter interaction.
  - Focus ring visibility hooks (`focus-visible`) on primary controls.
  - Focus continuity after list item deletion/restoration.
  - Live region / announcement expectations for dynamic actions.

### Anti-Patterns to Avoid

- Using non-semantic clickable `div` elements without proper keyboard support.
- Hiding focus indicators for aesthetic reasons.
- Implementing keyboard shortcuts that bypass native expected interactions.
- Regressing existing pointer flows while adding keyboard support.

### Latest Technical Information

- React 19 and Next.js App Router patterns in this repo support modern accessible control handling without legacy APIs.
- `sonner` current major line supports React 19 and should remain the single toast system.
- Keep dependency versions pinned as currently installed for consistency and predictable behavior.

### Project Context Reference

- Project context file was not found at `**/project-context.md`; planning + architecture + UX artifacts are authoritative.

### References

- [Source: `_bmad-output/implementation-artifacts/3-1-filter-active-completed.md`] - prior story context in this sprint sequence
- [Source: `_bmad-output/planning-artifacts/prd/functional-requirements.md`] - FR15
- [Source: `_bmad-output/planning-artifacts/prd/non-functional-requirements.md`] - keyboard parity + accessibility NFRs
- [Source: `_bmad-output/planning-artifacts/ux-design-specification/responsive-design-accessibility.md`] - WCAG and focus-visible expectations
- [Source: `_bmad-output/planning-artifacts/ux-design-specification/component-strategy.md`] - semantic interactive component strategy
- [Source: `_bmad-output/planning-artifacts/architecture/implementation-patterns-consistency-rules.md`] - client-heavy and accessibility enforcement rules
- [Source: `_bmad-output/implementation-artifacts/2-3-delete-undo-deletion.md`] - current focus/undo interaction baseline

## Dev Agent Record

### Agent Model Used

Auto (Cursor agent)

### Debug Log References

- Story context creation only (no implementation run in this step).

### Completion Notes List

- Story context prepared with keyboard parity and accessibility guardrails, including deterministic focus and announcement requirements.

### File List

- _bmad-output/implementation-artifacts/3-2-keyboard-accessibility.md (new)

## Story Completion Status

- Story status: `ready-for-dev`
- Completion note: Ultimate context engine analysis completed - comprehensive developer guide created.
