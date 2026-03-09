# Story 1.2: Configure Zustand Store with Task Schema and Persistence

Status: review

<!-- Note: Validation is optional. Run validate-create-story for quality check before dev-story. -->

## Story

As a user,
I want my tasks to be stored and retrieved,
so that the app can display and persist my task data across sessions.

## Acceptance Criteria

1. **Given** the project is initialized
   **When** the Zustand store is configured
   **Then** tasks are stored as an array of objects with schema: `{ id: string, text: string, completed: boolean, createdAt: number }`
   **And** the persist middleware is configured for localStorage
   **And** state updates return new array references (immutability)
   **And** `lib/physics-configs.ts` exists with exported spring configurations

## Tasks / Subtasks

- [x] Task 1: Install Zustand (AC: #1)
  - [x] Run `npm install zustand`
  - [x] Verify package.json
- [x] Task 2: Create physics-configs.ts (AC: #1)
  - [x] Create `src/lib/physics-configs.ts`
  - [x] Export spring configurations (bouncy, gentle, etc.)
- [x] Task 3: Create Zustand store with persist (AC: #1)
  - [x] Create `src/lib/store.ts`
  - [x] Define Task type and schema
  - [x] Configure persist middleware for localStorage
  - [x] Implement add/update/delete with immutable array updates
- [x] Task 4: Handle Next.js hydration (AC: #1)
  - [x] Use skipHydration if needed to avoid SSR mismatch

## Dev Notes

### Prerequisite

- **Story 1.1 must be complete.** The project must have Next.js, TypeScript, Tailwind, and `src/` directory. If not, run dev-story for 1-1 first.

### Previous Story (1.1) Intelligence

- Story 1.1 creates: `src/app/`, `src/components/`, `tailwind.config.ts`, `components.json`, `next.config.ts`
- Story 1.1 explicitly defers `lib/physics-configs.ts` and `store.ts` to this story
- Project uses `@/*` import alias (src/)
- No `src/lib/` folder yet—create it with `physics-configs.ts` and `store.ts`

### Architecture Compliance

**Task Schema (non-negotiable):**
```ts
type Task = {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;  // Unix timestamp (Date.now())
};
```

**State shape:** Tasks MUST be a contiguous array, NOT a normalized object (e.g. `Record<id, Task>`). `AnimatePresence` and layout animations depend on array order for correct DOM reconciliation.

**Immutability:** Every mutation MUST return a new array. Never mutate in place:
```ts
// ✅ CORRECT
set({ tasks: [...state.tasks, newTask] });
set({ tasks: state.tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t) });

// ❌ WRONG - breaks AnimatePresence
state.tasks[index].completed = true;
```

### Exact File Locations

| File | Purpose |
|------|---------|
| `src/lib/physics-configs.ts` | Exported spring configs (bouncy, gentle). Used by ALL animated components. |
| `src/lib/store.ts` | Zustand store + persist middleware. Task CRUD + selectors. |

### physics-configs.ts Structure

```ts
// Export named configs—do NOT use inline spring values elsewhere
export const springConfig = {
  bouncy: { type: "spring" as const, stiffness: 400, damping: 25 },
  gentle: { type: "spring" as const, stiffness: 200, damping: 30 },
  // Add others as needed for exit, tap, hover
};
```

All Framer Motion `transition` props MUST import from this file. No inline `stiffness: 400` anywhere.

### Store Structure (src/lib/store.ts)

- **Persist:** Use `persist` from `zustand/middleware` with `name: "task-store"` (or similar), `storage: createJSONStorage(() => localStorage)` (default)
- **Next.js hydration:** If using App Router with SSR, set `skipHydration: true` and call `store.persist.rehydrate()` in a client component's `useLayoutEffect` to avoid hydration mismatch. Since this app is client-heavy (`"use client"` on pages), test both approaches.
- **Actions:** `addTask(text)`, `toggleTask(id)`, `deleteTask(id)`, `updateTask(id, partial)` — all must use immutable updates
- **ID generation:** Use `crypto.randomUUID()` or `nanoid` for task ids. Prefer `crypto.randomUUID()` (built-in, no extra dep)
- **Initial state:** `tasks: []`

### Library Versions

| Package | Version | Notes |
|---------|---------|-------|
| zustand | v5.x | Built-in persist middleware. v5 may require `skipHydration: true` for Next.js |

### Anti-Patterns

- Do NOT use `Record<string, Task>` or normalized state—AnimatePresence needs arrays
- Do NOT mutate `state.tasks[index]` directly
- Do NOT put spring values inline in components—always use `@/lib/physics-configs`
- Do NOT create `utils.ts` or `use-task-nlp.ts` in this story—those are later stories

### References

- [Source: _bmad-output/planning-artifacts/architecture/implementation-patterns-consistency-rules.md] — Immutability, array shape, physics-configs
- [Source: _bmad-output/planning-artifacts/architecture/core-architectural-decisions.md] — Zustand v5, persist rationale
- [Source: _bmad-output/planning-artifacts/architecture/project-structure-boundaries.md] — File locations
- [Source: _bmad-output/implementation-artifacts/1-1-project-initialization-theme-strategy.md] — Prerequisite story
- [Zustand persist docs](https://zustand.docs.pmnd.rs/reference/middlewares/persist)
- [Zustand + Next.js hydration](https://github.com/pmndrs/zustand/issues/938) — skipHydration if needed

## Dev Agent Record

### Agent Model Used

(To be filled by dev agent)

### Debug Log References

### Completion Notes List

- Installed zustand ^5.0.11; verified package.json
- Created `src/lib/physics-configs.ts` with bouncy, gentle, exit, tap, hover spring configs
- Created `src/lib/store.ts` with Task schema, persist middleware (name: "task-store", localStorage), addTask/toggleTask/deleteTask/updateTask actions using immutable array updates, crypto.randomUUID() for ids
- Added skipHydration: true and StoreHydration client component calling persist.rehydrate() in useLayoutEffect; mounted in root layout
- SSR-safe storage getter returns noopStorage when typeof window === "undefined"
- Added Vitest config (vitest.config.mts) and 5 unit tests for store logic and immutability; all pass
- Build and lint pass

### File List

- src/lib/physics-configs.ts (new)
- src/lib/store.ts (new)
- src/components/store-hydration.tsx (new)
- src/app/layout.tsx (modified)
- src/lib/store.test.ts (new)
- vitest.config.mts (new)
- package.json (modified: zustand dep, vitest devDep, test script)

## Change Log

- 2026-03-08: Implemented Zustand store with persist, physics-configs, hydration handling, and unit tests
