---
lastStep: 14
stepsCompleted:
  - step-01-init
  - step-02-discovery
  - step-03-core-experience
  - step-04-emotional-response
  - step-05-inspiration
  - step-06-design-system
  - step-07-defining-experience
  - step-08-visual-foundation
  - step-09-design-directions
  - step-10-user-journeys
  - step-11-component-strategy
  - step-12-ux-patterns
  - step-13-responsive-accessibility
  - step-14-complete
inputDocuments:
  - prd.md
  - product-brief-bmad-project-2026-03-05.md
---

# UX Design Specification bmad-project

**Author:** Danh
**Date:** 2026-03-06

---

<!-- UX design content will be appended sequentially through collaborative workflow steps -->

## Executive Summary

### Project Vision

The bmad-project is a Next.js web application masquerading as a simple to-do list, but functioning fundamentally as a capability demonstration artifact. It proves the frontend team's craftsmanship through uncompromising execution quality, zero-latency optimistic UI, and obsessive polish using 60fps physics-based micro-interactions.

### Target Users

1. **The Evaluator:** Technical stakeholders (Directors, PMs) evaluating UI capabilities who need an immediate, zero-friction "wow" moment.
2. **The Stress Tester:** QA engineers or senior devs who will actively try to break the animations and state management through rapid, chaotic inputs.
3. **The Architect:** Frontend engineers who will use the repository and its "Cookbook" as a gold-standard reference architecture for enterprise projects.

### Key Design Challenges

- **Instant Onboarding:** Delivering an "Aha!" moment within 10 seconds of opening the app without forced tutorials or signup walls.
- **Animation Performance:** Maintaining strict 60fps fluidity during concurrent, physics-driven layout shifts and state changes.
- **Accessibility Parity:** Matching the premium visual micro-interactions with equally polished keyboard navigation, ARIA live regions, and robust reduced-motion fallbacks.

### Design Opportunities

- **Micro-interactions as the Product:** Elevating standard interactions (checking a box, deleting an item) into highly satisfying sensory experiences (e.g., bloom, squish, fall dynamics).
- **The Empty State Celebration:** Using the "empty list" state as an interactive, beautifully animated teaching tool rather than a static void.

## Core User Experience

### Defining Experience

The core experience revolves entirely around the tactile satisfaction of basic task management (adding, completing, deleting). Because the application is a capability demonstration, the functional utility of the to-do list is secondary to the profound execution quality of the micro-interactions associated with those state changes. If the user experiences a moment of genuine delight when completing their first task, the application has fulfilled its primary purpose.

### Platform Strategy

- **Target Platform:** Modern Evergreen Browsers (Chrome, Firefox, Safari, Edge).
- **Responsive Approach:** Mobile-first architecture scaling to desktop, ensuring physical interactions (swipes) translate perfectly to pointer interactions (mouse drags).
- **Technology Enablers:** Explicit omission of legacy browser support to allow unfettered use of advanced CSS, GPU-accelerated transforms, and complex React/Framer Motion animation trees.

### Effortless Interactions

- **Data Entry:** Natural language extraction (NLP) allows users to type "Review PR tomorrow" without ever touching a calendar modal.
- **State Changes:** 0-ms optimistic UI updates make task completion and deletion feel instantaneous.
- **Onboarding:** Eliminated entirely. The interactive "empty state" visually teaches the user the central interaction paradigm.

### Critical Success Moments

1. **The First 10 Seconds:** The immediate, zero-friction load and visual premium quality of the initial render.
2. **The "Wow" Action:** The first time a user completes a task and experiences the 60fps bloom and squish physics animation.
3. **The Layout Recovery:** Rapidly deleting and undoing an action to see the physics engine flawlessly sort the layout without jank or clipping.

### Experience Principles

- **Sensory Over Structure:** The tactile feel of a simple action is prioritized over adding complex productivity features.
- **Zero Latency is Non-Negotiable:** All visual updates must be instant; the UI never waits for the "backend".
- **Physics Dictate Motion:** Animations must use spring mechanics (mass, stiffness, damping) to feel grounded, weighty, and responsive, avoiding linear keyframes.
- **Show, Don't Tell:** The interface must intuitively teach its own interaction models through immediate visual cause and effect.

