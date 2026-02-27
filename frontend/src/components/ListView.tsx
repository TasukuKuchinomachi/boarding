"use client";

import { useState } from "react";
import type { Epic, Task, TaskStatus } from "@/api/types";
import { useGetTasks, useDeleteTask, useUpdateTask } from "@/api/hooks";
import { EpicBadge } from "./EpicBadge";
import { TaskModal } from "./modals/TaskModal";
import { EpicModal } from "./modals/EpicModal";

const STATUS_LABEL: Record<TaskStatus, string> = {
  TODO: "計画中",
  BOOKED: "予約済み",
  DONE: "完了",
};

const STATUS_STYLE: Record<TaskStatus, string> = {
  TODO: "bg-gray-100 text-gray-600",
  BOOKED: "bg-blue-100 text-blue-700",
  DONE: "bg-green-100 text-green-700",
};

interface ListViewProps {
  projectId: string;
  epicFilter: string | null;
  epics: Epic[];
}

export function ListView({ projectId, epicFilter, epics }: ListViewProps) {
  const { data: tasks = [], isLoading } = useGetTasks(projectId);
  const deleteTask = useDeleteTask(projectId);
  const updateTask = useUpdateTask(projectId);

  const [taskModalOpen, setTaskModalOpen] = useState(false);
  const [epicModalOpen, setEpicModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const filteredTasks = epicFilter
    ? tasks.filter((t) => t.epicId === epicFilter)
    : tasks;

  const handleDelete = (task: Task) => {
    if (!confirm(`「${task.title}」を削除しますか？`)) return;
    deleteTask.mutate(task.id);
  };

  const handleStatusChange = (task: Task, status: TaskStatus) => {
    updateTask.mutate({ taskId: task.id, data: { status } });
  };

  // Group by epic
  const epicGroups = epics
    .map((epic) => ({
      epic,
      tasks: filteredTasks.filter((t) => t.epicId === epic.id),
    }))
    .filter((g) => g.tasks.length > 0);

  // Tasks without a matching epic
  const orphanTasks = filteredTasks.filter(
    (t) => !epics.find((e) => e.id === t.epicId)
  );

  return (
    <>
      <div className="h-full overflow-y-auto px-6 py-4">
        {isLoading && <div className="text-gray-400 py-8 text-center">読み込み中...</div>}

        {epicGroups.map(({ epic, tasks: epicTasks }) => (
          <div key={epic.id} className="mb-8">
            {/* Epic header */}
            <div className="flex items-center gap-3 mb-3">
              <div
                className="w-1 h-6 rounded-full"
                style={{ backgroundColor: epic.color }}
              />
              <h2 className="text-base font-semibold text-gray-800">{epic.name}</h2>
              <span className="text-sm text-gray-400">({epicTasks.length})</span>
            </div>

            {/* Task rows */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              {epicTasks.map((task, idx) => (
                <div
                  key={task.id}
                  className={`flex items-center gap-4 px-4 py-3 ${
                    idx !== 0 ? "border-t border-gray-100" : ""
                  } hover:bg-gray-50 group transition-colors`}
                >
                  {/* Status select */}
                  <select
                    value={task.status}
                    onChange={(e) => handleStatusChange(task, e.target.value as TaskStatus)}
                    className={`text-xs font-medium px-2 py-1 rounded-full border-0 cursor-pointer ${STATUS_STYLE[task.status]}`}
                  >
                    <option value="TODO">計画中</option>
                    <option value="BOOKED">予約済み</option>
                    <option value="DONE">完了</option>
                  </select>

                  {/* Title & description */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{task.title}</p>
                    {task.description && (
                      <p className="text-xs text-gray-400 truncate">{task.description}</p>
                    )}
                  </div>

                  <EpicBadge epic={epic} />

                  {/* Actions */}
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => { setEditingTask(task); setTaskModalOpen(true); }}
                      className="p-1 rounded text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 text-sm"
                    >
                      ✎
                    </button>
                    <button
                      onClick={() => handleDelete(task)}
                      className="p-1 rounded text-gray-400 hover:text-red-600 hover:bg-red-50 text-sm"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {orphanTasks.length > 0 && (
          <div className="mb-8">
            <h2 className="text-base font-semibold text-gray-500 mb-3">未分類</h2>
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              {orphanTasks.map((task, idx) => (
                <div
                  key={task.id}
                  className={`flex items-center gap-4 px-4 py-3 ${idx !== 0 ? "border-t border-gray-100" : ""} hover:bg-gray-50 group transition-colors`}
                >
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${STATUS_STYLE[task.status]}`}>
                    {STATUS_LABEL[task.status]}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{task.title}</p>
                  </div>
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => { setEditingTask(task); setTaskModalOpen(true); }}
                      className="p-1 rounded text-gray-400 hover:text-indigo-600 text-sm"
                    >
                      ✎
                    </button>
                    <button
                      onClick={() => handleDelete(task)}
                      className="p-1 rounded text-gray-400 hover:text-red-600 text-sm"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {!isLoading && filteredTasks.length === 0 && (
          <div className="flex flex-col items-center py-16 text-gray-400">
            <p className="text-base">タスクがありません</p>
            <button
              onClick={() => { setEditingTask(null); setTaskModalOpen(true); }}
              className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm hover:bg-indigo-700 transition-colors"
            >
              最初のタスクを作成
            </button>
          </div>
        )}

        {/* FAB buttons */}
        <div className="fixed bottom-6 right-6 flex flex-col gap-2">
          <button
            onClick={() => setEpicModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-full shadow-md hover:shadow-lg text-sm font-medium transition-shadow"
          >
            🏷 エピック管理
          </button>
          <button
            onClick={() => { setEditingTask(null); setTaskModalOpen(true); }}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-full shadow-md hover:shadow-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
          >
            + タスクを追加
          </button>
        </div>
      </div>

      <TaskModal
        open={taskModalOpen}
        task={editingTask}
        projectId={projectId}
        epics={epics}
        defaultStatus="TODO"
        onClose={() => { setTaskModalOpen(false); setEditingTask(null); }}
      />

      <EpicModal
        open={epicModalOpen}
        projectId={projectId}
        epics={epics}
        onClose={() => setEpicModalOpen(false)}
      />
    </>
  );
}
