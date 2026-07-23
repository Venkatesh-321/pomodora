import { useState, useEffect, useRef, useCallback } from 'react';
import { TimerMode, TimerSettings, SessionHistory } from './types';
import { playNotificationSound, SoundType } from './utils/sound';
import { ModeSelector } from './components/ModeSelector';
import { TimerDisplay } from './components/TimerDisplay';
import { TimerControls } from './components/TimerControls';
import { TaskInput } from './components/TaskInput';
import { SettingsModal } from './components/SettingsModal';
import { SessionStats } from './components/SessionStats';
import { Flame, Sparkles, Moon, Sun } from 'lucide-react';

const DEFAULT_SETTINGS: TimerSettings = {
  pomodoro: 25,
  shortBreak: 5,
  longBreak: 15,
  autoStartBreaks: false,
  autoStartPomodoros: false,
  longBreakInterval: 4,
  soundType: 'bell',
  soundVolume: 0.8,
  soundEnabled: true,
};

export default function App() {
  // State initialization with localStorage persistence
  const [settings, setSettings] = useState<TimerSettings>(() => {
    try {
      const saved = localStorage.getItem('pomodoro_settings');
      return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  const [mode, setMode] = useState<TimerMode>('pomodoro');
  const [secondsLeft, setSecondsLeft] = useState<number>(() => settings.pomodoro * 60);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [taskTitle, setTaskTitle] = useState<string>('');
  const [history, setHistory] = useState<SessionHistory[]>(() => {
    try {
      const saved = localStorage.getItem('pomodoro_history');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const pomodoroCountRef = useRef<number>(0);

  // Sync settings & history to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('pomodoro_settings', JSON.stringify(settings));
    } catch (e) {
      console.error('Failed to save settings:', e);
    }
  }, [settings]);

  useEffect(() => {
    try {
      localStorage.setItem('pomodoro_history', JSON.stringify(history));
    } catch (e) {
      console.error('Failed to save history:', e);
    }
  }, [history]);

  // Dark mode HTML class toggle
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Helper to calculate total seconds for current mode
  const getTotalSecondsForMode = useCallback((m: TimerMode, sets: TimerSettings) => {
    switch (m) {
      case 'shortBreak':
        return sets.shortBreak * 60;
      case 'longBreak':
        return sets.longBreak * 60;
      case 'pomodoro':
      default:
        return sets.pomodoro * 60;
    }
  }, []);

  // Update total seconds if settings change and timer is stopped
  useEffect(() => {
    if (!isRunning) {
      setSecondsLeft(getTotalSecondsForMode(mode, settings));
    }
  }, [settings, mode, isRunning, getTotalSecondsForMode]);

  // Update document title with remaining time
  useEffect(() => {
    const mins = Math.floor(secondsLeft / 60);
    const secs = secondsLeft % 60;
    const timeStr = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    const modeName = mode === 'pomodoro' ? 'Pomodoro' : mode === 'shortBreak' ? 'Short Break' : 'Long Break';
    document.title = `${timeStr} - ${modeName} Timer`;
  }, [secondsLeft, mode]);

  // Sound triggering helper
  const triggerSound = useCallback((sType?: SoundType) => {
    if (settings.soundEnabled) {
      playNotificationSound(sType || settings.soundType, settings.soundVolume);
    }
  }, [settings.soundEnabled, settings.soundType, settings.soundVolume]);

  // Switch mode handler
  const handleSelectMode = useCallback((newMode: TimerMode) => {
    setIsRunning(false);
    setMode(newMode);
    setSecondsLeft(getTotalSecondsForMode(newMode, settings));
  }, [settings, getTotalSecondsForMode]);

  // Finish session callback
  const handleSessionComplete = useCallback(() => {
    triggerSound();

    // Log history if pomodoro
    if (mode === 'pomodoro') {
      pomodoroCountRef.current += 1;
      const now = new Date();
      const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      
      const newEntry: SessionHistory = {
        id: Date.now().toString(),
        mode: 'pomodoro',
        durationMinutes: settings.pomodoro,
        completedAt: timeString,
        taskTitle: taskTitle.trim() || undefined,
      };

      setHistory((prev) => [newEntry, ...prev]);
    }

    // Determine next mode
    let nextMode: TimerMode = 'pomodoro';
    let autoStartNext = false;

    if (mode === 'pomodoro') {
      if (pomodoroCountRef.current % settings.longBreakInterval === 0) {
        nextMode = 'longBreak';
      } else {
        nextMode = 'shortBreak';
      }
      autoStartNext = settings.autoStartBreaks;
    } else {
      nextMode = 'pomodoro';
      autoStartNext = settings.autoStartPomodoros;
    }

    setMode(nextMode);
    setSecondsLeft(getTotalSecondsForMode(nextMode, settings));
    setIsRunning(autoStartNext);
  }, [mode, settings, taskTitle, triggerSound, getTotalSecondsForMode]);

  // Countdown Interval Effect
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isRunning) {
      interval = setInterval(() => {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            clearInterval(interval!);
            handleSessionComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, handleSessionComplete]);

  // Timer Controls Actions
  const handleToggleTimer = () => {
    setIsRunning((prev) => !prev);
  };

  const handleResetTimer = () => {
    setIsRunning(false);
    setSecondsLeft(getTotalSecondsForMode(mode, settings));
  };

  const handleSkipTimer = () => {
    setIsRunning(false);
    handleSessionComplete();
  };

  const handleToggleSound = () => {
    setSettings((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }));
  };

  const completedPomodorosCount = history.filter((h) => h.mode === 'pomodoro').length;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300 font-sans flex flex-col justify-between">
      {/* Top Navbar */}
      <header className="w-full max-w-4xl mx-auto p-4 flex items-center justify-between border-b border-slate-200/60 dark:border-slate-800/80">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-rose-500 text-white shadow-md shadow-rose-500/20">
            <Flame className="w-5 h-5 fill-current" />
          </div>
          <div>
            <h1 className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
              Pomodoro Timer
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">Boost focus and productivity</p>
          </div>
        </div>

        {/* Header Right Actions */}
        <div className="flex items-center gap-2">
          {/* Dark Mode Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer"
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
          </button>
        </div>
      </header>

      {/* Main App Canvas */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-8 max-w-xl mx-auto w-full">
        {/* Mode Selector Tabs */}
        <ModeSelector
          currentMode={mode}
          onSelectMode={handleSelectMode}
          pomodoroMin={settings.pomodoro}
          shortBreakMin={settings.shortBreak}
          longBreakMin={settings.longBreak}
        />

        {/* Main Countdown Display */}
        <TimerDisplay
          secondsLeft={secondsLeft}
          totalSeconds={getTotalSecondsForMode(mode, settings)}
          isRunning={isRunning}
          mode={mode}
          onToggleTimer={handleToggleTimer}
          taskTitle={taskTitle}
        />

        {/* Controls */}
        <TimerControls
          isRunning={isRunning}
          mode={mode}
          onToggleTimer={handleToggleTimer}
          onResetTimer={handleResetTimer}
          onSkipTimer={handleSkipTimer}
          soundEnabled={settings.soundEnabled}
          onToggleSound={handleToggleSound}
          onTestSound={() => triggerSound()}
          onOpenSettings={() => setIsSettingsOpen(true)}
        />

        {/* Focus Task Input */}
        <TaskInput
          taskTitle={taskTitle}
          onChangeTask={setTaskTitle}
          completedCount={completedPomodorosCount}
        />

        {/* History & Stats */}
        <SessionStats
          history={history}
          onClearHistory={() => setHistory([])}
        />
      </main>

      {/* Footer */}
      <footer className="py-4 text-center text-xs text-slate-400 dark:text-slate-500 border-t border-slate-200/50 dark:border-slate-800/50">
        <div className="flex items-center justify-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          <span>Pomodoro Technique: Work 25 mins, break 5 mins. Repeat for deep focus.</span>
        </div>
      </footer>

      {/* Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onUpdateSettings={setSettings}
        onTestSound={(sType) => triggerSound(sType)}
      />
    </div>
  );
}
