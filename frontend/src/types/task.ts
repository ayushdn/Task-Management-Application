export interface Task {
  id?: number;
  title: string;
  description?: string;
  isCompleted: boolean;
  dueDate?: string;
}

export interface TaskFormData {
  title: string;
  description: string;
  dueDate: string;
}
