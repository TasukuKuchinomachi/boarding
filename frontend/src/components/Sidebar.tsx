"use client";

import { useState } from "react";
import { useGetProjects, useDeleteProject } from "@/api/hooks";
import { ProjectModal } from "./modals/ProjectModal";
import type { Project } from "@/api/types";

interface SidebarProps {
  selectedProjectId: string | null;
  onSelectProject: (id: string) => void;
}

export function Sidebar({ selectedProjectId, onSelectProject }: SidebarProps) {
  const { data: projects = [], isLoading } = useGetProjects();
  const deleteProject = useDeleteProject();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [menuProjectId, setMenuProjectId] = useState<string | null>(null);

  const handleDelete = (project: Project) => {
    if (!confirm(`「${project.name}」を削除しますか？`)) return;
    deleteProject.mutate(project.id);
    if (selectedProjectId === project.id) {
      // Will naturally deselect when list updates
    }
  };

  return (
    <>
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col shrink-0">
        {/* Header */}
        <div className="px-4 py-4 border-b border-gray-100">
          <h1 className="text-lg font-bold text-indigo-700 flex items-center gap-2">
            <span>✈️</span> TravelBoard
          </h1>
        </div>

        {/* Project list */}
        <div className="flex-1 overflow-y-auto py-2">
          <div className="px-3 py-2 flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
              プロジェクト
            </span>
            <button
              onClick={() => { setEditingProject(null); setModalOpen(true); }}
              className="text-gray-400 hover:text-indigo-600 transition-colors text-lg leading-none"
              title="新しいプロジェクトを作成"
            >
              +
            </button>
          </div>

          {isLoading && (
            <div className="px-4 py-2 text-sm text-gray-400">読み込み中...</div>
          )}

          {projects.map((project) => (
            <div
              key={project.id}
              className={`relative group mx-2 mb-0.5 rounded-lg`}
            >
              <button
                onClick={() => { onSelectProject(project.id); setMenuProjectId(null); }}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-left text-sm transition-colors ${
                  selectedProjectId === project.id
                    ? "bg-indigo-50 text-indigo-700 font-medium"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                <span className="text-base">{project.emoji}</span>
                <div className="flex-1 min-w-0">
                  <div className="truncate font-medium">{project.name}</div>
                  <div className="text-xs text-gray-400 truncate">{project.dates}</div>
                </div>
              </button>

              {/* Context menu trigger */}
              <div className="absolute right-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setMenuProjectId(menuProjectId === project.id ? null : project.id);
                  }}
                  className="p-1 rounded text-gray-400 hover:text-gray-700 hover:bg-gray-100"
                >
                  ⋯
                </button>
              </div>

              {/* Dropdown menu */}
              {menuProjectId === project.id && (
                <div className="absolute right-0 top-full mt-1 w-36 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-10">
                  <button
                    onClick={() => { setEditingProject(project); setModalOpen(true); setMenuProjectId(null); }}
                    className="w-full text-left px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50"
                  >
                    編集
                  </button>
                  <button
                    onClick={() => { handleDelete(project); setMenuProjectId(null); }}
                    className="w-full text-left px-3 py-1.5 text-sm text-red-600 hover:bg-red-50"
                  >
                    削除
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="px-4 py-3 border-t border-gray-100">
          <button
            onClick={() => { setEditingProject(null); setModalOpen(true); }}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-indigo-600 hover:bg-indigo-50 transition-colors border border-indigo-200"
          >
            <span>+</span> 新しいプロジェクト
          </button>
        </div>
      </aside>

      <ProjectModal
        open={modalOpen}
        project={editingProject}
        onClose={() => { setModalOpen(false); setEditingProject(null); }}
      />

      {/* Click outside to close menu */}
      {menuProjectId && (
        <div
          className="fixed inset-0 z-0"
          onClick={() => setMenuProjectId(null)}
        />
      )}
    </>
  );
}
