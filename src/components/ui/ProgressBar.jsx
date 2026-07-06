import React from 'react';

const ProgressBar = ({ value = 0, max = 100, className = '', color = 'brand', showLabel = false, size = 'md' }) => {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  const colors = {
    brand: 'from-brand-400 to-brand-600',
    accent: 'from-accent-400 to-accent-600',
    emerald: 'from-emerald-400 to-emerald-600',
    amber: 'from-amber-400 to-amber-600',
    red: 'from-red-400 to-red-600',
  };

  const heights = {
    sm: 'h-1',
    md: 'h-2',
    lg: 'h-3',
  };

  return (
    <div className={`w-full ${className}`}>
      {showLabel && (
        <div className="flex justify-between text-xs text-slate-400 mb-1">
          <span>{value}</span>
          <span>{percentage.toFixed(0)}%</span>
        </div>
      )}
      <div className={`w-full ${heights[size]} bg-surface-800 rounded-full overflow-hidden`}>
        <div
          className={`${heights[size]} bg-gradient-to-r ${colors[color]} rounded-full transition-all duration-700 ease-out`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
