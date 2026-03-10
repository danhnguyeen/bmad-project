"use client";

import { useRef, useEffect, useCallback, useState } from "react";
import { Input } from "@/components/ui/input";
import { useTaskStore } from "@/lib/store";
import { useTaskNLP } from "@/hooks/use-task-nlp";

export function TaskInput() {
  const formRef = useRef<HTMLFormElement>(null);
  const addTask = useTaskStore((s) => s.addTask);
  const { parseTask } = useTaskNLP();
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    const input = formRef.current?.querySelector<HTMLInputElement>("input");
    input?.focus();
  }, []);

  const handleSubmit = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const input = formRef.current?.querySelector<HTMLInputElement>("input");
      if (!input) return;

      const rawText = input.value;
      if (!rawText.trim()) return;

      const { text, extractedAt } = parseTask(rawText);
      if (!text) return;

      addTask(text, extractedAt);
      setAnnouncement(`Task added: ${text}`);
      input.value = "";
      input.focus();
    },
    [addTask, parseTask]
  );

  return (
    <>
      <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {announcement}
      </p>
      <form ref={formRef} onSubmit={handleSubmit} className="w-full">
        <Input
          type="text"
          placeholder="Add new task"
          aria-label="Add a task"
        />
      </form>
    </>
  );
}
