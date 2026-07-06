import React from 'react';
import { Play, Pause, RotateCcw, Coffee, Brain, Sunset } from 'lucide-react';
import { usePomodoro } from '../../hooks/usePomodoro';
import Button from '../ui/Button';

const PomodoroTimer = () => {
  const {
    mode,
    currentMode,
    timeDisplay,
    isRunning,
    progress,
    sessionsCompleted,
    toggle,
    reset,
    switchMode,
    resetAll,
  } = usePomodoro();

  const radius = 120;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  const modeButtons = [
    { key: 'WORK', label: 'Focus', icon: Brain, color: 'text-brand-400' },
    { key: 'SHORT_BREAK', label: 'Short Break', icon: Coffee, color: 'text-emerald-400' },
    { key: 'LONG_BREAK', label: 'Long Break', icon: Sunset, color: 'text-accent-400' },
  ];

  const getStrokeColor = () => {
    if (mode === 'WORK') return 'url(#brandGradient)';
    if (mode === 'SHORT_BREAK') return 'url(#emeraldGradient)';
    return 'url(#accentGradient)';
  };

  return (
    <div className="flex flex-col items-center gap-8">
      {/* Mode Selector */}
      <div className="flex items-center gap-2 p-1 rounded-xl bg-surface-800/80 border border-slate-800">
        {modeButtons.map(({ key, label, icon: Icon, color }) => (
          <button
            key={key}
            onClick={() => switchMode(key)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              mode === key
                ? 'bg-white/10 text-white shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Icon className={`h-4 w-4 ${mode === key ? color : ''}`} />
            <span className="hidden sm:inline">{label}</span>
          </button>
        ))}
      </div>

      {/* Timer Circle */}
      <div className="relative">
        <svg width="280" height="280" viewBox="0 0 280 280">
          <defs>
            <linearGradient id="brandGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#52b4ff" />
              <stop offset="100%" stopColor="#1471f5" />
            </linearGradient>
            <linearGradient id="emeraldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#34d399" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
            <linearGradient id="accentGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f0abfc" />
              <stop offset="100%" stopColor="#c026d3" />
            </linearGradient>
          </defs>

          {/* Background circle */}
          <circle
            cx="140"
            cy="140"
            r={radius}
            className="timer-circle-bg"
            strokeWidth="6"
          />

          {/* Progress circle */}
          <circle
            cx="140"
            cy="140"
            r={radius}
            className="timer-circle timer-circle-progress"
            stroke={getStrokeColor()}
            strokeWidth="6"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
          />
        </svg>

        {/* Center Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-5xl font-display font-bold text-white tracking-tight">
            {timeDisplay}
          </span>
          <span className="text-sm text-slate-400 mt-1 font-medium">
            {currentMode.label}
          </span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="md"
          onClick={reset}
          className="rounded-full"
        >
          <RotateCcw className="h-5 w-5" />
        </Button>

        <Button
          variant="primary"
          size="xl"
          onClick={toggle}
          className="rounded-full w-16 h-16 !p-0"
        >
          {isRunning ? (
            <Pause className="h-6 w-6" />
          ) : (
            <Play className="h-6 w-6 ml-0.5" />
          )}
        </Button>

        <Button
          variant="ghost"
          size="md"
          onClick={resetAll}
          className="rounded-full text-xs"
        >
          Reset All
        </Button>
      </div>

      {/* Session Counter */}
      <div className="flex items-center gap-6 text-center">
        <div>
          <p className="text-3xl font-display font-bold text-white">{sessionsCompleted}</p>
          <p className="text-xs text-slate-400 mt-0.5">Sessions</p>
        </div>
        <div className="w-px h-10 bg-slate-800" />
        <div>
          <p className="text-3xl font-display font-bold text-white">{sessionsCompleted * 25}</p>
          <p className="text-xs text-slate-400 mt-0.5">Minutes</p>
        </div>
      </div>
    </div>
  );
};

export default PomodoroTimer;
