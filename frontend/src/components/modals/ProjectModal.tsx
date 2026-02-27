"use client";

import { useEffect, useState } from "react";
import type { Project } from "@/api/types";
import { useCreateProject, useUpdateProject } from "@/api/hooks";

interface ProjectModalProps {
  open: boolean;
  project: Project | null;
  onClose: () => void;
}

const EMOJI_OPTIONS = ["✈️", "🗼", "🏖️", "🏔️", "🌸", "🗺️", "🚢", "🚂", "🌍", "🏕️", "🎌", "🌃"];

export function ProjectModal({ open, project, onClose }: ProjectModalProps) {
  const createProject = useCreateProject();
  const updateProject = useUpdateProject();

  const [name, setName] = useState("");
  const [emoji, setEmoji] = useState("✈️");
  const [dates, setDates] = useState("");

  useEffect(() => {
    if (open) {
      setName(project?.name ?? "");
      setEmoji(project?.emoji ?? "✈️");
      setDates(project?.dates ?? "");
    }
  }, [open, project]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    if (project) {
      await updateProject.mutateAsync({ id: project.id, data: { name, emoji, dates } });
    } else {
      await createProject.mutateAsync({ name, emoji, dates });
    }
    onClose();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-md mx-4 p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-5">
          {project ? "プロジェクトを編集" : "新しいプロジェクト"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Emoji picker */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">絵文字</label>
            <div className="flex flex-wrap gap-2">
              {EMOJI_OPTIONS.map((e) => (
                <button
                  key={e}
                  type="button"
                  onClick={() => setEmoji(e)}
                  className={`text-2xl p-1.5 rounded-lg transition-colors ${
                    emoji === e ? "bg-indigo-100 ring-2 ring-indigo-400" : "hover:bg-gray-100"
                  }`}
                >
                  {e}
                </button>
              ))}
            </div>
          </div>

          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">プロジェクト名</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="例: Europe Trip 2026"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
              required
              autoFocus
            />
          </div>

          {/* Dates */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">日程</label>
            <input
              type="text"
              value={dates}
              onChange={(e) => setDates(e.target.value)}
              placeholder="例: 2026-07-01 ~ 2026-07-14"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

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
              disabled={createProject.isPending || updateProject.isPending}
              className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:opacity-60 transition-colors"
            >
              {createProject.isPending || updateProject.isPending ? "保存中..." : project ? "更新" : "作成"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
