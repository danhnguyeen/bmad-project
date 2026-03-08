# Project Structure & Boundaries

## Complete Project Directory Structure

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

## Architectural Boundaries

**Component Boundaries:**
- The root `page.tsx` acts purely as a layout arrangement container. It does NOT manage task state.
- `AnimatedListContainer` handles the `AnimatePresence` tracking for the array.
- `AnimatedTaskItem` receives `task` data via props and handles its own distinct local physics variations based on state, triggering global updates back to `Zustand` via callbacks mapped to `store.ts`.

**State Boundaries:**
- UI specific ephemeral state (e.g., "is the user currently dragging this specific task to the left") exists *only* inside local component React state (`useState`).
- Global business state (e.g., "is task ID 4 completed") exists *only* in `Zustand`.

**Logic Boundaries:**
- All heavy date parsing logic (`chrono-node`) is segregated into custom hooks (`hooks/use-task-nlp.ts`) so the component UI code remains focused entirely on presentation and physics rendering.

## Requirements to Structure Mapping

**Feature Mapping:**
- **Add Task (NLP parsing):** Handled via `src/hooks/use-task-nlp.ts` and submitted to `src/lib/store.ts`.
- **List Interaction & Filtering:** Driven directly by derived state selectors in `src/lib/store.ts`.
- **Physics-based Animations:** Strict boundary mapped to `src/components/animated/` using configs from `src/lib/physics-configs.ts`.
- **Theme Toggling (Dark/Light):** Handled globally via `next-themes` wrapped in `src/app/layout.tsx`.

## File Organization Patterns

**Source Organization:**
- Purely presentation elements (buttons, inputs) stay in `components/ui`.
- Elements that *move* dynamically based on state exist exclusively in `components/animated`.

**Development Workflow Integration:**
- Because there is no backend compilation, `npm run dev` yields the entire operational stack instantly via TurboPack (Next.js 16).
- Deployments require zero environment variables as there are no external integrations. Production builds run standard standard Next static unoptimized outputs.
