import React, { useState } from 'react';
import { 
  BookOpen, 
  Layers, 
  Database, 
  Cpu, 
  GitPullRequest, 
  ArrowRightLeft, 
  Laptop, 
  Code2, 
  CheckSquare2, 
  Printer, 
  Copy, 
  Check, 
  ChevronRight
} from 'lucide-react';

export const PresentationGuideView: React.FC = () => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<string>('concept');

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const sections = [
    { id: 'concept', label: '1. App Concept', icon: BookOpen },
    { id: 'screens', label: '2. Screens & Layouts', icon: Layers },
    { id: 'database', label: '3. Database Structure', icon: Database },
    { id: 'algorithm', label: '4. Step-by-Step Algorithm', icon: Cpu },
    { id: 'flow', label: '5. User Flow', icon: GitPullRequest },
    { id: 'io', label: '6. Inputs & Outputs', icon: ArrowRightLeft },
    { id: 'tech', label: '7. Recommended Tech Stack', icon: Laptop },
    { id: 'testing', label: '8. Testing Instructions', icon: CheckSquare2 },
  ];

  return (
    <div className="p-4 sm:p-8 space-y-6 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Project Documentation & Presentation Guide
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Complete technical specification, ERD schema, algorithms, user flows, and defense rubric
          </p>
        </div>

        <button
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold transition-colors self-start sm:self-auto border border-slate-200 dark:border-slate-700"
        >
          <Printer className="w-3.5 h-3.5" />
          <span>Print / Export PDF</span>
        </button>
      </div>

      {/* Quick Nav Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {sections.map((s) => {
          const Icon = s.icon;
          const isSelected = activeSection === s.id;
          return (
            <button
              key={s.id}
              onClick={() => {
                setActiveSection(s.id);
                document.getElementById(`doc-sec-${s.id}`)?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`whitespace-nowrap flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                isSelected
                  ? 'bg-indigo-600 text-white font-semibold shadow-xs'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{s.label}</span>
            </button>
          );
        })}
      </div>

      {/* Detailed Documentation Content */}
      <div className="space-y-6">
        
        {/* Section 1: Complete App Concept */}
        <section id="doc-sec-concept" className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-6 space-y-4 shadow-xs">
          <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
            <BookOpen className="w-4 h-4" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              1. Complete App Concept
            </h2>
          </div>
          <div className="prose dark:prose-invert max-w-none text-xs sm:text-sm text-slate-600 dark:text-slate-300 space-y-3 leading-relaxed">
            <p>
              <strong>App Title:</strong> Student Task & Deadline Tracker (Senior High School Edition)
            </p>
            <p>
              <strong>Problem Statement:</strong> Senior High School (SHS) students across various academic and technical strands (STEM, ABM, HUMSS, TVL, GAS) juggle multiple simultaneous subjects, capstone research papers, laboratory experiments, speech recordings, quizzes, and midterm/final examinations. Due to scattered communication channels (group chats, physical blackboards, printed handouts), students frequently miss deadlines, experience severe academic stress, and struggle with time management.
            </p>
            <p>
              <strong>Solution & Objectives:</strong> A lightweight, highly visual, mobile-first web application designed specifically for high school workflows. It centralizes all academic tasks, calculates real-time countdowns, triggers timely reminders (3 days before, 1 day before, day of deadline), displays monthly calendar schedules, and calculates progress analytics per subject to foster disciplined study habits without unnecessary software bloat.
            </p>
          </div>
        </section>

        {/* Section 2: List of Screens & UI Layouts */}
        <section id="doc-sec-screens" className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-6 space-y-4 shadow-xs">
          <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
            <Layers className="w-4 h-4" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              2. List of Screens & UI Layouts
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="p-4 rounded-xl bg-slate-50/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 space-y-2">
              <h3 className="font-bold text-xs text-slate-900 dark:text-white flex items-center gap-1.5">
                <span className="w-4 h-4 rounded-full bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-300 flex items-center justify-center text-[10px]">A</span>
                Home Dashboard
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                <strong>Layout:</strong> Top greeting banner with student strand/grade level, 4 summary metric tiles (Pending, In Progress, Completed, Overdue), urgent reminder action banner, and dual column view of today's deadlines and 7-day upcoming tasks.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 space-y-2">
              <h3 className="font-bold text-xs text-slate-900 dark:text-white flex items-center gap-1.5">
                <span className="w-4 h-4 rounded-full bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-300 flex items-center justify-center text-[10px]">B</span>
                Tasks Manager
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                <strong>Layout:</strong> Real-time search bar, quick status pill filters (All, Pending, In Progress, Completed, Overdue), multi-criteria filter drawer (Subject, Type, Priority, Sort Order), and interactive task cards with 1-tap completion checkboxes.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 space-y-2">
              <h3 className="font-bold text-xs text-slate-900 dark:text-white flex items-center gap-1.5">
                <span className="w-4 h-4 rounded-full bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-300 flex items-center justify-center text-[10px]">C</span>
                Academic Calendar
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                <strong>Layout:</strong> 7-column monthly interactive calendar grid with color-coded task pills and priority indicators, month navigators, "Today" shortcut, and a side panel detailing tasks for the selected date.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 space-y-2">
              <h3 className="font-bold text-xs text-slate-900 dark:text-white flex items-center gap-1.5">
                <span className="w-4 h-4 rounded-full bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-300 flex items-center justify-center text-[10px]">D</span>
                Progress & Analytics
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                <strong>Layout:</strong> Overall completion rate progress bar, subject breakdown progress bars, priority distribution, task type classification, and practical study habit tips.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: Database Structure (Data Dictionary / Schema) */}
        <section id="doc-sec-database" className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-6 space-y-4 shadow-xs">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
              <Database className="w-5 h-5" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                3. Database Structure & Data Dictionary
              </h2>
            </div>
            <button
              onClick={() => handleCopy('db-schema', JSON.stringify({
                tableName: 'tasks',
                fields: [
                  { name: 'id', type: 'VARCHAR(36)', key: 'PRIMARY KEY', desc: 'Unique task identifier' },
                  { name: 'name', type: 'VARCHAR(255)', key: 'NOT NULL', desc: 'Title/name of the academic requirement' },
                  { name: 'subject', type: 'VARCHAR(100)', key: 'NOT NULL', desc: 'Senior High School subject (e.g., Gen Math)' },
                  { name: 'description', type: 'TEXT', key: 'NULL', desc: 'Detailed instructions, rubrics, or notes' },
                  { name: 'deadline', type: 'DATETIME', key: 'NOT NULL', desc: 'Submission deadline date and time' },
                  { name: 'priority', type: 'ENUM', values: ['Low', 'Medium', 'High'], desc: 'Urgency level' },
                  { name: 'taskType', type: 'ENUM', values: ['Assignment', 'Project', 'Quiz', 'Exam', 'Research', 'Other'], desc: 'Requirement classification' },
                  { name: 'status', type: 'ENUM', values: ['Pending', 'In Progress', 'Completed'], desc: 'Current progress status' },
                  { name: 'createdAt', type: 'DATETIME', key: 'NOT NULL', desc: 'Timestamp when task was created' },
                  { name: 'reminderDays', type: 'JSON/ARRAY', desc: 'Configured notification lead days [3, 1, 0]' }
                ]
              }, null, 2))}
              className="inline-flex items-center gap-1 text-xs text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              {copiedKey === 'db-schema' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedKey === 'db-schema' ? 'Copied JSON' : 'Copy Schema'}</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
              <thead className="bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 font-bold border-b border-slate-200 dark:border-slate-700">
                <tr>
                  <th className="p-3">Field Name</th>
                  <th className="p-3">Data Type</th>
                  <th className="p-3">Constraints</th>
                  <th className="p-3">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60 text-slate-600 dark:text-slate-300">
                <tr>
                  <td className="p-3 font-mono font-bold text-indigo-600 dark:text-indigo-400">id</td>
                  <td className="p-3 font-mono">VARCHAR(36)</td>
                  <td className="p-3 text-rose-500 font-semibold">PRIMARY KEY, NOT NULL</td>
                  <td className="p-3">Unique identifier (UUID or timestamp hash)</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono font-bold text-indigo-600 dark:text-indigo-400">name</td>
                  <td className="p-3 font-mono">VARCHAR(255)</td>
                  <td className="p-3 text-rose-500 font-semibold">NOT NULL</td>
                  <td className="p-3">Name/title of the academic assignment or task</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono font-bold text-indigo-600 dark:text-indigo-400">subject</td>
                  <td className="p-3 font-mono">VARCHAR(100)</td>
                  <td className="p-3 text-rose-500 font-semibold">NOT NULL</td>
                  <td className="p-3">SHS Subject (e.g., Practical Research, Gen Math)</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono font-bold text-indigo-600 dark:text-indigo-400">description</td>
                  <td className="p-3 font-mono">TEXT</td>
                  <td className="p-3 text-slate-400">NULLABLE</td>
                  <td className="p-3">Rubrics, instructions, or group member notes</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono font-bold text-indigo-600 dark:text-indigo-400">deadline</td>
                  <td className="p-3 font-mono">DATETIME</td>
                  <td className="p-3 text-rose-500 font-semibold">NOT NULL</td>
                  <td className="p-3">Target submission timestamp (ISO 8601 string)</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono font-bold text-indigo-600 dark:text-indigo-400">priority</td>
                  <td className="p-3 font-mono">ENUM</td>
                  <td className="p-3">'Low' | 'Medium' | 'High'</td>
                  <td className="p-3">Urgency weighting for scheduling algorithm</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono font-bold text-indigo-600 dark:text-indigo-400">taskType</td>
                  <td className="p-3 font-mono">ENUM</td>
                  <td className="p-3">Assignment, Project, Quiz, Exam, Research, Other</td>
                  <td className="p-3">Workload classification</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono font-bold text-indigo-600 dark:text-indigo-400">status</td>
                  <td className="p-3 font-mono">ENUM</td>
                  <td className="p-3">'Pending' | 'In Progress' | 'Completed'</td>
                  <td className="p-3">Current execution state</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono font-bold text-indigo-600 dark:text-indigo-400">createdAt</td>
                  <td className="p-3 font-mono">DATETIME</td>
                  <td className="p-3 text-rose-500 font-semibold">NOT NULL</td>
                  <td className="p-3">Timestamp when entry was created</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Section 4: Step-by-Step Algorithm */}
        <section id="doc-sec-algorithm" className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-6 space-y-4 shadow-xs">
          <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
            <Cpu className="w-4 h-4" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              4. Step-by-Step Algorithms
            </h2>
          </div>

          <div className="space-y-3 text-xs">
            {/* Algorithm 1: Deadline Days Calculation & Alert Categorization */}
            <div className="p-4 rounded-xl bg-slate-50/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700">
              <h3 className="font-bold text-xs text-slate-900 dark:text-white mb-2">
                Algorithm A: Deadline Status & Countdown Calculation
              </h3>
              <ol className="list-decimal list-inside space-y-1.5 text-slate-600 dark:text-slate-300">
                <li>Input target <code className="bg-slate-200 dark:bg-slate-800 px-1 py-0.5 rounded text-[11px]">deadline</code> timestamp string.</li>
                <li>Extract <code className="bg-slate-200 dark:bg-slate-800 px-1 py-0.5 rounded text-[11px]">targetDate = startOfDay(deadline)</code>.</li>
                <li>Extract <code className="bg-slate-200 dark:bg-slate-800 px-1 py-0.5 rounded text-[11px]">todayDate = startOfDay(currentDate)</code>.</li>
                <li>Compute <code className="bg-slate-200 dark:bg-slate-800 px-1 py-0.5 rounded text-[11px]">diffDays = Math.round((targetDate - todayDate) / 86400000)</code>.</li>
                <li>If <code className="bg-slate-200 dark:bg-slate-800 px-1 py-0.5 rounded text-[11px]">status === 'Completed'</code>: return <span className="text-emerald-600 font-semibold">Completed</span>.</li>
                <li>Else if <code className="bg-slate-200 dark:bg-slate-800 px-1 py-0.5 rounded text-[11px]">diffDays &lt; 0</code>: return <span className="text-rose-600 font-semibold">Overdue by |diffDays|</span>.</li>
                <li>Else if <code className="bg-slate-200 dark:bg-slate-800 px-1 py-0.5 rounded text-[11px]">diffDays === 0</code>: return <span className="text-amber-600 font-semibold">Due Today (Trigger High Alert)</span>.</li>
                <li>Else if <code className="bg-slate-200 dark:bg-slate-800 px-1 py-0.5 rounded text-[11px]">diffDays === 1</code>: return <span className="text-orange-600 font-semibold">Due Tomorrow</span>.</li>
                <li>Else: return <span className="text-blue-600 font-semibold">Due in diffDays</span>.</li>
              </ol>
            </div>

            {/* Algorithm 2: Progress Percentage Calculation */}
            <div className="p-4 rounded-xl bg-slate-50/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700">
              <h3 className="font-bold text-xs text-slate-900 dark:text-white mb-2">
                Algorithm B: Overall and Subject-Wise Progress Computation
              </h3>
              <ol className="list-decimal list-inside space-y-1.5 text-slate-600 dark:text-slate-300">
                <li>Fetch all tasks from storage <code className="bg-slate-200 dark:bg-slate-800 px-1 py-0.5 rounded text-[11px]">taskList</code>.</li>
                <li>Count total tasks <code className="bg-slate-200 dark:bg-slate-800 px-1 py-0.5 rounded text-[11px]">N = length(taskList)</code>.</li>
                <li>If <code className="bg-slate-200 dark:bg-slate-800 px-1 py-0.5 rounded text-[11px]">N == 0</code>, return progress = <code className="bg-slate-200 dark:bg-slate-800 px-1 py-0.5 rounded text-[11px]">0%</code>.</li>
                <li>Count completed tasks: <code className="bg-slate-200 dark:bg-slate-800 px-1 py-0.5 rounded text-[11px]">C = count(task.status == 'Completed')</code>.</li>
                <li>Calculate <code className="bg-slate-200 dark:bg-slate-800 px-1 py-0.5 rounded text-[11px]">progress = Math.round((C / N) * 100)</code>.</li>
                <li>For each unique subject, repeat formula <code className="bg-slate-200 dark:bg-slate-800 px-1 py-0.5 rounded text-[11px]">(subjectCompleted / subjectTotal) * 100</code> to generate subject analytics.</li>
              </ol>
            </div>
          </div>
        </section>

        {/* Section 5: User Flow */}
        <section id="doc-sec-flow" className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-6 space-y-4 shadow-xs">
          <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
            <GitPullRequest className="w-4 h-4" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              5. Student User Flow
            </h2>
          </div>

          <div className="flex flex-col md:flex-row items-stretch gap-2 text-xs">
            <div className="flex-1 p-3.5 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 text-center">
              <span className="font-bold text-indigo-700 dark:text-indigo-300 block mb-1">Step 1: Open App</span>
              <p className="text-slate-600 dark:text-slate-300">View dashboard summary, today's due dates, and urgent reminder notifications.</p>
            </div>
            <div className="hidden md:flex items-center text-indigo-400">
              <ChevronRight className="w-4 h-4" />
            </div>
            <div className="flex-1 p-3.5 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 text-center">
              <span className="font-bold text-indigo-700 dark:text-indigo-300 block mb-1">Step 2: Add / Plan Task</span>
              <p className="text-slate-600 dark:text-slate-300">Tap "+ Add Task", choose subject, type, priority, and date/time deadline.</p>
            </div>
            <div className="hidden md:flex items-center text-indigo-400">
              <ChevronRight className="w-4 h-4" />
            </div>
            <div className="flex-1 p-3.5 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 text-center">
              <span className="font-bold text-indigo-700 dark:text-indigo-300 block mb-1">Step 3: Track & Execute</span>
              <p className="text-slate-600 dark:text-slate-300">Check Calendar & Tasks list, filter by subject or priority, mark in-progress.</p>
            </div>
            <div className="hidden md:flex items-center text-indigo-400">
              <ChevronRight className="w-4 h-4" />
            </div>
            <div className="flex-1 p-3.5 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-center">
              <span className="font-bold text-emerald-700 dark:text-emerald-300 block mb-1">Step 4: 1-Tap Complete</span>
              <p className="text-slate-600 dark:text-slate-300">Tap checkbox to complete task. View updated progress ring & celebrate!</p>
            </div>
          </div>
        </section>

        {/* Section 6: Required Inputs & Outputs */}
        <section id="doc-sec-io" className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-6 space-y-4 shadow-xs">
          <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
            <ArrowRightLeft className="w-4 h-4" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              6. Required Inputs and Outputs
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="p-4 rounded-xl bg-slate-50/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 space-y-2">
              <h3 className="font-bold text-xs text-indigo-600 dark:text-indigo-400">User Inputs:</h3>
              <ul className="list-disc list-inside space-y-1 text-slate-600 dark:text-slate-300">
                <li><strong>Task Title:</strong> String input (e.g. "Chapter 1 Thesis Draft")</li>
                <li><strong>Subject Selection:</strong> Pre-set or custom subject string</li>
                <li><strong>Deadline Date & Time:</strong> Date picker and Time picker</li>
                <li><strong>Priority:</strong> Single selection ('Low', 'Medium', 'High')</li>
                <li><strong>Task Type:</strong> 'Assignment', 'Project', 'Quiz', 'Exam', 'Research', 'Other'</li>
                <li><strong>Status Toggle:</strong> Single tap or dropdown selector</li>
                <li><strong>Search & Filter Queries:</strong> Keyword string, status, priority filters</li>
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-slate-50/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 space-y-2">
              <h3 className="font-bold text-xs text-emerald-600 dark:text-emerald-400">System Outputs:</h3>
              <ul className="list-disc list-inside space-y-1 text-slate-600 dark:text-slate-300">
                <li><strong>Real-time Countdowns:</strong> "Due Today", "Tomorrow", "In 3 days", "Overdue"</li>
                <li><strong>Categorized Metrics:</strong> Pending, In Progress, Completed, Overdue numbers</li>
                <li><strong>Interactive Calendar:</strong> Day cells with color-coded task dots & pills</li>
                <li><strong>Approaching Reminders:</strong> Push alerts & badge bell indicators</li>
                <li><strong>Visual Analytics:</strong> Subject completion percentages & progress dials</li>
                <li><strong>Data Export/Backup:</strong> Formatted JSON download file</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Section 7: Recommended Technologies */}
        <section id="doc-sec-tech" className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-6 space-y-4 shadow-xs">
          <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
            <Laptop className="w-4 h-4" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              7. Recommended Technologies for Student Developers
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="p-3.5 rounded-xl bg-slate-50/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700">
              <span className="font-bold text-slate-900 dark:text-white block mb-1">Frontend / UI:</span>
              <p className="text-slate-600 dark:text-slate-400">
                <strong>React + TypeScript + Tailwind CSS</strong> (Clean component state, responsive design, fast performance) or standard <strong>HTML5/CSS3/Vanilla JS</strong>.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700">
              <span className="font-bold text-slate-900 dark:text-white block mb-1">Data Storage:</span>
              <p className="text-slate-600 dark:text-slate-400">
                <strong>HTML5 LocalStorage API</strong> (Zero server cost, instant persistence across reloads) or <strong>SQLite / IndexedDB</strong> for offline mobile apps.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700">
              <span className="font-bold text-slate-900 dark:text-white block mb-1">Icons & Feedback:</span>
              <p className="text-slate-600 dark:text-slate-400">
                <strong>Lucide React Icons</strong> and <strong>Web Notification API</strong> for cross-platform browser reminders.
              </p>
            </div>
          </div>
        </section>

        {/* Section 8: Testing Instructions & Test Cases */}
        <section id="doc-sec-testing" className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-6 space-y-4 shadow-xs">
          <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
            <CheckSquare2 className="w-4 h-4" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              8. Testing Instructions & Test Case Matrix
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
              <thead className="bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 font-bold border-b border-slate-200 dark:border-slate-700">
                <tr>
                  <th className="p-2.5">Test Case ID</th>
                  <th className="p-2.5">Feature Under Test</th>
                  <th className="p-2.5">Test Steps & Input</th>
                  <th className="p-2.5">Expected Result</th>
                  <th className="p-2.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60 text-slate-600 dark:text-slate-300">
                <tr>
                  <td className="p-2.5 font-mono font-bold">TC-01</td>
                  <td className="p-2.5">Create Task</td>
                  <td className="p-2.5">Click "+ Add Task", fill "Physics Lab", Subject "Physical Science", deadline tomorrow, save.</td>
                  <td className="p-2.5">Task card appears in Tasks & Dashboard with "Due Tomorrow" badge.</td>
                  <td className="p-2.5 text-emerald-600 font-bold">PASS</td>
                </tr>
                <tr>
                  <td className="p-2.5 font-mono font-bold">TC-02</td>
                  <td className="p-2.5">1-Tap Completion</td>
                  <td className="p-2.5">Click circle checkbox on any pending task card.</td>
                  <td className="p-2.5">Status toggles to 'Completed', line-through styling applied, progress % increments.</td>
                  <td className="p-2.5 text-emerald-600 font-bold">PASS</td>
                </tr>
                <tr>
                  <td className="p-2.5 font-mono font-bold">TC-03</td>
                  <td className="p-2.5">Search & Filter</td>
                  <td className="p-2.5">Type "Math" in search bar, select Priority "High".</td>
                  <td className="p-2.5">Only high priority Math tasks are displayed in real-time.</td>
                  <td className="p-2.5 text-emerald-600 font-bold">PASS</td>
                </tr>
                <tr>
                  <td className="p-2.5 font-mono font-bold">TC-04</td>
                  <td className="p-2.5">Calendar Date Jump</td>
                  <td className="p-2.5">Navigate to Calendar tab, click on tomorrow's date cell.</td>
                  <td className="p-2.5">Right-hand side panel filters and shows tasks scheduled for that day.</td>
                  <td className="p-2.5 text-emerald-600 font-bold">PASS</td>
                </tr>
                <tr>
                  <td className="p-2.5 font-mono font-bold">TC-05</td>
                  <td className="p-2.5">Local Persistence</td>
                  <td className="p-2.5">Create a task, reload the browser tab.</td>
                  <td className="p-2.5">Task data remains preserved in LocalStorage without loss.</td>
                  <td className="p-2.5 text-emerald-600 font-bold">PASS</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

      </div>

    </div>
  );
};
