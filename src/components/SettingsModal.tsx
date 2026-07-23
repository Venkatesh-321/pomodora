import React from 'react';
import { X, Volume2, Sliders, Bell, Sparkles, Music } from 'lucide-react';
import { TimerSettings } from '../types';
import { SoundType } from '../utils/sound';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: TimerSettings;
  onUpdateSettings: (newSettings: TimerSettings) => void;
  onTestSound: (soundType?: SoundType) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
  onTestSound,
}) => {
  if (!isOpen) return null;

  const handleChangeNumber = (key: keyof TimerSettings, value: number) => {
    const clamped = Math.max(1, Math.min(120, value || 1));
    onUpdateSettings({ ...settings, [key]: clamped });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50">
          <div className="flex items-center gap-2">
            <Sliders className="w-5 h-5 text-rose-500" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">Timer Settings</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-5 max-h-[80vh] overflow-y-auto">
          {/* Time Durations */}
          <div>
            <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">
              Timer Durations (Minutes)
            </h3>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Pomodoro
                </label>
                <input
                  type="number"
                  min="1"
                  max="120"
                  value={settings.pomodoro}
                  onChange={(e) => handleChangeNumber('pomodoro', parseInt(e.target.value))}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 font-mono text-center focus:ring-2 focus:ring-rose-500/40 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Short Break
                </label>
                <input
                  type="number"
                  min="1"
                  max="60"
                  value={settings.shortBreak}
                  onChange={(e) => handleChangeNumber('shortBreak', parseInt(e.target.value))}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 font-mono text-center focus:ring-2 focus:ring-rose-500/40 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Long Break
                </label>
                <input
                  type="number"
                  min="1"
                  max="60"
                  value={settings.longBreak}
                  onChange={(e) => handleChangeNumber('longBreak', parseInt(e.target.value))}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 font-mono text-center focus:ring-2 focus:ring-rose-500/40 outline-none"
                />
              </div>
            </div>
          </div>

          <hr className="border-slate-100 dark:border-slate-800" />

          {/* Sound & Notification */}
          <div>
            <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3 flex items-center justify-between">
              <span>Notification Sound</span>
              <button
                type="button"
                onClick={() => onTestSound(settings.soundType)}
                className="text-rose-600 dark:text-rose-400 hover:underline flex items-center gap-1 normal-case text-xs font-normal"
              >
                <Music className="w-3 h-3" /> Test Sound
              </button>
            </h3>

            <div className="space-y-3">
              {/* Sound Type Selection */}
              <div className="grid grid-cols-3 gap-2">
                {(['bell', 'alarm', 'zen'] as const).map((sType) => (
                  <button
                    key={sType}
                    type="button"
                    onClick={() => {
                      onUpdateSettings({ ...settings, soundType: sType });
                      onTestSound(sType);
                    }}
                    className={`py-2 px-3 rounded-xl border text-xs font-medium capitalize flex items-center justify-center gap-1.5 transition-all ${
                      settings.soundType === sType
                        ? 'bg-rose-50 dark:bg-rose-950/80 border-rose-400 text-rose-700 dark:text-rose-300 font-bold'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {sType === 'bell' && <Bell className="w-3.5 h-3.5" />}
                    {sType === 'alarm' && <Volume2 className="w-3.5 h-3.5" />}
                    {sType === 'zen' && <Sparkles className="w-3.5 h-3.5" />}
                    {sType}
                  </button>
                ))}
              </div>

              {/* Volume Slider */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs text-slate-600 dark:text-slate-400">
                  <span>Volume</span>
                  <span className="font-mono">{Math.round(settings.soundVolume * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={settings.soundVolume}
                  onChange={(e) => onUpdateSettings({ ...settings, soundVolume: parseFloat(e.target.value) })}
                  className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-rose-500"
                />
              </div>
            </div>
          </div>

          <hr className="border-slate-100 dark:border-slate-800" />

          {/* Auto Start Options */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
              Auto Flow Options
            </h3>

            <label className="flex items-center justify-between text-sm text-slate-700 dark:text-slate-300 cursor-pointer">
              <span>Auto-start Breaks</span>
              <input
                type="checkbox"
                checked={settings.autoStartBreaks}
                onChange={(e) => onUpdateSettings({ ...settings, autoStartBreaks: e.target.checked })}
                className="w-4 h-4 text-rose-600 rounded border-slate-300 focus:ring-rose-500 accent-rose-500"
              />
            </label>

            <label className="flex items-center justify-between text-sm text-slate-700 dark:text-slate-300 cursor-pointer">
              <span>Auto-start Pomodoros</span>
              <input
                type="checkbox"
                checked={settings.autoStartPomodoros}
                onChange={(e) => onUpdateSettings({ ...settings, autoStartPomodoros: e.target.checked })}
                className="w-4 h-4 text-rose-600 rounded border-slate-300 focus:ring-rose-500 accent-rose-500"
              />
            </label>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 text-sm font-semibold transition-colors"
          >
            Save & Done
          </button>
        </div>
      </div>
    </div>
  );
};
