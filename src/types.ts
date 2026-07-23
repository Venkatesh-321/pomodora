export type TimerMode = 'pomodoro' | 'shortBreak' | 'longBreak';

export interface TimerSettings {
  pomodoro: number; // in minutes
  shortBreak: number; // in minutes
  longBreak: number; // in minutes
  autoStartBreaks: boolean;
  autoStartPomodoros: boolean;
  longBreakInterval: number;
  soundType: 'bell' | 'alarm' | 'zen';
  soundVolume: number; // 0 to 1
  soundEnabled: boolean;
}

export interface SessionHistory {
  id: string;
  mode: TimerMode;
  durationMinutes: number;
  completedAt: string;
  taskTitle?: string;
}
