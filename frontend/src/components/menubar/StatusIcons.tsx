import React from 'react';
import { Wifi, BatteryCharging } from 'lucide-react';

interface StatusIconsProps {
  wifiEnabled?: boolean;
}

export const StatusIcons: React.FC<StatusIconsProps> = ({ wifiEnabled = true }) => {
  return (
    <div className="flex items-center gap-1 sm:gap-2 text-white/90">
      {/* Wi-Fi Status Indicator */}
      <button
        type="button"
        title={wifiEnabled ? 'Wi-Fi: Connected to Network' : 'Wi-Fi: Disconnected'}
        aria-label="Network Status"
        className="flex items-center justify-center p-1 rounded hover:bg-white/10 transition-colors focus:outline-none focus:ring-1 focus:ring-white/20"
      >
        <Wifi className="h-3.5 w-3.5" />
      </button>

      {/* Battery Status Indicator */}
      <button
        type="button"
        title="Battery: Connected to Power Source (AC)"
        aria-label="Battery Status"
        className="flex items-center justify-center p-1 rounded hover:bg-white/10 transition-colors focus:outline-none focus:ring-1 focus:ring-white/20"
      >
        <BatteryCharging className="h-4 w-4" />
      </button>
    </div>
  );
};

export default StatusIcons;