## Desired Emotional Response

### Primary Emotional Goals

- **Intense Delight:** Users should experience a visceral, satisfying reaction to the fluid physics and sensory feedback of the micro-interactions.
- **Technical Respect:** Evaluators should feel immediate confidence in the engineering team's capabilities upon experiencing the zero-latency, 60fps performance.
- **Inspiration:** Developers should feel compelled to learn from the underlying architecture after experiencing the flawless execution.

### Emotional Journey Mapping

- **Discovery:** Immediate awe and respect generated by a frictionless entry and a polished, inviting interactive empty state.
- **Core Action:** A spark of joy and tactile satisfaction when completing or adding a task—turning a mundane utility into a rewarding experience.
- **Edge Cases / Errors:** Complete reassurance. The flawless physics-based layout recovery and immediate undo options make the user feel entirely safe and in control.

### Micro-Emotions

- **Confidence over Confusion:** Natural language input allows users to feel immediately understood by the system without navigating complex forms.
- **Satisfaction over Frustration:** The total elimination of loading states (0ms latency) turns waiting into immediate gratification.

### Design Implications

- **For Intense Delight:** All animations must utilize heavily tuned spring physics (mass, stiffness, damping) rather than linear keyframes to feel grounded and organic.
- **For Technical Respect:** The UI chrome must be minimal, allowing the fluid layout transitions and crisp typography to carry the perception of premium quality.
- **For Reassurance:** Interactive elements must respond instantly to touch or click, providing immediate visual and (implied) tactile feedback.

### Emotional Design Principles

- **Earn Trust Through Motion:** Use flawless, 60fps animations to implicitly communicate that the application is technically robust and reliable.
- **Make Utility Feel Magical:** Elevate the standard "check off a task" action into an event the user actively wants to trigger.
- **Eliminate Cognitive Friction:** Prioritize natural inputs and immediate visual cause-and-effect so the user never has to pause to understand the state of the app.

## UX Pattern Analysis & Inspiration

### Inspiring Products Analysis

- **Linear:** A masterclass in high-performance, keyboard-first web apps. They achieve a "native" feel through aggressive optimistic UI, a local-first data architecture, and rigorous keyboard shortcuts.
- **Things 3 (Cultured Code):** The benchmark for minimal, typography-driven task management. They excel at reducing UI chrome so the user's content becomes the interface, utilizing subtle, satisfying animations for task completion.
- **Stripe:** The gold standard for developer-facing premium UI. They build trust through meticulous micro-interactions, perfect form feedback, and highly polished focus states.

### Transferable UX Patterns

- **The Invisible Interface:** Adopting a design where content drives the layout, minimizing heavy navigation bars or excessive UI chrome (inspired by Things 3).
- **Keyboard-First Dominance:** Ensuring every interactive element maintains a beautiful, accessible focus state and can be triggered without a mouse (inspired by Linear).
- **Physical Affordance:** Applying subtle scale transforms (e.g., `scale: 0.95` on active/press states) to interactive elements to provide tactile, pre-action feedback (inspired by Stripe).
- **Optimistic State Management:** Designing the architecture so UI updates are processed instantly on the client side, completely bypassing network latency delays.

### Anti-Patterns to Avoid

- **The "Save" Button:** Requiring explicit save actions for inline edits or settings creates unnecessary friction.
- **Abrupt Layout Snapping:** Deleting an item and having the list instantly snap upward feels cheap and broken. All layout changes must be smoothly interpolated.
- **Over-Animation:** Applying spring physics to every single element indiscriminately creates chaos. Animations must remain purposeful and tied specifically to user-driven state changes.

### Design Inspiration Strategy

- **Adopt:** Linear's dogma regarding client-side performance and 0ms latency; Stripe's use of subtle tactile feedback (squish/scale) on interactive elements.
- **Adapt:** Things 3's natural language parsing, moving it directly into the primary task input field to eliminate the need for secondary modals.
- **Avoid:** Any CSS or structural choices that would prevent the use of `AnimatePresence` for fluid layout transitions, ensuring the list always springs into its new shape gracefully.

