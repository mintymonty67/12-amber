import React, { useState } from 'react';
import { 
  User, 
  School, 
  GraduationCap, 
  Download, 
  Upload, 
  RotateCcw, 
  Trash2, 
  Save, 
  Check,
  FileJson,
  AlertTriangle
} from 'lucide-react';
import { StudentProfile, Task } from '../types';

interface SettingsViewProps {
  profile: StudentProfile;
  onUpdateProfile: (updated: StudentProfile) => void;
  tasks: Task[];
  onResetSampleData: () => void;
  onImportData: (importedTasks: Task[]) => void;
  onClearAllTasks: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  profile,
  onUpdateProfile,
  tasks,
  onResetSampleData,
  onImportData,
  onClearAllTasks,
}) => {
  const [formData, setFormData] = useState<StudentProfile>(() => ({
    name: profile?.name || 'Alex Rivera',
    gradeLevel: profile?.gradeLevel || 'Grade 12',
    strand: profile?.strand || 'STEM (Science, Tech, Engineering & Math)',
    schoolName: profile?.schoolName || 'Senior High School Academy',
  }));
  const [isSaved, setIsSaved] = useState(false);
  const [importJsonText, setImportJsonText] = useState('');
  const [showImportBox, setShowImportBox] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);

  const strands = [
    'STEM (Science, Tech, Engineering & Math)',
    'ABM (Accountancy, Business & Management)',
    'HUMSS (Humanities & Social Sciences)',
    'TVL (Technical-Vocational-Livelihood)',
    'GAS (General Academic Strand)',
    'Arts & Design Track',
    'Sports Track',
  ];

  const gradeLevels = ['Grade 11', 'Grade 12', 'Freshman College', 'Junior High'];

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile(formData);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2500);
  };

  const handleExportJSON = () => {
    const dataStr = JSON.stringify(tasks, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `shs-tasks-backup-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImportSubmit = () => {
    try {
      setImportError(null);
      const parsed = JSON.parse(importJsonText);
      if (!Array.isArray(parsed)) {
        throw new Error('Import data must be a JSON array of tasks.');
      }
      onImportData(parsed as Task[]);
      setShowImportBox(false);
      setImportJsonText('');
      alert(`Successfully imported ${parsed.length} tasks!`);
    } catch (err: any) {
      setImportError(err.message || 'Invalid JSON format.');
    }
  };

  return (
    <div className="p-4 sm:p-8 space-y-6 max-w-4xl mx-auto">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Application Settings
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
          Manage your student profile, academic track, and local data backups
        </p>
      </div>

      {/* Student Profile Card */}
      <div className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-6 space-y-5 shadow-xs">
        <div className="flex items-center gap-2.5 pb-4 border-b border-slate-100 dark:border-slate-700">
          <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
            <User className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              Student Profile Information
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Personalize your dashboard greeting and academic level
            </p>
          </div>
        </div>

        <form onSubmit={handleProfileSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Student Name */}
            <div>
              <label htmlFor="input-profile-name" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Student Name
              </label>
              <input
                id="input-profile-name"
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-1 focus:ring-indigo-500 focus:outline-hidden"
              />
            </div>

            {/* School Name */}
            <div>
              <label htmlFor="input-profile-school" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                School / High School Academy
              </label>
              <input
                id="input-profile-school"
                type="text"
                value={formData.schoolName}
                onChange={(e) => setFormData({ ...formData, schoolName: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-1 focus:ring-indigo-500 focus:outline-hidden"
              />
            </div>

            {/* Grade Level */}
            <div>
              <label htmlFor="select-profile-grade" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Grade Level
              </label>
              <select
                id="select-profile-grade"
                value={formData.gradeLevel}
                onChange={(e) => setFormData({ ...formData, gradeLevel: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-1 focus:ring-indigo-500 focus:outline-hidden"
              >
                {gradeLevels.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>

            {/* Strand */}
            <div>
              <label htmlFor="select-profile-strand" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Senior High School Strand / Track
              </label>
              <select
                id="select-profile-strand"
                value={formData.strand}
                onChange={(e) => setFormData({ ...formData, strand: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-1 focus:ring-indigo-500 focus:outline-hidden"
              >
                {strands.map((strand) => (
                  <option key={strand} value={strand}>
                    {strand}
                  </option>
                ))}
              </select>
            </div>

          </div>

          <div className="flex items-center justify-end pt-2">
            <button
              type="submit"
              id="btn-save-profile"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-xs transition-all"
            >
              {isSaved ? (
                <>
                  <Check className="w-4 h-4 text-emerald-300" />
                  <span>Profile Saved!</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>Save Changes</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Data Management Section */}
      <div className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-6 space-y-5 shadow-xs">
        <div className="flex items-center gap-2.5 pb-4 border-b border-slate-100 dark:border-slate-700">
          <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center">
            <FileJson className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              Data & Storage Management
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {tasks.length} task records stored locally in browser storage
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          
          {/* Reset to Sample SHS Data */}
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/50 space-y-2">
            <h3 className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <RotateCcw className="w-3.5 h-3.5 text-indigo-600" />
              Load Sample SHS Tasks
            </h3>
            <p className="text-xs text-slate-500">
              Restore default demo tasks (Practical Research, Math problem sets, lab reports, exams).
            </p>
            <button
              onClick={() => {
                if (window.confirm('Load sample senior high school tasks?')) {
                  onResetSampleData();
                }
              }}
              className="mt-2 w-full py-1.5 rounded-lg bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-200 text-xs font-semibold transition-colors"
            >
              Reload Sample Data
            </button>
          </div>

          {/* Export Backup JSON */}
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/50 space-y-2">
            <h3 className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Download className="w-3.5 h-3.5 text-blue-600" />
              Export Backup File
            </h3>
            <p className="text-xs text-slate-500">
              Download your tasks and schedules as a lightweight JSON backup file.
            </p>
            <button
              onClick={handleExportJSON}
              className="mt-2 w-full py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors shadow-xs"
            >
              Export JSON ({tasks.length} tasks)
            </button>
          </div>

          {/* Import JSON */}
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/50 space-y-2">
            <h3 className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Upload className="w-3.5 h-3.5 text-emerald-600" />
              Import Data
            </h3>
            <p className="text-xs text-slate-500">
              Restore previously saved tasks from a JSON file or backup text.
            </p>
            <button
              onClick={() => setShowImportBox(!showImportBox)}
              className="mt-2 w-full py-1.5 rounded-lg bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-200 text-xs font-semibold transition-colors"
            >
              {showImportBox ? 'Hide Import Box' : 'Import JSON'}
            </button>
          </div>

          {/* Clear All Tasks */}
          <div className="p-4 rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/40 dark:bg-rose-950/20 space-y-2">
            <h3 className="text-xs font-bold text-rose-700 dark:text-rose-400 flex items-center gap-1.5">
              <Trash2 className="w-3.5 h-3.5 text-rose-600" />
              Clear All Tasks
            </h3>
            <p className="text-xs text-slate-500">
              Permanently delete all active and completed tasks from local storage.
            </p>
            <button
              onClick={() => {
                if (window.confirm('Are you sure you want to delete ALL tasks? This action cannot be undone.')) {
                  onClearAllTasks();
                }
              }}
              className="mt-2 w-full py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold transition-colors shadow-xs"
            >
              Delete Everything
            </button>
          </div>

        </div>

        {/* Import JSON Box */}
        {showImportBox && (
          <div className="p-4 rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/30 dark:bg-indigo-950/30 space-y-3">
            <label className="block text-xs font-bold text-slate-900 dark:text-white">
              Paste JSON Array Content:
            </label>
            <textarea
              rows={4}
              value={importJsonText}
              onChange={(e) => setImportJsonText(e.target.value)}
              placeholder="[{ &quot;id&quot;: &quot;...&quot;, &quot;name&quot;: &quot;Math HW&quot;, ... }]"
              className="w-full p-3 font-mono text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
            />
            {importError && (
              <p className="text-xs text-rose-600 flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>{importError}</span>
              </p>
            )}
            <button
              onClick={handleImportSubmit}
              disabled={!importJsonText.trim()}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold disabled:opacity-50 transition-colors"
            >
              Validate & Import Tasks
            </button>
          </div>
        )}

      </div>

    </div>
  );
};
