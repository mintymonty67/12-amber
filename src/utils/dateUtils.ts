import { Task } from '../types';

/**
 * Normalizes a date string or timestamp to start of day for comparison
 */
export function getStartOfDay(date: Date = new Date()): Date {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

/**
 * Returns difference in calendar days between target date and today
 */
export function getDaysRemaining(dateString: string): number {
  if (!dateString) return 0;
  const target = new Date(dateString);
  const targetStart = getStartOfDay(target);
  const todayStart = getStartOfDay(new Date());
  
  const diffTime = targetStart.getTime() - todayStart.getTime();
  return Math.round(diffTime / (1000 * 60 * 60 * 24));
}

/**
 * Checks if a task is overdue
 */
export function isTaskOverdue(task: Task): boolean {
  if (task.status === 'Completed') return false;
  const daysLeft = getDaysRemaining(task.deadline);
  return daysLeft < 0;
}

/**
 * Checks if a task is due today
 */
export function isTaskDueToday(task: Task): boolean {
  return getDaysRemaining(task.deadline) === 0;
}

/**
 * Checks if a task is due tomorrow
 */
export function isTaskDueTomorrow(task: Task): boolean {
  return getDaysRemaining(task.deadline) === 1;
}

/**
 * Checks if a task is due within N days (inclusive, not completed)
 */
export function isTaskDueWithinDays(task: Task, days: number): boolean {
  if (task.status === 'Completed') return false;
  const remaining = getDaysRemaining(task.deadline);
  return remaining >= 0 && remaining <= days;
}

/**
 * Friendly deadline badge text and styling
 */
export function getDeadlineBadge(task: Task): {
  text: string;
  colorClass: string;
  isUrgent: boolean;
} {
  if (task.status === 'Completed') {
    return {
      text: 'Completed',
      colorClass: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
      isUrgent: false,
    };
  }

  const daysLeft = getDaysRemaining(task.deadline);

  if (daysLeft < 0) {
    const overdueDays = Math.abs(daysLeft);
    return {
      text: `Overdue by ${overdueDays} ${overdueDays === 1 ? 'day' : 'days'}`,
      colorClass: 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300 border-rose-200 dark:border-rose-800',
      isUrgent: true,
    };
  }

  if (daysLeft === 0) {
    return {
      text: 'Due Today',
      colorClass: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300 border-amber-200 dark:border-amber-800 font-semibold',
      isUrgent: true,
    };
  }

  if (daysLeft === 1) {
    return {
      text: 'Due Tomorrow',
      colorClass: 'bg-orange-100 text-orange-800 dark:bg-orange-900/40 dark:text-orange-300 border-orange-200 dark:border-orange-800',
      isUrgent: true,
    };
  }

  if (daysLeft <= 3) {
    return {
      text: `Due in ${daysLeft} days`,
      colorClass: 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300 border-blue-200 dark:border-blue-800',
      isUrgent: true,
    };
  }

  return {
    text: `Due in ${daysLeft} days`,
    colorClass: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-200 dark:border-slate-700',
    isUrgent: false,
  };
}

/**
 * Format date nicely e.g., "Aug 28, 2026" or "Aug 28, 2026 (5:00 PM)"
 */
export function formatDisplayDate(dateString: string, includeTime: boolean = false): string {
  if (!dateString) return 'No deadline';
  const d = new Date(dateString);
  if (isNaN(d.getTime())) return dateString;

  const options: Intl.DateTimeFormatOptions = {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  };

  if (includeTime && dateString.includes('T')) {
    options.hour = 'numeric';
    options.minute = '2-digit';
    options.hour12 = true;
  }

  return d.toLocaleDateString('en-US', options);
}

/**
 * Format simple YYYY-MM-DD
 */
export function formatYYYYMMDD(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Helper to generate an offset ISO date from today for sample data
 */
export function getRelativeDateString(offsetDays: number, timeStr: string = '17:00'): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return `${formatYYYYMMDD(d)}T${timeStr}`;
}
