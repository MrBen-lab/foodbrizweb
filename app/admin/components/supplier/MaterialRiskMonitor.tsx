'use client';

import { motion } from 'framer-motion';
import { ChartData } from '../../types';

export interface MaterialRiskMonitorProps {
  data: ChartData[];
}

const riskConfig: Record<string, { 
  label: string; 
  color: string; 
  bg: string; 
  border: string;
  icon: string;
  description: string;
}> = {
  Critical: {
    label: 'Critical',
    color: 'text-rose-700',
    bg: 'bg-rose-50',
    border: 'border-rose-200',
    icon: '!',
    description: 'Immediate action required',
  },
  High: {
    label: 'High',
    color: 'text-orange-700',
    bg: 'bg-orange-50',
    border: 'border-orange-200',
    icon: '▲',
    description: 'Review within 48 hours',
  },
  Medium: {
    label: 'Medium',
    color: 'text-amber-700',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    icon: '●',
    description: 'Monitor closely',
  },
  Low: {
    label: 'Low',
    color: 'text-emerald-700',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    icon: '✓',
    description: 'Stable',
  },
};

export default function MaterialRiskMonitor({ data }: MaterialRiskMonitorProps) {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  const sorted = [...data].sort((a, b) => b.value - a.value);

  // Find highest risk present
  const highestRisk = sorted.find(item => item.value > 0)?.name || 'Low';

  return (
    <div className="space-y-3">
      {/* Summary bar */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between p-3 bg-gray-50 rounded-xl mb-4"
      >
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${riskConfig[highestRisk]?.bg.replace('bg-', 'bg-').replace('50', '500') || 'bg-gray-400'}`} />
          <span className="text-sm text-gray-600">
            <span className="font-semibold text-gray-900">{total}</span> materials monitored
          </span>
        </div>
        <span className={`text-xs font-medium px-2 py-1 rounded-lg ${riskConfig[highestRisk]?.bg} ${riskConfig[highestRisk]?.color} ${riskConfig[highestRisk]?.border} border`}>
          Highest: {riskConfig[highestRisk]?.label || 'Unknown'}
        </span>
      </motion.div>

      {/* Risk items */}
      {sorted.map((item, idx) => {
        const config = riskConfig[item.name] || riskConfig.Low;
        const percentage = total > 0 ? (item.value / total) * 100 : 0;

        return (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.08, duration: 0.35 }}
            className={`group relative p-4 rounded-xl border transition-all duration-200 hover:shadow-sm ${config.bg} ${config.border}`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                {/* Risk indicator */}
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold ${config.bg} ${config.color} border ${config.border}`}>
                  {config.icon}
                </div>
                
                <div>
                  <h4 className={`text-sm font-semibold ${config.color}`}>{config.label} Risk</h4>
                  <p className="text-xs text-gray-500">{config.description}</p>
                </div>
              </div>

              <div className="text-right">
                <div className="text-lg font-bold text-gray-900">{item.value}</div>
                <div className="text-xs text-gray-500">suppliers</div>
              </div>
            </div>

            {/* Progress bar */}
            <div className="relative">
              <div className="h-2 w-full bg-white/60 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${percentage}%` }}
                  transition={{ delay: 0.2 + idx * 0.1, duration: 0.6, ease: 'easeOut' }}
                  className={`h-full rounded-full ${
                    item.name === 'Critical' ? 'bg-rose-500' :
                    item.name === 'High' ? 'bg-orange-500' :
                    item.name === 'Medium' ? 'bg-amber-500' :
                    'bg-emerald-500'
                  }`}
                />
              </div>
              <div className="flex justify-between mt-1.5">
                <span className="text-[10px] text-gray-400">{Math.round(percentage)}% of total</span>
                <span className="text-[10px] text-gray-400">{item.value} / {total}</span>
              </div>
            </div>

            {/* Hover action */}
            <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
              <button className={`text-xs font-medium px-2 py-1 rounded-md bg-white ${config.color} border ${config.border} hover:shadow-sm transition-shadow`}>
                View →
              </button>
            </div>
          </motion.div>
        );
      })}

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="pt-2"
      >
        <button className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-medium text-gray-600 hover:text-gray-900 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors">
          View Full Risk Report
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </button>
      </motion.div>
    </div>
  );
}