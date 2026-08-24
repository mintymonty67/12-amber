import React from 'react';
import { 
  X, 
  Bell, 
  AlertCircle, 
  Clock, 
  Calendar, 
  CheckCircle2, 
  Flame, 
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { Task, TaskStatus } from '../types';
import { 
  getDaysRemaining, 
  isTaskOverdue, 
  isTaskDueToday, 
  isTaskDueTomorrow, 
  formatDisplayDate 
} from '../utils/dateUtils';

interface RemindersDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  tasks: Task[];
  onToggleStatus: (taskId: string) => void;
  onNavigateToTask: () => void;
}

export const RemindersDrawer: React.FC<RemindersDrawerProps> = ({
  isOpen,
  onClose,
  tasks,
  onToggleStatus,
  onNavigateToTask,
}) => {
  if (!isOpen) return null;

  const overdueTasks = tasks.filter((t) => isTaskOverdue(t));
  const todayTasks = tasks.filter((t) => t.status !== 'Completed' && isTaskDueToday(t));
  const tomorrowTasks = tasks.filter((t) => t.status !== 'Completed' && isTaskDueTomorrow(t));
  const threeDaysTasks = tasks.filter((t) => {
    if (t.status === 'Completed') return false;
    const days = getDaysRemaining(t.deadline);
    return days === 2 || days === 3;
  });

  const totalUrgent = overdueTasks.length + todayTasks.length + tomorrowTasks.length + threeDaysTasks.length;

  const requestBrowserNotifications = () => {
    if ('Notification' in window) {
      Notification.requestPermission().then((perm) => {
        if (perm === 'granted') {
          new Notification('TaskTrack Reminders Active', {
            body: `You have ${todayTasks.length} task(s) due today. Keep up the great work!`,
            icon: '/favicon.ico',
          });
        }
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/60 backdrop-blur-xs flex justify-end">
      <div 
        id="reminders-drawer-panel"
        className="w-full max-w-md bg-white dark:bg-slate-900 h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-200"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50/60 dark:bg-slate-800/60">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center">
              <Bell className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Approaching Deadlines
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {totalUrgent} urgent alert{totalUrgent === 1 ? '' : 's'}
              </p>
            </div>
          </div>

          <button
            id="btn-close-reminders"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content list */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {totalUrgent === 0 ? (
            <div className="py-12 text-center">
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center mb-3">
                <Sparkles className="w-7 h-7" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                All caught up! 🎉
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-xs mx-auto">
                You have no overdue or urgent deadlines approaching in the next 3 days.
              </p>
            </div>
          ) : (
            <>
              {/* Overdue Section */}
              {overdueTasks.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wider">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>Overdue Deadlines ({overdueTasks.length})</span>
                  </div>
                  <div className="space-y-2">
                    {overdueTasks.map((t) => (
                      <div
                        key={t.id}
                        className="p-3 rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/50 dark:bg-rose-950/30 flex items-start justify-between gap-2"
                      >
                        <div>
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-rose-100 dark:bg-rose-900 text-rose-700 dark:text-rose-300">
                            {t.subject}
                          </span>
                          <h4 className="text-xs font-bold text-slate-900 dark:text-white mt-1">
                            {t?.name || 'Task'}
                          </h4>
                          <p className="text-[11px] text-rose-600 dark:text-rose-400 mt-0.5">
                            Due date passed: {formatDisplayDate(t.deadline, true)}
                          </p>
                        </div>
                        <button
                          onClick={() => onToggleStatus(t.id)}
                          className="shrink-0 p-1.5 text-slate-400 hover:text-emerald-600 rounded-lg hover:bg-white dark:hover:bg-slate-800"
                          title="Mark Complete"
                        >
                          <CheckCircle2 className="w-5 h-5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Due Today */}
              {todayTasks.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
                    <Flame className="w-3.5 h-3.5" />
                    <span>Due Today ({todayTasks.length})</span>
                  </div>
                  <div className="space-y-2">
                    {todayTasks.map((t) => (
                      <div
                        key={t.id}
                        className="p-3 rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/50 dark:bg-amber-950/30 flex items-start justify-between gap-2"
                      >
                        <div>
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-900 text-amber-800 dark:text-amber-300">
                            {t.subject}
                          </span>
                          <h4 className="text-xs font-bold text-slate-900 dark:text-white mt-1">
                            {t?.name || 'Task'}
                          </h4>
                          <p className="text-[11px] text-amber-700 dark:text-amber-300 mt-0.5">
                            Submit by: {formatDisplayDate(t.deadline, true)}
                          </p>
                        </div>
                        <button
                          onClick={() => onToggleStatus(t.id)}
                          className="shrink-0 p-1.5 text-slate-400 hover:text-emerald-600 rounded-lg hover:bg-white dark:hover:bg-slate-800"
                          title="Mark Complete"
                        >
                          <CheckCircle2 className="w-5 h-5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Due Tomorrow (1 Day Before) */}
              {tomorrowTasks.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-orange-600 dark:text-orange-400 uppercase tracking-wider">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Due Tomorrow ({tomorrowTasks.length})</span>
                  </div>
                  <div className="space-y-2">
                    {tomorrowTasks.map((t) => (
                      <div
                        key={t.id}
                        className="p-3 rounded-xl border border-orange-200 dark:border-orange-900/60 bg-orange-50/40 dark:bg-orange-950/20 flex items-start justify-between gap-2"
                      >
                        <div>
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-300">
                            {t.subject}
                          </span>
                          <h4 className="text-xs font-bold text-slate-900 dark:text-white mt-1">
                            {t?.name || 'Task'}
                          </h4>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                            Due tomorrow: {formatDisplayDate(t.deadline, true)}
                          </p>
                        </div>
                        <button
                          onClick={() => onToggleStatus(t.id)}
                          className="shrink-0 p-1.5 text-slate-400 hover:text-emerald-600 rounded-lg hover:bg-white dark:hover:bg-slate-800"
                          title="Mark Complete"
                        >
                          <CheckCircle2 className="w-5 h-5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Due in 2-3 Days */}
              {threeDaysTasks.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Due in 2 to 3 Days ({threeDaysTasks.length})</span>
                  </div>
                  <div className="space-y-2">
                    {threeDaysTasks.map((t) => (
                      <div
                        key={t.id}
                        className="p-3 rounded-xl border border-blue-100 dark:border-blue-900/40 bg-blue-50/30 dark:bg-blue-950/20 flex items-start justify-between gap-2"
                      >
                        <div>
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-300">
                            {t.subject}
                          </span>
                          <h4 className="text-xs font-bold text-slate-900 dark:text-white mt-1">
                            {t?.name || 'Task'}
                          </h4>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                            {formatDisplayDate(t.deadline, true)}
                          </p>
                        </div>
                        <button
                          onClick={() => onToggleStatus(t.id)}
                          className="shrink-0 p-1.5 text-slate-400 hover:text-emerald-600 rounded-lg hover:bg-white dark:hover:bg-slate-800"
                          title="Mark Complete"
                        >
                          <CheckCircle2 className="w-5 h-5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 space-y-2">
          <button
            onClick={() => {
              onClose();
              onNavigateToTask();
            }}
            className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-xs transition-colors flex items-center justify-center gap-1.5"
          >
            <span>View All in Task Manager</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
          
          <button
            onClick={requestBrowserNotifications}
            className="w-full py-2 rounded-xl text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors text-center"
          >
            Enable Browser Push Notifications 🔔
          </button>
        </div>

      </div>
    </div>
  );
};
