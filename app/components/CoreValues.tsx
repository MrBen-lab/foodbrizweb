'use client';

import { motion } from 'framer-motion';
import { coreValues } from '@/app/lib/about-data';

export default function CoreValues() {
  return (
    <section className="py-20 lg:py-28 bg-gradient-to-br from-slate-50 to-brand-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
            What We Stand For
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Six pillars that define every jar we seal, every partner we onboard, and every meal we pack.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coreValues.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 hover:shadow-lg hover:border-brand-200 transition-all duration-300 group"
            >
              <span className="text-4xl mb-4 block group-hover:scale-110 transition-transform duration-300">
                {value.icon}
              </span>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{value.title}</h3>
              <p className="text-slate-500 leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}