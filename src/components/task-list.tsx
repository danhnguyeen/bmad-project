"use client";

import { AnimatePresence } from "framer-motion";
import { useEffect, useRef } from "react";
import { toast } from "sonner";
import { PhysicsListItem } from "@/components/animated/physics-list-item";
import type { Task } from "@/lib/store";
import { useTaskStore } from "@/lib/store";

type TaskListProps = {
  tasks: Task[];
};

export function TaskList({ tasks }: TaskListProps) {
  const toggleTask = useTaskStore((s) => s.toggleTask);
  const deleteTask = useTaskStore((s) => s.deleteTask);
  const restoreTask = useTaskStore((s) => s.restoreTask);
  const pendingFocusTaskId = useRef<string | null>(null);

  useEffect(() => {
    if (!pendingFocusTaskId.current) return;

    const targetId = pendingFocusTaskId.current;
    pendingFocusTaskId.current = null;
    queueMicrotask(() => {
      const target = document.querySelector<HTMLButtonElement>(
        `[data-task-delete-id="${targetId}"]`
      );
      target?.focus();
    });
  }, [tasks]);

  const handleDelete = (id: string) => {
    const currentIndex = tasks.findIndex((task) => task.id === id);
    if (currentIndex !== -1) {
      pendingFocusTaskId.current =
        tasks[currentIndex + 1]?.id ?? tasks[currentIndex - 1]?.id ?? null;
    }

    const snapshot = deleteTask(id);
    if (!snapshot) return;

    toast("Task deleted", {
      duration: 5000,
      action: {
        label: "Undo",
        onClick: () => {
          restoreTask(snapshot);
          pendingFocusTaskId.current = snapshot.task.id;
          toast.dismiss();
        },
      },
    });
  };

  return (
    <ul className="w-full space-y-2" aria-label="Task list">
      <AnimatePresence initial={false}>
        {tasks.map((task) => (
          <PhysicsListItem
            key={task.id}
            task={task}
            onToggle={toggleTask}
            onDelete={handleDelete}
          />
        ))}
      </AnimatePresence>
    </ul>
  );
}
