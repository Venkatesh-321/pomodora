import React from 'react';
import { TimerMode } from '../types';

interface TimerDisplayProps {
  secondsLeft: number;
  totalSeconds: number;
  isRunning: boolean;
  mode: TimerMode;
  onToggleTimer: () => void;
  taskTitle?: string;
}

export const TimerDisplay: React.FC<TimerDisplayProps> = ({
  secondsLeft,
  totalSeconds,
  isRunning,
  mode,
  onToggleTimer,
  taskTitle,
}) => {
  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  const progressRatio = totalSeconds > 0 ? secondsLeft / totalSeconds : 0;
  const radius = 135;
  const strokeWidth = 10;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - progressRatio * circumference;

  const modeColors: Record<TimerMode, { ring: string; ringBg: string; text: string; glow: string; badge: string }> = {
    pomodoro: {
      ring: 'stroke-rose-500 dark:stroke-rose-400',
      ringBg: 'stroke-rose-100 dark:stroke-rose-950/40',
      text: 'text-slate-900 dark:text-slate-50',
      glow: 'shadow-rose-500/20',
      badge: 'bg-rose-100 text-rose-700 dark:bg-rose-950/80 dark:text-rose-300 border-rose-200 dark:border-rose-900',
    },
    shortBreak: {
      ring: 'stroke-emerald-500 dark:stroke-emerald-400',
      ringBg: 'stroke-emerald-100 dark:stroke-emerald-950/40',
      text: 'text-slate-900 dark:text-slate-50',
      glow: 'shadow-emerald-500/20',
      badge: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/80 dark:text-emerald-300 border-emerald-200 dark:border-emerald-900',
    },
    longBreak: {
      ring: 'stroke-indigo-500 dark:stroke-indigo-400',
      ringBg: 'stroke-indigo-100 dark:stroke-indigo-950/40',
      text: 'text-slate-900 dark:text-slate-50',
      glow: 'shadow-indigo-500/20',
      badge: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950/80 dark:text-indigo-300 border-indigo-200 dark:border-indigo-900',
    },
  };

  const theme = modeColors[mode];

  return (
    <div className="flex flex-col items-center justify-center my-6 relative select-none">
      {/* Circle Container */}
      <div 
        id="timer-circle-container"
        onClick={onToggleTimer}
        className={`relative w-[320px] h-[320px] sm:w-[360px] sm:h-[360px] flex items-center justify-center rounded-full transition-all duration-300 cursor-pointer group hover:scale-[1.01] ${
          isRunning ? `shadow-2xl ${theme.glow}` : ''
        }`}
      >
        <svg className="w-full h-full transform -rotate-90 drop-shadow-md overflow-visible" viewBox="0 0 320 320">
          {/* Background Track */}
          <circle
            cx="160"
            cy="160"
            r={radius}
            className={`${theme.ringBg} fill-none transition-colors duration-500`}
            strokeWidth={strokeWidth}
          />
          
          {/* Progress Ring */}
          <circle
            cx="160"
            cy="160"
            r={radius}
            className={`${theme.ring} fill-none transition-all duration-500 ease-linear`}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
          />
        </svg>

        {/* Inner Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
          {/* Status Badge */}
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border mb-3 transition-colors ${theme.badge}`}>
            <span className={`w-2 h-2 rounded-full ${isRunning ? 'animate-ping bg-current' : 'bg-current opacity-70'}`} />
            {mode === 'pomodoro' ? 'Focus Session' : mode === 'shortBreak' ? 'Short Break' : 'Long Break'}
          </span>

          {/* Main Large Countdown Display */}
          <div 
            id="countdown-display"
            className={`font-mono text-6xl sm:text-7xl font-bold tracking-tight ${theme.text} transition-all duration-150 group-hover:scale-105`}
          >
            {formattedTime}
          </div>

          {/* Task title or instructions */}
          <div className="mt-3 max-w-[200px] truncate text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
            {taskTitle ? (
              <span className="text-slate-700 dark:text-slate-300 italic font-normal">
                "{taskTitle}"
              </span>
            ) : (
              <span>{isRunning ? 'Click display to pause' : 'Click display or start button'}</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
