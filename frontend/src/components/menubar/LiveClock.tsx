import React, { useState, useEffect } from 'react';

export const LiveClock: React.FC = () => {
  const [time, setTime] = useState<Date>(new Date());

  useEffect(() => {
    // Tick every second to ensure clock accuracy
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Format desktop: "Sun Nov 8  11:47 PM"
  const weekday = time.toLocaleDateString(undefined, { weekday: 'short' });
  const month = time.toLocaleDateString(undefined, { month: 'short' });
  const day = time.getDate();
  const timeString = time.toLocaleTimeString(undefined, {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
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
      className="flex items-center gap-1.5 px-2 py-0.5 text-[13px] font-medium tracking-tight text-white/90 transition-colors hover:bg-white/10 rounded cursor-default select-none"
    >
      {/* Desktop & Tablet Display */}
      <span className="hidden sm:inline">
        {weekday} {month} {day} &nbsp;{timeString}
      </span>

      {/* Compact Mobile Display */}
      <span className="sm:hidden font-mono text-xs">
        {timeString}
      </span>
    </div>
  );
};

export default LiveClock;

