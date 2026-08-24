import React from 'react';
import { 
  LayoutDashboard, 
  CheckSquare, 
  Calendar as CalendarIcon, 
  PieChart, 
  BookOpen, 
  Settings, 
  Plus, 
  Bell,
  Search,
  CheckCircle2,
  HardDrive
} from 'lucide-react';
import { ActiveTab, StudentProfile } from '../types';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  onOpenAddTask: () => void;
  urgentCount?: number;
  onOpenReminders: () => void;
  profile?: StudentProfile;
  tasksCount?: number;
  completedTasksCount?: number;
  searchQuery?: string;
  onSearchChange?: (q: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenAddTask,
  urgentCount = 0,
  onOpenReminders,
  profile,
  tasksCount = 0,
  completedTasksCount = 0,
  searchQuery = '',
  onSearchChange = (_q: string) => {},
}) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'tasks', label: 'My Tasks', icon: CheckSquare },
    { id: 'calendar', label: 'Calendar', icon: CalendarIcon },
    { id: 'progress', label: 'Progress', icon: PieChart },
    { id: 'docs', label: 'Project Guide', icon: BookOpen },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  // User initials with safe fallback
  const studentName = profile?.name || 'Alex Rivera';
  const initials = studentName
    .split(' ')
    .filter(Boolean)
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase() || 'SH';

  const syncPercent = tasksCount > 0 ? Math.round((completedTasksCount / tasksCount) * 100) : 100;

  return (
    <>
      {/* Desktop Left Sidebar */}
      <aside 
        id="desktop-sidebar"
        className="hidden lg:flex w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex-col h-screen sticky top-0 shrink-0 select-none z-20"
      >
        {/* Brand Section */}
        <div className="p-6 border-b border-slate-200 dark:border-slate-800">
          <div 
            onClick={() => setActiveTab('dashboard')}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-sm shadow-sm group-hover:scale-105 transition-transform">
              S
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white leading-none">
                StudySync
              </h1>
            </div>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-1.5 pl-0.5">
            Senior High Tracker
          </p>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto no-scrollbar">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`sidebar-nav-${item.id}`}
                onClick={() => setActiveTab(item.id as ActiveTab)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-colors text-left ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 font-semibold'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400 opacity-80'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Storage & Progress Mini Widget at Sidebar Bottom */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800">
          <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
            <div className="flex items-center justify-between mb-2">
              <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center gap-1">
                <HardDrive className="w-3 h-3" />
                Storage & Sync
              </p>
              <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400">
                {syncPercent}%
              </span>
            </div>
            <div className="h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full mb-2 overflow-hidden">
              <div 
                className="h-full bg-indigo-500 rounded-full transition-all duration-500"
                style={{ width: `${syncPercent}%` }}
              />
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
              {completedTasksCount} of {tasksCount} tasks completed
            </p>
          </div>
        </div>
      </aside>

      {/* Top Header Bar for Desktop & Mobile */}
      <header 
        id="top-header"
        className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-4 sm:px-8 sticky top-0 z-30 transition-colors"
      >
        {/* Mobile Brand / Desktop Search */}
        <div className="flex items-center gap-3 flex-1 max-w-md">
          {/* Brand on mobile only */}
          <div 
            onClick={() => setActiveTab('dashboard')}
            className="flex lg:hidden items-center gap-2 cursor-pointer shrink-0"
          >
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
              S
            </div>
            <span className="font-bold text-base text-slate-900 dark:text-white">
              StudySync
            </span>
          </div>

          {/* Clean Search Input */}
          <div className="hidden sm:flex items-center gap-2.5 bg-slate-100 dark:bg-slate-800 px-4 py-2 rounded-xl w-full max-w-sm border border-transparent focus-within:border-slate-300 dark:focus-within:border-slate-700 focus-within:bg-white dark:focus-within:bg-slate-900 transition-all">
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              id="global-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                if (activeTab !== 'tasks' && e.target.value.trim().length > 0) {
                  setActiveTab('tasks');
                }
              }}
              placeholder="Search assignments, projects..."
              className="bg-transparent border-none text-xs sm:text-sm text-slate-800 dark:text-slate-100 outline-none w-full placeholder-slate-400"
            />
          </div>
        </div>

        {/* Right Header Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Reminders Bell with Badge */}
          <button
            id="btn-reminders-bell"
            onClick={onOpenReminders}
            title="Approaching Deadlines & Reminders"
            className="relative p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus:outline-hidden"
          >
            <Bell className="w-5 h-5" />
            {urgentCount > 0 && (
              <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white ring-2 ring-white dark:ring-slate-900">
                {urgentCount}
              </span>
            )}
          </button>

          {/* New Task Button */}
          <button
            id="btn-add-task-header"
            onClick={onOpenAddTask}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-3.5 py-2 sm:px-4 sm:py-2 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-1.5 shadow-sm shadow-indigo-200 dark:shadow-none transition-all active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>New Task</span>
          </button>

          {/* Profile Avatar Pill */}
          <div 
            onClick={() => setActiveTab('settings')}
            title={`${studentName} (${profile?.strand || 'Student'})`}
            className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer hover:ring-2 hover:ring-indigo-500 transition-all ml-1 shrink-0"
          >
            {initials}
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation */}
      <nav 
        id="mobile-bottom-nav" 
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 px-2 py-1.5 shadow-lg"
      >
        <div className="flex items-center justify-around">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`mobile-nav-${item.id}`}
                onClick={() => setActiveTab(item.id as ActiveTab)}
                className={`flex flex-col items-center py-1 px-2.5 rounded-lg text-[10px] sm:text-[11px] font-medium transition-all ${
                  isActive
                    ? 'text-indigo-600 dark:text-indigo-400 font-semibold'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                <Icon className={`w-4 h-4 sm:w-5 sm:h-5 mb-0.5 ${isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};

