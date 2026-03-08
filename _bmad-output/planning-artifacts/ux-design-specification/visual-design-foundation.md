# Visual Design Foundation

## Color System

To emphasize the fluidity of the animations, the color palette acts as a stark, high-contrast canvas. 
- **Base Canvas:** True Black (`#000000`) and pure White (`#FFFFFF`) to provide absolute maximum contrast and premium aesthetics (especially on OLED displays).
- **Surface Elevation:** Subtle hex steps (e.g., `#0A0A0A`, `#151515` in dark mode) to denote z-index layering and hover states without relying on heavy shadows.
- **The "Bloom" Accent:** A hyper-saturated primary color (e.g., Electric Violet or Cyan) used *exclusively* for successful state transitions (checking off a task, primary action buttons).
- **Accessibility:** All text-to-background contrast ratios must strictly exceed WCAG AAA standards to maintain the premium, high-legibility feel.

## Typography System

- **Primary Font:** A modern, highly engineered sans-serif (e.g., *Inter* or *Geist*). This provides a technical, clean aesthetic that scales perfectly across devices.
- **Secondary/Meta Font:** A premium monospace font (e.g., *Geist Mono*) reserved specifically for metadata, timestamps, and hotkey indicators (e.g., `[⌘K]`) to appeal directly to the developer/architect user persona.
- **Hierarchy Structure:** Utilizing tight tracking (letter-spacing) on large headers to feel editorial, and exceptionally precise line heights (leading) inside the task list to maintain structural rhythm without feeling cramped.

## Spacing & Layout Foundation

- **Base Unit:** A strict 4px/8px mathematical scale mapping directly to Tailwind's default spacing scale.
- **Layout Principle The "Invisible Container":** Avoiding heavy borders, drop shadows, or distinct "card" backgrounds for the main list structure. The text and interactive elements themselves form the visual structure, creating a lightweight, "invisible" interface.
- **Ergonomics:** While elements may visually appear small and precise, invisible padding must guarantee minimum `44x44px` touch targets for all interactive primitives to ensure flawless mobile interactions.

## Accessibility Considerations

- **Reduced Motion:** While the complex spring physics are the core of the product, robust `prefers-reduced-motion` media queries must be in place. If triggered, animations gracefully degrade to instant state changes or subtle opacity fades.
- **Focus Indicators:** The "Keyboard-First Dominance" principle requires that focus states (e.g., `ring-2 ring-primary`) are highly visible and beautifully integrated into the design, never hidden or removed.
