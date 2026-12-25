import React, { useState, useEffect } from 'react';
import { useSettings } from '../../context/SettingsContext';

export const LiveClock: React.FC = () => {
  const [time, setTime] = useState<Date>(() => new Date());
  const { clockFormat } = useSettings();

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const weekday = time.toLocaleDateString(undefined, { weekday: 'short' });
  const month = time.toLocaleDateString(undefined, { month: 'short' });
  const day = time.getDate();
  const timeString = time.toLocaleTimeString(undefined, {
    hour: clockFormat === '24h' ? '2-digit' : 'numeric',
    minute: '2-digit',
    hour12: clockFormat === '12h',
  });

  const fullDateTooltip = time.toLocaleDateString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div
      title={fullDateTooltip}
      className="flex items-center gap-1.5 px-2 py-0.5 text-[13px] font-medium tracking-tight text-slate-800 dark:text-white/95 transition-colors hover:bg-black/[0.06] dark:hover:bg-white/10 rounded cursor-default select-none whitespace-nowrap"
    >
      <span className="hidden sm:inline">
        {weekday} {month} {day} &nbsp;{timeString}
      </span>

      <span className="sm:hidden font-mono text-xs">{timeString}</span>
    </div>
  );
};

export default LiveClock;
