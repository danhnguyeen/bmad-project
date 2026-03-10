"use client";

import { cn } from "@/lib/utils";
import type { TaskFilter } from "@/lib/store";

type TaskFiltersProps = {
  value: TaskFilter;
  onChange: (filter: TaskFilter) => void;
};

const FILTER_OPTIONS: Array<{ label: string; value: TaskFilter }> = [
  { label: "All", value: "all" },
  { label: "Active", value: "active" },
  { label: "Completed", value: "completed" },
];

export function TaskFilters({ value, onChange }: TaskFiltersProps) {
  return (
    <div
      role="group"
      aria-label="Task filters"
      className="inline-flex items-center gap-1 rounded-lg border border-gray-200 bg-gray-50 p-1 dark:border-zinc-700 dark:bg-zinc-800/50"
    >
      {FILTER_OPTIONS.map((option) => {
        const isActive = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            aria-pressed={isActive}
            className={cn(
              "shrink-0 rounded-md px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-blue-400 dark:focus-visible:ring-offset-zinc-900",
              isActive
                ? "bg-blue-500 text-white hover:bg-blue-600 dark:bg-blue-500 dark:hover:bg-blue-600"
                : "text-zinc-600 hover:bg-gray-200 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-700 dark:hover:text-zinc-50"
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
