# UX Consistency Patterns

## Physical Affordance Pattern

**When to Use:** Applied universally to all interactive elements (custom checkboxes, list items, buttons).
**Behavior:** 
- `hover`: Subtle, linear background color changes (handled by Tailwind).
- `whileTap`: Spring-physics-driven scale reduction (`scale: 0.95` or `0.9` depending on element size) to simulate physical weight and resistance.
**Rationale:** Creates a deeply tactile environment where the UI feels like premium physical hardware rather than flat software.

## Destructive Action / Feedback Pattern

**When to Use:** Deleting a task or performing any state-mutating action that could be a mistake.
**Behavior:**
- **Zero Confirmation:** The system never interrupts the user with modal confirmation dialogs (e.g., "Are you sure?"). The action completes optimistically and instantly.
- **Recovery Toast:** A non-blocking toast notification appears (via `Sonner`) containing exactly two elements: The status ("Task removed") and the recovery action ("Undo").
**Accessibility:** Toasts must be announced to screen readers via `aria-live="polite"` so the user understands an action occurred and how to reverse it.

## Focus & Input Pattern

**When to Use:** Whenever the application requires text entry (the primary data input field).
**Behavior:**
- **Auto-Focus:** The primary input is focused automatically on application load. 
- **Focus Rings:** Strict adherence to highly visible focus rings (e.g., `focus:ring-2 focus:ring-primary focus:outline-none`) for keyboard users. We do not hide focus rings unless we can absolutely guarantee the user is interacting via a mouse/pointer device (`focus-visible`).
- **Implicit Submission:** Pressing `Enter` always attempts to parse and submit the data without requiring a secondary click on a "Submit" button.

## 3. Empty State Pattern

**When to Use:** When `tasks.length === 0`.
**Behavior:** The empty state is treated as an active "Zero State" tutorial rather than a dead end. It utilizes highly polished typography and subtle looping motion graphics to gently direct the user's attention to the primary input field.
