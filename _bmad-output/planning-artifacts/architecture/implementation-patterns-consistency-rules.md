# Implementation Patterns & Consistency Rules

## Pattern Categories Defined

**Critical Conflict Points Identified:**
3 areas where AI agents could make different choices that would break the UI physics:
1. Naming conventions for Framer Motion animation variants.
2. File structuring for Radix primitives vs. custom animated components.
3. State update patterns in the Zustand store (optimistic vs. deferred).

## Naming Patterns

**Component Naming Conventions:**
- Base unstyled primitives (shadcn): `components/ui/[name].tsx` (e.g., `checkbox.tsx`)
- Physics-wrapped components: `components/animated/animated-[name].tsx` (e.g., `animated-checkbox.tsx`)
  - *Rationale*: Clearly separates standard UI from the complex Framer Motion logic.

**Animation Variant Naming:**
All `variants` objects passed to `framer-motion` MUST follow this exact naming standard:
- `initial`: The starting state before mounting.
- `animate`: The standard resting/active state.
- `exit`: The unmount/deletion state.
- `hover`: Interaction state.
- `tap`: Click/press interaction state.

## Structure Patterns

**File Structure Patterns:**
- All physics calculations and spring configurations MUST be abstracted into a dedicated file: `lib/physics-configs.ts`.
  - *Rationale*: Prevents different agents from using conflicting spring stiffness/damping across different components, destroying the cohesive feel of the app.

## Format Patterns

**Data Exchange Formats:**
- The Zustand store MUST represent tasks as an array of objects: `{ id: string, text: string, completed: boolean, createdAt: timestamp }`.
- We DO NOT use deeply nested objects or normalize the state utilizing IDs as keys, as `AnimatePresence` requires contiguous arrays to calculate layout shifts correctly.

## Communication Patterns

**State Management Patterns:**
- State mutations in Zustand MUST return a new array reference (immutability) to trigger Framer Motion's `layout` recalculations correctly.
- *Anti-Pattern*: Mutating the task object directly within the array.

## Enforcement Guidelines

**All AI Agents MUST:**

- Prefix all client-heavy interaction components with `"use client"`.
- Import spring bouncy configurations ONLY from `lib/physics-configs.ts` (never math out a custom `stiffness: 400` inline).
- Respect `prefers-reduced-motion` using Framer Motion's `useReducedMotion()` hook.

## Pattern Examples

**Good Examples:**
```tsx
import { springConfig } from "@/lib/physics-configs"

<motion.div
  layout
  initial="initial"
  animate="animate"
  exit="exit"
  variants={taskVariants}
  transition={springConfig.bouncy}
>
```

**Anti-Patterns:**
```tsx
// ❌ WRONG: Inline custom physics ruins the cohesive feel of the app
<motion.div transition={{ type: "spring", stiffness: 999, damping: 5 }}>

// ❌ WRONG: Mutating state directly breaks AnimatePresence
state.tasks[index].completed = true; 
```
