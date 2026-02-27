"use client";

import type { Epic, Task } from "@/api/types";
import { EpicBadge } from "./EpicBadge";

interface TaskCardProps {
  task: Task;
  epics: Epic[];
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
}

export function TaskCard({ task, epics, onEdit, onDelete }: TaskCardProps) {
  const epic = epics.find((e) => e.id === task.epicId);

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-3 shadow-sm hover:shadow-md transition-shadow group">
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm font-medium text-gray-900 flex-1 leading-snug">{task.title}</p>
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
          <button
            onClick={() => onEdit(task)}
            className="p-1 rounded text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
            title="編集"
          >
            ✎
          </button>
          <button
            onClick={() => onDelete(task)}
            className="p-1 rounded text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
            title="削除"
          >
            ✕
          </button>
        </div>
      </div>

      {task.description && (
        <p className="text-xs text-gray-500 mt-1.5 line-clamp-2">{task.description}</p>
      )}

      <div className="mt-2.5">
        <EpicBadge epic={epic} />
      </div>
    </div>
  );
}