## Design System Foundation

### 1.1 Design System Choice

**shadcn/ui (powered by Radix UI Primitives) + Tailwind CSS + Framer Motion**

### Rationale for Selection

- **Total Presentational Control:** Because this project is a capability demonstration, it cannot rely on a prescriptive, visually opinionated framework (like Material or Ant Design). shadcn/ui copies the component code directly into our repository, giving us 100% ownership of the presentation layer.
- **Uncompromised Accessibility:** Radix UI primitives under the hood handle complex accessibility requirements (ARIA states, keyboard navigation, focus trapping) right out of the box, ensuring we easily meet our target 95+ Lighthouse Accessibility score.
- **Animation Symbiosis:** Because we own the component source code, we can deeply integrate Framer Motion `AnimatePresence` and custom physics springs directly into the component logic without fighting an NPM package wrapper.

### Implementation Approach

- **Styling:** Strict adherence to Tailwind CSS utility classes for layout, typography, and color tokens, ensuring a highly performant and responsive CSS payload.
- **Behavior:** Radix primitives for interaction logic (e.g., accessible checkboxes, dialogs).
- **Motion:** Framer Motion for all state transitions, utilizing custom spring configurations (`stiffness`, `damping`, `mass`) to achieve the tactile "bloom" and "squish" requirements.

### Customization Strategy

- **Theming:** We will implement a custom Tailwind configuration overriding standard colors with curated Light and Dark mode premium palettes, avoiding generic browser-default blues or reds.
- **Animation Core:** We will extract standard Framer Motion physics configurations into a central `animations.ts` file (The "Cookbook") so that the "squish" and "bloom" math is consistently applied across every component.

## 2. Core User Experience

### 2.1 Defining Experience

The defining experience of the bmad-project is the **State Transition (Task Completion & Deletion)**. Because the application serves as a frontend capability demonstration rather than a strict utility, the tactile satisfaction, animation fluidity, and zero-latency execution of checking off or deleting a task *is* the product. Nailing the physics and sensory feedback of this specific interaction proves the team's engineering excellence.

### 2.2 User Mental Model

Users bring a mental model of flat, binary data entry when interacting with standard web forms or to-do lists. They anticipate rigid checkboxes and abrupt layout snapping upon deletion. Our goal is to subvert this expectation by introducing a physical, organic mental model where digital elements possess mass, stiffness, and momentum, reacting to user input like physical objects rather than database rows.

### 2.3 Success Criteria

- **Zero Latency Feedback:** The visual feedback (squish/bloom) must begin 0ms after the pointer interaction triggers.
- **Fluid Layout Recovery:** Deleting or undoing a deletion must cause the surrounding list items to animate smoothly using spring physics to close or open gaps, with absolutely zero abrupt layout snapping.
- **Visceral Satisfaction:** The completion animation must feel inherently satisfying, encouraging the user to interact with the application solely to experience the visual feedback.

### 2.4 Novel UX Patterns

We are applying novel execution to an established pattern. The pattern itself (a checklist) is universally understood, requiring zero user education. The novelty lies entirely in the execution: utilizing Framer Motion to replace standard linear CSS transitions with complex, spring-physics-driven DOM manipulations (e.g., `AnimatePresence` for unmount behaviors and `layoutId` for smooth geometric transitions).

### 2.5 Experience Mechanics

**The Task Completion Flow:**
1. **Initiation:** The user hovers or touches the custom checkbox. The element subtly scales down (`scale: 0.95`) to afford pressability and tactile anticipation.
2. **Interaction:** The user clicks/taps. The state is optimistically updated instantly.
3. **Feedback:** The checkbox "blooms," expanding slightly past its default size before resting, filling with a premium accent color. A strikethrough animates left-to-right across the task text to signify completion.
4. **Completion / Cleanup:** Following a brief, intentional delay (e.g., 400ms) to validate the user's action, the `AnimatePresence` unmounts the component. The row's height gracefully animates to zero, pulling the lower list items upward fluidly.

## Visual Design Foundation

### Color System

