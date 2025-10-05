import React from 'react';
import { CheckCircle2, Plus } from 'lucide-react';

interface EmptyStateProps {
  hasSearchTerm: boolean;
  onNewTask: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ hasSearchTerm, onNewTask }) => {
  if (hasSearchTerm) {
    return (
      <div className="text-center py-12">
        <div className="max-w-md mx-auto">
          <div className="mb-6">
            <div className="mx-auto h-24 w-24 bg-gray-100 rounded-full flex items-center justify-center">
              <CheckCircle2 className="h-12 w-12 text-gray-400" />
            </div>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No tasks found</h3>
          <p className="text-gray-600">Try adjusting your search or filters to find what you're looking for.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="text-center py-12">
      <div className="max-w-md mx-auto">
        <div className="mb-6">
          <div className="mx-auto h-24 w-24 bg-blue-100 rounded-full flex items-center justify-center">
            <CheckCircle2 className="h-12 w-12 text-blue-500" />
          </div>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">No tasks yet</h3>
        <p className="text-gray-600 mb-6">
          Start by creating your first task to stay organized and productive.
        </p>
        <button
          onClick={onNewTask}
          className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-sm hover:shadow-md"
        >
          <Plus className="h-4 w-4" />
          Create Your First Task
        </button>
      </div>
    </div>
  );
};