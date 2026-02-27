"use client";

import { useState } from "react";
import type { Epic, Task, TaskStatus } from "@/api/types";
import { useGetTasks, useDeleteTask, useUpdateTask } from "@/api/hooks";
import { TaskCard } from "./TaskCard";
import { TaskModal } from "./modals/TaskModal";
import { EpicModal } from "./modals/EpicModal";

const COLUMNS: { status: TaskStatus; label: string; color: string }[] = [
  { status: "TODO", label: "計画中", color: "bg-gray-100" },
  { status: "BOOKED", label: "予約済み", color: "bg-blue-50" },
  { status: "DONE", label: "完了", color: "bg-green-50" },
];

interface BoardViewProps {
  projectId: string;
  epicFilter: string | null;
  epics: Epic[];
}

export function BoardView({ projectId, epicFilter, epics }: BoardViewProps) {
  const { data: tasks = [], isLoading } = useGetTasks(projectId);
  const deleteTask = useDeleteTask(projectId);
  const updateTask = useUpdateTask(projectId);

  const [taskModalOpen, setTaskModalOpen] = useState(false);
  const [epicModalOpen, setEpicModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [defaultStatus, setDefaultStatus] = useState<TaskStatus>("TODO");

  const filteredTasks = epicFilter
    ? tasks.filter((t) => t.epicId === epicFilter)
    : tasks;

  const handleDeleteTask = (task: Task) => {
    if (!confirm(`「${task.title}」を削除しますか？`)) return;
    deleteTask.mutate(task.id);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setTaskModalOpen(true);
  };

  const handleAddTask = (status: TaskStatus) => {
    setEditingTask(null);
    setDefaultStatus(status);
    setTaskModalOpen(true);
  };

  return (
    <>
      <div className="flex h-full gap-0 overflow-x-auto">
        {COLUMNS.map(({ status, label, color }) => {
          const columnTasks = filteredTasks.filter((t) => t.status === status);
          return (
            <div key={status} className="flex flex-col w-72 min-w-72 shrink-0 border-r border-gray-200 last:border-r-0">
              {/* Column header */}
              <div className={`px-4 py-3 flex items-center justify-between ${color} border-b border-gray-200`}>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-gray-700">{label}</span>
                  <span className="text-xs bg-white border border-gray-200 text-gray-500 rounded-full px-2 py-0.5">
                    {columnTasks.length}
                  </span>
                </div>
                <button
                  onClick={() => handleAddTask(status)}
                  className="text-gray-400 hover:text-indigo-600 transition-colors text-lg leading-none"
                  title="タスクを追加"
                >
                  +
                </button>
              </div>

              {/* Cards */}
              <div className="flex-1 overflow-y-auto p-3 space-y-2">
                {isLoading && (
                  <div className="text-sm text-gray-400 py-4 text-center">読み込み中...</div>
                )}
                {columnTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    epics={epics}
                    onEdit={handleEditTask}
                    onDelete={handleDeleteTask}
                  />
                ))}
                {!isLoading && columnTasks.length === 0 && (
                  <button
                    onClick={() => handleAddTask(status)}
                    className="w-full py-6 text-sm text-gray-400 hover:text-indigo-500 hover:bg-indigo-50 border border-dashed border-gray-200 rounded-lg transition-colors"
                  >
                    + タスクを追加
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Floating action buttons */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-2">
        <button
          onClick={() => setEpicModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-full shadow-md hover:shadow-lg text-sm font-medium transition-shadow"
        >
          🏷 エピック管理
        </button>
        <button
          onClick={() => handleAddTask("TODO")}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-full shadow-md hover:shadow-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
        >
          + タスクを追加
        </button>
      </div>

      <TaskModal
        open={taskModalOpen}
        task={editingTask}
        projectId={projectId}
        epics={epics}
        defaultStatus={defaultStatus}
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
