---
stepsCompleted: [1, 2, 3, 4]
inputDocuments:
  - _bmad-output/planning-artifacts/prd/index.md
  - _bmad-output/planning-artifacts/architecture/index.md
  - _bmad-output/planning-artifacts/ux-design-specification/index.md
---

# bmad-project - Epic Breakdown

## Overview

This document provides the complete epic and story breakdown for bmad-project, decomposing the requirements from the PRD, UX Design if it exists, and Architecture requirements into implementable stories.

## Requirements Inventory

### Functional Requirements

- FR1: Users can input task descriptive text through a primary input field.
- FR2: The system can extract implied temporal data (dates and times) written naturally within the task text.
- FR3: Users can submit a new task and see it immediately reflected in the list without explicit save loading states.
- FR4: Users can explicitly trigger a "complete" status on an active task.
- FR5: Users can reverse the "complete" status, returning a task to active state.
- FR6: Users can explicitly trigger a "delete" action to permanently remove a task.
- FR7: Users can undo a "delete" action within a temporary time window immediately following the deletion.
- FR8: The system can persistently store the user's task states locally between browser sessions without requiring account creation.
- FR9: Users can filter the visible list to display only tasks in the active state.
- FR10: Users can filter the visible list to display only tasks in the completed state.
- FR11: Users can clear all filters to display all tasks (active and completed) simultaneously.
- FR12: The system can present a distinct communicative view (an "empty state") when the active task list contains zero items.
- FR13: Users can explicitly toggle between distinct light and dark visual themes.
- FR14: The system can automatically adjust or disable complex animations based on the user's operating system "reduced motion" preferences.
- FR15: Users can fully navigate and interact with all task state changes using standard keyboard focus and input controls.

### NonFunctional Requirements

- NFR1: Animation Fluidity - All physics-based animations must consistently render at 60 fps without stutter on a standard mobile device.
- NFR2: Interaction to Next Paint (INP) - Visual feedback to user interaction must occur in < 50ms.
- NFR3: Latency - The delay between a user action and visual interface updating must be 0ms (no loading states).
- NFR4: Screen Reader Support - All dynamic state changes must reliably announce their outcomes to standard screen reader software via ARIA live regions.
- NFR5: Lighthouse Scoring - The application must maintain a baseline Lighthouse Accessibility score of 95 or higher upon Lighthouse audits.
- NFR6: Keyboard Parity - Every distinct function achievable via pointer interaction must be achievable via keyboard navigation, with distinct and obvious focus states.

### Additional Requirements

**Starter & Tech Stack:**
- Starter Template Required: Standard Next.js + shadcn/ui + Framer Motion (first implementation story).
- Core Technologies: Next.js App Router, TypeScript, Tailwind CSS, `framer-motion`, `chrono-node`, `next-themes`, `sonner`.
- State Management: `zustand` with `persist` middleware. Task schema: `{ id: string, text: string, completed: boolean, createdAt: timestamp }`. Tasks stored as contiguous array (immutable updates for AnimatePresence).

**Implementation Patterns:**
- Physics configs abstracted in `lib/physics-configs.ts`; no inline spring values.
- Framer Motion variant naming: `initial`, `animate`, `exit`, `hover`, `tap`.
- Component structure: `components/ui/` for shadcn primitives; `components/animated/` for physics-wrapped components.
- Use `useReducedMotion()` for `prefers-reduced-motion` fallbacks.

**UX Patterns:**
- Primary input auto-focused on load; Enter submits without secondary click.
- Destructive actions: zero confirmation, Undo toast via Sonner with `aria-live="polite"`.
- Physical affordance: `whileTap` scale (0.95/0.9) on interactive elements.
- Empty state: interactive tutorial with typography and subtle looping motion directing to input.

**Infrastructure & UX:**
- Hosting: Vercel or static edge (Cloudflare Pages, Netlify).
- Responsive: Content-Centric Column (`max-w-2xl`). Touch targets min `44x44px`. Breakpoints `sm` (640px), `md` (768px).
- Accessibility: WCAG 2.1 AA. `prefers-reduced-motion` fallback. Color contrast > 7:1. Focus rings via `:focus-visible`.
- SEO: Basic meta tags and Open Graph for demo link sharing.

### FR Coverage Map

FR1: Epic 1 - Input task text through primary input field
FR2: Epic 1 - Extract natural language temporal data from task text
FR3: Epic 1 - Submit task and see it reflected in list immediately (0ms)
FR4: Epic 2 - Trigger complete status on active task
FR5: Epic 2 - Reverse complete status to active
FR6: Epic 2 - Trigger delete to permanently remove task
FR7: Epic 2 - Undo delete within temporary time window
FR8: Epic 2 - Persist task state locally across sessions
FR9: Epic 3 - Filter to show only active tasks
FR10: Epic 3 - Filter to show only completed tasks
FR11: Epic 3 - Clear filters to show all tasks
FR12: Epic 1 - Empty state when no active tasks
FR13: Epic 4 - Toggle between light and dark theme
FR14: Epic 4 - Respect reduced motion preferences
FR15: Epic 4 - Full keyboard navigation and interaction

