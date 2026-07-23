import React from 'react';
import { TimerMode } from '../types';
import { Flame, Coffee, Sparkles } from 'lucide-react';

interface ModeSelectorProps {
  currentMode: TimerMode;
  onSelectMode: (mode: TimerMode) => void;
  pomodoroMin: number;
  shortBreakMin: number;
  longBreakMin: number;
}

export const ModeSelector: React.FC<ModeSelectorProps> = ({
  currentMode,
  onSelectMode,
  pomodoroMin,
  shortBreakMin,
  longBreakMin,
}) => {
  const modes: { id: TimerMode; label: string; duration: number; icon: React.ReactNode }[] = [
    { id: 'pomodoro', label: 'Pomodoro', duration: pomodoroMin, icon: <Flame className="w-4 h-4" /> },
    { id: 'shortBreak', label: 'Short Break', duration: shortBreakMin, icon: <Coffee className="w-4 h-4" /> },
    { id: 'longBreak', label: 'Long Break', duration: longBreakMin, icon: <Sparkles className="w-4 h-4" /> },
  ];

  return (
    <div className="flex items-center justify-center p-1.5 bg-slate-100 dark:bg-slate-800/80 backdrop-blur-md rounded-2xl border border-slate-200/80 dark:border-slate-700/60 shadow-inner max-w-md w-full mx-auto">
      {modes.map((mode) => {
        const isActive = currentMode === mode.id;
        return (
          <button
            key={mode.id}
            id={`mode-btn-${mode.id}`}
            onClick={() => onSelectMode(mode.id)}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer select-none ${
              isActive
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm shadow-slate-950/10 font-bold scale-[1.02]'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-700/50'
            }`}
          >
            <span className={isActive ? 'text-amber-600 dark:text-amber-400' : 'text-slate-400'}>
              {mode.icon}
            </span>
            <span>{mode.label}</span>
            <span className={`text-xs px-1.5 py-0.5 rounded-md font-mono ${
              isActive 
                ? 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300' 
                : 'bg-slate-200/60 dark:bg-slate-700/60 text-slate-500 dark:text-slate-400'
            }`}>
              {mode.duration}m
            </span>
          </button>
        );
      })}
    </div>
  );
};
