"use client";

import { useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import { BoardView } from "@/components/BoardView";
import { ListView } from "@/components/ListView";
import { useGetEpics } from "@/api/hooks";

type ViewMode = "board" | "list";

export default function Home() {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>("board");
  const [epicFilter, setEpicFilter] = useState<string | null>(null);

  const { data: epics = [] } = useGetEpics(selectedProjectId ?? "");

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar
        selectedProjectId={selectedProjectId}
        onSelectProject={(id) => {
          setSelectedProjectId(id);
          setEpicFilter(null);
        }}
      />

      <main className="flex-1 flex flex-col overflow-hidden">
        {selectedProjectId ? (
          <>
            {/* Top toolbar */}
            <div className="flex items-center gap-3 px-6 py-3 border-b border-gray-200 bg-white shrink-0">
              {/* View toggle */}
              <div className="flex rounded-lg border border-gray-200 overflow-hidden">
                <button
                  onClick={() => setViewMode("board")}
                  className={`px-3 py-1.5 text-sm font-medium transition-colors ${
                    viewMode === "board"
                      ? "bg-indigo-600 text-white"
                      : "bg-white text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  ボード
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`px-3 py-1.5 text-sm font-medium transition-colors ${
                    viewMode === "list"
                      ? "bg-indigo-600 text-white"
                      : "bg-white text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  リスト
                </button>
              </div>

              {/* Epic filter */}
              <div className="flex items-center gap-2 ml-2">
                <span className="text-sm text-gray-500">エピック:</span>
                <button
                  onClick={() => setEpicFilter(null)}
                  className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                    epicFilter === null
                      ? "bg-gray-800 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  すべて
                </button>
                {epics.map((epic) => (
                  <button
                    key={epic.id}
                    onClick={() => setEpicFilter(epic.id === epicFilter ? null : epic.id)}
                    className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors`}
                    style={
                      epicFilter === epic.id
                        ? { backgroundColor: epic.color, color: "#fff" }
                        : { backgroundColor: epic.color + "22", color: epic.color }
                    }
                  >
                    {epic.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-hidden">
              {viewMode === "board" ? (
                <BoardView
                  projectId={selectedProjectId}
                  epicFilter={epicFilter}
                  epics={epics}
                />
              ) : (
                <ListView
                  projectId={selectedProjectId}
                  epicFilter={epicFilter}
                  epics={epics}
                />
              )}
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-400">
            <div className="text-center">
              <div className="text-6xl mb-4">✈️</div>
              <p className="text-lg font-medium">プロジェクトを選択してください</p>
              <p className="text-sm mt-1">サイドバーからプロジェクトを選ぶか、新しく作成してください</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
