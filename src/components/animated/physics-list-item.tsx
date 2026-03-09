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
      className="min-h-11 rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
      data-reduced-motion={isReducedMotion}
    >
      <div className="flex items-center gap-3">
        <AnimatedCheckbox
          checked={task.completed}
          onToggle={() => onToggle(task.id)}
          label={`Complete ${task.text}`}
        />
        <span
          className={
            task.completed
              ? "flex-1 text-zinc-500 line-through dark:text-zinc-400"
              : "flex-1"
          }
        >
          {task.text}
        </span>
        <motion.button
          type="button"
          aria-label={`Delete ${task.text}`}
          data-task-delete-id={task.id}
          variants={controlVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          whileHover={isReducedMotion ? undefined : "hover"}
          whileTap={isReducedMotion ? undefined : "tap"}
          transition={springConfig.tap}
          onClick={() => onDelete(task.id)}
          className="rounded border border-zinc-300 px-2 py-1 text-xs text-zinc-700 outline-none ring-offset-2 transition-colors hover:bg-zinc-100 focus-visible:ring-2 focus-visible:ring-zinc-500 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-900"
        >
          Delete
        </motion.button>
      </div>
    </motion.li>
  );
}
