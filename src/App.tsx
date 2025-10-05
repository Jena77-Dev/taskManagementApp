import { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { TaskStats } from './components/TaskStats';
import { TaskFilters } from './components/TaskFilters';
import { TaskCard } from './components/TaskCard';
import { TaskForm } from './components/TaskForm';
import { EmptyState } from './components/EmptyState';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { Task, TaskFormData, FilterType, SortType } from './types';
import { generateId, filterTasks, sortTasks, getTaskStats } from './utils/taskUtils';

function App() {
  const [tasks, setTasks] = useLocalStorage<Task[]>('taskflow-tasks', []);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentFilter, setCurrentFilter] = useState<FilterType>('all');
  const [currentSort, setCurrentSort] = useState<SortType>('created');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  // Computed values
  const filteredAndSortedTasks = useMemo(() => {
    const filtered = filterTasks(tasks, currentFilter, searchTerm);
    return sortTasks(filtered, currentSort);
  }, [tasks, currentFilter, searchTerm, currentSort]);

  const taskStats = useMemo(() => getTaskStats(tasks), [tasks]);

  // Task operations
  const handleCreateTask = (formData: TaskFormData) => {
    const newTask: Task = {
      id: generateId(),
      ...formData,
      completed: false,
      createdAt: new Date().toISOString(),
      completedAt: null,
      dueDate: formData.dueDate || null,
    };
    setTasks(prev => [newTask, ...prev]);
  };

  const handleUpdateTask = (formData: TaskFormData) => {
    if (!editingTask) return;
    
    setTasks(prev => prev.map(task =>
      task.id === editingTask.id
        ? {
            ...task,
            ...formData,
            dueDate: formData.dueDate || null,
          }
        : task
    ));
    setEditingTask(null);
  };

  const handleToggleComplete = (taskId: string) => {
    setTasks(prev => prev.map(task =>
      task.id === taskId
        ? {
            ...task,
            completed: !task.completed,
            completedAt: !task.completed ? new Date().toISOString() : null,
          }
        : task
    ));
  };

  const handleDeleteTask = (taskId: string) => {
    setTasks(prev => prev.filter(task => task.id !== taskId));
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const handleNewTask = () => {
    setEditingTask(null);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingTask(null);
  };

  const handleSubmitForm = (formData: TaskFormData) => {
    if (editingTask) {
      handleUpdateTask(formData);
    } else {
      handleCreateTask(formData);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onNewTask={handleNewTask} />
      
      <main className="max-w-6xl mx-auto px-4 py-8">
        <TaskStats stats={taskStats} />
        
        <TaskFilters
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          currentFilter={currentFilter}
          setCurrentFilter={setCurrentFilter}
          currentSort={currentSort}
          setCurrentSort={setCurrentSort}
        />

        {filteredAndSortedTasks.length === 0 ? (
          <EmptyState 
            hasSearchTerm={searchTerm.trim().length > 0 || currentFilter !== 'all'} 
            onNewTask={handleNewTask}
          />
        ) : (
          <div className="space-y-3">
            {filteredAndSortedTasks.map(task => (
              <TaskCard
                key={task.id}
                task={task}
                onToggleComplete={handleToggleComplete}
                onEdit={handleEditTask}
                onDelete={handleDeleteTask}
              />
            ))}
          </div>
        )}
      </main>

      <TaskForm
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        onSubmit={handleSubmitForm}
        editingTask={editingTask}
      />
    </div>
  );
}

export default App;