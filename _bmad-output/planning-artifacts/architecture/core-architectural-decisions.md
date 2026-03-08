# Core Architectural Decisions

## Decision Priority Analysis

**Critical Decisions (Block Implementation):**
- State Management & Persistence Strategy
- Component Physics & Layout Animation Engine
- NLP Date Parsing implementation strategy

**Important Decisions (Shape Architecture):**
- Accessibility Mapping Strategy (ARIA-to-Physics sync)
- Theme Architecture Strategy

**Deferred Decisions (Post-MVP):**
- Component packaging for external usage ("The Cookbook")
- Enterprise Design System integration strategy

## Data Architecture

- **State Management:** `zustand` (v5.0.x) configured with the built-in `persist` middleware.
  - **Rationale:** The application demands true 0ms latency for rapid, chaotic inputs (The Stress Tester requirement). Zustand's atomic model avoids the widespread render cycle cascade that raw React Context triggers. The persist middleware guarantees synchronized local storage with zero noticeable blocking.
- **Date String Extraction:** `chrono-node` logic encapsulated in a pure utility hook/function.
  - **Rationale:** Necessary to satisfy the requirement to parse natural language (e.g., "Review PR tomorrow") entirely client-side without API calls.

## Authentication & Security

*N/A - Project strictly specified as having no backend and no authentication requirements in MVP.*

## API & Communication Patterns

*No external APIs. Project operates entirely within the browser context.*

## Frontend Architecture

- **Styling Pipeline:** Tailwind CSS.
  - **Rationale:** Strict adherence to the `shadcn/ui` starter philosophy. Theme switching (dark/light) will be driven through Tailwind CSS variables (Next-Themes integration).
- **Animation Framework:** `framer-motion` (v11.x).
  - **Rationale:** Custom physics properties (e.g., mass, stiffness, custom spring mechanics) are required for the swipe-to-squish and physics-based delete falls. Framer's `AnimatePresence` combined with `layoutId` is the only performant method for managing the DOM unmount cycle while lists re-order underneath falling components.
- **Base Components:** Radix UI via `shadcn/ui`.
  - **Rationale:** Provides the unstyled accessibility base (focus management, ARIA roles, keyboard navigation) required for the components, which we can then heavily modify with custom Framer Motion physics.
- **Toast / Undo Notifications:** `sonner` (v1.x).
  - **Rationale:** Lightweight, highly animatable, and handles consecutive rapid toasts flawlessly (crucial for rapid deletion 'Undo' workflows).

## Infrastructure & Deployment

- **Hosting Strategy:** Vercel or any static edge hosting (Cloudflare Pages, Netlify).
  - **Rationale:** Since it is a completely stateless purely client-driven SPA Next.js App, it compiles beautifully into static assets that should be served directly from CDN edges.

## Decision Impact Analysis

**Implementation Sequence:**
1. Install Next.js Starter + shadcn setup.
2. Configure Zustand store + `persist` middleware (to establish the data skeleton).
3. Implement `chrono-node` hook for parsing text inputs.
4. Construct Base UI (`Theme Toggle`, `Input Field`, `Empty State`).
5. Develop the Core `AnimatedTaskItem` component incorporating all Framer Motion physics.
6. Assemble the Application Layout and apply responsive design/accessibility rules.

**Cross-Component Dependencies:**
- The list rendering (`AnimatePresence`) is entirely dependent on the `Zustand` store's state arrays holding firm against rapid concurrent updates.
- The `sonner` Undo button has a hard dependency on the `Zustand` store's snapshot function to revert state exactly.