To emphasize the fluidity of the animations, the color palette acts as a stark, high-contrast canvas. 
- **Base Canvas:** True Black (`#000000`) and pure White (`#FFFFFF`) to provide absolute maximum contrast and premium aesthetics (especially on OLED displays).
- **Surface Elevation:** Subtle hex steps (e.g., `#0A0A0A`, `#151515` in dark mode) to denote z-index layering and hover states without relying on heavy shadows.
- **The "Bloom" Accent:** A hyper-saturated primary color (e.g., Electric Violet or Cyan) used *exclusively* for successful state transitions (checking off a task, primary action buttons).
- **Accessibility:** All text-to-background contrast ratios must strictly exceed WCAG AAA standards to maintain the premium, high-legibility feel.

### Typography System

- **Primary Font:** A modern, highly engineered sans-serif (e.g., *Inter* or *Geist*). This provides a technical, clean aesthetic that scales perfectly across devices.
- **Secondary/Meta Font:** A premium monospace font (e.g., *Geist Mono*) reserved specifically for metadata, timestamps, and hotkey indicators (e.g., `[⌘K]`) to appeal directly to the developer/architect user persona.
- **Hierarchy Structure:** Utilizing tight tracking (letter-spacing) on large headers to feel editorial, and exceptionally precise line heights (leading) inside the task list to maintain structural rhythm without feeling cramped.

### Spacing & Layout Foundation

- **Base Unit:** A strict 4px/8px mathematical scale mapping directly to Tailwind's default spacing scale.
- **Layout Principle The "Invisible Container":** Avoiding heavy borders, drop shadows, or distinct "card" backgrounds for the main list structure. The text and interactive elements themselves form the visual structure, creating a lightweight, "invisible" interface.
- **Ergonomics:** While elements may visually appear small and precise, invisible padding must guarantee minimum `44x44px` touch targets for all interactive primitives to ensure flawless mobile interactions.

### Accessibility Considerations

- **Reduced Motion:** While the complex spring physics are the core of the product, robust `prefers-reduced-motion` media queries must be in place. If triggered, animations gracefully degrade to instant state changes or subtle opacity fades.
- **Focus Indicators:** The "Keyboard-First Dominance" principle requires that focus states (e.g., `ring-2 ring-primary`) are highly visible and beautifully integrated into the design, never hidden or removed.

## Design Direction Decision

### Design Directions Explored

We explored three distinct visual directions via an interactive HTML showcase (`ux-design-directions.html`):
1. **Premium Minimalist:** A dark-mode first, stark, high-contrast canvas (`#000000` backgrounds) heavily reliant on `Geist` typography. Uses a hyper-vibrant Indigo ("bloom") accent to emphasize state changes.
2. **The Terminal:** A brutalist, monospace-only, dense UI. Uses strict neon green on `#030303` black, appealing strictly to the aggressive developer persona.
3. **The Editorial Light:** A breathable, light-mode interface relying on deep typography contrast (Playfair Display for headers, Inter for UI text) with elegant rust accents and subtle shadows.

### Chosen Direction

**Direction 1: Premium Minimalist** (with adaptations for an implicit Light Mode variant).

### Design Rationale

The Premium Minimalist direction perfectly aligns with the core goal of "Technical Respect" and "Intense Delight." The severe visual restraint of a true-black or pure-white canvas removes all distraction, making the Framer Motion physics—the actual "product" of this capability demo—the sole focus. The highly engineered `Geist` typography provides the necessary professional, modern developer aesthetic without crossing into the abrasive territory of "The Terminal" or the overly lifestyle feel of "The Editorial."

### Implementation Approach

- **Canvas Foundation:** Implement strict `#000000` dark and `#FFFFFF` light base layers in Tailwind (`bg-black`, `bg-white`).
- **Interactive Layers:** Use very subtle hex shifts (e.g., `#0A0A0A` for list hover states) rather than borders or shadows.
- **Typography:** Install `Geist` as the sans-serif workhorse and `Geist Mono` exclusively for metadata (dates, hotkeys).
- **The Accent:** Lock in a single, un-compromised saturated accent (e.g., Electric Indigo) tailored specifically for the "checked/bloom" animation state, ensuring maximum visual contrast against the monochrome base.

