import React from 'react';
import { CheckCircle2, Circle, Calendar, Flag, Edit, Trash2, Clock } from 'lucide-react';
import type { Task } from '../types';
import { formatDate, isOverdue } from '../utils/dateUtils';

interface TaskCardProps {
  task: Task;
  onToggleComplete: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onToggleComplete,
  onEdit,
  onDelete,
}) => {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'text-red-600 bg-red-100';
      case 'medium':
        return 'text-orange-600 bg-orange-100';
      case 'low':
        return 'text-green-600 bg-green-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const isTaskOverdue = task.dueDate && !task.completed && isOverdue(task.dueDate);

  return (
    <div className={`bg-white rounded-lg shadow-sm border transition-all hover:shadow-md group ${
      task.completed ? 'opacity-75' : ''
    } ${isTaskOverdue ? 'border-red-200 bg-red-50' : 'border-gray-200'}`}>
      <div className="p-4">
        <div className="flex items-start gap-3">
          {/* Completion Toggle */}
          <button
            onClick={() => onToggleComplete(task.id)}
            className={`flex-shrink-0 mt-1 transition-all hover:scale-110 ${
              task.completed ? 'text-emerald-500' : 'text-gray-400 hover:text-emerald-500'
            }`}
          >
            {task.completed ? (
              <CheckCircle2 className="h-5 w-5" />
            ) : (
              <Circle className="h-5 w-5" />
            )}
          </button>

          {/* Task Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-2">
              <h3 className={`font-medium text-gray-900 ${
                task.completed ? 'line-through text-gray-500' : ''
              }`}>
                {task.title}
              </h3>
              
              {/* Action Buttons */}
              <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                <button
                  onClick={() => onEdit(task)}
                  className="p-1 text-gray-400 hover:text-blue-500 transition-colors"
                >
                  <Edit className="h-4 w-4" />
                </button>
                <button
                  onClick={() => onDelete(task.id)}
                  className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            {task.description && (
              <p className={`text-sm text-gray-600 mb-3 ${
                task.completed ? 'line-through' : ''
              }`}>
                {task.description}
              </p>
            )}

            {/* Task Meta Information */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              {/* Priority Badge */}
              <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full font-medium ${
                getPriorityColor(task.priority)
              }`}>
                <Flag className="h-3 w-3" />
                {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
              </span>

              {/* Category Badge */}
              {task.category && (
                <span className="inline-flex items-center px-2 py-1 rounded-full bg-gray-100 text-gray-600 font-medium">
                  {task.category}
                </span>
              )}

              {/* Due Date */}
              {task.dueDate && (
                <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full font-medium ${
                  isTaskOverdue 
                    ? 'text-red-600 bg-red-100' 
                    : task.completed 
                      ? 'text-gray-500 bg-gray-100' 
                      : 'text-blue-600 bg-blue-100'
                }`}>
                  <Calendar className="h-3 w-3" />
                  {formatDate(task.dueDate)}
                </span>
              )}

              {/* Completion Time */}
              {task.completedAt && (
                <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-emerald-100 text-emerald-600 font-medium">
                  <Clock className="h-3 w-3" />
                  Completed {formatDate(task.completedAt)}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};