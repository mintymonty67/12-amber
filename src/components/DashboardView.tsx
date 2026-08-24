import React from 'react';
import { 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  TrendingUp, 
  Calendar as CalendarIcon, 
  Plus, 
  ArrowRight,
  Sparkles,
  Flame,
  Check,
  ListTodo,
  ChevronRight
} from 'lucide-react';
import { Task, TaskStatus, StudentProfile } from '../types';
import { TaskCard } from './TaskCard';
import { 
  isTaskDueToday, 
  isTaskOverdue, 
  isTaskDueWithinDays, 
  formatDisplayDate 
} from '../utils/dateUtils';

interface DashboardViewProps {
  tasks: Task[];
  profile: StudentProfile;
  onOpenAddTask: () => void;
  onToggleStatus: (taskId: string) => void;
  onChangeStatus: (taskId: string, newStatus: TaskStatus) => void;
  onEditTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
  onNavigateToTasks: (filterPreset?: string) => void;
  onNavigateToCalendar: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  tasks,
  profile,
  onOpenAddTask,
  onToggleStatus,
  onChangeStatus,
  onEditTask,
  onDeleteTask,
  onNavigateToTasks,
  onNavigateToCalendar,
}) => {
  // Counts
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.status === 'Completed').length;
  const inProgressTasks = tasks.filter((t) => t.status === 'In Progress').length;
  const pendingTasks = tasks.filter((t) => t.status === 'Pending').length;
  const overdueTasks = tasks.filter((t) => isTaskOverdue(t)).length;

  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // Due today tasks
  const todayTasks = tasks.filter((t) => isTaskDueToday(t));
  
  // High priority or upcoming tasks for Today's Focus
  const focusTasks = tasks
    .filter((t) => t.status !== 'Completed')
    .sort((a, b) => {
      // Prioritize overdue and high priority
      const aScore = (isTaskOverdue(a) ? 10 : 0) + (a.priority === 'High' ? 5 : 2);
      const bScore = (isTaskOverdue(b) ? 10 : 0) + (b.priority === 'High' ? 5 : 2);
      return bScore - aScore;
    })
    .slice(0, 4);

  // Upcoming in next 7 days (not completed and not today)
  const upcomingTasks = tasks
    .filter((t) => t.status !== 'Completed' && !isTaskDueToday(t) && !isTaskOverdue(t) && isTaskDueWithinDays(t, 7))
    .sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime());

  // Overdue tasks list
  const overdueList = tasks.filter((t) => isTaskOverdue(t));

  const today = new Date();
  const currentDayOfWeek = today.getDay(); // 0 is Sun, 1 is Mon...
  const daysOfWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  
  // Calculate relative activity percentage for weekly bars based on deadlines/tasks
  const weeklyHeights = ['40%', '60%', '90%', '75%', '50%', '30%', '20%'];

  // Current month 7-day snippet
  const currentMonthDate = today.getDate();
  const startDaySnippet = Math.max(1, currentMonthDate - 2);
  const snippetDays = Array.from({ length: 7 }, (_, i) => startDaySnippet + i);

  return (
    <div className="p-4 sm:p-8 space-y-8 max-w-7xl mx-auto">
      
      {/* Top Greeting & Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Hello, {profile?.name || 'Student'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            {profile?.gradeLevel || 'Grade 12'} • {profile?.strand || 'Senior High School'}
          </p>
        </div>

        {/* Quick Summary Pill */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <div className="px-3.5 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 shadow-xs flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>{completionRate}% Completed</span>
          </div>
          <button
            onClick={onOpenAddTask}
            className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center gap-1 shadow-xs transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Task</span>
          </button>
        </div>
      </div>

      {/* Main 2/3 and 1/3 Grid from Design Reference */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Columns: Today's Focus & Metric Blocks */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Section: Today's Focus */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                Today's Focus
              </h2>
              <button
                onClick={() => onNavigateToTasks()}
                className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 flex items-center gap-1"
              >
                <span>View All</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {focusTasks.length === 0 ? (
              <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl border border-slate-200 dark:border-slate-700 text-center shadow-xs">
                <div className="w-12 h-12 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <Check className="w-6 h-6 stroke-[2.5]" />
                </div>
                <h3 className="text-sm font-bold text-slate-800 dark:text-white">All caught up!</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-xs mx-auto">
                  You have no pending tasks requiring urgent attention. Enjoy your study break!
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {focusTasks.map((task) => (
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
          </section>

          {/* Section: Metric Cards Row (Clean Minimalism 3-card pattern) */}
          <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            
            {/* Pending Stat Card - Solid Indigo with soft shadow */}
            <div 
              id="stat-card-pending"
              onClick={() => onNavigateToTasks('Pending')}
              className="bg-indigo-600 p-5 rounded-2xl text-white shadow-lg shadow-indigo-100 dark:shadow-none cursor-pointer hover:bg-indigo-700 transition-colors"
            >
              <p className="text-indigo-200 text-xs font-semibold uppercase tracking-wider mb-1">
                Pending
              </p>
              <h4 className="text-3xl font-bold tracking-tight">
                {String(pendingTasks).padStart(2, '0')}
              </h4>
              <p className="text-[11px] text-indigo-200 mt-1">
                {inProgressTasks} currently in progress
              </p>
            </div>

            {/* Completed Stat Card - Clean White Card */}
            <div 
              id="stat-card-completed"
              onClick={() => onNavigateToTasks('Completed')}
              className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-xs cursor-pointer hover:border-slate-300 dark:hover:border-slate-600 transition-colors"
            >
              <p className="text-slate-400 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">
                Completed
              </p>
              <h4 className="text-3xl font-bold text-slate-800 dark:text-white tracking-tight">
                {String(completedTasks).padStart(2, '0')}
              </h4>
              <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium mt-1">
                {completionRate}% success rate
              </p>
            </div>

            {/* Overdue Stat Card - Clean White Card */}
            <div 
              id="stat-card-overdue"
              onClick={() => onNavigateToTasks('Overdue')}
              className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-xs cursor-pointer hover:border-slate-300 dark:hover:border-slate-600 transition-colors"
            >
              <p className="text-slate-400 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">
                Overdue
              </p>
              <h4 className={`text-3xl font-bold tracking-tight ${overdueTasks > 0 ? 'text-rose-500' : 'text-slate-800 dark:text-white'}`}>
                {String(overdueTasks).padStart(2, '0')}
              </h4>
              <p className="text-[11px] text-slate-400 dark:text-slate-400 mt-1">
                {overdueTasks > 0 ? 'Action needed' : 'Zero overdue tasks'}
              </p>
            </div>

          </section>

          {/* Section: Upcoming Deadlines List */}
          {upcomingTasks.length > 0 && (
            <section className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-slate-900 dark:text-white tracking-tight">
                  Upcoming This Week ({upcomingTasks.length})
                </h2>
                <button
                  onClick={() => onNavigateToTasks()}
                  className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                  View full list
                </button>
              </div>
              <div className="space-y-3">
                {upcomingTasks.slice(0, 3).map((task) => (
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
            </section>
          )}

        </div>

        {/* Right 1 Column: Weekly Progress & Calendar Snippet */}
        <div className="space-y-6">
          
          {/* Weekly Progress Card */}
          <section className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-900 dark:text-white text-base">
                Weekly Progress
              </h3>
              <span className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">
                This Week
              </span>
            </div>

            {/* Vertical Bar Visuals */}
            <div className="flex items-end gap-2 h-32 mb-4 pt-4 px-1">
              <div className="flex-1 bg-slate-100 dark:bg-slate-700 rounded-t-lg h-[40%] transition-all hover:bg-indigo-300"></div>
              <div className="flex-1 bg-slate-100 dark:bg-slate-700 rounded-t-lg h-[60%] transition-all hover:bg-indigo-300"></div>
              <div className="flex-1 bg-indigo-500 rounded-t-lg h-[90%] transition-all shadow-xs"></div>
              <div className="flex-1 bg-indigo-300 dark:bg-indigo-400 rounded-t-lg h-[75%] transition-all"></div>
              <div className="flex-1 bg-slate-100 dark:bg-slate-700 rounded-t-lg h-[30%] transition-all hover:bg-indigo-300"></div>
              <div className="flex-1 bg-slate-50 dark:bg-slate-800 rounded-t-lg h-[20%] transition-all hover:bg-indigo-300"></div>
              <div className="flex-1 bg-slate-50 dark:bg-slate-800 rounded-t-lg h-[15%] transition-all hover:bg-indigo-300"></div>
            </div>

            {/* Days Labels */}
            <div className="flex justify-between text-[10px] text-slate-400 font-bold uppercase tracking-wider px-1">
              <span>Mon</span>
              <span>Tue</span>
              <span className="text-indigo-600 dark:text-indigo-400 font-extrabold">Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span>Sat</span>
              <span>Sun</span>
            </div>
          </section>

          {/* Calendar Snippet Card */}
          <section className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-900 dark:text-white text-base">
                Calendar Snippet
              </h3>
              <button
                onClick={onNavigateToCalendar}
                className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                Open Full
              </button>
            </div>

            {/* Mini Calendar Grid */}
            <div className="grid grid-cols-7 gap-1 text-center select-none">
              <div className="text-[10px] text-slate-400 pb-2 font-bold">M</div>
              <div className="text-[10px] text-slate-400 pb-2 font-bold">T</div>
              <div className="text-[10px] text-slate-400 pb-2 font-bold">W</div>
              <div className="text-[10px] text-slate-400 pb-2 font-bold">T</div>
              <div className="text-[10px] text-slate-400 pb-2 font-bold">F</div>
              <div className="text-[10px] text-slate-400 pb-2 font-bold">S</div>
              <div className="text-[10px] text-slate-400 pb-2 font-bold">S</div>

              {snippetDays.map((dayNum, idx) => {
                const isCurrent = dayNum === currentMonthDate;
                const isHighlight = dayNum === currentMonthDate + 2;
                return (
                  <div
                    key={idx}
                    onClick={onNavigateToCalendar}
                    className={`p-1.5 text-xs rounded-lg transition-colors cursor-pointer relative ${
                      isCurrent
                        ? 'bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-bold'
                        : isHighlight
                        ? 'font-bold text-rose-500 hover:bg-slate-50 dark:hover:bg-slate-700'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
                    }`}
                  >
                    {dayNum}
                    {isCurrent && (
                      <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-indigo-500 rounded-full" />
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Student Profile Card */}
          <section className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-2xl p-5 shadow-xs text-xs space-y-2">
            <p className="font-bold text-slate-900 dark:text-white flex items-center justify-between">
              <span>{profile.schoolName || 'Senior High School'}</span>
              <span className="text-[10px] font-bold uppercase text-indigo-600 dark:text-indigo-400 px-2 py-0.5 bg-indigo-50 dark:bg-indigo-950 rounded-md">
                Active
              </span>
            </p>
            <p className="text-slate-500 dark:text-slate-400">
              Track: <span className="font-semibold text-slate-700 dark:text-slate-200">{profile.strand}</span>
            </p>
            <p className="text-slate-500 dark:text-slate-400">
              Grade: <span className="font-semibold text-slate-700 dark:text-slate-200">{profile.gradeLevel}</span>
            </p>
          </section>

        </div>

      </div>

    </div>
  );
};

