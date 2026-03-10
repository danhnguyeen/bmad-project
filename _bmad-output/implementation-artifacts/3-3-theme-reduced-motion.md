# Story 3.3: Theme Reduced Motion

Status: review

<!-- Note: Validation is optional. Run validate-create-story for quality check before dev-story. -->

## Story

As a user,
I want to switch themes and have motion respect my OS accessibility settings,
so that the interface stays comfortable, readable, and usable in different environments.

## Acceptance Criteria

1. **Given** the app is displayed
   **When** I toggle theme mode
   **Then** the interface switches between distinct light and dark themes
   **And** the selected theme persists across sessions.

2. **Given** my OS has reduced motion enabled
   **When** UI animations would normally play
   **Then** complex spring/layout motion degrades to simple or instant transitions
   **And** all task actions remain fully functional.

3. **Given** I use keyboard and assistive technologies
   **When** I interact with theme and motion-sensitive controls
   **Then** controls remain accessible with visible focus and semantic labels.

4. **Given** theme and reduced-motion settings are combined
   **When** I perform add/complete/delete/filter interactions
   **Then** visual and interaction behavior remains stable without regressions.

## Tasks / Subtasks

- [x] Implement or finalize theme toggle integration (AC: #1, #3)
  - [x] Ensure `next-themes` provider and toggle control are wired in app layout/shell.
  - [x] Confirm clear light/dark visual distinction and persisted preference.
  - [x] Ensure toggle is keyboard operable and correctly labeled for screen readers.
- [x] Apply reduced-motion guardrails across animated flows (AC: #2, #4)
  - [x] Audit animated components (`PhysicsListItem`, `AnimatedCheckbox`, list transitions) for `useReducedMotion()` handling.
  - [x] Replace complex transitions with fast snaps/fades when reduced motion is requested.
  - [x] Keep action outcomes unchanged (no behavior loss).
- [x] Validate combined-state behavior and regressions (AC: #4)
  - [x] Verify delete/undo, filtering, and completion remain correct in both themes and motion modes.
  - [x] Ensure no contrast regressions on focus rings and key text in dark/light themes.
- [x] Add tests for theme + reduced motion (AC: #1, #2, #3, #4)
  - [x] Add tests for theme preference persistence.
  - [x] Add reduced-motion behavior tests for core interactions.
  - [x] Add accessibility checks for theme control labeling and focus behavior.

## Dev Notes

### Story Foundation and Business Context

- Sprint tracking places theme and reduced-motion as Story 3.3 in Epic 3; this story maps to FR13 and FR14 requirements.
- The goal is personalization plus accessibility without sacrificing the app's core "instant and polished" interaction style.

### Previous Story Intelligence (From 3.2 and Epic 2)

- Keyboard/focus expectations from Story 3.2 must hold for new theme controls.
- Existing motion-heavy flows already exist in task interactions; this story should adapt those flows rather than redesign them.
- Keep undo-delete and filter behaviors functionally identical across theme/motion variants.

### Technical Requirements

- Use `next-themes` as the only theme system.
- Use Framer Motion `useReducedMotion()` to conditionally simplify motion behavior.
- Preserve deterministic state transitions and avoid branching business logic by theme/motion.
- Maintain color contrast and visible focus indicators in both themes.

### Architecture Compliance

- Theme provider and global visual tokens belong in app shell/styles (`src/app/layout.tsx`, `src/app/globals.css`).
- Animated components remain in `src/components/animated/` and consume shared configs from `src/lib/physics-configs.ts`.
- Store remains responsible for business state only; theme/motion preferences should not pollute task state.

### Library / Framework Requirements

- Existing library requirements:
  - `next-themes` `^0.4.6`
  - `framer-motion` `^12.35.1`
  - `next` `16.1.6`, `react` `19.2.3`
- No additional theming or animation framework should be introduced.

### File Structure Requirements

- Primary files in scope:
  - `src/app/layout.tsx`
  - `src/app/globals.css`
  - `src/components/theme-toggle.tsx` (new or existing)
  - `src/components/animated/physics-list-item.tsx`
  - `src/components/animated/animated-checkbox.tsx`
  - `src/components/task-list.tsx`
  - related tests in `src/components/**/*.test.tsx`

### Testing Requirements

- Add tests for:
  - Theme toggle state and persistence.
  - Reduced-motion fallback behavior during add/complete/delete/filter transitions.
  - Accessibility checks for focus visibility and control semantics in both themes.
- Keep test/lint pipelines passing.

### Anti-Patterns to Avoid

- Introducing a second, conflicting theme system.
- Disabling animations entirely for all users instead of honoring OS preference.
- Coupling reduced-motion behavior to task business logic.
- Leaving theme toggle inaccessible to keyboard or screen reader users.

### Latest Technical Information

- `next-themes` current version in this repo supports persisted client-side theme preference.
- `framer-motion` v12 remains suitable for reduced-motion fallbacks through `useReducedMotion()`.
- Keep versions currently installed to avoid unnecessary migration risk.

### Project Context Reference

- Project context file was not found at `**/project-context.md`; planning + architecture + UX shards are authoritative.

### References

- [Source: `_bmad-output/planning-artifacts/prd/functional-requirements.md`] - FR13 and FR14
- [Source: `_bmad-output/planning-artifacts/epics.md`] - theme and reduced-motion story intent (Epic 4 source mapping)
- [Source: `_bmad-output/planning-artifacts/architecture/core-architectural-decisions.md`] - next-themes and framer-motion architecture
- [Source: `_bmad-output/planning-artifacts/architecture/implementation-patterns-consistency-rules.md`] - reduced-motion and animation consistency rules
- [Source: `_bmad-output/planning-artifacts/ux-design-specification/responsive-design-accessibility.md`] - reduced-motion and accessibility strategy
- [Source: `_bmad-output/planning-artifacts/ux-design-specification/component-strategy.md`] - custom component behavior expectations
- [Source: `_bmad-output/implementation-artifacts/3-2-keyboard-accessibility.md`] - prior story guardrails

## Dev Agent Record

### Agent Model Used

Auto (Cursor agent)

### Debug Log References

- `npm test -- src/components/theme-toggle.test.tsx src/components/animated/physics-list-item.test.tsx src/components/animated/animated-checkbox.test.tsx`
- `npm test -- src/components/theme-toggle.test.tsx src/components/animated/physics-list-item.test.tsx src/components/animated/animated-checkbox.test.tsx src/app/page.test.tsx`
- `npm run lint`
- `npm test`

### Completion Notes List

- Wired `next-themes` at the app shell and added an accessible `ThemeToggle` control in the main page header.
- Added dedicated theme toggle tests covering accessible labeling and persisted preference handoff via `setTheme`.
- Applied reduced-motion guardrails on animated checkbox and delete controls with simplified transitions and explicit reduced-motion data attributes.
- Expanded reduced-motion tests to verify fallback behavior while preserving existing task action semantics.
- Full validation passed: ESLint clean and full Vitest suite green (54/54).

### File List

- src/app/layout.tsx
- src/app/page.tsx
- src/app/page.test.tsx
- src/components/theme-provider.tsx (new)
- src/components/theme-toggle.tsx (new)
- src/components/theme-toggle.test.tsx (new)
- src/components/animated/animated-checkbox.tsx
- src/components/animated/animated-checkbox.test.tsx
- src/components/animated/physics-list-item.tsx
- src/components/animated/physics-list-item.test.tsx
- _bmad-output/implementation-artifacts/3-3-theme-reduced-motion.md

## Change Log

- 2026-03-09: Implemented story 3.3 theme toggle + reduced-motion guardrails, added targeted tests, and validated with full lint/test suite.

## Story Completion Status

- Story status: `review`
- Completion note: Theme toggling and reduced-motion behavior are implemented, tested, and ready for code review.
