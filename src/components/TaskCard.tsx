import React, { useState } from 'react';
import { 
  Check, 
  MoreVertical, 
  Edit3, 
  Trash2, 
  ChevronDown, 
  ChevronUp,
  FileText,
  FolderGit2,
  HelpCircle,
  Award,
  FlaskConical,
  BookMarked,
  Clock,
  Calendar
} from 'lucide-react';
import { Task, TaskStatus, Priority, TaskType } from '../types';
import { formatDisplayDate, getDeadlineBadge, isTaskOverdue, isTaskDueToday } from '../utils/dateUtils';

interface TaskCardProps {
  task: Task;
  onToggleStatus: (taskId: string) => void;
  onChangeStatus: (taskId: string, newStatus: TaskStatus) => void;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onToggleStatus,
  onChangeStatus,
  onEdit,
  onDelete,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showOptions, setShowOptions] = useState(false);

  const isCompleted = task.status === 'Completed';
  const isOverdue = isTaskOverdue(task);
  const isDueToday = isTaskDueToday(task);
  const deadlineInfo = getDeadlineBadge(task);

  // Clean icon symbol & styling for the left avatar box
  const getIconBadge = () => {
    if (isCompleted) {
      return (
        <div className="w-10 h-10 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 rounded-xl flex items-center justify-center font-bold shrink-0">
          <Check className="w-5 h-5 stroke-[2.5]" />
        </div>
      );
    }
    if (isOverdue || task.priority === 'High') {
      return (
        <div className="w-10 h-10 bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 rounded-xl flex items-center justify-center font-bold text-base shrink-0">
          !
        </div>
      );
    }
    if (task.taskType === 'Exam' || task.taskType === 'Quiz') {
      return (
        <div className="w-10 h-10 bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 rounded-xl flex items-center justify-center font-bold text-base shrink-0">
          ✎
        </div>
      );
    }
    return (
      <div className="w-10 h-10 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 rounded-xl flex items-center justify-center font-bold text-sm shrink-0">
        📄
      </div>
    );
  };

  // Priority Pill Badge
  const getPriorityPill = () => {
    if (task.priority === 'High') {
      return (
        <span className="px-2.5 py-0.5 bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 border border-rose-100 dark:border-rose-900/40 text-[10px] font-bold uppercase rounded-full tracking-wider whitespace-nowrap">
          High Priority
        </span>
      );
    }
    if (task.priority === 'Medium') {
      return (
        <span className="px-2.5 py-0.5 bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-900/40 text-[10px] font-bold uppercase rounded-full tracking-wider whitespace-nowrap">
          Medium
        </span>
      );
    }
    return (
      <span className="px-2.5 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-[10px] font-bold uppercase rounded-full tracking-wider whitespace-nowrap">
        Low
      </span>
    );
  };

  return (
    <div
      id={`task-card-${task.id}`}
      className={`group relative bg-white dark:bg-slate-800/95 p-4 rounded-2xl border transition-all duration-150 shadow-xs hover:shadow-sm ${
        isCompleted
          ? 'border-slate-200 dark:border-slate-700/60 opacity-60'
          : isOverdue
          ? 'border-rose-200 dark:border-rose-900/50 hover:border-rose-300'
          : 'border-slate-200 dark:border-slate-700/80 hover:border-slate-300 dark:hover:border-slate-600'
      }`}
    >
      <div className="flex items-start sm:items-center gap-3 sm:gap-4">
        
        {/* Type / Priority Icon Box */}
        {getIconBadge()}

        {/* Text Details */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3
              className={`font-bold text-slate-800 dark:text-slate-100 text-sm sm:text-base leading-snug transition-all truncate ${
                isCompleted ? 'line-through text-slate-400 dark:text-slate-500' : ''
              }`}
            >
              {task?.name || 'Untitled Task'}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">
            <span className="text-slate-700 dark:text-slate-300 font-semibold">{task.subject}</span>
            <span>•</span>
            <span>{task.taskType}</span>
            <span>•</span>
            <span className={isOverdue && !isCompleted ? 'text-rose-600 dark:text-rose-400 font-semibold' : ''}>
              {isCompleted ? 'Completed' : deadlineInfo.text}
            </span>
          </div>

          {/* Collapsible description */}
          {task.description && (
            <div className="mt-1.5">
              <p
                className={`text-xs text-slate-600 dark:text-slate-300 leading-relaxed ${
                  !isExpanded && task.description.length > 90 ? 'line-clamp-1' : ''
                }`}
              >
                {task.description}
              </p>
              {task.description.length > 90 && (
                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-0.5 mt-0.5"
                >
                  {isExpanded ? (
                    <>Show less <ChevronUp className="w-3 h-3" /></>
                  ) : (
                    <>Details <ChevronDown className="w-3 h-3" /></>
                  )}
                </button>
              )}
            </div>
          )}
        </div>

        {/* Right Actions & Priority Pill */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0 self-start sm:self-center">
          
          {/* Priority Pill (hidden on tiny screens if needed, otherwise visible) */}
          <div className="hidden sm:block">
            {getPriorityPill()}
          </div>

          {/* Minimalist 1-Tap Checkbox */}
          <button
            id={`btn-toggle-task-${task.id}`}
            onClick={() => onToggleStatus(task.id)}
            title={isCompleted ? 'Mark as Pending' : 'Mark as Completed'}
            className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
              isCompleted
                ? 'bg-emerald-500 border-2 border-emerald-500 text-white shadow-xs'
                : 'border-2 border-slate-300 dark:border-slate-600 hover:border-indigo-600 dark:hover:border-indigo-400 bg-transparent'
            }`}
          >
            {isCompleted && <Check className="w-3.5 h-3.5 stroke-[3]" />}
          </button>

          {/* Quick Dropdown Options */}
          <div className="relative">
            <button
              onClick={() => setShowOptions(!showOptions)}
              className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700/60 transition-colors"
              title="More options"
            >
              <MoreVertical className="w-4 h-4" />
            </button>

            {showOptions && (
              <>
                <div 
                  className="fixed inset-0 z-10" 
                  onClick={() => setShowOptions(false)} 
                />
                <div className="absolute right-0 top-8 z-20 w-36 bg-white dark:bg-slate-900 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 py-1 text-xs font-medium text-slate-700 dark:text-slate-300 animate-in fade-in zoom-in-95 duration-100">
                  <button
                    onClick={() => {
                      setShowOptions(false);
                      onEdit(task);
                    }}
                    className="w-full px-3 py-2 text-left hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit Task</span>
                  </button>
                  <button
                    onClick={() => {
                      setShowOptions(false);
                      const next = task.status === 'Completed' ? 'Pending' : 'Completed';
                      onChangeStatus(task.id, next);
                    }}
                    className="w-full px-3 py-2 text-left hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>{isCompleted ? 'Mark Pending' : 'Mark Complete'}</span>
                  </button>
                  <div className="my-1 border-t border-slate-100 dark:border-slate-800" />
                  <button
                    onClick={() => {
                      setShowOptions(false);
                      if (window.confirm(`Delete task "${task.name}"?`)) {
                        onDelete(task.id);
                      }
                    }}
                    className="w-full px-3 py-2 text-left text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 flex items-center gap-2"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              </>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};