## User Journey Flows

### 1. The Zero-Friction Entry & "Aha" Moment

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

### 2. The Chaos & Recovery Flow (Stress Testing)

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

### Journey Patterns

- **Auto-Focus Dominance:** If an input is the primary action of a view, it must be focused automatically. Secondary clicks to begin data entry are considered an anti-pattern.
- **Invisible Extraction:** Data formatting (dates, priorities) should be extracted from natural language during the `onSubmit` event, never via blocking modal forms.
- **Instant Undos over Confirmation Dialogs:** Never ask "Are you sure you want to delete this?" Instead, optimistically delete it instantly and provide a physics-based, reliable "Undo" path.

### Flow Optimization Principles

- **Time to First Value (TTFV):** The time from URL load to experiencing the first physics-based micro-interaction should be strictly under 5 seconds.
- **The Silent Instructor:** Use the interactive elements themselves (like the empty state) to teach the UI paradigm, entirely eliminating "Product Tour" overlays.

## Component Strategy

### Design System Components

We will utilize **shadcn/ui** and **Radix Primitives** to establish an accessible baseline without having to write native HTML elements from scratch. 
- **Sonner (Toasts):** Used exclusively for the critical "Task Deleted - UNDO" recovery flow.
- **Input:** Used as the base for the natural language task entry field.

### Custom Components

The magic of the application resides in custom components deeply integrated with Framer Motion that override standard behaviors.

### AnimatedCheckbox
**Purpose:** The primary interaction point for the "Aha!" moment. It replaces a standard toggle with a highly satisfying, tactile physical button interaction.
**Anatomy:** A `Framer Motion` SVG component. 
**States:**
- `Rest`: Transparent background, subtle gray border.
- `Press`: `scale: 0.9` to simulate physical pressure.
- `Checked`: Explosive background color fill (The Bloom) with a precisely timed, path-drawn checkmark.
**Accessibility:** Must utilize a hidden native checkbox or strict `role="checkbox"` with `aria-checked` to ensure screen-reader parity with the visual state.

### PhysicsListItem
**Purpose:** The wrapper for every task row. It ensures that when a task is removed, it doesn't just disappear, but physically interpolates its layout exit to prevent abrupt layout shifts (Layout CLS = 0).
**Anatomy:** A `<motion.li>` element utilizing `layoutId`.
**Interaction Behavior:** Listens to global drag constraints (if swiping is enabled) and orchestrates the `AnimatePresence` exit animation (height collapsing to `0px` with spring physics).

### InteractiveEmptyState
**Purpose:** Replaces traditional forced onboarding tours. 
**Anatomy:** A localized, looping subtle motion graphics component (e.g., a cursor gently "clicking" a ghost task) that sits below the input field when `tasks.length === 0`.

### Component Implementation Strategy

- **Architectural Rule:** Never map animations directly to CSS transitions if they involve layout changes (height, width, position). All layout transitions must be routed through Framer Motion `layout` props to guarantee perfectly interpolated 60fps spring animations.
- **Primitive Wrapping:** Custom components (like `AnimatedCheckbox`) should internally wrap Radix UI primitives wherever possible to guarantee that complex keyboard event listeners (Space, Enter) are handled according to W3C specifications.

### Implementation Roadmap

