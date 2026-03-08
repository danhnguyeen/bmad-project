---
stepsCompleted: [1, 2, 3, 4, 5, 6, 7, 8]
lastStep: 8
status: 'complete'
completedAt: '2026-03-08T15:39:37+07:00'
inputDocuments: [
  "/Volumes/Data/server/bmad-project/_bmad-output/planning-artifacts/prd.md",
  "/Volumes/Data/server/bmad-project/_bmad-output/planning-artifacts/ux-design-specification.md",
  "/Volumes/Data/server/bmad-project/_bmad-output/planning-artifacts/product-brief-bmad-project-2026-03-05.md",
  "/Volumes/Data/server/bmad-project/_bmad-output/brainstorming/brainstorming-session-2026-03-05-1200.md"
]
workflowType: 'architecture'
project_name: 'bmad-project'
user_name: 'Danh'
date: '2026-03-06T11:43:33+07:00'
---

# Architecture Decision Document

_This document builds collaboratively through step-by-step discovery. Sections are appended as we work through each architectural decision together._

## Project Context Analysis

### Requirements Overview

**Functional Requirements:**
The application relies entirely on client-side state execution. Core features include natural language task entry, state management (complete, delete, undo), state filtering, and theme toggling. Architecturally, this means the frontend is the entire application boundary; there is no remote API to interact with. State mutations must be synchronous and optimistic to maintain the zero-latency experience.

**Non-Functional Requirements:**
- **Performance:** 60fps animation fluidity and < 50ms INP. This strictly dictates that the main thread cannot be blocked and complex DOM manipulations must be GPU-accelerated and handled by motion libraries (Framer Motion).
- **Accessibility:** Complete keyboard parity and ARIA integration, which is unusually complex when modifying native inputs (checkboxes) to become highly animated SVG elements. It must also respect `prefers-reduced-motion`.
- **Latency:** 0ms visual updates (Optimistic UI). No loading states are permitted.

**Scale & Complexity:**
The project features a highly constrained MVP scope designed specifically to showcase extreme depth of execution and UI polish.

- Primary domain: Web Application (Next.js App Router, purely client-heavy)
- Complexity level: Low (breadth), High (depth and performance requirements)
- Estimated architectural components: ~10 highly polished primitives

### Technical Constraints & Dependencies

- **Dependencies:** React, Next.js, Framer Motion, Tailwind CSS, shadcn/ui (and Radix UI Primitives), chrono-node, Sonner (for undo toasts).
- **Constraints:** Must operate entirely in the client with `localStorage`, must never drop below 60fps during UI interactions, explicit lack of legacy browser support to enable advanced CSS features.

### Cross-Cutting Concerns Identified

- **Physics-Based Layout:** Global list state deletion/addition must orchestrate gracefully with component-level mount/unmount animations (`AnimatePresence` and `layoutId`).
- **Synchronized Accessibility:** Visual states (like a glowing "bloom" or physical squish) must perfectly sync with semantic states and screen-reader announcements (ARIA live regions).
- **Theme Coupling:** Dark and Light themes aren't just CSS values; they heavily impact how shadows, glows, and contrast within animations are rendered.

## Starter Template Evaluation

### Primary Technology Domain

Next.js Web Application (SPA/PWA) based on project requirements analysis.

### Starter Options Considered

1. **Third-Party Boilerplates (e.g., T3 Stack, NextMotion)**:
   - Provide heavily pre-configured environments with databases, ORMs, and authentication setups.
   - *Drawback*: Excessive bloat for a project expressly requiring NO backend and NO authentication. You would spend more time deleting code than writing it.
2. **Standard Next.js CLI + shadcn/ui Official Setup**:
   - The official, unopinionated foundation (`create-next-app`) merged with the official `shadcn/ui` initialization.
   - *Advantage*: Gives us a pristine slate with exactly what we need (Tailwind, TypeScript, ESLint) and absolutely nothing we don't. We own the component code entirely.

### Selected Starter: Standard Next.js + shadcn/ui + Framer Motion

