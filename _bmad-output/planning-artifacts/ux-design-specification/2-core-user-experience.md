# 2. Core User Experience

## 2.1 Defining Experience

The defining experience of the bmad-project is the **State Transition (Task Completion & Deletion)**. Because the application serves as a frontend capability demonstration rather than a strict utility, the tactile satisfaction, animation fluidity, and zero-latency execution of checking off or deleting a task *is* the product. Nailing the physics and sensory feedback of this specific interaction proves the team's engineering excellence.

## 2.2 User Mental Model

Users bring a mental model of flat, binary data entry when interacting with standard web forms or to-do lists. They anticipate rigid checkboxes and abrupt layout snapping upon deletion. Our goal is to subvert this expectation by introducing a physical, organic mental model where digital elements possess mass, stiffness, and momentum, reacting to user input like physical objects rather than database rows.

## 2.3 Success Criteria

- **Zero Latency Feedback:** The visual feedback (squish/bloom) must begin 0ms after the pointer interaction triggers.
- **Fluid Layout Recovery:** Deleting or undoing a deletion must cause the surrounding list items to animate smoothly using spring physics to close or open gaps, with absolutely zero abrupt layout snapping.
- **Visceral Satisfaction:** The completion animation must feel inherently satisfying, encouraging the user to interact with the application solely to experience the visual feedback.

## 2.4 Novel UX Patterns

We are applying novel execution to an established pattern. The pattern itself (a checklist) is universally understood, requiring zero user education. The novelty lies entirely in the execution: utilizing Framer Motion to replace standard linear CSS transitions with complex, spring-physics-driven DOM manipulations (e.g., `AnimatePresence` for unmount behaviors and `layoutId` for smooth geometric transitions).

## 2.5 Experience Mechanics

**The Task Completion Flow:**
1. **Initiation:** The user hovers or touches the custom checkbox. The element subtly scales down (`scale: 0.95`) to afford pressability and tactile anticipation.
2. **Interaction:** The user clicks/taps. The state is optimistically updated instantly.
3. **Feedback:** The checkbox "blooms," expanding slightly past its default size before resting, filling with a premium accent color. A strikethrough animates left-to-right across the task text to signify completion.
4. **Completion / Cleanup:** Following a brief, intentional delay (e.g., 400ms) to validate the user's action, the `AnimatePresence` unmounts the component. The row's height gracefully animates to zero, pulling the lower list items upward fluidly.
