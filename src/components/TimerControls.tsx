import React from 'react';
import { Play, Pause, RotateCcw, SkipForward, Volume2, VolumeX, Settings, Music } from 'lucide-react';
import { TimerMode } from '../types';

interface TimerControlsProps {
  isRunning: boolean;
  mode: TimerMode;
  onToggleTimer: () => void;
  onResetTimer: () => void;
  onSkipTimer: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onTestSound: () => void;
  onOpenSettings: () => void;
}

export const TimerControls: React.FC<TimerControlsProps> = ({
  isRunning,
  mode,
  onToggleTimer,
  onResetTimer,
  onSkipTimer,
  soundEnabled,
  onToggleSound,
  onTestSound,
  onOpenSettings,
}) => {
  const getButtonBg = () => {
    switch (mode) {
      case 'shortBreak':
        return 'bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white shadow-emerald-600/25';
      case 'longBreak':
        return 'bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white shadow-indigo-600/25';
      case 'pomodoro':
      default:
        return 'bg-rose-600 hover:bg-rose-700 active:bg-rose-800 text-white shadow-rose-600/25';
    }
  };

  return (
    <div className="flex flex-col items-center gap-4 w-full max-w-sm mx-auto">
      {/* Primary Control Buttons */}
      <div className="flex items-center justify-center gap-4 w-full">
        {/* Reset Button */}
        <button
          id="btn-reset"
          onClick={onResetTimer}
          title="Reset timer"
          className="p-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-all duration-150 active:scale-95 shadow-sm border border-slate-200/80 dark:border-slate-700/60 cursor-pointer"
        >
          <RotateCcw className="w-5 h-5" />
        </button>

        {/* Large Main Start / Pause Button */}
        <button
          id="btn-start-pause"
          onClick={onToggleTimer}
          className={`flex-1 flex items-center justify-center gap-2.5 py-4 px-8 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-200 active:scale-95 cursor-pointer ${getButtonBg()}`}
        >
          {isRunning ? (
            <>
              <Pause className="w-6 h-6 fill-current" />
              <span>PAUSE</span>
            </>
          ) : (
            <>
              <Play className="w-6 h-6 fill-current ml-0.5" />
              <span>START</span>
            </>
          )}
        </button>

        {/* Skip Button */}
        <button
          id="btn-skip"
          onClick={onSkipTimer}
          title="Skip session"
          className="p-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-all duration-150 active:scale-95 shadow-sm border border-slate-200/80 dark:border-slate-700/60 cursor-pointer"
        >
          <SkipForward className="w-5 h-5" />
        </button>
      </div>

      {/* Secondary Bar: Sound & Settings */}
      <div className="flex items-center justify-between w-full px-2 pt-2 text-xs text-slate-500 border-t border-slate-200/60 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <button
            id="btn-toggle-sound"
            onClick={onToggleSound}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border transition-colors cursor-pointer ${
              soundEnabled
                ? 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                : 'bg-slate-50 dark:bg-slate-900 border-slate-200/60 dark:border-slate-800 text-slate-400'
            }`}
            title={soundEnabled ? 'Mute notification sound' : 'Unmute notification sound'}
          >
            {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-rose-500" /> : <VolumeX className="w-3.5 h-3.5 text-slate-400" />}
            <span>{soundEnabled ? 'Sound On' : 'Muted'}</span>
          </button>

          <button
            id="btn-test-sound"
            onClick={onTestSound}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer"
            title="Test notification sound chime"
          >
            <Music className="w-3.5 h-3.5 text-amber-500" />
            <span>Test Chime</span>
          </button>
        </div>

        <button
          id="btn-open-settings"
          onClick={onOpenSettings}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer"
          title="Open timer settings"
        >
          <Settings className="w-3.5 h-3.5 text-slate-500" />
          <span>Settings</span>
        </button>
      </div>
    </div>
  );
};
