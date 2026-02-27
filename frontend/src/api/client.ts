const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8080";

async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...options?.headers },
    ...options,
  });
  if (response.status === 204) return undefined as unknown as T;
  if (!response.ok) {
    const error = await response.text().catch(() => response.statusText);
    throw new Error(error || `HTTP ${response.status}`);
  }
  return response.json() as Promise<T>;
}

// Projects
export const fetchProjects = () => apiFetch<import("./types").Project[]>("/projects");
export const fetchProject = (id: string) => apiFetch<import("./types").Project>(`/projects/${id}`);
export const postProject = (body: import("./types").CreateProjectRequest) =>
  apiFetch<import("./types").Project>("/projects", { method: "POST", body: JSON.stringify(body) });
export const putProject = (id: string, body: import("./types").UpdateProjectRequest) =>
  apiFetch<import("./types").Project>(`/projects/${id}`, { method: "PUT", body: JSON.stringify(body) });
export const deleteProject = (id: string) =>
  apiFetch<void>(`/projects/${id}`, { method: "DELETE" });

// Epics
export const fetchEpics = (projectId: string) =>
  apiFetch<import("./types").Epic[]>(`/projects/${projectId}/epics`);
export const postEpic = (projectId: string, body: import("./types").CreateEpicRequest) =>
  apiFetch<import("./types").Epic>(`/projects/${projectId}/epics`, { method: "POST", body: JSON.stringify(body) });
export const putEpic = (projectId: string, epicId: string, body: import("./types").UpdateEpicRequest) =>
  apiFetch<import("./types").Epic>(`/projects/${projectId}/epics/${epicId}`, { method: "PUT", body: JSON.stringify(body) });
export const deleteEpic = (projectId: string, epicId: string) =>
  apiFetch<void>(`/projects/${projectId}/epics/${epicId}`, { method: "DELETE" });

// Tasks
export const fetchTasks = (projectId: string, params?: { status?: string; epicId?: string }) => {
  const query = new URLSearchParams();
  if (params?.status) query.set("status", params.status);
  if (params?.epicId) query.set("epicId", params.epicId);
  const qs = query.toString();
  return apiFetch<import("./types").Task[]>(`/projects/${projectId}/tasks${qs ? `?${qs}` : ""}`);
};
export const postTask = (projectId: string, body: import("./types").CreateTaskRequest) =>
  apiFetch<import("./types").Task>(`/projects/${projectId}/tasks`, { method: "POST", body: JSON.stringify(body) });
export const putTask = (projectId: string, taskId: string, body: import("./types").UpdateTaskRequest) =>
  apiFetch<import("./types").Task>(`/projects/${projectId}/tasks/${taskId}`, { method: "PUT", body: JSON.stringify(body) });
export const deleteTask = (projectId: string, taskId: string) =>
  apiFetch<void>(`/projects/${projectId}/tasks/${taskId}`, { method: "DELETE" });