**Phase 1 - The Core Engine:**
1. `PhysicsListItem` and `AnimatedCheckbox` (These two components represent 90% of the project's value proposition).
2. The main Input field with basic NLP parsing simulation.

**Phase 2 - The Recovery Flow:**
1. Integration of the `Sonner` toast system.
2. The global state management to handle the "Undo" array stack.

**Phase 3 - Polish:**
1. `InteractiveEmptyState`.
2. Dark mode / Light mode toggle micro-interactions.

## UX Consistency Patterns

### Physical Affordance Pattern

**When to Use:** Applied universally to all interactive elements (custom checkboxes, list items, buttons).
**Behavior:** 
- `hover`: Subtle, linear background color changes (handled by Tailwind).
- `whileTap`: Spring-physics-driven scale reduction (`scale: 0.95` or `0.9` depending on element size) to simulate physical weight and resistance.
**Rationale:** Creates a deeply tactile environment where the UI feels like premium physical hardware rather than flat software.

### Destructive Action / Feedback Pattern

**When to Use:** Deleting a task or performing any state-mutating action that could be a mistake.
**Behavior:**
- **Zero Confirmation:** The system never interrupts the user with modal confirmation dialogs (e.g., "Are you sure?"). The action completes optimistically and instantly.
- **Recovery Toast:** A non-blocking toast notification appears (via `Sonner`) containing exactly two elements: The status ("Task removed") and the recovery action ("Undo").
**Accessibility:** Toasts must be announced to screen readers via `aria-live="polite"` so the user understands an action occurred and how to reverse it.

### Focus & Input Pattern

**When to Use:** Whenever the application requires text entry (the primary data input field).
**Behavior:**
- **Auto-Focus:** The primary input is focused automatically on application load. 
- **Focus Rings:** Strict adherence to highly visible focus rings (e.g., `focus:ring-2 focus:ring-primary focus:outline-none`) for keyboard users. We do not hide focus rings unless we can absolutely guarantee the user is interacting via a mouse/pointer device (`focus-visible`).
- **Implicit Submission:** Pressing `Enter` always attempts to parse and submit the data without requiring a secondary click on a "Submit" button.

### 3. Empty State Pattern

**When to Use:** When `tasks.length === 0`.
**Behavior:** The empty state is treated as an active "Zero State" tutorial rather than a dead end. It utilizes highly polished typography and subtle looping motion graphics to gently direct the user's attention to the primary input field.

## Responsive Design & Accessibility

### Responsive Strategy

The application employs a "Content-Centric Column" strategy. Rather than filling desktop screens with unnecessary sidebars or grid layouts to utilize white space, the task list is constrained to a focused, centralized column (e.g., `max-w-2xl`). 

- **Desktop:** The generous surrounding whitespace acts as a premium framing element.
- **Mobile/Touch:** The transition to mobile is entirely 1:1. The sole responsive shift is ensuring touch targets (like the custom checkbox) scale or possess invisible padding to maintain a minimum `44x44px` interactive area for fat-finger ergonomics. 
- **Physics Parity:** Spring configurations (stiffness/damping) must feel identical whether triggered by a desktop mouse click or a mobile touch event.

### Breakpoint Strategy

We will utilize standardized Tailwind CSS breakpoints to avoid over-engineering the CSS payload:
- **`sm` (640px):** Foundation for mobile adjustments (padding reductions).
- **`md` (768px):** Primary breakpoint where the layout solidifies into its fixed maximum width.

### Accessibility Strategy

The project must strictly adhere to **WCAG 2.1 Level AA** compliance, proving that high-end motion design does not have to come at the cost of accessibility.

- **Reduced Motion (`prefers-reduced-motion`):** If a user's OS requests reduced motion, Framer Motion properties must gracefully degrade. Complex layout springs and scaling "squish" animations must fall back to instant `duration: 0` state snaps or simple opacity cross-fades.
- **Color Contrast:** The monochrome foundation (true black/pure white) mathematically guarantees high contrast (target: `> 7:1` for text).
- **Keyboard Dominance:** The application must be fully operable without a pointing device. 

### Testing Strategy

- **Motion Auditing:** QA must manually toggle OS-level "Reduce Motion" settings (macOS: Accessibility > Display > Reduce Motion) to verify that the UI degrades safely without layout breakage.
- **Screen Reader:** Basic structural testing utilizing VoiceOver (macOS) to ensure custom SVG checkboxes broadcast their `aria-checked` states accurately.
- **Lighthouse:** Guarantee a 100/100 Accessibility score on Chrome Lighthouse audits.

### Implementation Guidelines

- **Focus UI:** Implement focus rings strictly via the `:focus-visible` pseudo-class (via Tailwind's `focus-visible:ring-2`) to ensure keyboard users receive high-visibility rings while mouse/touch users are not subjected to lingering static outlines.
- **Semantic HTML:** Despite heavily customizing visual output, all interactive primitives must begin as semantic HTML (`<button>`, `<input>`) or utilize strict ARIA roles if built from `div`/`svg` primitives.
