"use client";

import { useLayoutEffect } from "react";
import { useTaskStore } from "@/lib/store";

/**
 * Rehydrates the persisted task store on the client.
 * Must be mounted in a client component to avoid Next.js hydration mismatch.
 */
export function StoreHydration() {
  useLayoutEffect(() => {
    useTaskStore.persist.rehydrate();
  }, []);
  return null;
}
