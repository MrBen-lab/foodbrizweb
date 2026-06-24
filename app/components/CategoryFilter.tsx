'use client';

import { motion } from 'framer-motion';

interface CategoryFilterProps {
  selectedCategory: string | null;
  onCategoryChange: (category: string | null) => void;
}

const categories = [
  { 
    value: null, 
    label: 'All Products',
    icon: 'M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z',
    count: 50,
    color: 'from-slate-500 to-slate-600',
  },
  { 
    value: 'pickle', 
    label: 'Pickles',
    icon: 'M12 2a10 10 0 100 20 10 10 0 000-20zm0 18a8 8 0 110-16 8 8 0 010 16zm-1-13h2v6h-2zm0 8h2v2h-2z',
    count: 24,
    color: 'from-red-500 to-orange-500',
    emoji: '🌶️',
  },
  { 
    value: 'ready-to-eat', 
    label: 'Ready-to-Eat',
    icon: 'M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z',
    count: 18,
    color: 'from-green-500 to-emerald-500',
    emoji: '🍱',
  },
  { 
    value: 'spices', 
    label: 'Spices & Masalas',
    icon: 'M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z',
    count: 12,
    color: 'from-amber-500 to-yellow-500',
    emoji: '🧂',
  },
  { 
    value: 'gifts', 
    label: 'Gift Hampers',
    icon: 'M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7',
    count: 6,
    color: 'from-purple-500 to-pink-500',
    emoji: '🎁',
  },
];

export default function CategoryFilter({
  selectedCategory,
  onCategoryChange,
}: CategoryFilterProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
      {/* Header */}
      <div className="px-6 py-5 border-b border-slate-100 bg-slate-50/50">
        <h3 className="font-bold text-slate-900 text-lg">Categories</h3>
        <p className="text-sm text-slate-500 mt-1">Filter by product type</p>
      </div>

      {/* Category List */}
      <div className="p-3 space-y-1.5">
        {categories.map((category, index) => {
          const isActive = selectedCategory === category.value;
          
          return (
            <motion.button
              key={category.value || 'all'}
              onClick={() => onCategoryChange(category.value)}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05, duration: 0.3 }}
              className={`
                group w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-left transition-all duration-300 relative overflow-hidden
                ${isActive 
                  ? 'bg-gradient-to-r from-brand-50 to-amber-50 border border-brand-200 shadow-sm' 
                  : 'hover:bg-slate-50 border border-transparent'
                }
              `}
            >
              {/* Active Indicator */}
              {isActive && (
                <motion.div
                  layoutId="activeCategory"
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-brand-500 to-amber-500 rounded-r-full"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}

              {/* Icon Container */}
              <div className={`
                w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300
                ${isActive 
                  ? `bg-gradient-to-br ${category.color} text-white shadow-lg` 
                  : 'bg-slate-100 text-slate-500 group-hover:bg-white group-hover:shadow-md'
                }
              `}>
                {category.emoji ? (
                  <span className="text-lg">{category.emoji}</span>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={category.icon} />
                  </svg>
                )}
              </div>

              {/* Label & Count */}
              <div className="flex-1 min-w-0">
                <span className={`
                  block font-semibold text-sm transition-colors
                  ${isActive ? 'text-brand-700' : 'text-slate-700 group-hover:text-slate-900'}
                `}>
                  {category.label}
                </span>
              </div>

              {/* Count Badge */}
              <span className={`
                px-2.5 py-1 rounded-lg text-xs font-bold transition-all duration-300
                ${isActive 
                  ? 'bg-brand-100 text-brand-700' 
                  : 'bg-slate-100 text-slate-500 group-hover:bg-white'
                }
              `}>
                {category.count}
              </span>

              {/* Checkmark for active */}
              {isActive && (
                <motion.svg
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                  className="w-5 h-5 text-brand-500 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </motion.svg>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Quick Tags */}
      <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/30">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Popular Tags</p>
        <div className="flex flex-wrap gap-2">
          {['Bestseller', 'New Arrival', 'Spicy', 'Organic', 'Homemade'].map((tag) => (
            <button
              key={tag}
              className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-medium text-slate-600 hover:border-brand-300 hover:text-brand-600 hover:bg-brand-50 transition-all duration-200"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}