## Epic List

### Epic 1: Foundation & Task Entry
Users can open the app and add tasks that appear immediately in a list.
**FRs covered:** FR1, FR2, FR3, FR12

### Epic 2: Task Lifecycle & Persistence
Users can complete, uncomplete, delete (with undo), and have their tasks persist across sessions.
**FRs covered:** FR4, FR5, FR6, FR7, FR8

### Epic 3: List View & Filtering
Users can filter their view to see active, completed, or all tasks.
**FRs covered:** FR9, FR10, FR11

### Epic 4: Themes & Accessibility
Users can personalize with light/dark theme and use the app fully via keyboard with reduced motion support.
**FRs covered:** FR13, FR14, FR15

---

## Epic 1: Foundation & Task Entry

Users can open the app and add tasks that appear immediately in a list.

### Story 1.1: Initialize Project with Next.js, shadcn/ui, and Framer Motion

As a developer,
I want a clean Next.js project with shadcn/ui and Framer Motion configured,
So that I have the correct foundation for building the task app with physics-based animations.

**Acceptance Criteria:**

**Given** an empty or new project directory
**When** I run the starter initialization commands (create-next-app, shadcn init, npm install framer-motion chrono-node next-themes sonner)
**Then** the project has Next.js App Router, TypeScript, Tailwind CSS, ESLint, and src directory structure
**And** shadcn/ui is initialized with default config
**And** framer-motion, chrono-node, next-themes, and sonner are installed

### Story 1.2: Configure Zustand Store with Task Schema and Persistence

As a user,
I want my tasks to be stored and retrieved,
So that the app can display and persist my task data across sessions.

**Acceptance Criteria:**

**Given** the project is initialized
**When** the Zustand store is configured
**Then** tasks are stored as an array of objects with schema: `{ id: string, text: string, completed: boolean, createdAt: number }`
**And** the persist middleware is configured for localStorage
**And** state updates return new array references (immutability)
**And** `lib/physics-configs.ts` exists with exported spring configurations

### Story 1.3: Primary Task Input with Natural Language Date Extraction

As a user,
I want to type task text in a primary input and have dates/times extracted naturally,
So that I can write "Buy milk tomorrow" and the system understands the temporal context.

**Acceptance Criteria:**

**Given** the app is loaded
**When** the page renders
**Then** the primary input is auto-focused
**And** pressing Enter submits the task without a separate submit button
**Given** I type text containing natural language dates (e.g., "Review PR tomorrow", "Meeting at 3pm")
**When** I submit the task
**Then** chrono-node extracts any implied dates/times (stored for future use; display optional for MVP)

### Story 1.4: Task List Display with Immediate Add Reflection

As a user,
I want to see my tasks in a list immediately after submitting,
So that there is zero perceived delay between adding and seeing my task.

**Acceptance Criteria:**

**Given** I have submitted a task
**When** the submit completes
**Then** the task appears in the list instantly (0ms latency, no loading spinner)
**And** the input clears and remains focused for the next task
**And** tasks are displayed in a content-centric column layout (max-w-2xl)

### Story 1.5: Empty State When No Tasks

As a user,
I want a clear, welcoming view when I have no tasks,
So that I understand what to do next rather than seeing a blank list.

**Acceptance Criteria:**

**Given** the task list has zero items
**When** the list view renders
**Then** a distinct empty state is displayed instead of an empty list
**And** the empty state uses typography and subtle motion to direct attention to the primary input
**And** the empty state does not display when tasks exist

---

## Epic 2: Task Lifecycle & Persistence

Users can complete, uncomplete, delete (with undo), and have their tasks persist across sessions.

### Story 2.1: Complete and Uncomplete Task Toggle

As a user,
I want to mark tasks complete and reverse that action,
So that I can track what's done and change my mind if needed.

**Acceptance Criteria:**

**Given** I have an active task in the list
**When** I trigger the complete action (checkbox, swipe, or keyboard)
**Then** the task moves to completed state with physics-based animation
**And** the animation uses variants (initial, animate, exit) and spring config from `lib/physics-configs.ts`
**Given** I have a completed task
**When** I trigger the uncomplete action
**Then** the task returns to active state with animation

### Story 2.2: Delete Task with Undo Toast

As a user,
I want to delete a task and optionally undo that deletion,
So that I can remove tasks quickly without confirmation dialogs, but recover mistakes.

