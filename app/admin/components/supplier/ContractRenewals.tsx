'use client';

import { motion } from 'framer-motion';
import { ContractRenewal } from '../../types';

export interface ContractRenewalsProps {
  data: ContractRenewal[];
}

const riskConfig = {
  Low:    { color: 'bg-emerald-50 text-emerald-700 border-emerald-200', dot: 'bg-emerald-500', bar: 'bg-emerald-500' },
  Medium: { color: 'bg-amber-50 text-amber-700 border-amber-200', dot: 'bg-amber-500', bar: 'bg-amber-500' },
  High:   { color: 'bg-rose-50 text-rose-700 border-rose-200', dot: 'bg-rose-500', bar: 'bg-rose-500' },
};

const statusConfig = {
  'On Track':   { color: 'bg-sky-50 text-sky-700 border-sky-200', icon: '●' },
  'At Risk':    { color: 'bg-amber-50 text-amber-700 border-amber-200', icon: '⚠' },
  'Expired':    { color: 'bg-rose-50 text-rose-700 border-rose-200', icon: '✕' },
  'Renewed':    { color: 'bg-emerald-50 text-emerald-700 border-emerald-200', icon: '✓' },
};

function getDaysColor(days: number) {
  if (days <= 7) return 'text-rose-600 font-semibold';
  if (days <= 30) return 'text-amber-600 font-medium';
  return 'text-gray-600';
}

function getProgressPercent(days: number) {
  // Assume 90-day window for visual progress
  const percent = Math.min(100, Math.max(5, (days / 90) * 100));
  return percent;
}

export default function ContractRenewals({ data }: ContractRenewalsProps) {
  const sorted = [...data].sort((a, b) => a.daysRemaining - b.daysRemaining);

  return (
    <div className="space-y-2">
      {sorted.map((contract, idx) => {
        const risk = riskConfig[contract.riskLevel as keyof typeof riskConfig] || riskConfig.Medium;
        const status = statusConfig[contract.status as keyof typeof statusConfig] || statusConfig['On Track'];
        const progress = getProgressPercent(contract.daysRemaining);

        return (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.08, duration: 0.3 }}
            className="group relative p-4 rounded-xl bg-gray-50/80 hover:bg-white border border-transparent hover:border-gray-200 transition-all duration-200"
          >
            {/* Top row: Name + Badges */}
            <div className="flex items-start justify-between mb-2">
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="text-sm font-semibold text-gray-900 truncate">{contract.name}</h4>
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium border ${risk.color}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${risk.dot}`} />
                    {contract.riskLevel}
                  </span>
                </div>
                <p className="text-xs text-gray-500">
                  Contract #{contract.id || `CTR-${1000 + idx}`}
                </p>
              </div>

              <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium border ${status.color}`}>
                <span className="text-[10px]">{status.icon}</span>
                {contract.status}
              </span>
            </div>

            {/* Progress bar */}
            <div className="mb-2">
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-gray-500">Time remaining</span>
                <span className={getDaysColor(contract.daysRemaining)}>
                  {contract.daysRemaining} days
                </span>
              </div>
              <div className="h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ delay: idx * 0.08 + 0.2, duration: 0.6, ease: 'easeOut' }}
                  className={`h-full rounded-full ${risk.bar}`}
                />
              </div>
            </div>

            {/* Bottom row: Value + Action */}
            <div className="flex items-center justify-between">
              <div className="text-xs text-gray-500">
                {contract.value ? (
                  <span className="font-medium text-gray-700">₹{contract.value.toLocaleString()}</span>
                ) : (
                  <span>Annual contract</span>
                )}
                {contract.renewalDate && (
                  <span className="ml-2 text-gray-400">· Renews {contract.renewalDate}</span>
                )}
              </div>

              <button className="opacity-0 group-hover:opacity-100 transition-opacity text-xs font-medium text-indigo-600 hover:text-indigo-700">
                Renew →
              </button>
            </div>
          </motion.div>
        );
      })}

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="pt-3"
      >
        <button className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-medium text-gray-600 hover:text-gray-900 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors">
          View All Contracts
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </button>
      </motion.div>
    </div>
  );
}