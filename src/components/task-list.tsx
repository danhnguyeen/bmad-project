"use client";

import { AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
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
  const filter = useTaskStore((s) => s.filter);
  const pendingFocusTaskId = useRef<string | null>(null);
  const [announcement, setAnnouncement] = useState("");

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
    const taskLabel = tasks[currentIndex]?.text;
    if (currentIndex !== -1) {
      pendingFocusTaskId.current =
        tasks[currentIndex + 1]?.id ?? tasks[currentIndex - 1]?.id ?? null;
    }

    const snapshot = deleteTask(id);
    if (!snapshot) return;
    if (taskLabel) setAnnouncement(`Task deleted: ${taskLabel}`);

    toast("Task deleted", {
      duration: 5000,
      action: {
        label: "Undo",
        onClick: () => {
          restoreTask(snapshot);
          pendingFocusTaskId.current = snapshot.task.id;
          setAnnouncement(`Task restored: ${snapshot.task.text}`);
          toast.dismiss();
        },
      },
    });
  };

  const handleToggle = (id: string) => {
    const taskIndex = tasks.findIndex((task) => task.id === id);
    const task = tasks[taskIndex];
    if (!task) return;

    if (filter !== "all") {
      pendingFocusTaskId.current =
        tasks[taskIndex + 1]?.id ?? tasks[taskIndex - 1]?.id ?? null;
    }

    toggleTask(id);
    setAnnouncement(
      task.completed
        ? `Task marked active: ${task.text}`
        : `Task completed: ${task.text}`
    );
  };

  return (
    <>
      <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {announcement}
      </p>
      <ul
        className="relative w-full"
        aria-label="Task list"
      >
        <AnimatePresence initial={false} mode="popLayout">
          {tasks.map((task) => (
            <PhysicsListItem
              key={task.id}
              task={task}
              onToggle={handleToggle}
              onDelete={handleDelete}
            />
          ))}
        </AnimatePresence>
      </ul>
    </>
  );
}
