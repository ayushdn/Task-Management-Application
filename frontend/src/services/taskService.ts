import axios from 'axios';
import { Task } from '../types/task';

const API_BASE_URL = 'http://localhost:8080/api/tasks';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const taskService = {
  getAllTasks: async (): Promise<Task[]> => {
    const response = await api.get<Task[]>('/');
    return response.data;
  },

  getTaskById: async (id: number): Promise<Task> => {
    const response = await api.get<Task>(`/${id}`);
    return response.data;
  },

  createTask: async (task: Omit<Task, 'id'>): Promise<Task> => {
    const response = await api.post<Task>('/', task);
    return response.data;
  },

  updateTask: async (id: number, task: Partial<Task>): Promise<Task> => {
    const response = await api.put<Task>(`/${id}`, task);
    return response.data;
  },

  deleteTask: async (id: number): Promise<void> => {
    await api.delete(`/${id}`);
  },

  toggleTaskCompletion: async (id: number): Promise<Task> => {
    const response = await api.patch<Task>(`/${id}/toggle`);
    return response.data;
  },
};
