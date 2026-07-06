import { useState, useEffect, useCallback, useRef } from 'react';

const MODES = {
  WORK: { label: 'Focus', duration: 25 * 60, color: '#2a91ff' },
  SHORT_BREAK: { label: 'Short Break', duration: 5 * 60, color: '#10b981' },
  LONG_BREAK: { label: 'Long Break', duration: 15 * 60, color: '#d946ef' },
};

export function usePomodoro() {
  const [mode, setMode] = useState('WORK');
  const [timeLeft, setTimeLeft] = useState(MODES.WORK.duration);
  const [isRunning, setIsRunning] = useState(false);
  const [sessionsCompleted, setSessionsCompleted] = useState(0);
  const intervalRef = useRef(null);

  const currentMode = MODES[mode];
  const totalDuration = currentMode.duration;
  const progress = ((totalDuration - timeLeft) / totalDuration) * 100;

  const playNotificationSound = useCallback(() => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = ctx.createOscillator();
      const gain = ctx.createGain();
      oscillator.connect(gain);
      gain.connect(ctx.destination);
      oscillator.frequency.value = 800;
      oscillator.type = 'sine';
      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
      oscillator.start(ctx.currentTime);
      oscillator.stop(ctx.currentTime + 0.5);
    } catch (e) {
      // Silently fail if audio context unavailable
    }
  }, []);

  const tick = useCallback(() => {
    setTimeLeft(prev => {
      if (prev <= 1) {
        setIsRunning(false);
        playNotificationSound();

        if (mode === 'WORK') {
          setSessionsCompleted(s => s + 1);
          // After every 4 work sessions, take a long break
          const nextSessions = sessionsCompleted + 1;
          if (nextSessions % 4 === 0) {
            setMode('LONG_BREAK');
            return MODES.LONG_BREAK.duration;
          } else {
            setMode('SHORT_BREAK');
            return MODES.SHORT_BREAK.duration;
          }
        } else {
          setMode('WORK');
          return MODES.WORK.duration;
        }
      }
      return prev - 1;
    });
  }, [mode, sessionsCompleted, playNotificationSound]);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(tick, 1000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, tick]);

  const start = useCallback(() => setIsRunning(true), []);
  const pause = useCallback(() => setIsRunning(false), []);
  const toggle = useCallback(() => setIsRunning(prev => !prev), []);

  const reset = useCallback(() => {
    setIsRunning(false);
    setTimeLeft(MODES[mode].duration);
  }, [mode]);

  const switchMode = useCallback((newMode) => {
    setIsRunning(false);
    setMode(newMode);
    setTimeLeft(MODES[newMode].duration);
  }, []);

  const resetAll = useCallback(() => {
    setIsRunning(false);
    setMode('WORK');
    setTimeLeft(MODES.WORK.duration);
    setSessionsCompleted(0);
  }, []);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const timeDisplay = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  return {
    mode,
    currentMode,
    timeLeft,
    timeDisplay,
    isRunning,
    progress,
    sessionsCompleted,
    start,
    pause,
    toggle,
    reset,
    switchMode,
    resetAll,
    MODES,
  };
}

export default usePomodoro;
