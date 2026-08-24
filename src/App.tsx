/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { ActiveTab, Task, TaskStatus, StudentProfile } from './types';
import { INITIAL_TASKS, DEFAULT_STUDENT_PROFILE } from './data/initialData';
import { Navbar } from './components/Navbar';
import { DashboardView } from './components/DashboardView';
import { TasksView } from './components/TasksView';
import { CalendarView } from './components/CalendarView';
import { ProgressView } from './components/ProgressView';
import { PresentationGuideView } from './components/PresentationGuideView';
import { SettingsView } from './components/SettingsView';
import { TaskModal } from './components/TaskModal';
import { RemindersDrawer } from './components/RemindersDrawer';
import { isTaskOverdue, isTaskDueToday, isTaskDueWithinDays } from './utils/dateUtils';

const STORAGE_KEY_TASKS = 'shs_tasks_tracker_data_v1';
const STORAGE_KEY_PROFILE = 'shs_tasks_tracker_profile_v1';

export default function App() {
  // Load tasks from localStorage or initialize with SHS sample data
  const [tasks, setTasks] = useState<Task[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_TASKS);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to load tasks from localStorage', e);
    }
    return INITIAL_TASKS;
  });

  // Load student profile
  const [profile, setProfile] = useState<StudentProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_PROFILE);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to load profile from localStorage', e);
    }
    return DEFAULT_STUDENT_PROFILE;
  });

  // Active view state
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [taskFilterPreset, setTaskFilterPreset] = useState<string | undefined>(undefined);
  const [globalSearchQuery, setGlobalSearchQuery] = useState('');

  // Modals & Drawers state
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [isRemindersDrawerOpen, setIsRemindersDrawerOpen] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_TASKS, JSON.stringify(tasks));
    } catch (e) {
      console.error('Failed to persist tasks', e);
    }
  }, [tasks]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_PROFILE, JSON.stringify(profile));
    } catch (e) {
      console.error('Failed to persist profile', e);
    }
  }, [profile]);

  // Urgent tasks count (due in <= 1 day or overdue)
  const urgentCount = tasks.filter(
    (t) => t.status !== 'Completed' && (isTaskOverdue(t) || isTaskDueToday(t) || isTaskDueWithinDays(t, 1))
  ).length;

  // Handler: Toggle Task Status with micro-confetti on complete
  const handleToggleStatus = (taskId: string) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id === taskId) {
          const nextStatus: TaskStatus = task.status === 'Completed' ? 'Pending' : 'Completed';
          if (nextStatus === 'Completed') {
            confetti({
              particleCount: 40,
              spread: 60,
              origin: { y: 0.7 },
            });
          }
          return {
            ...task,
            status: nextStatus,
            completedAt: nextStatus === 'Completed' ? new Date().toISOString() : undefined,
          };
        }
        return task;
      })
    );
  };

  // Handler: Change Status directly from dropdown
  const handleChangeStatus = (taskId: string, newStatus: TaskStatus) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id === taskId) {
          if (newStatus === 'Completed' && task.status !== 'Completed') {
            confetti({
              particleCount: 40,
              spread: 60,
              origin: { y: 0.7 },
            });
          }
          return {
            ...task,
            status: newStatus,
            completedAt: newStatus === 'Completed' ? new Date().toISOString() : undefined,
          };
        }
        return task;
      })
    );
  };

  // Handler: Save Task (Add or Edit)
  const handleSaveTask = (taskData: Omit<Task, 'id' | 'createdAt'> & { id?: string }) => {
    if (taskData.id) {
      // Edit existing task
      setTasks((prev) =>
        prev.map((t) => (t.id === taskData.id ? { ...t, ...taskData, id: taskData.id } : t))
      );
    } else {
      // Add new task
      const newTask: Task = {
        ...taskData,
        id: `task-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
        createdAt: new Date().toISOString(),
      };
      setTasks((prev) => [newTask, ...prev]);
    }
  };

  // Handler: Delete Task
  const handleDeleteTask = (taskId: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
  };

  // Handler: Open Add Task Modal
  const handleOpenAddTask = () => {
    setEditingTask(null);
    setIsTaskModalOpen(true);
  };

  // Handler: Open Add Task for specific calendar date
  const handleOpenAddTaskWithDate = (dateStr: string) => {
    setEditingTask({
      id: '',
      name: '',
      subject: 'General Mathematics',
      description: '',
      deadline: `${dateStr}T23:59`,
      priority: 'Medium',
      taskType: 'Assignment',
      status: 'Pending',
      createdAt: new Date().toISOString(),
      reminderDays: [3, 1, 0],
    });
    setIsTaskModalOpen(true);
  };

  // Handler: Open Edit Task Modal
  const handleOpenEditTask = (task: Task) => {
    setEditingTask(task);
    setIsTaskModalOpen(true);
  };

  // Handler: Navigation Shortcuts from Dashboard
  const handleNavigateToTasks = (preset?: string) => {
    setTaskFilterPreset(preset);
    setActiveTab('tasks');
  };

  const handleNavigateToCalendar = () => {
    setActiveTab('calendar');
  };

  // Handlers for Settings data manipulation
  const handleResetSampleData = () => {
    setTasks(INITIAL_TASKS);
  };

  const handleImportData = (importedTasks: Task[]) => {
    setTasks(importedTasks);
  };

  const handleClearAllTasks = () => {
    setTasks([]);
  };

  // Unique list of subjects in current tasks
  const existingSubjects = Array.from(new Set(tasks.map((t) => t.subject))).filter(Boolean);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors pb-20 md:pb-8">
      
      {/* Top Header & Mobile Bottom Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={(tab) => {
          if (tab !== 'tasks') setTaskFilterPreset(undefined);
          setActiveTab(tab);
        }}
        onOpenAddTask={handleOpenAddTask}
        urgentCount={urgentCount}
        onOpenReminders={() => setIsRemindersDrawerOpen(true)}
        profile={profile}
        tasksCount={tasks.length}
        completedTasksCount={tasks.filter((t) => t.status === 'Completed').length}
        searchQuery={globalSearchQuery}
        onSearchChange={setGlobalSearchQuery}
      />

      {/* Main Screen Content */}
      <main className="flex-1">
        {activeTab === 'dashboard' && (
          <DashboardView
            tasks={tasks}
            profile={profile}
            onOpenAddTask={handleOpenAddTask}
            onToggleStatus={handleToggleStatus}
            onChangeStatus={handleChangeStatus}
            onEditTask={handleOpenEditTask}
            onDeleteTask={handleDeleteTask}
            onNavigateToTasks={handleNavigateToTasks}
            onNavigateToCalendar={handleNavigateToCalendar}
          />
        )}

        {activeTab === 'tasks' && (
          <TasksView
            tasks={tasks}
            onOpenAddTask={handleOpenAddTask}
            onToggleStatus={handleToggleStatus}
            onChangeStatus={handleChangeStatus}
            onEditTask={handleOpenEditTask}
            onDeleteTask={handleDeleteTask}
            initialFilter={taskFilterPreset}
            searchQuery={globalSearchQuery}
            onSearchChange={setGlobalSearchQuery}
          />
        )}

        {activeTab === 'calendar' && (
          <CalendarView
            tasks={tasks}
            onOpenAddTaskWithDate={handleOpenAddTaskWithDate}
            onToggleStatus={handleToggleStatus}
            onChangeStatus={handleChangeStatus}
            onEditTask={handleOpenEditTask}
            onDeleteTask={handleDeleteTask}
          />
        )}

        {activeTab === 'progress' && (
          <ProgressView tasks={tasks} />
        )}

        {activeTab === 'docs' && (
          <PresentationGuideView />
        )}

        {activeTab === 'settings' && (
          <SettingsView
            profile={profile}
            onUpdateProfile={setProfile}
            tasks={tasks}
            onResetSampleData={handleResetSampleData}
            onImportData={handleImportData}
            onClearAllTasks={handleClearAllTasks}
          />
        )}
      </main>

      {/* Add / Edit Task Modal */}
      <TaskModal
        isOpen={isTaskModalOpen}
        onClose={() => {
          setIsTaskModalOpen(false);
          setEditingTask(null);
        }}
        onSave={handleSaveTask}
        initialTask={editingTask?.id ? editingTask : null}
        existingSubjects={existingSubjects}
      />

      {/* Urgent Reminders Drawer */}
      <RemindersDrawer
        isOpen={isRemindersDrawerOpen}
        onClose={() => setIsRemindersDrawerOpen(false)}
        tasks={tasks}
        onToggleStatus={handleToggleStatus}
        onNavigateToTask={() => {
          setTaskFilterPreset('DueToday');
          setActiveTab('tasks');
        }}
      />

    </div>
  );
}
