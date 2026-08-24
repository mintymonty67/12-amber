import React, { useState, useMemo } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Calendar as CalendarIcon, 
  Plus, 
  Clock, 
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { Task, TaskStatus } from '../types';
import { TaskCard } from './TaskCard';
import { formatYYYYMMDD, formatDisplayDate } from '../utils/dateUtils';

interface CalendarViewProps {
  tasks: Task[];
  onOpenAddTaskWithDate: (dateStr: string) => void;
  onToggleStatus: (taskId: string) => void;
  onChangeStatus: (taskId: string, newStatus: TaskStatus) => void;
  onEditTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
}

export const CalendarView: React.FC<CalendarViewProps> = ({
  tasks,
  onOpenAddTaskWithDate,
  onToggleStatus,
  onChangeStatus,
  onEditTask,
  onDeleteTask,
}) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDateStr, setSelectedDateStr] = useState<string>(formatYYYYMMDD(new Date()));

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // Tasks grouped by YYYY-MM-DD
  const tasksByDate = useMemo(() => {
    const map: Record<string, Task[]> = {};
    tasks.forEach((task) => {
      if (task.deadline) {
        const dateKey = task.deadline.split('T')[0];
        if (!map[dateKey]) map[dateKey] = [];
        map[dateKey].push(task);
      }
    });
    return map;
  }, [tasks]);

  // Calendar matrix calculation
  const calendarDays = useMemo(() => {
    const firstDayIndex = new Date(year, month, 1).getDay();
    const totalDaysInMonth = new Date(year, month + 1, 0).getDate();
    const prevMonthTotalDays = new Date(year, month, 0).getDate();

    const days: Array<{
      date: Date;
      dateStr: string;
      dayNumber: number;
      isCurrentMonth: boolean;
      isToday: boolean;
      isSelected: boolean;
      tasks: Task[];
    }> = [];

    const todayStr = formatYYYYMMDD(new Date());

    // Previous month padding days
    for (let i = firstDayIndex - 1; i >= 0; i--) {
      const d = new Date(year, month - 1, prevMonthTotalDays - i);
      const str = formatYYYYMMDD(d);
      days.push({
        date: d,
        dateStr: str,
        dayNumber: prevMonthTotalDays - i,
        isCurrentMonth: false,
        isToday: str === todayStr,
        isSelected: str === selectedDateStr,
        tasks: tasksByDate[str] || [],
      });
    }

    // Current month days
    for (let i = 1; i <= totalDaysInMonth; i++) {
      const d = new Date(year, month, i);
      const str = formatYYYYMMDD(d);
      days.push({
        date: d,
        dateStr: str,
        dayNumber: i,
        isCurrentMonth: true,
        isToday: str === todayStr,
        isSelected: str === selectedDateStr,
        tasks: tasksByDate[str] || [],
      });
    }

    // Next month padding days to complete grid (up to 35 or 42)
    const remainingDays = (7 - (days.length % 7)) % 7;
    for (let i = 1; i <= remainingDays; i++) {
      const d = new Date(year, month + 1, i);
      const str = formatYYYYMMDD(d);
      days.push({
        date: d,
        dateStr: str,
        dayNumber: i,
        isCurrentMonth: false,
        isToday: str === todayStr,
        isSelected: str === selectedDateStr,
        tasks: tasksByDate[str] || [],
      });
    }

    return days;
  }, [year, month, selectedDateStr, tasksByDate]);

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const handleTodayJump = () => {
    const today = new Date();
    setCurrentDate(today);
    setSelectedDateStr(formatYYYYMMDD(today));
  };

  const monthName = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });
  const selectedDayTasks = tasksByDate[selectedDateStr] || [];

  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="p-4 sm:p-8 space-y-6 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Academic Calendar
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            View assignment deadlines, exam schedules, and submission dates by month
          </p>
        </div>

        {/* Month Navigation Controls */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            id="btn-calendar-prev"
            onClick={handlePrevMonth}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-xs"
            title="Previous Month"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <span className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white min-w-[130px] text-center">
            {monthName}
          </span>

          <button
            id="btn-calendar-next"
            onClick={handleNextMonth}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-xs"
            title="Next Month"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <button
            id="btn-calendar-today"
            onClick={handleTodayJump}
            className="ml-1 px-3 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 transition-colors shadow-xs"
          >
            Today
          </button>
        </div>
      </div>

      {/* Main Grid: Calendar on Left, Selected Day Details on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Monthly Grid (Spans 2 columns) */}
        <div className="lg:col-span-2 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xs p-4 sm:p-6 overflow-hidden">
          
          {/* Weekday headers */}
          <div className="grid grid-cols-7 gap-1 text-center font-bold text-[11px] text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-3">
            {weekdays.map((day) => (
              <div key={day} className="py-1">
                {day}
              </div>
            ))}
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
            {calendarDays.map((day) => {
              const hasTasks = day.tasks.length > 0;
              const hasPending = day.tasks.some((t) => t.status !== 'Completed');
              const hasHighPriority = day.tasks.some((t) => t.priority === 'High' && t.status !== 'Completed');

              return (
                <button
                  key={day.dateStr}
                  id={`cal-day-${day.dateStr}`}
                  onClick={() => setSelectedDateStr(day.dateStr)}
                  className={`min-h-[70px] sm:min-h-[80px] p-1.5 sm:p-2 rounded-xl border text-left transition-all flex flex-col justify-between ${
                    day.isSelected
                      ? 'border-indigo-600 dark:border-indigo-400 bg-indigo-50/40 dark:bg-indigo-950/40'
                      : day.isToday
                      ? 'border-indigo-300 dark:border-indigo-700 bg-indigo-50/15 dark:bg-slate-800'
                      : day.isCurrentMonth
                      ? 'border-slate-100 dark:border-slate-700/60 bg-white dark:bg-slate-800/80 hover:border-slate-300'
                      : 'border-transparent bg-slate-50/40 dark:bg-slate-900/30 opacity-40 hover:opacity-75'
                  }`}
                >
                  {/* Top: Day Number & Today indicator */}
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center ${
                        day.isToday
                          ? 'bg-indigo-600 text-white'
                          : day.isSelected
                          ? 'text-indigo-600 dark:text-indigo-400 font-extrabold'
                          : 'text-slate-800 dark:text-slate-200'
                      }`}
                    >
                      {day.dayNumber}
                    </span>

                    {hasTasks && (
                      <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded-full ${
                        hasHighPriority
                          ? 'bg-rose-100 text-rose-700 dark:bg-rose-900/60 dark:text-rose-300'
                          : 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/60 dark:text-indigo-300'
                      }`}>
                        {day.tasks.length}
                      </span>
                    )}
                  </div>

                  {/* Bottom: Task preview pills */}
                  <div className="mt-1 space-y-1 overflow-hidden">
                    {day.tasks.slice(0, 2).map((t) => (
                      <div
                        key={t.id}
                        className={`text-[9px] sm:text-[10px] px-1.5 py-0.5 rounded truncate font-medium ${
                          t.status === 'Completed'
                            ? 'line-through text-slate-400 bg-slate-100 dark:bg-slate-700/50'
                            : t.priority === 'High'
                            ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/70 dark:text-rose-300 font-semibold'
                            : 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300'
                        }`}
                      >
                        {t?.name || 'Task'}
                      </div>
                    ))}
                    {day.tasks.length > 2 && (
                      <div className="text-[9px] text-slate-400 font-bold px-1">
                        +{day.tasks.length - 2} more
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

        </div>

        {/* Right Column: Selected Date Task Details */}
        <div className="space-y-4">
          <div className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xs p-5 space-y-4">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-700">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  Agenda View
                </span>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  {formatDisplayDate(selectedDateStr)}
                </h2>
              </div>

              <button
                id="btn-add-task-calendar-date"
                onClick={() => onOpenAddTaskWithDate(selectedDateStr)}
                className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-xs transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Task</span>
              </button>
            </div>

            {/* Task list for selected day */}
            {selectedDayTasks.length === 0 ? (
              <div className="py-8 text-center">
                <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-700/60 text-slate-400 mx-auto flex items-center justify-center mb-2">
                  <CalendarIcon className="w-5 h-5" />
                </div>
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  No deadlines on this date
                </p>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Click "Add Task" to schedule an assignment or exam for this day.
                </p>
                <button
                  onClick={() => onOpenAddTaskWithDate(selectedDateStr)}
                  className="mt-3 text-xs text-indigo-600 dark:text-indigo-400 font-semibold hover:underline"
                >
                  + Schedule a task for this day
                </button>
              </div>
            ) : (
              <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
                <p className="text-xs font-medium text-slate-500">
                  {selectedDayTasks.length} {selectedDayTasks.length === 1 ? 'task' : 'tasks'} scheduled:
                </p>
                {selectedDayTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onToggleStatus={onToggleStatus}
                    onChangeStatus={onChangeStatus}
                    onEdit={onEditTask}
                    onDelete={onDeleteTask}
                  />
                ))}
              </div>
            )}

          </div>
        </div>

      </div>

    </div>
  );
};
