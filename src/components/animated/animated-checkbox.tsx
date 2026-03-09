"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { springConfig } from "@/lib/physics-configs";

type AnimatedCheckboxProps = {
  checked: boolean;
  onToggle: () => void;
  label: string;
};

const checkboxVariants: Variants = {
  initial: { scale: 1, opacity: 1 },
  animate: { scale: 1, opacity: 1 },
  exit: { scale: 0.95, opacity: 0 },
  hover: { scale: 1.05 },
  tap: { scale: 0.92 },
};

export function AnimatedCheckbox({ checked, onToggle, label }: AnimatedCheckboxProps) {
  const prefersReducedMotion = useReducedMotion();
  const isReducedMotion = Boolean(prefersReducedMotion);

  return (
    <motion.button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={label}
      variants={checkboxVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      whileHover={isReducedMotion ? undefined : "hover"}
      whileTap={isReducedMotion ? undefined : "tap"}
      transition={springConfig.tap}
      onClick={onToggle}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onToggle();
        }
      }}
      className="flex h-11 w-11 items-center justify-center rounded border border-zinc-300 text-zinc-700 outline-none ring-offset-2 transition-colors focus-visible:ring-2 focus-visible:ring-zinc-500 dark:border-zinc-700 dark:text-zinc-200"
    >
      <motion.span
        aria-hidden="true"
        className="text-sm leading-none"
        variants={checkboxVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={springConfig.gentle}
      >
        {checked ? "✓" : ""}
      </motion.span>
    </motion.button>
  );
}
