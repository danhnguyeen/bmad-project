"use client";

type AnimatedCheckboxProps = {
  checked: boolean;
  onToggle: () => void;
  label: string;
};

export function AnimatedCheckbox({ checked, onToggle, label }: AnimatedCheckboxProps) {
  return (
    <input
      type="checkbox"
      checked={checked}
      onChange={() => onToggle()}
      aria-label={label}
      className="mr-2 h-4 w-4 shrink-0 rounded border-gray-300 text-blue-500 focus:ring-0 focus:outline-none dark:border-zinc-600 dark:text-blue-400"
    />
  );
}
