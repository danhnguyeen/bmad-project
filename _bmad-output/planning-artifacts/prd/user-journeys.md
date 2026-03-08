# User Journeys

## 1. The Evaluator's Discovery (Primary User - Happy Path)
**Persona:** Sarah, a Director of Product/Tech Lead who is skeptical about the team's ability to deliver "Apple-level" or "Stripe-level" UI polish. 
**Opening Scene:** Sarah is sent a link to the bmad-project in a Slack message reading, "Check out what our frontend team has been experimenting with." She expects a standard, slightly clunky enterprise to-do list.
**Rising Action:** She clicks the link. There is no signup wall; it loads instantly. The app renders a gorgeous "Empty State" with a subtle glow. She types "Buy coffee tomorrow at 8am" and hits enter. The text "tomorrow at 8am" is instantly parsed and highlighted, and the task flows into the list with a fluid spring animation.
**Climax:** Curious, she clicks the checkbox. Instead of a standard toggle, the box "blooms" in a satisfying splash of color, a perfect strikethrough strikes the text, and the row politely compresses and slides away. Sarah actually smiles.
**Resolution:** She realizes the team possesses serious UI engineering chops. She screenshots the interaction and forwards it to her PMs saying, "This is the bar for our next release."

## 2. The Stress Tester (Primary User - Edge Case)
**Persona:** Marcus, a QA Engineer or Senior Developer looking for visual jank, layout shifts, or broken state management.
**Opening Scene:** Marcus wants to see if the "optimistic UI" and animations can keep up with rapid, chaotic user input.
**Rising Action:** He rapidly adds 10 tasks by mashing the enter key. The list springs downwards gracefully without dropping frames. He then tries to rapidly swipe-to-delete three items in quick succession.
**Climax:** The physics engine handles the concurrent animations flawlessly. Three tasks fall away with independent spring dynamics. As he rapidly hits "Undo" on the toast notification, the tasks fly back into their exact original positions without layout clipping or stuttering.
**Resolution:** Marcus fails to break the UI. He is forced to respect the underlying architectural decisions and performance optimizations the team employed.

## 3. The Architect's Search (Developer User)
**Persona:** Alex, a mid-level Frontend Engineer on another squad assigned to add a "swipe-to-dismiss" feature to a real production app.
**Opening Scene:** Alex is frustrated by Framer Motion documentation and can't get the unmount animations right. 
**Rising Action:** Alex remembers the bmad-project demo that wowed the team last month. He pulls down the repository. The code is impeccably organized. He navigates directly to the `TaskItem` component. 
**Climax:** He sees how `AnimatePresence`, `layoutId`, and custom spring configurations are orchestrated. The "Cookbook" comments explain exactly *why* a mass of 0.8 and stiffness of 300 were chosen for the physics.
**Resolution:** Alex copies the architectural pattern, implements it in the production app in record time, and elevates the quality of his own squad's deliverable.

## Journey Requirements Summary

- **From Sarah's Journey:** Demands zero-auth entry, flawless NLP date parsing (chrono-node), and highly polished success animations (bloom, squish, slide). Theme support is critical to the first impression.
- **From Marcus's Journey:** Demands rigorous state management, decoupled from the UI thread enough to allow optimistic updates, concurrent animation support, and a robust "Undo" orchestration system.
- **From Alex's Journey:** Demands pristine codebase structure, comprehensive inline documentation (the "Cookbook" comments), and clean separation of presentation, physics, and state logic.
