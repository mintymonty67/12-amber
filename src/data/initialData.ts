import { Task, StudentProfile } from '../types';
import { getRelativeDateString } from '../utils/dateUtils';

export const DEFAULT_STUDENT_PROFILE: StudentProfile = {
  name: 'Alex Rivera',
  gradeLevel: 'Grade 12',
  strand: 'STEM (Science, Tech, Engineering & Math)',
  schoolName: 'Senior High School Academy',
};

export const COMMON_SUBJECTS = [
  'General Mathematics',
  'Practical Research 2',
  'Physical Science',
  '21st Century Literature',
  'Oral Communication',
  'Earth & Life Science',
  'Personal Development',
  'Understanding Culture, Society & Politics',
  'Empowerment Technologies',
  'Business Mathematics',
  'Creative Writing',
  'Inquiries, Investigations, & Immersion',
];

export const INITIAL_TASKS: Task[] = [
  {
    id: 'task-1',
    name: 'Research Paper: Chapter 1 & 2 Draft',
    subject: 'Practical Research 2',
    description: 'Submit the final draft for Background of the Study, Statement of the Problem, and Conceptual Framework.',
    deadline: getRelativeDateString(0, '23:59'), // Due Today
    priority: 'High',
    taskType: 'Research',
    status: 'Pending',
    createdAt: new Date(Date.now() - 3 * 86400000).toISOString(),
    reminderDays: [3, 1, 0],
  },
  {
    id: 'task-2',
    name: 'Problem Set #4: Inverse Functions & Rational Equations',
    subject: 'General Mathematics',
    description: 'Solve items 1-20 in Module 3. Show step-by-step algebraic solution on clean paper.',
    deadline: getRelativeDateString(1, '16:00'), // Due Tomorrow
    priority: 'High',
    taskType: 'Assignment',
    status: 'In Progress',
    createdAt: new Date(Date.now() - 2 * 86400000).toISOString(),
    reminderDays: [3, 1, 0],
  },
  {
    id: 'task-3',
    name: 'Thermodynamics & Periodic Trends Quiz Review',
    subject: 'Physical Science',
    description: 'Prepare for 30-item multiple choice quiz covering Hess’s Law and electron configuration.',
    deadline: getRelativeDateString(2, '09:00'), // In 2 days
    priority: 'Medium',
    taskType: 'Quiz',
    status: 'Pending',
    createdAt: new Date(Date.now() - 1 * 86400000).toISOString(),
    reminderDays: [3, 1, 0],
  },
  {
    id: 'task-4',
    name: 'Persuasive Speech Video Recording',
    subject: 'Oral Communication',
    description: 'Record a 3-minute video speech advocating for environmental sustainability in school.',
    deadline: getRelativeDateString(4, '18:00'), // In 4 days
    priority: 'Medium',
    taskType: 'Project',
    status: 'In Progress',
    createdAt: new Date(Date.now() - 4 * 86400000).toISOString(),
    reminderDays: [3, 1, 0],
  },
  {
    id: 'task-5',
    name: 'Critical Analysis on Contemporary Poetry',
    subject: '21st Century Literature',
    description: 'Write a 500-word literary critique analyzing symbolism and theme in assigned regional poem.',
    deadline: getRelativeDateString(6, '20:00'), // In 6 days
    priority: 'Low',
    taskType: 'Assignment',
    status: 'Pending',
    createdAt: new Date(Date.now() - 2 * 86400000).toISOString(),
    reminderDays: [3, 1, 0],
  },
  {
    id: 'task-6',
    name: 'Quarter 1 Midterm Periodical Exam',
    subject: 'General Mathematics',
    description: 'Comprehensive exam covering all functions, exponential and logarithmic relations.',
    deadline: getRelativeDateString(10, '08:30'), // In 10 days
    priority: 'High',
    taskType: 'Exam',
    status: 'Pending',
    createdAt: new Date(Date.now() - 5 * 86400000).toISOString(),
    reminderDays: [3, 1, 0],
  },
  {
    id: 'task-7',
    name: 'Cellular Mitosis Lab Observation Worksheet',
    subject: 'Earth & Life Science',
    description: 'Complete the microscope diagram and answer discussion questions 1-5.',
    deadline: getRelativeDateString(-1, '17:00'), // Finished yesterday
    priority: 'Low',
    taskType: 'Assignment',
    status: 'Completed',
    createdAt: new Date(Date.now() - 6 * 86400000).toISOString(),
    completedAt: new Date(Date.now() - 1 * 86400000).toISOString(),
    reminderDays: [3, 1, 0],
  },
  {
    id: 'task-8',
    name: 'Community Cultural Interview Reflection',
    subject: 'Understanding Culture, Society & Politics',
    description: 'Document insights from the interview with a local barangay council elder.',
    deadline: getRelativeDateString(-3, '17:00'), // Finished 3 days ago
    priority: 'Medium',
    taskType: 'Assignment',
    status: 'Completed',
    createdAt: new Date(Date.now() - 8 * 86400000).toISOString(),
    completedAt: new Date(Date.now() - 3 * 86400000).toISOString(),
    reminderDays: [3, 1, 0],
  },
];
