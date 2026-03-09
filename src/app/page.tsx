"use client";

import { InteractiveEmptyState } from "@/components/interactive-empty-state";
import { TaskInput } from "@/components/task-input";
import { TaskList } from "@/components/task-list";
import { useTaskStore } from "@/lib/store";

export default function Home() {
  const tasks = useTaskStore((s) => s.tasks);
  const hasTasks = tasks.length > 0;

  return (
    <div className="flex min-h-screen justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="w-full max-w-2xl px-4 py-12 sm:px-6">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
          Tasks
        </h1>
        <div className="mt-6 w-full">
          <TaskInput />
        </div>
        <div className="mt-6 w-full">
          {hasTasks ? (
            <TaskList tasks={tasks} />
          ) : (
            <InteractiveEmptyState />
          )}
        </div>
      </main>
    </div>
  );
}
