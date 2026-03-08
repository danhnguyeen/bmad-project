# Design System Foundation

## 1.1 Design System Choice

**shadcn/ui (powered by Radix UI Primitives) + Tailwind CSS + Framer Motion**

## Rationale for Selection

- **Total Presentational Control:** Because this project is a capability demonstration, it cannot rely on a prescriptive, visually opinionated framework (like Material or Ant Design). shadcn/ui copies the component code directly into our repository, giving us 100% ownership of the presentation layer.
- **Uncompromised Accessibility:** Radix UI primitives under the hood handle complex accessibility requirements (ARIA states, keyboard navigation, focus trapping) right out of the box, ensuring we easily meet our target 95+ Lighthouse Accessibility score.
- **Animation Symbiosis:** Because we own the component source code, we can deeply integrate Framer Motion `AnimatePresence` and custom physics springs directly into the component logic without fighting an NPM package wrapper.

## Implementation Approach

- **Styling:** Strict adherence to Tailwind CSS utility classes for layout, typography, and color tokens, ensuring a highly performant and responsive CSS payload.
- **Behavior:** Radix primitives for interaction logic (e.g., accessible checkboxes, dialogs).
- **Motion:** Framer Motion for all state transitions, utilizing custom spring configurations (`stiffness`, `damping`, `mass`) to achieve the tactile "bloom" and "squish" requirements.

## Customization Strategy

- **Theming:** We will implement a custom Tailwind configuration overriding standard colors with curated Light and Dark mode premium palettes, avoiding generic browser-default blues or reds.
- **Animation Core:** We will extract standard Framer Motion physics configurations into a central `animations.ts` file (The "Cookbook") so that the "squish" and "bloom" math is consistently applied across every component.
