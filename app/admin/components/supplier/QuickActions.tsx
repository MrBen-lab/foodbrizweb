'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export interface QuickActionsProps {}

interface QuickAction {
  label: string;
  icon: string;
  href?: string;
  color: string;
  bgColor: string;
  borderColor: string;
  description: string;
}

const actions: QuickAction[] = [
  { 
    label: 'Create PO', 
    icon: '📄', 
    href: '/admin/orders/create',
    color: 'text-indigo-600',
    bgColor: 'bg-indigo-50',
    borderColor: 'border-indigo-200',
    description: 'New purchase order'
  },
  { 
    label: 'Add Supplier', 
    icon: '👤', 
    href: '/admin/suppliers/add',
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-50',
    borderColor: 'border-emerald-200',
    description: 'Onboard vendor'
  },
  { 
    label: 'Evaluation', 
    icon: '⭐', 
    href: '/admin/suppliers/evaluate',
    color: 'text-amber-600',
    bgColor: 'bg-amber-50',
    borderColor: 'border-amber-200',
    description: 'Rate performance'
  },
  { 
    label: 'Compare', 
    icon: '📊', 
    href: '/admin/suppliers/compare',
    color: 'text-rose-600',
    bgColor: 'bg-rose-50',
    borderColor: 'border-rose-200',
    description: 'Side-by-side'
  },
];

export default function QuickActions() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      {actions.map((action, idx) => {
        const ButtonContent = (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.08, duration: 0.35 }}
            whileHover={{ y: -4, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`group relative w-full p-5 rounded-2xl border transition-all duration-300 text-left ${action.bgColor} ${action.borderColor} hover:shadow-lg hover:shadow-${action.color.split('-')[1]}-100/50 bg-white`}
          >
            {/* Top row: Icon + Arrow */}
            <div className="flex items-center justify-between mb-3">
              <div className={`w-12 h-12 rounded-xl ${action.bgColor} flex items-center justify-center text-2xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                {action.icon}
              </div>
              
              <div className={`opacity-0 group-hover:opacity-100 transition-all duration-200 -translate-x-2 group-hover:translate-x-0`}>
                <div className={`w-8 h-8 rounded-lg ${action.bgColor} flex items-center justify-center`}>
                  <svg className={`w-4 h-4 ${action.color}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Label */}
            <h4 className="text-sm font-semibold text-gray-900 mb-1 group-hover:text-gray-800 transition-colors">
              {action.label}
            </h4>
            
            {/* Description */}
            <p className="text-xs text-gray-500 group-hover:text-gray-600 transition-colors">
              {action.description}
            </p>

            {/* Bottom accent line */}
            <div className={`absolute bottom-0 left-4 right-4 h-0.5 rounded-full ${action.bgColor.replace('bg-', 'bg-').replace('50', '500')} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
          </motion.button>
        );

        return action.href ? (
          <Link key={action.label} href={action.href} className="block">
            {ButtonContent}
          </Link>
        ) : (
          <div key={action.label}>{ButtonContent}</div>
        );
      })}
    </div>
  );
}