# Non-Functional Requirements

## Performance
- **Animation Fluidity:** All physics-based animations (swipe-to-complete, delete fall, undo spring) must consistently render at 60 frames per second without stutter or dropped frames on a standard mobile device (e.g., iPhone 12 equivalent or newer).
- **Interaction to Next Paint (INP):** Visual feedback to user interaction (clicks, taps, typing) must occur in < 50ms.
- **Latency:** Because all state is held client-side, the delay between a user action (e.g., submitting a task) and the visual interface updating must be 0ms. There are no loading states or spinners.

## Accessibility
- **Screen Reader Support:** All dynamic state changes (task additions, completions, deletions) must reliably announce their outcomes to standard screen reader software via ARIA live regions.
- **Lighthouse Scoring:** The application must maintain a baseline Lighthouse Accessibility score of 95 or higher upon Lighthouse audits.
- **Keyboard Parity:** Every distinct function achievable via pointer interaction (mouse/touch) must be achievable via keyboard navigation, with distinct and obvious focus states.
