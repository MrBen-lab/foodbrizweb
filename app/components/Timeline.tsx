'use client';

import { motion } from 'framer-motion';
import { roadmapPhases } from '@/app/lib/about-data';

export default function Timeline() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
            Our Journey
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            From a single kitchen to a national food-tech ecosystem.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
          {roadmapPhases.map((phase, index) => (
            <motion.div
              key={phase.phase}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              className={`relative rounded-2xl p-6 border-2 ${
                phase.status === 'active'
                  ? 'bg-brand-50 border-brand-200'
                  : phase.status === 'upcoming'
                  ? 'bg-amber-50 border-amber-200'
                  : 'bg-slate-50 border-slate-100'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  {phase.phase}
                </span>
                <span
                  className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                    phase.status === 'active'
                      ? 'bg-green-100 text-green-700'
                      : phase.status === 'upcoming'
                      ? 'bg-amber-100 text-amber-700'
                      : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {phase.status === 'active' ? 'Now' : phase.status === 'upcoming' ? 'Next' : 'Future'}
                </span>
              </div>

              <h3 className="text-lg font-bold text-slate-900 mb-4">{phase.title}</h3>

              <ul className="space-y-2">
                {phase.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span
                      className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                        phase.status === 'active'
                          ? 'bg-brand-500 text-white'
                          : 'bg-slate-200 text-slate-500'
                      }`}
                    >
                      <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    <span className="text-xs text-slate-600 leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}