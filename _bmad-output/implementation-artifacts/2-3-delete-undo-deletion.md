# Story 2.3: Delete with Undo Deletion

Status: review

<!-- Note: Validation is optional. Run validate-create-story for quality check before dev-story. -->

## Story

As a user,
I want to delete tasks quickly and undo accidental deletes within a short window,
so that task cleanup is fast without risking permanent mistakes.

## Acceptance Criteria

1. **Given** a task is visible in the list
   **When** I trigger delete
   **Then** the task is removed immediately with physics-based exit animation
   **And** no confirmation modal interrupts the action.

2. **Given** a task was just deleted
   **When** the delete completes
   **Then** a Sonner toast appears with clear message and `Undo` action
   **And** the toast is announced with polite live-region behavior.

3. **Given** the undo window is still active
   **When** I trigger `Undo`
   **Then** the deleted task is restored to its previous list state
   **And** the undo toast is dismissed cleanly.

4. **Given** reduced-motion preference is enabled
   **When** delete/restore transitions run
   **Then** motion degrades safely while keeping delete and undo behavior fully functional.

## Tasks / Subtasks

- [x] Implement delete action pipeline (AC: #1)
  - [x] Add or finalize delete trigger in each task row with clear affordance.
  - [x] Remove task optimistically through `useTaskStore().deleteTask(id)` on action.
  - [x] Ensure task row exit animation uses shared spring config and `AnimatePresence`.
- [x] Implement undo recovery model (AC: #2, #3)
  - [x] Capture deleted task snapshot payload before removal (task data + index/order context as needed).
  - [x] Show Sonner toast with `Undo` CTA and bounded undo timing.
  - [x] Restore snapshot reliably when Undo is pressed within the active window.
- [x] Ensure accessibility and keyboard parity for destructive flow (AC: #2, #3)
  - [x] Keep delete trigger reachable and operable via keyboard.
  - [x] Keep screen-reader-friendly toast messaging and action label clarity.
  - [x] Avoid focus loss after delete or undo (maintain predictable focus movement).
- [x] Add tests for delete and undo reliability (AC: #1, #2, #3, #4)
  - [x] Verify task removal on delete and restoration on undo.
  - [x] Verify no confirmation dialog is introduced.
  - [x] Verify reduced-motion path preserves behavior.

## Dev Notes

### Story Foundation and Business Context

- Fast deletion with undo is the safety-critical destructive pattern in Epic 2.
- UX intent is "speed first, recoverable mistakes" rather than blocking confirmation dialogs.

### Previous Story Intelligence (From 2.1 and 2.2)

- Reuse physics row infrastructure and completion-state integration; avoid creating a separate list rendering path.
- Keep all business transitions centralized in Zustand-backed actions to avoid state drift.
- Preserve tested keyboard and semantic structure from previous stories.

### Technical Requirements

- Prefer a lightweight undo buffer/snapshot model that can restore one or more recent deletions without mutating existing task references.
- Preserve ordering semantics on restoration (restore to prior position when practical and deterministic).
- Keep interactions 0ms from user perspective (no loading states).

### Architecture Compliance

- Use `sonner` for undo toast presentation; do not add alternate toast systems.
- Keep physics values in `src/lib/physics-configs.ts` and animation variants standardized.
- Maintain client-only architecture with persisted local state.

### Library / Framework Requirements

- Required project libraries:
  - `sonner` `^2.0.7`
  - `zustand` `^5.0.11`
  - `framer-motion` `^12.35.1`
- Continue current stack; avoid introducing additional state managers or modal libraries.

### File Structure Requirements

- Primary files in scope:
  - `src/components/task-list.tsx`
  - `src/components/animated/physics-list-item.tsx`
  - `src/lib/store.ts`
  - `src/app/layout.tsx` or app shell where Sonner provider is mounted
  - `src/components/task-list.test.tsx` (and/or dedicated delete-flow tests)

### Testing Requirements

- Add tests for:
  - delete removes row immediately,
  - undo restores deleted row,
  - toast action and polite announcement path,
  - reduced-motion-safe behavior.
- Keep full suite stable and lint-clean.

### Anti-Patterns to Avoid

- Introducing browser `confirm()` for delete flow.
- Deleting without keeping reversible snapshot during undo window.
- Storing undo state in ad hoc module globals that are hard to test/reset.
- Breaking completed-state logic while wiring delete behavior.

### References

- [Source: `_bmad-output/planning-artifacts/epics.md`] - Story 2.2 delete + undo acceptance behavior
- [Source: `_bmad-output/planning-artifacts/prd/functional-requirements.md`] - FR6 and FR7
- [Source: `_bmad-output/planning-artifacts/prd/non-functional-requirements.md`] - accessibility and latency constraints
- [Source: `_bmad-output/planning-artifacts/architecture/core-architectural-decisions.md`] - Sonner usage and local-state architecture
- [Source: `_bmad-output/planning-artifacts/ux-design-specification/component-strategy.md`] - delete/undo interaction intent
- [Source: `_bmad-output/implementation-artifacts/2-2-complete-reverse-status.md`] - prerequisite completion-state behaviors

## Dev Agent Record

### Agent Model Used

Auto (Cursor agent)

### Debug Log References

- `npm test -- src/lib/store.test.ts src/components/task-list.test.tsx src/components/animated/physics-list-item.test.tsx`
- `npm test`
- `npm run lint`

### Completion Notes List

- Implemented reversible delete in Zustand with snapshot metadata (`task`, `index`, `deletedAt`) returned from `deleteTask()` and `restoreTask()` to restore deterministic ordering.
- Wired TaskList delete flow to show Sonner undo toast (`Undo`, 5000ms window), restore snapshots on undo, and maintain predictable focus by moving focus to adjacent delete controls or restored row.
- Mounted app-level Sonner `Toaster` in layout and added stable delete-button selectors for focus targeting.
- Added/updated tests for snapshot restore ordering, toast undo callback behavior, reduced-motion delete behavior, and no-`confirm()` regression.

### File List

- src/lib/store.ts (modified)
- src/lib/store.test.ts (modified)
- src/components/task-list.tsx (modified)
- src/components/task-list.test.tsx (modified)
- src/components/animated/physics-list-item.tsx (modified)
- src/app/layout.tsx (modified)
- _bmad-output/implementation-artifacts/2-3-delete-undo-deletion.md (modified)
- _bmad-output/implementation-artifacts/sprint-status.yaml (modified)

### Change Log

- 2026-03-09: Implemented delete-with-undo lifecycle using Sonner toast actions and Zustand snapshot restore; added coverage for undo behavior, no-confirm flow, and reduced-motion compatibility.

## Story Completion Status

- Story status: `review`
- Completion note: Delete + undo flow implemented with full test/lint validation; story is ready for code review.
