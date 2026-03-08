# Responsive Design & Accessibility

## Responsive Strategy

The application employs a "Content-Centric Column" strategy. Rather than filling desktop screens with unnecessary sidebars or grid layouts to utilize white space, the task list is constrained to a focused, centralized column (e.g., `max-w-2xl`). 

- **Desktop:** The generous surrounding whitespace acts as a premium framing element.
- **Mobile/Touch:** The transition to mobile is entirely 1:1. The sole responsive shift is ensuring touch targets (like the custom checkbox) scale or possess invisible padding to maintain a minimum `44x44px` interactive area for fat-finger ergonomics. 
- **Physics Parity:** Spring configurations (stiffness/damping) must feel identical whether triggered by a desktop mouse click or a mobile touch event.

## Breakpoint Strategy

We will utilize standardized Tailwind CSS breakpoints to avoid over-engineering the CSS payload:
- **`sm` (640px):** Foundation for mobile adjustments (padding reductions).
- **`md` (768px):** Primary breakpoint where the layout solidifies into its fixed maximum width.

## Accessibility Strategy

The project must strictly adhere to **WCAG 2.1 Level AA** compliance, proving that high-end motion design does not have to come at the cost of accessibility.

- **Reduced Motion (`prefers-reduced-motion`):** If a user's OS requests reduced motion, Framer Motion properties must gracefully degrade. Complex layout springs and scaling "squish" animations must fall back to instant `duration: 0` state snaps or simple opacity cross-fades.
- **Color Contrast:** The monochrome foundation (true black/pure white) mathematically guarantees high contrast (target: `> 7:1` for text).
- **Keyboard Dominance:** The application must be fully operable without a pointing device. 

## Testing Strategy

- **Motion Auditing:** QA must manually toggle OS-level "Reduce Motion" settings (macOS: Accessibility > Display > Reduce Motion) to verify that the UI degrades safely without layout breakage.
- **Screen Reader:** Basic structural testing utilizing VoiceOver (macOS) to ensure custom SVG checkboxes broadcast their `aria-checked` states accurately.
- **Lighthouse:** Guarantee a 100/100 Accessibility score on Chrome Lighthouse audits.

## Implementation Guidelines

- **Focus UI:** Implement focus rings strictly via the `:focus-visible` pseudo-class (via Tailwind's `focus-visible:ring-2`) to ensure keyboard users receive high-visibility rings while mouse/touch users are not subjected to lingering static outlines.
- **Semantic HTML:** Despite heavily customizing visual output, all interactive primitives must begin as semantic HTML (`<button>`, `<input>`) or utilize strict ARIA roles if built from `div`/`svg` primitives.
