'use client';

import { motion } from 'framer-motion';
import { PriceAlert } from '../../types';

export interface PriceChangeAlertProps {
  data: PriceAlert[];
}

export default function PriceChangeAlert({ data }: PriceChangeAlertProps) {
  const sorted = [...data].sort((a, b) => Math.abs(b.change) - Math.abs(a.change));

  return (
    <div className="space-y-3">
      {/* Summary header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between p-3 bg-gray-50 rounded-xl mb-2"
      >
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
          </svg>
          <span className="text-sm text-gray-600">
            <span className="font-semibold text-gray-900">{data.length}</span> price changes detected
          </span>
        </div>
        <span className="text-xs text-gray-400">Last 7 days</span>
      </motion.div>

      {/* Alert items */}
      {sorted.map((alert, idx) => {
        const isIncrease = alert.change > 0;
        const isSignificant = Math.abs(alert.change) >= 10;
        
        return (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.08, duration: 0.35 }}
            className={`group relative p-4 rounded-xl border transition-all duration-200 hover:shadow-sm ${
              isSignificant
                ? isIncrease
                  ? 'bg-rose-50/50 border-rose-200 hover:bg-rose-50'
                  : 'bg-emerald-50/50 border-emerald-200 hover:bg-emerald-50'
                : 'bg-gray-50/50 border-gray-200 hover:bg-white'
            }`}
          >
            <div className="flex items-center justify-between">
              {/* Left: Material info */}
              <div className="flex items-center gap-3 min-w-0">
                {/* Trend indicator */}
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  isIncrease ? 'bg-rose-100 text-rose-600' : 'bg-emerald-100 text-emerald-600'
                }`}>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    {isIncrease ? (
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    ) : (
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
                    )}
                  </svg>
                </div>

                <div className="min-w-0">
                  <h4 className="text-sm font-semibold text-gray-900 truncate">{alert.material}</h4>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs text-gray-500">Avg: {alert.avgPrice}</span>
                    {alert.supplier && (
                      <span className="text-xs text-gray-400">· {alert.supplier}</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Right: Change badge */}
              <div className="flex items-center gap-3 shrink-0">
                {/* Sparkline mini visualization */}
                <div className="hidden sm:flex items-end gap-0.5 h-6 w-12">
                  {[...Array(5)].map((_, i) => {
                    // Deterministic height based on index (no Math.random for hydration match)
                    const baseHeight = isIncrease 
                      ? 30 + i * 15 + (i * 9 % 10)
                      : 70 - i * 15 + ((5 - i) * 7 % 10);
                    return (
                      <div
                        key={i}
                        className={`w-1.5 rounded-full ${isIncrease ? 'bg-rose-300' : 'bg-emerald-300'}`}
                        style={{ height: `${Math.min(100, Math.max(20, baseHeight))}%` }}
                      />
                    );
                  })}
                </div>

                <div className={`text-right ${isSignificant ? 'animate-pulse' : ''}`}>
                  <div className={`text-lg font-bold ${isIncrease ? 'text-rose-700' : 'text-emerald-700'}`}>
                    {isIncrease ? '+' : ''}{alert.change}%
                  </div>
                  <div className="text-[10px] text-gray-400">
                    {isIncrease ? 'Price up' : 'Price down'}
                  </div>
                </div>
              </div>
            </div>

            {/* Impact bar for significant changes */}
            {isSignificant && (
              <div className="mt-3">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-gray-500">Impact level</span>
                  <span className={`font-medium ${isIncrease ? 'text-rose-600' : 'text-emerald-600'}`}>
                    {isIncrease ? 'High cost impact' : 'Savings opportunity'}
                  </span>
                </div>
                <div className="h-1.5 w-full bg-white/60 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(100, Math.abs(alert.change) * 5)}%` }}
                    transition={{ delay: 0.3 + idx * 0.1, duration: 0.5 }}
                    className={`h-full rounded-full ${isIncrease ? 'bg-rose-400' : 'bg-emerald-400'}`}
                  />
                </div>
              </div>
            )}

            {/* Hover action */}
            <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
              <button className={`text-xs font-medium px-2 py-1 rounded-md bg-white border hover:shadow-sm transition-shadow ${
                isIncrease ? 'text-rose-600 border-rose-200' : 'text-emerald-600 border-emerald-200'
              }`}>
                Details →
              </button>
            </div>
          </motion.div>
        );
      })}

      {/* Empty state */}
      {data.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-3">
            <svg className="w-6 h-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p className="text-sm text-gray-500 font-medium">No price changes</p>
          <p className="text-xs text-gray-400 mt-1">All materials stable</p>
        </div>
      )}

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="pt-2"
      >
        <button className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-medium text-gray-600 hover:text-gray-900 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors">
          View All Price History
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </button>
      </motion.div>
    </div>
  );
}