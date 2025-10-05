import React from 'react';
import { Search, Filter, SortDesc } from 'lucide-react';
import type { FilterType, SortType } from '../types';

interface TaskFiltersProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  currentFilter: FilterType;
  setCurrentFilter: (filter: FilterType) => void;
  currentSort: SortType;
  setCurrentSort: (sort: SortType) => void;
}

export const TaskFilters: React.FC<TaskFiltersProps> = ({
  searchTerm,
  setSearchTerm,
  currentFilter,
  setCurrentFilter,
  currentSort,
  setCurrentSort,
}) => {
  const filters: { key: FilterType; label: string; color: string }[] = [
    { key: 'all', label: 'All Tasks', color: 'text-gray-600 bg-gray-100' },
    { key: 'active', label: 'Active', color: 'text-blue-600 bg-blue-100' },
    { key: 'completed', label: 'Completed', color: 'text-emerald-600 bg-emerald-100' },
    { key: 'overdue', label: 'Overdue', color: 'text-red-600 bg-red-100' },
  ];

  const sortOptions: { key: SortType; label: string }[] = [
    { key: 'created', label: 'Created Date' },
    { key: 'dueDate', label: 'Due Date' },
    { key: 'priority', label: 'Priority' },
    { key: 'title', label: 'Title' },
  ];

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 mb-6">
      {/* Search Bar */}
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search tasks..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        {/* Filter Buttons */}
        <div className="flex items-center gap-2 flex-wrap">
          <Filter className="h-4 w-4 text-gray-500 flex-shrink-0" />
          {filters.map((filter) => (
            <button
              key={filter.key}
              onClick={() => setCurrentFilter(filter.key)}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-all hover:scale-105 ${
                currentFilter === filter.key
                  ? filter.color
                  : 'text-gray-500 bg-gray-50 hover:bg-gray-100'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Sort Dropdown */}
        <div className="flex items-center gap-2">
          <SortDesc className="h-4 w-4 text-gray-500 flex-shrink-0" />
          <select
            value={currentSort}
            onChange={(e) => setCurrentSort(e.target.value as SortType)}
            className="border border-gray-300 rounded-lg px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {sortOptions.map((option) => (
              <option key={option.key} value={option.key}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};