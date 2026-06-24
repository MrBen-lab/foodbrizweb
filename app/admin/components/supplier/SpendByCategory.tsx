'use client';

import { motion } from 'framer-motion';
import { ChartData } from '../../types';

export interface SpendByCategoryProps {
  data: ChartData[];
}

const categoryConfig: Record<string, { icon: string; gradient: string; description: string }> = {
  'Raw Materials': { icon: '🌾', gradient: 'from-emerald-400 to-teal-500', description: 'Base ingredients & spices' },
  'Packaging': { icon: '📦', gradient: 'from-sky-400 to-indigo-500', description: 'Bottles, pouches, labels' },
  'Logistics': { icon: '🚚', gradient: 'from-amber-400 to-orange-500', description: 'Courier & transport' },
  'Marketing': { icon: '📣', gradient: 'from-rose-400 to-pink-500', description: 'Ads & promotions' },
  'Labor': { icon: '👷', gradient: 'from-violet-400 to-purple-500', description: 'Production staff' },
  'Utilities': { icon: '⚡', gradient: 'from-cyan-400 to-blue-500', description: 'Electricity, water, gas' },
  default: { icon: '💰', gradient: 'from-gray-400 to-slate-500', description: 'Other expenses' },
};

function formatAmount(value: number): string {
  if (value >= 100_000) return `₹${(value / 100_000).toFixed(1)}L`;
  if (value >= 1_000) return `₹${(value / 1_000).toFixed(1)}K`;
  return `₹${value}`;
}

export default function SpendByCategory({ data }: SpendByCategoryProps) {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  const maxValue = Math.max(...data.map((item) => item.value));
  const sorted = [...data].sort((a, b) => b.value - a.value);

  return (
    <div className="w-full space-y-1">
      {/* Summary header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between p-3 bg-gray-50 rounded-xl mb-4"
      >
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">Total Spend</span>
          <span className="text-lg font-bold text-gray-900">{formatAmount(total)}</span>
        </div>
        <span className="text-xs text-gray-400">{data.length} categories</span>
      </motion.div>

      {/* Category bars */}
      {sorted.map((item, idx) => {
        const config = categoryConfig[item.name] || categoryConfig.default;
        const percentage = total > 0 ? (item.value / total) * 100 : 0;
        const barWidth = maxValue > 0 ? (item.value / maxValue) * 100 : 0;

        return (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.08, duration: 0.35 }}
            className="group p-3 rounded-xl hover:bg-gray-50 transition-colors duration-200"
          >
            {/* Top row: icon + name + amount */}
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3 min-w-0">
                <div className={`
                  w-9 h-9 rounded-lg bg-gradient-to-br ${config.gradient} 
                  flex items-center justify-center text-base shadow-sm
                `}>
                  {config.icon}
                </div>
                <div className="min-w-0">
                  <h4 className="text-sm font-semibold text-gray-900 truncate">{item.name}</h4>
                  <p className="text-xs text-gray-400 hidden sm:block">{config.description}</p>
                </div>
              </div>

              <div className="text-right shrink-0 ml-4">
                <div className="text-sm font-bold text-gray-900">{formatAmount(item.value)}</div>
                <div className="text-xs text-gray-400">{percentage.toFixed(1)}%</div>
              </div>
            </div>

            {/* Progress bar */}
            <div className="relative">
              <div className="h-2.5 w-full bg-gray-100 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${barWidth}%` }}
                  transition={{ delay: 0.2 + idx * 0.1, duration: 0.7, ease: 'easeOut' }}
                  className={`h-full rounded-full bg-gradient-to-r ${config.gradient}`}
                />
              </div>
              
              {/* Hover tooltip on bar */}
              <div className="absolute top-full left-0 mt-1 opacity-0 group-hover:opacity-100 transition-opacity text-[10px] text-gray-400">
                {item.value.toLocaleString('en-IN')}
              </div>
            </div>
          </motion.div>
        );
      })}

      {/* Footer insight */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-4 p-3 bg-indigo-50 rounded-xl border border-indigo-100"
      >
        <div className="flex items-center gap-2 text-xs text-indigo-700">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>
            <strong>{sorted[0]?.name}</strong> accounts for {((sorted[0]?.value || 0) / total * 100).toFixed(1)}% of total spend
          </span>
        </div>
      </motion.div>
    </div>
  );
}