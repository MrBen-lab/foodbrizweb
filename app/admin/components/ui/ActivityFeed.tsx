'use client';

import { motion } from 'framer-motion';
import { Activity } from '../../types';

export interface RecentActivityProps {
  data: Activity[];
}

const activityConfig: Record<string, { 
  bg: string; 
  border: string; 
  iconBg: string;
  dot: string;
}> = {
  order:      { bg: 'bg-indigo-50', border: 'border-indigo-100', iconBg: 'bg-indigo-100', dot: 'bg-indigo-500' },
  supplier:   { bg: 'bg-emerald-50', border: 'border-emerald-100', iconBg: 'bg-emerald-100', dot: 'bg-emerald-500' },
  payment:    { bg: 'bg-amber-50', border: 'border-amber-100', iconBg: 'bg-amber-100', dot: 'bg-amber-500' },
  alert:      { bg: 'bg-rose-50', border: 'border-rose-100', iconBg: 'bg-rose-100', dot: 'bg-rose-500' },
  contract:   { bg: 'bg-sky-50', border: 'border-sky-100', iconBg: 'bg-sky-100', dot: 'bg-sky-500' },
  default:    { bg: 'bg-gray-50', border: 'border-gray-100', iconBg: 'bg-gray-100', dot: 'bg-gray-500' },
};

function getRelativeTime(timestamp: string): string {
  const now = new Date();
  const then = new Date(timestamp);
  const diffMs = now.getTime() - then.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return then.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}

function getActivityType(title: string): string {
  if (title.includes('order') || title.includes('PO')) return 'order';
  if (title.includes('supplier') || title.includes('vendor')) return 'supplier';
  if (title.includes('payment') || title.includes('₹')) return 'payment';
  if (title.includes('alert') || title.includes('risk') || title.includes('critical')) return 'alert';
  if (title.includes('contract') || title.includes('renew')) return 'contract';
  return 'default';
}

export default function RecentActivity({ data }: RecentActivityProps) {
  const sorted = [...data].sort((a, b) => 
    new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  return (
    <div className="relative">
      {/* Timeline line */}
      <div className="absolute left-5 top-3 bottom-3 w-px bg-gray-200" />

      <div className="space-y-1">
        {sorted.map((activity, idx) => {
          const type = getActivityType(activity.title.toLowerCase());
          const config = activityConfig[type] || activityConfig.default;
          const isNew = idx === 0;

          return (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.06, duration: 0.3 }}
              className={`group relative flex items-start gap-4 p-3 rounded-xl transition-all duration-200 hover:${config.bg} hover:border ${config.border}`}
            >
              {/* Timeline dot */}
              <div className="relative shrink-0 z-10">
                <div className={`w-10 h-10 rounded-full ${config.iconBg} flex items-center justify-center text-lg transition-transform duration-200 group-hover:scale-110`}>
                  {activity.icon}
                </div>
                {isNew && (
                  <span className={`absolute -top-0.5 -right-0.5 w-3 h-3 ${config.dot} rounded-full ring-2 ring-white`} />
                )}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0 pt-1">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-gray-900 leading-snug group-hover:text-gray-800 transition-colors">
                      {activity.title}
                    </p>
                    
                    {activity.description && (
                      <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                        {activity.description}
                      </p>
                    )}
                  </div>

                  <div className="shrink-0 text-right">
                    <span className={`text-xs ${isNew ? 'text-indigo-600 font-semibold' : 'text-gray-400'} whitespace-nowrap`}>
                      {getRelativeTime(activity.timestamp)}
                    </span>
                    {isNew && (
                      <span className="block text-[10px] text-indigo-500 font-medium mt-0.5">NEW</span>
                    )}
                  </div>
                </div>

                {/* Optional metadata row */}
                {activity.meta && (
                  <div className="flex items-center gap-3 mt-2">
                    {activity.meta.map((meta, mIdx) => (
                      <span key={mIdx} className="text-[11px] text-gray-400 bg-gray-100 px-2 py-0.5 rounded-md">
                        {meta}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Hover action */}
              <div className="absolute right-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-1.5 rounded-lg bg-white border border-gray-200 shadow-sm hover:shadow text-gray-400 hover:text-gray-600">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* View all footer */}
      {sorted.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-4 pt-3 border-t border-gray-100"
        >
          <button className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-medium text-gray-500 hover:text-gray-900 rounded-xl hover:bg-gray-50 transition-colors">
            View All Activity
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </motion.div>
      )}

      {/* Empty state */}
      {sorted.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-3">
            <svg className="w-6 h-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p className="text-sm text-gray-500 font-medium">No recent activity</p>
          <p className="text-xs text-gray-400 mt-1">Check back later for updates</p>
        </div>
      )}
    </div>
  );
}