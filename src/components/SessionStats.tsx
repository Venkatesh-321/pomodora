import React from 'react';
import { SessionHistory } from '../types';
import { Award, Clock, History, Trash2 } from 'lucide-react';

interface SessionStatsProps {
  history: SessionHistory[];
  onClearHistory: () => void;
}

export const SessionStats: React.FC<SessionStatsProps> = ({ history, onClearHistory }) => {
  const pomodoroSessions = history.filter((h) => h.mode === 'pomodoro');
  const totalMinutes = history.reduce((acc, curr) => acc + curr.durationMinutes, 0);

  if (history.length === 0) return null;

  return (
    <div className="w-full max-w-md mx-auto mt-6 p-4 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 shadow-sm backdrop-blur-md">
      {/* Header */}
      <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
          <History className="w-3.5 h-3.5 text-indigo-500" />
          <span>Today's Sessions</span>
        </div>

        <button
          onClick={onClearHistory}
          className="text-xs text-slate-400 hover:text-rose-500 flex items-center gap-1 transition-colors"
          title="Clear session history"
        >
          <Trash2 className="w-3 h-3" />
          <span>Clear</span>
        </button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 gap-3 mb-3">
        <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 flex items-center gap-3">
          <div className="p-2 rounded-lg bg-rose-100 dark:bg-rose-950/80 text-rose-600 dark:text-rose-300">
            <Award className="w-4 h-4" />
          </div>
          <div>
            <div className="text-lg font-bold text-slate-900 dark:text-slate-100 leading-none">
              {pomodoroSessions.length}
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">Pomodoros</div>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 flex items-center gap-3">
          <div className="p-2 rounded-lg bg-indigo-100 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-300">
            <Clock className="w-4 h-4" />
          </div>
          <div>
            <div className="text-lg font-bold text-slate-900 dark:text-slate-100 leading-none">
              {totalMinutes} m
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">Total Focus Time</div>
          </div>
        </div>
      </div>

      {/* History List */}
      <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
        {history.slice(0, 5).map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between text-xs py-1.5 px-2.5 rounded-lg bg-slate-50/50 dark:bg-slate-800/40 text-slate-700 dark:text-slate-300"
          >
            <div className="flex items-center gap-2 truncate pr-2">
              <span className={`w-2 h-2 rounded-full ${
                item.mode === 'pomodoro' ? 'bg-rose-500' : item.mode === 'shortBreak' ? 'bg-emerald-500' : 'bg-indigo-500'
              }`} />
              <span className="font-medium truncate">
                {item.taskTitle || (item.mode === 'pomodoro' ? 'Pomodoro Session' : 'Break Session')}
              </span>
            </div>

            <div className="flex items-center gap-2 text-slate-400 font-mono text-[11px] shrink-0">
              <span>{item.durationMinutes}m</span>
              <span>•</span>
              <span>{item.completedAt}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