**Acceptance Criteria:**

**Given** I have a task in the list
**When** I trigger the delete action
**Then** the task is removed optimistically with physics-based exit animation
**And** no confirmation modal is shown
**And** a toast appears via Sonner with "Task removed" and an "Undo" button
**And** the toast has aria-live="polite" for screen reader announcement
**Given** I have just deleted a task and the undo toast is visible
**When** I click/tap "Undo" within the temporary time window
**Then** the task is restored to the list
**And** the toast dismisses

### Story 2.3: Persistence Across Sessions

As a user,
I want my tasks to survive browser refresh and new sessions,
So that I don't lose my work when I close or reload the tab.

**Acceptance Criteria:**

**Given** I have added, completed, or deleted tasks
**When** I refresh the page or close and reopen the browser
**Then** my task list state is restored from localStorage
**And** completed status and task order are preserved

### Story 2.4: Visual Polish for Task Lifecycle UI

As a user,
I want the task lifecycle interface to match the design of the todo.html reference,
So that the app looks clean, familiar, and visually cohesive.

**Design Reference:** `/Users/danhnguyen/Downloads/todo.html` — gray background, white card with shadow and rounded corners, blue accent for primary actions, red for delete, bordered list rows, line-through for completed.

**Acceptance Criteria:**

**Given** I view the app in light mode
**When** I see the main layout
**Then** the design matches the todo.html reference (gray page background, white card with shadow, centered column, blue/red accents).

**Given** I view the app in dark mode
**When** I see the main layout
**Then** equivalent dark surfaces and contrast are used (dark background, elevated card, adjusted accents).

**Given** interactive controls are visible (input, complete toggle, delete trigger, undo action)
**When** I use keyboard or pointer
**Then** all controls retain minimum 44x44 touch targets and visible `focus-visible` rings
**And** state changes remain immediately perceivable without introducing loading states.

**Given** reduced-motion is enabled
**When** lifecycle state visuals update
**Then** visual polish enhancements degrade safely without removing functional parity or accessibility feedback.

---

## Epic 3: List View & Filtering

Users can filter their view to see active, completed, or all tasks.

### Story 3.1: Filter Controls for Active, Completed, and All

As a user,
I want to filter the visible list by task status,
So that I can focus on active work or review completed items.

**Acceptance Criteria:**

**Given** I have both active and completed tasks
**When** I select the "Active" filter
**Then** only active tasks are displayed
**When** I select the "Completed" filter
**Then** only completed tasks are displayed
**When** I select the "All" filter or clear filters
**Then** all tasks (active and completed) are displayed
**And** filter state is visually indicated

### Story 3.2: Filtered List Rendering

As a user,
I want the list to update immediately when I change filters,
So that filtering feels instant and responsive.

**Acceptance Criteria:**

**Given** I have applied a filter
**When** the filter changes
**Then** the list re-renders to show only matching tasks
**And** layout transitions use AnimatePresence for smooth enter/exit
**And** no full page reload occurs

---

## Epic 4: Themes & Accessibility

Users can personalize with light/dark theme and use the app fully via keyboard with reduced motion support.

### Story 4.1: Light and Dark Theme Toggle

As a user,
I want to switch between light and dark visual themes,
So that I can use the app comfortably in different lighting conditions.

**Acceptance Criteria:**

**Given** the app is displayed
**When** I use the theme toggle control
**Then** the interface switches between distinct light and dark themes
**And** the theme is driven by Tailwind CSS variables (next-themes integration)
**And** the selected preference persists across sessions

### Story 4.2: Reduced Motion Support

As a user who prefers reduced motion,
I want complex animations to be simplified or disabled when my OS requests it,
So that I can use the app without discomfort from motion.

**Acceptance Criteria:**

**Given** the user's OS has "Reduce Motion" enabled
**When** any animation would play (complete, delete, list transitions)
**Then** Framer Motion's useReducedMotion() is used to degrade to instant snaps or simple opacity fades
**And** no complex spring or layout physics run
**And** the UI remains fully functional

### Story 4.3: Full Keyboard Navigation and Focus Management

As a keyboard user,
I want to operate the entire app without a mouse,
So that I can add, complete, delete, and filter tasks using only the keyboard.

**Acceptance Criteria:**

**Given** I am using the app with keyboard only
**When** I Tab through interactive elements
**Then** all interactive elements (input, checkboxes, delete, filter buttons, theme toggle) receive focus in logical order
**And** focus rings are visible via :focus-visible (Tailwind focus-visible:ring-2)
**And** Enter/Space completes or activates focused controls; Backspace or Delete removes tasks
**And** dynamic state changes (add, complete, delete) are announced via ARIA live regions to screen readers
