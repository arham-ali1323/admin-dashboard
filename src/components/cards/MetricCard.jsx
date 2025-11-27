import React from 'react';

function MetricCard({ label, value, trend, trendLabel }) {
  const isPositive = trend >= 0;
  return (
    <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 px-4 py-3 shadow-sm flex flex-col gap-1">
      <div className="text-xs font-medium text-gray-500 dark:text-gray-400">{label}</div>
      <div className="text-xl font-semibold text-gray-900 dark:text-gray-100">{value}</div>
      <div className="flex items-center gap-1 text-[11px]">
        <span
          className={`font-medium ${
            isPositive ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
          }`}
        >
          {isPositive ? '+' : ''}
          {trend}%
        </span>
        <span className="text-gray-500 dark:text-gray-400">{trendLabel}</span>
      </div>
    </div>
  );
}

export default MetricCard;
