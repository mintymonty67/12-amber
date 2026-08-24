import React, { useState, useEffect } from 'react';
import { 
  X, 
  Calendar, 
  Clock, 
  FileText, 
  BookOpen, 
  AlertTriangle, 
  CheckCircle, 
  Tag, 
  BellRing,
  Plus
} from 'lucide-react';
import { Task, Priority, TaskType, TaskStatus } from '../types';
import { COMMON_SUBJECTS } from '../data/initialData';
import { formatYYYYMMDD } from '../utils/dateUtils';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (taskData: Omit<Task, 'id' | 'createdAt'> & { id?: string }) => void;
  initialTask?: Task | null;
  existingSubjects: string[];
}

export const TaskModal: React.FC<TaskModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialTask,
  existingSubjects,
}) => {
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [customSubject, setCustomSubject] = useState('');
  const [description, setDescription] = useState('');
  const [deadlineDate, setDeadlineDate] = useState('');
  const [deadlineTime, setDeadlineTime] = useState('23:59');
  const [priority, setPriority] = useState<Priority>('Medium');
  const [taskType, setTaskType] = useState<TaskType>('Assignment');
  const [status, setStatus] = useState<TaskStatus>('Pending');
  const [reminderDays, setReminderDays] = useState<number[]>([3, 1, 0]);
  const [errors, setErrors] = useState<{ name?: string; subject?: string; deadline?: string }>({});

  const allSubjects = Array.from(new Set([...COMMON_SUBJECTS, ...existingSubjects]));

  // Reset or populate fields when modal opens
  useEffect(() => {
    if (isOpen) {
      if (initialTask) {
        setName(initialTask.name);
        setSubject(initialTask.subject);
        setDescription(initialTask.description || '');
        setPriority(initialTask.priority);
        setTaskType(initialTask.taskType);
        setStatus(initialTask.status);
        setReminderDays(initialTask.reminderDays || [3, 1, 0]);

        if (initialTask.deadline) {
          const parts = initialTask.deadline.split('T');
          setDeadlineDate(parts[0] || '');
          setDeadlineTime(parts[1] || '23:59');
        }
      } else {
        setName('');
        setSubject(allSubjects[0] || 'General Mathematics');
        setCustomSubject('');
        setDescription('');
        
        // Default deadline: tomorrow at 23:59
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        setDeadlineDate(formatYYYYMMDD(tomorrow));
        setDeadlineTime('23:59');
        
        setPriority('Medium');
        setTaskType('Assignment');
        setStatus('Pending');
        setReminderDays([3, 1, 0]);
      }
      setErrors({});
    }
  }, [isOpen, initialTask]);

  if (!isOpen) return null;

  const handleReminderToggle = (day: number) => {
    if (reminderDays.includes(day)) {
      setReminderDays(reminderDays.filter((d) => d !== day));
    } else {
      setReminderDays([...reminderDays, day].sort((a, b) => b - a));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const finalSubject = subject === '__CUSTOM__' ? customSubject.trim() : subject.trim();

    const newErrors: { name?: string; subject?: string; deadline?: string } = {};
    if (!name.trim()) newErrors.name = 'Please enter a task name';
    if (!finalSubject) newErrors.subject = 'Please select or enter a subject';
    if (!deadlineDate) newErrors.deadline = 'Please choose a deadline date';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const fullDeadline = `${deadlineDate}T${deadlineTime || '23:59'}`;

    onSave({
      id: initialTask?.id,
      name: name.trim(),
      subject: finalSubject,
      description: description.trim(),
      deadline: fullDeadline,
      priority,
      taskType,
      status,
      reminderDays,
    });

    onClose();
  };

  const taskTypes: TaskType[] = ['Assignment', 'Project', 'Quiz', 'Exam', 'Research', 'Other'];
  const priorities: Priority[] = ['Low', 'Medium', 'High'];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div 
        id="modal-task-form"
        className="relative w-full max-w-lg rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-150"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center space-x-2.5">
            <div className="w-7 h-7 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              {initialTask ? <Tag className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                {initialTask ? 'Edit Task' : 'New Academic Task'}
              </h2>
            </div>
          </div>
          <button
            id="btn-close-task-modal"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Form Content */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          
          {/* Task Name */}
          <div>
            <label htmlFor="input-task-name" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Task Name <span className="text-rose-500">*</span>
            </label>
            <input
              id="input-task-name"
              type="text"
              required
              placeholder="e.g. Chapter 2 Literature Review, Problem Set #3..."
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors({ ...errors, name: undefined });
              }}
              className={`w-full px-3 py-2 rounded-xl border text-xs bg-white dark:bg-slate-800 text-slate-900 dark:text-white transition-colors focus:ring-1 focus:ring-indigo-500 focus:outline-hidden ${
                errors.name ? 'border-rose-400 dark:border-rose-600' : 'border-slate-200 dark:border-slate-700'
              }`}
            />
            {errors.name && <p className="text-xs text-rose-500 mt-1">{errors.name}</p>}
          </div>

          {/* Subject Selection */}
          <div>
            <label htmlFor="select-task-subject" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Subject <span className="text-rose-500">*</span>
            </label>
            <div className="space-y-2">
              <select
                id="select-task-subject"
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  if (errors.subject) setErrors({ ...errors, subject: undefined });
                }}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-1 focus:ring-indigo-500 focus:outline-hidden"
              >
                {allSubjects.map((subj) => (
                  <option key={subj} value={subj}>
                    {subj}
                  </option>
                ))}
                <option value="__CUSTOM__">+ Add Custom Subject...</option>
              </select>

              {subject === '__CUSTOM__' && (
                <input
                  id="input-custom-subject"
                  type="text"
                  placeholder="Type subject name (e.g. Pre-Calculus, Accounting)..."
                  value={customSubject}
                  onChange={(e) => setCustomSubject(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-indigo-300 dark:border-indigo-700 text-xs bg-indigo-50/40 dark:bg-indigo-950/30 text-slate-900 dark:text-white focus:outline-hidden"
                  autoFocus
                />
              )}
            </div>
            {errors.subject && <p className="text-xs text-rose-500 mt-1">{errors.subject}</p>}
          </div>

          {/* Task Type & Priority (Grid) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Task Type */}
            <div>
              <label htmlFor="select-task-type" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Task Type
              </label>
              <select
                id="select-task-type"
                value={taskType}
                onChange={(e) => setTaskType(e.target.value as TaskType)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-1 focus:ring-indigo-500 focus:outline-hidden"
              >
                {taskTypes.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            {/* Priority */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Priority
              </label>
              <div className="grid grid-cols-3 gap-1 p-0.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                {priorities.map((p) => {
                  const isSelected = priority === p;
                  return (
                    <button
                      key={p}
                      type="button"
                      id={`btn-priority-${p.toLowerCase()}`}
                      onClick={() => setPriority(p)}
                      className={`py-1 text-xs font-semibold rounded-lg transition-all ${
                        isSelected
                          ? p === 'High'
                            ? 'bg-rose-500 text-white shadow-xs'
                            : p === 'Medium'
                            ? 'bg-amber-500 text-white shadow-xs'
                            : 'bg-emerald-500 text-white shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                      }`}
                    >
                      {p}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Deadline Date & Time */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="input-deadline-date" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Deadline Date <span className="text-rose-500">*</span>
              </label>
              <input
                id="input-deadline-date"
                type="date"
                required
                value={deadlineDate}
                onChange={(e) => {
                  setDeadlineDate(e.target.value);
                  if (errors.deadline) setErrors({ ...errors, deadline: undefined });
                }}
                className={`w-full px-3 py-2 rounded-xl border text-xs bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-1 focus:ring-indigo-500 focus:outline-hidden ${
                  errors.deadline ? 'border-rose-400 dark:border-rose-600' : 'border-slate-200 dark:border-slate-700'
                }`}
              />
              {errors.deadline && <p className="text-xs text-rose-500 mt-1">{errors.deadline}</p>}
            </div>

            <div>
              <label htmlFor="input-deadline-time" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Due Time
              </label>
              <input
                id="input-deadline-time"
                type="time"
                value={deadlineTime}
                onChange={(e) => setDeadlineTime(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-1 focus:ring-indigo-500 focus:outline-hidden"
              />
            </div>
          </div>

          {/* Status */}
          <div>
            <label htmlFor="select-task-status" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Status
            </label>
            <select
              id="select-task-status"
              value={status}
              onChange={(e) => setStatus(e.target.value as TaskStatus)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-1 focus:ring-indigo-500 focus:outline-hidden"
            >
              <option value="Pending">Pending (Not Started)</option>
              <option value="In Progress">In Progress (Working on it)</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          {/* Description */}
          <div>
            <label htmlFor="textarea-task-desc" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Description / Notes (Optional)
            </label>
            <textarea
              id="textarea-task-desc"
              rows={2}
              placeholder="Add details, rubrics, page numbers, submission link..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-1 focus:ring-indigo-500 focus:outline-hidden resize-none"
            />
          </div>

          {/* Reminders Selection */}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-1.5 mb-2">
              <BellRing className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Deadline Reminders
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                { days: 3, label: '3 days before' },
                { days: 1, label: '1 day before' },
                { days: 0, label: 'On deadline day' },
              ].map((rem) => {
                const isChecked = reminderDays.includes(rem.days);
                return (
                  <button
                    key={rem.days}
                    type="button"
                    id={`btn-remind-${rem.days}`}
                    onClick={() => handleReminderToggle(rem.days)}
                    className={`px-2.5 py-1 rounded-lg text-xs border transition-colors flex items-center gap-1.5 ${
                      isChecked
                        ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-300 dark:border-indigo-700 text-indigo-700 dark:text-indigo-300 font-semibold'
                        : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-300'
                    }`}
                  >
                    <span className={`w-3 h-3 rounded flex items-center justify-center border text-[8px] ${
                      isChecked ? 'bg-indigo-600 text-white border-indigo-600' : 'border-slate-400'
                    }`}>
                      {isChecked ? '✓' : ''}
                    </span>
                    <span>{rem.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-3 flex items-center justify-end gap-2 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              id="btn-cancel-task-form"
              onClick={onClose}
              className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              id="btn-submit-task-form"
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-xs transition-colors"
            >
              {initialTask ? 'Save Changes' : 'Create Task'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};
