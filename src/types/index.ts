export interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  dueDate: string | null;
  category: string;
  createdAt: string;
  completedAt: string | null;
}

export interface TaskFormData {
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  dueDate: string;
  category: string;
}

export type FilterType = 'all' | 'active' | 'completed' | 'overdue';
export type SortType = 'created' | 'dueDate' | 'priority' | 'title';