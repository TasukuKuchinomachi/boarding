"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import * as client from "./client";
import type {
  CreateEpicRequest,
  CreateProjectRequest,
  CreateTaskRequest,
  UpdateEpicRequest,
  UpdateProjectRequest,
  UpdateTaskRequest,
} from "./types";

// ---- Projects ----
export const useGetProjects = () =>
  useQuery({ queryKey: ["projects"], queryFn: client.fetchProjects });

export const useGetProject = (id: string) =>
  useQuery({ queryKey: ["projects", id], queryFn: () => client.fetchProject(id), enabled: !!id });

export const useCreateProject = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateProjectRequest) => client.postProject(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["projects"] }),
  });
};

export const useUpdateProject = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateProjectRequest }) =>
      client.putProject(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["projects"] }),
  });
};

export const useDeleteProject = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => client.deleteProject(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["projects"] }),
  });
};

// ---- Epics ----
export const useGetEpics = (projectId: string) =>
  useQuery({
    queryKey: ["epics", projectId],
    queryFn: () => client.fetchEpics(projectId),
    enabled: !!projectId,
  });

export const useCreateEpic = (projectId: string) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateEpicRequest) => client.postEpic(projectId, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["epics", projectId] }),
  });
};

export const useUpdateEpic = (projectId: string) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ epicId, data }: { epicId: string; data: UpdateEpicRequest }) =>
      client.putEpic(projectId, epicId, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["epics", projectId] }),
  });
};

export const useDeleteEpic = (projectId: string) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (epicId: string) => client.deleteEpic(projectId, epicId),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["epics", projectId] }),
  });
};

// ---- Tasks ----
export const useGetTasks = (projectId: string, filters?: { status?: string; epicId?: string }) =>
  useQuery({
    queryKey: ["tasks", projectId, filters],
    queryFn: () => client.fetchTasks(projectId, filters),
    enabled: !!projectId,
  });

export const useCreateTask = (projectId: string) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateTaskRequest) => client.postTask(projectId, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["tasks", projectId] }),
  });
};

export const useUpdateTask = (projectId: string) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ taskId, data }: { taskId: string; data: UpdateTaskRequest }) =>
      client.putTask(projectId, taskId, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["tasks", projectId] }),
  });
};

export const useDeleteTask = (projectId: string) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (taskId: string) => client.deleteTask(projectId, taskId),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["tasks", projectId] }),
  });
};
