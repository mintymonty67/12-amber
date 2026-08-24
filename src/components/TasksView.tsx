import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Filter, 
  SlidersHorizontal, 
  Plus, 
  X, 
  Calendar, 
  ArrowUpDown,
  BookOpen,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { Task, TaskStatus, Priority, TaskType, TaskFilterOptions } from '../types';
import { TaskCard } from './TaskCard';
import { isTaskOverdue, isTaskDueToday } from '../utils/dateUtils';

interface TasksViewProps {
  tasks: Task[];
  onOpenAddTask: () => void;
  onToggleStatus: (taskId: string) => void;
  onChangeStatus: (taskId: string, newStatus: TaskStatus) => void;
  onEditTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
  initialFilter?: string;
  searchQuery?: string;
  onSearchChange?: (q: string) => void;
}

export const TasksView: React.FC<TasksViewProps> = ({
  tasks,
  onOpenAddTask,
  onToggleStatus,
  onChangeStatus,
  onEditTask,
  onDeleteTask,
  initialFilter,
  searchQuery: externalSearchQuery,
  onSearchChange: externalOnSearchChange,
}) => {
  const [internalSearchQuery, setInternalSearchQuery] = useState('');
  const searchQuery = externalSearchQuery !== undefined ? externalSearchQuery : internalSearchQuery;
  const setSearchQuery = externalOnSearchChange || setInternalSearchQuery;

  const [selectedSubject, setSelectedSubject] = useState('All');
  const [selectedPriority, setSelectedPriority] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState<string>(initialFilter || 'All');
  const [selectedType, setSelectedType] = useState('All');
  const [sortBy, setSortBy] = useState<string>('deadline-asc');
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  // Extract unique subjects
  const availableSubjects = useMemo(() => {
    const subs = Array.from(new Set(tasks.map((t) => t.subject))).filter(Boolean);
    return ['All', ...subs];
  }, [tasks]);

  const priorityOrder: Record<Priority, number> = { High: 3, Medium: 2, Low: 1 };

  // Filtered & Sorted Tasks
  const filteredTasks = useMemo(() => {
    return tasks
      .filter((task) => {
        // Search query match
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchTitle = (task.name || '').toLowerCase().includes(q);
          const matchSubject = (task.subject || '').toLowerCase().includes(q);
          const matchDesc = task.description?.toLowerCase().includes(q);
          if (!matchTitle && !matchSubject && !matchDesc) return false;
        }

        // Subject filter
        if (selectedSubject !== 'All' && task.subject !== selectedSubject) {
          return false;
        }

        // Priority filter
        if (selectedPriority !== 'All' && task.priority !== selectedPriority) {
          return false;
        }

        // Status filter
        if (selectedStatus !== 'All') {
          if (selectedStatus === 'Overdue') {
            if (!isTaskOverdue(task)) return false;
          } else if (selectedStatus === 'DueToday') {
            if (!isTaskDueToday(task)) return false;
          } else if (task.status !== selectedStatus) {
            return false;
          }
        }

        // Type filter
        if (selectedType !== 'All' && task.taskType !== selectedType) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'deadline-asc') {
          return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
        }
        if (sortBy === 'deadline-desc') {
          return new Date(b.deadline).getTime() - new Date(a.deadline).getTime();
        }
        if (sortBy === 'priority-desc') {
          return priorityOrder[b.priority] - priorityOrder[a.priority];
        }
        if (sortBy === 'created-desc') {
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        }
        if (sortBy === 'name-asc') {
          return (a.name || '').localeCompare(b.name || '');
        }
        return 0;
      });
  }, [tasks, searchQuery, selectedSubject, selectedPriority, selectedStatus, selectedType, sortBy]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedSubject !== 'All' ||
    selectedPriority !== 'All' ||
    selectedStatus !== 'All' ||
    selectedType !== 'All';

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedSubject('All');
    setSelectedPriority('All');
    setSelectedStatus('All');
    setSelectedType('All');
    setSortBy('deadline-asc');
  };

  const statusTabs = [
    { id: 'All', label: 'All Tasks', count: tasks.length },
    { id: 'Pending', label: 'Pending', count: tasks.filter((t) => t.status === 'Pending').length },
    { id: 'In Progress', label: 'In Progress', count: tasks.filter((t) => t.status === 'In Progress').length },
    { id: 'Completed', label: 'Completed', count: tasks.filter((t) => t.status === 'Completed').length },
    { id: 'Overdue', label: 'Overdue', count: tasks.filter((t) => isTaskOverdue(t)).length },
  ];

  return (
    <div className="p-4 sm:p-8 space-y-6 max-w-7xl mx-auto">
      
      {/* Header with Title & Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            All Tasks
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Manage, filter, and track all your school assignments and deliverables
          </p>
        </div>

        <button
          id="btn-add-task-view"
          onClick={onOpenAddTask}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-xs transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>New Task</span>
        </button>
      </div>

      {/* Search Bar and Quick Status Tabs */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              id="input-task-search"
              type="text"
              placeholder="Search tasks, subjects, or notes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs sm:text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-hidden focus:border-indigo-500 transition-colors shadow-xs"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Toggle Advanced Filters Button */}
          <button
            id="btn-toggle-filters"
            onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
            className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-semibold transition-colors shadow-xs ${
              showAdvancedFilters || hasActiveFilters
                ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300'
                : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Filters</span>
            {hasActiveFilters && (
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
            )}
          </button>
        </div>

        {/* Quick Status Tabs Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {statusTabs.map((tab) => {
            const isSelected = selectedStatus === tab.id;
            return (
              <button
                key={tab.id}
                id={`tab-status-${tab.id}`}
                onClick={() => setSelectedStatus(tab.id)}
                className={`whitespace-nowrap flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  isSelected
                    ? tab.id === 'Overdue'
                      ? 'bg-rose-500 text-white shadow-xs'
                      : 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    isSelected
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Advanced Filters Drawer */}
      {showAdvancedFilters && (
        <div 
          id="advanced-filters-panel"
          className="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-4 shadow-xs"
        >
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700/60 pb-3">
            <span className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">
              Filter By Attributes
            </span>
            {hasActiveFilters && (
              <button
                onClick={handleResetFilters}
                className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold hover:underline"
              >
                Reset All Filters
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
            {/* Subject Selector */}
            <div>
              <label className="block text-slate-500 dark:text-slate-400 font-semibold mb-1">
                Subject
              </label>
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-hidden"
              >
                {availableSubjects.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            {/* Priority Selector */}
            <div>
              <label className="block text-slate-500 dark:text-slate-400 font-semibold mb-1">
                Priority
              </label>
              <select
                value={selectedPriority}
                onChange={(e) => setSelectedPriority(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-hidden"
              >
                <option value="All">All Priorities</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>

            {/* Task Type Selector */}
            <div>
              <label className="block text-slate-500 dark:text-slate-400 font-semibold mb-1">
                Task Type
              </label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-hidden"
              >
                <option value="All">All Types</option>
                <option value="Assignment">Assignment</option>
                <option value="Project">Project</option>
                <option value="Quiz">Quiz</option>
                <option value="Exam">Exam</option>
                <option value="Research">Research</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Sort Selector */}
            <div>
              <label className="block text-slate-500 dark:text-slate-400 font-semibold mb-1">
                Sort By
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-hidden"
              >
                <option value="deadline-asc">Deadline (Earliest first)</option>
                <option value="deadline-desc">Deadline (Latest first)</option>
                <option value="priority-desc">Priority (High to Low)</option>
                <option value="created-desc">Date Added (Newest)</option>
                <option value="name-asc">Task Name (A-Z)</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Task List Content */}
      <div className="space-y-3">
        {filteredTasks.length === 0 ? (
          <div className="p-12 text-center bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-xs">
            <div className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-700/60 text-slate-400 mx-auto flex items-center justify-center mb-3">
              <Search className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-slate-800 dark:text-white">
              No matching tasks found
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-xs mx-auto">
              {hasActiveFilters
                ? 'Try adjusting your search query or removing active filter tags.'
                : 'You have not added any tasks yet. Click the button below to get started!'}
            </p>
            {hasActiveFilters ? (
              <button
                onClick={handleResetFilters}
                className="mt-4 px-3.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold hover:bg-slate-200"
              >
                Reset Filters
              </button>
            ) : (
              <button
                onClick={onOpenAddTask}
                className="mt-4 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 shadow-xs"
              >
                Create First Task
              </button>
            )}
          </div>
        ) : (
          filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onToggleStatus={onToggleStatus}
              onChangeStatus={onChangeStatus}
              onEdit={onEditTask}
              onDelete={onDeleteTask}
            />
          ))
        )}
      </div>

    </div>
  );
};