**Rationale for Selection:**
Because the defining characteristic of this project is custom-crafted micro-interactions, we cannot afford to fight a heavy boilerplate's opinions. Starting from the official Next.js foundation and layering `shadcn-ui` allows us to own the React component code directly. This is critical because we must deeply intertwine `framer-motion` properties (`AnimatePresence`, `layoutId`) directly into the UI primitives (like the Checkbox and List items) to achieve the "squish" and "bloom" physics.

**Initialization Command:**

```bash
# 1. Initialize Next.js core
npx create-next-app@latest ./ --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm

# 2. Initialize shadcn/ui configuration
npx shadcn@latest init -d

# 3. Add necessary custom physics & date parsing libraries
npm install framer-motion chrono-node next-themes sonner
```

**Architectural Decisions Provided by Starter:**

**Language & Runtime:**
TypeScript 5+ configured strictly. Next.js App Router handling the compilation and underlying server shell (though we'll use `"use client"` heavily for interaction logic).

**Styling Solution:**
Tailwind CSS configured via PostCSS. Our custom dark/light themes ("Premium Minimalist") will seamlessly integrate into the `tailwind.config.ts` system generated by shadcn.

**Build Tooling:**
Next.js bundled SWC compiler for near-instant hot module reloading (HMR) during physics CSS tweaking, and highly optimized production builds.

**Testing Framework:**
None included by default in `create-next-app`. However, visual and performance testing (Lighthouse) takes precedence for this capability demo.

**Code Organization:**
`src/app` directory will hold our core layout and page index. `src/components` will be split between `ui` (generated Radix/shadcn primitives) and custom animation blocks (e.g., `AnimatedCheckbox`).

**Development Experience:**
Extremely fast dev server (`npm run dev`), combined with Tailwind's utility classes and complete ownership of the component UI code.

**Note:** Project initialization using this command should be the first implementation story.

## Core Architectural Decisions

### Decision Priority Analysis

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

### Data Architecture

- **State Management:** `zustand` (v5.0.x) configured with the built-in `persist` middleware.
  - **Rationale:** The application demands true 0ms latency for rapid, chaotic inputs (The Stress Tester requirement). Zustand's atomic model avoids the widespread render cycle cascade that raw React Context triggers. The persist middleware guarantees synchronized local storage with zero noticeable blocking.
- **Date String Extraction:** `chrono-node` logic encapsulated in a pure utility hook/function.
  - **Rationale:** Necessary to satisfy the requirement to parse natural language (e.g., "Review PR tomorrow") entirely client-side without API calls.

### Authentication & Security

*N/A - Project strictly specified as having no backend and no authentication requirements in MVP.*

### API & Communication Patterns

*No external APIs. Project operates entirely within the browser context.*

### Frontend Architecture

- **Styling Pipeline:** Tailwind CSS.
  - **Rationale:** Strict adherence to the `shadcn/ui` starter philosophy. Theme switching (dark/light) will be driven through Tailwind CSS variables (Next-Themes integration).
- **Animation Framework:** `framer-motion` (v11.x).
  - **Rationale:** Custom physics properties (e.g., mass, stiffness, custom spring mechanics) are required for the swipe-to-squish and physics-based delete falls. Framer's `AnimatePresence` combined with `layoutId` is the only performant method for managing the DOM unmount cycle while lists re-order underneath falling components.
- **Base Components:** Radix UI via `shadcn/ui`.
  - **Rationale:** Provides the unstyled accessibility base (focus management, ARIA roles, keyboard navigation) required for the components, which we can then heavily modify with custom Framer Motion physics.
- **Toast / Undo Notifications:** `sonner` (v1.x).
  - **Rationale:** Lightweight, highly animatable, and handles consecutive rapid toasts flawlessly (crucial for rapid deletion 'Undo' workflows).

### Infrastructure & Deployment

- **Hosting Strategy:** Vercel or any static edge hosting (Cloudflare Pages, Netlify).
  - **Rationale:** Since it is a completely stateless purely client-driven SPA Next.js App, it compiles beautifully into static assets that should be served directly from CDN edges.

### Decision Impact Analysis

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

## Implementation Patterns & Consistency Rules

### Pattern Categories Defined

**Critical Conflict Points Identified:**
3 areas where AI agents could make different choices that would break the UI physics:
1. Naming conventions for Framer Motion animation variants.
2. File structuring for Radix primitives vs. custom animated components.
3. State update patterns in the Zustand store (optimistic vs. deferred).

### Naming Patterns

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

### Structure Patterns

**File Structure Patterns:**
- All physics calculations and spring configurations MUST be abstracted into a dedicated file: `lib/physics-configs.ts`.
  - *Rationale*: Prevents different agents from using conflicting spring stiffness/damping across different components, destroying the cohesive feel of the app.

### Format Patterns

**Data Exchange Formats:**
- The Zustand store MUST represent tasks as an array of objects: `{ id: string, text: string, completed: boolean, createdAt: timestamp }`.
- We DO NOT use deeply nested objects or normalize the state utilizing IDs as keys, as `AnimatePresence` requires contiguous arrays to calculate layout shifts correctly.

### Communication Patterns

**State Management Patterns:**
- State mutations in Zustand MUST return a new array reference (immutability) to trigger Framer Motion's `layout` recalculations correctly.
- *Anti-Pattern*: Mutating the task object directly within the array.

### Enforcement Guidelines

**All AI Agents MUST:**

- Prefix all client-heavy interaction components with `"use client"`.
- Import spring bouncy configurations ONLY from `lib/physics-configs.ts` (never math out a custom `stiffness: 400` inline).
- Respect `prefers-reduced-motion` using Framer Motion's `useReducedMotion()` hook.

### Pattern Examples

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

## Project Structure & Boundaries

### Complete Project Directory Structure

```
bmad-project/
├── .bmad/                   # BMAD internal tracking
├── README.md
├── package.json
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── components.json          # shadcn configuration
├── src/
│   ├── app/                 # Next.js App Router root
│   │   ├── layout.tsx       # Global layout & Font mapping
│   │   ├── page.tsx         # Primary SPA container
│   │   └── globals.css      # Tailwind base & CSS variables
│   ├── components/
│   │   ├── ui/              # Generated shadcn base primitives
│   │   └── animated/        # Custom Framer Motion encapsulated components
│   │       ├── animated-task-item.tsx
│   │       ├── animated-checkbox.tsx
│   │       └── animated-list-container.tsx
│   ├── lib/
│   │   ├── physics-configs.ts # Global spring & motion variables
│   │   ├── store.ts         # Zustand store & persist logic
│   │   └── utils.ts         # tailwind-merge (shadcn generated) & date parsing
│   └── hooks/
│       └── use-task-nlp.ts  # chrono-node abstraction
└── public/
    └── assets/
```

### Architectural Boundaries

**Component Boundaries:**
- The root `page.tsx` acts purely as a layout arrangement container. It does NOT manage task state.
- `AnimatedListContainer` handles the `AnimatePresence` tracking for the array.
- `AnimatedTaskItem` receives `task` data via props and handles its own distinct local physics variations based on state, triggering global updates back to `Zustand` via callbacks mapped to `store.ts`.

**State Boundaries:**
- UI specific ephemeral state (e.g., "is the user currently dragging this specific task to the left") exists *only* inside local component React state (`useState`).
- Global business state (e.g., "is task ID 4 completed") exists *only* in `Zustand`.

**Logic Boundaries:**
- All heavy date parsing logic (`chrono-node`) is segregated into custom hooks (`hooks/use-task-nlp.ts`) so the component UI code remains focused entirely on presentation and physics rendering.

### Requirements to Structure Mapping

**Feature Mapping:**
- **Add Task (NLP parsing):** Handled via `src/hooks/use-task-nlp.ts` and submitted to `src/lib/store.ts`.
- **List Interaction & Filtering:** Driven directly by derived state selectors in `src/lib/store.ts`.
- **Physics-based Animations:** Strict boundary mapped to `src/components/animated/` using configs from `src/lib/physics-configs.ts`.
- **Theme Toggling (Dark/Light):** Handled globally via `next-themes` wrapped in `src/app/layout.tsx`.

### File Organization Patterns

**Source Organization:**
- Purely presentation elements (buttons, inputs) stay in `components/ui`.
- Elements that *move* dynamically based on state exist exclusively in `components/animated`.

**Development Workflow Integration:**
- Because there is no backend compilation, `npm run dev` yields the entire operational stack instantly via TurboPack (Next.js 16).
- Deployments require zero environment variables as there are no external integrations. Production builds run standard standard Next static unoptimized outputs.

## Architecture Validation Results

### Coherence Validation ✅

**Decision Compatibility:**
Next.js 16 App Router (running purely client-side components) integrates seamlessly with Zustand for atomic state updates, avoiding the re-render cascades that would typically break Framer Motion's `AnimatePresence` layout calculations.

**Pattern Consistency:**
The strict separation of `components/ui` (shadcn base) and `components/animated` (physics wrappers) ensures standard React developers won't accidentally destroy custom spring configurations.

**Structure Alignment:**
The structure natively supports the required 0ms latency by eliminating API boundaries entirely and relying on Zustand's `persist` middleware.

### Requirements Coverage Validation ✅

**Epic/Feature Coverage:**
All 8 core capabilities (NLP Add, Swipe Complete, Physics Delete, Filtering, Theming, Empty States, Undo Toasts) are mapped directly to specific component boundaries.

**Functional Requirements Coverage:**
FR1-FR15 are completely satisfied by the client-side architecture without requiring external dependencies.

**Non-Functional Requirements Coverage:**
- **Performance:** 60fps unlocked by moving physics off the main thread where possible and avoiding React Context.
- **Accessibility:** Radix primitives maintain ARIA compliance while Framer handles the visual layer.

### Implementation Readiness Validation ✅

**Decision Completeness:**
All critical dependencies (`zustand`, `framer-motion`, `chrono-node`, `sonner`) are identified with specific functional purposes.

**Structure Completeness:**
The exact Next.js `src/` directory tree is defined, explicitly mapping out where state (`lib/store.ts`) and physics (`lib/physics-configs.ts`) reside.

**Pattern Completeness:**
Clear anti-patterns (e.g., inline math for springs, direct array mutation) are documented to prevent AI agent hallucinations during implementation.

### Architecture Completeness Checklist

**✅ Requirements Analysis**
- [x] Project context thoroughly analyzed
- [x] Scale and complexity assessed
- [x] Technical constraints identified
- [x] Cross-cutting concerns mapped

**✅ Architectural Decisions**
- [x] Critical decisions documented with versions
- [x] Technology stack fully specified
- [x] Integration patterns defined
- [x] Performance considerations addressed

**✅ Implementation Patterns**
- [x] Naming conventions established
- [x] Structure patterns defined
- [x] Communication patterns specified
- [x] Process patterns documented

**✅ Project Structure**
- [x] Complete directory structure defined
- [x] Component boundaries established
- [x] Integration points mapped
- [x] Requirements to structure mapping complete

### Architecture Readiness Assessment

**Overall Status:** READY FOR IMPLEMENTATION

**Confidence Level:** High. The extremely constrained scope eliminates 90% of standard web application failure points (database connections, auth states, API latency).

**Key Strengths:**
- Ultra-low latency architecture utilizing client-side Zustand persistence.
- Complete separation of basic UI from physics-engine animation components protecting the "wow" factor.
- Pre-defined Next 16 Turbopack foundation guaranteeing fast iteration during 'Cookbook' component tweaking.

**Areas for Future Enhancement:**
- Abstraction of `use-task-nlp.ts` into a dedicated web worker if input processing becomes exceptionally heavy.
- Exporting the entire `/components/animated` directory into an internal npm package.

### Implementation Handoff

**AI Agent Guidelines:**
- Follow all architectural decisions exactly as documented.
- Use pattern separation consistently between `ui/` and `animated/` components.
- Rely solely on Zustand, refusing direct React Context implementations for list tracking.

**First Implementation Priority:**
`npx create-next-app@latest ./ --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm`

