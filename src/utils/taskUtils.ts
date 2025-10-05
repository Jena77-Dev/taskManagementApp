import type { Task, FilterType, SortType } from '../types';
import { isOverdue } from './dateUtils';

export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

export const filterTasks = (tasks: Task[], filter: FilterType, searchTerm: string): Task[] => {
  let filtered = tasks;

  // Apply text search filter
  if (searchTerm.trim()) {
    const search = searchTerm.toLowerCase();
    filtered = filtered.filter(task =>
      task.title.toLowerCase().includes(search) ||
      task.description.toLowerCase().includes(search) ||
      task.category.toLowerCase().includes(search)
    );
  }

  // Apply status filter
  switch (filter) {
    case 'active':
      return filtered.filter(task => !task.completed);
    case 'completed':
      return filtered.filter(task => task.completed);
    case 'overdue':
      return filtered.filter(task => 
        !task.completed && task.dueDate && isOverdue(task.dueDate)
      );
    default:
      return filtered;
  }
};

export const sortTasks = (tasks: Task[], sortBy: SortType): Task[] => {
  return [...tasks].sort((a, b) => {
    switch (sortBy) {
      case 'title':
        return a.title.localeCompare(b.title);
      case 'dueDate':
        if (!a.dueDate && !b.dueDate) return 0;
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
      case 'priority':
        const priorityOrder = { high: 3, medium: 2, low: 1 };
        return priorityOrder[b.priority] - priorityOrder[a.priority];
      case 'created':
      default:
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
  });
};

export const getTaskStats = (tasks: Task[]) => {
  const total = tasks.length;
  const completed = tasks.filter(task => task.completed).length;
  const active = total - completed;
  const overdue = tasks.filter(task => 
    !task.completed && task.dueDate && isOverdue(task.dueDate)
  ).length;

  return { total, completed, active, overdue };
};