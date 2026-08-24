import React from 'react';
import { 
  CheckCircle2, 
  Clock, 
  TrendingUp, 
  AlertCircle, 
  Award, 
  BookOpen, 
  Target,
  Sparkles,
  Flame,
  Check
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Task, TaskType } from '../types';
import { isTaskOverdue } from '../utils/dateUtils';

interface ProgressViewProps {
  tasks: Task[];
}

export const ProgressView: React.FC<ProgressViewProps> = ({ tasks }) => {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.status === 'Completed').length;
  const inProgressTasks = tasks.filter((t) => t.status === 'In Progress').length;
  const pendingTasks = tasks.filter((t) => t.status === 'Pending').length;
  const overdueTasks = tasks.filter((t) => isTaskOverdue(t)).length;

  const completionPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // Group by Subject
  const subjectStats = React.useMemo(() => {
    const map: Record<string, { total: number; completed: number; inProgress: number; pending: number }> = {};
    tasks.forEach((t) => {
      if (!map[t.subject]) {
        map[t.subject] = { total: 0, completed: 0, inProgress: 0, pending: 0 };
      }
      map[t.subject].total += 1;
      if (t.status === 'Completed') map[t.subject].completed += 1;
      else if (t.status === 'In Progress') map[t.subject].inProgress += 1;
      else map[t.subject].pending += 1;
    });
    return Object.entries(map).sort((a, b) => b[1].total - a[1].total);
  }, [tasks]);

  // Group by Task Type
  const taskTypeStats = React.useMemo(() => {
    const types: TaskType[] = ['Assignment', 'Project', 'Quiz', 'Exam', 'Research', 'Other'];
    return types.map((type) => {
      const ofType = tasks.filter((t) => t.taskType === type);
      const completed = ofType.filter((t) => t.status === 'Completed').length;
      return {
        type,
        total: ofType.length,
        completed,
        percentage: ofType.length > 0 ? Math.round((completed / ofType.length) * 100) : 0,
      };
    }).filter((item) => item.total > 0);
  }, [tasks]);

  const triggerCelebration = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });
  };

  return (
    <div className="p-4 sm:p-8 space-y-6 max-w-7xl mx-auto">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Academic Progress
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
          Track your overall completion rate, subject performance, and workload balance
        </p>
      </div>

      {/* Main Highlights Card */}
      <div className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="space-y-2 text-center md:text-left">
            <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 px-2.5 py-0.5 bg-indigo-50 dark:bg-indigo-950 rounded-full">
              Productivity Overview
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              {completionPercentage >= 80
                ? 'Outstanding Progress'
                : completionPercentage >= 50
                ? 'Steady Progress'
                : 'Getting Started'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md">
              You have completed <span className="font-semibold text-slate-900 dark:text-white">{completedTasks}</span> out of{' '}
              <span className="font-semibold text-slate-900 dark:text-white">{totalTasks}</span> academic requirements.
              {overdueTasks > 0 && ` ${overdueTasks} task(s) currently overdue.`}
            </p>

            {completionPercentage === 100 && totalTasks > 0 && (
              <button
                onClick={triggerCelebration}
                className="mt-2 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-semibold shadow-xs transition-colors"
              >
                <Sparkles className="w-4 h-4" />
                <span>Celebrate 100% Completion!</span>
              </button>
            )}
          </div>

          {/* Progress Circular Gauge */}
          <div className="flex flex-col items-center justify-center p-4 bg-slate-50 dark:bg-slate-900/60 rounded-2xl border border-slate-200 dark:border-slate-700">
            <div className="relative w-28 h-28 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                {/* Background Ring */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="currentColor"
                  strokeWidth="8"
                  className="text-slate-200 dark:text-slate-700"
                  fill="transparent"
                />
                {/* Progress Ring */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="currentColor"
                  strokeWidth="8"
                  strokeDasharray={251.2}
                  strokeDashoffset={251.2 - (251.2 * completionPercentage) / 100}
                  strokeLinecap="round"
                  className="text-indigo-600 dark:text-indigo-500 transition-all duration-1000 ease-out"
                  fill="transparent"
                />
              </svg>
              <div className="absolute flex flex-col items-center justify-center">
                <span className="text-2xl font-bold text-slate-900 dark:text-white">{completionPercentage}%</span>
                <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">Done</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Breakdown Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xs">
          <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">Completed</span>
          <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{completedTasks}</p>
          <div className="w-full bg-slate-100 dark:bg-slate-700 h-1.5 rounded-full mt-2 overflow-hidden">
            <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${completionPercentage}%` }} />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xs">
          <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">In Progress</span>
          <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{inProgressTasks}</p>
          <div className="w-full bg-slate-100 dark:bg-slate-700 h-1.5 rounded-full mt-2 overflow-hidden">
            <div 
              className="bg-blue-500 h-full rounded-full" 
              style={{ width: `${totalTasks > 0 ? (inProgressTasks / totalTasks) * 100 : 0}%` }} 
            />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xs">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Pending</span>
          <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{pendingTasks}</p>
          <div className="w-full bg-slate-100 dark:bg-slate-700 h-1.5 rounded-full mt-2 overflow-hidden">
            <div 
              className="bg-slate-400 h-full rounded-full" 
              style={{ width: `${totalTasks > 0 ? (pendingTasks / totalTasks) * 100 : 0}%` }} 
            />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xs">
          <span className="text-xs font-semibold text-rose-600 dark:text-rose-400">Overdue</span>
          <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{overdueTasks}</p>
          <div className="w-full bg-slate-100 dark:bg-slate-700 h-1.5 rounded-full mt-2 overflow-hidden">
            <div 
              className="bg-rose-500 h-full rounded-full" 
              style={{ width: `${totalTasks > 0 ? (overdueTasks / totalTasks) * 100 : 0}%` }} 
            />
          </div>
        </div>
      </div>

      {/* Two Column Section: Subject Progress & Task Type Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Subject-Wise Progress */}
        <div className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-6 space-y-4 shadow-xs">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700/60 pb-3">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                Progress by Subject
              </h3>
            </div>
            <span className="text-xs text-slate-500">
              {subjectStats.length} Subjects Tracked
            </span>
          </div>

          {subjectStats.length === 0 ? (
            <p className="text-xs text-slate-500 py-6 text-center">No tasks recorded yet.</p>
          ) : (
            <div className="space-y-4">
              {subjectStats.map(([subject, stats]) => {
                const subPct = Math.round((stats.completed / stats.total) * 100);
                return (
                  <div key={subject} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-800 dark:text-slate-200 truncate max-w-[200px]">
                        {subject}
                      </span>
                      <span className="text-slate-500 dark:text-slate-400">
                        {stats.completed}/{stats.total} completed ({subPct}%)
                      </span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-700 h-2 rounded-full overflow-hidden flex">
                      <div
                        className="bg-indigo-600 dark:bg-indigo-500 h-full rounded-full transition-all duration-500"
                        style={{ width: `${subPct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Task Type Breakdown */}
        <div className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-6 space-y-4 shadow-xs">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700/60 pb-3">
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                Task Type Distribution
              </h3>
            </div>
            <span className="text-xs text-slate-500">
              By Category
            </span>
          </div>

          {taskTypeStats.length === 0 ? (
            <p className="text-xs text-slate-500 py-6 text-center">No tasks recorded yet.</p>
          ) : (
            <div className="space-y-4">
              {taskTypeStats.map((item) => (
                <div key={item.type} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {item.type}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400">
                      {item.completed}/{item.total} done ({item.percentage}%)
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-indigo-600 dark:bg-indigo-500 h-full rounded-full transition-all duration-500"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Student Study Tip Callout */}
          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700 flex items-start gap-2.5 bg-slate-50 dark:bg-slate-900/40 p-3 rounded-xl">
            <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
            <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              <span className="font-semibold text-slate-900 dark:text-white">Senior High Tip: </span>
              Tackle High Priority items first using 25-minute Pomodoro study intervals. Completing tasks early eliminates last-minute cramming stress.
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
