import axios from "axios";

export interface TaskItem {
  id?: string;
  title: string;
  isCompleted: boolean;
}

const api = axios.create({
  baseURL: "http://localhost:5128/api/tasks",
  headers: { "Content-Type": "application/json" },
});

export const taskService = {
  getAll: async (): Promise<TaskItem[]> => {
    const response = await api.get("");
    // Normalize backend PascalCase → frontend camelCase
    return response.data.map((t: any) => ({
      id: t.id ?? t.Id,
      title: t.title ?? t.Title,
      isCompleted: t.isCompleted ?? t.IsCompleted,
    }));
  },
  create: async (task: TaskItem): Promise<TaskItem> =>
    (await api.post<TaskItem>("", task)).data,
  update: async (id: string, task: TaskItem): Promise<TaskItem> =>
    (await api.put<TaskItem>(`${id}`, task)).data,
  delete: async (id: string): Promise<void> =>
    (await api.delete(`${id}`)).data,
};
