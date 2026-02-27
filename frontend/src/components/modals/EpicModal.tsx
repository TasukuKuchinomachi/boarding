"use client";

import { useState } from "react";
import type { Epic } from "@/api/types";
import { useCreateEpic, useDeleteEpic, useUpdateEpic } from "@/api/hooks";

const PRESET_COLORS = [
  "#6366f1", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6",
  "#3b82f6", "#ec4899", "#14b8a6", "#f97316", "#64748b",
];

interface EpicModalProps {
  open: boolean;
  projectId: string;
  epics: Epic[];
  onClose: () => void;
}

export function EpicModal({ open, projectId, epics, onClose }: EpicModalProps) {
  const createEpic = useCreateEpic(projectId);
  const updateEpic = useUpdateEpic(projectId);
  const deleteEpic = useDeleteEpic(projectId);

  const [newName, setNewName] = useState("");
  const [newColor, setNewColor] = useState(PRESET_COLORS[0]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editColor, setEditColor] = useState("");

  if (!open) return null;

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    await createEpic.mutateAsync({ name: newName, color: newColor });
    setNewName("");
    setNewColor(PRESET_COLORS[0]);
  };

  const handleStartEdit = (epic: Epic) => {
    setEditingId(epic.id);
    setEditName(epic.name);
    setEditColor(epic.color);
  };

  const handleSaveEdit = async (epicId: string) => {
    await updateEpic.mutateAsync({ epicId, data: { name: editName, color: editColor } });
    setEditingId(null);
  };

  const handleDelete = async (epic: Epic) => {
    if (!confirm(`「${epic.name}」を削除しますか？`)) return;
    await deleteEpic.mutateAsync(epic.id);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-lg mx-4 max-h-[80vh] flex flex-col">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900">エピック管理</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl">✕</button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
          {epics.length === 0 && (
            <p className="text-sm text-gray-400 text-center py-4">まだエピックがありません</p>
          )}
          {epics.map((epic) => (
            <div key={epic.id} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg">
              {editingId === epic.id ? (
                <>
                  <div className="flex gap-1 flex-wrap">
                    {PRESET_COLORS.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setEditColor(c)}
                        className={`w-5 h-5 rounded-full border-2 transition-transform ${
                          editColor === c ? "scale-125 border-gray-800" : "border-transparent"
                        }`}
                        style={{ backgroundColor: c }}
                      />
                    ))}
                  </div>
                  <input
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="flex-1 px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                  />
                  <button
                    onClick={() => handleSaveEdit(epic.id)}
                    className="px-3 py-1 bg-indigo-600 text-white rounded text-sm"
                  >
                    保存
                  </button>
                  <button
                    onClick={() => setEditingId(null)}
                    className="px-3 py-1 border border-gray-200 text-gray-600 rounded text-sm"
                  >
                    取消
                  </button>
                </>
              ) : (
                <>
                  <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: epic.color }} />
                  <span className="flex-1 text-sm font-medium text-gray-800">{epic.name}</span>
                  <button
                    onClick={() => handleStartEdit(epic)}
                    className="p-1 text-gray-400 hover:text-indigo-600 text-sm"
                  >
                    ✎
                  </button>
                  <button
                    onClick={() => handleDelete(epic)}
                    className="p-1 text-gray-400 hover:text-red-600 text-sm"
                  >
                    ✕
                  </button>
                </>
              )}
            </div>
          ))}
        </div>

        {/* Add new epic */}
        <div className="px-6 py-4 border-t border-gray-100">
          <form onSubmit={handleCreate} className="flex items-center gap-3">
            <div className="flex gap-1">
              {PRESET_COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setNewColor(c)}
                  className={`w-5 h-5 rounded-full border-2 transition-transform ${
                    newColor === c ? "scale-125 border-gray-800" : "border-transparent"
                  }`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
            <input
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="エピック名"
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
            <button
              type="submit"
              disabled={createEpic.isPending}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:opacity-60"
            >
              追加
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
