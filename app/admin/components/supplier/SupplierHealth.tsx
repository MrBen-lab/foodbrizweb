'use client';

import { motion } from 'framer-motion';
import { ChartData } from '../../types';

export interface HealthOverviewProps {
  data: ChartData[];
}

export default function HealthOverview({ data }: HealthOverviewProps) {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  
  // Calculate percentages and angles
  let cumulativePercent = 0;
  const segments = data.map((item) => {
    const percentage = (item.value / total) * 100;
    const startAngle = (cumulativePercent / 100) * 360;
    cumulativePercent += percentage;
    return { ...item, percentage, startAngle };
  });

  // Conic gradient for smooth donut
  const gradientStops = segments
    .map((s) => `${s.color} ${s.startAngle}deg ${s.startAngle + (s.percentage / 100) * 360}deg`)
    .join(', ');

  const statusConfig: Record<string, { label: string; color: string }> = {
    Healthy: { label: 'Excellent', color: 'text-emerald-600' },
    Stable: { label: 'Good', color: 'text-sky-600' },
    AtRisk: { label: 'At Risk', color: 'text-amber-600' },
    Critical: { label: 'Critical', color: 'text-rose-600' },
  };

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Donut Chart */}
      <div className="relative w-44 h-44">
        {/* Animated background ring */}
        <div className="absolute inset-0 rounded-full bg-gray-100" />
        
        {/* Conic gradient donut */}
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            background: `conic-gradient(${gradientStops})`,
          }}
          initial={{ opacity: 0, scale: 0.8, rotate: -90 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
        
        {/* Inner hole (white) */}
        <div className="absolute inset-[18%] rounded-full bg-white flex items-center justify-center shadow-inner">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.4 }}
          >
            <div className="text-3xl font-bold text-gray-900 tracking-tight">{total}</div>
            <div className="text-xs text-gray-500 font-medium mt-0.5">Total</div>
          </motion.div>
        </div>

        {/* Floating indicator for largest segment */}
        {segments.length > 0 && (
          <motion.div
            className="absolute -top-1 -right-1 w-8 h-8 rounded-full bg-white shadow-lg border border-gray-100 flex items-center justify-center"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.8, type: 'spring', stiffness: 300 }}
          >
            <span className="text-xs font-bold" style={{ color: segments[0].color }}>
              {Math.round(segments[0].percentage)}%
            </span>
          </motion.div>
        )}
      </div>

      {/* Legend */}
      <div className="w-full space-y-2.5">
        {segments.map((item, idx) => {
          const status = statusConfig[item.name] || { label: item.name, color: 'text-gray-600' };
          
          return (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + idx * 0.1, duration: 0.4 }}
              className="group flex items-center justify-between p-2.5 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                {/* Color indicator with glow */}
                <div 
                  className="relative w-3.5 h-3.5 rounded-full shrink-0"
                  style={{ backgroundColor: item.color }}
                >
                  <div 
                    className="absolute inset-0 rounded-full opacity-30 blur-sm"
                    style={{ backgroundColor: item.color }}
                  />
                </div>
                
                <div className="min-w-0">
                  <div className="text-sm font-medium text-gray-900 truncate">{item.name}</div>
                  <div className={`text-xs ${status.color} font-medium`}>{status.label}</div>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                {/* Mini progress bar */}
                <div className="hidden sm:block w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundColor: item.color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${item.percentage}%` }}
                    transition={{ delay: 0.5 + idx * 0.1, duration: 0.6, ease: 'easeOut' }}
                  />
                </div>
                
                <div className="text-right">
                  <div className="text-sm font-semibold text-gray-900">{item.value}</div>
                  <div className="text-[10px] text-gray-400">{Math.round(item.percentage)}%</div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Summary footer */}
      <motion.div
        className="w-full p-3 bg-gray-50 rounded-xl flex items-center justify-between text-xs"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <span className="text-gray-500">Health Score</span>
        <span className="font-semibold text-emerald-600">
          {Math.round((segments.filter(s => s.name === 'Healthy' || s.name === 'Stable').reduce((sum, s) => sum + s.value, 0) / total) * 100)}% Good
        </span>
      </motion.div>
    </div>
  );
}