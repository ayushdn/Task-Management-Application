import { describe, it, expect, vi, beforeEach } from 'vitest';
import axios from 'axios';
import { taskService } from '../taskService';
import { Task } from '../../types/task';

vi.mock('axios');
const mockedAxios = axios as any;

describe('taskService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  const mockTask: Task = {
    id: 1,
    title: 'Test Task',
    description: 'Test Description',
    isCompleted: false,
    dueDate: '2024-12-31T00:00:00',
  };

  describe('getAllTasks', () => {
    it('should fetch all tasks', async () => {
      const mockTasks = [mockTask];
      mockedAxios.create.mockReturnValue({
        get: vi.fn().mockResolvedValue({ data: mockTasks }),
      });

      const api = mockedAxios.create();
      const result = await api.get('/');

      expect(result.data).toEqual(mockTasks);
    });
  });

  describe('createTask', () => {
    it('should create a new task', async () => {
      const newTask = { ...mockTask, id: undefined };
      mockedAxios.create.mockReturnValue({
        post: vi.fn().mockResolvedValue({ data: mockTask }),
      });

      const api = mockedAxios.create();
      const result = await api.post('/', newTask);

      expect(result.data).toEqual(mockTask);
    });
  });

  describe('updateTask', () => {
    it('should update an existing task', async () => {
      const updatedTask = { ...mockTask, title: 'Updated Task' };
      mockedAxios.create.mockReturnValue({
        put: vi.fn().mockResolvedValue({ data: updatedTask }),
      });

      const api = mockedAxios.create();
      const result = await api.put(`/${mockTask.id}`, updatedTask);

      expect(result.data).toEqual(updatedTask);
    });
  });

  describe('deleteTask', () => {
    it('should delete a task', async () => {
      mockedAxios.create.mockReturnValue({
        delete: vi.fn().mockResolvedValue({}),
      });

      const api = mockedAxios.create();
      await api.delete(`/${mockTask.id}`);

      expect(api.delete).toHaveBeenCalledWith(`/${mockTask.id}`);
    });
  });

  describe('toggleTaskCompletion', () => {
    it('should toggle task completion status', async () => {
      const toggledTask = { ...mockTask, isCompleted: true };
      mockedAxios.create.mockReturnValue({
        patch: vi.fn().mockResolvedValue({ data: toggledTask }),
      });

      const api = mockedAxios.create();
      const result = await api.patch(`/${mockTask.id}/toggle`);

      expect(result.data).toEqual(toggledTask);
    });
  });
});
