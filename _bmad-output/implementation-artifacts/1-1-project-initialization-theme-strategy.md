# Story 1.1: Initialize Project with Next.js, shadcn/ui, and Framer Motion

Status: review

<!-- Note: Validation is optional. Run validate-create-story for quality check before dev-story. -->

## Story

As a developer,
I want a clean Next.js project with shadcn/ui and Framer Motion configured,
so that I have the correct foundation for building the task app with physics-based animations.

## Acceptance Criteria

1. **Given** an empty or new project directory
   **When** I run the starter initialization commands (create-next-app, shadcn init, npm install framer-motion chrono-node next-themes sonner)
   **Then** the project has Next.js App Router, TypeScript, Tailwind CSS, ESLint, and src directory structure
   **And** shadcn/ui is initialized with default config
   **And** framer-motion, chrono-node, next-themes, and sonner are installed

## Tasks / Subtasks

- [x] Task 1: Initialize Next.js core (AC: #1)
  - [x] Run create-next-app with required flags
  - [x] Verify TypeScript, Tailwind, ESLint, App Router, src-dir, import alias
- [x] Task 2: Initialize shadcn/ui (AC: #1)
  - [x] Run shadcn init
  - [x] Verify components.json and Tailwind config integration
- [x] Task 3: Install physics and UX libraries (AC: #1)
  - [x] Install framer-motion, chrono-node, next-themes, sonner
  - [x] Verify package.json dependencies

## Dev Notes

### Architecture Compliance

- **Starter choice:** Standard Next.js + shadcn/ui + Framer Motion (per architecture). Do NOT use T3 Stack or other boilerplates—they add backend/auth bloat.
- **Rationale:** Custom micro-interactions require owning the component code. shadcn gives us unstyled primitives; we will wrap them with Framer Motion physics.

### Exact Initialization Commands

```bash
# 1. Initialize Next.js core (run from project root; use . for current dir or subfolder name for new)
npx create-next-app@latest ./ --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm

# 2. Initialize shadcn/ui (run AFTER create-next-app, from project root)
npx shadcn@latest init -d

# 3. Add physics & UX libraries
npm install framer-motion chrono-node next-themes sonner
```

**If create-next-app prompts:** Use `--yes` if available, or accept recommended defaults (TypeScript, ESLint, Tailwind, App Router, Turbopack, src directory, @/* alias).

**If existing files conflict:** If project root has conflicting package.json or src/, either use a fresh subfolder for the app or resolve conflicts manually. The architecture expects the app at project root with `src/app`, `src/components`, `src/lib`.

### Project Structure Notes

- Target structure after init:
  - `src/app/` (layout.tsx, page.tsx, globals.css)
  - `src/components/` (will later split into ui/ and animated/)
  - `components.json` (shadcn config)
  - `tailwind.config.ts`, `tsconfig.json`, `next.config.ts`
- Do NOT create `lib/physics-configs.ts` or `store.ts` in this story—those are Story 1.2.
- Do NOT add any custom components yet.

### Library Versions & Compatibility

| Package | Version | Notes |
|---------|---------|-------|
| Next.js | 15.x (via create-next-app@latest) | App Router, Turbopack default |
| framer-motion | v11.x | If peer dep errors with React 19, use `npm install framer-motion --legacy-peer-deps` |
| chrono-node | latest | Client-side NLP date parsing |
| next-themes | latest | Theme toggle (dark/light) |
| sonner | v1.x | Toast/undo notifications |

**Framer Motion + Next.js 15/React 19:** Known compatibility issues exist. If `npm install framer-motion` fails with ERESOLVE, add `--legacy-peer-deps`. The architecture requires framer-motion (not "motion" library) for AnimatePresence and layoutId.

### shadcn/ui Init

- Use `npx shadcn@latest init` for existing Next.js project.
- The `-d` flag uses defaults (if supported). If not, select: New York style, Zinc slate, CSS variables, Tailwind, @/ alias.
- Do NOT add components (button, checkbox, etc.) in this story.

### References

- [Source: _bmad-output/planning-artifacts/architecture/starter-template-evaluation.md] — Exact commands and rationale
- [Source: _bmad-output/planning-artifacts/architecture/implementation-patterns-consistency-rules.md] — Future patterns (physics-configs, variant naming)
- [Source: _bmad-output/planning-artifacts/architecture/project-structure-boundaries.md] — Target directory structure
- [Source: _bmad-output/planning-artifacts/epics.md] — Story 1.1 acceptance criteria
- [Next.js create-next-app](https://nextjs.org/docs/app/api-reference/cli/create-next-app) — CLI options
- [shadcn/ui Installation](https://ui.shadcn.com/docs/installation/next) — Init for Next.js

## Dev Agent Record

### Agent Model Used

Cursor / Auto (bmad-bmm-dev-story)

### Debug Log References

- create-next-app refused to run in project root due to existing folders (.agent, .cursor, etc.); created in `nextapp` subfolder and moved files to root
- shadcn init -d added button component; removed per story requirement "Do NOT add components"
- Next.js 16 + Tailwind v4 (postcss-based); no tailwind.config.ts (v4 uses globals.css)

### Completion Notes List

- Next.js 16.1.6 with App Router, TypeScript, Tailwind v4, ESLint, src directory, @/* alias
- shadcn/ui initialized with components.json, src/lib/utils.ts, globals.css updates; no UI components added
- framer-motion, chrono-node, next-themes, sonner installed and verified in package.json
- Build and lint pass

### File List

- package.json (new)
- package-lock.json (new)
- next.config.ts (new)
- tsconfig.json (new)
- postcss.config.mjs (new)
- eslint.config.mjs (new)
- next-env.d.ts (new)
- .gitignore (new)
- components.json (new)
- src/app/layout.tsx (new)
- src/app/page.tsx (new)
- src/app/globals.css (new)
- src/app/favicon.ico (new)
- src/components/ (new, empty ui/ subfolder)
- src/lib/utils.ts (new)
- public/ (new)

### Change Log

- 2026-03-08: Story 1.1 implementation complete. Next.js, shadcn/ui, physics libraries initialized.
