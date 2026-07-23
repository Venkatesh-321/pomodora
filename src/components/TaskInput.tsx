import React from 'react';
import { Target, CheckCircle2 } from 'lucide-react';

interface TaskInputProps {
  taskTitle: string;
  onChangeTask: (title: string) => void;
  completedCount: number;
}

export const TaskInput: React.FC<TaskInputProps> = ({
  taskTitle,
  onChangeTask,
  completedCount,
}) => {
  const quickPresets = [
    'Deep Work',
    'Code Review',
    'Writing & Docs',
    'Study Session',
    'Inbox Zero',
  ];

  return (
    <div className="w-full max-w-md mx-auto my-4 p-4 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 shadow-sm backdrop-blur-md">
      <div className="flex items-center justify-between mb-2">
        <label htmlFor="focus-task-input" className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
          <Target className="w-3.5 h-3.5 text-rose-500" />
          <span>Current Focus Task</span>
        </label>
        
        {completedCount > 0 && (
          <span className="flex items-center gap-1 text-xs font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-200/60 dark:border-emerald-900">
            <CheckCircle2 className="w-3 h-3" />
            <span>{completedCount} completed</span>
          </span>
        )}
      </div>

      <input
        id="focus-task-input"
        type="text"
        value={taskTitle}
        onChange={(e) => onChangeTask(e.target.value)}
        placeholder="What are you working on right now?"
        className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-500/40 focus:border-rose-500 transition-all"
      />

      {/* Quick Presets */}
      <div className="flex flex-wrap gap-1.5 mt-2.5">
        {quickPresets.map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => onChangeTask(preset)}
            className={`text-xs px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${
              taskTitle === preset
                ? 'bg-rose-50 dark:bg-rose-950/60 border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300 font-medium'
                : 'bg-slate-100/80 hover:bg-slate-200/80 dark:bg-slate-800/60 dark:hover:bg-slate-700/60 border-slate-200/60 dark:border-slate-700/60 text-slate-600 dark:text-slate-400'
            }`}
          >
            + {preset}
          </button>
        ))}
      </div>
    </div>
  );
};
