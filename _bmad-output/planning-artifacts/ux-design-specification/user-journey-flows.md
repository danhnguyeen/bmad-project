# User Journey Flows

## 1. The Zero-Friction Entry & "Aha" Moment

This flow is designed for Sarah (The Evaluator), who needs to understand the product's value within 10 seconds without any onboarding friction.

```mermaid
graph TD
    A[Lands on App URL] --> B{Is Input Auto-focused?}
    B -->|Yes| C[User begins typing immediately]
    C --> D[Types: "Review PR tomorrow"]
    D --> E[Presses Enter]
    E --> F[NLP extracts "tomorrow" & optimistically adds task]
    F --> G[Task appears with 'Tomorrow' tag]
    G --> H[User clicks custom checkbox]
    H --> I((Bloom & Squish Physics Execute))
    I --> J[Layout springs upward to close gap]
    J --> K([Evaluator experiences "Aha!" moment])
```

## 2. The Chaos & Recovery Flow (Stress Testing)

This flow is designed for Marcus (The Stress Tester), who is actively trying to break the UI state and animation engine.

```mermaid
graph TD
    A[User creates 5 tasks rapidly] --> B[User rapidly clicks delete on 3 items]
    B --> C{Does layout break?}
    C -->|No, AnimatePresence handles shifts gracefully| D[Items animate out smoothly]
    D --> E[Undo toast appears at bottom]
    E --> F[User rapidly clicks Undo 3 times]
    F --> G[Items spring perfectly back into their original layout indices]
    G --> H([Architectural robustness verified])
```

## Journey Patterns

- **Auto-Focus Dominance:** If an input is the primary action of a view, it must be focused automatically. Secondary clicks to begin data entry are considered an anti-pattern.
- **Invisible Extraction:** Data formatting (dates, priorities) should be extracted from natural language during the `onSubmit` event, never via blocking modal forms.
- **Instant Undos over Confirmation Dialogs:** Never ask "Are you sure you want to delete this?" Instead, optimistically delete it instantly and provide a physics-based, reliable "Undo" path.

## Flow Optimization Principles

- **Time to First Value (TTFV):** The time from URL load to experiencing the first physics-based micro-interaction should be strictly under 5 seconds.
- **The Silent Instructor:** Use the interactive elements themselves (like the empty state) to teach the UI paradigm, entirely eliminating "Product Tour" overlays.
