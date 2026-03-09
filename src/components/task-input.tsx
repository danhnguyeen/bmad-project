"use client";

import { useRef, useEffect, useCallback } from "react";
import { Input } from "@/components/ui/input";
import { useTaskStore } from "@/lib/store";
import { useTaskNLP } from "@/hooks/use-task-nlp";

export function TaskInput() {
  const formRef = useRef<HTMLFormElement>(null);
  const addTask = useTaskStore((s) => s.addTask);
  const { parseTask } = useTaskNLP();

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
      input.value = "";
      input.focus();
    },
    [addTask, parseTask]
  );

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="w-full">
      <Input
        type="text"
        placeholder="Add a task…"
        aria-label="Add a task"
      />
    </form>
  );
}
