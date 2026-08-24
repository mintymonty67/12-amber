export type Priority = 'Low' | 'Medium' | 'High';

export type TaskType = 
  | 'Assignment' 
  | 'Project' 
  | 'Quiz' 
  | 'Exam' 
  | 'Research' 
  | 'Other';

export type TaskStatus = 'Pending' | 'In Progress' | 'Completed';

export interface Task {
  id: string;
  name: string; // Task name
  subject: string;
  description: string;
  deadline: string; // YYYY-MM-DD or YYYY-MM-DDTHH:mm
  priority: Priority;
  taskType: TaskType;
  status: TaskStatus;
  createdAt: string; // ISO date string
  completedAt?: string;
  reminderDays?: number[]; // [3, 1, 0] (3 days before, 1 day before, day of)
}

export type ActiveTab = 'dashboard' | 'tasks' | 'calendar' | 'progress' | 'docs' | 'settings';

export interface TaskFilterOptions {
  searchQuery: string;
  subject: string;
  priority: string; // 'All' | Priority
  status: string; // 'All' | TaskStatus
  taskType: string; // 'All' | TaskType
  sortBy: 'deadline-asc' | 'deadline-desc' | 'priority-desc' | 'created-desc' | 'name-asc';
}

export interface StudentProfile {
  name: string;
  gradeLevel: string;
  strand: string;
  schoolName: string;
}
