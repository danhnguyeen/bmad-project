"use client";

import { AnimatePresence, motion } from "framer-motion";
import { InteractiveEmptyState } from "@/components/interactive-empty-state";
import { TaskFilters } from "@/components/task-filters";
import { TaskInput } from "@/components/task-input";
import { TaskList } from "@/components/task-list";
import { ThemeToggle } from "@/components/theme-toggle";
import { createVisibleTasksSelector, useTaskStore } from "@/lib/store";
import { springConfig } from "@/lib/physics-configs";
import { useMemo } from "react";

const emptyMessageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
};

export default function Home() {
  const tasks = useTaskStore((s) => s.tasks);
  const filter = useTaskStore((s) => s.filter);
  const setFilter = useTaskStore((s) => s.setFilter);
  const visibleTasksSelector = useMemo(() => createVisibleTasksSelector(), []);
  const visibleTasks = useTaskStore(visibleTasksSelector);
  const hasTasks = tasks.length > 0;
  const hasVisibleTasks = visibleTasks.length > 0;
  const filteredEmptyMessage =
    filter === "active"
      ? "No active tasks."
      : filter === "completed"
        ? "No completed tasks."
        : "No tasks.";

  return (
    <div className="relative flex min-h-screen justify-center bg-gray-100 font-todo dark:bg-zinc-950">
      <div className="absolute right-4 top-4 sm:right-6 sm:top-6">
        <ThemeToggle />
      </div>
      <main className="mx-auto w-full max-w-2xl px-4 py-10 sm:px-6">
        <h1 className="mb-4 text-center text-3xl font-semibold text-zinc-950 dark:text-zinc-50">
          To Do List
        </h1>
        <div className="mt-6 w-full">
          <div className="rounded-lg bg-white p-6 shadow-md dark:bg-zinc-900 dark:shadow-xl">
            <div className="w-full">
              <TaskInput />
            </div>
            {hasTasks ? (
              <div className="mt-4 w-full">
                <TaskFilters value={filter} onChange={setFilter} />
              </div>
            ) : null}
            <motion.div
              layout
              transition={{ layout: { type: "spring", stiffness: 150, damping: 25 } }}
              className="mt-6 w-full overflow-hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                {hasTasks && hasVisibleTasks ? (
                  <motion.div
                    key="list"
                    initial={false}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="w-full"
                  >
                    <TaskList tasks={visibleTasks} />
                  </motion.div>
                ) : hasTasks ? (
                  <motion.div
                    key="empty-filter"
                    variants={emptyMessageVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={{ duration: 0.2 }}
                    className="flex min-h-[52px] w-full items-center py-4"
                  >
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                      {filteredEmptyMessage}
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="empty-state"
                    initial={false}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="w-full"
                  >
                    <InteractiveEmptyState />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
