"use client";

import { motion, useReducedMotion } from "framer-motion";
import { springConfig } from "@/lib/physics-configs";

export function InteractiveEmptyState() {
  const prefersReducedMotion = useReducedMotion();
  const isReducedMotion = Boolean(prefersReducedMotion);

  return (
    <div className="w-full rounded-lg border border-dashed border-zinc-300 px-4 py-6 text-center dark:border-zinc-800">
      <p className="text-base font-medium text-zinc-900 dark:text-zinc-100">
        Add your first task above
      </p>
      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
        Type a task and press Enter
      </p>

      <div className="mt-4 flex items-center justify-center">
        <motion.div
          aria-hidden="true"
          data-testid="empty-state-motion-indicator"
          data-reduced-motion={isReducedMotion}
          className="h-10 w-10 rounded-full border border-zinc-300 bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900"
          initial={{ opacity: 0.7, y: 0, scale: 1 }}
          animate={
            isReducedMotion
              ? { opacity: 1 }
              : { opacity: [0.6, 1], y: [0, -4], scale: [1, 1.04] }
          }
          transition={
            isReducedMotion
              ? { duration: 0.2 }
              : {
                  ...springConfig.gentle,
                  duration: 1.5,
                  repeat: Number.POSITIVE_INFINITY,
                  repeatType: "reverse",
                }
          }
        />
      </div>
    </div>
  );
}
