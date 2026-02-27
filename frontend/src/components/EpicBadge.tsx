import type { Epic } from "@/api/types";

interface EpicBadgeProps {
  epic: Epic | undefined;
  size?: "sm" | "md";
}

export function EpicBadge({ epic, size = "sm" }: EpicBadgeProps) {
  if (!epic) return null;
  const sizeClass = size === "sm" ? "text-xs px-2 py-0.5" : "text-sm px-2.5 py-1";
  return (
    <span
      className={`inline-block rounded-full font-medium ${sizeClass}`}
      style={{ backgroundColor: epic.color + "22", color: epic.color }}
    >
      {epic.name}
    </span>
  );
}
