"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { Task } from "@/lib/store";
import { springConfig } from "@/lib/physics-configs";
import { AnimatedCheckbox } from "./animated-checkbox";

type PhysicsListItemProps = {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

const rowVariants: Variants = {
  initial: { opacity: 0, y: 8, scale: 0.99 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -6, scale: 0.99 },
  hover: { scale: 1.01 },
  tap: { scale: 0.99 },
};

const controlVariants: Variants = {
  initial: { scale: 1, opacity: 1 },
  animate: { scale: 1, opacity: 1 },
  exit: { scale: 0.95, opacity: 0 },
  hover: { scale: 1.05 },
  tap: { scale: 0.94 },
};

export function PhysicsListItem({ task, onToggle, onDelete }: PhysicsListItemProps) {
  const prefersReducedMotion = useReducedMotion();
  const isReducedMotion = Boolean(prefersReducedMotion);

  return (
    <motion.li
      layout
      variants={rowVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      whileHover={isReducedMotion ? undefined : "hover"}
      whileTap={isReducedMotion ? undefined : "tap"}
      transition={isReducedMotion ? { duration: 0.15 } : springConfig.gentle}
      className="flex items-center justify-between border-b border-gray-200 px-3 py-3 text-sm text-zinc-900 last:border-b-0 dark:border-zinc-700 dark:text-zinc-100"
      data-reduced-motion={isReducedMotion}
    >
      <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-2">
        <AnimatedCheckbox
          checked={task.completed}
          onToggle={() => onToggle(task.id)}
          label={`Complete ${task.text}`}
        />
        <span
          className={
            task.completed
              ? "min-w-0 flex-1 text-zinc-500 line-through dark:text-zinc-400"
              : "min-w-0 flex-1"
          }
        >
          {task.text}
        </span>
      </label>
      <motion.button
        type="button"
        aria-label={`Delete ${task.text}`}
        data-task-delete-id={task.id}
        data-reduced-motion={isReducedMotion}
        variants={controlVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        whileHover={isReducedMotion ? undefined : "hover"}
        whileTap={isReducedMotion ? undefined : "tap"}
        transition={isReducedMotion ? { duration: 0.1 } : springConfig.tap}
        onClick={() => onDelete(task.id)}
        onKeyDown={(event) => {
          if (event.key === "Delete" || event.key === "Backspace") {
            event.preventDefault();
            onDelete(task.id);
          }
        }}
        className="shrink-0 rounded px-2 py-1 text-sm font-medium text-red-500 outline-none transition-colors hover:bg-red-50 hover:text-red-700 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:hover:bg-red-950/30 dark:hover:text-red-400 dark:focus-visible:ring-blue-400"
      >
        Delete
      </motion.button>
    </motion.li>
  );
}
