"use client";

import { useEffect, useState } from "react";
import type { Epic, Task, TaskStatus } from "@/api/types";
import { useCreateTask, useUpdateTask } from "@/api/hooks";

interface TaskModalProps {
  open: boolean;
  task: Task | null;
  projectId: string;
  epics: Epic[];
  defaultStatus: TaskStatus;
  onClose: () => void;
}

const STATUS_OPTIONS: { value: TaskStatus; label: string }[] = [
  { value: "TODO", label: "計画中" },
  { value: "BOOKED", label: "予約済み" },
  { value: "DONE", label: "完了" },
];

export function TaskModal({ open, task, projectId, epics, defaultStatus, onClose }: TaskModalProps) {
  const createTask = useCreateTask(projectId);
  const updateTask = useUpdateTask(projectId);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [epicId, setEpicId] = useState("");
  const [status, setStatus] = useState<TaskStatus>(defaultStatus);

  useEffect(() => {
    if (open) {
      setTitle(task?.title ?? "");
      setDescription(task?.description ?? "");
      setEpicId(task?.epicId ?? epics[0]?.id ?? "");
      setStatus(task?.status ?? defaultStatus);
    }
  }, [open, task, defaultStatus, epics]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !epicId) return;

    if (task) {
      await updateTask.mutateAsync({
        taskId: task.id,
        data: { title, description, status },
      });
    } else {
      await createTask.mutateAsync({ epicId, title, description });
    }
    onClose();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-md mx-4 p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-5">
          {task ? "タスクを編集" : "タスクを作成"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">タイトル</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="例: 航空券を予約する"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
              required
              autoFocus
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">説明</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="詳細を入力..."
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none"
            />
          </div>

          {/* Epic */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">エピック</label>
            <select
              value={epicId}
              onChange={(e) => setEpicId(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white"
              required
            >
              <option value="">選択してください</option>
              {epics.map((epic) => (
                <option key={epic.id} value={epic.id}>
                  {epic.name}
                </option>
              ))}
            </select>
          </div>

          {/* Status (only for edit) */}
          {task && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">ステータス</label>
              <div className="flex gap-2">
                {STATUS_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setStatus(opt.value)}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                      status === opt.value
                        ? "bg-indigo-600 text-white border-indigo-600"
                        : "border-gray-200 text-gray-600 hover:border-indigo-300"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
            >
              キャンセル
            </button>
            <button
              type="submit"
              disabled={createTask.isPending || updateTask.isPending}
              className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:opacity-60 transition-colors"
            >
              {createTask.isPending || updateTask.isPending ? "保存中..." : task ? "更新" : "作成"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
