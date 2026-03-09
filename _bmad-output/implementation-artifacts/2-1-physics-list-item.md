# Story 2.1: Physics List Item

Status: review

<!-- Note: Validation is optional. Run validate-create-story for quality check before dev-story. -->

## Story

As a user,
I want task rows to feel physical and responsive when I interact with them,
so that complete/uncomplete and delete flows feel fast, clear, and satisfying.

## Acceptance Criteria

1. **Given** one or more tasks are rendered in the list
   **When** each row mounts, reorders, or exits
   **Then** the row uses Framer Motion layout animation (`layout` / `AnimatePresence`) with shared spring presets from `src/lib/physics-configs.ts`
   **And** no inline spring constants are used.

2. **Given** a task row is interactive
   **When** users hover, press, or focus controls in that row
   **Then** the row and control interactions use the standard variant names (`initial`, `animate`, `exit`, `hover`, `tap`)
   **And** touch/press affordance is present (`whileTap` scale behavior).

3. **Given** reduced-motion is enabled at OS level
   **When** list item motion would play
   **Then** motion is simplified via `useReducedMotion()` while preserving full functionality.

## Tasks / Subtasks

- [x] Create animated row primitive for task items (AC: #1, #2)
  - [x] Add `src/components/animated/physics-list-item.tsx` as a `motion.li` wrapper with layout animation.
  - [x] Accept row content via props and expose callbacks for complete/delete actions.
  - [x] Keep semantic list structure (`ul`/`li`) and keyboard-focusable controls.
- [x] Create animated complete-control primitive (AC: #2)
  - [x] Add `src/components/animated/animated-checkbox.tsx` wrapping accessible checkbox semantics.
  - [x] Implement `tap` and checked-state visual feedback using shared motion config.
- [x] Integrate animated primitives into current list rendering path (AC: #1, #3)
  - [x] Update `src/components/task-list.tsx` to render physics-enabled rows (without introducing filtering logic).
  - [x] Ensure compatibility with current Zustand task schema and immutable updates.
- [x] Add tests for animated structure and accessibility contracts (AC: #1, #2, #3)
  - [x] Verify list remains semantic and stable with task data changes.
  - [x] Verify reduced-motion path does not throw and falls back safely.
  - [x] Verify control semantics (`role` / `aria-checked`) remain accessible.

## Dev Notes

### Story Foundation and Business Context

- Epic 2 introduces physical lifecycle interactions; this story establishes the animation-safe row primitives used by later lifecycle actions.
- Primary goal is reusable interaction infrastructure, not ad hoc per-row animation logic.

### Previous Story Intelligence (From 1.5)

- Existing list path (`src/app/page.tsx` + `src/components/task-list.tsx`) is stable and tested.
- Empty-state and list rendering already branch correctly based on `tasks.length`.
- Keep modifications focused and incremental to avoid regressions in Epic 1 behaviors.

### Technical Requirements

- Keep global state in `src/lib/store.ts`; keep gesture/hover/press ephemera local to animated components.
- Preserve immutable array updates to keep Framer Motion layout interpolation reliable.
- Do not introduce backend/API dependencies; app remains browser-local.

### Architecture Compliance

- Follow structure boundary: animated physics components in `src/components/animated/`.
- Keep `src/app/page.tsx` as composition/layout shell only.
- Continue using shared motion config from `src/lib/physics-configs.ts`.

### Library / Framework Requirements

- Use project-installed versions from `package.json`:
  - `framer-motion` `^12.35.1`
  - `zustand` `^5.0.11`
  - `react` / `react-dom` `19.2.3`
  - `next` `16.1.6`
- Keep current package choices; no migration to alternate animation libraries in this story.

### File Structure Requirements

- Expected new/updated files:
  - `src/components/animated/physics-list-item.tsx` (new)
  - `src/components/animated/animated-checkbox.tsx` (new)
  - `src/components/task-list.tsx` (update)
  - `src/components/task-list.test.tsx` (update)
  - `src/components/animated/physics-list-item.test.tsx` (new, optional)

### Testing Requirements

- Use Vitest + Testing Library for component behavior checks.
- Validate structure and contracts rather than frame-perfect animation timings.
- Preserve or increase current coverage for list rendering and accessibility behavior.

### Anti-Patterns to Avoid

- Implementing inline transition values instead of `springConfig`.
- Mixing business-state writes into pure presentational wrappers.
- Replacing semantic list markup with non-semantic `div` rows.
- Coupling this story to delete-undo toast orchestration (Story 2.3 scope).

### References

- [Source: `_bmad-output/planning-artifacts/epics.md`] - Epic 2 objectives and lifecycle requirements
- [Source: `_bmad-output/planning-artifacts/architecture/implementation-patterns-consistency-rules.md`] - variant naming, motion config, immutability rules
- [Source: `_bmad-output/planning-artifacts/architecture/project-structure-boundaries.md`] - component boundaries and folder structure
- [Source: `_bmad-output/planning-artifacts/ux-design-specification/component-strategy.md`] - PhysicsListItem and AnimatedCheckbox intent
- [Source: `_bmad-output/implementation-artifacts/1-5-empty-state-when-no-tasks.md`] - current implementation baseline and guardrails

## Dev Agent Record

### Agent Model Used

Auto (Cursor agent)

### Debug Log References

- Added failing tests first for row/control semantics and reduced-motion rendering.
- Implemented animated primitives and wired callbacks through `TaskList`.
- Validation run: `npm test` (all tests passing), `npm run lint` (passing).

### Implementation Plan

- Build reusable `AnimatedCheckbox` and `PhysicsListItem` under `src/components/animated/`.
- Keep semantics and callbacks explicit (`role="checkbox"`, delete button, `ul/li` structure).
- Integrate with `TaskList` using `AnimatePresence` + `layout` and shared `springConfig`.
- Cover accessibility and reduced-motion behavior with Vitest + Testing Library.

### Completion Notes List

- Story context prepared with architecture and UX guardrails for physics list item primitives.
- Scope isolates reusable row/control animation infrastructure for subsequent lifecycle stories.
- Implemented `PhysicsListItem` and `AnimatedCheckbox` with standard variants (`initial`, `animate`, `exit`, `hover`, `tap`).
- Integrated animated rows into `TaskList` with `AnimatePresence`, shared spring presets, and Zustand toggle/delete callbacks.
- Added/updated tests validating list semantics, checkbox accessibility, callback wiring, and reduced-motion stability.

### File List

- src/components/animated/animated-checkbox.tsx (new)
- src/components/animated/animated-checkbox.test.tsx (new)
- src/components/animated/physics-list-item.tsx (new)
- src/components/animated/physics-list-item.test.tsx (new)
- src/components/task-list.tsx (modified)
- src/components/task-list.test.tsx (modified)
- _bmad-output/implementation-artifacts/2-1-physics-list-item.md (modified)

## Change Log

- 2026-03-09: Implemented Epic 2 physics list item primitives and integration with accessibility/reduced-motion test coverage.

## Story Completion Status

- Story status: `review`
- Completion note: Story implementation complete; all tasks checked and validations passed (`npm test`, `npm run lint`).
