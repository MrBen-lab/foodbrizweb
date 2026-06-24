'use client';

import { motion } from 'framer-motion';
import { storyCategories } from '@/app/lib/story-data';

interface StoryFilterProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export default function StoryFilter({ activeCategory, onCategoryChange }: StoryFilterProps) {
  return (
    <section className="py-8 bg-white border-b border-slate-100 sticky top-16 lg:top-20 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {storyCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onCategoryChange(cat.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
                activeCategory === cat.id
                  ? 'bg-brand-600 text-white shadow-lg shadow-brand-500/25'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <span>{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}