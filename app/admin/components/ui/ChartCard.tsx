'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ChartCardProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  variant?: 'default' | 'glass' | 'gradient' | 'minimal' | 'dark';
  badge?: { text: string; color: 'green' | 'blue' | 'amber' | 'red' | 'purple' };
  action?: { label: string; onClick: () => void };
  collapsible?: boolean;
  defaultCollapsed?: boolean;
  className?: string;
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
}

const badgeStyles = {
  green:  'bg-emerald-50 text-emerald-700 border-emerald-200',
  blue:   'bg-sky-50 text-sky-700 border-sky-200',
  amber:  'bg-amber-50 text-amber-700 border-amber-200',
  red:    'bg-rose-50 text-rose-700 border-rose-200',
  purple: 'bg-violet-50 text-violet-700 border-violet-200',
};

const variantStyles = {
  default: {
    card:      'bg-white border border-gray-200/80 shadow-sm hover:shadow-md',
    header:    'border-b border-gray-100',
    title:     'text-gray-900',
    subtitle:  'text-gray-500',
    iconColor: 'text-gray-400',
  },
  glass: {
    card:      'bg-white/70 backdrop-blur-xl border border-white/40 shadow-lg shadow-gray-200/50 hover:shadow-xl',
    header:    'border-b border-white/30',
    title:     'text-gray-900',
    subtitle:  'text-gray-500',
    iconColor: 'text-gray-400',
  },
  gradient: {
    card:      'bg-gradient-to-br from-white via-gray-50/50 to-white border border-gray-100/60 shadow-sm hover:shadow-lg hover:shadow-indigo-100/50',
    header:    'border-b border-gray-100/60',
    title:     'text-gray-900',
    subtitle:  'text-gray-500',
    iconColor: 'text-indigo-400',
  },
  minimal: {
    card:      'bg-transparent border-b border-gray-200 hover:bg-gray-50/50',
    header:    '',
    title:     'text-gray-900',
    subtitle:  'text-gray-500',
    iconColor: 'text-gray-400',
  },
  dark: {
    card:      'bg-gray-900 border border-gray-800 shadow-xl shadow-gray-900/20 hover:shadow-2xl',
    header:    'border-b border-gray-800',
    title:     'text-white',
    subtitle:  'text-gray-400',
    iconColor: 'text-gray-600',
  },
};

function LoadingSkeleton({ variant }: { variant: string }) {
  const shimmer = variant === 'dark' ? 'bg-gray-800' : 'bg-gray-100';
  return (
    <div className="space-y-4 animate-pulse">
      <div className={`h-4 w-3/4 rounded ${shimmer}`} />
      <div className={`h-32 w-full rounded-lg ${shimmer}`} />
      <div className="flex gap-3">
        <div className={`h-8 w-20 rounded ${shimmer}`} />
        <div className={`h-8 w-20 rounded ${shimmer}`} />
      </div>
    </div>
  );
}

function ErrorState({ error, onRetry, isDark }: { error: string; onRetry?: () => void; isDark: boolean }) {
  return (
    <div className={`flex flex-col items-center justify-center py-12 px-4 text-center ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
      <svg className="w-12 h-12 mb-3 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
      </svg>
      <p className="text-sm font-medium mb-2">{error}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className={`mt-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            isDark ? 'bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Try Again
        </button>
      )}
    </div>
  );
}

export default function ChartCard({
  title,
  subtitle,
  children,
  variant = 'default',
  badge,
  action,
  collapsible = false,
  defaultCollapsed = false,
  className = '',
  loading = false,
  error = null,
  onRetry,
}: ChartCardProps) {
  const [isCollapsed, setIsCollapsed] = useState(defaultCollapsed);
  const [isHovered, setIsHovered] = useState(false);
  const styles = variantStyles[variant];
  const isDark = variant === 'dark';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`relative rounded-2xl overflow-hidden transition-all duration-300 ${styles.card} ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {variant === 'gradient' && (
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity" />
      )}

      <div className={`flex items-center justify-between px-6 py-5 ${styles.header}`}>
        <div className="flex items-center gap-3 min-w-0">
          {collapsible && (
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className={`p-1 rounded-lg transition-colors ${isDark ? 'hover:bg-gray-800' : 'hover:bg-gray-100'} ${styles.iconColor}`}
              aria-label={isCollapsed ? 'Expand' : 'Collapse'}
            >
              <motion.svg
                animate={{ rotate: isCollapsed ? -90 : 0 }}
                transition={{ duration: 0.2 }}
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </motion.svg>
            </button>
          )}

          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className={`text-base font-semibold tracking-tight ${styles.title}`}>{title}</h3>
              {badge && (
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${badgeStyles[badge.color]}`}>
                  {badge.text}
                </span>
              )}
            </div>
            {subtitle && <p className={`mt-0.5 text-sm truncate ${styles.subtitle}`}>{subtitle}</p>}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {action && (
            <button
              onClick={action.onClick}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                isDark ? 'bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-700' : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {action.label}
            </button>
          )}
          <button className={`p-2 rounded-lg transition-colors ${isDark ? 'hover:bg-gray-800 text-gray-500' : 'hover:bg-gray-100 text-gray-400'}`} aria-label="More options">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
            </svg>
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {(!collapsible || !isCollapsed) && (
          <motion.div
            initial={collapsible ? { height: 0, opacity: 0 } : false}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="overflow-hidden"
          >
            <div className={`px-6 pb-6 ${loading || error ? 'pt-2' : 'pt-0'}`}>
              {loading && <LoadingSkeleton variant={variant} />}
              {!loading && error && <ErrorState error={error} onRetry={onRetry} isDark={isDark} />}
              {!loading && !error && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1, duration: 0.3 }}>
                  {children}
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {variant === 'glass' && isHovered && (
        <div className="absolute inset-0 rounded-2xl ring-2 ring-indigo-500/20 pointer-events-none transition-opacity" />
      )}
    </motion.div>
  );
}

export type { ChartCardProps };