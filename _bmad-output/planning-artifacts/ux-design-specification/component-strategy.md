# Component Strategy

## Design System Components

We will utilize **shadcn/ui** and **Radix Primitives** to establish an accessible baseline without having to write native HTML elements from scratch. 
- **Sonner (Toasts):** Used exclusively for the critical "Task Deleted - UNDO" recovery flow.
- **Input:** Used as the base for the natural language task entry field.

## Custom Components

The magic of the application resides in custom components deeply integrated with Framer Motion that override standard behaviors.

## AnimatedCheckbox
**Purpose:** The primary interaction point for the "Aha!" moment. It replaces a standard toggle with a highly satisfying, tactile physical button interaction.
**Anatomy:** A `Framer Motion` SVG component. 
**States:**
- `Rest`: Transparent background, subtle gray border.
- `Press`: `scale: 0.9` to simulate physical pressure.
- `Checked`: Explosive background color fill (The Bloom) with a precisely timed, path-drawn checkmark.
**Accessibility:** Must utilize a hidden native checkbox or strict `role="checkbox"` with `aria-checked` to ensure screen-reader parity with the visual state.

## PhysicsListItem
**Purpose:** The wrapper for every task row. It ensures that when a task is removed, it doesn't just disappear, but physically interpolates its layout exit to prevent abrupt layout shifts (Layout CLS = 0).
**Anatomy:** A `<motion.li>` element utilizing `layoutId`.
**Interaction Behavior:** Listens to global drag constraints (if swiping is enabled) and orchestrates the `AnimatePresence` exit animation (height collapsing to `0px` with spring physics).

## InteractiveEmptyState
**Purpose:** Replaces traditional forced onboarding tours. 
**Anatomy:** A localized, looping subtle motion graphics component (e.g., a cursor gently "clicking" a ghost task) that sits below the input field when `tasks.length === 0`.

## Component Implementation Strategy

- **Architectural Rule:** Never map animations directly to CSS transitions if they involve layout changes (height, width, position). All layout transitions must be routed through Framer Motion `layout` props to guarantee perfectly interpolated 60fps spring animations.
- **Primitive Wrapping:** Custom components (like `AnimatedCheckbox`) should internally wrap Radix UI primitives wherever possible to guarantee that complex keyboard event listeners (Space, Enter) are handled according to W3C specifications.

## Implementation Roadmap

**Phase 1 - The Core Engine:**
1. `PhysicsListItem` and `AnimatedCheckbox` (These two components represent 90% of the project's value proposition).
2. The main Input field with basic NLP parsing simulation.

**Phase 2 - The Recovery Flow:**
1. Integration of the `Sonner` toast system.
2. The global state management to handle the "Undo" array stack.

**Phase 3 - Polish:**
1. `InteractiveEmptyState`.
2. Dark mode / Light mode toggle micro-interactions.
