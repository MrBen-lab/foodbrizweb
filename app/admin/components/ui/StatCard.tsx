'use client';

import { motion } from 'framer-motion';

export interface StatCardProps {
  label: string;
  value: string | number;
  change: number;
  icon: string;
  prefix?: string;
  suffix?: string;
  description?: string;
  trend?: 'up' | 'down' | 'neutral';
  loading?: boolean;
}

export default function StatCard({
  label,
  value,
  change,
  icon,
  prefix = '',
  suffix = '',
  description,
  trend,
  loading = false,
}: StatCardProps) {
  const isPositive = change >= 0;
  const determinedTrend = trend || (isPositive ? 'up' : 'down');

  const trendConfig = {
    up: {
      bg: 'bg-emerald-50',
      border: 'border-emerald-200',
      text: 'text-emerald-700',
      icon: 'text-emerald-500',
      arrow: '↑',
    },
    down: {
      bg: 'bg-rose-50',
      border: 'border-rose-200',
      text: 'text-rose-700',
      icon: 'text-rose-500',
      arrow: '↓',
    },
    neutral: {
      bg: 'bg-gray-50',
      border: 'border-gray-200',
      text: 'text-gray-600',
      icon: 'text-gray-400',
      arrow: '→',
    },
  };

  const config = trendConfig[determinedTrend];

  // Parse numeric value for animation
  const numericValue = typeof value === 'string' 
    ? parseFloat(value.replace(/[^0-9.]/g, '')) 
    : value;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={`
        relative bg-white rounded-2xl border border-gray-200/80 p-6 
        shadow-sm hover:shadow-lg hover:shadow-gray-200/50 
        transition-shadow duration-300 overflow-hidden
      `}
    >
      {/* Top accent line on hover */}
      <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${determinedTrend === 'up' ? 'from-emerald-400 to-teal-500' : determinedTrend === 'down' ? 'from-rose-400 to-pink-500' : 'from-gray-300 to-gray-400'} opacity-0 hover:opacity-100 transition-opacity duration-300`} />

      {/* Loading skeleton */}
      {loading ? (
        <div className="space-y-3 animate-pulse">
          <div className="h-4 w-24 bg-gray-200 rounded" />
          <div className="h-8 w-32 bg-gray-200 rounded" />
          <div className="h-4 w-20 bg-gray-200 rounded" />
        </div>
      ) : (
        <>
          {/* Top row: Label + Icon */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-500 truncate">{label}</p>
              {description && (
                <p className="text-xs text-gray-400 mt-0.5 truncate">{description}</p>
              )}
            </div>

            <div className={`
              w-12 h-12 rounded-xl flex items-center justify-center text-2xl
              bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200
              shadow-sm
            `}>
              {icon}
            </div>
          </div>

          {/* Value */}
          <div className="mb-3">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="text-3xl font-bold text-gray-900 tracking-tight"
            >
              {prefix}{value}{suffix}
            </motion.div>
          </div>

          {/* Trend badge */}
          <div className="flex items-center gap-2">
            <span className={`
              inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold
              ${config.bg} ${config.text} ${config.border} border
            `}>
              <span>{config.arrow}</span>
              <span>{Math.abs(change)}%</span>
            </span>
            <span className="text-xs text-gray-400">vs last month</span>
          </div>

          {/* Mini sparkline (decorative) */}
          <div className="mt-4 flex items-end gap-1 h-8 opacity-30">
            {[...Array(8)].map((_, i) => {
              // Deterministic height based on index and trend (no Math.random for hydration match)
              const baseHeight = determinedTrend === 'up'
                ? 20 + i * 10 + (i * 7 % 15)
                : determinedTrend === 'down'
                ? 80 - i * 8 + ((8 - i) * 5 % 10)
                : 40 + (i * 11 % 30);
              return (
                <div
                  key={i}
                  className={`flex-1 rounded-t-sm ${determinedTrend === 'up' ? 'bg-emerald-400' : determinedTrend === 'down' ? 'bg-rose-400' : 'bg-gray-400'}`}
                  style={{ height: `${Math.min(100, Math.max(10, baseHeight))}%` }}
                />
              );
            })}
          </div>
        </>
      )}
    </motion.div>
  );
}