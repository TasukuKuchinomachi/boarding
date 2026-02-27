export type TaskStatus = "TODO" | "BOOKED" | "DONE";

export interface Project {
  id: string;
  name: string;
  emoji: string;
  dates: string;
}

export interface CreateProjectRequest {
  name: string;
  emoji: string;
  dates: string;
}

export interface UpdateProjectRequest {
  name?: string;
  emoji?: string;
  dates?: string;
}

export interface Epic {
  id: string;
  projectId: string;
  name: string;
  color: string;
}

export interface CreateEpicRequest {
  name: string;
  color: string;
}

export interface UpdateEpicRequest {
  name?: string;
  color?: string;
}

export interface Task {
  id: string;
  epicId: string;
  projectId: string;
  title: string;
  description: string;
  status: TaskStatus;
}

export interface CreateTaskRequest {
  epicId: string;
  title: string;
  description: string;
}

export interface UpdateTaskRequest {
  title?: string;
  description?: string;
  status?: TaskStatus;
}
