// Export named configs—do NOT use inline spring values elsewhere
export const springConfig = {
  bouncy: { type: "spring" as const, stiffness: 400, damping: 25 },
  gentle: { type: "spring" as const, stiffness: 200, damping: 30 },
  exit: { type: "spring" as const, stiffness: 300, damping: 30 },
  tap: { type: "spring" as const, stiffness: 500, damping: 30 },
  hover: { type: "spring" as const, stiffness: 400, damping: 25 },
} as const;
