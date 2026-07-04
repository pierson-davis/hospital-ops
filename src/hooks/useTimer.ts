import { useState, useEffect, useCallback, useRef } from 'react';

interface UseTimerOptions {
  initialSeconds: number;
  countDown?: boolean;
  autoStart?: boolean;
  onExpire?: () => void;
}

export function useTimer({ initialSeconds, countDown = true, autoStart = false, onExpire }: UseTimerOptions) {
  const [seconds, setSeconds] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(autoStart);
  const onExpireRef = useRef(onExpire);
  useEffect(() => {
    onExpireRef.current = onExpire;
  }, [onExpire]);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setSeconds((prev) => {
        if (countDown && prev <= 1) {
          setIsRunning(false);
          onExpireRef.current?.();
          return 0;
        }
        return countDown ? prev - 1 : prev + 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, countDown]);

  const start = useCallback(() => setIsRunning(true), []);
  const pause = useCallback(() => setIsRunning(false), []);
  const reset = useCallback(() => {
    setSeconds(initialSeconds);
    setIsRunning(false);
  }, [initialSeconds]);

  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;
  const formatted = `${minutes}:${secs.toString().padStart(2, '0')}`;

  return { seconds, minutes, secs, formatted, isRunning, start, pause, reset };
}
